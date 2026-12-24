export const medidas = { ancho: 20.1, fondo: 37.7, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa1634b, BRICK2 = 0x8f5541, CREAM = 0xd0c9b5, CREAM2 = 0xc4bca7;
  const FRAME = 0x5b4436, SILL = 0x7a4d3b, DARK = 0x465056, MID = 0x6d7779;
  const CURT = 0xc3c8c7, BLIND = 0xa9b0b0, BROWN = 0x3f3430, ROOF = 0x8b8c84;
  const H = 15.0, WH = 1.38;
  const sills = [1.45, 4.17, 6.89, 9.6, 12.3];

  // ---------- Massing ----------
  caja(0, 20, 0, H, 0.3, 11.8, 'liso', CREAM);
  caja(4.25, 14.05, 0, H, 11.8, 25.86, 'liso', CREAM2);
  caja(14.05, 17.05, 0, H + 1.2, 11.8, 14.85, 'liso', CREAM2);
  caja(0.15, 19.95, 0, H, 25.86, 37.4, 'liso', CREAM);

  // ---------- Main facade: brick piers and top band ----------
  const piers = [[0, 0.95], [6.0, 6.9], [13.1, 14.05], [19.05, 20]];
  for (const [a, b] of piers) caja(a, b, 0, 13.75, 0, 0.32, 'ladrillo', BRICK);
  caja(0, 20, 13.75, H, 0, 0.32, 'ladrillo', BRICK);
  caja(0, 20, H, H + 0.08, -0.04, 0.4, 'concreto', 0x8a6a5a);

  // Bays: pane boundaries as fractions of the bay width
  const bays = [
    { a: 0.95, b: 6.0, f: [0, 0.1, 0.52, 1] },
    { a: 6.9, b: 13.1, f: [0, 0.08, 0.46, 0.63, 1] },
    { a: 14.05, b: 19.05, f: [0, 0.07, 0.47, 1] }
  ];
  // Glass tone per floor / bay / pane (curtains, blinds, dark rooms)
  const tones = [
    [[MID, MID, DARK], [BROWN, BROWN, BROWN, BROWN], [MID, BLIND, BLIND]],
    [[MID, BLIND, CURT], [BROWN, BROWN, BROWN, DARK], [BLIND, CURT, MID]],
    [[MID, DARK, BLIND], [MID, DARK, BLIND, MID], [DARK, DARK, DARK]],
    [[MID, CURT, DARK], [CURT, CURT, DARK, MID], [DARK, DARK, CURT]],
    [[MID, CURT, CURT], [DARK, DARK, BLIND, MID], [MID, CURT, CURT]]
  ];
  for (let k = 0; k < 3; k++) {
    const { a, b, f } = bays[k];
    const w = b - a;
    caja(a, b, 0, sills[0] - 0.08, 0.12, 0.32, 'ladrillo', BRICK2);
    for (let i = 0; i < 5; i++) {
      const y0 = sills[i], y1 = y0 + WH;
      const next = i < 4 ? sills[i + 1] - 0.08 : 13.75;
      if (i < 4) caja(a, b, y1, next, 0.12, 0.32, 'liso', CREAM);
      else caja(a, b, y1, next, 0.05, 0.32, 'concreto', 0x6b5347);
      caja(a, b, y0 - 0.08, y0, 0.05, 0.32, 'liso', SILL);
      for (let j = 0; j < f.length - 1; j++) {
        ventana('frente', a + w * f[j], a + w * f[j + 1], y0, y1, 0.3,
          { vidrio: tones[i][k][j], marco: FRAME, grosor: 0.06, saliente: 0.07 });
      }
    }
  }

  // Diamond security grille, second storey, left bay
  {
    const y0 = sills[1], y1 = y0 + WH, z = 0.225, t = 0.035, d = 1.15;
    for (let x = 0.98; x + d + t < 5.99; x += 0.383) {
      cuad([x, y0, z], [x + t, y0, z], [x + d + t, y1, z], [x + d, y1, z], 'metal', 0xd8d8d2);
      cuad([x + d, y0, z], [x + d + t, y0, z], [x + t, y1, z], [x, y1, z], 'metal', 0xd8d8d2);
    }
  }
  // Ground floor security bars
  {
    const y0 = sills[0], y1 = y0 + WH;
    for (let n = 1; n < 20; n++) {
      const x = 0.95 + n * 0.2525;
      pano('frente', x - 0.018, x + 0.018, y0, y1, 0.225, 'metal', 0xc4c6c0);
      if (n < 19) {
        const h = y0 + (n % 2 ? 0.42 : 0.88);
        pano('frente', x, x + 0.2525, h, h + 0.035, 0.222, 'metal', 0xc4c6c0);
      }
    }
    for (let n = 1; n < 26; n++) {
      const x = 14.05 + n * 0.1923;
      pano('frente', x - 0.014, x + 0.014, y0, y1, 0.225, 'metal', 0xb9bbb5);
    }
    for (let n = 1; n < 26; n++) {
      const x = 6.9 + n * 0.2385;
      pano('frente', x - 0.012, x + 0.012, y0, y1, 0.225, 'metal', 0x4a3d36);
    }
  }
  // Paper signs behind the glass, third storey
  pano('frente', 16.95, 17.95, sills[2] + 0.42, sills[2] + 1.08, 0.225, 'liso', 0xeeeeea);
  pano('frente', 10.05, 10.45, sills[2] + 0.35, sills[2] + 1.15, 0.225, 'liso', 0xe4e4de);
  // Small vent on the top cream band, centre bay
  pano('frente', 12.1, 12.3, 11.4, 11.6, 0.11, 'metal', 0x77706a);

  // ---------- Glazed rooftop storey ----------
  caja(0.03, 19.97, H, 16.2, 1.25, 11.8, 'liso', CREAM2);
  for (let n = 0; n < 3; n++)
    ventana('frente', 0.2 + n * 1.07, 0.2 + (n + 1) * 1.07, H, 16.2, 1.25,
      { vidrio: 0x3f4744, marco: 0x4b4a43, grosor: 0.05, ny: 2 });
  for (let n = 0; n < 12; n++)
    ventana('frente', 3.41 + n * 1.045, 3.41 + (n + 1) * 1.045, H, 16.2, 1.25,
      { vidrio: 0x747d78, marco: 0x55564f, grosor: 0.05 });
  for (let n = 0; n < 3; n++)
    ventana('frente', 15.95 + n * 1.2, 15.95 + (n + 1) * 1.2, H, 16.2, 1.25,
      { vidrio: 0x9fb0b8, marco: 0xd9dbd6, grosor: 0.07 });
  // Roof: front eave, shallow ridge, fall to the back
  caja(0, 20, 16.2, 16.3, 0.85, 1.4, 'metal', 0x6f756a);
  inclinado(0, 20, 16.3, 0.85, 16.8, 5, 'metal', ROOF);
  inclinado(0, 20, 16.8, 5, 16.2, 11.8, 'metal', 0x827f76);
  for (let n = 0; n <= 19; n++) {
    const x = 0.05 + n * 1.045;
    cuad([x, 16.32, 0.85], [x + 0.05, 16.32, 0.85], [x + 0.05, 16.82, 5], [x, 16.82, 5], 'metal', 0x6a6d65);
  }
  // Side gable walls with the curved front shoulder
  const prof = [[0.3, 15.06], [0.8, 15.12], [1.25, 15.32], [1.6, 15.7], [1.85, 16.2], [2.3, 16.5], [5, 16.84], [11.8, 16.24]];
  for (const x of [0, 20]) {
    for (let n = 0; n < prof.length - 1; n++) {
      const [z0, h0] = prof[n], [z1, h1] = prof[n + 1];
      cuad([x, H, z0], [x, H, z1], [x, h1, z1], [x, h0, z0], 'liso', CREAM);
      const xi = x === 0 ? 0.16 : 19.84;
      cuad([x, h0, z0], [x, h1, z1], [xi, h1, z1], [xi, h0, z0], 'concreto', 0x9c988a);
    }
  }

  // Chimneys, vent pipes
  for (const [x, z] of [[6.5, 5.2], [12.5, 4.2]]) {
    caja(x, x + 0.75, 16.1, 17.75, z, z + 0.75, 'ladrillo', BRICK2);
    caja(x - 0.06, x + 0.81, 17.75, 17.87, z - 0.06, z + 0.81, 'concreto', 0x77665c);
  }
  caja(8.6, 8.69, 16.1, 18.15, 4, 4.09, 'metal', 0x55575a);
  caja(8.6, 8.95, 18.07, 18.15, 4, 4.09, 'metal', 0x55575a);
  caja(0.4, 0.55, 16.1, 17.05, 8, 8.15, 'metal', 0x4c4c4a);
  caja(0.25, 0.7, 17.05, 17.17, 7.85, 8.3, 'metal', 0x4c4c4a);

  // ---------- Courtyard faces ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sills[i], y1 = y0 + WH;
    const o = { vidrio: i % 2 ? MID : DARK, marco: FRAME, nx: 2 };
    for (const z of [13.2, 17.2, 21.2]) ventana('izq', z, z + 2.2, y0, y1, 4.25, o);
    for (const z of [16.4, 20.8]) ventana('der', z, z + 2.4, y0, y1, 14.05, o);
    ventana('fondo', 1.0, 3.4, y0, y1, 11.8, o);
    ventana('fondo', 17.6, 19.4, y0, y1, 11.8, o);
    ventana('frente', 1.0, 3.4, y0, y1, 25.86, o);
    ventana('frente', 15.4, 18.6, y0, y1, 25.86, o);
  }

  // ---------- Rear facade: same rhythm, simplified ----------
  for (const [a, b] of [[0.15, 0.95], [6.0, 6.9], [13.1, 14.05], [19.05, 19.95]])
    caja(a, b, 0, 13.75, 37.38, 37.48, 'ladrillo', BRICK);
  caja(0.15, 19.95, 13.75, H, 37.38, 37.48, 'ladrillo', BRICK);
  for (let i = 0; i < 5; i++) {
    for (let k = 0; k < 3; k++) {
      const { a, b } = bays[k];
      ventana('fondo', a, b, sills[i], sills[i] + WH, 37.4,
        { vidrio: (i + k) % 3 === 0 ? BLIND : MID, marco: FRAME, nx: k === 1 ? 4 : 3 });
    }
  }

  // ---------- Core and rear roofs ----------
  techo(4.25, 14.05, 11.8, 25.86, H + 0.02, 'concreto', 0x89857c);
  techo(0.15, 19.95, 25.86, 37.4, H + 0.02, 'concreto', 0x89857c);
  caja(4.25, 4.4, H, 15.5, 11.8, 25.86, 'liso', CREAM2);
  caja(13.9, 14.05, H, 15.5, 14.85, 25.86, 'liso', CREAM2);
  caja(0.15, 0.32, H, 15.5, 25.86, 37.4, 'liso', CREAM);
  caja(19.78, 19.95, H, 15.5, 25.86, 37.4, 'liso', CREAM);
  caja(0.15, 19.95, H, 15.5, 37.23, 37.48, 'ladrillo', BRICK);
  caja(0.32, 4.4, H, 15.5, 25.86, 26.02, 'liso', CREAM);
  caja(13.9, 19.78, H, 15.5, 25.86, 26.02, 'liso', CREAM);
  caja(7.2, 11.2, H, 17.0, 17.5, 21.5, 'liso', CREAM2);
  techo(7.2, 11.2, 17.5, 21.5, 17.02, 'concreto', 0x7f7b73);
}
