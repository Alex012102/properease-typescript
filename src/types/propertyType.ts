import type { UploadedFile } from "../lib/supabase/fileUpload";

type PropertyStatus = "Occupied" | "Vacant" | "Under Maintenance";

export type Property = {
  id: string;
  landlord_id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  property_type: string;
  images?: UploadedFile[];
  units: number;
  status: PropertyStatus;
  monthly_rent: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
};
