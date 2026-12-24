export const medidas = { ancho: 20.1, fondo: 24.0, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedddb, BLANCO2 = 0xcfcfce, GRIS = 0xa9abac, VERDE = 0x23352f;
  const LADR = 0x8a4a38, OSC = 0x25292b, VID = 0x3a454a, TECHO = 0x8b8c8a, REJA = 0xd4d6d6;

  // ---------- Left wing: shop ----------
  caja(0.1, 6.75, 0, 3.3, 0.45, 24, 'liso', BLANCO);
  caja(0.1, 0.35, 0, 2.75, 0.1, 0.45, 'liso', BLANCO);
  caja(6.0, 6.75, 0, 2.75, 0.1, 0.45, 'liso', BLANCO);
  caja(0.35, 6.0, 2.42, 2.75, 0.1, 0.45, 'liso', BLANCO);
  caja(0.35, 6.0, 0, 0.1, 0.1, 0.45, 'concreto', 0x8d5444);
  // projecting white slab, wrapping the corner
  caja(0.1, 6.9, 2.75, 3.3, -0.35, 4.5, 'liso', BLANCO2);
  // green sign box
  caja(0.1, 6.8, 3.3, 4.9, -0.2, 4.3, 'liso', VERDE);
  caja(0.1, 6.84, 4.84, 4.92, -0.24, 4.3, 'metal', 0x35453f);
  // roof parapets behind the sign
  caja(0.1, 0.35, 3.3, 4.3, 4.3, 24, 'liso', BLANCO2);
  caja(0.35, 6.75, 3.3, 3.9, 23.75, 24, 'liso', BLANCO2);
  techo(0.35, 6.75, 4.3, 23.75, 3.33, 'concreto', TECHO);

  // brick party wall on the left with a pale cap
  pano('izq', 0.1, 24, 0, 3.7, 0.06, 'ladrillo', LADR);
  caja(0.06, 0.1, 0, 3.7, 0.1, 24, 'ladrillo', LADR);
  caja(0.03, 0.1, 3.7, 4.3, 0.1, 24, 'concreto', 0xb9b6b0);

  // storefront: dark glazing behind a security grille
  ventana('frente', 0.4, 4.8, 0.12, 2.4, 0.45, {vidrio: 0x28302d, marco: OSC, nx: 4, ny: 1});
  for (let i = 0; i <= 22; i++) {
    const x = 0.45 + i * 0.193;
    caja(x, x + 0.025, 0.1, 2.42, 0.24, 0.27, 'metal', 0x4a504e);
  }
  for (let j = 0; j < 4; j++) {
    const y = 0.3 + j * 0.62;
    caja(0.35, 4.85, y, y + 0.035, 0.23, 0.27, 'metal', 0x4a504e);
  }
  // poster panel
  caja(4.85, 6.0, 0.1, 2.42, 0.25, 0.45, 'liso', 0x3a2c26);
  pano('frente', 4.98, 5.9, 0.65, 2.25, 0.235, 'liso', 0xb98a5e);
  pano('frente', 5.05, 5.4, 0.85, 1.75, 0.225, 'liso', 0xe2d3bd);
  pano('frente', 5.48, 5.83, 0.85, 1.65, 0.225, 'liso', 0x6d4638);
  aviso('frente', 5.0, 5.88, 0.2, 0.55, 0.235, 'Naturista', {fondo: 0x3a2c26, tinta: 0xffffff});

  // main sign
  aviso('frente', 1.55, 2.4, 3.8, 4.7, -0.22, 'SN', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 2.55, 4.6, 4.38, 4.72, -0.22, 'Supermercado', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 2.45, 5.1, 3.75, 4.36, -0.22, 'Naturista', {fondo: VERDE, tinta: 0xffffff});
  pano('frente', 1.0, 5.3, 3.56, 3.6, -0.225, 'liso', 0x8d2f2c);
  // flower logo
  const petalo = (cx, cy, r, c) => cuad([cx - r, cy, -0.235], [cx, cy - r, -0.235], [cx + r, cy, -0.235], [cx, cy + r, -0.235], 'liso', c);
  petalo(1.2, 4.52, 0.15, 0xa9c63f);
  petalo(1.02, 4.33, 0.15, 0xe6e8d8);
  petalo(1.38, 4.33, 0.15, 0x7fae3a);
  petalo(1.08, 4.1, 0.15, 0xa9c63f);
  petalo(1.32, 4.1, 0.15, 0xe6e8d8);
  petalo(1.2, 4.28, 0.08, 0xc8463a);

  // sign on the side facing the car park
  aviso('der', 0.35, 1.25, 3.8, 4.7, 6.82, 'SN', {fondo: VERDE, tinta: 0xffffff});
  aviso('der', 1.4, 3.3, 4.38, 4.72, 6.82, 'Supermercado', {fondo: VERDE, tinta: 0xffffff});
  aviso('der', 1.35, 3.9, 3.75, 4.36, 6.82, 'Naturista', {fondo: VERDE, tinta: 0xffffff});
  pano('der', 0.3, 4.0, 3.56, 3.6, 6.825, 'liso', 0x8d2f2c);
  // side window of the shop
  ventana('der', 1.2, 2.9, 0.5, 2.2, 6.75, {vidrio: 0x2b3336, marco: OSC, nx: 3, ny: 1});

  // ---------- Main low body, set back ----------
  caja(6.75, 20.0, 0, 3.25, 5.4, 24, 'liso', BLANCO);
  caja(10.1, 20.0, 0, 2.7, 4.5, 5.4, 'liso', BLANCO);
  caja(6.75, 7.0, 0, 2.7, 4.5, 5.4, 'liso', BLANCO2);
  // long projecting fascia
  caja(6.75, 20.0, 2.7, 3.25, 4.2, 5.4, 'liso', BLANCO2);
  caja(6.75, 20.0, 3.2, 3.28, 4.17, 4.5, 'concreto', 0xb4b4b2);
  techo(6.75, 20.0, 4.5, 24, 3.3, 'concreto', TECHO);
  // tall blank parapet over the entrance
  caja(6.75, 13.0, 3.25, 4.65, 4.4, 4.65, 'liso', BLANCO);
  caja(6.75, 13.0, 4.62, 4.7, 4.37, 4.68, 'liso', BLANCO2);
  caja(12.8, 13.0, 3.25, 4.65, 4.65, 8.0, 'liso', BLANCO2);

  // recessed entrance
  pano('frente', 7.0, 10.1, 0, 2.7, 5.38, 'liso', 0x55595a);
  ventana('frente', 7.3, 9.45, 0.1, 2.6, 5.36, {vidrio: 0x37433f, marco: 0x6b7072, nx: 2, ny: 1});
  caja(7.0, 10.1, 0, 0.08, 4.5, 5.4, 'concreto', 0x77777a);
  // white gate
  for (let i = 0; i <= 15; i++) {
    const x = 7.1 + i * 0.158;
    caja(x, x + 0.03, 0.06, 2.7, 4.62, 4.65, 'metal', REJA);
  }
  for (let j = 0; j < 6; j++) {
    const y = 0.15 + j * 0.48;
    caja(7.0, 9.52, y, y + 0.035, 4.61, 4.66, 'metal', REJA);
  }
  caja(9.5, 10.1, 0, 2.7, 4.55, 5.4, 'liso', GRIS);
  // number plate
  aviso('frente', 10.12, 10.48, 2.42, 2.64, 4.47, '91-05', {fondo: 0x3a3d40, tinta: 0xffffff});

  // two shop windows with ornamental transom grille
  const vitrina = (a, b, y0, n) => {
    ventana('frente', a, b, y0, 2.35, 4.5, {vidrio: VID, marco: 0x4a4644, grosor: 0.08, nx: n, ny: 1});
    caja(a, b, 2.0, 2.04, 4.41, 4.5, 'metal', 0x3b3f4c);
    const m = Math.round((b - a) / 0.3), w = (b - a) / m;
    for (let i = 0; i < m; i++) {
      const c = a + (i + 0.5) * w;
      caja(c - 0.015, c + 0.015, 2.02, 2.33, 4.42, 4.5, 'metal', 0x3b3f4c);
      caja(c - 0.08, c + 0.08, 2.15, 2.19, 4.42, 4.5, 'metal', 0x3b3f4c);
    }
  };
  vitrina(10.5, 13.95, 0.72, 2);
  vitrina(16.0, 18.55, 0.72, 2);

  // projecting planters, with soil and low planting
  const jardinera = (a, b) => {
    caja(a, b, 0.14, 0.64, 4.12, 4.5, 'liso', BLANCO);
    techo(a + 0.06, b - 0.06, 4.17, 4.5, 0.65, 'concreto', 0x4a3b2e);
    const n = Math.floor((b - a) / 0.42);
    for (let i = 0; i < n; i++) {
      const x = a + 0.12 + i * 0.42, h = 0.12 + ((i * 7) % 5) * 0.045;
      caja(x, x + 0.27, 0.62, 0.64 + h, 4.2, 4.42, 'liso', i % 2 ? 0x3f5534 : 0x51663c);
    }
  };
  jardinera(10.4, 14.1);
  jardinera(14.75, 18.9);

  // grey plinth
  caja(14.1, 14.75, 0, 0.14, 4.44, 4.5, 'concreto', 0x9a9a98);
  caja(18.9, 20.0, 0, 0.14, 4.44, 4.5, 'concreto', 0x9a9a98);

  // terrace fence above the fascia
  baranda('frente', 13.0, 19.8, 3.25, 4.55, {alto: 0.6, color: 0x6a6e70, cada: 0.3});

  // right party wall and rear parapets
  caja(19.8, 20.0, 3.25, 4.2, 4.5, 24, 'liso', BLANCO2);
  caja(6.75, 19.8, 3.25, 3.9, 23.75, 24, 'liso', BLANCO2);

  // ---------- Set-back upper storey ----------
  caja(4.5, 14.8, 3.25, 5.55, 8.0, 17.5, 'liso', BLANCO);
  // broad flat roof with grey eaves
  caja(4.0, 15.45, 5.55, 5.68, 7.35, 18.1, 'liso', 0xc3c5c5);
  caja(3.9, 15.55, 5.68, 6.1, 7.25, 18.2, 'metal', 0x9ba3a6);
  techo(4.1, 15.35, 7.45, 18.0, 6.12, 'concreto', 0x9a9c9b);
  // front windows
  ventana('frente', 9.3, 11.0, 4.1, 5.2, 8.0, {vidrio: VID, marco: 0xe2e2e0, nx: 4, ny: 2});
  ventana('frente', 6.0, 7.7, 4.1, 5.2, 8.0, {vidrio: VID, marco: 0xe2e2e0, nx: 4, ny: 2});
  ventana('frente', 13.15, 14.2, 3.95, 5.25, 8.0, {vidrio: 0x2c3336, marco: 0x55595b, nx: 3, ny: 1});
  caja(13.1, 14.25, 3.84, 3.92, 7.9, 8.0, 'liso', BLANCO2);
  // sides and back of the upper storey
  for (let i = 0; i < 3; i++) {
    const z = 9.2 + i * 2.8;
    ventana('der', z, z + 1.6, 4.0, 5.2, 14.8, {vidrio: VID, marco: 0x55595b, nx: 2});
  }
  ventana('izq', 10.0, 11.4, 4.4, 5.2, 4.5, {vidrio: VID, marco: 0x55595b, nx: 2});
  ventana('izq', 14.0, 15.4, 4.4, 5.2, 4.5, {vidrio: VID, marco: 0x55595b, nx: 2});
  rejilla(5.0, 14.3, 4.0, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.5, {vidrio: VID, marco: 0x55595b, nx: 2});
  }, {margenX: 0.4, margenY: 0});

  // rear ground floor
  rejilla(1.0, 19.0, 0.9, 2.2, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      caja(a0 + 0.6, a1 - 0.6, 0, 2.2, 23.95, 24, 'metal', 0x6a6e70);
    } else {
      ventana('fondo', a0, a1, y0, y1, 23.94, {vidrio: VID, marco: 0x55595b, nx: 2});
      pano('fondo', a0, a1, y0, y1, 24, 'vidrio', VID);
    }
  }, {margenX: 0.8, margenY: 0});

  // roof details: skylight and vent
  caja(16.3, 18.3, 3.25, 3.6, 13.0, 15.0, 'liso', BLANCO2);
  techo(16.4, 18.2, 13.1, 14.9, 3.62, 'vidrio', 0x7d8d92);
  caja(9.0, 9.7, 6.1, 6.38, 13.0, 13.7, 'metal', 0x8b9092);
}
