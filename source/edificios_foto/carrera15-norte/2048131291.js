export const medidas = { ancho: 26.7, fondo: 19.1, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf3f3f1, SOFITO = 0xd9d5cb, GRANITO = 0x3d3c42, JUNTA = 0x5a5960;
  const PERSIANA = 0xd9e8dc, CLARO = 0x55645a, ACERO = 0x9aa19d, MURO = 0xcfccc4, GRIS = 0x8d9092;
  const H = 7.3, T = 10.4, R = 9.9;

  // Plan outlines: glass line, lower fascia edge, upper (flared) fascia edge
  const B = [[5.49,0.5],[26.3,0.5],[26.4,14.85],[22.1,14.8],[21.2,18.95],[1.02,14.495]];
  const Lb = [[5.01,-0.2],[26.36,-0.2],[26.48,14.85],[22.1,14.8],[21.2,18.95],[0.366,14.35]];
  const Lt = [[4.91,-0.75],[26.5,-0.75],[26.6,14.85],[22.1,14.8],[21.2,18.95],[0.105,14.29]];
  const Li = Lt.map(p => [p[0] + (14 - p[0]) * 0.02, p[1] + (8 - p[1]) * 0.02]);
  const P = (p, y) => [p[0], y, p[1]];

  // Solid core
  caja(5.7, 26.2, 0, 9.8, 0.6, 14.7, 'concreto', MURO);

  // Party walls and back
  for (let i = 1; i < 5; i++) {
    cuad(P(B[i],0), P(B[i+1],0), P(B[i+1],H), P(B[i],H), 'concreto', MURO);
  }

  // Flared white fascia, soffit, coping and inner parapet
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    cuad(P(Lb[i],H), P(Lb[j],H), P(Lt[j],T), P(Lt[i],T), 'liso', BLANCO);
    if (i !== 3) cuad(P(B[i],H), P(B[j],H), P(Lb[j],H), P(Lb[i],H), 'liso', SOFITO);
    cuad(P(Lt[i],T), P(Lt[j],T), P(Li[j],T), P(Li[i],T), 'metal', GRIS);
    cuad(P(Li[i],R), P(Li[j],R), P(Li[j],T), P(Li[i],T), 'liso', 0xdededa);
  }
  caja(4.91, 26.5, 10.33, 10.42, -0.79, -0.7, 'metal', GRIS);

  // Flat roof
  cuad(P(Li[0],R), P(Li[1],R), P(Li[2],R), P(Li[3],R), 'concreto', 0x8f8f8b);
  cuad(P(Li[0],R), P(Li[3],R), P(Li[4],R), P(Li[5],R), 'concreto', 0x8f8f8b);
  caja(17, 18.6, 9.8, 10.7, 10.5, 11.7, 'metal', 0xb4b7b6);
  caja(19.4, 21, 9.8, 10.7, 10.5, 11.7, 'metal', 0xb4b7b6);

  // Fascia joints and projecting lamp arms
  for (const x of [6.3, 11.1, 15.75, 20.2, 24.6]) {
    cuad([x-0.025,H,-0.215], [x+0.025,H,-0.215], [x+0.025,T,-0.765], [x-0.025,T,-0.765], 'liso', 0x96999a);
    cuad([x-0.03,10.36,-0.74], [x+0.03,10.36,-0.74], [x+0.03,11.2,-1.4], [x-0.03,11.2,-1.4], 'metal', ACERO);
    cuad([x,10.33,-0.74], [x,10.41,-0.74], [x,11.24,-1.4], [x,11.16,-1.4], 'metal', ACERO);
    caja(x-0.15, x+0.15, 11.15, 11.25, -1.48, -1.36, 'metal', ACERO);
  }

  // ---- Main facade ----
  const zg = 0.5;
  caja(5.5, 26.3, 0, 0.1, 0.32, 0.6, 'concreto', 0xc9c6bd);
  const cols = [[5.49,6.1],[9.59,10.15],[21.53,22.05],[25.66,26.3]];
  for (const [a, b] of cols) {
    caja(a, b, 0, H, 0.22, 0.62, 'liso', GRANITO);
    for (let y = 0.6; y < 7.2; y += 0.6) pano('frente', a, b, y, y + 0.02, 0.212, 'liso', JUNTA);
  }
  const herrajes = [1.9, 3.15, 4.25, 5.3, 6.5];
  const vanos = [[6.1,9.59,2],[10.15,21.53,6],[22.05,25.66,2]];
  vanos.forEach(([a, b, n], v) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * w, x1 = x0 + w;
      const corte = (v === 2 && i === 0) ? 4.2 : 3.15;
      pano('frente', x0, x1, 0.1, corte, zg, 'vidrio', CLARO);
      pano('frente', x0, x1, corte, H, zg, 'vidrio', PERSIANA);
      // Glass joints and lower hem of the blinds
      pano('frente', x0, x1, 5.29, 5.315, zg - 0.012, 'metal', 0xaebcb2);
      pano('frente', x0, x1, 3.14, 3.165, zg - 0.012, 'metal', 0xaebcb2);
      if (corte > 4) pano('frente', x0, x1, corte, corte + 0.03, zg - 0.014, 'liso', 0xc3cec5);
      if (i > 0) {
        caja(x0 - 0.03, x0 + 0.03, 0.1, H, 0.38, 0.52, 'metal', ACERO);
        for (const y of herrajes) caja(x0 - 0.11, x0 + 0.11, y - 0.05, y + 0.05, 0.34, 0.51, 'metal', 0x7f8783);
      }
    }
    // Fittings against the columns
    for (const y of herrajes) {
      caja(a, a + 0.1, y - 0.04, y + 0.04, 0.4, 0.51, 'metal', 0x7f8783);
      caja(b - 0.1, b, y - 0.04, y + 0.04, 0.4, 0.51, 'metal', 0x7f8783);
    }
    caja(a, b, 7.18, H, 0.4, 0.55, 'metal', GRIS);
  });

  // Entrance door handles
  const wp = (21.53 - 10.15) / 6;
  const xd = 10.15 + wp * 1.5;
  for (const dx of [-0.17, 0.17]) caja(xd + dx - 0.02, xd + dx + 0.02, 0.75, 1.85, 0.4, 0.51, 'metal', 0xe3e6e4);
  for (const y of [0.95, 1.65]) caja(xd - 0.17, xd + 0.17, y - 0.02, y + 0.02, 0.4, 0.51, 'metal', 0xe3e6e4);
  pano('frente', xd - 0.8, xd + 0.8, 0.1, 0.18, zg - 0.015, 'metal', ACERO);

  // Yellow notice on the glass
  const xn = 10.15 + wp * 3.5;
  pano('frente', xn - 0.55, xn + 0.55, 1.5, 2.3, zg - 0.02, 'liso', 0xf0e65a);
  for (let k = 0; k < 5; k++) {
    const m = k === 0 ? 0.3 : 0.43;
    pano('frente', xn - m, xn + m, 2.12 - k * 0.12, 2.145 - k * 0.12, zg - 0.026, 'liso', 0xb5a53c);
  }
  // Frosted safety strips
  pano('frente', 10.15 + wp * 4 + 0.05, 21.45, 1.2, 1.33, zg - 0.016, 'liso', 0xb9cfc3);
  pano('frente', 22.1, 25.6, 1.2, 1.33, zg - 0.016, 'liso', 0xb9cfc3);

  // ---- Oblique left facade ----
  const LL = Math.hypot(B[5][0] - B[0][0], B[5][1] - B[0][1]);
  const ux = (B[5][0] - B[0][0]) / LL, uz = (B[5][1] - B[0][1]) / LL;
  const S = (s, o, y) => [B[0][0] + ux * s - uz * o, y, B[0][1] + uz * s + ux * o];
  const tira = (s0, s1, y0, y1, o, mat, col) =>
    cuad(S(s0,o,y0), S(s1,o,y0), S(s1,o,y1), S(s0,o,y1), mat, col);
  const prisma = (s0, s1, y0, y1, o, mat, col) => {
    tira(s0, s1, y0, y1, o, mat, col);
    cuad(S(s0,0,y0), S(s0,o,y0), S(s0,o,y1), S(s0,0,y1), mat, col);
    cuad(S(s1,0,y0), S(s1,o,y0), S(s1,o,y1), S(s1,0,y1), mat, col);
    cuad(S(s0,0,y1), S(s1,0,y1), S(s1,o,y1), S(s0,o,y1), mat, col);
  };
  tira(0, LL, 0, 3.15, 0, 'vidrio', 0x5d6d68);
  tira(0, LL, 3.15, H, 0, 'vidrio', 0xa9bdb8);
  prisma(0, LL, 0, 0.1, 0.12, 'concreto', 0xc9c6bd);
  for (const [a, b] of [[0,0.55],[7.07,7.62],[LL-0.55,LL]]) {
    prisma(a, b, 0, H, 0.2, 'liso', GRANITO);
    for (let y = 0.6; y < 7.2; y += 0.6) tira(a, b, y, y + 0.02, 0.208, 'liso', JUNTA);
  }
  for (const [a, b] of [[0.55,7.07],[7.62,LL-0.55]]) {
    const w = (b - a) / 4;
    for (let i = 1; i < 4; i++) {
      const s = a + i * w;
      prisma(s - 0.03, s + 0.03, 0.1, H, 0.1, 'metal', ACERO);
      for (const y of herrajes) prisma(s - 0.11, s + 0.11, y - 0.05, y + 0.05, 0.13, 'metal', 0x7f8783);
    }
    for (const y of [3.15, 5.3]) tira(a, b, y - 0.012, y + 0.012, 0.012, 'metal', 0xaebcb2);
  }
  // Joints on the left fascia
  for (const t of [0.12, 0.42, 0.72]) {
    const q = (A, t2, y) => [
      A[0][0] + (A[5][0] - A[0][0]) * t2 - 0.012, y,
      A[0][1] + (A[5][1] - A[0][1]) * t2];
    cuad(q(Lb,t,H), q(Lb,t+0.003,H), q(Lt,t+0.003,T), q(Lt,t,T), 'liso', 0x96999a);
  }

  // ---- Back: sober windows on the oblique wall ----
  const bx = B[5][0] - B[4][0], bz = B[5][1] - B[4][1], BL = Math.hypot(bx, bz);
  const K = (s, o, y) => [B[4][0] + bx / BL * s + bz / BL * o, y, B[4][1] + bz / BL * s - bx / BL * o];
  const atras = (s0, s1, y0, y1, o, mat, col) =>
    cuad(K(s0,o,y0), K(s1,o,y0), K(s1,o,y1), K(s0,o,y1), mat, col);
  for (let i = 0; i < 6; i++) {
    const c = BL * (i + 0.5) / 6;
    for (const y of [1.1, 4.6]) {
      atras(c - 0.98, c + 0.98, y - 0.08, y + 1.58, 0.02, 'metal', GRIS);
      atras(c - 0.9, c - 0.03, y, y + 1.5, 0.04, 'vidrio', 0x60706c);
      atras(c + 0.03, c + 0.9, y, y + 1.5, 0.04, 'vidrio', 0x60706c);
    }
  }
}
