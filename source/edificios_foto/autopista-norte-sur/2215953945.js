export const medidas = { ancho: 18.9, fondo: 12.6, alto: 11.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1d50c4, AZUL2 = 0x17309a, AMAR = 0xe6b722, ROJO = 0xb3262c, GRANA = 0x6e1a20;
  const VID = 0x4b4540, VID2 = 0x3a3b42, ALU = 0xd4d7da, ALU2 = 0x8d8c8a, NEGRO = 0x17181a;
  const XL = 0.6, XR = 18.5, XG = 17.95, XN = 3.95, ZF = -1.1, ZC = -0.95, XC = 18.35, ZN = 9.0, ZB = 12.5;

  // ---------- ground floor ----------
  const XM = 11.65;
  caja(XL, XM, 0, 4.7, 0, ZN, 'liso', AMAR);
  caja(XM, XG, 0, 4.7, 0, ZN, 'liso', AZUL2);
  caja(XN, XG, 0, 4.7, ZN, ZB, 'liso', AZUL2);

  // ---------- upper floors: projecting bands and recessed window strips ----------
  const banda = (y0, y1) => {
    caja(XL, XR, y0, y1, ZF, ZN, 'liso', AZUL);
    caja(XN, XR, y0, y1, ZN, ZB, 'liso', AZUL);
  };
  const nucleo = (y0, y1) => {
    caja(XL, XC, y0, y1, ZC, ZN, 'liso', AZUL);
    caja(XN, XC, y0, y1, ZN, ZB, 'liso', AZUL);
    caja(XL, 0.98, y0, y1, ZF, ZC, 'liso', AZUL);
    caja(XC, XR, y0, y1, 8.3, 9.7, 'liso', AZUL);
    caja(XC, XR, y0, y1, 11.5, ZB, 'liso', AZUL);
  };
  banda(4.7, 5.9);
  nucleo(5.9, 7.5);
  banda(7.5, 8.6);
  nucleo(8.6, 10.2);
  banda(10.2, 10.9);

  // parapet and roof
  const P0 = 10.9, P1 = 11.4;
  caja(XL, XR, P0, P1, ZF, ZF + 0.2, 'liso', AZUL);
  caja(XL, XL + 0.2, P0, P1, ZF + 0.2, ZN, 'liso', AZUL);
  caja(XR - 0.2, XR, P0, P1, ZF + 0.2, ZB, 'liso', AZUL);
  caja(XN, XR - 0.2, P0, P1, ZB - 0.2, ZB, 'liso', AZUL);
  caja(XL + 0.2, XN + 0.2, P0, P1, ZN - 0.2, ZN, 'liso', AZUL);
  caja(XN, XN + 0.2, P0, P1, ZN, ZB - 0.2, 'liso', AZUL);
  techo(XL + 0.2, XR - 0.2, ZF + 0.2, ZN - 0.2, 10.92, 'concreto', 0x85847f);
  techo(XN + 0.2, XR - 0.2, ZN - 0.2, ZB - 0.2, 10.92, 'concreto', 0x85847f);

  // curved crest of the side-street parapet
  const zA = 1.5, zE = 9.6, N = 18;
  const alt = (i) => P1 + 0.225 * (1 - Math.cos(2 * Math.PI * i / N));
  for (let i = 0; i < N; i++) {
    const a = zA + (zE - zA) * i / N, b = zA + (zE - zA) * (i + 1) / N;
    const ha = alt(i), hb = alt(i + 1), xi = XR - 0.2;
    cuad([XR, P1, a], [XR, P1, b], [XR, hb, b], [XR, ha, a], 'liso', AZUL);
    cuad([xi, P1, a], [xi, P1, b], [xi, hb, b], [xi, ha, a], 'liso', AZUL);
    cuad([xi, ha, a], [XR, ha, a], [XR, hb, b], [xi, hb, b], 'liso', AZUL);
  }

  // ---------- window strips ----------
  const k = 17.9 / 18.2;
  const fila = (cara, cortes, hojas, y0, y1, p, esc, base, v) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      const s = hojas.indexOf(i) >= 0;
      ventana(cara, base + cortes[i] * esc, base + cortes[i + 1] * esc, y0, y1, p, {
        vidrio: (i % 3 === 1) ? VID2 : v, marco: s ? ALU : ALU2,
        grosor: s ? 0.07 : 0.04, saliente: s ? 0.09 : 0.05
      });
    }
  };
  // third floor
  fila('frente', [0.4, 0.8, 1.5, 2.7, 5.1, 5.5, 5.75, 6.15, 8.25, 10.6, 10.95, 11.2, 11.6, 13.4, 14.8, 16.1, 17.2, 18.04],
    [0, 4, 6, 9, 11], 8.63, 10.17, ZC, k, XL, VID);
  // second floor
  fila('frente', [0.4, 0.8, 2.8, 3.5, 4.9, 5.3, 5.55, 5.95, 7.4, 8.8, 10.4, 10.85, 11.1, 11.55, 13.4, 14.4, 14.85, 16.1, 17.2, 18.04],
    [0, 4, 6, 10, 12, 15], 5.93, 7.47, ZC, k, XL, VID);
  // small upper vents on the second floor
  ventana('frente', 7.95, 8.6, 7.1, 7.45, ZC - 0.05, { vidrio: 0x6d7480, marco: ALU, grosor: 0.05 });
  ventana('frente', 8.65, 9.25, 7.1, 7.45, ZC - 0.05, { vidrio: 0x6d7480, marco: ALU, grosor: 0.05 });
  // side street
  const zs = [-0.94, 0.5, 1.9, 3.1, 3.55, 3.85, 4.3, 5.6, 6.9, 8.28];
  fila('der', zs, [3, 5], 8.63, 10.17, XC, 1, 0, VID);
  fila('der', zs, [3, 5], 5.93, 7.47, XC, 1, 0, VID2);
  ventana('der', 9.72, 11.48, 8.63, 10.17, XC, { vidrio: VID, marco: ALU2, nx: 2 });
  ventana('der', 9.72, 11.48, 5.93, 7.47, XC, { vidrio: VID2, marco: ALU2, nx: 2 });
  // back, inferred
  for (let f = 0; f < 2; f++) {
    const y = f ? 8.8 : 6.1;
    for (let i = 0; i < 4; i++) {
      ventana('fondo', 5.2 + i * 3.4, 7.2 + i * 3.4, y, y + 1.2, f >= 0 ? ZB : ZB, { vidrio: VID, marco: ALU2, nx: 2 });
    }
  }

  // ---------- "grupo inmobiliario sas" signs, wrapping the corner ----------
  const PLACA = 0xd3d6da, NAR = 0xd9482b, TAZ = 0x2446a8;
  caja(12.1, 18.55, 7.42, 8.68, -1.3, ZF, 'liso', PLACA);
  const g = [[0, 0.16, 'G', TAZ], [0.16, 0.4, 'grupo', NAR], [0.4, 0.86, 'inmobiliario', TAZ], [0.86, 1, 'sas', NAR]];
  for (const [a, b, t, c] of g) {
    aviso('frente', 12.15 + a * 6.35, 12.15 + b * 6.35, 7.5, 8.6, -1.32, t, { fondo: PLACA, tinta: c });
    aviso('der', -1.05 + a * 6.8, -1.05 + b * 6.8, 7.5, 8.6, 18.7, t, { fondo: PLACA, tinta: c });
  }
  caja(XR, 18.68, 7.42, 8.68, ZF, 5.8, 'liso', PLACA);
  for (let i = 0; i < 4; i++) {
    caja(12.9 + i * 1.6, 13.02 + i * 1.6, 7.36, 7.44, -1.48, -1.2, 'metal', NEGRO);
  }

  // ---------- shop 1: Nacional de Electricos (yellow) ----------
  caja(1.55, 11.3, 3.2, 4.65, -0.12, 0, 'liso', GRANA);
  aviso('frente', 1.9, 4.3, 4.15, 4.55, -0.14, 'Movemos tu mundo con', { fondo: GRANA, tinta: 0xe8d6d6 });
  aviso('frente', 8.9, 10.5, 4.1, 4.5, -0.14, 'soluciones en:', { fondo: GRANA, tinta: 0xffffff });
  // round icons on the red panel
  const disco = (cx, cy, r, c) => {
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6;
      const x0 = r * Math.cos(a), h0 = r * Math.sin(a), x1 = r * Math.cos(b), h1 = r * Math.sin(b);
      cuad([cx + x0, cy - h0, -0.14], [cx + x0, cy + h0, -0.14], [cx + x1, cy + h1, -0.14], [cx + x1, cy - h1, -0.14], 'liso', c);
    }
  };
  disco(2.6, 3.72, 0.3, 0xa04a4e);
  disco(3.5, 3.72, 0.3, 0xa04a4e);
  disco(9.4, 3.7, 0.33, 0xa8474c);
  disco(10.3, 3.7, 0.33, 0xa8474c);
  disco(10.92, 4.28, 0.3, 0xc9a5a5);
  caja(4.45, 8.65, 3.55, 4.66, -0.34, -0.12, 'liso', 0xf0c524);
  caja(4.6, 5.25, 3.78, 4.42, -0.37, -0.34, 'liso', NEGRO);
  aviso('frente', 4.65, 5.2, 3.85, 4.35, -0.39, 'NE', { fondo: NEGRO, tinta: 0xf0c524 });
  aviso('frente', 5.3, 7.35, 4.1, 4.58, -0.36, 'NACIONAL DE', { fondo: 0xf0c524, tinta: NEGRO });
  aviso('frente', 5.3, 7.35, 3.62, 4.1, -0.36, 'ELECTRICOS', { fondo: 0xf0c524, tinta: NEGRO });
  aviso('frente', 7.4, 8.62, 3.58, 4.63, -0.36, '3M', { fondo: 0xe3e3e3, tinta: 0xd8202a });

  caja(1.1, 5.25, 0.6, 2.5, -0.08, 0, 'liso', 0x24282a);
  aviso('frente', 1.25, 2.1, 1.2, 1.95, -0.1, '3M', { fondo: 0x24282a, tinta: 0xf2f2f2 });
  aviso('frente', 2.15, 4.2, 1.6, 1.95, -0.1, 'Ciencia.', { fondo: 0x24282a, tinta: 0xf2f2f2 });
  aviso('frente', 2.15, 4.2, 1.25, 1.6, -0.1, 'Aplicada a la vida.', { fondo: 0x24282a, tinta: 0xf2f2f2 });
  // worker figure on the poster
  pano('frente', 4.45, 5.0, 0.7, 1.75, -0.1, 'liso', 0x39434e);
  pano('frente', 4.6, 4.86, 1.75, 2.05, -0.1, 'liso', 0xb98a6c);
  pano('frente', 4.54, 4.92, 2.05, 2.25, -0.1, 'liso', 0xe6e2d0);
  // graffiti door
  caja(5.3, 5.88, 0, 2.5, -0.05, 0, 'metal', 0x1c2836);
  for (let i = 0; i < 5; i++) {
    const y = 0.45 + i * 0.38;
    cuad([5.38, y, -0.07], [5.44, y + 0.07, -0.07], [5.8, y + 0.32, -0.07], [5.78, y + 0.22, -0.07], 'liso', 0x7fa9d6);
  }
  pano('frente', 5.3, 5.75, 2.56, 2.72, -0.02, 'liso', 0x1c4fa0);
  // shopfront with black grilles
  ventana('frente', 6.6, 7.95, 0.08, 2.5, 0, { vidrio: 0x24262a, marco: NEGRO, nx: 2, ny: 2 });
  ventana('frente', 7.95, 9.6, 0.05, 2.5, 0, { vidrio: 0x1d1e21, marco: NEGRO, nx: 2 });
  ventana('frente', 9.6, 11.2, 0.08, 2.5, 0, { vidrio: 0x24262a, marco: NEGRO, nx: 2, ny: 2 });
  baranda('frente', 6.65, 7.9, 0.08, -0.07, { alto: 2.38, color: NEGRO, cada: 0.18 });
  baranda('frente', 9.65, 11.15, 0.08, -0.07, { alto: 2.38, color: NEGRO, cada: 0.18 });
  // drain pipe on the left
  caja(0.85, 0.95, 0, 4.7, -0.1, 0, 'metal', 0xc9b27a);

  // ---------- shop 2: PISOS / Casa wiparquet (blue corner) ----------
  const BL = 0xe4e5e3, TEAL = 0x4f9fc0;
  const pisos = (cara, a0, a1, p, s) => {
    const L = a1 - a0, q = p + s * 0.02, r = p + s * 0.04;
    const pt = (a, y) => cara === 'frente' ? [a, y, q] : [q, y, a];
    cuad(pt(a0 + L * 0.42, 4.62), pt(a1, 4.62), pt(a1, 3.55), pt(a0 + L * 0.59, 3.55), 'liso', TEAL);
    aviso(cara, a0 + L * 0.02, a0 + L * 0.41, 3.85, 4.6, q, 'PISOS', { fondo: BL, tinta: 0x1c1c1e });
    aviso(cara, a0 + L * 0.02, a0 + L * 0.44, 3.53, 3.83, q, 'laminados-vinilicos-pvc', { fondo: BL, tinta: 0x3a3532 });
    aviso(cara, a0 + L * 0.02, a0 + L * 0.44, 3.22, 3.52, q, 'madera natural-deck', { fondo: BL, tinta: 0x3a3532 });
    aviso(cara, a0 + L * 0.6, a0 + L * 0.76, 4.18, 4.5, r, 'CASA', { fondo: TEAL, tinta: 0xffffff });
    aviso(cara, a0 + L * 0.6, a0 + L * 0.97, 3.66, 4.16, r, 'wiparquet', { fondo: TEAL, tinta: 0xffffff });
    aviso(cara, a0 + L * 0.6, a0 + L * 0.97, 3.2, 3.48, q, 'www.distribuidoratrevo.com', { fondo: BL, tinta: 0x44606e });
  };
  caja(11.7, XG, 3.15, 4.65, -0.2, 0, 'liso', BL);
  pisos('frente', 11.7, XG, -0.2, -1);
  caja(XG, 18.13, 3.15, 4.65, -0.2, 7.0, 'liso', BL);
  pisos('der', -0.2, 7.0, 18.13, 1);

  // entrance door
  ventana('frente', 12.1, 12.9, 0.02, 2.35, 0, { vidrio: 0x1a1a1c, marco: 0x8c8f96, grosor: 0.08 });
  // display window with red frame and white grille
  ventana('frente', 13.4, 17.2, 0.6, 2.55, 0, { vidrio: 0x55564f, marco: ROJO, grosor: 0.09, saliente: 0.08, nx: 3 });
  baranda('frente', 13.5, 17.1, 0.66, -0.09, { alto: 1.82, color: 0xd9d9d4, cada: 0.2 });
  aviso('frente', 14.1, 15.2, 2.02, 2.38, -0.14, '601-216 0398', { fondo: 0x3b3c3e, tinta: 0xffffff });
  aviso('frente', 13.45, 14.0, 0.8, 2.3, -0.14, '40%', { fondo: 0x3b3c3e, tinta: 0xffffff });
  pano('frente', 16.45, 17.05, 0.85, 1.9, -0.14, 'liso', 0xb9cbd2);
  // side street windows
  ventana('der', 0.95, 3.3, 0.75, 2.55, XG, { vidrio: 0x55564f, marco: ROJO, nx: 2 });
  ventana('der', 3.8, 6.7, 0.75, 2.55, XG, { vidrio: 0x55564f, marco: ROJO, nx: 2 });
  baranda('der', 1.02, 3.23, 0.8, XG + 0.07, { alto: 1.68, color: 0xd9d9d4, cada: 0.2 });
  baranda('der', 3.87, 6.63, 0.8, XG + 0.07, { alto: 1.68, color: 0xd9d9d4, cada: 0.2 });
  // red louvres wrapping the corner
  for (let i = 0; i < 8; i++) {
    const y = 0.5 + i * 0.26;
    caja(17.25, 18.15, y, y + 0.14, -0.2, 0, 'liso', ROJO);
    caja(XG, 18.15, y, y + 0.14, 0, 0.85, 'liso', ROJO);
  }
  // access to the upper floors and mezzanine window
  caja(XG, 18.01, 0, 2.45, 7.9, 8.8, 'metal', 0x6f86b4);
  ventana('der', 8.0, 10.6, 3.1, 4.45, XG, { vidrio: VID, marco: ALU, nx: 3 });
  caja(XG, 18.01, 0, 2.6, 9.4, 11.7, 'metal', 0x2a49ac);
  for (let i = 1; i < 9; i++) pano('der', 9.45, 11.65, i * 0.28, i * 0.28 + 0.03, 18.02, 'metal', 0x162c78);

  // ---------- floodlights, dish and antenna ----------
  for (const x of [1.9, 8.9]) {
    caja(x, x + 0.06, 5.0, 5.1, -1.35, ZF, 'metal', 0x4a4c50);
    caja(x - 0.17, x + 0.23, 5.08, 5.2, -1.45, -1.2, 'metal', 0x55585c);
  }
  caja(3.6, 3.64, 10.9, 11.85, -0.5, -0.46, 'metal', 0x77797c);
  caja(3.25, 3.99, 11.7, 11.73, -0.5, -0.46, 'metal', 0x77797c);
  caja(3.4, 3.84, 11.55, 11.58, -0.5, -0.46, 'metal', 0x77797c);
  caja(1.2, 1.26, 10.9, 11.6, -0.6, -0.54, 'metal', 0x8a8c90);
  cuad([1.0, 11.45, -0.62], [1.45, 11.4, -0.62], [1.5, 11.75, -0.5], [1.05, 11.8, -0.5], 'metal', 0xc4c7ca);
}
