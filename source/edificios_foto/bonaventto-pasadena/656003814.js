export const medidas = { ancho: 21.3, fondo: 13.9, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654d, BR2 = 0x8a4d3b, RED = 0x8c4a3f, ST = 0xaaa184, JOINT = 0x7d765f;
  const FR = 0x5d554a, DK = 0x24221f, BLK = 0x1b1c1e, SOF = 0x8f7a69, ROOF = 0x7b7570;
  const L = 2.7, R = 16.65, D = 0.22, H = 10.35, HC = 10.05;
  const S = 3.95; // underside of the upper floors

  // ---------- main volumes ----------
  caja(L, 9.5, 0, HC, D, 13.7, 'ladrillo', BR);
  caja(0.1, L, 0, HC, 6.2, 13.7, 'ladrillo', BR);
  caja(9.5, R, S, HC, D, 10.7, 'ladrillo', BR);
  caja(9.5, R, 0, S, 4.5, 10.7, 'ladrillo', BR);
  caja(R, 21.1, 0, 9.2, 3.3, 10.7, 'ladrillo', BR);
  // ground floor: entrance hall and glazed bay
  caja(9.5, 12.1, 0, 1.5, 0, 4.5, 'ladrillo', BR);
  caja(9.5, 12.1, 1.5, S, 1.0, 4.5, 'ladrillo', BR);
  caja(12.1, 13.3, 0, S, 0.5, 4.5, 'ladrillo', BR);

  // ---------- front brick skin, leaving real window recesses ----------
  const rows = [[2.2, 3.8], [4.9, 6.5], [7.6, 9.2]];
  const W1 = [3.05, 6.6], W2 = [7.55, 9.5], W3 = [12.6, 16.3];
  const skin = (a, b, c, d) => caja(a, b, c, d, 0, D, 'ladrillo', BR);
  skin(L, 9.6, 0, 2.2);
  skin(L, 9.6, 3.8, 4.9);
  skin(L, 9.6, 6.5, 7.6);
  skin(L, 9.6, 9.2, H);
  for (const [y0, y1] of rows) {
    skin(L, W1[0], y0, y1);
    skin(W1[1], W2[0], y0, y1);
    skin(W2[1], 9.6, y0, y1);
  }
  skin(12.0, R, S, 4.9);
  skin(12.0, R, 6.5, 7.6);
  skin(12.0, R, 9.2, H);
  for (let k = 1; k < 3; k++) {
    skin(12.0, W3[0], rows[k][0], rows[k][1]);
    skin(W3[1], R, rows[k][0], rows[k][1]);
  }
  skin(9.6, 12.0, 9.8, H);

  // window with side lights, low transom and split lower pane
  const win = (w, y0, y1, glass, f0, f1) => {
    const a0 = w[0], a1 = w[1], len = a1 - a0, yt = y0 + (y1 - y0) * 0.23;
    ventana('frente', a0, a1, y0, y1, D, {vidrio: glass, marco: FR, grosor: 0.07, saliente: 0.06});
    caja(a0, a1, yt, yt + 0.07, D - 0.06, D, 'metal', FR);
    for (const f of [f0, f1]) {
      const x = a0 + len * f;
      caja(x - 0.03, x + 0.03, y0, y1, D - 0.055, D, 'metal', FR);
    }
    const m = (a0 + a1) / 2;
    caja(m - 0.025, m + 0.025, y0, yt, D - 0.055, D, 'metal', FR);
    // recess head, soldier course lintel and brick sill
    cuad([a0, y1 - 0.004, 0], [a1, y1 - 0.004, 0], [a1, y1 - 0.004, D], [a0, y1 - 0.004, D], 'liso', BR2);
    pano('frente', a0 - 0.05, a1 + 0.05, y1, y1 + 0.14, -0.008, 'ladrillo', BR2);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.17, y0, -0.04, D, 'ladrillo', BR2);
  };
  win(W1, 2.2, 3.8, 0x3b3833, 0.13, 0.87);
  win(W2, 2.2, 3.8, 0x46342d, 0.19, 0.81);
  win(W1, 4.9, 6.5, 0x7f8992, 0.14, 0.88);
  win(W2, 4.9, 6.5, 0xaab0b5, 0.19, 0.81);
  win(W3, 4.9, 6.5, 0xb4babb, 0.09, 0.91);
  win(W1, 7.6, 9.2, 0x2b3c58, 0.11, 0.89);
  win(W2, 7.6, 9.2, 0x33476a, 0.18, 0.82);
  win(W3, 7.6, 9.2, 0xa0a5a8, 0.1, 0.92);
  // fine security grid of the ground floor windows
  for (const w of [W1, W2]) {
    for (let k = 1; k < 6; k++) {
      const y = 2.6 + k * 0.19;
      pano('frente', w[0] + 0.07, w[1] - 0.07, y, y + 0.015, D - 0.045, 'metal', 0x857a69);
    }
  }

  // ---------- projecting stone panel ----------
  const Z = -0.2, sx0 = 9.6, sx1 = 12.0, wx0 = 10.1, wx1 = 11.42;
  const st = (a, b, c, d) => caja(a, b, c, d, Z, D, 'concreto', JOINT);
  st(sx0, wx0, S, 9.8);
  st(wx1, sx1, S, 9.8);
  st(wx0, wx1, S, 5.35);
  st(wx0, wx1, 6.6, 8.05);
  st(wx0, wx1, 9.3, 9.8);
  const tx = [sx0, wx0, 10.54, 10.98, wx1, sx1];
  const ty = [4.4, 5.35, 6.6, 7.3, 8.05, 9.3, 9.8];
  const tones = [0xaaa184, 0xb3aa8e, 0xa1997b, 0xaea07a, 0xa6a28c];
  for (let j = 0; j < ty.length - 1; j++) {
    for (let i = 0; i < 5; i++) {
      if ((j === 1 || j === 4) && i > 0 && i < 4) continue;
      pano('frente', tx[i] + 0.01, tx[i + 1] - 0.01, ty[j] + 0.01, ty[j + 1] - 0.01, Z - 0.012, 'concreto', tones[(i * 2 + j * 3) % 5]);
    }
  }
  // plain lower lip and side returns
  caja(sx0, sx1, S, 4.38, Z - 0.06, Z, 'concreto', 0xa89c78);
  pano('izq', Z, 0, S, 9.8, sx0 - 0.008, 'concreto', ST);
  pano('der', Z, 0, S, 9.8, sx1 + 0.008, 'concreto', ST);
  for (const [y0, y1, g] of [[5.35, 6.6, 0xb9bec2], [8.05, 9.3, 0x7d858c]]) {
    ventana('frente', wx0, wx1, y0, y1, D, {vidrio: g, marco: 0x4a4540, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    cuad([wx0, y1 - 0.004, Z], [wx1, y1 - 0.004, Z], [wx1, y1 - 0.004, D], [wx0, y1 - 0.004, D], 'concreto', JOINT);
    caja(wx0, wx1, y0, y0 + 0.03, Z - 0.02, D, 'concreto', ST);
  }
  // flower pot on the top sill
  caja(10.85, 11.07, 8.08, 8.27, -0.12, 0.08, 'liso', 0xb06a45);
  caja(10.72, 11.2, 8.27, 8.45, -0.14, 0.1, 'liso', 0x4f6b38);

  // ---------- soffits ----------
  const sof = (a, b, z0, z1, c) => cuad([a, S - 0.01, z0], [b, S - 0.01, z0], [b, S - 0.01, z1], [a, S - 0.01, z1], 'liso', c);
  sof(sx0, sx1, Z - 0.06, 1.0, 0x6f6a5c);
  sof(12.0, R, 0, 4.5, SOF);

  // ---------- entrance ----------
  caja(9.6, 9.75, 1.5, S, 0, 1.0, 'ladrillo', BR);
  caja(11.5, 12.1, 1.5, S, 0, 1.0, 'ladrillo', BR);
  ventana('frente', 9.75, 11.5, 1.5, 3.65, 1.0, {vidrio: 0x55605f, marco: 0x8d8b84, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  caja(9.75, 11.5, 3.65, S, 0.85, 1.0, 'metal', 0x77736a);
  caja(10.58, 10.62, 2.2, 2.9, 0.88, 1.0, 'metal', 0xc5c5c0);
  caja(11.17, 11.21, 2.2, 2.9, 0.88, 1.0, 'metal', 0xc5c5c0);
  // address plates and lamp
  pano('frente', 11.68, 11.95, 3.62, 3.75, -0.012, 'liso', 0x3f6d94);
  pano('frente', 11.68, 11.95, 3.38, 3.6, -0.012, 'liso', 0xe2e0d4);
  caja(12.05, 12.17, 4.0, 4.25, -0.2, 0, 'metal', BLK);

  // landing and stairs coming down to the right
  caja(9.6, 12.4, 0, 1.5, -1.3, 0, 'ladrillo', BR);
  techo(9.6, 12.4, -1.3, 0, 1.51, 'concreto', 0x9b8d80);
  for (let k = 0; k < 7; k++) {
    const x = 12.4 + k * 0.32, y = 1.5 - (k + 1) * 0.188;
    caja(x, x + 0.32, 0, y, -1.3, 0.5, 'ladrillo', BR);
    techo(x, x + 0.32, -1.3, 0.5, y + 0.006, 'concreto', 0x9b8d80);
  }
  for (const z of [-1.22, -0.1]) {
    cuad([12.3, 2.36, z], [14.6, 1.02, z], [14.6, 1.08, z], [12.3, 2.42, z], 'metal', BLK);
    caja(12.28, 12.33, 1.5, 2.42, z - 0.025, z + 0.025, 'metal', BLK);
    caja(13.42, 13.47, 0.7, 1.76, z - 0.025, z + 0.025, 'metal', BLK);
    caja(14.56, 14.61, 0.15, 1.08, z - 0.025, z + 0.025, 'metal', BLK);
  }
  baranda('frente', 9.65, 12.3, 1.5, -1.22, {alto: 0.92, color: BLK, cada: 0.3});

  // ---------- glazed bay and covered recess on the right ----------
  ventana('frente', 12.15, 13.28, 1.95, 3.92, 0.5, {vidrio: 0x69777d, marco: 0x4b4a47, grosor: 0.05, saliente: 0.05});
  ventana('der', 0.52, 1.6, 1.95, 3.92, 13.3, {vidrio: 0x69777d, marco: 0x4b4a47, grosor: 0.05, saliente: 0.05});
  caja(13.3, R, 0, 0.9, 1.7, 4.5, 'ladrillo', BR);
  techo(13.3, R, 1.7, 4.5, 0.91, 'concreto', 0x8d7e72);
  caja(13.3, 15.5, 0, 0.55, 1.1, 1.7, 'ladrillo', BR);
  techo(13.35, 15.45, 1.15, 1.7, 0.56, 'liso', 0x5c7040);
  ventana('frente', 13.6, 14.7, 2.3, 3.6, 4.5, {vidrio: 0x3a3d3e, marco: FR, nx: 3, ny: 1});
  caja(14.95, 15.85, 0.9, 3.1, 4.42, 4.5, 'metal', 0x3a322c);
  // corner pier and side opening with bars
  caja(15.5, R, 0, S, 0, 0.55, 'ladrillo', BR);
  caja(R - 0.25, R, 0, 1.95, 0.55, 3.3, 'ladrillo', BR);
  caja(R - 0.25, R, 3.55, S, 0.55, 3.3, 'ladrillo', BR);
  caja(R - 0.28, R, 1.95, 2.02, 0.55, 3.3, 'ladrillo', BR2);
  baranda('der', 0.55, 3.3, 2.0, R - 0.12, {alto: 1.05, color: BLK, cada: 0.16});

  // ---------- lettering ----------
  aviso('frente', 12.8, 14.35, 4.36, 4.64, -0.02, 'GAZANIA', {fondo: 0xa0614b, tinta: 0x33343a});
  aviso('frente', 12.85, 14.3, 4.16, 4.32, -0.02, 'CRA 48 Nº 102 A 50', {fondo: 0xa0614b, tinta: 0x33343a});

  // ---------- semi-basement vents ----------
  for (let k = 0; k < 7; k++) {
    const x = 3.05 + k * 0.62;
    pano('frente', x, x + 0.16, 0.65, 1.3, -0.008, 'liso', DK);
  }
  caja(7.65, 8.35, 0.6, 1.25, -0.03, 0, 'ladrillo', BR2);
  pano('frente', 7.8, 8.2, 0.6, 1.1, -0.04, 'liso', DK);

  // ---------- right wing, set back ----------
  const wingF = [[1.95, 3.3, 0x59605f], [4.9, 6.15, 0xaab0b1], [7.45, 8.65, 0x858c8f]];
  for (const [y0, y1, g] of wingF) {
    ventana('frente', 17.3, 20.5, y0, y1, 3.3, {vidrio: g, marco: FR, nx: 4, ny: 1});
    caja(17.25, 20.55, y0 - 0.15, y0, 3.23, 3.3, 'ladrillo', BR2);
    pano('frente', 17.25, 20.55, y1, y1 + 0.14, 3.285, 'ladrillo', BR2);
  }
  baranda('frente', 17.3, 20.5, 1.95, 3.24, {alto: 1.3, color: BLK, cada: 0.18});
  for (let k = 0; k < 3; k++) pano('frente', 19.4 + k * 0.4, 19.55 + k * 0.4, 0.55, 1.2, 3.29, 'liso', DK);

  // ---------- left side ----------
  for (const [y0, y1] of rows) {
    for (const [z0, z1] of [[1.0, 2.5], [3.6, 5.2]]) {
      ventana('izq', z0, z1, y0, y1, L, {vidrio: 0x59646e, marco: FR, nx: 2, ny: 1});
      caja(L - 0.05, L, y0 - 0.15, y0, z0 - 0.05, z1 + 0.05, 'ladrillo', BR2);
    }
    ventana('frente', 0.7, 2.1, y0, y1, 6.2, {vidrio: 0x5d6870, marco: FR, nx: 2, ny: 1});
    for (const [z0, z1] of [[7.1, 9.1], [10.6, 12.6]]) {
      ventana('izq', z0, z1, y0, y1, 0.1, {vidrio: 0x59646e, marco: FR, nx: 3, ny: 1});
      caja(0.05, 0.1, y0 - 0.15, y0, z0 - 0.05, z1 + 0.05, 'ladrillo', BR2);
    }
  }

  // ---------- back ----------
  for (const [y0, y1] of rows) {
    for (const [a, b] of [[0.9, 3.0], [3.9, 5.6], [6.5, 8.7]]) {
      ventana('fondo', a, b, y0, y1, 13.7, {vidrio: 0x5b666c, marco: FR, nx: 3, ny: 1});
      caja(a - 0.05, b + 0.05, y0 - 0.15, y0, 13.7, 13.75, 'ladrillo', BR2);
    }
    for (const [a, b] of [[10.4, 12.2], [13.6, 15.7], [17.6, 20.0]]) {
      const t = a > 17 ? Math.min(y1, 8.7) : y1;
      ventana('fondo', a, b, y0, t, 10.7, {vidrio: 0x5b666c, marco: FR, nx: 3, ny: 1});
      caja(a - 0.05, b + 0.05, y0 - 0.15, y0, 10.7, 10.75, 'ladrillo', BR2);
    }
  }

  // ---------- roofs and parapets ----------
  techo(L, 9.5, D, 13.7, HC + 0.01, 'concreto', ROOF);
  techo(0.1, L, 6.2, 13.7, HC + 0.01, 'concreto', ROOF);
  techo(9.5, R, D, 10.7, HC + 0.01, 'concreto', ROOF);
  techo(R, 21.1, 3.3, 10.7, 9.21, 'concreto', ROOF);
  const par = (a, b, c, d, y0, y1) => {
    caja(a, b, y0, y1, c, d, 'ladrillo', BR);
    techo(a, b, c, d, y1 + 0.006, 'ladrillo', BR2);
  };
  par(L, L + 0.2, D, 6.2, HC, H);
  par(0.1, L + 0.2, 6.2, 6.4, HC, H);
  par(0.1, 0.3, 6.4, 13.7, HC, H);
  par(0.3, 9.5, 13.5, 13.7, HC, H);
  par(9.3, 9.5, 10.7, 13.5, HC, H);
  par(9.3, R, 10.5, 10.7, HC, H);
  par(R - 0.2, R, D, 10.5, HC, H);
  par(R, 21.1, 3.3, 3.5, 9.2, 9.5);
  par(20.9, 21.1, 3.5, 10.7, 9.2, 9.5);
  par(R, 20.9, 10.5, 10.7, 9.2, 9.5);
  // soldier-course copings on the street side
  caja(L, R, H - 0.14, H + 0.01, -0.04, D, 'ladrillo', BR2);
  caja(R, 21.1, 9.36, 9.51, 3.26, 3.5, 'ladrillo', BR2);

  // set-back red rooftop volume and stair / tank tower
  caja(3.6, 15.9, HC, 11.8, 5.2, 10.0, 'ladrillo', RED);
  techo(3.6, 15.9, 5.2, 10.0, 11.81, 'concreto', ROOF);
  ventana('frente', 14.6, 15.4, 10.75, 11.45, 5.2, {vidrio: 0x4b5359, marco: FR});
  ventana('fondo', 11.0, 13.0, 10.6, 11.5, 10.0, {vidrio: 0x4b5359, marco: FR, nx: 2, ny: 1});
  caja(4.6, 6.9, HC, 13.1, 6.4, 9.0, 'ladrillo', RED);
  caja(4.55, 6.95, 13.05, 13.2, 6.35, 9.05, 'concreto', 0x77483d);
}
