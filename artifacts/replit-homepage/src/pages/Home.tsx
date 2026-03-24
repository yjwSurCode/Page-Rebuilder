import { useState } from "react";

const categories = [
  { icon: "✓", label: "Website", active: true },
  { icon: "📱", label: "Mobile", active: false },
  { icon: "🎨", label: "Design", active: false },
  { icon: "📊", label: "Slides", active: false },
  { icon: "🎬", label: "Animation", active: false },
];

const examplePrompts = [
  "B2B project management app",
  "Freelance client portal",
  "AI sales assistant",
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Website");

  return (
    <div style={{ minHeight: "100vh", background: "#f5f0eb", fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      {/* Banner */}
      <div style={{ background: "#e8eef7", padding: "12px 16px", textAlign: "center", fontSize: "14px", color: "#374151" }}>
        Limited time: Get a free month of Replit Core when you invite a friend.{" "}
        <a href="#" style={{ color: "#1a56db", fontWeight: 600, textDecoration: "none" }}>Claim now</a>
      </div>

      {/* Navbar */}
      <nav style={{
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        height: "60px",
        background: "#f5f0eb",
        borderBottom: "none",
        justifyContent: "space-between",
      }}>
        {/* Left: Logo + nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          {/* Replit Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <svg width="28" height="32" viewBox="0 0 28 32" fill="none">
              <rect x="0" y="0" width="13" height="13" rx="2" fill="#F26207" />
              <rect x="15" y="0" width="13" height="13" rx="2" fill="#F26207" />
              <rect x="0" y="15" width="13" height="13" rx="2" fill="#F26207" />
              <rect x="15" y="15" width="13" height="4" rx="2" fill="#F26207" />
              <rect x="15" y="24" width="13" height="4" rx="2" fill="#F26207" />
            </svg>
            <span style={{ fontSize: "18px", fontWeight: 700, color: "#111827" }}>Replit</span>
          </div>

          {/* Nav items */}
          {["Products", "For Work", "Resources"].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "14px",
                color: "#374151",
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              {item}
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 4l4 4 4-4" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          ))}
          <a href="#" style={{ fontSize: "14px", color: "#374151", textDecoration: "none", fontWeight: 500 }}>Pricing</a>
          <a href="#" style={{ fontSize: "14px", color: "#374151", textDecoration: "none", fontWeight: 500 }}>Careers</a>

          {/* Agent badge */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "#F26207",
            color: "white",
            borderRadius: "20px",
            padding: "4px 12px",
            fontSize: "13px",
            fontWeight: 600,
          }}>
            Agent
            <span style={{
              background: "rgba(255,255,255,0.25)",
              borderRadius: "50%",
              width: "20px",
              height: "20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "11px",
              fontWeight: 700,
            }}>4</span>
          </div>
        </div>

        {/* Right: Auth links */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <a href="#" style={{ fontSize: "14px", color: "#374151", textDecoration: "none", fontWeight: 500 }}>Contact sales</a>
          <a href="#" style={{ fontSize: "14px", color: "#374151", textDecoration: "none", fontWeight: 500 }}>Log in</a>
          <a
            href="#"
            style={{
              fontSize: "14px",
              color: "#111827",
              textDecoration: "none",
              fontWeight: 500,
              padding: "8px 16px",
              border: "1.5px solid #d1d5db",
              borderRadius: "8px",
              background: "transparent",
            }}
          >
            Create account
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <main style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "80px",
        paddingBottom: "60px",
        paddingLeft: "16px",
        paddingRight: "16px",
      }}>
        <h1 style={{
          fontSize: "clamp(40px, 6vw, 72px)",
          fontWeight: 700,
          color: "#111827",
          textAlign: "center",
          marginBottom: "16px",
          letterSpacing: "-1px",
          lineHeight: 1.1,
        }}>
          What will you build?
        </h1>
        <p style={{
          fontSize: "16px",
          color: "#6b7280",
          marginBottom: "40px",
          textAlign: "center",
        }}>
          Turn ideas into apps in minutes — no coding needed
        </p>

        {/* Prompt Box */}
        <div style={{
          width: "100%",
          maxWidth: "520px",
          background: "white",
          border: "1.5px solid #f9a8d4",
          borderRadius: "16px",
          padding: "16px",
          boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
        }}>
          <textarea
            placeholder="Describe your idea, Agent will bring it to life..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              outline: "none",
              fontSize: "15px",
              color: "#374151",
              resize: "none",
              minHeight: "40px",
              fontFamily: "inherit",
              lineHeight: 1.5,
            }}
            rows={2}
          />

          {/* Bottom row: tag + submit */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "8px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "18px",
                color: "#9ca3af",
                padding: "0",
                lineHeight: 1,
              }}>+</button>
              {/* Website tag */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                background: "#e0e7ff",
                borderRadius: "20px",
                padding: "4px 10px",
                fontSize: "13px",
                color: "#3730a3",
                fontWeight: 500,
              }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="#3730a3" strokeWidth="1.2" />
                  <path d="M7 1C7 1 4.5 4 4.5 7s2.5 6 2.5 6M7 1c0 0 2.5 3 2.5 6S7 13 7 13M1 7h12" stroke="#3730a3" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                Website
                <button style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "12px",
                  color: "#3730a3",
                  padding: "0",
                  marginLeft: "2px",
                }}>×</button>
              </div>
            </div>

            {/* Submit button */}
            <button style={{
              width: "36px",
              height: "36px",
              background: "#F26207",
              border: "none",
              borderRadius: "50%",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              flexShrink: 0,
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Category pills */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginTop: "28px",
        }}>
          <button style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#9ca3af",
            fontSize: "18px",
            padding: "4px",
          }}>‹</button>

          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setSelectedCategory(cat.label)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px 12px",
                borderRadius: "12px",
              }}
            >
              <div style={{
                width: "44px",
                height: "44px",
                background: "white",
                border: `1.5px solid ${selectedCategory === cat.label ? "#d1d5db" : "#e5e7eb"}`,
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                boxShadow: selectedCategory === cat.label ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
              }}>
                {cat.label === "Website" && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 5h14M3 10h14M3 15h14" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
                    <rect x="2" y="3" width="16" height="14" rx="2" stroke="#374151" strokeWidth="1.5" />
                  </svg>
                )}
                {cat.label === "Mobile" && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="5" y="2" width="10" height="16" rx="2" stroke="#374151" strokeWidth="1.5" />
                    <circle cx="10" cy="15" r="1" fill="#374151" />
                  </svg>
                )}
                {cat.label === "Design" && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="7" cy="7" r="3" stroke="#374151" strokeWidth="1.5" />
                    <circle cx="13" cy="7" r="3" stroke="#374151" strokeWidth="1.5" />
                    <circle cx="10" cy="13" r="3" stroke="#374151" strokeWidth="1.5" />
                  </svg>
                )}
                {cat.label === "Slides" && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="4" width="16" height="12" rx="2" stroke="#374151" strokeWidth="1.5" />
                    <path d="M9 8l4 2-4 2V8z" fill="#374151" />
                  </svg>
                )}
                {cat.label === "Animation" && (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="7" stroke="#374151" strokeWidth="1.5" />
                    <circle cx="10" cy="10" r="3" stroke="#374151" strokeWidth="1.5" />
                    <line x1="10" y1="3" x2="10" y2="1" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="10" y1="17" x2="10" y2="19" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span style={{ fontSize: "12px", color: "#374151", fontWeight: 500 }}>{cat.label}</span>
            </button>
          ))}

          <button style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#9ca3af",
            fontSize: "18px",
            padding: "4px",
          }}>›</button>
        </div>

        {/* Example prompts */}
        <div style={{ marginTop: "24px", textAlign: "center" }}>
          <p style={{ fontSize: "13px", color: "#9ca3af", marginBottom: "12px" }}>Try an example prompt</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
            {examplePrompts.map((p) => (
              <button
                key={p}
                onClick={() => setPrompt(p)}
                style={{
                  background: "white",
                  border: "1.5px solid #e5e7eb",
                  borderRadius: "20px",
                  padding: "6px 16px",
                  fontSize: "13px",
                  color: "#374151",
                  cursor: "pointer",
                  fontWeight: 500,
                  fontFamily: "inherit",
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
