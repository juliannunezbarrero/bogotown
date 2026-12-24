export const medidas = { ancho: 19.6, fondo: 45.5, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0xaaa79d, CAP = 0x4b4a43, MORT = 0x9b9282;
  const BLOQ = [0x8b8070, 0x817665, 0x94897a, 0x786e5f, 0x8f8472, 0x857b6b];
  const NEGRO = [0x37352e, 0x45423a, 0x302f2a];
  const k = 1.8 / 19.6;

  // point on the oblique front line, d metres behind it
  const P = (x, y, d) => [x, y, x * k + d];
  // block parallel to the oblique front
  function blk(xa, xb, y0, y1, d0, d1, mat, col){
    cuad(P(xa,y0,d0), P(xb,y0,d0), P(xb,y1,d0), P(xa,y1,d0), mat, col);
    cuad(P(xb,y0,d1), P(xa,y0,d1), P(xa,y1,d1), P(xb,y1,d1), mat, col);
    cuad(P(xa,y1,d0), P(xb,y1,d0), P(xb,y1,d1), P(xa,y1,d1), mat, col);
    cuad(P(xa,y0,d1), P(xa,y0,d0), P(xa,y1,d0), P(xa,y1,d1), mat, col);
    cuad(P(xb,y0,d0), P(xb,y0,d1), P(xb,y1,d1), P(xb,y1,d0), mat, col);
  }

  // ---------- yard slab ----------
  caja(0.55, 19.3, 0, 0.06, 2.0, 45.3, 'concreto', 0x77766f);
  cuad([0.2,0.05,0.25], [19.3,0.05,2.0], [19.3,0.05,2.1], [0.55,0.05,2.1], 'concreto', 0x77766f);

  // ---------- front wall: split-face block between concrete posts ----------
  const X0 = 0.05, X1 = 19.55, N = 7, paso = (X1 - X0 - 0.2) / N;
  blk(X0, X1, 0, 2.76, 0.1, 0.3, 'concreto', MORT);
  const filas = 14, hf = 2.75 / filas;
  for (let b = 0; b < N; b++) {
    const a = X0 + 0.2 + b * paso, z = X0 + (b + 1) * paso;
    for (let f = 0; f < filas; f++) {
      const y0 = f * hf + 0.008, y1 = (f + 1) * hf - 0.008;
      let x = a - (f % 2 ? 0.2 : 0), c = 0;
      while (x < z - 0.03) {
        const xa = Math.max(a, x) + 0.007, xb = Math.min(z, x + 0.4) - 0.007;
        if (xb - xa > 0.03) {
          const h = (b * 7 + f * 13 + c * 5 + ((f * c) % 7) * 3) % 6;
          const col = f === 0 ? NEGRO[h % 3] : (f === 1 && h === 2 ? 0x5a5448 : BLOQ[h]);
          cuad(P(xa,y0,0.085), P(xb,y0,0.085), P(xb,y1,0.085), P(xa,y1,0.085), 'concreto', col);
        }
        x += 0.4; c++;
      }
    }
  }
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * paso;
    blk(x, x + 0.2, 0, 2.78, 0.04, 0.36, 'concreto', CONC);
  }
  blk(X0, X1, 2.75, 2.95, 0.05, 0.35, 'concreto', 0x9f9c91);
  blk(X0, X1, 2.94, 3.05, 0.0, 0.4, 'concreto', CAP);

  // ---------- razor wire coil ----------
  const vueltas = 75, pv = 18.8 / vueltas, S = 8;
  const W = (n, r) => {
    const a = n / S * Math.PI * 2;
    return P(0.4 + n * pv / S + 0.11 * Math.sin(a), 3.28 - r * Math.cos(a), 0.2 + 0.17 * Math.sin(a));
  };
  for (let n = 0; n < vueltas * S; n++) {
    cuad(W(n, 0.245), W(n + 1, 0.245), W(n + 1, 0.225), W(n, 0.225), 'metal', 0x8d9192);
  }
  for (let i = 0; i <= N; i++) {
    const x = X0 + 0.09 + i * paso;
    blk(x, x + 0.025, 3.0, 3.54, 0.19, 0.215, 'metal', 0x6f7373);
  }
  for (const y of [3.27, 3.52]) {
    cuad(P(0.14,y,0.2), P(19.4,y,0.2), P(19.4,y+0.012,0.2), P(0.14,y+0.012,0.2), 'metal', 0x858989);
  }

  // ---------- side and back boundary walls ----------
  caja(19.1, 19.36, 0, 2.95, 1.95, 45.4, 'concreto', 0x877d6d);
  caja(19.07, 19.39, 2.95, 3.05, 1.95, 45.4, 'concreto', CAP);
  caja(0.55, 0.78, 0, 2.95, 6.9, 45.4, 'concreto', 0x877d6d);
  caja(0.52, 0.81, 2.95, 3.05, 6.9, 45.4, 'concreto', CAP);
  caja(0.55, 19.36, 0, 2.95, 45.15, 45.38, 'concreto', 0x877d6d);
  caja(0.55, 19.36, 2.95, 3.05, 45.1, 45.41, 'concreto', CAP);
  cuad([0.05,0,0.3], [0.55,0,6.95], [0.55,3.0,6.95], [0.05,3.0,0.3], 'concreto', 0x877d6d);
  cuad([0.28,0,0.3], [0.78,0,6.95], [0.78,3.0,6.95], [0.28,3.0,0.3], 'concreto', 0x877d6d);
  cuad([0.05,3.0,0.3], [0.28,3.0,0.3], [0.78,3.0,6.95], [0.55,3.0,6.95], 'concreto', CAP);
  for (let i = 0; i < 16; i++) {
    const z = 2.0 + i * 2.88;
    caja(19.07, 19.39, 0, 2.96, z, z + 0.2, 'concreto', CONC);
    if (z > 7) caja(0.52, 0.81, 0, 2.96, z, z + 0.2, 'concreto', CONC);
  }
  for (let i = 1; i < 7; i++) {
    const x = 0.6 + i * 2.65;
    caja(x, x + 0.2, 0, 2.96, 45.1, 45.41, 'concreto', CONC);
  }

  // ---------- glazed pavilion ----------
  const L = 0.95, R = 11.5, F = 20.5, B = 44, H = 7.5;
  const VID = 0x6f8b8d, VID2 = 0x8aa3a3, MAR = 0xb9c0c0;
  caja(L, R, 0, H, F, B, 'liso', 0x66706f);
  caja(L - 0.03, R + 0.12, 0, 0.35, F - 0.12, B + 0.1, 'concreto', 0x96948b);

  // front curtain wall
  ventana('frente', L + 0.1, R - 0.1, 0.35, 3.6, F - 0.01, {vidrio: VID, marco: MAR, nx: 9, ny: 3, grosor: 0.06});
  ventana('frente', L + 0.1, R - 0.1, 3.85, 7.4, F - 0.01, {vidrio: VID2, marco: MAR, nx: 9, ny: 3, grosor: 0.06});
  caja(L, R + 0.1, 3.6, 3.85, F - 0.12, F + 0.02, 'metal', 0xa5abab);

  // right and rear curtain walls
  const M = 6, dz = (B - F) / M;
  for (let i = 0; i < M; i++) {
    const a = F + i * dz + 0.08, b = F + (i + 1) * dz - 0.08;
    ventana('der', a, b, 0.35, 3.6, R + 0.01, {vidrio: VID, marco: MAR, nx: 3, ny: 3, grosor: 0.06});
    ventana('der', a, b, 3.85, 7.4, R + 0.01, {vidrio: VID2, marco: MAR, nx: 3, ny: 3, grosor: 0.06});
  }
  caja(R - 0.02, R + 0.12, 3.6, 3.85, F - 0.12, B, 'metal', 0xa5abab);
  for (let i = 0; i < 3; i++) {
    const a = L + 0.1 + i * 3.48;
    ventana('fondo', a, a + 3.35, 3.85, 7.4, B + 0.01, {vidrio: VID, marco: MAR, nx: 3, ny: 3});
    ventana('fondo', a, a + 3.35, 0.35, 3.6, B + 0.01, {vidrio: VID, marco: MAR, nx: 3, ny: 3});
  }
  // left side: panelled wall with a high glazed strip
  for (let i = 0; i < M; i++) {
    ventana('izq', F + i * dz + 0.1, F + (i + 1) * dz - 0.1, 4.2, 7.2, L - 0.01, {vidrio: VID, marco: MAR, nx: 3, ny: 2});
  }

  // sunshade fins and brackets under the side eave
  for (const y of [6.3, 6.75, 7.2]) {
    caja(R + 0.5, R + 0.75, y, y + 0.05, F - 0.1, B - 0.1, 'metal', 0x7f8686);
  }
  for (let i = 0; i <= M; i++) {
    const z = Math.min(F + i * dz, B - 0.12);
    caja(R - 0.02, R + 0.14, 0, H, z, z + 0.12, 'metal', 0xc6caca);
    for (const y of [6.25, 6.7, 7.15]) caja(R, R + 0.75, y, y + 0.06, z, z + 0.08, 'metal', 0x6b7171);
  }

  // ---------- tilted roof with deep dark eaves ----------
  const RL = 0.6, RR = 13.1, RF = 17.9, RB = 44.85, e = 0.3;
  const a = [RL, 8.7, RF], b = [RR, 9.1, RF], c = [RR, 8.3, RB], d = [RL, 7.9, RB];
  const low = p => [p[0], p[1] - e, p[2]];
  const GRIS = 0xa3a7a9, OSC = 0x3b3f42;
  cuad(a, b, c, d, 'metal', 0x9a9ea0);
  cuad(low(a), low(b), b, a, 'metal', GRIS);
  cuad(low(b), low(c), c, b, 'metal', GRIS);
  cuad(low(c), low(d), d, c, 'metal', GRIS);
  cuad(low(d), low(a), a, d, 'metal', GRIS);
  const g1 = [L, H - 0.05, F], g2 = [R, H - 0.05, F], g3 = [R, H - 0.05, B], g4 = [L, H - 0.05, B];
  cuad(g1, g2, low(b), low(a), 'liso', OSC);
  cuad(g2, g3, low(c), low(b), 'liso', 0x5d6265);
  cuad(g3, g4, low(d), low(c), 'liso', OSC);
  cuad(g4, g1, low(a), low(d), 'liso', OSC);
  // light trim where the soffit meets the glass
  caja(L, R + 0.1, 7.38, 7.52, F - 0.1, F + 0.02, 'metal', 0xc3c8c8);
  caja(R - 0.02, R + 0.1, 7.38, 7.52, F - 0.1, B, 'metal', 0xc3c8c8);
}
