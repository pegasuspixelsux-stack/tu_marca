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

/** Un solo fondo para toda la imagen: blanco con un degradado azul en dos esquinas opuestas. */
const background = [
  `radial-gradient(circle at 0% 0%, ${BLUE_LIGHT} 0%, rgba(186,230,253,0) 52%)`,
  `radial-gradient(circle at 100% 100%, rgba(29,78,216,0.38) 0%, rgba(29,78,216,0) 55%)`,
  WHITE,
].join(", ");

/** Marco de celular con una captura real de la portada de la app. */
const Phone = ({ src, style }: { src: string; style: React.CSSProperties }) => (
  <div
    style={{
      position: "absolute",
      width: 400,
      borderRadius: 50,
      background: BLACK,
      padding: 10,
      boxShadow: "0 28px 56px rgba(30,58,138,0.4), 0 4px 12px rgba(0,0,0,0.3)",
      ...style,
    }}
  >
    <Img src={staticFile(src)} style={{ display: "block", width: "100%", borderRadius: 41 }} />
  </div>
);

/** Poco texto y muy grande: en WhatsApp la vista previa se ve chica y tiene que llamar la atención. */
export const Og = () => (
  <AbsoluteFill style={{ background, fontFamily: inter.fontFamily }}>
    <div style={{ position: "absolute", left: 64, top: 52, display: "flex", alignItems: "center", gap: 18 }}>
      {/* Ícono de la app: la misma canasta (lucide "shopping-basket") que usa el logo de la tienda. */}
      <div style={{ width: 64, height: 64, borderRadius: 8, background: BLUE_MID, display: "grid", placeItems: "center" }}>
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 11-1 9" />
          <path d="m19 11-4-7" />
          <path d="M2 11h20" />
          <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
          <path d="M4.5 15.5h15" />
          <path d="m5 11 4-7" />
          <path d="m9 11 1 9" />
        </svg>
      </div>
      <div style={{ fontFamily: poppins.fontFamily, fontWeight: 800, fontSize: 50, color: BLACK, letterSpacing: -1 }}>Merkado</div>
    </div>

    <div
      style={{
        position: "absolute",
        left: 64,
        top: 0,
        bottom: 0,
        width: 680,
        display: "flex",
        alignItems: "center",
        paddingTop: 40,
        fontFamily: poppins.fontFamily,
        fontWeight: 800,
        fontSize: 108,
        lineHeight: 1.0,
        letterSpacing: -3,
        color: BLACK,
      }}
    >
      <div>
        Tu mercado
        <br />
        <span style={{ color: BLUE_DARK }}>en móvil</span>
      </div>
    </div>

    <Phone src="app-home.png" style={{ left: 756, top: 40 }} />
  </AbsoluteFill>
);
