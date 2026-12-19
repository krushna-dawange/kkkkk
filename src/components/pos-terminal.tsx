'use client';

import { useMemo, useState, type KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Barcode, CheckCircle2, Loader2, Minus, Package, Plus, Search,
  ShoppingBag, Trash2, X,
} from 'lucide-react';
import { computeLine } from '@/lib/gst';
import { money, round2 } from '@/lib/format';
import { useToast } from '@/components/toast';

export interface PosProduct {
  id: string;
  sku: string;
  name: string;
  unit: string;
  gst_rate: number;
  sale_price: number;
  stock: number;
  image_url: string | null;
}
export interface PosCustomer {
  id: string;
  name: string;
  state_code: string;
  state_name: string;
}
type Mode = 'CASH' | 'UPI' | 'CARD' | 'BANK' | 'CHEQUE';
type TenderDraft = { mode: Mode; amount: string; ref_no: string };
type CartLine = { product: PosProduct; qty: number };

export default function PosTerminal({
  products,
  customers,
  orgState,
}: {
  products: PosProduct[];
  customers: PosCustomer[];
  orgState: { code: string; name: string };
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [cart, setCart] = useState<CartLine[]>([]);
  const [query, setQuery] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [tenders, setTenders] = useState<TenderDraft[]>([{ mode: 'CASH', amount: '', ref_no: '' }]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return products.filter((p) => !q || `${p.name} ${p.sku}`.toLocaleLowerCase().includes(q)).slice(0, 36);
  }, [products, query]);
  const customer = customers.find((c) => c.id === customerId) || null;
  const interState = !!customer && customer.state_code !== orgState.code;
  const totals = useMemo(() => {
    let subtotal = 0;
    let tax = 0;
    for (const line of cart) {
      const result = computeLine({ qty: line.qty, unit_price: line.product.sale_price, gst_rate: line.product.gst_rate }, interState);
      subtotal = round2(subtotal + result.taxable);
      tax = round2(tax + result.tax);
    }
    const gross = round2(subtotal + tax);
    return { subtotal, tax, total: Math.round(gross), roundOff: round2(Math.round(gross) - gross) };
  }, [cart, interState]);
  const tenderInvalid = tenders.some((row) => row.amount.trim() !== '' && (!Number.isFinite(Number(row.amount)) || Number(row.amount) <= 0));
  const tenderTotal = round2(tenders.reduce((sum, row) => sum + (Number(row.amount) || 0), 0));
  const balance = round2(totals.total - tenderTotal);

  function add(product: PosProduct) {
    if (product.stock <= 0) return toast('error', `${product.name} is out of stock`);
    setCart((current) => {
      const found = current.find((x) => x.product.id === product.id);
      if (found) {
        if (found.qty + 1 > product.stock) {
          toast('error', `Only ${product.stock} ${product.unit} available`);
          return current;
        }
        return current.map((x) => x.product.id === product.id ? { ...x, qty: x.qty + 1 } : x);
      }
      return [...current, { product, qty: 1 }];
    });
  }

  function setQty(id: string, qty: number) {
    const item = cart.find((x) => x.product.id === id);
    if (!item) return;
    if (qty <= 0) return remove(id);
    if (qty > item.product.stock) return toast('error', `Only ${item.product.stock} ${item.product.unit} available`);
    setCart((current) => current.map((x) => x.product.id === id ? { ...x, qty } : x));
  }

  function remove(id: string) {
    setCart((current) => current.filter((x) => x.product.id !== id));
  }

  function updateTender(index: number, patch: Partial<TenderDraft>) {
    setTenders((current) => current.map((row, i) => i === index ? { ...row, ...patch } : row));
  }

  function addTender() {
    if (tenders.length >= 5) return toast('error', 'You can add up to five payment methods');
    setTenders((current) => [...current, { mode: 'UPI', amount: '', ref_no: '' }]);
  }

  async function checkout() {
    setError('');
    if (!cart.length) return setError('Add an item to the sale first.');
    if (tenderInvalid) return setError('Enter a valid positive amount for each payment method, or clear that row.');
    if (tenderTotal > totals.total + 0.009) return setError('Payment amounts exceed the sale total.');
    if (balance < -0.009) return setError('Payment amounts exceed the sale total.');
    setBusy(true);
    try {
      const res = await fetch('/api/invoices', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          customer_id: customerId || null,
          customer_name: customerId ? undefined : 'Walk-in customer',
          pos_state_code: customer?.state_code || orgState.code,
          pos_state_name: customer?.state_name || orgState.name,
          issue_date: new Date().toISOString().slice(0, 10),
          due_date: new Date().toISOString().slice(0, 10),
          status: 'SENT',
          notes: 'Created at POS',
          items: cart.map(({ product, qty }) => ({
            product_id: product.id,
            description: product.name,
            qty,
            unit_price: product.sale_price,
            gst_rate: product.gst_rate,
          })),
          tenders: tenders.filter((row) => Number(row.amount) > 0).map((row) => ({
            mode: row.mode,
            amount: Number(row.amount),
            ref_no: row.ref_no.trim() || null,
          })),
        }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || 'Could not save this sale');
      toast('success', `${result.number} saved · ${balance > 0 ? `${money(balance)} due` : 'paid'}`);
      setCart([]);
      setTenders([{ mode: 'CASH', amount: '', ref_no: '' }]);
      router.push(`/invoices/${result.id}`);
      router.refresh();
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  function onSearchKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return;
    const q = query.trim().toLocaleLowerCase();
    const exact = products.find((p) => p.sku.toLocaleLowerCase() === q || p.name.toLocaleLowerCase() === q);
    if (exact) {
      event.preventDefault();
      add(exact);
      setQuery('');
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[.16em] text-brand-600">Counter sales</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900">POS Terminal</h1>
          <p className="mt-1 text-sm text-ink-500">Sale, tender and stock posting are saved together. Payment here records a tender; it does not process a card or UPI transfer.</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700"><span className="h-2 w-2 rounded-full bg-emerald-500"/>Connected · online only</div>
      </div>

      <div className="grid gap-4 2xl:grid-cols-[minmax(0,1fr)_390px]">
        <section className="overflow-hidden rounded-2xl border border-[#293541] bg-[#101720] text-white shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#283440] px-5 py-4">
            <div><h2 className="text-sm font-bold">Quick sale</h2><p className="mt-1 text-xs text-slate-400">Search by product name or scan a barcode into the field.</p></div>
            <span className="rounded-md border border-[#33404d] px-2 py-1 text-[10px] font-semibold tracking-wide text-slate-300">REGISTER 01</span>
          </div>
          <div className="border-b border-[#283440] p-4">
            <label className="relative block">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onSearchKeyDown} placeholder="Search product by name or SKU…" className="h-11 w-full rounded-xl border border-[#34414e] bg-[#171f29] pl-10 pr-10 text-sm text-white outline-none placeholder:text-slate-500 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20" />
              <Barcode size={18} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            </label>
          </div>
          <div className="grid gap-2 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <button key={p.id} onClick={() => add(p)} disabled={p.stock <= 0} className="group flex min-h-[96px] items-center gap-3 rounded-xl border border-[#2b3743] bg-[#161f29] p-3 text-left transition hover:border-orange-500/70 hover:bg-[#1b2631] disabled:cursor-not-allowed disabled:opacity-45">
                <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#222e3a] text-orange-400">
                  {p.image_url ? <img src={p.image_url} alt="" className="h-full w-full object-cover" /> : <Package size={22} />}
                </div>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-slate-100">{p.name}</p><p className="mt-1 truncate font-mono text-[10px] text-slate-500">{p.sku} · GST {p.gst_rate}%</p><p className="mt-2 flex items-center justify-between gap-2"><span className="font-bold tabular-nums text-orange-300">{money(p.sale_price)}</span><span className={`text-[10px] ${p.stock <= 5 ? 'text-amber-300' : 'text-slate-500'}`}>{p.stock} {p.unit} left</span></p></div>
                <Plus size={16} className="shrink-0 text-slate-500 group-hover:text-orange-400" />
              </button>
            ))}
            {!filtered.length ? <div className="col-span-full py-14 text-center text-sm text-slate-500">No matching products. Try a SKU or clear the search.</div> : null}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#283440] px-5 py-3 text-[11px] text-slate-500"><span>{products.length} active products · {customers.length} customers</span><span>GST totals are estimates from the configured item rates; confirm setup before live use.</span></div>
        </section>

        <aside className="overflow-hidden rounded-2xl border border-[#293541] bg-[#111922] text-white shadow-xl">
          <div className="flex items-center justify-between border-b border-[#283440] px-5 py-4"><div className="flex items-center gap-2"><ShoppingBag size={17} className="text-orange-400"/><div><h2 className="text-sm font-bold">Current sale</h2><p className="mt-0.5 text-[10px] text-slate-500">{cart.reduce((sum, line) => sum + line.qty, 0)} item(s)</p></div></div><button onClick={() => setCart([])} disabled={!cart.length} className="rounded-lg p-2 text-slate-500 hover:bg-white/5 hover:text-white disabled:opacity-30" aria-label="Clear sale"><Trash2 size={15}/></button></div>
          <div className="space-y-3 border-b border-[#283440] p-4">
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Customer</label>
            <select value={customerId} onChange={(e) => setCustomerId(e.target.value)} className="h-10 w-full rounded-lg border border-[#34414e] bg-[#171f29] px-3 text-xs text-white outline-none focus:border-orange-500"><option value="">Walk-in customer</option>{customers.map((c) => <option value={c.id} key={c.id}>{c.name} · {c.state_name}</option>)}</select>
          </div>
          <div className="max-h-[310px] min-h-[120px] space-y-2 overflow-y-auto p-4">
            {!cart.length ? <div className="grid min-h-[118px] place-items-center text-center text-xs text-slate-500"><div><ShoppingBag size={24} className="mx-auto mb-2 opacity-40"/>Add products to start this sale.</div></div> : null}
            {cart.map(({ product, qty }) => (
              <div key={product.id} className="flex items-center gap-2 rounded-xl border border-[#283440] bg-[#171f29] p-3">
                <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-slate-100">{product.name}</p><p className="mt-1 text-[10px] text-slate-500">{money(product.sale_price)} · GST {product.gst_rate}%</p></div>
                <div className="flex items-center gap-1 rounded-lg border border-[#34414e] bg-[#101720] p-1"><button onClick={() => setQty(product.id, qty - 1)} className="grid h-6 w-6 place-items-center rounded text-slate-400 hover:bg-white/10" aria-label={`Reduce ${product.name}`}><Minus size={12}/></button><span className="w-6 text-center text-xs font-bold tabular-nums">{qty}</span><button onClick={() => setQty(product.id, qty + 1)} className="grid h-6 w-6 place-items-center rounded text-slate-400 hover:bg-white/10" aria-label={`Increase ${product.name}`}><Plus size={12}/></button></div>
                <button onClick={() => remove(product.id)} className="rounded p-1 text-slate-600 hover:text-rose-400" aria-label={`Remove ${product.name}`}><X size={14}/></button>
              </div>
            ))}
          </div>
          <div className="space-y-2 border-t border-[#283440] px-5 py-4 text-xs">
            <div className="flex justify-between text-slate-400"><span>Subtotal</span><span className="tabular-nums">{money(totals.subtotal)}</span></div>
            <div className="flex justify-between text-slate-400"><span>{interState ? 'IGST' : 'Estimated GST'}</span><span className="tabular-nums">{money(totals.tax)}</span></div>
            {totals.roundOff !== 0 ? <div className="flex justify-between text-slate-400"><span>Round off</span><span className="tabular-nums">{money(totals.roundOff)}</span></div> : null}
            <div className="flex justify-between border-t border-[#283440] pt-3 text-base font-extrabold"><span>Total</span><span className="tabular-nums text-orange-400">{money(totals.total)}</span></div>
          </div>
          <div className="space-y-3 border-t border-[#283440] px-4 pb-4 pt-3">
            <div className="flex items-center justify-between"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Payment methods</p><button onClick={addTender} className="text-[10px] font-bold text-orange-400 hover:text-orange-300">＋ Split payment</button></div>
            {tenders.map((row, index) => (
              <div key={index} className="grid grid-cols-[110px_1fr_28px] gap-2">
                <select value={row.mode} onChange={(e) => updateTender(index, { mode: e.target.value as Mode })} className="h-9 rounded-lg border border-[#34414e] bg-[#171f29] px-2 text-[10px] text-white outline-none"><option value="CASH">Cash</option><option value="UPI">UPI</option><option value="CARD">Card</option><option value="BANK">Bank</option><option value="CHEQUE">Cheque</option></select>
                <input inputMode="decimal" value={row.amount} onChange={(e) => updateTender(index, { amount: e.target.value })} placeholder="Amount received" className="h-9 min-w-0 rounded-lg border border-[#34414e] bg-[#171f29] px-2.5 text-xs text-white outline-none placeholder:text-slate-600 focus:border-orange-500" aria-label={`Amount for ${row.mode}`} />
                <button onClick={() => setTenders((current) => current.filter((_, i) => i !== index))} disabled={tenders.length === 1} className="grid place-items-center rounded-lg text-slate-600 hover:text-rose-400 disabled:opacity-20" aria-label="Remove payment method"><X size={14}/></button>
              </div>
            ))}
            {tenders.some((row) => row.mode === 'UPI' || row.mode === 'CARD' || row.mode === 'CHEQUE') ? <p className="text-[10px] leading-4 text-slate-500">This records how the customer says they paid; it does not verify a UPI, card or bank transfer.</p> : null}
            <div className="flex items-center justify-between text-[11px]"><span className="text-slate-400">Recorded now</span><span className="font-semibold tabular-nums text-slate-200">{money(tenderTotal)}</span></div>
            <div className="flex items-center justify-between text-[11px]"><span className="text-slate-400">Balance due</span><span className={`font-bold tabular-nums ${balance > 0 ? 'text-amber-300' : 'text-emerald-300'}`}>{money(Math.max(0, balance))}</span></div>
            {error ? <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">{error}</p> : null}
            <button onClick={checkout} disabled={busy || !cart.length || tenderTotal > totals.total + 0.009} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-orange-500 text-sm font-bold text-white shadow-lg shadow-orange-950/30 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40">{busy ? <><Loader2 size={16} className="animate-spin"/>Saving sale…</> : <><CheckCircle2 size={16}/>Save sale · {money(totals.total)}</>}</button>
            <p className="text-center text-[9px] leading-4 text-slate-600">Online-only demo workflow. No receipt printing, offline queue or payment gateway is connected.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
