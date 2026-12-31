# DocInsight

Upload any PDF or image and get instant AI-powered summaries and interactive Q&A—powered by Google Gemini.

**DocInsight** is an interactive document analysis app built with **React**, **Vite**, and the **Google Gemini API**. Simply upload a PDF, JPG, or PNG file and DocInsight will:

- **Summarize instantly:** Extracts key information, structure, and insights into a clean, readable Markdown summary.
- **Chat with your document:** Ask follow-up questions in a conversational chat interface with full context of the uploaded file and chat history (supports pressing **Enter** or clicking **Send**).
- **Render clean Markdown:** Formats headings, highlights, code blocks, and lists cleanly for effortless reading.

## Tech Stack

- **Frontend:** React, Vite, CSS3, `react-markdown`
- **AI:** Google Generative AI SDK (`@google/generative-ai` / Gemini)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```
   *(If you haven't installed the Gemini or Markdown packages yet, run `npm install @google/generative-ai react-markdown`.)*

2. **Add your Gemini API key:**
   Create a `.env` file in the project root:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

## Usage

1. Upload a `.pdf`, `.jpg`, `.jpeg`, or `.png` file.
2. Wait a moment for DocInsight to generate a structured summary and key insights.
3. Use the **Chat** window to ask follow-up questions about your document.