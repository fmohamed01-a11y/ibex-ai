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
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0B5ED7 0%, #FFFFFF 52%, #FFD21F 100%)",
          borderRadius: 8,
          fontSize: 15,
          fontWeight: 900,
          color: "#0A1930",
          fontFamily: "Arial",
        }}
      >
        IA
      </div>
    ),
    size
  );
}
