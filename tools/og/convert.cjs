/**
 * Convierte el PNG que renderiza Remotion en public/og.jpg.
 * Usa chromaSubsampling 4:4:4: con el 4:2:0 normal los bordes de color saturado (el cuadro azul del ícono)
 * se ven pixelados. Usa el `sharp` que ya trae la tienda (../../node_modules).
 */
const path = require("path");
const sharp = require(path.join(__dirname, "../../node_modules/sharp"));

sharp(path.join(__dirname, "out/og.png"))
  .jpeg({ quality: 92, chromaSubsampling: "4:4:4", mozjpeg: true })
  .toFile(path.join(__dirname, "../../public/og.jpg"))
  .then((info) => console.log(`public/og.jpg ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`));
