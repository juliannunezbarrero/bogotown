export const medidas = { ancho: 20.9, fondo: 19.4, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9ab93, PIEDRA2 = 0xa99b84, GRIS = 0x8b8780, OSC = 0x23262a;
  const VID = 0x2c3842, MARCO = 0x25272a, ROJO = 0xd0262c, NEGRO = 0x1b1b1d, BLANCO = 0xe6e4de;
  // Skewed street line of the lot
  const B = (x) => 4.2 - 0.2 * x;
  const linea = (a, b, off) => [[a, B(a) + off], [b, B(b) + off]];

  // Prism behind a polyline: back at constant zb, or parallel at depth d
  function muro(pts, y0, y1, mat, col, zb, d) {
    const bz = (p) => (d ? p[1] + d : zb);
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
      cuad([p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y1, bz(q)], [p[0], y1, bz(p)], mat, col);
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y0, bz(q)], [p[0], y0, bz(p)], mat, col);
      if (d) cuad([p[0], y0, bz(p)], [q[0], y0, bz(q)], [q[0], y1, bz(q)], [p[0], y1, bz(p)], mat, col);
    }
    for (const p of [pts[0], pts[pts.length - 1]]) {
      cuad([p[0], y0, p[1]], [p[0], y0, bz(p)], [p[0], y1, bz(p)], [p[0], y1, p[1]], mat, col);
    }
  }
  // Panel on segment p-q, from s0 to s1 (metres), offset d outwards
  function placa(p, q, s0, s1, y0, y1, d, mat, col) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const P = (s, y) => [p[0] + ux * s + uz * d, y, p[1] + uz * s - ux * d];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
  }
  // Oblique window; cortes = mullion positions as fractions
  function vent(p, q, y0, y1, cortes, vid) {
    const L = Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2), g = 0.07;
    placa(p, q, 0, L, y0, y1, 0.03, 'vidrio', vid || VID);
    for (const c of cortes) {
      const s = Math.min(L - g, Math.max(0, c * L - g / 2));
      placa(p, q, s, s + g, y0, y1, 0.07, 'metal', MARCO);
    }
    placa(p, q, 0, L, y0, y0 + g, 0.07, 'metal', MARCO);
    placa(p, q, 0, L, y1 - g, y1, 0.07, 'metal', MARCO);
  }
  const div = (n) => { const r = []; for (let i = 0; i <= n; i++) r.push(i / n); return r; };
  const parte = (p, q, a, b) => [
    [p[0] + (q[0] - p[0]) * a, p[1] + (q[1] - p[1]) * a],
    [p[0] + (q[0] - p[0]) * b, p[1] + (q[1] - p[1]) * b]];
  function letrero(a0, a1, y0, y1, txt, fondo, tinta, off) {
    const z = B(a1) + off - 0.06;
    caja(a0, a1, y0, y1, z, B(a0) + off + 0.05, 'liso', fondo);
    aviso('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, z - 0.02, txt, {fondo, tinta});
  }
  function vitrina(a0, a1, y0, y1, nx, ny, off) {
    const z = B(a1) + off - 0.06;
    caja(a0, a1, 0, y1, z, B(a0) + off + 0.05, 'liso', OSC);
    ventana('frente', a0 + 0.05, a1 - 0.05, y0, y1 - 0.05, z, {vidrio: VID, marco: MARCO, nx, ny});
  }

  // ---------- Main mass ----------
  caja(0.5, 20.85, 0, 10.2, 5.6, 19.3, 'concreto', PIEDRA2);

  // Ground and second floors, recessed under the bands
  muro(linea(0.5, 20.85, 0.9), 0, 3.2, 'liso', GRIS, 5.6);
  muro(linea(0.5, 20.85, 0.9), 3.2, 5.3, 'concreto', PIEDRA, 5.6);

  // First stone band, with faceted bays
  const b1 = [[0.1, 4.3], [1.4, 4.15], [2.4, 3.72], [6.9, 2.82], [8.3, 3.6], [9.3, 2.42],
    [13.8, 1.44], [15.1, 2.2], [16.2, 1.0], [20.88, 0.03]];
  muro(b1, 5.3, 6.5, 'concreto', PIEDRA, 5.6);

  // Third floor, glazed behind the band
  const w3 = b1.map((p, i) => [i === 0 ? 0.5 : p[0], p[1] + 0.3]);
  muro(w3, 6.5, 7.9, 'concreto', PIEDRA2, 5.6);
  const tramos = [
    [0, 0.12, 1, div(1)], [1, 0, 1, div(1)], [2, 0, 1, div(3)], [3, 0, 0.65, div(1)],
    [4, 0.25, 1, div(1)], [5, 0, 1, div(3)], [6, 0, 0.7, div(1)],
    [7, 0.12, 1, div(1)], [8, 0, 0.98, [0, 0.22, 0.44, 0.84, 0.92, 1]]];
  for (const t of tramos) {
    const s = parte(w3[t[0]], w3[t[0] + 1], t[1], t[2]);
    vent(s[0], s[1], 6.52, 7.88, t[3]);
  }

  // Second stone band
  const b2 = [[0.1, 4.2], [6.9, 2.82], [8.3, 3.6], [9.3, 2.42], [13.8, 1.44],
    [15.1, 2.2], [15.35, 1.17], [20.88, 0.03]];
  muro(b2, 7.9, 8.8, 'concreto', PIEDRA, 5.6);
  // Light metal flashing along its top
  for (let i = 0; i < b2.length - 1; i++) {
    const L = Math.sqrt((b2[i + 1][0] - b2[i][0]) ** 2 + (b2[i + 1][1] - b2[i][1]) ** 2);
    placa(b2[i], b2[i + 1], 0, L, 8.73, 8.8, 0.02, 'metal', 0xc9c8c3);
  }

  // Fourth floor, set back, with three long windows
  muro(linea(0.5, 20.85, 1.4), 8.8, 10.2, 'concreto', PIEDRA, 5.7);
  for (const v of [[1.0, 6.5, 4], [7.3, 13.6, 4], [14.4, 20.2, 4]]) {
    const s = linea(v[0], v[1], 1.4);
    vent(s[0], s[1], 8.95, 10.15, div(v[2]));
  }

  // Top cornice, roof and parapets
  muro(linea(0.35, 20.88, 1.1), 10.2, 10.6, 'concreto', PIEDRA, 5.6);
  muro(linea(0.35, 20.88, 1.1), 10.6, 10.9, 'concreto', PIEDRA, 0, 0.25);
  caja(0.35, 20.88, 10.2, 10.6, 5.6, 19.35, 'concreto', PIEDRA);
  caja(0.35, 0.6, 10.6, 10.9, 5.2, 19.35, 'concreto', PIEDRA);
  caja(20.63, 20.88, 10.6, 10.9, 1.1, 19.35, 'concreto', PIEDRA);
  caja(0.6, 20.63, 10.6, 10.9, 19.1, 19.35, 'concreto', PIEDRA);
  techo(0.6, 20.63, 5.6, 19.1, 10.62, 'concreto', 0x77746e);
  caja(9, 12, 10.6, 11.4, 12, 15.5, 'concreto', 0x8f8778);
  caja(8.9, 12.1, 11.4, 11.5, 11.9, 15.6, 'metal', 0x55575a);
  caja(15, 16.2, 10.6, 11.3, 13, 14.2, 'metal', 0x8d9093);

  // ---------- Second floor front ----------
  let s = linea(0.8, 6.7, 0.9);
  vent(s[0], s[1], 3.25, 5.2, div(5));
  s = linea(8.3, 13.6, 0.9);
  vent(s[0], s[1], 3.25, 5.2, div(4));
  // Little Explorers
  letrero(2.5, 5.5, 4.5, 5.2, 'little EXPLORERS', 0xf4f1ea, 0xe2543b, 0.82);
  letrero(3.6, 5.3, 4.2, 4.48, 'Playground & Café', 0xf4f1ea, 0x2f5fa8, 0.82);
  s = linea(1.0, 2.1, 0.82);
  placa(s[0], s[1], 0, 1.1, 3.3, 4.1, 0.02, 'liso', 0xd9485a);
  // Motorcycle gear posters
  s = linea(8.4, 9.7, 0.82);
  placa(s[0], s[1], 0, 1.3, 3.35, 5.1, 0.02, 'liso', 0x6d7565);
  s = linea(11.2, 13.4, 0.82);
  placa(s[0], s[1], 0, 2.2, 3.35, 4.6, 0.02, 'liso', 0x43352f);
  letrero(9.9, 12.0, 4.75, 5.15, 'ENDURISTAN', NEGRO, 0xffffff, 0.82);
  letrero(9.9, 11.1, 4.25, 4.7, 'RAM MOUNTS', NEGRO, 0xffffff, 0.82);
  // Salvator's banner
  s = linea(14.5, 20.5, 0.85);
  placa(s[0], s[1], 0, 6.1, 3.5, 5.25, 0.02, 'liso', 0x211d1c);
  placa(s[0], s[1], 0.1, 1.4, 3.6, 4.9, 0.05, 'liso', 0xb9792f);
  placa(s[0], s[1], 4.55, 6.0, 3.6, 5.15, 0.05, 'liso', 0x4b5b62);
  // Plate of pasta, as stacked strips approximating a disc
  for (let i = 0; i < 7; i++) {
    const y = -0.6 + i * 0.1715, ym = y + 0.0857;
    const r = Math.sqrt(Math.max(0, 0.38 - ym * ym));
    placa(s[0], s[1], 5.27 - r, 5.27 + r, 4.37 + y, 4.37 + y + 0.1715, 0.07, 'liso', 0xd9d6d0);
    if (i > 0 && i < 6) placa(s[0], s[1], 5.27 - r * 0.75, 5.27 + r * 0.75, 4.37 + y, 4.37 + y + 0.1715, 0.09, 'liso', 0xb23a1f);
  }
  letrero(16.2, 18.6, 4.85, 5.18, 'Llegamos a BOGOTÁ', 0x211d1c, 0xffffff, 0.82);
  letrero(16.6, 18.2, 4.2, 4.8, "SALVATOR'S", 0xc9242b, 0xffffff, 0.8);
  letrero(16.0, 18.8, 3.72, 4.14, 'PIZZAS Y PASTAS', 0x211d1c, 0xe0a63a, 0.82);
  letrero(13.0, 15.0, 4.2, 5.1, "SALVATOR'S", 0xc9242b, 0xffffff, 0.6);
  letrero(13.4, 14.7, 3.9, 4.17, '7433888', NEGRO, 0xffffff, 0.65);

  // ---------- Ground floor: OXXO ----------
  muro(linea(0.2, 7.7, 0.55), 2.5, 3.2, 'liso', ROJO, 5.6);
  s = linea(0.2, 7.7, 0.55);
  placa(s[0], s[1], 0, 7.64, 2.5, 2.57, 0.02, 'liso', 0xe8a52c);
  letrero(2.6, 4.2, 2.62, 3.12, 'OXXO', ROJO, 0xffffff, 0.53);
  vitrina(0.8, 2.0, 0.3, 2.5, 1, 1, 0.88);
  vitrina(2.2, 4.3, 0.05, 2.5, 2, 1, 0.88);
  vitrina(6.5, 7.6, 0.9, 2.5, 3, 4, 0.88);
  letrero(4.4, 6.3, 0.2, 2.48, 'COMO QUIERAS $8.900', 0xf0d873, 0xb3322a, 0.8);
  s = linea(1.0, 1.8, 0.6);
  placa(s[0], s[1], 0, 0.7, 2.62, 3.1, 0.02, 'liso', 0xe04a45);

  // ---------- Ground floor: motorcycle shop ----------
  s = linea(7.7, 12.9, 0.9);
  placa(s[0], s[1], 0, 5.3, 0, 3.2, 0.02, 'liso', NEGRO);
  vitrina(7.9, 9.1, 0.05, 2.5, 1, 2, 0.88);
  vitrina(9.3, 10.7, 0.05, 2.5, 2, 1, 0.88);
  vitrina(10.9, 12.7, 0.3, 2.5, 2, 1, 0.88);
  letrero(7.9, 9.1, 2.6, 3.1, 'MOTOS', 0x3a3c40, 0xffffff, 0.8);
  letrero(9.2, 10.6, 2.6, 3.1, 'YAMAHA', NEGRO, 0xffffff, 0.8);
  letrero(10.7, 11.4, 2.6, 3.1, 'IG', 0xe8701f, 0xffffff, 0.8);
  letrero(11.5, 12.8, 2.6, 3.1, 'KLIM', NEGRO, 0xf08a2c, 0.8);

  // ---------- Restaurant terrace ----------
  const T0 = 12.95, T1 = 20.85, F = -1.3;
  s = linea(T0, T1, 0.9);
  vent(s[0], s[1], 0.1, 3.1, div(6));
  // Awning: sloped canvas, valance and side cheeks
  cuad([T0, 3.55, B(T0) + 0.88], [T1, 3.55, B(T1) + 0.88], [T1, 2.7, B(T1) + F], [T0, 2.7, B(T0) + F], 'liso', 0x242527);
  muro(linea(T0, T1, F), 2.35, 2.7, 'liso', 0x1c1d1f, 0, 0.06);
  for (const x of [T0, T1]) {
    cuad([x, 2.7, B(x) + F], [x, 2.7, B(x) + 0.88], [x, 3.55, B(x) + 0.88], [x, 2.72, B(x) + F], 'liso', 0x1c1d1f);
  }
  for (let i = 1; i < 8; i++) {
    const x = T0 + (T1 - T0) * i / 8;
    cuad([x, 3.57, B(x) + 0.88], [x + 0.05, 3.57, B(x + 0.05) + 0.88],
      [x + 0.05, 2.72, B(x + 0.05) + F], [x, 2.72, B(x) + F], 'liso', 0x3a3c3f);
  }
  // Glass enclosure and posts
  const g0 = [14.4, B(14.4) - 1.1], g1 = [20.8, B(20.8) - 1.1];
  vent(g0, g1, 0.8, 2.45, div(6), 0x35424a);
  for (let i = 0; i <= 6; i++) {
    const x = 14.4 + (20.72 - 14.4) * i / 6, z = B(x) - 1.12;
    caja(x, x + 0.07, 0, 2.75, z, z + 0.07, 'metal', NEGRO);
  }
  caja(T0, T0 + 0.07, 0, 2.7, B(T0) + F, B(T0) + F + 0.07, 'metal', NEGRO);
  cuad([20.82, 0, B(20.82) - 1.1], [20.82, 0, 0.95], [20.82, 2.7, 0.95], [20.82, 2.7, B(20.82) - 1.1], 'vidrio', VID);
  // Concrete planters
  for (let i = 0; i < 6; i++) {
    const a = 14.4 + i * 1.07;
    muro(linea(a, a + 1.03, F), 0, i > 3 ? 1.0 : 0.85, 'concreto', 0x99968d, 0, 0.42);
    s = linea(a + 0.06, a + 0.97, F + 0.06);
    muro(s, 0.8, i > 3 ? 1.03 : 0.88, 'liso', 0x4b4030, 0, 0.3);
  }
  muro(linea(T0, 13.7, F), 0, 0.95, 'concreto', 0x99968d, 0, 0.42);

  // ---------- Left side (side street) ----------
  caja(0.1, 0.5, 5.3, 6.5, 4.3, 19.3, 'concreto', PIEDRA);
  caja(0.1, 0.5, 7.9, 8.8, 4.2, 19.3, 'concreto', PIEDRA);
  caja(0.2, 0.5, 2.5, 3.2, 4.72, 13.2, 'liso', ROJO);
  aviso('izq', 5.6, 7.4, 2.6, 3.12, 0.18, 'OXXO', {fondo: ROJO, tinta: 0xffffff});
  caja(0.3, 0.5, 4.95, 5.3, 5.0, 19.3, 'liso', BLANCO);
  pano('izq', 5.6, 19.3, 0, 2.5, 0.48, 'liso', GRIS);
  pano('izq', 13.2, 19.3, 2.5, 4.95, 0.47, 'liso', BLANCO);
  const V = {vidrio: VID, marco: MARCO};
  ventana('izq', 5.2, 12.8, 3.3, 4.9, 0.47, {...V, nx: 4, ny: 1});
  pano('izq', 7.4, 8.6, 3.45, 4.6, 0.4, 'liso', 0xc9563f);
  pano('izq', 9.5, 10.6, 3.45, 4.6, 0.4, 'liso', 0xd8cfae);
  ventana('izq', 14.6, 15.5, 3.8, 4.6, 0.45, {...V, nx: 1, ny: 1});
  ventana('izq', 5.0, 13.6, 6.55, 7.85, 0.48, {...V, nx: 6, ny: 1});
  ventana('izq', 15.2, 17.6, 6.7, 7.8, 0.48, {...V, nx: 2, ny: 1});
  for (const v of [[5.9, 8.4, 2], [9.2, 10.6, 1], [11.4, 14.2, 2], [15.2, 17.6, 2]]) {
    ventana('izq', v[0], v[1], 8.95, 10.1, 0.48, {...V, nx: v[2], ny: 1});
  }
  ventana('izq', 6.0, 8.6, 0.4, 2.35, 0.47, {...V, nx: 2, ny: 1});
  pano('izq', 9.4, 10.2, 0.4, 2.3, 0.44, 'liso', 0xc63a34);
  ventana('izq', 10.8, 11.6, 0.9, 2.2, 0.47, {...V, nx: 1, ny: 2});
  pano('izq', 12.2, 13.2, 0, 2.3, 0.44, 'metal', 0x55585b);
  pano('izq', 14.2, 16.8, 0, 2.6, 0.44, 'metal', 0x6d7073);
  pano('izq', 17.4, 18.4, 0, 2.3, 0.44, 'metal', 0x3d4043);

  // ---------- Back (inferred) ----------
  for (const y of [2.9, 5.6, 8.2]) caja(0.5, 20.85, y, y + 0.45, 19.25, 19.37, 'concreto', PIEDRA);
  for (const y of [3.9, 6.5, 8.9]) {
    rejilla(1.2, 20.2, y, y + 1.2, 6, 1, (a0, a1, c0, c1) => {
      ventana('fondo', a0, a1, c0, c1, 19.31, {...V, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }
  pano('fondo', 3, 4.1, 0, 2.2, 19.33, 'metal', 0x4a4d50);
  pano('fondo', 14, 17, 0, 2.5, 19.33, 'metal', 0x6d7073);

  // Rental banner on the second band
  letrero(1.2, 4.0, 8.0, 8.68, 'ARRIENDA OFICINAS 80-70m2 PARQUEADEROS', 0xe9e6e4, 0xc22a35, 0);
}
