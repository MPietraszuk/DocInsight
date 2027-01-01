import { Buffer } from "buffer";
import { useId, useState } from "react";
import documentIcon from "../assets/document-icon.png";
import "./FileUpload.css";

function FileUpload({ setFile }) {
  const inputId = useId();
  const [selectedName, setSelectedName] = useState("");
  const [error, setError] = useState("");

  async function handleFileUpload(event) {
    const rawFile = event.target.files?.[0];
    if (!rawFile) return;

    setError("");
    setSelectedName(rawFile.name);

    try {
      const buffer = await rawFile.arrayBuffer();
      const isPdf =
        rawFile.type === "application/pdf" || rawFile.type.includes("pdf");

      const file = {
        name: rawFile.name,
        size: rawFile.size,
        type: rawFile.type,
        data: Buffer.from(buffer).toString("base64"),
        imageUrl: isPdf ? documentIcon : URL.createObjectURL(rawFile),
      };

      setFile(file);
    } catch {
      setError("Could not read that file. Please try another PDF or image.");
    }
  }

  return (
    <section className="file-upload" aria-labelledby="get-started-heading">
      <h2 id="get-started-heading">Get Started</h2>
      <p className="file-upload-hint">
        Supports PDF, JPG, JPEG, and PNG on phones, tablets, and desktop.
      </p>

      <input
        id={inputId}
        className="file-upload-input"
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
        onChange={handleFileUpload}
      />

      <label htmlFor={inputId} className="choose-file-btn">
        Choose File
      </label>

      {selectedName && (
        <p className="file-upload-name" aria-live="polite">
          Selected: {selectedName}
        </p>
      )}
      {error && (
        <p className="file-upload-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

export default FileUpload;
