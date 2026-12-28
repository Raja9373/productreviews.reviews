import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#09090B",
          color: "#FFFFFF",
          fontSize: 20,
          fontWeight: 800,
          borderRadius: 6,
        }}
      >
        p<span style={{ color: "#60A5FA" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
