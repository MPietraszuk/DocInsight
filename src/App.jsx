import { useEffect, useState } from "react";
import Header from "./components/Header";
import FileUpload from "./components/FileUpload";
import GoBack from "./components/GoBack";
import Summary from "./components/Summary";
import Chat from "./components/Chat";
import Feedback from "./components/Feedback";
import GetAPIKey from "./components/GetAPIKey";
import Footer from "./components/Footer";

const STORAGE_KEY = "docinsight_api_key";

function App() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isGetApiKeyOpen, setIsGetApiKeyOpen] = useState(false);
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

  function handleGoBack() {
    if (uploadedFile?.imageUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(uploadedFile.imageUrl);
    }
    setUploadedFile(null);
  }

  return (
    <main className="container">
      <Header
        apiKey={apiKey}
        onApiKeyChange={setApiKey}
        onGoHome={handleGoBack}
        onGetApiKeyClick={() => setIsGetApiKeyOpen(true)}
        onFeedbackClick={() => setIsFeedbackOpen(true)}
      />
      {uploadedFile ? (
        <>
          <GoBack onGoBack={handleGoBack} placement="top" />
          <Summary file={uploadedFile} apiKey={apiKey} />
          <Chat file={uploadedFile} apiKey={apiKey} />
          <GoBack onGoBack={handleGoBack} placement="bottom" />
        </>
      ) : (
        <FileUpload setFile={setUploadedFile} />
      )}
      <GetAPIKey
        isOpen={isGetApiKeyOpen}
        onClose={() => setIsGetApiKeyOpen(false)}
      />
      <Feedback
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
      <Footer />
    </main>
  );
}

export default App;
