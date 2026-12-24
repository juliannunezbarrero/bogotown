export const medidas = { ancho: 14.7, fondo: 16.9, alto: 4.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MARRON = 0x5b3d2e, MARRON2 = 0x3f2a21, NEGRO = 0x171516, BLANCO = 0xdfe0dd;
  const MADERA = 0x7a4630, LADR = 0x9a5440, OSC = 0x2b2220, ROJO = 0xc4262a;
  const VID = 0x2c3336, CREMA = 0xb9ad98;

  // ---------- main volume ----------
  caja(0.05, 8.1, 0, 3.7, 3.4, 15.4, 'liso', 0xcfcbc2);
  techo(0.05, 8.1, 3.4, 15.4, 3.71, 'concreto', 0x8d8c88);
  // parapets
  caja(0.05, 0.25, 3.7, 3.95, 3.05, 15.4, 'liso', BLANCO);
  caja(0.25, 8.1, 3.7, 3.95, 15.2, 15.4, 'liso', BLANCO);
  caja(7.9, 8.1, 3.7, 3.95, 9.6, 15.2, 'liso', BLANCO);

  // ---------- brown front fascia, wrapping the corner ----------
  caja(0.05, 8.2, 2.6, 4.05, 2.74, 3.1, 'liso', MARRON);
  caja(0.05, 8.1, 2.6, 2.75, 3.1, 3.42, 'liso', MARRON2);
  caja(0.05, 8.1, 3.6, 3.75, 3.1, 3.42, 'liso', MARRON2);
  caja(0.05, 0.2, 2.6, 4.05, 3.1, 3.45, 'liso', MARRON);
  for (const y of [2.62, 3.98]) caja(0.05, 8.2, y, y + 0.05, 2.71, 2.75, 'liso', MARRON2);
  aviso('frente', 1.2, 7.0, 3.18, 3.94, 2.715, 'LOS TORRES', {fondo: MARRON, tinta: 0xc02a26});
  aviso('frente', 1.2, 7.0, 2.72, 3.12, 2.715, 'HORNO & PARRILLA', {fondo: MARRON, tinta: 0xf2efe8});

  // ---------- black fascia on the right-hand side ----------
  caja(7.95, 8.25, 2.9, 4.12, 3.1, 9.6, 'liso', NEGRO);
  aviso('der', 3.3, 9.4, 3.5, 4.06, 8.27, 'RESTAURANTE', {fondo: NEGRO, tinta: 0xe0302c});
  aviso('der', 3.9, 8.8, 3.0, 3.44, 8.27, 'CAMPESTRE', {fondo: NEGRO, tinta: 0xf4f2ee});

  // ---------- front ground floor (recessed below the fascia) ----------
  pano('frente', 0.05, 8.1, 0, 2.6, 3.385, 'liso', OSC);
  ventana('frente', 0.2, 1.05, 0.3, 2.45, 3.38, {vidrio: VID, marco: MARRON2, ny: 2});
  function listones(a0, a1) {
    pano('frente', a0, a1, 0, 2.6, 3.37, 'liso', 0x4a2a1f);
    const n = Math.round((a1 - a0) / 0.15);
    for (let i = 0; i < n; i++) {
      const x = a0 + (i + 0.2) * (a1 - a0) / n;
      caja(x, x + 0.08, 0, 2.62, 3.2, 3.38, 'liso', i % 2 ? MADERA : 0x6b3b29);
    }
  }
  listones(1.12, 2.62);
  listones(4.92, 6.2);
  caja(2.68, 2.93, 0, 2.62, 3.02, 3.42, 'liso', CREMA);
  caja(7.88, 8.13, 0, 2.62, 2.85, 3.42, 'liso', CREMA);
  // glazed entrance
  ventana('frente', 3.0, 4.85, 2.05, 2.55, 3.38, {vidrio: VID, marco: MARRON2, nx: 2});
  ventana('frente', 3.0, 3.92, 0.06, 2.05, 3.38, {vidrio: 0x353c3e, marco: MARRON2});
  ventana('frente', 3.93, 4.85, 0.06, 2.05, 3.38, {vidrio: 0x353c3e, marco: MARRON2});
  caja(3.8, 3.84, 0.85, 1.35, 3.24, 3.38, 'metal', 0xb8b8b4);
  caja(4.01, 4.05, 0.85, 1.35, 3.24, 3.38, 'metal', 0xb8b8b4);
  // corner window with round yellow sticker
  ventana('frente', 6.28, 7.8, 0.3, 2.5, 3.38, {vidrio: 0x465052, marco: MARRON2, nx: 2});
  const cx = 7.45, cy = 1.95, r = 0.17;
  for (let i = 0; i < 4; i++) {
    const p = k => [cx + r * Math.cos(k * Math.PI / 4), cy + r * Math.sin(k * Math.PI / 4), 3.3];
    cuad([cx, cy, 3.3], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', 0xe6c832);
  }

  // ---------- right side below the black sign ----------
  pano('der', 3.4, 9.6, 0, 2.9, 8.115, 'liso', 0x4b3027);
  pano('der', 3.4, 9.6, 0, 0.5, 8.125, 'ladrillo', LADR);
  ventana('der', 3.6, 5.3, 0.55, 2.5, 8.12, {vidrio: VID, marco: 0xa99c8c, nx: 3, ny: 3});
  ventana('der', 5.55, 7.25, 0.06, 2.5, 8.12, {vidrio: 0x343b3d, marco: MARRON2, nx: 2});
  ventana('der', 7.5, 9.4, 0.55, 2.5, 8.12, {vidrio: VID, marco: MARRON2, nx: 3});
  for (const z of [5.35, 7.3]) caja(8.1, 8.26, 0, 2.9, z, z + 0.16, 'liso', MADERA);

  // ---------- brick rear-right wing ----------
  const W = [[8.1, 9.6], [12.85, 9.6], [14.4, 11.7], [8.1, 15.5]];
  const HW = 3.0;
  function muro(a, b, y0, y1, mat, col) {
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  }
  for (let i = 0; i < 3; i++) {
    muro(W[i], W[i + 1], 0, HW - 0.18, 'ladrillo', LADR);
    muro(W[i], W[i + 1], HW - 0.18, HW, 'liso', MARRON2);
  }
  cuad([W[0][0], HW, W[0][1]], [W[1][0], HW, W[1][1]], [W[2][0], HW, W[2][1]], [W[3][0], HW, W[3][1]], 'concreto', 0x9a9994);
  ventana('frente', 8.6, 10.2, 0.7, 2.3, 9.59, {vidrio: VID, marco: MARRON2, nx: 2});
  // projecting brick piers
  for (const x of [10.7, 12.4]) caja(x, x + 0.35, 0, 2.95, 9.45, 9.62, 'ladrillo', 0x87452f);

  // ---------- terrace and pergola ----------
  caja(8.1, 12.4, 0, 0.06, 3.15, 8.4, 'concreto', 0x8b7b6c);
  caja(8.1, 12.0, 0, 0.06, 8.4, 9.6, 'concreto', 0x8b7b6c);
  caja(8.1, 10.6, 2.74, 2.88, 3.2, 9.6, 'liso', OSC);
  caja(8.1, 10.7, 2.62, 2.92, 3.14, 3.26, 'liso', MARRON2);
  caja(10.58, 10.72, 2.62, 2.92, 3.14, 9.6, 'liso', MARRON2);
  for (let i = 0; i < 8; i++) {
    const z = 3.9 + i * 0.75;
    caja(8.1, 10.6, 2.64, 2.75, z, z + 0.07, 'liso', MADERA);
  }
  for (const z of [3.16, 5.3, 7.4, 9.35]) caja(10.57, 10.71, 0, 2.7, z, z + 0.14, 'liso', MARRON2);

  // red umbrellas
  function sombrilla(x, z, s) {
    caja(x - 0.03, x + 0.03, 0, 2.62, z - 0.03, z + 0.03, 'metal', 0x6d5a4c);
    const c = [[x - s, z - s], [x + s, z - s], [x + s, z + s], [x - s, z + s]];
    for (let i = 0; i < 4; i++) {
      const a = c[i], b = c[(i + 1) % 4], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const col = i % 2 ? 0xb82f33 : ROJO;
      cuad([a[0], 2.08, a[1]], [m[0], 2.08, m[1]], [b[0], 2.08, b[1]], [x, 2.6, z], 'liso', col);
      muro(a, b, 1.95, 2.08, 'liso', 0xa8282c);
    }
    caja(x - 0.4, x + 0.4, 0.72, 0.77, z - 0.4, z + 0.4, 'liso', MADERA);
  }
  sombrilla(11.85, 4.1, 0.95);
  sombrilla(12.15, 6.15, 0.95);
  sombrilla(11.55, 8.15, 0.65);

  // ---------- wooden perimeter fence following the oblique lot line ----------
  function cerca(a, b) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const at = t => [a[0] + dx * t, a[1] + dz * t];
    const np = Math.max(1, Math.round(L / 1.3));
    for (let i = 0; i <= np; i++) {
      const p = at(i / np);
      caja(p[0] - 0.04, p[0] + 0.04, 0, 1.12, p[1] - 0.04, p[1] + 0.04, 'liso', MARRON2);
    }
    muro(a, b, 0.96, 1.05, 'liso', MADERA);
    muro(a, b, 0.12, 0.2, 'liso', MADERA);
    const n = Math.round(L / 0.17);
    for (let i = 0; i < n; i++) {
      muro(at((i + 0.25) / n), at((i + 0.75) / n), 0, 1.0, 'liso', i % 3 ? 0x54362a : 0x81492f);
    }
  }
  // paved strip in front of the left half: ties the left fence to the facade
  caja(0.05, 3.1, 0, 0.06, 2.1, 3.42, 'concreto', 0x8b7b6c);
  cerca([0.15, 0.35], [2.15, 2.0]);
  cerca([2.15, 2.0], [3.0, 2.13]);
  // fence return beside the entrance, ending in the cream column
  cerca([3.0, 2.13], [2.88, 3.06]);
  cerca([4.85, 2.42], [10.0, 3.15]);
  cerca([10.0, 3.15], [12.45, 2.22]);
  cerca([12.45, 2.22], [14.45, 7.5]);
  cerca([14.45, 7.5], [12.2, 8.3]);
  cerca([12.2, 8.3], [12.1, 9.5]);

  // ---------- small white gabled lanterns above the fascia ----------
  // map(u, y, d): u across the gable, d backwards from its face
  function frontoncito(map, w) {
    const y0 = 3.7, y1 = 4.35, y2 = 4.72, D = 0.9, h = w / 2, ym = (y1 + y2) / 2;
    for (const d of [0, D]) {
      cuad(map(-h, y0, d), map(h, y0, d), map(h, y1, d), map(-h, y1, d), 'liso', BLANCO);
      cuad(map(-h, y1, d), map(h, y1, d), map(h / 2, ym, d), map(0, y2, d), 'liso', BLANCO);
      cuad(map(-h, y1, d), map(0, y2, d), map(-h / 4, y2 - (y2 - y1) / 4, d), map(-h / 2, ym, d), 'liso', BLANCO);
    }
    for (const s of [-1, 1]) {
      cuad(map(s * h, y0, 0), map(s * h, y0, D), map(s * h, y1, D), map(s * h, y1, 0), 'liso', 0xcfd0cd);
      const e = s * (h + 0.07);
      cuad(map(e, y1 - 0.02, -0.06), map(e, y1 - 0.02, D), map(0, y2 + 0.05, D), map(0, y2 + 0.05, -0.06), 'liso', 0x8f9192);
      cuad(map(e, y1 - 0.09, -0.06), map(e, y1 - 0.01, -0.06), map(0, y2 + 0.05, -0.06), map(0, y2 - 0.04, -0.06), 'liso', 0xf0f0ee);
    }
    // octagonal opening
    const q = 0.13, yc = 4.36;
    for (let i = 0; i < 4; i++) {
      const p = k => map(q * Math.cos(k * Math.PI / 4), yc + q * Math.sin(k * Math.PI / 4), -0.02);
      cuad(map(0, yc, -0.02), p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', 0x3b3f42);
    }
  }
  frontoncito((u, y, d) => [0.85 + u, y, 3.55 + d], 1.0);
  frontoncito((u, y, d) => [6.3 + u, y, 3.55 + d], 1.0);
  frontoncito((u, y, d) => [7.8 - d, y, 7.3 + u], 1.0);

  // ---------- rooftop: kitchen flue and extractor ----------
  caja(3.2, 4.2, 3.7, 4.3, 11.2, 12.2, 'metal', 0x9fa2a3);
  caja(5.4, 5.75, 3.7, 4.65, 12.4, 12.75, 'metal', 0x85888a);
  caja(5.3, 5.85, 4.65, 4.72, 12.3, 12.85, 'metal', 0x6d7072);

  // ---------- left side: plain wall, plinth and high windows ----------
  pano('izq', 3.4, 15.4, 0, 0.5, 0.04, 'liso', 0x7d756b);
  for (let i = 0; i < 4; i++) {
    const z = 5 + i * 2.6;
    ventana('izq', z, z + 1.3, 1.9, 2.6, 0.05, {vidrio: VID, marco: 0xe8e8e4, nx: 2, saliente: 0.04, grosor: 0.05});
  }

  // ---------- back ----------
  pano('fondo', 0.05, 8.1, 0, 0.5, 15.41, 'liso', 0x7d756b);
  ventana('fondo', 0.9, 2.3, 1.5, 2.5, 15.4, {vidrio: VID, marco: 0xe8e8e4, nx: 2});
  ventana('fondo', 5.4, 6.8, 1.5, 2.5, 15.4, {vidrio: VID, marco: 0xe8e8e4, nx: 2});
  caja(3.4, 4.4, 0, 2.15, 15.38, 15.45, 'metal', 0x6a6f72);
}
