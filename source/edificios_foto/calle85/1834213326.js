export const medidas = { ancho: 18.6, fondo: 26.9, alto: 28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07b64, BR2 = 0x9c5f45, BRD = 0x8f5c48, SUELO = 0x9d5b3f;
  const MARCO = 0x3a2c26, NEGRO = 0x14171a, CLARO = 0xc6cbc7, GRIS = 0x8c9ca3, OSC = 0x59666c;
  const B0 = 3.3, PASO = 3.0, HB = 1.55, N = 7;
  const YT = B0 + PASO * N + 0.9;   // roof slab
  const YP = B0 + PASO * N + 1.6;   // parapet top
  const tonos = [CLARO, GRIS, CLARO, OSC, GRIS, CLARO, GRIS];

  // vertical prism over a quadrilateral plan
  function prisma(p, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  // oblique wall helper: segment running front to back on the right side
  function tramo(a, b){
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const pt = (t, o) => [a[0] + ux * t + uz * o, a[1] + uz * t - ux * o];
    const plano = (t0, t1, y0, y1, o, mat, col) => {
      const p = pt(t0, o), q = pt(t1, o);
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    };
    const bloque = (t0, t1, y0, y1, o0, o1, mat, col) =>
      prisma([pt(t0, o0), pt(t1, o0), pt(t1, o1), pt(t0, o1)], y0, y1, mat, col);
    const vent = (t0, t1, y0, y1, n, col) => {
      plano(t0, t1, y0, y1, 0.03, 'liso', MARCO);
      const w = (t1 - t0) / n;
      for (let i = 0; i < n; i++)
        plano(t0 + i * w + 0.05, t0 + (i + 1) * w - 0.05, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', col);
    };
    return { L, plano, bloque, vent };
  }

  // ---------- plan outlines ----------
  const bandaA = [[0.04, 0], [10.3, 0], [10.3, 13], [0.04, 13]];
  const bandaR = [[14.6, 2.7], [18.55, 2.7], [15.6, 13], [14.6, 13]];
  const bandaF = [[0.04, 13], [15.6, 13], [13, 26.86], [0.04, 26.86]];
  const s1 = tramo([18.2, 3.05], [15.25, 13]);
  const s2 = tramo([15.25, 13], [12.65, 26.5]);
  const e1 = tramo([18.55, 2.7], [15.6, 13]);
  const e2 = tramo([15.6, 13], [13, 26.86]);

  // ---------- cores ----------
  caja(0.3, 10, 0, B0, 1.0, 13, 'ladrillo', SUELO);
  caja(0.3, 10, B0, YT, 0.35, 13, 'ladrillo', BRD);
  prisma([[14.6, 3.05], [18.2, 3.05], [15.25, 13], [14.6, 13]], 0, YT, 'ladrillo', BR2);
  prisma([[0.3, 13], [15.25, 13], [12.65, 26.5], [0.3, 26.5]], 0, YT, 'ladrillo', BR2);
  caja(10, 14.6, 0, YT, 3.2, 13, 'ladrillo', BR2);
  caja(10, 11.3, 0, YP, 1.5, 3.3, 'ladrillo', BR2);

  // ---------- brick parapet bands ----------
  for (let k = 0; k <= N; k++){
    const y0 = B0 + PASO * k, y1 = k === N ? YT : y0 + HB;
    prisma(bandaA, y0, y1, 'ladrillo', BR);
    prisma(bandaR, y0, y1, 'ladrillo', BR);
    prisma(bandaF, y0, y1, 'ladrillo', BR);
    const yt = k === N ? YP : y1;
    // darker soldier courses at the edges of each band
    for (const [c0, c1] of [[y0, y0 + 0.14], [yt - 0.14, yt]]){
      pano('frente', 0.04, 10.3, c0, c1, -0.015, 'ladrillo', BRD);
      pano('frente', 14.6, 18.55, c0, c1, 2.685, 'ladrillo', BRD);
      pano('izq', 0, 26.86, c0, c1, 0.025, 'ladrillo', BRD);
      e1.plano(0, e1.L, c0, c1, 0.015, 'ladrillo', BRD);
      e2.plano(0, e2.L, c0, c1, 0.015, 'ladrillo', BRD);
    }
  }

  // ---------- windows of the seven upper floors ----------
  for (let k = 0; k < N; k++){
    const y0 = B0 + PASO * k + HB, y1 = B0 + PASO * (k + 1);
    const c = tonos[k], c2 = tonos[(k + 3) % N];
    // front left block: almost continuous strip turning the left corner
    ventana('frente', 0.36, 2.5, y0, y1, 0.35, {vidrio: c, marco: MARCO, nx: 1});
    ventana('frente', 2.5, 7.1, y0, y1, 0.35, {vidrio: c, marco: MARCO, nx: 2});
    ventana('frente', 7.1, 9.5, y0, y1, 0.35, {vidrio: c2, marco: MARCO, nx: 1});
    // front right block
    ventana('frente', 14.95, 18.1, y0, y1, 3.05, {vidrio: c2, marco: MARCO, nx: 2});
    // left side
    ventana('izq', 0.42, 3.6, y0, y1, 0.3, {vidrio: c, marco: MARCO, nx: 2});
    for (let i = 0; i < 5; i++){
      const z = 4.2 + i * 4.45;
      ventana('izq', z, z + 3.85, y0, y1, 0.3, {vidrio: (i + k) % 3 === 0 ? GRIS : CLARO, marco: MARCO, nx: 3});
    }
    // right side street: long ribbons with narrow brick piers
    const w1 = (s1.L - 0.3) / 3;
    for (let i = 0; i < 3; i++)
      s1.vent(0.1 + i * w1, 0.1 + (i + 1) * w1 - 0.3, y0, y1, 2, (i + k) % 3 === 1 ? OSC : (i + k) % 2 ? GRIS : CLARO);
    const w2 = (s2.L - 0.5) / 4;
    for (let i = 0; i < 4; i++)
      s2.vent(0.3 + i * w2, 0.3 + (i + 1) * w2 - 0.3, y0, y1, 2, (i + k) % 3 === 0 ? OSC : (i + k) % 2 ? CLARO : GRIS);
    // back
    rejilla(0.7, 12.3, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 26.5, {vidrio: GRIS, marco: MARCO, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  }

  // ---------- recessed dark glass bay ----------
  for (let k = 0; k <= N; k++){
    const y0 = B0 + PASO * k, y1 = k === N ? YP : y0 + 1.4;
    caja(11.3, 14.6, y0, y1, 2.92, 3.25, 'vidrio', NEGRO);
    pano('frente', 11.3, 14.6, y1 - 0.07, y1, 2.9, 'metal', 0x33373a);
    pano('frente', 11.3, 14.6, y0, y0 + 0.07, 2.9, 'metal', 0x33373a);
    pano('frente', 12.93, 12.98, y0, y1, 2.9, 'metal', 0x33373a);
    if (k < N)
      ventana('frente', 11.35, 14.55, y1, y0 + PASO, 3.2, {vidrio: k % 3 === 1 ? OSC : 0xa9b8b8, marco: 0x202326, nx: 2});
  }
  ventana('frente', 11.4, 14.5, 0.5, 3.2, 3.2, {vidrio: 0x23292c, marco: 0x202326, nx: 3});

  // ---------- ground floor, main street ----------
  caja(5.75, 7.8, 0, 2.7, 0.95, 1.05, 'liso', 0x2a1a15);
  for (let i = 0; i < 2; i++){
    const a = 5.82 + i * 0.98;
    pano('frente', a, a + 0.93, 0.08, 2.62, 0.935, 'liso', 0x3b2720);
    for (let j = 1; j < 5; j++)
      pano('frente', a + j * 0.186 - 0.01, a + j * 0.186 + 0.01, 0.08, 2.62, 0.925, 'liso', 0x21140f);
  }
  caja(6.66, 6.69, 1.0, 1.4, 0.88, 0.96, 'metal', 0x9a948a);
  caja(6.86, 6.89, 1.0, 1.4, 0.88, 0.96, 'metal', 0x9a948a);
  aviso('frente', 4.35, 5.6, 2.2, 2.5, 0.97, 'CALLE 85', {fondo: SUELO, tinta: 0x1d1512});
  aviso('frente', 4.35, 5.6, 1.87, 2.17, 0.97, 'No. 9-83', {fondo: SUELO, tinta: 0x1d1512});
  ventana('frente', 0.7, 2.4, 1.9, 2.9, 1.0, {vidrio: OSC, marco: MARCO, nx: 2});
  ventana('frente', 15.3, 17.9, 0.9, 2.9, 3.05, {vidrio: CLARO, marco: MARCO, nx: 3});
  // low brick planter in front of the recessed part
  caja(11.3, 18.2, 0, 0.55, 2.2, 3.1, 'ladrillo', SUELO);
  techo(11.45, 18.05, 2.35, 2.9, 0.56, 'liso', 0x40502c);

  // ---------- ground floor, left / right / back ----------
  for (let i = 0; i < 4; i++)
    ventana('izq', 4 + i * 5.5, 6 + i * 5.5, 1.8, 2.8, 0.3, {vidrio: OSC, marco: MARCO, nx: 2});
  s1.vent(1.0, 4.2, 1.0, 2.9, 3, CLARO);
  s1.vent(5.2, 9.0, 1.0, 2.9, 3, GRIS);
  s2.vent(0.8, 3.6, 1.0, 2.9, 2, GRIS);
  // side entrance with brick steps
  for (let i = 0; i < 5; i++)
    s2.bloque(5.0, 9.0, 0, 0.75 - i * 0.15, -0.05, 0.5 + i * 0.3, 'ladrillo', i % 2 ? SUELO : BR2);
  s2.vent(5.4, 8.6, 0.75, 3.1, 4, 0x2b3336);
  s2.bloque(4.75, 5.0, 0, 1.1, -0.05, 1.75, 'ladrillo', SUELO);
  s2.bloque(9.0, 9.25, 0, 1.1, -0.05, 1.75, 'ladrillo', SUELO);
  s2.vent(10.0, 13.2, 1.0, 2.9, 2, OSC);
  ventana('fondo', 2, 5, 0.9, 2.8, 26.5, {vidrio: OSC, marco: MARCO, nx: 2});
  caja(8, 9.1, 0, 2.3, 26.45, 26.58, 'metal', 0x4a4c4c);

  // ---------- roof and upper parapet ----------
  techo(0.04, 10.3, 0, 13, YT + 0.02, 'concreto', 0x8b8780);
  techo(10.3, 14.6, 3.2, 13, YT + 0.02, 'concreto', 0x8b8780);
  for (const p of [bandaR, bandaF])
    cuad([p[0][0], YT + 0.02, p[0][1]], [p[1][0], YT + 0.02, p[1][1]],
         [p[2][0], YT + 0.02, p[2][1]], [p[3][0], YT + 0.02, p[3][1]], 'concreto', 0x8b8780);
  caja(0.04, 10.3, YT, YP, 0, 0.22, 'ladrillo', BR);
  caja(0.04, 0.26, YT, YP, 0.22, 26.86, 'ladrillo', BR);
  caja(10.08, 10.3, YT, YP, 0.22, 3.2, 'ladrillo', BR);
  caja(14.6, 18.45, YT, YP, 2.7, 2.92, 'ladrillo', BR);
  caja(0.26, 13, YT, YP, 26.64, 26.86, 'ladrillo', BR);
  e1.bloque(0, e1.L, YT, YP, -0.22, 0, 'ladrillo', BR);
  e2.bloque(0, e2.L, YT, YP, -0.22, 0, 'ladrillo', BR);

  // stair / lift housing and stepped rooftop volumes
  caja(6, 12.2, YT, 27.75, 7.5, 13.5, 'ladrillo', BR);
  caja(5.9, 12.3, 27.75, 27.9, 7.4, 13.6, 'concreto', 0x9a8f84);
  caja(3.2, 8.5, YT, 27.0, 16.5, 21.5, 'ladrillo', BR2);
  techo(3.2, 8.5, 16.5, 21.5, 27.01, 'concreto', 0x8b8780);
  caja(9.4, 10.6, YT, 26.7, 18, 19.2, 'ladrillo', BRD);
  ventana('frente', 7, 9.4, 25.9, 27.2, 7.5, {vidrio: GRIS, marco: MARCO, nx: 2});
  caja(10.6, 11.5, YT, 27.2, 13.45, 13.56, 'metal', 0x55585a);
}
