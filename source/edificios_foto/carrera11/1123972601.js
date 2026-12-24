export const medidas = { ancho: 34.8, fondo: 23.7, alto: 49 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GR = 0x555861, GRB = 0x3d3f44, NEGRO = 0x232427, JUNTA = 0x34363c;
  const MARCO = 0x98947e, VID = 0x6d8a84, ESP = 0xb3c7d4, LIN = 0x8799a5;
  const CAFE = 0x8a6353, TEJADO = 0x77787a;

  // ---------- Upper granite block (floors 4 to 8) ----------
  const X0 = 14.6, X1 = 31, BAY = 2.6, YB = 10.9, YT = 28.8;
  caja(X0, X1, YB, 28.2, 0.3, 10, 'liso', GR);
  caja(X0, X0 + 0.3, 28.2, YT, 0.3, 10, 'liso', GR);
  caja(X1 - 0.3, X1, 28.2, YT, 0.3, 10, 'liso', GR);
  caja(X0 + 0.3, 22.5, 28.2, YT, 9.7, 10, 'liso', GR);
  techo(X0 + 0.3, X1 - 0.3, 0.3, 7, 28.22, 'concreto', TEJADO);
  caja(16.5, 20, 28.2, 30.2, 5, 8.5, 'liso', 0x6b6d70);

  // Granite skin with truly recessed windows
  function muro(x0, x1, inicio, n, sills, yb, yt, color) {
    const H = 2.0;
    let y = yb;
    for (let j = 0; j < sills.length; j++) {
      caja(x0, x1, y, sills[j], 0, 0.3, 'liso', color);
      const s = sills[j], t = s + H;
      let a = x0;
      for (let i = 0; i < n; i++) {
        const w0 = inicio + i * BAY + 0.32, w1 = inicio + (i + 1) * BAY - 0.32;
        caja(a, w0, s, t, 0, 0.3, 'liso', color);
        ventana('frente', w0, w1, s, t, 0.27, {vidrio: VID, marco: MARCO});
        pano('frente', w0 + 0.3, w0 + 0.36, s, t, 0.19, 'metal', MARCO);
        pano('frente', w1 - 0.36, w1 - 0.3, s, t, 0.19, 'metal', MARCO);
        pano('frente', w0, w1, s + 0.3, s + 0.35, 0.185, 'metal', MARCO);
        pano('frente', w0 - 0.03, w1 + 0.03, s - 0.07, s, -0.015, 'metal', 0x85867f);
        a = w1;
      }
      caja(a, x1, s, t, 0, 0.3, 'liso', color);
      y = t;
    }
    caja(x0, x1, y, yt, 0, 0.3, 'liso', color);
    for (let i = 0; i <= n; i++) {
      const x = inicio + i * BAY;
      pano('frente', x - 0.012, x + 0.012, yb, yt, -0.01, 'liso', JUNTA);
    }
    for (let j = 0; j < sills.length; j++) {
      pano('frente', x0, x1, sills[j] - 0.71, sills[j] - 0.685, -0.012, 'liso', JUNTA);
    }
  }
  muro(X0, X1, 15.0, 6, [12.0, 15.4, 18.8, 22.2, 25.6], YB, YT, GR);

  // Left side of the block: two window columns
  for (let j = 0; j < 5; j++) {
    const s = 12.0 + j * 3.4;
    for (let k = 0; k < 2; k++) {
      const z = 1.7 + k * 4;
      ventana('izq', z, z + 2, s, s + 2, X0, {vidrio: VID, marco: MARCO, nx: 2});
    }
    pano('izq', 0, 10, s - 0.71, s - 0.685, X0 - 0.01, 'liso', JUNTA);
    pano('der', 0, 8, s - 0.71, s - 0.685, X1 + 0.01, 'liso', JUNTA);
  }
  for (let k = 1; k < 5; k++) {
    pano('izq', k * 2 - 1.2, k * 2 - 1.175, 12.2, YT, X0 - 0.01, 'liso', JUNTA);
    pano('der', k * 1.5, k * 1.5 + 0.025, YB, YT, X1 + 0.01, 'liso', JUNTA);
  }

  // ---------- Narrower lower body (floors 2 and 3), below the overhangs ----------
  caja(17, 29, 3.4, YB, 0.3, 10, 'liso', GRB);
  caja(15.4, 17, 3.4, YB, 1.6, 10, 'liso', GRB);
  muro(17, 29, 17.6, 4, [5.2, 8.6], 3.4, YB, GRB);
  cuad([15.4, 3.4, 1.6], [17, 3.4, 0], [17, YB, 0], [15.4, YB, 1.6], 'liso', 0x494c53);
  cuad([16.19, 3.6, 0.79], [16.22, 3.6, 0.76], [16.22, YB, 0.76], [16.19, YB, 0.79], 'liso', JUNTA);

  // Recessed curtain wall on the right
  caja(29, 31, 3.4, YB, 2.2, 10, 'vidrio', 0x4d6661);
  caja(31, 33.2, 3.4, 7.2, 2.2, 12, 'vidrio', 0x4d6661);
  for (let i = 0; i <= 4; i++) {
    const x = 29 + i * 1.03;
    pano('frente', x, x + 0.05, 3.6, x < 30.9 ? YB : 7.2, 2.17, 'metal', 0x5f6866);
  }
  for (let j = 0; j < 6; j++) {
    const y = 4.7 + j * 1.2;
    pano('frente', 29, y < 7.2 ? 33.2 : 31, y, y + 0.05, 2.165, 'metal', 0x5f6866);
    if (y < 7.2) pano('der', 2.2, 12, y, y + 0.05, 33.23, 'metal', 0x5f6866);
  }
  for (let k = 0; k < 7; k++) pano('der', 2.5 + k * 1.3, 2.55 + k * 1.3, 3.6, 7.2, 33.235, 'metal', 0x5f6866);
  caja(31, 33.2, 7.2, 7.35, 2.2, 12, 'metal', 0x55585a);

  // ---------- Ground floor ----------
  caja(15.4, 33.2, 0, 3.6, 0.15, 10, 'liso', NEGRO);
  caja(15.4, 33.25, 3.35, 3.6, 0.02, 0.15, 'liso', 0x35363a);
  caja(15.4, 31.5, 0, 0.3, 0.03, 0.15, 'liso', 0x3a3b3e);
  const vit = [[16.1, 17.9], [18.3, 19.8], [20.1, 21.7], [21.9, 23.6], [26.7, 28.4], [28.6, 31.3]];
  for (let i = 0; i < vit.length; i++) {
    const v = vit[i];
    ventana('frente', v[0], v[1], 0.4, 3.15, 0.15, {vidrio: i === 0 ? 0x2b3133 : 0x5b6765, marco: 0x4a4b4c, grosor: 0.06, nx: i === 5 ? 2 : 1});
    pano('frente', v[0] + 0.06, v[1] - 0.06, 1.35, 1.5, 0.07, 'metal', 0xb9bcba);
  }
  // Entrance and right-hand corner pier
  ventana('frente', 31.6, 32.5, 0.05, 3.15, 0.15, {vidrio: 0x71807c, marco: 0xa0a29f, grosor: 0.06});
  caja(32.25, 32.3, 1.0, 1.9, 0.02, 0.12, 'metal', 0xd0d0cc);
  caja(32.65, 33.25, 0, 3.6, 0, 0.15, 'liso', 0x2d2e32);
  ventana('der', 1.6, 4.2, 0.4, 3.1, 33.2, {vidrio: 0x5b6765, marco: 0x4a4b4c, nx: 2});
  ventana('der', 4.8, 7.4, 0.4, 3.1, 33.2, {vidrio: 0x5b6765, marco: 0x4a4b4c, nx: 2});

  // Davivienda sign
  caja(17.4, 27.7, 3.6, 4.85, -0.25, 0, 'metal', 0xb9bcc0);
  aviso('frente', 17.5, 18.9, 3.68, 4.77, -0.27, '72', {fondo: 0xf1eee8, tinta: 0xe0702c});
  aviso('frente', 20.5, 27.5, 3.7, 4.75, -0.27, 'DAVIVIENDA', {fondo: 0xb9bcc0, tinta: 0xd3202a});
  pano('frente', 19.4, 20.1, 3.75, 4.25, -0.27, 'liso', 0xf0a23a);
  cuad([19.15, 4.2, -0.28], [20.35, 4.2, -0.28], [20.05, 4.65, -0.28], [19.45, 4.65, -0.28], 'liso', 0xd3202a);
  pano('frente', 19.64, 19.86, 3.75, 4.08, -0.285, 'liso', 0xa81a20);

  // ---------- Left glazed body with brown granite frame ----------
  caja(9.9, 15.4, 0, 11, 1.5, 7.3, 'liso', CAFE);
  caja(9.9, 10.3, 0, 10.2, 1.1, 1.5, 'liso', CAFE);
  caja(14.9, 15.4, 0, 10.2, 1.1, 1.5, 'liso', CAFE);
  caja(9.9, 15.4, 10.2, 10.9, 1.1, 1.5, 'liso', CAFE);
  const col = [0x28514d, 0x7d9f92, 0x15181b, 0x456f66];
  const patron = [
    [0, 0, 2, 1, 0], [3, 1, 1, 1, 0], [0, 1, 3, 1, 0],
    [0, 3, 1, 3, 0], [0, 2, 0, 2, 0], [0, 3, 3, 1, 0]
  ];
  rejilla(10.3, 14.9, 2.6, 10.2, 5, 6, function (a0, a1, y0, y1, i, j) {
    const fila = patron[Math.max(0, Math.min(5, Math.round((y0 - 2.6) / 1.267)))];
    const c = Math.max(0, Math.min(4, Math.round((a0 - 10.3) / 0.92)));
    pano('frente', a0, a1, y0, y1, 1.46, 'vidrio', col[fila[c]]);
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i <= 5; i++) {
    const x = 10.3 + i * 0.92;
    caja(x - 0.03, x + 0.03, 0.2, 10.2, 1.38, 1.5, 'metal', 0x8f957f);
  }
  for (let j = 0; j <= 6; j++) {
    const y = 2.6 + j * 7.6 / 6;
    caja(10.3, 14.9, y - 0.03, y + 0.03, 1.39, 1.5, 'metal', 0x8f957f);
  }
  pano('frente', 10.3, 14.9, 0.2, 2.6, 1.46, 'vidrio', 0x4b625c);
  for (let i = 0; i < 24; i++) {
    const x = 10.4 + i * 0.19;
    pano('frente', x, x + 0.035, 0.2, 2.5, 1.36, 'metal', 0x9da79e);
  }
  caja(10.3, 14.9, 1.3, 1.36, 1.34, 1.5, 'metal', 0x9da79e);
  caja(10.3, 14.9, 0, 0.2, 1.2, 1.5, 'liso', 0x4b4743);

  // Terrace: granite parapet, glass balustrade and sloping glass canopy
  caja(9.9, X0, 10.9, 12.2, 1.0, 1.3, 'liso', GRB);
  caja(9.9, 10.2, 10.9, 12.2, 1.3, 7.3, 'liso', GRB);
  techo(10.2, X0, 1.5, 7.3, 11.02, 'concreto', 0x8a8580);
  baranda('frente', 9.95, X0, 12.2, 1.15, {alto: 1.2, color: 0xa9b1ae, vidrio: 0x7fb0a4});
  baranda('izq', 1.15, 7.2, 12.2, 10.05, {alto: 1.2, color: 0xa9b1ae, vidrio: 0x7fb0a4});
  inclinado(10, X0, 13.5, 1.15, 14.3, 5.2, 'vidrio', 0xa9c3bd);
  caja(10, 10.1, 12.2, 13.5, 1.1, 1.2, 'metal', 0xb5bab8);
  caja(10, 10.1, 12.2, 14.3, 5.1, 5.2, 'metal', 0xb5bab8);
  caja(10, X0, 13.42, 13.52, 1.1, 1.2, 'metal', 0xb5bab8);
  caja(10, X0, 14.22, 14.32, 5.1, 5.2, 'metal', 0xb5bab8);

  // ---------- Inferred rear-left podium ----------
  caja(0.6, X0, 0, 11, 7.3, 23.5, 'liso', 0x77665d);
  techo(0.8, X0, 7.5, 23.3, 11.03, 'concreto', TEJADO);
  caja(0.6, 9.9, 11, 11.7, 7.3, 7.5, 'liso', CAFE);
  caja(0.6, 0.8, 11, 11.7, 7.5, 23.5, 'liso', CAFE);
  caja(0.8, X0, 11, 11.7, 23.3, 23.5, 'liso', CAFE);
  for (let i = 0; i < 3; i++) {
    ventana('frente', 1.3 + i * 2.8, 3.3 + i * 2.8, 8.4, 10.2, 7.3, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
    const x = 1.6 + i * 3.2;
    ventana('fondo', x, x + 2, 1.4 + j * 3.3, 3.2 + j * 3.3, 23.5, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Rear service volume
  caja(X0, 22.5, 0, 22.2, 10, 23.5, 'liso', GR);
  techo(X0 + 0.1, 22.4, 10.1, 23.4, 22.23, 'concreto', TEJADO);
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 3; i++) {
      const x = 15.2 + i * 2.5;
      ventana('fondo', x, x + 1.9, 1.8 + j * 3.4, 3.8 + j * 3.4, 23.5, {vidrio: VID, marco: MARCO});
    }
    if (j > 2) for (let k = 0; k < 3; k++) {
      ventana('izq', 11.5 + k * 4, 13.5 + k * 4, 1.8 + j * 3.4, 3.8 + j * 3.4, X0, {vidrio: VID, marco: MARCO});
    }
  }

  // ---------- Mirror-glass tower with curved corner ----------
  const TX = 22.5, CX = 29.5, CZ = 13, A = 4.5, B = 6, TT = 47;
  function P(t, off, y) {
    const g = t * Math.PI / 2;
    return [CX + (A + off) * Math.sin(g), y, CZ - (B + off) * Math.cos(g)];
  }
  caja(TX, CX, 0, TT, 7, 23.5, 'vidrio', ESP);
  caja(CX, CX + A, 0, TT, CZ, 23.5, 'vidrio', ESP);
  const N = 8;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    cuad(P(t0, 0, 0), P(t1, 0, 0), P(t1, 0, TT), P(t0, 0, TT), 'vidrio', ESP);
    cuad([CX, TT, CZ], P(t0, 0, TT), P(t1, 0, TT), [CX, TT, CZ], 'concreto', TEJADO);
    cuad(P(t0, 0.03, 0), P(t0 + 0.007, 0.03, 0), P(t0 + 0.007, 0.03, 36.5), P(t0, 0.03, 36.5), 'metal', LIN);
    for (let y = 3.4; y < 36; y += 1.7) {
      cuad(P(t0, 0.03, y), P(t1, 0.03, y), P(t1, 0.03, y + 0.045), P(t0, 0.03, y + 0.045), 'metal', LIN);
    }
  }
  for (let y = 1.7; y < TT; y += 1.7) {
    if (y > 28.8) pano('frente', TX, CX, y, y + 0.045, 6.97, 'metal', LIN);
    if (y > 22.2) pano('izq', 7, 23.5, y, y + 0.045, TX - 0.03, 'metal', LIN);
    pano('der', CZ, 23.5, y, y + 0.045, CX + A + 0.03, 'metal', LIN);
    pano('fondo', TX, CX + A, y, y + 0.045, 23.53, 'metal', LIN);
  }
  for (let i = 0; i <= 5; i++) {
    const x = TX + i * 1.39;
    pano('frente', x, x + 0.045, 28.2, TT, 6.965, 'metal', LIN);
  }
  for (let i = 0; i < 9; i++) {
    const x = TX + i * 1.4;
    pano('fondo', x, x + 0.045, 0, TT, 23.535, 'metal', LIN);
  }
  for (let k = 0; k < 11; k++) {
    const z = 7.2 + k * 1.6;
    pano('izq', z, z + 0.045, z < 10 ? 28.2 : 22.2, TT, TX - 0.035, 'metal', LIN);
    if (z > CZ) pano('der', z, z + 0.045, 0, TT, CX + A + 0.035, 'metal', LIN);
  }
  // Opening vents in the mirror skin
  ventana('frente', 23.95, 25.2, 44.25, 45.8, 7, {vidrio: 0x7890a0, marco: 0x71808a});
  ventana('frente', 28.1, 29.4, 42.55, 43.3, 7, {vidrio: 0x5d7080, marco: 0x71808a});
  ventana('frente', 23.95, 25.2, 39.15, 40.7, 7, {vidrio: 0x7890a0, marco: 0x71808a});

  // Projecting curved granite crown, three storeys
  const K0 = 36.5, K1 = 47.4, OF = 0.4, CAP = 0x60616a;
  const cortes = [0, 0.14, 0.5, 0.86, 1];
  for (let b = 0; b < 3; b++) {
    for (let c = 0; c < 4; c++) {
      const t0 = (b + cortes[c]) / 3, t1 = (b + cortes[c + 1]) / 3;
      cuad(P(t0, OF, K0), P(t1, OF, K0), P(t1, OF, K1), P(t0, OF, K1), 'liso', CAP);
      cuad(P(t0, -0.1, K0), P(t1, -0.1, K0), P(t1, OF, K0), P(t0, OF, K0), 'liso', 0x33353a);
      cuad([CX, K1, CZ], P(t0, OF, K1), P(t1, OF, K1), [CX, K1, CZ], 'concreto', TEJADO);
      for (let j = 0; j < 3; j++) {
        const s = 37.7 + j * 3.3, h = s + 2;
        if (c === 1 || c === 2) {
          cuad(P(t0, OF + 0.03, s), P(t1, OF + 0.03, s), P(t1, OF + 0.03, h), P(t0, OF + 0.03, h), 'metal', MARCO);
          const q0 = c === 1 ? t0 + 0.012 : t0 + 0.004;
          const q1 = c === 1 ? t1 - 0.004 : t1 - 0.012;
          cuad(P(q0, OF + 0.06, s + 0.09), P(q1, OF + 0.06, s + 0.09), P(q1, OF + 0.06, h - 0.09), P(q0, OF + 0.06, h - 0.09), 'vidrio', VID);
        }
        cuad(P(t0, OF + 0.02, s - 0.65), P(t1, OF + 0.02, s - 0.65), P(t1, OF + 0.02, s - 0.62), P(t0, OF + 0.02, s - 0.62), 'liso', JUNTA);
      }
    }
  }
  cuad([CX, K0, CZ - B - OF], [CX, K0, CZ - B], [CX, K1, CZ - B], [CX, K1, CZ - B - OF], 'liso', CAP);
  cuad([CX, TT, CZ - B - OF], [CX, TT, CZ], [CX, K1, CZ], [CX, K1, CZ - B - OF], 'liso', CAP);
  caja(CX, CX + A + OF, K0, K1, CZ, 17.5, 'liso', CAP);
  for (let j = 0; j < 3; j++) {
    ventana('der', 14.1, 16.3, 37.7 + j * 3.3, 39.7 + j * 3.3, CX + A + OF, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Tower roof: edge, plant room and floodlight masts
  techo(TX + 0.2, CX, 7.2, 23.3, TT + 0.02, 'concreto', TEJADO);
  caja(TX, CX, TT, TT + 0.3, 7, 7.2, 'metal', 0xa9b7c0);
  caja(TX, TX + 0.2, TT, TT + 0.3, 7.2, 23.5, 'metal', 0xa9b7c0);
  caja(24.5, 29, TT, 48.6, 15, 20.5, 'liso', 0x85898c);
  for (let i = 0; i < 2; i++) {
    const x = 27.2 + i * 3.2, z = i === 0 ? 7.15 : 7.3;
    caja(x - 0.04, x + 0.04, TT, 48.7, z - 0.04, z + 0.04, 'metal', 0x4a4d50);
    caja(x - 0.2, x + 0.2, 48.65, 48.95, z - 0.12, z + 0.12, 'metal', 0x3a3c3f);
  }
}
