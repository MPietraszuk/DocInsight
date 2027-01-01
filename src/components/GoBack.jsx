import "./GoBack.css";

function GoBack({ onGoBack, placement = "top" }) {
  return (
    <div className={`go-back go-back--${placement}`}>
      <button
        type="button"
        className="go-back-btn"
        onClick={onGoBack}
        aria-label="Go back to start"
      >
        <span className="go-back-icon" aria-hidden="true">
          ←
        </span>
        <span>Go Back</span>
      </button>
    </div>
  );
}

export default GoBack;
