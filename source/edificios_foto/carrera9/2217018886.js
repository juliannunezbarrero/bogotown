export const medidas = { ancho: 3.7, fondo: 9.1, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MOR = 0x7f5d8f, MOR2 = 0x6d4a7c, CREMA = 0xd5c8a5, BLANCO = 0xd8d2c0;
  const MARCO = 0xc9c4b4, GRIS = 0xa39c8e, ORO = 0xb9a268, NEGRO = 0x1b1a1c;
  const K = 0.4 / 3.7; // slant of the facade
  const P = (x, y, d) => [x, y, x * K + d];
  // box following the oblique facade; d is depth relative to the facade line
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => {
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y1,d0), P(x0,y1,d0), m, c);
    cuad(P(x0,y0,d0), P(x0,y0,d1), P(x0,y1,d1), P(x0,y1,d0), m, c);
    cuad(P(x1,y0,d0), P(x1,y0,d1), P(x1,y1,d1), P(x1,y1,d0), m, c);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), m, c);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), m, c);
  };
  const muro = (a, b, y0, y1, m, c) =>
    cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], m, c);

  // ---------- massing ----------
  const H = 8.25, R = 8.0;
  const A = [0,0], B = [3.7,0.4], C = [3.2,1.0], D = [2.8,3.0], E = [2.99,9.0], F = [0.2,9.0];
  caja(0.2, 2.75, 0, R, 1.4, 8.98, 'concreto', GRIS);
  caja(0.2, 3.08, 2.7, R, 0.45, 1.4, 'concreto', GRIS);
  muro(B, C, 0, H, 'concreto', GRIS);
  muro(C, D, 0, H, 'concreto', GRIS);
  muro(D, E, 0, H, 'ladrillo', 0xa8654a);
  muro(E, F, 0, H, 'concreto', 0xb8ae98);
  muro(F, A, 0, H, 'concreto', GRIS);
  // roof slab
  const q = (a, b, c, d, y, m, col) =>
    cuad([a[0],y,a[1]], [b[0],y,b[1]], [c[0],y,c[1]], [d[0],y,d[1]], m, col);
  q(A, [1.85,0.2], B, C, R + 0.01, 'concreto', 0x8f8a80);
  q(A, C, D, F, R + 0.01, 'concreto', 0x8f8a80);
  q(D, E, [1.6,9.0], F, R + 0.01, 'concreto', 0x8f8a80);
  // corrugated sheet roof
  const nT = 16, tx0 = 0.22, tx1 = 2.76;
  for (let i = 0; i < nT; i++) {
    const w = (tx1 - tx0) / nT;
    inclinado(tx0 + i*w, tx0 + (i+1)*w, 8.2, 1.2, 8.03, 8.95, 'metal', i % 2 ? 0xa9a698 : 0x8d8b80);
  }
  pano('frente', tx0, tx1, 8.0, 8.2, 1.2, 'metal', 0x8d8b80);

  // ---------- ground floor ----------
  const oa = 0.55, obx = 3.15;
  ob(0, oa, 0, 2.6, 0, 0.05, 'liso', CREMA);
  ob(obx, 3.7, 0, 2.6, 0, 0.02, 'liso', CREMA);
  ob(oa - 0.12, oa, 0, 2.6, -0.03, 0.05, 'liso', MOR2);
  ob(obx, obx + 0.12, 0, 2.6, -0.03, 0.05, 'liso', MOR2);
  // recessed shop entrance
  cuad([oa,0,oa*K], [oa,0,1.4], [oa,2.6,1.4], [oa,2.6,oa*K], 'liso', 0x6b6257);
  cuad([obx,0,obx*K], [3.0,0,1.4], [3.0,2.6,1.4], [obx,2.6,obx*K], 'liso', 0x8a8172);
  pano('frente', oa, 3.0, 0, 2.6, 1.38, 'liso', 0x2a2624);
  cuad([oa,2.6,oa*K], [obx,2.6,obx*K], [3.0,2.6,1.4], [oa,2.6,1.4], 'liso', 0x37312c);
  cuad([oa,0.03,oa*K], [obx,0.03,obx*K], [3.0,0.03,1.4], [oa,0.03,1.4], 'liso', 0x85786a);
  ob(oa, obx, 0, 0.04, 0, 0.06, 'concreto', 0x8d867a);
  // white kitchen units on display
  caja(0.58, 1.55, 0.03, 0.88, 1.08, 1.39, 'liso', 0xd9d9d6);
  caja(0.57, 1.57, 0.88, 0.93, 1.05, 1.39, 'liso', 0x3a3838);
  for (let i = 1; i < 4; i++) pano('frente', 0.58 + i*0.243, 0.595 + i*0.243, 0.08, 0.86, 1.07, 'liso', 0x8c8c8a);
  pano('frente', 0.6, 1.53, 0.58, 0.6, 1.068, 'liso', 0x8c8c8a);
  caja(0.58, 1.3, 1.45, 1.9, 1.15, 1.39, 'liso', 0xbdbdb9);
  // leaning boards
  const tablas = [[1.68,1.76,0xa98a62],[1.84,1.93,0x7d6146],[2.3,2.5,0x8b6a4a],[2.54,2.7,0xc9c3b6],[2.74,2.96,0xe0ddd5]];
  for (const [a, b, c] of tablas)
    cuad([a,0.03,1.0], [b,0.03,1.0], [b,2.1,1.375], [a,2.1,1.375], 'liso', c);
  // rolled-up shutter and guide rails
  ob(oa, obx, 2.12, 2.3, 0.05, 0.28, 'metal', 0x77706a);
  ob(oa, oa + 0.05, 0, 2.3, 0.03, 0.1, 'metal', 0x8e8a84);
  ob(obx - 0.05, obx, 0, 2.3, 0.03, 0.1, 'metal', 0x8e8a84);

  // ---------- signs ----------
  caja(oa - 0.05, obx + 0.05, 2.24, 2.6, -0.04, 0.34, 'liso', 0x65513f);
  aviso('frente', oa, obx, 2.27, 2.56, -0.05, 'COCINAS INTEGRALES', {fondo: 0x65513f, tinta: 0xcfc9bf});
  const s0 = 0, s1 = 3.65, sy0 = 2.6, sy1 = 3.66, sz = -0.25;
  caja(s0, s1, sy0, sy1, sz, 0.41, 'liso', NEGRO);
  const curva = t => sy1 - (sy1 - sy0) * (0.3 + 0.35 * Math.sin(Math.PI * Math.min(1, t * 0.86)));
  const nS = 16;
  for (let i = 0; i < nS; i++) {
    const t0 = i / nS, t1 = (i + 1) / nS;
    const xa = s0 + (s1 - s0) * t0, xb = s0 + (s1 - s0) * t1;
    const ya = curva(t0), yb = curva(t1);
    cuad([xa,ya,sz-0.008], [xb,yb,sz-0.008], [xb,sy1,sz-0.008], [xa,sy1,sz-0.008], 'liso', ORO);
    cuad([xa,ya-0.03,sz-0.014], [xb,yb-0.03,sz-0.014], [xb,yb+0.035,sz-0.014], [xa,ya+0.035,sz-0.014], 'liso', 0xeee6cf);
    cuad([xa,ya+0.08,sz-0.014], [xb,yb+0.06,sz-0.014], [xb,yb+0.085,sz-0.014], [xa,ya+0.105,sz-0.014], 'liso', 0xd9c68e);
  }
  aviso('frente', 0.75, 3.5, 3.4, 3.62, sz - 0.02, 'COCINAS INTEGRALES', {fondo: ORO, tinta: 0x1b1a1c});
  aviso('frente', 1.0, 3.55, 2.65, 2.92, sz - 0.02, '311 872 2055', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 0.06, 0.85, 2.82, 2.93, sz - 0.02, '@_UNIKCOCINAS', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 0.06, 0.85, 2.73, 2.81, sz - 0.02, 'SHOW ROOM', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 0.06, 0.85, 2.64, 2.72, sz - 0.02, 'AV 9 N° 161 B - 43', {fondo: NEGRO, tinta: 0xf0f0f0});

  // ---------- second floor ----------
  cuad(P(0,2.58,0), P(3.7,2.58,0), P(3.7,H,0), P(0,H,0), 'liso', CREMA);
  ob(0, 3.7, 3.6, 4.02, -0.03, 0, 'liso', MOR);
  const w0 = 0.42, w1 = 3.08, v0 = 4.05, v1 = 5.45, tr = 5.15;
  const paneles = [
    [0.42, 0.93, 0x7a3f30], [0.93, 1.6, 0x8a4632], [1.6, 2.38, 0x2f7478],
    [2.38, 2.52, 0x33383c], [2.52, 3.08, 0x9c8a35]
  ];
  for (const [a, b, c] of paneles)
    cuad(P(a,v0,-0.012), P(b,v0,-0.012), P(b,tr,-0.012), P(a,tr,-0.012), 'vidrio', c);
  cuad(P(w0,tr,-0.012), P(w1,tr,-0.012), P(w1,v1,-0.012), P(w0,v1,-0.012), 'vidrio', 0x3d4244);
  // curtain folds
  for (let i = 0; i < 13; i++) {
    const x = 0.52 + i * 0.145;
    cuad(P(x,v0,-0.016), P(x+0.025,v0,-0.016), P(x+0.025,tr,-0.016), P(x,tr,-0.016), 'liso', x < 1.58 ? 0x5e2d22 : 0x235a5e);
  }
  const mar = (x0, x1, y0, y1, d) => ob(x0, x1, y0, y1, d, 0, 'metal', MARCO);
  mar(w0 - 0.04, w1 + 0.04, v0 - 0.04, v0 + 0.04, -0.09);
  mar(w0 - 0.04, w1 + 0.04, v1 - 0.05, v1 + 0.02, -0.07);
  mar(w0 - 0.04, w0 + 0.03, v0, v1, -0.07);
  mar(w1 - 0.03, w1 + 0.04, v0, v1, -0.07);
  mar(w0, w1, tr - 0.025, tr + 0.025, -0.06);
  mar(0.9, 0.96, v0, v1, -0.07);
  mar(2.49, 2.55, v0, v1, -0.07);
  // security grille, staggered pattern
  const filas = 5, fh = (tr - v0) / filas;
  for (let j = 0; j < filas; j++) {
    const y = v0 + j * fh;
    if (j) ob(w0, w1, y - 0.007, y + 0.007, -0.045, -0.01, 'metal', BLANCO);
    for (let i = 0; i < 9; i++) {
      const x = w0 + 0.12 + i * 0.29 + (j % 2 ? 0.145 : 0);
      if (x < w1 - 0.05) ob(x - 0.007, x + 0.007, y, y + fh, -0.04, -0.01, 'metal', BLANCO);
    }
  }
  for (let j = 1; j < 3; j++)
    ob(w0, w1, tr + j*0.09 - 0.006, tr + j*0.09 + 0.006, -0.045, -0.01, 'metal', 0x9b968a);

  // ---------- downpipe ----------
  ob(0.08, 0.19, 0, 2.6, -0.1, 0, 'liso', 0xcdbf9b);
  ob(0.08, 0.19, 3.66, 5.62, -0.1, 0, 'liso', 0xcdbf9b);
  ob(0.06, 0.21, 5.5, 5.72, -0.2, 0, 'liso', 0xd9cfb4);

  // ---------- purple band and third floor (slightly projecting) ----------
  const V = -0.12;
  ob(0, 3.7, 5.5, 6.85, V, 0, 'liso', MOR);
  ob(0, 3.7, 5.5, 5.55, V - 0.015, 0, 'liso', MOR2);
  ob(0, 3.7, 6.85, 8.1, V, 0, 'ladrillo', BLANCO);
  ob(0, 3.7, 6.83, 6.91, V - 0.06, 0, 'concreto', 0xb9b09c);
  // brick courses on the white piers
  for (let i = 0; i < 11; i++) {
    const y = 6.98 + i * 0.1;
    ob(0, 0.24, y, y + 0.012, V - 0.008, V, 'liso', 0x8f897b);
    ob(3.4, 3.7, y, y + 0.012, V - 0.008, V, 'liso', 0x8f897b);
  }
  const t0 = 0.26, t1 = 3.38, u0 = 6.93, u1 = 8.06;
  const cortes = [t0, 0.65, 1.77, 2.88, t1];
  const vid = [0x2c3134, 0x545b5d, 0x3c4347, 0x434a50];
  for (let i = 0; i < 4; i++)
    cuad(P(cortes[i],u0,V-0.012), P(cortes[i+1],u0,V-0.012), P(cortes[i+1],u1,V-0.012), P(cortes[i],u1,V-0.012), 'vidrio', vid[i]);
  for (let i = 0; i < 5; i++) {
    const x = Math.min(t1 - 0.03, Math.max(t0 + 0.03, cortes[i]));
    ob(x - 0.03, x + 0.03, u0, u1, V - 0.06, V, 'metal', MARCO);
  }
  ob(t0, t1, u0 - 0.02, u0 + 0.04, V - 0.065, V, 'metal', MARCO);
  ob(t0, t1, u1 - 0.05, u1 + 0.01, V - 0.065, V, 'metal', MARCO);
  // open casement on the left
  const h = [0.29, V - 0.05], e = [0.56, V - 0.42];
  const hoja = (f0, f1, y0, y1, m, c) => {
    const a = [h[0] + (e[0]-h[0])*f0, h[1] + (e[1]-h[1])*f0];
    const b = [h[0] + (e[0]-h[0])*f1, h[1] + (e[1]-h[1])*f1];
    cuad(P(a[0],y0,a[1]), P(b[0],y0,b[1]), P(b[0],y1,b[1]), P(a[0],y1,a[1]), m, c);
  };
  hoja(0.08, 0.92, 7.02, 7.97, 'vidrio', 0x4a5154);
  hoja(0, 0.08, 6.97, 8.02, 'metal', 0x6b675f);
  hoja(0.92, 1, 6.97, 8.02, 'metal', 0x6b675f);
  hoja(0, 1, 6.97, 7.02, 'metal', 0x6b675f);
  hoja(0, 1, 7.97, 8.02, 'metal', 0x6b675f);

  // ---------- cornice ----------
  ob(0, 3.7, 8.1, 8.3, V - 0.1, 0.02, 'concreto', 0xb5ac98);
  ob(0, 3.7, 8.28, 8.34, V - 0.13, 0.02, 'concreto', 0x8c8577);

  // ---------- back facade ----------
  const op = {vidrio: 0x4a5457, marco: MARCO, saliente: 0.05};
  ventana('fondo', 0.6, 2.6, 4.1, 5.3, 9.0, {...op, nx: 3, ny: 1});
  ventana('fondo', 0.6, 2.6, 6.9, 7.8, 9.0, {...op, nx: 3, ny: 1});
  ventana('fondo', 1.6, 2.6, 1.1, 2.2, 9.0, {...op, nx: 2, ny: 1});
  pano('fondo', 0.5, 1.3, 0, 2.1, 9.02, 'metal', 0x8b8880);
}
