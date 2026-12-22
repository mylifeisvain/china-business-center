import { NoticesManager } from "@/components/admin/notices-manager";
import { listNotices } from "@/lib/repositories/notices";

export default async function AdminNoticesPage() {
  return <NoticesManager initialNotices={await listNotices()} />;
}
