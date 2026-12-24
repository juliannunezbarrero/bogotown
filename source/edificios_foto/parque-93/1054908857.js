// The lot itself is a walled site: this combines its street wall (gates, murals, billboard)
// with the grey stone five-storey block seen between the marks, set back inside the lot.
export const medidas = { ancho: 19.1, fondo: 29.8, alto: 23 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x9c9486, BANDA = 0xb0a99b, OSC = 0x77716a, MURO = 0x77705f, NEGRO = 0x1f2023;
  const VERDE = 0x7fa39c, VOSC = 0x2b3338, MARCO = 0xc3c3bb, METAL = 0x70766f;
  const X0 = 0.1, X1 = 19.0, ZF = 5.5, ZM = 14.7, BX0 = 4.0, BX1 = 15.0, ZB = 29.7;
  const H = 2.9, N = 5, YT = N * H + 0.1, YP = YT + 0.55;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YT, ZF, ZM, 'ladrillo', PIEDRA);
  caja(BX0, BX1, 0, YT, ZM, ZB, 'ladrillo', PIEDRA);
  techo(X0, X1, ZF, ZM, YT + 0.01, 'concreto', 0x7d7a73);
  techo(BX0, BX1, ZM, ZB, YT + 0.01, 'concreto', 0x7d7a73);

  // parapets
  caja(X0, X1, YT, YP, ZF, ZF + 0.25, 'concreto', BANDA);
  caja(X0, X0 + 0.25, YT, YP, ZF + 0.25, ZM, 'concreto', BANDA);
  caja(X1 - 0.25, X1, YT, YP, ZF + 0.25, ZM, 'concreto', BANDA);
  caja(X0 + 0.25, BX0, YT, YP, ZM - 0.25, ZM, 'concreto', BANDA);
  caja(BX1, X1 - 0.25, YT, YP, ZM - 0.25, ZM, 'concreto', BANDA);
  caja(BX0, BX0 + 0.25, YT, YP, ZM, ZB, 'concreto', BANDA);
  caja(BX1 - 0.25, BX1, YT, YP, ZM, ZB, 'concreto', BANDA);
  caja(BX0 + 0.25, BX1 - 0.25, YT, YP, ZB - 0.25, ZB, 'concreto', BANDA);

  // ---------- window rhythm ----------
  const W = 1.32, G = 0.25, GG = 0.7;
  function fachada(cara, inicio, grupos, p, desde){
    for (let f = desde; f < N; f++) {
      const y = f * H;
      let a = inicio, k = 0;
      for (let g = 0; g < grupos.length; g++) {
        const ancho = grupos[g] * W + (grupos[g] - 1) * G;
        // pale sill and lintel shared by each group of windows
        pano(cara, a - 0.1, a + ancho + 0.1, y + 0.68, y + 0.84, cara === 'frente' ? p - 0.02 : p + 0.02, 'concreto', BANDA);
        pano(cara, a - 0.1, a + ancho + 0.1, y + 2.42, y + 2.56, cara === 'frente' ? p - 0.02 : p + 0.02, 'concreto', BANDA);
        for (let i = 0; i < grupos[g]; i++) {
          const claro = f === N - 1 || (g === grupos.length - 1 && (k + f) % 4 !== 0);
          ventana(cara, a, a + W, y + 0.84, y + 2.42, p, {
            vidrio: claro ? VERDE : VOSC, marco: MARCO, grosor: 0.06, saliente: 0.06
          });
          a += W + G;
          k++;
        }
        a += GG - G;
      }
    }
  }
  fachada('frente', X0 + 0.49, [2, 4, 5], ZF, 0);
  fachada('der', ZF + 0.55, [2, 3], X1, 0);
  fachada('der', ZM + 0.32, [4, 5], BX1, 0);
  fachada('fondo', BX0 + 0.65, [2, 4], ZB, 0);

  // projecting stone piers between groups, ending in the blocks above the parapet
  const j1 = X0 + 0.49 + 2 * W + G + GG / 2;
  const j2 = j1 + GG + 4 * W + 3 * G;
  [j1, j2].forEach(function(x){
    caja(x - 0.17, x + 0.17, 0, YT, ZF - 0.12, ZF, 'ladrillo', PIEDRA);
    caja(x - 0.55, x + 0.55, YT - 0.25, YP + 0.65, ZF - 0.22, ZF + 0.9, 'concreto', OSC);
  });

  // left party wall: almost blank, small high windows
  [[7.2, 8.0], [8.2, 9.0]].forEach(function(v){
    ventana('izq', v[0], v[1], 12.8, 13.6, X0, {vidrio: 0x59666a, marco: OSC, nx: 2});
  });
  for (let f = 1; f < N; f++) {
    pano('izq', ZF, ZM, f * H - 0.08, f * H + 0.08, X0 - 0.02, 'concreto', BANDA);
    ventana('izq', 18, 19.2, f * H + 1, f * H + 2.3, BX0, {vidrio: VOSC, marco: MARCO});
    ventana('izq', 24, 25.2, f * H + 1, f * H + 2.3, BX0, {vidrio: VOSC, marco: MARCO});
  }

  // ---------- roof: low attic with sloping metal sides ----------
  const RY = 16.3;
  caja(2.6, 16.5, YT, RY, 7.6, 12.8, 'concreto', OSC);
  const b = [[1.2, YT, 6.4], [17.9, YT, 6.4], [17.9, YT, 14], [1.2, YT, 14]];
  const t = [[2.6, RY, 7.6], [16.5, RY, 7.6], [16.5, RY, 12.8], [2.6, RY, 12.8]];
  for (let i = 0; i < 4; i++) {
    const n = (i + 1) % 4;
    cuad(b[i], b[n], t[n], t[i], 'metal', METAL);
  }
  techo(2.6, 16.5, 7.6, 12.8, RY + 0.01, 'metal', 0x7c827b);
  for (let x = 3.5; x < 16.5; x += 1.6) {
    caja(x, x + 0.06, RY, RY + 0.06, 7.6, 12.8, 'metal', 0x595f5a);
  }
  caja(6.5, 11.5, YT, YT + 1.5, 18, 23, 'concreto', OSC);
  baranda('frente', 11.5, 16.3, RY, 7.8, {alto: 0.8, color: 0x777b7c, cada: 0.8});

  // telecom lattice mast
  const ax = 6.4, az = 9.4, r = 0.28, AC = 0x9ca1a3;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function(s){
    caja(ax + s[0] * r - 0.035, ax + s[0] * r + 0.035, RY, 21.8, az + s[1] * r - 0.035, az + s[1] * r + 0.035, 'metal', AC);
  });
  for (let i = 0; i < 8; i++) {
    const y = RY + 0.1 + i * 0.67;
    caja(ax - r, ax + r, y, y + 0.05, az - r, az + r, 'metal', AC);
    const s = i % 2 ? 1 : -1;
    [-r, r].forEach(function(d){
      cuad([ax - s * r, y, az + d], [ax - s * r, y + 0.06, az + d], [ax + s * r, y + 0.73, az + d], [ax + s * r, y + 0.67, az + d], 'metal', AC);
      cuad([ax + d, y, az - s * r], [ax + d, y + 0.06, az - s * r], [ax + d, y + 0.73, az + s * r], [ax + d, y + 0.67, az + s * r], 'metal', AC);
    });
  }
  caja(ax - 0.8, ax + 0.8, 20.9, 21, az - 0.05, az + 0.05, 'metal', AC);
  caja(ax - 0.05, ax + 0.05, 20.9, 21, az - 0.8, az + 0.8, 'metal', AC);
  [[-0.8, 0], [0.8, 0], [0, -0.8], [0, 0.8]].forEach(function(d){
    caja(ax + d[0] - 0.13, ax + d[0] + 0.13, 20.3, 22.1, az + d[1] - 0.09, az + d[1] + 0.09, 'liso', 0xd4d7d7);
  });
  caja(ax - 0.03, ax + 0.03, 20.9, 23, az - 0.03, az + 0.03, 'metal', AC);

  // ---------- forecourt base and street enclosure ----------
  caja(X0, X1, 0, 0.12, 0.72, ZF, 'concreto', 0x77736b);
  const HM = 3.4, Z0 = 0.62, Z1 = 0.72, Z2 = 0.95;

  function porton(a, c){
    caja(a, c, 0, 3.2, 0.74, 0.86, 'metal', NEGRO);
    for (let i = 1; i < 4; i++) {
      const x = a + (c - a) * i / 4;
      caja(x - 0.02, x + 0.02, 0.1, 3.15, 0.71, 0.74, 'metal', 0x2c2d30);
    }
    caja(a, c, 3.1, 3.22, 0.69, 0.9, 'metal', 0x18191b);
    pano('frente', c - 0.75, c - 0.1, 2.25, 2.29, 0.7, 'liso', 0x76503d);
    pano('frente', c - 0.9, c - 0.2, 1.75, 1.8, 0.7, 'liso', 0x76503d);
  }
  porton(X0, 4.0);
  porton(14.2, 18.2);
  aviso('frente', 1.0, 1.4, 2.1, 2.45, 0.69, '590', {fondo: 0xe4e4e0, tinta: 0x222222});

  // rendered wall with two recessed mural niches
  caja(4.0, 14.2, 0, HM, Z1, Z2, 'concreto', MURO);
  caja(4.0, 14.2, 0, 0.8, Z0, Z1, 'concreto', MURO);
  caja(4.0, 14.2, 2.35, HM, Z0, Z1, 'concreto', MURO);
  [[4.0, 5.2], [8.9, 10.0], [13.7, 14.2]].forEach(function(v){
    caja(v[0], v[1], 0.8, 2.35, Z0, Z1, 'concreto', MURO);
  });
  caja(4.0, 4.5, 0, HM + 0.03, 0.55, Z0, 'concreto', 0x827b69);
  caja(18.2, X1, 0, HM + 0.1, Z0, 1.3, 'concreto', MURO);

  // small painted shapes (diamond figures) for the murals
  function rombo(x, y, w, h, z, col){
    cuad([x - w, y, z], [x, y - h, z], [x + w, y, z], [x, y + h, z], 'liso', col);
  }
  function mural(a, fondo, bajo, figs){
    caja(a, a + 3.4, 0.92, 2.22, 0.66, Z1, 'liso', fondo);
    pano('frente', a, a + 3.4, 0.92, 1.3, 0.65, 'liso', bajo);
    figs.forEach(function(q, i){
      rombo(a + q[0], q[1], q[2], q[3], 0.645 - i * 0.001, q[4]);
    });
  }
  mural(5.35, 0x3f97cf, 0x78b9dc, [
    [0.4, 1.25, 0.32, 0.26, 0x4b4fa0], [0.25, 1.05, 0.22, 0.12, 0xc9516b],
    [1.6, 1.12, 0.55, 0.16, 0x2466ac], [1.6, 1.52, 0.5, 0.08, 0xa8d8e6],
    [1.15, 1.6, 0.24, 0.42, 0x293f96], [1.12, 2.0, 0.1, 0.12, 0xd87936],
    [2.2, 1.55, 0.2, 0.42, 0xd85b91], [1.95, 2.0, 0.1, 0.12, 0x26243c],
    [2.1, 1.13, 0.22, 0.18, 0xf0f0e8], [2.8, 1.45, 0.22, 0.48, 0x7dc142],
    [2.75, 1.96, 0.11, 0.18, 0x2b2147], [0.85, 2.02, 0.16, 0.09, 0xf0d13c],
    [0.7, 1.75, 0.16, 0.09, 0xf0d13c], [0.45, 2.1, 0.25, 0.05, 0xe58ba0],
    [3.1, 1.08, 0.24, 0.12, 0xd65878]
  ]);
  mural(10.15, 0xb865b5, 0xd05a92, [
    [0.75, 1.5, 0.22, 0.5, 0xe9e5e5], [0.75, 1.5, 0.13, 0.4, 0x4e9a4a],
    [1.25, 1.65, 0.34, 0.38, 0xd24c2e], [1.6, 1.3, 0.5, 0.12, 0xd9472e],
    [1.2, 2.0, 0.22, 0.15, 0x994022], [2.05, 1.85, 0.4, 0.12, 0x6d8fc4],
    [2.75, 1.8, 0.35, 0.3, 0x71409a], [2.3, 1.15, 0.15, 0.2, 0x378a69],
    [0.3, 1.2, 0.12, 0.2, 0x378a69], [3.0, 1.1, 0.3, 0.1, 0x6b56aa]
  ]);

  // notices on the wall
  aviso('frente', 6.3, 7.15, 2.45, 3.2, 0.6, 'USO OBLIGATORIO DE EPP', {fondo: 0xe8e9ec, tinta: 0x253066});
  aviso('frente', 7.3, 8.75, 2.4, 3.35, 0.6, 'Arq. MAURO BAQUERO CASTRO', {fondo: 0xe6e5ea, tinta: 0x333333});

  // Itaú billboard
  const NAR = 0xb9492f, bx = 9.7, bw = 3.8;
  caja(bx, bx + bw, 3.6, 8.6, 0.96, 1.08, 'liso', NAR);
  [bx + 0.4, bx + bw - 0.5].forEach(function(x){
    caja(x, x + 0.12, 0, 8.4, 1.08, 1.22, 'metal', 0x55585a);
    cuad([x, 0.12, 3], [x + 0.1, 0.12, 3], [x + 0.1, 6, 1.2], [x, 6, 1.2], 'metal', 0x55585a);
  });
  caja(bx, bx + bw, 3.4, 3.6, 0.8, 1.22, 'metal', 0x8c8d89);
  aviso('frente', bx + 0.4, bx + 3.4, 7.7, 8.2, 0.94, 'Proyecto financiado por:', {fondo: NAR, tinta: 0xf5ece5});
  caja(bx + 1.2, bx + 2.6, 6.3, 7.5, 0.93, 0.96, 'liso', 0x2c3e8f);
  aviso('frente', bx + 1.25, bx + 2.55, 6.4, 7.2, 0.915, 'Itaú', {fondo: 0x2c3e8f, tinta: 0xf0e23a});
  pano('frente', bx + 0.25, bx + 3.55, 5.95, 5.99, 0.94, 'liso', 0xe6b8a4);
  pano('frente', bx + 0.25, bx + 0.29, 5.99, 8.55, 0.94, 'liso', 0xe6b8a4);
  pano('frente', bx + 3.51, bx + 3.55, 5.99, 8.55, 0.94, 'liso', 0xe6b8a4);
  aviso('frente', bx + 0.3, bx + 3.5, 5.2, 5.7, 0.94, 'Pásate al banco que', {fondo: NAR, tinta: 0xf5ece5});
  aviso('frente', bx + 0.5, bx + 3.3, 4.7, 5.2, 0.94, 'sí quieres usar.', {fondo: NAR, tinta: 0xf0e23a});
  aviso('frente', bx + 0.6, bx + 3.4, 3.9, 4.3, 0.94, 'Entra a voyconitau.co', {fondo: NAR, tinta: 0xf0e23a});

  // side enclosure: brick wall at left, stone base and green site mesh at right
  caja(X0, X0 + 0.2, 0, 3.1, 0.86, ZF, 'ladrillo', 0xa7674b);
  caja(X1 - 0.25, X1, 0, 0.75, 1.3, ZF, 'ladrillo', 0x9b907b);
  const nz = 7;
  for (let i = 0; i < nz; i++) {
    const za = 1.3 + (ZF - 1.3) * i / nz, zb = 1.3 + (ZF - 1.3) * (i + 1) / nz;
    const xa = i % 2 ? X1 - 0.03 : X1 - 0.15, xb = i % 2 ? X1 - 0.15 : X1 - 0.03;
    const ya = 2.9 - 0.12 * (i % 3), yb = 2.9 - 0.12 * ((i + 1) % 3);
    cuad([xa, 0.7, za], [xb, 0.7, zb], [xb, yb, zb], [xa, ya, za], 'liso', i % 2 ? 0x1f7a5c : 0x26886a);
    caja(X1 - 0.24, X1 - 0.17, 0.7, 2.6, za, za + 0.07, 'metal', 0x5c5348);
  }
}
