import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 19,
          background: "#171717",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FFF21A",
          fontWeight: 900,
          borderRadius: 8,
          border: "2px solid #A66BFF",
          fontFamily: "sans-serif",
        }}
      >
        K
      </div>
    ),
    {
      ...size,
    }
  );
}
