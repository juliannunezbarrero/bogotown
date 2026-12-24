export const medidas = { ancho: 9.0, fondo: 19.7, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e2, BLANCO2 = 0xd8d9d6, REJA = 0xf2f2ef, TEJA = 0xb06a4c, TEJA2 = 0x8f4f39;
  const GRIS = 0x77756f, VID = 0x39444c, ZOC = 0xb9b8b2;

  // ---------- Volumes ----------
  caja(4.5, 9, 0, 2.85, 0.12, 5.0, 'liso', BLANCO);        // front single-storey body
  caja(0.05, 4.5, 0, 2.85, 4.02, 5.0, 'liso', BLANCO);     // set-back left front
  caja(0.05, 9, 0, 5.7, 5.0, 13.35, 'liso', BLANCO);       // two-storey house
  caja(0.1, 3.5, 0, 5.7, 13.35, 19.55, 'liso', BLANCO2);   // rear wing

  // ---------- Plinths ----------
  caja(4.5, 9, 0, 0.22, 0.09, 0.12, 'concreto', ZOC);
  caja(0.05, 4.5, 0, 0.3, 3.99, 4.02, 'concreto', ZOC);

  // ---------- Lean-to roofs behind the front walls ----------
  inclinado(4.5, 9, 2.87, 0.35, 3.55, 5.0, 'concreto', GRIS);
  cuad([4.5, 2.85, 0.35], [4.5, 2.85, 5], [4.5, 3.55, 5], [4.5, 2.87, 0.35], 'liso', BLANCO2);
  cuad([9, 2.85, 0.35], [9, 2.85, 5], [9, 3.55, 5], [9, 2.87, 0.35], 'liso', BLANCO2);
  for (let i = 1; i < 15; i++) {
    const x = 4.5 + i * 0.3;
    cuad([x - 0.03, 2.89, 0.4], [x + 0.03, 2.89, 0.4], [x + 0.03, 3.57, 5], [x - 0.03, 3.57, 5], 'concreto', 0x5f5d58);
  }
  inclinado(0.05, 4.5, 2.95, 4.3, 3.2, 5.0, 'concreto', GRIS);

  // ---------- Clay tile coping ----------
  function albardilla(x0, x1, z) {
    caja(x0, x1, 2.78, 2.88, z - 0.1, z + 0.42, 'liso', BLANCO2);
    inclinado(x0, x1, 2.88, z - 0.2, 3.12, z + 0.2, 'ladrillo', TEJA2);
    cuad([x0, 3.12, z + 0.2], [x1, 3.12, z + 0.2], [x1, 2.88, z + 0.45], [x0, 2.88, z + 0.45], 'liso', TEJA2);
    cuad([x0, 2.88, z - 0.2], [x1, 2.88, z - 0.2], [x1, 2.88, z + 0.45], [x0, 2.88, z + 0.45], 'liso', TEJA2);
    const n = Math.round((x1 - x0) / 0.22), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.03, b = a + w - 0.06, m = (a + b) / 2;
      const c = i % 3 === 0 ? 0xbd7857 : TEJA;
      // half-round tile approximated with two facets
      cuad([a, 2.88, z - 0.21], [m, 2.96, z - 0.21], [m, 3.2, z + 0.2], [a, 3.12, z + 0.2], 'liso', c);
      cuad([m, 2.96, z - 0.21], [b, 2.88, z - 0.21], [b, 3.12, z + 0.2], [m, 3.2, z + 0.2], 'liso', TEJA);
      cuad([a, 2.88, z - 0.21], [b, 2.88, z - 0.21], [m, 2.96, z - 0.21], [m, 2.96, z - 0.21], 'liso', TEJA2);
    }
  }
  albardilla(4.5, 9, 0.12);
  albardilla(0.05, 4.5, 4.02);

  // ---------- Razor-wire coils on the coping ----------
  function concertina(x0, x1, z) {
    const r = 0.23, cy = 3.36, n = Math.floor((x1 - x0 - 0.5) / 0.34);
    for (let i = 0; i <= n; i++) {
      const cx = x0 + 0.25 + i * 0.34;
      for (let k = 0; k < 8; k++) {
        const t0 = k * Math.PI / 4, t1 = (k + 1) * Math.PI / 4;
        const p = (t, q) => [cx + q * Math.cos(t), cy + q * Math.sin(t), z + 0.2];
        cuad(p(t0, r), p(t1, r), p(t1, r + 0.018), p(t0, r + 0.018), 'metal', 0xa3a6a8);
      }
    }
    caja(x0 + 0.02, x1 - 0.02, 3.35, 3.365, z + 0.19, z + 0.21, 'metal', 0xa3a6a8);
    for (const x of [x0 + 0.03, (x0 + x1) / 2, x1 - 0.05])
      caja(x, x + 0.03, 2.9, 3.62, z + 0.185, z + 0.215, 'metal', 0x8d9092);
  }
  concertina(4.5, 9, 0.12);
  concertina(0.05, 4.5, 4.02);

  // ---------- Grilled openings with rounded corners (left wall) ----------
  function vano(a0, a1, y0, y1, p, r, nb) {
    pano('frente', a0, a1, y0, y1, p - 0.012, 'vidrio', VID);
    const q = p - 0.02;
    if (r > 0) {
      const e = [[a0, y0, 1, 1], [a1, y0, -1, 1], [a0, y1, 1, -1], [a1, y1, -1, -1]];
      for (const [x, y, sx, sy] of e)
        cuad([x, y, q], [x + sx * r, y, q], [x + sx * r * 0.3, y + sy * r * 0.3, q], [x, y + sy * r, q], 'liso', BLANCO);
    }
    const w = (a1 - a0) / nb;
    for (let i = 0; i <= nb; i++) {
      const x = a0 + i * w;
      const c = r > 0 && (i === 0 || i === nb) ? r * 0.8 : 0;
      caja(x - 0.012, x + 0.012, y0 + c, y1 - c, p - 0.06, p, 'metal', REJA);
    }
    const h = y1 - y0;
    for (const f of [0.14, 0.5, 0.86])
      caja(a0, a1, y0 + h * f - 0.015, y0 + h * f + 0.015, p - 0.065, p, 'metal', REJA);
    // scroll ornaments
    for (let i = 0; i < nb; i += 2) {
      const cx = a0 + (i + 0.5) * w, cy = y0 + h * 0.62, s = w * 0.5;
      cuad([cx - s, cy, p - 0.055], [cx, cy - 0.09, p - 0.055], [cx + s, cy, p - 0.055], [cx, cy + 0.09, p - 0.055], 'metal', REJA);
    }
  }
  vano(0.25, 1.05, 0.5, 2.45, 4.02, 0.2, 6);
  vano(2.1, 3.6, 0.75, 2.45, 4.02, 0, 10);
  caja(2.0, 3.7, 0.67, 0.75, 3.94, 4.02, 'liso', BLANCO2);

  // ---------- Pedestrian door and white gate ----------
  const zf = 0.12;
  function porton(a0, a1, hojas, barras) {
    const y0 = 0.06, y1 = 2.42;
    pano('frente', a0, a1, y0, y1, zf - 0.035, 'liso', 0x8d9394);
    pano('frente', a0, a1, 1.0, y1, zf - 0.04, 'vidrio', 0x6f7a80);
    caja(a0 - 0.06, a1 + 0.06, y1, y1 + 0.07, zf - 0.09, zf, 'metal', REJA);
    caja(a0, a1, y0, y0 + 0.3, zf - 0.07, zf, 'metal', REJA);
    const w = (a1 - a0) / hojas;
    for (let h = 0; h <= hojas; h++) {
      const x = a0 + h * w;
      caja(x - 0.035, x + 0.035, 0, y1, zf - 0.085, zf, 'metal', REJA);
    }
    for (const y of [0.98, 1.62, 2.12])
      caja(a0, a1, y - 0.02, y + 0.02, zf - 0.075, zf, 'metal', REJA);
    const n = hojas * barras, b = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + (i + 0.5) * b;
      caja(x - 0.014, x + 0.014, y0 + 0.3, y1, zf - 0.07, zf, 'metal', REJA);
      if (i % 2 === 0)
        cuad([x - b * 0.6, 1.3, zf - 0.072], [x, 1.18, zf - 0.072], [x + b * 0.6, 1.3, zf - 0.072], [x, 1.42, zf - 0.072], 'metal', REJA);
    }
  }
  porton(4.68, 5.38, 1, 6);
  porton(5.55, 7.8, 3, 6);
  caja(5.27, 5.32, 1.05, 1.2, zf - 0.12, zf, 'metal', 0x55585a);
  caja(4.85, 5.2, 2.55, 2.7, zf - 0.02, zf, 'liso', 0x4b4d4e);      // house-number plaque
  // electricity meter cabinet
  caja(8.25, 8.6, 1.15, 1.8, zf - 0.09, zf, 'metal', 0xa9ada9);
  pano('frente', 8.34, 8.5, 1.5, 1.7, zf - 0.095, 'vidrio', 0x20262a);

  // ---------- Upper storey, front ----------
  const sup = [[0.2, 0.85, 3.95, 5.15, 1], [1.7, 2.55, 4.45, 5.1, 2], [3.6, 4.2, 4.5, 5.05, 1],
               [5.0, 5.6, 4.5, 5.05, 1], [6.3, 6.95, 4.5, 5.05, 1], [7.8, 8.5, 4.45, 5.1, 2]];
  for (const [a, b, y0, y1, nx] of sup) {
    ventana('frente', a, b, y0, y1, 5.0, {vidrio: VID, marco: 0xf0f0ec, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1});
    caja(a - 0.05, b + 0.05, y0 - 0.1, y0 - 0.04, 4.9, 5.0, 'liso', BLANCO2);
  }

  // ---------- Eaves, flat roof and parapet ----------
  caja(0.05, 9, 5.7, 5.92, 4.65, 13.35, 'liso', 0xeeeeea);
  caja(0.05, 9, 5.62, 5.7, 4.8, 5.0, 'liso', 0xb5b6b3);
  caja(0.1, 3.5, 5.7, 5.92, 13.35, 19.6, 'liso', 0xeeeeea);
  techo(0.15, 8.9, 4.75, 13.25, 5.93, 'concreto', 0x8b8983);
  techo(0.2, 3.4, 13.25, 19.5, 5.93, 'concreto', 0x8b8983);
  caja(0.05, 0.2, 5.92, 6.1, 5.0, 13.35, 'liso', BLANCO2);
  caja(8.85, 9, 5.92, 6.1, 5.0, 13.35, 'liso', BLANCO2);
  caja(3.6, 8.85, 5.92, 6.1, 13.2, 13.35, 'liso', BLANCO2);
  caja(0.1, 0.25, 5.92, 6.1, 13.35, 19.55, 'liso', BLANCO2);
  caja(3.35, 3.5, 5.92, 6.1, 13.35, 19.55, 'liso', BLANCO2);
  caja(0.25, 3.35, 5.92, 6.1, 19.4, 19.55, 'liso', BLANCO2);
  // skylight and vent
  caja(4.8, 6.2, 5.92, 6.2, 8.4, 9.8, 'liso', BLANCO2);
  techo(4.9, 6.1, 8.5, 9.7, 6.21, 'vidrio', 0x8fa3ad);
  caja(1.2, 1.7, 5.92, 6.7, 11.0, 11.5, 'concreto', 0xb8b6b0);

  // Service mast and downpipe
  caja(7.35, 7.4, 2.9, 5.7, 0.3, 0.35, 'metal', 0x777b7d);
  caja(7.35, 7.7, 5.62, 5.67, 0.3, 0.35, 'metal', 0x777b7d);
  caja(4.55, 4.63, 3.3, 5.7, 4.92, 5.0, 'liso', BLANCO2);

  // ---------- Rear facades ----------
  const o = {vidrio: VID, marco: 0xf0f0ec, grosor: 0.06, nx: 2, ny: 1};
  ventana('fondo', 4.1, 5.7, 3.8, 5.1, 13.35, o);
  ventana('fondo', 6.7, 8.3, 3.8, 5.1, 13.35, o);
  ventana('fondo', 4.1, 6.3, 0.1, 2.3, 13.35, {vidrio: VID, marco: 0xf0f0ec, nx: 3, ny: 1});
  ventana('fondo', 7.0, 8.3, 1.0, 2.3, 13.35, o);
  ventana('fondo', 1.0, 2.6, 3.8, 5.1, 19.55, o);
  ventana('fondo', 1.0, 2.6, 0.9, 2.3, 19.55, o);
  for (const z of [14.4, 17.2]) {
    ventana('der', z, z + 1.4, 3.8, 5.1, 3.5, o);
    ventana('der', z, z + 1.4, 0.9, 2.3, 3.5, o);
  }
}
