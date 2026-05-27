import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: 32,
        height: 32,
        background: "#1a1a1a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Georgia, serif",
        fontSize: 13,
        fontWeight: 900,
        color: "#f5f0e8",
        letterSpacing: "0.5px",
        borderTop: "3px solid #f5f0e8",
      }}
    >
      AP
    </div>,
    { width: 32, height: 32 },
  );
}
