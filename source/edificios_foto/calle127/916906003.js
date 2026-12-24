export const medidas = { ancho: 31.2, fondo: 22.9, alto: 33.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xab6e53, L2 = 0x965b45, SOF = 0x7d4c3a, CON = 0xa89f8c, BANDA = 0x9c9686;
  const MARCO = 0x2e2723, OSC = 0x35322f, CLARO = 0x9fb0b8, MEDIO = 0x6f7f88, VOSC = 0x465159;
  const N = 9, P = 3.0, B0 = 3.3, TOP = 30.3, ZC = 0.4;
  const Y = j => B0 + P * j;
  const vid = (j, k) => {
    const t = (j * 3 + k * 2) % 5;
    return t === 0 ? CLARO : (t < 3 ? MEDIO : VOSC);
  };
  const sofito = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- Solid core ----------
  caja(1, 31, 0, 2.7, ZC, 22.6, 'ladrillo', L);
  caja(0.4, 31, 2.7, TOP, 2, 22.6, 'ladrillo', L);
  caja(0, 6, 2.7, TOP, ZC, 7.5, 'ladrillo', L);
  caja(5.9, 23.9, 2.7, TOP, ZC, 2.1, 'ladrillo', L);
  caja(28.1, 31, 2.7, TOP, ZC, 2.1, 'ladrillo', L);
  caja(23.9, 28.1, 2.7, Y(1) + 0.7, ZC, 2.1, 'ladrillo', L);
  caja(23.9, 28.1, Y(2) - 0.2, Y(2) + 0.7, ZC, 2.1, 'ladrillo', L);
  caja(23.9, 28.1, Y(3) - 0.2, Y(3) + 0.7, ZC, 2.1, 'ladrillo', L);
  caja(23.9, 28.1, Y(4) - 0.2, TOP, ZC, 2.1, 'ladrillo', L);
  // underside of the overhang over the ground floor
  sofito(0, 1, 0, 7.5, 2.7, SOF);
  sofito(0.4, 1, 7.5, 22.6, 2.7, SOF);

  // ---------- Facade layer with real openings ----------
  // each opening: [a, b, y0, y1]
  const muro = (x0, x1, yb, yt, zf, huecos) => {
    let y = yb;
    for (const [a, b, c, d] of huecos) {
      if (c > y) caja(x0, x1, y, c, zf, ZC, 'ladrillo', L);
      caja(x0, a, c, d, zf, ZC, 'ladrillo', L);
      caja(b, x1, c, d, zf, ZC, 'ladrillo', L);
      sofito(a, b, zf, ZC, d, SOF);
      y = d;
    }
    if (yt > y) caja(x0, x1, y, yt, zf, ZC, 'ladrillo', L);
  };
  // window with a narrow opening leaf: lado -1 left, 1 right, 2 both
  const vano = (h, lado, color) => {
    const [a, b, c, d] = h, w = 0.45;
    let i = a, f = b;
    if (lado === -1 || lado === 2) { ventana('frente', a, a + w, c, d, ZC, {vidrio: VOSC, marco: MARCO}); i = a + w; }
    if (lado === 1 || lado === 2) { ventana('frente', b - w, b, c, d, ZC, {vidrio: VOSC, marco: MARCO}); f = b - w; }
    ventana('frente', i, f, c, d, ZC, {vidrio: color, marco: MARCO});
  };

  const hA = [], hB = [], hC = [], hD = [], hE = [], hF = [];
  for (let j = 0; j < N; j++) {
    const s = Y(j) + 0.95, t = Y(j) + 2.8;
    const alterna = j === 0 || j === 2;
    hA.push([6.6, 9.6, s, t]);
    hB.push([10.95, 13.15, alterna ? s : Y(j) + 1.7, t]);
    hC.push([14.7, 17.35, s, t]);
    hD.push([alterna ? 19.6 : 18.55, 22.4, s, t]);
    if (j >= 4) hE.push([23.85, 26.25, j === 8 ? Y(j) + 0.3 : s, t]);
    if (j >= 5) hF.push([27.3, 29.4, Y(j) + 1.2, t]);
  }
  muro(0, 10.7, 3.3, TOP, 0, hA);
  muro(10.7, 13.4, 2.7, TOP, 0.2, hB);
  muro(13.4, 18, 2.7, TOP, 0, hC);
  muro(18, 23.2, 2.7, TOP, 0, hD);
  muro(23.2, 26.9, Y(4) - 0.2, TOP, 0.2, hE);
  muro(26.9, 30.2, Y(4) - 0.2, TOP, 0.2, hF);
  sofito(10.7, 13.4, 0.2, ZC, 2.7, SOF);
  sofito(13.4, 23.2, 0, ZC, 2.7, SOF);
  sofito(23.2, 30.2, 0.2, ZC, 2.7, SOF);

  for (let j = 0; j < N; j++) {
    vano(hA[j], j === 1 ? 2 : -1, j < 4 ? CLARO : vid(j, 0));
    vano(hB[j], 1, j === 2 ? CLARO : vid(j, 1));
    vano(hC[j], 1, j === 0 || j === 2 || j === 6 ? CLARO : vid(j, 2));
    vano(hD[j], j === 0 || j === 2 ? 1 : 2, j < 3 || j === 6 ? CLARO : vid(j, 3));
    // darker brick panel linking the two living-room windows
    pano('frente', 17.35, hD[j][0], hD[j][2], hD[j][3], -0.012, 'ladrillo', L2);
  }
  hE.forEach((h, i) => ventana('frente', h[0], h[1], h[2], h[3], ZC, {vidrio: i === 1 ? MEDIO : VOSC, marco: MARCO, nx: 2}));
  hF.forEach((h, i) => ventana('frente', h[0], h[1], h[2], h[3], ZC, {vidrio: i === 0 ? VOSC : CLARO, marco: MARCO, nx: 2}));

  // ---------- Balcony stack, lower right ----------
  const hG = [[23.9, 28.1, Y(0) + 0.8, Y(0) + 2.8]];
  for (let j = 1; j < 4; j++) hG.push([23.9, 28.1, Y(j) + 0.7, Y(j) + 2.8]);
  muro(23.2, 30.2, 2.7, Y(4) - 0.2, 0.2, hG);
  ventana('frente', 23.9, 28.1, Y(0) + 0.8, Y(0) + 2.8, ZC, {vidrio: MEDIO, marco: MARCO, nx: 4});
  baranda('frente', 23.95, 28.05, Y(0) + 0.8, 0.27, {alto: 0.7, color: OSC, cada: 0.2});
  for (let j = 1; j < 4; j++) {
    caja(23.9, 28.1, Y(j) - 0.2, Y(j) + 0.7, 0.08, 0.3, 'concreto', BANDA);
    sofito(23.9, 28.1, 0.08, 0.2, Y(j) - 0.2, 0x77705f);
    sofito(23.9, 28.1, ZC, 2, Y(j) + 2.8, 0x5d3527);
    ventana('frente', 24, 28, Y(j) + 0.7, Y(j) + 2.65, 2, {vidrio: j === 2 ? MEDIO : CLARO, marco: MARCO, nx: 4});
    baranda('frente', 23.95, 28.05, Y(j) + 0.7, 0.2, {alto: 0.85, color: OSC, cada: 0.16});
  }

  // ---------- Projecting top-floor balcony ----------
  caja(23.35, 27, Y(8) - 0.25, Y(8) + 0.7, -0.95, 0.2, 'ladrillo', L);
  sofito(23.35, 27, -0.95, 0.2, Y(8) - 0.25, SOF);
  baranda('frente', 23.4, 26.95, Y(8) + 0.7, -0.88, {alto: 0.5, color: OSC, cada: 0.2});
  baranda('izq', -0.88, 0.15, Y(8) + 0.7, 23.42, {alto: 0.5, color: OSC, cada: 0.2});
  baranda('der', -0.88, 0.15, Y(8) + 0.7, 26.93, {alto: 0.5, color: OSC, cada: 0.2});

  // ---------- Concrete pilaster at the right edge ----------
  caja(30.2, 31.2, 0, 32.4, -0.15, 1.3, 'concreto', 0xb09c78);
  inclinado(30.2, 31.2, 32.4, -0.15, 33, 1.3, 'concreto', 0xb09c78);
  pano('fondo', 30.2, 31.2, 32.4, 33, 1.3, 'concreto', 0xb09c78);
  for (const x of [30.2, 31.2])
    cuad([x, 32.4, -0.15], [x, 32.4, 1.3], [x, 33, 1.3], [x, 32.4, -0.15], 'concreto', 0xb09c78);

  // ---------- Ground floor ----------
  const arcos = [[2.3, 5.35], [6.7, 9.7]];
  const curva = (a, b, x) => { const u = (2 * x - a - b) / (b - a); return 2.7 + 0.5 * (1 - u * u); };
  for (const [x0, x1] of [[0, 2.3], [5.35, 6.7], [9.7, 10.7]]) {
    caja(x0, x1, 2.7, 3.3, 0, ZC, 'ladrillo', L);
    sofito(x0, x1, 0, ZC, 2.7, SOF);
  }
  for (const [a, b] of arcos) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const u = a + (b - a) * i / n, v = a + (b - a) * (i + 1) / n;
      const yu = curva(a, b, u), yv = curva(a, b, v);
      cuad([u, yu, 0], [v, yv, 0], [v, 3.3, 0], [u, 3.3, 0], 'ladrillo', L);
      cuad([u, yu, 0], [v, yv, 0], [v, yv, ZC], [u, yu, ZC], 'liso', SOF);
      cuad([u, yu, -0.015], [v, yv, -0.015], [v, yv + 0.14, -0.015], [u, yu + 0.14, -0.015], 'ladrillo', L2);
      cuad([u, 2.2, 0.38], [v, 2.2, 0.38], [v, yv, 0.38], [u, yu, 0.38], 'vidrio', 0x22282b);
    }
    pano('frente', a, b, 0, 2.2, 0.37, 'metal', 0x82929a);
    for (let k = 1; k < 9; k++) caja(a, b, k * 0.24, k * 0.24 + 0.04, 0.33, 0.38, 'metal', 0x65747b);
  }
  // pale stone impost blocks on the piers
  for (const [x0, x1] of [[1, 2.3], [5.35, 6.7], [9.7, 11.05]])
    caja(x0, x1, 2.3, 2.68, 0.3, ZC, 'concreto', 0xc4bfb4);
  // garage shutter
  caja(11.05, 14.75, 0, 2.6, 0.33, ZC, 'metal', 0x4b4a47);
  pano('frente', 11.15, 14.65, 0, 2.3, 0.31, 'metal', 0x84949b);
  for (let k = 1; k < 9; k++) caja(11.15, 14.65, k * 0.25, k * 0.25 + 0.04, 0.28, 0.34, 'metal', 0x65747b);
  // small barred openings
  for (const [a, b] of [[16.95, 17.6], [24.6, 25.1], [26.4, 26.95], [28.2, 28.75]]) {
    ventana('frente', a, b, 1.85, 2.6, ZC, {vidrio: 0x2a2f32, marco: OSC, nx: 3});
  }

  // ---------- Left side ----------
  for (let j = 0; j < N; j++) {
    const s = Y(j) + 0.95, t = Y(j) + 2.7;
    ventana('izq', 8.6, 9.9, s, t, 0.4, {vidrio: vid(j, 1), marco: MARCO});
    ventana('izq', 11.6, 13.7, s, t, 0.4, {vidrio: vid(j, 2), marco: MARCO, nx: 2});
    ventana('izq', 15.4, 17.3, s, t, 0.4, {vidrio: vid(j, 3), marco: MARCO, nx: 2});
    ventana('izq', 18.8, 21.9, s, t, 0.4, {vidrio: vid(j, 4), marco: MARCO, nx: 3});
  }
  caja(0.1, 0.4, 2.7, TOP, 14.3, 14.8, 'ladrillo', L);
  for (let k = 0; k < 4; k++) ventana('izq', 4 + k * 4.5, 5.6 + k * 4.5, 1.5, 2.4, 1, {vidrio: VOSC, marco: MARCO, nx: 2});

  // ---------- Back ----------
  const cols = [[2, 4.8], [6.4, 8.2], [10, 12.8], [14.6, 16.4], [18.2, 21], [22.8, 24.6], [26.2, 29]];
  for (let j = 0; j < N; j++) cols.forEach(([a, b], k) => {
    const chica = k % 2 === 1;
    ventana('fondo', a, b, Y(j) + (chica ? 1.6 : 0.95), Y(j) + 2.7, 22.6, {vidrio: vid(j, k), marco: MARCO, nx: chica ? 1 : 2});
  });
  for (const x of [9.1, 17.3, 25.4]) caja(x - 0.25, x + 0.25, 0, TOP, 22.6, 22.8, 'ladrillo', L2);
  ventana('fondo', 14.3, 16.7, 0, 2.4, 22.6, {vidrio: VOSC, marco: MARCO, nx: 2});

  // ---------- Right side: party wall with a few service windows ----------
  for (let j = 0; j < N; j++) {
    ventana('der', 6, 7.1, Y(j) + 1.3, Y(j) + 2.6, 31, {vidrio: VOSC, marco: MARCO});
    if (j > 4) ventana('der', 14, 16.4, Y(j) + 0.95, Y(j) + 2.7, 31, {vidrio: vid(j, 2), marco: MARCO, nx: 2});
  }

  // ---------- Roof ----------
  techo(0.5, 30.9, 1, 22.4, TOP + 0.02, 'concreto', 0x86817a);
  // sloped brick crest over the blank left bay
  const xa = 0, xb = 6.5, ya = TOP, yb = 33.2, zb = 7.5;
  for (const z of [0, zb]) cuad([xa, ya, z], [xb, ya, z], [xb, yb, z], [xa, ya, z], 'ladrillo', L);
  cuad([xa, ya + 0.02, 0], [xb, yb, 0], [xb, yb, zb], [xa, ya + 0.02, zb], 'ladrillo', L2);
  pano('der', 0, zb, ya, yb, xb, 'ladrillo', L);
  cuad([xa, ya, -0.03], [xb, yb - 0.02, -0.03], [xb, yb + 0.12, -0.03], [xa, ya + 0.14, -0.03], 'metal', OSC);
  cuad([xa, ya + 0.14, -0.03], [xb, yb + 0.12, -0.03], [xb, yb + 0.12, 0.2], [xa, ya + 0.14, 0.2], 'metal', OSC);
  // front parapets
  caja(6.5, 10.7, TOP, 31.2, 0, 0.35, 'ladrillo', L);
  caja(10.7, 13.4, TOP, 31.2, 0.2, 0.5, 'ladrillo', L);
  caja(6.5, 13.4, 31.2, 31.28, 0, 0.5, 'concreto', 0x6f6a62);
  // projecting dark concrete eave over the paired windows
  caja(13.3, 23.2, TOP, 30.85, -0.7, 2.2, 'concreto', 0x6e6a61);
  sofito(13.3, 23.2, -0.7, 0, TOP, 0x504c46);
  // greenish-grey band over the top balcony, brick over the last bay
  caja(23.2, 26.9, TOP, 31, 0.2, 0.5, 'concreto', 0x7d8179);
  caja(26.9, 30.2, TOP, 31.2, 0.2, 0.5, 'ladrillo', L);
  // side and back parapets
  caja(0.4, 0.7, TOP, 31, 7.5, 22.6, 'ladrillo', L);
  caja(0.05, 1.2, 31, 31.25, 14.8, 22.7, 'concreto', 0x5f5b54);
  sofito(0.05, 0.4, 14.8, 22.7, 31, 0x4a4641);
  caja(0.7, 30.7, TOP, 31, 22.3, 22.6, 'ladrillo', L);
  caja(30.7, 31, TOP, 31, 1.3, 22.6, 'ladrillo', L);
  // chimneys
  const chimenea = (x0, x1, z0, z1, h) => {
    caja(x0, x1, TOP, h, z0, z1, 'ladrillo', L);
    caja(x0 - 0.12, x1 + 0.12, h, h + 0.25, z0 - 0.12, z1 + 0.12, 'metal', 0x3a3532);
  };
  chimenea(21.4, 22.8, 2.4, 4, 33.55);
  chimenea(8.2, 10.2, 5, 6.6, 32.9);
  chimenea(2.2, 3.8, 12.5, 14.1, 32.8);
  // lift and machine room
  caja(12.5, 20, TOP, 32.8, 10, 15.5, 'ladrillo', L);
  caja(12.3, 20.2, 32.8, 33, 9.8, 15.7, 'concreto', 0x77726a);
  ventana('frente', 14, 15.6, 31.2, 32.3, 10, {vidrio: VOSC, marco: MARCO, nx: 2});
}
