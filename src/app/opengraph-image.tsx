import { ImageResponse } from "next/og";

export const alt =
  "productreviews.review — Independent AI Tools & SaaS Reviews, Comparisons & Alternatives";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          padding: "72px",
          borderTop: "12px solid #1D4ED8",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 32,
            fontWeight: 700,
            color: "#09090B",
            letterSpacing: "-0.03em",
          }}
        >
          productreviews
          <span style={{ color: "#1D4ED8" }}>.</span>
          review
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#1D4ED8",
              fontWeight: 600,
            }}
          >
            Independent Software Benchmarks · 2026
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#09090B",
              maxWidth: "980px",
              letterSpacing: "-0.03em",
            }}
          >
            AI Tools &amp; SaaS Reviews, Comparisons &amp; Alternatives
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E4E4E7",
            paddingTop: "28px",
            fontSize: 22,
            color: "#52525B",
          }}
        >
          <div>100 Reviewed Platforms · 7 Categories · EN / ES / DE / FR</div>
          <div style={{ color: "#1D4ED8", fontWeight: 600 }}>
            Hands-On Rubric &amp; Pricing Transparency
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
