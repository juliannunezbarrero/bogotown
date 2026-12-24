export const medidas = { ancho: 60.2, fondo: 136.3, alto: 21.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xd2ccbe, PIER = 0xc9c2b3, BASE = 0xd6d2c8, ZOC = 0x8f8b82;
  const VID = 0x2b2f36, BRONCE = 0x5c4737, ORO = 0x8d6c40, TECHO = 0x8b8a86;

  // Box placed relative to a face of a block; d0..d1 is the depth inward from that face
  const enCara = (B, cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, B.z0 + d0, B.z0 + d1, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, B.z1 - d1, B.z1 - d0, mat, col);
    else if (cara === 'izq') caja(B.x0 + d0, B.x0 + d1, y0, y1, a0, a1, mat, col);
    else caja(B.x1 - d1, B.x1 - d0, y0, y1, a0, a1, mat, col);
  };
  const plano = (B, cara, d) =>
    cara === 'frente' ? B.z0 + d : cara === 'fondo' ? B.z1 - d : cara === 'izq' ? B.x0 + d : B.x1 - d;
  const anillo = (x0, x1, z0, z1, y0, y1, g, mat, col) => {
    caja(x0, x1, y0, y1, z0, z0 + g, mat, col);
    caja(x0, x1, y0, y1, z1 - g, z1, mat, col);
    caja(x0, x0 + g, y0, y1, z0 + g, z1 - g, mat, col);
    caja(x1 - g, x1, y0, y1, z0 + g, z1 - g, mat, col);
  };

  // ---------- MAIN PAVILION ----------
  const M = { x0: 0, x1: 38.2, z0: 0.1, z1: 78.4 };
  const H = 16, YB = 1.3, YF = 13.75, R = 0.7;
  caja(M.x0 + R, M.x1 - R, 0, 15.3, M.z0 + R, M.z1 - R, 'liso', PIEDRA);
  // continuous pale base with dark plinth
  caja(M.x0 + 0.05, M.x1 - 0.05, 0, YB, M.z0 + 0.05, M.z1 - 0.05, 'concreto', BASE);
  anillo(M.x0, M.x1, M.z0, M.z1, 0, 0.3, 0.12, 'concreto', ZOC);
  // deep fascia, coping and soffit
  anillo(M.x0 + 0.04, M.x1 - 0.04, M.z0 + 0.04, M.z1 - 0.04, YF, H - 0.18, 0.75, 'liso', PIEDRA);
  anillo(M.x0, M.x1, M.z0, M.z1, H - 0.18, H, 0.8, 'liso', 0xb5afa3);
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, YF, z0], [x1, YF, z0], [x1, YF, z1], [x0, YF, z1], 'liso', 0xaaa496);
  sof(M.x0 + 0.04, M.x1 - 0.04, M.z0 + 0.04, M.z0 + R);
  sof(M.x0 + 0.04, M.x1 - 0.04, M.z1 - R, M.z1 - 0.04);
  sof(M.x0 + 0.04, M.x0 + R, M.z0 + R, M.z1 - R);
  sof(M.x1 - R, M.x1 - 0.04, M.z0 + R, M.z1 - R);
  techo(M.x0 + 0.7, M.x1 - 0.7, M.z0 + 0.7, M.z1 - 0.7, 15.35, 'concreto', TECHO);

  const PW = 1.6, CP = 0.75, SH = (YF - YB) / 3;
  const fachada = (cara, n, a0, a1) => {
    const w = (a1 - a0 - 2 * CP - (n - 1) * PW) / n;
    const pg = plano(M, cara, R), ps = plano(M, cara, R - 0.04);
    for (let i = 0; i < n; i++) {
      const b0 = a0 + CP + i * (w + PW), b1 = b0 + w;
      if (i < n - 1) enCara(M, cara, b1, b1 + PW, YB, YF, 0.1, R + 0.05, 'liso', PIER);
      // full-height bronze jambs
      enCara(M, cara, b0, b0 + 0.16, YB, YF, 0.42, R + 0.02, 'metal', ORO);
      enCara(M, cara, b1 - 0.16, b1, YB, YF, 0.42, R + 0.02, 'metal', ORO);
      for (let s = 0; s < 3; s++) {
        if (cara === 'der' && s === 0 && b0 < 52) continue;
        const y = YB + s * SH;
        pano(cara, b0 + 0.16, b1 - 0.16, y, y + 1.4, ps, 'liso', BRONCE);
        ventana(cara, b0 + 0.16, b1 - 0.16, y + 1.4, y + SH, pg,
          { vidrio: VID, marco: 0x65503a, grosor: 0.08, saliente: 0.08 });
      }
    }
  };
  fachada('frente', 9, M.x0, M.x1);
  fachada('fondo', 9, M.x0, M.x1);
  fachada('izq', 18, M.z0, M.z1);
  fachada('der', 18, M.z0, M.z1);
  // corner piers
  for (const x of [M.x0 + 0.1, M.x1 - CP])
    for (const z of [M.z0 + 0.1, M.z1 - CP])
      caja(x, x + CP - 0.1, YB, YF, z, z + CP - 0.1, 'liso', PIER);

  // recessed roof storey, plant and antenna
  caja(6, 31, 15.3, 18.3, 24, 64, 'concreto', 0xbab5aa);
  anillo(5.8, 31.2, 23.8, 64.2, 18.1, 18.5, 0.4, 'liso', 0xa8a398);
  techo(6.2, 30.8, 24.2, 63.8, 18.33, 'concreto', TECHO);
  for (let i = 0; i < 6; i++) {
    const z = 27 + i * 6;
    pano('izq', z, z + 3.4, 16.4, 17.5, 5.97, 'metal', 0x77756f);
    pano('der', z, z + 3.4, 16.4, 17.5, 31.03, 'metal', 0x77756f);
  }
  caja(11, 14, 18.3, 19.5, 50, 54, 'metal', 0x9c9d9b);
  caja(20, 23, 18.3, 19.3, 38, 41, 'metal', 0x9c9d9b);
  for (const x of [8, 8.8]) for (const z of [44, 44.8])
    caja(x, x + 0.1, 18.3, 21.8, z, z + 0.1, 'metal', 0x85888a);
  for (let i = 0; i < 4; i++)
    caja(8, 8.9, 18.9 + i * 0.8, 19 + i * 0.8, 44, 44.9, 'metal', 0x85888a);

  // ---------- LOW SIDE PAVILION (triangular, entrance) ----------
  const A = [38.2, 0.4], B = [45.5, 9.7], C = [38.2, 25.8];
  const tramo = (P, Q, n) => {
    const q = (y0, y1, mat, col) =>
      cuad([P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]], mat, col);
    q(0, 0.4, 'concreto', ZOC);
    q(0.4, 3.3, 'vidrio', VID);
    q(3.3, 4.1, 'liso', PIEDRA);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = P[0] + (Q[0] - P[0]) * t, z = P[1] + (Q[1] - P[1]) * t;
      caja(x - 0.09, x + 0.07, 0, 3.4, z - 0.08, z + 0.08, 'metal', ORO);
    }
  };
  tramo(A, B, 6);
  tramo(B, C, 9);
  cuad([A[0], 4.1, A[1]], [B[0], 4.1, B[1]], [C[0], 4.1, C[1]], [38.2, 4.1, 13.1], 'concreto', TECHO);
  techo(37.5, 38.2, 0.8, 25.8, 4.1, 'concreto', TECHO);

  // ---------- REAR WINGS ----------
  const ala = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h - 0.5, z0, z1, 'liso', PIEDRA);
    anillo(x0, x1, z0, z1, h - 0.5, h, 0.35, 'liso', 0xbeb8ab);
    techo(x0 + 0.3, x1 - 0.3, z0 + 0.3, z1 - 0.3, h - 0.45, 'concreto', TECHO);
  };
  const W = { x0: 42.3, x1: 59.9, z0: 26.6, z1: 127.9 };
  const K = { x0: 2, x1: 43.3, z0: 118.3, z1: 136 };
  ala(W.x0, W.x1, W.z0, W.z1, 8.6);
  ala(K.x0, K.x1, K.z0, K.z1, 8.1);
  // link between the main pavilion and the wing
  caja(37.4, 42.4, 0, 7.8, 26.8, 51.8, 'liso', PIEDRA);
  techo(37.4, 42.3, 26.8, 51.8, 7.83, 'concreto', TECHO);
  for (let s = 0; s < 2; s++)
    ventana('frente', 38.8, 41.7, 1.3 + s * 3.4, 3.5 + s * 3.4, 26.8, { vidrio: VID, marco: ORO, nx: 2 });

  const vanos = (Q, cara, n, a0, a1, simple) => {
    const paso = (a1 - a0) / n, p = plano(Q, cara, 0), pv = plano(Q, cara, -0.03);
    for (let i = 0; i < n; i++) {
      const b0 = a0 + i * paso + 0.8, b1 = a0 + (i + 1) * paso - 0.8;
      for (let s = 0; s < 2; s++) {
        const y = 1.2 + s * 3.2;
        pano(cara, b0, b1, y, y + 0.9, pv, 'liso', BRONCE);
        if (simple) pano(cara, b0, b1, y + 0.9, y + 3.1, pv, 'vidrio', VID);
        else ventana(cara, b0, b1, y + 0.9, y + 3.1, p, { vidrio: VID, marco: ORO });
      }
    }
  };
  vanos(W, 'der', 24, W.z0, W.z1, false);
  vanos(W, 'frente', 4, W.x0, W.x1, false);
  vanos(W, 'fondo', 4, 43.6, W.x1, true);
  vanos(W, 'izq', 15, 53, 117.8, true);
  vanos(K, 'fondo', 10, K.x0, K.x1, false);
  vanos(K, 'izq', 4, K.z0, K.z1, false);
  vanos(K, 'frente', 9, K.x0, 41.9, true);
}
