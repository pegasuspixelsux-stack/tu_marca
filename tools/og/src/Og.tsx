import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const poppins = loadPoppins("normal", { weights: ["700", "800"], subsets: ["latin"] });
const inter = loadInter("normal", { weights: ["500", "600"], subsets: ["latin"] });

/* Guía de marca: blanco y negro, con tres azules de detalle. */
const BLACK = "#000000";
const WHITE = "#ffffff";
const BLUE_DARK = "#1e3a8a";
const BLUE_MID = "#1d4ed8";
const BLUE_LIGHT = "#bae6fd";

/** Texto grande a propósito: en WhatsApp la vista previa se ve muy chica. */
export const Og = () => (
  <AbsoluteFill style={{ background: WHITE, flexDirection: "row", fontFamily: inter.fontFamily }}>
    {/* Columna izquierda: texto */}
    <div style={{ width: 730, padding: "48px 40px 48px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 64, height: 64, borderRadius: 8, background: BLUE_MID, display: "grid", placeItems: "center", color: WHITE, fontFamily: poppins.fontFamily, fontWeight: 800, fontSize: 40 }}>M</div>
        <div style={{ fontFamily: poppins.fontFamily, fontWeight: 800, fontSize: 48, color: BLACK, letterSpacing: -1 }}>Merkado</div>
      </div>

      <div>
        <div style={{ fontFamily: poppins.fontFamily, fontWeight: 800, fontSize: 84, lineHeight: 1.02, color: BLACK, letterSpacing: -2.5 }}>
          Tu súper
          <br />
          de barrio,
          <br />
          <span style={{ color: BLUE_DARK }}>a domicilio</span>
        </div>
        <div style={{ marginTop: 22, fontSize: 34, fontWeight: 600, color: BLACK, lineHeight: 1.25 }}>
          Frutas, lácteos, pan y más.
          <br />
          Envío gratis desde $U&nbsp;2.500
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ background: BLACK, color: WHITE, borderRadius: 8, padding: "12px 24px", fontSize: 30, fontWeight: 600, whiteSpace: "nowrap" }}>Pedí online</div>
        <div style={{ background: BLUE_LIGHT, color: BLACK, borderRadius: 8, padding: "12px 24px", fontSize: 30, fontWeight: 600, whiteSpace: "nowrap" }}>Entregas de 6 a 12 h</div>
      </div>
    </div>

    {/* Columna derecha: imagen */}
    <div style={{ position: "relative", width: 470, height: 630 }}>
      <Img src={staticFile("mercado.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${BLUE_DARK}66, transparent 45%)` }} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: BLUE_DARK }} />
    </div>
  </AbsoluteFill>
);
