export const medidas = { ancho: 77.8, fondo: 60.6, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8a9195, PERFIL = 0x6b7478, CUB = 0xb3b5b2, BORDE = 0xa5a69f, BASE = 0xa3a19a, PLACA = 0xa9afb0;
  const TONOS = [0x8b969c, 0x97a2a7, 0x7f8b92, 0xb9c1c2, 0x8f9a9f, 0xa6b0b3, 0x88939a, 0xc6cccb];

  // ---------- MAIN HALL: gable end to the street ----------
  const X0 = 0.4, X1 = 34.4, XM = 17.4, ZF = 0, ZB = 60.2;
  const ALERO = 10.5, PEND = 4.5 / 17, GR = 0.45;
  const T = x => ALERO + PEND * Math.min(x - X0, X1 - x);
  const COLS = 17, PASO = 2, ZOC = 1.2, FILA = 1.05;

  caja(X0, X1, 0, 9.8, ZF, ZB, 'liso', GRIS);

  function hastial(zp, s, cara){
    // s = -1 faces the street, +1 faces the back
    for (let i = 0; i < COLS; i++){
      const a = X0 + i * PASO, b = a + PASO;
      const tramos = (a < XM && b > XM) ? [[a, XM], [XM, b]] : [[a, b]];
      for (const [u, v] of tramos){
        cuad([u, 9.8, zp], [v, 9.8, zp], [v, T(v), zp], [u, T(u), zp], 'liso', GRIS);
        for (let j = 0; j < 14; j++){
          const y0 = ZOC + j * FILA;
          const tu = T(u), tv = T(v);
          if (Math.max(tu, tv) < y0 + 0.08) continue;
          const yu = Math.max(y0 + 0.03, Math.min(y0 + FILA, tu));
          const yv = Math.max(y0 + 0.03, Math.min(y0 + FILA, tv));
          const col = TONOS[(i * 5 + j * 3 + ((i * j) % 7)) % TONOS.length];
          const z = zp + s * 0.04;
          cuad([u, y0, z], [v, y0, z], [v, yv, z], [u, yu, z], 'vidrio', col);
        }
      }
    }
    const zA = Math.min(zp, zp + s * 0.12), zC = Math.max(zp, zp + s * 0.12);
    for (let i = 0; i <= COLS; i++){
      const x = X0 + i * PASO;
      const g = i % 4 === 0 ? 0.08 : 0.05;
      const a = Math.max(X0, x - g), b = Math.min(X1, x + g);
      caja(a, b, ZOC, Math.min(T(a), T(b)), zA, zC, 'metal', PERFIL);
    }
    for (let j = 0; j < 14; j++){
      const y = ZOC + j * FILA;
      const d = Math.max(0, (y + 0.05 - ALERO) / PEND);
      if (d > 16.6) continue;
      caja(X0 + d, X1 - d, y - 0.045, y + 0.045, zA, zC, 'metal', PERFIL);
    }
    // concrete plinth
    caja(X0, X1, 0, ZOC, Math.min(zp, zp + s * 0.15), Math.max(zp, zp + s * 0.15), 'concreto', BASE);
  }
  hastial(ZF, -1, 'frente');
  hastial(ZB, 1, 'fondo');

  // street doors in the glazed gable
  ventana('frente', 14.4, 16.4, 0.05, 2.6, -0.16, {vidrio: 0x5f6c73, marco: 0x555d61, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 18.4, 20.4, 0.05, 2.6, -0.16, {vidrio: 0x5f6c73, marco: 0x555d61, nx: 2, ny: 1, grosor: 0.09});

  // ---------- main roof ----------
  const RZ0 = -0.5, RZ1 = 60.6;
  for (const [e, m] of [[0, XM], [34.8, XM]]){
    const ye = T(e), ym = T(m);
    cuad([e, ye + GR, RZ0], [m, ym + GR, RZ0], [m, ym + GR, RZ1], [e, ye + GR, RZ1], 'metal', CUB);
    cuad([e, ye, RZ0], [m, ym, RZ0], [m, ym, RZ1], [e, ye, RZ1], 'liso', 0x8c8f8d);
    for (const z of [RZ0, RZ1])
      cuad([e, ye, z], [m, ym, z], [m, ym + GR, z], [e, ye + GR, z], 'metal', BORDE);
    cuad([e, ye, RZ0], [e, ye, RZ1], [e, ye + GR, RZ1], [e, ye + GR, RZ0], 'metal', BORDE);
    // standing seams
    for (let k = 0; k <= 30; k++){
      const z = 0.05 + k * 2;
      cuad([e, ye + GR, z], [m, ym + GR, z], [m, ym + GR + 0.08, z], [e, ye + GR + 0.08, z], 'metal', 0x989b99);
    }
    // translucent roof strips
    const u = e + (m - e) * 0.2, v = e + (m - e) * 0.85;
    for (let k = 0; k < 7; k++){
      const z = 4.15 + k * 8;
      cuad([u, T(u) + GR + 0.03, z], [v, T(v) + GR + 0.03, z], [v, T(v) + GR + 0.03, z + 1.8], [u, T(u) + GR + 0.03, z + 1.8], 'vidrio', 0xb8c4c6);
    }
  }
  caja(XM - 0.3, XM + 0.3, 15.3, 15.6, RZ0, RZ1, 'metal', BORDE);

  // ---------- sides of the main hall ----------
  function lado(cara, p, s, z0, z1, n){
    const xa = Math.min(p, p + s * 0.12), xb = Math.max(p, p + s * 0.12);
    const w = (z1 - z0) / n;
    caja(xa, xb, 0, ZOC, z0, z1, 'concreto', BASE);
    for (let i = 0; i < n; i++){
      const a = z0 + i * w, b = a + w;
      pano(cara, a, b, ZOC, 5.4, p + s * 0.03, 'liso', PLACA);
      for (let j = 0; j < 4; j++)
        pano(cara, a, b, 5.4 + j * FILA, 5.4 + (j + 1) * FILA, p + s * 0.04, 'vidrio', TONOS[(i * 3 + j * 5) % TONOS.length]);
      pano(cara, a, b, 9.6, ALERO, p + s * 0.03, 'liso', PLACA);
    }
    for (let i = 0; i <= n; i++){
      const z = z0 + i * w;
      caja(xa, xb, ZOC, 10.45, Math.max(z0, z - 0.09), Math.min(z1, z + 0.09), 'metal', PERFIL);
    }
    for (const y of [2.25, 3.3, 4.35, 5.4, 6.45, 7.5, 8.55, 9.6])
      caja(xa, xb, y - 0.04, y + 0.04, z0, z1, 'metal', PERFIL);
  }
  lado('izq', X0, -1, 0, 60.2, 15);
  lado('der', X1, 1, 0, 15.9, 4);
  lado('der', X1, 1, 40.1, 60.2, 5);
  // wall above the wing roof
  pano('der', 15.9, 40.1, 7, ALERO, X1 + 0.03, 'liso', PLACA);

  // ---------- LOWER REAR WING (hidden behind the trees) ----------
  const WX1 = 77.4, WZ0 = 15.9, WZ1 = 40.1, WM = 28, WA = 7.2, WP = 2.6 / 12.1;
  const W = z => WA + WP * Math.min(z - WZ0, WZ1 - z);
  caja(X1, WX1, 0, WA, WZ0, WZ1, 'liso', PLACA);
  // gable end
  const N = 10, dz = (WZ1 - WZ0) / N;
  for (let i = 0; i < N; i++){
    const a = WZ0 + i * dz, b = a + dz;
    cuad([WX1, 6.9, a], [WX1, 6.9, b], [WX1, W(b), b], [WX1, W(a), a], 'liso', PLACA);
    caja(WX1, WX1 + 0.1, 0.9, Math.min(W(a), W(a + 0.1)), a, a + 0.1, 'metal', PERFIL);
    ventana('der', a + 0.3, b - 0.2, 3.6, 6.4, WX1, {vidrio: TONOS[i % 8], marco: PERFIL, ny: 3});
  }
  caja(WX1, WX1 + 0.12, 0, 0.9, WZ0, WZ1, 'concreto', BASE);

  // long sides
  const NB = 10, bw = (WX1 - 34.8) / NB;
  for (const [cara, p, s] of [['frente', WZ0, -1], ['fondo', WZ1, 1]]){
    const za = Math.min(p, p + s * 0.12), zb = Math.max(p, p + s * 0.12);
    caja(34.8, WX1, 0, 0.9, za, zb, 'concreto', BASE);
    for (let i = 0; i < NB; i++){
      const a = 34.8 + i * bw, b = a + bw;
      caja(a, a + 0.18, 0.9, WA, za, zb, 'metal', PERFIL);
      ventana(cara, a + 0.35, b - 0.17, 1.4, 6.5, p, {vidrio: TONOS[(i * 3) % 8], marco: PERFIL, nx: 2, ny: 5});
    }
    caja(WX1 - 0.18, WX1, 0.9, WA, za, zb, 'metal', PERFIL);
  }

  // wing roof
  const RX0 = X1, RX1 = 77.8, G2 = 0.4;
  for (const e of [15.5, 40.5]){
    const ye = W(e), ym = W(WM);
    inclinado(RX0, RX1, ye + G2, e, ym + G2, WM, 'metal', CUB);
    cuad([RX0, ye, e], [RX1, ye, e], [RX1, ym, WM], [RX0, ym, WM], 'liso', 0x8c8f8d);
    cuad([RX0, ye, e], [RX1, ye, e], [RX1, ye + G2, e], [RX0, ye + G2, e], 'metal', BORDE);
    cuad([RX1, ye, e], [RX1, ym, WM], [RX1, ym + G2, WM], [RX1, ye + G2, e], 'metal', BORDE);
    for (let k = 0; k <= 20; k++){
      const x = 35.6 + k * 2.1;
      cuad([x, ye + G2, e], [x, ym + G2, WM], [x, ym + G2 + 0.07, WM], [x, ye + G2 + 0.07, e], 'metal', 0x989b99);
    }
  }
  caja(RX0, RX1, 10.05, 10.32, WM - 0.25, WM + 0.25, 'metal', BORDE);
}
