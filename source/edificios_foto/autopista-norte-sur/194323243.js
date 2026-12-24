export const medidas = { ancho: 30.1, fondo: 19.7, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 30.1, B = 19.6, R = 0.35;
  const BL = 0xeceef1, BL2 = 0xe2e5e9, SOF = 0xd3d6da, JUN = 0xcdd1d6;
  const VID = 0x46535f, VOSC = 0x2b343b, MAR = 0xe6e8ea, PERS = 0xd9dcdf, LAD = 0xa8604a;
  const Y1 = 3.3, YS = 7.4, YT = 17.0;
  const XC = 7.3, XR = 17.3, XB = 22.6;

  // underside of projecting volumes
  const sofito = (x0, x1, z0, z1, y, c = SOF) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- main volumes ----------
  caja(0, W, YS, 20.2, R, B, 'concreto', BL);
  caja(0, XR, Y1, YS, R, B, 'concreto', BL);
  caja(0, XR, 0, Y1, 1.8, B, 'concreto', BL);
  caja(XR, XB, 0, YS, 4.8, B, 'concreto', BL);
  caja(XB, W, 0, YS, 1.8, B, 'concreto', BL);
  sofito(0, XR, 0, 1.8, Y1 - 0.01);
  sofito(XR, W, 0, 4.8, YS - 0.01);

  // ---------- facade wall with recessed windows ----------
  let n = 0;
  const fila = (x0, x1, y0, y1, v0, v1, vs, zf, op = {}) => {
    caja(x0, x1, y0, v0, zf, R, 'concreto', BL);
    caja(x0, x1, v1, y1, zf, R, 'concreto', BL);
    sofito(x0, x1, zf, R, v1 - 0.005);
    let x = x0;
    for (const [a, b] of vs) {
      if (a - x > 0.01) caja(x, a, v0, v1, zf, R, 'concreto', BL);
      ventana('frente', a, b, v0, v1, R, { vidrio: VID, marco: MAR, grosor: 0.06, nx: op.nx || 1, ny: op.ny || 1 });
      n++;
      if (op.pers) {
        const k = (n * 7 + (n % 5) * 3) % 10;
        const f = k < 2 ? 0.93 : k < 4 ? 0.5 : k < 7 ? 0.2 : 0;
        if (f > 0) caja(a + 0.06, b - 0.06, v1 - (v1 - v0) * f, v1 - 0.02, R - 0.08, R, 'liso', PERS);
      }
      x = b;
    }
    if (x1 - x > 0.01) caja(x, x1, v0, v1, zf, R, 'concreto', BL);
  };

  const pares = (x0, x1, m) => {
    const r = [], w = (x1 - x0) / m;
    for (let i = 0; i < m; i++) {
      const c = x0 + w * (i + 0.5);
      r.push([c - 1.28, c - 0.18], [c + 0.18, c + 1.28]);
    }
    return r;
  };

  // Second floor, left panel with its small windows
  caja(0, XC, Y1, 4.65, 0, R, 'concreto', BL);
  sofito(0, XC, -0.15, 0, 4.65);
  fila(0, XC, 4.65, YS, 5.85, 6.55,
    [[0.65, 1.25], [1.5, 2.1], [3.55, 4.15], [5.4, 6.0], [6.3, 6.9]], -0.15);

  // Second floor, centre: three large windows
  const grandes = [];
  for (let i = 0; i < 3; i++) {
    const c = XC + (XR - XC) / 3 * (i + 0.5);
    grandes.push([c - 1.25, c + 1.25]);
  }
  fila(XC, XR, Y1, YS, 4.2, 6.8, grandes, 0, { nx: 3 });

  // Floors 3 to 5
  for (let f = 0; f < 3; f++) {
    const y0 = YS + 3.2 * f, y1 = y0 + 3.2, v0 = y0 + 1.0, v1 = v0 + 1.65;
    fila(0, XC, y0, y1, v0, v1, [[1.45, 2.5], [5.9, 6.95]], -0.15, { pers: 1 });
    fila(XC, XR, y0, y1, v0, v1, pares(XC, XR, 3), 0, { pers: 1 });
    fila(XR, 27.1, y0, y1, v0, v1, pares(XR, 27.1, 3), 0, { pers: 1 });
    const yb = f === 0 ? y0 + 0.5 : y0;
    if (f === 0) {
      caja(27.1, 29.2, y0, yb, 0, R, 'concreto', BL);
      sofito(27.1, 29.2, -0.12, 0, yb);
    }
    fila(27.1, 29.2, yb, y1, v0, v1, [[27.6, 28.7]], -0.12, { pers: 1 });
    caja(29.2, W, y0, y1, 0, R, 'concreto', BL);
    // cast joints
    pano('frente', XC, 27.1, v0 - 0.1, v0 - 0.07, -0.01, 'liso', JUN);
    pano('frente', 0, XC, v0 - 0.1, v0 - 0.07, -0.16, 'liso', JUN);
    pano('frente', 29.2, W, v0 - 0.1, v0 - 0.07, -0.01, 'liso', JUN);
  }
  for (const x of [3.3, 5.0]) pano('frente', x, x + 0.03, 4.7, 16.95, -0.16, 'liso', JUN);
  for (const x of [10.63, 13.97, 17.3, 20.57, 23.83])
    pano('frente', x, x + 0.03, YS + 0.05, 16.95, -0.01, 'liso', JUN);

  // Sixth floor: continuous row of narrow windows and fins
  const alt = [[0.15, 1.1], [1.52, 2.47]];
  for (let i = 0; i < 18; i++) alt.push([5.2 + 1.37 * i, 6.15 + 1.37 * i]);
  fila(0, W, YT, 19.6, 17.8, 19.35, alt, 0, { pers: 1, ny: 2 });
  for (let i = 0; i <= 18; i++) {
    const x = 4.99 + 1.37 * i;
    caja(x - 0.06, x + 0.06, 17.8, 19.45, -0.1, 0, 'liso', BL);
  }
  pano('frente', 0, W, 17.12, 17.15, -0.01, 'liso', JUN);

  // ---------- parapet and roof ----------
  caja(0, W, 19.6, 21.3, 0, R, 'concreto', BL2);
  for (const [a, b] of [[0, 15.3], [17.6, W]]) {
    caja(a, b, 20.1, 21.15, -0.4, 0, 'concreto', BL2);
    sofito(a, b, -0.4, 0, 20.1);
    caja(a, b, 20.0, 20.12, -0.46, 0, 'liso', SOF);
    for (let x = a + 1.4; x < b - 0.5; x += 3.1) {
      caja(x, x + 0.14, 20.3, 20.44, -0.62, -0.4, 'liso', 0xb9bcbd);
      pano('frente', x - 0.05, x + 0.2, 20.13, 20.3, -0.41, 'liso', 0xbfc1c0);
    }
  }
  caja(0, 0.25, 20.2, 21.3, R, B, 'concreto', BL2);
  caja(W - 0.25, W, 20.2, 21.3, R, B, 'concreto', BL2);
  caja(0.25, W - 0.25, 20.2, 21.3, B - 0.25, B, 'concreto', BL2);
  techo(0.25, W - 0.25, R, B - 0.25, 20.22, 'concreto', 0x9c9d9b);
  // low sheet roofing visible above the parapet
  for (const [a, b] of [[1.5, 6.5], [8, 15], [19, 28]]) {
    caja(a, b, 20.2, 21.42, 0.8, 3.6, 'metal', 0x8d9193);
    inclinado(a, b, 21.43, 0.8, 21.7, 3.6, 'metal', 0x777c7f);
    caja(a, b, 21.42, 21.68, 3.5, 3.6, 'metal', 0x8d9193);
  }
  caja(11, 17, 20.2, 22.2, 10, 15, 'concreto', BL2);
  caja(21, 23.5, 20.2, 21.6, 11, 13.5, 'metal', 0xa5a9ab);

  // ---------- recessed ground floor, left and centre ----------
  const G = 1.8;
  const vg = (a, b, y0, y1, nx, ny, p = G) =>
    ventana('frente', a, b, y0, y1, p, { vidrio: VOSC, marco: MAR, nx, ny });
  vg(0.1, 1.15, 0.35, 2.95, 1, 2);
  vg(1.45, 2.75, 0.05, 3.05, 2, 1);
  vg(3.0, 3.75, 0.35, 2.95, 1, 2);
  for (const x of [1.2, 2.78]) caja(x, x + 0.2, 0, Y1, 1.3, G, 'liso', BL);
  caja(3.85, 5.1, 0, Y1, 0.15, G, 'concreto', BL);
  for (let i = 0; i < 5; i++) {
    const x = 5.55 + i * 1.12;
    vg(x, x + 0.85, 0.4, 2.95, 1, 2);
    caja(x + 0.9, x + 1.06, 0, Y1, 1.45, G, 'liso', BL);
  }
  caja(5.1, 11.2, 0, 0.35, 1.4, G, 'concreto', BL2);
  vg(11.35, 12.1, 0.4, 2.95, 1, 1);
  vg(12.9, 17.0, 0.35, 3.0, 4, 1);
  aviso('frente', 0.9, 2.4, 3.52, 3.74, -0.02, 'AV 19 N 104A-33', { fondo: BL, tinta: 0x55595d });

  // ---------- emergency entrance: open double-height recess ----------
  caja(XR, XB, Y1, 3.5, 1.8, 4.8, 'concreto', BL);
  caja(XR, XB, 3.5, 4.2, 1.8, 2.1, 'concreto', BL);
  sofito(XR, XB, 1.8, 4.8, Y1 - 0.01);
  aviso('frente', 19.3, 21.7, 3.5, 3.95, 1.78, 'URGENCIAS', { fondo: BL, tinta: 0xb4b8bd });
  ventana('frente', 20.5, 22.2, 4.4, 6.7, 4.8, { vidrio: VOSC, marco: MAR, nx: 2 });
  caja(XR, XB, 0, 0.16, 1.5, 4.8, 'ladrillo', LAD);
  caja(XR, XB, 0.16, 0.32, 1.9, 4.8, 'ladrillo', LAD);
  vg(17.8, 18.9, 0.5, 2.9, 1, 1, 4.8);
  vg(19.9, 22.1, 0.32, 3.05, 2, 1, 4.8);
  caja(19.9, 22.1, 2.55, 2.67, 4.7, 4.8, 'liso', MAR);
  for (let j = 0; j < 7; j++) {
    const y = 0.65 + j * 0.27;
    pano('frente', 20.05, 20.92, y, y + 0.13, 4.72, 'liso', PERS);
    pano('frente', 21.08, 21.95, y, y + 0.13, 4.72, 'liso', PERS);
  }

  // ---------- right block beneath the overhang ----------
  for (const [a, b] of [[25.2, 26.8], [27.35, 28.95]]) {
    ventana('frente', a, b, 4.35, 6.45, 1.8, { vidrio: 0x7d8a8c, marco: 0xc4c9ca, grosor: 0.05, nx: 7, ny: 9 });
    vg(a, b, 0.95, 2.5, 2, 1);
    caja(a - 0.08, b + 0.08, 0.85, 0.95, 1.68, 1.8, 'liso', BL2);
  }
  caja(25.0, 29.15, 2.95, 3.03, 1.7, 1.8, 'liso', BL2);
  caja(28.95, 29.95, 3.2, 3.52, 1.74, 1.8, 'metal', 0x7f8486);
  for (let j = 0; j < 3; j++)
    pano('frente', 28.98, 29.92, 3.24 + j * 0.09, 3.28 + j * 0.09, 1.73, 'metal', 0xb0b4b6);
  pano('frente', XB, W, 3.75, 3.78, 1.79, 'liso', JUN);
  // recessed downlights in the soffit
  for (const x of [24, 26.5, 29])
    sofito(x, x + 0.2, 0.8, 1.0, YS - 0.025, 0xf7f3e2);

  // ---------- back (inferred, same rhythm) ----------
  for (let f = 0; f < 6; f++) {
    const y = f === 0 ? 1.0 : f === 1 ? 4.6 : 8.4 + 3.2 * (f - 2);
    for (let i = 0; i < 9; i++) {
      const x = 1.2 + i * 3.25;
      ventana('fondo', x, x + 1.5, y, y + 1.6, B, { vidrio: VID, marco: MAR, nx: 2 });
    }
  }
}
