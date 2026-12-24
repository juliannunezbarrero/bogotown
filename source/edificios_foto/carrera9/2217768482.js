export const medidas = { ancho: 12.3, fondo: 6.1, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5a42, LAD2 = 0x84493a, BLANCO = 0xd3d1ca, GRIS = 0x9b9a95;
  const OSC = 0x25272a, ROJO = 0xb3202a, TEJA = 0x7d4238;
  const XL = 0.2, XU = 10.3, XR = 12.3, ZM = 3.6, ZB = 6.0;

  // ---------- GROUND FLOOR ----------
  caja(XL, XR, 0, 3.1, 1.1, ZM, 'liso', BLANCO);
  caja(2.7, 11.3, 0, 3.1, ZM, ZB, 'liso', BLANCO);
  // front piers, leaving two recessed shop openings
  caja(XL, 3.9, 0, 3.1, 0, 1.1, 'liso', BLANCO);
  caja(7.5, 7.95, 0, 3.1, 0, 1.1, 'liso', BLANCO);
  caja(11.95, XR, 0, 3.1, 0, 1.1, 'liso', BLANCO);
  // slab / lintel band
  caja(XL, XR, 3.1, 3.9, 0, ZM, 'liso', 0xb9b5ac);
  caja(2.7, 11.3, 3.1, 3.9, ZM, ZB, 'liso', 0xb9b5ac);
  // base course
  caja(XL, 3.9, 0, 0.3, -0.03, 0, 'concreto', 0x85827c);

  // recessed shopfronts
  const local = (a, b, n) => {
    pano('frente', a, b, 0, 3.1, 1.08, 'liso', OSC);
    caja(a, b, 2.72, 3.1, 0.12, 0.5, 'metal', 0x8f9294);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      ventana('frente', a + i * w + 0.04, a + (i + 1) * w - 0.04, 0.1, 2.65, 1.05,
        { vidrio: 0x39434a, marco: 0xa9adaf, ny: 2 });
    }
    caja(a, a + 0.07, 0, 2.75, 0.1, 0.2, 'metal', 0x777a7c);
    caja(b - 0.07, b, 0, 2.75, 0.1, 0.2, 'metal', 0x777a7c);
  };
  local(3.9, 7.5, 3);
  local(7.95, 11.95, 3);
  // display units inside the openings
  caja(4.0, 4.9, 0, 1.25, 0.45, 1.0, 'liso', 0xd9dcda);
  caja(4.05, 4.85, 1.25, 1.7, 0.6, 1.0, 'liso', 0xb8803a);
  caja(8.1, 8.75, 0, 1.9, 0.45, 1.0, 'liso', 0x31556f);
  caja(10.7, 11.8, 0, 1.0, 0.45, 1.0, 'liso', 0xa33a30);

  // red refrigerator against the white wall
  caja(2.45, 3.65, 0, 2.55, -0.35, 0, 'liso', 0xc6252c);
  aviso('frente', 2.5, 3.6, 2.05, 2.5, -0.37, 'Coca-Cola', { fondo: 0xc6252c, tinta: 0xffffff });
  pano('frente', 2.58, 3.52, 0.35, 1.95, -0.37, 'vidrio', 0x7d3436);
  for (let k = 0; k < 4; k++) {
    pano('frente', 2.62, 3.48, 0.5 + k * 0.37, 0.7 + k * 0.37, -0.385, 'liso', k % 2 ? 0xd9b4a5 : 0xd94a45);
  }
  // small door on the left of the white wall
  caja(0.55, 1.55, 0, 2.3, -0.04, 0, 'metal', 0x8b8c89);
  ventana('frente', 0.65, 1.45, 1.5, 2.2, -0.04, { vidrio: 0x46525a, marco: 0x74777a, nx: 2 });

  // tiled red canopy to the left of the sign
  inclinado(XL, 4.0, 3.12, -0.65, 3.8, 0, 'liso', TEJA);
  caja(XL, 4.0, 3.02, 3.12, -0.65, 0, 'liso', 0x66372f);
  for (let i = 0; i <= 12; i++) {
    const x = XL + 0.03 + i * 0.305;
    inclinado(x, x + 0.09, 3.16, -0.65, 3.84, 0, 'liso', 0x9a5848);
  }

  // supermarket sign, continuing across the single-storey right end
  caja(4.0, 12.2, 3.0, 3.98, -0.4, 0, 'liso', 0x4c171b);
  aviso('frente', 4.1, 5.2, 3.08, 3.9, -0.42, 'JE', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 5.25, 8.2, 3.08, 3.9, -0.42, 'Super', { fondo: 0x35191b, tinta: 0x35a052 });
  aviso('frente', 8.2, 12.1, 3.08, 3.9, -0.42, 'mercado', { fondo: 0x35191b, tinta: 0xe0393d });

  // ---------- UPPER FLOOR ----------
  caja(XL, XU, 3.9, 5.6, 0, ZM, 'ladrillo', LAD);
  caja(2.7, XU, 3.9, 5.6, ZM, ZB, 'ladrillo', LAD);

  // canted rear-left corner, full height
  cuad([XL, 0, ZM], [2.7, 0, ZB], [2.7, 3.9, ZB], [XL, 3.9, ZM], 'liso', BLANCO);
  cuad([XL, 3.9, ZM], [2.7, 3.9, ZB], [2.7, 6.06, ZB], [XL, 6.88, ZM], 'ladrillo', LAD);

  // gable ends and wall fill below the roof
  cuad([XL, 5.6, 0], [XL, 5.6, ZM], [XL, 6.88, ZM], [XL, 5.65, 0], 'ladrillo', LAD);
  cuad([XU, 5.6, 0], [XU, 5.6, ZM], [XU, 6.88, ZM], [XU, 5.65, 0], 'ladrillo', LAD);
  cuad([XU, 5.6, ZM], [XU, 5.6, ZB], [XU, 6.06, ZB], [XU, 6.88, ZM], 'ladrillo', LAD);
  pano('fondo', 2.7, XU, 5.6, 6.06, ZB, 'ladrillo', LAD);

  // wide front windows
  const V = { vidrio: 0x3c4a50, marco: 0x4a4038, grosor: 0.08 };
  ventana('frente', 0.6, 4.5, 4.35, 5.42, 0, { ...V, nx: 4 });
  ventana('frente', 5.2, 9.7, 4.35, 5.42, 0, { ...V, nx: 5 });
  // brick sills and piers
  caja(0.45, 4.65, 4.2, 4.32, -0.14, 0, 'ladrillo', LAD2);
  caja(5.05, 9.85, 3.98, 4.32, -0.2, 0, 'ladrillo', LAD2);
  caja(4.7, 5.0, 3.98, 5.55, -0.09, 0, 'ladrillo', LAD2);
  caja(XU - 0.3, XU, 3.98, 5.55, -0.09, 0, 'ladrillo', LAD2);
  caja(XL, XL + 0.25, 3.9, 5.55, -0.09, 0, 'ladrillo', LAD2);
  // window posters
  aviso('frente', 1.65, 3.45, 4.75, 5.2, -0.08, 'RESTAURANTE', { fondo: 0x30332f, tinta: 0xd8d4c4 });
  aviso('frente', 6.25, 8.65, 4.5, 5.28, -0.08, 'COMIDAS', { fondo: 0x2d5c2c, tinta: 0xd6df4a });

  // ---------- CORRUGATED ROOF ----------
  const yF = z => 5.5 + (z + 0.5) * 1.4 / 4.1;
  const yB = z => 6.9 - (z - ZM) * 0.35;
  const zFin = x => x < 2.7 ? ZM + (x - XL) * 0.96 : ZB;
  const N = 36, dx = (XU - XL) / N;
  for (let i = 0; i < N; i++) {
    const a = XL + i * dx, m = a + dx / 2, b = a + dx;
    const c1 = i % 7 === 3 ? 0x858783 : 0xa3a5a1;
    const c2 = i % 5 === 2 ? 0x747672 : 0x868884;
    const h = 0.06;
    cuad([a, yF(-0.5), -0.5], [m, yF(-0.5) + h, -0.5], [m, 6.9 + h, ZM], [a, 6.9, ZM], 'liso', c1);
    cuad([m, yF(-0.5) + h, -0.5], [b, yF(-0.5), -0.5], [b, 6.9, ZM], [m, 6.9 + h, ZM], 'liso', c2);
    const za = zFin(a), zm = zFin(m), zb = zFin(b);
    cuad([a, 6.9, ZM], [m, 6.9 + h, ZM], [m, yB(zm) + h, zm], [a, yB(za), za], 'liso', c1);
    cuad([m, 6.9 + h, ZM], [b, 6.9, ZM], [b, yB(zb), zb], [m, yB(zm) + h, zm], 'liso', c2);
  }
  // sheet overlap, eave soffit and gutter
  inclinado(XL, XU, yF(1.5) + 0.05, 1.5, yF(1.58) + 0.05, 1.58, 'liso', 0x6d6f6c);
  caja(XL, XU, 5.46, 5.52, -0.5, 0, 'liso', 0x6b5a4c);
  caja(XL, XU, 5.42, 5.54, -0.56, -0.48, 'metal', 0x777a78);
  // ridge cap
  caja(XL, XU, 6.86, 6.98, ZM - 0.1, ZM + 0.1, 'liso', 0x8c8e8a);

  // ---------- SINGLE-STOREY RIGHT END ----------
  techo(XU, XR, 0, ZM, 3.92, 'concreto', GRIS);
  techo(XU, 11.3, ZM, ZB, 3.92, 'concreto', GRIS);
  caja(XU, XR, 3.9, 4.12, 0, 0.12, 'liso', BLANCO);
  caja(XR - 0.12, XR, 3.9, 4.12, 0.12, ZM, 'liso', BLANCO);
  caja(11.3, XR, 3.9, 4.12, ZM - 0.12, ZM, 'liso', BLANCO);
  caja(11.18, 11.3, 3.9, 4.12, ZM, ZB, 'liso', BLANCO);
  caja(XU, 11.18, 3.9, 4.12, ZB - 0.12, ZB, 'liso', BLANCO);

  // ---------- SIDE AND BACK ----------
  ventana('der', 1.2, 2.5, 4.5, 5.4, XU, { ...V, nx: 2 });
  rejilla(3.2, 9.9, 4.4, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { ...V, nx: 2 });
  }, { margenX: 0.4, margenY: 0 });
  caja(4.2, 5.2, 0, 2.2, ZB, ZB + 0.04, 'metal', 0x74777a);
  ventana('fondo', 7.0, 8.4, 1.5, 2.4, ZB, { ...V, nx: 2 });
  // downpipe at the right end of the upper facade
  caja(XU - 0.1, XU, 3.98, 5.46, -0.19, -0.09, 'metal', 0x85827c);
}
