import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/siteConfig";

export const alt = `${siteConfig.name} — janitorial & cleaning supplies`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), "public/social/klynstar-profile.png"))).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#F3ECDD", padding: 72, flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logo} width={88} height={88} style={{ borderRadius: 18 }} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, color: "#3C442C", fontWeight: 700 }}>Klynstar</div>
            <div style={{ fontSize: 18, color: "#66734B", letterSpacing: 8 }}>MARKETING</div>
          </div>
        </div>
        <div style={{ fontSize: 76, color: "#3C442C", lineHeight: 1.05, maxWidth: 900 }}>Clean spaces start with the right supplies.</div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, color: "#3C442C" }}>
          <div style={{ background: "#9AA57D", padding: "10px 24px", borderRadius: 999 }}>Janitorial supplies</div>
          <div style={{ background: "#CDBB98", padding: "10px 24px", borderRadius: 999 }}>Wholesale & retail</div>
          <div style={{ background: "#E7DDC7", padding: "10px 24px", borderRadius: 999 }}>Metro Manila delivery</div>
        </div>
      </div>
    ),
    size,
  );
}
