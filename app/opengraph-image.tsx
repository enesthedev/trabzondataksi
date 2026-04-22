import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Trabzon Taksi — Şehri bilen bir şoförle, her an yanında.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #F5D021 0%, #F5D021 60%, #F2C200 100%)",
          fontFamily: "sans-serif",
          color: "#0f0f0f",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#0f0f0f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#F5D021",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            T
          </div>
          Trabzon Taksi
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: 980,
            }}
          >
            Şehri bilen bir şoförle, her an yanında.
          </div>
          <div
            style={{
              fontSize: 32,
              opacity: 0.78,
              maxWidth: 880,
            }}
          >
            7/24 havalimanı transferi · Şehir içi ulaşım · Özel turlar
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          <div
            style={{
              padding: "16px 28px",
              background: "#0f0f0f",
              color: "#F5D021",
              borderRadius: 999,
            }}
          >
            trabzondataksi.com
          </div>
          <div style={{ opacity: 0.7 }}>Trabzon · TR</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
