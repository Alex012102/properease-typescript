import { useState } from "react";
import { supabase } from "../../services/supabaseClient";
import { useModal } from "../../store/ModalContext";
import { uploadFiles, deleteFiles } from "../../lib/supabase/fileUpload";
import type { UploadedFile } from "../../lib/supabase/fileUpload";
import type { Property } from "../../types/propertyType";
import Modal from "../Modal";
import { X, ImagePlus } from "lucide-react";

const PROPERTY_TYPES = [
  { label: "Single Family Home", value: "single family home" },
  { label: "Multifamily Home", value: "multifamily home" },
  { label: "Condominium", value: "condominium" },
] as const;

const BUCKET = "property_images";

interface PropertyFormProps {
  property?: Property;
  onClose: () => void;
  onSuccess: () => void;
}

export default function PropertyForm({
  property,
  onClose,
  onSuccess,
}: PropertyFormProps) {
  const { user } = useModal();
  const isEditing = !!property;

  const [name, setName] = useState(property?.name ?? "");
  const [address, setAddress] = useState(property?.address ?? "");
  const [city, setCity] = useState(property?.city ?? "");
  const [state, setState] = useState(property?.state ?? "");
  const [zip, setZip] = useState(property?.zip ?? "");
  const [propertyType, setPropertyType] = useState(
    property?.property_type ?? "",
  );
  const [existingImages, setExistingImages] = useState<UploadedFile[]>(
    property?.images ?? [],
  );
  const [removedPaths, setRemovedPaths] = useState<string[]>([]);
  const [stagedFiles, setStagedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (!selected.length) return;
    setStagedFiles((prev) => [...prev, ...selected]);
    setPreviews((prev) => [
      ...prev,
      ...selected.map((f) => URL.createObjectURL(f)),
    ]);
    e.target.value = "";
  };

  const removeStagedFile = (index: number) => {
    URL.revokeObjectURL(previews[index]);
    setStagedFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (image: UploadedFile) => {
    setExistingImages((prev) => prev.filter((img) => img.path !== image.path));
    setRemovedPaths((prev) => [...prev, image.path]);
  };

  async function handleSubmit() {
    setLoading(true);
    setError(null);
    try {
      if (removedPaths.length) await deleteFiles(removedPaths, BUCKET);

      const newUploads = stagedFiles.length
        ? await uploadFiles(stagedFiles, BUCKET, user?.id)
        : [];

      const images = [...existingImages, ...newUploads];
      const fields = {
        name,
        address,
        city,
        state,
        zip,
        property_type: propertyType,
        images,
      };

      const { error: dbError } = isEditing
        ? await supabase.from("properties").update(fields).eq("id", property.id)
        : await supabase
            .from("properties")
            .insert({ ...fields, landlord_id: user?.id });

      if (dbError) throw new Error(dbError.message);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const allImages = [
    ...existingImages.map((img) => ({
      src: img.url,
      label: img.name,
      existing: true as const,
      ref: img,
    })),
    ...previews.map((src, i) => ({
      src,
      label: `preview-${i}`,
      existing: false as const,
      index: i,
    })),
  ];

  return (
    <Modal
      title={isEditing ? "Edit Property" : "Add Property"}
      description={
        isEditing
          ? "Update property details"
          : "Add a new property under management"
      }
      onClose={onClose}
    >
      <div className="flex flex-col gap-5">
        {/* Property Name */}
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Property Name
          </p>
          <input
            type="text"
            placeholder="e.g. Sunset Apartments"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
        </div>

        {/* Address */}
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Address
          </p>
          <input
            type="text"
            placeholder="Street address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
          <div className="grid grid-cols-3 gap-2 mt-1">
            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-border rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
            <input
              type="text"
              placeholder="State"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full border border-border rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
            <input
              type="text"
              placeholder="Zip"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="w-full border border-border rounded-lg px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Property Type */}
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Property Type
          </p>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          >
            <option value="" disabled>
              Select a type...
            </option>
            {PROPERTY_TYPES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Images */}
        <div className="flex flex-col gap-1.5">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Images
          </p>
          {allImages.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-1">
              {allImages.map((img) => (
                <div key={img.src} className="relative w-20 h-20">
                  <img
                    src={img.src}
                    alt={img.label}
                    className={`w-full h-full object-cover rounded-lg ${!img.existing ? "opacity-75" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      img.existing
                        ? removeExistingImage(img.ref)
                        : removeStagedFile(img.index)
                    }
                    className="absolute -top-1.5 -right-1.5 bg-red-500 text-white rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
          <label className="flex items-center gap-2 cursor-pointer w-fit text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ImagePlus className="w-4 h-4" />
            Add images
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
          </label>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          onClick={handleSubmit}
          disabled={loading || !name}
          className="w-full bg-primary text-white rounded-lg px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Saving..." : isEditing ? "Save Changes" : "Add Property"}
        </button>
      </div>
    </Modal>
  );
}
