import { createContext, useContext } from "react";
import type { User } from "@supabase/supabase-js";

interface ModalContextType {
  user: User | null;
}

export const ModalContext = createContext<ModalContextType | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within PortalLayout");
  return ctx;
}
