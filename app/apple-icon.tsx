import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The home-screen icon: the same mark as icon.svg, full bleed (iOS rounds
// the corners itself). Generated once at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const mark = await readFile(join(process.cwd(), "app/icon.svg"), "base64");

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#0b0b0f",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered to PNG, not HTML */}
      <img
        src={`data:image/svg+xml;base64,${mark}`}
        width={180}
        height={180}
        alt=""
      />
    </div>,
    size,
  );
}
