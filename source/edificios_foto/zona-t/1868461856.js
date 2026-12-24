export const medidas = { ancho: 12.5, fondo: 13.4, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XL = 0.12, XR = 12.42, ZB = 13.3;
  const DARK = 0x4a4643, GROOVE = 0x2f2c2a, JOINT = 0x8b8986, FRAME = 0x23272a;
  const WHITE = 0xe4e6e6, PALE = 0xc3c9c8, GLASS = 0x76858e;
  const TX = 5.1;            // right end of the tall dark volume
  const GX = 5.2, GZ = -0.8; // projecting glass box
  const GY0 = 3.7, GY1 = 13.3, SX = 10.75;
  const TOP = 14.5;

  // ---------- massing ----------
  caja(XL, SX, 0, 3.6, 0, ZB, 'liso', DARK);
  caja(SX, XR, 0, 3.6, 0.4, ZB, 'liso', 0x35322f);
  caja(XL, TX, 3.6, TOP, 0, ZB, 'liso', DARK);
  caja(TX, XR, 3.6, GY1, 0, ZB, 'liso', 0x5b5a58);

  // ---------- vertical cladding joints ----------
  for (let x = 0.4; x < SX - 0.1; x += 0.29) {
    pano('frente', x, x + 0.025, 0.12, 3.5, -0.012, 'liso', GROOVE);
  }
  for (let z = 0.3; z < ZB - 0.1; z += 0.32) {
    pano('izq', z, z + 0.025, 0.12, TOP - 0.1, XL - 0.012, 'liso', GROOVE);
  }
  for (let x = 0.8; x < XR - 0.2; x += 0.8) {
    pano('fondo', x, x + 0.025, 0.1, x < TX ? TOP - 0.1 : GY1 - 0.1, ZB + 0.012, 'liso', GROOVE);
  }
  for (const y of [3.75, 7.4, 10.8]) {
    caja(XL - 0.04, XL + 0.02, y, y + 0.07, 0, ZB, 'metal', JOINT);
    pano('fondo', XL, XR, y, y + 0.06, ZB + 0.02, 'metal', JOINT);
    pano('der', 0, ZB, y, y + 0.06, XR + 0.015, 'metal', JOINT);
  }
  // plinth
  caja(XL, SX, 0, 0.1, -0.03, 0.02, 'liso', 0x2a2826);
  caja(XL - 0.03, XL + 0.02, 0, 0.1, 0, ZB, 'liso', 0x2a2826);

  // ---------- three-bar logo ----------
  const BARS = [
    [[0, 0], [0.28, 0], [0.234, 0.294], [0, 0.108]],
    [[0.351, 0], [0.637, 0], [0.52, 0.667], [0.281, 0.451]],
    [[0.719, 0], [1, 0], [0.772, 1], [0.544, 0.814]]
  ];
  function logo(cara, a, w, y, h, p, color) {
    for (const b of BARS) {
      const pts = b.map(([u, v]) => cara === 'frente'
        ? [a + u * w, y + v * h, p]
        : [p, y + v * h, a + w - u * w]);
      cuad(pts[0], pts[1], pts[2], pts[3], 'liso', color);
    }
  }
  logo('frente', 2.95, 2.6, 1.2, 1.55, -0.03, GROOVE);
  logo('frente', 2.92, 2.6, 1.22, 1.55, -0.06, WHITE);
  logo('izq', 1.5, 3.3, 11.9, 1.75, XL - 0.06, WHITE);

  // ---------- front billboard: player with boot ----------
  const BX0 = 0.2, BW = 4.8;
  caja(BX0 - 0.05, BX0 + BW + 0.05, 3.45, 14.35, -0.08, 0, 'liso', 0x24264a);
  pano('frente', BX0, BX0 + BW, 10.8, 14.3, -0.09, 'liso', 0x3e4568);
  pano('frente', BX0, BX0 + BW, 7.2, 10.8, -0.09, 'liso', 0x37365f);
  pano('frente', BX0, BX0 + BW, 3.5, 7.2, -0.09, 'liso', 0x2c2c54);
  function q(l, a, b, c, d, color) {
    const z = -0.1 - l * 0.012;
    const f = (t) => [BX0 + t[0] * BW, t[1], z];
    cuad(f(a), f(b), f(c), f(d), 'liso', color);
  }
  const RED = 0xc62f3c, SKIN = 0xa9755f, SKIN2 = 0x8f5f4e, HAIR = 0x2a2226;
  // arm
  q(0, [0.68, 4.4], [0.95, 3.8], [0.99, 4.6], [0.78, 5.2], SKIN2);
  q(1, [0.86, 4.1], [0.99, 4.2], [0.99, 7.9], [0.9, 7.9], SKIN);
  // neck and head
  q(0, [0.28, 6.2], [0.56, 6.2], [0.5, 7.6], [0.24, 7.5], SKIN2);
  q(1, [0.26, 7.3], [0.5, 7.1], [0.6, 7.5], [0.56, 9.0], SKIN);
  q(1, [0.26, 7.3], [0.56, 9.0], [0.4, 9.4], [0.22, 8.9], SKIN);
  q(1, [0.55, 8.7], [0.55, 7.9], [0.6, 7.95], [0.645, 8.12], SKIN);
  q(2, [0.1, 7.5], [0.23, 7.6], [0.27, 9.2], [0.12, 9.2], HAIR);
  q(2, [0.12, 9.1], [0.52, 8.95], [0.47, 9.9], [0.18, 9.9], HAIR);
  q(3, [0.25, 7.95], [0.31, 7.9], [0.33, 8.45], [0.26, 8.5], SKIN2);
  q(3, [0.48, 8.5], [0.56, 8.52], [0.56, 8.6], [0.48, 8.6], HAIR);
  // shirt
  q(2, [0.1, 3.5], [0.68, 3.5], [0.7, 6.2], [0.28, 6.5], RED);
  q(2, [0, 3.5], [0.3, 3.5], [0.3, 6.5], [0.02, 5.0], RED);
  q(2, [0.6, 6.27], [0.72, 6.2], [0.88, 5.1], [0.66, 4.7], 0xb52a38);
  q(3, [0.66, 4.7], [0.88, 5.1], [0.9, 4.9], [0.68, 4.48], WHITE);
  q(3, [0, 3.5], [0.13, 3.5], [0.1, 3.8], [0, 4.05], 0xc9cbd6);
  for (let i = 0; i < 3; i++) {
    const s = i * 0.07;
    q(3, [0.06 + s, 4.2], [0.095 + s, 4.15], [0.175 + s, 5.6 + i * 0.22], [0.14 + s, 5.55 + i * 0.22], WHITE);
  }
  logo('frente', BX0 + 0.45 * BW, 0.5, 4.75, 0.6, -0.14, WHITE);
  // boot and hand
  q(1, [0.72, 8.2], [0.86, 8.0], [0.95, 10.2], [0.76, 10.4], 0xe0483f);
  q(2, [0.85, 8.1], [0.97, 8.5], [0.99, 10.3], [0.92, 10.3], 0xd9d5dc);
  q(3, [0.8, 8.6], [0.84, 8.5], [0.89, 9.8], [0.86, 9.9], 0x4a2030);
  q(3, [0.86, 7.7], [0.995, 7.7], [0.995, 8.5], [0.88, 8.35], SKIN);

  // ---------- left side: GOLES poster ----------
  const PZ0 = 0.5, PZ1 = 9.0, PY0 = 3.95, PY1 = 10.6;
  caja(XL - 0.05, XL, PY0 - 0.05, PY1 + 0.05, PZ0 - 0.05, PZ1 + 0.05, 'liso', 0x7c2c3c);
  const reds = [0x74303f, 0x8e303e, 0xa8323f, 0xbd3540, 0xc83a43, 0xc24148, 0xb0484e];
  const inks = [0xf4eeee, 0xf4eeee, 0xf0e4e4, 0xecd9da, 0xe6c8ca, 0xdcaeb1, 0xcb8589];
  const RH = (PY1 - PY0) / 7;
  for (let i = 0; i < 7; i++) {
    aviso('izq', PZ0, PZ1, PY0 + i * RH, PY0 + (i + 1) * RH, XL - 0.065, 'G O L E S', { fondo: reds[i], tinta: inks[i] });
  }
  // service doors on the left side
  for (const [a, b] of [[8.3, 10.4], [11.4, 12.9]]) {
    caja(XL - 0.05, XL, 0, 2.6, a - 0.08, b + 0.08, 'metal', 0x34363a);
    pano('izq', a, b, 0.03, 2.5, XL - 0.06, 'metal', 0x454b52);
    pano('izq', (a + b) / 2 - 0.02, (a + b) / 2 + 0.02, 0.03, 2.5, XL - 0.07, 'metal', 0x1f2225);
  }

  // ---------- projecting curtain-wall box ----------
  caja(GX, XR, GY0, GY1, GZ, 0, 'vidrio', GLASS);
  // soffit and lower edge
  cuad([GX, GY0 - 0.12, GZ], [XR, GY0 - 0.12, GZ], [XR, GY0 - 0.12, 0.4], [GX, GY0 - 0.12, 0.4], 'liso', 0xb9b6ae);
  caja(GX - 0.05, XR + 0.05, GY0 - 0.12, GY0 + 0.05, GZ - 0.08, 0, 'metal', FRAME);

  const cols = [GX, 6.45, 7.85, 9.25, 10.65, 12.05, XR];
  const NR = 6, rh = (GY1 - GY0) / NR;
  for (let j = 0; j < NR; j++) {
    const y0 = GY0 + j * rh, y1 = y0 + rh;
    for (let i = 0; i < cols.length - 1; i++) {
      const tone = (i + j) % 3 === 0 ? 0x84939b : ((i * 2 + j) % 3 === 0 ? 0x6b7b85 : GLASS);
      ventana('frente', cols[i], cols[i + 1], y0, y1, GZ - 0.01, { vidrio: tone, marco: FRAME, grosor: 0.035, saliente: 0.05 });
    }
    // pale slab edges seen at each storey
    if (j % 2 === 0) {
      pano('frente', GX + 0.05, XR - 0.03, y0 + 0.05, y0 + 0.42, GZ - 0.03, 'liso', PALE);
      pano('izq', GZ + 0.05, -0.02, y0 + 0.05, y0 + 0.42, GX - 0.015, 'liso', PALE);
    }
    // transoms, wrapping the corner
    if (j > 0) caja(GX - 0.05, XR + 0.04, y0 - 0.035, y0 + 0.035, GZ - 0.09, 0, 'metal', FRAME);
  }
  for (let i = 0; i < cols.length; i++) {
    const c = Math.min(cols[i], XR - 0.01);
    caja(c - 0.04, c + 0.04, GY0, GY1, GZ - 0.11, GZ, 'metal', FRAME);
  }
  caja(GX - 0.05, XR + 0.05, GY1 - 0.08, GY1 + 0.15, GZ - 0.1, 0.05, 'metal', 0x53585b);

  // light-frame decoration: ladder with small plates
  const LZ = GZ - 0.14;
  for (const x of [7.1, 8.0, 8.9]) {
    caja(x - 0.012, x + 0.012, GY0 + 0.05, GY1 - 0.1, LZ, GZ - 0.05, 'metal', 0x3a2f2f);
  }
  for (let k = 0; k < 12; k++) {
    const y = GY0 + 0.25 + k * 0.8;
    caja(7.1, 8.9, y - 0.015, y + 0.015, LZ, GZ - 0.05, 'metal', 0x2b2627);
    for (const x of [7.1, 8.0, 8.9]) {
      pano('frente', x - 0.09, x + 0.09, y - 0.12, y + 0.12, LZ - 0.01, 'liso', 0xa99a9b);
    }
  }
  // narrow ladder beside the corner
  for (const x of [5.55, 6.3]) {
    caja(x - 0.012, x + 0.012, GY0 + 0.05, GY1 - 0.1, LZ, GZ - 0.05, 'metal', 0x5a3f3a);
  }
  for (let k = 0; k < 11; k++) {
    const y = GY0 + 0.6 + k * 0.85;
    caja(5.55, 6.3, y - 0.015, y + 0.015, LZ, GZ - 0.05, 'metal', 0x2b2627);
  }

  // ---------- recessed shopfront at the right ----------
  caja(SX - 0.04, SX + 0.06, 0, 3.58, -0.04, 0.42, 'metal', FRAME);
  caja(XR - 0.08, XR, 0, 3.58, 0, 0.42, 'metal', FRAME);
  caja(SX, XR, 0, 0.12, 0.2, 0.42, 'metal', 0x2a2c2e);
  ventana('frente', SX + 0.06, XR - 0.08, 0.12, 2.8, 0.38, { vidrio: 0x56524d, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: 2 });
  caja(SX, XR, 2.8, 2.92, 0.2, 0.42, 'metal', FRAME);
  pano('frente', SX + 0.06, XR - 0.08, 2.92, 3.58, 0.38, 'liso', 0x3a2a20);
  for (let x = SX + 0.1; x < XR - 0.14; x += 0.11) {
    caja(x, x + 0.05, 2.92, 3.58, 0.28, 0.39, 'liso', 0xa5774f);
  }

  // ---------- back: a few plain windows and a door ----------
  for (const y of [4.8, 8.4, 11.6]) {
    for (const x of [6.4, 8.4, 10.4]) {
      ventana('fondo', x, x + 1.3, y, y + 1.2, ZB + 0.01, { vidrio: 0x6d7a82, marco: FRAME, nx: 2 });
    }
  }
  pano('fondo', 8.6, 9.7, 0.02, 2.3, ZB + 0.03, 'metal', 0x3c4146);

  // ---------- roof ----------
  techo(XL + 0.1, TX - 0.1, 0.1, ZB - 0.1, TOP + 0.01, 'concreto', 0x8f8f8b);
  techo(TX + 0.05, XR - 0.1, 0.05, ZB - 0.1, GY1 + 0.01, 'concreto', 0x9a9a96);
  // parapet caps, tall volume
  const CAP = 0x77797a;
  caja(XL - 0.04, TX + 0.04, TOP - 0.05, TOP + 0.2, -0.05, 0.14, 'metal', CAP);
  caja(XL - 0.04, TX + 0.04, TOP - 0.05, TOP + 0.2, ZB - 0.14, ZB + 0.04, 'metal', CAP);
  caja(XL - 0.04, XL + 0.14, TOP - 0.05, TOP + 0.2, 0.14, ZB - 0.14, 'metal', CAP);
  caja(TX - 0.14, TX + 0.04, TOP - 0.05, TOP + 0.2, 0.14, ZB - 0.14, 'metal', CAP);
  // parapets, glass wing
  caja(XR - 0.14, XR + 0.04, GY1 - 0.05, GY1 + 0.25, 0.05, ZB, 'metal', CAP);
  caja(TX + 0.04, XR, GY1 - 0.05, GY1 + 0.25, ZB - 0.14, ZB + 0.04, 'metal', CAP);
  // pale rooftop room next to the dark volume
  caja(TX, 8.1, GY1, 14.45, 1.4, 5.6, 'liso', 0xcfd0cb);
  caja(TX + 0.05, 8.25, 14.45, 14.62, 1.25, 5.75, 'liso', 0xe0e0db);
  ventana('frente', 5.7, 7.6, GY1 + 0.3, 14.25, 1.39, { vidrio: 0x74838b, marco: FRAME, nx: 3 });
  // rooftop equipment
  caja(9.2, 10.6, GY1, GY1 + 0.9, 7.2, 8.6, 'metal', 0xa7abab);
  caja(9.2, 10.6, GY1, GY1 + 0.9, 9.2, 10.6, 'metal', 0xa7abab);
  techo(9.4, 10.4, 7.4, 8.4, GY1 + 0.92, 'metal', 0x44484a);
  techo(9.4, 10.4, 9.4, 10.4, GY1 + 0.92, 'metal', 0x44484a);
}
