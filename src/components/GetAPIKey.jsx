import { useEffect } from "react";
import "./GetAPIKey.css";

const AI_STUDIO_KEYS_URL = "https://aistudio.google.com/api-keys";
const AI_STUDIO_DOCS_URL = "https://aistudio.google.com/docs/api-key";
const AI_STUDIO_BILLING_URL = "https://aistudio.google.com/docs/billing";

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
          <div>
            <h2 id="get-api-key-title">Get a Gemini API Key</h2>
            <p className="get-api-key-subtitle">
              Create your own key in Google AI Studio for DocInsight (BYOK).
            </p>
          </div>
          <button
            type="button"
            className="get-api-key-close-btn"
            onClick={onClose}
            aria-label="Close Get API Key guide"
          >
            ×
          </button>
        </div>

        <div className="get-api-key-content">
          <div className="get-api-key-cta-row">
            <a
              href={AI_STUDIO_KEYS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="get-api-key-primary-link"
            >
              Open Google AI Studio API Keys
            </a>
            <a
              href={AI_STUDIO_DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="get-api-key-secondary-link"
            >
              Key Docs
            </a>
          </div>

          <section
            className="get-api-key-section"
            aria-labelledby="prereqs-heading"
          >
            <h3 id="prereqs-heading">What You Need First</h3>
            <ul className="get-api-key-list">
              <li>
                A Google Account (you must meet age/eligibility requirements).
              </li>
              <li>
                Acceptance of Google AI Studio terms if it is your first visit.
              </li>
              <li>
                A Google Cloud project (AI Studio may create a default project
                or let you import an existing one).
              </li>
              <li>
                Optional billing setup if you need paid-tier models or higher
                rate limits (see note below).
              </li>
            </ul>
          </section>

          <section
            className="get-api-key-section"
            aria-labelledby="steps-heading"
          >
            <h3 id="steps-heading">Step-by-Step Instructions</h3>
            <ol className="get-api-key-steps">
              <li>
                <strong>Sign in to Google AI Studio:</strong> Open the API Keys
                page and sign in with the Google account that should own the
                project.
              </li>
              <li>
                <strong>Select or import a project:</strong> Use the default
                project for quick testing, or go to{" "}
                <em>Projects → Import projects</em> if your project is not
                listed.
              </li>
              <li>
                <strong>Create the API key:</strong> Click{" "}
                <em>Create API key</em>, choose your project, and generate the
                key (new keys created in AI Studio are auth keys).
              </li>
              <li>
                <strong>Copy &amp; paste into DocInsight:</strong> Copy the key
                immediately, return to DocInsight, and paste it into the
                header&apos;s session-only API key field.
              </li>
              <li>
                <strong>Verify activation:</strong> If your very first request
                returns a temporary auth error, wait up to a minute and retry.
              </li>
            </ol>
          </section>

          <section
            className="get-api-key-section"
            aria-labelledby="tiers-heading"
          >
            <h3 id="tiers-heading">Free vs. Paid Tier Notes</h3>
            <p className="get-api-key-note">
              Creating a key is free, and eligible projects can start on the
              free tier subject to rate limits and verification. Paid tiers
              require linking billing (prepay credits typically start at $5 for
              Tier 1).{" "}
              <a
                href={AI_STUDIO_BILLING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Review billing &amp; tiers
              </a>
              .
            </p>
          </section>

          <section
            className="get-api-key-callout"
            aria-label="Security best practices"
          >
            <h3>Best Practices &amp; Security</h3>
            <ul className="get-api-key-list">
              <li>
                <strong>Never paste keys in Feedback:</strong> Do not include
                your API key in bug reports or Google Form submissions.
              </li>
              <li>
                <strong>Restrict the key:</strong> Scope keys to the Gemini API
                where supported and rotate/revoke immediately if exposed.
              </li>
              <li>
                <strong>Use a dedicated key on shared devices:</strong> Clear
                the key when finished, and prefer backend environment variables
                (<code>GEMINI_API_KEY</code>) for production apps.
              </li>
              <li>
                <strong>Watch for dormant/blocked keys:</strong> Unrestricted
                dormant keys can be blocked—generate a fresh key if an old one
                stops working.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

export default GetAPIKey;
