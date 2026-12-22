import { ResourcesManager } from "@/components/admin/resources-manager";
import { listResources } from "@/lib/repositories/resources";

export default async function AdminResourcesPage() {
  return <ResourcesManager initialResources={await listResources()} />;
}
