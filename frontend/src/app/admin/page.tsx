import { buildMetadata } from "@/lib/seo";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata = buildMetadata({
  title: "Staff Admin | BridgeBee",
  description: "Protected BridgeBee staff dashboard.",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return <AdminDashboard />;
}
