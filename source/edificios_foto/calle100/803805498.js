export const medidas = { ancho: 16, fondo: 27.6, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PARED = 0xe6cdb5, JUNTA = 0xc9b09a, AZUL = 0x7d8a99, AZUL2 = 0x939fac, TEJA = 0x5c6a7a, NERV = 0x74828f;
  const OSC = 0x33373d, VID = 0x71858a, ROSA = 0xd9beb4, BLANCO = 0xe9e7e1, TECHO = 0x5b5e62, ANEXO = 0xe3d3c6;
  const L = 4.6, R = 15.6, B = 26.8, Y0 = 4.3, H = 2.8, YE = 15.5, YT = 18.3;

  // tower outline, offset outward by d
  const contorno = d => [
    [L - d, 1.1 - d], [7.6 - d, 1.1 - d], [7.6 - d, -d], [11.3 + d, -d], [11.3 + d, 1.1 - d],
    [14.1 + 0.414 * d, 1.1 - d], [R + d, 2.6 - 0.414 * d], [R + d, B + d], [L - d, B + d]
  ];
  const anillo = (d0, y0, d1, y1, mat, col) => {
    const a = contorno(d0), b = contorno(d1), n = a.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      cuad([a[i][0], y0, a[i][1]], [a[j][0], y0, a[j][1]], [b[j][0], y1, b[j][1]], [b[i][0], y1, b[i][1]], mat, col);
    }
  };
  const banda = (y0, y1, d, col) => {
    anillo(d, y0, d, y1, 'liso', col);
    anillo(d, y1, 0, y1, 'liso', col);
    anillo(0, y0, d, y0, 'liso', col);
  };
  const pt = (cara, a, y, p, o) =>
    cara === 'frente' ? [a, y, p - o] : cara === 'fondo' ? [a, y, p + o] :
    cara === 'der' ? [p + o, y, a] : [p - o, y, a];

  // ---------- main volumes ----------
  caja(L, R, 0, Y0, 2.8, B, 'liso', PARED);
  caja(L, R, Y0, YE, 2.6, B, 'liso', PARED);
  caja(L, 14.1, Y0, YE, 1.1, 2.6, 'liso', PARED);
  caja(7.6, 11.3, Y0, YE, 0, 1.1, 'liso', PARED);
  cuad([14.1, Y0, 1.1], [R, Y0, 2.6], [R, YE, 2.6], [14.1, YE, 1.1], 'liso', PARED);
  // soffits over the recessed ground floor
  const ys = Y0 - 0.01;
  cuad([L, ys, 1.1], [14.1, ys, 1.1], [14.1, ys, 2.8], [L, ys, 2.8], 'liso', BLANCO);
  cuad([7.6, ys, 0], [11.3, ys, 0], [11.3, ys, 1.1], [7.6, ys, 1.1], 'liso', BLANCO);
  cuad([14.1, ys, 1.1], [R, ys, 2.6], [R, ys, 2.8], [14.1, ys, 2.8], 'liso', BLANCO);

  // cornices and siding joints
  for (let i = 0; i < 4; i++) {
    const f = Y0 + i * H;
    banda(f - 0.16, f + 0.08, 0.1, AZUL);
    banda(f + 0.08, f + 0.18, 0.17, AZUL2);
    anillo(0.012, f + 0.95, 0.012, f + 0.985, 'liso', JUNTA);
    anillo(0.012, f + 1.85, 0.012, f + 1.885, 'liso', JUNTA);
  }

  // ---------- mansard ----------
  banda(YE - 0.15, YE + 0.1, 0.38, 0x4b5764);
  const yb = YE + 0.1;
  anillo(0.35, yb, -0.9, YT, 'metal', TEJA);
  caja(5.5, 14.7, YE, YT, 2.97, B - 0.9, 'liso', TECHO);
  caja(5.5, 13.73, YE, YT, 2.0, 2.97, 'liso', TECHO);
  caja(8.5, 10.4, YE, YT, 0.9, 2.0, 'liso', TECHO);
  cuad([13.73, YT, 2.0], [14.7, YT, 2.97], [14.2, YT, 2.97], [13.73, YT, 2.97], 'liso', TECHO);
  anillo(-0.84, YT - 0.08, -0.84, YT + 0.08, 'metal', 0x46515d);
  anillo(-0.84, YT + 0.08, -1.0, YT + 0.08, 'metal', 0x46515d);
  {
    const a = contorno(0.375), b = contorno(-0.875), n = a.length;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const len = Math.hypot(a[j][0] - a[i][0], a[j][1] - a[i][1]);
      const m = Math.max(2, Math.round(len / 0.45)), w = 0.03 / len;
      const q = (P, t, y) => [P[i][0] + (P[j][0] - P[i][0]) * t, y, P[i][1] + (P[j][1] - P[i][1]) * t];
      for (let k = 0; k <= m; k++) {
        const t = Math.min(1 - w, Math.max(w, k / m));
        cuad(q(a, t - w, yb), q(a, t + w, yb), q(b, t + w, YT), q(b, t - w, YT), 'metal', NERV);
      }
    }
  }

  // round window: glass, ring and cross
  const redonda = (cara, c, y, p, r, o) => {
    const N = 12, P = (k, rr, oo) => {
      const t = k / N * Math.PI * 2;
      return pt(cara, c + Math.cos(t) * rr, y + Math.sin(t) * rr, p, oo);
    };
    for (let k = 0; k < N / 2; k++)
      cuad(P(k, r, o), P(k + 1, r, o), P(N - k - 1, r, o), P(N - k, r, o), 'vidrio', VID);
    for (let k = 0; k < N; k++)
      cuad(P(k, r * 0.88, o + 0.02), P(k + 1, r * 0.88, o + 0.02), P(k + 1, r * 1.17, o + 0.02), P(k, r * 1.17, o + 0.02), 'liso', AZUL);
    const g = 0.025, s = o + 0.015;
    cuad(pt(cara, c - r, y - g, p, s), pt(cara, c + r, y - g, p, s), pt(cara, c + r, y + g, p, s), pt(cara, c - r, y + g, p, s), 'liso', AZUL);
    cuad(pt(cara, c - g, y - r, p, s), pt(cara, c + g, y - r, p, s), pt(cara, c + g, y + r, p, s), pt(cara, c - g, y + r, p, s), 'liso', AZUL);
  };
  // dormer with arched head
  const buhardilla = (cara, c, p) => {
    const w = 0.6, yc = 17.5, o = 0.355, perf = [[w, yb]];
    for (let k = 0; k <= 5; k++) {
      const t = k / 5 * Math.PI / 2;
      perf.push([Math.max(0.02, Math.cos(t) * w), yc + Math.sin(t) * w]);
    }
    for (let k = 0; k < perf.length - 1; k++) {
      const [w0, h0] = perf[k], [w1, h1] = perf[k + 1];
      cuad(pt(cara, c - w0, h0, p, o), pt(cara, c + w0, h0, p, o), pt(cara, c + w1, h1, p, o), pt(cara, c - w1, h1, p, o), 'liso', PARED);
      for (const s of [-1, 1])
        cuad(pt(cara, c + s * w0, h0, p, o), pt(cara, c + s * w1, h1, p, o), pt(cara, c + s * w1, h1, p, -0.95), pt(cara, c + s * w0, h0, p, -0.95), 'liso', k ? AZUL : PARED);
    }
    redonda(cara, c, 17.35, p, 0.4, o + 0.01);
  };
  buhardilla('frente', 9.45, 0);
  buhardilla('frente', 12.75, 1.1);
  for (const z of [4, 10.5, 17.3, 24]) buhardilla('izq', z, L);
  for (const z of [5.6, 9.8, 16, 22.2]) buhardilla('der', z, R);
  for (const x of [7.6, 12.6]) buhardilla('fondo', x, B);

  // ---------- upper-floor windows ----------
  const grande = { vidrio: VID, marco: AZUL, grosor: 0.15, saliente: 0.09, nx: 2, ny: 1 };
  const alta = { vidrio: VID, marco: AZUL, grosor: 0.1, saliente: 0.07, nx: 2, ny: 3 };
  const chica = { vidrio: 0x55646a, marco: AZUL, grosor: 0.12, saliente: 0.08 };
  const chaflan = (s0, s1, y0, y1, o, mat, col) => {
    const k = Math.SQRT1_2, q = (s, y) => [14.1 + (s + o) * k, y, 1.1 + (s - o) * k];
    cuad(q(s0, y0), q(s1, y0), q(s1, y1), q(s0, y1), mat, col);
  };
  for (let i = 0; i < 4; i++) {
    const f = Y0 + i * H;
    // front
    ventana('frente', 5.6, 6.45, f + 1.6, f + 2.4, 1.07, chica);
    ventana('frente', 8.65, 10.25, f + 0.35, f + 2.5, -0.03, grande);
    ventana('frente', 12.0, 13.45, f + 0.35, f + 2.5, 1.07, grande);
    // chamfered corner
    chaflan(0.2, 1.92, f + 0.3, f + 2.55, 0.05, 'liso', AZUL);
    chaflan(0.35, 1.03, f + 0.45, f + 2.4, 0.075, 'vidrio', VID);
    chaflan(1.09, 1.77, f + 0.45, f + 2.4, 0.075, 'vidrio', VID);
    chaflan(0.12, 2.0, f + 2.5, f + 2.62, 0.09, 'liso', AZUL2);
    // left side
    for (const z of [5.6, 13, 20.6]) ventana('izq', z - 0.4, z + 0.4, f + 1.3, f + 2.1, L - 0.03, chica);
    for (const z of [9.2, 16.8, 24]) ventana('izq', z - 0.6, z + 0.6, f + (i ? 0.4 : 0.9), f + 2.4, L - 0.03, alta);
    // right side
    for (const z of [5.9, 7.2, 15, 16.2]) ventana('der', z - 0.32, z + 0.32, f + 1.35, f + 2.0, R + 0.03, chica);
    for (const z of [8.9, 19]) ventana('der', z - 0.6, z + 0.6, f + 0.35, f + 2.4, R + 0.03, grande);
    for (const z of [12, 22.2]) redonda('der', z, f + 1.55, R, 0.33, 0.04);
    // back
    for (const x of [6.4, 8.9, 11.4, 13.9]) ventana('fondo', x - 0.6, x + 0.6, f + 0.5, f + 2.3, B + 0.03, grande);
  }

  // ---------- low annex on the left (13-55) ----------
  caja(0, L, 0, 5.0, 1.1, B, 'liso', ANEXO);
  caja(0, L, 5.0, 5.14, 1.0, 1.35, 'liso', AZUL);
  caja(0, 0.2, 5.0, 5.14, 1.35, B, 'liso', AZUL);
  caja(2.9, L + 0.1, 3.95, 4.15, 1.0, 1.1, 'liso', AZUL);
  ventana('frente', 1.6, 3.6, 2.05, 3.75, 1.08, { vidrio: 0x4d5a60, marco: AZUL, grosor: 0.14, saliente: 0.09 });
  for (let k = 1; k < 5; k++) pano('frente', 1.6 + k * 0.4 - 0.025, 1.6 + k * 0.4 + 0.025, 2.15, 3.65, 1.05, 'liso', BLANCO);
  for (let k = 1; k < 4; k++) pano('frente', 1.7, 3.5, 2.05 + k * 0.425 - 0.025, 2.05 + k * 0.425 + 0.025, 1.045, 'liso', BLANCO);
  aviso('frente', 2.0, 3.2, 1.5, 1.85, 1.07, '13-55', { fondo: ANEXO, tinta: 0x4a4540 });
  pano('frente', 0.7, 3.9, 0, 1.35, 1.08, 'metal', 0x2b2a2a);
  for (let k = 0; k <= 12; k++) caja(0.7 + k * 0.26, 0.74 + k * 0.26, 0, 1.35, 1.04, 1.1, 'metal', 0x47413d);

  // ---------- recessed ground floor ----------
  for (const [x, z] of [[4.65, 1.15], [7.65, 0.05], [10.9, 0.05]]) {
    caja(x, x + 0.36, 0, Y0, z, z + 0.36, 'liso', AZUL);
    caja(x - 0.04, x + 0.4, 3.85, 4.05, z - 0.04, z + 0.4, 'liso', AZUL2);
  }
  caja(6.4, 11.3, 0, 0.7, 0.1, 2.8, 'liso', BLANCO);
  aviso('frente', 8.2, 10.7, 0.12, 0.62, 0.08, 'Vintage', { fondo: 0x5c6353, tinta: 0xf1efe6 });
  baranda('frente', 6.45, 11.25, 0.7, 0.2, { alto: 0.85, color: 0x2a2a2c, cada: 0.18 });
  for (let k = 0; k < 4; k++) caja(5.05, 6.4, 0, 0.175 * (k + 1), 1.2 + k * 0.4, 2.8, 'concreto', 0xcbc6bd);
  ventana('frente', 5.1, 6.25, 0.7, 3.2, 2.77, { vidrio: 0x48555a, marco: BLANCO, nx: 2, ny: 4 });
  ventana('frente', 6.6, 9.0, 0.95, 3.5, 2.77, { vidrio: 0x48555a, marco: BLANCO, nx: 6, ny: 4 });
  ventana('frente', 9.2, 11.4, 0.7, 3.5, 2.77, { vidrio: 0x48555a, marco: BLANCO, nx: 5, ny: 4 });
  ventana('frente', 11.9, 15.3, 0.2, 3.1, 2.77, { vidrio: 0x3f4a4e, marco: AZUL, nx: 4, ny: 1 });

  // entrance pergola
  for (const z of [-1.2, -0.1]) caja(7.65, 12.0, 2.95, 3.1, z, z + 0.12, 'metal', AZUL);
  for (let k = 0; k <= 10; k++) caja(7.7 + k * 0.41, 7.78 + k * 0.41, 3.1, 3.2, -1.4, 0.2, 'metal', AZUL2);
  caja(7.65, 7.79, 0, 2.95, -1.2, -1.06, 'metal', AZUL);

  // YORI glazed pavilion
  const xa = 11.9, xb = 15.9, xm = 13.9, zf = -1.35, ya = 2.9, yr = 4.0;
  for (const x of [xa, 13.2, 14.5]) caja(x, x + 0.12, 0, ya, zf, zf + 0.12, 'metal', AZUL);
  caja(15.45, xb, 0, ya, zf, 2.8, 'liso', ANEXO);
  caja(xa, 15.45, 0, 0.55, zf - 0.08, zf + 0.12, 'ladrillo', 0xa2573f);
  pano('frente', xa, 15.45, 0.55, ya, zf + 0.06, 'vidrio', 0x46545a);
  caja(xa, xa + 0.1, 0, 0.55, zf, 2.8, 'ladrillo', 0xa2573f);
  pano('izq', zf, 2.8, 0.55, ya, xa + 0.05, 'vidrio', 0x46545a);
  caja(xa, xb, ya - 0.08, ya + 0.08, zf - 0.08, zf + 0.12, 'metal', AZUL);
  caja(xa, xa + 0.12, ya - 0.08, ya + 0.08, zf, 2.8, 'metal', AZUL);
  cuad([xa, ya, zf], [xb, ya, zf], [xm + 0.01, yr, zf], [xm - 0.01, yr, zf], 'liso', 0x3b4147);
  cuad([xa, ya, zf - 0.05], [xm, yr, zf - 0.05], [xm, yr, 2.8], [xa, ya, 2.8], 'vidrio', 0x7d8c95);
  cuad([xb, ya, zf - 0.05], [xm, yr, zf - 0.05], [xm, yr, 2.8], [xb, ya, 2.8], 'vidrio', 0x7d8c95);
  for (const x of [xa, xb])
    cuad([x, ya, zf - 0.06], [x, ya + 0.16, zf - 0.06], [xm, yr + 0.16, zf - 0.06], [xm, yr, zf - 0.06], 'metal', AZUL2);
  aviso('frente', 13.05, 14.75, 3.0, 3.48, zf - 0.09, 'YORI', { fondo: 0x3b4147, tinta: 0xe0282e });

  // back door
  pano('fondo', 9, 10.2, 0, 2.2, B + 0.02, 'metal', 0x5a6067);

  // ---------- roof: stair tower, canopies ----------
  caja(10.2, 14.5, YT, 21.5, 10, 15, 'liso', ROSA);
  caja(10.1, 14.6, 21.5, 21.62, 9.9, 15.1, 'liso', 0x8b8785);
  ventana('der', 12, 13, 19.3, 21.1, 14.53, { vidrio: VID, marco: AZUL, grosor: 0.1, nx: 2, ny: 2 });
  for (const x of [10.2, 14.4]) for (const z of [10, 12.45, 14.9])
    caja(x, x + 0.1, 21.62, 22.55, z, z + 0.1, 'metal', OSC);
  for (const z of [9.9, 12.4, 14.9]) caja(9.9, 14.8, 22.5, 22.62, z, z + 0.12, 'metal', OSC);
  for (const x of [9.9, 12.3, 14.7]) caja(x, x + 0.1, 22.5, 22.62, 9.9, 15.02, 'metal', OSC);
  cuad([9.9, 22.63, 9.9], [14.8, 22.63, 9.9], [14.8, 22.76, 15.0], [9.9, 22.76, 15.0], 'metal', 0x4a4f56);
  // tilted dark panels along the left edge
  for (let k = 0; k < 6; k++) {
    const z = 5 + k * 2.9;
    cuad([5.2, 18.6, z], [8.0, 19.25, z], [8.0, 19.25, z + 2.8], [5.2, 18.6, z + 2.8], 'metal', 0x3a3e45);
    caja(5.75, 5.85, YT, 18.74, z + 0.1, z + 0.2, 'metal', OSC);
    caja(7.8, 7.9, YT, 19.22, z + 0.1, z + 0.2, 'metal', OSC);
  }
  caja(7.8, 7.9, 19.05, 19.2, 5, 22.3, 'metal', OSC);

  // ---------- VINTAGE HOTEL rooftop letters ----------
  const LET = {
    V: [[0, 1, 0.5, 0], [0.5, 0, 1, 1]], I: [[0.5, 0, 0.5, 1]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]], T: [[0, 1, 1, 1], [0.5, 0, 0.5, 1]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.25, 0.35, 0.75, 0.35]],
    G: [[0, 1, 1, 1], [0, 0, 0, 1], [0, 0, 1, 0], [1, 0, 1, 0.5], [0.55, 0.5, 1, 0.5]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.85, 0.5], [0, 0, 1, 0]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 0.5, 1, 0.5]],
    O: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 1, 1, 1], [0, 0, 1, 0]], L: [[0, 0, 0, 1], [0, 0, 1, 0]]
  };
  const zs = 1.05, g = 0.075, TINTA = 0x34363b;
  const rotulo = (txt, x0, y0) => {
    for (let i = 0; i < txt.length; i++) {
      const ox = x0 + i * 0.59;
      for (const [a, b, c, d] of LET[txt[i]]) {
        const xa1 = ox + a * 0.36, xb1 = ox + c * 0.36, y1 = y0 + b * 0.58, y2 = y0 + d * 0.58;
        if (a === c || b === d) {
          caja(Math.min(xa1, xb1) - g, Math.max(xa1, xb1) + g, Math.min(y1, y2) - g, Math.max(y1, y2) + g, zs, zs + 0.18, 'liso', TINTA);
        } else {
          const e1 = y1 + (y1 > y2 ? g : -g), e2 = y2 + (y2 > y1 ? g : -g);
          for (const z of [zs, zs + 0.18])
            cuad([xa1 - g, e1, z], [xa1 + g, e1, z], [xb1 + g, e2, z], [xb1 - g, e2, z], 'liso', TINTA);
          for (const s of [-g, g])
            cuad([xa1 + s, e1, zs], [xb1 + s, e2, zs], [xb1 + s, e2, zs + 0.18], [xa1 + s, e1, zs + 0.18], 'liso', TINTA);
        }
      }
    }
    for (const h of [0.12, 0.46])
      caja(x0 - 0.05, x0 + (txt.length - 1) * 0.59 + 0.42, y0 + h, y0 + h + 0.05, zs + 0.17, zs + 0.24, 'metal', OSC);
  };
  rotulo('VINTAGE', 7.5, 19.55);
  rotulo('HOTEL', 8.1, 18.72);
  for (const x of [8.6, 9.45, 10.3]) caja(x, x + 0.07, YT, 20.1, zs + 0.2, zs + 0.28, 'metal', OSC);
}
