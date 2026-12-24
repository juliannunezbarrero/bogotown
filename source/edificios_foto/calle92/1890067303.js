export const medidas = { ancho: 23.2, fondo: 28.4, alto: 30.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb06a4b, LAD2 = 0xa86246, CON = 0xa3a096, CON2 = 0x8d8a81, NEG = 0x1d1d20, VID = 0x8a9ea8, VOS = 0x4a565c;
  const P = 3.1, F = n => 3.9 + (n - 2) * P;
  const XL = 1.4, XM = 6.2, XB = 17.6, XR = 22.9, TOP = F(10);
  const op = (nx, ny, v) => ({ vidrio: v || VID, marco: NEG, nx: nx || 1, ny: ny || 1 });
  const sof = (x0, x1, z0, z1, y, m, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- main masses ----------
  caja(XL, XR, 3.5, TOP, 2, 12.2, 'ladrillo', LAD);
  caja(2, XR, 0, TOP, 12.2, 26.4, 'ladrillo', LAD);
  caja(7.8, XR, 0, TOP, 26.4, 27.9, 'ladrillo', LAD);

  // ---------- ground floor, set back below the brick volume ----------
  caja(1.9, 14.2, 0, 3.5, 0.9, 12.2, 'ladrillo', LAD2);
  caja(14.2, 21.4, 0, 3.5, 2.8, 7, 'liso', 0x35332f);
  caja(14.2, XR, 0, 3.5, 7, 12.2, 'ladrillo', LAD2);
  sof(XL, XR, 0, 7, 3.49, 'concreto', CON);
  sof(XL, 1.9, 7, 12.2, 3.49, 'concreto', CON);
  ventana('frente', 5.3, 7.0, 0.35, 3.2, 0.9, op(2, 1, VOS));
  ventana('frente', 8.7, 9.3, 0.35, 3.2, 0.9, op(1, 1, VOS));
  ventana('frente', 14.25, 19.4, 0.05, 3.42, 2.8, op(4, 1, VOS));
  ventana('frente', 20.3, 21.38, 0.05, 3.42, 2.8, op(1, 1, VOS));
  caja(19.4, 20.3, 0, 3.5, 2.4, 2.8, 'ladrillo', LAD2);
  ventana('der', 2.85, 6.95, 0.05, 3.42, 21.4, op(4, 1, VOS));

  // low wing on the left
  caja(0, 1.95, 0, 4.7, 3.6, 12.2, 'ladrillo', LAD);
  caja(0, 1.4, 4.7, 4.8, 3.6, 12.2, 'concreto', CON);
  ventana('frente', 0.2, 1.25, 0.05, 2.9, 3.6, op(1, 1, VOS));

  // ---------- main facade: brick layer with real openings ----------
  const fila = (n, x0, x1, hs) => {
    const y = F(n);
    let x = x0;
    for (const [a, b, h0, h1] of hs) {
      if (a > x + 0.01) caja(x, a, y, y + P, 0, 0.4, 'ladrillo', LAD);
      if (h0 > 0) caja(a, b, y, y + h0, 0, 0.4, 'ladrillo', LAD);
      caja(a, b, y + h1, y + P, 0, 0.4, 'ladrillo', LAD);
      sof(a, b, 0, 0.4, y + h1, 'concreto', CON2);
      x = b;
    }
    if (x < x1 - 0.01) caja(x, x1, y, y + P, 0, 0.4, 'ladrillo', LAD);
  };
  const fondoMuro = (n, x0, x1, z) => caja(x0, x1, F(n), F(n) + P, z, 2, 'ladrillo', LAD);
  const cols = [[7.65, 9.55], [10.75, 12.65], [13.95, 15.8]];
  const S = 0.95, T = 2.8;
  const hueco = (c, h0) => [c[0], c[1], h0 === undefined ? S : h0, T];
  const vent = (n, c) => {
    const y = F(n);
    ventana('frente', c[0], c[1], y + S, y + S + 0.45, 0.4, op(1, 1));
    ventana('frente', c[0], c[1], y + S + 0.45, y + T, 0.4, op(1, 1));
  };

  caja(XL, XB, 3.5, F(2), 0, 2, 'ladrillo', LAD);
  for (let n = 3; n <= 9; n++) caja(XL + 0.02, XB, F(n) - 0.3, F(n), 0.02, 2, 'concreto', CON);

  // storey 2
  fila(2, XL, XB, cols.map(c => hueco(c)));
  fondoMuro(2, XL, XB, 0.4);
  cols.forEach(c => vent(2, c));
  caja(6.2, 7.15, 5.1, 5.65, -0.04, 0, 'concreto', 0xc9b19b);

  // storeys 3 and 4: left loggias with projecting concrete balconies
  for (const n of [3, 4]) {
    const y = F(n);
    fila(n, XL, XB, [[2.6, 6.2, 0, 2.7]].concat(cols.map(c => hueco(c, n === 4 ? 0 : S))));
    fondoMuro(n, XL, 2.6, 0.4);
    fondoMuro(n, 6.2, XB, 0.4);
    fondoMuro(n, 2.6, 6.2, 1.1);
    sof(2.6, 6.2, 0.4, 1.1, y + 2.7, 'concreto', CON);
    ventana('frente', 2.65, 6.15, y + 0.03, y + 2.66, 1.1, op(3, 1));
    cols.forEach(c => {
      vent(n, c);
      if (n === 4) caja(c[0], c[1], y, y + S, 0.08, 0.4, 'concreto', CON);
    });
    caja(2.6, 6.3, y - 0.5, y - 0.2, -0.12, 0.02, 'concreto', CON2);
    caja(2.45, 6.4, y - 0.2, y, -0.95, 0.02, 'concreto', CON);
    sof(2.45, 6.4, -0.95, 0, y - 0.2, 'concreto', CON2);
    caja(2.45, 6.4, y, y + 0.4, -0.95, -0.8, 'concreto', CON);
    caja(2.45, 2.6, y, y + 0.4, -0.8, 0, 'concreto', CON);
    caja(6.25, 6.4, y, y + 0.4, -0.8, 0, 'concreto', CON);
    baranda('frente', 2.5, 6.35, y + 0.4, -0.87, { alto: 0.65, color: NEG, cada: 0.35 });
    baranda('izq', -0.87, 0, y + 0.4, 2.52, { alto: 0.65, color: NEG, cada: 0.35 });
    baranda('der', -0.87, 0, y + 0.4, 6.33, { alto: 0.65, color: NEG, cada: 0.35 });
  }

  // storey 5: ribbon window on the right
  fila(5, XM, XB, [[7.2, XB, S, T]]);
  fondoMuro(5, XM, XB, 0.4);
  ventana('frente', 7.2, XB, F(5) + S, F(5) + T, 0.4, op(8, 1));
  baranda('frente', 7.25, XB - 0.05, F(5) + S, 0.12, { alto: 0.3, color: NEG, cada: 1.3 });

  // storey 6: ribbon window on the left
  fila(6, XL, XB, [[1.7, 9.55, S, T], hueco(cols[1]), hueco(cols[2])]);
  fondoMuro(6, XL, XB, 0.4);
  ventana('frente', 1.7, 9.55, F(6) + S, F(6) + T, 0.4, op(5, 1));
  baranda('frente', 1.75, 9.5, F(6) + S, 0.12, { alto: 0.3, color: NEG, cada: 1.3 });
  vent(6, cols[1]);
  vent(6, cols[2]);

  // storeys 7 and 8: punched windows; storey 9: ribbon
  for (const n of [7, 8]) {
    fila(n, XM, XB, cols.map(c => hueco(c)));
    fondoMuro(n, XM, XB, 0.4);
    cols.forEach(c => vent(n, c));
  }
  fila(9, XM, XB, [[7.65, 15.8, S, T]]);
  fondoMuro(9, XM, XB, 0.4);
  ventana('frente', 7.65, 15.8, F(9) + S, F(9) + T, 0.4, op(6, 1));

  // open left corner terraces
  for (const n of [5, 7, 8, 9]) {
    const y = F(n);
    caja(XL, XM, y, y + P, 1.6, 2, 'ladrillo', LAD);
    ventana('frente', XL + 0.2, XM - 0.1, y + 0.03, y + 2.7, 1.6, op(4, 1));
    sof(XL, XM, 0, 1.6, y + P - 0.31, 'concreto', CON);
    if (n < 8) {
      caja(XL, XM, y, y + 0.7, 0, 0.2, 'ladrillo', LAD);
      caja(XL, XL + 0.2, y, y + 0.7, 0.2, 1.6, 'ladrillo', LAD);
      baranda('frente', XL + 0.05, XM, y + 0.7, 0.1, { alto: 0.3, color: NEG, cada: 0.8 });
      baranda('izq', 0.1, 1.6, y + 0.7, XL + 0.1, { alto: 0.3, color: NEG, cada: 0.8 });
    } else {
      caja(XL, 6.4, y - 0.3, y, -0.8, 0.05, 'concreto', CON);
      sof(XL, 6.4, -0.8, 0.05, y - 0.3, 'concreto', CON2);
      caja(XL, 6.4, y, y + 0.4, -0.8, -0.65, 'concreto', CON);
      caja(XL, XL + 0.15, y, y + 0.4, -0.65, 1.6, 'concreto', CON);
      caja(6.25, 6.4, y, y + 0.4, -0.65, 0, 'concreto', CON);
      const o = n === 9 ? { alto: 0.65, color: NEG, vidrio: 0xa9bcc4 } : { alto: 0.65, color: NEG, cada: 0.35 };
      baranda('frente', XL + 0.05, 6.35, y + 0.4, -0.72, o);
      baranda('izq', -0.72, 1.6, y + 0.4, XL + 0.08, o);
      baranda('der', -0.72, 0, y + 0.4, 6.32, o);
    }
  }
  caja(XL, XM, TOP - 0.3, TOP, 0, 2, 'concreto', CON);

  // ---------- right corner ----------
  // tall concrete column, storey 2 glazed corner
  caja(21.7, XR, 0, F(3) - 0.45, 0.1, 1.4, 'concreto', CON);
  caja(XB, 23.05, 3.5, 4.1, 0.3, 6.6, 'concreto', CON);
  sof(XB, 23.05, 0.3, 6.6, 3.48, 'concreto', CON);
  caja(XB, 21.7, 4.1, F(3) - 0.45, 0.55, 2, 'concreto', CON2);
  caja(21.7, XR, 4.1, F(3) - 0.45, 1.4, 2, 'concreto', CON);
  ventana('frente', XB + 0.05, 21.0, 4.15, F(3) - 0.5, 0.55, op(3, 1));
  baranda('frente', XB + 0.05, 21.65, 4.1, 0.38, { alto: 0.9, color: NEG, cada: 0.35 });
  ventana('der', 1.6, 6.4, 4.15, F(3) - 0.5, XR, op(4, 1));
  baranda('der', 1.45, 6.5, 4.1, 23.0, { alto: 0.9, color: NEG, cada: 0.35 });

  for (let n = 3; n <= 9; n++) {
    const y = F(n);
    // glazing behind the terrace and the side ribbon
    ventana('frente', 17.9, 20.8, y + 0.03, y + 2.55, 2, op(3, 1));
    caja(20.9, 21.7, y, y + P - 0.45, 1.7, 2, 'concreto', CON);
    ventana('frente', 21.8, 22.8, y + 0.7, y + 2.55, 2, op(1, 1));
    ventana('der', 2.05, 6.4, y + (n < 6 ? 0.65 : 0.8), y + 2.62, XR, op(4, 1));
    if (n < 6) {
      caja(XB, 23.2, y - 0.45, y, -0.6, 2, 'concreto', CON);
      sof(XB, 23.2, -0.6, 2, y - 0.45, 'concreto', CON);
      caja(XB, 23.2, y, y + 0.55, -0.6, -0.4, 'concreto', CON);
      caja(XB, XB + 0.2, y, y + 0.55, -0.4, 0, 'concreto', CON);
      caja(23.0, 23.2, y, y + 0.55, -0.4, 2, 'concreto', CON);
      caja(XR, 23.2, y - 0.45, y + 0.55, 2, 6.6, 'concreto', CON);
      sof(XR, 23.2, 2, 6.6, y - 0.45, 'concreto', CON);
      baranda('frente', XB + 0.05, 23.1, y + 0.55, -0.5, { alto: 0.6, color: NEG, cada: 0.35 });
      baranda('der', -0.5, 6.5, y + 0.55, 23.1, { alto: 0.6, color: NEG, cada: 0.35 });
    } else {
      caja(XB, XR, y - 0.45, y, 0.25, 2, 'concreto', CON);
      caja(XB, XR, y - 0.45, y + 0.75, 0, 0.25, 'ladrillo', LAD);
      caja(XR - 0.25, XR + 0.02, y - 0.45, y + 0.75, 0.25, 2, 'ladrillo', LAD);
      sof(XB, XR, 0, 2, y - 0.46, 'concreto', CON);
      baranda('frente', XB + 0.05, XR - 0.1, y + 0.75, 0.12, { alto: 0.28, color: NEG, cada: 0.8 });
      baranda('der', 0.12, 2, y + 0.75, XR - 0.12, { alto: 0.28, color: NEG, cada: 0.8 });
    }
  }
  // pergola above the top corner terrace
  caja(XB, XR, TOP - 0.35, TOP, 0, 0.22, 'concreto', CON);
  caja(XR - 0.22, XR, TOP - 0.35, TOP, 0.22, 2, 'concreto', CON);
  sof(XB, XR, 0, 0.22, TOP - 0.35, 'concreto', CON2);
  sof(XR - 0.22, XR, 0.22, 2, TOP - 0.35, 'concreto', CON2);
  for (let i = 0; i < 9; i++) {
    const x = XB + 0.4 + i * 0.52;
    caja(x, x + 0.12, TOP - 0.28, TOP - 0.02, 0.2, 2, 'concreto', CON);
    sof(x, x + 0.12, 0.2, 2, TOP - 0.28, 'concreto', CON2);
  }

  // ---------- right side: mostly blank brick ----------
  for (const n of [6, 7, 8]) ventana('der', 8.3, 9.3, F(n) + 1.1, F(n) + 2.3, XR, op(1, 1, VOS));
  ventana('der', 11.5, 15.0, F(9) + 1.7, F(9) + 2.4, XR, op(3, 1, VOS));
  ventana('der', 12.5, 15.5, F(3) + 1.3, F(3) + 2.3, XR, op(2, 1, VOS));
  caja(XR, XR + 0.08, F(3) + 1.3, F(3) + 2.3, 15.6, 20.5, 'concreto', CON);
  ventana('der', 13, 15, F(2) + 0.6, F(2) + 2.4, XR, op(1, 1, VOS));
  caja(XR, XR + 0.08, F(2) + 0.6, F(2) + 2.4, 15.1, 16.8, 'concreto', CON);
  ventana('der', 14, 16.6, 0.05, 2.6, XR, op(2, 1, VOS));
  for (let n = 2; n <= 9; n++) ventana('der', 22.5, 24.2, F(n) + 1, F(n) + 2.4, XR, op(2, 1, VOS));

  // ---------- left side ----------
  for (let n = 2; n <= 9; n++) {
    const y = F(n);
    if (n > 2) ventana('izq', 3.4, 4.4, y + 0.9, y + 2.6, XL, op(1, 1));
    ventana('izq', 8, 9.6, y + 1, y + 2.6, XL, op(2, 1));
    ventana('izq', 14.6, 16.6, y + 0.9, y + 2.6, 2, op(2, 1));
    ventana('izq', 20.4, 22.4, y + 0.9, y + 2.6, 2, op(2, 1));
  }

  // ---------- back ----------
  for (let n = 2; n <= 9; n++) {
    const y = F(n);
    ventana('fondo', 3.4, 6.4, y + 0.9, y + 2.7, 26.4, op(3, 1));
    ventana('fondo', 9.2, 11.4, y + 0.9, y + 2.7, 27.9, op(2, 1));
    ventana('fondo', 13.2, 17.2, y + 0.9, y + 2.7, 27.9, op(4, 1));
    ventana('fondo', 19.2, 21.4, y + 0.9, y + 2.7, 27.9, op(2, 1));
  }
  ventana('fondo', 9.2, 11.4, 0.1, 2.6, 27.9, op(2, 1, VOS));
  ventana('fondo', 13.2, 17.2, 0.1, 2.6, 27.9, op(4, 1, VOS));

  // ---------- roof and parapets ----------
  const H = TOP + 0.6;
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, H, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, H, H + 0.06, z0, z1, 'concreto', CON);
  };
  techo(XM, XB, 0, 2, TOP + 0.02, 'concreto', CON2);
  techo(XL, XR, 2, 12.2, TOP + 0.02, 'concreto', CON2);
  techo(2, XR, 12.2, 26.4, TOP + 0.02, 'concreto', CON2);
  techo(7.8, XR, 26.4, 27.9, TOP + 0.02, 'concreto', CON2);
  pret(XM, XB, 0, 0.3);
  pret(XM, XM + 0.3, 0.3, 2.3);
  pret(XB - 0.3, XB, 0.3, 2.3);
  pret(XL, XM, 2, 2.3);
  pret(XB, XR, 2, 2.3);
  pret(XR - 0.3, XR, 2.3, 27.9);
  pret(XL, XL + 0.3, 2.3, 12.2);
  pret(XL, 2.3, 11.9, 12.2);
  pret(2, 2.3, 12.2, 26.4);
  pret(2.3, 8.1, 26.1, 26.4);
  pret(7.8, 8.1, 26.4, 27.9);
  pret(8.1, XR - 0.3, 27.6, 27.9);
  // lift and stair housing, set well back
  caja(9.5, 14.5, TOP, 30.5, 12, 18, 'ladrillo', LAD2);
  caja(9.4, 14.6, 30.4, 30.6, 11.9, 18.1, 'concreto', CON);
  ventana('der', 14, 15, TOP + 0.05, 30.3, 14.5, op(1, 1, VOS));
}
