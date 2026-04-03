import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Inquiry about UNDRAG.COM domain");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:mosho400@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", margin: 0, padding: 0, background: "#0a0a0f" }}>

      {/* For Sale Banner */}
      <div style={{
        background: "#1a1a2e",
        color: "#7c6af7",
        textAlign: "center",
        padding: "12px 20px",
        fontSize: "13px",
        letterSpacing: "1px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        flexWrap: "wrap",
        borderBottom: "1px solid #2a2a4a",
      }}>
        <span>
          <strong style={{ color: "#fff" }}>UNDRAG.COM</strong>
          {"  ·  "}
          This premium tech domain is available for sale.
        </span>
        <a
          href="#contact"
          style={{
            border: "1px solid #7c6af7",
            color: "#7c6af7",
            padding: "6px 18px",
            textDecoration: "none",
            fontSize: "11px",
            letterSpacing: "2px",
            borderRadius: "4px",
          }}
        >
          CONTACT TO BUY
        </a>
      </div>

      {/* Hero Section */}
      <div style={{
        minHeight: "calc(100vh - 45px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "60px 20px",
        background: "radial-gradient(ellipse at center top, #1a0533 0%, #0a0a0f 60%)",
        position: "relative",
        overflow: "hidden",
      }}>
        {/* Decorative background elements */}
        <div style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(124,106,247,0.08) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }} />

        <div style={{
          display: "inline-block",
          background: "rgba(124,106,247,0.1)",
          border: "1px solid rgba(124,106,247,0.3)",
          color: "#7c6af7",
          padding: "6px 16px",
          borderRadius: "100px",
          fontSize: "12px",
          letterSpacing: "2px",
          marginBottom: "32px",
        }}>
          PREMIUM DOMAIN FOR SALE
        </div>

        <h1 style={{
          fontSize: "clamp(64px, 12vw, 140px)",
          margin: "0 0 16px",
          fontWeight: 800,
          color: "#fff",
          letterSpacing: "-3px",
          lineHeight: 1,
          background: "linear-gradient(135deg, #fff 0%, #a89af7 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          undrag
        </h1>

        <p style={{
          fontSize: "clamp(14px, 2vw, 18px)",
          color: "#666",
          marginBottom: "16px",
          letterSpacing: "3px",
          textTransform: "uppercase",
        }}>
          undrag.com
        </p>

        <p style={{
          fontSize: "clamp(16px, 2vw, 20px)",
          color: "#888",
          maxWidth: "540px",
          lineHeight: 1.7,
          marginBottom: "48px",
        }}>
          A bold, memorable name for the next big tech product — software, tools, apps, or anything that moves fast.
        </p>

        <a
          href="#contact"
          style={{
            background: "linear-gradient(135deg, #7c6af7, #a855f7)",
            color: "#fff",
            padding: "16px 48px",
            textDecoration: "none",
            fontSize: "14px",
            letterSpacing: "1px",
            borderRadius: "8px",
            fontWeight: 600,
            boxShadow: "0 0 40px rgba(124,106,247,0.3)",
          }}
        >
          Make an Offer
        </a>
      </div>

      {/* Why This Domain */}
      <div style={{ background: "#0f0f1a", padding: "80px 20px", textAlign: "center", borderTop: "1px solid #1a1a2e" }}>
        <p style={{ color: "#7c6af7", letterSpacing: "3px", fontSize: "12px", marginBottom: "16px", textTransform: "uppercase" }}>
          Why undrag.com?
        </p>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: "16px" }}>
          Built for bold brands
        </h2>
        <p style={{ color: "#666", maxWidth: "520px", margin: "0 auto 60px", lineHeight: 1.8, fontSize: "16px" }}>
          Short, punchy, and instantly recognizable — perfect for any product that removes friction.
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: "24px", flexWrap: "wrap", maxWidth: "860px", margin: "0 auto" }}>
          {[
            { icon: "⚡", title: "Short & Punchy", desc: "6 letters — easy to say, spell, and remember" },
            { icon: "🚀", title: "Tech Ready", desc: "Perfect for SaaS, apps, tools, and dev products" },
            { icon: "🌍", title: "Global Appeal", desc: ".com extension with worldwide marketability" },
            { icon: "🎯", title: "Clear Meaning", desc: "Instantly communicates speed and simplicity" },
          ].map((item) => (
            <div key={item.title} style={{
              flex: "1",
              minWidth: "180px",
              maxWidth: "200px",
              background: "#1a1a2e",
              border: "1px solid #2a2a4a",
              borderRadius: "12px",
              padding: "28px 20px",
            }}>
              <div style={{ fontSize: "28px", marginBottom: "12px" }}>{item.icon}</div>
              <h3 style={{ fontSize: "15px", fontWeight: 600, color: "#fff", marginBottom: "8px" }}>
                {item.title}
              </h3>
              <p style={{ color: "#666", fontSize: "13px", lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Use cases */}
        <div style={{ marginTop: "64px" }}>
          <p style={{ color: "#444", fontSize: "13px", letterSpacing: "2px", marginBottom: "20px", textTransform: "uppercase" }}>
            Perfect for
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            {["SaaS Products", "Dev Tools", "Productivity Apps", "Browser Extensions", "AI Tools", "No-Code Platforms", "File Management", "Gaming"].map((tag) => (
              <span key={tag} style={{
                background: "rgba(124,106,247,0.1)",
                border: "1px solid rgba(124,106,247,0.2)",
                color: "#a89af7",
                padding: "6px 16px",
                borderRadius: "100px",
                fontSize: "13px",
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" style={{ background: "#0a0a0f", padding: "80px 20px", textAlign: "center", borderTop: "1px solid #1a1a2e" }}>
        <p style={{ color: "#7c6af7", letterSpacing: "3px", fontSize: "12px", marginBottom: "16px", textTransform: "uppercase" }}>
          Get In Touch
        </p>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, color: "#fff", marginBottom: "12px" }}>
          Interested in UNDRAG.COM?
        </h2>
        <p style={{ color: "#666", marginBottom: "50px", fontSize: "15px" }}>
          Send us your offer and we'll get back to you shortly.
        </p>

        {sent ? (
          <div style={{ color: "#7c6af7", fontSize: "18px" }}>
            ✓ Your email client has opened. We'll be in touch soon!
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ maxWidth: "480px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "14px" }}>
            <input
              type="text"
              placeholder="Your Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={inputStyle}
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />
            <textarea
              placeholder="Your Message or Offer"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ ...inputStyle, resize: "vertical" }}
            />
            <button
              type="submit"
              style={{
                background: "linear-gradient(135deg, #7c6af7, #a855f7)",
                color: "#fff",
                border: "none",
                padding: "16px",
                fontSize: "14px",
                letterSpacing: "1px",
                borderRadius: "8px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Send Message
            </button>
          </form>
        )}

        <p style={{ color: "#444", marginTop: "40px", fontSize: "13px" }}>
          Or email directly:{" "}
          <a href="mailto:mosho400@gmail.com" style={{ color: "#7c6af7", textDecoration: "none" }}>
            mosho400@gmail.com
          </a>
        </p>
      </div>

      {/* Footer */}
      <div style={{ background: "#050508", color: "#333", textAlign: "center", padding: "24px", fontSize: "12px", letterSpacing: "1px", borderTop: "1px solid #111" }}>
        © 2025 UNDRAG.COM — Premium Domain For Sale
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  background: "#111120",
  border: "1px solid #2a2a4a",
  color: "#fff",
  padding: "14px 16px",
  fontSize: "14px",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
  borderRadius: "8px",
};
