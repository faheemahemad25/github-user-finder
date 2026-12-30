
import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>

        {/* GitHub Logo */}
        <div style={styles.logo}>
          <div className="brand-logo-image-container">
            <img
              className="github-logo-img"
              src="./images/github-logo-img.png"
              alt="github-logo-image"
            />
          </div>
        </div>

        {/* Error Content */}
        <div style={styles.content}>
          <h1 style={styles.heading}>404</h1>

          <h2 style={styles.subHeading}>
            This is not the web page you are looking for. this page or route not exist.
          </h2>

          <p style={styles.description}>
            The page you are trying to reach doesn't exist,
            may have been moved, or the URL might be incorrect.
          </p>

          <div style={styles.actions}>
            <Link to="/" style={styles.primaryButton}>
              <svg viewBox="0 0 24 24" width="17" height="17"
                fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 10 9-7 9 7" />
                <path d="M5 9v12h14V9M9 21v-7h6v7" />
              </svg>
              Go to homepage
            </Link>

            <button
              onClick={() => window.history.back()}
              style={styles.secondaryButton}
            >
              Go back
            </button>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <span>© {new Date().getFullYear()} GitHub User Finder</span>
          <span>Built with React & Vite</span>
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    backgroundColor: "#0d1117",
    color: "#f0f6fc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    boxSizing: "border-box",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  container: {
    width: "100%",
    maxWidth: "520px",
    textAlign: "center",
  },

  logo: {
    display: "flex",
    justifyContent: "center",
    color: "#f0f6fc",
    marginBottom: "32px",
  },

  content: {
    border: "1px solid #30363d",
    backgroundColor: "#161b22",
    borderRadius: "12px",
    padding: "40px 28px",
  },

  heading: {
    fontSize: "clamp(72px, 15vw, 112px)",
    fontWeight: "700",
    letterSpacing: "-7px",
    lineHeight: "1",
    margin: "0 0 20px",
    color: "#f0f6fc",
  },

  subHeading: {
    fontSize: "clamp(18px, 4vw, 23px)",
    fontWeight: "600",
    lineHeight: "1.4",
    margin: "0 0 14px",
    color: "#f0f6fc",
  },

  description: {
    fontSize: "14px",
    lineHeight: "1.7",
    color: "#8b949e",
    margin: "0 auto 28px",
    maxWidth: "390px",
  },

  actions: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "12px",
  },

  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    backgroundColor: "#238636",
    color: "#ffffff",
    padding: "10px 16px",
    borderRadius: "6px",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "600",
    minHeight: "40px",
    boxSizing: "border-box",
  },

  secondaryButton: {
    backgroundColor: "#21262d",
    color: "#c9d1d9",
    border: "1px solid #363b42",
    padding: "10px 16px",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    minHeight: "40px",
    cursor: "pointer",
  },

  footer: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "24px",
    fontSize: "12px",
    color: "#6e7681",
  },
};

export default NotFound;
