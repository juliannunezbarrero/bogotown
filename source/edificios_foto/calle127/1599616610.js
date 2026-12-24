export const medidas = { ancho: 14.1, fondo: 22.2, alto: 4.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb7babd, TEAL = 0x1f8f84, TEALOSC = 0x14706c, MAGENTA = 0xc4164f;
  const BLANCO = 0xe9e9e6, CREMA = 0xcfc4a6, OSCURO = 0x2a2a2d, MURO = 0xc9c5bb;
  const LIMA = 0x8fc43a, VERDE = 0x5f8f3c, ROJO = 0xb3202c, TEJA = 0x8f8d88;

  // ---------- MASSING ----------
  caja(0.02, 4.95, 0, 3.5, 2.5, 18.05, 'concreto', MURO);
  caja(4.95, 9.0, 0, 3.5, 3.2, 18.05, 'concreto', MURO);
  caja(4.95, 9.0, 2.85, 3.5, 2.5, 3.2, 'liso', BLANCO);
  caja(9.0, 14.05, 0, 3.5, 0.95, 18.05, 'concreto', MURO);
  caja(10.12, 14.05, 0, 3.3, 18.05, 22.0, 'concreto', 0xbdb8ac);

  // ---------- PARAPETS ----------
  caja(0.02, 9.0, 3.5, 4.05, 2.5, 2.7, 'liso', GRIS);
  caja(0.02, 0.2, 3.5, 4.05, 2.7, 18.05, 'concreto', MURO);
  caja(0.2, 14.05, 3.5, 4.05, 17.87, 18.05, 'concreto', MURO);
  caja(8.95, 9.13, 3.5, 4.05, 2.7, 17.87, 'concreto', MURO);
  caja(13.87, 14.05, 3.5, 4.05, 0.95, 17.87, 'concreto', MURO);
  caja(10.12, 10.27, 3.3, 3.6, 18.05, 22.0, 'concreto', 0xbdb8ac);
  caja(13.9, 14.05, 3.3, 3.6, 18.05, 22.0, 'concreto', 0xbdb8ac);
  caja(10.27, 13.9, 3.3, 3.6, 21.85, 22.0, 'concreto', 0xbdb8ac);

  // ---------- ROOFS: low corrugated sheets behind the parapets ----------
  inclinado(0.2, 8.95, 3.52, 2.7, 3.95, 10.3, 'metal', TEJA);
  inclinado(0.2, 8.95, 3.95, 10.3, 3.52, 17.87, 'metal', TEJA);
  inclinado(9.13, 13.87, 3.52, 0.95, 3.95, 9.4, 'metal', 0x86796d);
  inclinado(9.13, 13.87, 3.95, 9.4, 3.52, 17.87, 'metal', 0x86796d);
  caja(0.2, 8.95, 3.88, 4.0, 10.18, 10.42, 'metal', 0x77756f);
  caja(9.13, 13.87, 3.88, 4.0, 9.28, 9.52, 'metal', 0x746a60);
  techo(10.27, 13.9, 18.05, 21.85, 3.34, 'concreto', 0x8c8a84);
  for (let i = 0; i < 3; i++) {
    const x = 1.5 + i * 2.6;
    inclinado(x, x + 0.9, 3.66, 5, 3.86, 8.5, 'vidrio', 0xb8c6c6);
    inclinado(x, x + 0.9, 3.84, 12.5, 3.65, 15.8, 'vidrio', 0xb8c6c6);
  }

  // ---------- ON TIME: main sign band ----------
  caja(0.02, 6.7, 3.38, 4.08, 2.25, 2.5, 'liso', GRIS);
  pano('frente', 0.02, 2.0, 3.38, 4.08, 2.24, 'liso', TEAL);
  aviso('frente', 0.4, 1.95, 3.58, 3.9, 2.225, 'SERVICIO A DOMICILIO', {fondo: TEAL, tinta: 0xffffff});
  // small delivery van pictogram
  pano('frente', 0.1, 0.26, 3.68, 3.82, 2.225, 'liso', 0xffffff);
  pano('frente', 0.27, 0.36, 3.68, 3.77, 2.225, 'liso', 0xffffff);
  // slanted end of the teal field
  cuad([2.0, 3.38, 2.235], [2.3, 3.38, 2.235], [2.0, 4.08, 2.235], [2.0, 4.08, 2.235], 'liso', TEAL);
  aviso('frente', 3.4, 5.65, 3.4, 3.93, 2.235, 'On Time', {fondo: GRIS, tinta: MAGENTA});
  aviso('frente', 4.6, 5.6, 3.94, 4.06, 2.235, '¡CUIDAMOS EL TEXTIL!', {fondo: GRIS, tinta: 0x333333});

  // projecting right-hand sign box
  caja(6.7, 8.98, 3.0, 4.4, 2.06, 2.7, 'liso', GRIS);
  pano('frente', 6.7, 8.98, 3.0, 3.1, 2.05, 'liso', 0x8f9396);
  aviso('frente', 7.55, 8.93, 3.55, 4.08, 2.045, 'On Time', {fondo: GRIS, tinta: MAGENTA});
  aviso('frente', 7.6, 8.9, 3.28, 3.48, 2.045, 'LAVASECO', {fondo: GRIS, tinta: TEALOSC});
  pano('izq', 2.08, 2.5, 3.1, 3.55, 6.69, 'liso', TEAL);

  // clock logos: teal disc, magenta lower-right quarter, white hands
  function disco(cx, cy, r, z, color, desde, hasta, n) {
    for (let i = 0; i < n; i++) {
      const a = desde + (hasta - desde) * i / n;
      const c = desde + (hasta - desde) * (i + 1) / n;
      const b = (a + c) / 2;
      cuad([cx, cy, z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx + r * Math.cos(c), cy + r * Math.sin(c), z], 'liso', color);
    }
  }
  function logo(cx, cy, r, z) {
    disco(cx, cy, r, z, 0xf4f4f4, 0, Math.PI * 2, 12);
    disco(cx, cy, r * 0.9, z - 0.008, TEAL, 0, Math.PI * 1.5, 9);
    disco(cx + r * 0.06, cy - r * 0.06, r * 0.82, z - 0.008, MAGENTA, Math.PI * 1.5, Math.PI * 2, 3);
    pano('frente', cx - r * 0.05, cx + r * 0.05, cy, cy + r * 0.7, z - 0.016, 'liso', 0xffffff);
    pano('frente', cx, cx + r * 0.65, cy - r * 0.05, cy + r * 0.05, z - 0.016, 'liso', 0xffffff);
  }
  logo(2.92, 3.72, 0.34, 2.235);
  logo(7.14, 3.77, 0.36, 2.045);

  // ---------- ON TIME: shop windows ----------
  pano('frente', 0.02, 4.95, 0.95, 3.38, 2.49, 'liso', BLANCO);
  pano('frente', 0.02, 0.85, 0.95, 3.38, 2.48, 'liso', TEAL);
  caja(0.02, 4.95, 0, 0.9, 2.42, 2.5, 'liso', CREMA);
  caja(0.02, 4.95, 0.9, 0.98, 2.36, 2.5, 'concreto', 0xa9a394);
  caja(0.02, 4.95, 0, 0.18, 2.38, 2.5, 'concreto', 0x77736a);

  const paneles = [[0.95, 2.2, 2], [2.3, 2.78, 1], [2.88, 4.42, 3]];
  for (const [a, b, n] of paneles) {
    ventana('frente', a, b, 1.0, 2.42, 2.48, {vidrio: 0x6f9d9c, marco: 0xf1f1ee, nx: 1, ny: 1});
    ventana('frente', a, b, 2.46, 3.1, 2.48, {vidrio: 0x2c3538, marco: 0xf1f1ee, nx: n, ny: 1});
    // security bars on the transom
    const barras = Math.round((b - a) / 0.16);
    for (let i = 1; i < barras; i++) {
      const x = a + (b - a) * i / barras;
      pano('frente', x - 0.01, x + 0.01, 2.5, 3.06, 2.4, 'metal', 0xd5d5d2);
    }
  }
  // vinyl lettering on the glass
  aviso('frente', 1.05, 2.1, 2.05, 2.32, 2.41, 'Lavandería', {fondo: 0xe4efec, tinta: TEALOSC});
  aviso('frente', 1.05, 2.1, 1.1, 1.32, 2.41, 'Arreglo de Zapatos', {fondo: TEAL, tinta: 0xffffff});
  aviso('frente', 3.3, 4.32, 2.08, 2.32, 2.41, 'SERVICIO EXPRESS', {fondo: TEAL, tinta: 0xffffff});
  logo(3.12, 2.2, 0.12, 2.41);
  aviso('frente', 2.98, 4.32, 1.46, 1.64, 2.41, 'Lavado por Libras', {fondo: 0xe4efec, tinta: TEALOSC});
  aviso('frente', 2.98, 4.32, 1.27, 1.45, 2.41, 'Sastrería - Alfombras - Ropa de Cama', {fondo: 0xe4efec, tinta: TEALOSC});
  aviso('frente', 2.98, 4.32, 1.08, 1.26, 2.41, 'Lavado y Arreglo de Maletas', {fondo: 0xe4efec, tinta: TEALOSC});
  // white pier with notices
  caja(4.5, 4.95, 0.98, 3.38, 2.42, 2.5, 'liso', BLANCO);
  pano('frente', 4.6, 4.85, 1.95, 2.35, 2.41, 'liso', TEAL);
  pano('frente', 4.6, 4.85, 1.45, 1.8, 2.41, 'liso', 0x5c6a70);

  // ---------- ON TIME: recessed entrance ----------
  caja(4.95, 6.7, 0, 0.15, 2.1, 3.2, 'concreto', 0x9a958a);
  caja(4.95, 6.7, 0.15, 0.3, 2.5, 3.2, 'concreto', 0xa7a297);
  ventana('frente', 5.0, 6.62, 2.35, 2.83, 3.2, {vidrio: 0x2b3336, marco: 0xe6e6e3, nx: 3});
  ventana('frente', 5.0, 5.4, 0.3, 2.33, 3.2, {vidrio: 0x3b484b, marco: 0xe6e6e3});
  ventana('frente', 5.42, 6.2, 0.3, 2.33, 3.2, {vidrio: 0x1f2628, marco: 0xe6e6e3, nx: 2});
  ventana('frente', 6.22, 6.62, 0.3, 2.33, 3.2, {vidrio: 0x3b484b, marco: 0xe6e6e3});

  // green side entrance under the projecting sign
  pano('frente', 6.7, 9.0, 0, 2.85, 3.19, 'liso', VERDE);
  caja(6.7, 6.8, 0, 3.0, 2.3, 3.2, 'liso', BLANCO);
  caja(6.84, 6.92, 0.75, 3.0, 2.32, 2.4, 'metal', LIMA);
  caja(7.16, 7.24, 0.75, 3.0, 2.32, 2.4, 'metal', LIMA);
  caja(6.8, 7.4, 0, 0.75, 2.2, 3.2, 'ladrillo', 0xb59a72);
  caja(6.78, 7.42, 0.75, 0.82, 2.17, 3.2, 'concreto', 0xc9bfa8);
  ventana('frente', 6.95, 7.4, 0.95, 2.6, 3.18, {vidrio: 0x47575a, marco: 0xe6e6e3});
  caja(7.75, 8.65, 0, 2.2, 3.12, 3.2, 'liso', 0xdedfd9);
  pano('frente', 7.83, 8.57, 0.08, 2.12, 3.11, 'metal', 0xc8cbc5);
  caja(8.44, 8.5, 1.0, 1.12, 3.05, 3.12, 'metal', 0x555555);

  // ---------- CIGARRERIA GINEBRA: projecting shop on the right ----------
  caja(9.12, 9.45, 0, 4.2, 0.2, 2.5, 'liso', 0x3f5f2a);
  caja(13.82, 14.05, 0, 4.2, 0.12, 0.95, 'liso', OSCURO);
  caja(9.45, 13.82, 2.75, 4.2, 0.12, 0.95, 'liso', OSCURO);
  caja(9.45, 14.05, 4.2, 4.28, 0.11, 1.0, 'metal', 0x4a4a4c);
  caja(9.45, 13.87, 3.5, 4.2, 0.95, 1.1, 'liso', 0x55514c);

  // ivy on the left flank and on the front edge
  const verdes = [0x4d7a2c, 0x5f8f35, 0x3f6a26, 0x6f9c40];
  for (let j = 0; j < 14; j++) {
    for (let i = 0; i < 8; i++) {
      const k = (i * 7 + j * 5 + i * j) % 4;
      const s = 0.015 + 0.025 * ((i * 3 + j * 2) % 4);
      caja(9.01 + s, 9.13, j * 0.3, j * 0.3 + 0.3, 0.2 + i * 0.2875, 0.2 + (i + 1) * 0.2875, 'liso', verdes[k]);
    }
    for (let i = 0; i < 2; i++) {
      const k = (i * 3 + j * 7) % 4;
      const s = 0.02 * ((i + j * 3) % 4);
      caja(9.1 + i * 0.18, 9.28 + i * 0.18, j * 0.3, j * 0.3 + 0.3, 0.1 + s, 0.22, 'liso', verdes[k]);
    }
  }

  // sign
  caja(10.1, 12.85, 3.16, 4.05, 0.05, 0.12, 'metal', 0x6d6a50);
  aviso('frente', 10.15, 12.8, 3.8, 4.01, 0.04, 'CIGARRERIA', {fondo: 0x26352b, tinta: 0xf0e6b0});
  aviso('frente', 10.15, 12.8, 3.58, 3.8, 0.04, 'SUPERMERCADO GINEBRA', {fondo: 0x26352b, tinta: 0xf0e6b0});
  aviso('frente', 10.15, 12.8, 3.4, 3.58, 0.04, 'FRUTAS - VERDURAS - LACTEOS', {fondo: 0x3f7a3f, tinta: 0xf2d84a});
  aviso('frente', 10.15, 12.8, 3.2, 3.4, 0.04, 'LICORES - RANCHO', {fondo: 0x3f7a3f, tinta: 0xffffff});

  // red awning
  inclinado(9.5, 14.0, 2.7, -0.9, 3.12, 0.12, 'liso', ROJO);
  inclinado(9.5, 14.0, 2.68, -0.9, 3.1, 0.12, 'liso', 0x7d1822);
  cuad([9.5, 2.5, -0.9], [14.0, 2.5, -0.9], [14.0, 2.7, -0.9], [9.5, 2.7, -0.9], 'liso', 0xc62a35);
  cuad([9.5, 2.7, -0.9], [9.5, 2.7, 0.12], [9.5, 3.12, 0.12], [9.5, 3.12, 0.12], 'liso', ROJO);
  cuad([14.0, 2.7, -0.9], [14.0, 2.7, 0.12], [14.0, 3.12, 0.12], [14.0, 3.12, 0.12], 'liso', ROJO);

  // recessed shopfront
  pano('frente', 9.45, 13.82, 0, 2.75, 0.94, 'liso', 0x3a302b);
  ventana('frente', 9.6, 11.85, 0.95, 2.65, 0.92, {vidrio: 0x4b4a42, marco: 0x8c8f90, nx: 3, ny: 3});
  caja(9.6, 11.85, 0, 0.9, 0.5, 0.95, 'metal', 0x8a8d8e);
  ventana('frente', 9.65, 11.8, 0.2, 0.82, 0.5, {vidrio: 0x59645f, marco: 0xb9bcbc, nx: 3});
  ventana('frente', 11.98, 12.85, 0.05, 2.65, 0.92, {vidrio: 0x23282a, marco: 0x55585a, nx: 2});
  // blue poster panel
  caja(12.95, 13.82, 0, 2.7, 0.7, 0.95, 'liso', 0x24405f);
  rejilla(13.0, 13.78, 0.95, 2.6, 2, 4, (a0, a1, y0, y1, i, j) => {
    const col = [0x3f78b5, 0xd9dfe4, 0x2f5f9c, 0x7fa9cf, 0xc9a23c];
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, 0.69, 'liso', col[(i * 2 + j * 3) % 5]);
  });

  // ---------- BACK (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const x = 1.0 + i * 2.9;
    ventana('fondo', x, x + 1.5, 1.3, 2.6, 18.05, {vidrio: 0x56656a, marco: 0xd8d8d4, nx: 2});
  }
  ventana('fondo', 10.8, 12.0, 1.3, 2.5, 22.0, {vidrio: 0x56656a, marco: 0xd8d8d4, nx: 2});
  caja(12.6, 13.5, 0, 2.15, 21.98, 22.06, 'metal', 0x6d7072);
  ventana('izq', 19.2, 20.6, 1.4, 2.5, 10.12, {vidrio: 0x56656a, marco: 0xd8d8d4, nx: 2});
}
