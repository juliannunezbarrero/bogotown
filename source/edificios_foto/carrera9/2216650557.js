export const medidas = { ancho: 16.0, fondo: 19.5, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9ea4, GRIS2 = 0x7d8086, CREMA = 0xcdc3ae, CREMA2 = 0xbdb39e;
  const NEGRO = 0x1c1d20, NEGRO2 = 0x2b2c30, BLANCO = 0xd3d4d2, BLANCO2 = 0xb4b6b6;
  const VID = 0x39424a, TECHO = 0x85837d, METAL = 0xa3a6a8;
  const S = 2.7, HG = 6.8, HC = 7.1, ZB = 16;

  // oblique facade lines [xa, za, xb, zb]
  const L1 = [0, 0.7, 4.5, 1.3];
  const L2 = [4.5, 0.0, 8.0, 0.4];
  const L3 = [8.0, 1.7, 12.4, 2.3];
  const L4 = [12.4, 1.1, 15.9, 1.4];
  // set back ground floor lines
  const G1 = [0, 0.95, 4.5, 1.55];
  const G2 = [4.5, 1.5, 8.0, 1.9];
  const G3 = [8.0, 1.85, 12.4, 2.45];
  const G4 = [12.4, 2.1, 15.9, 2.4];

  const zz = (L, x, d) => L[1] + (L[3] - L[1]) * (x - L[0]) / (L[2] - L[0]) - d;
  const q = (L, x0, x1, y0, y1, d, m, c) => {
    const a = zz(L, x0, d), b = zz(L, x1, d);
    cuad([x0, y0, a], [x1, y0, b], [x1, y1, b], [x0, y1, a], m, c);
  };
  // slab parallel to the facade, from depth offset d0 (inside) to d1 (outside)
  const bx = (L, x0, x1, y0, y1, d0, d1, m, c) => {
    const a0 = zz(L, x0, d0), a1 = zz(L, x0, d1), b0 = zz(L, x1, d0), b1 = zz(L, x1, d1);
    q(L, x0, x1, y0, y1, d1, m, c);
    cuad([x0, y0, a0], [x0, y0, a1], [x0, y1, a1], [x0, y1, a0], m, c);
    cuad([x1, y0, b1], [x1, y0, b0], [x1, y1, b0], [x1, y1, b1], m, c);
    cuad([x0, y1, a1], [x1, y1, b1], [x1, y1, b0], [x0, y1, a0], m, c);
    cuad([x0, y0, a0], [x1, y0, b0], [x1, y0, b1], [x0, y0, a1], m, c);
  };
  // volume with oblique front and straight back
  const prisma = (L, zb, y0, y1, m, c, ct) => {
    const [xa, za, xb, zc] = L;
    cuad([xa, y0, za], [xb, y0, zc], [xb, y1, zc], [xa, y1, za], m, c);
    cuad([xa, y0, zb], [xa, y0, za], [xa, y1, za], [xa, y1, zb], m, c);
    cuad([xb, y0, zc], [xb, y0, zb], [xb, y1, zb], [xb, y1, zc], m, c);
    cuad([xb, y0, zb], [xa, y0, zb], [xa, y1, zb], [xb, y1, zb], m, c);
    cuad([xa, y1, za], [xb, y1, zc], [xb, y1, zb], [xa, y1, zb], m, ct);
    cuad([xa, y0, zb], [xb, y0, zb], [xb, y0, zc], [xa, y0, za], m, c);
  };
  // window that follows the oblique wall; vs / hs = mullion positions
  const win = (L, x0, x1, y0, y1, vs, hs, vid, marco) => {
    const g = 0.06;
    q(L, x0, x1, y0, y1, 0.02, 'vidrio', vid);
    bx(L, x0, x1, y0, y0 + g, 0, 0.06, 'metal', marco);
    bx(L, x0, x1, y1 - g, y1, 0, 0.06, 'metal', marco);
    bx(L, x0, x0 + g, y0, y1, 0, 0.06, 'metal', marco);
    bx(L, x1 - g, x1, y0, y1, 0, 0.06, 'metal', marco);
    for (const v of vs) bx(L, v - 0.025, v + 0.025, y0, y1, 0, 0.05, 'metal', marco);
    for (const h of hs) bx(L, x0, x1, h - 0.025, h + 0.025, 0, 0.05, 'metal', marco);
  };
  // slatted roller shutter
  const cortina = (L, x0, x1, y1, c, c2) => {
    q(L, x0, x1, 0.02, y1, 0.02, 'metal', c);
    for (let y = 0.15; y < y1 - 0.05; y += 0.15) q(L, x0, x1, y, y + 0.025, 0.03, 'liso', c2);
    bx(L, x0 - 0.05, x0, 0, y1, 0, 0.05, 'metal', c2);
    bx(L, x1, x1 + 0.05, 0, y1, 0, 0.05, 'metal', c2);
  };
  // ribbed metal gate
  const porton = (L, x0, x1, y1, c, c2) => {
    q(L, x0, x1, 0.02, y1, 0.02, 'metal', c);
    for (let x = x0 + 0.05; x < x1 - 0.04; x += 0.17) bx(L, x, x + 0.04, 0.02, y1, 0, 0.05, 'metal', c2);
  };

  // ---------- ground floors ----------
  prisma(G1, ZB, 0, S, 'concreto', GRIS, GRIS);
  prisma(G2, ZB, 0, S, 'concreto', GRIS2, GRIS);
  prisma(G3, ZB, 0, S, 'concreto', GRIS, GRIS);
  prisma(G4, ZB, 0, S, 'concreto', CREMA, CREMA);

  // ---------- upper floors ----------
  const RG = HG - 0.4, RC = HC - 0.4;
  prisma(L1, ZB, S, RG, 'concreto', GRIS, TECHO);
  prisma(L2, 1.9, S, HG, 'concreto', GRIS, GRIS2);
  caja(4.5, 8.0, S, RG, 1.9, ZB, 'concreto', GRIS);
  prisma(L3, ZB, S, RG, 'concreto', GRIS, TECHO);
  prisma(L4, ZB, S, RC, 'concreto', CREMA, TECHO);

  // parapets
  bx(L1, 0, 4.5, RG, HG, -0.18, 0, 'concreto', GRIS);
  bx(L3, 8.0, 12.4, RG, HG, -0.18, 0, 'concreto', GRIS);
  bx(L4, 12.4, 15.9, RC, HC, -0.18, 0, 'concreto', CREMA);
  bx(L4, 12.4, 15.9, HC - 0.06, HC, 0, 0.03, 'concreto', CREMA2);
  caja(0, 0.15, RG, HG, 0.85, ZB, 'concreto', GRIS);
  caja(12.4, 12.55, RC, HC, 1.25, ZB, 'concreto', CREMA);
  caja(15.75, 15.9, RC, HC, 1.5, ZB, 'concreto', CREMA);
  caja(0, 12.4, RG, HG, ZB - 0.15, ZB, 'concreto', GRIS);
  caja(12.4, 15.9, RC, HC, ZB - 0.15, ZB, 'concreto', CREMA);
  caja(7.93, 8.07, RG, HG, 1.9, ZB, 'concreto', GRIS2);

  // ---------- left grey section ----------
  win(L1, 0.45, 3.2, 3.95, 5.75, [1.15, 1.85, 2.5], [5.25], VID, NEGRO);
  for (const y of [3.95, 4.53, 5.11]) win(L1, 3.62, 4.0, y, y + 0.42, [], [], VID, NEGRO2);
  porton(G1, 0.15, 3.1, 2.5, 0x141416, NEGRO2);
  bx(G1, 0.08, 0.16, 0, 2.55, 0, 0.08, 'metal', NEGRO);
  bx(G1, 3.08, 3.16, 0, 2.55, 0, 0.08, 'metal', NEGRO);
  porton(G1, 3.2, 4.4, 2.5, NEGRO2, 0x3a3b40);

  // ---------- projecting grey section ----------
  win(L2, 5.35, 7.35, 3.6, 5.95, [6.35], [4.5], VID, NEGRO);
  bx(L2, 5.3, 7.4, 3.52, 3.6, 0, 0.07, 'concreto', GRIS2);
  porton(G2, 4.6, 6.1, 2.45, NEGRO, 0x34353a);
  porton(G2, 6.2, 7.9, 2.45, 0x17181a, 0x303136);
  win(G2, 6.5, 7.6, 1.1, 2.1, [6.87, 7.23], [1.6], VID, NEGRO);

  // ---------- recessed grey section ----------
  win(L3, 8.35, 12.1, 3.85, 5.65, [9.3, 10.4, 11.3], [5.2], 0x4b5150, NEGRO);
  bx(L3, 9.2, 12.3, 2.8, 3.6, 0, 0.04, 'liso', GRIS2);
  q(G3, 8.3, 9.4, 0.02, 2.4, 0.02, 'liso', 0x55585a);
  for (let x = 8.3; x < 9.42; x += 0.137) bx(G3, x, x + 0.035, 0.02, 2.4, 0, 0.06, 'metal', BLANCO);
  for (const y of [0.05, 0.85, 1.65, 2.34]) bx(G3, 8.3, 9.4, y, y + 0.05, 0, 0.07, 'metal', BLANCO);
  cortina(G3, 9.6, 12.15, 2.45, BLANCO, BLANCO2);
  aviso('frente', 10.0, 11.2, 1.95, 2.25, zz(G3, 10.0, 0.06), 'ARRIENDO', { fondo: BLANCO, tinta: 0xb92a2a });
  aviso('frente', 10.0, 11.2, 1.65, 1.93, zz(G3, 10.0, 0.06), '310 2250720', { fondo: BLANCO, tinta: 0x33353a });

  // metal flue rising above the roof
  caja(8.04, 8.24, 0, 7.75, 1.54, 1.76, 'metal', METAL);
  caja(7.97, 8.31, 7.75, 7.85, 1.47, 1.83, 'metal', 0x8b8e90);
  for (const y of [1.5, 3.0, 4.5, 6.0]) caja(8.02, 8.26, y, y + 0.05, 1.52, 1.78, 'metal', 0x808385);

  // ---------- cream house ----------
  win(L4, 13.25, 15.05, 3.5, 5.85, [14.15], [4.45], 0x8b9197, NEGRO);
  for (let x = 13.4; x < 15.0; x += 0.15) bx(L4, x, x + 0.018, 3.55, 5.8, 0.02, 0.07, 'metal', NEGRO2);
  for (const y of [3.95, 4.95, 5.4]) bx(L4, 13.25, 15.05, y, y + 0.02, 0.02, 0.07, 'metal', NEGRO2);
  bx(L4, 13.2, 15.1, 3.42, 3.5, 0, 0.07, 'concreto', CREMA2);
  bx(L4, 15.62, 15.7, S, 6.6, 0, 0.08, 'liso', 0xd6cfbf);
  aviso('frente', 12.5, 14.1, 2.76, 2.98, zz(L4, 12.5, 0.02), 'HURACDO HOY', { fondo: CREMA, tinta: 0xc67fa6 });
  aviso('frente', 15.05, 15.35, 2.76, 2.92, zz(L4, 15.05, 0.03), '16-', { fondo: 0x3b5a4c, tinta: 0xffffff });
  // white door, meter cabinet, graffiti shutter, side panel
  bx(G4, 12.5, 13.2, 0.05, 2.35, 0, 0.04, 'metal', BLANCO);
  bx(G4, 13.08, 13.13, 1.05, 1.2, 0.04, 0.08, 'metal', 0x55585a);
  bx(G4, 13.33, 13.63, 0.9, 2.4, 0, 0.05, 'metal', 0xb9b2a2);
  for (let y = 1.0; y < 2.35; y += 0.14) q(G4, 13.36, 13.6, y, y + 0.03, 0.06, 'liso', 0x8d8778);
  bx(G4, 13.28, 13.62, 0.15, 0.55, 0, 0.03, 'liso', 0x8f8a7e);
  cortina(G4, 13.75, 15.15, 2.4, 0xb9b6ad, 0x94928b);
  bx(G4, 13.7, 15.2, 2.4, 2.62, 0, 0.08, 'metal', 0xa9a69d);
  // graffiti: black outline with yellow letters
  for (let i = 0; i < 6; i++) {
    const x = 13.8 + i * 0.215, u = (i % 2) * 0.09;
    q(G4, x, x + 0.225, 1.1 - u, 2.0 - u * 0.6, 0.045, 'liso', 0x1d1c1c);
    q(G4, x + 0.035, x + 0.185, 1.17 - u, 1.93 - u * 0.6, 0.055, 'liso', 0xe3a321);
    q(G4, x + 0.085, x + 0.135, 1.35 + u, 1.6 + u, 0.065, 'liso', 0x1d1c1c);
  }
  bx(G4, 15.25, 15.85, 0.05, 2.5, 0, 0.04, 'liso', BLANCO);

  // security camera at the right corner
  bx(L4, 15.72, 15.77, 6.2, 6.25, 0, 0.35, 'metal', BLANCO);
  bx(L4, 15.68, 15.8, 6.06, 6.2, 0.2, 0.42, 'liso', 0xe4e4e2);

  // ---------- satellite dishes ----------
  const plato = (x, y, z, r) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI * (i + 0.5) / 4;
      p.push([x + r * Math.cos(a), y + r * Math.sin(a) * 0.85, z + r * Math.sin(a) * 0.5]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', 0xc9cac8);
    cuad(p[0], p[3], p[4], p[7], 'liso', 0xc9cac8);
    cuad(p[4], p[5], p[6], p[7], 'liso', 0xc9cac8);
  };
  caja(7.45, 7.51, HG, 7.5, 1.0, 1.06, 'metal', 0x6d7073);
  plato(7.48, 7.5, 0.99, 0.35);
  caja(15.45, 15.51, RC, 7.5, 1.72, 1.78, 'metal', 0x6d7073);
  plato(15.48, 7.5, 1.71, 0.38);

  // ---------- roof: brick room and corrugated sheets ----------
  caja(5.2, 8.8, RG, 7.85, 10.5, 14.5, 'ladrillo', 0xa8694a);
  inclinado(5.05, 8.95, 7.9, 10.3, 8.25, 14.7, 'metal', 0x77706a);
  cuad([5.2, 7.85, 10.5], [5.2, 7.85, 14.5], [5.2, 8.23, 14.5], [5.2, 7.91, 10.5], 'ladrillo', 0xa8694a);
  cuad([8.8, 7.85, 10.5], [8.8, 7.85, 14.5], [8.8, 8.23, 14.5], [8.8, 7.91, 10.5], 'ladrillo', 0xa8694a);
  pano('fondo', 5.2, 8.8, 7.85, 8.23, 14.5, 'ladrillo', 0xa8694a);
  pano('frente', 5.2, 8.8, 7.85, 7.91, 10.5, 'ladrillo', 0xa8694a);
  ventana('frente', 6.3, 7.5, 6.8, 7.6, 10.5, { vidrio: VID, marco: NEGRO, nx: 2 });
  for (let x = 0.7; x < 4.4; x += 0.6) caja(x, x + 0.06, RG, RG + 0.05, 1.7, ZB - 0.2, 'metal', 0x74726d);
  for (let x = 8.7; x < 12.2; x += 0.6) caja(x, x + 0.06, RG, RG + 0.05, 2.7, 10, 'metal', 0x74726d);
  for (let x = 13.0; x < 15.6; x += 0.6) caja(x, x + 0.06, RC, RC + 0.05, 2.0, ZB - 0.2, 'metal', 0x74726d);

  // ---------- back: single storey extension and rear facade ----------
  caja(0, 12.4, 0, 2.9, ZB, 19.38, 'concreto', GRIS2);
  caja(12.4, 15.9, 0, 2.9, ZB, 19.38, 'concreto', CREMA2);
  techo(0, 15.9, ZB, 19.38, 2.92, 'concreto', TECHO);
  for (const x of [1.2, 5.2, 9.2, 13.2]) {
    ventana('fondo', x, x + 1.8, 3.8, 5.3, ZB, { vidrio: VID, marco: NEGRO, nx: 2 });
    ventana('fondo', x, x + 1.5, 1.2, 2.2, 19.38, { vidrio: VID, marco: NEGRO, nx: 2 });
  }
}
