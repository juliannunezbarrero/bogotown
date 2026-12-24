export const medidas = { ancho: 20.3, fondo: 16.6, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.2, X1 = 20.0, GX0 = 1.1, GX1 = 19.1;
  const PB = 3.9, FH = 3.2, NF = 5, TOP = PB + FH * NF, PAR = TOP + 1.0, ROOF = TOP + 0.35;
  const BRICK = 0x65676c, DARKWALL = 0x47474a, ALU = 0xb9bec2, DARK = 0x1d2023, BLACK = 0x2b2c33;
  const ZG = 0.5, ZB = 1.1;

  // ---------- main volumes ----------
  caja(X0, X1, 0, PB, ZB, 15, 'ladrillo', BRICK);
  caja(3.2, X1, 0, PB, 15, 16.4, 'concreto', 0x77787a);
  caja(X0, X1, PB, ROOF, ZG, 15, 'ladrillo', BRICK);
  caja(3.2, X1, PB, ROOF, 15, 16.4, 'concreto', 0x77787a);

  // brick frame around the curtain wall
  caja(X0, GX0, PB, TOP, 0, ZG, 'ladrillo', BRICK);
  caja(GX1, X1, 0, TOP, 0, ZG, 'ladrillo', BRICK);
  caja(GX1, X1, 0, PB, ZG, ZB, 'ladrillo', BRICK);
  caja(X0, X1, TOP, PAR, 0, ZG, 'ladrillo', BRICK);
  cuad([GX0, TOP, 0], [GX1, TOP, 0], [GX1, TOP, ZG], [GX0, TOP, ZG], 'liso', 0x55575b);

  // soffits over the recessed ground floor
  cuad([X0, PB, 0], [GX0, PB, 0], [GX0, PB, ZB], [X0, PB, ZB], 'liso', 0x8b8b88);
  cuad([GX0, PB, 0.3], [GX1, PB, 0.3], [GX1, PB, ZB], [GX0, PB, ZB], 'liso', 0xd2cfc6);

  // parapets, coping and roof
  caja(X0, X0 + 0.2, ROOF, PAR, ZG, 15, 'ladrillo', BRICK);
  caja(X1 - 0.2, X1, ROOF, PAR, ZG, 16.4, 'ladrillo', DARKWALL);
  caja(X0 + 0.2, 3.4, ROOF, PAR, 14.8, 15, 'concreto', 0x77787a);
  caja(3.2, 3.4, ROOF, PAR, 15, 16.4, 'concreto', 0x77787a);
  caja(3.4, X1 - 0.2, ROOF, PAR, 16.2, 16.4, 'concreto', 0x77787a);
  caja(X0, X1, PAR, PAR + 0.06, 0, ZG, 'concreto', 0x85868a);
  techo(X0 + 0.2, X1 - 0.2, ZG, 14.8, ROOF + 0.02, 'concreto', 0x8d8b86);
  techo(3.4, X1 - 0.2, 14.8, 16.2, ROOF + 0.02, 'concreto', 0x8d8b86);

  // rooftop stair / lift housing and shafts near the back
  caja(8.2, 12.6, ROOF, 22.6, 10.2, 14.6, 'concreto', 0x9a978f);
  caja(8.1, 12.7, 22.6, 22.75, 10.1, 14.7, 'concreto', 0x85837d);
  pano('frente', 9.0, 9.95, ROOF + 0.05, 22.3, 10.18, 'metal', 0x5b6065);
  ventana('frente', 10.6, 12.0, 21.4, 22.2, 10.2, {vidrio: 0x566069, marco: ALU});
  caja(17.6, 18.9, ROOF, 22.3, 12.4, 13.5, 'concreto', 0xaaa69c);
  caja(17.8, 18.8, ROOF, 22.0, 14.8, 15.8, 'concreto', 0xa29e95);
  caja(4.0, 5.6, ROOF, 21.2, 7.0, 8.2, 'metal', 0xa9adb0);

  // ---------- curtain wall, five storeys ----------
  const NB = 6, BW = (GX1 - GX0) / NB;
  const rail = (y, h, z, c) => caja(GX0, GX1, y, y + h, z, ZG, 'metal', c);
  const opened = {
    '0_0': [1, 2], '0_1': [0, 1, 2], '0_2': [0, 1], '1_0': [2], '1_1': [1],
    '1_2': [0, 2], '1_3': [0], '1_4': [1, 2], '2_1': [2], '2_2': [0],
    '2_3': [1], '2_4': [0], '3_0': [1], '3_3': [2], '3_5': [0], '4_2': [1], '4_4': [2]
  };
  caja(GX0, GX1, PB, PB + 0.1, 0.3, ZG, 'metal', 0xc9cccd);
  for (let f = 0; f < NF; f++) {
    const y = PB + f * FH;
    const ys = y + 0.1, y1 = y + 0.82, y2 = y + 1.55, y3 = y + 1.9, y4 = y + 2.83, y5 = y + FH;
    for (let b = 0; b < NB; b++) {
      const a = GX0 + b * BW, c = a + BW;
      const alt = (b + f) % 2;
      pano('frente', a, c, ys, y1, 0.48, 'vidrio', 0x3d464d);
      pano('frente', a, c, y1, y2, 0.48, 'vidrio', alt ? 0x5b6872 : 0x53606a);
      pano('frente', a, c, y2, y3, 0.48, 'liso', DARK);
      pano('frente', a, c, y3, y4, 0.48, 'vidrio', alt ? 0x5f6d78 : 0x667581);
      pano('frente', a, c, y4, y5, 0.48, 'liso', 0x33373a);
      // awning vents, three per bay, some of them open
      const op = opened[f + '_' + b] || [];
      for (let k = 0; k < 3; k++) {
        const v0 = a + 0.03 + k * (BW - 0.06) / 3, v1 = v0 + (BW - 0.06) / 3;
        if (op.indexOf(k) >= 0) {
          const yb = y2 + 0.09, zb = 0.14, zt = 0.42;
          cuad([v0 + 0.02, yb, zb], [v1 - 0.02, yb, zb], [v1 - 0.02, y3 + 0.01, zt], [v0 + 0.02, y3 + 0.01, zt], 'vidrio', 0x8d9aa2);
          caja(v0 + 0.02, v1 - 0.02, yb - 0.03, yb + 0.02, zb - 0.02, zb + 0.03, 'metal', ALU);
          for (const e of [v0 + 0.02, v1 - 0.06])
            cuad([e, yb, zb - 0.005], [e + 0.04, yb, zb - 0.005], [e + 0.04, y3 + 0.01, zt - 0.005], [e, y3 + 0.01, zt - 0.005], 'metal', ALU);
        } else {
          ventana('frente', v0, v1, y2 + 0.02, y3, 0.47, {vidrio: 0x6f7d87, marco: 0x929a9f, grosor: 0.04, saliente: 0.04});
        }
      }
      // louvre dividers
      for (let k = 1; k < 4; k++) {
        const d = a + k * BW / 4;
        caja(d - 0.02, d + 0.02, y4, y5, 0.39, ZG, 'metal', 0xc8ccce);
      }
    }
    rail(y1 - 0.025, 0.05, 0.41, ALU);
    rail(y2 - 0.02, 0.04, 0.41, ALU);
    rail(y3 - 0.01, 0.05, 0.41, ALU);
    rail(y4 - 0.03, 0.05, 0.38, 0xc9cccd);
    if (f < NF - 1) rail(y5 - 0.03, 0.06, 0.38, 0xc9cccd);
    for (let s = 0; s < 4; s++) rail(y4 + 0.055 + s * 0.075, 0.03, 0.42, 0xa9aeb1);
  }
  for (let b = 0; b <= NB; b++) {
    const m = Math.min(GX1 - 0.03, Math.max(GX0 + 0.03, GX0 + b * BW));
    caja(m - 0.025, m + 0.025, PB + 0.1, TOP, 0.4, ZG, 'metal', 0x9da3a7);
  }

  // ---------- ground floor: glazed lobby ----------
  pano('frente', X0, GX0, 0, PB, 1.08, 'liso', 0x26282b);
  const joints = [1.1, 1.9, 2.75, 3.6, 4.9, 6.0, 7.2];
  const tint = [0x82908f, 0x8b9897, 0xb9c1bf, 0x4c5557, 0x69777a, 0x74817f];
  for (let i = 0; i < 6; i++) {
    pano('frente', joints[i], joints[i + 1], 0.06, PB, 1.06, 'vidrio', tint[i]);
    if (i > 0) caja(joints[i] - 0.012, joints[i] + 0.012, 0, PB, 1.0, ZB, 'metal', 0x9aa5a5);
    // spider fittings under the soffit
    if (i > 0) caja(joints[i] - 0.07, joints[i] + 0.07, 3.7, 3.76, 0.97, ZB, 'metal', 0xb5b9ba);
    pano('frente', joints[i] + 0.02, joints[i + 1] - 0.02, 1.15, 1.37, 1.045, 'liso', 0xaebbb8);
  }
  caja(GX0, 7.2, 0, 0.07, 1.0, ZB, 'metal', 0x9b9f9f);
  // steel posts at both sides of the entrance, door transom and pull bars
  for (const x of [3.6, 4.9]) caja(x - 0.04, x + 0.04, 0, PB, 0.93, ZB, 'metal', 0xaab0b2);
  caja(3.6, 4.9, 2.85, 2.9, 1.0, ZB, 'metal', 0xaab0b2);
  caja(4.24, 4.26, 0.07, 2.85, 1.02, ZB, 'metal', 0x8d9597);
  for (const x of [4.12, 4.34]) {
    caja(x, x + 0.04, 0.7, 2.4, 0.94, 0.98, 'metal', 0xd5d8d9);
    caja(x, x + 0.04, 0.9, 0.95, 0.96, ZB, 'metal', 0xd5d8d9);
    caja(x, x + 0.04, 2.15, 2.2, 0.96, ZB, 'metal', 0xd5d8d9);
  }
  aviso('frente', 5.35, 5.8, 3.12, 3.32, 1.03, 'Carrera 13a', {fondo: 0x17181f, tinta: 0xffffff});
  aviso('frente', 5.35, 5.8, 2.92, 3.12, 1.03, '79-86 / 79-08', {fondo: 0x17181f, tinta: 0xffffff});

  // ---------- black sign wall with green niche ----------
  const P0 = 7.2, P1 = 9.5, N0 = 7.62, N1 = 9.02, M0 = 1.2, M1 = 2.72, ZP = 0.6;
  caja(P0, N0, 0, PB, ZP, ZB, 'liso', BLACK);
  caja(N1, P1, 0, PB, ZP, ZB, 'liso', BLACK);
  caja(N0, N1, 0, M0, ZP, ZB, 'liso', BLACK);
  caja(N0, N1, M1, PB, ZP, ZB, 'liso', BLACK);
  const GREEN = 0x86c232, GREEN2 = 0x6da522, zn = 0.85;
  pano('frente', N0, N1, M0, M1, zn, 'liso', GREEN);
  cuad([N0 + 0.005, M0, ZP], [N0 + 0.005, M0, zn], [N0 + 0.005, M1, zn], [N0 + 0.005, M1, ZP], 'liso', GREEN2);
  cuad([N1 - 0.005, M0, ZP], [N1 - 0.005, M0, zn], [N1 - 0.005, M1, zn], [N1 - 0.005, M1, ZP], 'liso', GREEN2);
  cuad([N0, M0 + 0.005, ZP], [N1, M0 + 0.005, ZP], [N1, M0 + 0.005, zn], [N0, M0 + 0.005, zn], 'liso', 0x9ad545);
  cuad([N0, M1 - 0.005, ZP], [N1, M1 - 0.005, ZP], [N1, M1 - 0.005, zn], [N0, M1 - 0.005, zn], 'liso', GREEN2);
  // brushed steel plaque
  caja(7.84, 8.76, 1.45, 2.5, 0.72, zn, 'metal', 0xb4b6b8);
  for (const x of [7.88, 8.69]) for (const y of [1.49, 2.43])
    caja(x, x + 0.03, y, y + 0.03, 0.7, 0.73, 'metal', 0x6f7274);
  // logo: green strokes radiating from the left
  const cx = 8.2, cy = 2.1;
  const rays = [[100, 0.1, 0.32], [72, 0.08, 0.34], [48, 0.07, 0.38], [24, 0.07, 0.38], [2, 0.06, 0.32],
                [-22, 0.07, 0.38], [-45, 0.07, 0.38], [-70, 0.08, 0.32], [140, 0.06, 0.24], [180, 0.05, 0.2], [218, 0.06, 0.24]];
  for (const [deg, r0, r1] of rays) {
    const t = deg * Math.PI / 180, dx = Math.cos(t), dy = Math.sin(t), w0 = 0.008, w1 = 0.02;
    cuad([cx + dx * r0 - dy * w0, cy + dy * r0 + dx * w0, 0.71], [cx + dx * r0 + dy * w0, cy + dy * r0 - dx * w0, 0.71],
         [cx + dx * r1 + dy * w1, cy + dy * r1 - dx * w1, 0.71], [cx + dx * r1 - dy * w1, cy + dy * r1 + dx * w1, 0.71], 'liso', 0x3f7d2a);
  }
  aviso('frente', 7.95, 8.65, 1.6, 1.74, 0.71, 'ARTTICK 79', {fondo: 0xb4b6b8, tinta: 0x4a4c50});
  aviso('frente', 7.95, 8.65, 1.5, 1.59, 0.71, 'BUSINESS CENTER', {fondo: 0xb4b6b8, tinta: 0x4a4c50});
  // brass fire-department connection
  caja(8.6, 8.86, 0.6, 0.86, 0.54, ZP, 'metal', 0xa8794a);
  caja(8.66, 8.8, 0.66, 0.8, 0.46, 0.54, 'metal', 0xc09a68);

  // ---------- garage door and white louvres ----------
  const D0 = 9.8, D1 = 13.2, DH = 2.6;
  pano('frente', P1, GX1, 0, PB, 1.08, 'liso', 0x25282b);
  pano('frente', D0, D1, 0, DH, 1.05, 'metal', 0x8f9293);
  for (let i = 0; i < 20; i++) {
    const y = 0.04 + i * 0.127;
    caja(D0, D1, y, y + 0.07, 1.0, 1.06, 'metal', 0xa6a8a7);
  }
  caja(P1, D0, 0, DH, 0.9, ZB, 'metal', 0x8b9194);
  caja(D1, D1 + 0.3, 0, DH, 0.9, ZB, 'metal', 0x8b9194);
  caja(P1, D1 + 0.3, DH, DH + 0.1, 0.88, ZB, 'metal', 0x9a9fa1);
  const slat = (a, b, y) => {
    cuad([a, y, 0.86], [b, y, 0.86], [b, y + 0.12, 0.98], [a, y + 0.12, 0.98], 'metal', 0xe0e3e4);
    caja(a, b, y - 0.015, y + 0.01, 0.85, ZB, 'metal', 0xc4c8ca);
  };
  for (let y = 0.1; y < PB - 0.13; y += 0.185) {
    if (y > DH + 0.1) slat(P1, GX1, y);
    else slat(D1 + 0.3, GX1, y);
  }
  for (const x of [D1 + 0.22, 16.3, GX1 - 0.08])
    caja(x, x + 0.08, 0, PB, 0.82, ZB, 'metal', 0xb9bdbf);
  caja(P1, P1 + 0.06, DH, PB, 0.82, ZB, 'metal', 0xb9bdbf);
  aviso('frente', 9.52, 9.9, 2.12, 2.36, 0.88, 'PUERTA AUTOMATICA', {fondo: 0xe8a51c, tinta: 0x1a1a1a});
  caja(9.55, 9.67, 2.42, 2.54, 0.8, 0.9, 'liso', 0xb5262a);
  caja(13.32, 13.44, 0.85, 1.0, 0.8, 0.9, 'liso', 0x202225);

  // ---------- right party wall: weathered dark render ----------
  pano('der', 2.4, 16.35, 0.02, PAR - 0.25, X1 + 0.012, 'concreto', DARKWALL);
  for (let i = 0; i < 22; i++) {
    const z = 2.7 + i * 0.61, w = 0.22 + (i * 7 % 5) * 0.06;
    const h = 2.0 + (i * 11 % 7) * 0.9;
    const yt = PAR - 0.6 - (i * 5 % 4) * 1.3;
    pano('der', z, z + w, yt - h, yt, X1 + 0.02, 'concreto', i % 3 ? 0x3b3b3e : 0x5b5a5a);
  }
  for (let f = 1; f <= NF; f++)
    pano('der', 2.4, 16.35, PB + f * FH - 0.12, PB + f * FH - 0.04, X1 + 0.026, 'concreto', 0x535356);

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < NF; f++) {
    const y = PB + f * FH;
    rejilla(3.8, 19.4, y + 0.95, y + 2.6, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 16.4, {vidrio: 0x5b6872, marco: 0x9da3a7, nx: 3, ny: 1});
    }, {margenX: 0.3, margenY: 0});
    ventana('fondo', 1.1, 2.3, y + 1.4, y + 2.4, 15, {vidrio: 0x5b6872, marco: 0x9da3a7, nx: 2, ny: 1});
    pano('fondo', 3.2, X1, y - 0.06, y + 0.1, 16.415, 'concreto', 0x8b8c8d);
  }
  pano('fondo', 5.0, 6.1, 0, 2.2, 16.42, 'metal', 0x5a6064);
  ventana('fondo', 8.0, 11.0, 1.2, 2.6, 16.4, {vidrio: 0x5b6872, marco: 0x9da3a7, nx: 3, ny: 1});
  ventana('fondo', 13.0, 16.0, 1.2, 2.6, 16.4, {vidrio: 0x5b6872, marco: 0x9da3a7, nx: 3, ny: 1});
}
