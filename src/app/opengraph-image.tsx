import { ImageResponse } from "next/og";
import { site } from "@/data/config";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.tagline}`;

// Fetch a Cyrillic-capable font at build so Ө/Ү render in the OG image.
// Falls back to the default font if the network is unavailable.
async function loadFont(weight: 700 | 800): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Onest:wght@${weight}&subset=cyrillic`,
      { headers: { "User-Agent": "Mozilla/5.0" } },
    ).then((r) => r.text());
    const url = css.match(/src:\s*url\((.+?)\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export default async function OgImage() {
  const fontBold = await loadFont(800);
  const fontMedium = await loadFont(700);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#ffffff",
          backgroundImage:
            "radial-gradient(120% 90% at 50% -20%, #2f6bff 0%, #1450e0 40%, #0f3bb4 72%, #0b1a40 100%)",
          fontFamily: "Onest, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 44,
              height: 44,
              transform: "rotate(45deg)",
              border: "4px solid #ffffff",
              borderRadius: 6,
              display: "flex",
              marginRight: 18,
            }}
          />
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>Босго</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>
            Оноогоо мэдсэн бол,
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              color: "#f2a516",
            }}
          >
            сургуулиа олно.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 30,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            ЭЕШ-ийн дараах сургууль сонголтын үнэгүй заавар
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,0.6)" }}>200</div>
          <div
            style={{ display: "flex", flex: 1, height: 2, background: "rgba(255,255,255,0.3)", margin: "0 16px" }}
          />
          <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,0.6)" }}>800</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        ...(fontBold ? [{ name: "Onest", data: fontBold, style: "normal" as const, weight: 800 as const }] : []),
        ...(fontMedium ? [{ name: "Onest", data: fontMedium, style: "normal" as const, weight: 700 as const }] : []),
      ],
    },
  );
}
