export const medidas = { ancho: 75.9, fondo: 39.7, alto: 48.5 };
export default function edificio({caja, cuad}){
  const LAD = 0x97523a, GRI = 0x7f7d75, NEG = 0x3a3a3a, VID = 0x45535b, BAL = 0x55504c, PIE = 0x8a867c;
  const Y0 = 3.6, H = 2.75, N = 15, YT = Y0 + N * H, YP = YT + 1;
  // Muro entre dos puntos de la planta: pt da el punto a s metros de P y d metros hacia afuera
  const muro = (P, Q) => {
    const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), ux = (Q[0] - P[0]) / L, uz = (Q[1] - P[1]) / L;
    const pt = (s, y, d) => [P[0] + ux * s + uz * d, y, P[1] + uz * s - ux * d];
    const lam = (s0, s1, y0, y1, d, m, k) => cuad(pt(s0, y0, d), pt(s1, y0, d), pt(s1, y1, d), pt(s0, y1, d), m, k);
    // Balcón: frente, losa y costados
    const balcon = (s0, s1, y, d, k) => {
      lam(s0, s1, y - 0.15, y + 0.85, d, 'liso', k);
      cuad(pt(s0, y, 0), pt(s1, y, 0), pt(s1, y, d), pt(s0, y, d), 'concreto', GRI);
      [s0, s1].forEach(s => cuad(pt(s, y - 0.15, 0), pt(s, y - 0.15, d), pt(s, y + 0.85, d), pt(s, y + 0.85, 0), 'liso', k));
    };
    const trama = (s0, s1, alf, m, k) => {
      lam(s0, s1, Y0, YT, 0.06, 'vidrio', VID);
      for (let i = 0; i <= N; i++) lam(s0, s1, Math.max(Y0, Y0 + i * H - 0.25), Math.min(YT, Y0 + i * H + alf), 0.14, m, k);
    };
    return { L, lam, balcon, trama };
  };
  const prisma = (V) => {
    V.forEach((P, i) => { const w = muro(P, V[(i + 1) % V.length]); w.lam(0, w.L, Y0, YP, 0, 'ladrillo', LAD); w.lam(0, w.L, 0, Y0, 0, 'concreto', PIE); });
    cuad(...V.map(([x, z]) => [x, YP - 0.3, z]), 'concreto', GRI);
  };
  // Costado largo: franjas [tipo, inicio, fin] en fracción; l ladrillo con ventanas, v vidrio oscuro
  const costado = (w, tiras) => tiras.forEach(([t, a, b]) => {
    if (t === 'l') w.trama(a * w.L, b * w.L, 1.15, 'ladrillo', LAD);
    else { w.trama(a * w.L, b * w.L, 0.35, 'metal', NEG); [a, b].forEach(f => w.lam(f * w.L - 0.35, f * w.L + 0.35, Y0, YP, 0.2, 'liso', GRI)); }
  });
  // Vértices en orden: frente izquierda, frente derecha, fondo derecha, fondo izquierda
  const ALAS = [[[17.4, 0.6], [38, 0.6], [19.4, 39.2], [0.4, 37.4]], [[56, 0.6], [75.5, 0.6], [58.6, 38.4], [38.8, 36]]];
  ALAS.forEach((V, k) => {
    prisma(V);
    const f = muro(V[0], V[1]), d = muro(V[1], V[2]), t = muro(V[2], V[3]), z = muro(V[3], V[0]);
    // Frente a la avenida: machones grises, vidrio, balcones, vidrio y ladrillo a la derecha
    f.lam(0, 14.6, Y0, YP, 0.03, 'liso', GRI);
    f.trama(1, 5.2, 0.55, 'metal', NEG);
    f.lam(5.8, 8.6, Y0, YT, 0.06, 'vidrio', VID);
    for (let i = 0; i < N; i++) f.balcon(5.8, 8.6, Y0 + i * H, 1, BAL);
    f.trama(9.6, 14, 0.55, 'metal', NEG);
    f.trama(15.6, 18.2, 1.15, 'ladrillo', LAD);
    for (let j = 0; j < 4; j++) f.lam(1 + j * 4.6, 4.6 + j * 4.6, 0.9, 2.8, 0.06, 'vidrio', VID);
    // Costados; el que recibe el puente sólo lleva las franjas que quedan libres
    costado(d, k ? [['l', 0.05, 0.2], ['v', 0.25, 0.42], ['l', 0.47, 0.62], ['v', 0.68, 0.9]] : [['l', 0.6, 0.72], ['v', 0.77, 0.95]]);
    costado(z, k ? [['v', 0.04, 0.2], ['l', 0.72, 0.95]] : [['v', 0.06, 0.24], ['l', 0.3, 0.44], ['v', 0.5, 0.66], ['l', 0.74, 0.95]]);
    // Testero trasero: ladrillo y pila de balcones en la esquina
    t.trama(8, 12, 0.35, 'metal', NEG);
    t.lam(1, 5, Y0, YT, 0.06, 'vidrio', VID);
    for (let i = 0; i < N; i++) t.balcon(1, 5, Y0 + i * H, 1, GRI);
  });
  // Puente central con balcones a ambos lados
  const P = [[34.6, 7], [52, 13.8], [44, 28], [27, 21]];
  prisma(P);
  [muro(P[0], P[1]), muro(P[2], P[3])].forEach((w, k) => {
    w.lam(2, 15.6, Y0, YT, 0.06, 'vidrio', VID);
    for (let i = 0; i < N; i++) w.balcon(k ? 3 : 2.4, 15, Y0 + i * H, 1, BAL);
    w.lam(8.4, 9.2, Y0, YT, 1.08, 'ladrillo', LAD);
  });
  // Cuartos de máquinas
  caja(18, 25, YP - 0.3, YP + 2.4, 13, 21, 'liso', GRI);
  caja(56, 63, YP - 0.3, YP + 2.4, 13, 21, 'liso', GRI);
}
