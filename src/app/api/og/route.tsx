import { ImageResponse } from "next/og";
import { type NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") || "Pusulam Kendim";
  const city = searchParams.get("city") || "";
  const country = searchParams.get("country") || "";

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
          background: "linear-gradient(135deg, #0C4A6E 0%, #0EA5E9 50%, #38BDF8 100%)",
          fontFamily: "sans-serif",
          padding: "60px",
        }}
      >
        {/* Brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              fontSize: "28px",
              color: "#bae6fd",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Pusulam Kendim
          </div>
        </div>

        {/* City */}
        <div
          style={{
            fontSize: city.length > 12 ? "64px" : "80px",
            fontWeight: 700,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.1,
            marginBottom: "16px",
            textShadow: "0 2px 10px rgba(0,0,0,0.3)",
          }}
        >
          {city}
        </div>

        {/* Country */}
        {country && (
          <div
            style={{
              fontSize: "32px",
              color: "#e0f2fe",
              textAlign: "center",
              marginBottom: "32px",
            }}
          >
            {country}
          </div>
        )}

        {/* Divider */}
        <div
          style={{
            width: "80px",
            height: "4px",
            background: "#F97316",
            borderRadius: "2px",
            marginBottom: "32px",
          }}
        />

        {/* Title */}
        <div
          style={{
            fontSize: "24px",
            color: "#bae6fd",
            textAlign: "center",
            maxWidth: "800px",
            lineHeight: 1.4,
          }}
        >
          {title}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
