import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState, useEffect } from "react";
import Loader from "./Loader";
import ReactMarkdown from "react-markdown";
import "./Summary.css";

function Summary({ file }) {
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" });
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState("idle");

  async function getSummary() {
    setStatus("loading");
    try {
      const result = await model.generateContent([
        {
          inlineData: {
            data: file.data,
            mimeType: file.type,
          },
        },
        {
          text: "Summarize this document and provide key insights and information extracted from the content.",
        },
      ]);
      setStatus("success");
      setSummary(result.response.text());
    } catch (error) {
      setStatus("error");
    }
  }

  useEffect(() => {
    if (status === "idle") {
      getSummary();
    }
  }, [status]);

  return (
    <section className="summary">
      <img src={file.imageUrl} alt={file.name} />
      <h2>Summary</h2>
      {status === "loading" ? (
        <Loader />
      ) : status === "success" ? (
        <div className="summary-content">
          <ReactMarkdown>{summary}</ReactMarkdown>
        </div>
      ) : status === "error" ? (
        <p>Error generating summary. Please try again.</p>
      ) : null}
    </section>
  );
}

export default Summary;
