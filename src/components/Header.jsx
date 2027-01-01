import { useState } from "react";
import logo from "../assets/DocInsightLogo.png";
import "./Header.css";

function Header({
  apiKey = "",
  onApiKeyChange,
  onGoHome,
  onGetApiKeyClick,
  onFeedbackClick,
}) {
  const [showKey, setShowKey] = useState(false);

  function handleFeedback() {
    if (onFeedbackClick) {
      onFeedbackClick();
      return;
    }
    window.open(
      "mailto:feedback@docinsight.app?subject=DocInsight%20Feedback",
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <header className="header">
      <nav className="menu-bar" aria-label="Primary navigation">
        <div className="header-brand">
          <button
            type="button"
            className="header-logo-btn"
            onClick={onGoHome}
            aria-label="DocInsight home"
          >
            <img src={logo} alt="DocInsight Logo" className="header-logo" />
          </button>
        </div>

        <div className="menu-actions">
          <button
            type="button"
            className="get-api-key-btn"
            onClick={onGetApiKeyClick}
          >
            Get API Key
          </button>
          <button
            type="button"
            className="feedback-btn"
            onClick={handleFeedback}
          >
            Feedback
          </button>
        </div>
      </nav>

      {onApiKeyChange && (
        <div className="header-api-key">
          <label htmlFor="api-key-input" className="sr-only">
            API Key
          </label>
          <input
            id="api-key-input"
            type={showKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value.trim())}
            placeholder="Paste API key (session only)"
            autoComplete="off"
            spellCheck={false}
          />
          <div className="header-api-key-actions">
            <button type="button" onClick={() => setShowKey((prev) => !prev)}>
              {showKey ? "Hide" : "Show"}
            </button>
            {apiKey && (
              <button
                type="button"
                onClick={() => {
                  setShowKey(false);
                  onApiKeyChange("");
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      <hr />
    </header>
  );
}

export default Header;
