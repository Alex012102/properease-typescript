import { useState } from "react";
import Modal from "./Modal";
import StatusBadge from "./StatusBadge";
import type { Property } from "../types/propertyType";
import {
  MapPin,
  Bed,
  Bath,
  Maximize,
  Building2,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Users,
  Wrench,
  Pencil,
  Trash2,
} from "lucide-react";

interface PropertyDetailModalProps {
  property: Property;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

function ImageCarousel({ images }: { images: Property["images"] }) {
  const [index, setIndex] = useState(0);

  if (!images?.length) {
    return (
      <div className="w-full h-64 bg-muted rounded-xl flex items-center justify-center">
        <Building2 className="w-16 h-16 text-muted-foreground/30" />
      </div>
    );
  }

  const prev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden bg-muted">
      <img
        src={images[index].url}
        alt={images[index].name}
        className="w-full h-full object-cover transition-opacity duration-300"
      />

      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-1 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-1 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === index ? "bg-white" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function SectionPlaceholder({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground/50 border border-dashed border-border rounded-xl">
      <Icon className="w-8 h-8 mb-2" />
      <p className="text-sm">No {label} yet</p>
    </div>
  );
}

export default function PropertyDetailModal({
  property,
  onClose,
  onEdit,
  onDelete,
}: PropertyDetailModalProps) {
  return (
    <Modal title={property.name} size="lg" onClose={onClose}>
      <div className="flex flex-col gap-6">
        {/* Status + Actions */}
        <div className="flex items-center justify-between">
          <StatusBadge status={property.status ?? "Occupied"} />
          <div className="flex items-center gap-3">
            <button
              onClick={onEdit}
              className="flex items-center gap-1.5 text-sm text-primary hover:underline font-medium"
            >
              <Pencil className="w-3.5 h-3.5" /> Edit
            </button>
            <button
              onClick={onDelete}
              className="flex items-center gap-1.5 text-sm text-destructive hover:underline font-medium"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete
            </button>
          </div>
        </div>

        {/* Carousel */}
        <ImageCarousel images={property.images} />

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Address
            </p>
            <p className="text-sm font-medium flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
              {property.address}
              {property.city ? `, ${property.city}` : ""}
              {property.state ? `, ${property.state}` : ""}
              {property.zip ? ` ${property.zip}` : ""}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Type
            </p>
            <p className="text-sm font-medium capitalize">
              {property.property_type || "—"}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Monthly Rent
            </p>
            <p className="text-sm font-medium flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-muted-foreground" />
              {property.monthly_rent?.toLocaleString() ?? "—"}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Units
            </p>
            <p className="text-sm font-medium">{property.units ?? "—"}</p>
          </div>

          <div className="flex items-center gap-4 col-span-2 pt-2 border-t border-border">
            {property.bedrooms != null && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Bed className="w-4 h-4" /> {property.bedrooms} bed
              </span>
            )}
            {property.bathrooms != null && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Bath className="w-4 h-4" /> {property.bathrooms} bath
              </span>
            )}
            {property.sqft != null && (
              <span className="flex items-center gap-1 text-sm text-muted-foreground">
                <Maximize className="w-4 h-4" /> {property.sqft} sqft
              </span>
            )}
          </div>
        </div>

        {/* Tenants */}
        <div>
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
            <Users className="w-4 h-4" /> Tenants
          </h3>
          <SectionPlaceholder icon={Users} label="tenants" />
        </div>

        {/* Work Orders */}
        <div>
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-3">
            <Wrench className="w-4 h-4" /> Work Orders
          </h3>
          <SectionPlaceholder icon={Wrench} label="work orders" />
        </div>
      </div>
    </Modal>
  );
}
