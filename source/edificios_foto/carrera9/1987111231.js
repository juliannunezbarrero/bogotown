export const medidas = { ancho: 15.2, fondo: 24, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xc9c8c3, JUNTA = 0x9d9d99, OSC = 0x242625, LAMA = 0x3b3e3c;
  const TEAL = 0x1f6e70, TEAL2 = 0x185557, BLOQUE = 0x8f897c, BLANCO = 0xe4e6e3;
  const VID = 0x46555b, MARCO = 0x3a4145, GRADA = 0x3b3d41, MURO = 0xaaa89f;
  const W = 1.35; // recessed glass plane
  const XR = 15.05;

  // ---------- main volumes ----------
  caja(0, XR, 0, 8.7, W, 24, 'concreto', MURO);
  // projecting fascia volume: dark core, light metal bands
  caja(0, 15.2, 6.1, 9.25, 0.08, W, 'liso', OSC);
  caja(0, 15.2, 6.1, 7.3, 0, 0.08, 'metal', PANEL);
  caja(0, 15.2, 8.6, 9.3, 0, 0.08, 'metal', PANEL);
  caja(0, 15.2, 9.25, 9.3, 0.08, W, 'metal', PANEL);
  pano('der', 0.08, W, 6.1, 9.25, 15.2, 'metal', PANEL);
  // dark soffit
  caja(0, 15.2, 6.02, 6.1, 0.03, W, 'liso', 0x34322f);
  // louvre slats
  for (let i = 0; i < 11; i++) {
    const y = 7.34 + i * 0.115;
    caja(0, 15.2, y, y + 0.045, 0.025, 0.08, 'metal', LAMA);
  }
  // vertical seams of the metal panels
  for (let i = 1; i < 38; i++) {
    const x = i * 0.4;
    pano('frente', x - 0.01, x + 0.01, 6.1, 7.3, -0.008, 'liso', JUNTA);
    pano('frente', x - 0.01, x + 0.01, 8.6, 9.3, -0.008, 'liso', JUNTA);
  }

  // ---------- block pier on the left ----------
  caja(0, 1.0, 0, 6.02, 0.1, W, 'concreto', BLOQUE);
  for (let i = 1; i < 24; i++) {
    const y = i * 0.25;
    pano('frente', 0, 1.0, y - 0.008, y + 0.008, 0.092, 'liso', 0x6f6a60);
    const x = i % 2 ? 0.3 : 0.7;
    pano('frente', x - 0.007, x + 0.007, y, y + 0.25, 0.092, 'liso', 0x6f6a60);
  }

  // ---------- white hanging return on the right ----------
  caja(14.85, XR, 3.2, 6.02, 0.05, W, 'metal', PANEL);

  // ---------- platform, steps, ramp ----------
  caja(1.0, 14.95, 0, 0.6, 0, W, 'concreto', GRADA);
  for (let i = 0; i < 4; i++) {
    const z = -1.4 + i * 0.35;
    caja(5.4, 14.95, i * 0.15, (i + 1) * 0.15, z, 0, 'concreto', GRADA);
    pano('frente', 5.4, 14.95, (i + 1) * 0.15 - 0.03, (i + 1) * 0.15, z - 0.008, 'liso', 0x606368);
  }
  const rx0 = 1.1, rx1 = 5.4, rz = -1.2;
  const ry = x => 0.02 + 0.58 * (x - rx0) / (rx1 - rx0);
  cuad([rx0, 0.02, rz], [rx1, 0.6, rz], [rx1, 0.6, 0], [rx0, 0.02, 0], 'concreto', 0x55565a);
  cuad([rx0, 0, rz], [rx1, 0, rz], [rx1, 0.6, rz], [rx0, 0.02, rz], 'concreto', GRADA);
  for (let i = 0; i <= 5; i++) {
    const x = rx0 + 0.05 + i * 0.83;
    caja(x - 0.025, x + 0.025, 0, ry(x) + 0.95, rz, rz + 0.05, 'metal', 0x202225);
  }
  for (const h of [0.35, 0.65, 0.92]) {
    const a = rx0 + 0.03, b = rx1 - 0.05;
    cuad([a, ry(a) + h, rz], [b, ry(b) + h, rz], [b, ry(b) + h + 0.05, rz], [a, ry(a) + h + 0.05, rz], 'metal', 0x202225);
    cuad([a, ry(a) + h + 0.05, rz], [b, ry(b) + h + 0.05, rz], [b, ry(b) + h + 0.05, rz + 0.05], [a, ry(a) + h + 0.05, rz + 0.05], 'metal', 0x202225);
  }

  // ---------- upper curtain wall ----------
  const gx0 = 1.0, gx1 = 14.85, n = 9, gw = (gx1 - gx0) / n;
  for (let i = 0; i < n; i++) {
    ventana('frente', gx0 + i * gw, gx0 + (i + 1) * gw, 3.38, 6.02, W,
      { vidrio: VID, marco: MARCO, grosor: 0.025, saliente: 0.04, nx: 1, ny: 3 });
  }
  // glass fins / slender supports
  for (let i = 1; i < n; i++) {
    const x = gx0 + i * gw;
    caja(x - 0.02, x + 0.02, 3.3, 6.02, W - 0.14, W, 'metal', 0x59666a);
  }

  // ---------- ground-floor shopfront ----------
  caja(1.0, XR, 3.2, 3.38, W - 0.16, W, 'liso', BLANCO);
  caja(1.0, XR, 0.6, 0.68, W - 0.1, W, 'liso', BLANCO);
  const vit = [[1.15, 2.75], [2.95, 4.35], [5.45, 6.65], [9.35, 10.55], [10.7, 11.95], [12.1, 13.35], [13.5, 14.85]];
  for (const [a, b] of vit) {
    ventana('frente', a, b, 0.68, 3.2, W, { vidrio: 0x3d4a4e, marco: BLANCO, grosor: 0.08, saliente: 0.1 });
    caja(a - 0.12, a, 0.6, 3.2, W - 0.16, W, 'liso', BLANCO);
  }
  caja(14.85, XR, 0.6, 3.2, W - 0.16, W, 'liso', BLANCO);
  // broad white panels
  caja(4.35, 5.33, 0.6, 3.2, W - 0.12, W, 'liso', BLANCO);
  caja(8.35, 9.23, 0.6, 3.2, W - 0.12, W, 'liso', BLANCO);
  caja(6.65, 6.8, 0.6, 3.2, W - 0.16, W, 'liso', BLANCO);
  // glazed double entrance
  ventana('frente', 6.8, 8.35, 0.68, 3.2, W, { vidrio: 0x323e42, marco: 0x8b9092, grosor: 0.06, saliente: 0.08, nx: 2, ny: 1 });
  caja(7.46, 7.5, 1.35, 2.2, W - 0.16, W, 'metal', 0xc4c7c8);
  caja(7.65, 7.69, 1.35, 2.2, W - 0.16, W, 'metal', 0xc4c7c8);

  // ---------- EGLO logo ----------
  const zf = -0.24;
  const lx0 = 4.0, lx1 = 5.6, ly0 = 6.68, ly1 = 8.95, r = 0.3;
  caja(lx0, lx1, ly0, ly1 - r, zf, 0, 'liso', TEAL);
  caja(lx0 + r, lx1, ly1 - r, ly1, zf, 0, 'liso', TEAL);
  for (let i = 0; i < 5; i++) {
    const t0 = Math.PI / 2 * i / 5, t1 = Math.PI / 2 * (i + 1) / 5;
    const cx = lx0 + r, cy = ly1 - r;
    const ax = cx - r * Math.cos(t0), ay = cy + r * Math.sin(t0);
    const bx = cx - r * Math.cos(t1), by = cy + r * Math.sin(t1);
    const mx = (ax + bx) / 2, my = (ay + by) / 2;
    cuad([cx, cy, zf], [ax, ay, zf], [mx, my, zf], [bx, by, zf], 'liso', TEAL);
    cuad([ax, ay, zf], [bx, by, zf], [bx, by, 0], [ax, ay, 0], 'liso', TEAL2);
  }
  // pale lamp silhouette
  const lamp = t => 0.13 + 1.2 * Math.pow(1 - t, 2.3);
  for (let i = 0; i < 12; i++) {
    const t0 = i / 12, t1 = (i + 1) / 12, xr = lx1 - 0.12;
    const y0 = 6.86 + t0 * 1.75, y1 = 6.86 + t1 * 1.75;
    cuad([xr - lamp(t0), y0, zf - 0.012], [xr, y0, zf - 0.012], [xr, y1, zf - 0.012], [xr - lamp(t1), y1, zf - 0.012], 'liso', 0xb9c8c6);
  }

  const b0 = 6.86, b1 = 8.5, g = 0.25;
  // E
  caja(5.95, 5.95 + g, b0, b1, zf, 0, 'liso', TEAL);
  caja(5.95 + g, 6.85, b0, b0 + g, zf, 0, 'liso', TEAL);
  caja(5.95 + g, 6.75, 7.56, 7.56 + g, zf, 0, 'liso', TEAL);
  caja(5.95 + g, 6.85, b1 - g, b1, zf, 0, 'liso', TEAL);
  // ring strokes for G and O
  const arco = (cx, cy, rx, rY, t0, t1, k) => {
    const P = (t, d, z) => [cx + (rx - d) * Math.cos(t), cy + (rY - d) * Math.sin(t), z];
    for (let i = 0; i < k; i++) {
      const a = t0 + (t1 - t0) * i / k, b = t0 + (t1 - t0) * (i + 1) / k;
      cuad(P(a, 0, zf), P(b, 0, zf), P(b, g, zf), P(a, g, zf), 'liso', TEAL);
      cuad(P(a, 0, zf), P(b, 0, zf), P(b, 0, 0), P(a, 0, 0), 'liso', TEAL2);
      cuad(P(a, g, zf), P(b, g, zf), P(b, g, 0), P(a, g, 0), 'liso', TEAL2);
    }
    for (const t of [t0, t1]) cuad(P(t, 0, zf), P(t, g, zf), P(t, g, 0), P(t, 0, 0), 'liso', TEAL2);
  };
  const cy = (b0 + b1) / 2;
  // G
  arco(7.68, cy, 0.7, 0.84, Math.PI * 0.27, Math.PI * 1.7, 22);
  caja(8.02, 8.27, 7.02, 7.74, zf, 0, 'liso', TEAL);
  caja(7.72, 8.02, 7.52, 7.74, zf, 0, 'liso', TEAL);
  // L
  caja(8.5, 8.5 + g, b0, b1, zf, 0, 'liso', TEAL);
  caja(8.5 + g, 9.3, b0, b0 + g, zf, 0, 'liso', TEAL);
  // O
  arco(10.12, cy, 0.76, 0.84, 0, Math.PI * 2, 28);

  // ---------- small teal arrow sign at the right side ----------
  caja(XR, 15.12, 1.9, 3.1, 1.5, 2.4, 'liso', 0x2b8f93);
  pano('der', 1.91, 1.99, 2.35, 2.9, 15.13, 'liso', 0xf2f4f3);
  cuad([15.13, 2.35, 1.75], [15.13, 2.35, 2.15], [15.13, 2.1, 1.97], [15.13, 2.1, 1.93], 'liso', 0xf2f4f3);

  // ---------- side party walls: panel joints ----------
  for (let z = 5; z < 24; z += 4.5) {
    caja(XR, XR + 0.06, 0, 8.7, z - 0.15, z + 0.15, 'concreto', 0x99978f);
  }
  pano('der', W, 24, 5.95, 6.05, XR + 0.01, 'liso', 0x8c8a83);

  // ---------- back facade ----------
  rejilla(0.8, 14.2, 4.4, 5.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, 24 - 0.07, { vidrio: VID, marco: MARCO, saliente: 0.06, nx: 3, ny: 1 });
    pano('fondo', a0 + 0.35, a1 - 0.35, y0, y1, 24, 'vidrio', VID);
  }, { margenX: 0, margenY: 0 });
  pano('fondo', 1.5, 4.7, 0, 3.0, 24, 'metal', 0x73787a);
  pano('fondo', 11.8, 12.8, 0, 2.2, 24, 'metal', 0x4c5153);

  // ---------- roof ----------
  techo(0.2, 14.85, W, 23.8, 8.715, 'concreto', 0x85857f);
  caja(0, 0.2, 8.7, 9.0, W, 24, 'concreto', MURO);
  caja(14.85, XR, 8.7, 9.0, W, 24, 'concreto', MURO);
  caja(0.2, 14.85, 8.7, 9.0, 23.8, 24, 'concreto', MURO);
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 5;
    caja(3.5, 6.0, 8.7, 8.95, z, z + 1.6, 'metal', 0xa2a5a4);
    techo(3.6, 5.9, z + 0.1, z + 1.5, 8.965, 'vidrio', 0x8fa3a8);
  }
  caja(10.2, 11.6, 8.7, 9.28, 15, 16.2, 'metal', 0xb4b6b3);
  caja(12.1, 13.5, 8.7, 9.28, 15, 16.2, 'metal', 0xb4b6b3);
}
