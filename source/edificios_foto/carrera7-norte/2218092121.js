export const medidas = { ancho: 12.8, fondo: 12.9, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcfcfc8, AZUL = 0x2c4470, GRIS = 0x8f8d88, MURO = 0xb3ada0;
  const LAMINA = 0x8b8e8f, OSCURO = 0x3d332d, AMARILLO = 0xe0b02c;
  const X0 = 0.3, X1 = 12.3, ZR = 5.5;

  // ---------- floor slab and rear solid volume ----------
  caja(X0, X1, 0, 0.06, 0, ZR, 'concreto', 0x77746e);
  caja(X0, X1, 0, 4.7, ZR, 8.9, 'concreto', MURO);

  // oblique back following the lot outline
  const A = [0.3, 8.9], B = [8.3, 12.82], C = [12.72, 11.36], D = [X1, 8.9];
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  muro(A, B, 0, 4.7, 'ladrillo', 0x9a6a50);
  muro(B, C, 0, 4.7, 'ladrillo', 0x9a6a50);
  muro(C, D, 0, 4.7, 'concreto', MURO);
  cuad([A[0], 4.7, A[1]], [B[0], 4.7, B[1]], [C[0], 4.7, C[1]], [D[0], 4.7, D[1]], 'metal', LAMINA);

  // ---------- roof of the front hall ----------
  caja(X0, X1, 4.5, 4.7, 0.2, ZR, 'metal', LAMINA);
  for (let i = 0; i < 24; i++) {
    const x = X0 + 0.25 + i * 0.49;
    if (x < 7.5) caja(x, x + 0.06, 4.7, 4.75, 0.25, 8.85, 'metal', 0x9da0a0);
    else caja(x, x + 0.06, 4.7, 4.75, 0.25, 5.6, 'metal', 0x9da0a0);
  }
  // beams under the roof
  for (let i = 0; i < 4; i++) {
    const x = 0.35 + i * 3.88;
    caja(x, x + 0.14, 4.25, 4.5, 0.25, ZR, 'metal', BLANCO);
  }

  // ---------- party wall on the right ----------
  caja(12.14, X1, 0, 4.7, 0.2, ZR, 'concreto', 0xa7a49c);

  // ---------- blue sign fascia ----------
  caja(X0, X1, 3.85, 5.0, 0, 0.25, 'liso', AZUL);
  caja(X0, X1, 5.0, 5.06, -0.03, 0.28, 'metal', 0x8a9099);
  caja(X0, X1, 3.77, 3.85, -0.03, 0.25, 'metal', BLANCO);
  pano('frente', 0.35, 1.0, 3.92, 4.94, -0.02, 'liso', AMARILLO);
  aviso('frente', 1.15, 4.7, 4.12, 4.88, -0.02, "Oil Filter's", {fondo: AZUL, tinta: 0xf2f2f2});
  aviso('frente', 5.6, 7.7, 4.4, 4.88, -0.02, 'SERVICIO', {fondo: AMARILLO, tinta: 0x24375c});
  aviso('frente', 5.6, 7.7, 3.98, 4.32, -0.02, 'CAMBIO DE ACEITE', {fondo: AZUL, tinta: 0xe6e6e6});
  aviso('frente', 9.0, 10.3, 4.42, 4.82, -0.02, 'Mobil', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 10.7, 12.0, 4.42, 4.82, -0.02, 'Shell', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 9.0, 12.0, 3.96, 4.28, -0.02, 'FILTROS  LUBRICANTES', {fondo: AZUL, tinta: 0xd8dce4});
  // fascia return along the left side
  caja(X0, 0.45, 3.85, 5.0, 0.25, ZR, 'liso', AZUL);

  // ---------- front posts ----------
  caja(X0, 0.5, 0, 3.85, 0, 0.2, 'metal', BLANCO);
  caja(4.3, 4.5, 0, 3.85, 0, 0.2, 'metal', BLANCO);
  caja(12.1, X1, 0, 3.85, 0, 0.2, 'metal', BLANCO);

  // ---------- white barred gates (right two thirds of the front) ----------
  const g0 = 4.5, g1 = 12.1, hojas = 5, w = (g1 - g0) / hojas;
  for (let h = 0; h < hojas; h++) {
    const a = g0 + h * w, b = a + w;
    caja(a, a + 0.07, 0.04, 3.8, 0.05, 0.13, 'metal', BLANCO);
    caja(b - 0.07, b, 0.04, 3.8, 0.05, 0.13, 'metal', BLANCO);
    for (const y of [0.1, 1.25, 2.45, 3.68])
      caja(a, b, y, y + 0.07, 0.06, 0.12, 'metal', BLANCO);
    const n = 9;
    for (let i = 1; i <= n; i++) {
      const x = a + 0.035 + i * (w - 0.07) / (n + 1);
      caja(x - 0.018, x + 0.018, 0.1, 3.75, 0.07, 0.11, 'metal', BLANCO);
    }
  }

  // open entrance on the left: leaf folded inwards against the post
  for (const y of [0.1, 1.25, 2.45, 3.68])
    caja(4.34, 4.4, y, y + 0.07, 0.2, 2.6, 'metal', BLANCO);
  for (let i = 0; i <= 14; i++) {
    const z = 0.24 + i * 0.165;
    caja(4.35, 4.39, 0.05, 3.75, z, z + 0.04, 'metal', BLANCO);
  }
  // small transom bars above the entrance
  caja(0.5, 4.3, 3.3, 3.37, 0.06, 0.12, 'metal', BLANCO);
  for (let i = 1; i < 20; i++) {
    const x = 0.5 + i * 0.19;
    caja(x - 0.018, x + 0.018, 3.35, 3.8, 0.07, 0.11, 'metal', BLANCO);
  }

  // ---------- left side: low wall with white bars ----------
  caja(X0, 0.45, 0, 1.1, 0.2, ZR, 'concreto', 0x85818a);
  for (const y of [1.15, 2.45, 3.7])
    caja(0.34, 0.4, y, y + 0.07, 0.2, ZR, 'metal', BLANCO);
  for (let i = 0; i < 32; i++) {
    const z = 0.3 + i * 0.165;
    caja(0.35, 0.39, 1.08, 3.87, z, z + 0.04, 'metal', BLANCO);
  }
  for (const z of [1.9, 3.7])
    caja(X0, 0.44, 0, 3.87, z, z + 0.12, 'metal', BLANCO);

  // ---------- recessed workshop front, seen through the bars ----------
  pano('frente', 0.5, 12.1, 0.06, 0.9, ZR - 0.02, 'liso', 0x33435f);
  pano('frente', 0.5, 12.1, 0.9, 1.0, ZR - 0.025, 'liso', 0xa83a32);
  // roller shutter facing the entrance
  caja(0.9, 3.9, 0.06, 3.3, ZR - 0.06, ZR, 'metal', 0x6d7072);
  for (let i = 0; i < 12; i++)
    caja(0.9, 3.9, 0.25 + i * 0.25, 0.29 + i * 0.25, ZR - 0.09, ZR - 0.06, 'metal', 0x868a8c);
  ventana('frente', 4.6, 7.6, 1.05, 3.5, ZR - 0.03, {vidrio: 0x34424c, marco: BLANCO, nx: 3, ny: 2});
  ventana('frente', 7.8, 8.8, 0.08, 3.5, ZR - 0.03, {vidrio: 0x2c383f, marco: BLANCO, nx: 1, ny: 2});
  ventana('frente', 9.0, 12.0, 1.05, 3.5, ZR - 0.03, {vidrio: 0x34424c, marco: BLANCO, nx: 3, ny: 2});

  // ---------- dark raised shed with a rounded roof at the rear right ----------
  const sx0 = 7.6, sx1 = X1, sz0 = 5.6, sz1 = 8.9, sy = 6.1, alto = 0.65;
  caja(sx0, sx1, 4.7, sy, sz0, sz1, 'metal', OSCURO);
  const N = 10;
  for (let i = 0; i < N; i++) {
    const xa = sx0 + (sx1 - sx0) * i / N, xb = sx0 + (sx1 - sx0) * (i + 1) / N;
    const ya = sy + alto * Math.sin(Math.PI * i / N);
    const yb = sy + alto * Math.sin(Math.PI * (i + 1) / N);
    cuad([xa, ya, sz0], [xb, yb, sz0], [xb, yb, sz1], [xa, ya, sz1], 'metal', 0x51463e);
    cuad([xa, sy, sz0], [xb, sy, sz0], [xb, yb, sz0], [xa, ya, sz0], 'metal', OSCURO);
    cuad([xa, sy, sz1], [xb, sy, sz1], [xb, yb, sz1], [xa, ya, sz1], 'metal', OSCURO);
  }
  for (let i = 0; i <= 9; i++) {
    const x = sx0 + 0.02 + i * 0.51;
    caja(x, x + 0.05, 4.7, sy, sz0 - 0.04, sz0, 'metal', 0x5a4d43);
  }

  // ---------- side and rear details ----------
  ventana('izq', 6.3, 7.9, 2.5, 3.5, X0, {vidrio: 0x3c4a52, marco: BLANCO, nx: 3});
  caja(X0, 7.6, 4.7, 4.9, 8.75, 8.9, 'concreto', GRIS);
  caja(X0, 0.45, 4.7, 5.0, ZR, 8.9, 'concreto', GRIS);
  // coping along the oblique back wall
  muro(A, B, 4.7, 4.95, 'concreto', GRIS);
  muro(B, C, 4.7, 4.95, 'concreto', GRIS);
  muro(C, D, 4.7, 4.95, 'concreto', GRIS);
}
