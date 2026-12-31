import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState, useEffect, useCallback } from "react";
import Loader from "./Loader";
import ReactMarkdown from "react-markdown";
import "./Summary.css";

function Summary({ file, apiKey }) {
  const [summary, setSummary] = useState("");
  const [status, setStatus] = useState("idle");

  const getSummary = useCallback(async () => {
    if (!apiKey || !file) return;

    setStatus("loading");
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-3.5-flash-lite",
      });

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
      setSummary(result.response.text());
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  }, [apiKey, file]);

  useEffect(() => {
    setSummary("");
    if (!apiKey || !file) {
      setStatus("idle");
      return;
    }
    getSummary();
  }, [apiKey, file, getSummary]);

  return (
    <section className="summary">
      <img src={file.imageUrl} alt={file.name} />
      <h2>Summary</h2>
      {!apiKey ? (
        <p>Enter your Gemini API key in the header to generate a summary.</p>
      ) : status === "loading" ? (
        <Loader />
      ) : status === "success" ? (
        <div className="summary-content">
          <ReactMarkdown>{summary}</ReactMarkdown>
        </div>
      ) : status === "error" ? (
        <p>Error generating summary. Check your API key and try again.</p>
      ) : null}
    </section>
  );
}

export default Summary;
