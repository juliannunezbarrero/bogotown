export const medidas = { ancho: 17.9, fondo: 22.6, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.9, ZB = 22.4, ZF = 1.0, ZV = 1.13, ZG = 1.35;
  const blanco = 0xe4e5e8, blancoLat = 0xd3d3d0, soffit = 0xc3c4c6;
  const marco = 0x3b322b, negro = 0x26262a, ladr = 0xa9694a, cap = 0x9a968e;
  const acero = 0x8d9094, oscuro = 0x23292f;

  // ---------- Main volumes ----------
  caja(0, 7.0, 0, 3.0, ZG, ZB, 'liso', blanco);
  caja(9.1, W, 0, 3.0, ZG, ZB, 'liso', blanco);
  caja(7.0, 9.1, 0, 3.0, 2.3, ZB, 'liso', blanco);
  caja(0, W, 3.0, 14.2, ZV, ZB, 'liso', blancoLat);

  // White horizontal bands, standing proud of the ribbon windows
  const bandas = [[3.0, 4.45], [5.83, 7.1], [8.48, 9.75], [11.13, 12.4], [13.78, 15.0]];
  for (const b of bandas) caja(0, W, b[0], b[1], ZF, ZV + 0.05, 'liso', blanco);
  caja(0, 0.1, 3.0, 15.0, ZF, ZV + 0.05, 'liso', blanco);
  caja(W - 0.1, W, 3.0, 15.0, ZF, ZV + 0.05, 'liso', blanco);

  // Soffits of the overhang and of the entrance recess
  cuad([0, 2.99, ZF], [W, 2.99, ZF], [W, 2.99, ZG], [0, 2.99, ZG], 'liso', soffit);
  cuad([7.0, 2.985, ZG], [9.1, 2.985, ZG], [9.1, 2.985, 2.3], [7.0, 2.985, 2.3], 'liso', soffit);

  // ---------- Ribbon windows, floors 2 to 5 ----------
  const ejes = [0.1, 1.1, 2.27, 3.5, 3.93, 4.93, 5.95, 6.4, 7.56, 8.74, 9.15, 9.47,
    10.06, 11.18, 12.26, 12.67, 13.65, 14.63, 14.99, 15.94, 16.92, 17.8];
  const tonos = [0x444c53, 0x6d7478, 0x555f69, 0x7f8587, 0x4a545e];
  const patron = [
    [1, 3, 3, 3, 3, 3, 0, 0, 3, 3, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0],
    [2, 2, 2, 4, 2, 2, 2, 2, 2, 2, 0, 1, 4, 4, 1, 1, 0, 0, 3, 3, 0],
    [1, 3, 3, 1, 3, 3, 0, 4, 4, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 4, 0],
    [1, 3, 3, 0, 4, 4, 0, 1, 1, 1, 0, 2, 2, 2, 0, 0, 1, 0, 2, 4, 0]
  ];
  const pilares = [3.5, 5.95, 9.15, 12.67, 14.99];
  for (let f = 0; f < 4; f++) {
    const y0 = 4.45 + 2.65 * f, y1 = y0 + 1.38;
    for (let i = 0; i < ejes.length - 1; i++) {
      const v = i === 10 ? oscuro : tonos[patron[f][i]];
      ventana('frente', ejes[i], ejes[i + 1], y0, y1, ZV, {vidrio: v, marco: marco, grosor: 0.035, saliente: 0.05});
    }
    for (const x of pilares) caja(x - 0.05, x + 0.05, y0, y1, ZF + 0.03, ZV + 0.02, 'metal', marco);
    // slim dark sill and head profiles
    caja(0.1, W - 0.1, y0, y0 + 0.04, ZF - 0.02, ZV + 0.02, 'metal', marco);
    caja(0.1, W - 0.1, y1 - 0.04, y1, ZF - 0.01, ZV + 0.02, 'metal', marco);
  }

  // ---------- Ground floor windows ----------
  const bajo = [
    {e: [0.6, 1.1, 2.25, 3.35], mate: true},
    {e: [3.75, 3.97, 5.33, 6.47, 6.95], mate: true},
    {e: [9.3, 9.75, 10.9, 12.3, 12.65, 13.5, 14.5], mate: false},
    {e: [14.9, 15.7, 16.55, 17.4], mate: false}
  ];
  for (const g of bajo) {
    const n = g.e.length - 1;
    for (let i = 0; i < n; i++) {
      if (g.mate) {
        ventana('frente', g.e[i], g.e[i + 1], 1.6, 2.27, ZG, {vidrio: 0x71869b, marco: marco, grosor: 0.035, saliente: 0.05});
        ventana('frente', g.e[i], g.e[i + 1], 2.27, 2.95, ZG, {vidrio: 0x2c3230, marco: marco, grosor: 0.035, saliente: 0.05});
      } else {
        ventana('frente', g.e[i], g.e[i + 1], 1.6, 2.95, ZG, {vidrio: i % 2 ? 0x4a4b45 : 0x3a3c3a, marco: marco, grosor: 0.04, saliente: 0.05});
      }
    }
    caja(g.e[0] - 0.04, g.e[n] + 0.04, 1.55, 1.61, ZG - 0.08, ZG + 0.02, 'metal', marco);
  }

  // Brick garden plinth with concrete coping
  for (const t of [[0, 6.7], [9.4, W]]) {
    caja(t[0], t[1], 0, 0.8, ZF, ZG + 0.02, 'ladrillo', ladr);
    caja(t[0], t[1], 0.8, 0.88, ZF - 0.03, ZG + 0.02, 'concreto', cap);
  }
  for (const x of [1.6, 4.2, 11.2, 13.2, 15.8]) {
    pano('frente', x, x + 0.6, 0.3, 0.58, ZF - 0.01, 'metal', 0x2b2725);
    for (let k = 1; k < 5; k++) caja(x + k * 0.12 - 0.01, x + k * 0.12 + 0.01, 0.3, 0.58, ZF - 0.03, ZF, 'metal', 0x57504a);
  }

  // ---------- Entrance: steps, landing, handrails, door ----------
  caja(7.0, 9.1, 0, 0.9, 0.4, 2.32, 'concreto', 0xb5aa9b);
  for (let i = 0; i < 5; i++) {
    const z = 0.4 - 0.3 * (i + 1), h = 0.75 - 0.15 * i;
    caja(7.0, 9.1, 0, h, z, z + 0.32, 'concreto', i % 2 ? 0xb9ae9f : 0xb0a596);
    caja(7.0, 9.1, h - 0.03, h + 0.005, z - 0.02, z + 0.02, 'liso', 0x77706a);
  }
  for (const x of [6.7, 9.1]) {
    caja(x, x + 0.3, 0, 0.84, -1.1, ZG + 0.01, 'ladrillo', ladr);
    caja(x, x + 0.3, 0.84, 0.9, -1.13, ZG + 0.01, 'concreto', cap);
    baranda('izq', -1.0, 1.25, 0.9, x + 0.15, {alto: 0.85, color: acero, cada: 0.55});
  }
  ventana('frente', 7.05, 8.85, 0.9, 2.93, 2.3, {vidrio: 0x1c1f20, marco: 0x2e2622, grosor: 0.08, saliente: 0.06, nx: 3, ny: 1});
  caja(8.36, 8.39, 1.6, 2.2, 2.18, 2.26, 'metal', acero);
  pano('frente', 8.42, 8.76, 2.72, 2.84, 2.22, 'liso', 0xd8a9ad);
  pano('frente', 9.12, 9.25, 2.52, 2.72, ZG - 0.015, 'liso', 0xd6c23c);
  pano('frente', 9.12, 9.25, 2.22, 2.48, ZG - 0.015, 'liso', 0xc9d6e2);
  caja(9.12, 9.24, 2.8, 2.9, ZG - 0.16, ZG + 0.01, 'liso', 0xd9d9d6);

  // ---------- Entrance canopy with the slanted left end ----------
  const c0 = 2.96, c1 = 3.7, c2 = 3.76;
  caja(6.6, 10.1, c0, c1, 0, ZF + 0.02, 'liso', blanco);
  cuad([6.2, c0, ZF], [6.6, c0, 0], [6.6, c1, 0], [6.2, c1, ZF], 'liso', 0xeeeef0);
  caja(6.6, 10.1, c1, c2, -0.04, ZF + 0.02, 'metal', negro);
  cuad([6.2, c1, ZF], [6.6, c1, -0.04], [6.6, c2, -0.04], [6.2, c2, ZF], 'metal', negro);
  cuad([6.2, c2, ZF], [6.6, c2, -0.04], [6.6, c2, 0.5], [6.6, c2, ZF], 'metal', negro);
  cuad([6.6, c0 - 0.005, 0], [10.1, c0 - 0.005, 0], [10.1, c0 - 0.005, ZG], [6.6, c0 - 0.005, ZG], 'liso', soffit);
  cuad([6.2, c0 - 0.005, ZF], [6.6, c0 - 0.005, 0], [6.6, c0 - 0.005, 0.5], [6.6, c0 - 0.005, ZF], 'liso', soffit);

  // Metal number 118-96
  const yA = 3.2, yM = 3.36, yT = 3.53, g = 0.028;
  const sv = (x, a, b) => caja(x, x + g, a, b, -0.05, 0.01, 'metal', negro);
  const sh = (x0, x1, y) => caja(x0, x1, y - g / 2, y + g / 2, -0.05, 0.01, 'metal', negro);
  sv(7.72, yA, yT);
  sv(7.89, yA, yT);
  sv(8.05, yA, yT); sv(8.22, yA, yT);
  sh(8.05, 8.248, yA); sh(8.05, 8.248, yM); sh(8.05, 8.248, yT);
  sh(8.3, 8.37, yM);
  sv(8.43, yM, yT); sv(8.6, yA, yT);
  sh(8.43, 8.628, yA); sh(8.43, 8.628, yM); sh(8.43, 8.628, yT);
  sv(8.79, yA, yT); sv(8.96, yA, yM);
  sh(8.79, 8.988, yA); sh(8.79, 8.988, yM); sh(8.79, 8.988, yT);
  aviso('frente', 8.34, 8.64, 3.04, 3.14, -0.02, '118-96', {fondo: 0x1f6b57, tinta: 0xffffff});

  // Small wrought ornament on the canopy
  caja(7.86, 7.89, c2, 3.93, 0.05, 0.08, 'metal', negro);
  caja(7.78, 7.97, 3.86, 3.89, 0.05, 0.08, 'metal', negro);
  caja(7.78, 7.81, 3.86, 3.95, 0.05, 0.08, 'metal', negro);
  caja(7.94, 7.97, 3.86, 3.95, 0.05, 0.08, 'metal', negro);

  // ---------- Roof and parapets ----------
  techo(0.1, W - 0.1, ZV, ZB - 0.1, 14.22, 'concreto', 0x8f8c86);
  caja(0, 0.15, 14.2, 15.0, ZV, ZB, 'liso', blancoLat);
  caja(W - 0.15, W, 14.2, 15.0, ZV, ZB, 'liso', blancoLat);
  caja(0.15, W - 0.15, 14.2, 15.0, ZB - 0.15, ZB, 'liso', blancoLat);

  // Terrace enclosure: posts, bars, glass and a dark top beam
  const nb = 14, paso = (W - 0.2) / nb;
  for (let i = 0; i <= nb; i++) {
    const x = 0.1 + i * paso;
    caja(x - 0.035, x + 0.035, 15.0, 16.2, 1.04, 1.12, 'metal', marco);
    if (i < nb) {
      if (i % 3 === 2) baranda('frente', x + 0.04, x + paso - 0.04, 15.0, 1.08, {alto: 1.15, color: marco, vidrio: 0xb9c4cb});
      else baranda('frente', x + 0.04, x + paso - 0.04, 15.0, 1.08, {alto: 1.15, color: marco, cada: 0.17});
    }
  }
  caja(0, W, 16.17, 16.3, 0.9, 1.2, 'metal', negro);
  for (const x of [5.9, 11.8]) caja(x - 0.04, x + 0.04, 14.9, 16.2, 0.92, 1.06, 'metal', marco);
  for (const s of [0, 1]) {
    const xp = s ? W - 0.08 : 0.08, cara = s ? 'der' : 'izq';
    for (let k = 0; k < 4; k++) {
      const z = 1.1 + k * 1.4;
      caja(xp - 0.035, xp + 0.035, 15.0, 16.2, z + 1.36, z + 1.43, 'metal', marco);
      baranda(cara, z + 0.03, z + 1.36, 15.0, xp, {alto: 1.15, color: marco, cada: 0.2});
    }
    caja(xp - 0.07, xp + 0.07, 16.17, 16.3, 1.1, 6.75, 'metal', negro);
  }

  // Stair and lift housing, set back and out of view from the street
  caja(6.4, 11.4, 14.2, 16.15, 12.5, 17.5, 'liso', blancoLat);
  caja(6.3, 11.5, 16.15, 16.27, 12.4, 17.6, 'concreto', 0x85827d);
  ventana('frente', 7.0, 7.95, 14.25, 16.0, 12.5, {vidrio: oscuro, marco: marco});
  ventana('frente', 8.6, 10.8, 15.0, 15.9, 12.5, {vidrio: 0x4a545e, marco: marco, nx: 3});

  // ---------- Rear facade (inferred) ----------
  for (let f = 0; f < 4; f++) {
    const y0 = 4.45 + 2.65 * f;
    rejilla(0.5, W - 0.5, y0, y0 + 1.38, 4, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: tonos[(i + f) % 5], marco: marco, nx: 3});
    }, {margenX: 0.3, margenY: 0});
    caja(0, W, y0 - 0.12, y0 - 0.04, ZB - 0.02, ZB + 0.06, 'liso', blanco);
  }
  for (const x of [1.2, 5.2, 12.8]) ventana('fondo', x, x + 3, 1.4, 2.8, ZB, {vidrio: 0x444c53, marco: marco, nx: 3});
  ventana('fondo', 9.6, 10.7, 0.05, 2.3, ZB, {vidrio: oscuro, marco: marco});
}
