export const medidas = { ancho: 51.9, fondo: 35.0, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x92969a, GRIS2 = 0x7d8185, OSC = 0x46494c, NEGRO = 0x1c1d1f, MADERA = 0x6e2f22;
  const VID = 0x1d242a, ORO = 0xc79a35, LOSA = 0x515457, TECHO = 0x6d6e6d;
  const X0 = 0.1, XD = 51.8;

  // ---------- MASSING ----------
  // ground floor, main wing
  caja(X0, 7.9, 0, 3.5, 1.0, 16.6, 'concreto', 0x606366);
  caja(7.9, 40.1, 0, 3.5, 1.0, 26.6, 'concreto', 0x606366);
  // upper floor, main wing (core behind the terraces)
  caja(X0, 7.9, 3.5, 7.1, 2.2, 16.6, 'concreto', GRIS);
  caja(7.9, 40.1, 3.5, 7.1, 2.2, 26.6, 'concreto', GRIS);
  // rear annex behind the main wing
  caja(36.8, 40.1, 0, 7.1, 26.6, 34.8, 'concreto', GRIS2);
  // Innovar wing
  caja(40.1, XD, 0, 2.9, 2.0, 34.8, 'concreto', 0x505356);
  caja(40.1, XD, 2.9, 7.1, 1.3, 34.8, 'concreto', 0x55595c);

  // front layer of the upper floor, with real recessed terraces
  const huecos = [[16.3, 22.4], [24.5, 30.7], [32.2, 37.9]];
  let xa = X0;
  for (const [a, b] of huecos) {
    caja(xa, a, 3.5, 7.1, 0.5, 2.2, 'concreto', GRIS);
    caja(a, b, 5.8, 7.1, 0.5, 2.2, 'concreto', GRIS);
    caja(a, b, 5.66, 5.8, 0.53, 2.2, 'liso', MADERA);
    xa = b;
  }
  caja(xa, 38.7, 3.5, 7.1, 0.5, 2.2, 'concreto', GRIS);
  caja(38.7, 40.1, 3.5, 7.6, 1.3, 2.2, 'concreto', GRIS2);

  // parapets
  caja(X0, 38.7, 7.1, 7.6, 0.5, 0.75, 'concreto', GRIS);
  caja(X0, 0.35, 7.1, 7.6, 0.75, 16.6, 'concreto', GRIS);
  caja(0.35, 7.9, 7.1, 7.6, 16.35, 16.6, 'concreto', GRIS);
  caja(7.9, 8.15, 7.1, 7.6, 16.35, 26.6, 'concreto', GRIS);
  caja(8.15, 36.8, 7.1, 7.6, 26.35, 26.6, 'concreto', GRIS);
  caja(36.8, 37.05, 7.1, 7.6, 26.35, 34.8, 'concreto', GRIS);
  caja(37.05, XD, 7.1, 7.6, 34.55, 34.8, 'concreto', GRIS);
  caja(XD - 0.25, XD, 7.1, 7.6, 1.55, 34.55, 'concreto', GRIS);
  caja(40.1, XD, 7.1, 7.6, 1.3, 1.55, 'concreto', 0x55595c);
  caja(40.1, XD, 7.6, 7.66, 1.26, 1.6, 'metal', 0x3a3c3e);
  // roof surfaces
  techo(0.35, 7.9, 0.75, 16.35, 7.13, 'concreto', TECHO);
  techo(7.9, 40.1, 2.2, 26.35, 7.13, 'concreto', TECHO);
  techo(37.05, 40.1, 26.35, 34.55, 7.13, 'concreto', TECHO);
  techo(40.1, XD - 0.25, 1.55, 34.55, 7.13, 'concreto', TECHO);

  // ---------- SET-BACK THIRD STOREY (left) ----------
  caja(0.6, 16.8, 7.1, 9.55, 3.2, 12.5, 'liso', 0x3f4245);
  caja(0.4, 17.0, 9.55, 9.8, 2.95, 12.7, 'metal', 0x2f3133);
  rejilla(0.8, 16.6, 7.85, 9.1, 12, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 3.2, { vidrio: VID, marco: 0x8a8d90, grosor: 0.06 }), { margenX: 0.05, margenY: 0 });
  rejilla(3.6, 12.1, 7.85, 9.1, 6, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, 0.6, { vidrio: VID, marco: 0x55585b });
    ventana('der', a, b, c, d, 16.8, { vidrio: VID, marco: 0x55585b });
  }, { margenX: 0.06, margenY: 0 });
  caja(26, 28.4, 7.1, 8.5, 14, 17, 'concreto', GRIS2);

  // ---------- CANOPY SLAB ----------
  caja(X0, 39.7, 2.9, 3.5, -0.5, 1.0, 'concreto', LOSA);
  caja(X0, 39.72, 3.42, 3.52, -0.55, 1.0, 'metal', 0x37393b);
  caja(38.7, 40.1, 2.9, 3.5, 1.0, 1.3, 'concreto', LOSA);

  // ---------- UPPER FLOOR: LEFT CORNER ----------
  caja(X0, 1.7, 3.5, 7.6, 0.42, 0.5, 'liso', 0x26272a);
  for (let i = 0; i < 9; i++) caja(0.16 + i * 0.175, 0.21 + i * 0.175, 3.5, 7.6, 0.38, 0.42, 'metal', 0x37393c);
  const anillo = (cx, cy, r0, r1, z, col) => {
    for (let i = 0; i < 18; i++) {
      const t = i * Math.PI / 9, u = (i + 1) * Math.PI / 9;
      cuad([cx + r0 * Math.cos(t), cy + r0 * Math.sin(t), z], [cx + r1 * Math.cos(t), cy + r1 * Math.sin(t), z],
        [cx + r1 * Math.cos(u), cy + r1 * Math.sin(u), z], [cx + r0 * Math.cos(u), cy + r0 * Math.sin(u), z], 'metal', col);
    }
  };
  anillo(0.9, 6.0, 0.45, 0.6, 0.36, ORO);
  anillo(0.9, 6.0, 0.14, 0.25, 0.36, ORO);

  // ---------- UPPER FLOOR: LARGE WINDOWS ----------
  for (const [a, b] of [[1.95, 7.0], [8.9, 14.3]]) {
    ventana('frente', a, b, 4.1, 5.25, 0.5, { vidrio: VID, marco: NEGRO, nx: 3, ny: 1 });
    ventana('frente', a, b, 5.25, 5.75, 0.5, { vidrio: VID, marco: NEGRO, nx: 5, ny: 1 });
    ventana('frente', a, b, 3.6, 4.1, 0.5, { vidrio: 0x2a3036, marco: NEGRO, nx: 3, ny: 1 });
    caja(a - 0.05, b + 0.05, 4.06, 4.13, 0.36, 0.5, 'metal', 0x6f7376);
  }

  // ---------- UPPER FLOOR: TERRACES ----------
  const puertas = [
    [[16.8, 19.0], [19.4, 21.8], 0xaaa792],
    [[25.0, 27.4], [27.8, 30.2], 0x7f8480],
    [[32.7, 34.8], [35.2, 37.5], VID]
  ];
  for (const [p, q, v] of puertas) {
    for (const [a, b] of [p, q]) ventana('frente', a, b, 3.55, 5.4, 2.2, { vidrio: v, marco: NEGRO, grosor: 0.1, nx: 2, ny: 1 });
  }
  // lattice on the first terrace's doors
  for (const [a, b] of [[16.95, 17.8], [19.55, 20.5]]) {
    for (let i = 1; i < 5; i++) pano('frente', a + (b - a) * i / 5 - 0.012, a + (b - a) * i / 5 + 0.012, 3.65, 5.3, 2.12, 'liso', 0x5c5748);
    for (let j = 1; j < 8; j++) pano('frente', a, b, 3.65 + j * 0.206 - 0.012, 3.65 + j * 0.206 + 0.012, 2.12, 'liso', 0x5c5748);
  }
  for (const [a, b] of [[24.3, 30.9], [31.4, 38.1]]) {
    baranda('frente', a, b, 3.5, -0.3, { alto: 1.0, color: 0x3a3d40, vidrio: 0x9fb0b0 });
    baranda('izq', -0.3, 0.5, 3.5, a, { alto: 1.0, color: 0x3a3d40, vidrio: 0x9fb0b0 });
    baranda('der', -0.3, 0.5, 3.5, b, { alto: 1.0, color: 0x3a3d40, vidrio: 0x9fb0b0 });
  }

  // projecting black steel frames, one per bay
  for (const [a, b] of [[1.8, 7.15], [8.6, 14.55], [16.05, 22.8], [24.15, 31.0], [31.25, 38.2]]) {
    for (const x of [a, b]) {
      caja(x - 0.05, x + 0.05, 3.5, 7.7, -0.27, -0.17, 'metal', NEGRO);
      caja(x - 0.04, x + 0.04, 7.6, 7.7, -0.17, 0.7, 'metal', NEGRO);
    }
    caja(a - 0.05, b + 0.05, 7.6, 7.7, -0.27, -0.17, 'metal', NEGRO);
  }
  caja(X0, 38.7, 7.6, 7.65, 0.46, 0.79, 'metal', 0x3a3c3e);

  // ---------- GROUND FLOOR SHOPS (wall plane z = 1.0) ----------
  const cortina = (a, b, y1, p, col, linea) => {
    pano('frente', a, b, 0.04, y1, p - 0.03, 'metal', col);
    const n = 13;
    for (let i = 1; i < n; i++) {
      const y = 0.04 + (y1 - 0.04) * i / n;
      pano('frente', a, b, y - 0.018, y + 0.018, p - 0.055, 'metal', linea);
    }
    caja(a - 0.05, a, 0, y1, p - 0.09, p, 'metal', 0x34363a);
    caja(b, b + 0.05, 0, y1, p - 0.09, p, 'metal', 0x34363a);
  };
  for (const [a, b] of [[0.3, 2.5], [2.62, 4.3], [5.3, 7.8], [8.4, 9.1], [9.6, 12.0], [12.12, 14.2]])
    cortina(a, b, 2.55, 1.0, 0x74777a, 0x54575a);
  for (const [a, b] of [[15.75, 17.9], [18.05, 19.3], [19.6, 20.75], [20.95, 23.35], [23.75, 26.1], [26.25, 27.35]])
    cortina(a, b, 2.5, 1.0, 0x2d2f32, 0x191a1c);
  // pilasters
  for (const [a, b, c] of [[4.45, 5.15, 0x4e5154], [7.9, 8.3, 0x5b5e61], [9.2, 9.5, 0x5b5e61], [14.35, 15.65, 0x85898c],
    [19.38, 19.53, 0x85898c], [23.45, 23.68, 0x85898c], [27.43, 27.6, 0x85898c], [30.85, 31.1, 0x85898c], [34.75, 35.0, 0x85898c], [38.7, 39.1, 0x85898c]])
    caja(a, b, 0, 2.9, 0.72, 1.0, 'concreto', c);
  for (let j = 1; j < 5; j++) pano('frente', 14.35, 15.65, j * 0.58 - 0.012, j * 0.58 + 0.012, 0.69, 'liso', 0x55585b);

  // gold and black sign on the slab edge
  caja(2.5, 9.3, 2.93, 3.3, -0.62, -0.5, 'liso', 0x1d1712);
  for (const [a, b] of [[2.9, 3.4], [3.5, 4.0], [4.1, 4.7], [6.7, 7.3], [7.4, 8.0], [8.1, 8.8]])
    pano('frente', a, b, 3.06, 3.17, -0.65, 'metal', ORO);
  caja(5.2, 6.4, 2.85, 3.4, -0.72, -0.5, 'metal', ORO);
  caja(5.45, 6.15, 3.3, 3.62, -0.7, -0.5, 'metal', 0xb58a2c);
  caja(5.0, 6.6, 2.98, 3.2, -0.7, -0.5, 'metal', 0xb58a2c);

  // timber band and shop signs
  caja(15.7, 20.8, 2.55, 2.9, 0.62, 1.0, 'liso', 0x5a3527);
  const letrero = (a, b, y0, y1, t, f, k) => {
    caja(a, b, y0, y1, 0.6, 1.0, 'liso', f);
    aviso('frente', a + 0.03, b - 0.03, y0 + 0.02, y1 - 0.02, 0.57, t, { fondo: f, tinta: k });
  };
  letrero(20.9, 23.2, 2.45, 2.88, 'USATAMA', 0xb9b3a4, 0x3a3733);
  letrero(27.6, 31.0, 2.48, 2.88, 'Choose Easy  EasyBox', 0xdfe5ee, 0x1f3f86);
  letrero(31.1, 34.8, 2.42, 2.88, 'OPTICA NOVEL', 0x2a1c3c, 0xf2f0f2);
  letrero(35.0, 38.68, 2.42, 2.88, 'Cartel  ARTE Y PAPELERIA', 0xe6dfd2, 0xa3201f);

  // glazed shopfronts
  ventana('frente', 27.7, 28.8, 0.05, 2.45, 1.0, { vidrio: VID, marco: NEGRO, nx: 1, ny: 1 });
  ventana('frente', 28.95, 30.8, 0.05, 2.45, 1.0, { vidrio: 0x55605f, marco: NEGRO });
  aviso('frente', 29.1, 30.65, 1.75, 2.35, 0.9, 'ENVIOS', { fondo: 0xd9d9d6, tinta: 0x1d1d1f });
  aviso('frente', 29.1, 30.65, 1.35, 1.72, 0.9, 'Internacionales', { fondo: 0xd9d9d6, tinta: 0xa3201f });
  pano('frente', 29.1, 30.65, 0.3, 1.3, 0.9, 'liso', 0xa58d76);
  pano('frente', 29.25, 29.75, 0.7, 1.2, 0.87, 'liso', 0xe6e6e4);
  ventana('frente', 31.2, 33.4, 0.5, 2.4, 1.0, { vidrio: 0x5d6a70, marco: 0x9a9da0, nx: 3, ny: 2 });
  caja(31.2, 33.4, 0, 0.5, 0.92, 1.0, 'liso', 0x36383a);
  ventana('frente', 33.5, 34.7, 0.05, 2.4, 1.0, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  pano('frente', 32.25, 32.6, 0.75, 2.3, 0.88, 'liso', 0xe4e6e8);
  pano('frente', 33.5, 33.75, 0.6, 2.35, 0.88, 'liso', 0x20233a);
  ventana('frente', 35.1, 36.5, 0.05, 2.4, 1.0, { vidrio: 0x59605f, marco: NEGRO, nx: 1, ny: 2 });
  ventana('frente', 36.55, 38.6, 0.05, 2.4, 1.0, { vidrio: VID, marco: 0x8d9092, nx: 2, ny: 1 });
  // yellow banner beside the shutters
  cuad([26.65, 2.6, 0.75], [27.15, 2.5, 0.75], [27.4, 0.85, 0.75], [26.85, 0.95, 0.75], 'liso', 0xe09a22);
  cuad([26.87, 2.2, 0.72], [27.02, 2.2, 0.72], [27.2, 1.2, 0.72], [27.05, 1.2, 0.72], 'liso', 0xb52a22);
  caja(26.6, 27.2, 2.5, 2.9, 0.73, 1.0, 'metal', 0x34363a);

  // ---------- INNOVAR: CLADDING ----------
  const cols = [0x6f7377, 0x303235, 0x85898c, 0x5d6165, 0x74787b, 0x3a3d40, 0xe2e4e4, 0x65696d, 0x8b8f92, 0x2c2e31, 0x71757a];
  const filas = 8, y0 = 3.35, dy = (7.6 - y0) / filas;
  const VX0 = 47.95, VX1 = 50.75, VY1 = 6.05;
  for (let j = 0; j < filas; j++) {
    const ya = y0 + j * dy, yb = ya + dy;
    const off = ((j * 5) % 4) * 0.3;
    for (let i = -1; i < 11; i++) {
      const a = Math.max(40.1, 40.1 + off + i * 1.2), b = Math.min(XD, 40.1 + off + (i + 1) * 1.2);
      if (b - a < 0.06) continue;
      const c = cols[((i + 2) * 7 + j * 4 + ((i + 2) * j) % 5) % cols.length];
      const pon = (m, n) => { if (n - m > 0.06) pano('frente', m + 0.012, n - 0.012, ya + 0.012, yb - 0.012, 1.27, 'liso', c); };
      if (ya < VY1 - 0.1 && b > VX0 && a < VX1) {
        pon(a, Math.min(b, VX0));
        pon(Math.max(a, VX1), b);
      } else pon(a, b);
    }
    // oblique return linking both facades
    const c1 = cols[(j * 3 + 2) % cols.length], c2 = j % 3 === 1 ? 0xd9dbdb : 0x85898c;
    cuad([38.7, ya, 0.5], [39.1, ya, 0.9], [39.1, yb, 0.9], [38.7, yb, 0.5], 'liso', c2);
    cuad([39.1, ya, 0.9], [39.5, ya, 1.3], [39.5, yb, 1.3], [39.1, yb, 0.9], 'liso', c1);
    pano('frente', 39.5, 40.1, ya + 0.012, yb - 0.012, 1.27, 'liso', cols[(j * 5 + 4) % cols.length]);
  }
  cuad([38.7, 7.6, 0.5], [39.1, 7.6, 0.9], [39.5, 7.6, 1.3], [38.7, 7.6, 1.3], 'concreto', GRIS2);
  caja(40.1, XD, 2.88, 3.35, 1.2, 1.3, 'liso', 0x5b5f62);

  // black box window
  caja(VX0, VX0 + 0.35, 3.4, VY1, 0.95, 1.3, 'metal', 0x202124);
  caja(VX1 - 0.4, VX1, 3.4, VY1, 0.95, 1.3, 'metal', 0x202124);
  caja(VX0 + 0.35, VX1 - 0.4, VY1 - 0.4, VY1, 0.95, 1.3, 'metal', 0x202124);
  caja(VX0 + 0.35, VX1 - 0.4, 3.4, 3.55, 0.95, 1.3, 'metal', 0x202124);
  ventana('frente', VX0 + 0.35, VX1 - 0.4, 3.55, VY1 - 0.4, 1.3, { vidrio: 0x39434a, marco: NEGRO, nx: 2, ny: 1 });
  aviso('frente', 48.9, 49.45, 4.75, 5.15, 1.18, 'SE ARRIENDA', { fondo: 0xe6cf2e, tinta: 0x8a2320 });

  // logo and lettering
  caja(42.35, 43.4, 3.95, 5.0, 1.12, 1.27, 'liso', 0xb8202c);
  cuad([42.5, 4.05, 1.09], [42.68, 4.05, 1.09], [43.12, 4.78, 1.09], [42.9, 4.78, 1.09], 'liso', 0xf0eeee);
  cuad([42.9, 4.78, 1.09], [43.28, 4.78, 1.09], [43.28, 4.62, 1.09], [42.8, 4.62, 1.09], 'liso', 0xf0eeee);
  cuad([43.1, 4.62, 1.09], [43.28, 4.62, 1.09], [43.28, 4.05, 1.09], [43.1, 4.05, 1.09], 'liso', 0xf0eeee);
  pano('frente', 42.78, 43.02, 4.12, 4.34, 1.08, 'liso', 0xf0eeee);
  caja(43.5, 46.4, 3.95, 5.0, 1.2, 1.27, 'liso', 0x7c8083);
  aviso('frente', 43.52, 46.38, 4.3, 4.98, 1.17, 'INNOVAR', { fondo: 0x7c8083, tinta: 0x17181a });
  aviso('frente', 43.52, 46.38, 3.97, 4.29, 1.17, 'CENTRO COMERCIAL', { fondo: 0x7c8083, tinta: 0xb8202c });

  // ---------- INNOVAR: GROUND FLOOR ----------
  for (const [a, b] of [[39.45, 39.75], [42.35, 42.95], [47.1, 48.05], [50.95, XD]])
    caja(a, b, 0, 2.9, a < 40 ? 0.72 : 1.3, a < 40 ? 1.0 : 2.0, 'concreto', 0x74787b);
  caja(39.75, 42.35, 2.45, 2.9, 1.1, 2.0, 'liso', 0x85898c);
  aviso('frente', 40.3, 41.9, 2.5, 2.84, 1.07, '72-62', { fondo: 0x85898c, tinta: 0x2b2d2f });
  // mall entrance with golden door leaves
  pano('frente', 40.12, 42.35, 0, 2.45, 1.97, 'liso', 0x3a211a);
  ventana('frente', 40.7, 41.8, 0.03, 2.35, 1.96, { vidrio: 0x2b211d, marco: 0x9a7a3a, nx: 2, ny: 1 });
  caja(40.12, 40.22, 0, 2.45, 1.0, 2.0, 'metal', 0xb08c45);
  caja(42.25, 42.35, 0, 2.45, 1.2, 2.0, 'metal', 0xb08c45);
  ventana('frente', 39.77, 40.08, 0.05, 2.4, 1.0, { vidrio: 0x6b5a35, marco: 0xb08c45 });
  // shutter
  caja(42.95, 47.1, 2.6, 2.9, 1.4, 2.0, 'liso', 0x3c3f42);
  cortina(43.05, 47.0, 2.6, 2.0, 0x36393c, 0x1f2123);
  // cafe with red awning
  pano('frente', 48.05, 50.95, 0, 2.9, 1.97, 'liso', 0x3b2420);
  ventana('frente', 48.2, 49.4, 0.05, 2.4, 1.96, { vidrio: 0x2a2320, marco: 0x5a2a20, nx: 2, ny: 1 });
  ventana('frente', 49.5, 50.8, 0.8, 2.4, 1.96, { vidrio: 0x4a3c30, marco: 0x5a2a20, nx: 2, ny: 1 });
  caja(49.5, 50.8, 0, 0.8, 1.75, 1.97, 'liso', 0x8a6a45);
  cuad([47.85, 3.0, 1.2], [51.2, 3.0, 1.2], [51.2, 2.5, 0.2], [47.85, 2.5, 0.2], 'liso', 0x9c2f38);
  cuad([47.85, 2.5, 0.2], [51.2, 2.5, 0.2], [51.2, 2.28, 0.2], [47.85, 2.28, 0.2], 'liso', 0x87242d);

  // ---------- VAULTED SKYLIGHT OVER THE ARCADE ----------
  const vx = 42.3, vr = 2.1, vz0 = 5.5, vz1 = 30;
  caja(vx - vr, vx + vr, 7.1, 7.75, vz0, vz1, 'concreto', GRIS2);
  const N = 12;
  const pt = i => [vx - vr * Math.cos(Math.PI * i / N), 7.75 + 1.3 * Math.sin(Math.PI * i / N)];
  for (let i = 0; i < N; i++) {
    const [ax, ay] = pt(i), [bx, by] = pt(i + 1);
    cuad([ax, ay, vz0], [bx, by, vz0], [bx, by, vz1], [ax, ay, vz1], 'liso', 0xb9beb9);
  }
  for (const z of [vz0, vz1]) for (let i = 1; i < N - 1; i++) {
    const [ax, ay] = pt(i), [bx, by] = pt(i + 1);
    cuad([ax, 7.75, z], [bx, 7.75, z], [bx, by, z], [ax, ay, z], 'liso', 0x9ba19e);
  }

  // ---------- LEFT SIDE ----------
  caja(X0 - 0.05, X0, 2.9, 3.5, 1.0, 16.6, 'concreto', LOSA);
  rejilla(2.4, 16.2, 3.9, 5.7, 4, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, X0, { vidrio: VID, marco: NEGRO, nx: 3, ny: 2 }), { margenX: 0.4, margenY: 0 });
  rejilla(1.4, 16.2, 0.05, 2.55, 5, 1, (a, b, c, d) => {
    pano('izq', a, b, c, d, X0 - 0.03, 'metal', 0x74777a);
    for (let i = 1; i < 10; i++) pano('izq', a, b, c + i * 0.25 - 0.018, c + i * 0.25 + 0.018, X0 - 0.05, 'metal', 0x54575a);
  }, { margenX: 0.2, margenY: 0 });
  rejilla(17, 26.2, 4.2, 5.7, 3, 1, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 7.9, { vidrio: VID, marco: OSC, nx: 2 }), { margenX: 0.6, margenY: 0 });

  // ---------- BACK ----------
  const fondo = (a0, a1, n, p) => {
    rejilla(a0, a1, 4.2, 5.8, n, 1, (a, b, c, d) =>
      ventana('fondo', a, b, c, d, p, { vidrio: VID, marco: OSC, nx: 2 }), { margenX: 0.7, margenY: 0 });
    rejilla(a0, a1, 1.0, 2.4, n, 1, (a, b, c, d, i) => {
      if (i % 3 === 1) pano('fondo', a, b, 0.03, 2.4, p + 0.03, 'metal', 0x5b5e61);
      else ventana('fondo', a, b, c, d, p, { vidrio: VID, marco: OSC, nx: 2 });
    }, { margenX: 0.7, margenY: 0 });
  };
  fondo(0.4, 7.6, 2, 16.6);
  fondo(8.4, 36.4, 8, 26.6);
  fondo(37.2, 51.4, 4, 34.8);
}
