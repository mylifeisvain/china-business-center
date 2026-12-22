import { MembersManager } from "@/components/admin/members-manager";
import { listMembers } from "@/lib/repositories/members";

export default async function AdminMembersPage() {
  return <MembersManager initialMembers={await listMembers()} />;
}
