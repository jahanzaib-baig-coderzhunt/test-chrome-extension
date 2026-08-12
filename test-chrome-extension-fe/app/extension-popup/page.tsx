"use client";

import { useState } from "react";

export default function ExtensionPopup() {
  const backendBase = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  async function callBackend() {
    setLoading(true);
    setResponse(null);
    setStatus(null);
    try {
      const res = await fetch(`${backendBase}/api/test`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setStatus("Success");
      setResponse(JSON.stringify(json, null, 2));
    } catch (err: any) {
      setStatus("Error");
      setResponse(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTitle}>⚡ Backend Tester</div>
      </div>

      <div style={styles.body}>
        <p style={styles.lead}>Test your FastAPI backend directly from this extension.</p>

        <div style={{ marginTop: 12 }}>
          <button style={loading ? styles.buttonDisabled : styles.button} onClick={callBackend} disabled={loading}>
            {loading ? "Calling…" : "Call Backend"}
          </button>
        </div>

        <div style={styles.sectionTitle}>Backend Response</div>
        <div style={styles.responseBox}>
          <div style={{ fontWeight: 600, color: status === "Success" ? "#0a9f3a" : status === "Error" ? "#d9534f" : "#333" }}>
            {status ? (status === "Success" ? "✓ Success" : "⚠️ Error") : "Waiting"}
          </div>
          <pre style={styles.pre}>{response ?? "No response yet"}</pre>
        </div>
      </div>

      <div style={styles.footer}>FastAPI • {backendBase.replace(/https?:\/\//, "")}</div>
    </div>
  );
}

const styles: { [k: string]: React.CSSProperties } = {
  container: {
    width: 360,
    height: 520,
    boxSizing: "border-box",
    padding: 14,
    fontFamily: "Inter, Arial, sans-serif",
    display: "flex",
    flexDirection: "column",
    background: "#ffffff",
    color: "#111",
  },
  header: {
    borderBottom: "1px solid #e6e6e6",
    paddingBottom: 8,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 700,
  },
  body: {
    flex: 1,
    overflow: "auto",
  },
  lead: {
    margin: 0,
    color: "#444",
    fontSize: 13,
  },
  button: {
    background: "#0b1229",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },
  buttonDisabled: {
    background: "#999",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: 8,
    border: "none",
    cursor: "default",
    fontWeight: 600,
  },
  sectionTitle: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 13,
    fontWeight: 600,
    color: "#222",
  },
  responseBox: {
    border: "1px solid #e6e6e6",
    borderRadius: 8,
    padding: 10,
    background: "#fafafa",
    minHeight: 120,
    maxHeight: 280,
    overflow: "auto",
  },
  pre: {
    marginTop: 8,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    fontSize: 12,
    color: "#111",
  },
  footer: {
    marginTop: 10,
    fontSize: 12,
    color: "#666",
    borderTop: "1px solid #f0f0f0",
    paddingTop: 8,
  },
};
