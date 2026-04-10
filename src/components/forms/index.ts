import type { ComponentType } from "react";
import type { FormKey } from "../../lib/constants/forms";
import type { Property } from "../../types/propertyType";
import PropertyForm from "./PropertyForm";

export interface FormProps {
  onSuccess: () => void;
  payload?: unknown;
}

export type { Property };

export const formComponents: Record<FormKey, ComponentType<FormProps>> = {
  addProperty: PropertyForm,
  editProperty: PropertyForm,
};
