import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#f4f1e9",
        color: "#162019",
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 54,
              height: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 999,
              background: "#162019",
              color: "#f4f1e9",
              fontSize: 16,
              letterSpacing: 2,
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ fontSize: 22, fontWeight: 600 }}>{site.name}</span>
            <span style={{ fontSize: 14, letterSpacing: 3, color: "#626b62" }}>
              {site.role.toUpperCase()}
            </span>
          </div>
        </div>
        <span style={{ fontSize: 15, letterSpacing: 2, color: "#626b62" }}>
          PORTFOLIO / 2026
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 82,
            lineHeight: 0.98,
            letterSpacing: -5,
            fontWeight: 500,
            maxWidth: 900,
          }}
        >
          <span>I build digital products</span>
          <span>that feel simple.</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 20,
            color: "#626b62",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#92ad25",
            }}
          />
          React · Next.js · Node.js · Full-stack
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid rgba(22,32,25,.16)",
          paddingTop: 24,
          fontSize: 15,
          letterSpacing: 2,
          color: "#626b62",
        }}
      >
        <span>THOUGHTFUL INTERFACES / SOLID FOUNDATIONS</span>
        <span>KZ / 01</span>
      </div>
    </div>,
    size,
  );
}
