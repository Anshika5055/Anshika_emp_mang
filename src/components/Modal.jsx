import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "unset");
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-lg w-full max-w-md">
        <div className="flex justify-between p-4 border-b">
          <h2 className="font-semibold">{title}</h2>
          <button onClick={onClose}><X /></button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

