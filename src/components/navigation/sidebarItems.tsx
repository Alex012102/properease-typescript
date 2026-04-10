// src/components/navigation/sidebarItems.ts
import {
  Home,
  FileText,
  Users,
  CreditCard,
  Wrench,
  Mail,
  Settings,
  File,
} from "lucide-react";

export type SidebarItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
};

export const landlordSidebar: SidebarItem[] = [
  { label: "Dashboard", path: "/portal", icon: <Home size={20} /> },
  {
    label: "Properties",
    path: "/portal/properties",
    icon: <FileText size={20} />,
  },
  { label: "Tenants", path: "/portal/tenants", icon: <Users size={20} /> },
  {
    label: "Payments",
    path: "/portal/payments",
    icon: <CreditCard size={20} />,
  },
  {
    label: "Maintenance",
    path: "/portal/maintenance",
    icon: <Wrench size={20} />,
  },
  { label: "Documents", path: "/portal/documents", icon: <File size={20} /> },
  { label: "Settings", path: "/portal/settings", icon: <Settings size={20} /> },
];

export const tenantSidebar: SidebarItem[] = [
  { label: "Dashboard", path: "/portal", icon: <Home size={20} /> },
  { label: "Rent", path: "/portal/rent", icon: <CreditCard size={20} /> },
  {
    label: "Maintenance",
    path: "/portal/maintenance",
    icon: <Wrench size={20} />,
  },
  { label: "Lease", path: "/portal/lease", icon: <FileText size={20} /> },
  { label: "Messages", path: "/portal/messages", icon: <Mail size={20} /> },
  { label: "Settings", path: "/portal/settings", icon: <Settings size={20} /> },
];
