export const medidas = { ancho: 24.1, fondo: 23.4, alto: 14.9 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb0714f, BRICKD = 0x96593f, CONC = 0xcdc6b8, BASE = 0xd2cdc2,
        RED = 0x8c4036, FRAME = 0x55565a, GLASS = 0x8fa3b0, STEEL = 0xa9adb0,
        DARK = 0x2c2826, SOF = 0xbdb5a4, GROOVE = 0x8d887e;
  const X1 = 24.0, W = 1.4;          // W = recessed wall plane
  const Y0 = 3.2, H = 2.7, ROOF = 14.1, TOP = 14.9;

  // ---------- main volumes ----------
  // ground floor
  caja(8.0, X1, 0, Y0, W, 9.8, 'concreto', BASE);
  caja(0.02, 8.0, 0, Y0, 5.0, 9.8, 'ladrillo', BRICKD);
  // upper floors, front block
  caja(0.02, X1, Y0, ROOF, W, 9.8, 'liso', CONC);
  // middle block between the light wells
  caja(3.65, 20.45, 0, ROOF, 9.8, 13.95, 'ladrillo', BRICK);
  // rear block
  caja(0.12, 23.98, 0, ROOF, 13.95, 23.3, 'ladrillo', BRICK);

  // ---------- roof ----------
  const GR = 0x8b8780;
  techo(0.1, X1 - 0.1, W, 9.8, ROOF + 0.02, 'concreto', GR);
  techo(3.65, 20.45, 9.8, 13.95, ROOF + 0.02, 'concreto', GR);
  techo(0.15, 23.95, 13.95, 23.3, ROOF + 0.02, 'concreto', GR);
  const PT = 14.7;
  caja(0.02, 0.22, ROOF, PT, W, 9.8, 'liso', RED);
  caja(X1 - 0.2, X1, ROOF, PT, W, 9.8, 'ladrillo', BRICK);
  caja(0.02, 3.65, ROOF, PT, 9.6, 9.8, 'ladrillo', BRICK);
  caja(20.45, X1, ROOF, PT, 9.6, 9.8, 'ladrillo', BRICK);
  caja(3.65, 3.85, ROOF, PT, 9.6, 14.15, 'ladrillo', BRICK);
  caja(20.25, 20.45, ROOF, PT, 9.6, 14.15, 'ladrillo', BRICK);
  caja(0.12, 3.65, ROOF, PT, 13.95, 14.15, 'ladrillo', BRICK);
  caja(20.45, 23.98, ROOF, PT, 13.95, 14.15, 'ladrillo', BRICK);
  caja(0.12, 0.32, ROOF, PT, 13.95, 23.3, 'liso', RED);
  caja(23.78, 23.98, ROOF, PT, 13.95, 23.3, 'ladrillo', BRICK);
  caja(0.12, 23.98, ROOF, PT, 23.1, 23.3, 'ladrillo', BRICK);
  // low stair / lift head and skylight, not visible from the street
  caja(10.2, 13.8, ROOF, 14.85, 9.9, 13.2, 'concreto', CONC);
  caja(6.0, 8.0, ROOF, 14.4, 10.8, 12.8, 'metal', STEEL);
  techo(6.1, 7.9, 10.9, 12.7, 14.41, 'vidrio', GLASS);

  // ---------- projecting brick bays ----------
  function mass(a, b) {
    caja(a, b, Y0, TOP - 0.15, 0, W + 0.25, 'ladrillo', BRICK);
    caja(Math.max(0, a - 0.05), Math.min(X1, b + 0.05), TOP - 0.15, TOP, -0.07, W + 0.3, 'ladrillo', BRICKD);
    pano('frente', a, b, Y0, Y0 + 0.22, -0.012, 'ladrillo', BRICKD);
    cuad([a, Y0, 0], [b, Y0, 0], [b, Y0, W], [a, Y0, W], 'liso', SOF);
  }
  function bayWindow(a, b, y) {
    const y1 = y + 1.55, w = b - a;
    ventana('frente', a, b, y, y1, 0, { vidrio: GLASS, marco: FRAME, grosor: 0.07, saliente: 0.06 });
    caja(a, b, y + 0.36, y + 0.43, -0.055, 0.02, 'metal', FRAME);
    for (const t of [0.2, 0.8]) {
      const x = a + w * t;
      caja(x - 0.03, x + 0.03, y, y1, -0.055, 0.02, 'metal', FRAME);
    }
    // brick sill
    caja(a - 0.08, b + 0.08, y - 0.12, y, -0.05, 0.05, 'ladrillo', BRICKD);
  }
  const bays = [[0.0, 4.1], [7.0, 11.1], [19.2, X1]];
  for (const [a, b] of bays) {
    mass(a, b);
    for (let k = 0; k < 4; k++) bayWindow(a + 0.68, b - 0.62, 4.2 + k * H);
  }
  mass(13.9, 16.3); // blank central brick pier

  // ---------- balcony strips ----------
  function balcony(a, b, y) {
    const zf = -0.4, l = a + 0.04, r = b - 0.04;
    caja(l, r, y - 0.14, y, zf, W, 'concreto', CONC);
    // tapered underside
    const il = l + 0.12, ir = r - 0.12, yf = y - 0.16, yb = y - 0.5;
    cuad([l, y - 0.14, zf], [r, y - 0.14, zf], [r, y - 0.14, W], [l, y - 0.14, W], 'concreto', SOF);
    cuad([il, yf, zf + 0.1], [ir, yf, zf + 0.1], [ir, yb, W], [il, yb, W], 'concreto', SOF);
    cuad([il, yf + 0.02, zf + 0.1], [il, yf, zf + 0.1], [il, yb, W], [il, yf + 0.02, W], 'concreto', SOF);
    cuad([ir, yf + 0.02, zf + 0.1], [ir, yf, zf + 0.1], [ir, yb, W], [ir, yf + 0.02, W], 'concreto', SOF);
    // steel railing: posts and horizontal tubes
    const z0 = zf + 0.03, n = 3;
    for (let i = 0; i <= n; i++) {
      const x = l + 0.02 + (r - l - 0.08) * i / n;
      caja(x, x + 0.04, y - 0.05, y + 0.98, z0, z0 + 0.04, 'metal', STEEL);
    }
    for (let j = 0; j < 6; j++) {
      const h = y + 0.14 + j * 0.165, t = j === 5 ? 0.05 : 0.022;
      caja(l + 0.02, r - 0.02, h, h + t, z0, z0 + 0.03, 'metal', STEEL);
      caja(l + 0.02, l + 0.05, h, h + t, z0, 0.1, 'metal', STEEL);
      caja(r - 0.05, r - 0.02, h, h + t, z0, 0.1, 'metal', STEEL);
    }
  }
  const strips = [[4.1, 7.0], [11.1, 13.9], [16.3, 19.2]];
  for (const [a, b] of strips) {
    for (let k = 0; k < 4; k++) {
      const y = 3.5 + k * H;
      balcony(a, b, y);
      ventana('frente', a + 0.3, b - 0.15, y + 0.03, Math.min(y + 2.25, 13.29), W,
        { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
    }
    // concrete box crowning each strip
    caja(a, b, 13.3, 14.5, -0.05, W + 0.2, 'concreto', CONC);
    cuad([a, 13.3, -0.05], [b, 13.3, -0.05], [b, 13.3, W], [a, 13.3, W], 'concreto', SOF);
  }

  // ---------- ground floor: open car entrance on the left ----------
  cuad([0.02, Y0 - 0.02, 0.02], [8.0, Y0 - 0.02, 0.02], [8.0, Y0 - 0.02, 5.0], [0.02, Y0 - 0.02, 5.0], 'liso', SOF);
  caja(0.0, 0.5, 0, Y0, 0.25, 0.95, 'ladrillo', BRICK);
  caja(0.02, 0.24, 0, Y0, 0.95, 5.0, 'ladrillo', BRICKD);
  caja(3.5, 4.15, 0, Y0, 1.2, 1.85, 'ladrillo', BRICK);
  caja(6.35, 7.0, 0, Y0, 1.2, 1.85, 'ladrillo', BRICK);
  caja(0.24, 8.0, 2.8, Y0, 1.4, 1.65, 'concreto', BASE);
  cuad([0.24, 2.8, 1.4], [8.0, 2.8, 1.4], [8.0, 2.8, 1.65], [0.24, 2.8, 1.65], 'concreto', SOF);
  // garage doors at the back of the recess
  pano('frente', 0.5, 5.6, 0, 2.6, 4.97, 'metal', DARK);
  for (let i = 1; i < 9; i++) caja(0.5, 5.6, i * 0.29, i * 0.29 + 0.05, 4.92, 5.0, 'metal', 0x4a3a32);
  ventana('frente', 6.1, 7.7, 0.05, 2.5, 5.0, { vidrio: 0x5d6a72, marco: FRAME, nx: 2, ny: 1 });
  aviso('frente', 7.05, 7.95, 2.92, 3.12, 1.385, '49/55', { fondo: BASE, tinta: 0x2a2a2a });
  // entrance side glazing
  ventana('izq', 1.65, 3.6, 1.2, 3.0, 8.0, { vidrio: 0x6f8290, marco: FRAME, nx: 2, ny: 1 });

  // ---------- ground floor: grooved pale wall ----------
  for (let i = 1; i < 7; i++) {
    const y = i * 0.45;
    pano('frente', 8.0, X1, y, y + 0.03, W - 0.012, 'liso', GROOVE);
  }
  const gf = { vidrio: 0x70838f, marco: 0x77797a };
  // lobby window
  ventana('frente', 8.25, 10.1, 1.45, 3.08, W - 0.02, { ...gf, nx: 2, ny: 2 });
  // two small high windows
  ventana('frente', 10.95, 12.2, 2.05, 2.55, W - 0.02, { ...gf, nx: 2 });
  ventana('frente', 12.3, 13.55, 2.05, 2.55, W - 0.02, { ...gf, nx: 2 });
  // door and large glazing beside it
  ventana('frente', 14.35, 15.75, 0.85, 3.08, W - 0.02, { ...gf, nx: 1, ny: 3 });
  ventana('frente', 15.8, 18.8, 1.15, 3.08, W - 0.02, { ...gf, nx: 2 });
  caja(15.8, 18.8, 1.58, 1.64, W - 0.07, W, 'metal', 0x77797a);
  ventana('frente', 19.7, 23.3, 1.15, 3.08, W - 0.02, { ...gf, nx: 3 });
  caja(19.7, 23.3, 1.58, 1.64, W - 0.07, W, 'metal', 0x77797a);
  // access platform with yellow railing at the door
  caja(13.4, 15.8, 0.72, 0.82, 0.3, W, 'metal', 0x3c3d3f);
  cuad([13.4, 0.72, 0.3], [15.8, 0.72, 0.3], [15.8, 0.72, W], [13.4, 0.72, W], 'metal', DARK);
  for (const z of [0.4, 1.25]) {
    cuad([13.8, 0, z], [13.9, 0, z], [15.4, 0.74, z], [15.3, 0.74, z], 'metal', DARK);
    cuad([15.3, 0, z], [15.4, 0, z], [13.9, 0.74, z], [13.8, 0.74, z], 'metal', DARK);
  }
  baranda('frente', 13.5, 15.75, 0.82, 0.36, { alto: 1.0, color: 0xc9b063, cada: 1.1 });

  // ---------- left side: red party wall with brick return ----------
  pano('izq', W + 0.25, 9.8, Y0, PT, 0.008, 'liso', RED);
  pano('izq', 5.0, 9.8, 0, Y0, 0.008, 'liso', RED);
  pano('izq', 13.95, 23.3, 0, PT, 0.105, 'liso', RED);
  for (let k = 1; k < 5; k++) {
    const y = Y0 + k * H - 0.3;
    pano('izq', W + 0.25, 9.8, y, y + 0.025, 0.003, 'liso', 0x7a362d);
    pano('izq', 13.95, 23.3, y, y + 0.025, 0.1, 'liso', 0x7a362d);
  }

  // ---------- right side: blank party wall ----------
  pano('der', W + 0.25, 9.8, Y0, ROOF, X1 + 0.012, 'ladrillo', BRICK);

  // ---------- light wells ----------
  pano('fondo', 0.02, 3.65, 0, ROOF, 9.815, 'ladrillo', BRICK);
  pano('fondo', 20.45, X1, 0, ROOF, 9.815, 'ladrillo', BRICK);
  for (let k = 0; k < 4; k++) {
    const y = 4.3 + k * H, o = { vidrio: GLASS, marco: FRAME, nx: 2 };
    ventana('izq', 10.7, 13.0, y, y + 1.4, 3.65, o);
    ventana('der', 10.7, 13.0, y, y + 1.4, 20.45, o);
    ventana('fondo', 1.0, 2.8, y, y + 1.4, 9.82, o);
    ventana('fondo', 21.3, 23.1, y, y + 1.4, 9.82, o);
  }

  // ---------- back facade (inferred) ----------
  rejilla(0.6, 23.5, Y0 + 0.3, Y0 + 0.3 + 4 * H, 6, 4, (a, b, y0, y1, i, j) => {
    if (i === 1 || i === 4) {
      ventana('fondo', a, b, y0 + 0.1, y0 + 2.2, 23.3, { vidrio: GLASS, marco: FRAME, nx: 3 });
    } else {
      ventana('fondo', a, b, y0 + 0.7, y0 + 2.2, 23.3, { vidrio: GLASS, marco: FRAME, nx: 3 });
    }
  }, { margenX: 0.6, margenY: 0 });
  for (let i = 0; i < 6; i++) {
    const a = 1.3 + i * 3.8;
    ventana('fondo', a, a + 2.4, 0.9, 2.5, 23.3, { vidrio: GLASS, marco: FRAME, nx: 2 });
  }
  for (let k = 0; k < 5; k++) {
    pano('fondo', 0.12, 23.98, Y0 + k * H - 0.1, Y0 + k * H + 0.12, 23.315, 'concreto', CONC);
  }
}
