export const medidas = { ancho: 22.7, fondo: 13.0, alto: 10.3 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x6d6c6a, GRIS_L = 0x85868a, BLANCO = 0xd3d5d6, PLATA = 0xe6e8ea;
  const VID = 0x55656b, VID2 = 0x46545a, MARCO = 0xa9adaf, OSC = 0x3c3f41;
  const XI = 0.05, XD = 22.55, ZB = 12.95;   // fascia volume limits
  const YB = 6.7, YR = 9.7, YT = 10.22;      // fascia bottom, roof, parapet top
  const CI = 1.2, CD = 22.3, CB = 12.85;     // glazed body limits

  // The main facade follows the oblique lot line
  const zf = x => 2.9 * (1 - x / 22.7);

  // Vertical prism from four [x, z] points
  function prisma(p, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  // Box parallel to the oblique facade, between offsets d0 and d1
  function ob(x0, x1, y0, y1, d0, d1, mat, col){
    prisma([[x0, zf(x0) + d0], [x1, zf(x1) + d0], [x1, zf(x1) + d1], [x0, zf(x0) + d1]], y0, y1, mat, col);
  }
  // Flat pane parallel to the facade
  function plano(x0, x1, y0, y1, d, mat, col){
    cuad([x0, y0, zf(x0) + d], [x1, y0, zf(x1) + d], [x1, y1, zf(x1) + d], [x0, y1, zf(x0) + d], mat, col);
  }

  // ---------- Main volumes ----------
  prisma([[CI, zf(CI) + 1.7], [CD, zf(CD) + 1.7], [CD, CB], [CI, CB]], 0, YB, 'concreto', 0x8b8c8b);
  prisma([[XI, zf(XI) + 0.2], [XD, zf(XD) + 0.2], [XD, ZB], [XI, ZB]], YB, YR, 'liso', GRIS);

  // Parapet
  ob(XI, XD, YR, YT, 0.2, 0.45, 'liso', GRIS);
  caja(XI, XI + 0.25, YR, YT, zf(XI) + 0.45, ZB, 'liso', GRIS);
  caja(XD - 0.25, XD, YR, YT, zf(XD) + 0.45, ZB, 'liso', GRIS);
  caja(XI + 0.25, XD - 0.25, YR, YT, ZB - 0.25, ZB, 'liso', GRIS);
  // Metal coping
  ob(XI, XD, YT, YT + 0.06, 0.14, 0.48, 'metal', 0x55565a);
  caja(XI - 0.03, XI + 0.28, YT, YT + 0.06, zf(XI) + 0.4, ZB, 'metal', 0x55565a);
  caja(XD - 0.28, XD + 0.03, YT, YT + 0.06, zf(XD) + 0.4, ZB, 'metal', 0x55565a);
  caja(XI + 0.25, XD - 0.25, YT, YT + 0.06, ZB - 0.28, ZB + 0.02, 'metal', 0x55565a);

  // Roof surface and equipment
  cuad([0.3, YR + 0.02, zf(0.3) + 0.45], [22.3, YR + 0.02, zf(22.3) + 0.45],
       [22.3, YR + 0.02, 12.7], [0.3, YR + 0.02, 12.7], 'concreto', 0x9a9a96);
  caja(5, 6.6, YR, 10.2, 9.2, 10.4, 'metal', 0xb4b7b8);
  caja(7.4, 9, YR, 10.2, 9.2, 10.4, 'metal', 0xb4b7b8);
  caja(15, 17.2, YR, 10.15, 8.4, 9.8, 'metal', 0xa8abac);
  for (let i = 0; i < 4; i++){
    caja(3 + i * 5, 4.1 + i * 5, YR, YR + 0.18, 5, 7.6, 'vidrio', 0x8fa0a6);
  }

  // Soffit with recessed downlights
  cuad([XI + 0.05, YB - 0.02, zf(XI) + 0.25], [XD - 0.05, YB - 0.02, zf(XD) + 0.25],
       [XD - 0.05, YB - 0.02, zf(XD) + 1.7], [XI + 0.05, YB - 0.02, zf(XI) + 1.7], 'liso', 0xa7a9aa);
  for (let i = 0; i < 9; i++){
    const x = 1.7 + i * 2.4;
    ob(x, x + 0.22, YB - 0.05, YB, 0.8, 1.02, 'liso', 0xfff4d8);
  }

  // Side fascia: lighter cladding on the left, with panel joints
  pano('izq', zf(XI) + 0.22, ZB - 0.02, YB + 0.02, YT - 0.02, XI - 0.015, 'liso', GRIS_L);
  for (let z = 4.4; z < 12.8; z += 1.3){
    pano('izq', z, z + 0.03, YB + 0.02, YT - 0.02, XI - 0.025, 'liso', 0x606165);
  }
  for (let z = 1.6; z < 12.8; z += 1.3){
    pano('der', z, z + 0.03, YB + 0.02, YT - 0.02, XD + 0.01, 'liso', 0x5a5a5a);
  }

  // ---------- White wave on the fascia ----------
  const W0 = 8.3, W1 = 15.3, WH = 1.95;
  const ola = x => {
    const t = Math.max(0, Math.min(1, (x - W0) / (W1 - W0)));
    return YB + 0.03 + WH * t * t * (3 - 2 * t);
  };
  const N = 28;
  for (let i = 0; i <= N; i++){
    const a = i < N ? W0 + (W1 - W0) * i / N : W1;
    const b = i < N ? W0 + (W1 - W0) * (i + 1) / N : XD;
    const ya = ola(a), yb = ola(b), za = zf(a), zb = zf(b);
    cuad([a, YB, za + 0.12], [b, YB, zb + 0.12], [b, yb, zb + 0.12], [a, ya, za + 0.12], 'liso', BLANCO);
    cuad([a, ya, za + 0.12], [b, yb, zb + 0.12], [b, yb, zb + 0.22], [a, ya, za + 0.22], 'liso', 0xeeeeee);
    cuad([a, YB, za + 0.12], [b, YB, zb + 0.12], [b, YB, zb + 0.22], [a, YB, za + 0.22], 'liso', BLANCO);
  }
  cuad([XD, YB, zf(XD) + 0.12], [XD, YB, zf(XD) + 0.22],
       [XD, YB + 0.03 + WH, zf(XD) + 0.22], [XD, YB + 0.03 + WH, zf(XD) + 0.12], 'liso', BLANCO);

  // ---------- Raised lettering ----------
  function trazo(x0, y0, x1, y1, w, d){
    const L = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
    const ux = (x1 - x0) / L, uy = (y1 - y0) / L, e = w * 0.22, h = w / 2;
    const ax = x0 - ux * e, ay = y0 - uy * e, bx = x1 + ux * e, by = y1 + uy * e;
    const c = [[ax - uy * h, ay + ux * h], [bx - uy * h, by + ux * h],
               [bx + uy * h, by - ux * h], [ax + uy * h, ay - ux * h]];
    const f = c.map(p => [p[0], p[1], zf(p[0]) + d]);
    const g = c.map(p => [p[0], p[1], zf(p[0]) + 0.22]);
    cuad(f[0], f[1], f[2], f[3], 'liso', PLATA);
    for (let i = 0; i < 4; i++){
      const j = (i + 1) % 4;
      cuad(f[i], f[j], g[j], g[i], 'liso', 0xb9bcbf);
    }
  }
  function linea(pts, w, d){
    for (let i = 0; i < pts.length - 1; i++){
      trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, d);
    }
  }
  // BYD
  linea([[1.55, 9.0], [3.15, 9.0], [3.38, 8.87], [3.38, 8.65], [3.2, 8.5]], 0.23, 0.05);
  linea([[1.75, 8.5], [3.2, 8.5], [3.45, 8.35], [3.45, 8.13], [3.2, 8.0], [1.55, 8.0]], 0.23, 0.05);
  linea([[3.8, 9.0], [3.8, 8.66], [3.98, 8.5], [5.0, 8.5], [5.2, 8.66], [5.2, 9.0]], 0.23, 0.05);
  linea([[4.55, 8.5], [4.55, 7.93]], 0.23, 0.05);
  linea([[5.6, 9.0], [6.7, 9.0], [6.98, 8.82], [6.98, 8.18], [6.7, 8.0], [5.35, 8.0]], 0.23, 0.05);
  // Niza
  linea([[19.95, 9.12], [19.95, 9.72], [20.32, 9.12], [20.32, 9.72]], 0.1, 0.12);
  linea([[20.52, 9.12], [20.52, 9.5]], 0.1, 0.12);
  linea([[20.52, 9.65], [20.52, 9.7]], 0.1, 0.12);
  linea([[20.7, 9.5], [21.0, 9.5], [20.7, 9.12], [21.0, 9.12]], 0.09, 0.12);
  linea([[21.18, 9.5], [21.47, 9.5], [21.47, 9.12], [21.18, 9.12], [21.18, 9.32], [21.47, 9.32]], 0.09, 0.12);

  // ---------- Front curtain wall ----------
  const B = 8, paso = (CD - CI) / B, YV = 5.05;
  ob(CI, CD, 0, 0.15, 1.42, 1.72, 'concreto', 0x77787a);
  for (let i = 0; i < B; i++){
    const a = CI + i * paso, m = a + paso / 2, b = a + paso;
    plano(a, m, 0.15, YV, 1.6, 'vidrio', VID);
    plano(m, b, 0.15, YV, 1.6, 'vidrio', VID);
    plano(a, b, YV + 0.22, YB, 1.6, 'vidrio', VID2);
    ob(m - 0.03, m + 0.03, 0.15, YV, 1.52, 1.7, 'metal', MARCO);
  }
  for (let i = 0; i <= B; i++){
    const x = Math.min(CD - 0.07, Math.max(CI + 0.07, CI + i * paso));
    ob(x - 0.07, x + 0.07, 0, YB, 1.42, 1.72, 'metal', MARCO);
  }
  ob(CI, CD, YV, YV + 0.22, 1.45, 1.72, 'metal', 0x8e9294);
  ob(CI, CD, 2.75, 2.82, 1.52, 1.7, 'metal', MARCO);
  ob(CI, CD, YB - 0.12, YB, 1.48, 1.72, 'metal', MARCO);

  // Entrance: white portal with double glass doors
  const E0 = CI + 5 * paso, E1 = E0 + paso;
  ob(E0 - 0.1, E0 + 0.14, 0, 3.05, 1.2, 1.72, 'liso', BLANCO);
  ob(E1 - 0.14, E1 + 0.1, 0, 3.05, 1.2, 1.72, 'liso', BLANCO);
  ob(E0 - 0.1, E1 + 0.1, 2.75, 3.05, 1.18, 1.72, 'liso', BLANCO);
  plano(E0 + 0.14, E1 - 0.14, 0.02, 2.75, 1.4, 'vidrio', 0x3f4c52);
  const EM = (E0 + E1) / 2;
  ob(EM - 0.04, EM + 0.04, 0, 2.75, 1.34, 1.7, 'metal', OSC);
  ob(EM - 0.2, EM - 0.16, 0.8, 1.7, 1.33, 1.42, 'metal', PLATA);
  ob(EM + 0.16, EM + 0.2, 0.8, 1.7, 1.33, 1.42, 'metal', PLATA);

  // White posts supporting the overhang
  ob(21.45, 21.7, 0, YB, 0.65, 0.9, 'liso', BLANCO);
  ob(22.2, 22.45, 0, YB, 0.65, 0.9, 'liso', BLANCO);
  ob(1.25, 1.43, 0, YB, 0.65, 0.83, 'metal', MARCO);

  // ---------- Left side: glazing wraps the corner ----------
  const L0 = zf(CI) + 1.75, LP = 1.85;
  for (let i = 0; i < 3; i++){
    const a = L0 + i * LP;
    ventana('izq', a, a + LP, 0.15, YV, CI, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('izq', a, a + LP, YV + 0.2, YB - 0.05, CI, {vidrio: VID2, marco: MARCO});
  }
  caja(CI - 0.1, CI + 0.02, YV, YV + 0.2, L0, L0 + 3 * LP, 'metal', 0x8e9294);
  pano('izq', L0 + 3 * LP + 0.05, CB, 0, YB, CI - 0.02, 'liso', 0x8f9193);

  // ---------- Right side: glazed return, then blank party wall ----------
  ventana('der', 1.85, 3.9, 0.15, YV, CD, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 1.85, 3.9, YV + 0.2, YB - 0.05, CD, {vidrio: VID2, marco: MARCO, nx: 2});
  pano('der', 4, CB, 0, YB, CD + 0.02, 'liso', 0xb9bbbb);

  // ---------- Back: service wall ----------
  rejilla(2, 21.5, 4.4, 5.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, CB, {vidrio: VID2, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  pano('fondo', 4, 7.2, 0, 3.2, CB + 0.03, 'metal', 0x8b8f92);
  for (let i = 1; i < 8; i++){
    pano('fondo', 4, 7.2, i * 0.4, i * 0.4 + 0.03, CB + 0.045, 'metal', 0x65696c);
  }
  pano('fondo', 17, 18, 0, 2.2, CB + 0.03, 'metal', OSC);
}
