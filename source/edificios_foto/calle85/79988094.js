export const medidas = { ancho: 62.4, fondo: 16.3, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8583f, BRICK2 = 0x96503c, CREAM = 0xd9cdab, CREAM2 = 0xc8bb98;
  const ROOF = 0xd5d8da, WOOD = 0x4a2e22, DARK = 0x35271f, GLASS = 0x39444a, GREY = 0x8d8b86;

  // ---------- helpers ----------
  // arched shape on a front-facing plane
  function arco(xc, w, y0, ys, z, mat, col){
    const r = w / 2, n = 8;
    pano('frente', xc - r, xc + r, y0, ys, z, mat, col);
    const P = i => [xc - r * Math.cos(Math.PI * i / n), ys + r * Math.sin(Math.PI * i / n), z];
    for (let i = 0; i < n; i += 2) cuad([xc, ys, z], P(i), P(i + 1), P(i + 2), mat, col);
  }
  function puertaArco(xc, w, y0, ys, z, col){
    arco(xc, w + 0.5, y0, ys, z - 0.03, 'liso', CREAM);
    arco(xc, w, y0, ys, z - 0.06, 'vidrio', GLASS);
    caja(xc - 0.04, xc + 0.04, y0, ys, z - 0.11, z, 'liso', col);
    caja(xc - w / 2, xc + w / 2, ys - 0.05, ys + 0.05, z - 0.11, z, 'liso', col);
    caja(xc - w / 2, xc - w / 2 + 0.09, y0, ys, z - 0.11, z, 'liso', col);
    caja(xc + w / 2 - 0.09, xc + w / 2, y0, ys, z - 0.11, z, 'liso', col);
    caja(xc - 0.1, xc + 0.1, ys + w / 2 - 0.05, ys + w / 2 + 0.35, z - 0.12, z, 'liso', CREAM);
  }
  function columna(x, z, y0, y1, r){
    const n = 12;
    caja(x - r * 1.35, x + r * 1.35, y0, y0 + 0.18, z - r * 1.35, z + r * 1.35, 'liso', CREAM2);
    caja(x - r * 1.15, x + r * 1.15, y0 + 0.18, y0 + 0.32, z - r * 1.15, z + r * 1.15, 'liso', CREAM);
    const a = y0 + 0.32, b = y1 - 0.6, rt = r * 0.86;
    for (let i = 0; i < n; i++){
      const t = 2 * Math.PI * i / n, u = 2 * Math.PI * (i + 1) / n;
      cuad([x + r * Math.cos(t), a, z + r * Math.sin(t)], [x + r * Math.cos(u), a, z + r * Math.sin(u)],
           [x + rt * Math.cos(u), b, z + rt * Math.sin(u)], [x + rt * Math.cos(t), b, z + rt * Math.sin(t)],
           'liso', i % 2 ? CREAM : 0xd1c5a3);
    }
    caja(x - r, x + r, b, b + 0.22, z - r, z + r, 'liso', CREAM2);
    caja(x - r * 1.15, x + r * 1.15, b + 0.22, b + 0.45, z - r * 1.15, z + r * 1.15, 'liso', CREAM);
    caja(x - r * 1.35, x + r * 1.35, b + 0.45, y1, z - r * 1.35, z + r * 1.35, 'liso', CREAM2);
  }
  function ventanaCasa(xc, z, y0, y1, w, postigos){
    ventana('frente', xc - w / 2, xc + w / 2, y0, y1, z, {vidrio: GLASS, marco: WOOD, grosor: 0.09, nx: 2, ny: 3});
    caja(xc - w / 2 - 0.12, xc + w / 2 + 0.12, y0 - 0.14, y0, z - 0.14, z, 'liso', CREAM);
    if (postigos){
      for (const s of [-1, 1]){
        const c = xc + s * (w / 2 + 0.26);
        caja(c - 0.22, c + 0.22, y0, y1, z - 0.07, z, 'liso', 0x5c3626);
        for (let k = 1; k < 5; k++){
          const y = y0 + (y1 - y0) * k / 5;
          pano('frente', c - 0.17, c + 0.17, y - 0.03, y + 0.03, z - 0.085, 'liso', DARK);
        }
      }
    }
  }

  // ---------- 1. neoclassical house ----------
  const ZW = 3.5, XC = 14.1;
  caja(2.6, 25.6, 0, 7.4, ZW, 15.6, 'ladrillo', BRICK);
  caja(0.4, 2.6, 0, 7.4, 6.5, 15.6, 'ladrillo', BRICK);
  caja(25.6, 27.8, 0, 7.4, 6.5, 15.6, 'ladrillo', BRICK);
  // stone plinth
  caja(2.55, 25.65, 0, 0.45, ZW - 0.08, ZW + 0.2, 'concreto', CREAM2);
  // side loggia floors
  caja(0.3, 2.6, 0, 0.3, 3.3, 6.5, 'concreto', CREAM2);
  caja(25.6, 27.9, 0, 0.3, 3.3, 6.5, 'concreto', CREAM2);
  // entablature and cornice
  caja(0.3, 27.9, 7.3, 7.9, 3.25, 15.8, 'liso', CREAM);
  caja(0.1, 28.1, 7.9, 8.2, 2.95, 16.1, 'liso', CREAM2);
  for (const x0 of [0.3, 25.6]) cuad([x0, 7.29, 3.3], [x0 + 2.3, 7.29, 3.3], [x0 + 2.3, 7.29, 6.5], [x0, 7.29, 6.5], 'liso', CREAM);
  for (let x = 0.4; x < 27.8; x += 0.55){
    if (x > 8.3 && x < 19.6) continue;
    caja(x, x + 0.25, 7.68, 7.9, 3.07, 3.26, 'liso', CREAM);
  }
  // loggia columns
  for (const x of [0.75, 2.2, 26.0, 27.45]) columna(x, 3.75, 0.3, 7.3, 0.27);
  columna(0.75, 5.5, 0.3, 7.3, 0.27);
  columna(27.45, 5.5, 0.3, 7.3, 0.27);
  for (const x of [1.5, 26.7]){
    puertaArco(x, 1.1, 0.3, 2.4, 6.5, WOOD);
    ventanaCasa(x, 6.5, 4.8, 6.3, 1.0, false);
  }
  // corner pilasters
  for (const x of [2.6, 25.1]){
    caja(x, x + 0.5, 0.45, 7.3, ZW - 0.12, ZW, 'liso', CREAM);
    caja(x - 0.06, x + 0.56, 6.95, 7.3, ZW - 0.18, ZW, 'liso', CREAM2);
  }
  // house windows
  for (const x of [4.6, 7.2, 21.0, 23.6]){
    ventanaCasa(x, ZW, 4.8, 6.3, 1.15, true);
    puertaArco(x, 1.25, 0.45, 2.45, ZW, WOOD);
  }
  for (const x of [11.0, 17.2]){
    ventanaCasa(x, ZW, 4.8, 6.3, 1.15, true);
    ventanaCasa(x, ZW, 1.3, 3.0, 1.15, false);
  }
  ventanaCasa(XC, ZW, 4.6, 6.4, 1.3, true);
  // main door
  caja(XC - 1.35, XC + 1.35, 0.4, 2.9, ZW - 0.12, ZW, 'liso', CREAM);
  arco(XC, 2.7, 0.4, 2.9, ZW - 0.13, 'liso', CREAM);
  arco(XC, 1.9, 0.4, 2.75, ZW - 0.16, 'liso', 0x5a2f20);
  arco(XC, 1.6, 2.7, 2.8, ZW - 0.18, 'vidrio', GLASS);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++){
    const c = XC + s * 0.46;
    caja(c - 0.32, c + 0.32, 0.6 + k * 0.7, 1.15 + k * 0.7, ZW - 0.2, ZW - 0.1, 'liso', 0x6d3b28);
  }
  caja(XC - 0.02, XC + 0.02, 0.4, 2.7, ZW - 0.2, ZW - 0.1, 'liso', DARK);

  // hipped white metal roof
  const e = 8.2, ry = 10.0, rz = 9.5, z0 = 2.95, z1 = 16.1, xa = 0.1, xb = 28.1, r0 = 6.6, r1 = 21.6;
  cuad([xa, e, z0], [xb, e, z0], [r1, ry, rz], [r0, ry, rz], 'metal', ROOF);
  cuad([xa, e, z1], [xb, e, z1], [r1, ry, rz], [r0, ry, rz], 'metal', ROOF);
  cuad([xa, e, rz], [xa, e, z1], [r0, ry, rz], [xa, e, z0], 'metal', ROOF);
  cuad([xb, e, rz], [xb, e, z1], [r1, ry, rz], [xb, e, z0], 'metal', ROOF);
  for (const x of [5.2, 22.2]){
    caja(x, x + 0.9, 8.2, 10.5, 10.5, 11.3, 'ladrillo', BRICK2);
    caja(x - 0.08, x + 0.98, 10.5, 10.65, 10.42, 11.38, 'concreto', CREAM2);
  }

  // ---------- 2. portico ----------
  caja(8.7, 19.5, 0, 0.4, 0.2, ZW, 'concreto', CREAM2);
  caja(9.6, 18.6, 0, 0.2, -0.2, 0.2, 'concreto', CREAM2);
  for (const x of [9.5, 12.55, 15.65, 18.7]){
    columna(x, 0.95, 0.4, 7.3, 0.4);
    caja(x - 0.32, x + 0.32, 0.4, 7.3, ZW - 0.2, ZW, 'liso', CREAM);
    caja(x - 0.4, x + 0.4, 6.8, 7.3, ZW - 0.27, ZW, 'liso', CREAM2);
  }
  caja(8.9, 19.3, 7.3, 7.9, 0.4, ZW, 'liso', CREAM);
  caja(8.85, 19.35, 7.56, 7.62, 0.35, ZW, 'liso', CREAM2);
  cuad([8.9, 7.29, 0.4], [19.3, 7.29, 0.4], [19.3, 7.29, ZW], [8.9, 7.29, ZW], 'liso', CREAM);
  caja(8.5, 19.7, 7.9, 8.2, 0, ZW, 'liso', CREAM2);
  for (let x = 8.95; x < 19.2; x += 0.5) caja(x, x + 0.24, 7.7, 7.9, 0.2, 0.41, 'liso', CREAM);
  for (let z = 0.6; z < 2.9; z += 0.5){
    caja(8.7, 8.91, 7.7, 7.9, z, z + 0.24, 'liso', CREAM);
    caja(19.29, 19.5, 7.7, 7.9, z, z + 0.24, 'liso', CREAM);
  }
  // pediment
  const pa = 10.8, th = 0.32, px0 = 8.5, px1 = 19.7;
  cuad([XC, 8.2, 0.4], [px1, 8.2, 0.4], [XC, pa, 0.4], [px0, 8.2, 0.4], 'liso', CREAM);
  for (const x of [px0, px1]){
    cuad([x, 8.2, 0], [XC, pa, 0], [XC, pa + th, 0], [x, 8.2 + th, 0], 'liso', CREAM2);
    cuad([x, 8.2, 0], [XC, pa, 0], [XC, pa, 0.42], [x, 8.2, 0.42], 'liso', CREAM);
    cuad([x, 8.2 + th, 0], [XC, pa + th, 0], [XC, pa + th, rz], [x, 8.2 + th, rz], 'metal', ROOF);
    cuad([x, 8.2, 0], [x, 8.2 + th, 0], [x, 8.2 + th, rz], [x, 8.2, rz], 'liso', CREAM2);
    // raking dentils
    for (let k = 2; k < 10; k++){
      const t = k / 10.5, xx = x + (XC - x) * t, yy = 8.2 + (pa - 8.2) * t;
      caja(xx - 0.11, xx + 0.11, yy - 0.2, yy + 0.05, 0.2, 0.41, 'liso', CREAM);
    }
  }
  cuad([XC, 8.2, rz], [px1, 8.2 + th, rz], [XC, pa + th, rz], [px0, 8.2 + th, rz], 'metal', ROOF);
  // semicircular lunette
  arco(XC, 2.5, 8.55, 8.68, 0.37, 'liso', CREAM2);
  arco(XC, 2.0, 8.62, 8.7, 0.33, 'vidrio', 0x2c2a28);
  for (const x of [XC - 0.45, XC, XC + 0.45]) caja(x - 0.03, x + 0.03, 8.62, x === XC ? 9.68 : 9.55, 0.28, 0.4, 'liso', WOOD);

  // ---------- 3. connecting wing ----------
  caja(27.8, 38, 0, 6.7, 5, 13.5, 'ladrillo', BRICK2);
  caja(27.8, 38, 6.7, 7.1, 4.8, 13.7, 'liso', CREAM);
  techo(27.9, 38, 4.9, 13.6, 7.12, 'concreto', GREY);
  for (const x of [29.8, 32.9, 36.0]){
    ventanaCasa(x, 5, 4.2, 5.6, 1.2, false);
    puertaArco(x, 1.4, 0.2, 2.2, 5, WOOD);
  }

  // ---------- 4. brick box with overhanging upper floor ----------
  const B0 = 38, B1 = 58;
  caja(B0, B1, 3.3, 8.1, 0, 14, 'ladrillo', BRICK);
  caja(B0, 48, 0, 3.3, 2.6, 14, 'ladrillo', BRICK2);
  caja(48, B1, 0, 3.3, 9, 14, 'ladrillo', 0x5b382c);
  caja(57.5, B1, 0, 3.3, 0.5, 9, 'ladrillo', BRICK2);
  cuad([B0, 3.28, 0], [B1, 3.28, 0], [B1, 3.28, 9], [B0, 3.28, 9], 'liso', DARK);
  caja(B0 + 0.1, B1 - 0.1, 2.85, 3.3, 0.2, 0.5, 'liso', DARK);
  caja(B0, B1, 3.3, 3.42, -0.05, 0, 'liso', 0x6e4030);
  caja(48, 57.5, 0, 0.05, 0.3, 9, 'ladrillo', 0x8a5344);
  // stone supports
  for (const x of [38.3, 48, 57.7]){
    const a = Math.max(B0, x - 0.27), b = Math.min(B1, x + 0.27);
    caja(a, b, 0, 2.7, 0.2, 0.75, 'concreto', CREAM2);
    caja(a - 0.05, b + 0.05, 2.7, 2.86, 0.14, 0.8, 'concreto', CREAM);
    caja(a - 0.05, b + 0.05, 0, 0.3, 0.14, 0.8, 'concreto', CREAM);
  }
  // recessed ground floor
  puertaArco(39.8, 1.3, 0.1, 1.95, 2.6, WOOD);
  for (let i = 0; i < 3; i++){
    const x = 41.5 + i * 2.1;
    ventana('frente', x, x + 1.7, 0.8, 2.6, 2.6, {vidrio: GLASS, marco: WOOD, nx: 3, ny: 2});
  }
  for (let i = 0; i < 4; i++){
    const x = 48.6 + i * 2.2;
    ventana('frente', x, x + 1.9, 0.1, 2.7, 9, {vidrio: 0x2d3539, marco: WOOD, nx: 2, ny: 3});
  }
  // the four upper windows
  for (const x of [42.7, 47.0, 51.3, 55.7]){
    ventana('frente', x - 0.72, x + 0.72, 4.65, 6.15, 0, {vidrio: 0x66706f, marco: WOOD, grosor: 0.12, saliente: 0.08, nx: 2, ny: 3});
    caja(x - 0.05, x + 0.05, 4.7, 6.1, -0.1, 0, 'liso', WOOD);
    caja(x - 0.82, x + 0.82, 4.55, 4.65, -0.12, 0, 'ladrillo', BRICK2);
    caja(x - 0.8, x + 0.8, 6.15, 6.33, -0.03, 0, 'ladrillo', 0x8b4836);
  }
  // cream stepped cornice
  caja(B0 - 0.05, B1 + 0.05, 8.1, 8.55, -0.08, 14.08, 'concreto', CREAM2);
  caja(B0 - 0.12, B1 + 0.12, 8.55, 8.68, -0.2, 14.2, 'liso', 0xaea282);
  caja(B0 - 0.08, B1 + 0.08, 8.68, 9.05, -0.13, 14.13, 'concreto', CREAM);
  caja(B0 - 0.2, B1 + 0.2, 9.05, 9.2, -0.3, 14.3, 'liso', CREAM2);
  techo(B0 + 0.2, B1 - 0.2, 0.1, 13.9, 9.22, 'concreto', GREY);
  for (const x of [43, 52]){
    caja(x, x + 1.8, 9.2, 9.5, 7, 9, 'metal', 0xa9adae);
    techo(x + 0.12, x + 1.68, 7.12, 8.88, 9.52, 'vidrio', 0x6f8790);
  }

  // ---------- 5. low right-hand wing ----------
  caja(B1, 62.1, 0, 6.6, 4, 13, 'ladrillo', BRICK2);
  caja(B1, 62.3, 6.6, 6.95, 3.8, 13.2, 'concreto', CREAM2);
  techo(B1 + 0.2, 62.2, 3.9, 13.1, 6.97, 'concreto', GREY);
  puertaArco(60, 1.6, 0.1, 2.2, 4, WOOD);
  ventanaCasa(60, 4, 4.3, 5.6, 1.2, false);

  // ---------- 6. sides and back ----------
  for (const z of [8.2, 11, 13.8]){
    for (const y of [1.0, 4.8]){
      ventana('izq', z - 0.6, z + 0.6, y, y + 1.6, 0.4, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 3});
    }
  }
  for (const z of [6.5, 10.5]){
    ventana('der', z - 0.6, z + 0.6, 4.3, 5.7, 62.1, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 2});
  }
  rejilla(1, 27.2, 0.6, 7.2, 8, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.6, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 3});
  }, {margenX: 1.0, margenY: 0.8});
  rejilla(28.2, 37.6, 0.5, 6.5, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.5, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 3});
  }, {margenX: 0.9, margenY: 0.75});
  for (const x of [42.7, 47.0, 51.3, 55.7]){
    ventana('fondo', x - 0.72, x + 0.72, 4.65, 6.15, 14, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 3});
    ventana('fondo', x - 0.72, x + 0.72, 1.0, 2.5, 14, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 3});
  }
  ventana('fondo', 59.4, 60.6, 4.3, 5.6, 13, {vidrio: GLASS, marco: WOOD, nx: 2, ny: 2});
  caja(59.5, 60.5, 0, 2.2, 13, 13.08, 'liso', WOOD);
}
