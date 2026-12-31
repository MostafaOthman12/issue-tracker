import { ImageResponse } from "next/og";
import { getBaseUrl } from "@/app/lib/base-url";
import { Serialized } from "@/app/lib/types";
import { Issue } from "@/app/generated/prisma/client";

export const alt = "Issue Detail — Issue Tracker";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const statusTheme = {
  OPEN: {
    label: "Open",
    color: "#fecaca",
    dot: "#ef4444",
    bg: "rgba(239, 68, 68, 0.18)",
    border: "rgba(239, 68, 68, 0.45)",
  },
  IN_PROGRESS: {
    label: "In Progress",
    color: "#fed7aa",
    dot: "#f97316",
    bg: "rgba(249, 115, 22, 0.18)",
    border: "rgba(249, 115, 22, 0.45)",
  },
  CLOSED: {
    label: "Closed",
    color: "#bbf7d0",
    dot: "#22c55e",
    bg: "rgba(34, 197, 94, 0.18)",
    border: "rgba(34, 197, 94, 0.45)",
  },
} as const;

export default async function IssueOpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let issue: Serialized<Issue> | null = null;

  try {
    const baseUrl = await getBaseUrl();
    const res = await fetch(`${baseUrl}/api/issues/${id}`, {
      cache: "no-store",
    });
    if (res.ok) {
      issue = await res.json();
    }
  } catch {
    issue = null;
  }

  const badge = issue ? statusTheme[issue.status] : statusTheme.OPEN;
  const title = issue?.title ?? `Issue #${id}`;
  const createdDate = issue
    ? new Date(issue.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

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
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{ fontSize: "24px", fontWeight: 800, color: "#fff" }}
              >
                #
              </span>
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                color: "#e2e8f0",
              }}
            >
              Issue Tracker
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 22px",
              borderRadius: "9999px",
              background: badge.bg,
              border: `1.5px solid ${badge.border}`,
              color: badge.color,
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                background: badge.dot,
              }}
            />
            {badge.label}
          </div>
        </div>

        {/* Issue title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: "24px",
              fontWeight: 600,
              color: "#a78bfa",
            }}
          >
            Issue #{issue?.id ?? id}
          </span>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 800,
              lineHeight: 1.18,
              letterSpacing: "-0.025em",
              color: "#ffffff",
            }}
          >
            {title.length > 90 ? `${title.slice(0, 87)}...` : title}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>{createdDate ? `Opened ${createdDate}` : "Issue Details"}</span>
          <span style={{ color: "#c4b5fd", fontWeight: 600 }}>
            View issue →
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
