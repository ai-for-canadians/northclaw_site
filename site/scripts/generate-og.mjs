import satori from "satori";
import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function generateOG() {
  // Load font for satori
  const fontPath = join(__dirname, "..", "node_modules", "@fontsource", "dm-sans", "files", "dm-sans-latin-700-normal.woff");
  let fontData;
  try {
    fontData = readFileSync(fontPath);
  } catch {
    // Fetch DM Sans from Google Fonts API
    const cssRes = await fetch(
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@700&display=swap",
      { headers: { "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)" } }
    );
    const css = await cssRes.text();
    const urlMatch = css.match(/url\(([^)]+\.(?:woff2|woff|ttf))\)/);
    if (!urlMatch) throw new Error("Could not find font URL in Google Fonts CSS");
    const fontRes = await fetch(urlMatch[1]);
    fontData = Buffer.from(await fontRes.arrayBuffer());
  }

  const svg = await satori(
    {
      type: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0f 0%, #1a0a0f 50%, #0a0a0f 100%)",
          fontFamily: "DM Sans",
        },
        children: [
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginBottom: "24px",
              },
              children: [
                {
                  type: "span",
                  props: {
                    style: { fontSize: "64px" },
                    children: "🍁",
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                fontSize: "64px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              },
              children: [
                {
                  type: "span",
                  props: {
                    style: { color: "#9ca3af" },
                    children: "north",
                  },
                },
                {
                  type: "span",
                  props: {
                    style: { color: "#ef4444" },
                    children: "claw",
                  },
                },
              ],
            },
          },
          {
            type: "div",
            props: {
              style: {
                fontSize: "24px",
                color: "#6b7280",
                marginTop: "16px",
                textAlign: "center",
                maxWidth: "800px",
              },
              children: "Compliance-first AI agents for Canadian enterprise",
            },
          },
          {
            type: "div",
            props: {
              style: {
                display: "flex",
                gap: "24px",
                marginTop: "40px",
                fontSize: "14px",
                color: "#4b5563",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              },
              children: [
                { type: "span", props: { children: "CASL" } },
                { type: "span", props: { children: "·" } },
                { type: "span", props: { children: "PIPEDA" } },
                { type: "span", props: { children: "·" } },
                { type: "span", props: { children: "Law 25" } },
                { type: "span", props: { children: "·" } },
                { type: "span", props: { children: "Open Source" } },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "DM Sans",
          data: fontData,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  const outPath = join(__dirname, "..", "public", "og-image.png");
  writeFileSync(outPath, png);
  console.log(`Generated OG image at ${outPath} (${png.length} bytes)`);
}

generateOG().catch(console.error);
