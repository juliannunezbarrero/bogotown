export const medidas = { ancho: 31.3, fondo: 25.8, alto: 36.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa3654f, LAD2 = 0x955a46, GRIS = 0x8b8b86, GRIS2 = 0xa09e97, CUB = 0x77756f;
  const MARCO = 0x4a4846, VID = 0x5f717d, VIDC = 0x9aa6ab, VIDO = 0x37424a;
  const h = 2.6, N = 13, NL = 12, NB = 11;
  const H = N * h, HL = NL * h, HB = NB * h;
  const tono = (i, k) => [VID, VIDC, VID, VIDO, VIDC][(i * 3 + k * 2) % 5];

  // hollow parapet around a flat roof
  function pretil(x0, x1, z0, z1, y, a, mat, col) {
    const t = 0.2;
    techo(x0, x1, z0, z1, y + 0.02, 'concreto', CUB);
    caja(x0, x1, y, y + a, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + a, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + a, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + a, z0 + t, z1 - t, mat, col);
  }

  // ---------- VOLUMES ----------
  // front tower, 13 storeys
  caja(18.5, 31.15, 0, H, 0, 7, 'ladrillo', LAD);
  pretil(18.5, 31.15, 0, 7, H, 0.8, 'ladrillo', LAD);
  // balcony bay of the tower (recessed wall)
  caja(13, 18.5, 0, H, 1.6, 10.5, 'ladrillo', LAD2);
  pretil(13, 18.5, 1.6, 10.5, H, 0.5, 'concreto', GRIS);
  // grey concrete core
  caja(18.5, 30.95, 0, H, 7, 10.5, 'concreto', GRIS);
  pretil(18.5, 30.95, 7, 10.5, H, 0.4, 'concreto', GRIS);
  // machine room
  caja(20, 25, H, H + 2.4, 7.3, 10.2, 'concreto', GRIS2);

  // rear wing, 11 storeys
  caja(19.5, 28.7, 0, HB, 10.5, 25.7, 'ladrillo', LAD);
  caja(28.7, 30.2, 0, HB, 10.5, 12, 'concreto', GRIS);
  caja(28.7, 30.2, 0, HB, 16.2, 25.7, 'ladrillo', LAD);
  caja(28.7, 30.6, HB - 0.2, HB + 0.5, 12, 16.2, 'concreto', GRIS);
  pretil(19.5, 28.7, 10.5, 25.7, HB, 0.7, 'ladrillo', LAD);
  pretil(28.7, 30.2, 16.2, 25.7, HB, 0.7, 'ladrillo', LAD);
  caja(28.7, 30.2, HB, HB + 0.7, 10.5, 12, 'concreto', GRIS);

  // left wing, set back, 12 storeys
  caja(0.1, 2.4, 0, HL, 5, 14, 'concreto', GRIS2);
  caja(2.4, 8, 0, HL, 6.5, 14, 'ladrillo', LAD2);
  caja(8, 10, 0, HL, 5, 14, 'concreto', GRIS);
  caja(10, 13, 0, HL, 6.5, 14, 'ladrillo', LAD);
  pretil(0.1, 13, 6.5, 14, HL, 0.7, 'ladrillo', LAD);
  caja(0.1, 2.4, HL, HL + 0.7, 5, 6.5, 'concreto', GRIS2);
  caja(2.4, 8, HL - 0.2, HL + 0.5, 4.4, 6.5, 'concreto', GRIS);
  caja(8, 10, HL, HL + 0.7, 5, 6.5, 'concreto', GRIS);

  // roof slab over the tower balconies
  caja(13, 18.5, H - 0.2, H + 0.5, -0.5, 1.6, 'concreto', GRIS);

  // ---------- TOWER FRONT ----------
  // grey strip holding the flat windows
  caja(18.85, 21.05, 0, H - 0.3, -0.06, 0, 'concreto', GRIS);
  // projecting bay column
  caja(23.2, 25.8, h, H - 0.25, -0.5, 0, 'ladrillo', LAD2);
  caja(23.1, 25.9, H - 0.25, H - 0.08, -0.6, 0, 'concreto', GRIS);
  caja(23.1, 25.9, h - 0.15, h, -0.6, 0, 'concreto', GRIS);

  for (let i = 0; i < N; i++) {
    const y = i * h;
    // flat window strip
    ventana('frente', 19.0, 20.9, y + 0.8, y + 2.3, -0.06, {vidrio: tono(i, 0), marco: MARCO, nx: 2});
    // bay windows
    if (i > 0) {
      ventana('frente', 23.28, 25.72, y + 0.65, y + 2.3, -0.5, {vidrio: tono(i, 1), marco: MARCO, nx: 3});
      pano('der', -0.44, -0.05, y + 0.7, y + 2.25, 25.83, 'vidrio', VID);
      pano('izq', -0.44, -0.05, y + 0.7, y + 2.25, 23.17, 'vidrio', VID);
    } else {
      ventana('frente', 23.4, 25.6, 0.8, 2.2, 0, {vidrio: VID, marco: MARCO, nx: 3});
    }
    // balcony doors
    ventana('frente', 13.6, 18.0, y + 0.1, y + 2.25, 1.6, {vidrio: tono(i, 3), marco: MARCO, nx: 4});
    // balconies
    if (i > 0) {
      caja(13, 18.5, y - 0.2, y, -0.38, 1.6, 'concreto', GRIS);
      caja(13, 18.5, y - 0.25, y + 0.45, -0.5, -0.38, 'concreto', GRIS2);
      caja(13, 13.12, y, y + 0.45, -0.38, 1.6, 'concreto', GRIS2);
      baranda('frente', 13.05, 18.45, y + 0.45, -0.44, {alto: 0.5, color: 0x55534f, cada: 1.35});
    }
    // pairs of small square windows on the right side
    ventana('der', 1.5, 2.4, y + 1.1, y + 2.0, 31.15, {vidrio: tono(i, 2), marco: 0xb5aea4});
    ventana('der', 4.3, 5.2, y + 1.1, y + 2.0, 31.15, {vidrio: tono(i, 4), marco: 0xb5aea4});
    // rear of the tower
    pano('fondo', 14.2, 15.6, y + 0.9, y + 2.2, i < NL ? 10.53 : 10.53, 'vidrio', VID);
    pano('fondo', 16.9, 18.3, y + 0.9, y + 2.2, 10.53, 'vidrio', VIDO);
  }

  // ---------- REAR WING, RIGHT SIDE ----------
  caja(30.2, 30.28, 0, HB, 16.4, 18.5, 'concreto', GRIS);
  for (let i = 0; i < NB; i++) {
    const y = i * h;
    ventana('der', 10.7, 11.8, y + 0.7, y + 2.3, 30.2, {vidrio: tono(i, 1), marco: MARCO});
    ventana('der', 12.4, 15.8, y + 0.1, y + 2.25, 28.7, {vidrio: tono(i, 3), marco: MARCO, nx: 3});
    ventana('der', 16.55, 18.35, y + 0.7, y + 2.3, 30.28, {vidrio: tono(i, 2), marco: MARCO, nx: 2});
    ventana('der', 21.0, 22.8, y + 0.8, y + 2.3, 30.2, {vidrio: tono(i, 0), marco: MARCO, nx: 2});
    if (i > 0) {
      caja(28.7, 30.5, y - 0.2, y, 12, 16.2, 'concreto', GRIS);
      caja(30.5, 30.62, y - 0.25, y + 0.4, 12, 16.2, 'concreto', GRIS2);
      baranda('der', 12.05, 16.15, y + 0.4, 30.56, {alto: 0.55, color: 0x55534f, cada: 1.35});
    }
    // back and inner side
    for (let k = 0; k < 3; k++) {
      const a = 20.8 + k * 3.2;
      pano('fondo', a, a + 1.8, y + 0.8, y + 2.2, 25.73, 'vidrio', tono(i, k));
      const b = 15.2 + k * 3.5;
      pano('izq', b, b + 1.6, y + 0.8, y + 2.2, 19.47, 'vidrio', tono(i, k + 1));
    }
  }

  // ---------- LEFT WING ----------
  for (let i = 0; i < NL; i++) {
    const y = i * h;
    ventana('frente', 0.45, 2.05, y + 0.8, y + 2.3, 5, {vidrio: tono(i, 2), marco: MARCO, nx: 2});
    ventana('frente', 2.9, 7.5, y + 0.1, y + 2.25, 6.5, {vidrio: tono(i, 0), marco: MARCO, nx: 4});
    ventana('frente', 8.25, 9.75, y + 0.8, y + 2.3, 5, {vidrio: tono(i, 3), marco: MARCO, nx: 2});
    if (i > 0) {
      ventana('frente', 10.9, 12.2, y + 0.8, y + 2.3, 6.5, {vidrio: VIDO, marco: MARCO});
      caja(2.4, 8, y - 0.2, y, 4.52, 6.5, 'concreto', GRIS);
      caja(2.4, 8, y - 0.25, y + 0.45, 4.4, 4.52, 'concreto', GRIS2);
      baranda('frente', 2.45, 7.95, y + 0.45, 4.46, {alto: 0.5, color: 0x55534f, cada: 1.35});
    }
    // back and left side
    for (let k = 0; k < 3; k++) {
      const a = 1.4 + k * 4;
      pano('fondo', a, a + 1.9, y + 0.8, y + 2.2, 14.03, 'vidrio', tono(i, k));
    }
    pano('izq', 6.8, 7.8, y + 1.0, y + 2.1, 0.07, 'vidrio', VID);
    pano('izq', 10.6, 11.6, y + 1.0, y + 2.1, 0.07, 'vidrio', VIDO);
  }

  // entrance in the recess between the two blocks
  ventana('frente', 10.5, 12.6, 0.05, 2.25, 6.5, {vidrio: VIDO, marco: 0x33312f, nx: 2});
  caja(10, 13, 2.4, 2.6, 4.8, 6.5, 'concreto', GRIS2);
}
