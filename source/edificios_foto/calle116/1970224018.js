export const medidas = { ancho: 27.3, fondo: 23.7, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b292b, NEGRO2 = 0x353235, GRIS = 0x8d8c89, CLARO = 0xc9c9c5, BLANCO = 0xe4e5e3;
  const AZUL = 0x2c4a80, VID = 0x5f93c4, VIDOSC = 0x2f4a66, MARCO = 0x34506c, METAL = 0xb4b8ba;
  const H = 18.5, ZI = 0.2, ZM = 1.4, ZE = 3.6;

  // ---------- Volumes ----------
  // left block: glazed box overhanging a recessed ground floor
  caja(0.2, 9.2, 4.3, H, ZI, 18.5, 'liso', NEGRO);
  caja(0.2, 9.2, 0, 4.3, 0.9, 18.5, 'liso', NEGRO2);
  caja(0.25, 7.7, 0, H, 18.5, 23.5, 'concreto', GRIS);
  // centre: dark wall above, double-height recessed entrance below
  caja(9.2, 20.5, 7.9, H, ZM, 18.5, 'liso', NEGRO2);
  caja(9.2, 20.5, 0, 7.9, ZE, 18.5, 'liso', NEGRO);
  caja(14.5, 20.5, 0, H, 18.5, 23.5, 'concreto', GRIS);
  // right block
  caja(20.5, 27.1, 4.3, H, ZI, 11, 'liso', NEGRO);
  caja(20.5, 27.1, 0, 4.3, 0.6, 11, 'liso', 0x4a4442);
  caja(20.5, 26.1, 0, H, 11, 23.5, 'concreto', GRIS);

  // ---------- Left block, front ----------
  ventana('frente', 0.95, 9.0, 12.0, 18.2, ZI, {vidrio: VID, marco: MARCO, nx: 6, ny: 4});
  ventana('frente', 0.95, 9.0, 8.35, 11.35, ZI, {vidrio: 0x43698f, marco: MARCO, nx: 6, ny: 2});
  ventana('frente', 0.95, 9.0, 4.6, 7.7, ZI, {vidrio: VIDOSC, marco: MARCO, nx: 6, ny: 2});
  // pale metal trims
  caja(9.04, 9.2, 4.3, 18.4, ZI - 0.12, ZI, 'metal', CLARO);
  caja(0.9, 9.2, 18.25, 18.4, ZI - 0.12, ZI, 'metal', CLARO);
  // opening sashes
  const hoja = (a, y) => ventana('frente', a, a + 1.15, y, y + 0.36, ZI - 0.07,
    {vidrio: 0x54779a, marco: BLANCO, grosor: 0.05, saliente: 0.05});
  hoja(3.1, 14.7); hoja(7.75, 14.7); hoja(3.1, 10.9); hoja(3.1, 7.2);
  // garage grille
  pano('frente', 0.9, 5.6, 0.05, 3.6, 0.88, 'liso', 0x171719);
  for (let i = 0; i < 15; i++) {
    const y = 0.15 + i * 0.235;
    caja(0.9, 5.6, y, y + 0.07, 0.8, 0.9, 'metal', 0x8b8d8e);
  }
  for (let i = 0; i < 5; i++) {
    const x = 0.88 + i * 1.165;
    caja(x, x + 0.08, 0, 3.65, 0.77, 0.9, 'metal', 0x55575a);
  }
  caja(2.95, 3.6, 1.65, 1.95, 0.74, 0.82, 'liso', 0xd8d3b8);
  caja(5.85, 6.3, 2.2, 2.5, 0.85, 0.9, 'liso', 0xb5322f);
  caja(0.35, 0.7, 2.2, 2.5, 0.85, 0.9, 'liso', 0xb5322f);

  // ---------- Centre, upper wall ----------
  for (let f = 0; f < 3; f++) {
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const x = 9.95 + c * 1.65, y = 8.85 + f * 3.55 + r * 1.2;
        ventana('frente', x, x + 0.62, y, y + 0.6, ZM, {vidrio: 0x86aed0, marco: BLANCO, grosor: 0.08});
      }
    }
  }
  ventana('frente', 13.2, 18.3, 12.05, 14.9, ZM, {vidrio: VID, marco: MARCO, nx: 5, ny: 2});
  caja(13.2, 18.3, 14.9, 15.0, ZM - 0.1, ZM, 'metal', CLARO);
  ventana('frente', 13.2, 18.3, 8.35, 11.4, ZM, {vidrio: 0x4b82b6, marco: MARCO, nx: 5, ny: 2});

  // balcony
  caja(9.2, 20.5, 7.9, 8.3, 0.1, ZM, 'concreto', 0x77787a);
  caja(9.2, 20.5, 7.85, 8.3, 0.0, 0.1, 'metal', AZUL);
  baranda('frente', 9.25, 20.45, 8.3, 0.08, {alto: 1.1, color: 0xc6cacc, cada: 0.9});
  for (let i = 0; i < 4; i++) {
    const y = 8.48 + i * 0.22;
    caja(9.25, 20.45, y, y + 0.035, 0.06, 0.1, 'metal', 0xc6cacc);
  }

  // ---------- Entrance ----------
  caja(9.2, 18.4, 7.55, 7.9, 0.6, ZE, 'liso', 0xd6d5cd);
  caja(18.4, 20.5, 0, 7.9, 0.9, ZE, 'liso', NEGRO2);
  caja(20.2, 20.5, 4.3, 7.9, 0.05, 0.9, 'metal', AZUL);
  caja(9.2, 18.4, 0, 0.2, 0.5, ZE, 'concreto', 0x9b9890);
  ventana('frente', 10.3, 18.3, 4.75, 7.45, ZE, {vidrio: 0x4d5f68, marco: 0x5b6063, nx: 6, ny: 1});
  caja(9.3, 10.1, 4.7, 6.4, ZE - 0.25, ZE, 'liso', 0xcfcfc9);
  ventana('frente', 9.4, 12.6, 0.25, 4.1, ZE, {vidrio: 0x71858a, marco: CLARO, nx: 3, ny: 2});
  ventana('frente', 12.7, 15.7, 0.25, 4.1, ZE, {vidrio: 0x34444d, marco: 0x9a9c9d, nx: 4, ny: 1});
  ventana('frente', 15.8, 18.3, 0.25, 4.1, ZE, {vidrio: 0x71858a, marco: CLARO, nx: 2, ny: 2});
  caja(12.7, 15.7, 2.75, 2.87, ZE - 0.12, ZE, 'metal', CLARO);
  caja(14.0, 14.06, 1.0, 2.0, ZE - 0.16, ZE, 'metal', CLARO);
  caja(14.34, 14.4, 1.0, 2.0, ZE - 0.16, ZE, 'metal', CLARO);
  caja(10.2, 10.9, 2.0, 2.6, ZE - 0.1, ZE, 'liso', 0xd9c65a);

  // blue steel canopy
  caja(9.3, 20.9, 4.2, 4.45, -1.2, -1.05, 'metal', AZUL);
  caja(9.3, 20.9, 4.35, 4.6, 0.45, 0.6, 'metal', AZUL);
  caja(9.3, 18.4, 4.4, 4.65, ZE - 0.15, ZE, 'metal', AZUL);
  for (let i = 0; i < 12; i++) {
    const x = 9.3 + i * 1.045;
    const fin = x + 0.1 < 18.4 ? ZE : 0.9;
    caja(x, x + 0.1, 4.25, 4.5, -1.1, fin, 'metal', AZUL);
  }
  inclinado(9.3, 20.9, 4.46, -1.2, 4.61, 0.6, 'vidrio', 0x4b6c93);
  inclinado(9.3, 18.4, 4.61, 0.6, 4.66, ZE, 'vidrio', 0x4b6c93);

  // ---------- Right block, front ----------
  ventana('frente', 20.75, 27.0, 11.55, 18.2, ZI, {vidrio: VID, marco: MARCO, nx: 5, ny: 4});
  ventana('frente', 20.75, 27.0, 8.0, 11.5, ZI, {vidrio: 0x36536f, marco: MARCO, nx: 5, ny: 2});
  ventana('frente', 20.75, 27.0, 4.6, 7.95, ZI, {vidrio: 0x2a4058, marco: MARCO, nx: 5, ny: 2});
  caja(20.5, 20.68, 4.3, 18.4, ZI - 0.14, ZI, 'metal', CLARO);
  caja(20.5, 27.1, 18.25, 18.4, ZI - 0.12, ZI, 'metal', 0x55585c);
  caja(20.5, 27.1, 4.2, 4.42, ZI - 0.12, 0.6, 'liso', CLARO);
  hoja(23.35, 14.8); hoja(25.8, 14.8); hoja(24.6, 7.4);
  ventana('frente', 20.8, 26.9, 1.1, 3.8, 0.6, {vidrio: 0x3d5263, marco: BLANCO, grosor: 0.1, nx: 4, ny: 2});
  caja(20.5, 27.1, 0, 0.9, 0.5, 0.6, 'concreto', 0x6d625a);

  // ---------- Sides: party walls ----------
  pano('izq', ZI + 0.7, 18.5, 0, H, 0.19, 'concreto', 0x6f6e6d);
  pano('der', 1.2, 11, 0, H, 27.11, 'concreto', 0x6f6e6d);
  for (let f = 1; f < 5; f++) {
    const y = 4.3 + (f - 1) * 3.55;
    for (let i = 0; i < 3; i++) {
      const z = 12.3 + i * 3.7;
      ventana('der', z, z + 2.4, y + 1, y + 2.7, 26.1, {vidrio: 0x4f7191, marco: 0x9a9c9d, nx: 2});
    }
  }

  // ---------- Back ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 0.3 : 4.3 + (f - 1) * 3.55;
    rejilla(0.6, 7.4, y + 0.9, y + 2.8, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.5, {vidrio: 0x4f7191, marco: 0x9a9c9d, nx: 2});
    }, {margenX: 0.2, margenY: 0});
    rejilla(14.9, 25.8, y + 0.9, y + 2.8, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.5, {vidrio: 0x4f7191, marco: 0x9a9c9d, nx: 2});
    }, {margenX: 0.25, margenY: 0});
    ventana('fondo', 9.4, 13.4, y + 0.9, y + 2.8, 18.5, {vidrio: 0x4f7191, marco: 0x9a9c9d, nx: 3});
  }

  // ---------- Roof ----------
  techo(0.4, 9.2, 0.4, 18.5, H + 0.02, 'concreto', 0x85837f);
  techo(9.2, 20.5, 1.6, 18.5, H + 0.02, 'concreto', 0x85837f);
  techo(20.5, 26.9, 0.4, 11, H + 0.02, 'concreto', 0x85837f);
  const P = H + 0.35;
  caja(0.2, 9.2, H, P, ZI, ZI + 0.2, 'liso', NEGRO);
  caja(9.0, 9.2, H, P, ZI + 0.2, ZM + 0.2, 'liso', NEGRO);
  caja(9.2, 20.5, H, P, ZM, ZM + 0.2, 'liso', NEGRO2);
  caja(20.5, 27.1, H, P, ZI, ZI + 0.2, 'liso', NEGRO);
  caja(20.5, 20.7, H, P, ZI + 0.2, ZM + 0.2, 'liso', NEGRO);
  caja(0.2, 0.4, H, P, ZI + 0.2, 18.5, 'concreto', GRIS);
  caja(0.25, 0.45, H, P, 18.5, 23.5, 'concreto', GRIS);
  caja(26.9, 27.1, H, P, ZI + 0.2, 11, 'concreto', GRIS);
  caja(26.1, 27.1, H, P, 10.8, 11, 'concreto', GRIS);
  caja(25.9, 26.1, H, P, 11, 23.5, 'concreto', GRIS);
  caja(0.25, 7.7, H, P, 23.3, 23.5, 'concreto', GRIS);
  caja(7.5, 7.7, H, P, 18.5, 23.3, 'concreto', GRIS);
  caja(7.7, 14.5, H, P, 18.3, 18.5, 'concreto', GRIS);
  caja(14.5, 14.7, H, P, 18.5, 23.3, 'concreto', GRIS);
  caja(14.5, 26.1, H, P, 23.3, 23.5, 'concreto', GRIS);

  // concrete fins, highest at the front and sloping back
  const aleta = (x0, x1, z0, z1, yf, yb, col) => {
    const y = H - 0.05;
    cuad([x0, y, z0], [x0, y, z1], [x0, yb, z1], [x0, yf, z0], 'concreto', col);
    cuad([x1, y, z0], [x1, y, z1], [x1, yb, z1], [x1, yf, z0], 'concreto', col);
    cuad([x0, y, z0], [x1, y, z0], [x1, yf, z0], [x0, yf, z0], 'concreto', col);
    cuad([x0, y, z1], [x1, y, z1], [x1, yb, z1], [x0, yb, z1], 'concreto', col);
    cuad([x0, yf, z0], [x1, yf, z0], [x1, yb, z1], [x0, yb, z1], 'concreto', col);
  };
  aleta(0.21, 0.48, 0.21, 3.6, 21.1, 19.8, 0xa9aaa6);
  aleta(17.6, 18.1, 1.38, 5.0, 21.1, 20.3, 0xd0d0cb);
  aleta(24.6, 25.1, 1.4, 5.0, 21.1, 20.3, 0xd0d0cb);

  // terrace pergola
  for (let i = 0; i < 4; i++) {
    const x = 0.7 + i * 1.5;
    caja(x, x + 0.08, H, 20.0, 1.0, 1.08, 'metal', 0x4b4d50);
    caja(x, x + 0.08, H, 20.0, 4.6, 4.68, 'metal', 0x4b4d50);
    caja(x, x + 0.08, 20.0, 20.12, 0.7, 5.0, 'metal', 0x4b4d50);
  }
  for (let i = 0; i < 5; i++) {
    const z = 0.7 + i * 1.05;
    caja(0.6, 5.4, 20.1, 20.18, z, z + 0.08, 'metal', 0x4b4d50);
  }
  techo(0.6, 5.4, 0.7, 5.0, 20.19, 'vidrio', 0x9fb0b8);

  // terrace room with a shallow curved roof
  caja(3.4, 8.6, H, 19.9, 6, 11, 'liso', CLARO);
  ventana('frente', 3.7, 8.3, 18.75, 19.75, 6, {vidrio: 0x5d7480, marco: BLANCO, nx: 4});
  for (let i = 0; i < 8; i++) {
    const a = i / 8, b = (i + 1) / 8;
    const xa = 3.4 + 5.2 * a, xb = 3.4 + 5.2 * b;
    const ya = 19.9 + 2.4 * a * (1 - a), yb = 19.9 + 2.4 * b * (1 - b);
    cuad([xa, ya, 5.8], [xb, yb, 5.8], [xb, yb, 11], [xa, ya, 11], 'metal', METAL);
    cuad([xa, 19.88, 6], [xb, 19.88, 6], [xb, yb, 6], [xa, ya, 6], 'liso', CLARO);
    cuad([xa, 19.88, 11], [xb, 19.88, 11], [xb, yb, 11], [xa, ya, 11], 'liso', CLARO);
  }
  // stair and lift core, plant
  caja(11, 15, H, 20.8, 12, 17, 'concreto', 0xa3a19c);
  caja(21.8, 23.6, H, 19.6, 13, 15, 'metal', METAL);
  caja(21.8, 23.6, H, 19.6, 16, 18, 'metal', METAL);
}
