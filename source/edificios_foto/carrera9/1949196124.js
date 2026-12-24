export const medidas = { ancho: 11.0, fondo: 21.1, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e5e0, PIEDRA = 0x8b8171, LAD = 0x8a5a41, MARCO = 0xe9e8e2;
  const VID = 0x2b3236, OSC = 0x24272a, AZUL = 0x1c3f9e, W = 10.88, F = 14.78;

  // ---------- Main volumes ----------
  caja(0, W, 0, 3.0, 0.6, F, 'liso', BL);
  caja(0, W, 2.93, 6.3, 0, F, 'liso', BL);
  caja(0, 3.78, 0, 3.2, F - 0.02, 21.05, 'liso', 0xd9d6cd);
  caja(0, 3.78, 3.2, 3.35, F - 0.02, 21.05, 'concreto', 0x8f8a80);

  // ---------- Roof, eaves and parapets ----------
  caja(0, W, 6.2, 6.3, -0.55, 0.05, 'liso', 0xefeee9);
  caja(0, W, 6.28, 6.55, -0.65, 1.0, 'concreto', PIEDRA);
  caja(0, W, 6.55, 6.61, -0.68, 1.0, 'liso', 0xdedcd5);
  caja(0, W, 6.3, 6.4, 1.0, F, 'concreto', 0x85827b);
  caja(0, 0.15, 6.4, 6.61, 1.0, F, 'liso', BL);
  caja(W - 0.15, W, 6.4, 6.61, 1.0, F, 'liso', BL);
  caja(0.15, W - 0.15, 6.4, 6.61, F - 0.15, F, 'liso', BL);
  techo(0.15, W - 0.15, 1.0, F - 0.15, 6.42, 'concreto', 0x77756f);
  // dark rooftop volume, beige box and flues
  caja(5.9, 9.6, 6.38, 7.65, 3.2, 8.2, 'liso', 0x2b2f35);
  caja(5.85, 9.65, 7.65, 7.72, 3.15, 8.25, 'metal', 0x202328);
  caja(7.3, 7.9, 7.7, 7.98, 4.2, 4.8, 'liso', 0xc9b48f);
  caja(7.22, 7.34, 7.7, 8.2, 4.3, 4.42, 'metal', 0x8e8f8d);
  caja(7.16, 7.4, 8.2, 8.27, 4.24, 4.48, 'metal', 0x6f706e);
  caja(7.0, 7.04, 7.7, 8.15, 4.3, 4.34, 'metal', 0x55585a);

  // ---------- Slab band between floors ----------
  caja(0, W, 2.95, 3.22, -0.32, 0.02, 'concreto', PIEDRA);
  caja(0, W, 3.22, 3.26, -0.34, 0.02, 'liso', 0xcfccc3);
  caja(0, W, 2.9, 2.95, -0.26, 0.6, 'liso', 0xdad8d0);

  // ---------- Upper windows ----------
  function ventanaAlta(a0, a1) {
    const y0 = 4.08, y1 = 5.8, g = 0.13;
    // projecting stone surround
    caja(a0, a1, y1 - g, y1, -0.2, 0.01, 'concreto', PIEDRA);
    caja(a0, a1, y0, y0 + g, -0.2, 0.01, 'concreto', PIEDRA);
    caja(a0, a0 + g, y0 + g, y1 - g, -0.2, 0.01, 'concreto', PIEDRA);
    caja(a1 - g, a1, y0 + g, y1 - g, -0.2, 0.01, 'concreto', PIEDRA);
    const b0 = a0 + g, b1 = a1 - g, c0 = y0 + g, c1 = y1 - g, w = b1 - b0;
    const m1 = b0 + w * 0.23, m2 = b0 + w * 0.73, t = c1 - 0.33;
    ventana('frente', b0, m1, c0, t, -0.01, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', b0, m1, t, c1, -0.01, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', m1, m2, c0, c1, -0.01, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', m2, b1, c0, t, -0.01, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', m2, b1, t, c1, -0.01, {vidrio: VID, marco: MARCO, grosor: 0.05});
    // staggered security grille
    const filas = 5, cols = Math.round(w / 0.2), dy = (c1 - c0) / filas, dx = w / cols;
    for (let j = 1; j < filas; j++)
      caja(b0, b1, c0 + j * dy - 0.007, c0 + j * dy + 0.007, -0.045, -0.005, 'metal', 0xaaa69b);
    for (let j = 0; j < filas; j++)
      for (let i = 1; i < cols; i++) {
        const x = b0 + (i + (j % 2 ? 0.25 : -0.25)) * dx;
        caja(x - 0.007, x + 0.007, c0 + j * dy, c0 + (j + 1) * dy, -0.045, -0.005, 'metal', 0xaaa69b);
      }
  }
  ventanaAlta(0.05, 1.9);
  ventanaAlta(3.1, 5.87);
  ventanaAlta(7.0, 10.15);
  // small yellow notice in the middle window
  caja(5.2, 5.52, 4.95, 5.23, -0.06, 0, 'liso', 0xd8c56a);
  pano('frente', 5.26, 5.46, 5.03, 5.14, -0.065, 'liso', 0x3a3420);

  // ---------- Upper signs ----------
  // left shop: white sign with green round emblem
  caja(0.05, 2.02, 3.32, 3.86, -0.1, 0.01, 'liso', 0xeceae4);
  aviso('frente', 1.12, 1.98, 3.42, 3.76, -0.11, 'Tel. 213 5760', {fondo: 0xeceae4, tinta: 0x3b7a5c});
  function disco(cx, cy, r, z, col) {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  }
  disco(0.7, 3.6, 0.36, -0.115, 0x2f7d5b);
  disco(0.7, 3.6, 0.28, -0.125, 0xf0efe9);
  aviso('frente', 0.48, 0.92, 3.5, 3.65, -0.135, 'Los Cerritos', {fondo: 0xf0efe9, tinta: 0x2f7d5b});

  // construsoluciones: white panel, red "ra" logo, black lettering
  caja(3.12, 5.88, 3.27, 4.04, -0.06, 0.01, 'liso', 0xeeede9);
  aviso('frente', 3.3, 5.75, 3.29, 3.57, -0.07, 'construsoluciones', {fondo: 0xeeede9, tinta: 0x17181a});
  const R = 0xd8402f;
  caja(4.27, 4.33, 3.61, 3.99, -0.11, -0.05, 'liso', R);
  caja(4.27, 4.74, 3.94, 4.0, -0.11, -0.05, 'liso', R);
  caja(4.68, 4.74, 3.61, 3.94, -0.11, -0.05, 'liso', R);
  caja(4.42, 4.68, 3.79, 3.84, -0.11, -0.05, 'liso', R);
  caja(4.42, 4.48, 3.61, 3.79, -0.11, -0.05, 'liso', R);
  caja(4.48, 4.68, 3.61, 3.66, -0.11, -0.05, 'liso', R);

  // Drogueria light box
  caja(6.5, 10.5, 3.28, 4.08, -0.36, 0.01, 'liso', AZUL);
  aviso('frente', 7.0, 9.3, 3.67, 4.04, -0.37, 'Drogueria', {fondo: AZUL, tinta: 0xf4f1e6});
  aviso('frente', 6.55, 9.55, 3.34, 3.65, -0.37, 'y Minimercado Medimarket', {fondo: AZUL, tinta: 0xf4f1e6});
  cuad([9.75, 3.3, -0.37], [10.48, 3.3, -0.37], [10.48, 4.06, -0.37], [9.62, 4.06, -0.37], 'liso', 0xe4dfc8);
  aviso('frente', 9.8, 10.44, 3.5, 3.85, -0.38, 'droxi', {fondo: 0xe4dfc8, tinta: 0x1f4a9c});

  // ---------- Ground floor: left shop with white grilles ----------
  caja(0, 1.42, 0, 0.65, 0, 0.6, 'ladrillo', LAD);
  caja(0, 1.42, 0.65, 0.72, -0.05, 0.6, 'liso', MARCO);
  ventana('frente', 0, 1.42, 0.72, 2.9, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(1.42, 2.47, 0, 0.12, 0, 0.6, 'concreto', 0x8d8a82);
  ventana('frente', 1.42, 2.47, 0.12, 2.9, 0.45, {vidrio: OSC, marco: 0x77736b, nx: 2, ny: 1});
  caja(1.38, 1.45, 0.12, 2.92, 0, 0.6, 'liso', MARCO);
  function reja(a0, a1, y0, y1, n, hs) {
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.012 + (a1 - a0 - 0.024) * i / n;
      caja(x - 0.011, x + 0.011, y0, y1, 0.02, 0.045, 'metal', 0xf0f0ec);
    }
    for (const h of hs) caja(a0, a1, h - 0.018, h + 0.018, 0.015, 0.05, 'metal', 0xf0f0ec);
  }
  reja(0, 1.38, 0.7, 2.92, 10, [0.74, 1.5, 2.45, 2.88]);
  reja(1.45, 2.47, 0.12, 2.92, 8, [0.16, 1.55, 2.48, 2.88]);
  caja(1.5, 1.92, 0.72, 1.28, 0.0, 0.05, 'metal', 0xe8e8e4);

  // ---------- Brick wall and display board ----------
  caja(2.47, 5.15, 0, 2.93, 0, 0.6, 'ladrillo', LAD);
  caja(2.87, 4.9, 0.58, 2.76, -0.12, 0.01, 'concreto', 0x7d7566);
  caja(2.99, 4.78, 0.7, 2.64, -0.14, -0.1, 'liso', 0xd5d8da);
  pano('frente', 3.04, 4.73, 0.75, 2.59, -0.145, 'liso', 0x9fadb5);
  cuad([3.04, 0.75, -0.15], [3.8, 0.75, -0.15], [3.04, 1.4, -0.15], [3.04, 1.1, -0.15], 'liso', 0xc98a78);
  const fotos = [0x77806f, 0xb35c3c, 0x8d98a6, 0x55803f, 0xa99b58, 0x65727c];
  rejilla(3.12, 4.65, 1.65, 2.45, 3, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.152, 'liso', 0xf0f0ee);
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, -0.157, 'liso', fotos[(j * 3 + i) % 6]);
    pano('frente', a0 + 0.02, a1 - 0.02, (y0 + y1) / 2 + 0.04, y1 - 0.02, -0.161, 'liso', 0xb9c8d4);
  }, {margenX: 0.03, margenY: 0.03});
  pano('frente', 3.12, 3.32, 1.34, 1.54, -0.155, 'liso', R);
  aviso('frente', 3.36, 4.66, 1.34, 1.54, -0.155, 'construsoluciones', {fondo: 0x9fadb5, tinta: 0x7c241d});
  aviso('frente', 3.2, 4.36, 1.05, 1.24, -0.155, '+57 316 463 9256', {fondo: 0x9fadb5, tinta: 0x17202a});
  aviso('frente', 3.2, 4.36, 0.9, 1.01, -0.155, 'www.raconstrusoluciones.com', {fondo: 0x9fadb5, tinta: 0x26323c});
  pano('frente', 4.42, 4.66, 0.92, 1.18, -0.155, 'liso', 0xf2f2f2);
  pano('frente', 4.46, 4.62, 0.96, 1.14, -0.16, 'liso', 0x40464b);

  // ---------- White entrance door ----------
  caja(5.15, 6.55, 0, 0.26, 0, 0.6, 'concreto', 0x8d8a82);
  caja(5.15, 6.55, 0.26, 2.93, 0.18, 0.6, 'liso', 0xe2e2df);
  caja(5.15, 5.23, 0.26, 2.93, -0.02, 0.2, 'liso', 0xf1f1ee);
  caja(6.47, 6.55, 0.26, 2.93, -0.02, 0.2, 'liso', 0xf1f1ee);
  caja(5.23, 6.47, 2.55, 2.63, -0.02, 0.2, 'liso', 0xf1f1ee);
  caja(5.23, 6.47, 0.27, 2.55, 0.12, 0.19, 'liso', 0xf3f3f1);
  for (let i = 1; i < 8; i++) {
    const x = 5.23 + 1.24 * i / 8;
    pano('frente', x - 0.006, x + 0.006, 0.4, 2.48, 0.115, 'liso', 0xc5c5c2);
    pano('frente', x - 0.006, x + 0.006, 2.65, 2.9, 0.175, 'liso', 0xbdbdba);
  }
  caja(5.8, 5.9, 1.98, 2.2, 0.07, 0.13, 'metal', 0x25272a);
  caja(5.33, 5.37, 1.1, 1.38, 0.06, 0.13, 'metal', 0x25272a);
  caja(5.31, 5.39, 1.5, 1.58, 0.09, 0.13, 'metal', 0x25272a);
  pano('frente', 6.2, 6.38, 2.7, 2.83, 0.17, 'liso', 0x4a7774);

  // ---------- Brick pier ----------
  caja(6.55, 7.0, 0, 2.93, 0, 0.6, 'ladrillo', LAD);
  aviso('frente', 6.58, 6.9, 2.76, 2.88, -0.015, '128 - 78', {fondo: 0x26392f, tinta: 0xe6e6da});
  aviso('frente', 6.6, 6.9, 2.4, 2.51, -0.015, '127-95', {fondo: 0x3a4a40, tinta: 0xe6e6da});
  caja(6.7, 6.78, 1.82, 1.96, -0.03, 0.01, 'liso', 0xe9e8e2);

  // ---------- Pharmacy shopfront (recessed) ----------
  caja(7.0, 7.1, 0, 2.93, -0.02, 0.6, 'liso', 0xf0f0ec);
  caja(9.8, 9.88, 0, 2.93, -0.02, 0.6, 'liso', 0xf0f0ec);
  caja(7.1, 9.8, 0, 0.2, 0, 0.6, 'concreto', 0x97938a);
  caja(7.1, 9.8, 2.48, 2.93, 0.0, 0.6, 'liso', 0x2c2c2b);
  caja(7.1, 9.8, 2.5, 2.66, -0.08, 0.02, 'metal', 0x1f5c96);
  caja(7.1, 9.8, 2.68, 2.92, -0.08, 0.02, 'liso', 0x23221f);
  pano('frente', 7.13, 7.35, 2.71, 2.89, -0.085, 'liso', 0xe0b23a);
  aviso('frente', 7.4, 9.77, 2.7, 2.9, -0.09, 'DOMICILIOS: 601 926 09 78 - 320 369 76 39', {fondo: 0x23221f, tinta: 0xf0cf45});
  ventana('frente', 7.1, 8.35, 0.2, 2.48, 0.55, {vidrio: 0x1b2022, marco: 0x55595b, grosor: 0.05});
  ventana('frente', 8.35, 9.8, 0.2, 2.48, 0.45, {vidrio: 0x2d3a3a, marco: 0x8d9193, grosor: 0.05, nx: 2});
  // red adverts stuck to the glass
  pano('frente', 8.92, 9.73, 1.2, 2.4, 0.37, 'liso', 0xa5282b);
  aviso('frente', 8.97, 9.4, 2.1, 2.3, 0.36, 'dolex', {fondo: 0x2f8a4d, tinta: 0xffffff});
  aviso('frente', 8.97, 9.4, 1.55, 1.75, 0.36, 'dolex', {fondo: 0xc93232, tinta: 0xffffff});
  aviso('frente', 9.45, 9.7, 2.08, 2.34, 0.36, '6', {fondo: 0xa5282b, tinta: 0xffffff});

  // ---------- Right brick pier and white corner ----------
  caja(9.88, 10.6, 0, 2.93, 0, 0.6, 'ladrillo', LAD);
  caja(10.6, W, 0, 2.93, -0.02, 0.6, 'liso', BL);
  caja(10.04, 10.42, 0.78, 2.42, -0.07, 0.01, 'liso', 0x1d4a9a);
  const letras = 'DROGUERÍA';
  for (let i = 0; i < letras.length; i++) {
    const yy = 2.38 - i * 0.155;
    aviso('frente', 10.12, 10.34, yy - 0.15, yy, -0.08, letras[i], {fondo: 0x1d4a9a, tinta: 0xf2f2ee});
  }
  pano('frente', 10.09, 10.37, 0.82, 0.95, -0.08, 'liso', 0xd9dde2);
  aviso('frente', 9.95, 10.2, 2.65, 2.78, -0.015, '127-91', {fondo: 0x262a42, tinta: 0xffffff});

  // ---------- Entrance steps ----------
  caja(0.88, 2.93, 0, 0.12, -0.45, 0.01, 'concreto', 0x918e86);
  caja(4.62, 7.45, 0, 0.13, -0.75, 0.01, 'concreto', 0x918e86);
  caja(4.95, 7.1, 0.13, 0.26, -0.4, 0.01, 'concreto', 0x9a968d);
  caja(7.1, 9.8, 0, 0.18, -0.35, 0.01, 'concreto', 0x918e86);

  // ---------- Corner floodlight, conduits ----------
  caja(10.32, 10.38, 5.72, 5.78, -0.2, 0.01, 'metal', 0x303234);
  caja(10.24, 10.46, 5.6, 5.74, -0.28, -0.16, 'metal', 0x303234);
  caja(10.68, 10.71, 3.26, 6.2, -0.03, 0.01, 'metal', 0x3a3b3c);
  caja(0, W, 5.93, 5.95, -0.025, 0.01, 'metal', 0x3a3b3c);

  // ---------- Right side: white blank wall ----------
  pano('der', 0.02, F - 0.02, 0, 0.35, W + 0.006, 'concreto', 0xa9a69d);
  pano('der', 1.0, F - 0.02, 2.98, 3.02, W + 0.006, 'liso', 0xcfcdc6);

  // ---------- Back (inferred) ----------
  for (const a of [4.7, 7.9]) {
    ventana('fondo', a, a + 1.8, 4.2, 5.6, F, {vidrio: VID, marco: MARCO, nx: 3});
    caja(a - 0.08, a + 1.88, 4.1, 4.2, F - 0.01, F + 0.06, 'concreto', PIEDRA);
  }
  ventana('fondo', 1.0, 2.8, 4.2, 5.6, F, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.9, 9.7, 1.0, 2.4, F, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.0, 6.0, 0, 2.2, F - 0.01, F + 0.05, 'metal', 0x6b6d6c);
  ventana('der', 16.2, 17.8, 1.0, 2.3, 3.78, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 18.6, 20.2, 1.0, 2.3, 3.78, {vidrio: VID, marco: MARCO, nx: 2});
}
