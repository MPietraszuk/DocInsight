import { GoogleGenerativeAI } from "@google/generative-ai";
import ReactMarkdown from "react-markdown";
import "./Chat.css";
import { useEffect, useRef, useState } from "react";
import Loader from "./Loader";

function Chat({ file, apiKey }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const chatRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const container = chatRef.current;
    if (!container) return;

    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isSending]);

  async function handleSendMessage() {
    const trimmed = input.trim();
    if (!trimmed || isSending) return;

    if (!apiKey) {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "user", text: trimmed },
        {
          id: crypto.randomUUID(),
          role: "error",
          text: "Please enter your Gemini API key in the header before sending a message.",
        },
      ]);
      return;
    }

    if (!file?.data || !file?.type) {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "user", text: trimmed },
        {
          id: crypto.randomUUID(),
          role: "error",
          text: "Please upload a document before asking questions.",
        },
      ]);
      return;
    }

    const historySnapshot = messages.filter(
      (msg) => msg.role === "user" || msg.role === "model",
    );

    const userMsg = { id: crypto.randomUUID(), role: "user", text: trimmed };
    const loaderMsg = { id: crypto.randomUUID(), role: "loader", text: "" };

    setMessages((prev) => [...prev, userMsg, loaderMsg]);
    setInput("");
    setIsSending(true);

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
          text: `Answer the user's question using the attached document and chat history.
User question: ${trimmed}
Chat History: ${JSON.stringify(historySnapshot)}`,
        },
      ]);

      const replyText = result.response.text();
      setMessages((prev) => [
        ...prev.filter((msg) => msg.id !== loaderMsg.id),
        { id: crypto.randomUUID(), role: "model", text: replyText },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev.filter((msg) => msg.id !== loaderMsg.id),
        {
          id: crypto.randomUUID(),
          role: "error",
          text: "Failed to generate response. Check your API key and try again.",
        },
      ]);
      console.error(error);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <section className="message-content">
      <h2>Chat</h2>
      {messages.length > 0 && (
        <div className="chat" ref={chatRef}>
          {messages.map((msg) => (
            <div
              className={msg.role === "loader" ? "loader-wrap" : msg.role}
              key={msg.id}
            >
              {msg.role === "loader" ? (
                <Loader />
              ) : (
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              )}
            </div>
          ))}
          <div
            ref={messagesEndRef}
            className="chat-anchor"
            aria-hidden="true"
          />
        </div>
      )}
      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSendMessage();
            }
          }}
          type="text"
          className="text"
          disabled={isSending}
          placeholder={
            apiKey
              ? "Ask any question about the uploaded document..."
              : "Enter your API key in the header to chat..."
          }
        />
        <button
          className="send"
          onClick={handleSendMessage}
          disabled={isSending}
        >
          Send
        </button>
      </div>
    </section>
  );
}

export default Chat;
