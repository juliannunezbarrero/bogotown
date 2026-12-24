export const medidas = { ancho: 10, fondo: 23.7, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dbda, GRIS = 0xb4b6b5, NEGRO = 0x2b2c2f, ACERO = 0xc9cdcf;
  const VID = 0x8fa3a3, VIDOSC = 0x3a444a, AZUL = 0x24409a, PISO = 0x8d8781;
  const W = 10, D = 23.7, ZR = 7, ZO = 3.2, XO = 5.3;

  // ---------- Massing ----------
  caja(0, W, 0, 0.08, 0, ZR, 'concreto', PISO);              // showroom floor
  caja(0, W, 0, 6.4, ZR, D, 'liso', GRIS);                   // rear volume
  caja(0, 0.22, 0.08, 5.7, 0.02, ZR, 'liso', BLANCO);        // left party wall
  caja(W - 0.22, W, 0.08, 5.7, 0.02, ZR, 'liso', BLANCO);    // right party wall
  caja(0, W, 5.7, 6.4, 0.35, ZR, 'liso', GRIS);              // showroom roof slab
  caja(XO, W - 0.22, 0.08, 5.7, ZO, ZR, 'liso', BLANCO);     // office volume, right

  // ---------- Fascia ----------
  caja(0, 3.6, 5.65, 7.2, 0, 0.35, 'liso', NEGRO);
  caja(3.6, W, 5.65, 7.2, 0, 0.35, 'liso', 0xe4e6e8);
  caja(0, W, 5.57, 5.66, -0.05, 0.37, 'metal', 0x77797b);
  caja(0, W, 7.12, 7.2, -0.04, 0.37, 'metal', 0x3a3b3e);
  aviso('frente', 5.15, 9.8, 5.85, 6.95, -0.03, 'AUTO FÁCIL', {fondo: 0xe4e6e8, tinta: AZUL});
  // winged logo
  const zl = -0.03;
  cuad([3.95, 6.85, zl], [5.05, 6.85, zl], [4.9, 6.62, zl], [4.12, 6.62, zl], 'liso', AZUL);
  cuad([4.18, 6.55, zl], [4.86, 6.55, zl], [4.72, 6.34, zl], [4.34, 6.34, zl], 'liso', 0x2d55b8);
  cuad([4.4, 6.27, zl], [4.68, 6.27, zl], [4.5, 5.92, zl], [4.46, 5.92, zl], 'liso', AZUL);

  // ---------- Clerestory and steel frame ----------
  caja(0, W, 4.2, 4.45, 0, 0.3, 'metal', ACERO);
  const ejes = [0, 2.6, 5.15, 7.6, W - 0.18];
  for (let i = 0; i < ejes.length; i++) {
    caja(ejes[i], ejes[i] + 0.18, 0, 5.65, 0.01, 0.24, 'metal', 0xdfe2e3);
  }
  for (let i = 0; i < 4; i++) {
    ventana('frente', ejes[i] + 0.18, ejes[i + 1], 4.45, 5.57, 0.14,
      {vidrio: VID, marco: ACERO, grosor: 0.06, nx: 2, ny: 1});
    pano('fondo', ejes[i] + 0.18, ejes[i + 1], 4.45, 5.57, 0.17, 'vidrio', VID);
  }
  // roof beams running back over the open showroom
  for (const x of [2.6, 5.12]) caja(x, x + 0.16, 5.4, 5.7, 0.24, ZR, 'metal', ACERO);
  caja(0.22, XO, 4.2, 4.4, 3.4, 3.55, 'metal', ACERO);

  // ---------- Open showroom, left (deep recess) ----------
  ventana('frente', 2.9, 5.1, 0.1, 2.9, ZR, {vidrio: 0x6f8580, marco: ACERO, nx: 3, ny: 1});
  pano('frente', 0.5, 2.6, 0.1, 2.8, ZR - 0.02, 'liso', 0x55585a);
  ventana('frente', 2.9, 4.9, 4.45, 5.05, ZR, {vidrio: 0x22272a, marco: 0x3a3d40, nx: 2});
  // posters on the inner side of the left wall
  for (let i = 0; i < 2; i++) {
    const z0 = 1.2 + i * 2.7;
    pano('der', z0, z0 + 2.1, 0.8, 3.1, 0.24, 'liso', 0x2c3038);
    cuad([0.26, 1.0, z0 + 0.2], [0.26, 2.2, z0 + 0.5], [0.26, 2.9, z0 + 1.4], [0.26, 1.5, z0 + 1.2], 'liso', 0x6f8fae);
    cuad([0.26, 0.9, z0 + 1.2], [0.26, 1.5, z0 + 1.3], [0.26, 2.2, z0 + 1.9], [0.26, 0.9, z0 + 1.9], 'liso', 0xb9bcc0);
  }
  // blue and white pennants against the back wall
  pano('frente', 0.25, 5.28, 3.52, 3.56, ZR - 0.03, 'liso', 0xe8e8e8);
  for (let i = 0; i < 16; i++) {
    const x = 0.3 + i * 0.31;
    cuad([x, 3.53, ZR - 0.04], [x + 0.24, 3.53, ZR - 0.04], [x + 0.13, 3.2, ZR - 0.04], [x + 0.11, 3.2, ZR - 0.04],
      'liso', i % 2 ? 0xe6e8ea : 0x33488c);
  }

  // ---------- Glazed office and black entrance portal, right ----------
  ventana('frente', XO + 0.08, 7.3, 0.12, 2.75, ZO, {vidrio: 0x8ba39c, marco: 0xe2e5e5, nx: 2, ny: 1});
  ventana('frente', XO + 0.08, 7.3, 2.85, 4.1, ZO, {vidrio: 0x8ba39c, marco: 0xe2e5e5, nx: 2, ny: 1});
  ventana('izq', ZO + 0.15, ZR - 0.3, 0.12, 2.75, XO, {vidrio: 0x8ba39c, marco: 0xe2e5e5, nx: 3, ny: 1});
  caja(7.4, W - 0.22, 2.75, 4.4, ZO - 0.4, ZO, 'liso', NEGRO);
  caja(7.4, 7.65, 0.08, 2.75, ZO - 0.4, ZO, 'liso', NEGRO);
  caja(9.45, W - 0.22, 0.08, 2.75, ZO - 0.4, ZO, 'liso', NEGRO);
  ventana('frente', 7.7, 9.4, 0.1, 2.7, ZO, {vidrio: 0x5f7074, marco: 0xe9ebeb, grosor: 0.1, nx: 2, ny: 1});
  // white round sign on the black portal
  const cx = 8.9, cy = 3.58, r = 0.55, zc = ZO - 0.43;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), zc], [cx + r * Math.cos(b), cy + r * Math.sin(b), zc],
      [cx + r * Math.cos(b), cy - r * Math.sin(b), zc], [cx + r * Math.cos(a), cy - r * Math.sin(a), zc], 'liso', 0xf0f1f1);
  }

  // ---------- Roof ----------
  techo(0.15, W - 0.15, 0.37, ZR, 6.42, 'metal', 0x9a9d9e);
  caja(0, 0.18, 6.4, 6.8, 0.35, D, 'liso', GRIS);
  caja(W - 0.18, W, 6.4, 6.8, 0.35, D, 'liso', GRIS);
  caja(0.18, W - 0.18, 6.4, 6.8, D - 0.18, D, 'liso', GRIS);
  // low double-pitched metal roof over the rear volume
  const zm = (ZR + D) / 2;
  inclinado(0.18, W - 0.18, 6.41, ZR, 6.95, zm, 'metal', 0x8f9394);
  inclinado(0.18, W - 0.18, 6.95, zm, 6.41, D - 0.18, 'metal', 0x8f9394);
  for (const x of [0.19, W - 0.19]) {
    cuad([x, 6.4, ZR], [x, 6.95, zm], [x, 6.95, zm], [x, 6.4, D - 0.18], 'liso', GRIS);
  }
  // translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const x = 1.6 + i * 2.8;
    inclinado(x, x + 0.9, 6.5, ZR + 1, 6.92, zm - 0.5, 'liso', 0xc9d3d3);
    inclinado(x, x + 0.9, 6.92, zm + 0.5, 6.5, D - 1.2, 'liso', 0xc9d3d3);
  }

  // ---------- Party walls and back ----------
  for (let i = 0; i < 4; i++) {
    const z = ZR + 0.2 + i * 5.3;
    if (z + 0.3 < D) {
      pano('izq', z, z + 0.3, 0, 6.4, -0.01 + 0.005, 'concreto', 0x9c9d9b);
      pano('der', z, z + 0.3, 0, 6.4, W + 0.005, 'concreto', 0x9c9d9b);
    }
  }
  rejilla(0.8, 9.2, 3.8, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VIDOSC, marco: ACERO, saliente: 0.06, nx: 2});
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D + 0.005, 'vidrio', VIDOSC);
  }, {margenX: 0.3, margenY: 0.1});
  pano('fondo', 1.1, 2.1, 0, 2.2, D + 0.005, 'metal', 0x55595c);
  pano('fondo', 5.2, 8.6, 0, 2.8, D + 0.005, 'metal', 0x7c8184);
}
