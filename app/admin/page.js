import AdminGate from "./AdminGate";

export const metadata = {
  title: "Staff entrance · Salsof Space",
  robots: { index: false, follow: false }
};

export default function AdminPage() {
  return <AdminGate />;
}
