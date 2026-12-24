export const medidas = { ancho: 14.7, fondo: 29.4, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe6dec6, CLARO = 0xeee8d6, ROJO = 0x8c4a3d, BLANCO = 0xe9e9e4;
  const VID = 0x596872, PERSIANA = 0xa3aaa8, OSCURO = 0x33363a, GRIS = 0x8d8b85, AZUL = 0x1f62b5;
  const XL = 0.1, XR = 14.1, XC = 12.7, ZC = 1.4, ZF = 29.2;
  const PISO = 2.75, S0 = 5.9, YB = 2.55, YT = 16.15;

  // Building footprint (chamfered front-right corner, light well on the left)
  function planta(e, y0, y1, zf, mat, col){
    caja(XL, XC, y0, y1, zf, ZC, mat, col);
    caja(XL, XR + e, y0, y1, ZC, 12.1, mat, col);
    caja(2.8, XR + e, y0, y1, 12.1, 17.5, mat, col);
    caja(XL, XR + e, y0, y1, 17.5, ZF, mat, col);
    const a = [XC, -e], b = [XR + e, ZC], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    for (const y of [y0, y1]) {
      cuad([XC, y, ZC], [a[0], y, a[1]], [m[0], y, m[1]], [b[0], y, b[1]], mat, col);
    }
  }

  // Projecting body with chamfered ends, on the front or right side
  function saliente(cara, a0, a1, y0, y1, d, mat, col){
    const c = 0.35;
    const P = cara === 'frente'
      ? (a, y, o) => [a, y, -o]
      : (a, y, o) => [XR + o, y, a];
    cuad(P(a0 + c, y0, d), P(a1 - c, y0, d), P(a1 - c, y1, d), P(a0 + c, y1, d), mat, col);
    cuad(P(a0, y0, 0), P(a0 + c, y0, d), P(a0 + c, y1, d), P(a0, y1, 0), mat, col);
    cuad(P(a1, y0, 0), P(a1 - c, y0, d), P(a1 - c, y1, d), P(a1, y1, 0), mat, col);
    cuad(P(a0, y1, 0), P(a0 + c, y1, d), P(a1 - c, y1, d), P(a1, y1, 0), mat, col);
    cuad(P(a0, y0, 0), P(a0 + c, y0, d), P(a1 - c, y0, d), P(a1, y0, 0), mat, col);
  }

  // Window with one wide pane and one narrow opening pane
  function vent(cara, a0, a1, y0, y1, p, angostaIzq, vidrio){
    const w = (a1 - a0) * 0.27;
    const k = angostaIzq ? a0 + w : a1 - w;
    ventana(cara, a0, k, y0, y1, p, {vidrio: vidrio, marco: BLANCO, grosor: 0.06});
    ventana(cara, k, a1, y0, y1, p, {vidrio: vidrio, marco: BLANCO, grosor: 0.06});
  }

  // ---------- Volumes ----------
  planta(0, 0, YB, 0.6, 'liso', CREMA);
  pano('izq', 0, 0.6, 0, YB, XC, 'liso', CREMA);
  planta(0, YB, YT, 0, 'liso', CREMA);
  planta(0.12, 2.6, 2.75, -0.12, 'liso', ROJO);

  // ---------- Ground floor ----------
  const pilares = [[0.1, 0.3], [2.6, 3.35], [6.1, 6.45], [8.5, 8.75], [10.9, 11.2], [12.45, 12.7]];
  for (const q of pilares) caja(q[0], q[1], 0, YB, 0, 0.6, 'liso', CREMA);
  caja(0.1, 12.7, 2.2, YB, 0, 0.6, 'liso', CREMA);
  // Garage behind a white barred gate
  pano('frente', 0.3, 2.6, 0, 2.2, 0.58, 'liso', OSCURO);
  baranda('frente', 0.3, 2.6, 0, 0.12, {alto: 2.15, color: BLANCO, cada: 0.14});
  aviso('frente', 1.0, 1.9, 1.45, 1.85, 0.04, 'GARAJE', {fondo: 0xb59a5a, tinta: 0x2a2520});
  aviso('frente', 2.75, 3.15, 1.6, 1.8, -0.02, '97', {fondo: 0x2c4e78, tinta: 0xffffff});
  // Drugstore
  ventana('frente', 3.35, 4.25, 0, 2.2, 0.6, {vidrio: 0x3c5f86, marco: AZUL, grosor: 0.1});
  ventana('frente', 4.25, 6.1, 0, 2.2, 0.6, {vidrio: 0x4a5c6b, marco: AZUL, grosor: 0.1, nx: 2, ny: 2});
  caja(3.75, 6.25, 1.95, 2.58, -0.14, 0, 'liso', AZUL);
  aviso('frente', 3.8, 5.55, 2.27, 2.55, -0.16, 'Droguería', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 3.8, 5.55, 1.98, 2.27, -0.16, 'V&C 97', {fondo: AZUL, tinta: 0xffffff});
  caja(5.83, 5.93, 2.06, 2.48, -0.17, -0.14, 'liso', 0xffffff);
  caja(5.67, 6.09, 2.22, 2.32, -0.17, -0.14, 'liso', 0xffffff);
  // Other shops, with white grilles
  ventana('frente', 6.45, 8.5, 0, 2.2, 0.6, {vidrio: 0x414a50, marco: BLANCO, nx: 3});
  ventana('frente', 8.75, 10.9, 0, 2.2, 0.6, {vidrio: 0x414a50, marco: BLANCO, nx: 3});
  ventana('frente', 11.2, 12.45, 0, 2.2, 0.6, {vidrio: 0x2f3538, marco: OSCURO, nx: 2});
  baranda('frente', 6.45, 8.5, 0, 0.15, {alto: 1.7, color: BLANCO, cada: 0.17});
  baranda('frente', 8.75, 10.9, 0, 0.15, {alto: 1.7, color: BLANCO, cada: 0.17});
  caja(10.95, 12.68, 2.08, 2.55, -0.12, 0, 'liso', 0x292724);
  aviso('frente', 11.0, 12.63, 2.12, 2.51, -0.14, 'LA PE', {fondo: 0x292724, tinta: 0xe8dfc8});

  // ---------- Main facade ----------
  // [bay start, bay end, window start, window end, projection, narrow pane on left]
  const bahias = [
    [0.1, 3.6, 0.85, 2.9, 0.65, false],
    [3.6, 7.2, 4.2, 6.5, 0.28, true],
    [7.2, 10.5, 7.85, 9.9, 0.65, true],
    [10.5, 12.7, 10.75, 12.4, 0.28, true]
  ];
  // First upper floor: larger windows in a flat wall
  const grandes = [[0.7, 3.3, false], [3.8, 6.4, false], [7.6, 10.1, true], [10.5, 12.5, true]];
  for (const g of grandes) vent('frente', g[0], g[1], 2.95, 4.8, 0, g[2], PERSIANA);

  for (let k = 0; k < 4; k++) {
    const s = S0 + k * PISO;
    for (let b = 0; b < 4; b++) {
      const q = bahias[b];
      saliente('frente', q[0], q[1], s - 0.78, s, q[4], 'liso', CLARO);
      saliente('frente', q[0], q[1], s, s + 0.1, q[4] + 0.05, 'liso', ROJO);
      if (k === 3) continue;
      let p = 0;
      if ((b === 0 && k === 1) || (b === 3 && k === 2)) {
        // Enclosed projecting bay
        p = -(q[4] - 0.04);
        saliente('frente', q[0], q[1], s + 0.1, s + 1.97, q[4] - 0.04, 'liso', CREMA);
      }
      vent('frente', q[2], q[3], s + 0.14, s + 1.62, p, q[5], (b + k) % 2 === 0 ? PERSIANA : VID);
    }
  }

  // Glazed top floor
  const yA = S0 + 3 * PISO + 0.12, yZ = 15.98;
  const ático = [[0.35, 3.4, 3], [3.75, 7.0, 4], [7.4, 10.3, 4], [10.65, 12.6, 3]];
  for (const q of ático) {
    ventana('frente', q[0], q[1], yA, yZ, 0, {vidrio: 0x6b7a82, marco: 0x55534f, nx: q[2], grosor: 0.06});
  }
  for (const x of [3.48, 7.1, 10.38]) caja(x, x + 0.2, yA, YT, -0.22, 0, 'liso', CLARO);

  // Chamfered corner: glass, mullions and red bands
  const dg = 0.05;
  function esquina(t0, t1, y0, y1, o, mat, col){
    const A = [XC + 1.4 * t0 + o, 1.4 * t0 - o], B = [XC + 1.4 * t1 + o, 1.4 * t1 - o];
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], mat, col);
  }
  esquina(0.05, 0.95, yA, yZ, dg, 'vidrio', 0x6b7a82);
  for (const t of [0.05, 0.34, 0.63, 0.92]) esquina(t, t + 0.03, yA, yZ, dg + 0.02, 'metal', 0x55534f);
  esquina(0.05, 0.95, yA, yA + 0.06, dg + 0.02, 'metal', 0x55534f);
  esquina(0.05, 0.95, yZ - 0.06, yZ, dg + 0.02, 'metal', 0x55534f);
  esquina(0, 1, yA - 0.12, yA, dg, 'liso', ROJO);
  // Ground-floor glass at the corner
  esquina(0.15, 0.85, 0.3, 2.2, dg, 'vidrio', 0x3a4246);

  // ---------- Right side ----------
  const lado = [
    [1.6, 5.9, 0.5], [5.9, 10.2, 0.25], [10.2, 14.5, 0.5],
    [14.5, 18.8, 0.25], [18.8, 23.1, 0.5], [23.1, 27.4, 0.25]
  ];
  for (let b = 0; b < lado.length; b++) {
    const q = lado[b], w0 = q[0] + 0.9, w1 = q[1] - 0.9;
    vent('der', w0, w1, 2.95, 4.7, XR, b % 2 === 0, PERSIANA);
    if (b < 3) {
      ventana('der', w0, w1, 0.5, 2.2, XR, {vidrio: 0x3a4246, marco: BLANCO, nx: 3});
    } else {
      ventana('der', w0 + 0.4, w1 - 0.4, 1.4, 2.2, XR, {vidrio: 0x3a4246, marco: BLANCO, nx: 2});
    }
    for (let k = 0; k < 4; k++) {
      const s = S0 + k * PISO;
      saliente('der', q[0], q[1], s - 0.78, s, q[2], 'liso', CLARO);
      saliente('der', q[0], q[1], s, s + 0.1, q[2] + 0.05, 'liso', ROJO);
      if (k < 3) {
        vent('der', w0, w1, s + 0.14, s + 1.62, XR, b % 2 === 0, (b + k) % 2 ? PERSIANA : VID);
      } else {
        ventana('der', q[0] + 0.25, q[1] - 0.25, yA, yZ, XR, {vidrio: 0x6b7a82, marco: 0x55534f, nx: 4, grosor: 0.06});
      }
    }
  }

  // ---------- Back ----------
  for (let k = 0; k < 5; k++) {
    const y = 3.35 + k * PISO;
    rejilla(0.6, 13.6, y, y + 1.45, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: (i + k) % 2 ? VID : PERSIANA, marco: BLANCO, nx: 2});
    }, {margenX: 0.55, margenY: 0});
  }
  ventana('fondo', 6.2, 7.4, 0, 2.15, ZF, {vidrio: 0x3a4246, marco: GRIS});

  // ---------- Light well on the left party wall ----------
  for (let k = 0; k < 5; k++) {
    const y = 3.45 + k * PISO;
    ventana('izq', 12.8, 14.4, y, y + 1.3, 2.8, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('izq', 15.2, 16.8, y, y + 1.3, 2.8, {vidrio: VID, marco: BLANCO, nx: 2});
  }

  // ---------- Roof ----------
  planta(0.24, YT, YT + 0.12, -0.24, 'liso', ROJO);
  planta(0.16, YT + 0.12, YT + 0.24, -0.16, 'concreto', 0xb5b1a6);
  const R = YT + 0.24;
  // Low perimeter parapets
  caja(XL, XL + 0.15, R, R + 0.4, 0.3, 12.1, 'liso', CREMA);
  caja(XL, XL + 0.15, R, R + 0.4, 17.5, ZF, 'liso', CREMA);
  caja(XL, XR, R, R + 0.4, ZF - 0.15, ZF, 'liso', CREMA);
  caja(XR - 0.15, XR, R, R + 0.4, 5, ZF, 'liso', CREMA);
  // Stair and machine room
  caja(5.2, 9.2, R, 18.2, 13, 17.2, 'liso', CREMA);
  caja(5.05, 9.35, 18.2, 18.32, 12.85, 17.35, 'liso', ROJO);
  ventana('frente', 6.2, 8.2, 17.0, 17.8, 13, {vidrio: VID, marco: BLANCO, nx: 2});
  // Skylights
  caja(4.2, 5.8, R, R + 0.25, 7, 8.6, 'metal', GRIS);
  techo(4.3, 5.7, 7.1, 8.5, R + 0.27, 'vidrio', 0x7b8a92);
  caja(9, 10.6, R, R + 0.25, 21, 22.6, 'metal', GRIS);
  techo(9.1, 10.5, 21.1, 22.5, R + 0.27, 'vidrio', 0x7b8a92);
  // Satellite dish and antennas near the front
  caja(7.2, 7.28, R, 17.5, 2.2, 2.28, 'metal', GRIS);
  cuad([6.85, 17.15, 2.12], [7.6, 17.15, 2.12], [7.6, 17.8, 2.4], [6.85, 17.8, 2.4], 'metal', 0x9a9a98);
  caja(9.9, 9.96, R, 18.0, 2.5, 2.56, 'metal', GRIS);
  caja(9.4, 10.46, 17.9, 17.95, 2.5, 2.56, 'metal', GRIS);
  caja(6.0, 6.05, R, 18.55, 3.0, 3.05, 'metal', GRIS);
  caja(5.6, 6.45, 18.2, 18.25, 3.0, 3.05, 'metal', GRIS);
}
