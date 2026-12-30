import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

// Satori can't resolve CSS variables or next/font, so the palette from
// app/globals.css is mirrored here as literals and the faces are read from
// assets/fonts.
const INK = "#171611";
const PAPER = "#fffcf3";
const ACCENT = "#7fa9bf";

// Read at module scope: the OG routes take no request-time APIs, so they're
// statically generated and these resolve at build time.
const assetsPromise = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/Inter-Bold.ttf")),
  readFile(join(process.cwd(), "assets/fonts/Inter-Medium.ttf")),
  readFile(join(process.cwd(), "app/assets/logo-dark.svg")),
  readFile(join(process.cwd(), "assets/og-car.png")),
]);

type OgCardProps = {
  label: string;
  titleLines: string[];
  summary: string;
  footer: string[];
  kicker?: string;
  // Shows the engraved car beside the summary. Needs a one-line title.
  car?: boolean;
};

export async function renderOgCard({
  label,
  titleLines,
  summary,
  footer,
  kicker = "Free to start",
  car = false,
}: OgCardProps) {
  const [bold, medium, logo, carImage] = await assetsPromise;
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;
  const carSrc = `data:image/png;base64,${carImage.toString("base64")}`;
  const longest = Math.max(...titleLines.map((line) => line.length));
  const titleSize = Math.min(136, Math.floor(1090 / (longest * 0.5)));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: ACCENT,
          color: INK,
          fontFamily: "Inter",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "36px 56px 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={48} height={48} alt="" />
            <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-0.05em" }}>
              DashClue
            </div>
          </div>
          <div
            style={{
              display: "flex",
              background: INK,
              color: PAPER,
              borderRadius: 4,
              padding: "12px 20px",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {kicker}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: car ? "flex-start" : "center",
            padding: car ? "22px 56px 0" : "0 56px",
          }}
        >
          {car ? null : (
            <div style={{ display: "flex", fontSize: 28, letterSpacing: "-0.03em" }}>
              {label}
            </div>
          )}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 8,
              marginLeft: -6,
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.06em",
            }}
          >
            {titleLines.map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: car ? 34 : 24,
              maxWidth: car ? 480 : 940,
              fontSize: 31,
              lineHeight: 1.3,
              letterSpacing: "-0.03em",
            }}
          >
            {summary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 76,
            padding: "0 56px",
            background: INK,
            color: PAPER,
            fontSize: 24,
            letterSpacing: "-0.02em",
          }}
        >
          {footer.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        {car ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={carSrc}
            width={530}
            alt=""
            style={{ position: "absolute", right: 48, bottom: 56 }}
          />
        ) : null}
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Inter", data: bold, style: "normal", weight: 700 },
        { name: "Inter", data: medium, style: "normal", weight: 500 },
      ],
    },
  );
}
