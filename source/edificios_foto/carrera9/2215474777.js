export const medidas = { ancho: 3.4, fondo: 14, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5f45, CR = 0xcdb886, MARCO = 0xdedcd3, VID = 0x66747b;
  const CUB = 0xa9a79f, REM = 0xb9b2a4, TUBO = 0xd8d5cb, ZOC = 0x7d7468;
  const N = 6, H = 2.53, YR = N * H; // six storeys, eaves at 15.18
  const T1 = 16.2, T2 = 15.9, T3 = 15.55; // stepped parapets of the side wall

  // ---------- main volumes ----------
  caja(1.3, 3.4, 0, YR, 0.1, 6, 'ladrillo', BR);
  caja(0.8, 3.4, 0, YR, 6, 14, 'ladrillo', BR);

  // ---------- left wall, front section (x = 1.2) ----------
  const s1a = 2.3, s1b = 2.8, s2a = 4.7, s2b = 5.2;
  caja(1.2, 1.3, 0, YR, 0.1, s1a, 'ladrillo', BR);
  caja(1.2, 1.3, 0, YR, s1b, s2a, 'ladrillo', BR);
  caja(1.2, 1.3, 0, YR, s2b, 6, 'ladrillo', BR);
  caja(1.2, 1.3, 14.7, YR, s2a, s2b, 'ladrillo', BR);
  // recessed cream strips
  caja(1.27, 1.3, 0, YR, s1a, s1b, 'liso', CR);
  caja(1.27, 1.3, 0, 14.7, s2a, s2b, 'liso', CR);
  // parapets
  caja(1.2, 1.42, YR, T1, 0.1, s1a, 'ladrillo', BR);
  caja(1.27, 1.42, YR, T2, s1a, s1b, 'liso', CR);
  caja(1.2, 1.42, YR, T2, s1b, 6, 'ladrillo', BR);
  // narrow windows in the strips
  for (let i = 0; i < N; i++) {
    const y = i * H;
    ventana('izq', s1a + 0.03, s1b - 0.03, y + 0.85, y + 2.3, 1.27,
      {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.04, ny: 2});
    ventana('izq', s2a + 0.03, s2b - 0.03, y + 1.3, y + 2.15, 1.27,
      {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.04});
  }

  // ---------- left wall, rear section (oblique, follows the lot) ----------
  const L = z => 0.0875 * (z - 6);
  const obl = (za, zb, y0, y1, d, mat, col) =>
    cuad([L(za) + d, y0, za], [L(zb) + d, y0, zb], [L(zb) + d, y1, zb], [L(za) + d, y1, za], mat, col);
  const s3a = 8.0, s3b = 8.5, s4a = 10.9, s4b = 11.4;
  obl(6, s3a, 0, T2, 0, 'ladrillo', BR);
  obl(s3b, s4a, 0, T2, 0, 'ladrillo', BR);
  obl(s4b, 14, 0, T3, 0, 'ladrillo', BR);
  obl(s3a, s3b, 14.7, T2, 0, 'ladrillo', BR);
  obl(s3a, s3b, 0, 14.7, 0.08, 'liso', CR);
  obl(s4a, s4b, 0, T3, 0.08, 'liso', CR);
  // strip reveals
  const reveals = [[s3a, 14.7], [s3b, 14.7], [s4a, T2], [s4b, T3]];
  for (const [z, t] of reveals)
    cuad([L(z), 0, z], [L(z) + 0.08, 0, z], [L(z) + 0.08, t, z], [L(z), t, z], 'ladrillo', BR);
  cuad([L(s3a), 14.7, s3a], [L(s3a) + 0.08, 14.7, s3a], [L(s3b) + 0.08, 14.7, s3b], [L(s3b), 14.7, s3b], 'ladrillo', BR);
  // strip windows
  for (let i = 0; i < N; i++) {
    const y = i * H;
    obl(s3a + 0.03, s3b - 0.03, y + 1.3, y + 2.15, 0.06, 'liso', MARCO);
    obl(s3a + 0.08, s3b - 0.08, y + 1.35, y + 2.1, 0.045, 'vidrio', VID);
    obl(s4a + 0.03, s4b - 0.03, y + 0.95, y + 2.3, 0.06, 'liso', MARCO);
    obl(s4a + 0.08, s4b - 0.08, y + 1.0, y + 1.6, 0.045, 'vidrio', VID);
    obl(s4a + 0.08, s4b - 0.08, y + 1.65, y + 2.25, 0.045, 'vidrio', VID);
  }
  // thickness of the oblique parapet
  const W = 0.22;
  const tramos = [[6, s4a, T2], [s4a, 14, T3]];
  for (const [za, zb, t] of tramos) {
    obl(za, zb, YR, t, W, 'ladrillo', BR);
    cuad([L(za), t, za], [L(za) + W, t, za], [L(zb) + W, t, zb], [L(zb), t, zb], 'concreto', REM);
    for (const z of [za, zb])
      cuad([L(z), YR, z], [L(z) + W, YR, z], [L(z) + W, t, z], [L(z), t, z], 'ladrillo', BR);
  }
  // return walls closing the wedge, front and back
  cuad([0, 0, 6], [1.3, 0, 6], [1.3, YR, 6], [0, YR, 6], 'ladrillo', BR);
  cuad([0.22, YR, 6], [1.42, YR, 6], [1.42, T2, 6], [0.22, T2, 6], 'ladrillo', BR);
  cuad([0.7, 0, 14], [0.8, 0, 14], [0.8, YR, 14], [0.7, YR, 14], 'ladrillo', BR);
  // flat roof over the wedge
  cuad([0, YR, 6], [0.8, YR, 6], [0.8, YR, 14], [0.7, YR, 14], 'concreto', CUB);

  // ---------- main facade ----------
  caja(1.47, 2.92, 0.3, YR - 0.05, 0.06, 0.1, 'liso', CR);
  caja(1.3, 3.4, 0, 0.3, 0.04, 0.1, 'concreto', ZOC);
  for (let i = 0; i < N; i++) {
    const y = i * H;
    ventana('frente', 1.52, 2.87, y + 0.85, y + 2.35, 0.06,
      {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3});
    caja(1.49, 2.9, y + 0.78, y + 0.85, -0.02, 0.06, 'concreto', REM);
  }
  // downpipe beside the window bay
  caja(2.98, 3.08, 0, YR, 0, 0.1, 'metal', TUBO);
  for (let i = 1; i < N; i++)
    caja(2.95, 3.11, i * H, i * H + 0.05, -0.02, 0.1, 'metal', TUBO);

  // ---------- back facade ----------
  for (let i = 0; i < N; i++) {
    const y = i * H;
    if (i === 0) {
      caja(1.0, 1.85, 0, 2.1, 13.95, 13.99, 'metal', 0x6b3a34);
      pano('fondo', 1.0, 1.85, 0, 2.1, 14, 'metal', 0x6b3a34);
    } else {
      ventana('fondo', 1.0, 1.85, y + 1.0, y + 2.25, 13.95,
        {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
      pano('fondo', 1.05, 1.8, y + 1.05, y + 2.2, 14, 'vidrio', VID);
    }
    pano('fondo', 2.2, 3.15, y + 0.95, y + 2.3, 13.995, 'liso', MARCO);
    pano('fondo', 2.2, 3.15, y + 0.95, y + 2.3, 14, 'liso', MARCO);
    cuad([2.26, y + 1.01, 14], [2.65, y + 1.01, 14], [2.65, y + 2.24, 14], [2.26, y + 2.24, 14], 'vidrio', VID);
    cuad([2.7, y + 1.01, 14], [3.09, y + 1.01, 14], [3.09, y + 2.24, 14], [2.7, y + 2.24, 14], 'vidrio', VID);
  }

  // ---------- low-pitched roof behind the parapets ----------
  const YC = YR + 0.32, YE = YR + 0.06;
  inclinado(1.42, 3.4, YE, 0, YC, 7, 'concreto', CUB);
  inclinado(0.8, 1.42, YE + 0.22, 6, YC, 7, 'concreto', CUB);
  inclinado(0.8, 3.4, YC, 7, YE, 14, 'concreto', CUB);
  cuad([3.4, YR, 0.1], [3.4, YR, 14], [3.4, YE, 14], [3.4, YE, 0.1], 'ladrillo', BR);
  cuad([3.4, YE, 0.1], [3.4, YE, 7], [3.4, YE, 14], [3.4, YC, 7], 'ladrillo', BR);
  // pale eave and gutter at the front, small fascia at the back
  caja(1.42, 3.4, YR - 0.1, YR + 0.07, -0.18, 0.12, 'liso', TUBO);
  caja(0.8, 3.4, YR - 0.05, YR + 0.06, 13.9, 14, 'liso', TUBO);
  // copings on the front parapets
  techo(1.2, 1.42, 0.1, s1a, T1, 'concreto', REM);
  techo(1.2, 1.42, s1b, 6, T2, 'concreto', REM);
}
