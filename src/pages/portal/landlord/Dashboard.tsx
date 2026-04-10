// src/pages/portal/landlord/Dashboard.tsx
// Dashboard Page in landlord portal
import ValueCard from "../../../components/ValueCard";
import { useAuth } from "../../../store/AuthProvider";
import { CreditCard, House, Users } from "lucide-react";

export default function LandlordDashboard() {
  const { user } = useAuth();
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome, {user.user_metadata.first_name}
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">Here's your portfolio overview.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ValueCard
          title="Total Properties"
          value="4"
          icon={House}
          note="1 occupied • 0 vacant"
          color="secondary"
        />
        <ValueCard
          title="Active Tenants"
          value="4"
          icon={Users}
          note="1 total tenants"
          color="primary"
        />
        <ValueCard
          title="Monthly Revenue"
          value="4"
          icon={CreditCard}
          note="1 payments pending"
          color="success"
        />
        <ValueCard
          title="Open Requests"
          value="4"
          icon={House}
          note="maintenance items"
          color="destructive"
        />
      </div>
    </div>
  );
}
