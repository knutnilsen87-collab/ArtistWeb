import { AdminCockpit } from "@/components/AdminCockpit";
import { getDashboard } from "@/lib/store";

export default async function AdminPage() {
  const { data, activeRelease } = await getDashboard();
  return <AdminCockpit initialData={data} activeReleaseId={activeRelease?.id} />;
}
