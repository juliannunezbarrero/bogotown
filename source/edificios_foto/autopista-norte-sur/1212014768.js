export const medidas = { ancho: 10.0, fondo: 24.2, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e7e6, BL2 = 0xdedbdc, GRIS = 0xc3c4cb, ROSA = 0xe6dcdc, LINEA = 0xb9b3b4;
  const VID = 0x46525c, OSC = 0x2b3036, MARCO = 0xf1f0ee, CUB = 0x9b9994, REMATE = 0x8d8b89;
  const AZUL = 0x2a2f86, NAR = 0xf0a02c;
  const D = 9.98;

  // ---------- volumes ----------
  caja(0.05, 2.3, 0, 5.9, 0.05, 1.5, 'liso', BL);          // left projecting bay
  caja(0.08, D, 0, 2.65, 1.3, 14.0, 'liso', ROSA);         // ground floor, set back
  caja(0.08, D, 2.65, 5.9, 0.9, 14.0, 'liso', BL);         // upper floor
  caja(0.12, 5.85, 0, 5.6, 14.0, 18.4, 'liso', BL2);       // rear wing
  caja(0.12, 4.75, 0, 3.1, 18.4, 24.0, 'liso', BL2);       // low rear wing
  techo(0.3, 9.8, 1.5, 13.8, 5.92, 'concreto', CUB);
  techo(0.3, 5.7, 14.2, 18.2, 5.62, 'concreto', CUB);
  techo(0.3, 4.6, 18.6, 23.8, 3.12, 'concreto', CUB);

  // ---------- fascias and parapets ----------
  caja(0.03, 2.42, 5.3, 6.27, -0.15, 0.3, 'liso', BL);
  caja(0.03, 2.42, 6.27, 6.33, -0.18, 0.33, 'liso', REMATE);
  caja(2.22, 2.42, 5.3, 6.27, 0.3, 1.1, 'liso', BL);
  caja(2.42, D, 5.62, 6.2, 0.45, 1.1, 'liso', BL);
  caja(2.42, D, 6.2, 6.26, 0.41, 1.13, 'liso', REMATE);
  caja(0.05, 0.22, 5.85, 6.2, 0.3, 14.0, 'liso', BL2);
  caja(9.81, D, 5.85, 6.2, 1.1, 14.0, 'liso', BL2);
  caja(0.22, 9.81, 5.85, 6.2, 13.83, 14.0, 'liso', BL2);
  caja(0.12, 0.27, 5.55, 5.85, 14.0, 18.4, 'liso', BL2);
  caja(5.7, 5.85, 5.55, 5.85, 14.0, 18.4, 'liso', BL2);
  caja(0.27, 5.7, 5.55, 5.85, 18.25, 18.4, 'liso', BL2);
  // small spotlights on the fascia
  for (const x of [3.5, 5.7, 7.95]) caja(x, x + 0.09, 5.86, 5.97, 0.33, 0.47, 'metal', 0x55565a);

  // ---------- left bay: upper window, sign band, entrance ----------
  ventana('frente', 0.08, 1.72, 4.17, 5.27, 0.05, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 1.72, 2.08, 4.17, 5.27, 0.05, {vidrio: VID, marco: MARCO});
  caja(2.12, 2.3, 4.15, 5.3, -0.06, 0.1, 'liso', BL);
  caja(0.05, 2.9, 2.55, 4.15, -0.1, 0.95, 'liso', 0xececee);
  // logo: orange S sweep, blue M with a head
  const zl = -0.13;
  const trazo = (pts, g, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, zl], [b[0] + nx, b[1] + ny, zl], [b[0] - nx, b[1] - ny, zl], [a[0] - nx, a[1] - ny, zl], 'liso', c);
    }
  };
  trazo([[0.4, 3.74], [0.2, 3.72], [0.13, 3.55], [0.32, 3.32], [0.3, 3.1], [0.1, 2.95]], 0.09, NAR);
  trazo([[0.36, 3.0], [0.42, 3.72], [0.56, 3.36], [0.7, 3.74], [0.76, 2.98]], 0.09, AZUL);
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 4, r = 0.13, cx = 0.56, cy = 3.93;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), zl], [cx + r * Math.cos(b), cy + r * Math.sin(b), zl],
         [cx - r * Math.cos(a), cy - r * Math.sin(a), zl], [cx - r * Math.cos(b), cy - r * Math.sin(b), zl], 'liso', AZUL);
  }
  aviso('frente', 0.84, 2.87, 3.16, 3.66, -0.13, 'SERVIMED', {fondo: 0xececee, tinta: AZUL});
  aviso('frente', 1.85, 2.87, 2.74, 3.1, -0.13, 'IPS-SA', {fondo: 0xececee, tinta: NAR});

  // ground floor of the bay
  caja(0.08, 2.05, 0.08, 2.5, 0.0, 0.08, 'liso', 0xe2e2e4);
  pano('frente', 0.12, 0.86, 0.85, 2.3, -0.02, 'liso', 0xc9cace);
  for (let i = 0; i < 7; i++) pano('frente', 0.18, 0.8, 1.0 + i * 0.18, 1.05 + i * 0.18, -0.03, 'liso', 0x9c9da4);
  ventana('frente', 1.08, 1.95, 0.72, 2.42, 0.0, {vidrio: OSC, marco: MARCO, nx: 2});
  for (let i = 1; i < 6; i++) {
    const x = 1.08 + i * 0.145;
    caja(x - 0.012, x + 0.012, 0.76, 2.38, -0.05, 0.01, 'metal', 0xeeeeee);
  }

  // ---------- main upper floor ----------
  // first window: side leaves with transoms and a wide central pane
  ventana('frente', 3.35, 3.95, 4.97, 5.45, 0.9, {vidrio: VID, marco: MARCO});
  ventana('frente', 3.35, 3.95, 4.17, 4.97, 0.9, {vidrio: VID, marco: MARCO});
  ventana('frente', 3.95, 6.03, 4.17, 5.45, 0.9, {vidrio: 0x525c62, marco: MARCO});
  ventana('frente', 6.03, 6.65, 4.97, 5.45, 0.9, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.03, 6.65, 4.17, 4.97, 0.9, {vidrio: VID, marco: MARCO});
  // grey projecting spandrel
  caja(2.9, 6.95, 2.65, 4.15, 0.35, 0.95, 'liso', GRIS);
  pano('frente', 2.9, 6.95, 2.65, 2.75, 0.34, 'liso', 0xdadade);
  // small high window
  ventana('frente', 7.0, 8.42, 4.88, 5.48, 0.9, {vidrio: VID, marco: MARCO, nx: 2});
  // right window
  ventana('frente', 8.8, 9.38, 5.02, 5.45, 0.9, {vidrio: VID, marco: MARCO});
  ventana('frente', 8.8, 9.38, 3.77, 5.02, 0.9, {vidrio: OSC, marco: MARCO});
  ventana('frente', 9.38, 9.96, 3.77, 5.45, 0.9, {vidrio: 0x5b646a, marco: MARCO});
  cuad([8.8, 3.8, 0.86], [8.68, 3.8, 0.5], [8.68, 5.0, 0.5], [8.8, 5.0, 0.86], 'liso', MARCO);
  // horizontal siding joints
  for (const y of [3.15, 3.65]) pano('frente', 6.95, D, y, y + 0.03, 0.885, 'liso', LINEA);
  for (const y of [4.15, 4.65]) pano('frente', 6.95, 8.66, y, y + 0.03, 0.885, 'liso', LINEA);
  for (const y of [4.4, 4.9]) pano('frente', 2.42, 3.3, y, y + 0.03, 0.885, 'liso', LINEA);
  caja(6.95, D, 2.6, 2.7, 0.82, 1.35, 'liso', BL);

  // ---------- main ground floor ----------
  rejilla(2.85, 6.85, 1.98, 2.55, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.3, {vidrio: OSC, marco: MARCO, grosor: 0.05});
  }, {margenX: 0.02, margenY: 0});
  // information plaques
  pano('frente', 2.95, 3.35, 0.7, 1.85, 1.28, 'liso', 0xc6c2c6);
  for (let i = 0; i < 6; i++) pano('frente', 3.0, 3.3, 0.8 + i * 0.17, 0.85 + i * 0.17, 1.27, 'liso', 0x96949c);
  pano('frente', 5.0, 5.36, 1.5, 1.86, 1.28, 'liso', 0x2c4a94);
  pano('frente', 5.6, 6.7, 1.0, 1.86, 1.28, 'liso', 0xcbc6ca);
  for (let i = 0; i < 5; i++) pano('frente', 5.66, 6.64, 1.08 + i * 0.16, 1.13 + i * 0.16, 1.27, 'liso', 0x98959d);
  // glazed entrance
  caja(7.12, 7.26, 0, 2.6, 1.1, 1.35, 'liso', BL);
  ventana('frente', 7.28, 8.08, 0.04, 2.52, 1.3, {vidrio: OSC, marco: 0x5a5453, ny: 2});
  ventana('frente', 8.08, 8.86, 0.04, 2.52, 1.3, {vidrio: OSC, marco: 0x5a5453, ny: 2});
  caja(7.2, 8.95, 0, 0.1, 1.0, 1.35, 'concreto', 0xa3624c);
  // white column, right shop window and its white sill
  caja(8.9, 9.2, 0, 2.62, 0.92, 1.35, 'liso', BL);
  ventana('frente', 9.22, 9.96, 0.58, 2.52, 1.3, {vidrio: OSC, marco: MARCO, nx: 2});
  caja(9.2, D, 0, 0.55, 1.05, 1.35, 'liso', 0xf0eeee);

  // ---------- rear and inner faces ----------
  for (const y of [0.95, 3.75]) {
    ventana('fondo', 6.5, 7.7, y, y + 1.3, 14.0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 8.3, 9.5, y, y + 1.3, 14.0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 15.2, 17.2, y, y + 1.3, 5.85, {vidrio: VID, marco: MARCO, nx: 3});
  }
  ventana('fondo', 1.0, 2.4, 3.95, 5.1, 18.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.0, 4.4, 3.95, 5.1, 18.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 19.2, 20.8, 0.95, 2.25, 4.75, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 21.6, 23.2, 0.95, 2.25, 4.75, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 0.8, 2.2, 0.95, 2.25, 24.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 3.0, 3.9, 0.04, 2.2, 24.0, {vidrio: OSC, marco: 0x77787a});

  // ---------- black water tanks on the roof ----------
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 12, r2 = r * 0.84;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r2 * ca, y0, cz + r2 * sa], [cx + r2 * cb, y0, cz + r2 * sb],
           [cx + r * cb, y1, cz + r * sb], [cx + r * ca, y1, cz + r * sa], 'liso', 0x25272a);
    }
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), y1, cz + r * Math.sin(k * 2 * Math.PI / n)];
      cuad([cx, y1, cz], p(i), p(i + 1), p(i + 2), 'liso', 0x303236);
    }
  };
  caja(8.45, 9.75, 5.88, 6.1, 2.6, 5.3, 'concreto', CUB);
  tanque(9.1, 3.25, 0.52, 6.08, 7.18);
  tanque(9.1, 4.6, 0.52, 6.08, 7.18);
}
