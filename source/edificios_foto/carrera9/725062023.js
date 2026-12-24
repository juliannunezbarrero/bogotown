export const medidas = { ancho: 10.1, fondo: 24.9, alto: 15 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d2, BLANCO2 = 0xcbcac4, TORRE = 0xa3a9b1, TORRE_LADO = 0x8f959d;
  const JUNTA = 0x7d838b, OSCURO = 0x5d636b, CLARO = 0xe6e9ec, VIDRIO = 0x5b6f7d, MARCO = 0x4a4e52;

  // ---------- Nave (main hall) ----------
  const HN = 7.0;
  caja(0.1, 10.1, 0, HN, 7.6, 24.6, 'liso', BLANCO);
  techo(0.3, 9.9, 7.8, 24.4, HN + 0.02, 'metal', 0x9a9d9f);
  // parapets
  caja(0.1, 10.1, HN, HN + 0.4, 7.6, 7.8, 'liso', BLANCO);
  caja(0.1, 10.1, HN, HN + 0.4, 24.4, 24.6, 'liso', BLANCO);
  caja(0.1, 0.3, HN, HN + 0.4, 7.8, 24.4, 'liso', BLANCO);
  caja(9.9, 10.1, HN, HN + 0.4, 7.8, 24.4, 'liso', BLANCO);
  // roof seams
  for (let z = 9; z < 24; z += 1.5) caja(0.3, 9.9, HN, HN + 0.07, z, z + 0.06, 'metal', 0x85898c);
  // long roof light over the hall
  caja(4.3, 5.9, HN, HN + 0.35, 11, 20, 'metal', 0xb4b7b8);
  techo(4.4, 5.8, 11.1, 19.9, HN + 0.37, 'vidrio', VIDRIO);

  // ---------- Curved, stepped white front wall ----------
  const N = 15;
  const curva = (i) => {
    const a = (i / N) * Math.PI / 2;
    return [7.0 - 4.9 * Math.cos(a), 7.6 - 3.8 * Math.sin(a)];
  };
  const altura = (i) => (i < 5 ? 6.2 : i < 9 ? 7.0 : 7.7);
  for (let i = 0; i < N; i++) {
    const [xa, za] = curva(i), [xb, zb] = curva(i + 1), h = altura(i);
    cuad([xa, 0, za], [xb, 0, zb], [xb, h, zb], [xa, h, za], 'liso', BLANCO);
    cuad([xa, h, za], [xb, h, zb], [xb, h, 7.7], [xa, h, 7.7], 'liso', BLANCO2);
    // vertical return at each step in height
    const prev = i === 0 ? 0 : altura(i - 1);
    if (h > prev) cuad([xa, prev, za], [xa, prev, 7.7], [xa, h, 7.7], [xa, h, za], 'liso', BLANCO2);
    // back face rising above the hall
    if (h > HN) cuad([xa, HN, 7.7], [xb, HN, 7.7], [xb, h, 7.7], [xa, h, 7.7], 'liso', BLANCO2);
  }
  // white volume behind the tower
  caja(7.0, 10.1, 0, 7.4, 3.8, 7.7, 'liso', BLANCO);
  caja(9.9, 10.1, 0, 6.9, 1.7, 3.9, 'liso', BLANCO);

  // ---------- Entrance ----------
  caja(4.7, 6.9, 0, 3.0, 3.75, 5.6, 'liso', BLANCO2);
  caja(4.6, 6.9, 3.0, 3.18, 3.62, 5.6, 'concreto', 0xa5a7a8);
  ventana('frente', 4.9, 6.7, 0.05, 2.75, 3.75, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1, saliente: 0.05 });
  // side bay glazing, low and set back
  ventana('frente', 0.4, 1.8, 0.5, 3.1, 7.6, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 2 });

  // ---------- Oblique bell tower ----------
  // footprint: A-B is the front face, D-C the rear face
  const A = [6.9, 2.2], B = [10.1, 0.0], C = [10.1, 1.8], D = [7.0, 3.7];
  const P = (u, t, y) => {
    const fx = A[0] + (B[0] - A[0]) * u, fz = A[1] + (B[1] - A[1]) * u;
    const bx = D[0] + (C[0] - D[0]) * u, bz = D[1] + (C[1] - D[1]) * u;
    return [fx + (bx - fx) * t, y, fz + (bz - fz) * t];
  };
  const bloque = (u0, u1, y0, y1, t0, t1, mat, col, lado) => {
    const q = (a, b, c, d, k) => cuad(a, b, c, d, mat, k);
    q(P(u0, t0, y0), P(u1, t0, y0), P(u1, t0, y1), P(u0, t0, y1), col);
    q(P(u1, t1, y0), P(u0, t1, y0), P(u0, t1, y1), P(u1, t1, y1), col);
    q(P(u0, t1, y0), P(u0, t0, y0), P(u0, t0, y1), P(u0, t1, y1), lado);
    q(P(u1, t0, y0), P(u1, t1, y0), P(u1, t1, y1), P(u1, t0, y1), lado);
    q(P(u0, t0, y1), P(u1, t0, y1), P(u1, t1, y1), P(u0, t1, y1), lado);
    q(P(u0, t0, y0), P(u1, t0, y0), P(u1, t1, y0), P(u0, t1, y0), lado);
  };
  const S0 = 0.455, S1 = 0.545, YB = 10.7, YT = 13.75, HT = 14.45;
  bloque(0, 1, 0, YB, 0, 1, 'liso', TORRE, TORRE_LADO);
  bloque(0, S0, YB, YT, 0, 1, 'liso', TORRE, TORRE_LADO);
  bloque(S1, 1, YB, YT, 0, 1, 'liso', TORRE, TORRE_LADO);
  bloque(0, 1, YT, HT, 0, 1, 'liso', TORRE, TORRE_LADO);
  // bright reveals of the see-through vertical slot
  for (const u of [S0 + 0.003, S1 - 0.003])
    cuad(P(u, 0.01, YB), P(u, 0.99, YB), P(u, 0.99, YT), P(u, 0.01, YT), 'liso', CLARO);
  // arms of the cross
  bloque(0.27, S0, 12.88, 13.14, -0.06, 0.05, 'metal', OSCURO, OSCURO);
  bloque(S1, 0.73, 12.88, 13.14, -0.06, 0.05, 'metal', OSCURO, OSCURO);

  // horizontal panel joints
  const junta = (u0, u1, y, t) =>
    cuad(P(u0, t, y), P(u1, t, y), P(u1, t, y + 0.045), P(u0, t, y + 0.045), 'liso', JUNTA);
  for (let k = 1; k <= 8; k++) {
    const y = k * 1.6;
    for (const t of [-0.008, 1.008]) {
      if (y > YB && y < YT) {
        junta(0, S0, y, t);
        junta(S1, 1, y, t);
      } else junta(0, 1, y, t);
    }
    cuad(P(-0.003, 0, y), P(-0.003, 1, y), P(-0.003, 1, y + 0.045), P(-0.003, 0, y + 0.045), 'liso', JUNTA);
  }

  // shadow gap and floating cap slab
  bloque(0.1, 0.92, HT, 14.7, 0.15, 0.85, 'liso', OSCURO, OSCURO);
  bloque(0.02, 1, 14.7, 15.0, -0.1, 1, 'concreto', 0x9398a0, 0x858a92);

  // ---------- Back facade ----------
  rejilla(1.0, 9.2, 3.9, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.6, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', 4.4, 5.6, 0, 2.3, 24.62, 'metal', 0x6b7074);
}
