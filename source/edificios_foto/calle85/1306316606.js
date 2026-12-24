export const medidas = { ancho: 26, fondo: 9.8, alto: 17.12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb39a80, BR2 = 0x9c846c, SL = 0x59645f, DK = 0x2b2e2f, ST = 0x4b5652;
  const WD = 0x76502f, CO = 0xa19d93, GL = 0x27302f, FR = 0xb4bcba, WH = 0xdedcd5;
  const G1 = 0x4a6330, G2 = 0x3d5529, G3 = 0x587039;
  const L = 5.8, R = 24.8, B = 9.7, Y1 = 3.4, Y2 = 13.2, W0 = 5.5, W1 = 11.1;

  // ---------- main brick volume, front skin with deep window recesses ----------
  caja(L, R, Y1, Y2, 0.4, B, 'ladrillo', BR);
  caja(L, R, Y1, W0, 0, 0.4, 'ladrillo', BR);
  caja(L, R, W1, Y2, 0, 0.4, 'ladrillo', BR);
  const wins = [[7.4, 9.4], [10.75, 12.8], [14.2, 16.3], [17.8, 20.0]];
  let prev = L;
  for (const w of wins) { caja(prev, w[0], W0, W1, 0, 0.4, 'ladrillo', BR); prev = w[1]; }
  caja(prev, R, W0, W1, 0, 0.4, 'ladrillo', BR);
  // soffits
  cuad([L, Y1, 0], [R, Y1, 0], [R, Y1, B], [L, Y1, B], 'liso', 0x55534e);

  const abiertas = [[1, 0], [1, 1], [0, 0], [0, 1]];
  wins.forEach((w, k) => {
    const a = w[0], b = w[1], m = (a + b) / 2;
    cuad([a, W1 - 0.01, 0], [b, W1 - 0.01, 0], [b, W1 - 0.01, 0.4], [a, W1 - 0.01, 0.4], 'liso', 0x6d5b49);
    ventana('frente', a, b, 6.9, W1, 0.4, {vidrio: FR, marco: WD, nx: 2, ny: 3, grosor: 0.08});
    ventana('frente', a, b, W0, 6.9, 0.4, {vidrio: k === 2 ? 0x59625f : GL, marco: WD, nx: 2, ny: 1, grosor: 0.08});
    caja(a, b, 5.82, 5.89, 0.32, 0.4, 'liso', WD);
    caja(a, b, W0, W0 + 0.06, 0.02, 0.4, 'ladrillo', BR2);
    for (let i = 0; i < 2; i++) {
      if (!abiertas[k][i]) continue;
      const p = i ? m + 0.03 : a + 0.05, q = i ? b - 0.05 : m - 0.03;
      const yt = 6.86, yb = 5.95, zt = 0.36, zb = -0.12;
      cuad([p, yt, zt], [q, yt, zt], [q, yb, zb], [p, yb, zb], 'liso', WD);
      cuad([p + 0.07, yt - 0.08, zt - 0.075], [q - 0.07, yt - 0.08, zt - 0.075],
           [q - 0.07, yb + 0.07, zb + 0.005], [p + 0.07, yb + 0.07, zb + 0.005], 'vidrio', 0xc3cbca);
    }
  });

  // brick coping course
  caja(L, R, Y2, Y2 + 0.14, 0, 0.3, 'ladrillo', BR2);
  caja(L, L + 0.3, Y2, Y2 + 0.14, 0.3, B, 'ladrillo', BR2);
  caja(R - 0.1, R, Y2, Y2 + 0.14, 0.3, B, 'ladrillo', BR2);
  techo(L + 0.3, R - 0.1, 0.3, B, Y2 + 0.02, 'concreto', 0x8b8780);

  // facade lettering and small plaque
  aviso('frente', 20.9, 24.1, 6.8, 7.4, -0.03, 'ROMEO', {fondo: 0xa58d75, tinta: 0xe6e0d4});
  aviso('frente', 21.9, 23.8, 5.55, 6.2, -0.03, 'Oficial', {fondo: 0xa58d75, tinta: 0xf4f0e8});
  caja(6.4, 7.2, 5.35, 5.95, -0.04, 0, 'liso', 0xd2cabd);

  // ---------- steel edge beam under the brick ----------
  caja(L, R, 3.2, Y1, 0, 0.18, 'metal', ST);
  caja(R - 0.18, R, 3.2, Y1, 0.18, B, 'metal', ST);

  // ---------- recessed ground floor ----------
  const GX = 24.2, GZ = 0.6;
  caja(L, GX, 0, Y1, GZ, B, 'liso', 0xcbc6bb);
  // garage: louvred double gate
  caja(14.7, 14.95, 0, 3.2, 0, GZ, 'metal', DK);
  caja(14.95, 18.05, 0, 3.15, 0.5, GZ, 'metal', 0x3c4243);
  for (let s = 0; s < 2; s++) {
    const a = 15.02 + s * 1.52, b = a + 1.44;
    for (let i = 0; i < 20; i++) caja(a, b, 0.18 + i * 0.145, 0.26 + i * 0.145, 0.45, 0.5, 'metal', 0x596062);
  }
  caja(16.47, 16.53, 0, 3.15, 0.43, 0.5, 'metal', DK);
  for (let i = 0; i < 12; i++) pano('frente', 14.98 + i * 0.255, 15.235 + i * 0.255, 0.01, 0.13, 0.44, 'liso', i % 2 ? 0x26272a : 0xd6a52c);
  pano('frente', 15.4, 15.65, 1.75, 2.0, 0.44, 'liso', 0xd8c98a);
  pano('frente', 17.2, 17.45, 1.75, 2.0, 0.44, 'liso', 0xe0dfda);
  // timber wall and dark entrance door
  caja(20.7, 21.45, 0, 3.2, 0.45, GZ, 'liso', 0x6b4a34);
  caja(21.45, 22.95, 2.75, 3.2, 0.45, GZ, 'liso', 0x5a4030);
  ventana('frente', 21.45, 22.95, 0.02, 2.75, 0.55, {vidrio: 0x222b2f, marco: 0x39444a, grosor: 0.14});
  caja(21.6, 22.8, 0.05, 0.95, 0.47, 0.55, 'metal', 0x39444a);
  caja(22.65, 22.7, 1.05, 1.75, 0.42, 0.55, 'metal', 0xb0b3b2);
  aviso('frente', 21.85, 22.5, 1.45, 1.8, 0.52, 'ROMEO', {fondo: 0x222b2f, tinta: 0xd8d5cc});

  // ---------- restaurant terrace (front strip + left wing) ----------
  const TF = -0.9, TX = 14.7;
  caja(0.6, TX, 0, 2.95, TF, GZ, 'liso', DK);
  caja(0.6, L, 0, 2.95, GZ, B, 'liso', DK);
  rejilla(0.7, 7.1, 0.9, 2.8, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, TF, {vidrio: 0x38423f, marco: DK, nx: 1, ny: 1}), {margenX: 0.04, margenY: 0});
  ventana('frente', 7.2, 8.9, 0.05, 2.85, TF, {vidrio: 0x6d6a60, marco: 0x3a3d3d, nx: 2, ny: 1, grosor: 0.12});
  rejilla(9.0, 14.6, 0.9, 2.8, 4, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, TF, {vidrio: 0x2b3533, marco: DK, nx: 1, ny: 1}), {margenX: 0.04, margenY: 0});
  rejilla(TF + 0.1, B - 0.1, 0.9, 2.8, 6, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 0.6, {vidrio: 0x38423f, marco: DK, nx: 1, ny: 1}), {margenX: 0.04, margenY: 0});
  // canopy slab, white awning bands
  caja(0, TX, 2.95, 3.08, -1.46, 0, 'metal', 0x45494a);
  caja(0, L, 2.95, 3.08, 0, B, 'metal', 0x45494a);
  cuad([0, 2.94, -1.46], [TX, 2.94, -1.46], [TX, 2.94, TF], [0, 2.94, TF], 'liso', 0x8d8b85);
  cuad([0, 2.94, TF], [0.6, 2.94, TF], [0.6, 2.94, B], [0, 2.94, B], 'liso', 0x8d8b85);
  caja(0, TX, 2.82, 2.95, -1.46, -1.38, 'liso', WH);
  caja(9.0, TX, 3.08, 3.13, -1.46, -0.2, 'liso', WH);
  for (let i = 0; i < 9; i++) caja(0.1, L, 3.08, 3.14, -0.7 + i * 1.1, -0.35 + i * 1.1, 'liso', 0x6c7070);
  // blade sign on the canopy edge
  caja(5.85, 10.35, 3.08, 3.56, -1.46, -1.4, 'metal', 0x4a4d4c);
  aviso('frente', 5.9, 7.8, 3.09, 3.55, -1.48, 'CENTRAL', {fondo: 0x4a4d4c, tinta: 0xe8662c});
  aviso('frente', 7.9, 10.3, 3.09, 3.55, -1.48, 'CEVICHERÍA', {fondo: 0x4a4d4c, tinta: 0x2f77c8});
  // diagonal tie bars from brick to canopy
  for (const x of [6.0, 10.2, 14.5]) {
    caja(x - 0.05, x + 0.05, 4.55, 4.8, -0.08, 0, 'metal', DK);
    cuad([x - 0.04, 4.75, -0.04], [x + 0.04, 4.75, -0.04], [x + 0.04, 3.05, -1.35], [x - 0.04, 3.05, -1.35], 'metal', DK);
    cuad([x, 4.8, -0.04], [x, 4.7, -0.04], [x, 3.03, -1.35], [x, 3.12, -1.35], 'metal', DK);
  }
  // dark glazed lean-to over the left wing
  cuad([L, 6.0, 2.6], [L, 6.0, B], [1.2, 3.08, B], [1.2, 3.08, 2.6], 'vidrio', 0x2d3536);
  for (const z of [2.6, B]) cuad([L, 6.0, z], [L, 3.08, z], [1.3, 3.08, z], [1.2, 3.08, z], 'vidrio', 0x353d3d);
  for (let i = 0; i <= 7; i++) {
    const z = 2.62 + i * 0.99;
    cuad([L, 6.06, z], [L, 6.06, z + 0.09], [1.2, 3.13, z + 0.09], [1.2, 3.13, z], 'metal', 0x202324);
  }
  // concrete planters with clipped hedge
  const n = 11, pw = TX / n;
  for (let i = 0; i < n; i++) {
    const a = i * pw + 0.03, b = (i + 1) * pw - 0.03, h = 0.92;
    caja(a, b, 0.08, h, -1.5, TF, 'concreto', CO);
    caja(a + 0.05, b - 0.05, 0, 0.08, -1.42, TF, 'metal', DK);
    caja(a - 0.02, b + 0.02, h, 1.68 + (i * 7 % 4) * 0.05, -1.44, TF - 0.08, 'liso', [G1, G2, G3][i % 3]);
  }
  for (let i = 0; i < 8; i++) {
    const a = TF + i * 1.325 + 0.03, b = a + 1.265;
    caja(0, 0.6, 0, 0.92, a, b, 'concreto', CO);
    caja(0.05, 0.5, 0.92, 1.68 + (i * 5 % 3) * 0.06, a, b, 'liso', [G2, G1, G3][i % 3]);
  }

  // ---------- right side ----------
  // tall shop window at the corner, slot windows
  ventana('der', 0.4, 2.0, 4.2, 8.0, R, {vidrio: 0x33403f, marco: 0x4b3a2c, grosor: 0.09});
  aviso('der', 0.6, 1.8, 5.1, 5.6, R + 0.04, 'Oficial', {fondo: 0x33403f, tinta: 0xf4f2ec});
  for (const s of [[0.4, 2.1], [4.6, 6.2]]) {
    ventana('der', s[0], s[1], 11.0, 11.45, R, {vidrio: GL, marco: 0x4b3a2c});
    caja(R, R + 0.25, 11.45, 11.53, s[0] - 0.05, s[1] + 0.05, 'metal', DK);
  }
  for (let i = 0; i < 4; i++) caja(R, R + 0.06, 11.0 + i * 0.12, 11.06 + i * 0.12, 6.7, 8.1, 'metal', 0x4b3a2c);
  // projecting timber window bay
  caja(R, 25.5, 4.2, 8.0, 3.5, 7.3, 'ladrillo', BR);
  ventana('der', 3.6, 7.2, 5.3, 7.85, 25.5, {vidrio: 0x7e8784, marco: 0x5d4634, nx: 3, ny: 2, grosor: 0.12});
  for (const z of [3.72, 6.04]) {
    cuad([25.56, 6.5, z], [25.56, 6.5, z + 1.04], [25.92, 5.65, z + 1.04], [25.92, 5.65, z], 'liso', 0x5d4634);
    cuad([25.58, 6.42, z + 0.07], [25.58, 6.42, z + 0.97], [25.92, 5.73, z + 0.97], [25.92, 5.73, z + 0.07], 'vidrio', 0x8b9694);
  }
  caja(R, 25.85, 8.0, 8.2, 3.3, 7.3, 'metal', DK);
  inclinado(R, 25.85, 8.22, 3.3, 8.6, 7.3, 'metal', 0x3b4040);
  // brick pier down to the ground
  caja(GX, 25.95, 0, 8.8, 7.3, 8.6, 'ladrillo', BR);
  caja(GX, R, 0, Y1, 8.6, B, 'ladrillo', BR);
  // steel planter-canopy over the side entrance
  caja(R, 25.95, 3.4, 4.15, 3.1, 7.3, 'metal', 0x68757a);
  caja(R, 25.98, 3.28, 3.4, 2.9, 7.3, 'metal', ST);
  cuad([R, 3.27, 2.9], [25.98, 3.27, 2.9], [25.98, 3.27, 7.3], [R, 3.27, 7.3], 'liso', 0x5c5f5d);
  for (let i = 0; i < 5; i++) caja(25.55, 25.9, 4.15, 4.6 + (i * 3 % 4) * 0.1, 3.2 + i * 0.8, 4.0 + i * 0.8, 'liso', [G1, G3, G2][i % 3]);
  caja(25.75, 25.87, 0, 3.28, 4.5, 4.62, 'metal', 0x7d888b);
  // side entrance
  ventana('der', 3.5, 4.9, 0.05, 3.0, GX, {vidrio: 0x26302f, marco: 0x5d4634, grosor: 0.1});
  ventana('der', 5.0, 7.1, 0.05, 3.0, GX, {vidrio: 0x26302f, marco: 0x7a4c2c, nx: 2, ny: 1, grosor: 0.14});
  aviso('der', 5.2, 6.9, 2.45, 2.8, GX + 0.09, 'CENTRAL', {fondo: 0x2a2f2d, tinta: 0xe08a30});
  aviso('der', 5.2, 6.9, 2.08, 2.43, GX + 0.09, 'CEVICHERÍA', {fondo: 0x2a2f2d, tinta: 0xe08a30});
  // side hedge
  for (let i = 0; i < 3; i++) {
    const a = 0.2 + i * 1.47;
    caja(25.3, 25.95, 0, 0.45, a, a + 1.44, 'concreto', CO);
    caja(25.33, 25.92, 0.45, 1.4 + (i % 2) * 0.06, a, a + 1.47, 'liso', [G2, G1, G2][i]);
  }

  // ---------- rooftop: slate-coloured volume ----------
  const SX = 11.5, SR = 24.7, SZ = 1.6, ST2 = 16.6;
  caja(SX, SR, Y2, ST2, SZ, B, 'ladrillo', SL);
  caja(SX, SR, ST2, ST2 + 0.08, SZ, B, 'metal', 0x3f4846);
  techo(SX + 0.2, SR - 0.2, SZ + 0.2, B - 0.2, ST2 + 0.1, 'concreto', 0x77797a);
  ventana('frente', 12.0, 20.2, Y2 + 0.1, 14.95, SZ, {vidrio: 0x56625f, marco: WD, nx: 6, ny: 1, grosor: 0.1});
  aviso('frente', 20.2, 23.7, 15.65, 16.3, SZ - 0.03, 'ROMEO', {fondo: 0x59645f, tinta: 0xd5d8d2});
  ventana('der', 2.2, 3.1, 14.3, 15.8, SR, {vidrio: GL, marco: 0x5d4634, nx: 1, ny: 1});
  ventana('der', 5.0, 5.18, 14.9, 15.6, SR, {vidrio: GL, marco: DK, grosor: 0.03});
  ventana('der', 6.6, 6.78, 14.9, 15.6, SR, {vidrio: GL, marco: DK, grosor: 0.03});
  // stair head with small overhanging roof
  caja(22.2, 24.74, Y2, 17.0, 7.5, B, 'ladrillo', SL);
  caja(22.0, 25.0, 17.0, 17.12, 7.3, 9.78, 'metal', 0x3a4240);
  ventana('der', 8.3, 9.0, 15.7, 16.4, 24.74, {vidrio: 0x8f9a9b, marco: DK});
  ventana('der', 7.7, 8.1, 14.3, 14.8, 24.74, {vidrio: GL, marco: DK});
  ventana('der', 8.8, 9.5, 13.4, 15.1, 24.74, {vidrio: GL, marco: DK});

  // lower glazed pavilion on the left of the roof
  caja(7.4, SX, Y2, 14.9, 1.0, B, 'liso', 0x3b4142);
  ventana('frente', 7.45, SX, Y2 + 0.1, 14.85, 1.0, {vidrio: 0x8f9b9f, marco: 0x4a5152, nx: 4, ny: 1});
  ventana('izq', 1.1, B - 0.1, Y2 + 0.1, 14.85, 7.4, {vidrio: 0x8f9b9f, marco: 0x4a5152, nx: 6, ny: 1});
  caja(7.1, SX, 14.9, 15.2, 0.7, B, 'metal', 0x33383a);

  // terrace railing and planting
  baranda('frente', SX, R - 0.05, Y2 + 0.14, 0.15, {alto: 0.75, color: 0x25282a, cada: 0.4});
  baranda('der', 0.15, SZ, Y2 + 0.14, R - 0.05, {alto: 0.75, color: 0x25282a, cada: 0.4});
  caja(SX, 24.4, Y2, Y2 + 0.4, 0.35, 0.85, 'metal', 0x3c4140);
  for (let i = 0; i < 20; i++) {
    const a = SX + 0.1 + i * 0.63, h = 0.25 + (i * 7 % 5) * 0.17;
    caja(a, a + 0.42 + (i % 3) * 0.08, Y2 + 0.4, Y2 + 0.4 + h, 0.42, 0.78, 'liso', [G3, G1, 0x6a7a48, G2][i % 4]);
  }

  // ---------- back: sparse windows in a brick party wall ----------
  rejilla(7.0, 23.6, 5.4, 11.4, 5, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, B, {vidrio: 0x6f7a79, marco: WD, nx: 2, ny: 2}), {margenX: 0.85, margenY: 0.6});
  ventana('fondo', 13.0, 15.4, 14.1, 15.6, B, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  ventana('fondo', 17.6, 20.0, 14.1, 15.6, B, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  pano('fondo', 9.0, 10.1, 0, 2.3, B + 0.02, 'metal', 0x4a5152);
}
