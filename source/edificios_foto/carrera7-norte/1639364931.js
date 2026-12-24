export const medidas = { ancho: 20.2, fondo: 12.1, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a42, BR2 = 0x86492f, WH = 0xcfc9ba, WH2 = 0xc9c7bd, DK = 0x24262a, BE = 0xb3a184;
  const W = 20.2, D = 12.1, G = 3.2, T = 12.7;

  // ---------- main massing ----------
  caja(0, W, G, T, 0.7, D, 'ladrillo', BR);
  caja(3, W, 0, G, 1.3, D, 'liso', BE);
  caja(0, 3, 0, G, 4, D, 'liso', BE);
  caja(0, 0.25, 0, G, 0.05, 4, 'ladrillo', BR);
  caja(19.5, W, 0, G, 0.05, 1.3, 'ladrillo', BR);
  cuad([0, G - 0.01, 0], [W, G - 0.01, 0], [W, G - 0.01, 1.3], [0, G - 0.01, 1.3], 'liso', 0xa89c88);
  cuad([0, G - 0.01, 1.3], [3, G - 0.01, 1.3], [3, G - 0.01, 4], [0, G - 0.01, 4], 'liso', 0xa89c88);

  // brick frame around the long recess
  caja(0, 1, G, T, 0, 0.7, 'ladrillo', BR);
  caja(18.1, W, G, T, 0, 0.7, 'ladrillo', BR);
  caja(1, 18.1, G, 4.4, 0, 0.7, 'ladrillo', BR);
  caja(1, 18.1, 11.4, T, 0, 0.7, 'ladrillo', BR);
  cuad([1, 11.39, 0], [18.1, 11.39, 0], [18.1, 11.39, 0.7], [1, 11.39, 0.7], 'liso', 0x8a8478);
  // copings and sills
  caja(0, W, T, T + 0.08, 0, 0.25, 'metal', 0x4a4038);
  caja(0, 0.2, T, T + 0.08, 0.25, D, 'metal', 0x4a4038);
  caja(W - 0.2, W, T, T + 0.08, 0.25, D, 'metal', 0x4a4038);
  caja(0, W, T, T + 0.08, D - 0.2, D, 'metal', 0x4a4038);
  caja(1, 18.1, 4.38, 4.45, -0.06, 0.7, 'liso', 0x5a4034);
  caja(0, W, G, G + 0.1, -0.05, 0.1, 'liso', 0x6b4030);

  // ---------- white bands ----------
  for (const y of [5.9, 8.65]) {
    caja(1, 18.1, y, y + 1.25, 0.5, 0.7, 'concreto', WH);
    caja(2.55, 17.1, y, y + 1.25, -0.12, 0.7, 'concreto', WH);
    caja(2.5, 17.15, y + 1.2, y + 1.26, -0.17, 0.7, 'liso', 0x6d6860);
    cuad([2.55, y - 0.01, -0.12], [17.1, y - 0.01, -0.12], [17.1, y - 0.01, 0.7], [2.55, y - 0.01, 0.7], 'liso', 0x8f8a7e);
  }

  // ---------- window rows ----------
  const panes = [[2.8, 4.75], [4.75, 5.1], [5.1, 7.05], [7.05, 7.45], [7.45, 9.35],
                 [9.75, 11.7], [11.7, 12.05], [12.05, 14.1], [14.1, 14.45], [14.45, 16.55]];
  const cols = [
    [0x9aa6a6, 0x89969a, 0xa3adab, 0x8d999b, 0x7f8d94, 0x8f9aa3, 0x828e98, 0x98a2aa, 0x8a959e, 0x8d98a2],
    [0x77838a, 0x4a545b, 0x737f86, 0x465057, 0x66727a, 0x5c5f5c, 0x9aa09e, 0x54585a, 0x3d4344, 0x4a5150],
    [0x56616a, 0x414b53, 0x5a656e, 0x414b53, 0x748088, 0xa3aeb0, 0x8f9a9d, 0xa6b1b3, 0x8f9a9d, 0xa9b3b4]
  ];
  const sills = [4.45, 7.15, 9.9], tops = [5.9, 8.65, 11.4];
  for (let f = 0; f < 3; f++) {
    const y0 = sills[f], y1 = tops[f];
    caja(2.65, 16.7, y0, y1, 0.12, 0.7, 'liso', DK);
    for (let i = 0; i < panes.length; i++) {
      ventana('frente', panes[i][0], panes[i][1], y0 + 0.03, y1 - 0.03, 0.12,
        { vidrio: cols[f][i], marco: 0x2b2d30, grosor: 0.05, saliente: 0.05 });
    }
    // curtain folds behind the lower right panes
    if (f < 2) {
      for (const k of [5, 7, 9]) {
        const a = panes[k][0], b = panes[k][1];
        for (let q = 1; q < 8; q++) {
          const x = a + (b - a) * q / 8;
          pano('frente', x - 0.02, x + 0.02, y0 + 0.1, y1 - 0.1, 0.095, 'liso', f === 0 ? 0xaab2b8 : 0x858780);
        }
      }
    }
    // white blinds in the upper part of the left panes
    if (f > 0) {
      for (const k of (f === 1 ? [0, 2, 4] : [4])) {
        pano('frente', panes[k][0] + 0.07, panes[k][1] - 0.07, y1 - (f === 1 ? 0.35 : 0.6), y1 - 0.09, 0.095, 'liso', 0xa9b1b3);
      }
    }
    // recessed corner windows
    ventana('frente', 1.03, 2.62, y0 + 0.03, y1 - 0.03, 0.7, { vidrio: f === 0 ? 0x747d7c : 0x3b444a, marco: 0x26282b, nx: 2 });
    ventana('frente', 16.75, 18.07, y0 + 0.03, y1 - 0.03, 0.7, { vidrio: f === 0 ? 0x8590a0 : 0x3b444c, marco: 0x26282b, nx: 2 });
    // returns of the projecting bay
    ventana('izq', 0.18, 0.66, y0 + 0.05, y1 - 0.05, 2.65, { vidrio: 0x47525a, marco: 0x26282b, grosor: 0.05 });
    ventana('der', 0.18, 0.66, y0 + 0.05, y1 - 0.05, 16.7, { vidrio: 0x47525a, marco: 0x26282b, grosor: 0.05 });
  }

  // ---------- ground floor ----------
  const Z = 1.3;
  // left garage passage
  pano('frente', 0.4, 2.85, 0, 2.5, 3.97, 'metal', 0x9a8a6c);
  for (let i = 1; i < 9; i++) caja(0.4, 2.85, i * 0.28, i * 0.28 + 0.03, 3.93, 4, 'metal', 0x75684f);
  // brick plinth and pillars
  caja(3, 9, 0, 0.35, 0.75, Z, 'ladrillo', BR2);
  caja(9, 19.5, 0, 0.12, 0.75, Z, 'ladrillo', BR2);
  caja(3, 3.25, 0, G, 0.7, Z, 'liso', 0xd2cbbb);
  caja(8.8, 9.15, 0, G, 0.7, Z, 'liso', 0xd2cbbb);
  caja(11.0, 11.25, 0, G, 0.7, Z, 'liso', 0xd2cbbb);
  caja(15.9, 16.2, 0, G, 0.7, Z, 'liso', 0xc4b28e);

  // drugstore
  ventana('frente', 3.3, 3.95, 0.35, 2.35, Z, { vidrio: 0x56626a, marco: 0xb8bab8 });
  ventana('frente', 3.95, 5.6, 0.35, 2.35, Z, { vidrio: 0x7b8a90, marco: 0xc4c6c4, nx: 2, ny: 3 });
  ventana('frente', 5.65, 6.45, 0.35, 2.35, Z, { vidrio: 0x2d343a, marco: 0xc4c6c4 });
  ventana('frente', 6.45, 7.6, 0.35, 2.35, Z, { vidrio: 0x6a777e, marco: 0xc4c6c4, nx: 2 });
  ventana('frente', 7.65, 8.75, 0.35, 2.35, Z, { vidrio: 0x5c6c6c, marco: 0xc4c6c4 });
  pano('frente', 8.1, 8.65, 0.45, 1.2, 1.22, 'liso', 0x4c9a4a);
  pano('frente', 4.1, 4.65, 1.2, 1.7, 1.22, 'liso', 0xe4e4e0);
  caja(3.7, 8.8, 2.4, 3.12, 0.6, Z, 'liso', 0x4b2a68);
  aviso('frente', 5.35, 8.0, 2.45, 3.07, 0.58, 'Droguería Colsubsidio', { fondo: 0x4b2a68, tinta: 0xffffff });
  cuad([3.7, 2.4, 0.58], [4.7, 2.4, 0.58], [4.0, 3.12, 0.58], [3.7, 3.12, 0.58], 'liso', 0x7a3f8c);
  cuad([4.8, 2.76, 0.57], [5.2, 3.03, 0.57], [5.2, 2.88, 0.57], [5.02, 2.76, 0.57], 'liso', 0xf0b429);
  cuad([4.8, 2.76, 0.57], [5.02, 2.76, 0.57], [5.2, 2.64, 0.57], [5.2, 2.49, 0.57], 'liso', 0xf0b429);
  cuad([8.05, 2.4, 0.58], [8.8, 2.4, 0.58], [8.8, 3.12, 0.58], [8.65, 3.12, 0.58], 'liso', 0xf0b429);

  // residential entrance with white grille
  ventana('frente', 9.2, 10.95, 0.12, 2.35, Z, { vidrio: 0x4a4f50, marco: 0xd8d8d2, nx: 3 });
  ventana('frente', 9.2, 10.95, 2.4, 3.0, Z, { vidrio: 0x3a3f42, marco: 0xb9b5aa, nx: 4 });
  for (let i = 0; i < 12; i++) {
    const x = 9.3 + i * 0.14;
    caja(x, x + 0.03, 0.12, 2.35, 1.2, Z, 'metal', 0xdcdcd6);
  }
  for (const y of [0.6, 1.2, 1.9]) caja(9.2, 10.95, y, y + 0.04, 1.19, Z, 'metal', 0xdcdcd6);

  // fruit shop
  ventana('frente', 11.3, 12.15, 0.12, 3.0, Z, { vidrio: 0x5b6262, marco: 0xe0e0da, nx: 2, ny: 4 });
  ventana('frente', 12.2, 13.75, 0.12, 2.35, Z, { vidrio: 0x6b5a50, marco: 0xe0e0da, nx: 2 });
  ventana('frente', 13.8, 15.85, 0.12, 2.35, Z, { vidrio: 0x4e5558, marco: 0xe0e0da, nx: 3 });
  for (let i = 0; i < 6; i++) {
    pano('frente', 12.35 + i * 0.22, 12.5 + i * 0.22, 1.55 + (i % 2) * 0.22, 1.75 + (i % 2) * 0.22, 1.22, 'liso', [0xc23a2c, 0xe0a030, 0x5f9a3c][i % 3]);
  }
  caja(12.15, 15.0, 2.42, 3.08, 0.8, Z, 'liso', 0x542a48);
  aviso('frente', 12.2, 14.95, 2.46, 3.04, 0.78, 'FRUTAS Y VERDURAS', { fondo: 0x542a48, tinta: 0xd26a86 });
  aviso('frente', 12.25, 13.7, 0.35, 1.35, 1.2, 'FRUTAS VERDURAS', { fondo: 0x27368f, tinta: 0xffffff });
  aviso('frente', 13.85, 14.9, 0.6, 1.35, 1.2, 'DOMICILIOS', { fondo: 0x27368f, tinta: 0xffffff });

  // restaurant: dark doorway and barred window
  pano('frente', 16.3, 17.55, 0.12, 2.4, 1.27, 'liso', 0x17181a);
  caja(16.22, 16.32, 0.12, 2.45, 1.18, Z, 'metal', 0x3a332c);
  caja(17.53, 17.63, 0.12, 2.45, 1.18, Z, 'metal', 0x3a332c);
  ventana('frente', 16.25, 17.6, 2.45, 3.05, Z, { vidrio: 0x33383a, marco: 0xc9b98f, nx: 5 });
  ventana('frente', 17.75, 19.4, 0.8, 2.4, Z, { vidrio: 0x4d5250, marco: 0xe0ddd0, nx: 2 });
  for (let i = 0; i < 11; i++) {
    const x = 17.8 + i * 0.15;
    caja(x, x + 0.025, 0.8, 2.4, 1.2, Z, 'metal', 0xe0ddd0);
  }
  aviso('frente', 17.75, 19.4, 2.5, 3.0, 1.26, 'RESTAURANTE', { fondo: 0xb98a3c, tinta: 0x3a2414 });

  // ---------- roof level ----------
  techo(0.2, W - 0.2, 0.25, D - 0.2, T + 0.02, 'concreto', 0x8c8880);
  // glazed gallery on the left with curved metal roof
  caja(0.1, 8.7, T, 14.1, 0.6, 1.4, 'liso', 0x3a3d40);
  caja(0.1, 8.7, T, 14.5, 1.4, 11, 'concreto', WH2);
  inclinado(0.1, 8.7, 14.1, 0.55, 14.36, 0.9, 'metal', 0x9aa0a2);
  inclinado(0.1, 8.7, 14.36, 0.9, 14.52, 1.45, 'metal', 0xa9afb0);
  for (const x of [0.1, 8.7]) {
    cuad([x, 14.1, 0.6], [x, 14.1, 1.4], [x, 14.5, 1.4], [x, 14.36, 0.9], 'metal', 0x8b9193);
  }
  techo(0.1, 8.7, 1.4, 11, 14.52, 'metal', 0x989c9c);
  rejilla(0.15, 8.65, 12.8, 14.05, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.6, { vidrio: [0x3e464b, 0x4a5257, 0x7b8179, 0x6b736f, 0x858a80][i], marco: 0x2a2c2e, nx: 2 });
  }, { margenX: 0.02, margenY: 0 });
  ventana('izq', 1.6, 4.6, 12.95, 14.1, 0.1, { vidrio: 0x48525a, marco: 0x2a2c2e, nx: 3 });

  // stuccoed penthouse on the right, set back
  caja(8.7, 18.6, T, 15, 2.6, 11, 'concreto', WH2);
  caja(8.7, 18.6, 15, 15.1, 2.5, 2.8, 'concreto', 0x8f8d84);
  techo(8.7, 18.6, 2.6, 11, 15.02, 'concreto', 0x8c8a82);
  ventana('frente', 9.9, 10.7, 13.4, 14.25, 2.6, { vidrio: 0x4a4f50, marco: 0x6a5a48 });
  ventana('frente', 11.7, 14.4, 13.4, 14.25, 2.6, { vidrio: 0x4a5254, marco: 0x6a5a48, nx: 4 });
  ventana('frente', 15.9, 18.3, 13.4, 14.25, 2.6, { vidrio: 0x4a5254, marco: 0x6a5a48, nx: 3 });
  ventana('der', 5, 7.5, 13.3, 14.4, 18.6, { vidrio: 0x4a5254, marco: 0x6a5a48, nx: 3 });
  // chimneys
  caja(14.7, 15.5, T, 15.8, 2.3, 3.1, 'concreto', 0xbab7ac);
  caja(14.6, 15.6, 15.8, 15.92, 2.2, 3.2, 'concreto', 0x77756d);
  caja(2.7, 3.2, 14.4, 15.4, 3, 3.5, 'concreto', 0xb5b2a8);
  caja(2.62, 3.28, 15.4, 15.5, 2.92, 3.58, 'concreto', 0x77756d);

  // tower with window band and openwork brick crown
  const X0 = 6, X1 = 10, Z0 = 5, Z1 = 9;
  caja(X0, X1, 14.4, 17.2, Z0, Z1, 'concreto', 0xd4d1c6);
  ventana('frente', X0 + 0.1, X1 - 0.1, 16.3, 17.12, Z0, { vidrio: 0x56636a, marco: 0x5b4a3c, nx: 4 });
  ventana('izq', Z0 + 0.1, Z0 + 2.6, 16.3, 17.12, X0, { vidrio: 0x56636a, marco: 0x5b4a3c, nx: 3 });
  ventana('der', Z0 + 0.1, Z0 + 2.2, 16.3, 17.12, X1, { vidrio: 0x56636a, marco: 0x7a4632, nx: 3 });
  caja(X0 - 0.06, X1 + 0.06, 17.15, 17.25, Z0 - 0.06, Z1 + 0.06, 'concreto', 0xa8a397);
  caja(X0, X1, 17.2, 18.65, Z0, Z0 + 0.2, 'ladrillo', BR2);
  caja(X0, X0 + 0.2, 17.2, 18.65, Z0 + 0.2, Z1, 'ladrillo', BR2);
  for (const x of [X1, X1 - 0.2]) {
    cuad([x, 17.2, Z0 + 0.2], [x, 17.2, Z1], [x, 17.55, Z1], [x, 18.65, Z0 + 0.2], 'ladrillo', BR2);
  }
  cuad([X1 - 0.2, 18.65, Z0 + 0.2], [X1, 18.65, Z0 + 0.2], [X1, 17.55, Z1], [X1 - 0.2, 17.55, Z1], 'ladrillo', BR);
  caja(X0, X1, 17.2, 17.55, Z1 - 0.2, Z1, 'ladrillo', BR2);
  // dark openings of the lattice
  for (let r = 0; r < 6; r++) {
    const y = 17.36 + r * 0.2;
    for (let c = 0; c < 13; c++) {
      const o = 0.12 + c * 0.29 + (r % 2) * 0.14;
      pano('frente', X0 + o, X0 + o + 0.13, y, y + 0.1, Z0 - 0.012, 'liso', 0x3d1f17);
      pano('izq', Z0 + o, Z0 + o + 0.13, y, y + 0.1, X0 - 0.012, 'liso', 0x3d1f17);
      const lim = 18.65 - 1.1 * Math.max(0, o - 0.07) / 3.8;
      if (y + 0.16 < lim) pano('der', Z0 + o, Z0 + o + 0.13, y, y + 0.1, X1 + 0.012, 'liso', 0x3d1f17);
    }
  }

  // ---------- back facade ----------
  for (let f = 0; f < 3; f++) {
    rejilla(1, 19.2, sills[f], tops[f], 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x56626a, marco: 0x2b2d30, nx: 3 });
    }, { margenX: 0.35, margenY: 0 });
  }
  pano('fondo', 9, 10.1, 0, 2.2, D + 0 - 0, 'metal', 0x55585a);
  ventana('fondo', 2, 6, 1.2, 2.5, D, { vidrio: 0x4d585e, marco: 0x2b2d30, nx: 4 });
  ventana('fondo', 13, 17, 1.2, 2.5, D, { vidrio: 0x4d585e, marco: 0x2b2d30, nx: 4 });
  rejilla(1, 18, 13.2, 14.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 11, { vidrio: 0x4d585e, marco: 0x5a5048, nx: 2 });
  }, { margenX: 0.5, margenY: 0 });
}
