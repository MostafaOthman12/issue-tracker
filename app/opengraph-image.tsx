import { ImageResponse } from "next/og";

export const alt = "Issue Tracker — Track, prioritize, and resolve issues";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0f1021 0%, #17153b 55%, #231955 100%)",
          color: "#f8fafc",
          fontFamily: "Inter, Helvetica Neue, Arial, sans-serif",
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 24px rgba(124, 58, 237, 0.45)",
              }}
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m8 2 1.88 1.88" />
                <path d="M14.12 3.88 16 2" />
                <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
                <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
                <path d="M12 20v-9" />
                <path d="M6.53 9C4.6 8.8 3 7.1 3 5" />
                <path d="M6 13H2" />
                <path d="M3 21c0-2.1 1.7-3.9 3.8-4" />
                <path d="M20.97 5c0 2.1-1.6 3.8-3.5 4" />
                <path d="M22 13h-4" />
                <path d="M17.2 17c2.1.1 3.8 1.9 3.8 4" />
              </svg>
            </div>
            <span
              style={{
                fontSize: "32px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#ffffff",
              }}
            >
              Issue Tracker
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              background: "rgba(139, 92, 246, 0.16)",
              border: "1px solid rgba(167, 139, 250, 0.35)",
              color: "#ddd6fe",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Next.js 16 • Prisma • Radix UI
          </div>
        </div>

        {/* Hero headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "880px",
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Track, prioritize, and ship fixes faster.
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#cbd5e1",
            }}
          >
            Real-time status dashboards, Markdown issue authoring, team
            assignments, and OAuth authentication.
          </div>
        </div>

        {/* Status summary preview cards */}
        <div style={{ display: "flex", gap: "24px", width: "100%" }}>
          {[
            {
              label: "Open",
              accent: "#ef4444",
              bg: "rgba(239, 68, 68, 0.14)",
              desc: "Needs triage",
            },
            {
              label: "In Progress",
              accent: "#f97316",
              bg: "rgba(249, 115, 22, 0.14)",
              desc: "Actively worked on",
            },
            {
              label: "Closed",
              accent: "#22c55e",
              bg: "rgba(34, 197, 94, 0.14)",
              desc: "Resolved & verified",
            },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                padding: "22px 26px",
                borderRadius: "18px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderLeft: `5px solid ${card.accent}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "9999px",
                    background: card.accent,
                  }}
                />
                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    color: "#f8fafc",
                  }}
                >
                  {card.label}
                </span>
              </div>
              <span
                style={{
                  fontSize: "17px",
                  color: "#94a3b8",
                }}
              >
                {card.desc}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
