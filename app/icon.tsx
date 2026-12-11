import { ImageResponse } from "next/og";
import { site } from "@/config";

export const size = { width: 64, height: 64 };
export const contentType = "image/webp";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: site.theme.primary,
        borderRadius: 14,
      }}
    >
      <svg width="46" height="46" viewBox="0 0 32 32">
        <path
          d="M2 24 16 7l14 17h-5.5L16 14 7.5 24z"
          fill={site.theme.accent}
        />
        <path
          d="M9 27h14"
          stroke="#ffffff"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>,
    { ...size },
  );
}
