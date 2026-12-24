export const medidas = { ancho: 23.1, fondo: 13.8, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a4b38, BRICK2 = 0x7b4232, CREAM = 0xd2bd8c, CREAM2 = 0xc4b183;
  const GLASS = 0x4d5f60, FRAME = 0x3b3632, DARK = 0x35302b, ROOF = 0x8b8680;
  const Y0 = 2.4, YB = 2.65, YC = 12.9, YR = 13.35, YT = 14.4, H = 2.6, N = 4;

  // Building outline: front corner, left side, back, right side
  const P = [
    [5, 0], [1.2, 1.2], [1.2, 7.7], [0, 7.7], [0, 11.7], [5.2, 11.7], [5.2, 13.7],
    [18, 13.7], [18, 11.9], [23.1, 11.9], [23.1, 7.8], [21.8, 7.8], [21.8, 1.1], [17.9, 0]
  ];
  const n = P.length;
  const wall = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const inward = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [dz / l, -dx / l];
  };

  // Solid upper volumes (just inside the brick skin)
  const vols = [
    [5, 17.9, 0.05, 11.65],
    [5.25, 17.95, 11.65, 13.65],
    [1.25, 5, 1.2, 11.65],
    [0.05, 1.25, 7.75, 11.65],
    [17.9, 21.75, 1.12, 11.85],
    [21.75, 23.05, 7.85, 11.85]
  ];
  for (const v of vols) {
    caja(v[0], v[1], Y0, YR, v[2], v[3], 'concreto', ROOF);
    cuad([v[0], Y0, v[2]], [v[1], Y0, v[2]], [v[1], Y0, v[3]], [v[0], Y0, v[3]], 'liso', CREAM2);
  }
  // Oblique wedges: soffit and roof
  for (const y of [Y0, YR]) {
    const c = y === Y0 ? CREAM2 : ROOF;
    cuad([5, y, 0], [1.2, y, 1.2], [3.1, y, 1.2], [5, y, 1.2], 'concreto', c);
    cuad([17.9, y, 0], [21.8, y, 1.12], [19.8, y, 1.12], [17.9, y, 1.12], 'concreto', c);
  }

  // Outer skin, parapet and coping
  const Q = [];
  for (let i = 0; i < n; i++) {
    const a = inward(P[(i + n - 1) % n], P[i]), b = inward(P[i], P[(i + 1) % n]);
    const k = 0.22 / (1 + a[0] * b[0] + a[1] * b[1]);
    Q.push([P[i][0] + (a[0] + b[0]) * k, P[i][1] + (a[1] + b[1]) * k]);
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, a = P[i], b = P[j], c = Q[i], d = Q[j];
    if (i === n - 1) {
      wall(a, b, YC, YT, 'ladrillo', BRICK);
    } else {
      wall(a, b, Y0, YB, 'liso', CREAM);
      wall(a, b, YB, YT, 'ladrillo', BRICK);
    }
    wall(c, d, YR, YT, 'ladrillo', BRICK2);
    cuad([a[0], YT, a[1]], [b[0], YT, b[1]], [d[0], YT, d[1]], [c[0], YT, c[1]], 'concreto', 0x9a7a68);
  }
  // Cream rendered central body
  caja(5, 17.9, Y0, YC, 0, 0.3, 'liso', CREAM);

  // Window on an oblique wall, t in metres from a
  const oblicua = (a, b, t0, t1, y0, y1) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / l, uz = dz / l;
    let ox = uz, oz = -ux;
    if (oz > 0) { ox = -ox; oz = -oz; }
    const q = (s0, s1, h0, h1, o, m, c) => wall(
      [a[0] + ux * s0 + ox * o, a[1] + uz * s0 + oz * o],
      [a[0] + ux * s1 + ox * o, a[1] + uz * s1 + oz * o], h0, h1, m, c);
    q(t0 - 0.06, t1 + 0.06, y0 - 0.06, y1 + 0.06, 0.02, 'metal', FRAME);
    const w = (t1 - t0) > 1 ? 2 : 1, s = (t1 - t0) / w;
    for (let i = 0; i < w; i++) {
      q(t0 + i * s + (i ? 0.03 : 0), t0 + (i + 1) * s - (i < w - 1 ? 0.03 : 0), y0, y1, 0.04, 'vidrio', GLASS);
    }
  };

  const op = { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05 };
  const op2 = { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 2 };
  for (let f = 0; f < N; f++) {
    const b = Y0 + 0.1 + f * H, y0 = b + 0.9, y1 = b + 2.4;
    // Main facade: wide corner windows and four narrow slots
    ventana('frente', 5.08, 6.6, y0, y1, 0, op2);
    for (const x of [8.6, 10.1, 12.1, 13.6]) ventana('frente', x - 0.33, x + 0.33, y0, y1, 0, op);
    ventana('frente', 16.2, 17.82, y0, y1, 0, op2);
    // Oblique brick flanks
    oblicua([5, 0], [1.2, 1.2], 1.3, 2.0, y0, y1);
    oblicua([17.9, 0], [21.8, 1.1], 1.5, 2.8, y0, y1);
    // Sides
    ventana('izq', 2.5, 3.9, y0, y1, 1.2, op2);
    ventana('izq', 5.2, 6.6, y0, y1, 1.2, op2);
    ventana('izq', 9.2, 10.2, y0, y1, 0, op);
    ventana('der', 2.5, 3.9, y0, y1, 21.8, op2);
    ventana('der', 5.2, 6.6, y0, y1, 21.8, op2);
    ventana('der', 9.3, 10.3, y0, y1, 23.1, op);
    // Back
    ventana('fondo', 1.8, 3.4, y0, y1, 11.7, op2);
    ventana('fondo', 19.7, 21.3, y0, y1, 11.9, op2);
    for (const x of [6.2, 9.0, 12.7, 15.5]) ventana('fondo', x, x + 1.5, y0, y1, 13.7, op2);
  }

  // Recessed ground floor under the overhanging body
  caja(6.4, 17, 0, Y0, 1.6, 13.3, 'liso', CREAM2);
  caja(2.4, 6.4, 0, Y0, 3.2, 11.3, 'ladrillo', BRICK2);
  caja(17, 20.6, 0, Y0, 4.2, 11.5, 'liso', CREAM2);
  caja(0.4, 2.4, 0, Y0, 8.1, 11.3, 'ladrillo', BRICK2);
  caja(20.6, 22.7, 0, Y0, 8.2, 11.5, 'ladrillo', BRICK2);

  // Pilotis
  for (const x of [5.1, 8.9, 13.7, 17.4]) caja(x, x + 0.4, 0, Y0, 0.2, 0.6, 'liso', CREAM);
  for (const z of [1.5, 4.6]) {
    caja(1.4, 1.8, 0, Y0, z, z + 0.4, 'ladrillo', BRICK);
    caja(21.2, 21.6, 0, Y0, z, z + 0.4, 'ladrillo', BRICK);
  }
  caja(18.9, 19.3, 0, Y0, 1.3, 1.7, 'ladrillo', BRICK);

  // Ground floor openings
  const opg = { vidrio: 0x46504e, marco: 0x6b3f2c, grosor: 0.07, saliente: 0.05, nx: 3 };
  ventana('frente', 6.8, 9.4, 1.0, 2.1, 1.6, opg);
  ventana('frente', 10.0, 10.8, 1.0, 2.1, 1.6, op);
  ventana('frente', 11.5, 13.1, 0.05, 2.15, 1.6, { vidrio: 0x39423f, marco: DARK, grosor: 0.09, saliente: 0.06, nx: 2 });
  ventana('frente', 14.4, 16.4, 1.0, 2.1, 1.6, opg);
  ventana('frente', 3.2, 5.4, 1.0, 2.1, 3.2, opg);
  ventana('frente', 17.6, 20.0, 0.9, 2.1, 4.2, opg);
  ventana('izq', 5.0, 6.8, 1.0, 2.1, 2.4, op2);
  ventana('der', 5.2, 7.0, 1.0, 2.1, 20.6, op2);
  for (const x of [7.2, 14.2]) ventana('fondo', x, x + 1.8, 1.0, 2.1, 13.3, op2);
  pano('fondo', 11.1, 12.2, 0, 2.1, 13.33, 'metal', DARK);

  // Low stair head and roof hatch, hidden behind the parapet
  caja(10, 13, YR, 14.3, 6, 9, 'ladrillo', BRICK2);
  caja(15, 16, YR, 13.7, 8, 9, 'metal', 0x99999a);
}
