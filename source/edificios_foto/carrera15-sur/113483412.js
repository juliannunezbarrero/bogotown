export const medidas = { ancho: 11, fondo: 25.4, alto: 7.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d4cb, SOMBRA = 0xc4bfb6, OSCURO = 0x26262a, NEGRO = 0x17171b;
  const TEJA = 0xb07a5c, TEJA2 = 0xc48e70, TEJA3 = 0x9c674c, MARCO = 0x77736d;
  const VID = 0x59656c, VIDC = 0x8d989b, ESM = 0xb4bab8;
  const LETREROS = 0x221c2c, TINTA = 0xf2f0ec;

  // clay tile rib from a to b, lying on a slope; s = half-width vector, h = height
  function nervio(a, b, s, h, color){
    const a1 = [a[0]-s[0], a[1]-s[1], a[2]-s[2]], a2 = [a[0]+s[0], a[1]+s[1], a[2]+s[2]];
    const b1 = [b[0]-s[0], b[1]-s[1], b[2]-s[2]], b2 = [b[0]+s[0], b[1]+s[1], b[2]+s[2]];
    const at = [a[0], a[1]+h, a[2]], bt = [b[0], b[1]+h, b[2]];
    cuad(a1, b1, bt, at, 'liso', color);
    cuad(at, bt, b2, a2, 'liso', color);
  }
  const tonos = [TEJA2, TEJA, TEJA2, TEJA3, TEJA];

  // roof with a gable at the left and a hip at the right
  function cubierta(x0, xr, x2, zf, zb, ye, yr, desde){
    const zr = (zf + zb) / 2;
    caja(x0, x2, ye - 0.15, ye, zf, zb, 'liso', OSCURO);
    cuad([x0, ye, zf], [x2, ye, zf], [xr, yr, zr], [x0, yr, zr], 'liso', TEJA3);
    cuad([x0, ye, zb], [x2, ye, zb], [xr, yr, zr], [x0, yr, zr], 'liso', TEJA3);
    cuad([xr, yr, zr], [x2, ye, zf], [x2, ye, zr], [x2, ye, zb], 'liso', TEJA3);
    cuad([x0, yr, zr], [x0, ye, zf], [x0, ye, zr], [x0, ye, zb], 'liso', SOMBRA);
    let k = 0;
    for (let x = desde + 0.12; x < x2 - 0.15; x += 0.24) {
      const t = x <= xr ? 1 : (x2 - x) / (x2 - xr);
      const y = ye + (yr - ye) * t;
      const c = tonos[k % 5];
      nervio([x, ye, zf], [x, y, zf + (zr - zf) * t], [0.085, 0, 0], 0.07, c);
      nervio([x, ye, zb], [x, y, zb + (zr - zb) * t], [0.085, 0, 0], 0.07, c);
      k++;
    }
    for (let z = zf + 0.3; z < zb - 0.2; z += 0.3) {
      const t = 1 - Math.abs(z - zr) / (zr - zf);
      nervio([x2, ye, z], [x2 + (xr - x2) * t, ye + (yr - ye) * t, z], [0, 0, 0.1], 0.07, tonos[k % 5]);
      k++;
    }
    // ridge and hip caps
    nervio([x0, yr, zr], [xr, yr, zr], [0, 0, 0.14], 0.12, TEJA2);
    nervio([x2, ye, zf], [xr, yr, zr], [0.1, 0, -0.08], 0.1, TEJA2);
    nervio([x2, ye, zb], [xr, yr, zr], [0.1, 0, 0.08], 0.1, TEJA2);
  }

  // ---------- massing ----------
  caja(0, 4.2, 0, 5.46, 0.8, 9.2, 'liso', BLANCO);
  caja(4.2, 7.25, 0, 5.46, 1.0, 9.2, 'liso', BLANCO);
  caja(7.25, 10.85, 0, 5.26, 1.0, 9.1, 'liso', BLANCO);
  caja(0, 10.65, 0, 5.2, 9.1, 25.1, 'liso', SOMBRA);

  // ---------- roofs ----------
  cubierta(0, 5.2, 7.6, 0, 9.6, 5.6, 7.0, 0);
  cubierta(5.9, 8.7, 10.88, 0.45, 9.15, 5.4, 6.6, 6.5);
  // front gutters
  caja(0, 7.6, 5.45, 5.6, -0.1, 0.02, 'metal', OSCURO);
  caja(7.6, 10.88, 5.25, 5.4, 0.35, 0.47, 'metal', OSCURO);

  // rear flat roof with parapets and skylights
  techo(0.15, 10.5, 9.7, 24.95, 5.22, 'concreto', 0x8d8a84);
  caja(0, 0.15, 5.2, 5.6, 9.6, 25.1, 'liso', SOMBRA);
  caja(10.5, 10.65, 5.2, 5.6, 9.2, 25.1, 'liso', SOMBRA);
  caja(0.15, 10.5, 5.2, 5.6, 24.95, 25.1, 'liso', SOMBRA);
  for (let i = 0; i < 2; i++) {
    const z = 12.5 + i * 5.5;
    caja(4, 6.6, 5.2, 5.45, z, z + 2.4, 'metal', MARCO);
    techo(4.12, 6.48, z + 0.12, z + 2.28, 5.47, 'vidrio', VIDC);
  }

  // ---------- left block, upper floor ----------
  ventana('frente', 0.95, 3.15, 3.35, 5.2, 0.8, {vidrio: VIDC, marco: MARCO, grosor: 0.1, saliente: 0.06});
  pano('frente', 1.06, 3.04, 3.46, 4.15, 0.77, 'vidrio', ESM);
  // floodlight
  caja(0.5, 0.58, 5.08, 5.16, 0.55, 0.8, 'metal', OSCURO);
  caja(0.34, 0.76, 4.98, 5.16, 0.38, 0.58, 'metal', NEGRO);
  // downpipes
  caja(0.12, 0.23, 0, 5.46, 0.69, 0.8, 'metal', OSCURO);
  caja(4.07, 4.17, 0, 5.46, 0.69, 0.8, 'metal', OSCURO);
  caja(10.68, 10.8, 0, 5.26, 0.88, 1.0, 'metal', OSCURO);
  // stone plinth
  caja(0.23, 0.9, 0, 0.42, 0.74, 0.8, 'concreto', 0x7b6a58);

  // ---------- projecting display window ----------
  caja(0.9, 4.02, 0, 0.36, 0.26, 0.8, 'liso', NEGRO);
  caja(0.9, 4.02, 0.36, 2.42, 0.32, 0.8, 'liso', 0xa79f92);
  ventana('frente', 0.92, 4.0, 0.38, 2.38, 0.32, {vidrio: 0x7b8280, marco: 0x8d877d, grosor: 0.07, saliente: 0.05});
  pano('frente', 1.0, 3.92, 0.46, 1.12, 0.29, 'vidrio', 0xa59d8c);
  ventana('izq', 0.35, 0.78, 0.4, 2.36, 0.9, {vidrio: 0x7b8280, marco: 0x8d877d, grosor: 0.05, saliente: 0.03});
  caja(3.25, 3.52, 0.08, 0.3, 0.24, 0.26, 'liso', 0xe4e4e2);
  // tiled canopy
  caja(0.75, 4.16, 2.36, 2.46, 0.0, 0.8, 'liso', 0x5a4335);
  inclinado(0.75, 4.16, 2.46, -0.05, 3.05, 0.8, 'liso', TEJA3);
  cuad([0.75, 2.46, -0.05], [0.75, 2.46, 0.8], [0.75, 2.75, 0.8], [0.75, 3.05, 0.8], 'liso', TEJA3);
  cuad([4.16, 2.46, -0.05], [4.16, 2.46, 0.8], [4.16, 2.75, 0.8], [4.16, 3.05, 0.8], 'liso', TEJA3);
  for (let i = 0; i < 17; i++) {
    const x = 0.85 + i * 0.2;
    nervio([x, 2.45, -0.1], [x, 3.05, 0.8], [0.08, 0, 0], 0.09, i % 3 === 1 ? 0xa86a4a : 0xb5775a);
  }

  // ---------- projecting glazed bay ----------
  caja(4.3, 7.45, 3.25, 5.46, 0.2, 1.0, 'liso', 0x8f8d89);
  for (let i = 0; i < 2; i++) {
    const a = 4.33 + i * 1.55, b = a + 1.54;
    ventana('frente', a, b, 4.2, 5.4, 0.2, {vidrio: VID, marco: 0x8b8985, grosor: 0.06, saliente: 0.05});
    ventana('frente', a, b, 3.32, 4.2, 0.2, {vidrio: ESM, marco: 0x8b8985, grosor: 0.06, saliente: 0.05});
  }
  ventana('izq', 0.22, 0.78, 4.2, 5.4, 4.3, {vidrio: VID, marco: 0x8b8985, grosor: 0.05, saliente: 0.03});
  ventana('izq', 0.22, 0.78, 3.32, 4.2, 4.3, {vidrio: ESM, marco: 0x8b8985, grosor: 0.05, saliente: 0.03});
  ventana('der', 0.24, 0.96, 3.32, 5.4, 7.45, {vidrio: VIDC, marco: 0x8b8985, grosor: 0.05, saliente: 0.03});

  // ---------- sign band ----------
  caja(4.2, 7.95, 2.65, 3.3, 0.1, 1.0, 'liso', LETREROS);
  aviso('frente', 5.45, 7.75, 2.98, 3.25, 0.08, 'UNIVERSIDAD', {fondo: LETREROS, tinta: TINTA});
  aviso('frente', 5.3, 7.9, 2.7, 2.98, 0.08, 'SERGIO ARBOLEDA', {fondo: LETREROS, tinta: TINTA});
  // shield logo
  caja(4.86, 5.2, 2.9, 3.22, 0.07, 0.1, 'liso', TINTA);
  cuad([4.86, 2.9, 0.07], [5.2, 2.9, 0.07], [5.07, 2.75, 0.07], [4.99, 2.75, 0.07], 'liso', TINTA);
  caja(4.9, 5.01, 2.94, 3.1, 0.055, 0.07, 'liso', LETREROS);
  caja(5.05, 5.16, 2.94, 3.1, 0.055, 0.07, 'liso', LETREROS);
  caja(4.9, 5.16, 3.13, 3.18, 0.055, 0.07, 'liso', LETREROS);

  // ---------- entrance ----------
  ventana('frente', 4.4, 6.7, 0.04, 2.65, 1.0, {vidrio: 0x2f363c, marco: NEGRO, grosor: 0.07, saliente: 0.06, nx: 3});
  aviso('frente', 5.25, 6.1, 2.26, 2.52, 0.93, '74-73', {fondo: 0x2a2a30, tinta: TINTA});
  caja(5.12, 5.16, 0.85, 1.65, 0.88, 0.98, 'metal', 0xc9c9c7);
  caja(5.96, 6.0, 0.85, 1.65, 0.88, 0.98, 'metal', 0xc9c9c7);
  caja(5.55, 5.8, 1.75, 2.05, 0.95, 1.0, 'liso', 0xe8e6e0);
  caja(4.3, 6.75, 0, 0.05, 0.75, 1.0, 'concreto', 0x8a857d);
  // white pillar with number plate
  caja(6.75, 7.25, 0, 2.65, 0.65, 1.0, 'liso', BLANCO);
  caja(6.86, 7.12, 2.38, 2.54, 0.62, 0.65, 'liso', NEGRO);

  // ---------- right block ----------
  ventana('frente', 7.3, 10.35, 0.08, 2.62, 1.0, {vidrio: 0x7d7c74, marco: 0x9a978f, grosor: 0.07, saliente: 0.06, nx: 3});
  caja(7.25, 10.4, 0, 0.08, 0.85, 1.0, 'concreto', 0x8a857d);
  caja(9.22, 9.26, 0.9, 1.5, 0.88, 0.98, 'metal', 0xc9c9c7);
  ventana('frente', 7.85, 10.3, 3.4, 5.0, 1.0, {vidrio: VIDC, marco: MARCO, grosor: 0.09, saliente: 0.06});
  pano('frente', 7.95, 10.2, 3.5, 4.2, 0.97, 'vidrio', ESM);

  // ---------- back facade ----------
  rejilla(0.8, 9.9, 3.1, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25.1, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('fondo', 1.2, 3.4, 0.9, 2.4, 25.1, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.6, 6.0, 0.05, 2.4, 25.1, {vidrio: 0x3c454a, marco: MARCO, nx: 2});
  ventana('fondo', 7.2, 9.4, 0.9, 2.4, 25.1, {vidrio: VID, marco: MARCO, nx: 2});
}
