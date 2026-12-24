export const medidas = { ancho: 13.5, fondo: 18.5, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x7c8492, GRIS2 = 0x6d7584, JUNTA = 0x5d6573, BLANCO = 0xc9cad1, LINEA = 0xa9abb4;
  const OSC = 0x30343a, MARCO = 0x6a6c68, H = 6.6, HR = 6.2, HP = 4.4;

  // Slanted main wall (M) and straight front of the projecting volume (F)
  const M = (x, y, o) => [x, y, 2.8 - 0.155 * x - o];
  const F = (x, y, o) => [x, y, 0.1 - o];

  // slab attached to a wall, from offset o0 to o1
  function losa(P, a0, a1, y0, y1, o0, o1, mat, col){
    cuad(P(a0, y0, o1), P(a1, y0, o1), P(a1, y1, o1), P(a0, y1, o1), mat, col);
    cuad(P(a0, y0, o0), P(a0, y0, o1), P(a0, y1, o1), P(a0, y1, o0), mat, col);
    cuad(P(a1, y0, o0), P(a1, y0, o1), P(a1, y1, o1), P(a1, y1, o0), mat, col);
    cuad(P(a0, y1, o0), P(a1, y1, o0), P(a1, y1, o1), P(a0, y1, o1), mat, col);
    cuad(P(a0, y0, o0), P(a1, y0, o0), P(a1, y0, o1), P(a0, y0, o1), mat, col);
  }
  // three-rhombus cube, the brand motif
  function cubo(P, cx, cy, r, o, c1, c2, c3, sep){
    const w = r * 0.866, s = sep;
    cuad(P(cx, cy + s, o), P(cx + w, cy + r / 2 + s, o), P(cx, cy + r + s, o), P(cx - w, cy + r / 2 + s, o), 'liso', c1);
    cuad(P(cx - s, cy, o), P(cx - s, cy - r, o), P(cx - w - s, cy - r / 2, o), P(cx - w - s, cy + r / 2, o), 'liso', c2);
    cuad(P(cx + s, cy, o), P(cx + s, cy - r, o), P(cx + w + s, cy - r / 2, o), P(cx + w + s, cy + r / 2, o), 'liso', c3);
  }
  // window with frame and frosted cube pattern
  function ventanal(P, a0, a1, y0, y1, o, vid, tono, frac){
    const g = 0.06;
    cuad(P(a0, y0, o + 0.015), P(a1, y0, o + 0.015), P(a1, y1, o + 0.015), P(a0, y1, o + 0.015), 'vidrio', vid);
    losa(P, a0 - g, a0, y0 - g, y1 + g, o, o + 0.06, 'metal', MARCO);
    losa(P, a1, a1 + g, y0 - g, y1 + g, o, o + 0.06, 'metal', MARCO);
    losa(P, a0, a1, y1, y1 + g, o, o + 0.06, 'metal', MARCO);
    losa(P, a0, a1, y0 - g, y0, o, o + 0.06, 'metal', MARCO);
    const r = 0.135, px = 0.31, py = 0.27;
    const filas = Math.floor((y1 - y0) * frac / py);
    for (let j = 0; j < filas; j++) {
      const cy = y0 + 0.16 + j * py;
      if (cy + r > y1) continue;
      for (let cx = a0 + 0.15 + (j % 2) * px / 2; cx + 0.13 < a1; cx += px)
        cubo(P, cx, cy, r, o + 0.03, tono, tono, tono, 0.012);
    }
  }

  // ---------- main volume ----------
  caja(0, 13.5, 0, HR, 2.8, 15.3, 'concreto', GRIS);
  caja(8.3, 13.5, 0, HR, 15.3, 17.4, 'concreto', GRIS);
  caja(8.3, 10.8, 0, HR, 17.4, 18.4, 'concreto', GRIS);
  // slanted front wall
  cuad(M(0, 0, 0), M(13.5, 0, 0), M(13.5, H, 0), M(0, H, 0), 'concreto', GRIS);
  cuad(M(0, HR, -0.2), M(13.5, HR, -0.2), M(13.5, H, -0.2), M(0, H, -0.2), 'concreto', GRIS2);
  cuad(M(0, H, 0), M(13.5, H, 0), M(13.5, H, -0.2), M(0, H, -0.2), 'liso', GRIS2);
  cuad([13.5, 0, 0.7075], [13.5, 0, 2.8], [13.5, H, 2.8], [13.5, H, 0.7075], 'concreto', GRIS);
  cuad([0, HR, 2.8], [13.5, HR, 0.7075], [13.5, HR, 2.8], [0, HR, 2.81], 'concreto', 0x85868a);
  // parapets
  caja(0, 0.2, HR, H, 2.8, 15.3, 'concreto', GRIS);
  caja(13.3, 13.5, HR, H, 2.8, 17.4, 'concreto', GRIS);
  caja(13.3, 13.48, HR, H, 0.95, 2.8, 'concreto', GRIS);
  caja(0.2, 8.3, HR, H, 15.1, 15.3, 'concreto', GRIS);
  caja(8.3, 8.5, HR, H, 15.1, 18.4, 'concreto', GRIS);
  caja(8.5, 10.8, HR, H, 18.2, 18.4, 'concreto', GRIS);
  caja(10.6, 10.8, HR, H, 17.4, 18.2, 'concreto', GRIS);
  caja(10.8, 13.3, HR, H, 17.2, 17.4, 'concreto', GRIS);
  // roof
  techo(0.2, 13.3, 2.82, 15.1, HR + 0.02, 'concreto', 0x85868a);
  techo(8.5, 13.3, 15.1, 17.2, HR + 0.02, 'concreto', 0x85868a);
  caja(3, 4.2, HR, 6.5, 7, 8.2, 'metal', 0xa8abad);
  caja(8.8, 10, HR, 6.5, 10, 11, 'metal', 0xa8abad);
  caja(5.8, 7, HR, 6.42, 11.5, 13.2, 'vidrio', 0x8fa0a8);

  // ---------- upper grey band ----------
  losa(M, 0, 13.5, 6.27, H, 0, 0.05, 'liso', GRIS);
  losa(M, 0, 13.5, 6.23, 6.27, 0, 0.07, 'liso', JUNTA);
  losa(M, 0, 5.8, 5.12, 6.23, 0, 0.03, 'concreto', GRIS);
  for (const x of [1.95, 3.85, 5.8, 8.4, 11])
    losa(M, x - 0.02, x + 0.02, x < 5.9 ? 5.12 : HP, 6.27, 0, 0.055, 'liso', JUNTA);

  // ---------- white facade ----------
  losa(M, 0, 1.95, 0, 5.1, 0, 0.12, 'liso', BLANCO);
  losa(M, 3.85, 5.8, 0, 5.1, 0, 0.12, 'liso', BLANCO);
  losa(M, 1.95, 2.2, 0, 5.16, 0, 0.21, 'liso', BLANCO);
  losa(M, 3.6, 3.85, 0, 5.16, 0, 0.21, 'liso', BLANCO);
  losa(M, 2.2, 3.6, 2.42, 5.16, 0, 0.21, 'liso', BLANCO);
  for (const y of [2.6, 2.95]) {
    losa(M, 0, 1.95, y, y + 0.02, 0.12, 0.128, 'liso', LINEA);
    losa(M, 3.85, 5.8, y, y + 0.02, 0.12, 0.128, 'liso', LINEA);
  }
  losa(M, 1.95, 3.85, 2.95, 2.97, 0.21, 0.218, 'liso', LINEA);

  // windows
  ventanal(M, 0.6, 1.7, 3.1, 4.85, 0.12, 0x7f898b, 0x566064, 0.95);
  ventanal(M, 4.15, 5.35, 3.1, 4.85, 0.12, 0x7f898b, 0x566064, 0.95);
  ventanal(M, 0.6, 1.7, 0.42, 2.38, 0.12, 0x586762, 0xa3a59b, 0.72);
  ventanal(M, 4.15, 5.35, 0.42, 2.38, 0.12, 0x586762, 0xa3a59b, 0.72);

  // recessed double door
  cuad(M(2.2, 0.08, 0.02), M(3.6, 0.08, 0.02), M(3.6, 2.42, 0.02), M(2.2, 2.42, 0.02), 'vidrio', 0x596a6b);
  losa(M, 2.2, 3.6, 0, 0.08, 0, 0.2, 'concreto', 0x8c8c8a);
  losa(M, 2.2, 2.27, 0.08, 2.42, 0, 0.07, 'metal', 0x555d5e);
  losa(M, 3.53, 3.6, 0.08, 2.42, 0, 0.07, 'metal', 0x555d5e);
  losa(M, 2.27, 3.53, 2.34, 2.42, 0, 0.07, 'metal', 0x555d5e);
  losa(M, 2.27, 3.53, 0.08, 0.16, 0, 0.05, 'metal', 0x555d5e);
  losa(M, 2.885, 2.915, 0.16, 2.34, 0, 0.05, 'metal', 0x454c4e);
  losa(M, 2.79, 2.82, 0.8, 1.55, 0.02, 0.11, 'metal', 0xc8cbcc);
  losa(M, 2.98, 3.01, 0.8, 1.55, 0.02, 0.11, 'metal', 0xc8cbcc);
  // logo above the door
  losa(M, 2.82, 2.98, 3.4, 3.75, 0.21, 0.27, 'metal', 0x6d7174);
  cubo(M, 2.9, 3.6, 0.45, 0.275, 0xa3a7aa, 0x858a8e, 0x74797d, 0.02);
  // small camera and intercom
  losa(M, 4.0, 4.1, 3.0, 3.09, 0.12, 0.26, 'metal', 0xe0e0e0);
  losa(M, 3.68, 3.76, 1.25, 1.42, 0.21, 0.24, 'metal', 0x55585c);

  // ---------- projecting grey volume ----------
  pano('frente', 6.9, 13.5, 0, HP, 0.1, 'concreto', GRIS);
  cuad([6.9, 0, 0.1], [5.8, 0, 1.901], [5.8, HP, 1.901], [6.9, HP, 0.1], 'concreto', GRIS2);
  cuad([13.5, 0, 0.1], [13.5, 0, 0.7075], [13.5, HP, 0.7075], [13.5, HP, 0.1], 'concreto', GRIS);
  cuad([6.9, HP, 0.1], [13.5, HP, 0.1], [13.5, HP, 0.7075], [5.8, HP, 1.901], 'liso', GRIS2);
  losa(F, 6.9, 13.5, HP - 0.07, HP, 0, 0.05, 'liso', JUNTA);
  // downpipe at the right end
  losa(F, 13.12, 13.2, 0, HP - 0.07, 0, 0.06, 'metal', GRIS2);
  losa(F, 12.88, 12.9, 0, HP - 0.07, 0, 0.012, 'liso', JUNTA);

  // window with pattern
  pano('frente', 9.9, 12.2, 0.95, 2.65, 0.09, 'vidrio', 0x4d5a58);
  ventanal(F, 9.9, 12.2, 0.95, 2.65, 0, 0x55625f, 0x8f948e, 1);

  // ---------- KALONI sign, raised letters ----------
  function trazo(x0, y0, x1, y1, g){
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    const q = [[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]];
    cuad(F(q[0][0], q[0][1], 0.08), F(q[1][0], q[1][1], 0.08), F(q[2][0], q[2][1], 0.08), F(q[3][0], q[3][1], 0.08), 'liso', OSC);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad(F(a[0], a[1], 0), F(b[0], b[1], 0), F(b[0], b[1], 0.08), F(a[0], a[1], 0.08), 'liso', 0x24272c);
    }
  }
  function anillo(cx, cy, rx, ry){
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      trazo(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(b), cy + ry * Math.sin(b), 0.085);
    }
  }
  const yb = 3.12, yx = 3.65, yt = 3.92, g = 0.09;
  // K
  trazo(8.55, yb, 8.55, yt, g);
  trazo(8.58, 3.45, 9.1, yt, g);
  trazo(8.72, 3.56, 9.15, yb, g);
  // a
  anillo(9.55, 3.385, 0.25, 0.24);
  trazo(9.83, yb, 9.83, yx, g);
  // l
  trazo(10.1, yb, 10.1, yt, g);
  // o
  anillo(10.6, 3.385, 0.27, 0.24);
  // n
  trazo(11.12, yb, 11.12, yx, g);
  trazo(11.12, 3.61, 11.45, 3.61, g);
  trazo(11.43, 3.62, 11.57, 3.48, g);
  trazo(11.57, 3.5, 11.57, yb, g);
  // i
  trazo(11.86, yb, 11.86, yx, g);
  trazo(11.86, 3.78, 11.86, 3.88, g);
  // cube logo
  losa(F, 7.72, 7.88, 3.35, 3.72, 0, 0.06, 'metal', OSC);
  cubo(F, 7.8, 3.54, 0.48, 0.065, 0x4a4f55, 0xb4b8bb, 0x5d6369, 0.02);

  // ---------- left side (driveway) ----------
  pano('izq', 2.85, 15.3, 0, 0.35, -0.0 + 0, 'liso', GRIS2);
  ventana('izq', 6, 7.2, 3.3, 4.6, 0, {vidrio: 0x66747a, marco: MARCO, nx: 2, saliente: 0.03});
  ventana('izq', 10.5, 11.7, 3.3, 4.6, 0, {vidrio: 0x66747a, marco: MARCO, nx: 2, saliente: 0.03});

  // ---------- back ----------
  ventana('fondo', 1.2, 2.8, 3.3, 4.6, 15.3, {vidrio: 0x66747a, marco: MARCO, nx: 2});
  ventana('fondo', 5.2, 6.8, 3.3, 4.6, 15.3, {vidrio: 0x66747a, marco: MARCO, nx: 2});
  ventana('fondo', 1.2, 2.8, 0.9, 2.2, 15.3, {vidrio: 0x66747a, marco: MARCO, nx: 2});
  caja(5.5, 6.5, 0, 2.2, 15.28, 15.34, 'metal', 0x555d5e);
  ventana('fondo', 11.4, 12.8, 3.3, 4.6, 17.4, {vidrio: 0x66747a, marco: MARCO, nx: 2});
}
