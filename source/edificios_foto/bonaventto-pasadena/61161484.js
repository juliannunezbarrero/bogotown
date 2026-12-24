export const medidas = { ancho: 12, fondo: 22.7, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, CREMA = 0xdccfa4, MURO = 0xd6ccb0, GRIS = 0x59606c;
  const VERDE = 0x1f4a2c, VERDE2 = 0x173a24, PIEDRA = 0x85786a, AZUL = 0x1f4fa3;
  const VID = 0x8b97a3, MARCO = 0xc9cbcc;
  const TEJ = [0xa8674a, 0x95573f, 0xb47a5a, 0x8a5a45];
  const TEJV = [0x8d6552, 0x7b5a4b, 0x9a7360, 0x6f5548];

  // Barrel-tile slope: ribs run along z
  function tejas(x0, x1, ya, za, yb, zb, paso, h, cols) {
    inclinado(x0, x1, ya, za, yb, zb, 'liso', 0x6d4838);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.08, d = a + w * 0.84;
      const b = a + w * 0.24, c = d - w * 0.24;
      const col = cols[(i * 7 + (i >> 1)) % cols.length];
      cuad([a, ya, za], [b, ya + h, za], [b, yb + h, zb], [a, yb, zb], 'liso', col);
      cuad([b, ya + h, za], [c, ya + h, za], [c, yb + h, zb], [b, yb + h, zb], 'liso', col);
      cuad([c, ya + h, za], [d, ya, za], [d, yb, zb], [c, yb + h, zb], 'liso', col);
      cuad([a, ya, za], [d, ya, za], [c, ya + h, za], [b, ya + h, za], 'liso', 0x5e3c30);
    }
  }

  // ---------- Patio paving and lawn ----------
  caja(0.05, 11.95, 0, 0.05, 1.9, 16.6, 'concreto', 0x9a958a);
  caja(0.05, 4.25, 0, 0.05, 16.6, 22.4, 'concreto', 0x9a958a);
  techo(0.25, 2.3, 2.6, 15.3, 0.06, 'liso', 0x5d7a3c);

  // ---------- Two-storey house ----------
  caja(4.3, 12, 0, 5.5, 9, 16.6, 'liso', BLANCO);
  pano('izq', 9, 16.6, 0, 5.5, 4.285, 'liso', CREMA);
  for (const x of [4.29, 11.99]) {
    cuad([x, 5.5, 9], [x, 5.5, 16.6], [x, 6.27, 13.0], [x, 6.27, 12.8], 'liso', x < 5 ? CREMA : BLANCO);
  }
  // Dark front fascia, wrapped at the right end
  caja(4.2, 12, 5.0, 5.5, 8.65, 9, 'liso', GRIS);
  caja(11.72, 12, 3.1, 5.0, 8.85, 9, 'liso', BLANCO);
  caja(4.3, 12, 2.72, 2.86, 8.9, 9, 'liso', 0xcfd0d2);
  caja(4.3, 12, 5.25, 5.5, 16.6, 16.72, 'liso', GRIS);
  // Low-pitched tile roof
  tejas(4.15, 11.98, 5.5, 8.6, 6.3, 12.9, 0.28, 0.08, TEJV);
  tejas(4.15, 11.98, 5.5, 16.74, 6.3, 12.9, 0.28, 0.08, TEJV);
  caja(4.15, 11.98, 6.26, 6.42, 12.78, 13.02, 'liso', 0x7b5a4b);
  // Chimney
  caja(10.5, 11.1, 5.5, 6.75, 11.6, 12.2, 'concreto', 0xb5b0a8);
  caja(10.4, 11.2, 6.75, 6.87, 11.5, 12.3, 'concreto', 0x77726c);
  caja(10.65, 10.95, 6.87, 7.0, 11.75, 12.05, 'metal', 0x55524e);

  // Upper floor front windows
  ventana('frente', 5.65, 6.35, 3.35, 4.95, 9, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 7.55, 8.0, 3.35, 4.95, 9, {vidrio: VID, marco: MARCO});
  ventana('frente', 8.0, 9.75, 3.35, 4.95, 9, {vidrio: 0xa4abb0, marco: MARCO});
  ventana('frente', 9.75, 10.95, 3.35, 4.95, 9, {vidrio: 0xa4abb0, marco: MARCO});
  ventana('frente', 10.95, 11.6, 3.35, 4.95, 9, {vidrio: VID, marco: MARCO});
  caja(7.45, 11.7, 3.25, 3.35, 8.88, 9, 'liso', 0xd2d3d5);
  caja(5.55, 6.45, 3.25, 3.35, 8.88, 9, 'liso', 0xd2d3d5);
  // Ground floor front
  pano('frente', 4.3, 7.6, 0, 2.72, 8.985, 'liso', CREMA);
  caja(4.7, 5.65, 0.05, 2.2, 8.92, 9, 'liso', 0x5b3b27);
  ventana('frente', 6.0, 7.3, 0.9, 2.2, 8.98, {vidrio: VID, marco: VERDE, nx: 3});
  // Left side and back windows
  ventana('izq', 11.6, 12.5, 0.9, 2.1, 4.28, {vidrio: VID, marco: VERDE, nx: 2});
  ventana('fondo', 5.3, 6.9, 3.5, 4.8, 16.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 8.9, 10.7, 3.5, 4.8, 16.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.3, 6.9, 0.9, 2.2, 16.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 8.9, 10.7, 0.9, 2.2, 16.6, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Single-storey wing with arched windows ----------
  caja(7.6, 12, 0, 2.45, 3.6, 9, 'liso', CREMA);
  techo(7.6, 12, 3.6, 9, 2.46, 'concreto', 0x9b8f84);
  // Tile coping on its garden side
  for (let i = 0; i < 20; i++) {
    const z = 3.6 + i * 0.27;
    caja(7.42, 7.85, 2.42, 2.55, z + 0.02, z + 0.24, 'liso', TEJ[(i * 3) % 4]);
  }
  function arco(z0, z1, y0, yr) {
    const zc = (z0 + z1) / 2;
    function forma(r, x, base, mat, col) {
      const n = 8;
      for (let i = 0; i < n; i++) {
        const a = -r + 2 * r * i / n, b = -r + 2 * r * (i + 1) / n;
        const ha = yr + Math.sqrt(Math.max(0, r * r - a * a));
        const hb = yr + Math.sqrt(Math.max(0, r * r - b * b));
        cuad([x, base, zc + a], [x, base, zc + b], [x, hb, zc + b], [x, ha, zc + a], mat, col);
      }
    }
    const r = (z1 - z0) / 2;
    forma(r + 0.12, 7.585, y0 - 0.1, 'liso', 0xb3a27c);
    forma(r, 7.57, y0, 'vidrio', 0x4e5a60);
    for (let i = 1; i < 6; i++) {
      const d = -r + 2 * r * i / 6;
      caja(7.53, 7.57, y0, yr + Math.sqrt(r * r - d * d), zc + d - 0.015, zc + d + 0.015, 'metal', 0x26302a);
    }
    caja(7.53, 7.57, yr - 0.02, yr + 0.02, z0, z1, 'metal', 0x26302a);
    caja(7.5, 7.6, y0 - 0.12, y0, z0 - 0.1, z1 + 0.1, 'liso', 0xa08e6c);
  }
  arco(4.5, 5.7, 0.55, 1.5);
  arco(7.1, 8.1, 0.75, 1.55);
  ventana('frente', 8.6, 10.4, 0.9, 2.1, 3.6, {vidrio: VID, marco: VERDE, nx: 3});

  // ---------- Rear cream annex, mono-pitch roof ----------
  caja(1.2, 4.3, 0, 2.7, 16, 22.4, 'liso', CREMA);
  for (const x of [1.2, 4.29]) {
    cuad([x, 2.7, 16], [x, 2.7, 22.4], [x, 3.57, 22.4], [x, 2.76, 16], 'liso', CREMA);
  }
  pano('fondo', 1.2, 4.3, 2.7, 3.57, 22.4, 'liso', CREMA);
  inclinado(0.85, 4.3, 2.8, 15.5, 3.7, 22.5, 'liso', 0x8a4a38);
  cuad([0.85, 2.68, 15.5], [0.85, 3.58, 22.5], [0.85, 3.7, 22.5], [0.85, 2.8, 15.5], 'liso', 0x6e3427);
  cuad([0.85, 2.68, 15.5], [4.3, 2.68, 15.5], [4.3, 3.58, 22.5], [0.85, 3.58, 22.5], 'liso', 0x6b4a38);
  pano('frente', 0.85, 4.3, 2.68, 2.8, 15.5, 'liso', 0x6e3427);
  pano('fondo', 0.85, 4.3, 3.58, 3.7, 22.5, 'liso', 0x6e3427);
  ventana('izq', 17.6, 20.6, 0.85, 2.45, 1.2, {vidrio: 0x9aa3ad, marco: VERDE, grosor: 0.09, nx: 6, ny: 2});
  caja(1.08, 1.2, 0.75, 0.85, 17.5, 20.7, 'liso', VERDE);
  caja(2.1, 3.0, 0.05, 2.15, 15.94, 16, 'liso', VERDE);
  ventana('fondo', 2.0, 3.4, 1.0, 2.2, 22.4, {vidrio: VID, marco: VERDE, nx: 3});

  // ---------- Side-street boundary wall ----------
  function tapia(z0, z1) {
    caja(0.06, 0.26, 0, 2.4, z0, z1, 'liso', MURO);
    caja(0.03, 0.06, 1.5, 1.6, z0, z1, 'liso', 0x45464b);
    caja(0.01, 0.06, 0, 0.45, z0, z1, 'concreto', PIEDRA);
  }
  function reja(z0, z1, h) {
    caja(0.06, 0.26, 0, h, z0, z1, 'liso', MURO);
    caja(0.01, 0.06, 0, 0.45, z0, z1, 'concreto', PIEDRA);
    caja(0.03, 0.29, h, h + 0.1, z0, z1, 'concreto', 0x4b4b4c);
    baranda('izq', z0, z1, h + 0.1, 0.16, {alto: 2.45 - h, color: VERDE2, cada: 0.17});
    caja(0.14, 0.18, 1.7, 1.74, z0, z1, 'metal', VERDE2);
  }
  tapia(2.2, 5.2);
  reja(5.2, 6.1, 0.7);
  tapia(6.1, 11.2);
  reja(11.2, 12.1, 0.7);
  tapia(12.1, 15.6);
  reja(15.6, 22.2, 0.95);
  caja(0.06, 1.2, 0, 2.4, 22.2, 22.4, 'liso', MURO);

  // ---------- Street gate with tiled canopy ----------
  function pilar(x0, x1) {
    caja(x0, x1, 0, 2.15, 1.85, 2.25, 'liso', CREMA);
    caja(x0 - 0.03, x1 + 0.03, 0, 0.55, 1.81, 2.28, 'concreto', PIEDRA);
    caja(x0 - 0.02, x1 + 0.02, 2.15, 2.22, 1.83, 2.27, 'liso', 0x6d5646);
    const c = (x0 + x1) / 2;
    for (const d of [-0.13, 0.13]) {
      caja(c + d - 0.055, c + d + 0.055, 1.15, 2.6, 1.74, 1.85, 'liso', VERDE);
      caja(c + d - 0.055, c + d + 0.055, 2.22, 2.6, 2.1, 2.2, 'liso', VERDE);
    }
  }
  caja(0.05, 0.35, 0, 2.6, 1.85, 2.25, 'liso', CREMA);
  pilar(1.95, 2.45);
  pilar(6.6, 7.15);
  aviso('frente', 1.98, 2.42, 2.2, 2.38, 1.72, '49-09', {fondo: 0x2d3b3a, tinta: 0xffffff});
  caja(1.98, 2.42, 2.2, 2.38, 1.725, 1.75, 'liso', 0x2d3b3a);
  function porton(x0, x1, hojas) {
    caja(x0, x1, 0.08, 1.3, 2.0, 2.05, 'metal', 0x245c33);
    const w = (x1 - x0) / hojas;
    for (let i = 0; i <= hojas; i++) {
      const x = Math.min(x1 - 0.06, Math.max(x0, x0 + i * w - 0.03));
      caja(x, x + 0.06, 0, 2.5, 1.97, 2.07, 'metal', VERDE);
    }
    caja(x0, x1, 1.27, 1.33, 1.97, 2.07, 'metal', VERDE);
    caja(x0, x1, 0.06, 0.12, 1.97, 2.07, 'metal', VERDE);
    const n = Math.round((x1 - x0) / 0.15);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.011, x + 0.011, 1.3, 2.48, 2.01, 2.032, 'metal', VERDE2);
    }
    caja(x0, x1, 1.75, 1.78, 2.0, 2.04, 'metal', VERDE2);
  }
  porton(0.35, 1.95, 1);
  porton(2.45, 6.6, 2);
  caja(0.05, 7.2, 2.46, 2.62, 1.72, 2.4, 'liso', VERDE);
  tejas(0.02, 7.25, 2.62, 1.52, 2.88, 2.1, 0.24, 0.09, TEJ);
  tejas(0.02, 7.25, 2.62, 2.66, 2.88, 2.1, 0.24, 0.09, TEJ);
  techo(0.02, 7.25, 1.52, 2.66, 2.615, 'liso', 0x4b382c);
  caja(0.02, 7.25, 2.86, 3.02, 2.0, 2.2, 'liso', 0xa08a72);
  for (const x of [0.03, 7.24]) {
    cuad([x, 2.62, 1.55], [x, 2.62, 2.63], [x, 2.9, 2.15], [x, 2.9, 2.05], 'liso', 0x8a5a45);
  }

  // ---------- White street wall ----------
  caja(7.15, 10.3, 0, 2.3, 1.9, 2.15, 'liso', 0xe6e6e4);
  caja(10.3, 12, 0, 2.5, 1.87, 2.18, 'liso', 0xe6e6e4);
  caja(7.2, 7.6, 2.3, 2.7, 1.88, 2.17, 'liso', 0xdededb);
  caja(7.17, 7.63, 2.7, 2.77, 1.85, 2.2, 'concreto', 0x8d8478);
  tejas(7.65, 10.3, 2.28, 1.66, 2.46, 2.02, 0.24, 0.08, TEJV);
  tejas(7.65, 10.3, 2.28, 2.38, 2.46, 2.02, 0.24, 0.08, TEJV);
  tejas(10.25, 11.98, 2.48, 1.62, 2.68, 2.02, 0.24, 0.08, TEJV);
  tejas(10.25, 11.98, 2.48, 2.42, 2.68, 2.02, 0.24, 0.08, TEJV);
  for (const x of [7.66, 10.29]) {
    cuad([x, 2.28, 1.7], [x, 2.28, 2.34], [x, 2.46, 2.04], [x, 2.46, 2.0], 'liso', 0xd8d8d4);
  }
  cuad([10.27, 2.48, 1.66], [10.27, 2.48, 2.38], [10.27, 2.68, 2.04], [10.27, 2.68, 2.0], 'liso', 0xd8d8d4);
  caja(11.8, 12, 0, 2.4, 2.18, 3.6, 'liso', MURO);
  // Utility meter
  caja(7.95, 8.35, 1.35, 2.05, 1.8, 1.9, 'metal', 0xb9b5a8);
  caja(8.05, 8.25, 1.75, 1.95, 1.78, 1.8, 'liso', 0x3a3532);
  caja(8.12, 8.18, 1.5, 1.56, 1.78, 1.8, 'liso', 0x55504a);
  // Blue house-shaped boxes
  function buzon(x0, x1, y0, y1) {
    const c = (x0 + x1) / 2, t = y1 + 0.24, f = 1.52, b = 1.9;
    caja(x0, x1, y0, y1, f, b, 'liso', AZUL);
    cuad([x0, y1, f], [x1, y1, f], [c + 0.01, t, f], [c - 0.01, t, f], 'liso', AZUL);
    cuad([x0 - 0.03, y1 - 0.02, f - 0.04], [c, t + 0.02, f - 0.04], [c, t + 0.02, b], [x0 - 0.03, y1 - 0.02, b], 'liso', 0x1a4390);
    cuad([x1 + 0.03, y1 - 0.02, f - 0.04], [c, t + 0.02, f - 0.04], [c, t + 0.02, b], [x1 + 0.03, y1 - 0.02, b], 'liso', 0x1a4390);
    pano('frente', x0 + 0.1, x1 - 0.1, y1 - 0.16, y1 - 0.08, f - 0.01, 'liso', 0x10264f);
  }
  buzon(10.5, 11.1, 1.05, 1.55);
  buzon(10.5, 11.1, 0.12, 0.68);
  for (let i = 0; i < 3; i++) {
    pano('frente', 10.62, 10.98, 0.22 + i * 0.1, 0.26 + i * 0.1, 1.51, 'liso', 0x10264f);
  }

  // ---------- Service mast, TV antenna and green pole ----------
  caja(7.37, 7.43, 2.7, 5.3, 1.99, 2.05, 'metal', 0x3a3431);
  caja(7.34, 7.56, 5.2, 5.26, 1.98, 2.06, 'metal', 0x2b2827);
  caja(6.85, 7.6, 4.5, 4.525, 2.0, 2.025, 'metal', 0x77787a);
  for (let i = 0; i < 6; i++) {
    const x = 6.88 + i * 0.13;
    caja(x, x + 0.015, 4.5, 4.52, 1.78, 2.25, 'metal', 0x77787a);
  }
  caja(6.75, 6.79, 2.6, 3.7, 2.08, 2.12, 'metal', VERDE);
}
