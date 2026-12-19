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

/** Razones para comprar la app (beneficios para el dueño del negocio), no una lista de funciones. */
const bullets = ["Vendé las 24 horas", "Clientes que repiten en 1 clic", "Minoristas y mayoristas a la vez"];

/**
 * Un solo fondo para toda la imagen: blanco que se funde con azul en dos esquinas opuestas.
 * Arriba a la izquierda el celeste claro, abajo a la derecha el azul profundo.
 */
const background = [
  `radial-gradient(circle at 0% 0%, ${BLUE_LIGHT} 0%, rgba(186,230,253,0.85) 18%, rgba(186,230,253,0.4) 38%, rgba(186,230,253,0) 64%)`,
  `radial-gradient(circle at 100% 100%, ${BLUE_DARK} 0%, ${BLUE_DARK} 8%, rgba(29,78,216,0.7) 26%, rgba(29,78,216,0.28) 46%, rgba(29,78,216,0) 68%)`,
  WHITE,
].join(", ");

/** Grano muy fino: da textura de impreso y evita las bandas del degradado. */
const grain =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** Celular con borde de metal, reflejo de vidrio y una captura real de la portada de la app. */
const Phone = ({ src, style }: { src: string; style: React.CSSProperties }) => (
  <div style={{ position: "absolute", width: 400, ...style }}>
    {/* Resplandor detrás del celular */}
    <div
      style={{
        position: "absolute",
        left: -150,
        top: -60,
        width: 700,
        height: 760,
        borderRadius: "50%",
        background: "radial-gradient(closest-side, rgba(255,255,255,0.85), rgba(186,230,253,0.35) 55%, rgba(186,230,253,0))",
      }}
    />
    <div
      style={{
        position: "relative",
        borderRadius: 52,
        padding: 11,
        background: "linear-gradient(145deg, #3a4150 0%, #0a0c11 38%, #1c212c 70%, #4a5160 100%)",
        boxShadow: [
          "0 2px 0 rgba(255,255,255,0.35) inset",
          "0 0 0 1.5px rgba(255,255,255,0.22) inset",
          "0 46px 90px rgba(15,32,92,0.55)",
          "0 14px 28px rgba(0,0,0,0.3)",
        ].join(", "),
      }}
    >
      <div style={{ position: "relative", borderRadius: 42, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ display: "block", width: "100%" }} />
        {/* Reflejo de vidrio */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(118deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 28%, rgba(255,255,255,0) 46%)" }} />
      </div>
    </div>
  </div>
);

const Check = () => (
  <svg width="38" height="38" viewBox="0 0 28 28" style={{ flexShrink: 0, filter: "drop-shadow(0 3px 5px rgba(30,58,138,0.35))" }}>
    <defs>
      <linearGradient id="chk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={BLUE_MID} />
        <stop offset="1" stopColor={BLUE_DARK} />
      </linearGradient>
    </defs>
    <circle cx="14" cy="14" r="14" fill="url(#chk)" />
    <path d="M8.2 14.6l3.9 3.9 7.8-8.4" fill="none" stroke={WHITE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Poco texto y muy grande: en WhatsApp la vista previa se ve chica y tiene que llamar la atención. */
export const Og = () => (
  <AbsoluteFill style={{ background, fontFamily: inter.fontFamily }}>
    <AbsoluteFill style={{ backgroundImage: grain, backgroundSize: "240px 240px", opacity: 0.07, mixBlendMode: "multiply" }} />

    <div style={{ position: "absolute", left: 64, top: 52, display: "flex", alignItems: "center", gap: 18 }}>
      {/* Ícono de la app: la misma canasta (lucide "shopping-basket") que usa el logo de la tienda. */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 14,
          background: `linear-gradient(145deg, #3b6cf0 0%, ${BLUE_MID} 45%, ${BLUE_DARK} 100%)`,
          boxShadow: "0 1px 0 rgba(255,255,255,0.45) inset, 0 10px 20px rgba(29,78,216,0.35)",
          display: "grid",
          placeItems: "center",
        }}
      >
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

    <div style={{ position: "absolute", left: 64, top: 0, bottom: 0, width: 680, display: "flex", alignItems: "center", paddingTop: 72 }}>
      <div>
        <div style={{ fontFamily: poppins.fontFamily, fontWeight: 800, fontSize: 108, lineHeight: 1.0, letterSpacing: -3, color: BLACK }}>
          Tu negocio
          <br />
          <span style={{ backgroundImage: `linear-gradient(90deg, ${BLUE_DARK} 0%, ${BLUE_MID} 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
            en el móvil
          </span>
        </div>
        {/* Pocos puntos, cortos y grandes: se leen aunque la vista previa sea chica. */}
        <ul style={{ margin: "32px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 14 }}>
          {bullets.map((b) => (
            <li key={b} style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 600, color: BLACK, whiteSpace: "nowrap" }}>
              <Check />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>

    <Phone src="app-home.png" style={{ left: 756, top: 40, transform: "rotate(3deg)", transformOrigin: "50% 100%" }} />
  </AbsoluteFill>
);
