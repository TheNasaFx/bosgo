import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Brand glyph favicon: a ger-lattice diamond on Мөнх хөх. No text → no font.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1450e0",
          borderRadius: 7,
        }}
      >
        <div
          style={{
            width: 15,
            height: 15,
            transform: "rotate(45deg)",
            border: "2.5px solid #ffffff",
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ width: 5, height: 5, background: "#f2a516", borderRadius: 5 }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
