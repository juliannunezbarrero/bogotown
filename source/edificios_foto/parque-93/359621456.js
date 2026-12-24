export const medidas = { ancho: 36, fondo: 37.7, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8684c, LAD2 = 0x96573f, CREMA = 0xc4b89e, PIEDRA = 0xd2c08f;
  const MARCO = 0x2c2622, PARTE = 0x4b4037, VID = 0x7f93a3, OSC = 0x1d1b1c;
  const MADERA = 0x8a4f2c, CORTEN = 0x5e3426, MARMOL = 0xd4d0c8, CUB = 0x8b8780;
  const F = 0.5, N = 0.85;            // facade plane and core plane behind it
  const X0 = 2.4, X1 = 32.3;          // main projecting body
  const E0 = 12.25, E1 = 22.4;        // entrance recess
  const XL = 0.1, XR = 35.84, ZB = 37.6;
  const TOP = 17.9, ROOF = 17.2, SOF = 3.1, REC = 6.5;
  const C = [0, 1, 2, 3, 4, 5].map(i => 4.95 + i * 4.96);
  const HW = 2.07, H = 2.25;
  const Y = [4.0, 7.4, 10.8, 14.2];

  // ---------- massing ----------
  caja(XL, XR, 0, ROOF, 6, ZB, 'ladrillo', LAD);
  caja(XL, X0, 0, ROOF, 1.1, 6, 'ladrillo', LAD);
  caja(X1, 33.4, 0, ROOF, 1.1, 6, 'ladrillo', LAD);
  caja(33.4, XR, 0, ROOF, 3.1, 6, 'ladrillo', LAD);
  caja(X0, X1, REC, ROOF, N, 6, 'ladrillo', LAD);
  caja(X0, E0, SOF, REC, N, 6, 'ladrillo', LAD);
  caja(E1, X1, SOF, REC, N, 6, 'ladrillo', LAD);

  // ground floor, set back under the upper floors
  caja(X0, 3.3, 0, SOF, 1.6, 6, 'ladrillo', LAD);
  caja(3.3, 9.2, 0, SOF, 2.1, 6, 'ladrillo', LAD2);
  caja(9.2, E0, 0, SOF, 1.6, 6, 'ladrillo', LAD);
  caja(E1, 24.9, 0, SOF, 1.6, 6, 'ladrillo', LAD);
  caja(24.9, 31.9, 0, SOF, 1.9, 6, 'ladrillo', LAD2);
  caja(31.9, X1, 0, SOF, 1.6, 6, 'ladrillo', LAD);

  // soffits
  const sofito = (a, b, y, z0, z1, m, c) =>
    cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], m, c);
  sofito(X0, E0, SOF - 0.01, F, 2.1, 'liso', 0x8b7a68);
  sofito(E1, X1, SOF - 0.01, F, 1.9, 'liso', 0x8b7a68);
  sofito(E0, E1, REC - 0.01, F, 2.7, 'ladrillo', LAD2);
  for (let i = 0; i < 5; i++) {
    const x = 13.3 + i * 2;
    sofito(x - 0.12, x + 0.12, REC - 0.03, 1.4, 1.64, 'liso', 0xf0e4c4);
  }

  // ---------- facade skin with real window openings ----------
  caja(X0, E0, SOF, Y[0], F, N, 'ladrillo', LAD);
  caja(E1, X1, SOF, Y[0], F, N, 'ladrillo', LAD);
  caja(X0, E0, Y[0] + H, REC, F, N, 'ladrillo', LAD);
  caja(E1, X1, Y[0] + H, REC, F, N, 'ladrillo', LAD);
  caja(X0, X1, REC, Y[1], F, N, 'ladrillo', LAD);
  caja(X0, X1, Y[1] + H, Y[2], F, N, 'ladrillo', LAD);
  caja(X0, X1, Y[2] + H, Y[3], F, N, 'ladrillo', LAD);
  caja(X0, X1, Y[3] + H, TOP, F, N, 'ladrillo', LAD);

  // soldier courses at the bottom edges
  caja(X0, E0, SOF, SOF + 0.28, F - 0.04, F, 'ladrillo', LAD2);
  caja(E1, X1, SOF, SOF + 0.28, F - 0.04, F, 'ladrillo', LAD2);
  caja(E0, E1, REC, REC + 0.28, F - 0.03, F, 'ladrillo', LAD2);

  const hueco = (c, y) => {
    const a = c - HW, b = c + HW, t = y + H;
    const ia = a + 0.27, ib = b - 0.27, iy = y + 0.14, it = t - 0.27, z = 0.8;
    // splayed concrete surround
    cuad([a, y, F], [ia, iy, z], [ia, it, z], [a, t, F], 'concreto', CREMA);
    cuad([b, y, F], [ib, iy, z], [ib, it, z], [b, t, F], 'concreto', CREMA);
    cuad([a, t, F], [b, t, F], [ib, it, z], [ia, it, z], 'concreto', 0xb0a48c);
    cuad([a, y, F], [b, y, F], [ib, iy, z], [ia, iy, z], 'concreto', CREMA);
    caja(a - 0.03, b + 0.03, y - 0.09, y + 0.02, F - 0.06, F + 0.05, 'concreto', CREMA);
    caja(a - 0.05, b + 0.05, t, t + 0.25, F - 0.03, F, 'ladrillo', LAD2);
    // two leaves, thick central post, slim side and bottom bars
    const o = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06 };
    ventana('frente', ia, c - 0.1, iy, it, z, o);
    ventana('frente', c + 0.1, ib, iy, it, z, o);
    caja(c - 0.12, c + 0.12, iy, it, z - 0.1, N, 'metal', PARTE);
    caja(ia + 0.3, ia + 0.35, iy, it, z - 0.05, N, 'metal', MARCO);
    caja(ib - 0.35, ib - 0.3, iy, it, z - 0.05, N, 'metal', MARCO);
    caja(ia, c - 0.1, iy + 0.26, iy + 0.31, z - 0.045, N, 'metal', MARCO);
    caja(c + 0.1, ib, iy + 0.26, iy + 0.31, z - 0.045, N, 'metal', MARCO);
  };

  const fila = (y, a, b, cs) => {
    let x = a;
    for (const c of cs) {
      caja(x, c - HW, y, y + H, F, N, 'ladrillo', LAD);
      hueco(c, y);
      x = c + HW;
    }
    caja(x, b, y, y + H, F, N, 'ladrillo', LAD);
  };
  fila(Y[0], X0, E0, [C[0], C[1]]);
  fila(Y[0], E1, X1, [C[4], C[5]]);
  for (let j = 1; j < 4; j++) fila(Y[j], X0, X1, C);

  // ---------- concrete ribs with brick corbels and caps ----------
  C.forEach((c, i) => {
    const centro = i === 2 || i === 3;
    const cap = centro ? 18.35 : 18.0;
    const base = centro ? Y[2] : Y[3];
    const zf = 0.36;
    caja(c - 0.09, c + 0.09, base - 0.1, cap - 0.2, zf - 0.05, 0.8, 'concreto', 0x9d9786);
    caja(c - 0.36, c + 0.36, 16.95, cap - 0.25, zf, F + 0.1, 'concreto', CREMA);
    cuad([c - 0.36, 16.95, zf], [c + 0.36, 16.95, zf], [c + 0.1, 16.4, zf], [c - 0.1, 16.4, zf], 'concreto', CREMA);
    caja(c - 0.55, c + 0.55, cap - 0.25, cap, zf - 0.08, N, 'ladrillo', LAD2);
    if (centro) {
      caja(c - 0.33, c + 0.33, Y[2] + H + 0.3, Y[3] - 0.25, zf, F, 'concreto', CREMA);
      cuad([c - 0.33, Y[3] - 0.25, zf], [c + 0.33, Y[3] - 0.25, zf], [c + 0.1, Y[3] + 0.2, zf], [c - 0.1, Y[3] + 0.2, zf], 'concreto', CREMA);
      cuad([c - 0.33, Y[2] + H + 0.3, zf], [c + 0.33, Y[2] + H + 0.3, zf], [c + 0.1, Y[2] + H - 0.1, zf], [c - 0.1, Y[2] + H - 0.1, zf], 'concreto', CREMA);
    }
    caja(c - 0.3, c + 0.3, base - 0.25, base + 0.12, zf, F + 0.1, 'concreto', CREMA);
    caja(c - 0.55, c + 0.55, base - 0.45, base - 0.22, zf - 0.12, F, 'ladrillo', LAD2);
    caja(c - 0.42, c + 0.42, base - 0.62, base - 0.45, zf - 0.03, F, 'ladrillo', LAD2);
  });

  // ---------- parapets, coping, roof ----------
  const par = (a, b, z0, z1) => {
    caja(a, b, ROOF, TOP, z0, z1, 'ladrillo', LAD);
    caja(a, b, TOP, TOP + 0.06, z0, z1, 'ladrillo', 0x7d4636);
  };
  caja(X0, X1, TOP, TOP + 0.06, F - 0.03, N, 'ladrillo', 0x7d4636);
  par(XL, X0, 1.1, 1.4);
  par(X1, 33.4, 1.1, 1.4);
  par(33.4, XR, 3.1, 3.4);
  par(XL, XL + 0.3, 1.4, ZB);
  par(XR - 0.3, XR, 3.4, ZB);
  par(33.1, 33.4, 1.4, 3.4);
  par(X0, X0 + 0.3, N, 1.4);
  par(X1 - 0.3, X1, N, 1.4);
  par(XL + 0.3, XR - 0.3, ZB - 0.3, ZB);
  techo(XL + 0.3, XR - 0.3, 3.4, ZB - 0.3, ROOF + 0.03, 'concreto', CUB);
  techo(X0 + 0.3, X1 - 0.3, N, 3.4, ROOF + 0.03, 'concreto', CUB);
  caja(14.5, 21.5, ROOF, 19.6, 20, 26, 'ladrillo', LAD);
  caja(14.4, 21.6, 19.6, 19.7, 19.9, 26.1, 'concreto', 0x9a958b);
  pano('frente', 17.4, 18.4, ROOF + 0.04, 19.2, 19.98, 'metal', 0x5c5f61);
  for (let i = 0; i < 3; i++)
    caja(6 + i * 2.2, 7.5 + i * 2.2, ROOF, 18.3, 27, 28.2, 'metal', 0xa9adae);

  // ---------- helpers for round elements ----------
  const punto = (o, ux, uz, r, k, n) => {
    const t = k * 2 * Math.PI / n;
    return [o[0] + ux * r * Math.cos(t), o[1] + r * Math.sin(t), o[2] + uz * r * Math.cos(t)];
  };
  const disco = (o, ux, uz, r, m, col) => {
    for (let k = 0; k < 20; k += 2)
      cuad(o, punto(o, ux, uz, r, k, 20), punto(o, ux, uz, r, k + 1, 20), punto(o, ux, uz, r, k + 2, 20), m, col);
  };
  const ojo = (x, y) => {
    const z = 1.6, f = 1.48, n = 20;
    const A = [x, y, f], B = [x, y, z];
    for (let k = 0; k < n; k++) {
      const c = k % 2 ? LAD2 : 0xa3614a;
      cuad(punto(A, 1, 0, 0.68, k, n), punto(A, 1, 0, 0.68, k + 1, n), punto(A, 1, 0, 0.47, k + 1, n), punto(A, 1, 0, 0.47, k, n), 'ladrillo', c);
      cuad(punto(A, 1, 0, 0.68, k, n), punto(A, 1, 0, 0.68, k + 1, n), punto(B, 1, 0, 0.68, k + 1, n), punto(B, 1, 0, 0.68, k, n), 'ladrillo', LAD2);
      cuad(punto(A, 1, 0, 0.47, k, n), punto(A, 1, 0, 0.47, k + 1, n), punto(B, 1, 0, 0.47, k + 1, n), punto(B, 1, 0, 0.47, k, n), 'ladrillo', 0x6e3f30);
    }
    disco([x, y, z - 0.015], 1, 0, 0.47, 'vidrio', 0x2b2f33);
  };
  ojo(11.25, 2.0);
  ojo(23.45, 2.0);

  // slanted brick fins beside the round windows
  const aleta = (xa, xb) => {
    const z = 1.6, f = 1.42, w = 0.16, h = SOF - 0.02;
    cuad([xa, h, f], [xa + w, h, f], [xb + w, 0.7, f], [xb, 0.7, f], 'ladrillo', LAD2);
    cuad([xa, h, f], [xa, h, z], [xb, 0.7, z], [xb, 0.7, f], 'ladrillo', LAD2);
    cuad([xa + w, h, f], [xa + w, h, z], [xb + w, 0.7, z], [xb + w, 0.7, f], 'ladrillo', LAD2);
    cuad([xb, 0.7, f], [xb + w, 0.7, f], [xb + w, 0.7, z], [xb, 0.7, z], 'ladrillo', LAD2);
  };
  aleta(9.3, 10.4);
  aleta(24.65, 23.95);

  // ---------- karaoke bar, ground floor left ----------
  caja(3.3, 9.2, 0, 0.3, 1.5, 2.1, 'ladrillo', LAD2);
  const oBar = { vidrio: 0x25282c, marco: MADERA, grosor: 0.12, saliente: 0.1 };
  for (let i = 0; i < 4; i++)
    ventana('frente', 3.3 + i * 1.18, 3.3 + (i + 1) * 1.18, 0.3, 2.85, 2.08, { ...oBar, ny: 2 });
  ventana('frente', 8.02, 9.2, 0.3, 2.85, 2.08, { ...oBar, grosor: 0.15, ny: 3 });
  caja(3.3, 9.2, 2.85, SOF, 1.95, 2.1, 'liso', MADERA);
  caja(8.68, 8.72, 1.1, 1.7, 1.92, 2.1, 'metal', 0xb9a27a);
  // brick plinth with corten planters
  caja(2.5, 8.0, 0, 0.3, 0.5, 1.6, 'ladrillo', LAD2);
  for (let i = 0; i < 5; i++)
    caja(2.55 + i * 1.08, 3.58 + i * 1.08, 0.3, 0.82, 0.6, 1.1, 'metal', CORTEN);
  caja(8.0, 9.8, 0, 0.15, 0.8, 1.6, 'ladrillo', LAD2);
  // sign on the left strip
  caja(0.5, 2.1, 1.3, 2.45, 1.04, 1.1, 'liso', 0xb48a57);
  for (let k = 0; k < 20; k += 2) {
    const e = q => [1.3 + 0.66 * Math.cos(q * Math.PI / 10), 2.02 + 0.34 * Math.sin(q * Math.PI / 10), 1.02];
    cuad([1.3, 2.02, 1.02], e(k), e(k + 1), e(k + 2), 'liso', 0x17171a);
  }
  aviso('frente', 0.88, 1.72, 1.85, 2.19, 1.0, 'NPX HAVANA', { fondo: 0x17171a, tinta: 0xd8d4ca });
  aviso('frente', 0.65, 1.95, 1.36, 1.62, 1.02, 'KARAOKE', { fondo: 0xb48a57, tinta: 0x2a1a12 });

  // ---------- garage door with V planks ----------
  const G0 = 24.95, G1 = 31.85, GM = 28.4, GH = 2.9, GZ = 1.84;
  caja(G0, GM - 0.02, 0.05, GH, GZ, 1.9, 'liso', 0x87452f);
  caja(GM + 0.02, G1, 0.05, GH, GZ, 1.9, 'liso', 0x87452f);
  caja(24.9, 31.9, GH, SOF, 1.75, 1.9, 'metal', 0x2a2320);
  caja(GM - 0.03, GM + 0.03, 0, GH, GZ - 0.04, 1.9, 'metal', 0x2a2320);
  caja(24.9, 24.98, 0, GH, 1.78, 1.9, 'metal', 0x2a2320);
  caja(31.82, 31.9, 0, GH, 1.78, 1.9, 'metal', 0x2a2320);
  const gw = GM - G0 - 0.06, gh = GH - 0.2, gt = 0.08;
  for (let s = 0.25; s < gw + gh - 0.1; s += 0.27) {
    const u0 = Math.max(0, s - gh), u1 = Math.min(gw, s);
    const v0 = 0.08 + s - u0, v1 = 0.08 + s - u1;
    for (const d of [1, -1]) {
      const o = d > 0 ? G0 + 0.03 : G1 - 0.03;
      cuad([o + d * u0, v0, GZ - 0.012], [o + d * u1, v1, GZ - 0.012],
           [o + d * u1, v1 + gt, GZ - 0.012], [o + d * u0, v0 + gt, GZ - 0.012], 'liso', 0x2e1a14);
    }
  }
  pano('frente', 27.55, 28.15, 2.05, 2.28, GZ - 0.03, 'liso', 0x1c1c20);
  pano('frente', 27.55, 28.15, 1.98, 2.05, GZ - 0.03, 'liso', 0xb3262a);
  pano('frente', 29.6, 29.95, 1.65, 2.0, GZ - 0.03, 'liso', 0xe6e4de);
  pano('frente', 26.95, 27.2, 1.6, 1.78, GZ - 0.03, 'liso', 0xe6e4de);
  pano('frente', 24.35, 24.6, 2.6, 2.85, 1.57, 'liso', 0xd9b62a);

  // ---------- main entrance ----------
  const P0 = 14.2, P1 = 20.45, PZ = 5, ZS = 2.6, PT = 5.3, PM = (P0 + P1) / 2;
  caja(E0, E1, 0, REC, PZ, 6, 'liso', PIEDRA);
  cuad([E0, 0, ZS], [P0, 0, PZ], [P0, PT, PZ], [E0, REC, ZS], 'liso', PIEDRA);
  cuad([E1, 0, ZS], [P1, 0, PZ], [P1, PT, PZ], [E1, REC, ZS], 'liso', PIEDRA);
  cuad([E0, REC, ZS], [E1, REC, ZS], [P1, PT, PZ], [P0, PT, PZ], 'liso', 0xd9bf85);
  // joints of the stone cladding
  for (let j = 1; j < 9; j++) {
    const y = 0.45 + j * 0.54;
    cuad([E0 + 0.02, y, ZS], [P0 + 0.02, y, PZ], [P0 + 0.02, y + 0.02, PZ], [E0 + 0.02, y + 0.02, ZS], 'liso', 0xa89a72);
    cuad([E1 - 0.02, y, ZS], [P1 - 0.02, y, PZ], [P1 - 0.02, y + 0.02, PZ], [E1 - 0.02, y + 0.02, ZS], 'liso', 0xa89a72);
  }
  // glazed portal
  ventana('frente', P0, P1, 0.45, PT, PZ - 0.03, { vidrio: 0x4e5b5c, marco: 0x24211f, grosor: 0.09, nx: 1, ny: 1 });
  const g0 = P0 + 0.55, g1 = P1 - 0.55, zg = PZ - 0.3;
  caja(g0, g0 + 0.7, 0.45, 4.0, zg, PZ, 'liso', OSC);
  caja(g1 - 0.7, g1, 0.45, 4.0, zg, PZ, 'liso', OSC);
  const na = 12, ext = x => {
    const t = (x - PM) / (g1 - PM);
    return 4.15 + 0.8 * (1 - t * t);
  };
  const inn = x => {
    const t = Math.min(1, Math.abs(x - PM) / (g1 - 0.7 - PM));
    return 3.6 + 0.68 * (1 - t * t);
  };
  for (let k = 0; k < na; k++) {
    const a = g0 + (g1 - g0) * k / na, b = g0 + (g1 - g0) * (k + 1) / na;
    cuad([a, inn(a), zg - 0.01], [b, inn(b), zg - 0.01], [b, ext(b), zg - 0.01], [a, ext(a), zg - 0.01], 'liso', OSC);
    cuad([a, ext(a), zg - 0.01], [b, ext(b), zg - 0.01], [b, ext(b), PZ], [a, ext(a), PZ], 'liso', 0x2d2a2a);
    cuad([a, inn(a), zg - 0.01], [b, inn(b), zg - 0.01], [b, inn(b), PZ], [a, inn(a), PZ], 'liso', OSC);
  }
  aviso('frente', PM - 0.55, PM + 0.55, 4.44, 4.8, zg - 0.03, '93-40', { fondo: OSC, tinta: 0xc9c6bd });
  ventana('frente', g0 + 0.7, g1 - 0.7, 0.45, 3.0, PZ - 0.08, { vidrio: 0x46545a, marco: 0x3a3d3f, grosor: 0.05, nx: 4 });
  caja(PM - 0.12, PM - 0.08, 1.1, 2.1, PZ - 0.2, PZ, 'metal', 0xc2a860);
  caja(PM + 0.08, PM + 0.12, 1.1, 2.1, PZ - 0.2, PZ, 'metal', 0xc2a860);
  pano('frente', 18.0, 18.35, 1.9, 2.2, PZ - 0.17, 'liso', 0xe0d540);

  // consular emblems on the splayed walls
  const L = Math.hypot(P0 - E0, PZ - ZS), dx = (P0 - E0) / L, dz = (PZ - ZS) / L;
  const ex = (E0 + P0) / 2, ez = (ZS + PZ) / 2;
  const escudo = (lado, c1, c2, c3) => {
    const x = lado > 0 ? ex : E1 - (P1 - P0 > 0 ? (E1 - P1) / 2 : 0);
    const l2 = Math.hypot(E1 - P1, PZ - ZS);
    const ux = lado > 0 ? dx : -(E1 - P1) / l2, uz = lado > 0 ? dz : (PZ - ZS) / l2;
    const nx = lado * uz, nz = -Math.abs(ux);
    const q = d => [x + nx * d, 2.55, ez + nz * d];
    disco(q(0.03), ux, uz, 0.52, 'liso', c1);
    disco(q(0.045), ux, uz, 0.42, 'liso', c2);
    disco(q(0.06), ux, uz, 0.2, 'liso', c3);
  };
  escudo(1, 0x15171d, 0x23283a, 0xc09a45);
  escudo(-1, 0x7e1f2b, 0xa33a3c, 0x2f4a86);

  // marble landing and curved steps
  caja(E0, E1, 0, 0.45, 1.9, PZ, 'liso', MARMOL);
  for (let s = 0; s < 3; s++) {
    const w = 5.0 - s * 0.35, zf = 0.1 + s * 0.38, n = 12;
    for (let k = 0; k < n; k++) {
      const a = -w + 2 * w * k / n, b = -w + 2 * w * (k + 1) / n;
      const t = (a + b) / 2 / w;
      const z = 1.9 - (1.9 - zf) * Math.sqrt(1 - t * t);
      caja(PM + a, PM + b, 0, 0.15 * (s + 1), z, 1.92, 'liso', s % 2 ? 0xc9c5bc : MARMOL);
    }
  }

  // ---------- right side: small square windows, one per floor ----------
  const oS = { vidrio: 0x53616b, marco: 0x3a322d, grosor: 0.06, saliente: 0.04 };
  for (let j = 0; j < 4; j++) {
    const y = Y[j] + 0.75;
    for (const z of [6.6, 16, 26, 33]) {
      ventana('der', z, z + 0.9, y, y + 0.9, XR, oS);
      caja(XR - 0.02, XR + 0.05, y - 0.1, y, z - 0.05, z + 0.95, 'concreto', CREMA);
    }
    for (const z of [12, 24, 32])
      ventana('izq', z, z + 0.9, y, y + 0.9, XL, oS);
  }

  // ---------- back facade (inferred, same rhythm) ----------
  for (let j = 0; j < 4; j++) {
    for (const c of C) {
      const a = c - 1.8, b = c + 1.8, y = Y[j] + 0.14;
      caja(a - 0.15, b + 0.15, y - 0.12, y, ZB - 0.02, ZB + 0.07, 'concreto', CREMA);
      ventana('fondo', a, b, y, y + 1.85, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
  for (let i = 0; i < 6; i++) {
    if (i === 2) {
      pano('fondo', C[i] - 1, C[i] + 1, 0, 2.5, ZB + 0.02, 'metal', 0x4b4037);
    } else {
      ventana('fondo', C[i] - 1.4, C[i] + 1.4, 1.1, 2.6, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
}
