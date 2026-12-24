export const medidas = { ancho: 49.9, fondo: 60.6, alto: 38.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xbdb2a1, STONE2 = 0xa3988a, JOINT = 0x8d8375, DARK = 0x23272b, BLACK = 0x17191c;
  const METAL = 0xa19e9c, FIN = 0xb4b1ae, LOUV = 0x86837f, HEDGE = 0x4a6330, ROOF = 0x85837f;
  const PURPLE = [0x8f7fb0, 0x9685b4, 0x8878a8, 0x9c8ab6, 0x8a7cae];
  const BLUE = [0x8290ae, 0x8a97b3, 0x7c89a8];
  const DGLASS = 0x2f383d;

  // box that projects d metres outward from the wall plane p
  function sale(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){ return (cara === 'frente' || cara === 'izq') ? p - d : p + d; }

  // ---------- PODIUM (two storeys, stone) ----------
  const PT = 8;
  caja(0.2, 30.7, 0, PT, 0.4, 13.7, 'liso', STONE);
  caja(30.7, 34.8, 0, PT, 3, 13.7, 'liso', DARK);
  caja(34.8, 48.4, 0, PT, 0.4, 13.7, 'liso', STONE);
  // stone skin in front, leaving the openings recessed
  caja(0.2, 48.4, 5.9, PT, 0, 0.4, 'liso', STONE);
  caja(30.7, 34.8, 5.9, PT, 0.4, 3, 'liso', STONE2);
  caja(0.2, 2.2, 0, 5.9, 0, 0.4, 'liso', STONE);
  caja(2.2, 28.8, 0, 1.0, 0, 0.4, 'liso', STONE2);
  caja(34.8, 36.9, 0, 5.9, 0, 0.4, 'liso', STONE);
  caja(47, 48.4, 0, 5.9, 0, 0.4, 'liso', STONE);
  caja(36.9, 47, 2.9, 4.55, 0, 0.4, 'liso', STONE);
  caja(36.9, 47, 0, 0.9, 0, 0.4, 'liso', STONE);

  // stone joints
  for (let k = 0; k < 5; k++) {
    const y = 6.1 + k * 0.42;
    pano('frente', 0.2, 48.4, y, y + 0.025, -0.012, 'liso', JOINT);
    pano('der', 0, 13.7, y, y + 0.025, 48.412, 'liso', JOINT);
    pano('izq', 0, 13.7, y, y + 0.025, 0.188, 'liso', JOINT);
  }
  for (let k = 0; k < 13; k++) {
    const y = 0.6 + k * 0.42;
    pano('frente', 0.2, 2.2, y, y + 0.025, -0.012, 'liso', JOINT);
    pano('frente', 34.8, 36.9, y, y + 0.025, -0.012, 'liso', JOINT);
    pano('frente', 47, 48.4, y, y + 0.025, -0.012, 'liso', JOINT);
    pano('izq', 0, 13.7, y, y + 0.025, 0.188, 'liso', JOINT);
    if (y > 3 && y < 4.5) pano('frente', 36.9, 47, y, y + 0.025, -0.012, 'liso', JOINT);
  }

  // big dark shopfront: 10 bays, low row and high row
  pano('frente', 2.2, 28.8, 1.0, 5.9, 0.385, 'liso', BLACK);
  for (let i = 0; i < 10; i++) {
    const a = 2.2 + i * 2.66, b = a + 2.66;
    ventana('frente', a, b, 1.0, 3.95, 0.37, {vidrio: DGLASS, marco: BLACK, grosor: 0.08, saliente: 0.1});
    ventana('frente', a, b, 3.95, 5.9, 0.37, {vidrio: 0x3a4449, marco: BLACK, grosor: 0.08, saliente: 0.1});
  }

  // vertical louvred panel beside the entrance
  caja(28.8, 30.7, 0, 5.9, 0.15, 0.4, 'metal', 0x4c4e4f);
  for (let k = 0; k < 22; k++) {
    const y = 0.3 + k * 0.25;
    caja(28.8, 30.7, y, y + 0.09, 0.03, 0.15, 'metal', 0x8b8a87);
  }

  // recessed entrance with canopy
  for (let k = 0; k < 9; k++) {
    const y = 3.65 + k * 0.25;
    caja(30.7, 34.8, y, y + 0.09, 2.8, 3, 'metal', 0x6f6d6a);
  }
  ventana('frente', 30.8, 32.1, 0.05, 3.2, 2.97, {vidrio: 0x3b4144, marco: BLACK});
  ventana('frente', 32.1, 33.4, 0.05, 3.2, 2.97, {vidrio: 0x59605f, marco: 0x55585a, nx: 2});
  ventana('frente', 33.4, 34.7, 0.05, 3.2, 2.97, {vidrio: 0x3b4144, marco: BLACK});
  caja(30.7, 34.8, 3.25, 3.5, -1.2, 3, 'metal', BLACK);
  caja(34.8, 35.6, 3.25, 3.5, -1.2, 0, 'metal', BLACK);

  // bank: ribbon window above, shopfront below
  for (let i = 0; i < 6; i++) {
    const w = 10.1 / 6, a = 36.9 + i * w;
    ventana('frente', a, a + w, 4.55, 5.9, 0.37, {vidrio: i > 3 ? 0x7d7b74 : DGLASS, marco: BLACK, saliente: 0.08});
  }
  for (let i = 0; i < 5; i++) {
    const w = 10.1 / 5, a = 36.9 + i * w;
    ventana('frente', a, a + w, 0.9, 2.9, 0.37, {vidrio: 0x36424a, marco: BLACK, saliente: 0.08});
  }
  aviso('frente', 39.7, 43.1, 3.45, 4.05, -0.03, 'Banco de Bogotá', {fondo: STONE, tinta: 0x4a4d57});
  caja(43.3, 43.85, 3.48, 4.03, -0.08, 0, 'liso', 0xd98a2b);
  caja(43.45, 43.7, 3.63, 3.88, -0.1, -0.08, 'liso', 0xf3ead8);

  // planters with hedge at the foot of the facade
  for (const [a, b] of [[0.2, 30.6], [35.7, 48.2]]) {
    caja(a, b, 0, 0.8, -0.9, 0, 'concreto', 0xa1937f);
    caja(a + 0.05, b - 0.05, 0.8, 1.15, -0.8, -0.1, 'liso', HEDGE);
  }
  for (let i = 0; i < 9; i++) pano('frente', 1.8 + i * 3.3, 2.4 + i * 3.3, 0.35, 0.55, -0.915, 'liso', 0x3a3631);

  // podium side windows
  for (let i = 0; i < 4; i++) {
    ventana('der', 1.2 + i * 3, 3.8 + i * 3, 0.9, 2.9, 48.41, {vidrio: DGLASS, marco: BLACK});
    ventana('der', 1.2 + i * 3, 3.8 + i * 3, 4.5, 5.8, 48.41, {vidrio: DGLASS, marco: BLACK});
  }
  for (let i = 0; i < 6; i++) {
    ventana('fondo', 2 + i * 5, 5 + i * 5, 4.6, 6.6, 13.71, {vidrio: DGLASS, marco: BLACK});
    ventana('fondo', 2 + i * 5, 5 + i * 5, 0.9, 3.2, 13.71, {vidrio: DGLASS, marco: BLACK});
  }

  // podium of the rear wing: recessed dark base, stone band above
  caja(34.7, 47, 0, 5.2, 13.7, 60.3, 'liso', 0x4a3230);
  caja(34.7, 48.3, 5.2, PT, 13.7, 60.3, 'liso', STONE);
  caja(19.1, 34.7, 0, PT, 47.7, 60.3, 'liso', STONE);
  for (let k = 0; k < 6; k++) {
    const y = 5.55 + k * 0.42;
    pano('der', 13.7, 60.3, y, y + 0.025, 48.312, 'liso', JOINT);
  }
  for (let i = 0; i < 7; i++) caja(47, 48, 0, 5.2, 14 + i * 7.6, 14.7 + i * 7.6, 'liso', STONE2);
  for (let i = 0; i < 6; i++) ventana('der', 15.4 + i * 7.6, 20.8 + i * 7.6, 0.4, 4.4, 47.01, {vidrio: DGLASS, marco: BLACK, nx: 3});
  for (let i = 0; i < 5; i++) ventana('fondo', 20.5 + i * 3, 22.7 + i * 3, 1, 3.4, 60.31, {vidrio: DGLASS, marco: BLACK});

  // ---------- TERRACE LEVEL (recessed) ----------
  techo(0.2, 48.4, 0, 13.7, PT + 0.02, 'concreto', 0x9a958c);
  caja(0.4, 48.2, PT, 8.5, 0.15, 0.85, 'liso', HEDGE);
  caja(47.5, 48.2, PT, 8.5, 0.85, 60, 'liso', HEDGE);
  caja(0.4, 1.0, PT, 8.5, 0.85, 13.5, 'liso', HEDGE);
  baranda('frente', 0.4, 48.2, PT, 1.0, {alto: 1.1, color: 0x4a4d50, vidrio: 0x9fb0b2});
  baranda('fondo', 0.4, 10.5, PT, 13.5, {alto: 1.1, color: 0x4a4d50, vidrio: 0x9fb0b2});

  caja(10.5, 47, PT, 11, 2.8, 13.7, 'liso', DARK);
  for (let i = 0; i < 13; i++) {
    const w = 36.5 / 13, a = 10.5 + i * w;
    ventana('frente', a, a + w, 8.05, 10.5, 2.78, {vidrio: 0x5a6478, marco: BLACK});
  }
  for (let i = 0; i < 4; i++) {
    ventana('der', 3 + i * 2.6, 5.6 + i * 2.6, 8.05, 10.5, 47.01, {vidrio: 0x5a6478, marco: BLACK});
    ventana('izq', 3 + i * 2.6, 5.6 + i * 2.6, 8.05, 10.5, 10.49, {vidrio: 0x5a6478, marco: BLACK});
  }
  // black slab edge and horizontal slats under the glass volume
  caja(8.8, 49.3, 10.4, 11, 0.1, 13.7, 'metal', BLACK);
  for (let i = 0; i < 8; i++) caja(10 + i * 5.35, 10.3 + i * 5.35, PT, 10.4, 1.3, 1.6, 'metal', BLACK);
  for (let k = 0; k < 3; k++) caja(9.9, 47.9, 9.25 + k * 0.36, 9.33 + k * 0.36, 1.2, 1.3, 'metal', 0x3a3d40);

  // recessed dark floor of the wing
  caja(35.6, 47.2, PT, 11, 13.7, 59.3, 'liso', BLACK);
  caja(20, 35.6, PT, 11, 48.6, 59.3, 'liso', BLACK);
  for (let k = 0; k < 5; k++) {
    const y = 8.6 + k * 0.48;
    caja(47.2, 47.4, y, y + 0.12, 13.7, 59.3, 'metal', 0x4a3c3a);
  }

  // ---------- GLASS VOLUME: 7 storeys ----------
  const X0 = 9, X1 = 49.7, Z0 = 0.35, Z1 = 13.7, Y0 = 11, H = 3.35, N = 7;
  const YT = Y0 + H * N, TOP = YT + 0.5;
  caja(X0, X1, Y0, YT, Z0, Z1, 'metal', METAL);

  function cortina(cara, a0, a1, n, p, azules){
    const w = (a1 - a0) / n;
    for (let j = 0; j < N; j++) {
      const y = Y0 + j * H;
      for (let i = 0; i < n; i++) {
        const c = i < azules ? BLUE[(i + j) % 3] : PURPLE[(i * 3 + j * 7 + ((i * j) % 4)) % 5];
        pano(cara, a0 + i * w + 0.03, a0 + (i + 1) * w - 0.03, y + 0.68, y + H - 0.04, fuera(cara, p, 0.03), 'vidrio', c);
      }
      // louvred spandrel
      sale(cara, a0, a1, y, y + 0.08, p, 0.11, 'metal', FIN);
      sale(cara, a0, a1, y + 0.6, y + 0.68, p, 0.11, 'metal', FIN);
      for (let k = 0; k < 3; k++)
        pano(cara, a0, a1, y + 0.17 + k * 0.14, y + 0.23 + k * 0.14, fuera(cara, p, 0.02), 'metal', LOUV);
    }
    for (let i = 0; i <= n; i++) {
      const c = Math.min(Math.max(a0 + i * w, a0 + 0.04), a1 - 0.04);
      sale(cara, c - 0.04, c + 0.04, Y0, YT, p, 0.15, 'metal', FIN);
    }
  }
  cortina('frente', X0, X1, 30, Z0, 2);
  cortina('der', Z0, Z1, 10, X1, 10);
  cortina('izq', Z0, Z1, 10, X0, 10);
  cortina('fondo', X0, 34.6, 18, Z1, 0);

  // crown and roof
  caja(X0 - 0.12, X1 + 0.12, YT, YT + 0.12, Z0 - 0.15, Z1 + 0.05, 'metal', FIN);
  caja(X0, X1, YT + 0.12, TOP, Z0, Z0 + 0.25, 'metal', METAL);
  caja(X0, X1, YT + 0.12, TOP, Z1 - 0.25, Z1, 'metal', METAL);
  caja(X0, X0 + 0.25, YT + 0.12, TOP, Z0 + 0.25, Z1 - 0.25, 'metal', METAL);
  caja(X1 - 0.25, X1, YT + 0.12, TOP, Z0 + 0.25, Z1 - 0.25, 'metal', METAL);
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, YT + 0.14, 'concreto', ROOF);
  // lift / plant tower
  caja(25.5, 31.5, YT, 38.4, 6.5, 12.5, 'liso', 0x9b8f85);
  caja(25.4, 31.6, 38.4, 38.6, 6.4, 12.6, 'metal', 0x77736f);
  for (let k = 0; k < 7; k++) pano('frente', 25.7, 31.3, 35.6 + k * 0.38, 35.72 + k * 0.38, 6.48, 'metal', 0x6d6661);
  caja(14, 18, YT, 35.9, 7, 10.5, 'metal', 0x8b8d8d);
  caja(37, 42, YT, 35.9, 7, 10.5, 'metal', 0x8b8d8d);

  // ---------- STONE WING: 5 storeys of square windows ----------
  const W0 = 11, WT = 29, P = 3.45, WX = 48.3, WZ = 60.3;
  caja(34.7, WX, W0, WT, 13.7, WZ, 'liso', STONE);
  caja(19.1, 34.7, W0, WT, 47.7, WZ, 'liso', STONE);
  pano('der', 13.85, 16.4, W0, WT, WX + 0.01, 'liso', STONE2);

  function hueco(cara, c, j, p){
    const y = W0 + 0.95 + j * P;
    ventana(cara, c - 1, c + 1, y, y + 1.95, fuera(cara, p, 0.01), {vidrio: PURPLE[(j + Math.floor(c)) % 5], marco: 0x3b3835, grosor: 0.1, saliente: 0.08});
    // dark side jamb
    pano(cara, c + 0.62, c + 0.9, y + 0.1, y + 1.85, fuera(cara, p, 0.05), 'liso', 0x57504a);
  }
  for (let j = 0; j < 5; j++) {
    for (let i = 0; i < 10; i++) hueco('der', 18.6 + i * 4.3, j, WX);
    for (let i = 0; i < 7; i++) hueco('fondo', 21.5 + i * 4.1, j, WZ);
    for (let i = 0; i < 7; i++) hueco('izq', 17.5 + i * 4.3, j, 34.7);
    for (let i = 0; i < 3; i++) hueco('frente', 21.8 + i * 4.5, j, 47.7);
    for (let i = 0; i < 2; i++) hueco('izq', 51 + i * 5.5, j, 19.1);
  }
  // stone courses between the window rows
  for (let j = 0; j <= 5; j++) {
    for (let k = 0; k < 3; k++) {
      const y = W0 + 0.12 + j * P - (j === 5 ? 0.35 : 0.3) + k * 0.42;
      if (y < W0 + 0.05 || y > WT - 0.05) continue;
      pano('der', 13.85, WZ, y, y + 0.025, WX + 0.015, 'liso', JOINT);
      pano('fondo', 19.1, WX, y, y + 0.025, WZ + 0.015, 'liso', JOINT);
    }
  }
  // wing roof: parapet cap and set-back dark top storey
  techo(34.7, WX, 13.7, WZ, WT + 0.02, 'concreto', ROOF);
  techo(19.1, 34.7, 47.7, WZ, WT + 0.02, 'concreto', ROOF);
  caja(WX - 0.25, WX, WT, WT + 0.4, 13.7, WZ, 'liso', STONE2);
  caja(19.1, WX - 0.25, WT, WT + 0.4, WZ - 0.25, WZ, 'liso', STONE2);
  caja(34.7, 34.95, WT, WT + 0.4, 13.7, 47.95, 'liso', STONE2);
  caja(19.1, 34.7, WT, WT + 0.4, 47.7, 47.95, 'liso', STONE2);
  caja(19.1, 19.35, WT, WT + 0.4, 47.95, WZ - 0.25, 'liso', STONE2);
  caja(36.5, 47.3, WT, 31.6, 13.7, 44, 'metal', 0x4b4745);
  techo(36.5, 47.3, 13.7, 44, 31.62, 'concreto', 0x6f6c69);
  caja(39, 44, 31.6, 32.8, 22, 28, 'metal', 0x8b8d8d);
  caja(24, 30, WT, 30.6, 51, 56, 'metal', 0x8b8d8d);
}
