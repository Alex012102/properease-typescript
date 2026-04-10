// /src/components/forms/AddPropertyForm.tsx

import { useState } from "react";
import { supabase } from "../../services/supabaseClient";
import { useModal } from "../../store/ModalContext";
import { uploadFiles, deleteFiles } from "../../lib/supabase/fileUpload";
import type { UploadedFile } from "../../lib/supabase/fileUpload";
import type { FormProps } from ".";
import type { Property } from "../../types/propertyType";
import { X, ImagePlus } from "lucide-react";

const PROPERTY_TYPES = [
  { label: "Single Family Home", value: "single family home" },
  { label: "Multifamily Home", value: "multifamily home" },
  { label: "Condominium", value: "condominium" },
] as const;

const BUCKET = "property_images";

export default function PropertyForm({ onSuccess, payload }: FormProps) {
  const { user } = useModal();
  const property = payload as Property | undefined;
  const isEditing = !!property;

  const [name, setName] = useState(property?.name ?? "");
  const [address, setAddress] = useState(property?.address ?? "");
  const [city, setCity] = useState(property?.city ?? "");
  const [state, setState] = useState(property?.state ?? "");
  const [zip, setZip] = useState(property?.zip ?? "");
  const [propertyType, setPropertyType] = useState(
    property?.property_type ?? "",
  );

  // Existing images from DB (edit mode) — removals are tracked separately
  const [existingImages, setExistingImages] = useState<UploadedFile[]>(
    property?.images ?? [],
  );
  const [removedPaths, setRemovedPaths] = useState<string[]>([]);

  // New files staged for upload on submit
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
    // Reset input so the same file can be re-selected if removed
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
      // Delete removed images from storage
      if (removedPaths.length) {
        await deleteFiles(removedPaths, BUCKET);
      }

      // Upload new images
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
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Image upload */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium">Images</label>

        {/* Existing images (edit mode) */}
        {existingImages.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {existingImages.map((img) => (
              <div key={img.path} className="relative w-20 h-20">
                <img
                  src={img.url}
                  alt={img.name}
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removeExistingImage(img)}
                  className="absolute -top-1.5 -right-1.5 bg-destructive text-white rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Staged previews */}
        {previews.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {previews.map((src, i) => (
              <div key={src} className="relative w-20 h-20">
                <img
                  src={src}
                  alt={`preview-${i}`}
                  className="w-full h-full object-cover rounded-lg opacity-80"
                />
                <button
                  type="button"
                  onClick={() => removeStagedFile(i)}
                  className="absolute -top-1.5 -right-1.5 bg-destructive text-white rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* File input */}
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
      <input
        type="text"
        placeholder="Property Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="input"
      />
      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="input"
      />
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="State"
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="input"
        />
      </div>
      <input
        type="text"
        placeholder="Zip Code"
        value={zip}
        onChange={(e) => setZip(e.target.value)}
        className="input"
      />
      <select
        value={propertyType}
        onChange={(e) => setPropertyType(e.target.value)}
        className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-white"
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

      {error && <p className="text-sm text-destructive">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading || !name}
        className="btn-primary"
      >
        {loading ? "Saving..." : isEditing ? "Save Changes" : "Add Property"}
      </button>
    </div>
  );
}
