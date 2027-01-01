import { useEffect } from "react";
import "./GetAPIKey.css";

function GetAPIKey({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="get-api-key-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="get-api-key-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="get-api-key-page">
        <div className="get-api-key-header">
          <h2 id="get-api-key-title">Get API Key</h2>
          <button
            type="button"
            className="get-api-key-close-btn"
            onClick={onClose}
            aria-label="Close Get API Key page"
          >
            ×
          </button>
        </div>

        <div className="get-api-key-content">
          <p>Hello World</p>
        </div>
      </div>
    </div>
  );
}

export default GetAPIKey;
