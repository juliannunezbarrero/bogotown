export const medidas = { ancho: 29.3, fondo: 28.2, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa96b4b, LAD2 = 0xb0714f, CON = 0xbfb8a8, CON2 = 0xcac3b2, NEG = 0x1d1d1e, MAD = 0x5a2018;
  const Y0 = 3.2, YR = 20.0, YT = 20.3, PASO = 2.7;
  const VID = [0x565a58, 0x3d454b, 0x454d52, 0x62635d, 0x3f484e, 0x596065];

  // ---------- helpers ----------
  const montante = (cara, a, y0, y1, p) => {
    const g = 0.03;
    if (cara === 'frente') caja(a - g, a + g, y0, y1, p - 0.05, p + 0.02, 'metal', NEG);
    else if (cara === 'fondo') caja(a - g, a + g, y0, y1, p - 0.02, p + 0.05, 'metal', NEG);
    else if (cara === 'izq') caja(p - 0.05, p + 0.02, y0, y1, a - g, a + g, 'metal', NEG);
    else caja(p - 0.02, p + 0.05, y0, y1, a - g, a + g, 'metal', NEG);
  };
  const vent = (cara, a0, a1, y0, y1, p, cortes, vidrio) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vidrio, marco: NEG, grosor: 0.06, saliente: 0.05 });
    for (const f of cortes) montante(cara, a0 + (a1 - a0) * f, y0, y1, p);
  };
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const parapeto = (x0, x1, z0, z1) => {
    caja(x0, x1, YR, YT - 0.06, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, YT - 0.06, YT, z0, z1, 'metal', 0x3a3532);
  };

  // ---------- ground floor ----------
  caja(1.6, 19.95, 0, Y0, 6.85, 27.5, 'ladrillo', LAD2);
  caja(20.0, 29.1, 0, Y0, 0.9, 27.5, 'ladrillo', LAD2);

  // ---------- upper volumes ----------
  caja(1.25, 19.95, Y0, YR, 6.8, 27.6, 'ladrillo', LAD);
  caja(1.25, 4.9, Y0, YR, 6.2, 6.9, 'ladrillo', LAD);
  caja(7.1, 13.5, Y0, YR, 5.5, 6.9, 'ladrillo', LAD);
  caja(13.5, 19.9, Y0, YR, 5.0, 6.9, 'ladrillo', LAD);
  caja(19.9, 29.2, Y0, YR, 0.12, 27.6, 'ladrillo', LAD);

  // undersides of the overhangs
  sofito(1.25, 4.9, 6.2, 6.86, Y0, 'liso', 0x8d8474);
  sofito(7.1, 13.5, 5.5, 6.86, Y0, 'liso', 0x8d8474);
  sofito(13.5, 19.9, 5.0, 6.86, Y0, 'liso', 0x8d8474);
  sofito(19.9, 29.2, 0.12, 0.92, Y0, 'liso', 0x8d8474);
  sofito(1.25, 1.62, 6.2, 27.6, Y0, 'liso', 0x8d8474);

  // ---------- roof ----------
  techo(1.45, 19.95, 7.0, 27.4, YR + 0.02, 'concreto', 0x8b8780);
  techo(20.1, 29.0, 0.32, 27.4, YR + 0.02, 'concreto', 0x8b8780);
  parapeto(1.25, 4.9, 6.2, 6.4);
  parapeto(4.7, 4.9, 6.4, 7.0);
  parapeto(4.9, 7.1, 6.8, 7.0);
  parapeto(7.1, 7.3, 5.7, 7.0);
  parapeto(7.1, 13.5, 5.5, 5.7);
  parapeto(13.5, 13.7, 5.2, 5.7);
  parapeto(13.5, 19.9, 5.0, 5.2);
  parapeto(19.9, 29.2, 0.12, 0.32);
  parapeto(19.9, 20.1, 0.32, 5.2);
  parapeto(29.0, 29.2, 0.32, 27.6);
  parapeto(1.25, 29.0, 27.4, 27.6);
  parapeto(1.25, 1.45, 6.4, 27.4);
  // lift / stair housing
  caja(12.5, 17.0, YR, 21.8, 14.0, 18.5, 'ladrillo', LAD);
  caja(12.4, 17.1, 21.8, 21.9, 13.9, 18.6, 'concreto', CON);

  // ---------- concrete elements ----------
  // front left pillar, stops at the overhang
  caja(4.0, 4.85, Y0 - 0.02, YT + 0.04, 5.95, 6.9, 'concreto', CON2);
  sofito(4.0, 4.85, 5.95, 6.9, Y0 - 0.02, 'concreto', CON);
  // front right pillar, down to the ground
  caja(26.5, 27.15, 0, YT + 0.04, 0.03, 1.0, 'concreto', CON2);
  // blind concrete wall on the inner side of the right wing
  caja(19.84, 20.05, Y0, YT + 0.04, 1.9, 5.15, 'concreto', CON);
  caja(19.84, 20.05, 0, Y0, 0.88, 6.9, 'concreto', CON);
  // left side pillars
  caja(1.05, 1.4, Y0 - 0.02, YT + 0.04, 8.5, 9.1, 'concreto', CON2);
  caja(1.05, 1.4, Y0 - 0.02, YT + 0.04, 13.2, 13.8, 'concreto', CON2);
  // projecting concrete-banded volume on the left side
  caja(0.78, 1.5, Y0, YT + 0.02, 15.6, 23.8, 'concreto', CON);
  sofito(0.78, 1.62, 15.6, 23.8, Y0, 'concreto', CON);

  // ---------- six storeys of strip windows ----------
  const cA = [[0.2, 0.28, 0.9], [0.22, 0.6, 0.93], [0.18, 0.5, 0.94], [0.12, 0.3, 0.92], [0.2, 0.28, 0.93], [0.2, 0.3, 0.92]];
  const cB = [[0.13, 0.55, 0.93], [0.17, 0.62, 0.94], [0.1, 0.18, 0.62], [0.12, 0.2, 0.6], [0.1, 0.18, 0.62], [0.17, 0.55, 0.8]];
  const cR = [[0.27, 0.34, 0.76], [0.27, 0.34, 0.92], [0.3, 0.37, 0.92], [0.28, 0.36, 0.62], [0.27, 0.35, 0.63], [0.25, 0.33, 0.58]];
  for (let j = 0; j < 6; j++) {
    const y0 = 4.5 + PASO * j, y1 = y0 + 1.45;
    const v = VID[j], w = VID[(j + 2) % 6], u = VID[(j + 4) % 6];

    // main front, left body
    vent('frente', 1.27, 4.0, y0, y1, 6.2, j % 2 ? [0.4, 0.82] : [0.48, 0.8], VID[(j + 3) % 6]);
    vent('frente', 4.9, 7.08, y0, y1, 6.8, j % 2 ? [0.2] : [0.18, 0.5], w);
    vent('frente', 7.12, 13.48, y0, y1, 5.5, cA[j], v);
    vent('frente', 13.52, 19.82, y0, y1, 5.0, cB[j], w);
    vent('izq', 5.02, 5.48, y0, y1, 13.5, [], w);

    // right wing with corner glazing on both sides
    vent('frente', 19.92, 26.5, y0, y1, 0.12, cR[j], u);
    vent('frente', 27.15, 29.18, y0, y1, 0.12, [0.28], v);
    vent('izq', 0.14, 1.88, y0, y1, 19.9, [], u);
    vent('der', 0.14, 1.5, y0, y1, 29.2, [], v);

    // right side: mostly blank brick with small openings
    vent('der', 4.6, 5.3, y0 + 0.5, y1 - 0.1, 29.2, [], 0x3b4246);
    vent('der', 10.5, 12.3, y0 + 0.1, y1, 29.2, [0.5], w);
    vent('der', 16.0, 16.7, y0 + 0.5, y1 - 0.1, 29.2, [], 0x3b4246);
    vent('der', 21.5, 24.5, y0, y1, 29.2, [0.33, 0.67], v);

    // left side
    vent('izq', 6.22, 8.5, y0, y1, 1.25, [0.5], w);
    vent('izq', 9.1, 13.2, y0, y1, 1.25, [0.35, 0.78], v);
    vent('izq', 13.8, 15.58, y0, y1, 1.25, [0.5], u);
    vent('izq', 15.62, 23.78, y0, y1, 0.78, [0.12, 0.3, 0.42, 0.66, 0.85], w);
    vent('frente', 0.8, 1.23, y0, y1, 15.6, [], w);
    vent('izq', 24.4, 27.0, y0, y1, 1.25, [0.5], v);

    // back
    vent('fondo', 2.2, 7.4, y0, y1, 27.6, [0.25, 0.75], v);
    vent('fondo', 8.8, 13.6, y0, y1, 27.6, [0.3, 0.7], w);
    vent('fondo', 15.0, 16.0, y0 + 0.4, y1, 27.6, [], 0x3b4246);
    vent('fondo', 17.4, 22.0, y0, y1, 27.6, [0.3, 0.7], u);
    vent('fondo', 23.4, 28.2, y0, y1, 27.6, [0.25, 0.75], v);
  }

  // ---------- ground floor front: ventilation grilles ----------
  const rejaVent = (a0, a1, y0, y1, p) => {
    pano('frente', a0, a1, y0, y1, p - 0.02, 'liso', 0x101112);
    const n = Math.round((a1 - a0) / 0.3);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.02, x + 0.02, y0, y1, p - 0.035, 'metal', 0x3c3a38);
    }
    pano('frente', a0, a1, (y0 + y1) / 2 - 0.015, (y0 + y1) / 2 + 0.015, p - 0.035, 'metal', 0x3c3a38);
  };
  rejaVent(2.1, 7.0, 2.75, 3.12, 6.85);
  rejaVent(7.5, 13.2, 2.75, 3.12, 6.85);
  rejaVent(1.9, 7.0, 0.42, 0.62, 6.85);
  rejaVent(7.6, 11.4, 0.42, 0.62, 6.85);
  aviso('frente', 1.8, 2.4, 2.4, 2.68, 6.82, '14', { fondo: 0x2f6b62, tinta: 0xffffff });
  pano('frente', 7.15, 7.4, 1.5, 1.85, 6.82, 'liso', 0xe6e2dc);

  // ---------- entrance ----------
  caja(13.3, 14.7, 0, Y0, 5.7, 6.9, 'ladrillo', LAD2);
  aviso('frente', 13.45, 14.6, 2.3, 2.7, 5.68, 'EDIFICIO', { fondo: 0xa96b4b, tinta: 0x2a1d18 });
  // raised landing and steps
  caja(14.7, 19.84, 0, 1.0, 4.75, 6.9, 'ladrillo', LAD2);
  techo(14.7, 19.84, 4.75, 6.85, 1.02, 'concreto', 0xb3aa9a);
  caja(13.5, 14.7, 0, 0.65, 4.75, 5.75, 'ladrillo', LAD2);
  baranda('frente', 14.75, 19.8, 1.0, 4.82, { alto: 0.95, color: NEG, cada: 0.9 });
  // timber doors
  caja(15.3, 18.7, 1.0, 2.95, 6.77, 6.9, 'liso', MAD);
  for (let i = 0; i < 4; i++) {
    const a = 15.38 + i * 0.82;
    ventana('frente', a, a + 0.76, 1.55, 2.85, 6.77, { vidrio: 0x2e2a28, marco: 0x6e2a1f, grosor: 0.09, saliente: 0.04, nx: 2, ny: 3 });
    pano('frente', a + 0.1, a + 0.66, 1.1, 1.45, 6.75, 'liso', 0x6e2a1f);
  }
  pano('frente', 18.95, 19.2, 2.0, 2.3, 6.82, 'metal', 0x8b8d8e);
  pano('frente', 19.4, 19.62, 1.9, 2.25, 6.82, 'liso', 0xd8c840);
  // canopy
  caja(13.9, 19.84, 3.02, 3.3, 4.55, 6.86, 'concreto', 0xa58a74);
  caja(14.1, 19.84, 3.3, 3.55, 4.75, 5.05, 'ladrillo', LAD);
  sofito(13.9, 19.84, 4.55, 6.86, 3.02, 'liso', 0x9a8c7a);

  // ---------- right wing ground floor: barred windows ----------
  vent('frente', 20.4, 26.45, 1.5, 3.05, 0.9, [0.25, 0.5, 0.75], 0x3a3c3b);
  baranda('frente', 20.42, 26.43, 1.5, 0.84, { alto: 1.5, color: NEG, cada: 0.2 });
  vent('frente', 27.2, 29.05, 1.5, 3.05, 0.9, [0.5], 0x3a3c3b);
  baranda('frente', 27.22, 29.03, 1.5, 0.84, { alto: 1.5, color: NEG, cada: 0.2 });
  vent('der', 1.2, 3.8, 1.5, 3.05, 29.1, [0.5], 0x3a3c3b);
  baranda('der', 1.22, 3.78, 1.5, 29.16, { alto: 1.5, color: NEG, cada: 0.2 });
  rejaVent(20.8, 26.2, 0.2, 0.42, 0.9);
  rejaVent(27.3, 28.9, 0.2, 0.42, 0.9);

  // ---------- left side and back ground floor ----------
  for (const t of [[7.4, 12.6], [14.2, 19.4], [20.4, 26.0]]) {
    pano('izq', t[0], t[1], 2.75, 3.12, 1.58, 'liso', 0x121314);
    pano('izq', t[0], t[1], 0.42, 0.62, 1.58, 'liso', 0x121314);
  }
  for (const x of [3, 9.5, 17.8, 24]) vent('fondo', x, x + 3.6, 1.5, 2.9, 27.5, [0.33, 0.67], 0x3a3c3b);
  vent('der', 9.0, 12.5, 1.6, 2.9, 29.1, [0.5], 0x3a3c3b);
  vent('der', 20.0, 24.0, 1.6, 2.9, 29.1, [0.33, 0.67], 0x3a3c3b);
}
