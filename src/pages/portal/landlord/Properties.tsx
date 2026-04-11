import { useEffect, useState } from "react";
import { supabase } from "../../../services/supabaseClient";
import { useAuth } from "../../../store/AuthProvider";
import type { Property } from "../../../types/propertyType";
import PropertyForm from "../../../components/forms/PropertyForm";
import PropertyDetailModal from "../../../components/PropertyDetailModal";
import ConfirmationModal from "../../../components/ConfirmationModal";
import StatusBadge from "../../../components/StatusBadge";
import { Plus, MapPin, Bed, Bath, Maximize, Building2 } from "lucide-react";

type ModalState = "add" | "edit" | "detail" | "delete" | null;

export default function Properties() {
  const { user } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Property | null>(null);
  const [modalState, setModalState] = useState<ModalState>(null);

  const fetchProperties = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("landlord_id", user.id);
    if (error) console.error(error);
    else setProperties(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchProperties();
  }, [user]);

  const open = (state: ModalState, property?: Property) => {
    setSelected(property ?? null);
    setModalState(state);
  };
  const close = () => {
    setSelected(null);
    setModalState(null);
  };

  const handleDelete = async () => {
    if (!selected) return;
    const { error } = await supabase
      .from("properties")
      .delete()
      .eq("id", selected.id);
    if (error) return console.error(error);
    setProperties((prev) => prev.filter((p) => p.id !== selected.id));
    close();
  };

  if (loading) return <div>Loading properties...</div>;

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-2xl font-bold">Your Properties</h2>
        <button
          className="flex p-2 px-3 items-center gap-1 text-white bg-primary rounded-xl cursor-pointer hover:shadow-lg transition-shadow duration-300"
          onClick={() => open("add")}
        >
          <Plus size={20} /> Add Property
        </button>
      </div>

      {properties.length === 0 ? (
        <p>No properties found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {properties.map((property) => (
            <div
              key={property.id}
              onClick={() => open("detail", property)}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300 group cursor-pointer"
            >
              <div className="h-40 bg-muted relative overflow-hidden">
                {property.images?.length ? (
                  <img
                    src={property.images[0].url}
                    alt={property.images[0].name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-muted-foreground/30" />
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <StatusBadge status={property.status ?? "Vacant"} />
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-sm">{property.name}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {property.address}
                      {property.city ? `, ${property.city}` : ""}
                    </p>
                  </div>
                  <p className="text-lg font-bold text-primary">
                    ${property.monthly_rent?.toLocaleString()}
                    <span className="text-xs font-normal text-muted-foreground">
                      /mo
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border text-xs text-muted-foreground">
                  {property.bedrooms != null && (
                    <span className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5" /> {property.bedrooms} bed
                    </span>
                  )}
                  {property.bathrooms != null && (
                    <span className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5" /> {property.bathrooms} bath
                    </span>
                  )}
                  {property.sqft != null && (
                    <span className="flex items-center gap-1">
                      <Maximize className="w-3.5 h-3.5" /> {property.sqft} sqft
                    </span>
                  )}
                  {property.property_type && (
                    <span className="ml-auto text-xs bg-muted px-2 py-0.5 rounded-full">
                      {property.property_type}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalState === "add" && (
        <PropertyForm onClose={close} onSuccess={fetchProperties} />
      )}
      {modalState === "edit" && selected && (
        <PropertyForm
          property={selected}
          onClose={close}
          onSuccess={fetchProperties}
        />
      )}
      {modalState === "detail" && selected && (
        <PropertyDetailModal
          property={selected}
          onClose={close}
          onEdit={() => open("edit", selected)}
          onDelete={() => open("delete", selected)}
        />
      )}
      {modalState === "delete" && selected && (
        <ConfirmationModal
          message={`"${selected.name}" will be permanently deleted.`}
          onConfirm={handleDelete}
          onCancel={() => open("detail", selected)}
        />
      )}
    </div>
  );
}
