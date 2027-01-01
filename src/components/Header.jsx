import { useState } from "react";
import logo from "../assets/DocInsightLogo.png";
import "./Header.css";

function Header({ apiKey = "", onApiKeyChange }) {
  const [showKey, setShowKey] = useState(false);

  return (
    <header className="header">
      <div className="header-brand">
        <img src={logo} alt="DocInsight Logo" className="header-logo" />
      </div>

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
      )}

      <hr />
    </header>
  );
}

export default Header;
