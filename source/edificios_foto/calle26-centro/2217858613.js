export const medidas = { ancho: 14.9, fondo: 14.7, alto: 19 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa85f43, BRICKD = 0x7d4433, STONE = 0xb5a67c, BEIGE = 0xb3a28a,
        WHITE = 0xdcdddb, GLASS = 0x99a3a6, DARK = 0x2b2f31, FRAME = 0x55534e,
        RED = 0x9e2430, PIER = 0xb09c7c, BLUE = 0x2456a5;

  // The front is slightly oblique: it follows the lot line
  const fz = x => 0.8 - (x - 0.2) * 0.8 / 14.3;
  const P = (x, y, d) => [x, y, fz(x) + d];
  const obox = (x0, x1, y0, y1, d0, d1, m, c) => {
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y1,d0), P(x0,y1,d0), m, c);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), m, c);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), m, c);
    cuad(P(x0,y0,d0), P(x0,y0,d1), P(x0,y1,d1), P(x0,y1,d0), m, c);
    cuad(P(x1,y0,d0), P(x1,y0,d1), P(x1,y1,d1), P(x1,y1,d0), m, c);
  };
  const quad = (x0, x1, y0, y1, d, m, c) =>
    cuad(P(x0,y0,d), P(x1,y0,d), P(x1,y1,d), P(x0,y1,d), m, c);
  // Window on the oblique front; hs = heights (0..1) of the horizontal bars
  const win = (x0, x1, y0, y1, d, nx, hs, glass, frame) => {
    quad(x0, x1, y0, y1, d - 0.015, 'vidrio', glass);
    const g = 0.06, f = d - 0.07;
    obox(x0, x1, y0, y0 + g, f, d, 'metal', frame);
    obox(x0, x1, y1 - g, y1, f, d, 'metal', frame);
    obox(x0, x0 + g, y0, y1, f, d, 'metal', frame);
    obox(x1 - g, x1, y0, y1, f, d, 'metal', frame);
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      obox(x - 0.022, x + 0.022, y0, y1, d - 0.05, d, 'metal', frame);
    }
    for (const h of hs) {
      const y = y0 + (y1 - y0) * h;
      obox(x0, x1, y - 0.022, y + 0.022, d - 0.05, d, 'metal', frame);
    }
  };

  // ---------- GROUND FLOOR (set back under the overhang) ----------
  caja(1.1, 14.5, 0, 3, 1.5, 10, 'liso', WHITE);
  caja(1.1, 11.5, 0, 3, 10, 14.6, 'liso', WHITE);
  caja(1.0, 1.2, 0, 3, 1.5, 14.6, 'ladrillo', PIER);
  obox(1.0, 14.5, 0, 3, 0.7, 1.6, 'ladrillo', PIER);

  // ---------- UPPER VOLUMES ----------
  caja(0.8, 14.5, 3, 11.5, 0.9, 10, 'liso', WHITE);
  caja(0.8, 11.5, 3, 11.5, 10, 14.6, 'liso', WHITE);
  obox(0.6, 1.8, 3, 11.5, 0, 1.1, 'concreto', 0x8f8465);
  caja(0.6, 1.0, 3, 11.5, 1.5, 4.5, 'concreto', 0x8f8465);
  obox(1.8, 9.35, 3, 11.5, 0, 1.1, 'ladrillo', BRICK);
  obox(9.35, 14.5, 3, 11.5, 0.08, 1.1, 'ladrillo', BEIGE);
  // side brick wing, projecting beyond the stone corner
  caja(0.15, 0.9, 3, 11.65, 4.5, 14.6, 'ladrillo', BRICK);
  caja(0.1, 0.95, 11.65, 11.75, 4.45, 14.62, 'concreto', 0x735044);

  // stone cladding
  const tones = [0xb5a67c, 0xa99a72, 0xc0b186, 0x9c9070, 0xb8a672, 0x8e8568];
  const rows = 14, rh = 8.5 / rows;
  for (let r = 0; r < rows; r++) {
    const y0 = 3 + r * rh + 0.012, y1 = 3 + (r + 1) * rh - 0.012;
    const za = fz(0.6), w = (4.34 - za) / 4;
    for (let k = 0; k < 4; k++) {
      pano('izq', za + k * w + 0.01, za + (k + 1) * w - 0.01, y0, y1, 0.585, 'concreto',
        tones[(r * 5 + k * 7 + r * k) % 6]);
    }
    const c = r % 2 ? 1.0 : 1.35;
    quad(0.6, c - 0.01, y0, y1, -0.015, 'concreto', tones[(r * 7 + 2) % 6]);
    quad(c + 0.01, 1.79, y0, y1, -0.015, 'concreto', tones[(r * 3 + 4) % 6]);
  }
  // downpipe and cable
  caja(0.48, 0.6, 3, 11.6, 4.36, 4.48, 'metal', 0xd5d5d0);
  caja(0.55, 0.6, 4.1, 4.15, 0.8, 4.4, 'liso', 0x202020);
  obox(0.6, 1.8, 4.1, 4.15, -0.04, 0, 'liso', 0x202020);
  obox(1.8, 9.35, 3.72, 3.75, -0.03, 0, 'liso', 0x2a2422);
  // street plate
  caja(0.9, 1.6, 3.45, 3.85, fz(1.6) - 0.04, fz(1.6) + 0.1, 'metal', 0x1f5a48);
  aviso('frente', 0.9, 1.6, 3.45, 3.85, fz(1.6) - 0.05, 'CALLE 26', {fondo: 0x1f5a48, tinta: 0xffffff});

  // ---------- FRONT WINDOWS ----------
  const sills = [4.0, 6.65, 9.3], H = 1.65;
  for (let f = 0; f < 3; f++) {
    const y = sills[f];
    const white = f === 1;
    win(1.86, 5.0, y, y + H, 0, white ? 3 : 4, white ? [0.2, 0.8] : [0.25, 0.8],
      white ? 0xb4bfc0 : GLASS, white ? 0xe6e6e2 : FRAME);
    win(6.3, 9.05, y, y + H, 0, 4, [0.25, 0.8], GLASS, FRAME);
    obox(1.82, 5.08, y - 0.12, y, -0.1, 0, 'ladrillo', BRICKD);
    obox(6.22, 9.13, y - 0.12, y, -0.1, 0, 'ladrillo', BRICKD);
    obox(1.82, 5.08, y + H, y + H + 0.08, -0.04, 0, 'ladrillo', BRICKD);
    obox(6.22, 9.13, y + H, y + H + 0.08, -0.04, 0, 'ladrillo', BRICKD);
    // ribbon window
    win(9.55, 14.28, y, y + H, 0.08, 8, [0.3, 0.8], GLASS, FRAME);
    obox(9.55, 14.28, y - 0.12, y, -0.06, 0.08, 'ladrillo', BRICKD);
    obox(9.55, 14.28, y + H, y + H + 0.1, -0.03, 0.08, 'ladrillo', BRICKD);
    // horizontal courses in the light brick spandrels
    for (let k = 0; k < 5; k++) {
      const yy = y - 0.76 + k * 0.13;
      obox(9.55, 14.28, yy, yy + 0.035, 0.05, 0.08, 'ladrillo', 0x8a7b67);
    }
  }
  // brick frame of the ribbon section
  obox(9.35, 9.55, 3, 11.5, -0.06, 0.1, 'ladrillo', 0x8f4c37);
  obox(14.28, 14.5, 3, 11.5, 0, 0.1, 'ladrillo', 0x8f4c37);
  obox(9.55, 14.28, 3, 3.2, 0, 0.1, 'ladrillo', BRICKD);
  obox(9.55, 14.28, 11.05, 11.5, 0, 0.1, 'ladrillo', BRICK);
  // open casements on the top floor
  for (const x of [9.65, 11.32, 12.5]) {
    const a = P(x, 9.8, 0.03), b = [x + 0.32, 9.8, fz(x) - 0.48];
    cuad(a, b, [b[0], 10.88, b[2]], [a[0], 10.88, a[2]], 'vidrio', 0xa8b0b0);
    cuad(a, b, [b[0], 9.85, b[2]], [a[0], 9.85, a[2]], 'metal', FRAME);
    cuad([a[0], 10.84, a[2]], [b[0], 10.84, b[2]], [b[0], 10.89, b[2]], [a[0], 10.89, a[2]], 'metal', FRAME);
  }

  // ---------- LEFT SIDE WINDOWS ----------
  for (let f = 0; f < 3; f++) {
    const y = sills[f];
    const big = [[5.85, 8.55], [10.7, 13.4]];
    for (const [a, b] of big) {
      ventana('izq', a, b, y, y + H, 0.15, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 3, grosor: 0.06});
      caja(0.05, 0.2, y - 0.12, y, a - 0.08, b + 0.08, 'ladrillo', BRICKD);
    }
    ventana('izq', 4.8, 5.55, y + 0.95, y + H, 0.15, {vidrio: 0x7d898c, marco: FRAME, nx: 1, ny: 1});
    ventana('izq', 9.35, 10.1, y + 0.95, y + H, 0.15, {vidrio: 0x7d898c, marco: FRAME, nx: 1, ny: 1});
  }

  // ---------- FRONT SHOPFRONTS ----------
  const G = 0.7;
  win(1.75, 3.4, 0.1, 2.45, G, 2, [0.35], 0x30383b, 0x3a2a24);
  win(3.6, 4.95, 0.75, 2.4, G, 4, [0.33, 0.66], 0x59686b, 0x2d2d2d);
  obox(3.55, 5.0, 0.65, 0.75, G - 0.08, G, 'concreto', 0x6d6860);
  quad(5.0, 5.8, 0.1, 2.4, G - 0.012, 'liso', 0x9a9790);
  quad(3.5, 5.0, 0.1, 0.62, G - 0.012, 'liso', 0x7f7c78);
  win(5.9, 7.05, 0.05, 2.45, G, 2, [0.82], 0x23292b, 0x1e1e1e);
  win(7.25, 8.45, 0.8, 2.4, G, 3, [0.33, 0.66], 0x59686b, 0x4a2a28);
  quad(7.2, 8.5, 0.1, 0.72, G - 0.012, 'liso', 0x8b8783);
  // graffiti strokes
  const strokes = [[5.1,0.4,5.35,2.1],[5.35,2.1,5.65,0.5],[3.7,0.2,4.3,0.55],[4.3,0.55,4.9,0.2],[7.4,0.2,7.9,0.6],[7.9,0.6,8.4,0.25],[1.15,1.2,1.5,1.9],[1.2,1.8,1.6,1.1]];
  for (const [a, b, c, d] of strokes) {
    cuad(P(a, b, G - 0.022), P(a + 0.09, b, G - 0.022), P(c + 0.09, d, G - 0.022), P(c, d, G - 0.022), 'liso', 0x26262b);
  }
  quad(8.65, 9.15, 0.9, 2.1, G - 0.012, 'liso', 0x91a37f);
  // food shop with cream shutter
  win(9.4, 11.45, 0.1, 2.3, G, 2, [0.35], 0x4d4a42, 0x8a7a60);
  obox(9.35, 11.5, 2.25, 2.95, G - 0.22, G, 'metal', 0xc9c1a6);
  obox(11.55, 12.1, 0, 3, G - 0.05, G, 'ladrillo', 0x9b5b42);
  // red shop
  quad(12.15, 14.05, 0.05, 2.4, G - 0.01, 'liso', 0xa33a3c);
  win(12.25, 13.15, 0.95, 2.3, G - 0.02, 1, [], 0x6b7678, 0xd8d8d4);
  win(13.25, 13.98, 0.05, 2.3, G - 0.02, 1, [0.4], 0x59656a, 0xd8d8d4);

  const letrero = (a, b, y0, y1, t, fondo, tinta) => {
    const p = fz(b) + 0.32;
    caja(a, b, y0, y1, p, fz(a) + 0.85, 'liso', fondo);
    aviso('frente', a, b, y0, y1, p - 0.015, t, {fondo, tinta});
  };
  letrero(1.0, 3.0, 2.45, 2.98, 'JOHNNIE WALKER', RED, 0xe8d6c8);
  letrero(3.0, 6.7, 2.45, 2.98, 'LICORES PUNTO 26', RED, 0xf0e4dc);
  letrero(6.7, 8.6, 2.45, 2.98, 'JOHNNIE WALKER', RED, 0xe8d6c8);
  letrero(12.1, 13.2, 2.42, 2.98, 'TODO', 0xa8232c, 0xffffff);
  letrero(13.2, 14.1, 2.42, 2.98, 'RECARGAS', 0x27408c, 0xffffff);

  // ---------- LEFT SIDE GROUND FLOOR ----------
  ventana('izq', 2.0, 3.3, 0.05, 2.4, 1.0, {vidrio: 0x23292b, marco: 0x4a2f25, nx: 2, ny: 1});
  pano('izq', 3.4, 6.9, 0.08, 2.45, 0.985, 'liso', 0xa19c90);
  ventana('izq', 4.0, 5.0, 0.7, 2.4, 0.98, {vidrio: 0x59686b, marco: 0x2d2d2d, nx: 2, ny: 3});
  ventana('izq', 5.6, 6.3, 0.7, 2.4, 0.98, {vidrio: 0x59686b, marco: 0x2d2d2d, nx: 1, ny: 3});
  for (const [z0, y0, z1, y1] of [[3.45,0.4,3.8,2.1],[3.8,2.1,3.9,0.5],[5.1,0.5,5.4,2.2],[6.4,2.1,6.75,0.4],[4.1,0.2,4.9,0.55]]) {
    cuad([0.97, y0, z0], [0.97, y0, z0 + 0.09], [0.97, y1, z1 + 0.09], [0.97, y1, z1], 'liso', 0x26262b);
  }
  ventana('izq', 7.2, 9.0, 0.05, 2.75, 1.0, {vidrio: 0x2a2e2f, marco: 0x181818, nx: 6, ny: 3});
  pano('izq', 9.5, 10.1, 1.0, 2.2, 0.985, 'liso', 0xd9dcde);
  pano('izq', 10.4, 12.6, 0.05, 2.5, 0.985, 'liso', BLUE);
  ventana('izq', 10.65, 12.35, 0.05, 2.35, 0.98, {vidrio: 0x26343f, marco: 0x1d3f80, nx: 2, ny: 1});
  ventana('izq', 13.1, 14.3, 0.05, 2.6, 1.0, {vidrio: 0x232627, marco: 0x1c1c1c, nx: 3, ny: 1});
  // side signs
  caja(0.68, 1.1, 2.45, 2.98, 1.55, 6.9, 'liso', RED);
  aviso('izq', 1.55, 3.1, 2.45, 2.98, 0.665, 'JOHNNIE WALKER', {fondo: RED, tinta: 0xe8d6c8});
  aviso('izq', 3.1, 6.9, 2.45, 2.98, 0.665, 'LICORES PUNTO 26', {fondo: RED, tinta: 0xf0e4dc});
  caja(0.75, 1.1, 2.5, 2.95, 10.4, 12.6, 'liso', BLUE);
  aviso('izq', 10.4, 12.6, 2.5, 2.95, 0.735, 'DROGUERIA', {fondo: BLUE, tinta: 0xffffff});
  caja(0.06, 0.2, 3.05, 3.86, 10.7, 14.4, 'liso', 0xd5e2e6);
  aviso('izq', 11.5, 14.4, 3.05, 3.86, 0.045, 'DROGUERIA', {fondo: 0xd5e2e6, tinta: 0x1c5fa0});
  pano('izq', 10.7, 11.5, 3.05, 3.86, 0.045, 'liso', 0x1c5fa0);
  pano('izq', 10.95, 11.25, 3.2, 3.7, 0.035, 'liso', 0x55a852);

  // ---------- BACK AND PARTY WALL ----------
  for (let f = 0; f < 3; f++) {
    const y = sills[f];
    ventana('fondo', 2.2, 4.4, y, y + 1.5, 14.6, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
    ventana('fondo', 7.2, 9.4, y, y + 1.5, 14.6, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 2});
    ventana('fondo', 5.4, 6.1, y + 0.8, y + 1.5, 14.6, {vidrio: 0x7d898c, marco: FRAME, nx: 1, ny: 1});
  }
  for (const z of [4.4, 5.2, 6.0]) {
    cuad([14.515, 10.3, z], [14.515, 10.3, z + 0.28], [14.515, 10.58, z + 0.14], [14.515, 10.58, z + 0.14], 'liso', 0x4a4a48);
  }
  caja(14.5, 14.53, 3, 11.8, 1.5, 1.53, 'liso', 0x3a3a3a);

  // ---------- PARAPETS AND ROOF ----------
  techo(0.8, 14.4, 0.95, 10, 11.52, 'concreto', 0x85807a);
  techo(0.8, 11.4, 10, 14.55, 11.52, 'concreto', 0x85807a);
  obox(0.52, 14.5, 11.42, 11.56, -0.09, 0.3, 'ladrillo', BRICKD);
  caja(0.5, 0.95, 11.42, 11.56, 0.8, 4.5, 'ladrillo', BRICKD);
  obox(0.65, 14.5, 11.5, 12.4, 0.03, 0.3, 'ladrillo', 0x9a563e);
  caja(0.65, 0.9, 11.5, 12.4, 0.95, 14.6, 'ladrillo', 0x9a563e);
  caja(14.25, 14.5, 11.5, 12.4, 0.25, 5, 'liso', WHITE);
  caja(14.25, 14.5, 11.5, 12.1, 5, 10, 'liso', WHITE);
  caja(11.25, 14.5, 11.5, 12.1, 9.8, 10, 'liso', WHITE);
  caja(11.25, 11.5, 11.5, 12.1, 10, 14.6, 'liso', WHITE);
  caja(0.9, 11.5, 11.5, 12.1, 14.4, 14.6, 'liso', WHITE);
  obox(0.6, 14.5, 12.4, 12.46, -0.01, 0.34, 'concreto', 0x7b5a4c);
  caja(0.6, 0.94, 12.4, 12.46, 0.9, 14.6, 'concreto', 0x7b5a4c);

  // stair hut with water tanks
  caja(3.0, 6.0, 11.5, 13.5, 5.4, 10.4, 'liso', 0xc9c6bd);
  ventana('izq', 6.8, 9.2, 12.55, 13.3, 3.0, {vidrio: 0x7d898c, marco: 0x77756f, nx: 4, ny: 1});
  caja(2.7, 6.3, 13.5, 13.7, 5.1, 10.7, 'concreto', 0xb9b5aa);
  for (let t = 0; t < 4; t++) {
    const cx = 3.6, cz = 5.85 + t * 1.36, n = 10;
    const ring = (r, y, i) => [cx + r * Math.cos(i * 2 * Math.PI / n), y, cz + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i++) {
      cuad(ring(0.54, 13.7, i), ring(0.54, 13.7, i + 1), ring(0.6, 14.75, i + 1), ring(0.6, 14.75, i), 'liso', 0x2450a8);
      cuad(ring(0.6, 14.75, i), ring(0.6, 14.75, i + 1), ring(0.25, 15.0, i + 1), ring(0.25, 15.0, i), 'liso', 0x2d5cba);
    }
    caja(cx - 0.25, cx + 0.25, 14.92, 15.05, cz - 0.25, cz + 0.25, 'liso', 0x1d3f88);
  }

  // rooftop billboard on blue steel structure
  const ST = 0x2b5593;
  for (const z of [2, 4.9, 7.8, 10.7]) {
    caja(11.0, 11.18, 11.5, 15.1, z - 0.09, z + 0.09, 'metal', ST);
    caja(12.3, 12.45, z > 9.7 ? 14.4 : 11.5, 14.6, z - 0.07, z + 0.07, 'metal', ST);
    caja(10.2, 12.45, 14.4, 14.55, z - 0.06, z + 0.06, 'metal', ST);
    inclinado(11.02, 11.14, 11.6, z, 14.4, Math.max(z - 1.6, 1.3), 'metal', ST);
  }
  caja(12.3, 12.45, 14.4, 14.6, 1.2, 11, 'metal', ST);
  caja(10.2, 10.32, 14.4, 14.55, 1.2, 11, 'metal', ST);
  caja(11.0, 11.18, 13.0, 13.12, 1.9, 10.8, 'metal', ST);
  caja(11.0, 11.3, 14.5, 15.15, 1.2, 11, 'metal', 0x34383c);
  caja(11.0, 11.3, 15.15, 19, 1.2, 11, 'liso', 0xd9442f);
  aviso('izq', 8.1, 10.8, 17.2, 18.6, 10.98, 'YANGO', {fondo: 0xd9442f, tinta: 0xffffff});
  aviso('izq', 8.1, 10.8, 15.6, 17.0, 10.98, 'DAVID OSPINA', {fondo: 0xd9442f, tinta: 0x2a1a1a});
  pano('izq', 4.7, 7.9, 15.4, 18.75, 10.985, 'liso', 0x2c2d33);
  aviso('izq', 4.9, 7.7, 17.6, 18.55, 10.97, 'MUÉVETE', {fondo: 0x2c2d33, tinta: 0xffffff});
  aviso('izq', 4.9, 7.7, 16.65, 17.55, 10.97, 'DESDE', {fondo: 0x2c2d33, tinta: 0xffffff});
  aviso('izq', 5.1, 7.3, 15.75, 16.6, 10.97, '$4800', {fondo: 0xe8e23a, tinta: 0x1c1c1c});
  pano('izq', 1.45, 4.6, 15.4, 18.75, 10.985, 'liso', 0x85898c);
  cuad([10.97, 15.6, 4.5], [10.97, 15.6, 2.9], [10.97, 17.3, 3.2], [10.97, 18.2, 4.3], 'liso', 0xd5d8d9);
  cuad([10.965, 16.4, 3.5], [10.965, 16.3, 2.3], [10.965, 17.5, 2.5], [10.965, 17.7, 3.2], 'liso', 0xc8432f);
  cuad([10.965, 15.5, 2.7], [10.965, 15.5, 1.6], [10.965, 18.3, 1.6], [10.965, 17.6, 2.2], 'liso', 0x2a2c30);
}
