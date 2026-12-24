export const medidas = { ancho: 22.2, fondo: 11.5, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e3da, CREMA = 0xdedacd, ROJO = 0x7c3029, TEJA = 0x96583f, TEJA2 = 0x733f2e;
  const PIEDRA = 0x8d857a, OSC = 0x2a2d2e, VID = 0x39444a, AZUL = 0x1f479c, VERDE = 0x26352f;
  const F = 0.1;

  // ---------- CORNER HOUSE (left): L-shaped, two storeys ----------
  caja(0.35, 8.7, 0, 6.42, F, 6.55, 'liso', BLANCO);
  caja(0.35, 5.5, 0, 6.42, 6.55, 11.3, 'liso', BLANCO);
  // red ground floor and stone plinth
  caja(0.24, 8.7, 0, 3.5, 0.0, F, 'liso', ROJO);
  caja(0.24, 0.35, 0, 3.5, F, 11.3, 'liso', ROJO);
  caja(0.22, 8.7, 0, 0.7, -0.06, 0.0, 'concreto', PIEDRA);
  caja(0.21, 0.24, 0, 0.7, 0.0, 11.3, 'concreto', PIEDRA);
  caja(0.24, 8.7, 3.5, 3.6, -0.03, F, 'liso', 0x5f2520);

  // front windows
  const vx = [[1.05, 3.55], [5.35, 7.95]];
  for (const [a, b] of vx) {
    ventana('frente', a, b, 4.65, 6.05, F, {vidrio: VID, marco: OSC, nx: 5, ny: 3, grosor: 0.08});
    caja(a - 0.12, b + 0.12, 4.53, 4.65, -0.02, F, 'liso', 0xcac5b9);
    ventana('frente', a, b, 1.2, 3.15, 0.0, {vidrio: VID, marco: OSC, nx: 5, ny: 4, grosor: 0.08});
    caja(a - 0.12, b + 0.12, 1.08, 1.2, -0.12, 0.0, 'concreto', 0xa59a8c);
    // small tiled canopy
    inclinado(a - 0.3, b + 0.3, 3.4, -0.5, 3.85, F, 'liso', TEJA);
    caja(a - 0.3, b + 0.3, 3.3, 3.4, -0.5, 0.0, 'liso', ROJO);
    for (let x = a - 0.2; x < b + 0.3; x += 0.24) {
      cuad([x, 3.425, -0.5], [x + 0.07, 3.425, -0.5], [x + 0.07, 3.875, F], [x, 3.875, F], 'liso', TEJA2);
    }
  }
  // downpipe
  caja(4.4, 4.52, 0, 6.42, -0.1, F, 'metal', VERDE);

  // left side
  const vz = [[1.0, 3.0], [4.9, 6.7], [8.6, 10.5]];
  vz.forEach(([a, b], i) => {
    ventana('izq', a, b, 4.65, 6.05, 0.35, {vidrio: VID, marco: OSC, nx: 4, ny: 3});
    if (i === 1) {
      pano('izq', a + 0.3, b - 0.3, 0, 2.5, 0.2, 'metal', 0x3a2622);
      ventana('izq', a + 0.3, b - 0.3, 2.5, 3.1, 0.24, {vidrio: VID, marco: OSC, nx: 3, saliente: 0.03});
    } else {
      ventana('izq', a, b, 1.2, 3.1, 0.24, {vidrio: VID, marco: OSC, nx: 4, ny: 4, saliente: 0.03});
    }
  });
  // back and patio
  ventana('fondo', 1.6, 3.9, 4.65, 6.0, 11.3, {vidrio: VID, marco: OSC, nx: 4, ny: 2, saliente: 0.04});
  ventana('fondo', 1.6, 3.9, 1.2, 2.8, 11.3, {vidrio: VID, marco: OSC, nx: 4, ny: 2, saliente: 0.04});
  ventana('der', 7.8, 9.8, 4.65, 6.0, 5.5, {vidrio: VID, marco: OSC, nx: 3, ny: 2, saliente: 0.04});
  ventana('der', 7.8, 9.8, 1.1, 2.7, 5.5, {vidrio: VID, marco: OSC, nx: 3, ny: 2, saliente: 0.04});
  ventana('fondo', 6.2, 8.1, 4.65, 6.0, 6.55, {vidrio: VID, marco: OSC, nx: 3, ny: 2, saliente: 0.04});
  pano('fondo', 6.6, 7.6, 0, 2.2, 6.57, 'metal', 0x4b3a30);

  // eaves
  const E = 6.5;
  caja(0.21, 8.7, 6.38, E, -0.4, 6.6, 'liso', 0xcfc8ba);
  caja(0.21, 5.55, 6.38, E, 6.6, 11.35, 'liso', 0xcfc8ba);
  caja(0.21, 8.7, 6.4, 6.53, -0.48, -0.4, 'metal', VERDE);

  // tiled hipped roof, front body
  const xa = 0.21, xb = 8.7, za = -0.4, zb = 6.6, H = 8.5, zr = 3.1, r0 = 3.2, r1 = 5.7;
  cuad([xa, E, za], [xb, E, za], [r1, H, zr], [r0, H, zr], 'liso', TEJA);
  cuad([xb, E, zb], [xa, E, zb], [r0, H, zr], [r1, H, zr], 'liso', TEJA);
  cuad([xa, E, zr], [xa, E, za], [r0, H, zr], [xa, E, zb], 'liso', TEJA);
  cuad([xb, E, zr], [xb, E, zb], [r1, H, zr], [xb, E, za], 'liso', TEJA);
  caja(r0, r1, H - 0.1, H + 0.08, zr - 0.1, zr + 0.1, 'liso', TEJA2);
  // rear wing
  const wx = 2.88, WH = 8.0, wb = 11.35, wr = 8.7, wR = 5.55;
  cuad([xa, E, wb], [xa, E, zr], [wx, WH, zr], [wx, WH, wr], 'liso', TEJA);
  cuad([wR, E, zr], [wR, E, wb], [wx, WH, wr], [wx, WH, zr], 'liso', TEJA);
  cuad([wx, E, wb], [wR, E, wb], [wx, WH, wr], [xa, E, wb], 'liso', TEJA);
  caja(wx - 0.1, wx + 0.1, WH - 0.1, WH + 0.07, zr, wr, 'liso', TEJA2);
  // tile channels, front slope
  for (let x = 0.45; x < 8.55; x += 0.27) {
    const t = Math.min(1, (x - xa) / (r0 - xa), (xb - x - 0.08) / (xb - r1));
    if (t < 0.05) continue;
    const y1 = E + (H - E) * t + 0.025, z1 = za + (zr - za) * t;
    cuad([x, E + 0.025, za], [x + 0.08, E + 0.025, za], [x + 0.08, y1, z1], [x, y1, z1], 'liso', TEJA2);
  }
  // tile channels, left slopes
  for (let z = -0.1; z < 11.1; z += 0.27) {
    let t, X, Y;
    if (z < 4.6) {
      t = z < zr ? (z - za) / (zr - za) : (zb - z) / (zb - zr);
      X = r0; Y = H;
    } else {
      t = Math.min(1, (wb - z - 0.08) / (wb - wr));
      X = wx; Y = WH;
    }
    t = Math.min(1, t) * 0.97;
    if (t < 0.05) continue;
    const x1 = xa + (X - xa) * t, y1 = E + (Y - E) * t + 0.03;
    cuad([xa, E + 0.03, z], [xa, E + 0.03, z + 0.08], [x1, y1, z + 0.08], [x1, y1, z], 'liso', TEJA2);
  }

  // ---------- WHITE COMMERCIAL BUILDING (right) ----------
  const L = 8.7, R = 22.05, B = 11.35;
  caja(L, R, 0, 6.0, F, B, 'liso', CREMA);
  techo(L, R, F, B, 6.02, 'concreto', 0x8f8d87);
  caja(L, R, 6.0, 6.6, F, F + 0.2, 'liso', CREMA);
  caja(L, R, 6.0, 6.6, B - 0.2, B, 'liso', CREMA);
  caja(L, L + 0.2, 6.0, 6.6, F + 0.2, B - 0.2, 'liso', CREMA);
  caja(R - 0.2, R, 6.0, 6.6, F + 0.2, B - 0.2, 'liso', CREMA);
  caja(L, R, 6.6, 6.68, F - 0.06, F + 0.24, 'concreto', 0xb5b1a7);
  caja(L, R, 0, 0.4, 0.04, F, 'concreto', 0x85827b);

  // continuous blue band with glazing
  caja(9.0, 21.85, 4.35, 5.7, 0.0, F, 'liso', AZUL);
  rejilla(9.1, 21.75, 4.5, 5.58, 9, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.0, {vidrio: 0x234c91, marco: 0x173672, nx: 2, grosor: 0.05});
  }, {margenX: 0.06, margenY: 0});
  caja(8.9, 21.95, 4.25, 4.35, -0.08, F, 'liso', 0xc4c0b5);

  // black upper sign
  caja(13.1, 18.1, 5.72, 6.85, -0.12, F, 'metal', 0x1b1c1f);
  aviso('frente', 13.2, 18.0, 5.8, 6.77, -0.14, 'DANCE CLUB', {fondo: 0x1b1c1f, tinta: 0xf2f2f2});
  // light blue sign over the ground floor
  caja(11.8, 19.8, 3.45, 4.1, -0.04, F, 'liso', 0x8fb9cb);
  aviso('frente', 11.9, 19.7, 3.5, 4.05, -0.06, 'ALMUERZOS', {fondo: 0x8fb9cb, tinta: 0x27465c});

  // painted shutters / murals
  const paneles = [[9.1, 11.6], [12.1, 14.5], [14.9, 17.3], [18.9, 21.7]];
  for (const [a, b] of paneles) {
    caja(a - 0.08, b + 0.08, 0.3, 3.2, 0.03, F, 'metal', 0x55585a);
    pano('frente', a, b, 0.4, 3.1, 0.015, 'liso', 0xe9e8e3);
  }
  const rombo = (cx, cy, w, h, z, c) =>
    cuad([cx - w, cy, z], [cx, cy - h, z], [cx + w, cy, z], [cx, cy + h, z], 'liso', c);
  const oct = (cx, cy, w, h, z, c) => {
    const k = 0.45;
    cuad([cx - w, cy - h * k, z], [cx + w, cy - h * k, z], [cx + w, cy + h * k, z], [cx - w, cy + h * k, z], 'liso', c);
    cuad([cx - w, cy + h * k, z], [cx + w, cy + h * k, z], [cx + w * k, cy + h, z], [cx - w * k, cy + h, z], 'liso', c);
    cuad([cx - w * k, cy - h, z], [cx + w * k, cy - h, z], [cx + w, cy - h * k, z], [cx - w, cy - h * k, z], 'liso', c);
  };
  // 1: black lettering strokes
  for (let i = 0; i < 5; i++) {
    const x = 9.3 + i * 0.44, s = i % 2 ? 0.22 : -0.12;
    cuad([x, 0.8, 0.005], [x + 0.17, 0.8, 0.005], [x + 0.17 + s, 2.7, 0.005], [x + s, 2.7, 0.005], 'liso', 0x222326);
  }
  pano('frente', 9.35, 11.35, 1.55, 1.75, 0.0, 'liso', 0x222326);
  // 2: grey and black figure
  oct(13.3, 1.75, 0.95, 1.05, 0.005, 0x8c9296);
  oct(13.3, 1.85, 0.65, 0.75, -0.003, 0x25272a);
  rombo(13.3, 1.85, 0.35, 0.5, -0.011, 0xe4e2dc);
  // 3: pair of round faces
  oct(15.55, 1.8, 0.52, 0.85, 0.005, 0x26282b);
  oct(16.65, 1.8, 0.52, 0.85, 0.005, 0x26282b);
  oct(15.55, 1.85, 0.3, 0.5, -0.003, 0xb98d54);
  oct(16.65, 1.85, 0.3, 0.5, -0.003, 0xd9d7d0);
  // 4: green eye on purple
  pano('frente', 19.0, 21.6, 0.5, 2.55, 0.008, 'liso', 0x4a3660);
  rombo(20.3, 1.55, 1.2, 0.9, 0.0, 0xa9c48e);
  oct(20.3, 1.55, 0.42, 0.45, -0.008, 0x24202c);
  oct(20.3, 1.62, 0.15, 0.16, -0.016, 0xf0f0ea);
  aviso('frente', 19.0, 21.6, 2.6, 3.07, 0.005, 'ALMUERZO', {fondo: 0xe9e8e3, tinta: 0x3a2c4a});

  // entrance
  caja(17.55, 18.65, 0, 2.75, 0.02, F, 'metal', 0x3c4042);
  ventana('frente', 17.63, 18.57, 0.12, 2.65, 0.02, {vidrio: VID, marco: OSC, nx: 2, ny: 2});

  // back of the commercial building
  rejilla(9.6, 21.2, 4.1, 5.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: 0x6d7173, nx: 3, saliente: 0.05});
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 18.5, 20.8, 0, 2.7, B + 0.02, 'metal', 0x7a7e80);
  pano('fondo', 10.5, 11.5, 0, 2.2, B + 0.02, 'metal', 0x565a5c);

  // roof water tanks and stair hatch
  caja(15.0, 17.9, 6.0, 6.3, 5.0, 6.4, 'concreto', 0x99958c);
  for (const x of [15.75, 17.15]) {
    caja(x - 0.55, x + 0.55, 6.3, 7.4, 5.35, 6.05, 'liso', 0x2461b5);
    caja(x - 0.35, x + 0.35, 6.3, 7.4, 5.15, 6.25, 'liso', 0x2461b5);
    caja(x - 0.3, x + 0.3, 7.4, 7.55, 5.4, 6.0, 'liso', 0x1b4d94);
  }
  caja(10.0, 12.4, 6.0, 7.9, 8.2, 10.8, 'liso', 0xd2cec2);
  caja(9.9, 12.5, 7.9, 8.0, 8.1, 10.9, 'concreto', 0x9a968d);
  pano('der', 9.0, 9.9, 6.02, 7.7, 12.42, 'metal', 0x565a5c);
}
