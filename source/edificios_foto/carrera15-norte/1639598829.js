export const medidas = { ancho: 7.0, fondo: 25.8, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x7d2b2c, ROJO2 = 0x672224, GRIS = 0x71808c, GRIS2 = 0x66747f;
  const BEIGE = 0xb5a57f, LETRERO = 0x587987, BLANCO = 0xdeddd6, TEJA = 0x8f5039, OSCURO = 0x25211f;
  const METAL = 0x9a9d9e;

  // filled polygonal disc facing the street; dz = depth of the centre (dish)
  const disco = (cx, cy, r, z, color, mat, dz) => {
    const n = 20, P = k => {
      const t = k * Math.PI * 2 / n;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    };
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z + (dz || 0)], P(k), P(k + 1), P(k + 2), mat || 'liso', color);
  };

  // ---------- MASSING ----------
  // long ground floor body behind the open shopfront
  caja(0, 7, 0, 2.7, 1.5, 25.7, 'liso', GRIS);
  caja(0.06, 7, 2.7, 4.45, 1.5, 25.7, 'liso', GRIS2);
  techo(0.06, 7, 1.5, 25.7, 4.46, 'concreto', 0x85827b);
  // perimeter parapets
  caja(0.06, 0.24, 4.45, 5.0, 0.3, 25.7, 'liso', GRIS2);
  caja(6.82, 7, 4.45, 5.0, 0.3, 25.7, 'liso', 0x8b8d8b);
  caja(0.24, 6.82, 4.45, 4.9, 25.52, 25.7, 'liso', 0x8b8d8b);
  caja(0.03, 0.27, 5.0, 5.05, 0.3, 25.7, 'concreto', 0x7b7f82);
  // front bay: side piers, lintel and red parapet
  caja(0, 0.32, 0, 3.1, 0, 0.35, 'liso', ROJO);
  caja(0, 0.2, 0, 3.1, 0.35, 1.5, 'liso', GRIS);
  caja(6.8, 7, 0, 3.1, 0, 1.5, 'liso', ROJO);
  caja(0, 7, 3.1, 5.08, 0, 0.3, 'liso', ROJO);
  caja(0.06, 7, 3.1, 4.45, 0.3, 1.5, 'liso', GRIS2);
  techo(0.06, 7, 0.3, 1.5, 4.46, 'concreto', 0x85827b);
  caja(0, 7, 5.08, 5.16, -0.05, 0.36, 'liso', ROJO2);
  caja(0, 7, 3.1, 3.17, -0.05, 0, 'liso', ROJO2);

  // ---------- SHOPFRONT ----------
  caja(0.2, 6.8, 0, 0.1, 0.05, 1.5, 'concreto', 0x8c8880);
  // roller shutter housings
  caja(0.32, 3.02, 2.72, 3.1, 0.03, 0.4, 'liso', BEIGE);
  caja(3.22, 6.8, 2.72, 3.1, 0.03, 0.4, 'liso', BEIGE);
  caja(0.32, 3.02, 2.66, 2.72, 0.06, 0.2, 'metal', 0x77705c);
  caja(3.22, 6.8, 2.66, 2.72, 0.06, 0.2, 'metal', 0x77705c);
  caja(0.2, 6.8, 2.66, 3.1, 0.4, 1.5, 'liso', 0x4a443c);
  caja(3.02, 3.22, 0, 3.1, 0.02, 0.3, 'liso', 0xa39470);
  aviso('frente', 1.05, 1.3, 2.84, 3.02, 0.02, 'AVISO', {fondo: 0xe8e8e4, tinta: 0x333333});
  aviso('frente', 5.55, 5.8, 2.84, 3.02, 0.02, 'AVISO', {fondo: 0xe8e8e4, tinta: 0x333333});

  // recessed dark interior plane and glass
  pano('frente', 0.2, 6.8, 0.1, 2.66, 1.48, 'liso', OSCURO);
  ventana('frente', 0.3, 3.0, 0.1, 2.62, 1.44, {vidrio: 0x2c2c2a, marco: 0x5d5348, nx: 3, ny: 2});
  ventana('frente', 3.3, 4.5, 0.1, 2.62, 1.44, {vidrio: 0x1f2020, marco: 0x4a443c, nx: 2});
  ventana('frente', 4.55, 6.75, 0.1, 2.62, 1.44, {vidrio: 0x2c2c2a, marco: 0x5d5348, nx: 3, ny: 2});
  // back shelves
  for (let i = 0; i < 3; i++) {
    caja(4.6, 6.75, 1.75 + i * 0.28, 1.79 + i * 0.28, 1.1, 1.48, 'liso', 0xb9a98a);
  }

  // left bakery counters
  caja(0.45, 1.05, 0.1, 0.95, 0.35, 0.95, 'liso', 0xc9cf55);
  caja(0.45, 1.05, 0.95, 1.4, 0.4, 0.95, 'vidrio', 0x7d8a86);
  caja(1.05, 2.95, 0.1, 0.72, 0.3, 0.95, 'liso', 0xc6c43c);
  aviso('frente', 1.95, 2.9, 0.18, 0.66, 0.29, 'DELIKATESSEN', {fondo: 0xd8d23c, tinta: 0x3b5a2a});
  caja(1.05, 2.95, 0.72, 1.9, 0.4, 0.95, 'vidrio', 0x4c4a42);
  for (let c = 0; c < 2; c++) {
    const a = 1.08 + c * 0.95;
    for (let k = 0; k < 4; k++) {
      caja(a, a + 0.88, 0.8 + k * 0.27, 0.83 + k * 0.27, 0.34, 0.42, 'metal', 0xb8b8b2);
      for (let q = 0; q < 4; q++) {
        caja(a + 0.05 + q * 0.21, a + 0.21 + q * 0.21, 0.83 + k * 0.27, 0.92 + k * 0.27, 0.35, 0.41, 'liso', (q + k) % 2 ? 0xb9793a : 0xcf9a55);
      }
    }
  }
  caja(1.03, 2.97, 1.9, 1.96, 0.34, 0.97, 'metal', METAL);

  // menu board against the left pier
  caja(0.02, 0.66, 0.1, 2.3, -0.08, 0.05, 'liso', 0x231d1b);
  aviso('frente', 0.06, 0.62, 2.0, 2.24, -0.09, 'Antojitos', {fondo: 0x231d1b, tinta: 0xe9a23a});
  rejilla(0.06, 0.62, 0.2, 1.95, 2, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.09, 'liso', (i + j) % 2 ? 0xc4713a : 0xd9b98a);
  }, {margenX: 0.04, margenY: 0.06});

  // steel bin, freezers and their headers on the right
  caja(4.35, 4.75, 0.1, 0.95, 0.4, 0.8, 'metal', 0xaeb0b0);
  caja(4.33, 4.77, 0.95, 1.02, 0.38, 0.82, 'metal', 0x6d6f70);
  const nevera = (a, b, t) => {
    caja(a, b, 0.1, 0.95, 0.35, 1.0, 'liso', 0xb52a35);
    caja(a, b, 0.95, 1.25, 0.4, 1.0, 'vidrio', 0x9fb0b3);
    caja(a, b, 1.25, 1.3, 0.35, 1.0, 'liso', 0xe6e6e2);
    aviso('frente', a + 0.05, b - 0.05, 0.45, 0.85, 0.34, t, {fondo: 0xc22f3c, tinta: 0xffffff});
    pano('frente', a + 0.05, b - 0.05, 0.16, 0.4, 0.34, 'liso', 0xe3b6b5);
    caja(a + 0.02, a + 0.06, 1.3, 1.62, 0.6, 0.64, 'metal', METAL);
    caja(b - 0.06, b - 0.02, 1.3, 1.62, 0.6, 0.64, 'metal', METAL);
    caja(a, b, 1.6, 1.9, 0.58, 0.66, 'liso', 0x3a4a34);
  };
  nevera(4.85, 5.72, 'Fresas');
  nevera(5.82, 6.72, 'Helados');
  aviso('frente', 4.88, 5.69, 1.64, 1.86, 0.57, 'Ensalada de Frutas', {fondo: 0xe6e3c0, tinta: 0x2e3b26});
  aviso('frente', 5.85, 6.69, 1.64, 1.86, 0.57, 'Fresas con Crema', {fondo: 0xe6e3c0, tinta: 0x2e3b26});

  // ---------- MAIN SIGN ----------
  caja(0.35, 6.8, 3.48, 4.62, -0.12, 0, 'metal', 0x3e535d);
  pano('frente', 0.39, 6.76, 3.52, 4.58, -0.13, 'liso', LETRERO);
  aviso('frente', 2.15, 5.0, 4.24, 4.5, -0.14, 'CIGARRERIA-CAFETERIA-FRUTERIA', {fondo: LETRERO, tinta: 0xf3f1ea});
  aviso('frente', 1.95, 5.2, 3.92, 4.2, -0.14, 'DELIKATESSEN-GOLOSINAS-LICORES', {fondo: 0x4b4d50, tinta: 0xe9b3a4});
  aviso('frente', 1.95, 5.2, 3.6, 3.86, -0.14, 'DOMICILIOS: 6205415 - 3143860276', {fondo: LETRERO, tinta: 0xf3f1ea});
  for (const cx of [1.3, 5.9]) {
    disco(cx, 4.05, 0.51, -0.14, 0x3a3230);
    disco(cx, 4.05, 0.48, -0.15, 0xe5cdb9);
    disco(cx, 4.05, 0.44, -0.16, 0xcb8272);
    aviso('frente', cx - 0.22, cx + 0.2, 4.12, 4.39, -0.17, 'Uni', {fondo: 0xcb8272, tinta: 0xfff6e6});
    aviso('frente', cx - 0.4, cx + 0.4, 3.8, 4.12, -0.17, 'Punto', {fondo: 0x3a3230, tinta: 0xfff6e6});
  }

  // ---------- LEGAL NOTICE BANNER ----------
  for (const px of [1.2, 2.6, 4.0]) {
    caja(px, px + 0.05, 4.62, 6.42, -0.17, -0.12, 'metal', 0x77797a);
    caja(px, px + 0.05, 4.85, 4.91, -0.17, 0.02, 'metal', 0x77797a);
  }
  caja(1.1, 4.15, 4.5, 6.45, -0.22, -0.17, 'liso', BLANCO);
  aviso('frente', 1.5, 3.75, 6.22, 6.38, -0.23, 'EMPLAZAMIENTO MEDIANTE VALLA DEL', {fondo: BLANCO, tinta: 0x33343c});
  aviso('frente', 1.9, 3.35, 6.05, 6.2, -0.23, 'ART. 375 No. 7 del C.G.P.', {fondo: BLANCO, tinta: 0x33343c});
  for (let k = 0; k < 14; k++) {
    const y = 5.92 - k * 0.095, m = (k % 4) * 0.06;
    pano('frente', 1.25 + (k < 2 ? 0.4 : 0), 4.0 - m - (k < 2 ? 0.35 : 0), y, y + 0.035, -0.23, 'liso', 0x8c8d95);
  }

  // ---------- SATELLITE DISH ----------
  caja(4.93, 4.98, 5.16, 5.8, 0.12, 0.17, 'metal', 0x55585a);
  caja(4.8, 5.11, 5.16, 5.2, 0.05, 0.28, 'metal', 0x55585a);
  disco(4.955, 5.8, 0.33, 0.02, 0x4a4c4e, 'metal', 0.11);
  caja(4.945, 4.965, 5.78, 5.8, -0.2, 0.14, 'metal', 0x6a6c6e);
  caja(4.92, 4.99, 5.75, 5.83, -0.25, -0.18, 'liso', 0x3b3c3e);

  // ---------- SET-BACK UPPER STOREY WITH TILE ROOF ----------
  const hx0 = 2.6, hz0 = 10, hz1 = 19, zc = 14.5, ye = 6.9, yr = 8.05;
  caja(hx0, 7, 4.45, ye, hz0, hz1, 'liso', 0xd6d5cd);
  ventana('frente', 2.95, 4.65, 5.5, 6.55, hz0, {vidrio: 0x39434a, marco: 0x4a4541, nx: 3});
  ventana('frente', 5.0, 6.7, 5.5, 6.55, hz0, {vidrio: 0x39434a, marco: 0x4a4541, nx: 3});
  caja(2.85, 6.8, 5.38, 5.45, hz0 - 0.08, hz0, 'concreto', 0xb5b2a8);
  ventana('fondo', 3.0, 4.5, 5.5, 6.55, hz1, {vidrio: 0x39434a, marco: 0x4a4541, nx: 2});
  ventana('fondo', 5.1, 6.6, 5.5, 6.55, hz1, {vidrio: 0x39434a, marco: 0x4a4541, nx: 2});
  ventana('izq', 12, 13.4, 5.5, 6.5, hx0, {vidrio: 0x39434a, marco: 0x4a4541, nx: 2});
  ventana('izq', 15.6, 17, 5.5, 6.5, hx0, {vidrio: 0x39434a, marco: 0x4a4541, nx: 2});
  // gables
  for (const gx of [hx0, 6.99]) {
    cuad([gx, ye, hz0], [gx, ye, zc], [gx, yr - 0.02, zc], [gx, ye + 0.02, hz0], 'liso', 0xd6d5cd);
    cuad([gx, ye, zc], [gx, ye, hz1], [gx, ye + 0.02, hz1], [gx, yr - 0.02, zc], 'liso', 0xd6d5cd);
  }
  // eaves and slopes
  caja(2.42, 7, ye - 0.08, ye, hz0 - 0.4, hz0, 'liso', 0x6b4636);
  caja(2.42, 7, ye - 0.08, ye, hz1, hz1 + 0.4, 'liso', 0x6b4636);
  inclinado(2.42, 7, ye, hz0 - 0.4, yr, zc, 'liso', TEJA);
  inclinado(2.42, 7, ye, hz1 + 0.4, yr, zc, 'liso', TEJA);
  for (let k = 0; k < 19; k++) {
    const a = 2.46 + k * 0.24, c = k % 3 ? 0xa3614a : 0x7c4431;
    inclinado(a, a + 0.11, ye + 0.03, hz0 - 0.4, yr + 0.03, zc, 'liso', c);
    inclinado(a, a + 0.11, ye + 0.03, hz1 + 0.4, yr + 0.03, zc, 'liso', c);
  }
  caja(2.42, 7, yr - 0.06, yr + 0.05, zc - 0.1, zc + 0.1, 'liso', 0x7c4431);

  // ---------- BACK FACADE (inferred) ----------
  ventana('fondo', 0.8, 2.4, 1.1, 2.4, 25.7, {vidrio: 0x39434a, marco: 0x5a5d5f, nx: 2});
  ventana('fondo', 4.6, 6.2, 1.1, 2.4, 25.7, {vidrio: 0x39434a, marco: 0x5a5d5f, nx: 2});
  caja(3.0, 3.95, 0, 2.15, 25.7, 25.75, 'metal', 0x4f5456);

  // roof details on the low rear part
  caja(1.0, 2.0, 4.45, 4.75, 5.0, 6.2, 'concreto', 0x8d8a82);
  techo(1.05, 1.95, 5.05, 6.15, 4.77, 'vidrio', 0x7d8f96);
  caja(4.2, 5.4, 4.45, 4.75, 21.5, 22.9, 'concreto', 0x8d8a82);
  techo(4.25, 5.35, 21.55, 22.85, 4.77, 'vidrio', 0x7d8f96);
}
