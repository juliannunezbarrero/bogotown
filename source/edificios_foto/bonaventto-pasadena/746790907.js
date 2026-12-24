export const medidas = { ancho: 9.0, fondo: 17.4, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa0603f, LAD2 = 0x8a4f35, CON = 0x9b978a, GRIS = 0x8d959b, REJA = 0xa9b0b3;
  const BLANCO = 0xe6e3dc, OSC = 0x2b2a2b, VID = 0x39434a, BALD = 0xa34a3c, MURO = 0xb9b2a4;
  const W = 9, D = 17.4;

  // ---------- Patio floor (front yard) ----------
  caja(0, W, 0, 0.1, 0, 4.3, 'liso', BALD);
  for (let i = 1; i < 9; i++) pano('frente', i - 0.01, i + 0.01, 0, 0.1, -0.005, 'liso', 0x7d382e);
  for (let i = 1; i < 9; i++) techo(i - 0.012, i + 0.012, 0.1, 3.7, 0.106, 'liso', 0x7d382e);
  for (let k = 1; k < 8; k++) techo(0.15, 8.85, k * 0.46, k * 0.46 + 0.024, 0.108, 'liso', 0x7d382e);
  // concrete path to the entrance
  techo(4.45, 5.95, 0.1, 3.8, 0.112, 'concreto', 0xa8978a);

  // ---------- Main volumes ----------
  caja(0.02, W - 0.02, 0, 2.75, 4.25, D, 'ladrillo', LAD2);
  caja(0.02, W - 0.02, 2.75, 5.45, 4.0, D, 'ladrillo', LAD2);
  // side brick walls rising as fins
  caja(0, 0.4, 0, 5.85, 3.0, 4.9, 'ladrillo', LAD);
  caja(W - 0.4, W, 0, 5.85, 3.0, 4.9, 'ladrillo', LAD);
  caja(0, 0.42, 5.85, 5.9, 2.98, 4.92, 'concreto', 0x80786c);
  caja(W - 0.42, W, 5.85, 5.9, 2.98, 4.92, 'concreto', 0x80786c);

  // ---------- Balcony: slab and brick parapet ----------
  caja(0.4, 8.6, 2.5, 2.75, 3.02, 4.25, 'concreto', 0xb5afa2);
  caja(0.4, 8.6, 2.75, 3.95, 3.0, 3.2, 'ladrillo', LAD);
  pano('frente', 0.4, 8.6, 2.5, 2.75, 3.0, 'ladrillo', LAD);
  caja(0.4, 8.6, 3.95, 4.0, 2.98, 3.22, 'ladrillo', LAD2);

  // ---------- Roof: concrete fascia and slab ----------
  caja(0.4, 8.6, 4.95, 5.6, 3.3, 4.9, 'concreto', CON);
  caja(0.4, 8.6, 5.6, 5.66, 3.24, 4.9, 'concreto', 0x7d6a5b);
  techo(0.1, 8.9, 4.9, D - 0.1, 5.46, 'concreto', 0x8b877e);
  caja(0, 0.18, 5.4, 5.7, 4.9, D, 'ladrillo', LAD2);
  caja(W - 0.18, W, 5.4, 5.7, 4.9, D, 'ladrillo', LAD2);
  caja(0.18, W - 0.18, 5.4, 5.7, D - 0.18, D, 'ladrillo', LAD2);
  caja(3.6, 5.4, 5.45, 5.75, 10, 11.6, 'concreto', MURO);
  techo(3.7, 5.3, 10.1, 11.5, 5.76, 'vidrio', 0x6d8792);

  // ---------- Upper window strip ----------
  const zU = 3.92;
  caja(0.4, 8.6, 2.75, 4.95, zU, 4.05, 'metal', GRIS);
  const ux = px => 0.4 + (px - 70) * 0.0206;
  const estrechas = [[71, 83], [84, 96], [97, 109], [189, 202], [203, 216],
    [312, 324], [325, 338], [423, 436], [437, 451], [452, 467]];
  for (const [a, b] of estrechas)
    ventana('frente', ux(a), ux(b), 3.25, 4.88, zU, {vidrio: 0x5b666b, marco: GRIS, grosor: 0.04, saliente: 0.08});
  for (const [a, b] of [[110, 188], [339, 422]]) {
    const x0 = ux(a), x1 = ux(b);
    ventana('frente', x0, x1, 3.25, 4.88, zU, {vidrio: VID, marco: GRIS, grosor: 0.05, saliente: 0.08});
    // security grille
    for (let i = 1; i < 11; i++) {
      const x = x0 + (x1 - x0) * i / 11;
      pano('frente', x - 0.008, x + 0.008, 3.28, 4.85, zU - 0.05, 'metal', 0x8b9092);
    }
    for (let j = 1; j < 5; j++)
      pano('frente', x0 + 0.04, x1 - 0.04, 3.25 + j * 0.33, 3.264 + j * 0.33, zU - 0.052, 'metal', 0x8b9092);
  }
  // white balcony doors
  for (const [a, b] of [[217, 257], [269, 311]]) {
    const x0 = ux(a), x1 = ux(b);
    caja(x0, x1, 2.78, 4.9, zU - 0.07, zU, 'liso', BLANCO);
    ventana('frente', x0 + 0.13, x1 - 0.13, 3.3, 4.75, zU - 0.07, {vidrio: VID, marco: BLANCO, grosor: 0.04, saliente: 0.03});
    for (let i = 1; i < 4; i++) {
      const x = x0 + 0.13 + (x1 - x0 - 0.26) * i / 4;
      pano('frente', x - 0.008, x + 0.008, 3.34, 4.71, zU - 0.11, 'metal', 0x777c7e);
    }
    for (let j = 1; j < 4; j++)
      pano('frente', x0 + 0.17, x1 - 0.17, 3.3 + j * 0.36, 3.315 + j * 0.36, zU - 0.112, 'metal', 0x777c7e);
  }
  caja(ux(258), ux(268), 2.75, 4.95, zU - 0.1, zU, 'metal', 0x7f8990);

  // ---------- Ground floor ----------
  const zG = 3.8;
  caja(0.4, 0.65, 0.1, 2.5, zG, 4.25, 'ladrillo', LAD);
  caja(0.65, 4.2, 0.1, 0.5, zG, 4.25, 'concreto', 0x8f877b);
  caja(0.65, 4.2, 0.5, 2.5, 3.95, 4.25, 'metal', GRIS);
  caja(4.2, 4.5, 0.1, 2.5, zG - 0.05, 4.25, 'ladrillo', LAD);
  caja(8.45, 8.6, 0.1, 2.5, zG, 4.25, 'ladrillo', LAD);
  // big grey-framed window, two groups
  for (const [a, b, n] of [[0.68, 2.2, 4], [2.36, 4.17, 5]]) {
    rejilla(a, b, 0.55, 2.45, n, 1, (x0, x1) => {
      ventana('frente', x0, x1, 1.0, 2.45, 3.95, {vidrio: 0xa3aaa8, marco: GRIS, grosor: 0.05, saliente: 0.08, ny: 3});
      caja(x0 + 0.03, x1 - 0.03, 0.56, 0.96, 3.91, 3.95, 'metal', 0x9aa2a6);
    });
  }
  caja(2.2, 2.36, 0.5, 2.5, 3.86, 3.95, 'metal', GRIS);
  // entrance: step, dark door and side pane
  caja(4.5, 6.0, 0.1, 0.25, 3.7, 4.25, 'concreto', 0xb3aa9c);
  caja(4.55, 5.3, 0.25, 2.4, 4.17, 4.25, 'liso', 0x49302a);
  for (let j = 0; j < 3; j++) caja(4.65, 5.2, 0.4 + j * 0.66, 0.95 + j * 0.66, 4.14, 4.17, 'liso', 0x573a31);
  caja(5.13, 5.18, 1.2, 1.35, 4.1, 4.14, 'metal', 0xc0b48c);
  ventana('frente', 5.35, 5.95, 0.25, 2.4, 4.25, {vidrio: 0x2f363a, marco: 0x5a3b31, grosor: 0.06, ny: 3});
  caja(6.0, 6.2, 0.1, 2.5, 3.95, 4.25, 'ladrillo', LAD);
  // garage door
  caja(6.2, 8.45, 0.1, 2.45, 4.16, 4.25, 'metal', 0x3a2d2b);
  for (let i = 0; i <= 12; i++) {
    const x = 6.22 + i * 0.18;
    caja(x, x + 0.03, 0.12, 2.43, 4.13, 4.16, 'metal', 0x4b3a36);
  }
  // house number and wall lamps on the brick parapet
  aviso('frente', 4.86, 5.1, 2.62, 2.76, 2.98, '64', {fondo: 0x3f5f63, tinta: 0xffffff});
  caja(0.62, 0.86, 2.78, 2.92, 2.86, 3.0, 'metal', OSC);
  caja(8.2, 8.48, 2.78, 2.92, 2.86, 3.0, 'metal', OSC);

  // ---------- Front fence ----------
  const zf = 0.12;
  const poste = (x, w) => caja(x - w / 2, x + w / 2, 0, 2.38, zf - 0.06, zf + 0.06, 'metal', GRIS);
  for (const x of [0.06, 8.94]) poste(x, 0.12);
  poste(2.4, 0.16);
  poste(6.5, 0.16);
  // rails
  caja(0, W, 2.12, 2.2, zf - 0.03, zf + 0.03, 'metal', REJA);
  caja(0, W, 2.36, 2.43, zf - 0.04, zf + 0.04, 'metal', REJA);
  caja(0.1, W - 0.1, 0.1, 0.19, zf - 0.03, zf + 0.03, 'metal', REJA);
  // bars with outward-bent tips
  for (let i = 1; i < 60; i++) {
    const x = i * 0.15;
    caja(x - 0.014, x + 0.014, 0.15, 2.4, zf - 0.014, zf + 0.014, 'metal', REJA);
    cuad([x - 0.016, 2.38, zf], [x + 0.016, 2.38, zf], [x + 0.016, 2.6, zf - 0.22], [x - 0.016, 2.6, zf - 0.22], 'metal', 0xc3c8c8);
  }
  // pedestrian gate frame
  caja(5.08, 5.16, 0.14, 2.12, zf - 0.04, zf + 0.04, 'metal', GRIS);
  caja(6.32, 6.4, 0.14, 2.12, zf - 0.04, zf + 0.04, 'metal', GRIS);
  caja(5.08, 6.4, 2.02, 2.12, zf - 0.04, zf + 0.04, 'metal', GRIS);
  caja(5.08, 6.4, 0.19, 0.28, zf - 0.04, zf + 0.04, 'metal', GRIS);
  caja(6.24, 6.36, 1.15, 1.32, zf - 0.06, zf + 0.05, 'metal', 0xc5c9c9);
  caja(2.5, 2.57, 0.95, 1.1, zf - 0.06, zf + 0.05, 'metal', 0x5b6063);
  // garage sign on the fence
  caja(4.2, 4.48, 2.1, 2.44, zf - 0.07, zf - 0.02, 'liso', 0xd9d6bd);
  aviso('frente', 4.21, 4.47, 2.18, 2.43, zf - 0.08, 'E', {fondo: 0xe2dfc8, tinta: 0x222222});

  // ---------- Side fences over low brick walls ----------
  for (const x of [0.06, 8.94]) {
    caja(x - 0.06, x + 0.06, 0, 0.6, 0.18, 3.0, 'ladrillo', LAD);
    caja(x - 0.03, x + 0.03, 2.12, 2.2, 0.12, 3.02, 'metal', REJA);
    caja(x - 0.03, x + 0.03, 2.36, 2.42, 0.12, 3.02, 'metal', REJA);
    for (let k = 1; k < 19; k++) {
      const z = 0.15 + k * 0.15;
      caja(x - 0.013, x + 0.013, 0.58, 2.55, z - 0.013, z + 0.013, 'metal', REJA);
    }
  }

  // ---------- Party walls: concrete floor band ----------
  pano('izq', 4.9, D, 2.6, 2.8, 0.01, 'concreto', MURO);
  pano('der', 4.9, D, 2.6, 2.8, W - 0.01, 'concreto', MURO);

  // ---------- Back facade ----------
  caja(0.02, W - 0.02, 2.6, 2.8, D - 0.05, D, 'concreto', MURO);
  const zb = D - 0.08;
  for (const [a, b] of [[0.9, 2.9], [3.6, 5.4], [6.1, 8.1]])
    ventana('fondo', a, b, 3.6, 4.9, D - 0.07, {vidrio: VID, marco: GRIS, nx: 3});
  ventana('fondo', 0.9, 2.9, 1.0, 2.3, D - 0.07, {vidrio: VID, marco: GRIS, nx: 3});
  ventana('fondo', 5.6, 8.1, 0.1, 2.3, D - 0.07, {vidrio: VID, marco: GRIS, nx: 4});
  caja(3.8, 4.7, 0, 2.15, zb, D, 'metal', 0x7b8388);
}
