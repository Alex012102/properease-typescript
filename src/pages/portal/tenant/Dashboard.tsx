// src/pages/portal/tenant/Dashboard.tsx
export default function TenantDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Tenant Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <p className="text-gray-500">Current Rent</p>
          <p className="text-xl font-semibold">$0</p>
        </div>

        <div className="p-4 bg-white rounded shadow">
          <p className="text-gray-500">Next Due Date</p>
          <p className="text-xl font-semibold">N/A</p>
        </div>
      </div>
    </div>
  );
}
