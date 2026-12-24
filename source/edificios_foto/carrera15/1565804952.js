export const medidas = { ancho: 20.0, fondo: 32.4, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e5e8, JUNTA = 0xa9adb1, AZUL = 0x7f9eb9, AZULOSC = 0x466c95;
  const NEGRO = 0x2c2d2f, GRIS = 0x8f8f89, SOFITO = 0xb4b5b1, MARCO = 0x26282b;
  const HS = 4.0, HP = 18.3, HC = 18.7, HR = 17.7, HA = 20.8;

  // Plan points [x, z]
  const A = [3.4, 0.05], B = [4.5, 0.2], C = [7.6, 3.8], D = [11, 1.5];
  const E = [17.8, 1.5], F = [18.4, 0.1], G = [20, 0.1], K = [20, 2.0];
  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const izqX = z => 3.42 - 3.37 * z / 32.3;
  const M = lerp(B, C, 0.5), S = lerp(B, C, 0.78);

  // Inward normal of a front segment running left to right
  const normal = (p, q) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.sqrt(dx * dx + dz * dz);
    return [-dz / l, dx / l];
  };
  // Vertical strip along p-q, shifted inward by off (negative = outward)
  const banda = (p, q, y0, y1, off, mat, col) => {
    const n = normal(p, q);
    const a = [p[0] + n[0] * off, p[1] + n[1] * off], b = [q[0] + n[0] * off, q[1] + n[1] * off];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  const plano = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  const inglete = (p, q, r, d) => {
    const n = normal(p, q), m = normal(q, r), k = d / (1 + n[0] * m[0] + n[1] * m[1]);
    return [q[0] + (n[0] + m[0]) * k, q[1] + (n[1] + m[1]) * k];
  };

  // ---------- Main massing ----------
  caja(3.5, 19.6, 0, HR - 0.05, 12, 31.35, 'liso', 0x353638);

  // Left party wall
  banda([izqX(9), 9], A, 0, HP, 0, 'concreto', 0xb9bab6);
  banda([izqX(32.3), 32.3], [izqX(9), 9], 0, HA, 0, 'concreto', 0xb0b1ad);
  // Right black party wall
  pano('der', 1.92, 9, HS, HP, 19.62, 'concreto', NEGRO);
  pano('der', 2.0, 9, 0, HS, 19.62, 'concreto', NEGRO);
  pano('der', 9, 31.45, 0, HA, 19.62, 'concreto', NEGRO);
  for (let z = 4; z < 31; z += 4.5) {
    pano('der', z, z + 0.05, 9.5, z < 9 ? HP : HA, 19.64, 'liso', 0x414245);
  }
  for (let y = 7.2; y < 18; y += 3.2) pano('der', 2, 31.4, y, y + 0.05, 19.64, 'liso', 0x3e3f42);

  // Back wall and its windows
  const T0 = [0.05, 32.3], T1 = [19.62, 31.45];
  banda(T0, T1, 0, HA, 0, 'concreto', 0xa8a9a5);
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 1.2 : 5.1 + (f - 1) * 3.2;
    for (let i = 0; i < 6; i++) {
      const p = lerp(T0, T1, 0.07 + i * 0.15), q = lerp(T0, T1, 0.17 + i * 0.15);
      banda(p, q, y - 0.07, y + 1.67, 0.02, 'liso', MARCO);
      banda(lerp(p, q, 0.04), lerp(p, q, 0.485), y, y + 1.6, 0.035, 'vidrio', 0x4b5054);
      banda(lerp(p, q, 0.515), lerp(p, q, 0.96), y, y + 1.6, 0.035, 'vidrio', 0x4b5054);
    }
  }

  // Front roof, behind the parapet
  const TR = 0x85857f;
  plano(A, B, C, [izqX(3.8), 3.8], HR, 'concreto', TR);
  plano(C, D, E, [17.8, 3.8], HR, 'concreto', TR);
  plano(E, [19.62, 1.92], [19.62, 3.8], [17.8, 3.8], HR, 'concreto', TR);
  plano([izqX(3.8), 3.8], [19.62, 3.8], [19.62, 9], [izqX(9), 9], HR, 'concreto', TR);
  // Taller rear volume
  pano('frente', izqX(9), 19.62, HR, HA, 9, 'concreto', 0xa5a6a2);
  plano([izqX(9), 9], [19.62, 9], T1, T0, HA - 0.25, 'concreto', 0x7d7d78);
  caja(18.7, 19.66, HR, HA, 8.9, 9.5, 'concreto', 0xb9bbbb);
  ventana('frente', 5, 7, 18.5, 20, 9, { vidrio: 0x4b5054, marco: MARCO, nx: 2 });
  pano('frente', 9, 10, HR, 19.9, 8.97, 'metal', 0x6b6e70);

  // ---------- Soffit of the overhang ----------
  plano(C, D, E, [17.8, 3.8], HS, 'liso', SOFITO);
  plano(E, F, G, K, HS, 'liso', SOFITO);
  plano(E, [19.62, 1.92], [19.62, 3.8], [17.8, 3.8], HS, 'liso', SOFITO);
  plano([7.6, 3.8], [19.62, 3.8], [19.62, 12], [7.6, 12], HS, 'liso', 0x6d6d6a);
  plano(S, [8.78, 3.0], [8.78, 3.8], [S[0], 3.8], HS + 0.01, 'liso', SOFITO);

  // ---------- White left panel ----------
  banda(A, B, 0, 16.45, 0, 'liso', 0xd6d9dc);
  banda(B, M, 0, 16.45, 0, 'liso', BLANCO);
  banda(M, S, 0, HS, 0, 'liso', BLANCO);
  banda(A, B, 16.45, HP, 0, 'liso', AZULOSC);
  banda(B, M, 16.45, HP, 0, 'liso', AZULOSC);
  for (let y = HS; y < 16; y += 2.1) {
    banda(A, B, y, y + 0.035, -0.012, 'liso', JUNTA);
    banda(B, M, y, y + 0.035, -0.012, 'liso', JUNTA);
  }

  // ---------- Blue bands and strip windows ----------
  const R = 0.18, ALT = 1.75, sill = [5.1, 8.3, 11.5, 14.7];
  const nM = normal(B, C);
  const Mi = [M[0] + nM[0] * R, M[1] + nM[1] * R];
  const Ci = inglete(B, C, D, R), Di = inglete(C, D, E, R), Ei = [17.8, 1.5 + R];
  const ext = [[M, C], [C, D], [D, E]], ins = [[Mi, Ci], [Ci, Di], [Di, Ei]];
  for (let s = 0; s < 3; s++) {
    const p = ext[s][0], q = ext[s][1], pi = ins[s][0], qi = ins[s][1];
    let y = HS;
    for (let f = 0; f < 4; f++) {
      banda(p, q, y, sill[f], 0, 'liso', AZUL);
      plano(p, q, qi, pi, sill[f], 'liso', 0x6a88a2);
      plano(p, q, qi, pi, sill[f] + ALT, 'liso', 0x3d4650);
      y = sill[f] + ALT;
    }
    banda(p, q, y, HP, 0, 'liso', AZULOSC);
  }
  const VID = [0x3f4144, 0x47474a, 0x504d4b, 0x81776c];
  for (let f = 0; f < 4; f++) {
    const y0 = sill[f], y1 = y0 + ALT;
    // Oblique sides of the V
    for (let s = 0; s < 2; s++) {
      const p = ins[s][0], q = ins[s][1], n = s === 0 ? 3 : 4;
      banda(p, q, y0, y1, 0, 'vidrio', VID[f]);
      banda(p, q, y0, y0 + 0.07, -0.03, 'metal', MARCO);
      banda(p, q, y1 - 0.07, y1, -0.03, 'metal', MARCO);
      for (let i = 0; i <= n; i++) {
        const t = Math.min(0.985, Math.max(0, i / n - 0.0075));
        banda(lerp(p, q, t), lerp(p, q, t + 0.015), y0, y1, -0.03, 'metal', MARCO);
      }
    }
    // Straight section: six panes
    rejilla(Di[0], 17.8, y0, y1, 6, 1, (a0, a1, b0, b1) => {
      ventana('frente', a0, a1, b0, b1, 1.5 + R, { vidrio: VID[f], marco: MARCO, grosor: 0.04, saliente: 0.03 });
    }, { margenX: 0, margenY: 0 });
    // White jamb closing the strip on the left
    cuad([M[0], y0, M[1]], [Mi[0], y0, Mi[1]], [Mi[0], y1, Mi[1]], [M[0], y1, M[1]], 'liso', BLANCO);
  }

  // Yellow bank frame around the first upper floor window
  const AM = 0xd9a13c;
  for (let s = 0; s < 2; s++) {
    const p = ext[s][0], q = s === 0 ? C : lerp(C, D, 0.75);
    banda(p, q, sill[0] - 0.2, sill[0] + 0.03, -0.03, 'liso', AM);
    banda(p, q, sill[0] + ALT - 0.03, sill[0] + ALT + 0.2, -0.03, 'liso', AM);
  }
  banda(M, lerp(M, C, 0.09), sill[0] - 0.2, sill[0] + ALT + 0.2, -0.03, 'liso', AM);
  banda(lerp(C, D, 0.71), lerp(C, D, 0.75), sill[0] - 0.2, sill[0] + ALT + 0.2, -0.03, 'liso', AM);

  // ---------- White projecting column, right ----------
  banda(E, F, HS, HC, 0, 'liso', 0xd3d7db);
  banda(F, G, HS, HC, 0, 'liso', BLANCO);
  pano('der', G[1], K[1], HS, HC, 20, 'concreto', 0x3a3b3d);
  banda(E, K, HS, HC, 0, 'liso', 0xc9cccf);
  plano(E, F, G, K, HC, 'liso', 0xc9cccf);
  for (let y = HS + 2.05; y < HC - 0.5; y += 2.05) {
    banda(E, F, y, y + 0.035, -0.012, 'liso', JUNTA);
    banda(F, G, y, y + 0.035, -0.012, 'liso', JUNTA);
  }

  // ---------- Ground floor: bank ----------
  const AZB = 0x12308f;
  // Door, sign band and vent on the oblique white wall
  banda(lerp(B, C, 0.50), lerp(B, C, 0.70), 0, 2.3, -0.02, 'metal', MARCO);
  banda(lerp(B, C, 0.515), lerp(B, C, 0.685), 0.08, 2.22, -0.035, 'vidrio', 0x46525a);
  banda(lerp(B, C, 0.53), lerp(B, C, 0.67), 1.2, 1.9, -0.045, 'liso', 0xb9c6cc);
  banda(lerp(B, C, 0.46), S, 3.2, 3.95, -0.08, 'liso', AZB);
  banda(lerp(B, C, 0.16), lerp(B, C, 0.25), 1.0, 1.45, -0.02, 'metal', 0x5a544c);
  banda(A, B, 0, 0.3, -0.01, 'concreto', 0xa4a5a3);
  banda(B, lerp(B, C, 0.5), 0, 0.3, -0.01, 'concreto', 0xa4a5a3);
  // Shopfront
  pano('frente', S[0], 11, 0, HS, 3.0, 'liso', 0x25272b);
  caja(S[0], 9.35, 0, 0.5, 2.92, 3.05, 'liso', 0xd5d7d8);
  ventana('frente', 7.0, 9.35, 0.5, 3.15, 3.0, { vidrio: 0x30383f, marco: MARCO, nx: 3 });
  ventana('frente', 9.45, 10.95, 0.03, 2.55, 3.0, { vidrio: 0x29323a, marco: MARCO, nx: 2 });
  pano('frente', 9.45, 10.95, 2.62, 3.1, 2.95, 'liso', AZB);
  pano('frente', 9.65, 10.1, 1.1, 1.65, 2.92, 'liso', 0xe6e8ea);
  caja(S[0], 11, 3.2, 3.95, 2.9, 3.05, 'liso', AZB);
  aviso('frente', 7.6, 10.4, 3.23, 3.92, 2.88, 'BBVA', { fondo: AZB, tinta: 0xffffff });

  // ---------- Stair lobby and vehicle passage ----------
  caja(11, 11.2, 0, HS, 2.2, 12, 'liso', 0xcfd1d1);
  for (let i = 0; i < 7; i++) {
    caja(11.2, 14.0, 0, 0.17 * (i + 1), 6 + i * 0.32, 8.6, 'concreto', 0x5c5b58);
  }
  caja(11.2, 14.2, 0, HS, 8.6, 12, 'liso', 0x3a3a3b);
  caja(13.3, 14.2, 0, HS, 1.7, 3.0, 'concreto', 0xa3a49f);
  caja(18.9, 19.62, 0, HS, 1.2, 2.6, 'concreto', GRIS);
  caja(19.3, 19.58, 0, HS, 2.6, 12, 'concreto', 0x77766f);
  pano('izq', 3.4, 4.8, 0.8, 2.6, 19.28, 'liso', 0x23467f);
  pano('izq', 5.6, 6.8, 1.5, 3.0, 19.28, 'liso', 0xb98a35);
  caja(14.2, 19.3, 3.65, HS, 4.5, 4.8, 'concreto', 0x7d7d78);
  caja(14.2, 19.3, 3.65, HS, 8, 8.3, 'concreto', 0x6d6d69);

  // ---------- Billboards on the right party wall ----------
  const AZV = 0x1f86d6;
  caja(19.6, 19.9, 5.2, 9.2, 2.6, 12.6, 'metal', 0x2a2b2d);
  pano('der', 2.6, 12.6, 6.0, 9.2, 19.92, 'liso', AZV);
  aviso('der', 2.9, 7.6, 7.9, 9.0, 19.94, 'EN VILLETA', { fondo: AZV, tinta: 0xffffff });
  aviso('der', 3.1, 7.2, 7.0, 7.75, 19.94, '135 SALARIOS', { fondo: 0xe4573a, tinta: 0xffffff });
  pano('der', 5.8, 6.7, 6.1, 6.9, 19.94, 'liso', 0xeef1f3);
  pano('der', 8.0, 12.6, 6.0, 9.2, 19.94, 'liso', 0x5aa9d8);
  pano('der', 8.9, 11.4, 6.5, 8.7, 19.955, 'liso', 0xb87f92);
  aviso('der', 2.6, 12.6, 5.2, 6.0, 19.94, '314 762 4496 - 311 441 9759', { fondo: 0x17191c, tinta: 0xffffff });
  caja(19.6, 19.9, 3.7, 4.8, 2.6, 8.2, 'metal', 0x2a2b2d);
  aviso('der', 2.6, 8.2, 3.7, 4.8, 19.93, 'P  CITY PARKING', { fondo: 0x2b95dc, tinta: 0xffffff });
  for (let i = 0; i < 5; i++) {
    const z = 2.8 + i * 2.4;
    caja(19.6, 19.72, 0, 5.2, z, z + 0.1, 'metal', 0x1d1e20);
  }
  caja(19.6, 19.7, 2.6, 2.7, 2.8, 12.5, 'metal', 0x1d1e20);
}
