const statusStyles = {
  Occupied: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Vacant: "bg-amber-50 text-amber-700 border-amber-200",
  "Under Maintenance": "bg-blue-50 text-blue-700 border-blue-200",
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Past: "bg-gray-50 text-gray-600 border-gray-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Overdue: "bg-red-50 text-red-700 border-red-200",
  Partial: "bg-orange-50 text-orange-700 border-orange-200",
  Open: "bg-blue-50 text-blue-700 border-blue-200",
  "In Progress": "bg-purple-50 text-purple-700 border-purple-200",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Cancelled: "bg-gray-50 text-gray-600 border-gray-200",
  Draft: "bg-gray-50 text-gray-600 border-gray-200",
  Sent: "bg-blue-50 text-blue-700 border-blue-200",
  Low: "bg-gray-50 text-gray-600 border-gray-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  High: "bg-orange-50 text-orange-700 border-orange-200",
  Urgent: "bg-red-50 text-red-700 border-red-200",
};

type StatusKey = keyof typeof statusStyles;

interface StatusBadgeProps {
  status: StatusKey;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const style =
    statusStyles[status] || "bg-gray-50 text-gray-600 border-gray-200";

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style}`}
    >
      {status}
    </span>
  );
}
