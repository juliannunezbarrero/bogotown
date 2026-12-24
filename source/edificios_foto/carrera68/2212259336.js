export const medidas = { ancho: 18.9, fondo: 38.6, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- oblique facade frame: u along the wall, y up, o outwards ----------
  const L = Math.hypot(15.3, 1.6);
  const dx = 15.3 / L, dz = -1.6 / L;
  const P = (u, y, o) => [1.7 + u * dx + o * dz, y, 1.6 + u * dz - o * dx];
  const q = (u0, u1, y0, y1, o, mat, col) =>
    cuad(P(u0, y0, o), P(u1, y0, o), P(u1, y1, o), P(u0, y1, o), mat, col);
  const obox = (u0, u1, y0, y1, o0, o1, mat, col) => {
    q(u0, u1, y0, y1, o1, mat, col);
    cuad(P(u0, y0, o0), P(u0, y0, o1), P(u0, y1, o1), P(u0, y1, o0), mat, col);
    cuad(P(u1, y0, o1), P(u1, y0, o0), P(u1, y1, o0), P(u1, y1, o1), mat, col);
    cuad(P(u0, y1, o1), P(u1, y1, o1), P(u1, y1, o0), P(u0, y1, o0), mat, col);
    cuad(P(u0, y0, o0), P(u1, y0, o0), P(u1, y0, o1), P(u0, y0, o1), mat, col);
  };
  const mezcla = (a, b, t) => {
    const c = s => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
    return (c(16) << 16) | (c(8) << 8) | c(0);
  };

  const NEGRO = 0x211f21, MARCO = 0x1b1c1e, GRIS = 0x8b8983;
  const AZUL0 = 0x2c6fd2, AZUL1 = 0x3c69ab;
  const NARANJA = 0xb9533a, ROJO = 0xb04f40, VERDE = 0x2f8a6c;
  const BLANCO = 0xcbd3d1, OSCURO = 0x552b29, CELESTE = 0x3a8fcb;
  const YB = 2.7, YT = 7.8;

  // ---------- massing ----------
  caja(1.75, 16.95, 0, 6.8, 1.65, 38.4, 'concreto', GRIS);
  const ZB = 38.45;
  const xl = z => 1.7 * (38.6 - z) / 37;
  const xr = z => 17 + 1.9 * z / 38.6;

  // side party walls with thickness at the parapet
  const lado = (f, z0, s) => {
    const YS = 7.4, a = f(z0), b = f(ZB);
    cuad([a, 0, z0], [b, 0, ZB], [b, YS, ZB], [a, YS, z0], 'concreto', GRIS);
    cuad([a + s * 0.2, 6.7, z0], [b + s * 0.2, 6.7, ZB], [b + s * 0.2, YS, ZB], [a + s * 0.2, YS, z0], 'concreto', 0x7d7b76);
    cuad([a, YS, z0], [b, YS, ZB], [b + s * 0.2, YS, ZB], [a + s * 0.2, YS, z0], 'concreto', 0x9a9892);
  };
  lado(xl, 1.6, 1);
  lado(xr, 0, -1);

  // back wall
  caja(xl(ZB) + 0.01, xr(ZB) - 0.01, 0, 7.4, 38.2, ZB, 'concreto', 0x86847e);
  rejilla(1.2, 17.7, 4.6, 5.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x4d5a63, marco: 0x3a3c3f, nx: 2, ny: 1 });
  }, { margenX: 0.5, margenY: 0 });
  caja(7.4, 11.4, 0, 3.4, ZB - 0.02, 38.52, 'metal', 0x6c7074);
  for (let i = 1; i < 11; i++) caja(7.4, 11.4, i * 0.3, i * 0.3 + 0.03, 38.5, 38.55, 'metal', 0x55595d);
  caja(3.2, 4.2, 0, 2.2, ZB - 0.02, 38.52, 'metal', 0x4a4e52);

  // ---------- roof: low metal gable hidden behind the parapet ----------
  const pendiente = (s, t, izq, h) => {
    const e0 = izq ? P(0.1, 6.9, -0.05) : P(L - 0.1, 6.9, -0.05);
    const e1 = [izq ? xl(38.3) + 0.1 : xr(38.3) - 0.1, 6.9, 38.3];
    const r0 = P(L / 2, 7.35, -0.05), r1 = [9.45, 7.35, 38.3];
    return [0, 1, 2].map(k =>
      (e0[k] * (1 - t) + e1[k] * t) * (1 - s) + (r0[k] * (1 - t) + r1[k] * t) * s + (k === 1 ? h : 0));
  };
  const lamina = (izq, s0, s1, t0, t1, h, mat, col) =>
    cuad(pendiente(s0, t0, izq, h), pendiente(s1, t0, izq, h), pendiente(s1, t1, izq, h), pendiente(s0, t1, izq, h), mat, col);
  for (const izq of [true, false]) {
    lamina(izq, 0, 1, 0, 1, 0, 'metal', 0x8f9497);
    for (let i = 1; i < 26; i++) lamina(izq, 0, 1, i / 26, i / 26 + 0.0015, 0.02, 'metal', 0x73787b);
    for (let i = 0; i < 5; i++) lamina(izq, 0.2, 0.8, 0.12 + i * 0.18, 0.145 + i * 0.18, 0.03, 'vidrio', 0xb4c4c8);
  }
  for (let i = 0; i < 4; i++) caja(9.05, 9.75, 7.2, 7.65, 7 + i * 8, 7.9 + i * 8, 'metal', 0x9a9ea0);

  // ---------- black tiled base ----------
  q(0, L, 0, YB, 0, 'liso', NEGRO);
  for (let k = 1; k <= 4; k++) q(0, L, k * 0.56, k * 0.56 + 0.012, 0.01, 'liso', 0x343134);
  for (let k = 1; k < 13; k++) q(k * L / 13, k * L / 13 + 0.012, 0, YB, 0.01, 'liso', 0x302d30);

  // ---------- blue cladding with padded horizontal ribs ----------
  const YR = 3.02, N = 17, hr = (YT - YR) / N;
  q(0, L, YB, YR, 0.1, 'liso', AZUL0);
  cuad(P(0, YB, 0), P(L, YB, 0), P(L, YB, 0.1), P(0, YB, 0.1), 'liso', 0x1d4a92);
  const banda = (y0, o0, y1, o1, col) =>
    cuad(P(0, y0, o0), P(L, y0, o0), P(L, y1, o1), P(0, y1, o1), 'liso', col);
  for (let i = 0; i < N; i++) {
    const y = YR + i * hr, c = mezcla(AZUL0, AZUL1, i / (N - 1));
    banda(y, 0.1, y + hr * 0.2, 0.145, mezcla(c, 0x102a5a, 0.38));
    banda(y + hr * 0.2, 0.145, y + hr * 0.62, 0.155, c);
    banda(y + hr * 0.62, 0.155, y + hr, 0.1, mezcla(c, 0x8fb8f0, 0.2));
  }
  for (const u of [2.3, 5.3, 8.7, 12.1, 14.4]) q(u, u + 0.018, YB, YT, 0.162, 'liso', 0x2a559a);
  // end returns, parapet back and cap
  for (const u of [0, L])
    cuad(P(u, YB, -0.25), P(u, YB, 0.12), P(u, YT, 0.12), P(u, YT, -0.25), 'liso', 0x2f62ae);
  q(0, L, 6.7, YT, -0.25, 'liso', 0x7f8488);
  obox(0, L, YT - 0.03, YT + 0.05, -0.27, 0.18, 'metal', 0x34598f);

  // ---------- lettering helpers ----------
  const arco = (cx, cy, rx, ry, a0, a1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return r;
  };
  const elipse = (cx, cy, rx, ry, n) => arco(cx, cy, rx, ry, 0, 360, n).slice(0, n);
  // mitred stroke; origin (U0, Y0) in the poster plane
  const trazo = (pts, cerrado, t, U0, Y0, o, col) => {
    const n = pts.length, seg = cerrado ? n : n - 1, nor = [];
    for (let i = 0; i < seg; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      nor.push([-(b[1] - a[1]) / l, (b[0] - a[0]) / l]);
    }
    const off = pts.map((p, i) => {
      let n1 = nor[i - 1], n2 = nor[i];
      if (cerrado) n1 = nor[(i - 1 + n) % n];
      n1 = n1 || n2; n2 = n2 || n1;
      const k = Math.max(0.55, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [(n1[0] + n2[0]) / k * t / 2, (n1[1] + n2[1]) / k * t / 2];
    });
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % n, a = pts[i], b = pts[j], c = off[i], d = off[j];
      cuad(P(U0 + a[0] - c[0], Y0 + a[1] - c[1], o), P(U0 + b[0] - d[0], Y0 + b[1] - d[1], o),
           P(U0 + b[0] + d[0], Y0 + b[1] + d[1], o), P(U0 + a[0] + c[0], Y0 + a[1] + c[1], o), 'liso', col);
    }
  };
  // glyph: [width ratio, [points, closed], ...] in a unit box
  const O = [elipse(0.5, 0.5, 0.5, 0.5, 14), true];
  const pP = [[[0, 0], [0, 1], ...arco(0.5, 0.75, 0.5, 0.25, 90, -90, 6), [0, 0.5]], false];
  const G = {
    L: [0.55, [[[0, 1], [0, 0], [1, 0]], false]],
    I: [0, [[[0.5, 0], [0.5, 1]], false]],
    Q: [0.9, O, [[[0.6, 0.32], [1, 0]], false]],
    U: [0.75, [[[0, 1], ...arco(0.5, 0.38, 0.5, 0.38, 180, 360, 8), [1, 1]], false]],
    D: [0.8, [[[0, 0], [0, 1], ...arco(0.4, 0.5, 0.6, 0.5, 90, -90, 10)], true]],
    A: [0.95, [[[0, 0], [0.5, 1], [1, 0]], false], [[[0.2, 0.28], [0.8, 0.28]], false]],
    C: [0.85, [arco(0.5, 0.5, 0.5, 0.5, 45, 315, 11), false]],
    O: [0.9, O],
    'Ó': [0.9, O, [[[0.42, 1.25], [0.66, 1.48]], false]],
    N: [0.8, [[[0, 0], [0, 1], [1, 0], [1, 1]], false]],
    S: [0.65, [[...arco(0.5, 0.75, 0.5, 0.25, 30, 270, 8), ...arco(0.5, 0.25, 0.5, 0.25, 90, -150, 8).slice(1)], false]],
    P: [0.65, pP],
    R: [0.68, pP, [[[0.45, 0.5], [1, 0]], false]],
    E: [0.6, [[[1, 1], [0, 1], [0, 0], [1, 0]], false], [[[0, 0.5], [0.85, 0.5]], false]],
    0: [0.65, O],
    1: [0.35, [[[0, 0.8], [0.7, 1], [0.7, 0]], false]],
    2: [0.6, [[...arco(0.5, 0.7, 0.5, 0.3, 160, -30, 7), [0, 0], [1, 0]], false]],
    6: [0.7, [elipse(0.5, 0.32, 0.5, 0.32, 20), true], [arco(0.66, 0.34, 0.66, 0.66, 68, 180, 9), false]],
    7: [0.65, [[[0, 1], [1, 1], [0.3, 0]], false]],
    9: [0.65, [elipse(0.5, 0.68, 0.5, 0.32, 12), true], [[[1, 0.68], [0.9, 0.35], [0.4, 0]], false]],
    t: [0.5, [[[0.4, 1], [0.4, 0.15], [0.6, 0], [1, 0]], false], [[[0, 0.7], [1, 0.7]], false]]
  };
  const glifo = (ch, x, y, W, H, t, U0, Y0, o, col) => {
    const g = G[ch];
    for (let k = 1; k < g.length; k++)
      trazo(g[k][0].map(p => [x + t / 2 + p[0] * (W - t), y + t / 2 + p[1] * (H - t)]), g[k][1], t, U0, Y0, o, col);
  };
  const texto = (s, x0, x1, y, H, t, U0, Y0, o, col) => {
    const ws = [...s].map(c => c === ' ' ? 0.3 * H : Math.max(t, G[c][0] * H));
    const gap = (x1 - x0 - ws.reduce((a, b) => a + b, 0)) / (ws.length - 1);
    let x = x0;
    [...s].forEach((c, i) => {
      if (c !== ' ') glifo(c, x, y, ws[i], H, t, U0, Y0, o, col);
      x += ws[i] + gap;
    });
  };
  const disco = (cx, cy, r, U0, Y0, o, col) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const wa = r * Math.cos(a), wb = r * Math.cos(b), ya = Y0 + cy + r * Math.sin(a), yb = Y0 + cy + r * Math.sin(b);
      cuad(P(U0 + cx - wa, ya, o), P(U0 + cx + wa, ya, o), P(U0 + cx + wb, yb, o), P(U0 + cx - wb, yb, o), 'liso', col);
    }
  };
  const logo = (cx, cy, U0, Y0) => {
    disco(cx, cy, 0.17, U0, Y0, 0.39, BLANCO);
    disco(cx, cy, 0.15, U0, Y0, 0.398, CELESTE);
    glifo('t', cx - 0.1, cy - 0.08, 0.1, 0.17, 0.03, U0, Y0, 0.406, 0xe6ecee);
    glifo('t', cx + 0.005, cy - 0.08, 0.1, 0.17, 0.03, U0, Y0, 0.406, 0xe6ecee);
  };

  // ---------- billboards (glazed light boxes) ----------
  const B0 = 3.45, B1 = 6.4, m = 0.13, Y0 = B0 + m, HP = B1 - B0 - 2 * m;
  const valla = (u0, u1, col, cortada) => {
    obox(u0, u1, B0, B1, 0.05, 0.34, 'metal', MARCO);
    obox(u0, u1, B0, B0 + m, 0.33, 0.43, 'metal', MARCO);
    obox(u0, u1, B1 - m, B1, 0.33, 0.43, 'metal', MARCO);
    obox(u0, u0 + m, B0 + m, B1 - m, 0.33, 0.43, 'metal', MARCO);
    if (!cortada) obox(u1 - m, u1, B0 + m, B1 - m, 0.33, 0.43, 'metal', MARCO);
    q(u0 + m, cortada ? u1 : u1 - m, Y0, Y0 + HP, 0.365, 'vidrio', col);
  };
  // green circle cropped by the poster
  const circulo = (U0, tope) => {
    const R = 1.97, c = 2.27, n = 14;
    const hw = y => Math.sqrt(R * R - (y - HP / 2) * (y - HP / 2));
    for (let i = 0; i < n; i++) {
      const ya = HP * i / n, yb = HP * (i + 1) / n, a = hw(ya), b = hw(yb);
      cuad(P(U0 + c - a, Y0 + ya, 0.378), P(U0 + Math.min(tope, c + a), Y0 + ya, 0.378),
           P(U0 + Math.min(tope, c + b), Y0 + yb, 0.378), P(U0 + c - b, Y0 + yb, 0.378), 'vidrio', VERDE);
    }
  };
  const letraChica = (U0, y, x0, tope, palabras) => {
    let x = x0;
    for (const w of palabras) {
      if (x + w > tope) break;
      q(U0 + x, U0 + x + w, Y0 + y, Y0 + y + 0.035, 0.39, 'liso', 0x8fb5a8);
      x += w + 0.045;
    }
  };
  const legales = [0.15, 0.09, 0.72, 0.04, 0.26, 0.23, 0.08, 0.1, 0.1, 0.32, 0.1, 0.2];

  // 1) SUPER LIQUIDACION
  {
    const u0 = 0.2, u1 = 4.4, U = u0 + m, W = u1 - u0 - 2 * m, o = 0.39;
    valla(u0, u1, ROJO, false);
    const perfil = [[0.48, 0], [0.56, 0.06], [0.66, 0.1], [0.76, 0.115], [0.83, 0.16], [0.88, 0.26], [0.93, 0.37], [1, 0.43]];
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      cuad(P(U + a[0] * W, Y0, 0.378), P(U + b[0] * W, Y0, 0.378),
           P(U + b[0] * W, Y0 + b[1] * HP, 0.378), P(U + a[0] * W, Y0 + a[1] * HP, 0.378), 'vidrio', VERDE);
    }
    texto('SUPER', 0.41 * W, 0.71 * W, 0.75 * HP, 0.31, 0.06, U, Y0, o, OSCURO);
    texto('LIQUI', 0.3 * W, 0.71 * W, 0.53 * HP, 0.46, 0.105, U, Y0, o, 0xdcd9d6);
    texto('DACIÓN', 0.07 * W, 0.71 * W, 0.285 * HP, 0.5, 0.11, U, Y0, o, 0xdcd9d6);
    texto('COLECCIÓN 2019', 0.12 * W, 0.71 * W, 0.165 * HP, 0.2, 0.042, U, Y0, o, OSCURO);
    q(U + 0.16 * W, U + 0.66 * W, Y0 + 0.115 * HP, Y0 + 0.127 * HP, o, 'liso', OSCURO);
    q(U + 0.77 * W, U + 0.782 * W, Y0 + 0.2 * HP, Y0 + 0.8 * HP, o, 'liso', 0xdcd9d6);
    const rayos = [[1.12, 1.98, 1.05, 2.3], [1.0, 1.9, 0.78, 2.16], [0.95, 1.76, 0.65, 1.88], [0.96, 1.62, 0.7, 1.6], [1.27, 1.99, 1.33, 2.2]];
    for (const r of rayos) trazo([[r[0], r[1]], [r[2], r[3]]], false, 0.045, U, Y0, o, 0xdcd9d6);
    logo(0.27, 2.36, U, Y0);
  }

  // 2) LIQUIDACION 60% Dto
  {
    const u0 = 6.3, u1 = 11.1, U = u0 + m, o = 0.39;
    valla(u0, u1, NARANJA, false);
    circulo(U, 9);
    for (const f of [0.33, 0.63]) q(U + f * 4.54, U + f * 4.54 + 0.014, Y0, Y0 + HP, 0.384, 'liso', 0x246a55);
    texto('LIQUIDACIÓN', 0.88, 3.5, 2.12, 0.21, 0.04, U, Y0, o, BLANCO);
    glifo('6', 0.5, 0.54, 1.02, 1.43, 0.29, U, Y0, o, BLANCO);
    glifo('0', 1.56, 0.54, 1.06, 1.43, 0.29, U, Y0, o, BLANCO);
    trazo(elipse(2.92, 1.8, 0.14, 0.14, 14), true, 0.1, U, Y0, o, BLANCO);
    trazo(elipse(3.4, 1.45, 0.14, 0.14, 14), true, 0.1, U, Y0, o, BLANCO);
    trazo([[2.92, 1.29], [3.42, 1.98]], false, 0.1, U, Y0, o, BLANCO);
    glifo('D', 2.66, 0.6, 0.56, 0.62, 0.14, U, Y0, o, BLANCO);
    glifo('t', 3.24, 0.6, 0.29, 0.6, 0.125, U, Y0, o, BLANCO);
    glifo('O', 3.53, 0.59, 0.49, 0.48, 0.13, U, Y0, o, BLANCO);
    logo(1.02, 0.22, U, Y0);
    letraChica(U, 0.2, 1.28, 3.7, legales);
  }

  // 3) 70% board, which runs on past the right end of the lot
  {
    const u0 = L - 2.1 - m, U = u0 + m, o = 0.39;
    valla(u0, L, NARANJA, true);
    circulo(U, 2.1);
    q(U + 1.5, U + 1.514, Y0, Y0 + HP, 0.384, 'liso', 0x246a55);
    texto('LIQUI', 0.88, 1.98, 2.12, 0.21, 0.04, U, Y0, o, BLANCO);
    glifo('7', 0.55, 0.54, 0.98, 1.43, 0.28, U, Y0, o, BLANCO);
    trazo(arco(2.1, 1.255, 0.385, 0.57, 90, 270, 12), false, 0.29, U, Y0, o, BLANCO);
    logo(1.02, 0.22, U, Y0);
    letraChica(U, 0.2, 1.28, 2.1, [0.15, 0.09, 0.42]);
  }
}
