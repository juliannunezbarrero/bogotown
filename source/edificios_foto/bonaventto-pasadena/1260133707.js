export const medidas = { ancho: 12.9, fondo: 19.8, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e7e1, MADERA = 0x4a2820, MADERA2 = 0x5c3529, OSCURO = 0x2a1a17;
  const HIERRO = 0x1d1a1a, TEJA = 0xa9643f, TEJA2 = 0xc08a4c, VID = 0x55636b, PISO = 0x8c5a4a;
  const L = 0.2, R = 12.9, F = 1.35, B = 14.5, P = 2.5;

  // ---------- helpers ----------
  // diamond lattice on a front-facing plane
  function celosia(a0, a1, y0, y1, z, paso, color){
    const s = 1.35, w = a1 - a0, h = y1 - y0, t = 0.012;
    for (let c = -s * w + paso / 2; c < h; c += paso){
      const u0 = Math.max(0, -c / s), u1 = Math.min(w, (h - c) / s);
      if (u1 - u0 < 0.05) continue;
      const v0 = c + s * u0, v1 = c + s * u1;
      cuad([a0+u0-t, y0+v0, z], [a0+u0+t, y0+v0, z], [a0+u1+t, y0+v1, z], [a0+u1-t, y0+v1, z], 'liso', color);
      cuad([a1-u0-t, y0+v0, z], [a1-u0+t, y0+v0, z], [a1-u1+t, y0+v1, z], [a1-u1-t, y0+v1, z], 'liso', color);
    }
  }
  // projecting wrought-iron grille
  function reja(a0, a1, y0, y1, p, sal, n){
    const z = p - sal;
    for (const y of [y0, y0 + (y1 - y0) * 0.3, y1 - 0.04]){
      caja(a0, a1, y, y + 0.04, z, z + 0.03, 'metal', HIERRO);
      caja(a0, a0 + 0.03, y, y + 0.04, z, p, 'metal', HIERRO);
      caja(a1 - 0.03, a1, y, y + 0.04, z, p, 'metal', HIERRO);
    }
    for (let i = 0; i <= n; i++){
      const x = a0 + (a1 - a0 - 0.025) * i / n;
      caja(x, x + 0.025, y0, y1, z, z + 0.025, 'metal', HIERRO);
    }
  }
  function columna(x, z, r, y0, y1){
    const n = 12;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([x + r*Math.cos(a), y0, z + r*Math.sin(a)], [x + r*Math.cos(b), y0, z + r*Math.sin(b)],
           [x + r*0.86*Math.cos(b), y1, z + r*0.86*Math.sin(b)], [x + r*0.86*Math.cos(a), y1, z + r*0.86*Math.sin(a)], 'liso', BLANCO);
    }
    caja(x - r - 0.05, x + r + 0.05, y0, y0 + 0.14, z - r - 0.05, z + r + 0.05, 'liso', BLANCO);
    caja(x - r - 0.04, x + r + 0.04, y1 - 0.12, y1, z - r - 0.04, z + r + 0.04, 'liso', BLANCO);
  }
  // clay tile ribs over a slope
  function tejas(x0, x1, ya, za, yb, zb, n, alto, c1, c2){
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, m = a + w / 2, b = a + w, c = i % 3 === 1 ? c2 : c1;
      cuad([a, ya, za], [m, ya + alto, za], [m, yb + alto, zb], [a, yb, zb], 'liso', c);
      cuad([m, ya + alto, za], [b, ya, za], [b, yb, zb], [m, yb + alto, zb], 'liso', c);
    }
  }

  // ---------- main volumes ----------
  caja(L, R, 2.95, 5.85, F, B, 'liso', BLANCO);
  caja(L, 6.4, 0, 2.95, P, B, 'liso', BLANCO);
  caja(6.4, R, 0, 2.95, 1.65, B, 'liso', BLANCO);
  caja(L, 0.38, 0, 2.95, F, P, 'liso', BLANCO);
  caja(6.4, 6.68, 0, 2.95, F, 1.65, 'liso', BLANCO);
  caja(12.62, R, 0, 2.95, F, 1.65, 'liso', BLANCO);
  caja(6.68, 12.62, 2.65, 2.95, F, 1.65, 'liso', BLANCO);
  // lower rear volumes following the lot steps
  caja(2.85, R, 0, 3.1, B, 16.85, 'liso', 0xdcd9d1);
  caja(5.85, R, 0, 3.1, 16.85, 19.55, 'liso', 0xdcd9d1);
  techo(2.85, R, B, 16.85, 3.12, 'concreto', 0x9a948a);
  techo(5.85, R, 16.85, 19.55, 3.12, 'concreto', 0x9a948a);

  // ---------- porch and garage apron ----------
  caja(L, 6.5, 0, 0.36, 0.65, P, 'concreto', 0x8b8375);
  caja(L, 6.5, 0.36, 0.4, 0.62, P, 'liso', PISO);
  caja(0.95, 3.1, 0.4, 0.52, 2.1, P, 'liso', 0x74463a);
  caja(6.5, R, 0, 0.2, 0.72, 1.65, 'liso', PISO);
  columna(3.95, 1.56, 0.17, 0.4, 2.95);
  columna(6.18, 1.56, 0.17, 0.4, 2.95);

  // ---------- entrance ----------
  caja(1.05, 2.95, 0.52, 2.75, P - 0.08, P, 'liso', MADERA);
  pano('frente', 1.17, 1.6, 0.65, 2.63, P - 0.09, 'vidrio', 0x3a3431);
  pano('frente', 2.4, 2.83, 0.65, 2.63, P - 0.09, 'vidrio', 0x3a3431);
  caja(1.66, 2.34, 0.55, 2.65, P - 0.12, P - 0.08, 'liso', MADERA2);
  for (let j = 0; j < 4; j++)
    caja(1.76, 2.24, 0.66 + j * 0.49, 1.04 + j * 0.49, P - 0.14, P - 0.12, 'liso', MADERA);
  for (let i = 0; i <= 14; i++){
    const x = 1.12 + i * 0.124;
    caja(x, x + 0.022, 0.55, 2.7, P - 0.17, P - 0.14, 'metal', HIERRO);
  }
  for (const y of [0.55, 1.25, 1.95, 2.66])
    caja(1.08, 2.92, y, y + 0.045, P - 0.17, P - 0.08, 'metal', HIERRO);
  // wall lantern
  caja(0.6, 0.78, 1.75, 2.2, P - 0.2, P - 0.04, 'metal', HIERRO);
  caja(0.66, 0.72, 1.5, 2.45, P - 0.06, P, 'metal', HIERRO);
  pano('frente', 0.63, 0.75, 1.82, 2.13, P - 0.205, 'vidrio', 0xb8b09a);

  // porch window with bellied grille
  ventana('frente', 4.45, 5.85, 1.05, 2.5, P, {vidrio: VID, marco: MADERA, grosor: 0.09, nx: 3, ny: 2});
  reja(4.35, 5.95, 0.95, 2.58, P, 0.18, 12);
  caja(4.35, 5.95, 0.88, 0.95, P - 0.3, P, 'metal', HIERRO);
  caja(4.35, 5.95, 1.26, 1.3, P - 0.3, P - 0.15, 'metal', HIERRO);
  for (let i = 0; i <= 12; i++){
    const x = 4.35 + i * 1.575 / 12;
    caja(x, x + 0.025, 0.93, 1.28, P - 0.3, P - 0.275, 'metal', HIERRO);
  }

  // ---------- enclosed timber balcony ----------
  const b0 = 0.8, b1 = 4.3, bz = 0.67;
  caja(b0, b1, 2.98, 5.5, bz, F, 'liso', MADERA);
  caja(b0 - 0.06, b1 + 0.06, 2.92, 3.06, bz - 0.04, F, 'liso', OSCURO);
  caja(b0 - 0.04, b1 + 0.04, 3.82, 3.92, bz - 0.04, F, 'liso', MADERA2);
  caja(b0 - 0.05, b1 + 0.05, 5.42, 5.56, bz - 0.04, F, 'liso', OSCURO);
  for (let i = 0; i < 5; i++){
    const x = b0 + 0.08 + i * (b1 - b0 - 0.34) / 4;
    caja(x, x + 0.18, 2.76, 2.93, bz + 0.08, F + 0.02, 'liso', OSCURO);
  }
  rejilla(b0 + 0.06, b1 - 0.06, 3.12, 3.78, 7, 1, (a, b, c, d) => {
    caja(a, b, c, d, bz - 0.025, bz, 'liso', MADERA2);
    pano('frente', a + 0.07, b - 0.07, c + 0.08, d - 0.08, bz - 0.03, 'liso', MADERA);
  }, {margenX: 0.04, margenY: 0.02});
  ventana('frente', b0 + 0.06, b0 + 0.64, 3.96, 5.4, bz, {vidrio: VID, marco: MADERA2, nx: 2, ny: 4});
  ventana('frente', b1 - 0.64, b1 - 0.06, 3.96, 5.4, bz, {vidrio: VID, marco: MADERA2, nx: 2, ny: 4});
  const bm = (b0 + b1) / 2;
  for (const [a, b] of [[b0 + 0.7, bm - 0.02], [bm + 0.02, b1 - 0.7]]){
    ventana('frente', a, b, 3.96, 5.4, bz, {vidrio: 0x7b8583, marco: MADERA2});
    celosia(a + 0.07, b - 0.07, 4.03, 5.33, bz - 0.03, 0.26, 0xc9c5b8);
  }
  ventana('izq', bz + 0.06, F - 0.05, 3.96, 5.4, b0, {vidrio: VID, marco: MADERA2, nx: 2, ny: 4, saliente: 0.04});
  ventana('der', bz + 0.06, F - 0.05, 3.96, 5.4, b1, {vidrio: VID, marco: MADERA2, nx: 2, ny: 4, saliente: 0.04});

  // ---------- other upper windows ----------
  for (const [a, b] of [[4.95, 6.0], [7.35, 8.35]]){
    ventana('frente', a, b, 4.05, 5.3, F, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 2, ny: 2});
    reja(a - 0.08, b + 0.08, 3.95, 5.2, F, 0.2, 9);
    caja(a - 0.12, b + 0.12, 3.88, 3.96, F - 0.23, F, 'metal', HIERRO);
    caja(a - 0.1, b + 0.1, 5.3, 5.38, F - 0.12, F, 'liso', MADERA);
  }
  ventana('frente', 9.45, 11.45, 4.05, 5.32, F, {vidrio: VID, marco: MADERA, grosor: 0.1, nx: 4, ny: 1});
  for (const i of [0, 3]) for (const j of [1, 2]){
    const x = 9.55 + i * 0.45;
    caja(x, x + 0.45, 4.05 + j * 0.42, 4.08 + j * 0.42, F - 0.05, F, 'liso', MADERA);
  }
  caja(9.4, 11.5, 3.98, 4.05, F - 0.09, F, 'liso', MADERA);

  // ---------- garage ----------
  const gz = 1.65;
  caja(6.68, 12.62, 0.2, 2.65, gz - 0.06, gz, 'liso', OSCURO);
  rejilla(6.7, 12.6, 0.24, 2.62, 6, 1, (a, b, c, d) => {
    caja(a, b, c, d, gz - 0.11, gz - 0.06, 'liso', MADERA);
    for (let k = 0; k < 4; k++){
      const w = (b - a - 0.12) / 4, x = a + 0.06 + k * w;
      caja(x + 0.015, x + w - 0.015, c + 0.1, 1.72, gz - 0.13, gz - 0.11, 'liso', MADERA2);
    }
    ventana('frente', a + 0.06, b - 0.06, 1.8, d - 0.08, gz - 0.11, {vidrio: 0x40393a, marco: MADERA2, grosor: 0.05, saliente: 0.03, nx: 4, ny: 2});
  }, {margenX: 0.02, margenY: 0});
  caja(9.6, 9.7, 0.2, 2.65, gz - 0.17, gz - 0.1, 'liso', OSCURO);

  // clay tile canopy over the garage
  inclinado(6.58, 12.88, 2.78, 0.76, 3.24, F, 'liso', TEJA2);
  cuad([6.58, 2.76, 0.76], [12.88, 2.76, 0.76], [12.88, 3.2, F], [6.58, 3.2, F], 'liso', MADERA);
  tejas(6.58, 12.88, 2.79, 0.74, 3.25, F, 32, 0.07, TEJA2, 0xb57840);
  caja(6.58, 12.88, 3.2, 3.32, F - 0.08, F, 'liso', TEJA2);
  caja(6.6, 12.86, 2.68, 2.78, 0.78, 0.86, 'liso', MADERA);
  for (let i = 0; i < 10; i++){
    const x = 6.62 + i * 0.68;
    caja(x, x + 0.09, 2.67, 2.77, 0.8, F, 'liso', MADERA);
  }

  // ---------- eaves ----------
  caja(L, R, 5.72, 5.86, 0.78, F, 'liso', MADERA2);
  caja(L, R, 5.68, 5.88, 0.72, 0.8, 'liso', MADERA);
  for (let i = 0; i < 22; i++){
    const x = L + 0.06 + i * 0.592;
    caja(x, x + 0.11, 5.56, 5.73, 0.85, F, 'liso', OSCURO);
  }

  // ---------- low pitched roof ----------
  const zr = 7.5, yr = 6.7, ye = 5.87;
  const yt = z => ye + (z - 0.72) * (yr - ye) / (zr - 0.72);
  inclinado(L, R, ye, 0.72, yr, zr, 'liso', TEJA);
  cuad([L, yr, zr], [R, yr, zr], [R, ye, B], [L, ye, B], 'liso', TEJA);
  tejas(L, R, ye, 0.72, yr, zr, 46, 0.07, TEJA, 0x93573a);
  tejas(L, R, ye, B, yr, zr, 46, 0.07, TEJA, 0x93573a);
  caja(L, R, yr - 0.05, yr + 0.13, zr - 0.12, zr + 0.12, 'liso', 0x93573a);
  for (const x of [L, R])
    cuad([x, yr, zr], [x, 5.84, 0.72], [x, 5.84, zr], [x, 5.84, B], 'liso', BLANCO);

  // ---------- downpipes ----------
  caja(0.22, 0.32, 0.4, 5.72, F - 0.1, F, 'metal', MADERA);
  caja(6.42, 6.52, 0.2, 5.72, F - 0.1, F, 'metal', MADERA);
  caja(12.74, 12.84, 3.25, 5.72, F - 0.1, F, 'metal', OSCURO);

  // ---------- rooftop objects ----------
  caja(5.2, 6.3, yt(3) - 0.1, 7.0, 3, 3.9, 'concreto', 0x6d675e);
  caja(5.12, 6.38, 7.0, 7.08, 2.92, 3.98, 'concreto', 0x57524c);
  caja(10.3, 10.85, yt(4) - 0.1, 7.05, 4, 4.55, 'metal', 0x8b8b88);
  caja(10.22, 10.93, 7.05, 7.12, 3.92, 4.63, 'metal', 0x6e6e6c);
  function plato(x, yb, y, z, r, color){
    caja(x - 0.03, x + 0.03, yb, y + 0.02, z - 0.02, z + 0.04, 'metal', 0x55555a);
    const q = [];
    for (let i = 0; i < 8; i++){
      const a = Math.PI / 8 + i * Math.PI / 4;
      const v = r * Math.sin(a);
      q.push([x + r * Math.cos(a), y + v * 0.8, z + v * 0.6]);
    }
    cuad(q[0], q[1], q[2], q[3], 'metal', color);
    cuad(q[0], q[3], q[4], q[7], 'metal', color);
    cuad(q[4], q[5], q[6], q[7], 'metal', color);
  }
  plato(5.9, 7.05, 7.4, 3.3, 0.32, 0x34383e);
  plato(3.0, yt(2.4) - 0.1, 6.6, 2.4, 0.36, 0x8d8780);
  // TV antenna
  caja(3.78, 3.82, yt(3.5) - 0.1, 8.55, 3.48, 3.52, 'metal', 0x8a8a8a);
  caja(3.4, 4.2, 8.4, 8.43, 3.48, 3.51, 'metal', 0x8a8a8a);
  for (let i = 0; i < 5; i++)
    caja(3.42 + i * 0.185, 3.44 + i * 0.185, 8.41, 8.44, 3.25, 3.75, 'metal', 0x8a8a8a);

  // ---------- inferred rear ----------
  for (const [a, b] of [[1.0, 2.6], [4.2, 5.8], [7.2, 8.8], [10.2, 11.8]]){
    ventana('fondo', a, b, 4.05, 5.3, B, {vidrio: VID, marco: MADERA, nx: 2});
  }
  ventana('fondo', 0.9, 2.3, 1.1, 2.4, B, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 3.4, 5.2, 1.0, 2.4, 16.85, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 6.6, 9.0, 0.1, 2.4, 19.55, {vidrio: VID, marco: MADERA, nx: 3});
  ventana('fondo', 10.2, 12.0, 1.0, 2.4, 19.55, {vidrio: VID, marco: MADERA, nx: 2});
}
