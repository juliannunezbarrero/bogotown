export const medidas = { ancho: 27.5, fondo: 37.1, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb9b8b1, CON2 = 0xaeada6, TOR = 0xb4b3ab, JUN = 0x9c9b94;
  const OSC = 0x35322f, PIER = 0x4a3f38, COP = 0x5b5b58, ROOF = 0x8b8a85, BLANCO = 0xe2e4e3;
  const CLARO = 0xc3cbcb, MEDIO = 0x87939a, NEGRO = 0x39444a;

  const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const largo = (p, q) => Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]));
  // move a plan point outward from edge p-q by o
  const fuera = (p, q, r, o) => {
    const L = largo(p, q);
    return [r[0] + (q[1] - p[1]) / L * o, r[1] - (q[0] - p[0]) / L * o];
  };
  const muro = (p, q, y0, y1, m, c) =>
    cuad([p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], [q[0], y0, q[1]], m, c);
  const tapa = (P, y, m, c) => {
    const v = r => [r[0], y, r[1]];
    let i = 1;
    while (i + 2 < P.length) {
      cuad(v(P[0]), v(P[i + 2]), v(P[i + 1]), v(P[i]), m, c);
      i += 2;
    }
    if (i + 1 < P.length) {
      cuad(v(P[0]), v(P[i + 1]), v(lerp(P[i], P[i + 1], 0.5)), v(P[i]), m, c);
    }
  };
  const prisma = (P, y0, y1, m, c) => {
    for (let i = 0; i < P.length; i++) muro(P[i], P[(i + 1) % P.length], y0, y1, m, c);
  };
  // strip lying on an edge, between fractions t0 and t1
  const tira = (p, q, t0, t1, y0, y1, o, m, c) =>
    muro(fuera(p, q, lerp(p, q, t0), o), fuera(p, q, lerp(p, q, t1), o), y0, y1, m, c);
  const remate = (P, y) => {
    for (let i = 0; i < P.length; i++) tira(P[i], P[(i + 1) % P.length], 0, 1, y - 0.1, y, 0.02, 'metal', COP);
  };
  // small box attached to an edge
  const barra = (p, q, t0, t1, y0, y1, o, m, c) => {
    const a = lerp(p, q, t0), b = lerp(p, q, t1);
    const a1 = fuera(p, q, a, o), b1 = fuera(p, q, b, o);
    muro(a1, b1, y0, y1, m, c);
    muro(a, a1, y0, y1, m, c);
    muro(b1, b, y0, y1, m, c);
  };
  // ribbon window: panes in pairs, slim mullion inside, wide brown pier between pairs
  const cinta = (p, q, y0, y1, paso, sal, tono) => {
    const L = largo(p, q), n = Math.max(2, Math.round(L / paso));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      let col = CLARO;
      if (tono === 1) col = i < 5 ? NEGRO : ((i * 7) % 11 === 3 ? NEGRO : ((i * 5) % 7 === 2 ? MEDIO : CLARO));
      if (tono === 2) col = (i * 5) % 7 < 3 ? NEGRO : ((i * 3) % 5 === 1 ? CLARO : MEDIO);
      if (tono === 3) col = (i * 5) % 9 === 4 ? MEDIO : CLARO;
      tira(p, q, t0, t1, y0, y1, 0.03, 'vidrio', col);
      const w = (i % 2 === 0 ? 0.24 : 0.09) / L;
      barra(p, q, t0, Math.min(1, t0 + w), y0, y1, sal, 'liso', i % 2 === 0 ? PIER : OSC);
    }
    tira(p, q, 0, 1, y0, y0 + 0.07, sal, 'metal', OSC);
    tira(p, q, 0, 1, y1 - 0.07, y1, sal, 'metal', OSC);
  };

  // ---------- MAIN WING: stepped front, bent facade, long left side ----------
  const cuerpo = (zf, ins) => [
    [1.65 + 0.0284 * (zf - 0.9) + ins, zf + ins],
    [8, zf + ins],
    [17.4, zf + ins + 2.05],
    [13.25, 26.85],
    [9, 28.55],
    [2.45 + ins, 29.05]
  ];
  const bandas = [
    [3.3, 5.0, 0.95],
    [6.4, 8.2, 1.75],
    [9.5, 11.3, 2.55],
    [12.6, 14.2, 3.35]
  ];
  for (let k = 0; k < 4; k++) {
    const b = bandas[k], P = cuerpo(b[2], 0);
    prisma(P, b[0], b[1], 'concreto', k % 2 ? CON : 0xb5b4ad);
    tapa(P, b[0], 'concreto', CON2);
    if (k < 3) {
      tapa(P, b[1], 'concreto', CON2);
      const s = bandas[k + 1];
      const W = cuerpo(s[2], 0.38);
      prisma(W, b[1], s[0], 'liso', OSC);
      cinta(W[0], W[1], b[1], s[0], 1.1, 0.1, 3);
      cinta(W[1], W[2], b[1], s[0], 1.1, 0.1, k === 2 ? 3 : 2);
      cinta(W[5], W[0], b[1], s[0], 1.1, 0.1, k === 2 ? 1 : 2);
      // brown panel at the front-left corner
      barra(W[0], W[1], 0, 0.07, b[1], s[0], 0.13, 'liso', 0x5a4a40);
    } else {
      tapa(P, 13.7, 'concreto', ROOF);
      remate(P, b[1]);
    }
  }

  // ---------- GROUND FLOOR of main wing ----------
  const G = cuerpo(0.95, 0.9);
  prisma(G, 0, 3.3, 'concreto', 0xb0afa8);
  const g5 = G[5], g0 = G[0];
  // dark clerestory grille under the first slab
  tira(g5, g0, 0.46, 1, 2.8, 3.3, 0.04, 'vidrio', 0x2c3032);
  for (let i = 0; i <= 30; i++) {
    const t = 0.46 + 0.535 * i / 30;
    tira(g5, g0, t, t + 0.004, 2.8, 3.3, 0.07, 'metal', 0x8d8d88);
  }
  tira(G[0], G[1], 0, 1, 2.8, 3.3, 0.04, 'vidrio', 0x2c3032);
  tira(G[1], G[2], 0, 1, 2.8, 3.3, 0.04, 'vidrio', 0x2c3032);
  // ground floor windows
  const vanos = [0.52, 0.63, 0.74, 0.86];
  for (let i = 0; i < vanos.length; i++) {
    barra(g5, g0, vanos[i], vanos[i] + 0.045, 0.9, 2.8, 0.06, 'metal', OSC);
    tira(g5, g0, vanos[i] + 0.003, vanos[i] + 0.042, 0.97, 2.73, 0.08, 'vidrio', NEGRO);
  }
  for (let i = 0; i < 3; i++) {
    ventana('frente', 3.1 + i * 1.6, 4.3 + i * 1.6, 1.0, 2.7, G[0][1], {vidrio: NEGRO, marco: OSC, nx: 2});
    barra(G[1], G[2], 0.12 + i * 0.28, 0.28 + i * 0.28, 1.0, 2.7, 0.05, 'metal', OSC);
    tira(G[1], G[2], 0.13 + i * 0.28, 0.27 + i * 0.28, 1.08, 2.62, 0.07, 'vidrio', NEGRO);
  }
  // glazed entrance next to the back tower
  tira(g5, g0, 0.01, 0.42, 0.1, 2.75, 0.05, 'vidrio', 0x2f383c);
  for (let i = 0; i <= 9; i++) {
    const t = 0.01 + 0.405 * i / 9;
    barra(g5, g0, t, t + 0.004, 0, 2.75, 0.11, 'metal', 0x4a4a48);
  }
  tira(g5, g0, 0.01, 0.42, 2.1, 2.18, 0.09, 'metal', 0x4a4a48);
  // dark entrance canopy
  const c5 = [2.43, 29.05], c0 = [2.05, 15.5];
  const d5 = [3.4, 29.05], d0 = [3.05, 15.5];
  muro(c5, c0, 2.75, 3.65, 'metal', 0x2b2826);
  muro(c0, d0, 2.75, 3.65, 'metal', 0x2b2826);
  cuad([c5[0], 2.75, c5[1]], [c0[0], 2.75, c0[1]], [d0[0], 2.75, d0[1]], [d5[0], 2.75, d5[1]], 'metal', 0x3a3633);
  // entrance step
  caja(2.45, 3.4, 0, 0.12, 16, 28.9, 'concreto', 0x9d9c96);

  // ---------- TOWERS ----------
  const torre = (P, h, caras) => {
    prisma(P, 0, h, 'concreto', TOR);
    tapa(P, h - 0.35, 'concreto', ROOF);
    remate(P, h);
    for (let c = 0; c < caras.length; c++) {
      const p = P[caras[c]], q = P[(caras[c] + 1) % P.length];
      const L = largo(p, q), n = Math.max(2, Math.round(L / 1.15));
      for (let i = 1; i < n; i++) {
        tira(p, q, i / n, i / n + 0.025 / L, 0, h - 0.1, 0.012, 'concreto', JUN);
      }
      for (let y = 3.3; y < h - 1; y += 3.1) tira(p, q, 0, 1, y, y + 0.025, 0.012, 'concreto', JUN);
    }
  };
  // front-right tower
  const T1 = [[17.95, 0.1], [24.4, 1.47], [22.9, 9.47], [16.45, 8.1]];
  torre(T1, 15.2, [0, 1, 3]);
  const ran = [5.4, 8.5, 11.6];
  for (let i = 0; i < 3; i++) {
    const y = ran[i];
    tira(T1[0], T1[1], 0.38, 1, y, y + 0.5, 0.03, 'vidrio', 0x30383c);
    tira(T1[1], T1[2], 0, 0.16, y, y + 0.5, 0.03, 'vidrio', 0x30383c);
    barra(T1[0], T1[1], 0.38, 1, y - 0.1, y, 0.07, 'concreto', 0xc4c3bc);
    tira(T1[0], T1[1], 0.38, 1, y + 0.46, y + 0.52, 0.05, 'metal', OSC);
    for (let j = 0; j <= 4; j++) {
      const t = 0.38 + 0.61 * j / 4;
      tira(T1[0], T1[1], t, t + 0.01, y, y + 0.5, 0.05, 'metal', OSC);
    }
  }
  // back-left tower beside the entrance
  const T2 = [[0.08, 29.36], [9, 28.62], [9.15, 34.85], [0.15, 36.0]];
  torre(T2, 15.2, [0, 2, 3]);
  tira(T2[3], T2[0], 0.02, 0.98, 2.75, 3.1, 0.03, 'vidrio', 0x2c3032);
  for (let i = 0; i < 3; i++) {
    tira(T2[2], T2[3], 0.35, 0.65, ran[i], ran[i] + 0.6, 0.03, 'vidrio', 0x30383c);
  }

  // ---------- REAR VOLUMES ----------
  const volumen = (P, h, caras, niveles) => {
    prisma(P, 0, h, 'concreto', CON);
    tapa(P, h - 0.4, 'concreto', ROOF);
    remate(P, h);
    for (let c = 0; c < caras.length; c++) {
      const p = P[caras[c]], q = P[(caras[c] + 1) % P.length];
      const a = lerp(p, q, 0.05), b = lerp(p, q, 0.95);
      for (let k = 0; k < niveles.length; k++) {
        cinta(a, b, niveles[k][0], niveles[k][1], 1.25, 0.07, 2);
      }
    }
  };
  const N4 = [[1.1, 2.6], [5.0, 6.4], [8.2, 9.5], [11.3, 12.6]];
  const N3 = [[1.1, 2.6], [5.0, 6.4], [8.2, 9.5]];
  // link behind the front tower
  volumen([[16.4, 8.0], [22.9, 9.4], [21.7, 15.8], [15.2, 14.4]], 14.2, [1], N4);
  // right rear block, one storey lower
  volumen([[15.2, 14.4], [21.7, 15.9], [27.35, 17.3], [24.65, 29.6], [13.4, 26.85]], 11.3, [1, 2, 3], N3);
  // rear end of the long wing
  volumen([[9, 28.5], [13.2, 26.9], [12.45, 37.0], [9.1, 34.8]], 14.2, [1, 2], N4);

  // ---------- ROOF ----------
  caja(7.6, 13, 13.6, 15.75, 9.5, 26, 'liso', BLANCO);
  caja(7.5, 13.1, 15.75, 15.83, 9.4, 26.1, 'metal', 0xb9bcbc);
  caja(4.2, 5.8, 13.6, 14.5, 19, 21, 'metal', 0x9a9c9b);
  // curved camera post at the front-left corner
  caja(2.2, 2.27, 13.6, 15.7, 3.8, 3.87, 'metal', 0x4a4c4d);
  caja(2.2, 2.27, 15.63, 15.7, 3.2, 3.87, 'metal', 0x4a4c4d);
  caja(2.14, 2.33, 15.4, 15.65, 3.1, 3.3, 'metal', 0x2d2f30);
  // camera arm on the front tower
  caja(18.3, 18.36, 14.8, 15.9, 2.2, 2.26, 'metal', 0x4a4c4d);
  caja(17.7, 18.36, 15.84, 15.9, 2.2, 2.26, 'metal', 0x4a4c4d);
}
