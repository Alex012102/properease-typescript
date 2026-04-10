import { useAuth } from "../../store/AuthProvider";
import LandlordDashboard from "./landlord/Dashboard";
import TenantDashboard from "./tenant/Dashboard";

export default function PortalHome() {
  const { role, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (role === "landlord") return <LandlordDashboard />;
  if (role === "tenant") return <TenantDashboard />;

  return <div>No role assigned</div>;
}
