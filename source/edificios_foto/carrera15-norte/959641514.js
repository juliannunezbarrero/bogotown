export const medidas = { ancho: 16.3, fondo: 28.8, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5a45, LAD2 = 0x7d503e, GRIS = 0x77777a, BLANCO = 0xe6e5e1;
  const VID = 0x2a3138, NEGRO = 0x1d1f22, MARCO = 0xe2dfd8, TECHO = 0x85827c;
  const B0 = 5.1, B1 = 6.6;               // white sign band
  const H = 19.3, HI = 19.7, HD = 20.5;   // body, left tower, right tower
  const pisos = [7.9, 10.7, 13.5, 16.3];  // window centres

  // ---------- main body ----------
  caja(0, 16.3, B0, H, 4, 20, 'concreto', GRIS);
  caja(4.6, 16.3, 0, B0, 4, 20, 'concreto', GRIS);
  caja(0, 4.6, 0, B0, 8, 20, 'concreto', GRIS);
  // low rear volume
  caja(0, 16.3, 0, 6.5, 20, 28.4, 'concreto', 0x85838a);
  techo(0.2, 16.1, 20.1, 28.2, 6.53, 'concreto', TECHO);

  // ---------- left tower ----------
  caja(0, 1.9, 0, HI, 0, 0.15, 'ladrillo', LAD);
  caja(0, 1.9, 0, B0, 0.15, 1.6, 'concreto', GRIS);
  pano('der', 0.15, 1.6, 0, B0, 1.92, 'ladrillo', LAD2);
  caja(0, 1.9, B0, HI, 0.15, 4, 'concreto', GRIS);
  caja(0, 0.3, 0, B0, 1.6, 8, 'concreto', GRIS);
  // oblique brick wall
  const ax = 1.9, az = 0, bx = 5.2, bz = 2.9;
  const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
  const ux = (bx - ax) / L, uz = (bz - az) / L, nX = uz, nZ = -ux;
  const P = (s, y, o) => [ax + ux * s + nX * o, y, az + uz * s + nZ * o];
  const ob = (s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  ob(0, L, B1 - 0.1, HI, 0, 'ladrillo', LAD);
  cuad([1.9, HI, 0], [5.2, HI, 2.9], [5.2, HI, 4], [1.9, HI, 4], 'concreto', TECHO);
  cuad([5.2, B1 - 0.1, 2.9], [5.2, B1 - 0.1, 4], [5.2, HI, 4], [5.2, HI, 2.9], 'ladrillo', LAD2);
  pano('fondo', 1.9, 5.2, H, HI, 4, 'ladrillo', LAD2);
  // windows on the oblique wall
  for (const c of pisos) {
    const s0 = 1.1, s1 = 2.7, y0 = c - 0.55, y1 = c + 0.55, o = 0.09, g = 0.1;
    ob(s0, s1, y0, y0 + g, o, 'liso', MARCO);
    ob(s0, s1, y1 - g, y1, o, 'liso', MARCO);
    ob(s0, s0 + g, y0 + g, y1 - g, o, 'liso', MARCO);
    ob(s1 - g, s1, y0 + g, y1 - g, o, 'liso', MARCO);
    cuad(P(s0, y0, 0), P(s0, y0, o), P(s0, y1, o), P(s0, y1, 0), 'liso', MARCO);
    cuad(P(s1, y0, 0), P(s1, y0, o), P(s1, y1, o), P(s1, y1, 0), 'liso', MARCO);
    cuad(P(s0, y0, 0), P(s1, y0, 0), P(s1, y0, o), P(s0, y0, o), 'liso', MARCO);
    cuad(P(s0, y1, 0), P(s1, y1, 0), P(s1, y1, o), P(s0, y1, o), 'liso', MARCO);
    ob(s0 + g, s1 - g, y0 + g, y1 - g, 0.03, 'vidrio', VID);
    ob(s0 + 1.0, s0 + 1.05, y0 + g, y1 - g, 0.05, 'metal', NEGRO);
  }
  // stone plaque
  pano('frente', 0.45, 1.5, 5.5, 6.05, -0.02, 'concreto', 0xb08d78);

  // ---------- curved glass drum ----------
  const N = 8, pts = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    pts.push([5.2 + 5.2 * t, 2.9 - 1.7 * t - 1.4 * Math.sin(Math.PI * t)]);
  }
  const HG = 19.45;
  for (let i = 0; i < N; i++) {
    const a = pts[i], b = pts[i + 1];
    const q = (y0, y1, d, m, c) =>
      cuad([a[0], y0, a[1] - d], [b[0], y0, b[1] - d], [b[0], y1, b[1] - d], [a[0], y1, a[1] - d], m, c);
    q(B1 - 0.1, HG, 0, 'vidrio', VID);
    for (const y of [9.3, 12.1, 14.9, 17.7]) q(y - 0.04, y + 0.04, 0.03, 'metal', NEGRO);
    q(B1 - 0.1, B1 + 0.12, 0.04, 'metal', NEGRO);
    q(HG - 0.2, HG, 0.05, 'metal', NEGRO);
    cuad([a[0], HG, a[1] - 0.05], [b[0], HG, b[1] - 0.05], [b[0], HG, 4], [a[0], HG, 4], 'metal', 0x3a3c3f);
  }
  for (let i = 0; i <= N; i++) {
    const x = Math.min(Math.max(pts[i][0], 5.25), 10.35);
    caja(x - 0.05, x + 0.05, B1 - 0.1, HG, pts[i][1] - 0.1, pts[i][1] + 0.05, 'metal', NEGRO);
  }
  pano('fondo', 5.2, 10.4, H, HG, 4, 'metal', 0x3a3c3f);

  // ---------- right tower ----------
  caja(10.4, 13.6, B0, HD, -0.15, 4, 'ladrillo', LAD);
  techo(10.6, 13.4, 0.05, 3.8, HD - 0.005 + 0.004, 'concreto', TECHO);
  caja(10.4, 13.6, B0, B0 + 0.12, -0.2, -0.15, 'concreto', 0x9a8172);

  // ---------- right wing ----------
  caja(13.6, 16.3, B0, H, 0.9, 1.05, 'ladrillo', LAD);
  caja(13.6, 16.3, B0, H, 1.05, 4, 'concreto', GRIS);
  for (const c of pisos)
    ventana('frente', 14.05, 15.6, c - 0.5, c + 0.5, 0.9, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 2, ny: 1});
  // white frame: beam, pillar and side wall
  caja(13.6, 16.3, B0, B1 + 0.1, 0.3, 0.9, 'liso', BLANCO);
  caja(15.3, 16.3, 0, B0, 0.3, 1.3, 'liso', BLANCO);
  caja(16.05, 16.3, 0, B0, 1.3, 4, 'liso', BLANCO);

  // ---------- white sign band ----------
  caja(1.9, 10.4, B0, B1, 0, 4, 'liso', BLANCO);
  aviso('frente', 3.6, 9.4, 5.42, 6.28, -0.03, 'CENTRO COMERCIAL EL CARACOL', {fondo: BLANCO, tinta: 0x1c1c1e});

  // soffits of the overhang
  cuad([0.3, B0, 1.6], [4.6, B0, 1.6], [4.6, B0, 8], [0.3, B0, 8], 'liso', 0xc9c7c1);
  cuad([1.9, B0, 0], [10.4, B0, 0], [10.4, B0, 1.6], [1.9, B0, 1.6], 'liso', 0xd2d0ca);
  cuad([4.6, B0, 1.6], [10.4, B0, 1.6], [10.4, B0, 4], [4.6, B0, 4], 'liso', 0xd2d0ca);
  cuad([10.4, B0, -0.15], [13.6, B0, -0.15], [13.6, B0, 4], [10.4, B0, 4], 'liso', 0xc9c7c1);
  cuad([13.6, B0, 0.3], [16.3, B0, 0.3], [16.3, B0, 4], [13.6, B0, 4], 'liso', 0xd2d0ca);

  // ---------- ground floor ----------
  // brick pillars
  caja(10.45, 11.7, 0, B0, 0, 1.3, 'ladrillo', 0x9a6a50);
  caja(12.7, 13.4, 0, B0, 0.5, 1.3, 'ladrillo', 0x9a6a50);
  caja(4.6, 5.4, 0, B0, 2.8, 4, 'ladrillo', LAD);
  // recessed brick front
  caja(5.4, 16.05, 0, B0, 3.85, 4, 'ladrillo', LAD2);
  // entrance steps
  caja(5.4, 13.4, 0, 0.14, 2.9, 3.85, 'concreto', 0xa39c92);
  caja(5.4, 13.4, 0.14, 0.28, 3.3, 3.85, 'concreto', 0xa39c92);
  // doors and shopfront
  ventana('frente', 5.5, 7.6, 0.28, 2.65, 3.85, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 7.6, 10.5, 0.28, 2.65, 3.85, {vidrio: 0x20262b, marco: NEGRO, nx: 4, ny: 1});
  pano('frente', 6.35, 6.7, 1.1, 2.2, 3.76, 'liso', 0xdedede);
  ventana('frente', 11.3, 13.1, 0.28, 2.65, 3.85, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  // mezzanine glazing
  ventana('frente', 5.5, 10.5, 3.65, 5.05, 3.85, {vidrio: VID, marco: NEGRO, nx: 5, ny: 1});
  ventana('frente', 11.3, 13.1, 3.65, 5.05, 3.85, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  // right-hand shop window
  ventana('frente', 13.8, 15.7, 0.9, 2.8, 3.85, {vidrio: 0x20262b, marco: NEGRO, nx: 2, ny: 1});
  pano('frente', 13.9, 15.6, 1.0, 1.5, 3.76, 'liso', 0x2553a0);
  // blue notice board on the main pillar
  caja(10.7, 11.45, 1.65, 2.3, -0.06, 0, 'metal', 0x33383d);
  pano('frente', 10.76, 11.39, 1.71, 2.24, -0.08, 'liso', 0x4d86bd);
  // left vehicle passage: side wall and rolling gate
  pano('izq', 4, 8, 0, B0, 4.58, 'ladrillo', LAD2);
  pano('frente', 0.3, 4.58, 0, B0, 7.97, 'ladrillo', LAD2);
  caja(0.6, 4.3, 0, 3.2, 7.86, 7.97, 'metal', 0x4a352c);
  for (let i = 1; i < 10; i++)
    pano('frente', 0.6, 4.3, i * 0.32, i * 0.32 + 0.05, 7.84, 'metal', 0x2f221d);

  // ---------- roof ----------
  techo(0.25, 16.05, 4.1, 19.75, H + 0.02, 'concreto', TECHO);
  caja(0, 0.2, H, H + 0.35, 4, 20, 'concreto', GRIS);
  caja(16.1, 16.3, H, H + 0.35, 4, 20, 'concreto', GRIS);
  caja(0.2, 16.1, H, H + 0.35, 19.8, 20, 'concreto', GRIS);
  // atrium skylight
  inclinado(5.6, 10.2, H, 5, 20.2, 8, 'vidrio', 0x53616a);
  inclinado(5.6, 10.2, H, 11, 20.2, 8, 'vidrio', 0x53616a);
  for (const x of [5.6, 10.2])
    cuad([x, H, 5], [x, H, 11], [x, 20.2, 8], [x, 20.2, 8], 'metal', 0x4a4d50);
  // stair head
  caja(11.5, 15, H, 20.45, 14, 18, 'concreto', 0x8d8a84);
  baranda('frente', 14.2, 16.1, H, 1.0, {alto: 0.35, color: 0x2c2c2e, cada: 0.6});

  // ---------- rear facade ----------
  rejilla(0.8, 15.5, 7.0, 18.2, 5, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.8});
  rejilla(0.8, 15.5, 0.3, 6.2, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.8, margenY: 0.8});
}
