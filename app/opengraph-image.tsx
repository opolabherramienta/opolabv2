import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The picture WhatsApp, Instagram, X and the rest show when someone shares
// a link to OpoLab. It says nothing about dates or prices, so it stays
// true before and after the registration opens.
export const alt = "OpoLab: el planificador para opositores a profesorado de Secundaria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = {
  boli: "#8b5cf6",
  boliEdge: "#6a3fe0",
  azul: "#3b82f6",
  azulEdge: "#2563eb",
  subrayador: "#fbbf24",
  subrayadorEdge: "#d4950a",
  aprobado: "#10b981",
  aprobadoEdge: "#0a8f63",
  tinta: "#1e1a38",
};

const balls = [
  { number: 7, fill: colors.subrayador, edge: colors.subrayadorEdge, text: colors.tinta },
  { number: 23, fill: colors.azul, edge: colors.azulEdge, text: "#ffffff" },
  { number: 41, fill: colors.aprobado, edge: colors.aprobadoEdge, text: "#ffffff" },
  { number: 68, fill: "#ffffff", edge: "#c5bce0", text: colors.boliEdge },
];

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo-opolab-blanco.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  // The two typefaces of the site: Bricolage Grotesque for the headline
  // and Figtree for the rest. The picture cannot use the ones the pages
  // load, so their files live in `app/_fonts`.
  const font = (file: string) => readFile(join(process.cwd(), "app/_fonts", file));
  const [display, body, bodyBold] = await Promise.all([
    font("BricolageGrotesque-ExtraBold.ttf"),
    font("Figtree-Medium.ttf"),
    font("Figtree-ExtraBold.ttf"),
  ]);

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
          background: colors.boli,
          color: "#ffffff",
          fontFamily: "Figtree",
          fontWeight: 500,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -140,
            left: -120,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.10)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -110,
            bottom: -150,
            width: 480,
            height: 480,
            borderRadius: 9999,
            background: "rgba(16,185,129,0.40)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={94} src={logoSrc} width={241} />
          <div
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.16)",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            Oposiciones a profesorado de Secundaria
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Bricolage Grotesque", fontSize: 76, fontWeight: 800, lineHeight: 1.08 }}>
            Que la bola que salga
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 10 }}>
            <div style={{ display: "flex", fontFamily: "Bricolage Grotesque", fontSize: 76, fontWeight: 800, lineHeight: 1.08 }}>sea</div>
            <div
              style={{
                display: "flex",
                marginLeft: 22,
                padding: "4px 24px 10px",
                borderRadius: 24,
                background: colors.aprobado,
                boxShadow: `0 8px 0 ${colors.aprobadoEdge}`,
                fontFamily: "Bricolage Grotesque",
                fontSize: 76,
                fontWeight: 800,
                lineHeight: 1.08,
              }}
            >
              una de las tuyas.
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 28, lineHeight: 1.35 }}>
            <div style={{ display: "flex" }}>Tu temario en bolas, un plan que se hace solo</div>
            <div style={{ display: "flex" }}>y repasos que llegan cuando toca.</div>
            <div style={{ display: "flex", marginTop: 14, fontWeight: 800 }}>opolab.net</div>
          </div>
          <div style={{ display: "flex", flexShrink: 0 }}>
            {balls.map((ball) => (
              <div
                key={ball.number}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 88,
                  height: 88,
                  marginLeft: 14,
                  borderRadius: 9999,
                  background: ball.fill,
                  boxShadow: `0 8px 0 ${ball.edge}`,
                  color: ball.text,
                  fontFamily: "Bricolage Grotesque",
                  fontSize: 38,
                  fontWeight: 800,
                }}
              >
                {ball.number}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: display, weight: 800, style: "normal" },
        { name: "Figtree", data: body, weight: 500, style: "normal" },
        { name: "Figtree", data: bodyBold, weight: 800, style: "normal" },
      ],
    },
  );
}
