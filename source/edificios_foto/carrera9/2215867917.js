export const medidas = { ancho: 2.4, fondo: 11.4, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 11.4, W = 2.4;
  const Y1 = 2.95, Y2 = 5.0, Y3 = 5.36;
  const L = z => 0.4 - 0.4 * z / F; // oblique left boundary
  const MALLA = 0x1e1f21, PLIEGUE = 0x303134, LOSA = 0x6f6a60, OXIDO = 0x5a4a3c;

  // ---------- solid core ----------
  caja(0.46, 2.34, 0, Y2, 0.08, 11.34, 'concreto', 0x4a4845);

  // ---------- corrugated sheet: zigzag strips between two plan points ----------
  // (nx, nz) points inward; the outer ridges sit on the line a-b
  const chapa = (ax, az, bx, bz, y0, y1, n, nx, nz, c1, c2) => {
    const d = 0.03;
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const d0 = i % 2 ? d : 0, d1 = i % 2 ? 0 : d;
      const x0 = ax + (bx - ax) * t0 + nx * d0, z0 = az + (bz - az) * t0 + nz * d0;
      const x1 = ax + (bx - ax) * t1 + nx * d1, z1 = az + (bz - az) * t1 + nz * d1;
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'metal', i % 2 ? c1 : c2);
    }
  };

  // ---------- front, ground floor: weathered sheets, then shiny galvanised ----------
  pano('frente', 0.4, W, 0, Y1, 0.06, 'liso', 0x2a2927);
  chapa(0.40, 0.02, 0.74, 0.02, 0, 1.15, 10, 0, 1, 0x6d6e6c, 0x7d7f7d);
  chapa(0.40, 0.02, 0.74, 0.02, 1.15, 1.42, 10, 0, 1, 0x8f8672, 0x9d947f);
  chapa(0.40, 0.02, 0.74, 0.02, 1.42, Y1, 10, 0, 1, 0x7b8084, 0x8c9194);
  chapa(0.74, 0.00, 1.16, 0.00, 0, 0.85, 12, 0, 1, 0x727371, 0x828482);
  chapa(0.74, 0.00, 1.16, 0.00, 0.85, 1.25, 12, 0, 1, 0x968c76, 0xa59b84);
  chapa(0.74, 0.00, 1.16, 0.00, 1.25, Y1, 12, 0, 1, 0x7f8487, 0x92979a);
  caja(1.16, 1.20, 0, Y1, 0.0, 0.08, 'liso', OXIDO);
  chapa(1.24, 0.02, 1.64, 0.02, 0, 1.75, 12, 0, 1, 0xa3a9ae, 0xb9bfc4);
  chapa(1.24, 0.02, 1.64, 0.02, 1.75, Y1, 12, 0, 1, 0xb1b7bc, 0xc8cdd1);
  chapa(1.64, 0.00, 2.04, 0.00, 0, Y1, 12, 0, 1, 0xa9afb4, 0xc0c6ca);
  chapa(2.04, 0.02, 2.40, 0.02, 0, 1.75, 10, 0, 1, 0x959d98, 0xabb2ad);
  chapa(2.04, 0.02, 2.40, 0.02, 1.75, Y1, 10, 0, 1, 0xaeb4b8, 0xc4cace);
  // torn overlaps at the seam, and patches
  caja(1.25, 1.46, 1.70, 1.79, 0.0, 0.05, 'metal', 0xd5d9dc);
  caja(1.44, 1.63, 1.73, 1.83, 0.0, 0.05, 'metal', 0xcdd2d6);
  caja(2.08, 2.36, 1.71, 1.78, 0.0, 0.05, 'metal', 0xc6ccc8);
  caja(0.88, 0.93, 1.92, 2.04, -0.01, 0.04, 'liso', 0x3b3632);
  caja(1.80, 1.90, 1.02, 1.17, -0.01, 0.04, 'liso', 0xd9dbd9);

  // ---------- left side (oblique), ground floor ----------
  const tonos = [
    [0x74787a, 0x85898b], [0x7f8487, 0x90959a], [0x6c6c69, 0x7c7c78],
    [0x858a8d, 0x979c9f], [0x77736a, 0x878278], [0x7b8083, 0x8b9093]
  ];
  const NP = 12;
  for (let k = 0; k < NP; k++) {
    const z0 = 0.02 + (F - 0.04) * k / NP, z1 = 0.02 + (F - 0.04) * (k + 1) / NP;
    const t = tonos[k % 6], b = tonos[(k + 2) % 6];
    const ys = 1.15 + 0.22 * (k % 3);
    chapa(L(z0), z0, L(z1), z1, 0, ys, 8, 1, 0, b[0], b[1]);
    chapa(L(z0), z0, L(z1), z1, ys, Y1, 8, 1, 0, t[0], t[1]);
  }

  // ---------- right side, ground floor ----------
  for (let k = 0; k < NP; k++) {
    const z0 = 0.02 + (F - 0.04) * k / NP, z1 = 0.02 + (F - 0.04) * (k + 1) / NP;
    const t = k < 4 ? [0xa5abb0, 0xbcc2c6] : tonos[(k + 1) % 6];
    chapa(W, z0, W, z1, 0, Y1, 8, -1, 0, t[0], t[1]);
  }

  // ---------- upper storey wrapped in dark shade netting ----------
  caja(0.4, W, Y1 - 0.08, Y2, 0.0, 0.1, 'liso', MALLA);
  cuad([L(0), Y1 - 0.05, 0], [L(F), Y1 - 0.05, F], [L(F), Y2, F], [L(0), Y2, 0], 'liso', MALLA);
  pano('der', 0, F, Y1 - 0.05, Y2, W, 'liso', MALLA);
  // hem of the netting
  caja(0.4, W, Y1 - 0.1, Y1 - 0.05, -0.03, 0.06, 'liso', 0x141517);
  // sheets showing dimly through the net
  chapa(1.22, -0.012, 1.62, -0.012, Y1 - 0.05, 3.68, 12, 0, 0.3, 0x3f4244, 0x4b4e51);
  chapa(1.72, -0.012, 2.08, -0.012, Y1 - 0.05, 3.60, 10, 0, 0.3, 0x3a3d3f, 0x464a4c);
  chapa(2.16, -0.012, 2.38, -0.012, Y1 - 0.05, 3.45, 6, 0, 0.3, 0x44474a, 0x505457);
  cuad([1.60, 3.72, -0.02], [1.68, 3.70, -0.02], [1.74, 3.40, -0.02], [1.67, 3.38, -0.02], 'metal', 0x8b9093);
  // concrete column and brace behind the net
  pano('frente', 0.78, 1.08, Y1, Y2, -0.006, 'liso', 0x2b2a29);
  cuad([0.42, 3.05, -0.012], [0.42, 3.10, -0.012], [0.76, 3.55, -0.012], [0.76, 3.50, -0.012], 'liso', 0x4a4540);
  // dark openings of the unfinished storey
  ventana('frente', 0.46, 0.76, 3.72, 4.72, -0.004, {vidrio: 0x17191c, marco: 0x262729, grosor: 0.03, saliente: 0.02});
  ventana('frente', 1.22, 1.72, 3.80, 4.72, -0.004, {vidrio: 0x17191c, marco: 0x262729, grosor: 0.03, saliente: 0.02});
  ventana('frente', 1.84, 2.34, 3.80, 4.72, -0.004, {vidrio: 0x17191c, marco: 0x262729, grosor: 0.03, saliente: 0.02});
  // sagging folds
  for (let i = 0; i < 4; i++) {
    const y = 4.96 - i * 0.055;
    cuad([0.4, y, -0.01], [W, y - 0.06, -0.01], [W, y - 0.08, -0.01], [0.4, y - 0.018, -0.01], 'liso', PLIEGUE);
  }
  for (let i = 0; i < 8; i++) {
    const za = 0.2 + i * 1.38, zb = za + 1.3, y = 4.8 - (i % 3) * 0.3;
    cuad([W, y, za], [W, y - 0.5, zb], [W, y - 0.54, zb], [W, y - 0.03, za], 'liso', PLIEGUE);
    cuad([L(za) - 0.004, y, za], [L(zb) - 0.004, y - 0.5, zb], [L(zb) - 0.004, y - 0.54, zb], [L(za) - 0.004, y - 0.03, za], 'liso', PLIEGUE);
  }

  // ---------- back wall: bare brick with concrete frame ----------
  pano('fondo', 0, W, 0, Y2, F - 0.02, 'ladrillo', 0x9a5f45);
  caja(0.02, 0.24, 0, Y2, F - 0.1, F, 'concreto', 0x8a867d);
  caja(2.18, W, 0, Y2, F - 0.1, F, 'concreto', 0x8a867d);
  caja(0.02, W, 2.65, 2.95, F - 0.1, F, 'concreto', 0x8a867d);
  pano('fondo', 0.75, 1.65, 3.7, 4.6, F - 0.01, 'liso', 0x1b1b1c);
  pano('fondo', 0.8, 1.6, 0, 2.1, F - 0.01, 'metal', 0x5f6466);

  // ---------- rough concrete top slab ----------
  caja(0.4, W, Y2, Y3, 0, 0.25, 'concreto', LOSA);
  cuad([L(0), Y2, 0], [L(F), Y2, F], [L(F), Y3, F], [L(0), Y3, 0], 'concreto', LOSA);
  pano('der', 0, F, Y2, Y3, W, 'concreto', LOSA);
  pano('fondo', 0, W, Y2, Y3, F, 'concreto', LOSA);
  cuad([L(0), Y3, 0], [W, Y3, 0], [W, Y3, F], [L(F), Y3, F], 'concreto', 0x7d786c);
  cuad([L(0), Y2, 0], [W, Y2, 0], [W, Y2, F], [L(F), Y2, F], 'concreto', 0x55514a);
  // stained lower lip
  caja(0.4, W, Y2, Y2 + 0.07, -0.02, 0.05, 'concreto', 0x57534b);

  // ---------- column starter bars ----------
  const b = 0.018;
  const varilla = (x, z, y1) => caja(x, x + b, Y3 - 0.05, y1, z, z + b, 'metal', OXIDO);
  const arranque = (x, z, h) => {
    const s = 0.2;
    varilla(x, z, Y3 + h);
    varilla(x + s, z, Y3 + h * 0.93);
    varilla(x, z + s, Y3 + h * 0.85);
    varilla(x + s, z + s, Y3 + h * 1.04);
    varilla(x + s / 2, z, Y3 + h * 0.97);
    for (let k = 0; k < 2; k++) {
      const y = Y3 + 0.22 + k * 0.36;
      caja(x, x + s + b, y, y + 0.012, z, z + b, 'metal', OXIDO);
      caja(x, x + s + b, y, y + 0.012, z + s, z + s + b, 'metal', OXIDO);
      caja(x, x + b, y, y + 0.012, z, z + s + b, 'metal', OXIDO);
      caja(x + s, x + s + b, y, y + 0.012, z, z + s + b, 'metal', OXIDO);
    }
  };
  arranque(0.72, 0.35, 1.05);
  arranque(2.08, 3.9, 0.95);
  arranque(0.5, 3.9, 0.95);
  arranque(2.08, 7.5, 0.9);
  arranque(0.4, 7.5, 0.9);
  arranque(2.08, 10.9, 0.95);
  arranque(0.3, 10.9, 0.95);
  // tall hooked pair
  varilla(0.80, 0.42, 6.94);
  varilla(0.90, 0.42, 7.0);
  caja(0.80, 0.918, 6.92, 6.94, 0.42, 0.438, 'metal', OXIDO);
  caja(0.90, 1.06, 6.98, 7.0, 0.42, 0.438, 'metal', OXIDO);
  // low bent loop near the left edge
  varilla(0.44, 0.3, 5.82);
  varilla(0.56, 0.3, 5.82);
  caja(0.44, 0.578, 5.80, 5.82, 0.3, 0.318, 'metal', OXIDO);

  // ---------- loose netting band strung above the slab on poles ----------
  const zp = [0.12, 3.9, 7.5, 11.2], yt = [5.95, 6.35, 6.6, 6.7];
  for (let i = 0; i < 4; i++) {
    caja(2.33, 2.37, Y3 - 0.05, yt[i], zp[i], zp[i] + 0.04, 'liso', 0x5d5348);
  }
  for (let i = 0; i < 3; i++) {
    cuad([2.38, yt[i], zp[i]], [2.38, yt[i + 1], zp[i + 1] + 0.04],
         [2.36, yt[i + 1] - 0.5, zp[i + 1] + 0.04], [2.36, yt[i] - 0.4, zp[i]], 'liso', 0x54585d);
  }
}
