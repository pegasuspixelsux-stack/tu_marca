/**
 * Colores de la barra de navegación superior y del pie de página.
 * Valores: "black", "white" o cualquier color hexadecimal (por ejemplo "#1e3a8a").
 * El color del texto se elige solo (blanco sobre fondos oscuros, negro sobre claros).
 */
export const chrome: { nav: string; footer: string } = {
  nav: "#0b1a3d",
  footer: "#0b1a3d",
};

const named: Record<string, string> = { black: "#000000", white: "#ffffff" };

function hex(color: string) {
  const value = named[color.toLowerCase()] ?? color;
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(value);
  const full = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(value);
  const parts = short ? short.slice(1).map((c) => c + c) : full ? full.slice(1) : null;
  return { value: parts ? `#${parts.join("")}` : "#000000", rgb: (parts ?? ["00", "00", "00"]).map((p) => parseInt(p, 16)) };
}

/** Texto blanco o negro, el de mayor contraste con el fondo. */
function textOn(color: string) {
  const [r, g, b] = hex(color).rgb.map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000000" : "#ffffff";
}

/** Variables CSS que usan la barra superior y el pie. */
export const chromeVars = {
  "--nav-bg": hex(chrome.nav).value,
  "--nav-fg": textOn(chrome.nav),
  "--footer-bg": hex(chrome.footer).value,
  "--footer-fg": textOn(chrome.footer),
} as React.CSSProperties;
