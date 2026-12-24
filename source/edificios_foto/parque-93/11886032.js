export const medidas = { ancho: 33.7, fondo: 18.9, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcda, GR = 0x96948e, LAD = 0x9c4f38, LAD2 = 0x7d3d2c, MAR = 0x77745f,
        VID = 0x56656c, SILL = 0xa09d95, COL = 0x85857d, MAD = 0x9a6235, OSC = 0x2b2b29, ROOF = 0x8a8883;
  const Y0 = 3.2, H = 2.9, N = 5, YT = Y0 + H * N, YP = YT + 0.55;

  // prism over a four-point footprint
  const prisma = (q, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    for (const y of [y0, y1])
      cuad([q[0][0], y, q[0][1]], [q[1][0], y, q[1][1]], [q[2][0], y, q[2][1]], [q[3][0], y, q[3][1]], m, c);
  };
  // panel and window on an oblique left wall A(front) -> B(back)
  const punto = (A, B, s, o) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    return [A[0] + dx * s / L - dz / L * o, A[1] + dz * s / L + dx / L * o];
  };
  const barra = (A, B, s0, s1, y0, y1, o, m, c) =>
    prisma([punto(A, B, s0, o), punto(A, B, s1, o), punto(A, B, s1, -0.03), punto(A, B, s0, -0.03)], y0, y1, m, c);
  const ventObl = (A, B, s0, s1, y0, y1) => {
    const a = punto(A, B, s0, 0.02), b = punto(A, B, s1, 0.02);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'vidrio', VID);
    barra(A, B, s0, s0 + 0.09, y0, y1, 0.06, 'metal', MAR);
    barra(A, B, s1 - 0.09, s1, y0, y1, 0.06, 'metal', MAR);
    barra(A, B, s0, s1, y1 - 0.08, y1, 0.06, 'metal', MAR);
    barra(A, B, s0 - 0.1, s1 + 0.1, y0 - 0.1, y0, 0.09, 'concreto', SILL);
  };

  // ---------- GROUND FLOOR ----------
  caja(5.3, 8.6, 0, Y0, 0.15, 14.9, 'ladrillo', LAD);
  caja(8.6, 14, 0, Y0, 5, 18.7, 'ladrillo', LAD2);
  caja(14, 19, 0, Y0, 3.2, 18.7, 'ladrillo', LAD);
  caja(19, 33.55, 0, Y0, 2.0, 18.7, 'ladrillo', LAD);
  prisma([[0.4, 2.35], [5.3, 2.35], [5.3, 6.9], [1.6, 6.9]], 0, Y0, 'ladrillo', LAD);
  const GA = [1.6, 6.9], GB = [0.5, 14.8];
  prisma([GA, [5.3, 6.9], [5.3, 14.8], GB], 0, Y0, 'ladrillo', LAD);
  // low brick volume at the back left
  caja(1.95, 10, 0, 4.1, 14.8, 18.7, 'ladrillo', LAD);
  techo(2.1, 9.95, 14.95, 18.55, 4.12, 'concreto', ROOF);
  // soffit and dark beam under the overhang
  cuad([5.3, Y0 - 0.02, 0.02], [29.9, Y0 - 0.02, 0.02], [29.9, Y0 - 0.02, 5], [5.3, Y0 - 0.02, 5], 'liso', 0xb5b3ad);
  cuad([29.9, Y0 - 0.02, 1.85], [33.6, Y0 - 0.02, 1.85], [33.6, Y0 - 0.02, 2.3], [29.9, Y0 - 0.02, 2.3], 'liso', 0xb5b3ad);
  caja(8.6, 29.9, Y0 - 0.12, Y0 + 0.02, 0.04, 0.3, 'metal', 0x65645e);
  // columns
  for (const x of [13.2, 20.4, 27.4]) caja(x, x + 0.65, 0, Y0, 0.1, 0.8, 'concreto', COL);
  // building name on the brick corner
  aviso('frente', 5.8, 8.2, 1.75, 2.65, 0.12, 'Edificio LAS ATALAYAS', {fondo: LAD, tinta: 0x241c18});
  // carport back wall
  ventana('frente', 9.2, 11.2, 0.9, 2.6, 5, {vidrio: 0x37413f, marco: OSC, nx: 2});
  pano('frente', 11.8, 13.4, 0.02, 2.6, 4.96, 'liso', 0x5a3a26);
  // lobby: timber door and glazed front
  caja(14.1, 15.3, 0, 2.8, 3.1, 3.25, 'liso', MAD);
  ventana('frente', 15.4, 18.8, 0.05, 2.9, 3.2, {vidrio: 0x3f4a4b, marco: 0x4c4b43, nx: 4});
  caja(15.4, 18.8, 0, 0.12, 2.6, 3.2, 'ladrillo', LAD2);
  baranda('frente', 15.4, 18.2, 0.12, 2.7, {alto: 0.9, color: 0x77766c, cada: 0.7});
  // framed brick niches
  const nicho = (x) => {
    const a = x - 0.29, b = x + 0.29;
    pano('frente', a, b, 1.2, 2.7, 1.98, 'ladrillo', LAD2);
    caja(a, a + 0.06, 1.2, 2.7, 1.86, 2.0, 'metal', COL);
    caja(b - 0.06, b, 1.2, 2.7, 1.86, 2.0, 'metal', COL);
    caja(a, b, 1.14, 1.2, 1.86, 2.0, 'metal', COL);
    caja(a, b, 2.7, 2.76, 1.86, 2.0, 'metal', COL);
  };
  for (let i = 0; i < 9; i++) nicho(19.6 + i * 0.93);
  nicho(32.3); nicho(33.1);
  // timber garage door
  pano('frente', 28.2, 31.6, 0, 2.6, 1.97, 'liso', OSC);
  for (let i = 0; i < 6; i++) {
    const y = 0.05 + i * 0.425;
    caja(28.25, 31.55, y, y + 0.3, 1.88, 2.0, 'liso', MAD);
    caja(28.25, 31.55, y + 0.34, y + 0.375, 1.88, 2.0, 'metal', 0xb0a672);
  }
  caja(28.1, 28.2, 0, 2.7, 1.84, 2.0, 'metal', MAR);
  caja(31.6, 31.7, 0, 2.7, 1.84, 2.0, 'metal', MAR);
  caja(28.1, 31.7, 2.6, 2.7, 1.84, 2.0, 'metal', MAR);
  // ground floor of the left side
  ventana('frente', 1.0, 2.8, 0.7, 2.7, 2.35, {vidrio: 0x37413f, marco: MAR, nx: 2});
  ventana('frente', 3.3, 4.9, 0.1, 2.7, 2.35, {vidrio: 0x37413f, marco: MAR, nx: 2});
  ventObl(GA, GB, 4.3, 7.0, 0.9, 2.95);
  barra(GA, GB, 4.2, 7.1, 1.35, 1.43, 0.08, 'metal', SILL);
  barra(GA, GB, 1.9, 3.5, 0, 2.5, 0.05, 'liso', 0x77786f);
  barra(GA, GB, 1.45, 1.9, 0, 2.5, 0.06, 'liso', MAD);
  ventObl([0.4, 2.35], [1.6, 6.9], 1.0, 3.6, 0.3, 2.6);

  // ---------- UPPER MASSING ----------
  caja(5.3, 7.6, Y0 - 0.3, YT, 0, 14.9, 'liso', BL);
  caja(7.6, 8.3, Y0, YT, 0.7, 14.9, 'liso', 0xaaa9a4);
  caja(8.3, 29.9, Y0, YT, 0, 14.9, 'liso', BL);
  caja(10, 29.9, Y0, YT, 14.9, 18.7, 'liso', BL);
  caja(29.9, 33.65, Y0, YT, 5.2, 18.7, 'liso', BL);
  const WA = [1.3, 6.9], WB = [0.2, 14.85];
  prisma([WA, [5.3, 6.9], [5.3, 14.85], WB], Y0, YT, 'liso', BL);
  // exposed brick return beside the corner bay
  pano('izq', 0.02, 1.95, Y0 - 0.3, YT, 5.28, 'ladrillo', LAD);

  // ---------- CORNER BAYS ----------
  const bayI = [[0.06, 1.95], [5.28, 1.95], [5.28, 6.9], [1.25, 6.9]];
  const bayG = [[0.42, 2.25], [5.28, 2.25], [5.28, 6.88], [1.53, 6.88]];
  const banda = (y0, y1, c) => {
    prisma(bayI, y0, y1, 'concreto', c);
    caja(29.9, 33.65, y0, y1, 1.85, 5.2, 'concreto', c);
    cuad([29.9, y0, 1.85], [33.65, y0, 1.85], [33.65, y0, 5.2], [29.9, y0, 5.2], 'concreto', c);
  };
  prisma(bayG, Y0, YT, 'vidrio', VID);
  caja(29.9, 33.4, Y0, YT, 2.15, 5.2, 'vidrio', VID);
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    const y0 = k === 0 ? y : y - 0.2, y1 = k === N ? YP : y + 1.25;
    banda(y0, y1, k === 0 ? 0xc3c1bb : GR);
    if (k < N) {
      // light sill line on top of every spandrel
      caja(0.3, 5.28, y1, y1 + 0.07, 1.93, 2.3, 'concreto', SILL);
      caja(29.9, 33.68, y1, y1 + 0.07, 1.82, 2.3, 'concreto', SILL);
      const t = y + H - 0.2;
      for (const x of [2.0, 3.65]) caja(x, x + 0.06, y1, t, 2.2, 2.3, 'metal', MAR);
      caja(0.42, 0.5, y1, t, 2.21, 2.3, 'metal', MAR);
      caja(5.18, 5.28, y1, t, 2.18, 2.3, 'metal', MAR);
      caja(31.6, 31.66, y1, t, 2.1, 2.2, 'metal', MAR);
      caja(33.34, 33.44, y1, t, 2.11, 2.21, 'metal', MAR);
      caja(29.9, 30.0, y1, t, 2.08, 2.2, 'metal', MAR);
      barra(bayG[0], bayG[3], 2.3, 2.36, y1, t, 0.05, 'metal', MAR);
    }
  }

  // ---------- WINDOWS ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    const vf = (a, b, y0, y1, nx) => {
      ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: MAR, grosor: 0.12, saliente: 0.07, nx: nx || 1});
      caja(a - 0.12, b + 0.12, y0 - 0.1, y0, -0.13, 0.02, 'concreto', SILL);
    };
    vf(8.8, 10.4, y + 1.2, y + 2.7);
    vf(11.2, 12.9, y + 1.2, y + 2.7);
    // horizontal strip: concrete panel, window, panel, window
    caja(13.7, 19.8, y + 1.6, y + 2.7, -0.03, 0.02, 'concreto', GR);
    ventana('frente', 14.9, 16.25, y + 1.6, y + 2.7, -0.03, {vidrio: VID, marco: 0x4c4b43, nx: 2});
    ventana('frente', 17.3, 19.8, y + 1.6, y + 2.7, -0.03, {vidrio: VID, marco: 0x4c4b43, nx: 3});
    caja(13.6, 19.9, y + 1.5, y + 1.6, -0.14, 0.02, 'concreto', SILL);
    caja(13.6, 19.9, y + 2.7, y + 2.76, -0.1, 0.02, 'concreto', SILL);
    // square windows
    vf(21.2, 23.35, y + 1.2, y + 2.8);
    vf(24.5, 26.7, y + 1.2, y + 2.8);
    // left side
    ventObl(WA, WB, 0.9, 2.9, y + 1.2, y + 2.7);
    ventObl(WA, WB, 3.8, 4.75, y + 1.2, y + 2.7);
    if (k > 2) ventObl(WA, WB, 5.6, 7.5, y + 1.2, y + 2.7);
    // right side
    for (const z of [7, 10.5, 14])
      ventana('der', z, z + 1.5, y + 1.2, y + 2.6, 33.65, {vidrio: VID, marco: MAR, saliente: 0.04});
    // back
    rejilla(10.5, 33.2, y + 1.1, y + 2.7, 7, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 18.7, {vidrio: VID, marco: MAR, nx: 2});
    }, {margenX: 0.6, margenY: 0});
    if (k > 0) {
      ventana('fondo', 2.2, 4.4, y + 1.1, y + 2.7, 14.9 - 0.05, {vidrio: VID, marco: MAR, nx: 2});
      ventana('fondo', 6.2, 8.8, y + 1.1, y + 2.7, 14.9, {vidrio: VID, marco: MAR, nx: 2});
    }
  }

  // ---------- ROOF ----------
  techo(5.5, 29.9, 0.75, 14.7, YT + 0.02, 'concreto', ROOF);
  techo(10.2, 33.4, 14.7, 18.5, YT + 0.02, 'concreto', ROOF);
  techo(29.9, 33.4, 5.2, 14.7, YT + 0.02, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, YP - 0.08, z0, z1, 'liso', BL);
    caja(x0, x1, YP - 0.08, YP, z0, z1, 'concreto', SILL);
  };
  par(5.3, 7.6, 0, 0.22);
  par(7.6, 8.3, 0.7, 0.92);
  par(8.3, 29.9, 0, 0.22);
  par(5.3, 5.52, 0.22, 1.95);
  par(29.68, 29.9, 0.22, 1.85);
  par(33.43, 33.65, 5.2, 18.7);
  par(10, 33.43, 18.48, 18.7);
  par(10, 10.22, 14.85, 18.48);
  par(0.45, 10, 14.63, 14.85);
  prisma([WA, [1.52, 6.9], [0.42, 14.85], WB], YT, YP, 'liso', BL);
  // projecting eave slabs crowning the corner bays
  prisma([[0.05, 1.93], [5.7, 1.93], [5.7, 7.1], [1.27, 7.1]], YP, YP + 0.18, 'concreto', 0x77756f);
  caja(29.6, 33.68, YP, YP + 0.18, 1.83, 5.6, 'concreto', 0x77756f);
  // lift and stair housing
  caja(15, 20, YT, 20.05, 8, 13, 'liso', 0xcfcfcb);
  caja(14.85, 20.15, 20.05, 20.2, 7.85, 13.15, 'concreto', ROOF);
  ventana('frente', 16.2, 18.8, YT + 1, YT + 1.8, 8, {vidrio: VID, marco: MAR, nx: 3});
  caja(23, 25.5, YT, YT + 1.1, 9, 11, 'metal', 0x9a9c9b);
}
