export const medidas = { ancho: 17.7, fondo: 30.6, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x96594a, BRICK2 = 0x84493c, BEIGE = 0xaaa390, BEIGE2 = 0x989180;
  const DARK = 0x2b2c2c, GLASS = 0x2c353b, CURT = 0x66757a, CREAM = 0xb9b09a;
  const ROOF = 0x8b8d8b, METAL = 0x35383a;
  const XL = 2.8, XR = 17.0, H0 = 2.9, P = 3.05, BH = 1.35, TOP = 15.1;
  const ZM = 20, ZB = 28;

  // box with a visible underside, for projecting elements
  function vuelo(x0, x1, y0, y1, z0, z1, mat, col){
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  }

  // ---------- main volumes ----------
  caja(XL, XR, 0, 15.5, 0, ZM, 'ladrillo', BRICK);
  caja(5.6, XR, 0, 15.1, ZM, ZB, 'ladrillo', BRICK);
  // concrete plinth
  caja(XL, XR + 0.06, 0, 0.3, -0.08, ZM, 'concreto', BEIGE2);

  // ---------- low entrance link on the left ----------
  caja(0, XL, 0, 2.9, 1.6, 9, 'concreto', BEIGE);
  vuelo(0, XL, 2.55, 3.1, 0.9, 1.6, 'concreto', BEIGE);
  caja(0, 0.3, 0, 2.55, 0.95, 1.6, 'concreto', BEIGE);
  ventana('frente', 0.5, 1.35, 0.05, 2.35, 1.6, {vidrio: GLASS, marco: DARK});
  ventana('frente', 1.45, 2.6, 0.5, 2.35, 1.6, {vidrio: CURT, marco: DARK, nx: 2});
  ventana('fondo', 0.6, 2.2, 0.9, 2.2, 9, {vidrio: GLASS, marco: DARK, nx: 2});

  // ---------- front: ground floor ----------
  ventana('frente', 4.7, 7.2, 0.35, 2.6, 0, {vidrio: CREAM, marco: 0x6f6a5e, nx: 2});
  ventana('frente', 9.3, 11.5, 1.1, 2.4, 0, {vidrio: GLASS, marco: DARK, nx: 2, ny: 2});
  ventana('frente', 13.4, 15.6, 1.1, 2.4, 0, {vidrio: GLASS, marco: DARK, nx: 2, ny: 2});
  // sloping barred skylight at the foot of the facade
  caja(6.6, 12.4, 0, 0.12, -1.4, 0, 'concreto', BEIGE2);
  inclinado(6.7, 12.3, 0.13, -1.35, 0.6, -0.02, 'metal', 0x3a3431);
  for (let i = 0; i <= 14; i++){
    const x = 6.7 + i * 0.395;
    inclinado(x, x + 0.06, 0.16, -1.35, 0.63, -0.02, 'metal', 0x77706a);
  }

  // ---------- front: projecting bay with concrete bands ----------
  const BX = 13.6;
  caja(XL, BX - 0.1, H0, TOP, -0.42, 0, 'liso', DARK);
  for (let k = 0; k < 4; k++){
    const y = H0 + P * k, w0 = y + BH, w1 = y + P;
    vuelo(XL, BX, y, w0, -1.0, 0, 'concreto', BEIGE);
    if (k < 2){
      ventana('frente', 3.0, 7.3, w0, w1 - 0.04, -0.42, {vidrio: GLASS, marco: DARK, nx: 4});
      caja(7.35, 8.45, w0, w1, -0.6, -0.42, 'concreto', BEIGE2);
      ventana('frente', 8.5, 13.4, w0, w1 - 0.04, -0.42, {vidrio: GLASS, marco: DARK, nx: 4});
    } else {
      ventana('frente', 3.0, 13.4, w0, w1 - 0.04, -0.42,
        {vidrio: k === 2 ? CURT : GLASS, marco: DARK, nx: k === 2 ? 9 : 7});
    }
    // side returns of the ribbon glazing
    pano('izq', -0.36, -0.04, w0 + 0.05, w1 - 0.05, XL - 0.01, 'vidrio', GLASS);
  }
  vuelo(XL, BX, TOP, 15.45, -0.7, 0, 'concreto', BEIGE);

  // small bay windows in the brick strip on the right
  for (let k = 0; k < 3; k++){
    const y = H0 + P * k;
    vuelo(14.3, 16.3, y + 0.35, y + BH, -0.5, 0, 'concreto', BEIGE);
    ventana('frente', 14.4, 16.2, y + BH, y + P - 0.25, 0, {vidrio: k === 2 ? CURT : GLASS, marco: DARK, nx: 2});
  }

  // ---------- right side ----------
  const SZ0 = 3.2, SZ1 = 19;
  caja(XR, 17.3, H0, TOP, SZ0 + 0.1, SZ1 - 0.1, 'liso', DARK);
  for (let k = 0; k < 4; k++){
    const y = H0 + P * k, w0 = y + BH, w1 = y + P;
    vuelo(XR, 17.7, y, w0, SZ0, SZ1, 'concreto', BEIGE);
    ventana('der', SZ0 + 0.25, 10.4, w0, w1 - 0.04, 17.3, {vidrio: GLASS, marco: DARK, nx: 6});
    caja(17.3, 17.48, w0, w1, 10.45, 11.55, 'concreto', BEIGE2);
    ventana('der', 11.6, SZ1 - 0.25, w0, w1 - 0.04, 17.3, {vidrio: k === 2 ? CURT : GLASS, marco: DARK, nx: 6});
    // small window between the corner and the bay
    ventana('der', 1.2, 2.7, w0, w1 - 0.3, XR, {vidrio: GLASS, marco: DARK, nx: 2});
    // rear stretch
    ventana('der', 20.8, 23.2, w0 - 0.2, w1 - 0.4, XR, {vidrio: GLASS, marco: DARK, nx: 2});
    ventana('der', 24.6, 27, w0 - 0.2, w1 - 0.4, XR, {vidrio: GLASS, marco: DARK, nx: 2});
  }
  vuelo(XR, 17.7, TOP, 15.45, SZ0, SZ1, 'concreto', BEIGE);
  // ground floor, right side
  ventana('der', 1.4, 3.4, 1.1, 2.4, XR, {vidrio: GLASS, marco: DARK, nx: 2});
  ventana('der', 5, 7.4, 1.1, 2.4, XR, {vidrio: GLASS, marco: DARK, nx: 2});
  ventana('der', 9.8, 12, 0.32, 2.5, XR, {vidrio: GLASS, marco: DARK, nx: 2});
  ventana('der', 14, 16.4, 1.1, 2.4, XR, {vidrio: GLASS, marco: DARK, nx: 2});
  ventana('der', 21, 25.5, 0.1, 2.4, XR, {vidrio: 0x4a4540, marco: DARK, nx: 5});

  // ---------- left side: mostly blank brick ----------
  for (let k = 0; k < 4; k++){
    const y = H0 + P * k;
    ventana('izq', 4.2, 5.8, y + 1.2, y + 2.6, XL, {vidrio: GLASS, marco: DARK, nx: 2});
    ventana('izq', 10.4, 12.8, y + 1.2, y + 2.6, XL, {vidrio: GLASS, marco: DARK, nx: 3});
    ventana('izq', 16, 17.6, y + 1.2, y + 2.6, XL, {vidrio: GLASS, marco: DARK, nx: 2});
    ventana('izq', 23, 25, y + 1.2, y + 2.6, 5.6, {vidrio: GLASS, marco: DARK, nx: 2});
    // slab edge line
    caja(XL - 0.05, XL, y, y + 0.25, 0, ZM, 'concreto', BEIGE2);
  }

  // ---------- back ----------
  for (let k = 0; k < 5; k++){
    const y = k === 0 ? 0 : H0 + P * (k - 1);
    if (k > 0) vuelo(6.2, 16.4, y, y + 1.1, ZB, ZB + 0.6, 'concreto', BEIGE);
    ventana('fondo', 6.5, 11, y + 1.1, y + 2.6, ZB, {vidrio: GLASS, marco: DARK, nx: 4});
    ventana('fondo', 11.6, 16.1, y + 1.1, y + 2.6, ZB, {vidrio: GLASS, marco: DARK, nx: 4});
    ventana('fondo', 3.4, 5.0, y + 1.1, y + 2.5, ZM, {vidrio: GLASS, marco: DARK, nx: 2});
  }

  // ---------- roof ----------
  techo(XL, XR, 0, ZM, 15.51, 'concreto', ROOF);
  techo(5.6, XR, ZM, ZB, 15.11, 'concreto', ROOF);
  // parapet copings
  caja(BX, XR, 15.5, 15.8, 0, 0.25, 'ladrillo', BRICK2);
  caja(XR - 0.25, XR, 15.5, 15.8, 0.25, ZM, 'ladrillo', BRICK2);
  caja(XL, XL + 0.25, 15.5, 15.8, 0, ZM, 'ladrillo', BRICK2);
  caja(XL, XR, 15.5, 15.8, ZM - 0.25, ZM, 'ladrillo', BRICK2);
  caja(5.6, XR, 15.1, 15.4, ZB - 0.25, ZB, 'ladrillo', BRICK2);
  caja(5.6, 5.85, 15.1, 15.4, ZM, ZB, 'ladrillo', BRICK2);
  caja(XR - 0.25, XR, 15.1, 15.4, ZM, ZB, 'ladrillo', BRICK2);
  // shallow metal roof rising from the front
  caja(3.6, 16.2, 15.5, 16.2, 3.6, 17, 'metal', ROOF);
  inclinado(3.6, 16.2, 15.55, 0.4, 16.2, 3.6, 'metal', 0xa0a3a2);
  for (const x of [3.6, 16.2]){
    cuad([x, 15.5, 0.4], [x, 15.5, 3.6], [x, 16.2, 3.6], [x, 15.55, 0.4], 'metal', ROOF);
  }

  // brick chimneys with dark metal caps
  function chimenea(x, z, w, d, y1){
    caja(x, x + w, 15.5, y1, z, z + d, 'ladrillo', BRICK);
    caja(x + 0.15, x + w - 0.15, y1, y1 + 0.2, z + 0.15, z + d - 0.15, 'metal', DARK);
    const e = 0.3, a = x - e, b = x + w + e, c = z - e, f = z + d + e, y = y1 + 0.2, t = y1 + 0.55;
    const m0 = x + 0.3, m1 = x + w - 0.3, n0 = z + 0.3, n1 = z + d - 0.3;
    cuad([a, y, c], [b, y, c], [b, y, f], [a, y, f], 'metal', METAL);
    cuad([a, y, c], [b, y, c], [m1, t, n0], [m0, t, n0], 'metal', METAL);
    cuad([a, y, f], [b, y, f], [m1, t, n1], [m0, t, n1], 'metal', METAL);
    cuad([a, y, c], [a, y, f], [m0, t, n1], [m0, t, n0], 'metal', METAL);
    cuad([b, y, c], [b, y, f], [m1, t, n1], [m1, t, n0], 'metal', METAL);
    techo(m0, m1, n0, n1, t, 'metal', METAL);
  }
  chimenea(11.7, 2.6, 1.6, 1.3, 18.0);
  chimenea(8.2, 7.5, 1.0, 1.0, 17.4);
  chimenea(3.7, 4.5, 1.2, 1.0, 17.5);
}
