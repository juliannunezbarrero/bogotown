export const medidas = { ancho: 11.5, fondo: 137.7, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.5, F = 137.7;
  const BLANCO = 0xf1ede4, ZOCALO = 0xe6dfd0, OCRE = 0xdcb98a, CREMA = 0xe9dcc4;
  const LADR = 0xa8604f, LADR2 = 0xa35a4a, DISCO = 0xe9e6df;
  const TEJA = 0x62645f, BORDE = 0x4c4f4d, VID = 0x2c3338;

  // ---------- Street wall ----------
  caja(0, W, 0, 3.9, 0, 0.4, 'liso', BLANCO);
  caja(0, W, 0, 0.45, -0.06, 0, 'liso', ZOCALO);
  // cornice and coping
  caja(0, W, 3.52, 3.62, -0.08, 0, 'liso', OCRE);
  caja(0, W, 3.62, 3.78, -0.16, 0, 'liso', OCRE);
  caja(0, W, 3.78, 3.92, -0.22, 0.48, 'liso', CREMA);
  caja(0, W, 3.92, 4.0, -0.14, 0.42, 'concreto', 0xcfc3ae);

  // brick pilasters, shared with the neighbouring bays at both ends
  const pil = [[0, 0.3], [5.45, 6.05], [11.2, 11.5]];
  for (const [a, b] of pil) {
    caja(a, b, 0.45, 3.52, -0.09, 0, 'ladrillo', LADR);
    caja(a, b, 0, 0.45, -0.12, 0, 'liso', ZOCALO);
    const a2 = Math.max(0, a - 0.06), b2 = Math.min(W, b + 0.06);
    caja(a2, b2, 3.5, 3.64, -0.17, 0, 'liso', OCRE);
    caja(a2, b2, 3.64, 3.78, -0.22, 0, 'liso', OCRE);
  }

  // stepped brick panels with medallion and cross
  for (const cx of [2.875, 8.625]) {
    const cy = 2.03;
    caja(cx - 1.5, cx + 1.5, 0.9, 3.15, -0.03, 0, 'ladrillo', LADR2);
    caja(cx - 2.1, cx - 1.5, 1.4, 2.62, -0.03, 0, 'ladrillo', LADR2);
    caja(cx + 1.5, cx + 2.1, 1.4, 2.62, -0.03, 0, 'ladrillo', LADR2);
    const N = 32, R = 0.76, zd = -0.055;
    const pt = (i, r, z) => {
      const t = i * 2 * Math.PI / N;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    };
    for (let i = 0; i < N; i += 2) {
      cuad([cx, cy, zd], pt(i, R, zd), pt(i + 1, R, zd), pt(i + 2, R, zd), 'liso', DISCO);
    }
    for (let i = 0; i < N; i++) {
      cuad(pt(i, R, zd), pt(i + 1, R, zd), pt(i + 1, R, -0.03), pt(i, R, -0.03), 'liso', DISCO);
    }
    // cross with flared arms
    const zc = -0.07, h = 0.09, m = 0.17, e = 0.33, r1 = 0.36, r2 = 0.56;
    cuad([cx - h, cy - h, zc], [cx + h, cy - h, zc], [cx + h, cy + h, zc], [cx - h, cy + h, zc], 'liso', LADR2);
    for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const q = (r, s) => [cx + dx * r - dy * s, cy + dy * r + dx * s, zc];
      cuad(q(h, -h), q(r1, -m), q(r1, m), q(h, h), 'liso', LADR2);
      cuad(q(r1, -m), q(r2, -e), q(r2, e), q(r1, m), 'liso', LADR2);
      cuad(q(r2, -e), q(0.62, -0.17), q(0.62, 0.17), q(r2, e), 'liso', LADR2);
    }
  }

  // ---------- Side and rear boundary walls ----------
  caja(0, 0.3, 0, 3.1, 0.4, F, 'liso', BLANCO);
  caja(W - 0.3, W, 0, 3.1, 0.4, F, 'liso', BLANCO);
  caja(0, 0.34, 3.1, 3.22, 0.4, F, 'liso', CREMA);
  caja(W - 0.34, W, 3.1, 3.22, 0.4, F, 'liso', CREMA);
  caja(0.3, W - 0.3, 0, 3.1, F - 0.3, F, 'liso', BLANCO);
  caja(0.3, W - 0.3, 3.1, 3.22, F - 0.34, F, 'liso', CREMA);

  // ---------- Gabled volumes behind the wall ----------
  const xm = W / 2;
  function nave(z0, z1, eave, peak, vuelo) {
    const xa = 0.3, xb = W - 0.3;
    caja(xa, xb, 0, eave, z0, z1, 'liso', BLANCO);
    const ym = (eave + peak) / 2;
    for (const z of [z0, z1]) {
      cuad([xa, eave, z], [xm, eave, z], [xm, peak, z], [(xa + xm) / 2, ym, z], 'liso', BLANCO);
      cuad([xb, eave, z], [xm, eave, z], [xm, peak, z], [(xb + xm) / 2, ym, z], 'liso', BLANCO);
    }
    const s = (peak - eave) / (xm - xa);
    const top = peak + 0.06, g = 0.17;
    const za = z0 - vuelo, zb = z1 + vuelo;
    for (const xe of [0.04, W - 0.04]) {
      const ye = top - s * (xm - 0.04);
      cuad([xe, ye, za], [xm, top, za], [xm, top, zb], [xe, ye, zb], 'concreto', TEJA);
      cuad([xe, ye - g, za], [xm, top - g, za], [xm, top - g, z0], [xe, ye - g, z0], 'liso', 0xd8d4ca);
      for (const z of [za, zb]) {
        cuad([xe, ye - g, z], [xm, top - g, z], [xm, top, z], [xe, ye, z], 'liso', BORDE);
      }
      cuad([xe, ye - g, za], [xe, ye - g, zb], [xe, ye, zb], [xe, ye, za], 'liso', BORDE);
    }
    caja(xm - 0.12, xm + 0.12, top - 0.1, top + 0.03, za, zb, 'concreto', BORDE);
  }

  // chapel
  const Z = 14, Z2 = 44;
  nave(Z, Z2, 5.2, 7.4, 0.4);
  // cross-shaped opening in the gable
  caja(xm - 0.17, xm + 0.17, 5.78, 6.8, Z - 0.04, Z, 'liso', BORDE);
  caja(xm - 0.52, xm + 0.52, 6.14, 6.5, Z - 0.04, Z, 'liso', BORDE);
  pano('frente', xm - 0.13, xm + 0.13, 5.82, 6.76, Z - 0.05, 'vidrio', VID);
  pano('frente', xm - 0.48, xm - 0.17, 6.18, 6.46, Z - 0.05, 'vidrio', VID);
  pano('frente', xm + 0.17, xm + 0.48, 6.18, 6.46, Z - 0.05, 'vidrio', VID);
  // chapel front, mostly hidden from the street by the wall
  caja(xm - 1.35, xm + 1.35, 0, 3.35, Z - 0.12, Z, 'ladrillo', LADR);
  ventana('frente', xm - 1.05, xm + 1.05, 0.05, 3.0, Z - 0.12, {vidrio: VID, marco: 0x5a4030, nx: 2, ny: 3});
  ventana('frente', 1.5, 3.1, 1.0, 3.4, Z, {vidrio: VID, marco: CREMA, nx: 2, ny: 3});
  ventana('frente', W - 3.1, W - 1.5, 1.0, 3.4, Z, {vidrio: VID, marco: CREMA, nx: 2, ny: 3});
  // clerestory windows above the boundary walls
  for (let i = 0; i < 7; i++) {
    const a = Z + 1.6 + i * 4.2;
    ventana('izq', a, a + 1.4, 3.5, 4.6, 0.3, {vidrio: VID, marco: CREMA, nx: 2});
    ventana('der', a, a + 1.4, 3.5, 4.6, W - 0.3, {vidrio: VID, marco: CREMA, nx: 2});
  }

  // lower rear annex
  nave(Z2 + 0.4, 70, 3.6, 5.1, 0);
  ventana('fondo', 1.5, 3.3, 0.9, 2.4, 70, {vidrio: VID, marco: CREMA, nx: 2});
  ventana('fondo', W - 3.3, W - 1.5, 0.9, 2.4, 70, {vidrio: VID, marco: CREMA, nx: 2});
  ventana('fondo', xm - 0.7, xm + 0.7, 0.05, 2.4, 70, {vidrio: VID, marco: 0x5a4030, nx: 2});
}
