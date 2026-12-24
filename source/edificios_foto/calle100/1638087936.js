export const medidas = { ancho: 19.7, fondo: 27.1, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8ccaa, CREMA2 = 0xcabd9b, LADR = 0xa9563f, GRIS = 0x9b968a, TECHO = 0x8b877d;
  const VID = 0x52636b, VERDE = 0x6f8f84, MARCO = 0xd9d9d2, OSC = 0x3a3835, BLANCO = 0xe6e5df;

  // The street facade is oblique: w = depth behind the lot's front line
  const Z = (x, w) => 3.4 - (3.4 / 19.7) * x + w;

  // Four-cornered prism; pts = [[x,z] x4] in order
  function prisma(pts, y0, y1, mat, col, colTop) {
    for (let i = 0; i < 4; i++) {
      const a = pts[i], b = pts[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const t = pts.map(p => [p[0], y1, p[1]]);
    const s = pts.map(p => [p[0], y0, p[1]]);
    cuad(t[0], t[1], t[2], t[3], colTop === undefined ? mat : 'concreto', colTop === undefined ? col : colTop);
    cuad(s[0], s[1], s[2], s[3], mat, col);
  }
  function obl(x0, x1, y0, y1, w0, w1, mat, col) {
    prisma([[x0, Z(x0, w0)], [x1, Z(x1, w0)], [x1, Z(x1, w1)], [x0, Z(x0, w1)]], y0, y1, mat, col);
  }
  function cara(x0, x1, y0, y1, w, mat, col) {
    cuad([x0, y0, Z(x0, w)], [x1, y0, Z(x1, w)], [x1, y1, Z(x1, w)], [x0, y1, Z(x0, w)], mat, col);
  }
  function win(x0, x1, y0, y1, w, nx, marco, vid) {
    const g = 0.07, f = w - 0.07, b = w + 0.02;
    cara(x0, x1, y0, y1, w - 0.03, 'vidrio', vid || VID);
    obl(x0, x1, y0, y0 + g, f, b, 'metal', marco);
    obl(x0, x1, y1 - g, y1, f, b, 'metal', marco);
    for (let i = 0; i <= nx; i++) {
      const c = x0 + (x1 - x0 - g) * i / nx;
      obl(c, c + g, y0 + g, y1 - g, f, b, 'metal', marco);
    }
  }
  function rejas(x0, x1, y0, y1, w) {
    cara(x0, x1, y0, y1, w - 0.02, 'liso', OSC);
    const n = Math.round((x1 - x0) / 0.24);
    for (let i = 0; i < n; i++) {
      const c = x0 + (x1 - x0) * i / n;
      obl(c, c + 0.16, y0, y1, w - 0.08, w, 'metal', BLANCO);
    }
    obl(x0, x1, y1 - 0.1, y1, w - 0.1, w, 'metal', BLANCO);
  }

  // ---------- Main volumes, following the lot ----------
  const H = 13.7;
  prisma([[0.02, Z(0.02, 1.75)], [19.62, Z(19.62, 1.75)], [19.58, 11.18], [0.02, 11.38]], 0, H, 'concreto', CREMA, TECHO);
  prisma([[3.35, 11.25], [14.08, 11.1], [15.1, 14.2], [3.9, 14.2]], 0, H, 'concreto', CREMA2, TECHO);
  prisma([[3.9, 14.2], [15.1, 14.2], [15.1, 19.1], [4.85, 19.1]], 0, H, 'concreto', CREMA2, TECHO);
  prisma([[4.85, 19.1], [15.1, 19.1], [15.1, 22.3], [2.9, 22.52]], 0, H, 'concreto', CREMA2, TECHO);
  caja(0.05, 19.55, 0, H, 22.52, 26.75, 'concreto', CREMA2);
  techo(0.05, 19.55, 22.52, 26.75, H + 0.02, 'concreto', TECHO);

  // Rear parapets
  caja(0.05, 19.55, H, 14.1, 26.57, 26.75, 'concreto', CREMA2);
  caja(0.05, 0.23, H, 14.1, 22.52, 26.57, 'concreto', CREMA2);
  caja(19.37, 19.55, H, 14.1, 22.52, 26.57, 'concreto', CREMA2);
  caja(15.1, 19.37, H, 14.1, 22.52, 22.7, 'concreto', CREMA2);
  caja(14.92, 15.1, H, 14.1, 14.2, 22.52, 'concreto', CREMA2);
  // Side parapets of the front volume
  caja(0.02, 0.2, H, 14.2, 5.1, 11.36, 'concreto', GRIS);
  caja(19.4, 19.58, H, 14.2, 1.9, 11.18, 'concreto', CREMA2);
  caja(14.1, 19.4, H, 14.2, 11.0, 11.18, 'concreto', CREMA2);

  // ---------- Left brick wing ----------
  obl(0.02, 5.85, 4.5, 14.2, 1.2, 1.76, 'ladrillo', LADR);
  obl(0.02, 5.85, 14.2, 14.28, 1.15, 1.78, 'concreto', 0x8f4e3c);
  const pisos = [5.75, 8.45, 11.15];
  for (const y of pisos) {
    win(1.0, 2.88, y, y + 1.5, 1.2, 2, MARCO);
    obl(2.88, 3.65, y, y + 1.5, 1.14, 1.21, 'liso', BLANCO);
    obl(3.24, 3.28, y + 0.05, y + 1.45, 1.12, 1.15, 'metal', 0xb9b8b0);
    win(3.65, 5.6, y, y + 1.5, 1.2, 2, MARCO);
    obl(0.95, 5.65, y - 0.08, y, 1.1, 1.21, 'concreto', CREMA);
  }

  // ---------- Central body with windows ----------
  obl(9.8, 15.3, 4.45, 13.6, 0.5, 1.76, 'concreto', CREMA);

  // ---------- Right brick wing ----------
  obl(15.3, 19.66, 4.4, 14.25, 0.2, 1.76, 'ladrillo', LADR);
  obl(15.27, 19.68, 14.25, 14.33, 0.14, 1.78, 'concreto', 0x8f4e3c);

  // ---------- Cream balcony bands, stepping left towards the bottom ----------
  const bandas = [
    [4.3, 15.3, 4.4, 5.7],
    [4.85, 17.2, 7.15, 8.4],
    [5.4, 17.2, 9.85, 11.1]
  ];
  for (const [a, b, y0, y1] of bandas) {
    obl(a, b, y0, y0 + 0.3, 0, 1.22, 'concreto', CREMA);
    obl(5.85, 9.85, y0, y0 + 0.3, 1.2, 1.76, 'concreto', CREMA2);
    obl(a, b, y0 + 0.3, y1, 0, 0.16, 'concreto', CREMA);
    obl(a, a + 0.16, y0 + 0.3, y1, 0.16, 1.22, 'concreto', CREMA);
    // Sill top between parapet and window wall
    obl(9.8, b, y1 - 0.12, y1 - 0.01, 0.1, 0.52, 'concreto', CREMA2);
    // Closed right end
    obl(b - 0.12, b, y0 + 0.3, y1 - 0.12, 0.16, 0.5, 'concreto', CREMA);
  }
  // Roof band
  obl(5.85, 15.3, 12.7, 13.6, 0, 1.76, 'concreto', CREMA);
  obl(5.85, 15.3, 13.6, 14.15, 0, 0.18, 'concreto', CREMA);
  obl(5.85, 6.03, 13.6, 14.15, 0.18, 1.3, 'concreto', CREMA);
  // Drain spouts
  for (const y of [8.0, 10.7, 13.4]) {
    for (const x of [7.0, 9.0, 12.4, 14.6]) obl(x, x + 0.1, y, y + 0.09, -0.22, 0.02, 'metal', 0x6a5c4a);
  }

  // Central windows, balcony doors and corner windows
  for (const y of [5.7, 8.4, 11.1]) {
    const top = y + 1.45;
    win(9.95, 12.25, y, top, 0.5, 3, MARCO);
    win(12.65, 15.05, y, top, 0.5, 2, MARCO);
    // Recessed balcony: window and door
    win(5.95, 7.75, y - 0.35, top - 0.05, 1.75, 2, MARCO);
    win(7.85, 8.65, y - 0.95, top - 0.05, 1.75, 1, BLANCO);
    // Corner window in the brick wing
    win(15.35, 17.0, y, top, 0.2, 2, MARCO);
    // Corner glazing return, facing left
    const zc = Z(15.3, 0.2);
    cuad([15.28, y, zc], [15.28, y, zc + 0.3], [15.28, top, zc + 0.3], [15.28, top, zc], 'vidrio', VID);
  }

  // Building name on the lowest band
  caja(9.6, 11.3, 4.88, 5.18, 1.44, 1.85, 'concreto', CREMA);
  aviso('frente', 9.6, 11.3, 4.88, 5.18, 1.42, 'EDIFICIO SORRENTO', {fondo: CREMA, tinta: 0x5a5144});

  // ---------- Raised ground floor and garage ----------
  const G = 1.75;
  win(0.25, 1.9, 2.9, 4.3, G, 3, MARCO);
  obl(0.2, 1.95, 2.82, 2.9, G - 0.12, G + 0.01, 'concreto', CREMA2);
  win(4.45, 5.05, 2.75, 4.3, G, 1, MARCO);
  win(5.95, 7.3, 2.4, 4.3, G, 2, MARCO);
  win(7.5, 8.4, 1.9, 4.2, G, 1, BLANCO);
  obl(7.6, 8.3, 2.9, 2.98, G - 0.09, G, 'metal', BLANCO);
  win(9.2, 11.4, 2.3, 4.3, G, 3, MARCO, VERDE);
  win(12.3, 13.0, 2.3, 4.3, G, 1, MARCO, VERDE);
  win(13.9, 16.2, 2.3, 4.3, G, 3, MARCO, VERDE);
  win(16.9, 18.4, 2.5, 4.3, G, 2, MARCO);
  // Garage gates
  rejas(0.6, 4.15, 0, 1.7, G);
  // Entrance terrace over the second garage gate
  obl(4.3, 9.6, 0, 1.9, 0.35, 1.76, 'concreto', CREMA);
  obl(4.3, 9.6, 1.9, 2.5, 0.35, 0.5, 'concreto', CREMA);
  obl(4.3, 4.45, 1.9, 2.5, 0.5, 1.76, 'concreto', CREMA);
  rejas(5.9, 7.7, 0, 1.6, 0.35);
  // Columns carrying the lowest band
  obl(5.4, 5.8, 1.9, 4.41, 0.6, 1.0, 'concreto', CREMA);
  obl(8.75, 9.1, 1.9, 4.41, 0.6, 1.0, 'concreto', CREMA);
  obl(13.25, 13.65, 0, 4.46, 1.0, 1.4, 'concreto', CREMA);
  // Stairs going down to the right
  const N = 11;
  for (let i = 0; i < N; i++) {
    const x0 = 9.6 + i * 0.33;
    obl(x0, x0 + 0.33, 0, 1.9 * (N - i) / (N + 1), 0.5, 1.7, 'concreto', 0xc4bda9);
  }
  // Sloping stair wall
  const xa = 9.6, xb = 13.3, ya = 2.5, yb = 0.5;
  for (const w of [0.35, 0.5]) {
    cuad([xa, 0, Z(xa, w)], [xb, 0, Z(xb, w)], [xb, yb, Z(xb, w)], [xa, ya, Z(xa, w)], 'concreto', CREMA);
  }
  cuad([xa, ya, Z(xa, 0.35)], [xb, yb, Z(xb, 0.35)], [xb, yb, Z(xb, 0.5)], [xa, ya, Z(xa, 0.5)], 'concreto', CREMA2);
  cuad([xb, 0, Z(xb, 0.35)], [xb, 0, Z(xb, 0.5)], [xb, yb, Z(xb, 0.5)], [xb, yb, Z(xb, 0.35)], 'concreto', CREMA);
  // Stepped planters on the right
  obl(13.7, 16.3, 0, 1.15, 0.9, 1.76, 'concreto', CREMA);
  obl(13.85, 16.15, 1.15, 1.2, 1.0, 1.7, 'liso', 0x5b6b3c);
  obl(14.6, 18.9, 0, 0.55, 0.3, 0.92, 'concreto', CREMA);
  obl(14.75, 18.75, 0.55, 0.6, 0.4, 0.85, 'liso', 0x5b6b3c);

  // ---------- Set-back penthouse ----------
  prisma([[0.02, Z(0.02, 2.7)], [6.2, Z(6.2, 2.7)], [6.2, 11.2], [0.02, 11.3]], H - 0.05, 16.1, 'concreto', CREMA, TECHO);
  prisma([[0.02, Z(0.02, 2.4)], [6.35, Z(6.35, 2.4)], [6.35, 11.2], [0.02, 11.3]], 16.1, 16.8, 'concreto', CREMA, TECHO);
  win(0.8, 2.9, 14.3, 15.95, 2.7, 2, MARCO);
  win(3.4, 5.8, 14.3, 15.95, 2.7, 3, MARCO);
  prisma([[6.2, Z(6.2, 4.2)], [12.6, Z(12.6, 4.2)], [12.6, 11.05], [6.2, 11.1]], H - 0.05, 16.2, 'concreto', CREMA2, TECHO);
  win(6.6, 9.2, 13.85, 15.8, 4.2, 3, MARCO);
  win(9.6, 12.2, 13.85, 15.8, 4.2, 3, MARCO);
  // Sloping terrace canopy
  cuad([6.3, 15.35, Z(6.3, 2.2)], [11.2, 15.35, Z(11.2, 2.2)], [11.2, 16.1, Z(11.2, 4.22)], [6.3, 16.1, Z(6.3, 4.22)], 'metal', 0xa79a80);
  obl(6.3, 11.2, 15.25, 15.37, 2.15, 2.27, 'metal', 0x8a7c66);
  for (const x of [6.35, 8.7, 11.08]) obl(x, x + 0.1, H - 0.05, 15.3, 2.18, 2.28, 'metal', 0x8a7c66);
  // Right-hand roof block
  prisma([[12.6, Z(12.6, 2.4)], [17.2, Z(17.2, 2.4)], [17.2, 9.5], [12.6, 9.5]], H - 0.05, 15.7, 'concreto', CREMA, TECHO);
  win(13.2, 16.6, 14.2, 15.2, 2.4, 3, MARCO);
  // Rear stair and lift housing
  caja(7.5, 11.5, H - 0.05, 15.9, 14.5, 18.5, 'concreto', GRIS);
  ventana('der', 15.6, 17.2, 14.3, 15.4, 11.5, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Rear and light-well windows (inferred) ----------
  for (const y of [2.5, 5.75, 8.45, 11.15]) {
    rejilla(0.8, 18.8, y, y + 1.45, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 26.75, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0.55, margenY: 0});
    ventana('der', 15.0, 17.4, y, y + 1.4, 15.1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 18.6, 21.0, y, y + 1.4, 15.1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 16.2, 18.6, y, y + 1.4, 22.52, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 15.8, 18.6, y, y + 1.4, 11.21, {vidrio: VID, marco: MARCO, nx: 3});
  }
}
