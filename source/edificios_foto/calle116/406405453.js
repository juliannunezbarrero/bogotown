export const medidas = { ancho: 20.1, fondo: 23.7, alto: 19.1 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20, BR = 0xb0704e, BR2 = 0xa05f41, SIDE = 0xa35a40, GREEN = 0x2f4f42;
  const SLAB = 0xcfcac0, MARCO = 0xa7a49b, NEGRO = 0x24262a, GRIS = 0x8b8a86;
  const CLARO = 0xb4bcbe, MEDIO = 0x7f8b90, OSCURO = 0x485257;
  const BASE = 3.4, PASO = 2.65, SILL = 4.3, HV = 1.8, PAR = 17.5, DECK = 18.8, TOP = 19.1, REC = 0.25, ZR = 3.6;

  // ---------- main volumes ----------
  caja(0, W, BASE, 17.4, REC, 10, 'ladrillo', SIDE);
  caja(0, W, 17.4, DECK, ZR, 10, 'ladrillo', SIDE);
  caja(3.9, 16.2, 0, DECK, 10, 13.9, 'ladrillo', SIDE);
  caja(0.1, W, 0, DECK, 13.9, 23.6, 'ladrillo', SIDE);

  // ---------- green sloped roof with brick gables ----------
  inclinado(0, W, PAR, 0, TOP, ZR, 'metal', GREEN);
  for (const x of [0, W]) {
    cuad([x, 17.4, 0], [x, 17.4, ZR], [x, TOP, ZR], [x, PAR, 0], 'ladrillo', SIDE);
  }
  caja(0, W, 17.42, PAR + 0.03, -0.04, 0.03, 'metal', GREEN);

  // ---------- parapets and roof decks ----------
  const t = 0.2;
  caja(0, W, DECK, TOP, ZR, ZR + t, 'ladrillo', SIDE);
  caja(0, t, DECK, TOP, ZR + t, 10, 'ladrillo', SIDE);
  caja(W - t, W, DECK, TOP, ZR + t, 10, 'ladrillo', SIDE);
  caja(t, 3.9, DECK, TOP, 10 - t, 10, 'ladrillo', SIDE);
  caja(16.2, W - t, DECK, TOP, 10 - t, 10, 'ladrillo', SIDE);
  caja(3.9, 3.9 + t, DECK, TOP, 10 - t, 13.9 + t, 'ladrillo', SIDE);
  caja(16.2 - t, 16.2, DECK, TOP, 10 - t, 13.9 + t, 'ladrillo', SIDE);
  caja(0.1, 3.9, DECK, TOP, 13.9, 13.9 + t, 'ladrillo', SIDE);
  caja(16.2, W, DECK, TOP, 13.9, 13.9 + t, 'ladrillo', SIDE);
  caja(0.1, 0.1 + t, DECK, TOP, 13.9 + t, 23.6, 'ladrillo', SIDE);
  caja(W - t, W, DECK, TOP, 13.9 + t, 23.6, 'ladrillo', SIDE);
  caja(0.1 + t, W - t, DECK, TOP, 23.6 - t, 23.6, 'ladrillo', SIDE);
  techo(t, W - t, ZR + t, 10 - t, DECK + 0.02, 'concreto', GRIS);
  techo(3.9 + t, 16.2 - t, 10 - t, 13.9 + t, DECK + 0.02, 'concreto', GRIS);
  techo(0.1 + t, W - t, 13.9 + t, 23.6 - t, DECK + 0.02, 'concreto', GRIS);

  // ---------- main facade: brick grid with recessed openings ----------
  const centros = [2.0, 5.2, 8.4, 11.6, 14.8, 18.0];
  const balcon = [false, true, false, true, true, false];
  const vanos = centros.map((c, i) => {
    const h = balcon[i] ? 1.18 : 1.08;
    return [c - h, c + h];
  });
  // glass / curtain tones, rows from bottom to top
  const tonos = [
    [MEDIO, CLARO, OSCURO, OSCURO, CLARO, CLARO],
    [CLARO, CLARO, CLARO, CLARO, CLARO, CLARO],
    [CLARO, CLARO, MEDIO, CLARO, OSCURO, MEDIO],
    [CLARO, OSCURO, CLARO, MEDIO, OSCURO, MEDIO],
    [CLARO, MEDIO, MEDIO, CLARO, OSCURO, MEDIO]
  ];

  caja(0, W, BASE, SILL, 0, REC, 'ladrillo', BR);
  for (let f = 0; f < 5; f++) {
    const y0 = SILL + f * PASO, y1 = y0 + HV;
    const yn = f < 4 ? y0 + PASO : PAR - 0.08;
    caja(0, W, y1, yn, 0, REC, 'ladrillo', BR);
    // piers
    let x = 0;
    for (let c = 0; c <= 6; c++) {
      const xe = c < 6 ? vanos[c][0] : W;
      caja(x, xe, y0, y1, 0, REC, 'ladrillo', BR);
      if (c < 6) x = vanos[c][1];
    }
    // floor joint
    if (f < 4) caja(0, W, y1 + 0.42, y1 + 0.47, -0.02, 0.02, 'ladrillo', BR2);

    for (let c = 0; c < 6; c++) {
      const a0 = vanos[c][0], a1 = vanos[c][1], m = (a0 + a1) / 2, col = tonos[f][c];
      // soldier-course lintel
      caja(a0 - 0.12, a1 + 0.12, y1, y1 + 0.24, -0.03, 0.02, 'ladrillo', BR2);
      // underside of lintel
      cuad([a0, y1 - 0.005, 0], [a1, y1 - 0.005, 0], [a1, y1 - 0.005, REC], [a0, y1 - 0.005, REC], 'ladrillo', BR2);
      if (balcon[c]) {
        ventana('frente', a0, a1, y0, y1, REC, { vidrio: col, marco: MARCO, nx: 2, ny: 1, grosor: 0.06 });
        const b0 = a0 - 0.1, b1 = a1 + 0.1, zb = -0.36;
        caja(b0, b1, y0 - 0.1, y0 - 0.05, zb, 0.02, 'metal', NEGRO);
        baranda('frente', b0, b1, y0 - 0.06, zb + 0.02, { alto: 0.85, color: NEGRO, cada: 0.13 });
        baranda('izq', zb + 0.02, 0, y0 - 0.06, b0 + 0.02, { alto: 0.85, color: NEGRO, cada: 0.13 });
        baranda('der', zb + 0.02, 0, y0 - 0.06, b1 - 0.02, { alto: 0.85, color: NEGRO, cada: 0.13 });
      } else {
        // twin casements with a narrow brick mullion and a low fixed pane
        caja(m - 0.08, m + 0.08, y0, y1, 0.06, REC, 'ladrillo', BR);
        for (const s of [[a0, m - 0.08], [m + 0.08, a1]]) {
          ventana('frente', s[0], s[1], y0 + 0.5, y1, REC, { vidrio: col, marco: MARCO, grosor: 0.06 });
          ventana('frente', s[0], s[1], y0, y0 + 0.5, REC, { vidrio: f % 2 ? col : MEDIO, marco: MARCO, grosor: 0.05 });
        }
        caja(a0 - 0.06, a1 + 0.06, y0 - 0.09, y0, -0.05, 0.02, 'ladrillo', BR2);
      }
    }
  }
  // vertical-brick band at the base of the overhang
  caja(0, W, BASE, BASE + 0.32, -0.03, 0.02, 'ladrillo', BR2);

  // ---------- recessed ground floor ----------
  caja(0.02, W - 0.02, 3.2, BASE, 0.04, 2.2, 'concreto', SLAB);
  cuad([0.02, 3.195, 0.04], [W - 0.02, 3.195, 0.04], [W - 0.02, 3.195, 2.2], [0.02, 3.195, 2.2], 'liso', SLAB);
  caja(0, 8, 0, 3.2, 1.3, 10, 'ladrillo', SIDE);
  caja(0, 8, 3.2, BASE, 2.2, 10, 'ladrillo', SIDE);
  caja(8, 12.7, 0, BASE, 2.2, 10, 'ladrillo', SIDE);
  caja(12.7, 14.6, 0, 3.2, 0.7, 10, 'ladrillo', BR);
  caja(14.6, W, 0, BASE, 8, 10, 'ladrillo', SIDE);
  caja(19.5, W, 0, 3.2, 0.3, 8, 'ladrillo', SIDE);
  caja(19.5, W, 3.2, BASE, 2.2, 8, 'ladrillo', SIDE);

  // garage passage
  cuad([14.6, 3.19, 2.2], [19.5, 3.19, 2.2], [19.5, 3.19, 8], [14.6, 3.19, 8], 'liso', 0x77736c);
  pano('frente', 14.6, 19.5, 0, 3.19, 7.97, 'liso', 0x35322f);
  caja(15.2, 18.9, 0, 2.5, 7.88, 8, 'metal', 0x4b4b4a);
  for (let i = 1; i < 6; i++) caja(15.2, 18.9, i * 0.42, i * 0.42 + 0.03, 7.85, 7.9, 'metal', 0x2f2f2f);

  // shopfront on the left
  caja(0.2, 7.9, 0, 0.25, 1.22, 1.32, 'concreto', 0x8d8579);
  rejilla(0.25, 7.85, 0.25, 2.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.3, { vidrio: 0x66757a, marco: 0xb9bcbc, grosor: 0.06 });
    for (let k = 0; k < 3; k++) {
      pano('frente', a0 + 0.08, a1 - 0.08, 0.85 + k * 0.22, 0.97 + k * 0.22, 1.26, 'liso', 0xaab4b6);
    }
  }, { margenX: 0.03, margenY: 0 });
  caja(0.4, 6.1, 2.4, 3.12, 1.12, 1.32, 'liso', 0x1f2c5c);
  aviso('frente', 0.45, 6.05, 2.44, 3.08, 1.1, 'DENTISALUD V', { fondo: 0x1f2c5c, tinta: 0xf2f4f8 });
  ventana('frente', 6.2, 7.85, 2.4, 3.12, 1.3, { vidrio: 0x66757a, marco: 0xb9bcbc, grosor: 0.06 });

  // glazed entrance hall
  caja(8, 12.7, 0, 0.15, 0.8, 2.2, 'liso', 0x8d5442);
  ventana('frente', 8.05, 12.65, 2.4, 3.15, 2.2, { vidrio: 0x566469, marco: 0xb9bcbc, nx: 3, ny: 1 });
  rejilla(8.05, 12.65, 0.15, 2.4, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 2.2, { vidrio: 0x566469, marco: 0xb9bcbc, nx: i === 1 ? 2 : 1, ny: 1 });
    for (let k = 0; k < 6; k++) {
      pano('frente', a0 + 0.1, a1 - 0.1, 0.6 + k * 0.24, 0.68 + k * 0.24, 2.16, 'liso', 0xa3adaf);
    }
  }, { margenX: 0, margenY: 0 });
  caja(10.28, 10.32, 0.95, 1.5, 2.08, 2.2, 'metal', 0xd0d2d2);

  // building name on the brick wall beside the entrance
  aviso('frente', 12.8, 14.5, 2.2, 2.62, 0.68, 'PALOVERDE', { fondo: BR, tinta: 0x1c1a19 });

  // ---------- side light wells ----------
  for (let f = 0; f < 5; f++) {
    const y0 = SILL + f * PASO, y1 = y0 + 1.5;
    ventana('der', 10.7, 13.2, y0, y1, 16.2, { vidrio: MEDIO, marco: MARCO, nx: 2, ny: 1 });
    ventana('izq', 10.7, 13.2, y0, y1, 3.9, { vidrio: MEDIO, marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', 17.2, 18.8, y0, y1, 13.9, { vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1 });
    ventana('frente', 1.2, 2.8, y0, y1, 13.9, { vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- back facade ----------
  for (let f = 0; f < 5; f++) {
    const y0 = SILL + f * PASO, y1 = y0 + HV;
    for (let c = 0; c < 6; c++) {
      const a0 = vanos[c][0], a1 = vanos[c][1];
      ventana('fondo', a0, a1, y0, y1, 23.6, { vidrio: tonos[f][5 - c], marco: MARCO, nx: 2, ny: 1 });
    }
  }
  for (let c = 0; c < 6; c++) {
    if (c === 2) {
      ventana('fondo', centros[c] - 0.6, centros[c] + 0.6, 0.05, 2.3, 23.6, { vidrio: OSCURO, marco: MARCO });
    } else {
      ventana('fondo', centros[c] - 1.0, centros[c] + 1.0, 1.0, 2.4, 23.6, { vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1 });
    }
  }
}
