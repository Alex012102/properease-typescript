// /src/layouts/PortalLayout.tsx
// Construction of portal view portal with collapsable navigation

import { useState } from "react";
import { NavLink, Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../store/AuthProvider";
import { ModalContext } from "../store/ModalContext";
import FormModal from "../components/FormModal";
import type { ModalState } from "../store/ModalContext";
import {
  landlordSidebar,
  tenantSidebar,
} from "../components/navigation/sidebarItems";
import { Menu, X } from "lucide-react";

export default function PortalLayout() {
  const { role, user } = useAuth();
  const items = role === "landlord" ? landlordSidebar : tenantSidebar;
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState<ModalState | null>(null);

  if (!user) return <Navigate to="/login" />;

  return (
    <ModalContext.Provider
      value={{
        user,
        modal,
        open: (key, payload, onSuccess) =>
          setModal({ key, payload, onSuccess }),
        close: () => setModal(null),
      }}
    >
      <div className="flex h-screen overflow-hidden">
        {mobileOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
        <aside
          className={`
            fixed z-50 top-0 left-0 h-full bg-gray-900 text-white transition-all duration-300 flex flex-col
            ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0 lg:static
            ${collapsed ? "lg:w-20" : "lg:w-64"}
            w-64
          `}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            {!collapsed && <span className="text-xl font-bold">Portal</span>}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:block p-1 hover:bg-gray-700 rounded"
            >
              <Menu size={20} />
            </button>
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1 hover:bg-gray-700 rounded"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex-1 p-2 space-y-1">
            {items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-700 transition-colors ${
                    isActive ? "bg-gray-700 font-semibold" : ""
                  }`
                }
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="flex flex-col flex-1 w-full">
          <header className="flex items-center justify-between p-4 bg-white border-b lg:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded hover:bg-gray-100"
            >
              <Menu size={22} />
            </button>
            <h1 className="text-lg font-semibold capitalize">{role} Portal</h1>
          </header>
          <main className="flex-1 p-4 lg:p-6 overflow-auto bg-gray-100">
            <Outlet />
          </main>
        </div>
      </div>
      <FormModal />
    </ModalContext.Provider>
  );
}
