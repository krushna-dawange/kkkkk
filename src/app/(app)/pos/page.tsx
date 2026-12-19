import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { getAuth, resolveOrgId, roleFor } from '@/lib/auth';
import { ensureSeeded } from '@/lib/bootstrap';
import { can } from '@/lib/rbac';
import { plain } from '@/lib/plain';
import PosTerminal from '@/components/pos-terminal';

export const dynamic = 'force-dynamic';

export default async function PosPage() {
  await ensureSeeded();
  const auth = await getAuth();
  if (!auth) redirect('/login');
  const orgId = await resolveOrgId(auth, new URL('/pos', 'http://internal'));
  if (!orgId || !can(roleFor(auth, orgId), 'invoice:create')) redirect('/dashboard');

  const org = db.prepare('SELECT state_code, state_name FROM organizations WHERE id = ?').get(orgId) as {
    state_code: string;
    state_name: string;
  };
  const products = db.prepare(
    `SELECT p.id, p.sku, p.name, p.unit, p.gst_rate, p.sale_price, p.image_url,
      COALESCE((SELECT SUM(il.qty) FROM inventory_levels il WHERE il.product_id = p.id AND il.org_id = p.org_id), 0) AS stock
     FROM products p WHERE p.org_id = ? AND p.status = 'ACTIVE' ORDER BY p.name`,
  ).all(orgId) as Array<{
    id: string; sku: string; name: string; unit: string; gst_rate: number;
    sale_price: number; image_url: string | null; stock: number;
  }>;
  const customers = db.prepare(
    'SELECT id, name, state_code, state_name FROM customers WHERE org_id = ? ORDER BY name',
  ).all(orgId) as Array<{ id: string; name: string; state_code: string; state_name: string }>;

  return <PosTerminal products={plain(products)} customers={plain(customers)} orgState={{ code: org.state_code, name: org.state_name }} />;
}
