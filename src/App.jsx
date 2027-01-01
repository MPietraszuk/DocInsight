import Header from "./components/Header";
import FileUpload from "./components/FileUpload";
import Summary from "./components/Summary";
import Chat from "./components/Chat";
import { useEffect, useState } from "react";

const STORAGE_KEY = "docinsight_api_key";

function App() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [apiKey, setApiKey] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    try {
      if (apiKey) {
        sessionStorage.setItem(STORAGE_KEY, apiKey);
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted/private contexts
    }
  }, [apiKey]);

  return (
    <main className="container">
      <Header apiKey={apiKey} onApiKeyChange={setApiKey} />
      {uploadedFile ? (
        <>
          <Summary file={uploadedFile} apiKey={apiKey} />
          <Chat file={uploadedFile} apiKey={apiKey} />
        </>
      ) : (
        <FileUpload setFile={setUploadedFile} />
      )}
    </main>
  );
}

export default App;
