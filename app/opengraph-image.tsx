import { ImageResponse } from "next/og";

export const alt = "Luca Di Gianni";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 96,
        backgroundColor: "#0a0a0a",
        color: "#fafafa",
      }}>
      <div style={{ fontSize: 88 }}>Luca Di Gianni</div>
      <div style={{ marginTop: 24, fontSize: 40, color: "#a1a1a1" }}>
        ldgni.io
      </div>
    </div>,
    size,
  );
}
