import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

let logoDataUrl: Promise<string> | undefined;

function loadLogo() {
  logoDataUrl ??= readFile(path.join(process.cwd(), "public/images/oryen-solutions-logo.png")).then(
    (buffer) => `data:image/png;base64,${buffer.toString("base64")}`,
  );
  return logoDataUrl;
}

type OgCardOptions = {
  /** Small label above the title, e.g. "Service" or a blog category. */
  eyebrow: string;
  title: string;
  /** Optional one-line supporting text under the title. */
  subtitle?: string;
};

/** Branded 1200×630 social share card used by every opengraph-image route. */
export async function renderOgCard({ eyebrow, title, subtitle }: OgCardOptions) {
  const logo = await loadLogo();
  const titleSize = title.length > 70 ? 52 : title.length > 45 ? 60 : 68;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #ffffff 0%, #eaf4fd 60%, #d6e9fb 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={302} height={80} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 20px",
              borderRadius: 999,
              background: "#052659",
              color: "#ffffff",
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ marginTop: 28, fontSize: titleSize, fontWeight: 800, lineHeight: 1.12, color: "#021024" }}>{title}</div>
          {subtitle ? <div style={{ marginTop: 20, fontSize: 28, lineHeight: 1.35, color: "#334155" }}>{subtitle}</div> : null}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, color: "#052659" }}>
          <span style={{ fontWeight: 700 }}>{new URL(siteConfig.url).host}</span>
          <span>Web · Mobile · SaaS · AI Automation</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
