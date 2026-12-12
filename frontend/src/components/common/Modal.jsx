
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function Modal({ title, onClose, children }) {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCloseRef.current?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return createPortal(
    <div
      className="tp-popup-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className="tp-popup-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="tp-popup-topbar">
          <h3>{title}</h3>

          <button
            type="button"
            className="tp-popup-close"
            onClick={onClose}
            aria-label="Close popup"
          >
            <X size={21} />
          </button>
        </div>

        <div className="tp-popup-content">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
