import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name}: Marketing Products & Services for Brands`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** OG image system (brief §11): ink bg, VAKIN. wordmark, yellow rule. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontSize: 56,
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
          }}
        >
          VAKIN
          <div
            style={{
              width: 14,
              height: 14,
              background: "#FFD100",
              borderRadius: 4,
              marginLeft: 6,
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#FFFFFF",
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            Marketing that refuses to be ignored.
          </div>
          <div style={{ fontSize: 28, color: "#A8A29E" }}>
            The marketing platform + on-demand team
          </div>
        </div>

        <div
          style={{
            width: "100%",
            height: 10,
            background: "#FFD100",
            borderRadius: 5,
          }}
        />
      </div>
    ),
    { ...size },
  );
}
