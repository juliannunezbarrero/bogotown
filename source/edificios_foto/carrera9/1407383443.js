export const medidas = { ancho: 94.7, fondo: 44.9, alto: 27.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e2, GRIS = 0x8b9698, LAMA = 0xb4bfc0, POSTE = 0x8a9799;
  const MARCO = 0xa9b3b5, OSCURO = 0x2c353b, TECHO = 0x9b9d9a;
  const VID = [0x565c80, 0x5c6f80, 0x62638c, 0x7f9497, 0x4f5f78];
  const PISOS = 7, ROOF = 25.6;
  const F = k => 4.0 + 3.6 * (k - 1);            // slab level k = 1..7 (7 = roof)
  const LAMAS = [-0.9, -0.65, -0.4, -0.15, 0.1, 0.35, 0.6];
  const FINAS = [1.35, 2.1];
  const CORONA = [0.95, 1.3, 1.65, 1.95];

  // ---------- solid cores ----------
  caja(9, 32, 0, 25.5, 1.2, 18, 'concreto', GRIS);
  caja(32, 50.5, 0, 25.5, 3.2, 23, 'concreto', GRIS);
  caja(50.5, 78, 0, 25.5, 4.5, 27, 'concreto', GRIS);

  // ---------- outlines ----------
  const C = [[84,1.6],[87.4,1.6],[89.2,1.9],[90.8,2.9],[91.8,4.4],[92.1,6.2],[91,9.2]];
  const K = [[84,0.15],[88,0.15],[90.2,0.5],[92,1.9],[93.3,3.7],[93.7,5.6],[92.7,7.8]];
  const ladoDer = [[91,9.2],[67.25,44.25]];
  const lamaDer = [[92.7,7.8],[67.6,44.6]];
  const atras = [[67.25,44.25],[39.7,25.4],[30.5,37.0]];
  const ladoIzq = [[30.5,37.0],[11.3,21.6],[4.7,13.7],[0.85,5.15],[3.7,0.7]];
  const lamaIzq = [[30.5,37.55],[10.95,22.15],[4.15,13.9],[0.15,5.1],[3.4,0.15]];

  const tira = (A, B, y0, y1, mat, col) =>
    cuad([A[0],y0,A[1]], [B[0],y0,B[1]], [B[0],y1,B[1]], [A[0],y1,A[1]], mat, col);
  const losa = (a, b, c, d, y, mat, col) =>
    cuad([a[0],y,a[1]], [b[0],y,b[1]], [c[0],y,c[1]], [d[0],y,d[1]], mat, col);
  const mezcla = (a, b, t) => [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t];
  const largo = (A, B) => Math.sqrt((B[0]-A[0])*(B[0]-A[0]) + (B[1]-A[1])*(B[1]-A[1]));
  // thin vertical strips along an oblique segment
  const montantes = (A, B, y0, y1, paso, w, off, col) => {
    const L = largo(A, B), dx = (B[0]-A[0])/L, dz = (B[1]-A[1])/L;
    const n = Math.max(1, Math.round(L / paso));
    for (let i = 0; i < n; i++) {
      const s = (i + 0.5) * L / n;
      const p = [A[0] + dx*(s-w/2) + dz*off, A[1] + dz*(s-w/2) - dx*off];
      const q = [A[0] + dx*(s+w/2) + dz*off, A[1] + dz*(s+w/2) - dx*off];
      tira(p, q, y0, y1, 'metal', col);
    }
  };

  // ---------- oblique walls: right side, back, left side ----------
  const muro = (P, base) => {
    for (let s = 0; s < P.length - 1; s++) {
      const A = P[s], B = P[s+1];
      tira(A, B, 0, 0.8, 'concreto', base);
      tira(A, B, 0.8, 3.1, 'vidrio', 0x4a5a66);
      for (let k = 1; k <= PISOS; k++) {
        tira(A, B, F(k) - 0.9, k === PISOS ? ROOF : F(k) + 0.75, 'liso', GRIS);
        if (k < PISOS) tira(A, B, F(k) + 0.75, F(k) + 2.7, 'vidrio', VID[(k + s*2) % 5]);
      }
      montantes(A, B, 0, ROOF, 2.4, 0.1, 0.04, MARCO);
    }
  };
  muro(ladoDer, BLANCO);
  muro(atras, GRIS);
  muro(ladoIzq, GRIS);

  // ---------- oblique louvres ----------
  const lamasObl = (W, P) => {
    for (let s = 0; s < P.length - 1; s++) {
      const A = P[s], B = P[s+1];
      for (let k = 1; k <= PISOS; k++) {
        const y = F(k);
        losa(W[s], W[s+1], B, A, y, 'metal', POSTE);
        for (const d of LAMAS) tira(A, B, y + d, y + d + 0.1, 'metal', LAMA);
        const extra = k === PISOS ? CORONA : FINAS;
        for (const d of extra) tira(A, B, y + d, y + d + 0.05, 'metal', LAMA);
      }
      montantes(A, B, 3.1, 27.6, 3, 0.08, 0, POSTE);
    }
  };
  lamasObl(ladoDer, lamaDer);
  lamasObl(ladoIzq, lamaIzq);

  // ---------- main facade, three stretches ----------
  const tramos = [
    { a: 3.7,  b: 33.6, p: 0.7, n: 4, la: 3.4,  lb: 34.2, lz: 0.12 },
    { a: 33.6, b: 49.9, p: 2.6, n: 2, la: 33.6, lb: 49.9, lz: 1.95 },
    { a: 49.9, b: 84,   p: 0.7, n: 5, la: 49.3, lb: 84,   lz: 0.12 }
  ];
  tramos.forEach((t, ti) => {
    const w = (t.b - t.a) / t.n;
    pano('frente', t.a, t.b, 3.1, ROOF, t.p, 'liso', GRIS);
    for (let k = 1; k < PISOS; k++) {
      for (let i = 0; i < t.n; i++) {
        const a0 = t.a + i*w, a1 = a0 + w;
        if (ti === 2 && i === 4 && k === 1) {
          pano('frente', a0, a1, 3.1, F(1) + 2.7, t.p - 0.04, 'liso', BLANCO);
          continue;
        }
        const claro = ti === 2 && i === 4 && k < 6;
        ventana('frente', a0 + 0.05, a1 - 0.05, F(k) + 0.75, F(k) + 2.7, t.p, {
          vidrio: claro ? 0x7c9296 : VID[(i*2 + k*3 + ti) % 5],
          marco: MARCO, grosor: 0.08, nx: 4, ny: 1
        });
      }
    }
    // louvre screen with maintenance ledges tying it to the wall
    for (let k = 1; k <= PISOS; k++) {
      const y = F(k);
      caja(t.la, t.lb, y - 0.05, y + 0.03, t.lz + 0.05, t.p + 0.05, 'metal', POSTE);
      for (const d of LAMAS)
        caja(t.la, t.lb, y + d, y + d + 0.1, t.lz, t.lz + 0.13, 'metal', LAMA);
      const extra = k === PISOS ? CORONA : FINAS;
      for (const d of extra)
        caja(t.la, t.lb, y + d, y + d + 0.04, t.lz, t.lz + 0.06, 'metal', LAMA);
    }
    const np = Math.round((t.lb - t.la) / 1.5);
    for (let i = 0; i <= np; i++) {
      const x = t.la + (t.lb - t.la - 0.06) * i / np;
      caja(x, x + 0.06, 3.1, 27.6, t.lz + 0.05, t.lz + 0.12, 'metal', POSTE);
    }
  });
  // returns of the central recess and of the glazed block
  pano('der', 0.7, 2.6, 0, ROOF, 33.6, 'liso', 0x737e82);
  pano('izq', 0.7, 2.6, 0, ROOF, 49.9, 'liso', 0x737e82);
  pano('der', 0.7, 1.6, 0, ROOF, 84, 'liso', BLANCO);

  // ---------- ground floor ----------
  const wl = (33.6 - 3.7) / 4;
  pano('frente', 3.7, 33.6, 0, 3.1, 0.7, 'liso', GRIS);
  for (let i = 0; i < 4; i++)
    ventana('frente', 3.7 + i*wl + 0.2, 3.7 + (i+1)*wl - 0.2, 0.2, 3.0, 0.7,
      { vidrio: i % 2 ? 0x3f4d55 : 0x4d5c62, marco: MARCO, nx: 5, ny: 1 });
  pano('frente', 33.6, 49.9, 0, 3.1, 2.6, 'liso', 0x737e82);
  ventana('frente', 33.9, 39.4, 0.15, 3.0, 2.6, { vidrio: 0x3f4d55, marco: MARCO, nx: 4 });
  ventana('frente', 39.7, 43.8, 0.05, 3.0, 2.6, { vidrio: OSCURO, marco: 0xc9cfcf, nx: 4 });
  ventana('frente', 44.1, 49.6, 0.15, 3.0, 2.6, { vidrio: 0x3f4d55, marco: MARCO, nx: 4 });
  const wr = (84 - 49.9) / 5, e0 = 49.9 + 3*wr, e1 = 49.9 + 4*wr;
  pano('frente', 49.9, e0, 0, 3.1, 0.7, 'liso', GRIS);
  for (let i = 0; i < 3; i++)
    ventana('frente', 49.9 + i*wr + 0.15, 49.9 + (i+1)*wr - 0.15, 0.12, 3.0, 0.7,
      { vidrio: i === 0 ? 0x5a4c3e : 0x52666b, marco: 0xc3cbca, nx: 6, ny: 1 });
  // dark recessed entrance
  pano('frente', e0, e1, 0, 3.1, 3.6, 'liso', OSCURO);
  ventana('frente', e0 + 0.2, e1 - 0.2, 0.05, 2.95, 3.6, { vidrio: 0x29343a, marco: 0x59646a, nx: 5 });
  pano('der', 0.7, 3.6, 0, 3.1, e0, 'liso', 0x59646a);
  pano('izq', 0.7, 3.6, 0, 3.1, e1, 'liso', BLANCO);
  losa([e0,0.7], [e1,0.7], [e1,3.6], [e0,3.6], 3.1, 'liso', 0x6b7376);
  caja(e0 + 2.2, e0 + 2.55, 0, 3.1, 0.75, 1.1, 'concreto', 0xb9bbb6);
  // solid white stretch beside the entrance
  pano('frente', e1, 84, 0, 3.1, 0.66, 'liso', BLANCO);

  // ---------- white rounded corner with balconies ----------
  for (let s = 0; s < 6; s++) {
    tira(C[s], C[s+1], 0, ROOF, 'liso', BLANCO);
    for (let k = 1; k <= PISOS; k++) {
      const y = F(k);
      const a = mezcla(C[s], K[s], 0.85), b = mezcla(C[s+1], K[s+1], 0.85);
      losa(C[s], C[s+1], K[s+1], K[s], y - 0.35, 'liso', 0xd9d9d3);
      losa(C[s], C[s+1], b, a, y, 'liso', k === PISOS ? TECHO : 0xcfcfc9);
      tira(a, b, y - 0.35, y + 0.4, 'liso', BLANCO);
    }
    // evenly spaced louvres wrapping the curve
    for (let j = 0; j < 68; j++) {
      const y = 3.1 + j * 0.36;
      tira(K[s], K[s+1], y, y + 0.065, 'metal', LAMA);
    }
    montantes(K[s], K[s+1], 3.1, 27.6, 1.2, 0.07, 0, POSTE);
  }
  for (let k = 1; k < PISOS; k++) {
    ventana('frente', 86.2, 87.2, F(k) + 0.05, F(k) + 2.4, 1.6,
      { vidrio: 0x38454f, marco: 0x6d777b, nx: 1, ny: 2 });
    // glazed door on the curved part
    const A = C[3], B = C[4], L = largo(A, B);
    const nx = (B[1]-A[1]) / L * 0.05, nz = -(B[0]-A[0]) / L * 0.05;
    const p = mezcla(A, B, 0.15), q = mezcla(A, B, 0.85);
    tira([p[0]+nx, p[1]+nz], [q[0]+nx, q[1]+nz], F(k) + 0.05, F(k) + 2.4, 'vidrio', 0x43525c);
  }

  // ---------- roof ----------
  techo(3.7, 33.6, 0.7, 2.6, ROOF, 'concreto', TECHO);
  losa([3.7,0.7], [33.6,0.7], [30.5,37.0], [11.3,21.6], ROOF, 'concreto', TECHO);
  losa([3.7,0.7], [11.3,21.6], [4.7,13.7], [0.85,5.15], ROOF, 'concreto', TECHO);
  losa([33.44,2.6], [49.9,2.6], [39.7,25.4], [30.5,37.0], ROOF, 'concreto', TECHO);
  techo(49.9, 84, 0.7, 2.6, ROOF, 'concreto', TECHO);
  losa([49.9,2.6], [84,2.6], [67.25,44.25], [39.7,25.4], ROOF, 'concreto', TECHO);
  losa(C[0], C[1], C[2], C[3], ROOF, 'concreto', TECHO);
  losa(C[0], C[3], C[4], C[5], ROOF, 'concreto', TECHO);
  losa(C[0], C[5], C[6], [79.125,26.725], ROOF, 'concreto', TECHO);
  losa(C[0], [79.125,26.725], [67.25,44.25], [84,2.6], ROOF, 'concreto', TECHO);
  // back parapets
  for (let s = 0; s < atras.length - 1; s++)
    tira(atras[s], atras[s+1], ROOF, 26.7, 'liso', GRIS);
  // low rooftop plant rooms, set back out of sight from the street
  caja(56, 70, ROOF - 0.1, 27.5, 14, 23, 'concreto', 0xc4c5c0);
  caja(16, 25, ROOF - 0.1, 27.4, 11, 18, 'concreto', 0xc4c5c0);
  for (let i = 0; i < 4; i++)
    caja(37 + i*2.4, 38.6 + i*2.4, ROOF - 0.1, 26.9, 12, 14, 'metal', 0xa8afb0);

  // ---------- rooftop sign ----------
  aviso('frente', 74.2, 83.8, 26.35, 27.9, 0.08, 'LAS GALIAS', { fondo: 0xc3d0d6, tinta: 0xd9352c });
  aviso('frente', 77.8, 83.8, 25.7, 26.35, 0.08, 'CONSTRUCTORA', { fondo: 0x77858a, tinta: 0xffffff });
}
