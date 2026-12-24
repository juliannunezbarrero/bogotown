export const medidas = { ancho: 6.2, fondo: 10.9, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.2, B = 2.2, J = 4.55, P = 5.7, ZT = 4.2;
  const F = x => 0.9 * x / W;
  const LAD = 0xa9684c, LAD2 = 0xb5714f, BLANCO = 0xd3d0c6, GRIS = 0x8e8b83, OSC = 0x34302d, ZINC = 0x77756f;
  // vertical strip following the oblique front line, d = offset in depth
  const banda = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, F(x0) + d], [x1, y0, F(x1) + d], [x1, y1, F(x1) + d], [x0, y1, F(x0) + d], mat, col);
  // strip following the oblique back line
  const atras = (x0, x1, y0, y1, d, mat, col) =>
    cuad([x0, y0, 9.9 + F(x0) + d], [x1, y0, 9.9 + F(x1) + d], [x1, y1, 9.9 + F(x1) + d], [x0, y1, 9.9 + F(x0) + d], mat, col);

  // ---------- raised brick base / retaining wall ----------
  caja(0, W, 0, B, 0.95, 9.9, 'ladrillo', LAD);
  banda(0, W, 0, B, 0.04, 'ladrillo', LAD);
  pano('izq', 0.04, 0.95, 0, B, 0, 'ladrillo', LAD);
  cuad([0, B, 0.04], [W, B, 0.94], [W, B, 1.0], [0, B, 1.0], 'concreto', GRIS);
  banda(0, W, B - 0.12, B + 0.04, 0.02, 'concreto', GRIS);
  banda(2.9, 3.25, 0, B, 0.015, 'concreto', 0x9a958a);

  // ---------- rear brick volume ----------
  caja(0, W, B, 7.15, ZT, 9.9, 'ladrillo', LAD2);
  atras(0, W, 0, 7.15, 0, 'ladrillo', LAD);
  pano('der', 9.9, 10.8, 0, 7.15, W, 'ladrillo', LAD2);
  const yR = x => 7.8 - 0.6 * x / W;
  cuad([0, 7.15, ZT], [W, 7.15, ZT], [W, yR(W), ZT], [0, yR(0), ZT], 'ladrillo', LAD2);
  cuad([0, 7.15, 9.9], [W, 7.15, 10.8], [W, yR(W), 10.8], [0, yR(0), 9.9], 'ladrillo', LAD);
  pano('izq', ZT, 9.9, 7.15, yR(0), 0, 'ladrillo', LAD);
  pano('der', ZT, 10.8, 7.1, yR(W), W, 'metal', 0x8b8982);
  // corrugated roof falling to the right
  cuad([0, yR(0), ZT - 0.1], [W, yR(W), ZT - 0.1], [W, yR(W), 10.84], [0, yR(0), 9.94], 'metal', ZINC);
  for (let i = 0; i < 24; i++) {
    const z = ZT + i * 0.24;
    cuad([0, yR(0) + 0.025, z], [W, yR(W) + 0.025, z], [W, yR(W) + 0.005, z + 0.1], [0, yR(0) + 0.005, z + 0.1], 'metal', 0x8b8880);
  }
  // back windows
  for (const [a, b] of [[1.0, 2.2], [3.9, 5.1]]) {
    for (const y of [3.1, 5.4]) {
      atras(a - 0.07, b + 0.07, y - 0.07, y + 1.07, 0.02, 'metal', OSC);
      atras(a, (a + b) / 2 - 0.03, y, y + 1, 0.04, 'vidrio', 0x4d575c);
      atras((a + b) / 2 + 0.03, b, y, y + 1, 0.04, 'vidrio', 0x4d575c);
    }
  }

  // ---------- front lower storey: stepped bays behind the oblique line ----------
  const ejes = [0, 1.0, 2.25, 3.4, 4.75, W];
  for (let i = 0; i < 5; i++) {
    const a = ejes[i], b = ejes[i + 1], p = F(b) + 0.2;
    caja(i === 0 ? 0.04 : a, i === 4 ? W - 0.05 : b, B, J, p, ZT, 'liso', 0x6b655d);
    if (i === 0) {
      ventana('frente', a + 0.08, b - 0.06, B + 0.1, J - 0.12, p, { vidrio: 0x3a3b3a, marco: BLANCO, nx: 1, ny: 2 });
      for (let k = 0; k < 8; k++) {
        const x = 0.1 + k * 0.115;
        banda(x, x + 0.035, B, J - 0.1, 0.05, 'metal', 0xdedbd2);
      }
      for (const y of [B + 0.15, B + 1.1, J - 0.2]) banda(0.06, 0.96, y, y + 0.05, 0.045, 'metal', 0xdedbd2);
    } else if (i === 4) {
      ventana('frente', a + 0.08, a + 0.72, B + 0.12, J - 0.12, p, { vidrio: 0x3f4240, marco: 0x77736b, nx: 3, ny: 6, grosor: 0.05 });
      banda(a + 0.74, b - 0.08, B + 0.05, J - 0.08, 0.07, 'metal', 0x9b978d);
      banda(a + 0.74, b - 0.08, B + 1.1, B + 1.16, 0.06, 'metal', 0x6f6b64);
    } else {
      ventana('frente', a + 0.07, b - 0.07, B + 0.12, J - 0.12, p, { vidrio: 0x3f4442, marco: 0x77736b, nx: 5, ny: 6, grosor: 0.05 });
    }
  }
  // white uprights
  for (const x of [0.02, 0.97, 2.21, 3.36, 4.7, W - 0.1])
    caja(x, x + 0.08, B, J, F(x + 0.08) + 0.01, F(x + 0.08) + 0.24, 'liso', 0xc9c5ba);
  banda(0, W, B, B + 0.12, 0.03, 'concreto', GRIS);

  // left side of the lower storey
  pano('izq', 0.03, ZT, B, J, 0, 'ladrillo', LAD);
  // right side: metal gate and sheets
  pano('der', 0.95, ZT, B, J, W - 0.03, 'metal', 0x8d8980);
  for (let k = 0; k < 17; k++) {
    const z = 1.0 + k * 0.15;
    pano('der', z, z + 0.035, B, J - 0.05, W - 0.005, 'metal', k % 6 === 0 ? 0xc9c5ba : 0x5d5751);
  }
  for (const y of [B + 0.15, B + 1.2, J - 0.2]) pano('der', 0.95, 3.45, y, y + 0.05, W - 0.01, 'metal', 0x5d5751);

  // ---------- terrace floor and parapets ----------
  cuad([0, J, 0.03], [W, J, 0.93], [W, J, ZT], [0, J, ZT], 'concreto', 0x77736b);
  banda(0, W, J - 0.1, J + 0.04, 0.005, 'concreto', 0x9d998f);
  banda(0, W, J, P, 0.02, 'liso', BLANCO);
  banda(0, W, J, P, 0.1, 'liso', 0xa9a59b);
  cuad([0, P, 0.02], [W, P, 0.92], [W, P, 1.0], [0, P, 0.1], 'liso', 0xbab6ac);
  for (const x of [1.25, 2.5, 5.05]) banda(x, x + 0.025, J + 0.04, P, 0.012, 'liso', 0x8b877e);
  banda(5.07, W, P, P + 0.18, 0.02, 'liso', BLANCO);
  caja(0, 0.08, J, P, 0.12, ZT, 'concreto', 0xa39e93);
  caja(W - 0.08, W, J, P + 0.18, 1.0, 3.5, 'liso', BLANCO);
  // thin rail over the parapet
  banda(0.05, 4.5, P + 0.3, P + 0.34, 0.06, 'metal', OSC);
  for (let k = 0; k < 9; k++) {
    const x = 0.25 + k * 0.5;
    banda(x, x + 0.025, P, P + 0.3, 0.06, 'metal', OSC);
  }

  // dark back wall of the terrace with door
  pano('frente', 0.05, W - 0.05, J, 7.1, ZT - 0.02, 'ladrillo', 0x5b4035);
  pano('frente', 1.2, 2.1, J, J + 2.05, ZT - 0.04, 'metal', 0x2c2927);
  ventana('frente', 3.0, 4.5, J + 0.9, J + 2.0, ZT - 0.03, { vidrio: 0x30363a, marco: OSC, nx: 2, ny: 1 });

  // cream corrugated sheet and teal downpipe on the right side
  caja(W - 0.1, W - 0.02, J, 7.15, 3.4, ZT, 'metal', 0xb9b08f);
  for (let k = 0; k < 6; k++) pano('der', 3.43 + k * 0.13, 3.48 + k * 0.13, J, 7.12, W - 0.005, 'metal', 0x958d70);
  pano('der', 4.24, 4.36, J - 0.3, 7.15, W - 0.001, 'metal', 0x5f8588);
  pano('der', 4.5, 4.75, B, 7.12, W - 0.001, 'concreto', 0x9a958a);
  pano('der', 7.6, 7.85, B, 7.12, W - 0.001, 'concreto', 0x9a958a);
  pano('der', 4.75, 10.75, J - 0.1, J + 0.1, W - 0.001, 'concreto', 0x9a958a);

  // ---------- terrace posts and roof ----------
  const zA = x => F(x) - 0.5;
  const yF = 7.1, yB = 7.3;
  for (const x of [0.08, 2.52, 4.44, W - 0.14])
    caja(x, x + 0.09, J, 7.14, F(x + 0.09) + 0.1, F(x + 0.09) + 0.19, 'metal', OSC);
  cuad([0, yF, zA(0)], [W, yF, zA(W)], [W, yB - 0.09, ZT], [0, yB - 0.09, ZT], 'metal', 0x37332f);
  cuad([0, yF + 0.09, zA(0)], [W, yF + 0.09, zA(W)], [W, yB, ZT], [0, yB, ZT], 'metal', ZINC);
  cuad([0, yF - 0.02, zA(0)], [W, yF - 0.02, zA(W)], [W, yF + 0.1, zA(W)], [0, yF + 0.1, zA(0)], 'metal', 0xaaa79f);
  for (const x of [0, W])
    cuad([x, yF - 0.02, zA(x)], [x, yB - 0.1, ZT], [x, yB + 0.01, ZT], [x, yF + 0.1, zA(x)], 'metal', 0x8e8a82);
  for (let k = 0; k < 26; k++) {
    const x = 0.06 + k * 0.237;
    cuad([x, yF + 0.115, zA(x)], [x + 0.09, yF + 0.095, zA(x + 0.09)], [x + 0.09, yB + 0.005, ZT], [x, yB + 0.025, ZT], 'metal', 0x8b8880);
  }
  // rafters under the roof
  for (const x of [0.1, 1.3, 2.54, 3.5, 4.46, 5.3, 6.08])
    cuad([x, yF - 0.1, zA(x) + 0.1], [x, yB - 0.2, ZT], [x, yB - 0.08, ZT], [x, yF + 0.01, zA(x) + 0.1], 'metal', 0x24211f);

  // ---------- handwritten banner ----------
  const bx0 = 2.4, bx1 = 5.4;
  const bTop = x => 5.52 + 0.12 * (x - bx0) / 3;
  const bBot = x => 4.12 + 0.16 * (x - bx0) / 3;
  const tela = (xa, xb, t0, t1, d, col) => {
    const q = (x, t) => [x, bBot(x) + (bTop(x) - bBot(x)) * t, F(x) + d];
    cuad(q(xa, t0), q(xb, t0), q(xb, t1), q(xa, t1), 'liso', col);
  };
  tela(bx0, bx1, 0, 1, -0.03, 0xdcdcd8);
  for (let r = 0; r < 9; r++) {
    const t = 0.09 + r * 0.095;
    let x = bx0 + 0.14, k = 0;
    while (x < bx1 - 0.3) {
      const w = 0.09 + ((r * 5 + k * 7) % 6) * 0.035;
      tela(x, Math.min(x + w, bx1 - 0.12), t, t + 0.036, -0.042, 0x62636a);
      x += w + 0.055;
      k++;
    }
  }

  // ---------- leaning salmon pipe with white cap ----------
  const p0 = [0.75, 4.3, F(0.75) - 0.02], p1 = [1.5, 6.95, F(1.5) - 0.46];
  cuad([p0[0] - 0.05, p0[1], p0[2]], [p0[0] + 0.05, p0[1], p0[2]], [p1[0] + 0.05, p1[1], p1[2]], [p1[0] - 0.05, p1[1], p1[2]], 'liso', 0xbd8468);
  cuad([p0[0], p0[1], p0[2] - 0.05], [p0[0], p0[1], p0[2] + 0.05], [p1[0], p1[1], p1[2] + 0.05], [p1[0], p1[1], p1[2] - 0.05], 'liso', 0xbd8468);
  caja(p1[0] - 0.1, p1[0] + 0.1, 6.9, 7.12, p1[2] - 0.1, p1[2] + 0.1, 'liso', 0xe0ddd5);
}
