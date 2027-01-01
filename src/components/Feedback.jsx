import { useEffect, useState } from "react";
import "./Feedback.css";

const GOOGLE_FORM_VIEW_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdhx6pyB-k1HxJNf1BbOv9m1PkdgOEyuYfCeTGZbcB9bNQ_9w/viewform";
const GOOGLE_FORM_EMBED_URL = `${GOOGLE_FORM_VIEW_URL}?embedded=true`;
const EMBED_TIMEOUT_MS = 4500;

function Feedback({ isOpen, onClose, formUrl = GOOGLE_FORM_EMBED_URL }) {
  const [embedStatus, setEmbedStatus] = useState("loading"); // "loading" | "loaded" | "fallback"

  useEffect(() => {
    if (!isOpen) return;

    setEmbedStatus("loading");

    const timer = window.setTimeout(() => {
      setEmbedStatus((prev) => (prev === "loaded" ? prev : "fallback"));
    }, EMBED_TIMEOUT_MS);

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, formUrl]);

  if (!isOpen) return null;

  const showExternalLink = embedStatus === "fallback";

  return (
    <div
      className="feedback-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="feedback-modal">
        <div className="feedback-header">
          <div>
            <h2 id="feedback-modal-title">Send Feedback</h2>
            <p className="feedback-subtitle">
              Please do not paste your Gemini API key into the form.
            </p>
          </div>

          <div className="feedback-actions">
            {showExternalLink && (
              <a
                href={GOOGLE_FORM_VIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="feedback-external-link"
              >
                Open in new tab
              </a>
            )}
            <button
              type="button"
              className="feedback-close-btn"
              onClick={onClose}
              aria-label="Close feedback modal"
            >
              ×
            </button>
          </div>
        </div>

        <div className="feedback-frame-wrap">
          {embedStatus === "loading" && (
            <div className="feedback-status">Loading feedback form…</div>
          )}

          {showExternalLink ? (
            <div className="feedback-fallback">
              <p>
                The embedded form didn&apos;t display (often due to sign-in or
                browser privacy settings).
              </p>
              <div className="feedback-fallback-actions">
                <a
                  href={GOOGLE_FORM_VIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="feedback-external-link"
                >
                  Open in new tab
                </a>
                <button
                  type="button"
                  className="feedback-retry-btn"
                  onClick={() => setEmbedStatus("loading")}
                >
                  Retry embed
                </button>
              </div>
            </div>
          ) : (
            <iframe
              src={formUrl}
              title="DocInsight Feedback Form"
              loading="lazy"
              onLoad={() => setEmbedStatus("loaded")}
              onError={() => setEmbedStatus("fallback")}
            >
              Loading…
            </iframe>
          )}
        </div>
      </div>
    </div>
  );
}

export default Feedback;
