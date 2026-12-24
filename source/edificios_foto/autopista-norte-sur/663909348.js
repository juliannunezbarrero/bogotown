export const medidas = { ancho: 14.0, fondo: 29.2, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a5a8, GRIS2 = 0x8b8e92, BLANCO = 0xd3d5d5, OSC = 0x3a3e43;
  const ROJO = 0xd8301f, AZUL = 0x1d2850, VID = 0x5d7078, VIDO = 0x2c353b, ALU = 0xb9bec2;
  const X0 = 0.12;   // left plane of the fascia
  const XG = 0.24;   // left glass plane
  const ZG = 0.15;   // front glass plane
  const ZB = 20;     // end of the glazed volume
  const YT = 2.6, YV = 5.1, YR = 6.2, YP = 7.0, YP2 = 6.55;

  // ---------- main volumes ----------
  caja(XG, 5.0, 0, YV, ZG, ZB, 'liso', OSC);
  caja(5.0, 8.75, 0, YV, 0.75, ZB, 'liso', OSC);
  caja(8.75, 12.9, 0, YV, ZG, ZB, 'liso', OSC);
  caja(12.9, 14, 0, YV, 0.95, ZB, 'concreto', GRIS);
  caja(X0, 14, YV, YR, 0, ZB, 'liso', GRIS);
  caja(X0, 14, 0, 5.0, ZB, 29.2, 'concreto', BLANCO);

  // ---------- parapets and copings ----------
  caja(X0, 14, YR, YP, 0, 0.25, 'liso', GRIS);
  caja(X0, X0 + 0.25, YR, YP, 0.25, 5.7, 'liso', GRIS);
  caja(13.75, 14, YR, YP, 0.25, 5.7, 'liso', GRIS);
  caja(X0, X0 + 0.25, YR, YP2, 5.7, ZB, 'liso', GRIS);
  caja(13.75, 14, YR, YP2, 5.7, ZB, 'liso', GRIS);
  caja(X0 + 0.25, 13.75, YR, YP2, ZB - 0.25, ZB, 'liso', GRIS);
  caja(X0 - 0.03, 14, YP, YP + 0.07, -0.04, 0.29, 'metal', OSC);
  caja(X0 - 0.03, X0 + 0.29, YP, YP + 0.07, 0.29, 5.7, 'metal', OSC);
  caja(13.71, 14, YP, YP + 0.07, 0.29, 5.7, 'metal', OSC);
  caja(X0 - 0.03, X0 + 0.29, YP2, YP2 + 0.06, 5.7, ZB, 'metal', OSC);
  caja(13.71, 14, YP2, YP2 + 0.06, 5.7, ZB, 'metal', OSC);

  // roof finishes
  techo(X0 + 0.25, 13.75, 0.25, ZB - 0.25, YR + 0.02, 'concreto', 0x85878a);
  techo(X0 + 0.2, 13.8, ZB + 0.2, 29.0, 5.02, 'concreto', 0x8f9193);
  for (let i = 0; i < 4; i++) {
    caja(4.2, 7.2, YR, YR + 0.22, 7 + i * 3, 8.2 + i * 3, 'metal', ALU);
  }
  caja(9.5, 11.3, YR, YR + 1.0, 15, 16.6, 'metal', GRIS2);

  // fascia panel joints
  for (const y of [5.72, 6.36]) {
    pano('frente', X0, 14, y, y + 0.025, -0.008, 'liso', GRIS2);
    pano('izq', 0, y > 6 ? 5.7 : ZB, y, y + 0.025, X0 - 0.008, 'liso', GRIS2);
  }
  for (let i = 1; i < 5; i++) {
    pano('frente', i * 2.8, i * 2.8 + 0.02, YV, YP, -0.008, 'liso', GRIS2);
  }
  for (let i = 1; i < 8; i++) {
    pano('izq', i * 2.5, i * 2.5 + 0.02, YV, i < 3 ? YP : YP2, X0 - 0.008, 'liso', GRIS2);
  }

  // ---------- front glazing ----------
  const fr = { vidrio: VIDO, marco: ALU, grosor: 0.045, saliente: 0.05 };
  const nI = 4, wI = (5.0 - XG) / nI;
  for (let i = 0; i < nI; i++) {
    const a = XG + i * wI;
    ventana('frente', a, a + wI, 0.15, YT, ZG, fr);
    ventana('frente', a, a + wI, YT, YV, ZG, fr);
  }
  const nD = 3, wD = (12.9 - 8.75) / nD;
  for (let i = 0; i < nD; i++) {
    const a = 8.75 + i * wD;
    ventana('frente', a, a + wD, 0.15, YT, ZG, fr);
    ventana('frente', a, a + wD, YT + 0.15, YV, ZG, fr);
  }
  caja(8.75, 12.9, YT, YT + 0.15, 0.06, ZG, 'metal', ALU);
  caja(XG, 5.0, YT - 0.05, YT + 0.05, 0.06, ZG, 'metal', ALU);
  caja(XG - 0.04, 5.0, 0, 0.15, 0.04, ZG, 'concreto', GRIS2);
  caja(8.75, 12.9, 0, 0.15, 0.04, ZG, 'concreto', GRIS2);
  caja(12.78, 12.95, 0, YV, 0.02, 1.0, 'liso', GRIS);

  // ---------- left glazing ----------
  const nL = 13, wL = (ZB - ZG) / nL;
  for (let i = 0; i < nL; i++) {
    const a = ZG + i * wL;
    const op = { vidrio: VID, marco: ALU, grosor: 0.04, saliente: 0.05 };
    ventana('izq', a, a + wL, 0.2, YT, XG, op);
    ventana('izq', a, a + wL, YT, YV, XG, op);
    if (i > 0) caja(X0 + 0.02, XG, 0.2, YV, a - 0.02, a + 0.02, 'metal', 0xcdd3d5);
  }
  caja(X0 + 0.04, XG, YT - 0.05, YT + 0.05, ZG, ZB, 'metal', ALU);
  caja(X0, XG, 0, 0.2, 0.04, ZB, 'concreto', GRIS2);
  caja(XG - 0.05, XG + 0.03, 0, YV, 0.08, 0.17, 'metal', 0xd5dadc);

  // ---------- red entrance portal ----------
  caja(5.0, 5.35, 0, 5.2, -0.3, 0.8, 'liso', ROJO);
  caja(8.2, 8.75, 0, 5.2, -0.3, 0.8, 'liso', ROJO);
  caja(5.35, 8.2, 4.88, 5.2, -0.3, 0.8, 'liso', ROJO);
  caja(5.35, 8.2, 2.75, 4.88, 0.15, 0.8, 'liso', GRIS);
  ventana('frente', 5.35, 8.2, 3.5, 4.88, 0.15, { vidrio: VIDO, marco: OSC, nx: 2, ny: 1 });
  caja(5.35, 8.2, 3.2, 3.5, 0.02, 0.15, 'metal', 0xc3c6c8);
  for (let i = 0; i < 5; i++) {
    caja(5.35, 8.2, 2.76 + i * 0.088, 2.82 + i * 0.088, 0.09, 0.15, 'metal', 0xb0b4b7);
  }
  ventana('frente', 5.35, 8.2, 0.03, 2.75, 0.75, { vidrio: 0x1d2327, marco: OSC, nx: 4, ny: 1 });

  // ---------- extruded lettering ----------
  const quadExt = (pts, map, d, col) => {
    const f = pts.map(p => map(p[0], p[1], d));
    const b = pts.map(p => map(p[0], p[1], 0));
    cuad(f[0], f[1], f[2], f[3], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(f[i], f[j], b[j], b[i], 'liso', col);
    }
  };
  const letrero = (map, d, tinta, rojo) => {
    const sk = 0.3, t = 0.19, h = 0.82;
    const R = (u0, u1, v0, v1) => quadExt(
      [[u0 + sk * v0, v0], [u1 + sk * v0, v0], [u1 + sk * v1, v1], [u0 + sk * v1, v1]], map, d, tinta);
    const s = 0.27;
    let u = 0;
    // e
    R(u, u + s, 0, h); R(u + s, u + 1.35, 0, t); R(u + s, u + 1.35, h - t, h);
    R(u + s, u + 1.35, 0.33, 0.48); R(u + 1.08, u + 1.35, 0.48, h - t);
    u += 1.5;
    // x: dark stroke plus the long red slash
    quadExt([[u + 0.95, 0], [u + 1.35, 0], [u + 0.65, h], [u + 0.25, h]], map, d, tinta);
    quadExt([[u - 0.35, -0.32], [u + 0.05, -0.32], [u + 1.75, 1.08], [u + 1.35, 1.08]], map, d * 1.3, rojo);
    u += 1.6;
    // p
    R(u, u + s, -0.35, h); R(u + s, u + 1.35, 0, t); R(u + s, u + 1.35, h - t, h);
    R(u + 1.08, u + 1.35, t, h - t);
    u += 1.5;
    // l
    R(u, u + s, 0, 1.1);
    u += 0.42;
    // o
    R(u, u + s, 0, h); R(u + 1.08, u + 1.35, 0, h);
    R(u + s, u + 1.08, 0, t); R(u + s, u + 1.08, h - t, h);
    u += 1.5;
    // r
    R(u, u + s, 0, h); R(u + s, u + 0.9, h - t, h);
    u += 1.0;
    // a
    R(u + 1.08, u + 1.35, 0, h); R(u, u + 1.08, h - t, h);
    R(u, u + 1.08, 0, t); R(u, u + 1.08, 0.34, 0.48); R(u, u + s, t, 0.34);
  };
  letrero((u, v, d) => [0.95 + u, 5.62 + v, -d], 0.15, AZUL, ROJO);
  letrero((u, v, d) => [X0 - d, 5.72 + v * 0.75, 5.35 - u * 0.52], 0.08, 0xc9cccf, 0xb8322c);
  aviso('frente', 9.75, 10.95, 5.18, 5.5, -0.02, 'mundo', { fondo: GRIS, tinta: AZUL });

  // ---------- rear volume, right side and back ----------
  for (const y of [1.25, 2.5, 3.75]) {
    pano('izq', ZB, 29.2, y, y + 0.025, X0 - 0.008, 'liso', 0xa9adae);
  }
  for (let i = 1; i < 4; i++) {
    pano('izq', ZB + i * 2.3, ZB + i * 2.3 + 0.025, 0, 5, X0 - 0.008, 'liso', 0xa9adae);
  }
  caja(X0, 14, 5.0, 5.12, 29.0, 29.2, 'metal', GRIS2);
  caja(X0, X0 + 0.2, 5.0, 5.12, ZB, 29.0, 'metal', GRIS2);
  caja(13.8, 14, 5.0, 5.12, ZB, 29.0, 'metal', GRIS2);
  for (let i = 0; i < 4; i++) {
    const a = 1.4 + i * 3.1;
    ventana('fondo', a, a + 1.8, 3.1, 4.2, 29.13, { vidrio: VID, marco: GRIS2, nx: 2 });
  }
  pano('fondo', 5.6, 7.0, 0, 2.2, 29.21 - 0.005, 'metal', GRIS2);

  // ---------- billboard mast rising through the right front corner ----------
  const px = 13.42, pz = 0.48, AZP = 0x2c3f94;
  const tubo = (r, y0, y1, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = px + r * Math.cos(a), za = pz + r * Math.sin(a);
      const xb = px + r * Math.cos(b), zb = pz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', col);
    }
  };
  tubo(0.3, 0, YV, 0x9a9da1);
  tubo(0.32, YR, 16.4, AZP);
  tubo(0.4, 10.7, 10.95, AZP);
  tubo(0.4, 7.0, 7.2, AZP);
  caja(13.02, 13.82, 16.1, 16.4, 0.1, 0.9, 'metal', AZP);

  // V-shaped billboard
  const y0 = 16.4, y1 = 20.3, ACE = 0x30353a;
  const ax = z => 13.3 - 8.8 * (z - 0.3) / 6.2;
  // face A: grey panel with graffiti strip, looking to the front-left
  cuad([13.3, y0, 0.3], [4.5, y0, 6.5], [4.5, y1, 6.5], [13.3, y1, 0.3], 'liso', 0xa9aeaa);
  const gA = (z0, z1, ya, yb, off, col) =>
    cuad([ax(z0) - off, ya, z0 - off], [ax(z1) - off, ya, z1 - off],
         [ax(z1) - off, yb, z1 - off], [ax(z0) - off, yb, z0 - off], 'liso', col);
  gA(0.4, 6.4, 16.5, 18.2, 0.025, 0x8fae5a);
  for (let i = 0; i < 12; i++) {
    const z = 0.5 + i * 0.49;
    gA(z, z + 0.42, 16.65 + (i % 2) * 0.12, 17.85 + (i % 3) * 0.12, 0.045, 0xe4e6e2);
    gA(z + 0.15, z + 0.23, 16.95, 17.6, 0.06, 0x34383a);
  }
  gA(1.0, 2.0, 16.4, 16.8, 0.075, 0xd2352b);
  // face B: dark panel running back along the right side
  caja(13.7, 13.85, y0, y1, 0.3, 10.8, 'metal', 0x34393e);
  aviso('der', 1.5, 9.6, 17.0, 19.7, 13.87, 'DOOH', { fondo: 0x34393e, tinta: 0xf0f0f0 });
  caja(13.0, 13.85, y0 - 0.15, y0, 0.3, 10.8, 'metal', ACE);
  for (let i = 0; i < 8; i++) {
    const z = 0.45 + i * 1.44;
    caja(13.4, 13.5, y0, y1, z, z + 0.1, 'metal', ACE);
    for (let j = 0; j < 4; j++) {
      const y = y0 + 0.3 + j * 1.1;
      caja(13.4, 13.72, y, y + 0.08, z, z + 0.1, 'metal', ACE);
    }
  }
  for (let j = 0; j < 4; j++) {
    const y = y0 + 0.3 + j * 1.1;
    caja(13.4, 13.48, y, y + 0.08, 0.45, 10.6, 'metal', ACE);
  }
  // cross beams tying both faces together
  for (const z of [1.6, 2.8, 4.0, 5.2, 6.35]) {
    for (const y of [y0 - 0.1, y1 - 0.5]) {
      caja(ax(z), 13.72, y, y + 0.12, z, z + 0.12, 'metal', ACE);
    }
  }
  // diagonal brace from mast to rear face
  const riostra = (ya, za, yb, zb) => {
    const w = 0.09;
    cuad([px - w, ya, za], [px + w, ya, za], [px + w, yb, zb], [px - w, yb, zb], 'metal', AZP);
    cuad([px, ya - w, za], [px, ya + w, za], [px, yb + w, zb], [px, yb - w, zb], 'metal', AZP);
  };
  riostra(11.2, pz, 16.3, 7.2);
  riostra(8.0, pz, 6.2, 1.8);
}
