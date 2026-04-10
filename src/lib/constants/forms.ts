// /src/lib/constants/forms.ts
// Registry of input forms

export type FormKey = "addProperty" | "editProperty";
//   | "addTenant"
//   | "addPayment"
//   | "addWorkOrder"
//   | "addDocuments";

export const formRegistry: Record<
  FormKey,
  { title: string; description?: string }
> = {
  addProperty: {
    title: "Add Property",
    description: "Add a new property under management",
  },
  editProperty: {
    title: "Edit Property",
    description: "Update property details",
  },
  // addTenant: { title: 'Add Tenant', description: 'Add a new tenant'},
  // addPayment: { title: 'Add Payment', description: 'Add a new record of payment'},
  // addWorkOrder: { title: 'Add Work Order', description: 'Add a new request for maintenance'},
  // addDocuments: { title: 'Add Documents', description: 'Add a new document'},
};
