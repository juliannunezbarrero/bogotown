export const medidas = { ancho: 78.5, fondo: 31.9, alto: 18 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Row levels: ground, partial first floor, then storeys of tall + tall + short panes
  const Y = [3.2, 4.5, 5.4, 6.85, 8.25, 9.15, 10.6, 12.0, 12.9, 14.35, 15.75, 16.65];
  const YG = [0, 2.5, 3.2];
  const H = 16.65, HV = 12.9;
  const AZUL = [0x3f7f92, 0x4a8a9c, 0x37748a, 0x437f95, 0x3b7a8c];
  const VERDE = [0x3f7358, 0x4a7f63, 0x386a50, 0x43785a, 0x4d8067];
  const OSC = [0x1b2b32, 0x21343b, 0x182429, 0x24383d, 0x1d2f35];
  const MA = 0xa9b6ba, MV = 0x9db3a3, MO = 0x7d888a;
  const NEGRO = 0x1c2c34;

  // Oblique frame: walking P to Q leaves the outside at offset > 0
  function eje(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const pt = (s, y, o) => [P[0] + ux * s + uz * o, y, P[1] + uz * s - ux * o];
    return { L, pt };
  }
  function placa(e, s0, s1, y0, y1, o, mat, col){
    cuad(e.pt(s0, y0, o), e.pt(s1, y0, o), e.pt(s1, y1, o), e.pt(s0, y1, o), mat, col);
  }
  function muro(P, Q, n, ys, pal, marco, opt){
    const e = eje(P, Q), w = e.L / n, o = opt || {};
    const y0 = ys[0], y1 = ys[ys.length - 1];
    for (let j = 0; j < ys.length - 1; j++){
      if (ys[j + 1] - ys[j] < 1){
        placa(e, 0, e.L, ys[j], ys[j + 1], 0, 'vidrio', pal[1]);
      } else {
        for (let i = 0; i < n; i++){
          const dark = o.dark && o.dark(i, j);
          placa(e, i * w, (i + 1) * w, ys[j], ys[j + 1], 0, 'vidrio',
            dark ? NEGRO : pal[(i * 7 + j * 3 + ((i * i) % 4)) % 5]);
        }
      }
    }
    for (let i = 0; i <= n; i++){
      const a = Math.max(0, i * w - 0.035), b = Math.min(e.L, i * w + 0.035);
      placa(e, a, b, y0, y1, 0.06, 'metal', marco);
      if (!o.simple){
        cuad(e.pt(a, y0, 0), e.pt(a, y0, 0.06), e.pt(a, y1, 0.06), e.pt(a, y1, 0), 'metal', marco);
        cuad(e.pt(b, y0, 0), e.pt(b, y0, 0.06), e.pt(b, y1, 0.06), e.pt(b, y1, 0), 'metal', marco);
      }
    }
    for (let j = 0; j < ys.length; j++){
      const a = Math.max(0, ys[j] - 0.035), b = ys[j] + 0.035;
      placa(e, 0, e.L, a, b, 0.065, 'metal', marco);
      if (!o.simple) cuad(e.pt(0, b, 0), e.pt(e.L, b, 0), e.pt(e.L, b, 0.065), e.pt(0, b, 0.065), 'metal', marco);
    }
    e.w = w;
    return e;
  }
  function aleta(e, s, y0, y1, d, col){
    const a = s - 0.05, b = s + 0.05;
    placa(e, a, b, y0, y1, d, 'metal', col);
    cuad(e.pt(a, y0, 0), e.pt(a, y0, d), e.pt(a, y1, d), e.pt(a, y1, 0), 'metal', col);
    cuad(e.pt(b, y0, 0), e.pt(b, y0, d), e.pt(b, y1, d), e.pt(b, y1, 0), 'metal', col);
  }
  function repisa(e, s0, s1, y, d){
    const a = y - 0.05, b = y + 0.05, c = 0x4c6358;
    placa(e, s0, s1, a, b, d, 'metal', c);
    cuad(e.pt(s0, b, 0), e.pt(s1, b, 0), e.pt(s1, b, d), e.pt(s0, b, d), 'metal', c);
    cuad(e.pt(s0, a, 0), e.pt(s1, a, 0), e.pt(s1, a, d), e.pt(s0, a, d), 'metal', c);
  }

  // ---------- Plan lines ----------
  const V = [[18.1, 0.5], [30, 0.65], [42, 1.1], [54, 1.95], [66, 3.45], [77.9, 5.3]];   // green front
  const B = [[18.1, 5.6], [30, 5.6], [42, 5.95], [54, 6.7], [66, 8.0], [77.08, 9.6]];    // blue front, set back
  const G = [[18.3, 3.8], [30, 3.9], [42, 4.3], [54, 5.15], [66, 6.6], [76.2, 8.2]];     // recessed shopfronts
  const A0 = [0.6, 7.4], D1 = [76.1, 14.7], D2 = [73.0, 21.2], F0 = [0.6, 21.2];

  // ---------- Solid cores ----------
  caja(1.0, 72.5, 0, 16.0, 9.2, 21.0, 'liso', 0x35505a);
  caja(18.4, 75.5, 3.25, 12.4, 6.0, 10, 'liso', 0x35554a);

  // ---------- Blue volume: left part of the main facade ----------
  const oscAzul = {
    8: [0, 2, 4, 5, 6, 8, 13],
    5: [0, 1, 2, 3, 5, 7, 10, 12, 13, 14],
    2: [4, 5, 9, 10, 13]
  };
  const ef = muro(A0, B[0], 15, Y, AZUL, MA, { dark: (i, j) => !!oscAzul[j] && oscAzul[j].indexOf(i) >= 0 });
  const pisos = [[0, 1, 1], [2, 4, 2], [5, 7, 1], [8, 10, 2]];
  for (const [r0, r1, off] of pisos)
    for (let c = off; c < 15; c += 3) aleta(ef, c * ef.w, Y[r0], Y[r1], 0.3, 0x7f959e);

  // Blue top storey set back above the green volume
  for (let k = 0; k < 5; k++){
    const e = muro(B[k], B[k + 1], k === 4 ? 9 : 10, Y.slice(8), AZUL, MA,
      { dark: (i, j) => j === 0 && (i * 5 + k * 3) % 7 < 2 });
    for (let c = 2 - (k % 2); c < 10 && c * e.w < e.L; c += 3) aleta(e, c * e.w, Y[8], Y[10], 0.28, 0x7f959e);
  }
  // Right end
  muro(B[5], D1, 4, Y.slice(8), AZUL, MA, { dark: (i, j) => j === 0 && i === 2 });
  const ed = muro(D1, D2, 6, Y, AZUL, MA, { dark: (i, j) => j % 3 === 2 && (i + j) % 4 === 1 });
  for (const [r0, r1, off] of pisos)
    for (let c = off; c < 6; c += 3) aleta(ed, c * ed.w, Y[r0], Y[r1], 0.28, 0x7f959e);

  // Left side with large staggered metal fins
  const ei = muro(F0, A0, 12, Y, [0x6f97a3, 0x7ba3ae, 0x628b98, 0x7499a4, 0x6a929e], MA,
    { dark: (i, j) => j % 3 === 2 && (i + j) % 5 === 0 });
  for (const [r0, r1, off] of pisos)
    for (let c = off; c < 12; c += 2) aleta(ei, c * ei.w, Y[r0], Y[r1], 0.5, 0xa3abb0);

  // Back
  muro(D2, F0, 24, Y.slice(6), AZUL, MA, { simple: true, dark: (i, j) => j === 2 && i % 4 === 1 });
  muro(D2, [62, 21.2], 6, Y.slice(0, 7), AZUL, MA, { simple: true });
  muro([11.5, 21.2], F0, 6, Y.slice(0, 7), AZUL, MA, { simple: true });
  muro(D2, [62, 21.2], 6, YG, OSC, MO, { simple: true });
  muro([11.5, 21.2], F0, 6, YG, OSC, MO, { simple: true });

  // ---------- Green volume ----------
  const YV = Y.slice(0, 9);
  muro([18.1, 5.6], V[0], 4, YV, VERDE, MV,
    { dark: (i, j) => (j === 5 && (i === 0 || i === 1)) || (j === 2 && i === 2) });
  for (let k = 0; k < 5; k++){
    const e = muro(V[k], V[k + 1], 10, YV, VERDE, MV, {
      dark: (i, j) => k === 0
        ? (j === 2 && (i === 1 || i === 2 || i === 4 || i === 5)) || (j === 5 && (i === 5 || i === 6 || i === 8 || i === 9))
        : (j === 2 || j === 5) && (i * 3 + k * 5 + j) % 7 < 2
    });
    const w = e.w, p = k % 2;
    // staggered horizontal sunshades
    repisa(e, 1 * w, 4.5 * w, p ? Y[5] : Y[6], 0.35);
    repisa(e, 4.5 * w, 7 * w, p ? Y[6] : Y[5], 0.35);
    repisa(e, 7 * w, 10 * w, p ? Y[5] : Y[6], 0.35);
    repisa(e, 1 * w, 4 * w, p ? Y[2] : Y[3], 0.35);
    repisa(e, 4 * w, 7 * w, p ? Y[3] : Y[2], 0.35);
    repisa(e, 7 * w, 10 * w, p ? Y[2] : Y[3], 0.35);
  }
  const eg = muro(V[5], D1, 8, YV, VERDE, MV,
    { dark: (i, j) => (j === 5 && i === 0) || (j === 2 && (i === 1 || i === 5)) });
  repisa(eg, eg.w, 4 * eg.w, Y[6], 0.3);
  repisa(eg, 4 * eg.w, 7 * eg.w, Y[5], 0.3);
  repisa(eg, 0, 3 * eg.w, Y[2], 0.3);
  repisa(eg, 3 * eg.w, 7 * eg.w, Y[3], 0.3);

  // ---------- Roofs, terrace and soffit ----------
  const plano = (a, b, c, d, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  const RT = H - 0.4, GR = 0x8b8d8b;
  plano(A0, B[0], [18.1, 21.2], F0, RT, 'concreto', GR);
  for (let k = 0; k < 4; k++)
    plano(B[k], B[k + 1], [B[k + 1][0], 21.2], [B[k][0], 21.2], RT, 'concreto', GR);
  plano(B[4], B[5], D1, [66, 14.7], RT, 'concreto', GR);
  plano([66, 14.7], D1, D2, [66, 21.2], RT, 'concreto', GR);
  for (let k = 0; k < 5; k++){
    plano(V[k], V[k + 1], B[k + 1], B[k], HV - 0.25, 'concreto', 0x858a85);
    plano(V[k], V[k + 1], B[k + 1], B[k], 3.2, 'liso', 0x9a9d98);
  }
  plano(B[4], B[5], D1, [66, 14.7], 3.2, 'liso', 0x9a9d98);

  // Rooftop elements
  caja(24, 24.8, 16.2, 18, 12, 12.8, 'concreto', 0xb0a896);
  caja(38, 43, 16.2, 17.3, 15, 18.5, 'metal', 0x969c9d);
  caja(54, 57, 16.2, 17.2, 15, 18, 'metal', 0x969c9d);
  caja(70.5, 70.7, 16.2, 17.9, 12, 12.2, 'metal', 0xb8b49c);

  // Metal corner posts
  caja(0.5, 0.72, 0, H, 7.3, 7.52, 'metal', 0xb3babc);
  caja(18.0, 18.22, 3.2, HV + 0.05, 0.4, 0.62, 'metal', 0xb0b8b2);
  caja(77.78, 77.98, 3.2, HV + 0.05, 5.22, 5.42, 'metal', 0xb0b8b2);

  // ---------- Ground floor ----------
  muro(A0, B[0], 15, YG, OSC, MO);
  muro(F0, A0, 10, YG, OSC, MO);
  muro([18.3, 5.6], G[0], 2, YG, OSC, MO);
  for (let k = 0; k < 5; k++) muro(G[k], G[k + 1], 7, YG, OSC, MO, { simple: true });
  muro(G[5], [75.2, 14.7], 5, YG, OSC, MO);
  muro([75.2, 14.7], D1, 1, YG, OSC, MO, { simple: true });
  const eb = muro(D1, D2, 6, YG, OSC, MO);
  // edge band under the green volume
  for (let k = 0; k < 5; k++) placa(eje(V[k], V[k + 1]), 0, eje(V[k], V[k + 1]).L, 3.08, 3.24, 0.08, 'metal', 0x7f8b84);

  // Round arcade columns
  function columna(x, z, r, col){
    for (let i = 0; i < 8; i++){
      const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a);
      const xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, 3.2, zb], [xa, 3.2, za], 'concreto', col);
    }
  }
  const cols = [[19, 1.5], [25.2, 1.6], [31.5, 1.75], [38, 2.0], [44.5, 2.3], [51, 2.8], [57.5, 3.45], [64, 4.25], [70.5, 5.2], [76.6, 6.4]];
  for (const c of cols) columna(c[0], c[1], 0.36, 0x85796d);

  // Banco Popular: sign and entrance
  caja(1.9, 5.7, 2.4, 3.25, 6.82, 7.35, 'liso', 0x187a3c);
  aviso('frente', 1.9, 5.7, 2.4, 3.25, 6.8, 'banco popular', { fondo: 0x187a3c, tinta: 0xffffff });
  placa(ef, 5.95, 7.1, 0, 2.45, 0.08, 'liso', 0xd5d8d3);
  placa(ef, 6.15, 6.9, 0.9, 2.0, 0.1, 'vidrio', 0x35505c);
  placa(ef, 7.2, 8.2, 0.05, 2.4, 0.08, 'vidrio', 0x46616a);
  // Bancolombia
  caja(13.2, 15.8, 2.55, 3.15, 5.8, 6.2, 'liso', 0x1b1f22);
  aviso('frente', 13.2, 15.8, 2.55, 3.15, 5.78, 'Bancolombia', { fondo: 0x1b1f22, tinta: 0xffffff });
  placa(ef, 14.6, 15.5, 0.2, 2.4, 0.08, 'liso', 0x5fa3bd);

  // Main entrance under the arcade
  caja(27, 41, 2.72, 3.2, 1.25, 4.3, 'liso', 0xd9dbd6);
  caja(33, 37, 0, 2.72, 3.9, 4.6, 'metal', 0xa8aeae);
  ventana('frente', 33.1, 34.95, 0.05, 2.6, 3.9, { vidrio: 0x35505a, marco: 0xc5caca, nx: 2 });
  ventana('frente', 35.05, 36.9, 0.05, 2.6, 3.9, { vidrio: 0x35505a, marco: 0xc5caca, nx: 2 });
  caja(42.2, 44.2, 2.6, 3.2, 3.9, 4.7, 'liso', 0xd9602a);

  // Shop signs on the right end
  placa(eb, 1.2, 4.6, 2.45, 3.1, 0.1, 'liso', 0xe4e8ea);
  placa(eb, 1.4, 2.2, 2.55, 3.0, 0.12, 'liso', 0x24579b);
  placa(eb, 2.4, 4.4, 2.68, 2.88, 0.12, 'liso', 0x2b3f55);

  // ---------- Rear concrete wing ----------
  const BE = 0xb5b0a5, HT = 10.6;
  caja(11.5, 62, 0, HT, 20.9, 23.5, 'concreto', BE);
  caja(9.2, 64.2, 0, HT, 23.4, 31.6, 'concreto', BE);
  techo(9.4, 64.0, 23.6, 31.4, HT + 0.02, 'concreto', 0x92928d);
  for (const y of [1.1, 4.6, 8.0]){
    ventana('der', 24.2, 30.8, y, y + 1.6, 64.2, { vidrio: 0x3f7486, marco: 0x8d999c, nx: 5 });
    ventana('izq', 24.2, 30.8, y, y + 1.6, 9.2, { vidrio: 0x3f7486, marco: 0x8d999c, nx: 5 });
    rejilla(10, 63.4, y, y + 1.6, 9, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 31.6, { vidrio: 0x3f7486, marco: 0x8d999c, nx: 4 });
    }, { margenX: 0.3, margenY: 0 });
  }
}
