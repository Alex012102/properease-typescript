// /src/store/ModalContext.ts
// Context and logic form modals

import { createContext, useContext } from "react";
import type { User } from "@supabase/supabase-js";
import type { FormKey } from "../lib/constants/forms";

export interface ModalState {
  key: FormKey;
  payload?: unknown;
  onSuccess?: () => void;
}

interface ModalContextType {
  user: User | null;
  modal: ModalState | null;
  open: (key: FormKey, payload?: unknown, onSuccess?: () => void) => void;
  close: () => void;
}

export const ModalContext = createContext<ModalContextType | null>(null);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within PortalLayout");
  return ctx;
}
