export const medidas = { ancho: 17.6, fondo: 24, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x2f8055, VERDE2 = 0x276e48, BANDA = 0x1d7a3e, PANEL = 0xbfc1c6;
  const BLANCO = 0xd6d6d2, GRIS = 0x8d9092, OSCURO = 0x3c3f42, TECHO = 0x85857f;
  const W = 17.5, H0 = 3.1, G = 0.9; // right wall, ground floor height, ground floor setback

  // ---------- GROUND FLOOR VOLUMES ----------
  caja(0, 6, 0, H0, G, 24, 'liso', BLANCO);
  caja(6, 11.1, 0, H0, 10, 24, 'liso', 0x55575a);
  caja(11.1, 12.7, 0, H0, G, 24, 'liso', BLANCO);
  caja(12.7, 14.0, 0, H0, 4.6, 24, 'liso', 0xa9aaa6);
  caja(14.0, W, 0, H0, G, 24, 'liso', BLANCO);
  // floors of the recesses and the soffit under the overhang
  techo(6, 11.1, G, 10, 0.03, 'concreto', 0x6f6d68);
  techo(12.7, 14.0, G, 4.6, 0.03, 'concreto', 0x8b8984);
  cuad([0, H0, 0], [W, H0, 0], [W, H0, G], [0, H0, G], 'liso', 0xa5a7a6);
  cuad([6, H0, G], [11.1, H0, G], [11.1, H0, 10], [6, H0, 10], 'liso', 0x5c5e60);
  cuad([12.7, H0, G], [14, H0, G], [14, H0, 4.6], [12.7, H0, 4.6], 'liso', 0x8a8c8c);

  // ---------- UPPER VOLUMES ----------
  caja(0, W, H0, 7.8, 0, 3, 'liso', VERDE);
  caja(0, 8.8, H0, 7.8, 3, 10, 'liso', BLANCO);
  caja(8.8, W, H0, 7.8, 3, 10, 'liso', VERDE);
  // parapet
  caja(0, W, 7.8, 8.2, 0, 0.25, 'liso', VERDE);
  caja(0, 0.25, 7.8, 8.2, 0.25, 10, 'liso', VERDE);
  caja(W - 0.25, W, 7.8, 8.2, 0.25, 10, 'liso', VERDE);
  caja(0.25, W - 0.25, 7.8, 8.2, 9.75, 10, 'liso', BLANCO);
  techo(0.25, W - 0.25, 0.25, 9.75, 7.82, 'concreto', TECHO);

  // rear body, lower, with a gently sloped roof
  caja(0, 8.8, H0, 6.8, 10, 24, 'liso', BLANCO);
  caja(8.8, W, H0, 6.8, 10, 24, 'liso', VERDE);
  inclinado(0, W, 7.6, 10, 6.9, 24, 'metal', 0x8f9693);
  cuad([W, 6.8, 10], [W, 6.8, 24], [W, 6.9, 24], [W, 7.6, 10], 'liso', VERDE2);
  cuad([0, 6.8, 10], [0, 6.8, 24], [0, 6.9, 24], [0, 7.6, 10], 'liso', BLANCO);
  cuad([0, 6.8, 24], [W, 6.8, 24], [W, 6.9, 24], [0, 6.9, 24], 'liso', VERDE2);
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    cuad([x - 0.04, 7.63, 10], [x + 0.04, 7.63, 10], [x + 0.04, 6.93, 24], [x - 0.04, 6.93, 24], 'metal', 0x767d7a);
  }

  // ---------- MAIN FACADE: LARGE PANEL AND SIGNS ----------
  caja(1.6, 16.0, 4.25, 7.45, -0.05, 0, 'liso', PANEL);
  for (let i = 1; i < 6; i++) {
    const x = 1.6 + i * 2.4;
    if (i === 1 || i === 5) pano('frente', x - 0.01, x + 0.01, 4.27, 7.43, -0.056, 'liso', 0xabadb2);
  }
  // white panel surround
  caja(1.54, 1.6, 4.25, 7.51, -0.07, 0, 'liso', VERDE2);
  caja(16.0, 16.06, 4.25, 7.51, -0.07, 0, 'liso', VERDE2);
  caja(1.6, 16.0, 7.45, 7.51, -0.07, 0, 'liso', VERDE2);
  // metal coping
  caja(0, W, 8.2, 8.25, 0, 0.28, 'metal', 0x4a8d68);

  // continuous green band
  caja(1.1, 16.4, 3.05, 4.25, -0.12, 0, 'liso', BANDA);
  aviso('frente', 1.5, 15.9, 3.2, 4.12, -0.13, 'SOMOS EXPERTOS EN DROGUERÍA', {fondo: BANDA, tinta: 0xffffff});

  // Locatel lettering
  aviso('frente', 6.85, 12.4, 5.2, 6.6, -0.065, 'Locatel', {fondo: PANEL, tinta: 0xf0efe6});
  aviso('frente', 8.0, 12.3, 4.72, 5.1, -0.065, 'Todo en Salud y Bienestar', {fondo: PANEL, tinta: 0xe9e9e4});

  // round emblem: raised ring in green, lime and orange
  const cx = 5.85, cy = 5.88, N = 28, zf = -0.17;
  const punto = (k, rx, ry, sk) => {
    const a = k / N * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    const px = Math.sign(c) * Math.pow(Math.abs(c), 0.8) * rx;
    const py = Math.sign(s) * Math.pow(Math.abs(s), 0.8) * ry;
    return [cx + px + py * sk, cy + py];
  };
  for (let k = 0; k < N; k++) {
    const t = (k + 0.5) / N;
    let col;
    if (t < 0.12) col = 0x2f8f4a;
    else if (t < 0.3) col = 0x4f9f45;
    else if (t < 0.42) col = 0x23856a;
    else if (t < 0.56) col = 0x1c7560;
    else if (t < 0.68) col = 0xe0a63a;
    else if (t < 0.88) col = 0xeeb23c;
    else col = 0x9dba45;
    const a = punto(k, 0.78, 0.86, 0.12), b = punto(k + 1, 0.78, 0.86, 0.12);
    const c = punto(k + 1, 0.3, 0.4, 0.25), d = punto(k, 0.3, 0.4, 0.25);
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [c[0], c[1], zf], [d[0], d[1], zf], 'liso', col);
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], -0.05], [a[0], a[1], -0.05], 'liso', 0xd9d8cc);
    cuad([d[0], d[1], zf], [c[0], c[1], zf], [c[0], c[1], -0.05], [d[0], d[1], -0.05], 'liso', 0xd9d8cc);
  }

  // ---------- GROUND FLOOR: LEFT SHOP WINDOW ----------
  caja(1.15, 5.65, 0, 0.32, G - 0.1, G, 'liso', 0xc9cac8);
  ventana('frente', 1.2, 5.6, 0.32, 2.8, G, {vidrio: 0x7f9296, marco: 0x9a9ea0, nx: 4, ny: 1, grosor: 0.07});
  caja(1.15, 5.65, 2.8, H0, G - 0.08, G, 'metal', GRIS);
  // window graphics
  const zp = G - 0.045;
  pano('frente', 1.5, 2.22, 0.55, 2.5, zp, 'liso', 0xd8d9d6);
  pano('frente', 1.55, 1.85, 1.25, 2.05, zp - 0.006, 'liso', 0xa8755c);
  pano('frente', 1.5, 2.22, 0.55, 0.95, zp - 0.006, 'liso', 0xb9c8c4);
  aviso('frente', 2.5, 3.25, 1.6, 2.2, zp, 'Locatel', {fondo: 0xc9d2cf, tinta: 0x2b7a4b});
  pano('frente', 3.6, 4.4, 0.55, 2.6, zp, 'liso', 0x3f8b4e);
  aviso('frente', 3.65, 4.35, 1.95, 2.5, zp - 0.006, 'OFERTAS', {fondo: 0x2f7d42, tinta: 0xffffff});
  pano('frente', 3.7, 4.3, 0.7, 1.45, zp - 0.006, 'liso', 0xdfe6dc);
  pano('frente', 4.65, 5.4, 0.55, 1.8, zp, 'liso', 0x4c9a5b);
  pano('frente', 4.8, 5.25, 0.7, 1.4, zp - 0.006, 'liso', 0xe5ebe2);
  // blue advert board beside the window
  caja(0.2, 1.0, 0, 2.2, G - 0.1, G, 'metal', 0x2f3a46);
  aviso('frente', 0.25, 0.95, 0.15, 2.12, G - 0.11, 'ES PODER', {fondo: 0x47729c, tinta: 0xffffff});
  // dark pillar between window and garage
  caja(5.65, 6, 0, H0, G - 0.1, G, 'liso', 0x65676b);

  // ---------- GARAGE ----------
  caja(5.95, 11.2, 2.75, H0, 0.68, G, 'metal', 0x9fa19e);
  for (let i = 0; i < 3; i++) pano('frente', 5.97, 11.18, 2.82 + i * 0.09, 2.835 + i * 0.09, 0.674, 'metal', 0x77797a);
  // left inner wall: poster and hazard stripe
  caja(6, 6.05, 0, 1.0, G, 3.6, 'liso', 0xd0d0cb);
  aviso('der', 1.2, 3.3, 1.25, 2.65, 6.02, 'LOCATEL', {fondo: 0x2f8a3f, tinta: 0xffffff});
  for (let i = 0; i < 6; i++) {
    pano('der', G + i * 0.45, G + (i + 1) * 0.45, 0.8, 1.0, 6.06, 'liso', i % 2 ? 0x2b2b2a : 0xd9a520);
  }
  pano('der', 3.7, 10, 0.03, H0, 6.01, 'liso', 0x6d6f70);
  // right inner wall
  pano('izq', 4.5, 10, 0.03, H0, 11.09, 'liso', 0x77797a);
  for (let i = 0; i < 12; i++) {
    pano('izq', G + 0.2 + i * 0.7, G + 0.2 + (i + 1) * 0.7, 0.8, 1.0, 11.08, 'liso', i % 2 ? 0x2b2b2a : 0xd9a520);
  }
  // inner column and dark back wall
  caja(6.8, 7.15, 0, H0, 6.2, 6.55, 'liso', 0xb9b9b4);
  caja(6.79, 7.16, 0.8, 1.0, 6.19, 6.56, 'liso', 0xd9a520);
  pano('frente', 6.02, 11.08, 0.03, H0, 9.98, 'liso', 0x34363a);
  // pier to the right of the garage
  caja(11.1, 11.35, 0, 2.75, G - 0.12, G, 'metal', 0x8b8e90);

  // ---------- STAIR ENTRANCE AND RIGHT SHOP ----------
  caja(11.2, 16.8, 2.7, H0, 0.68, G, 'metal', 0xa9aba8);
  for (let i = 0; i < 3; i++) pano('frente', 11.22, 16.78, 2.78 + i * 0.1, 2.795 + i * 0.1, 0.674, 'metal', 0x7f8182);

  const cartel = (a0, a1) => {
    ventana('frente', a0, a1, 0.12, 2.68, G, {vidrio: 0x8b9a98, marco: 0xc4c6c4, grosor: 0.06});
    const q = G - 0.045, m = (a0 + a1) / 2, w = a1 - a0;
    pano('frente', a0 + 0.1, a1 - 0.1, 0.8, 2.55, q, 'liso', 0x6d7a35);
    pano('frente', a0 + 0.1, a1 - 0.1, 0.22, 0.8, q, 'liso', 0xd9dad4);
    aviso('frente', a0 + 0.15, a1 - 0.15, 2.15, 2.48, q - 0.006, 'Vive Bienestar', {fondo: 0x55692e, tinta: 0xffffff});
    for (let s = -1; s <= 1; s += 2) {
      const c = m + s * w * 0.2, r = w * 0.15;
      pano('frente', c - r, c + r, 0.95, 1.75, q - 0.006, 'liso', 0xc87a1e);
      pano('frente', c - r, c + r, 1.2, 1.5, q - 0.012, 'liso', 0xe9c04a);
      pano('frente', c - r * 0.85, c + r * 0.85, 1.75, 1.95, q - 0.006, 'liso', 0x24221f);
    }
  };
  cartel(11.4, 12.62);
  cartel(15.05, 16.65);

  // staircase inside the opening
  for (let i = 0; i < 9; i++) {
    const z = 1.6 + i * 0.32;
    caja(12.72, 13.98, 0, 0.18 * (i + 1), z, i === 8 ? 4.6 : z + 0.32, 'concreto', i % 2 ? 0xb5b5b0 : 0xbdbdb8);
  }
  // sloped handrail with balusters
  cuad([12.8, 1.05, 1.65], [12.8, 1.11, 1.65], [12.8, 2.62, 4.4], [12.8, 2.56, 4.4], 'metal', 0x2c2e30);
  for (let i = 0; i < 9; i++) {
    const z = 1.72 + i * 0.32, y = 0.18 * (i + 1);
    caja(12.78, 12.82, y, y + 0.93, z, z + 0.04, 'metal', 0x2c2e30);
  }
  caja(12.62, 12.72, 0, 2.7, G - 0.08, G, 'metal', 0xb9bbba);
  // green door
  caja(14.0, 14.98, 0, 2.7, G - 0.07, G, 'metal', 0x24563a);
  pano('frente', 14.1, 14.88, 0.1, 2.55, G - 0.076, 'metal', 0x1f4a33);
  caja(14.76, 14.81, 1.0, 1.35, G - 0.13, G - 0.07, 'metal', 0xc7c9c8);
  // low base of the end wall
  caja(16.7, W, 0, 0.3, G - 0.05, G, 'concreto', 0xa3a39e);
  // soffit light
  caja(9.3, 9.5, 2.98, H0, 0.3, 0.5, 'metal', 0xe5e5df);

  // ---------- RIGHT SIDE ----------
  caja(W, 17.55, 6.75, 7.35, 1.2, 4.2, 'metal', 0x1f5a3c);
  aviso('der', 1.28, 4.12, 6.82, 7.28, 17.56, 'Locatel', {fondo: 0x2c7a50, tinta: 0xd9e4d6});
  pano('der', 0.05, 9.95, 5.3, 5.34, 17.51, 'liso', 0x8fb09b);
  for (let i = 1; i < 6; i++) pano('der', i * 4, i * 4 + 0.05, H0, 6.75, 17.508, 'liso', VERDE2);
  caja(W, 17.58, 6.68, 6.8, 10, 24, 'metal', 0x2a5a42);
  rejilla(12, 22, 5.0, 6.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, W, {vidrio: 0x53666e, marco: 0x9da19f, nx: 3, saliente: 0.05});
  }, {margenX: 0.7, margenY: 0.2});

  // ---------- BACK ----------
  // back wall is recessed visually only through its openings, all kept inside the lot
  rejilla(0.5, 17, 4.1, 6.1, 5, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, 24, 'vidrio', 0x5a6c74);
  }, {margenX: 0.5, margenY: 0.2});

  // ---------- ROOFTOP ----------
  const R = 7.8;
  caja(11.8, 16.6, R, 9.3, 3, 8, 'liso', 0xcbccc8);
  caja(11.6, 16.8, 9.3, 9.5, 2.8, 8.2, 'concreto', 0x9b9b95);
  ventana('izq', 4.2, 6.6, 8.4, 9.1, 11.8, {vidrio: 0x5c6d75, marco: 0x8f9391, nx: 3});
  baranda('der', 3.0, 8.0, 9.5, 16.65, {alto: 0.85, color: 0xb9bcbc, cada: 0.9});
  baranda('frente', 16.1, 16.65, 9.5, 3.0, {alto: 0.85, color: 0xb9bcbc, cada: 0.5});
  // dark exhaust stack with a wider cap
  const cil = (x, z, r0, r1, y0, y1, col) => {
    const n = 12;
    for (let k = 0; k < n; k++) {
      const a = k / n * Math.PI * 2, b = (k + 1) / n * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([x + ca * r0, y0, z + sa * r0], [x + cb * r0, y0, z + sb * r0],
           [x + cb * r1, y1, z + sb * r1], [x + ca * r1, y1, z + sa * r1], 'metal', col);
    }
  };
  cil(15.5, 3.7, 0.3, 0.3, 9.5, 9.95, 0x3a3b3d);
  cil(15.5, 3.7, 0.3, 0.52, 9.95, 10.1, 0x2d2e30);
  cil(15.5, 3.7, 0.52, 0.52, 10.1, 10.42, 0x37383a);
  cil(15.5, 3.7, 0.52, 0.02, 10.42, 10.48, 0x2d2e30);
  // air-conditioning units
  for (let i = 0; i < 3; i++) {
    const x = 7.2 + i * 1.4;
    caja(x, x + 1.0, R, 8.75, 5.2, 5.8, 'metal', 0xc4c6c3);
    pano('frente', x + 0.12, x + 0.88, 7.95, 8.62, 5.19, 'metal', OSCURO);
  }
  // duct from the units to the rooftop room
  caja(8.0, 11.8, R, 8.15, 6.4, 6.8, 'metal', 0xa7aaa8);
}
