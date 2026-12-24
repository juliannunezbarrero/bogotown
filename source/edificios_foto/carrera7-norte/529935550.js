export const medidas = { ancho: 13.7, fondo: 23.0, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9aa92, NEGRO = 0x1d2028, MADERA = 0x94694a, JUNTA = 0x4a3326;
  const VID = 0x46525c, MARCO = 0x17181b, BLANCO = 0xd9d9d6, GRIS = 0x77777a, JB = 0x9c8e78;
  const X0 = 0.15, X1 = 11.85, Y0 = 3.3, YT = 8.9, XW = 7.9;

  // ---- Oblique main facade helpers (o = distance in front of the wall)
  const L = x => x * 1.9 / 11.9;
  const P = (x, y, o) => [x, y, L(x) - o];
  const q = (a, b, y0, y1, o, m, c) => cuad(P(a, y0, o), P(b, y0, o), P(b, y1, o), P(a, y1, o), m, c);
  const barra = (a, b, y0, y1, o, m, c) => {
    q(a, b, y0, y1, o, m, c);
    cuad(P(a, y1, 0), P(b, y1, 0), P(b, y1, o), P(a, y1, o), m, c);
    cuad(P(a, y0, 0), P(b, y0, 0), P(b, y0, o), P(a, y0, o), m, c);
    cuad(P(a, y0, 0), P(a, y1, 0), P(a, y1, o), P(a, y0, o), m, c);
    cuad(P(b, y0, 0), P(b, y1, 0), P(b, y1, o), P(b, y0, o), m, c);
  };

  // ---- Solid volumes
  caja(0.5, 12.95, 0, Y0, 3.5, 22.8, 'concreto', BEIGE);
  caja(X0, 12.95, Y0, YT, 3.5, 22.8, 'concreto', BEIGE);
  caja(X0, X1, Y0, YT, 1.95, 3.5, 'concreto', BEIGE);
  // oblique wedge: roof, soffit and left end
  for (const [y, c] of [[YT, GRIS], [Y0, 0xaaa79f]])
    cuad([X0, y, L(X0)], [X1, y, L(X1)], [X1, y, 1.95], [X0, y, 1.95], 'concreto', c);
  cuad([X0, Y0, L(X0)], [X0, Y0, 1.95], [X0, YT, 1.95], [X0, YT, L(X0)], 'concreto', BEIGE);
  cuad([X0, Y0 - 0.01, 1.95], [X1, Y0 - 0.01, 1.95], [X1, Y0 - 0.01, 3.5], [X0, Y0 - 0.01, 3.5], 'liso', 0xaaa79f);

  // ---- Main facade bands
  q(X0, X1, 3.3, 4.1, 0, 'liso', NEGRO);
  q(X0, XW, 4.1, 5.0, 0, 'concreto', BEIGE);
  q(X0, XW, 5.0, 7.2, 0, 'liso', MARCO);
  q(XW, X1, 4.1, 7.2, 0, 'liso', MADERA);
  q(X0, X1, 7.2, 7.9, 0, 'liso', NEGRO);
  q(X0, X1, 7.9, 8.9, 0, 'concreto', BEIGE);
  // cladding joints
  q(X0, X1, 8.39, 8.41, 0.012, 'liso', JB);
  for (let i = 1; i < 13; i++) {
    const x = X0 + i * 0.9;
    q(x, x + 0.018, 7.9, 8.9, 0.012, 'liso', JB);
    q(x, x + 0.015, 7.2, 7.9, 0.012, 'liso', 0x343842);
    q(x, x + 0.015, 3.3, 4.1, 0.012, 'liso', 0x343842);
  }
  // timber boards with alternating tone, front and right return
  const nb = 11, hb = 3.1 / nb;
  const tonos = [0x94694a, 0x9d7352, 0x8b6245];
  for (let i = 0; i < nb; i++) {
    const y = 4.1 + i * hb, c = tonos[(i * 2) % 3];
    q(XW, X1, y + 0.025, y + hb, 0.03, 'liso', c);
    q(XW, X1, y, y + 0.025, 0.012, 'liso', JUNTA);
    pano('der', 1.9, 3.35, y + 0.025, y + hb, 11.875, 'liso', c);
    pano('der', 1.9, 3.35, y, y + 0.025, 11.865, 'liso', JUNTA);
    const xj = XW + 1.1 + (i % 3) * 0.75;
    q(xj, xj + 0.015, y + 0.025, y + hb, 0.036, 'liso', JUNTA);
  }
  pano('der', 1.9, 3.4, 3.3, 4.1, 11.87, 'liso', NEGRO);
  pano('der', 1.9, 3.4, 7.2, 7.9, 11.87, 'liso', NEGRO);

  // ---- Main facade strip windows: 8 bays with transoms
  const wa = 0.25, wb = XW - 0.05, nw = 8, dw = (wb - wa) / nw, yt = 6.4;
  for (let i = 0; i < nw; i++) {
    const a = wa + i * dw, b = a + dw;
    q(a, b, 5.05, yt, 0.015, 'vidrio', VID);
    if (i === 6) {
      q(a, b, yt, 7.15, 0.015, 'liso', 0x25272b);
      for (let k = 0; k < 6; k++) q(a, b, yt + 0.08 + k * 0.115, yt + 0.12 + k * 0.115, 0.04, 'metal', 0x4a4d52);
    } else q(a, b, yt, 7.15, 0.015, 'vidrio', i < 2 ? 0x2c333a : VID);
    if (i === 2 || i === 4) { // open awning panes
      cuad(P(a + 0.05, 7.1, 0.07), P(b - 0.05, 7.1, 0.07), P(b - 0.05, 6.55, 0.5), P(a + 0.05, 6.55, 0.5), 'vidrio', 0xa9b8c2);
      cuad(P(a + 0.05, 6.6, 0.47), P(b - 0.05, 6.6, 0.47), P(b - 0.05, 6.54, 0.51), P(a + 0.05, 6.54, 0.51), 'metal', MARCO);
    }
  }
  // window artwork
  q(wa + 0.05, wa + 2 * dw - 0.05, 5.1, 6.35, 0.03, 'liso', 0xa9d3c4);
  q(wa + 0.05, wa + 2 * dw - 0.05, 5.1, 5.45, 0.035, 'liso', 0x6fa548);
  q(wa + 0.65, wa + 1.15, 5.35, 6.1, 0.04, 'liso', 0xe2c33c);
  q(wa + 0.72, wa + 1.05, 5.9, 6.25, 0.045, 'liso', 0x3b2c25);
  q(wa + 2 * dw + 0.05, wa + 3 * dw - 0.05, 5.1, 6.35, 0.03, 'liso', 0xd5e6e2);
  q(wa + 2 * dw + 0.2, wa + 3 * dw - 0.2, 5.65, 5.85, 0.04, 'liso', 0x2f7a58);
  for (let i = 0; i <= nw; i++) {
    const x = wa + i * dw;
    barra(x - 0.035, x + 0.035, 5.0, 7.2, 0.07, 'metal', MARCO);
  }
  for (const y of [5.0, yt - 0.03, 7.13]) barra(X0, XW, y, y + 0.07, 0.075, 'metal', MARCO);

  // ---- VANPAN signs, built from strokes
  const letras = {
    V: [[0, 1, 0.38, 0], [0.38, 0, 0.76, 1]],
    A: [[0, 0, 0.38, 1], [0.38, 1, 0.76, 0], [0.18, 0.32, 0.58, 0.32]],
    N: [[0.06, 0, 0.06, 1], [0.06, 1, 0.7, 0], [0.7, 0, 0.7, 1]],
    P: [[0.08, 0, 0.08, 1], [0.08, 0.95, 0.52, 0.95], [0.52, 0.95, 0.68, 0.72], [0.68, 0.72, 0.52, 0.45], [0.52, 0.45, 0.08, 0.45]]
  };
  const rotulo = (map, ancho, alto) => {
    const paso = ancho / 6;
    for (let capa = 0; capa < 2; capa++) {
      const w = capa ? 0.075 : 0.135, col = capa ? 0xe8cf2e : 0x3a2415;
      'VANPAN'.split('').forEach((ch, i) => {
        for (const [ax, ay, bx, by] of letras[ch]) {
          const x0 = (i + ax * 1.08) * paso, x1 = (i + bx * 1.08) * paso, y0 = ay * alto, y1 = by * alto;
          const d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d * w, uy = (y1 - y0) / d * w;
          const e = 0.6;
          cuad(map(x0 - ux * e - uy, y0 - uy * e + ux, capa), map(x1 + ux * e - uy, y1 + uy * e + ux, capa),
               map(x1 + ux * e + uy, y1 + uy * e - ux, capa), map(x0 - ux * e + uy, y0 - uy * e - ux, capa), 'liso', col);
        }
      });
    }
  };
  barra(X0, 5.9, 3.4, 4.75, 0.18, 'liso', BLANCO);
  rotulo((s, y, c) => P(0.55 + s, 3.75 + y, 0.195 + c * 0.015), 3.9, 0.78);
  caja(0.04, 0.16, 3.4, 4.75, -0.15, 7.2, 'liso', BLANCO);
  rotulo((s, y, c) => [0.028 - c * 0.014, 3.75 + y, 5.8 - s], 4.2, 0.78);

  // ---- Recessed ground floor, main street
  pano('frente', 0.5, 6.7, 0, 3.3, 3.48, 'liso', 0x1b1b1d);
  ventana('frente', 0.6, 2.6, 0.15, 2.4, 3.47, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 2.7, 4.5, 0.05, 2.4, 3.47, {vidrio: 0x39434b, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.6, 6.6, 0.15, 2.4, 3.47, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 0.6, 3.9, 2.5, 3.2, 3.47, {vidrio: 0x2c333a, marco: MARCO, nx: 4});
  for (let i = 0; i < 2; i++) {
    const a = 4.05 + i * 1.3;
    pano('frente', a, a + 1.2, 2.5, 3.2, 3.45, 'liso', 0x4a2b1e);
    pano('frente', a + 0.15, a + 1.0, 2.6, 2.88, 3.44, 'liso', 0xc98a45);
    pano('frente', a + 0.35, a + 0.8, 2.85, 3.05, 3.43, 'liso', 0xd9c7a0);
  }
  pano('frente', 5.0, 5.35, 1.3, 1.85, 3.4, 'liso', 0xe4e4de);
  for (let i = 1; i < 6; i++) pano('frente', 6.7 + i, 6.715 + i, 0, 3.3, 3.485, 'liso', JB);
  for (const y of [1.1, 2.2]) pano('frente', 6.7, 12.95, y, y + 0.015, 3.485, 'liso', JB);

  // ---- Left facade: front section with strip windows
  pano('izq', 0.05, 9, 7.2, 7.9, 0.135, 'liso', NEGRO);
  pano('izq', 7.2, 22.8, 3.3, 4.1, 0.135, 'liso', NEGRO);
  pano('izq', 0.05, 9, 8.39, 8.41, 0.138, 'liso', JB);
  for (let i = 0; i < 4; i++)
    ventana('izq', 0.2 + i * 2.15, 2.3 + i * 2.15, 5.0, 7.2, 0.14, {vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
  pano('izq', 0.35, 2.15, 5.1, 6.05, 0.1, 'liso', 0xd5e6e2);
  pano('izq', 0.6, 1.9, 5.5, 5.72, 0.09, 'liso', 0x2f7a58);
  pano('izq', 2.5, 4.3, 5.1, 6.05, 0.1, 'liso', 0xa9d3c4);
  pano('izq', 2.5, 4.3, 5.1, 5.4, 0.095, 'liso', 0x6fa548);
  pano('izq', 3.1, 3.6, 5.3, 5.98, 0.09, 'liso', 0xe2c33c);

  // ---- Left facade: tall black section with timber panels
  pano('izq', 9, 22.8, 4.8, 8.9, 0.135, 'liso', NEGRO);
  for (const [a, b] of [[12.3, 14.1], [19.2, 21.1]]) {
    caja(0.07, 0.2, 4.8, 10.1, a, b, 'liso', MADERA);
    for (let i = 1; i < 19; i++) pano('izq', a, b, 4.8 + i * 0.28, 4.825 + i * 0.28, 0.06, 'liso', JUNTA);
  }
  rejilla(14.2, 19.1, 5.0, 7.0, 3, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 0.13, {vidrio: 0x353e46, marco: MARCO, nx: 2, ny: 2, saliente: 0.05});
  }, {margenX: 0.04, margenY: 0});
  for (let i = 1; i < 10; i++) pano('izq', 9 + i * 1.38, 9.015 + i * 1.38, 7.2, 11.1, 0.125, 'liso', 0x30343c);

  // ---- Left facade: ground floor
  pano('izq', 3.5, 21.5, 0, 3.3, 0.48, 'liso', 0x1f2023);
  for (let i = 0; i < 3; i++)
    ventana('izq', 3.7 + i * 2.6, 6.2 + i * 2.6, 0.15, 3.1, 0.47, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  for (let i = 0; i < 4; i++) {
    const a = 12.0 + i * 2.3;
    ventana('izq', a, a + 2.15, 0.15, 2.4, 0.47, {vidrio: VID, marco: MARCO, nx: 2});
    pano('izq', a, a + 2.15, 2.5, 3.2, 0.45, 'liso', i % 2 ? 0x7a2f22 : 0x4a2b1e);
    pano('izq', a + 0.3, a + 1.0, 2.6, 3.0, 0.44, 'liso', 0xcf9550);
    pano('izq', a + 1.15, a + 1.85, 2.65, 3.05, 0.44, 'liso', 0xd8b98a);
  }

  // ---- Set-back third floor
  caja(0.2, 12.9, YT, 11.1, 9.05, 22.75, 'liso', NEGRO);
  pano('frente', X0, 12.95, YT, 12.3, 9.0, 'liso', 0x2a2c31);
  for (const [x, c] of [[X0, NEGRO], [12.95, BEIGE]]) {
    cuad([x, YT, 9], [x, YT, 18], [x, 12.0, 18], [x, 12.3, 9], 'liso', c);
    cuad([x, YT, 18], [x, YT, 22.8], [x, 11.2, 22.8], [x, 12.0, 18], 'liso', c);
  }
  pano('fondo', X0, 12.95, YT, 11.2, 22.8, 'concreto', BEIGE);
  // glazed front with timber infill
  ventana('frente', 0.4, 3.0, 9.1, 12.0, 8.99, {vidrio: 0x71828e, marco: MARCO, nx: 3, ny: 2});
  caja(3.1, 4.5, YT, 12.1, 8.92, 9.05, 'liso', MADERA);
  for (let i = 1; i < 11; i++) pano('frente', 3.1, 4.5, 8.9 + i * 0.29, 8.925 + i * 0.29, 8.91, 'liso', JUNTA);
  ventana('frente', 4.6, 6.3, 9.1, 12.0, 8.99, {vidrio: 0x71828e, marco: MARCO, nx: 2});
  caja(6.45, 6.8, YT, 12.25, 8.85, 9.05, 'liso', NEGRO);
  ventana('frente', 6.95, 9.8, 9.1, 12.0, 8.99, {vidrio: 0x8798a3, marco: MARCO, nx: 2, ny: 2});
  ventana('frente', 9.95, 12.8, 9.1, 12.0, 8.99, {vidrio: 0x8798a3, marco: MARCO, nx: 2, ny: 2});
  // sloping roof with front eave
  caja(0.1, 12.95, 12.2, 12.34, 8.45, 9.1, 'metal', 0x3a3c40);
  inclinado(0.1, 12.95, 12.36, 8.45, 12.05, 18, 'metal', 0x6d7073);
  inclinado(0.1, 12.95, 12.05, 18, 11.24, 22.8, 'metal', 0x6d7073);
  for (const x of [0.1, 12.95]) {
    cuad([x, 12.2, 8.45], [x, 11.9, 18], [x, 12.05, 18], [x, 12.36, 8.45], 'metal', 0x3a3c40);
    cuad([x, 11.9, 18], [x, 11.09, 22.8], [x, 11.24, 22.8], [x, 12.05, 18], 'metal', 0x3a3c40);
  }

  // ---- Terrace glass balustrade
  const nr = 9, dr = (X1 - 0.35) / nr;
  for (let i = 0; i <= nr; i++) {
    const x = 0.25 + i * dr, z = L(x) + 0.12;
    caja(x - 0.02, x + 0.02, YT, YT + 0.65, z - 0.02, z + 0.02, 'metal', 0xa9adb0);
    if (i < nr) {
      const b = x + dr;
      cuad([x, YT, z], [b, YT, L(b) + 0.12], [b, YT + 0.55, L(b) + 0.12], [x, YT + 0.55, z], 'vidrio', 0xaabdc8);
    }
  }
  baranda('izq', 0.2, 8.9, YT, 0.25, {alto: 0.6, color: 0xa9adb0, vidrio: 0xaabdc8});
  baranda('der', 2.05, 3.5, YT, 11.75, {alto: 0.6, color: 0xa9adb0, vidrio: 0xaabdc8});

  // ---- Rear facade (inferred)
  rejilla(0.8, 12.4, 4.7, 7.1, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 22.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.45, margenY: 0.2});
  rejilla(0.8, 12.4, 9.2, 10.9, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 22.8, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.45, margenY: 0.1});
  pano('fondo', 5.8, 7.0, 0, 2.3, 22.82, 'metal', 0x44474b);
}
