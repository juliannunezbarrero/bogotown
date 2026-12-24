export const medidas = { ancho: 33.5, fondo: 30.4, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94795b, LAD2 = 0x7b6249, NEGRO = 0x20252b, GRIS = 0x8b8983;
  const ROJO = 0xa3242a, BLANCO = 0xdfe2e1, TINTA = 0x55585a;
  const X0 = 4.8, X1 = 33.4, ZB = 28.4;
  const SOF = 3.6, SILL = 5.0, DIN = 20.6, TOP = 21.8, ROOF = 21.2;

  // box attached to a wall plane, projecting d outwards
  const pieza = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };
  const tonos = [0x2f3b45, 0x53636e, 0x40505c, 0x74858f, 0x4b5c69, 0x8797a0];
  // curtain wall: individual panes plus real mullions
  const cortina = (cara, a0, a1, ys, p, nx, d) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const w = (a1 - a0) / nx, ny = ys.length - 1;
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++) {
        const t = j === 0 ? ((i * 3) % 4 === 2 ? 1 : 0) : (i * 5 + j * 7 + i * j) % 6;
        pano(cara, a0 + i * w, a0 + (i + 1) * w, ys[j], ys[j + 1], p + s * 0.03, 'vidrio', tonos[t]);
      }
    }
    for (let i = 0; i <= nx; i++) {
      const c = Math.min(a1 - 0.05, Math.max(a0 + 0.05, a0 + i * w));
      pieza(cara, c - 0.05, c + 0.05, ys[0], ys[ny], p, d, 'metal', NEGRO);
    }
    for (let j = 0; j <= ny; j++) {
      const c = Math.min(ys[ny] - 0.08, Math.max(ys[0] + 0.08, ys[j]));
      pieza(cara, a0, a1, c - 0.08, c + 0.08, p, d + 0.02, 'metal', NEGRO);
    }
  };

  // ---------- terrace and steps ----------
  caja(X0, X1, 0, 0.45, 0, ZB, 'ladrillo', 0x86705c);
  caja(X0, X1, 0, 0.3, -0.45, 0, 'ladrillo', 0x7d6856);
  caja(X0, X1, 0, 0.15, -0.9, -0.45, 'ladrillo', 0x75614f);

  // ---------- recessed ground floor ----------
  const GX = 7.2, GZ = 1.6;
  caja(GX, X1, 0.45, SOF, GZ, ZB, 'liso', 0x3a3532);
  caja(X0, GX, 0.45, SOF, 11, ZB, 'ladrillo', LAD);
  caja(31.9, X1, 0.45, SOF, 1.1, GZ, 'ladrillo', LAD2);

  // ---------- main upper volume with deep brick frame ----------
  caja(X0 + 0.4, X1, SOF, ROOF, 0.4, ZB, 'ladrillo', LAD);
  // front skin
  const F0 = 14.0, F1 = 31.0;
  caja(X0, F0, SOF, TOP, 0, 0.4, 'ladrillo', LAD);
  caja(F1, X1, SOF, TOP, 0, 0.4, 'ladrillo', LAD);
  caja(F0, F1, SOF, SILL, 0, 0.4, 'ladrillo', LAD);
  caja(F0, F1, DIN, TOP, 0, 0.4, 'ladrillo', LAD);
  // left skin
  const S0 = 4.0, S1 = 11.4;
  caja(X0, X0 + 0.4, SOF, TOP, 0.4, S0, 'ladrillo', LAD);
  caja(X0, X0 + 0.4, SOF, TOP, S1, ZB, 'ladrillo', LAD);
  caja(X0, X0 + 0.4, SOF, SILL, S0, S1, 'ladrillo', LAD);
  caja(X0, X0 + 0.4, DIN, TOP, S0, S1, 'ladrillo', LAD);
  // right and back parapets
  caja(X1 - 0.3, X1, ROOF, TOP, 0.4, ZB, 'ladrillo', LAD);
  caja(X0 + 0.4, X1 - 0.3, ROOF, TOP, ZB - 0.3, ZB, 'ladrillo', LAD);
  techo(X0 + 0.4, X1 - 0.3, 0.4, ZB - 0.3, ROOF + 0.02, 'concreto', GRIS);

  // soldier course along the bottom edge and soffits
  caja(X0, X1, SOF, SOF + 0.24, -0.04, 0, 'ladrillo', LAD2);
  caja(X0 - 0.04, X0, SOF, SOF + 0.24, 0, 11, 'ladrillo', LAD2);
  caja(F0, F1, SILL - 0.14, SILL, -0.03, 0, 'ladrillo', LAD2);
  cuad([X0, SOF, 0], [X1, SOF, 0], [X1, SOF, GZ], [X0, SOF, GZ], 'liso', 0xb9b6ae);
  cuad([X0, SOF, GZ], [GX, SOF, GZ], [GX, SOF, 11], [X0, SOF, 11], 'liso', 0xb9b6ae);

  // large glazed openings
  const filas = [];
  for (let j = 0; j <= 6; j++) filas.push(SILL + j * (DIN - SILL) / 6);
  cortina('frente', F0, F1, filas, 0.4, 10, 0.14);
  cortina('izq', S0, S1, filas, X0 + 0.4, 6, 0.14);
  // doubled transom above the second glazed row
  caja(F0, F1, filas[2] + 0.28, filas[2] + 0.36, 0.26, 0.4, 'metal', NEGRO);
  caja(X0 + 0.26, X0 + 0.4, filas[2] + 0.28, filas[2] + 0.36, S0, S1, 'metal', NEGRO);

  // ---------- taller rear core ----------
  caja(X0, 14.5, ROOF, 23.2, 12.2, ZB, 'ladrillo', LAD);
  techo(X0 + 0.25, 14.25, 12.45, ZB - 0.25, 23.22, 'concreto', GRIS);
  caja(X0, 14.5, 23.2, 23.45, 12.2, 12.45, 'ladrillo', LAD2);
  caja(X0, 14.5, 23.2, 23.45, ZB - 0.25, ZB, 'ladrillo', LAD2);
  caja(X0, X0 + 0.25, 23.2, 23.45, 12.45, ZB - 0.25, 'ladrillo', LAD2);
  caja(14.25, 14.5, 23.2, 23.45, 12.45, ZB - 0.25, 'ladrillo', LAD2);
  // roof plant and skylight
  caja(19, 22.5, ROOF, 22.6, 17, 20, 'metal', 0x9a9d9e);
  caja(24, 26.2, ROOF, 22.4, 17.4, 19.6, 'metal', 0x8d9091);
  caja(18, 25, ROOF, 21.55, 8, 12, 'metal', 0x4a4f54);
  techo(18.15, 24.85, 8.15, 11.85, 21.58, 'vidrio', 0x60727d);

  // ---------- lower projecting volume on the side street ----------
  const LX = 0.1, LZ = 14.5, LB = 30.3, LS = 4.2, LT = 14.2;
  caja(LX, X0, LS, LT - 0.4, LZ, LB, 'ladrillo', LAD);
  caja(LX, X0, LT - 0.4, LT, LZ, LZ + 0.3, 'ladrillo', LAD);
  caja(LX, LX + 0.3, LT - 0.4, LT, LZ + 0.3, LB, 'ladrillo', LAD);
  caja(LX + 0.3, X0, LT - 0.4, LT, LB - 0.3, LB, 'ladrillo', LAD);
  techo(LX + 0.3, X0, LZ + 0.3, LB - 0.3, LT - 0.38, 'concreto', GRIS);
  cuad([LX, LS, LZ], [X0, LS, LZ], [X0, LS, LB], [LX, LS, LB], 'liso', 0x4b4742);
  const filasB = [5.0, 6.9, 9.1, 11.1, 13.0];
  cortina('frente', 2.4, 4.5, filasB, LZ, 2, 0.09);
  cortina('izq', 21.2, 25.2, filasB, LX, 3, 0.07);
  // its dark, recessed glazed base
  const BX = 1.1, BZ = 15.7;
  caja(BX, X0, 0, LS, BZ, 29.6, 'liso', 0x2b2d30);
  caja(BX - 0.15, X0, 0, 0.4, BZ - 0.15, 29.6, 'concreto', 0x77736c);
  ventana('frente', 1.3, 4.7, 0.5, 4.05, BZ, {vidrio: 0x35424b, marco: NEGRO, nx: 3, ny: 1});
  for (let i = 0; i < 4; i++) {
    const z = BZ + 0.2 + i * 3.4;
    ventana('izq', z, z + 3.1, 0.5, 4.05, BX, {vidrio: i % 2 ? 0x46545d : 0x35424b, marco: NEGRO, nx: 3, ny: 1});
  }
  for (let i = 0; i < 3; i++) {
    const z = BZ + 3.3 + i * 3.4;
    caja(BX - 0.25, BX, 0, LS, z, z + 0.3, 'metal', NEGRO);
  }

  // rear strip that completes the lot
  caja(X0, 28.7, 0, LT, ZB, LB, 'ladrillo', LAD);
  techo(X0, 28.7, ZB, LB, LT + 0.02, 'concreto', GRIS);

  // ---------- main street ground floor ----------
  const vg = 0x4d5a60;
  ventana('frente', 7.3, 12.7, 0.5, 3.5, GZ, {vidrio: vg, marco: 0x6f7476, grosor: 0.05, nx: 3});
  ventana('frente', 12.7, 17.0, 0.5, 3.5, GZ, {vidrio: 0x3f4a50, marco: 0x6f7476, grosor: 0.05, nx: 3});
  ventana('frente', 22.4, 31.9, 0.5, 3.5, GZ, {vidrio: 0x87969b, marco: 0x9aa0a2, grosor: 0.05, nx: 6});
  // white display frame with red screen
  caja(8.4, 12.6, 0.55, 2.95, 1.48, GZ, 'liso', BLANCO);
  caja(9.1, 11.9, 0.9, 2.85, 1.43, 1.48, 'liso', 0x2a1c1e);
  pano('frente', 9.2, 11.8, 1.0, 2.75, 1.41, 'liso', ROJO);
  pano('frente', 9.9, 11.2, 1.95, 2.2, 1.39, 'liso', BLANCO);
  // entrance: dark pillar, portal header, doors
  caja(17.0, 18.1, 0.45, SOF, 1.2, GZ, 'liso', 0x4a3d33);
  caja(18.1, 21.8, 3.15, SOF, 1.2, GZ, 'liso', 0x40362e);
  ventana('frente', 18.1, 19.9, 0.47, 3.15, GZ, {vidrio: 0x1d2225, marco: NEGRO, nx: 2});
  ventana('frente', 19.9, 21.5, 0.47, 3.15, GZ, {vidrio: 0x46525a, marco: 0x5a5f62, nx: 2});
  caja(21.5, 22.4, 0.45, SOF, 1.5, GZ, 'liso', 0x7d2226);
  for (let i = 0; i < 3; i++) {
    const x = 20.15 + i * 0.42;
    pano('frente', x, x + 0.28, 1.75, 2.15, 1.52, 'liso', 0xe6e4dc);
  }
  // red bay next to the brick pier
  caja(30.8, 31.85, 0.5, 3.45, 1.5, GZ, 'liso', ROJO);

  // Chamber of Commerce sign with its double-loop logo
  caja(22.45, 30.2, 0.55, 2.95, 1.5, GZ, 'liso', BLANCO);
  const anillo = (cx, cy, rx, ry, g) => {
    const n = 16, z = 1.47;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + rx * ca, cy + ry * sa, z], [cx + rx * cb, cy + ry * sb, z],
        [cx + (rx - g) * cb, cy + (ry - g) * sb, z], [cx + (rx - g) * ca, cy + (ry - g) * sa, z], 'liso', TINTA);
    }
  };
  for (let f = 0; f < 2; f++) {
    anillo(24.28, 1.47 + f * 0.83, 0.53, 0.38, 0.15);
    anillo(25.24, 1.47 + f * 0.83, 0.53, 0.38, 0.15);
  }
  aviso('frente', 26.0, 27.9, 2.2, 2.75, 1.47, 'Cámara', {fondo: BLANCO, tinta: TINTA});
  aviso('frente', 26.0, 29.2, 1.64, 2.19, 1.47, 'de Comercio', {fondo: BLANCO, tinta: TINTA});
  aviso('frente', 26.0, 28.7, 1.08, 1.63, 1.47, 'de Bogotá', {fondo: BLANCO, tinta: TINTA});

  // ---------- side ground floor ----------
  ventana('izq', 1.7, 6.2, 0.5, 3.5, GX, {vidrio: vg, marco: 0x6f7476, grosor: 0.05, nx: 3});
  ventana('izq', 6.2, 10.9, 0.5, 3.5, GX, {vidrio: 0x3f4a50, marco: 0x6f7476, grosor: 0.05, nx: 3});
  caja(GX - 0.12, GX, 0.6, 2.9, 2.0, 5.0, 'liso', ROJO);
  rejilla(2.2, 4.8, 0.95, 2.75, 5, 3, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, GX - 0.14, 'liso', 0xcfd3d2);
  }, {margenX: 0.05, margenY: 0.05});
  caja(GX - 0.12, GX, 0.6, 2.7, 7.6, 10.2, 'liso', ROJO);
  pano('izq', 7.8, 10.0, 0.95, 2.5, GX - 0.14, 'liso', 0x3b3436);
  // dark service door in the brick pier, facing the terrace
  caja(5.1, 6.3, 0.45, 3.3, 10.94, 11, 'metal', 0x1e1d1d);

  // street name plate on the corner
  aviso('frente', 5.4, 6.4, 3.95, 4.25, -0.06, 'Carrera 15', {fondo: 0x2f6a5c, tinta: 0xffffff});
  caja(5.4, 6.4, 3.95, 4.25, -0.04, 0, 'metal', 0x2f6a5c);

  // ---------- right side: mostly blank party wall ----------
  for (let j = 2; j < 6; j++) {
    for (let i = 0; i < 2; i++) {
      const z = 15 + i * 6;
      ventana('der', z, z + 2.4, filas[j] + 0.6, filas[j] + 2.2, X1, {vidrio: 0x4b5c69, marco: NEGRO, nx: 2});
    }
  }

  // ---------- back ----------
  rejilla(6, 28, SILL, 13.4, 6, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, LB, {vidrio: 0x4b5c69, marco: NEGRO, nx: 2});
  }, {margenX: 0.7, margenY: 0.55});
  rejilla(6, 32.5, 14.8, 20.4, 7, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x53636e, marco: NEGRO, nx: 2});
  }, {margenX: 0.7, margenY: 0.55});
  ventana('fondo', 12, 15, 0.1, 3.2, LB, {vidrio: 0x2f3b45, marco: NEGRO, nx: 3});
}
