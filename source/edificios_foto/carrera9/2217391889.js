export const medidas = { ancho: 6.0, fondo: 16.9, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5640, LAD2 = 0xa8583f, BLANCO = 0xe4e2dc, CREMA = 0xc9b797, BEIGE = 0xb5a27f;
  const REV = 0xb9b2a4, TEJA = 0x9c4f38, TEJA2 = 0x7f3e2d, VID = 0x33414a, GRIS = 0x9b978f;
  const S = 0.25; // the street front is oblique: z grows 0.25 m per metre of x

  // prism over a quadrilateral footprint [[x,z] x4]
  function prisma(p, y0, y1, mat, col, colTapa){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const t = colTapa === undefined ? col : colTapa;
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, t);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  // block parallel to the oblique front; d = distance behind the lot line
  function ob(u0, u1, y0, y1, d0, d1, mat, col){
    prisma([[u0, d0 + S * u0], [u1, d0 + S * u1], [u1, d1 + S * u1], [u0, d1 + S * u0]], y0, y1, mat, col);
  }
  function obPano(u0, u1, y0, y1, d, mat, col){
    cuad([u0, y0, d + S * u0], [u1, y0, d + S * u1], [u1, y1, d + S * u1], [u0, y1, d + S * u0], mat, col);
  }
  function vent(u0, u1, y0, y1, d, nx, ny, col){
    const g = 0.07, f = d - 0.07, b = d + 0.02;
    obPano(u0, u1, y0, y1, d - 0.025, 'vidrio', VID);
    ob(u0, u1, y0, y0 + g, f, b, 'metal', col);
    ob(u0, u1, y1 - g, y1, f, b, 'metal', col);
    ob(u0, u0 + g, y0, y1, f, b, 'metal', col);
    ob(u1 - g, u1, y0, y1, f, b, 'metal', col);
    for (let i = 1; i < nx; i++){
      const u = u0 + (u1 - u0) * i / nx;
      ob(u - 0.025, u + 0.025, y0, y1, f + 0.02, b, 'metal', col);
    }
    for (let j = 1; j < ny; j++){
      const y = y0 + (y1 - y0) * j / ny;
      ob(u0, u1, y - 0.025, y + 0.025, f + 0.02, b, 'metal', col);
    }
  }

  // ---------- main volumes ----------
  const DB = 1.9, DA = 1.15, XR = 5.94, ZB = 13.5, XB = 5.8;
  ob(0.02, XR, 0, 0.08, 0.03, DB + 0.1, 'concreto', GRIS); // front yard
  prisma([[0.02, DB], [XR, DB + S * XR], [XB, ZB], [0.02, ZB]], 0, 2.75, 'liso', CREMA);
  prisma([[0.02, DA], [XR, DA + S * XR], [XB, ZB], [0.02, ZB]], 2.7, 5.7, 'concreto', REV);

  // upper facade: brick skin and pale bands
  ob(0.02, XR, 2.95, 5.5, DA - 0.05, DA + 0.02, 'ladrillo', LAD);
  ob(0.02, XR, 2.66, 2.95, DA - 0.12, DA + 0.05, 'liso', BLANCO);
  ob(0.02, XR, 5.45, 5.7, DA - 0.1, DA + 0.05, 'liso', BLANCO);

  // upper windows
  const W = [[0.55, 2.45], [3.35, 5.4]];
  for (const w of W){
    vent(w[0], w[1], 3.75, 5.1, DA - 0.05, 3, 1, BLANCO);
    ob(w[0] - 0.1, w[1] + 0.1, 3.62, 3.75, DA - 0.18, DA, 'liso', BLANCO);
    ob(w[0] - 0.1, w[1] + 0.1, 5.1, 5.2, DA - 0.12, DA, 'liso', BLANCO);
  }

  // ---------- ground floor ----------
  // white garage door with ribs
  ob(0.25, 2.45, 0.08, 2.35, DB - 0.05, DB + 0.02, 'metal', BLANCO);
  for (let i = 0; i <= 8; i++){
    const u = 0.28 + i * 0.265;
    ob(u, u + 0.04, 0.08, 2.35, DB - 0.09, DB - 0.04, 'metal', 0xcfcdc6);
  }
  // entrance door
  ob(2.7, 3.55, 0.08, 2.2, DB - 0.06, DB + 0.02, 'metal', 0x6b4a36);
  vent(2.82, 3.43, 1.35, 2.05, DB - 0.06, 2, 1, BEIGE);
  ob(2.62, 3.63, 2.2, 2.3, DB - 0.09, DB + 0.02, 'liso', BLANCO);
  // window with beige grille
  vent(3.95, 5.6, 0.85, 2.25, DB, 4, 3, BEIGE);
  ob(3.88, 5.67, 0.75, 0.85, DB - 0.12, DB + 0.02, 'liso', BLANCO);
  ob(3.7, XR, 0.08, 0.6, DB - 0.04, DB + 0.02, 'ladrillo', LAD2);

  // ---------- street fence ----------
  const F0 = 0.04, F1 = 0.12;
  // white gate
  for (const u of [0.02, 0.76, 1.46]) ob(u, u + 0.07, 0, 2.0, F0 - 0.02, F1 + 0.02, 'metal', BLANCO);
  ob(0.05, 1.5, 0.08, 0.6, F0 + 0.02, F1 - 0.02, 'metal', BLANCO);
  for (const y of [0.6, 1.3, 1.9]) ob(0.05, 1.5, y, y + 0.05, F0, F1, 'metal', BLANCO);
  for (let i = 1; i < 12; i++){
    const u = 0.05 + i * 0.12;
    ob(u, u + 0.03, 0.6, 2.0, F0 + 0.02, F1 - 0.02, 'metal', BLANCO);
  }
  // brick wall with white grille panel
  ob(1.53, 3.1, 0, 1.3, 0.03, 0.2, 'ladrillo', LAD2);
  ob(1.53, 3.1, 1.3, 1.37, 0.02, 0.22, 'concreto', GRIS);
  obPano(2.05, 2.98, 0.45, 1.15, 0.022, 'liso', 0x77736d);
  for (let i = 0; i <= 6; i++){
    const u = 2.05 + i * 0.15;
    ob(u, u + 0.03, 0.45, 1.15, 0.005, 0.035, 'metal', BLANCO);
  }
  for (let j = 0; j <= 4; j++){
    const y = 0.45 + j * 0.168;
    ob(2.05, 2.98, y, y + 0.03, 0.005, 0.035, 'metal', BLANCO);
  }
  for (let i = 0; i <= 11; i++){
    const u = 1.56 + i * 0.136;
    ob(u, u + 0.03, 1.35, 1.95, 0.08, 0.12, 'metal', BLANCO);
  }
  ob(1.53, 3.1, 1.9, 1.95, 0.07, 0.13, 'metal', BLANCO);
  // beige fence
  ob(3.1, XR, 0, 0.35, 0.03, 0.18, 'concreto', BEIGE);
  for (let k = 0; k <= 4; k++){
    const u = 3.1 + k * 0.69;
    ob(u, u + 0.08, 0, 1.9, 0.04, 0.14, 'metal', BEIGE);
  }
  for (const y of [0.45, 1.1, 1.75]) ob(3.1, XR, y, y + 0.05, 0.06, 0.12, 'metal', BEIGE);
  for (let i = 1; i < 23; i++){
    const u = 3.12 + i * 0.121;
    ob(u, u + 0.03, 0.33, 1.85, 0.07, 0.11, 'metal', BEIGE);
  }
  // side walls of the front yard
  prisma([[0.02, 0.1], [0.12, 0.125], [0.12, 2.0], [0.02, 2.0]], 0, 1.9, 'concreto', REV);
  prisma([[5.82, 1.6], [5.94, 1.63], [5.94, 3.5], [5.82, 3.5]], 0, 1.9, 'concreto', REV);

  // ---------- clay tile gable roof ----------
  const zf = u => 0.75 + S * u, ZR = 8, YE = 5.7, YR = 7.2, ZE = 13.75;
  const xe = 5.94, xr = 5.88, xb = 5.8;
  cuad([0.02, YE, zf(0)], [xe, YE, zf(xe)], [xr, YR, ZR], [0.02, YR, ZR], 'liso', TEJA);
  cuad([0.02, YR, ZR], [xr, YR, ZR], [xb, YE, ZE], [0.02, YE, ZE], 'liso', TEJA);
  // eaves soffits and fascia
  ob(0.02, xe, YE - 0.1, YE + 0.03, 0.75, DA + 0.05, 'liso', BLANCO);
  caja(0.02, xb, YE - 0.1, YE + 0.02, ZB - 0.05, ZE, 'liso', BLANCO);
  // gable ends
  cuad([0.03, YE, zf(0)], [0.03, YE, ZR], [0.03, YE, ZE], [0.03, YR, ZR], 'concreto', REV);
  cuad([xe - 0.01, YE, zf(xe)], [xr - 0.01, YE, ZR], [xb - 0.01, YE, ZE], [xr - 0.01, YR, ZR], 'concreto', REV);
  // tile ribs
  for (let i = 0; i < 20; i++){
    const u = 0.08 + i * 0.295, v = u + 0.09;
    cuad([u, YE + 0.035, zf(u)], [v, YE + 0.035, zf(v)], [v, YR + 0.035, ZR], [u, YR + 0.035, ZR], 'liso', TEJA2);
    cuad([u, YR + 0.035, ZR], [v, YR + 0.035, ZR], [v, YE + 0.035, ZE], [u, YE + 0.035, ZE], 'liso', TEJA2);
  }
  caja(0.02, xr, YR - 0.08, 7.3, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);

  // ---------- back ----------
  caja(0.02, 2.95, 0, 2.6, ZB - 0.05, 16.75, 'concreto', REV);
  caja(0.02, 2.95, 2.6, 2.72, ZB - 0.05, 16.78, 'concreto', GRIS);
  caja(2.9, 5.76, 0, 0.08, ZB - 0.05, 15.28, 'concreto', GRIS);
  caja(2.9, 5.76, 0, 2.3, 15.12, 15.28, 'ladrillo', LAD);
  caja(5.62, 5.76, 0, 2.3, ZB - 0.05, 15.28, 'ladrillo', LAD);
  ventana('fondo', 0.6, 2.2, 3.7, 5.0, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 3.5, 5.1, 3.7, 5.0, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 3.3, 5.2, 0.1, 2.2, ZB, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 0.8, 2.1, 1.1, 2.1, 16.75, {vidrio: VID, marco: BLANCO, nx: 2});
}
