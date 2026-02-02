"use client";

import { useState } from "react";
import { Captchacat } from "@captchacat/nextjs";

export default function DemoPage() {
  const [result, setResult] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);

  const handleVerify = () => {
    setIsVerified(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/login", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(res.ok ? "Success!" : `Error: ${data.error}`);
  };

  return (
    <main style={styles.main}>
      <h1 style={styles.pageTitle}>Captchacat - Next.js Demo</h1>

      <div style={styles.container}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="username"
            type="text"
            placeholder="Username"
            required
            style={styles.input}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            style={styles.input}
          />

          <Captchacat siteKey="bd1cc81b04564d3f899e" onVerify={handleVerify} />

          <div style={styles.statusRow}>
            <span
              style={{
                ...styles.statusDot,
                background: isVerified ? "#10b981" : "#64748b",
              }}
            />
            <span style={styles.statusText}>
              {isVerified ? "Verified" : "Not verified"}
            </span>
          </div>

          <button type="submit" style={styles.button}>
            Submit
          </button>
        </form>

        {result && (
          <p
            style={{
              ...styles.result,
              color: result.startsWith("Error") ? "#ef4444" : "#10b981",
            }}
          >
            {result}
          </p>
        )}
      </div>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)",
    padding: "3rem 2rem",
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  pageTitle: {
    color: "#fff",
    fontSize: "2rem",
    fontWeight: 700,
    textAlign: "center",
    margin: 0,
    marginBottom: "2rem",
  },
  container: {
    width: "100%",
    maxWidth: "360px",
    background: "#1e1e2e",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 4px 24px rgba(0, 0, 0, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  input: {
    width: "100%",
    padding: "0.7rem 0.9rem",
    background: "#2a2a3e",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "0.95rem",
    outline: "none",
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "0.75rem",
    background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    fontSize: "0.95rem",
    fontWeight: 600,
    marginTop: "0.5rem",
    cursor: "pointer",
  },
  statusRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  statusDot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
  },
  statusText: {
    color: "#94a3b8",
    fontSize: "0.8rem",
  },
  result: {
    marginTop: "1rem",
    fontSize: "0.85rem",
    textAlign: "center",
  },
};
