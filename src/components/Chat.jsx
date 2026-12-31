import { GoogleGenerativeAI } from "@google/generative-ai";
import ReactMarkdown from "react-markdown";
import "./Chat.css";
import { useState } from "react";

function Chat({ file }) {
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" });
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  async function handleSendMessage() {
    if (input.length) {
      let chatMessages = [
        ...messages,
        { role: "user", text: input },
        { role: "loader", text: "" },
      ];
      setMessages(chatMessages);
      setInput("");

      try {
        const result = await model.generateContent([
          {
            inlineData: {
              data: file.data,
              mimeType: file.type,
            },
          },
          {
            text: `Summarize this document and provide key insights and information extracted from the content.
            User question: ${input}
            Chat History: ${JSON.stringify(messages)}
            `,
          },
        ]);
        chatMessages = [
          ...chatMessages.filter((msg) => msg.role !== "loader"),
          { role: "model", text: result.response.text() },
        ];
        setMessages(chatMessages);
      } catch (error) {
        chatMessages = [
          ...chatMessages.filter((msg) => msg.role !== "loader"),
          {
            role: "error",
            text: "Failed to generate response. Please try again later.",
          },
        ];
        setMessages(chatMessages);
        console.log("error");
      }
    }
  }
  return (
    <section className="message-content">
      <h2>Chat</h2>
      {messages.length ? (
        <div className="chat">
          {messages.map((msg) => (
            <div className={msg.role} key={msg.text}>
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
          ))}
        </div>
      ) : (
        ""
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
          placeholder="Ask any question about the uploaded document..."
        />
        <button className="send" onClick={handleSendMessage}>
          Send
        </button>
      </div>
    </section>
  );
}

export default Chat;
