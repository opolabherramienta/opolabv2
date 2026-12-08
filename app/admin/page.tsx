import { AdminPanel } from "@/components/admin/AdminPanel";
import { loadAdminPanel } from "@/lib/admin/overview";
import { requireAdmin } from "@/lib/auth/authorization";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { supabase } = await requireAdmin();

  return <AdminPanel panel={await loadAdminPanel(supabase)} />;
}
