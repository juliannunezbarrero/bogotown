export const medidas = { ancho: 32.1, fondo: 10.2, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9e6750, L2 = 0x8f5b47, TEJA = 0x85888a, TEJA2 = 0x74777a, CONC = 0xb3aba0;
  const MARCO = 0xd3d1cb, OSC = 0x4a4744, V1 = 0x5d6a72, V2 = 0x8d979b, V3 = 0x3c464d;
  const X0 = 0.5, X1 = 31.5, ZF = 0.6, ZB = 9.4, ZM = 5.0, H = 13.1, R = 15.4;
  const C0 = 14.2, C1 = 17.8, ZC = 1.6, P = 2.6, N = 5;
  const m = (R - H) / (ZM - ZF);

  // Main volumes, with a recessed central stair core
  caja(X0, C0, 0, H, ZF, ZB, 'ladrillo', L);
  caja(C1, X1, 0, H, ZF, ZB, 'ladrillo', L);
  caja(C0, C1, 0, H, ZC, ZB, 'ladrillo', L2);
  caja(C0, C1, 12.6, H, ZF, ZC, 'ladrillo', L);

  // Gabled end walls
  for (const x of [X0, X1]) {
    cuad([x, R, ZM], [x, H, ZB], [x, H, ZM], [x, H, ZF], 'ladrillo', L);
  }

  // Main roof
  const zo = 0.25, yo = H - m * zo;
  inclinado(X0, X1, yo, ZF - zo, R, ZM, 'concreto', TEJA);
  cuad([X0, R, ZM], [X1, R, ZM], [X1, yo, ZB + 0.15], [X0, yo, ZB + 0.15], 'concreto', TEJA);
  caja(X0, X1, yo - 0.13, yo, ZF - zo, ZF, 'concreto', 0x8c8780);
  caja(X0, X1, yo - 0.13, yo, ZB, ZB + 0.15, 'concreto', 0x8c8780);
  caja(X0, X1, R - 0.08, R + 0.1, ZM - 0.16, ZM + 0.16, 'concreto', TEJA2);
  // Roof sheet joints
  for (let i = 1; i < 26; i++) {
    const x = X0 + i * (X1 - X0) / 26;
    inclinado(x - 0.04, x + 0.04, yo + 0.03, ZF - zo, R + 0.03, ZM, 'concreto', TEJA2);
  }
  // Brick copings along the gable edges
  for (const [a, b] of [[X0, X0 + 0.28], [X1 - 0.28, X1]]) {
    const u = 0.16;
    inclinado(a, b, H + u, ZF, R + u, ZM, 'concreto', CONC);
    cuad([a, R + u, ZM], [b, R + u, ZM], [b, H + u, ZB], [a, H + u, ZB], 'concreto', CONC);
    for (const x of [a, b]) {
      cuad([x, H, ZF], [x, H + u, ZF], [x, R + u, ZM], [x, R, ZM], 'ladrillo', L2);
      cuad([x, H, ZB], [x, H + u, ZB], [x, R + u, ZM], [x, R, ZM], 'ladrillo', L2);
    }
    pano('frente', a, b, H - 0.1, H + u, ZF - 0.01, 'ladrillo', L2);
    pano('fondo', a, b, H - 0.1, H + u, ZB + 0.01, 'ladrillo', L2);
  }

  // Projecting gabled bays on the main facade
  const G = 14.6, zr = ZF + (G - H) / m;
  for (const [a, b] of [[9.8, C0], [C1, 22.2]]) {
    const c = (a + b) / 2;
    caja(a, b, 0, H, 0, ZF, 'ladrillo', L);
    cuad([c, G, 0], [a, H, 0], [c, H, 0], [b, H, 0], 'ladrillo', L);
    cuad([a, H, 0], [c, G, 0], [c, G, zr], [a, H, ZF], 'concreto', TEJA);
    cuad([b, H, 0], [c, G, 0], [c, G, zr], [b, H, ZF], 'concreto', TEJA);
    // coping line on the small gable
    cuad([a, H - 0.14, -0.02], [a, H, -0.02], [c, G, -0.02], [c, G - 0.14, -0.02], 'concreto', CONC);
    cuad([b, H - 0.14, -0.02], [b, H, -0.02], [c, G, -0.02], [c, G - 0.14, -0.02], 'concreto', CONC);
  }

  // Main facade windows, mirrored about the centre
  const par = (a, b, s) => s ? [32 - b, 32 - a] : [a, b];
  for (let s = 0; s < 2; s++) {
    for (let k = 0; k < N; k++) {
      const y = k * P;
      const [a, b] = par(2.5, 4.1, s);
      ventana('frente', a, b, y + 0.85, y + 2.25, ZF, {vidrio: (k + s) % 2 ? V2 : V1, marco: MARCO, nx: 2});
      caja(a - 0.08, b + 0.08, y + 0.73, y + 0.85, ZF - 0.1, ZF, 'concreto', CONC);

      const [c, d] = par(4.5, 8.7, s);
      const alta = k === 1 || k === 2;
      ventana('frente', c, d, y + (alta ? 0.4 : 0.75), y + 2.3, ZF,
        {vidrio: (k + s) % 3 === 0 ? V1 : V2, marco: MARCO, nx: 4, ny: alta ? 2 : 1});
      const ys = y + (alta ? 0.4 : 0.75);
      caja(c - 0.08, d + 0.08, ys - 0.13, ys, ZF - 0.22, ZF, 'concreto', CONC);
      if (alta) baranda('frente', c, d, ys, ZF - 0.17, {alto: 0.7, color: OSC, cada: 0.22});
      caja(c - 0.08, d + 0.08, y + 2.3, y + 2.42, ZF - 0.06, ZF, 'concreto', CONC);

      const [e, f] = par(10.9, 13.5, s);
      ventana('frente', e, f, y + 0.95, y + 2.2, 0, {vidrio: k % 2 ? V1 : V3, marco: MARCO, nx: 3});
      caja(e - 0.08, f + 0.08, y + 0.83, y + 0.95, -0.08, 0, 'concreto', CONC);
    }
  }

  // Central stair core and entrance
  for (let k = 1; k < N; k++) {
    ventana('frente', 14.9, 17.1, k * P + 0.6, k * P + 2.0, ZC, {vidrio: V3, marco: OSC, nx: 3, ny: 2});
    caja(14.8, 17.2, k * P + 0.48, k * P + 0.6, ZC - 0.1, ZC, 'concreto', CONC);
  }
  ventana('frente', 14.8, 17.2, 0.1, 2.3, ZC, {vidrio: V3, marco: OSC, nx: 4, ny: 2});
  caja(C0, C1, 2.45, 2.63, 0.3, ZC, 'concreto', CONC);
  caja(C0, C1, 0, 0.1, 0.3, ZC, 'concreto', CONC);

  // End walls: blank brick, projecting upper shaft, pairs of small windows
  for (const cara of ['izq', 'der']) {
    const iz = cara === 'izq';
    const w = iz ? X0 : X1, q = iz ? 0 : 32;
    const xa = Math.min(w, q), xb = Math.max(w, q);
    caja(xa, xb, 7.45, 13.9, 4.1, 6.3, 'ladrillo', L);
    caja(iz ? 0.22 : X1, iz ? X0 : 31.78, 13.9, 14.15, 4.1, 6.3, 'ladrillo', L2);
    caja(xa, xb, 7.37, 7.45, 4.1, 6.3, 'concreto', 0x8a6555);
    for (let k = 0; k < N; k++) {
      const y = 1.25 + k * P;
      const p = k > 2 ? q : w;
      for (const z of [4.4, 5.4]) {
        ventana(cara, z, z + 0.62, y, y + 0.72, p, {vidrio: V3, marco: MARCO, grosor: 0.06});
      }
    }
  }

  // Rear facade
  for (let s = 0; s < 2; s++) {
    for (let k = 0; k < N; k++) {
      const y = k * P;
      for (const [u, v, n] of [[2.2, 4.4, 2], [5.6, 8.4, 3], [9.8, 11.2, 2], [12.2, 13.4, 1]]) {
        const [a, b] = par(u, v, s);
        ventana('fondo', a, b, y + 0.95, y + 2.2, ZB, {vidrio: (k + n) % 2 ? V1 : V2, marco: MARCO, nx: n});
        caja(a - 0.08, b + 0.08, y + 0.83, y + 0.95, ZB, ZB + 0.08, 'concreto', CONC);
      }
    }
  }
  for (let k = 0; k < N; k++) {
    ventana('fondo', 15.2, 16.8, k * P + 1.1, k * P + 2.1, ZB, {vidrio: V3, marco: OSC, nx: 2});
  }
}
