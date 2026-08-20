import { ImageResponse } from "next/og";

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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1447e6 0%, #0ea5e9 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800 }}>masia</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 16, opacity: 0.9 }}>
          Compare flights, hotels, cars &amp; activities worldwide
        </div>
      </div>
    ),
    { ...size }
  );
}
