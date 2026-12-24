export const medidas = { ancho: 8.2, fondo: 24.4, alto: 5.96 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.2, D = 24.4;
  const BLANCO = 0xe9eaec, REJA = 0xe2e4e6, NAVY = 0x25243f, AZUL = 0x29287a;
  const AMARILLO = 0xe9ac35, OSCURO = 0x34363c, MURO = 0xb3aea4, VIDRIO = 0x2b3338;
  const F = 0.3; // recessed glazing plane

  // ---------- main volume ----------
  caja(0, W, 0, 4.8, F, D, 'concreto', MURO);
  // party wall parapets and rear upstand
  caja(0, 0.16, 4.8, 5.5, F, D, 'concreto', MURO);
  caja(W - 0.16, W, 4.8, 5.5, F, D, 'concreto', MURO);
  caja(0.16, W - 0.16, 4.8, 4.95, D - 0.16, D, 'concreto', MURO);

  // ---------- low gabled sheet roof behind the parapet ----------
  const zA = 0.5, zM = 12.4, zB = D - 0.16, yA = 4.82, yM = 5.4;
  inclinado(0.16, W - 0.16, yA, zA, yM, zM, 'metal', 0x8d9294);
  inclinado(0.16, W - 0.16, yM, zM, yA, zB, 'metal', 0x858a8c);
  caja(0.16, W - 0.16, yM - 0.06, yM + 0.04, zM - 0.15, zM + 0.15, 'metal', 0x767b7d);
  for (const x of [1.7, 3.8, 5.9]) {
    inclinado(x, x + 0.7, yA + 0.02, zA, yM + 0.02, zM, 'liso', 0xc9d2d0);
    inclinado(x, x + 0.7, yM + 0.02, zM, yA + 0.02, zB, 'liso', 0xc9d2d0);
  }

  // ---------- pillars of the main facade ----------
  const X0 = 0.35, X1 = 7.3;
  caja(0, X0, 0, 5.8, -0.2, 0.55, 'liso', NAVY);
  caja(X1, 7.82, 0, 5.9, -0.25, 0.6, 'liso', NAVY);
  caja(7.82, W, 0, 5.9, -0.25, 0.6, 'liso', 0xe4e4e2);
  caja(X1, W, 5.9, 5.96, -0.29, 0.64, 'concreto', 0x8a6a60);
  caja(0, X0, 5.8, 5.85, -0.23, 0.58, 'concreto', 0x55505a);

  // ---------- sign band and dark parapet ----------
  caja(X0, X1, 3.15, 5.3, 0, F, 'liso', BLANCO);
  caja(X0, X1, 3.17, 5.3, -0.12, 0, 'liso', BLANCO);
  caja(X0, X1, 5.3, 5.68, -0.02, 0.5, 'liso', OSCURO);
  caja(X0, X1, 4.8, 5.3, F, 0.5, 'concreto', MURO);
  // panel joints
  for (const x of [2.67, 4.98]) pano('frente', x - 0.006, x + 0.006, 3.17, 5.3, -0.123, 'liso', 0xd3d5d8);

  // lettering
  const S = -0.132;
  aviso('frente', 2.45, 4.3, 4.54, 4.85, S, 'COLCHONES', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 2.42, 5.8, 3.73, 4.52, S, 'Stopping', {fondo: BLANCO, tinta: AMARILLO});
  aviso('frente', 2.25, 6.45, 3.36, 3.7, S, '"Tu descanso es nuestra prioridad"', {fondo: BLANCO, tinta: AZUL});

  // logo: folded S made of mattress-like slabs
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([1.32, 4.55], [1.85, 4.88], [1.85, 4.62], [1.32, 4.3], -0.134, AZUL);
  q([1.85, 4.88], [2.26, 4.66], [2.26, 4.42], [1.85, 4.62], -0.134, AZUL);
  q([1.32, 4.3], [1.62, 4.48], [2.2, 4.0], [1.86, 3.82], -0.137, 0xb9b6ae);
  q([1.32, 4.3], [1.86, 3.82], [1.86, 3.72], [1.32, 4.18], -0.139, AMARILLO);
  q([1.22, 4.0], [1.74, 3.7], [1.74, 3.42], [1.22, 3.74], -0.134, AZUL);
  q([1.74, 3.7], [2.26, 3.98], [2.26, 3.72], [1.74, 3.42], -0.134, 0x211f63);
  q([1.22, 4.0], [1.42, 4.11], [1.88, 3.79], [1.74, 3.7], -0.136, AMARILLO);

  // ---------- shopfront: six bays, transoms above, gates below ----------
  const N = 6, bw = (X1 - X0) / N, GT = 2.32;
  caja(X0, X1, 0, 0.07, 0, F, 'concreto', 0x9a8f88);
  caja(X0, X1, GT, GT + 0.09, 0, F, 'metal', REJA);
  caja(X0, X1, 3.09, 3.15, 0.04, F, 'metal', REJA);

  for (let i = 0; i <= N; i++) {
    const c = X0 + i * bw;
    const g = (i === 1 || i === 2) ? 0.07 : 0.045;
    const a = Math.max(X0, c - g), b = Math.min(X1, c + g);
    caja(a, b, 0.07, GT, 0, F, 'metal', REJA);
    caja(Math.max(X0, c - 0.03), Math.min(X1, c + 0.03), GT + 0.09, 3.09, 0.06, F, 'metal', REJA);
  }

  for (let i = 0; i < N; i++) {
    const a = X0 + i * bw, b = a + bw;
    // dark transom
    ventana('frente', a + 0.03, b - 0.03, GT + 0.09, 3.09, F, {vidrio: VIDRIO, marco: 0xc8cbce, grosor: 0.04, saliente: 0.04});
    // glazing behind the gate
    ventana('frente', a + 0.045, b - 0.045, 0.07, GT, F, {vidrio: VIDRIO, marco: 0xb9bcc0, grosor: 0.05, saliente: 0.04});
    // gate leaf frame
    const l = a + 0.045, r = b - 0.045;
    caja(l, r, 0.07, 0.17, 0.03, 0.08, 'metal', REJA);
    caja(l, r, GT - 0.06, GT, 0.03, 0.08, 'metal', REJA);
    // vertical bars with staggered short links
    const nb = 6, s = (r - l) / nb;
    for (let k = 1; k < nb; k++) {
      const x = l + k * s;
      caja(x - 0.012, x + 0.012, 0.17, GT - 0.06, 0.04, 0.065, 'metal', REJA);
    }
    for (let k = 0; k < nb; k++) {
      const off = (k % 2) ? 0.21 : 0;
      for (let y = 0.4 + off; y < GT - 0.1; y += 0.42) {
        caja(l + k * s, l + (k + 1) * s, y - 0.012, y + 0.012, 0.042, 0.063, 'metal', REJA);
      }
    }
  }
  // lock plates and small notices on the gates
  caja(X0 + 2 * bw - 0.2, X0 + 2 * bw - 0.04, 1.0, 1.2, 0.02, 0.07, 'metal', 0xc3c6c9);
  pano('frente', X0 + bw + 0.35, X0 + bw + 0.68, 1.45, 1.58, 0.035, 'liso', 0xf2f2f0);
  pano('frente', X0 + 4 * bw + 0.12, X0 + 4 * bw + 0.3, 1.32, 1.52, 0.035, 'liso', 0x5b9fc4);

  // ---------- utility meter boxes on the right pillar ----------
  caja(7.42, 7.7, 1.0, 1.55, -0.37, -0.25, 'metal', 0xb8babb);
  caja(7.86, 8.12, 1.02, 1.58, -0.37, -0.25, 'metal', 0xa9acae);
  pano('frente', 7.48, 7.64, 1.28, 1.46, -0.374, 'liso', 0x3a3d40);
  pano('frente', 7.91, 8.07, 1.3, 1.48, -0.374, 'liso', 0x3a3d40);
  caja(7.54, 7.57, 1.55, 2.3, -0.28, -0.25, 'metal', 0x77797c);

  // ---------- back facade (inferred) ----------
  caja(0.9, 2.0, 0, 2.2, D - 0.05, D, 'metal', 0x6d7276);
  for (let i = 0; i < 3; i++) {
    const a = 2.8 + i * 1.65;
    ventana('fondo', a, a + 1.25, 2.5, 3.5, D - 0.07, {vidrio: 0x3a464c, marco: 0xc4c6c7, nx: 2, grosor: 0.05, saliente: 0.05});
    pano('fondo', a, a + 1.25, 2.5, 3.5, D - 0.001, 'vidrio', 0x3a464c);
    caja(a - 0.05, a + 1.3, 2.42, 2.5, D - 0.06, D, 'concreto', 0x9d988f);
  }
}
