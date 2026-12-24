export const medidas = { ancho: 16.7, fondo: 4.6, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, AZUL = 0x2546a8, NEGRO = 0x1d1c1d, LADR = 0x9a5f45;
  const GRIS = 0x8d8a84, TEJA = 0x85837f, ROJO = 0xa82c40, ROSA = 0xdfb9bb;
  const VID = 0x39434a, MARCO = 0xb9bab6;
  // front wall is slightly oblique; roof line rises to x = 8 and then almost levels
  const zf = x => 0.2 * (16 - x) / 15.9;
  const h = x => x < 8 ? 7.4 + 0.4 * (x - 0.1) / 7.9 : 7.8 + 0.2 * (Math.min(x, 16.7) - 8) / 8.7;

  // ---------- solid core ----------
  caja(0.15, 16.0, 0, 7.3, 0.25, 2.85, 'concreto', GRIS);
  caja(0.15, 4.25, 0, 7.3, 2.8, 4.55, 'concreto', GRIS);
  caja(7.85, 16.0, 0, 7.3, 2.8, 4.55, 'concreto', GRIS);

  // ---------- envelope ----------
  const muro = (xa, za, xb, zb, y0, ya, yb, mat, col) =>
    cuad([xb, y0, zb], [xa, y0, za], [xa, ya, za], [xb, yb, zb], mat, col);
  muro(0.1, 0.2, 8, zf(8), 0, h(0.1), h(8), 'liso', BLANCO);
  muro(8, zf(8), 16, 0, 0, h(8), h(16), 'liso', BLANCO);
  // back walls and rear patio
  muro(4.3, 4.6, 0.1, 4.6, 0, h(4.3), h(0.1), 'ladrillo', LADR);
  muro(4.3, 2.9, 4.3, 4.6, 0, h(4.3), h(4.3), 'concreto', 0xb5b1a8);
  muro(7.8, 2.9, 4.3, 2.9, 0, h(7.8), h(4.3), 'concreto', 0xb5b1a8);
  muro(7.8, 4.6, 7.8, 2.9, 0, h(7.8), h(7.8), 'concreto', 0xb5b1a8);
  muro(16.7, 4.6, 8, 4.6, 0, h(16.7), h(8), 'ladrillo', LADR);
  muro(8, 4.6, 7.8, 4.6, 0, h(8), h(7.8), 'ladrillo', LADR);
  ventana('fondo', 5.3, 6.6, 5.8, 6.9, 2.92, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.3, 6.6, 3.2, 4.3, 2.92, {vidrio: VID, marco: MARCO, nx: 2});

  // oblique right party wall: white corner, brick above, grey render below
  const der = (t0, t1, y0, y1, mat, col) =>
    muro(16 + 0.7 * t0, 4.6 * t0, 16 + 0.7 * t1, 4.6 * t1, y0, y1, y1, mat, col);
  der(0, 0.07, 0, 8.0, 'liso', BLANCO);
  der(0.07, 1, 0, 2.9, 'concreto', 0x85817a);
  der(0.07, 1, 2.9, 8.0, 'ladrillo', 0xa4633f);

  // ---------- roof, following the sloping top of the wall ----------
  const cub = (xa, xb, zA, zB, zAt, zBt) =>
    cuad([xa, h(xa), zA], [xa, h(xa), zAt], [xb, h(xb), zBt], [xb, h(xb), zB], 'metal', TEJA);
  cub(0.1, 4.3, 0.2, zf(4.3), 4.6, 4.6);
  cub(4.3, 7.8, zf(4.3), zf(7.8), 2.9, 2.9);
  cub(7.8, 8, zf(7.8), zf(8), 4.6, 4.6);
  cub(8, 16, zf(8), 0, 4.6, 4.6);
  cuad([16, 8, 0], [16, 8, 4.6], [16.7, 8, 4.6], [16.7, 8, 4.6], 'metal', TEJA);
  // thin dark sheet-metal edge
  const borde = (a, b) => {
    const A = zf(a) - 0.07, B = zf(b) - 0.07;
    cuad([b, h(b) - 0.07, B], [a, h(a) - 0.07, A], [a, h(a) + 0.05, A], [b, h(b) + 0.05, B], 'metal', 0x4b4a49);
    cuad([a, h(a) + 0.05, A], [a, h(a) + 0.02, A + 0.3], [b, h(b) + 0.02, B + 0.3], [b, h(b) + 0.05, B], 'metal', 0x6a6967);
    cuad([b, h(b) - 0.07, B], [a, h(a) - 0.07, A], [a, h(a) - 0.07, A + 0.08], [b, h(b) - 0.07, B + 0.08], 'metal', 0x4b4a49);
  };
  borde(0.1, 8);
  borde(8, 16);
  caja(0.03, 0.14, 7.3, 7.44, 0.2, 4.6, 'metal', 0x4b4a49);

  // ---------- upper windows of the long white wall ----------
  const vf = (a, b, y0, y1, nx, ny) => {
    ventana('frente', a, b, y0, y1, zf(b) - 0.02, {vidrio: VID, marco: MARCO, grosor: 0.06, nx, ny});
    caja(a - 0.06, b + 0.06, y0 - 0.09, y0, zf(b) - 0.11, zf(a) + 0.05, 'concreto', 0xa9a7a1);
  };
  vf(2.9, 4.15, 5.7, 6.98, 2, 1);
  vf(5.05, 6.4, 5.75, 7.08, 2, 1);
  vf(9.9, 11.6, 5.95, 7.22, 3, 2);

  // ---------- painted mural (follows the oblique wall) ----------
  const P = (a, b, y0, y1, col, o) =>
    cuad([b, y0, zf(b) - o], [a, y0, zf(a) - o], [a, y1, zf(a) - o], [b, y1, zf(b) - o], 'liso', col);
  const Q = (p, col, o) =>
    cuad(...p.map(q => [q[0], q[1], zf(q[0]) - o]), 'liso', col);
  const linea = (x0, y0, x1, y1, g, col, o) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    Q([[x1 + nx, y1 + ny], [x0 + nx, y0 + ny], [x0 - nx, y0 - ny], [x1 - nx, y1 - ny]], col, o);
  };
  const elipse = (cx, cy, rx, ry, col, o) => {
    const N = 6;
    for (let i = 0; i < N; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / N, t1 = -Math.PI / 2 + Math.PI * (i + 1) / N;
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1);
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      Q([[cx + w0, y0], [cx - w0, y0], [cx - w1, y1], [cx + w1, y1]], col, o);
    }
  };
  const azar = n => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

  // peeling black band
  P(0.12, 11.7, 1.9, 3.45, NEGRO, 0.012);
  P(0.12, 4.3, 3.4, 3.85, NEGRO, 0.012);
  P(0.12, 11.7, 0, 0.35, 0x4a4544, 0.012);
  for (let i = 0; i < 90; i++) {
    const x = 0.3 + azar(i) * 11, y = 1.8 + azar(i + 200) * 1.3;
    const w = 0.08 + azar(i + 400) * 0.28, k = 0.12 + azar(i + 600) * 0.4;
    P(x, x + w, y, y + k, i % 4 ? 0xcfccc6 : 0x77706b, 0.018);
  }
  for (let i = 0; i < 36; i++) {
    const x = 1.8 + azar(i + 50) * 9.5, y = 1.5 + azar(i + 250) * 0.4;
    P(x, x + 0.12 + azar(i + 450) * 0.3, y, y + 0.45, NEGRO, 0.016);
  }
  P(2.45, 3.15, 1.95, 3.2, 0x8e9294, 0.024);
  aviso('frente', 0.75, 3.8, 3.42, 3.78, zf(3.8) - 0.04, 'DIRECCIONES HIDRAULICAS', {fondo: 0x1d1c1d, tinta: 0xd8483f});

  // cream "A" character at the left corner
  Q([[1.75, 0.1], [0.2, 0.1], [0.65, 2.05], [1.35, 2.05]], NEGRO, 0.024);
  Q([[1.65, 0.16], [0.3, 0.16], [0.72, 1.97], [1.28, 1.97]], 0xd6cbb0, 0.03);
  elipse(1.0, 1.05, 0.33, 0.33, NEGRO, 0.036);
  elipse(1.0, 1.05, 0.25, 0.25, 0xe9e6dc, 0.042);
  elipse(1.03, 1.05, 0.11, 0.13, NEGRO, 0.048);
  // pale tag next to it
  for (let i = 0; i < 3; i++) {
    elipse(2.2 + i * 0.5, 1.0, 0.33, 0.75, 0x55504c, 0.022 + i * 0.004);
    elipse(2.2 + i * 0.5, 1.0, 0.27, 0.68, 0xcfc8ba, 0.024 + i * 0.004);
  }

  // row of maroon bubble letters
  for (let i = 0; i < 11; i++) {
    const x = 4.0 + i * 0.74, y = 0.98 + (i % 3 - 1) * 0.07, o = 0.022 + (i % 2) * 0.008;
    elipse(x, y, 0.47, 0.8, 0x2f1d1f, o);
    elipse(x, y, 0.41, 0.73, i % 4 === 1 ? 0x93585a : 0x7f474a, o + 0.004);
    linea(x - 0.12, y - 0.25, x + 0.1, y + 0.3, 0.05, 0x2f1d1f, 0.036);
    linea(x - 0.25, y + 0.35, x - 0.05, y + 0.55, 0.05, 0xc99a98, 0.036);
  }

  // upper cream bubble letters with dark outline
  for (let i = 0; i < 6; i++) {
    const x = 6.2 + i * 0.62, y = 4.05 + (i % 2) * 0.1, o = 0.022 + (i % 2) * 0.008;
    elipse(x, y, 0.42, 0.72, 0x3b3431, o);
    elipse(x, y, 0.35, 0.64, i % 2 ? 0xd2c6b2 : 0xc3b49e, o + 0.004);
    linea(x - 0.1, y - 0.3, x - 0.1, y + 0.3, 0.06, 0x3b3431, 0.036);
    linea(x - 0.1, y + (i % 3 - 1) * 0.2, x + 0.18, y + (i % 3 - 1) * 0.2, 0.06, 0x3b3431, 0.036);
  }

  // two blue faces
  for (const cx of [5.05, 10.6]) {
    const cy = 4.1, B = 0x3154a4, C = 0xa9bfdf;
    Q([[cx - 0.2, cy + 0.4], [cx - 0.55, cy + 0.3], [cx - 0.58, cy + 0.85], [cx - 0.45, cy + 0.8]], B, 0.024);
    Q([[cx + 0.55, cy + 0.3], [cx + 0.2, cy + 0.4], [cx + 0.45, cy + 0.8], [cx + 0.58, cy + 0.85]], B, 0.024);
    elipse(cx, cy, 0.62, 0.68, B, 0.026);
    elipse(cx, cy, 0.48, 0.54, C, 0.031);
    P(cx - 0.42, cx + 0.42, cy + 0.02, cy + 0.27, B, 0.036);
    elipse(cx - 0.2, cy + 0.15, 0.13, 0.1, 0xf0f0ec, 0.041);
    elipse(cx + 0.2, cy + 0.15, 0.13, 0.1, 0xf0f0ec, 0.041);
    P(cx - 0.3, cx + 0.3, cy - 0.32, cy - 0.12, B, 0.036);
    for (let i = 0; i < 4; i++) P(cx - 0.26 + i * 0.14, cx - 0.16 + i * 0.14, cy - 0.28, cy - 0.16, 0xf0f0ec, 0.041);
  }

  // big red block mural
  P(11.7, 15.95, 1.75, 4.85, 0x5e1c2a, 0.018);
  P(11.77, 15.88, 1.82, 4.78, ROJO, 0.023);
  const R = (a, b, y0, y1) => P(a, b, y0, y1, ROSA, 0.029);
  // first letter
  R(11.95, 12.08, 2.0, 4.5); R(11.95, 12.95, 4.38, 4.5); R(12.83, 12.95, 2.0, 4.5);
  R(12.3, 12.6, 3.3, 3.95); R(12.3, 12.42, 2.0, 2.9); R(12.3, 12.95, 2.8, 2.92);
  // second letter
  R(13.1, 13.22, 2.0, 4.0); R(13.1, 13.95, 3.9, 4.02); R(13.83, 13.95, 2.0, 4.5);
  R(13.42, 13.64, 2.9, 3.5); R(13.42, 13.64, 2.0, 2.5);
  // third letter
  R(14.1, 14.22, 2.0, 4.5); R(14.1, 14.85, 2.0, 2.12); R(14.45, 14.57, 2.5, 4.5); R(14.73, 14.85, 2.0, 4.5);
  // fourth letter
  R(15.0, 15.12, 2.0, 4.5); R(15.0, 15.75, 4.38, 4.5); R(15.63, 15.75, 2.0, 4.5);
  R(15.0, 15.75, 2.0, 2.12); R(15.3, 15.48, 3.5, 4.0); R(15.3, 15.48, 2.5, 3.0);

  // black and white scribbles below it
  P(11.9, 15.95, 0.1, 1.72, 0xaaa7a1, 0.014);
  for (let i = 0; i < 7; i++) {
    const x = 12.25 + i * 0.54, o = 0.02 + (i % 2) * 0.008;
    elipse(x, 0.92, 0.33, 0.68, 0x2b2a2b, o);
    elipse(x, 0.92, 0.26, 0.6, i % 2 ? 0xc6c3bd : 0x8f8d8a, o + 0.004);
    linea(x - 0.16, 0.6, x + 0.14, 1.25, 0.06, 0x2b2a2b, 0.035);
    linea(x + 0.14, 0.65, x - 0.12, 0.95, 0.05, 0x2b2a2b, 0.035);
  }

  // ---------- narrow left facade: blue and white, three storeys ----------
  const XL = 0.1;
  pano('izq', 0.2, 4.6, 0, 7.4, XL, 'liso', BLANCO);
  pano('izq', 0.2, 4.6, 0, 2.5, XL - 0.012, 'liso', AZUL);
  caja(0.05, 0.16, 2.5, 7.3, 0.2, 1.3, 'liso', AZUL);
  caja(0.05, 0.16, 2.5, 7.3, 3.95, 4.6, 'liso', AZUL);
  caja(0.04, 0.16, 2.42, 2.66, 0.2, 4.6, 'liso', AZUL);
  caja(0.04, 0.16, 4.86, 5.08, 0.2, 4.6, 'liso', AZUL);
  for (const y of [3.1, 5.6]) {
    ventana('izq', 1.75, 3.5, y, y + 1.35, XL - 0.015, {vidrio: VID, marco: 0xe2e2de, saliente: 0.05, nx: 2, ny: 1});
    caja(0.02, 0.14, y - 0.1, y, 1.68, 3.57, 'liso', 0xe2e2de);
  }
  // two white street doors with glazed upper lights
  for (const z of [0.65, 2.65]) {
    caja(0.05, 0.16, 0, 2.2, z, z + 1.05, 'liso', 0xe4e4e0);
    pano('izq', z + 0.12, z + 0.93, 0.08, 1.3, 0.04, 'metal', 0xc3c7cb);
    ventana('izq', z + 0.17, z + 0.88, 1.4, 2.08, 0.045, {vidrio: VID, marco: 0xe4e4e0, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1});
  }
  caja(0.03, 0.16, 0, 0.12, 0.2, 4.6, 'concreto', 0x77746f);
}
