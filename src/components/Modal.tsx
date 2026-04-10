// src/components/Modal.tsx
// shared shell, used by both FormModal and ConfirmationModal

import { X } from "lucide-react";

interface ModalProps {
  title: string;
  description?: string;
  size?: "sm" | "md" | "lg";
  onClose: () => void;
  children: React.ReactNode;
}

export default function Modal({
  title,
  description,
  size = "md",
  onClose,
  children,
}: ModalProps) {
  const maxWidth = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-3xl" }[size];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div
        className={`bg-white rounded-xl p-6 w-full ${maxWidth} shadow-lg max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-medium">{title}</h2>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          <button onClick={onClose}>
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
