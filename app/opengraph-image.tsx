import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile, site } from "@/content/profile";

// The link preview for social sites and chat apps: the site's title card,
// letterboxed, with the reel strip down the side. Generated once at build
// time. Fonts are local TTFs (next/og can't read next/font's woff2).
export const alt = `A film by ${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) =>
  readFile(join(process.cwd(), "assets/fonts", file));
const [anton, geist, geistMedium, geistItalic] = await Promise.all([
  font("Anton-Regular.ttf"),
  font("Geist-Regular.ttf"),
  font("Geist-Medium.ttf"),
  font("Geist-Italic.ttf"),
]);

const ink = "#0b0b0f";
const reel = "#f2ead8";
const faint = "#8c867d";
const cel = "#f4b942";
const marquee = "#e63946";
const bar = 56;

// Surname on its own line, like the site's title card on narrow screens.
const surname = profile.name.split(" ").at(-1);
const givenNames = profile.name.slice(0, -(surname?.length ?? 0)).trim();

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: ink,
        backgroundImage:
          "radial-gradient(ellipse at 35% 50%, #1a1a22 0%, #0b0b0f 70%)",
        fontFamily: "Geist",
        color: reel,
      }}
    >
      {/* Letterbox bars */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: bar,
          background: "#000",
          borderBottom: "1px solid rgba(242,234,216,0.2)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: bar,
          background: "#000",
          borderTop: "1px solid rgba(242,234,216,0.2)",
        }}
      />

      {/* Reel strip with sprocket holes and the playhead */}
      <div
        style={{
          position: "absolute",
          top: bar,
          bottom: bar,
          right: 56,
          width: 22,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-around",
          alignItems: "center",
          borderLeft: "1px solid rgba(242,234,216,0.12)",
          borderRight: "1px solid rgba(242,234,216,0.12)",
        }}
      >
        {Array.from({ length: 16 }, (_, i) => (
          <div
            key={i}
            style={{
              width: 10,
              height: 8,
              borderRadius: 2,
              background: i === 11 ? cel : "rgba(242,234,216,0.16)",
            }}
          />
        ))}
      </div>

      {/* Title card */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingLeft: 96,
          paddingTop: bar,
          paddingBottom: bar,
          width: "100%",
        }}
      >
        <div
          style={{
            fontFamily: "Geist Italic",
            fontSize: 30,
            color: faint,
          }}
        >
          A film by
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 14,
            fontFamily: "Anton",
            fontSize: 124,
            lineHeight: 1,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          <span>{givenNames}</span>
          <span>{surname}</span>
        </div>
        <div
          style={{
            marginTop: 30,
            fontFamily: "Geist Medium",
            fontSize: 38,
            color: cel,
          }}
        >
          {profile.role}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 40,
            fontSize: 26,
            color: faint,
          }}
        >
          <span>{site.name}</span>
          {profile.openToWork && (
            <span style={{ display: "flex", alignItems: "center" }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  marginLeft: 36,
                  marginRight: 12,
                  borderRadius: 999,
                  background: marquee,
                  boxShadow: `0 0 10px ${marquee}`,
                }}
              />
              Open to work
            </span>
          )}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Anton", data: anton, weight: 400, style: "normal" },
        { name: "Geist", data: geist, weight: 400, style: "normal" },
        {
          name: "Geist Medium",
          data: geistMedium,
          weight: 500,
          style: "normal",
        },
        {
          name: "Geist Italic",
          data: geistItalic,
          weight: 400,
          style: "italic",
        },
      ],
    },
  );
}
