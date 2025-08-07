
"use client";
import ReactMarkdown from "react-markdown";
import Image from "next/image";
import styles from "./page.module.css";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  const exampleQuestions = [
    "Is Nestle ethical and does it support Israel?",
    "Does Coca-Cola support Israel?",
    "Is Nike ethical and halal?",
    "Does McDonald's support Israel?",
    "Is Starbucks ethical and halal?"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    setResponse("");
    
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8002/generate";
    console.log("Sending request to:", apiUrl);
    console.log("Request body:", { user_prompt: input });
    
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_prompt: input }),
      });
      
      console.log("Response status:", res.status);
      console.log("Response headers:", res.headers);
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      console.log("Response data:", data);
      
      setResponse(data.response);
      
      // Add to history
      setHistory(prev => [...prev.slice(-4), { question: input, answer: data.response }]);
    } catch (err) {
      console.error("Fetch error:", err);
      setResponse("Error: " + err.message);
    }
    setLoading(false);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🌱</span>
          <h1>Ethical Consumer Bot</h1>
        </div>
        <p className={styles.subtitle}>Your AI guide to ethical and halal consumption</p>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Input Section */}
        <div className={styles.inputSection}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputWrapper}>
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  console.log('Input changed:', e.target.value);
                  setInput(e.target.value);
                }}
                placeholder="Ask about a brand, product, or company's ethical and halal status..."
                className={styles.input}
                required
                disabled={loading}
                style={{ color: '#333', backgroundColor: '#f8f9fa' }}
              />
              <button 
                type="submit" 
                className={`${styles.button} ${loading ? styles.loading : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className={styles.spinner}></span>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <span>🔍</span>
                    Analyze
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Example Questions */}
          <div className={styles.examples}>
            <p>Try asking about:</p>
            <div className={styles.exampleButtons}>
              {exampleQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInput(question)}
                  className={styles.exampleButton}
                  disabled={loading}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Informational Bubbles */}
          <div className={styles.infoBubbles}>
            <div className={styles.bubble}>
              <span className={styles.bubbleIcon}>🌍</span>
              <h4>Why Boycott?</h4>
              <p>Support ethical consumerism by avoiding brands that harm people, animals, or the environment.</p>
            </div>
            <div className={styles.bubble}>
              <span className={styles.bubbleIcon}>🤝</span>
              <h4>BDS Movement</h4>
              <p>Boycott, Divestment, and Sanctions movement supports Palestinian rights and justice.</p>
            </div>
            <div className={styles.bubble}>
              <span className={styles.bubbleIcon}>✨</span>
              <h4>Ethical Choices</h4>
              <p>Make informed decisions that align with your values and support responsible businesses.</p>
            </div>
            <div className={styles.bubble}>
              <span className={styles.bubbleIcon}>🕌</span>
              <h4>Halal Awareness</h4>
              <p>Choose products that are halal-certified and ethically sourced, supporting both your values and community.</p>
            </div>
          </div>
        </div>

        {/* Response Section */}
        {response && (
          <div className={styles.responseSection}>
            <div className={styles.responseHeader}>
              <h3>Analysis Result</h3>
              <button 
                onClick={() => copyToClipboard(response)}
                className={styles.copyButton}
                title="Copy to clipboard"
              >
                📋 Copy
              </button>
            </div>
            <div className={styles.responseCard}>
              <ReactMarkdown>{response}</ReactMarkdown>
            </div>
          </div>
        )}

        {/* History Section */}
        {history.length > 0 && (
          <div className={styles.historySection}>
            <h3>Recent Queries</h3>
            <div className={styles.historyList}>
              {history.map((item, index) => (
                <div key={index} className={styles.historyItem}>
                  <div className={styles.historyQuestion}>
                    <strong>Q:</strong> {item.question}
                  </div>
                  <div className={styles.historyAnswer}>
                    <strong>A:</strong> {item.answer.substring(0, 100)}...
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>🌱 Making ethical consumption easier with AI</p>
        <div className={styles.footerLinks}>
          <span>Powered by Google Gemini AI</span>
        </div>
      </footer>
    </div>
  );
}
