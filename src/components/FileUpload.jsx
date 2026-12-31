import { Buffer } from "buffer";

function FileUpload({ setFile }) {
  async function handleFileUpload(event) {
    const fileUpload = await event.target.files[0].arrayBuffer();
    const file = {
      name: event.target.files[0].name,
      size: event.target.files[0].size,
      type: event.target.files[0].type,
      data: Buffer.from(fileUpload).toString("base64"),
      imageUrl: event.target.files[0].type.includes("pdf")
        ? "/src/assets/document-icon.png"
        : URL.createObjectURL(event.target.files[0]),
    };

    setFile(file);
  }

  return (
    <section>
      <h2>Get Started</h2>
      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        onChange={handleFileUpload}
      />
    </section>
  );
}

export default FileUpload;
