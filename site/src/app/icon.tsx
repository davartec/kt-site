import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export const dynamic = "force-static";

/** Ícone da aba: o mesmo "kt." da marca, grafite com o ponto azul. */
export default async function Icon() {
  const font = await readFile(join(process.cwd(), "src/fonts/Fraunces-500.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111214",
          color: "#f6f4ef",
          fontSize: 30,
          fontFamily: "Fraunces",
          letterSpacing: "-0.06em",
        }}
      >
        <div style={{ display: "flex", marginTop: 2 }}>
          kt
          <div style={{ display: "flex", color: "#8fa4ff" }}>.</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Fraunces", data: font, style: "normal", weight: 500 }],
    },
  );
}
