export const medidas = { ancho: 16.0, fondo: 30.3, alto: 19.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xb4b6ba, LADO = 0x9d9d9c, JUNTA = 0x7d7f83, SPAN = 0x949aa3;
  const LILA = 0x8d96b0, AZUL = 0x1d4db4, TEAL = 0x1e5c68, GRISF = 0x596069;
  const ALU = 0xc3c7ca, TUBO = 0x9a9ea3, LOSA = 0xa8a498, OSC = 0x25282c;
  const W = 12.2, ZF = 0.2, ZV = 0.7, ZB = 29.9;
  const YT = 1.5, YS = 4.1, Y0 = 4.6, H = 2.75, YR = 16.0, YP = 16.5;
  const A = 1.6, B = 10.45, L = B - A;

  // ---------- Main volumes ----------
  caja(0, W, 0, YT, -0.15, ZB, 'liso', LILA);
  techo(0, W, -0.15, 4.2, YT + 0.01, 'concreto', LOSA);
  caja(0, 9.25, YT, YS, 1.3, ZB, 'liso', LILA);
  caja(9.25, W, YT, YS, 4.2, ZB, 'liso', LILA);
  caja(0, W, YS, YR, ZV, ZB, 'liso', LADO);
  techo(0.2, W - 0.2, ZV, ZB - 0.2, YR + 0.01, 'concreto', 0x8c8a85);

  // Panelled frame projecting around the glazed field
  caja(0, A, YS, YP, ZF, ZV, 'liso', PANEL);
  caja(B, W, YS, YP, ZF, ZV, 'liso', PANEL);
  caja(A, B, YS, Y0, ZF, ZV, 'liso', PANEL);
  const yTop = Y0 + 4 * H;
  caja(A, B, yTop, YP, ZF, ZV, 'liso', PANEL);
  cuad([A, yTop, ZF], [B, yTop, ZF], [B, yTop, ZV], [A, yTop, ZV], 'liso', SPAN);
  cuad([0, YS, ZF], [W, YS, ZF], [W, YS, 4.2], [0, YS, 4.2], 'liso', 0xc9c8c6);

  // Parapets
  caja(0, 0.2, YR, YP, ZV, ZB, 'liso', LADO);
  caja(W - 0.2, W, YR, YP, ZV, 19.2, 'liso', LADO);
  caja(0.2, 3, YR, YP, ZB - 0.2, ZB, 'liso', LADO);

  // Panel joints on front and side walls
  for (let i = 0; i < 7; i++) {
    const y = 5.75 + i * 1.6;
    pano('frente', 0, A, y, y + 0.03, ZF - 0.01, 'liso', JUNTA);
    pano('frente', B, W, y, y + 0.03, ZF - 0.01, 'liso', JUNTA);
    pano('der', ZF, 18.9, y, y + 0.05, W + 0.01, 'liso', 0x6d6e70);
    pano('izq', ZF, ZB, y, y + 0.05, -0.01, 'liso', 0x6d6e70);
  }
  for (let i = 0; i < 5; i++) {
    const x = A + L * i / 4;
    pano('frente', x - 0.012, x + 0.012, yTop, YP, ZF - 0.01, 'liso', JUNTA);
    pano('frente', x - 0.012, x + 0.012, YS, Y0, ZF - 0.01, 'liso', JUNTA);
  }
  pano('frente', 0, W, YP - 0.06, YP, ZF - 0.012, 'metal', 0x8f9296);
  for (let i = 1; i < 5; i++) {
    const z = ZF + i * 3.7;
    pano('der', z, z + 0.025, YS, YP, W + 0.012, 'liso', 0x858687);
  }

  // ---------- Four upper storeys: windows and staggered fins ----------
  const cortes = [0, 0.17, 0.33, 0.49, 0.65, 0.815, 1];
  const tonos = [
    [0x9da29f, 0xa7aaa3, 0xaaaca4, 0x9b9f9b, 0x92999b, 0x858f98],
    [0x737e84, 0x56636a, 0x626e75, 0x7d898e, 0x69767c, 0x79848a],
    [0xa3a7a2, 0xa0a49f, 0xa9aba4, 0x76838a, 0x6a777e, 0x87918f],
    [0x7f8b91, 0x84918f, 0x7b878c, 0x8f979a, 0x727d83, 0x9da2a5]
  ];
  for (let f = 0; f < 4; f++) {
    const y = Y0 + f * H, yw0 = y + 0.03, yw1 = y + 2.33, ym = y + 0.83;
    // spandrel at every floor
    caja(A, B, y + 2.35, y + H, 0.48, ZV, 'liso', SPAN);
    cuad([A, y + 2.35, 0.48], [B, y + 2.35, 0.48], [B, y + 2.35, ZV], [A, y + 2.35, ZV], 'liso', SPAN);
    for (let c = 0; c < 6; c++) {
      const x0 = A + L * cortes[c] + 0.03, x1 = A + L * cortes[c + 1] - 0.03;
      const v = tonos[f][c];
      const doble = c === 0 || c === 1 || c === 4 || c === 5;
      ventana('frente', x0, x1, ym, yw1, ZV, {vidrio: v, marco: ALU, grosor: 0.05, saliente: 0.06, nx: doble ? 2 : 1, ny: 1});
      ventana('frente', x0, x1, yw0, ym, ZV, {vidrio: v, marco: ALU, grosor: 0.05, saliente: 0.05, nx: f % 2 ? 2 : 1, ny: 1});
    }
    // structural dividers of the four bays
    [0.17, 0.49, 0.815].forEach(function (t) {
      const x = A + L * t;
      caja(x - 0.05, x + 0.05, y, y + 2.35, 0.54, ZV, 'metal', 0x858b93);
    });
    // fins alternate from storey to storey
    const pos = f % 2 === 0 ? [0.17, 0.33, 0.49, 0.65, 0.815] : [0.085, 0.24, 0.40, 0.565, 0.735, 0.91];
    const col = f % 2 === 0 ? [AZUL, TEAL, AZUL, AZUL, GRISF] : [AZUL, TEAL, AZUL, AZUL, TEAL, GRISF];
    for (let k = 0; k < pos.length; k++) {
      const x = A + L * pos[k];
      const zf = col[k] === GRISF ? 0.36 : 0.17;
      caja(x - 0.03, x + 0.03, y + 0.01, y + 2.45, zf, ZV, 'liso', col[k]);
    }
  }

  // ---------- Ground floor ----------
  const G = 1.3;
  ventana('frente', 0.7, 3.2, YT + 0.12, YS - 0.15, G, {vidrio: 0x4c5659, marco: ALU, nx: 3, ny: 1});
  ventana('frente', 3.2, 5.65, YT + 0.12, YS - 0.15, G, {vidrio: 0x414b4f, marco: ALU, nx: 2, ny: 1});
  caja(5.7, 6.2, YT, YS, 0.95, G, 'liso', LILA);
  // shuttered shopfront
  for (let i = 0; i < 3; i++) {
    const x0 = 6.25 + i * 0.9;
    ventana('frente', x0, x0 + 0.9, YT + 0.3, YS - 0.1, G, {vidrio: 0x8e9896, marco: ALU, grosor: 0.05});
    for (let j = 0; j < 9; j++) {
      const y = YT + 0.5 + j * 0.21;
      pano('frente', x0 + 0.06, x0 + 0.84, y, y + 0.035, G - 0.035, 'metal', 0xb4b9b7);
    }
  }
  caja(9.0, 9.25, YT, YS, 0.85, G, 'liso', LILA);
  // recessed entrance
  ventana('frente', 9.45, 11.6, YT + 0.02, YS - 0.35, 4.2, {vidrio: 0x30383b, marco: OSC, nx: 4, ny: 2});
  pano('frente', 9.3, 12.1, YS - 0.33, YS - 0.02, 4.18, 'liso', 0x5b606c);
  caja(11.6, 11.95, YT, YS, 0.5, 0.95, 'liso', LILA);
  aviso('frente', 11.68, 11.87, 3.0, 3.25, 0.485, '10-29', {fondo: 0xd8d8d4, tinta: 0x333333});
  // low wall at the open side of the entrance
  caja(12.0, W, YT, YT + 0.45, 0.95, 4.2, 'liso', LILA);

  // ---------- Ramp and retaining wall ----------
  const ZR = -1.35, XR = 10.0, YL = 0.25;
  const yr = function (x) { return x >= XR ? YT : YL + (YT - YL) * x / XR; };
  caja(XR, W, 0, YT, ZR, -0.15, 'liso', LILA);
  techo(XR, W, ZR, -0.15, YT + 0.01, 'concreto', LOSA);
  cuad([0, 0, ZR], [XR, 0, ZR], [XR, YT, ZR], [0, YL, ZR], 'liso', LILA);
  cuad([0, YL, ZR], [XR, YT, ZR], [XR, YT, -0.15], [0, YL, -0.15], 'concreto', LOSA);
  cuad([0, 0, ZR], [0, YL, ZR], [0, YL, -0.15], [0, 0, -0.15], 'liso', LILA);
  // pale coping following the slope
  cuad([0, YL - 0.1, ZR - 0.01], [XR, YT - 0.1, ZR - 0.01], [XR, YT, ZR - 0.01], [0, YL, ZR - 0.01], 'concreto', 0xaaa798);
  pano('frente', XR, W, YT - 0.1, YT, ZR - 0.01, 'concreto', 0xaaa798);

  // tubular railing on the ramp
  const zr = ZR + 0.08;
  for (let i = 0; i <= 6; i++) {
    const x = i === 6 ? W - 0.08 : 0.05 + i * 1.99;
    const y = yr(x);
    caja(x - 0.03, x + 0.03, y - 0.04, y + 0.98, zr - 0.03, zr + 0.03, 'metal', TUBO);
  }
  [0.25, 0.48, 0.71, 0.95].forEach(function (h, k) {
    const g = k === 3 ? 0.06 : 0.035;
    cuad([0.05, yr(0.05) + h, zr], [XR, YT + h, zr], [XR, YT + h + g, zr], [0.05, yr(0.05) + h + g, zr], 'metal', TUBO);
    cuad([0.05, yr(0.05) + h + g, zr - 0.03], [XR, YT + h + g, zr - 0.03], [XR, YT + h + g, zr + 0.03], [0.05, yr(0.05) + h + g, zr + 0.03], 'metal', TUBO);
    caja(XR, W - 0.05, YT + h, YT + h + g, zr - 0.02, zr + 0.02, 'metal', TUBO);
    // terrace railing behind
    caja(0.05, 9.0, YT + h, YT + h + g, -0.1, -0.06, 'metal', TUBO);
    // right-hand return
    caja(W - 0.1, W - 0.06, YT + h, YT + h + g, zr, 0.95, 'metal', TUBO);
  });
  for (let i = 0; i <= 5; i++) {
    const x = 0.08 + i * 1.77;
    caja(x - 0.03, x + 0.03, YT, YT + 0.98, -0.11, -0.05, 'metal', TUBO);
  }
  caja(W - 0.11, W - 0.05, YT, YT + 0.98, 0.89, 0.95, 'metal', TUBO);
  // name board facing right, at the end of the wall
  caja(W - 0.05, W - 0.02, YT - 0.1, YT + 0.75, -1.2, 0.3, 'liso', 0xd9dcd6);
  aviso('der', -1.17, 0.27, YT + 0.05, YT + 0.72, W - 0.01, 'CENTRO DE PROFESIONALES', {fondo: 0xdfe2dc, tinta: 0x2d3d3a});

  // ---------- Rear wing ----------
  const XW = 15.9, ZW = 18.9;
  caja(W, XW, 0, YR, ZW, ZB, 'liso', LADO);
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 2.1 : Y0 + (f - 1) * H + 0.6;
    ventana('frente', 12.7, 15.4, y, y + 1.5, ZW, {vidrio: 0x5f6c73, marco: ALU, nx: 3, ny: 1});
    pano('frente', W, XW, y + 1.85, y + 1.9, ZW - 0.01, 'liso', JUNTA);
    pano('der', ZW, ZB, y + 1.85, y + 1.9, XW + 0.01, 'liso', JUNTA);
    for (let k = 0; k < 3; k++) {
      const z = 19.7 + k * 3.4;
      ventana('der', z, z + 2.5, y, y + 1.5, XW, {vidrio: 0x5f6c73, marco: ALU, nx: 2, ny: 1});
    }
  }

  // ---------- Set-back rooftop storey ----------
  const PZ = 19.2, PT = 18.8;
  caja(3, XW, YR, PT, PZ, ZB - 0.1, 'liso', 0xa3a4a3);
  caja(2.9, XW + 0.05, PT, PT + 0.15, PZ - 0.1, ZB, 'liso', 0x8f908f);
  techo(3, XW, PZ, ZB - 0.1, PT + 0.16, 'concreto', 0x8c8a85);
  ventana('frente', 3.6, 8.8, YR + 0.9, PT - 0.35, PZ, {vidrio: 0x68757b, marco: ALU, nx: 5, ny: 1});
  ventana('frente', 9.4, 15.4, YR + 0.9, PT - 0.35, PZ, {vidrio: 0x68757b, marco: ALU, nx: 6, ny: 1});
  ventana('der', 19.8, 29.2, YR + 0.9, PT - 0.35, XW, {vidrio: 0x68757b, marco: ALU, nx: 8, ny: 1});
  // stair / machine room
  caja(7.8, 10.8, YR, 18.2, 9.5, 13, 'liso', 0xa9a8a3);
  techo(7.8, 10.8, 9.5, 13, 18.21, 'concreto', 0x8c8a85);
  ventana('der', 10.7, 11.7, 17.1, 17.7, 10.8, {vidrio: 0x4d585d, marco: ALU});
  // roof railings
  baranda('frente', 10.5, 12.1, YP, 0.4, {alto: 0.45, color: TUBO, cada: 0.8});
  baranda('der', 0.4, 3.4, YP, 12.1, {alto: 0.45, color: TUBO, cada: 1.0});
  baranda('der', 14.5, 19.1, YP, 12.1, {alto: 0.8, color: TUBO, cada: 0.5});

  // ---------- Rear facade (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 2.0 : Y0 + (f - 1) * H + 0.55;
    rejilla(0.6, 15.4, y, y + 1.6, 5, 1, function (a0, a1, b0, b1) {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: 0x66737a, marco: ALU, nx: 3, ny: 1});
    }, {margenX: 0.35, margenY: 0});
    pano('fondo', 0, XW, y + 1.9, y + 1.95, ZB + 0.01, 'liso', JUNTA);
  }
}
