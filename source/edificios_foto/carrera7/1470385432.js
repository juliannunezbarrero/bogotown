export const medidas = { ancho: 43.1, fondo: 33.0, alto: 48.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb87c5e, LADT = 0xa86f55, CANTO = 0x9b624b, LADPB = 0x8c4c38;
  const OSC = 0x35302d, CUB = 0x8d8981, MARCO = 0x2b2d2f, ALU = 0xa3a39e;
  const VPB = 0x3a4144, VT = 0xa7b4ba;

  // ---------- PODIUM (follows the irregular lot) ----------
  const izqX = z => 0.03 + 0.0393 * z;
  const derX = z => 41.05 + 0.0637 * z;
  const ZM = 17.0, XI = 12.25;

  function muros(zf, y0, y1, mat, col, conFrente){
    const pts = [
      [izqX(zf), zf], [izqX(ZM), ZM], [XI, ZM], [XI, 32.85],
      [32.4, 32.85], [32.5, 30.9], [derX(30.5), 30.5], [derX(zf), zf]
    ];
    const n = conFrente ? pts.length : pts.length - 1;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  }
  function losa(zf, y, mat, col){
    cuad([izqX(zf), y, zf], [izqX(ZM), y, ZM], [derX(ZM), y, ZM], [derX(zf), y, zf], mat, col);
    cuad([XI, y, ZM], [XI, y, 30.9], [32.5, y, 30.9], [derX(ZM), y, ZM], mat, col);
    cuad([32.5, y, 30.9], [derX(30.5), y, 30.5], [derX(ZM), y, ZM], [32.5, y, 30.9], mat, col);
    cuad([XI, y, 30.9], [XI, y, 32.85], [32.4, y, 32.85], [32.5, y, 30.9], mat, col);
  }

  const P = 1.3; // recessed shopfront plane
  muros(P, 0, 3.0, 'ladrillo', LADPB, true);
  muros(P, 3.0, 5.6, 'ladrillo', LAD, true);
  losa(P, 5.6, 'concreto', 0x5a544e);
  // solid cores
  caja(0.8, 41.0, 0, 5.55, 1.4, 16.9, 'ladrillo', LADPB);
  // lower brick band, flying over the recessed shops
  caja(0.1, 41.05, 3.0, 5.6, 0, 1.5, 'ladrillo', LAD);
  caja(0.1, 41.05, 5.4, 5.63, -0.03, 0.3, 'ladrillo', CANTO);
  caja(0.1, 41.05, 2.95, 3.06, -0.02, 1.3, 'concreto', 0x8f8579);
  // dark open strip of the parking level
  muros(3.4, 5.6, 6.4, 'concreto', OSC, true);
  caja(0.2, 41.05, 6.4, 6.65, 0.3, 3.6, 'concreto', 0x4a4541);
  for (let i = 0; i < 6; i++) {
    const x = 3.5 + i * 6.8;
    caja(x, x + 0.4, 5.6, 6.4, 2.2, 2.6, 'concreto', 0x4a4541);
  }
  // upper brick band and roof terrace
  muros(0, 6.4, 9.2, 'ladrillo', LAD, false);
  caja(0.05, 41.05, 6.4, 9.2, 0, 0.3, 'ladrillo', LAD);
  caja(0.05, 41.05, 8.97, 9.24, -0.03, 0.32, 'ladrillo', CANTO);
  losa(0.3, 8.1, 'concreto', CUB);

  // vertical joint, downpipe and plaque on the band
  pano('frente', 22.9, 22.95, 3.05, 5.4, -0.015, 'metal', 0x5b4438);
  caja(40.85, 40.93, 5.6, 9.1, -0.07, 0, 'metal', 0x3c4a48);
  pano('frente', 7.6, 8.35, 4.65, 5.1, -0.02, 'liso', 0xd3b7a4);
  // building name
  aviso('frente', 20.0, 21.6, 4.6, 5.05, -0.02, 'TORRE', {fondo: LAD, tinta: 0x5d3f30});
  aviso('frente', 20.4, 21.2, 4.05, 4.5, -0.02, '85', {fondo: LAD, tinta: 0x5d3f30});
  aviso('frente', 20.1, 21.5, 3.2, 3.55, -0.02, '85-40', {fondo: LAD, tinta: 0x5d3f30});
  aviso('frente', 28.0, 28.65, 3.15, 3.5, -0.02, 'KR 7', {fondo: 0x2c7a4a, tinta: 0xffffff});

  // ---------- GROUND FLOOR ----------
  // end walls and planter
  caja(0.1, 0.45, 0, 3.0, 0, P, 'ladrillo', LADPB);
  caja(40.6, 41.05, 0, 3.0, 0, P, 'ladrillo', LADPB);
  caja(0.45, 1.5, 0, 0.75, 0.5, P, 'ladrillo', LADPB);
  caja(0.42, 1.53, 0.75, 0.85, 0.47, P, 'concreto', 0x35312f);

  function pilar(a, b){ caja(a, b, 0, 3.0, P - 0.12, P, 'ladrillo', LADPB); }
  function vitrina(a, b, y0, y1, marco){
    ventana('frente', a, b, y0, y1, P, {vidrio: VPB, marco: marco || ALU, grosor: 0.07, saliente: 0.05});
  }
  function persiana(a, b, y0, y1){
    pano('frente', a, b, y0, y1, P - 0.03, 'metal', 0x8d877b);
    for (let k = 0; k < 5; k++) {
      const y = y0 + (k + 0.3) * (y1 - y0) / 5;
      pano('frente', a + 0.04, b - 0.04, y, y + 0.05, P - 0.045, 'metal', 0x3d3a36);
    }
  }
  const S = P - 0.07; // plane for vinyls on glass

  // Shop 1 (left end)
  persiana(1.6, 3.3, 2.42, 2.92);
  vitrina(1.6, 3.3, 0.1, 2.4);
  vitrina(3.3, 5.5, 0.1, 2.92);
  pilar(5.5, 5.95);
  // Shop 2, "step ahead"
  vitrina(5.95, 8.45, 0.1, 2.92);
  vitrina(8.45, 10.95, 0.1, 2.92);
  pilar(10.95, 11.45);
  // Shop 3, "Functional bootcamp"
  vitrina(11.45, 13.75, 0.1, 2.92);
  vitrina(13.75, 16.1, 0.1, 2.92);
  pilar(16.1, 16.55);
  // Shop 4
  vitrina(16.55, 18.45, 0.1, 2.92);
  vitrina(18.45, 20.2, 0.1, 2.92);
  persiana(20.2, 21.35, 2.42, 2.92);
  vitrina(20.2, 21.35, 0.05, 2.4);
  caja(20.38, 20.42, 0.9, 1.4, P - 0.11, P, 'metal', 0xc8c8c4);

  // For-sale posters
  const carteles = [4.0, 6.75, 16.95];
  for (let i = 0; i < carteles.length; i++) {
    const x = carteles[i];
    aviso('frente', x, x + 0.95, 2.35, 2.7, S, 'VENDO ARRIENDO', {fondo: 0xc9452f, tinta: 0xffffff});
    aviso('frente', x, x + 0.95, 2.0, 2.35, S, '300 912 0475', {fondo: 0xece8e2, tinta: 0x2a2a2a});
  }
  // step ahead logo
  const AZ = 0x4aa3d6, NG = 0x14181c;
  pano('frente', 8.55, 10.85, 0.65, 2.5, S, 'liso', AZ);
  pano('frente', 8.65, 10.75, 0.75, 2.4, S - 0.012, 'liso', NG);
  aviso('frente', 8.8, 10.05, 1.58, 2.25, S - 0.024, 'step', {fondo: NG, tinta: AZ});
  aviso('frente', 8.75, 10.65, 0.9, 1.55, S - 0.024, 'ahead', {fondo: NG, tinta: AZ});
  cuad([10.1, 2.2, S - 0.024], [10.25, 2.2, S - 0.024], [10.6, 1.92, S - 0.024], [10.38, 1.92, S - 0.024], 'liso', 0xe8813a);
  cuad([10.1, 1.64, S - 0.024], [10.25, 1.64, S - 0.024], [10.6, 1.92, S - 0.024], [10.38, 1.92, S - 0.024], 'liso', 0xe8813a);
  // Functional bootcamp lettering
  pano('frente', 11.9, 12.25, 2.5, 2.57, S, 'liso', 0xe6e6e2);
  aviso('frente', 11.85, 15.6, 1.88, 2.35, S, 'FUNCTIONAL', {fondo: 0x2c3235, tinta: 0xe6e6e2});
  aviso('frente', 11.85, 15.2, 1.33, 1.8, S, 'BOOTCAMP', {fondo: 0x2c3235, tinta: 0xe6e6e2});
  aviso('frente', 11.85, 14.6, 0.78, 1.25, S, 'IN BOGOTA', {fondo: 0x2c3235, tinta: 0xe6e6e2});

  // Tower lobby: frameless glass front
  for (let i = 0; i < 3; i++) {
    const a = 21.55 + i * 0.9;
    ventana('frente', a, a + 0.9, 0.04, 2.94, P, {vidrio: 0x6b7672, marco: 0x8b938f, grosor: 0.025, saliente: 0.03});
  }
  caja(23.28, 23.32, 0.9, 1.5, P - 0.1, P, 'metal', 0xd0d0cc);
  pilar(24.25, 25.5);

  // Shop "arrienda"
  vitrina(25.5, 27.45, 0.7, 2.92, 0xc9c9c4);
  aviso('frente', 26.45, 27.25, 2.05, 2.35, S, 'ARRIENDA', {fondo: 0xe9e6e2, tinta: 0xc23a2c});
  aviso('frente', 26.45, 27.25, 1.75, 2.05, S, '6191454', {fondo: 0x2b5da8, tinta: 0xffffff});
  persiana(27.5, 28.5, 2.45, 2.92);
  vitrina(27.5, 28.5, 0.05, 2.42, 0xc9c9c4);
  pilar(28.5, 28.8);

  // QUADRA
  vitrina(28.8, 32.75, 0.6, 2.95, 0xd6d6d1);
  aviso('frente', 29.35, 30.7, 2.5, 2.95, S, 'QUADRA', {fondo: 0x26242a, tinta: 0xf0f0ee});
  aviso('frente', 30.8, 32.15, 2.5, 2.95, S, 'QUADRA', {fondo: 0x26242a, tinta: 0xf0f0ee});
  aviso('frente', 29.0, 32.1, 1.98, 2.16, S, 'En QUADRA diseñamos y fabricamos el mueble', {fondo: 0x343b3d, tinta: 0xe8e8e4});
  aviso('frente', 29.0, 31.5, 1.6, 1.75, S, 'También retapizamos, renovamos y actualizamos', {fondo: 0x343b3d, tinta: 0xe8e8e4});
  aviso('frente', 29.0, 29.9, 1.25, 1.4, S, '313 266 05 66', {fondo: 0x343b3d, tinta: 0xe8e8e4});
  pano('frente', 32.1, 32.4, 1.1, 1.4, S, 'liso', 0xe4e4e0);
  persiana(32.8, 33.85, 2.4, 2.95);
  vitrina(32.8, 33.85, 0.05, 2.37, 0xd6d6d1);
  aviso('frente', 33.05, 33.6, 1.6, 1.85, S, 'ABIERTO', {fondo: 0x2a2a28, tinta: 0xe9cf62});
  pilar(33.88, 34.28);

  // DOG MANIA
  vitrina(34.3, 35.55, 2.45, 2.92, 0xc9c9c4);
  vitrina(34.3, 35.55, 0.05, 2.42, 0xc9c9c4);
  baranda('frente', 34.38, 35.47, 0.06, P - 0.07, {alto: 2.28, color: 0xdcdcd8, cada: 0.15});
  vitrina(35.6, 37.8, 0.65, 2.92, 0xc9c9c4);
  aviso('frente', 35.65, 37.75, 2.3, 2.92, S, 'DOG Mania', {fondo: 0x2b3142, tinta: 0xe98b6a});
  aviso('frente', 35.65, 37.75, 2.17, 2.3, S, 'PET SHOP   SPA   GROOMING', {fondo: 0x2b3142, tinta: 0xf0f0ee});
  vitrina(37.85, 40.4, 0.05, 2.92, 0xc9c9c4);
  pano('frente', 38.0, 39.9, 1.05, 2.4, S, 'liso', 0xe6eaec);
  pano('frente', 38.15, 38.6, 1.1, 2.3, S - 0.012, 'liso', 0x55aed0);
  pano('frente', 38.95, 39.7, 1.1, 1.75, S - 0.012, 'liso', 0x3f83b5);
  aviso('frente', 38.7, 39.8, 1.95, 2.3, S - 0.012, 'SE BAÑA', {fondo: 0xe6eaec, tinta: 0x27466e});

  // ---------- TOWER ----------
  const X0 = 12.5, X1 = 32.0, Z0 = 12.3, Z1 = 30.2;
  const N = 14, YB = 9.2, H = 2.62, YT = YB + N * H; // 45.88
  caja(X0, X1, 5.5, YT, Z0, Z1, 'ladrillo', LADT);
  // roof parapet
  const YP = YT + 0.55;
  caja(X0, X1, YT, YP, Z0, Z0 + 0.25, 'ladrillo', LADT);
  caja(X0, X1, YT, YP, Z1 - 0.25, Z1, 'ladrillo', LADT);
  caja(X0, X0 + 0.25, YT, YP, Z0 + 0.25, Z1 - 0.25, 'ladrillo', LADT);
  caja(X1 - 0.25, X1, YT, YP, Z0 + 0.25, Z1 - 0.25, 'ladrillo', LADT);
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, YT + 0.03, 'concreto', CUB);
  // lift machine room, set well back
  caja(19.5, 25.5, YT, 48.4, 20.5, 26.0, 'ladrillo', LADT);
  caja(19.4, 25.6, 48.4, 48.6, 20.4, 26.1, 'concreto', 0x99938a);

  // main facade: 2 regular bays + 2 taller central bays + 2 regular bays
  const B = [12.58, 15.8, 19.0, 22.2, 25.4, 28.65, 31.95];
  const tonos = [0xa7b4ba, 0xb6c0c3, 0x96a5ad, 0x7d8b93];
  for (let f = 0; f < N; f++) {
    const y = YB + f * H, y0 = y + 0.95, y1 = y + 2.4;
    for (let i = 0; i < 6; i++) {
      const centro = i === 2 || i === 3;
      const a = B[i], b = B[i + 1];
      const v = tonos[(f * 3 + i * 5 + (f * i) % 3) % 4];
      const yb = centro ? y0 - 0.42 : y0;
      ventana('frente', a, b, yb, y1, Z0, {vidrio: v, marco: MARCO, grosor: 0.07, saliente: centro ? 0.1 : 0.05});
      // off-centre mullion: one narrow and one wide pane
      const m = i % 2 === 0 ? a + (b - a) * 0.68 : a + (b - a) * 0.32;
      pano('frente', m - 0.035, m + 0.035, yb, y1, Z0 - 0.055, 'metal', MARCO);
      if (centro) pano('frente', a, b, y0 - 0.03, y0 + 0.03, Z0 - 0.06, 'metal', MARCO);
    }
    // right side: corner window wrapping round, then smaller openings
    ventana('der', Z0 + 0.06, Z0 + 1.7, y0, y1, X1, {vidrio: VT, marco: MARCO});
    ventana('der', 16.0, 17.5, y0, y1, X1, {vidrio: 0x7d8b93, marco: MARCO});
    ventana('der', 20.2, 21.2, y0 + 0.35, y1, X1, {vidrio: 0x7d8b93, marco: MARCO});
    ventana('der', 24.6, 26.6, y0, y1, X1, {vidrio: 0x96a5ad, marco: MARCO});
    // left side
    ventana('izq', 15.8, 17.4, y0, y1, X0, {vidrio: 0x96a5ad, marco: MARCO});
    ventana('izq', 20.6, 21.6, y0 + 0.35, y1, X0, {vidrio: 0x7d8b93, marco: MARCO});
    ventana('izq', 25.2, 27.2, y0, y1, X0, {vidrio: 0x96a5ad, marco: MARCO});
    // back
    for (let i = 0; i < 4; i++) {
      const a = 13.6 + i * 4.6;
      ventana('fondo', a, a + 3.0, y0, y1, Z1, {vidrio: tonos[(f + i) % 4], marco: MARCO});
    }
  }
}
