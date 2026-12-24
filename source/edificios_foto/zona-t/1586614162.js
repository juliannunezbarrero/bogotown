export const medidas = { ancho: 20.0, fondo: 25.9, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa87359, BR2 = 0xb27e62, BRD = 0x8f5f49, NEG = 0x1f1c1c, CON = 0xa9a294;
  const XL = 3.15, XR = 19.95, ZF = 1.2, ZC = 1.4, ZB = 20.5, YT = 21.4;
  const N = 6, S0 = 4.5, H = 2.9, WH = 1.95;
  const claro = [0x7d8478, 0x838b88, 0x4f6472, 0x5a5d5a, 0xa3a7a3, 0x596168];
  const claroD = [0x3a3036, 0x6f7a80, 0x71808a, 0x75848c, 0xa0aaa6, 0x465058];
  const claroB = [0x2b2a2e, 0x8b8f8c, 0x627079, 0x4b5257, 0x9aa09e, 0x68747b];

  // ---------- Main volumes ----------
  caja(XL, XR, 3.2, YT, ZC, ZB, 'ladrillo', BR);
  caja(XL, XR, 0, 3.2, 3.7, ZB, 'ladrillo', BR);
  caja(XL, 3.8, 0, 3.2, ZF, 3.7, 'ladrillo', BR);
  caja(8.7, 16.3, 0, 3.2, ZF, 3.7, 'ladrillo', BR);
  caja(18.1, XR, 0, 3.2, ZF, 3.7, 'ladrillo', BR);
  caja(16.3, 18.1, 0, 3.2, 2.6, 3.7, 'ladrillo', BRD);
  // low rear and side volumes
  caja(2.45, XL, 0, 3.6, 5.1, 20.95, 'ladrillo', BRD);
  caja(0.05, 3.15, 0, 3.6, 20.95, 25.85, 'ladrillo', BRD);
  caja(3.35, 16.65, 0, 3.6, ZB, 21.55, 'ladrillo', BRD);
  techo(0.05, 3.15, 20.95, 25.85, 3.62, 'concreto', 0x8c8a84);
  techo(3.35, 16.65, ZB, 21.55, 3.62, 'concreto', 0x8c8a84);

  // ---------- Front brick skin with punched openings ----------
  caja(XL, 5.1, 3.2, YT, ZF, ZC, 'ladrillo', BR);
  caja(7.6, 16.0, 3.2, YT, ZF, ZC, 'ladrillo', BR);
  caja(18.8, XR, 3.2, YT, ZF, ZC, 'ladrillo', BR);
  const cols = [[5.1, 7.6, claro], [16.0, 18.8, claroD]];
  for (const [a, b, cs] of cols) {
    let y = 3.2;
    for (let k = 0; k < N; k++) {
      const s = S0 + k * H;
      caja(a, b, y, s, ZF, ZC, 'ladrillo', BR);
      ventana('frente', a, b, s, s + WH, ZC, {vidrio: cs[k], marco: NEG, grosor: 0.12, saliente: 0.07});
      // soldier-course lintel and brick sill
      pano('frente', a - 0.15, b + 0.15, s + WH, s + WH + 0.24, ZF - 0.012, 'ladrillo', BR2);
      caja(a - 0.05, b + 0.05, s - 0.09, s, ZF - 0.04, ZC, 'ladrillo', BR2);
      y = s + WH;
    }
    caja(a, b, y, YT, ZF, ZC, 'ladrillo', BR);
  }

  // ---------- Central projecting bay ----------
  const bx0 = 8.8, bx1 = 15.7, bz = 0.35, gx0 = 8.98, gx1 = 15.52, gz = 0.52;
  let yb = 3.45;
  for (let k = 0; k < N; k++) {
    const s = S0 + 0.35 + k * H, t = s + 1.75;
    caja(bx0, bx1, yb, s, bz, ZF, 'ladrillo', BR);
    caja(gx0, gx1, s, t, gz, ZF, 'liso', NEG);
    ventana('frente', gx0, gx1, s, t, gz, {vidrio: claroB[k], marco: NEG, grosor: 0.1, saliente: 0.06, nx: 4, ny: 1});
    for (let i = 1; i < 4; i++) {
      const m = gx0 + (gx1 - gx0) * i / 4;
      caja(m - 0.08, m + 0.08, s, t, gz - 0.09, gz, 'metal', NEG);
    }
    ventana('izq', gz, ZF, s, t, gx0, {vidrio: claroB[k], marco: NEG, grosor: 0.06, saliente: 0.05});
    ventana('der', gz, ZF, s, t, gx1, {vidrio: claroB[k], marco: NEG, grosor: 0.06, saliente: 0.05});
    // overhanging lintel course and sill
    caja(bx0 - 0.08, bx1 + 0.08, t, t + 0.24, bz - 0.07, ZF, 'ladrillo', BR2);
    pano('frente', bx0, bx1, s - 0.1, s, bz - 0.012, 'ladrillo', BR2);
    yb = t + 0.24;
  }
  caja(bx0, bx1, yb, YT, bz, ZF, 'ladrillo', BR);
  caja(bx0, bx1, YT, 22.4, bz, 1.6, 'ladrillo', BR);
  caja(bx0 - 0.04, bx1 + 0.04, 22.4, 22.48, bz - 0.04, 1.64, 'ladrillo', BRD);
  // sloping brick underside of the bay
  cuad([bx0, 3.45, bz], [bx1, 3.45, bz], [bx1 - 0.2, 1.9, ZF], [bx0 + 0.2, 1.9, ZF], 'ladrillo', BRD);
  cuad([bx0, 3.45, bz], [bx0 + 0.2, 1.9, ZF], [bx0 + 0.1, 2.7, ZF], [bx0, 3.45, ZF], 'ladrillo', BRD);
  cuad([bx1, 3.45, bz], [bx1 - 0.2, 1.9, ZF], [bx1 - 0.1, 2.7, ZF], [bx1, 3.45, ZF], 'ladrillo', BRD);
  pano('frente', bx0, bx1, 3.45, 3.6, bz - 0.012, 'ladrillo', BR2);

  // rental signs behind the glass line
  aviso('frente', 6.15, 7.0, 14.0, 14.6, ZC - 0.08, 'ARRIENDO', {fondo: 0xdfe8df, tinta: 0x2c8a4a});
  aviso('frente', 14.3, 15.25, 14.05, 14.65, gz - 0.07, 'OFICINAS', {fondo: 0xf0f0ee, tinta: 0x555555});

  // ---------- Garage ----------
  pano('frente', 3.8, 8.7, 0, 3.2, 3.68, 'liso', 0x2b2927);
  pano('frente', 6.9, 8.6, 0.9, 2.5, 3.66, 'ladrillo', 0x6d4a3b);
  for (const cx of [4.6, 6.0]) {
    caja(cx, cx + 0.4, 0, 3.2, 2.9, 3.3, 'concreto', 0x77736b);
    for (let j = 0; j < 4; j++)
      pano('frente', cx, cx + 0.4, 0.3 + j * 0.25, 0.55 + j * 0.25, 2.88, 'liso', j % 2 ? 0x1c1c1c : 0xd9aa22);
  }
  caja(3.8, 8.7, 2.98, 3.2, 1.25, 1.42, 'metal', NEG);
  caja(3.8, 8.7, 0.04, 0.2, 1.3, 1.4, 'metal', NEG);
  caja(3.8, 8.7, 1.45, 1.57, 1.3, 1.4, 'metal', NEG);
  caja(3.8, 3.98, 0, 3.0, 1.25, 1.42, 'metal', NEG);
  caja(8.52, 8.7, 0, 3.0, 1.25, 1.42, 'metal', NEG);
  for (let i = 1; i < 30; i++) {
    const x = 3.98 + i * 4.54 / 30;
    caja(x - 0.035, x + 0.035, 0.1, 3.0, 1.31, 1.39, 'metal', 0x2a2422);
  }
  aviso('frente', 5.95, 6.6, 2.15, 2.5, 1.29, 'PRECAUCION', {fondo: 0xf1eee4, tinta: 0x222222});
  pano('frente', XL, 8.7, 3.2, 3.42, ZF - 0.012, 'ladrillo', BR2);
  aviso('frente', 5.75, 6.0, 3.45, 3.7, ZF - 0.015, '30', {fondo: 0xe6ddd8, tinta: 0x9a3a35});

  // ---------- Pedestrian entrance ----------
  caja(16.3, 18.1, 0, 0.15, 1.2, 2.6, 'ladrillo', BRD);
  caja(16.3, 18.1, 0.15, 0.3, 1.6, 2.6, 'ladrillo', BRD);
  ventana('frente', 16.35, 18.05, 0.3, 3.1, 2.6, {vidrio: 0x3b3438, marco: NEG, grosor: 0.1, nx: 2, ny: 1});
  caja(17.28, 17.32, 1.1, 1.8, 2.46, 2.6, 'metal', 0xb5b5b0);
  ventana('frente', 18.35, 19.75, 1.6, 3.0, ZF, {vidrio: 0x3c4145, marco: NEG, grosor: 0.09, nx: 2, ny: 1});
  pano('frente', 16.0, XR, 3.2, 3.4, ZF - 0.012, 'ladrillo', BR2);
  aviso('frente', 16.75, 19.6, 3.65, 3.98, ZF - 0.015, 'CRA. 12 Nº 79-', {fondo: BR, tinta: 0x1c1817});

  // ---------- Planter / bench ----------
  caja(9.3, 15.9, 0, 0.72, 0.8, ZF, 'ladrillo', BR);
  caja(9.3, 15.9, 0.72, 0.8, 0.76, ZF, 'ladrillo', BR2);
  caja(9.8, 15.7, 0.8, 0.98, 0.88, ZF, 'liso', 0x5c6b58);
  for (let i = 0; i < 14; i++) {
    const x = 9.85 + i * 0.41;
    caja(x, x + 0.27, 0.9, 1.04 + (i % 3) * 0.04, 0.86, 1.14, 'liso', i % 2 ? 0x4c6249 : 0x758172);
  }
  for (const [a, b] of [[8.3, 9.4], [15.75, 16.85]]) {
    const zA = 0.72, zM = 0.9, c = 0.25;
    const pts = [[a, ZF], [a, zM], [a + c, zA], [b - c, zA], [b, zM], [b, ZF]];
    for (let i = 0; i < 5; i++) {
      const p = pts[i], q = pts[i + 1];
      cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 0.95, q[1]], [p[0], 0.95, p[1]], 'ladrillo', BR);
    }
    techo(a, b, zM, ZF, 0.95, 'ladrillo', BR2);
    cuad([a, 0.95, zM], [b, 0.95, zM], [b - c, 0.95, zA], [a + c, 0.95, zA], 'ladrillo', BR2);
  }
  caja(8.75, 9.0, 0.95, 1.3, 0.95, 1.15, 'metal', 0x292827);

  // ---------- Roof and parapets ----------
  techo(XL, XR, ZF, ZB, YT + 0.015, 'concreto', 0x85837d);
  caja(XL, 5.15, YT, 22.2, ZF, 1.6, 'ladrillo', BR);
  caja(18.2, XR, YT, 22.2, ZF, 1.6, 'ladrillo', BR);
  caja(5.15, bx0, YT, 21.75, ZF, 1.45, 'ladrillo', BR);
  caja(bx1, 18.2, YT, 21.75, ZF, 1.45, 'ladrillo', BR);
  baranda('frente', 5.15, bx0, 21.75, 1.32, {alto: 0.45, color: 0x55565a, cada: 0.6});
  baranda('frente', bx1, 18.2, 21.75, 1.32, {alto: 0.45, color: 0x55565a, cada: 0.6});
  caja(XL, XL + 0.22, YT, 22.0, 1.6, ZB, 'ladrillo', BR);
  caja(XR - 0.22, XR, YT, 22.0, 1.6, ZB, 'ladrillo', BR);
  caja(XL + 0.22, XR - 0.22, YT, 22.0, ZB - 0.22, ZB, 'ladrillo', BR);
  baranda('der', 1.7, 9.0, 22.0, XR - 0.1, {alto: 0.4, color: 0x55565a, cada: 0.8});
  // stair and lift housing
  caja(9.3, 13.8, YT, 23.5, 10, 14.5, 'ladrillo', BRD);
  caja(9.2, 13.9, 23.5, 23.6, 9.9, 14.6, 'concreto', CON);
  caja(14.8, 16.4, YT, 22.5, 12, 13.6, 'concreto', 0x9b9992);

  // ---------- Right party wall: exposed concrete frame ----------
  for (const z of [3.0, 8.6, 14.2, 19.6])
    pano('der', z, z + 0.45, 0, 21.4, XR + 0.02, 'concreto', CON);
  for (let k = 0; k < 7; k++)
    pano('der', 3.45, 19.6, 3.2 + k * H, 3.5 + k * H, XR + 0.015, 'concreto', CON);

  // ---------- Left side: blank at the front, inferred windows behind ----------
  for (let k = 0; k < N; k++) {
    const s = S0 + k * H;
    for (const z of [9.0, 13.0, 17.0])
      ventana('izq', z, z + 1.5, s + 0.2, s + 1.7, XL, {vidrio: 0x5d6970, marco: NEG, nx: 2, ny: 1});
  }

  // ---------- Rear elevation (inferred) ----------
  for (let k = 0; k < N; k++) {
    const s = S0 + k * H;
    rejilla(4.3, 18.9, s, s + 1.8, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, ZB, {vidrio: 0x5f6c73, marco: NEG, grosor: 0.09, nx: 2, ny: 1});
      pano('fondo', a, b, d, d + 0.22, ZB + 0.012, 'ladrillo', BR2);
    }, {margenX: 0.5, margenY: 0});
  }
  ventana('fondo', 0.8, 2.4, 1.2, 2.6, 25.85, {vidrio: 0x5f6c73, marco: NEG, saliente: 0.04, nx: 2, ny: 1});
}
