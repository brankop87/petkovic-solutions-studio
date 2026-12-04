import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/og-font";

// Kartica za deljenje pocetne (OG slika), ista poruka i boje kao novi hero.
export const ogSize = { width: 1200, height: 630 };

export type HomeCardText = {
  titleTop: string;
  titleAccent: string;
  // Svaki element je jedan red, da se ne desi da jedna rec visi sama u drugom redu.
  subtitle: string[];
  tag: string;
};

const wordmarkA = "Petkovic";
const wordmarkB = "Solutions";
const domain = "petkovicsolutions.com";

export async function renderHomeCard(t: HomeCardText) {
  const boldText = t.titleTop + t.titleAccent;
  const bodyText = t.subtitle.join("") + t.tag + domain;
  const [serif, bold, body] = await Promise.all([
    loadGoogleFont("Playfair Display", 500, wordmarkA + wordmarkB),
    loadGoogleFont("Manrope", 800, boldText),
    loadGoogleFont("Manrope", 500, bodyText),
  ]);

  const fonts = [
    serif && { name: "Playfair Display", data: serif, style: "normal" as const, weight: 500 as const },
    bold && { name: "Manrope", data: bold, style: "normal" as const, weight: 800 as const },
    body && { name: "Manrope", data: body, style: "normal" as const, weight: 500 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; style: "normal"; weight: 500 | 800 }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#04211a",
          padding: "64px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -220,
            width: 820,
            height: 820,
            borderRadius: 410,
            background: "radial-gradient(circle, rgba(16,185,129,0.42) 0%, rgba(16,185,129,0.10) 42%, rgba(16,185,129,0) 70%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 250,
            right: -260,
            width: 900,
            height: 2,
            transform: "rotate(-24deg)",
            background: "linear-gradient(90deg, rgba(167,243,208,0) 0%, rgba(167,243,208,0.9) 68%, rgba(167,243,208,0) 100%)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 330,
            right: -300,
            width: 820,
            height: 1,
            transform: "rotate(-24deg)",
            background: "linear-gradient(90deg, rgba(110,231,183,0) 0%, rgba(110,231,183,0.8) 68%, rgba(110,231,183,0) 100%)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", fontFamily: "Playfair Display", fontSize: 32, letterSpacing: "-0.02em" }}>
          <span style={{ color: "#ffffff" }}>{wordmarkA}&nbsp;</span>
          <span style={{ color: "#2bc283" }}>{wordmarkB}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 70,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            <span style={{ color: "#ffffff" }}>{t.titleTop}</span>
            <span style={{ color: "#6ee7b7" }}>{t.titleAccent}</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 26,
              fontFamily: "Manrope",
              fontWeight: 500,
              fontSize: 26,
              lineHeight: 1.45,
              color: "#bfd9ce",
            }}
          >
            {t.subtitle.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(110,231,183,0.22)",
            paddingTop: 22,
            fontFamily: "Manrope",
            fontWeight: 500,
          }}
        >
          <div style={{ display: "flex", fontSize: 23, color: "#a7f3d0" }}>{domain}</div>
          <div style={{ display: "flex", fontSize: 19, color: "#93b8aa" }}>{t.tag}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
