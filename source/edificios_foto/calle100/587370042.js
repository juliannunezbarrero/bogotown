export const medidas = { ancho: 10.4, fondo: 10.2, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x7b7772, OSCURO = 0x5d5b58, ROJO = 0xd3222a, VIDRIO = 0x3d484c;
  const MARCO = 0x34383a, AMAR = 0xf3b71e, BLANCO = 0xf4f1ea, GRIS = 0x9a9896, NEGRO = 0x1f1e1e;

  // ---------- helpers: plan outlines with rounded corners ----------
  function redondear(v, marcas, cerrado) {
    const r = [];
    for (let i = 0; i < v.length; i++) {
      if (marcas.indexOf(i) < 0) { r.push([v[i][0], v[i][1]]); continue; }
      const V = v[i], P = v[i - 1], N = v[(i + 1) % v.length], f = 0.42;
      const A = [V[0] + (P[0] - V[0]) * f, V[1] + (P[1] - V[1]) * f];
      const B = [V[0] + (N[0] - V[0]) * f, V[1] + (N[1] - V[1]) * f];
      for (let k = 0; k <= 4; k++) {
        const t = k / 4, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t;
        r.push([a * A[0] + b * V[0] + c * B[0], a * A[1] + b * V[1] + c * B[1]]);
      }
    }
    if (cerrado) r.push([r[0][0], r[0][1]]);
    return r;
  }
  function camino(pts) {
    const n = pts.length, seg = [], S = [0];
    for (let i = 0; i < n - 1; i++) {
      const dx = pts[i + 1][0] - pts[i][0], dz = pts[i + 1][1] - pts[i][1];
      const l = Math.hypot(dx, dz);
      seg.push([-dz / l, dx / l]);
      S.push(S[i] + l);
    }
    const nor = [];
    for (let i = 0; i < n; i++) {
      const a = seg[(i - 1 + n - 1) % (n - 1)], b = seg[i % (n - 1)];
      const x = a[0] + b[0], z = a[1] + b[1], l = Math.hypot(x, z) || 1;
      nor.push([x / l, z / l]);
    }
    return { pts, S, nor, L: S[n - 1] };
  }
  function en(c, s, off) {
    let i = 0;
    while (i < c.S.length - 2 && s > c.S[i + 1]) i++;
    const t = (s - c.S[i]) / (c.S[i + 1] - c.S[i]);
    const p = c.pts[i], q = c.pts[i + 1], m = c.nor[i], k = c.nor[i + 1];
    return [
      p[0] + (q[0] - p[0]) * t + (m[0] + (k[0] - m[0]) * t) * off,
      p[1] + (q[1] - p[1]) * t + (m[1] + (k[1] - m[1]) * t) * off
    ];
  }
  function cortes(c, s0, s1) {
    const r = [s0];
    for (const s of c.S) if (s > s0 + 0.01 && s < s1 - 0.01) r.push(s);
    r.push(s1);
    return r;
  }
  function banda(c, s0, s1, y0, y1, off, mat, col) {
    const k = cortes(c, s0, s1);
    for (let i = 0; i < k.length - 1; i++) {
      const a = en(c, k[i], off), b = en(c, k[i + 1], off);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  }
  function repisa(c, s0, s1, o0, o1, y, mat, col) {
    const k = cortes(c, s0, s1);
    for (let i = 0; i < k.length - 1; i++) {
      const a = en(c, k[i], o0), b = en(c, k[i + 1], o0), d = en(c, k[i + 1], o1), e = en(c, k[i], o1);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y, d[1]], [e[0], y, e[1]], mat, col);
    }
  }
  function losa(c, y, mat, col) {
    const cx = 4.8, cz = 5;
    for (let i = 0; i < c.pts.length - 1; i++) {
      const a = c.pts[i], b = c.pts[i + 1];
      cuad([cx, y, cz], [a[0], y, a[1]], [(a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2], [b[0], y, b[1]], mat, col);
    }
  }
  function vidriera(c, s0, s1, y0, y1, n, off) {
    banda(c, s0, s1, y0, y1, off, 'vidrio', VIDRIO);
    banda(c, s0, s1, y0, y0 + 0.06, off + 0.025, 'metal', MARCO);
    banda(c, s0, s1, y1 - 0.06, y1, off + 0.025, 'metal', MARCO);
    for (let i = 0; i <= n; i++) {
      const s = s0 + (s1 - s0 - 0.05) * i / n;
      banda(c, s, s + 0.05, y0, y1, off + 0.03, 'metal', MARCO);
    }
  }
  function persiana(c, s0, s1, y0, y1, paso, col, linea) {
    banda(c, s0, s1, y0, y1, 0.04, 'metal', col);
    for (let y = y0 + paso; y < y1 - 0.03; y += paso) banda(c, s0, s1, y, y + 0.025, 0.055, 'metal', linea);
  }

  // ---------- stroke lettering that follows the curved walls ----------
  const F = {
    A: ['0004242000'.slice(0, 8), '0222'], B: ['0004242000', '0222'], D: ['00041423211000'],
    E: ['24040020', '0212'], H: ['0004', '2024', '0222'], I: ['1014'], L: ['040020'],
    M: ['0004122420'], N: ['00042024'], O: ['0004242000'], P: ['0004242202'],
    R: ['0004242202', '1220'], S: ['002022020424'], T: ['1014', '0424'], U: ['04002024'],
    X: ['0024', '0420'], '2': ['042422020020'], '4': ['040222', '2420']
  };
  function texto(c, str, sIzq, ancho, y0, h, th, off, col) {
    const paso = ancho / str.length, w = paso * 0.68;
    for (let i = 0; i < str.length; i++) {
      const g = F[str[i]];
      if (!g) continue;
      for (const t of g) {
        for (let k = 0; k + 3 < t.length; k += 2) {
          const u0 = i * paso + (+t[k]) / 2 * w, v0 = y0 + (+t[k + 1]) / 4 * h;
          const u1 = i * paso + (+t[k + 2]) / 2 * w, v1 = y0 + (+t[k + 3]) / 4 * h;
          const l = Math.hypot(u1 - u0, v1 - v0);
          const ex = (u1 - u0) / l * th / 2, ey = (v1 - v0) / l * th / 2;
          const P = (u, v) => { const q = en(c, sIzq - u, off); return [q[0], v, q[1]]; };
          cuad(P(u0 - ex - ey, v0 - ey + ex), P(u1 + ex - ey, v1 + ey + ex),
               P(u1 + ex + ey, v1 + ey - ex), P(u0 - ex + ey, v0 - ey - ex), 'liso', col);
        }
      }
    }
  }

  // ---------- outlines ----------
  const vB = [[9.5, 0.5], [6.5, 0.5], [2.5, 1.6], [0.5, 4.3], [0.8, 7.8], [3.2, 9.8], [6.9, 9.6], [9.2, 7.0], [8.35, 2.4]];
  const vA = [[8.4, 1.9], [6.6, 0.5], [2.5, 1.55], [0.45, 4.3], [0.75, 7.8], [3.2, 9.75], [6.85, 9.55], [9.1, 7.0], [8.35, 2.4]];
  const vC = [[10.3, 0.02], [6.5, 0.02], [2.25, 1.23], [0.05, 4.2], [0.45, 8.0], [3.1, 10.13]];
  const B = camino(redondear(vB, [1, 2, 3, 4], true));
  const A = camino(redondear(vA, [1, 2, 3, 4], true));
  const C = redondear(vC, [1, 2, 3, 4], false);

  // ---------- volumes ----------
  caja(2.7, 8.1, 0, 5.2, 2.6, 8.0, 'concreto', OSCURO);
  banda(B, 0, B.L, 0, 3.1, 0, 'concreto', PIEDRA);
  losa(B, 3.1, 'concreto', 0x77736d);
  banda(A, 0, A.L, 3.1, 5.45, 0, 'concreto', PIEDRA);
  losa(A, 5.22, 'concreto', 0x6d6a66);

  // ---------- red canopy between floors ----------
  for (let i = 0; i < C.length - 1; i++) {
    const a = B.pts[i], b = B.pts[i + 1], d = C[i + 1], e = C[i];
    cuad([a[0], 3.17, a[1]], [b[0], 3.17, b[1]], [d[0], 3.04, d[1]], [e[0], 3.04, e[1]], 'liso', ROJO);
    cuad([a[0], 2.8, a[1]], [b[0], 2.8, b[1]], [d[0], 2.86, d[1]], [e[0], 2.86, e[1]], 'liso', 0xa81c22);
    cuad([e[0], 2.86, e[1]], [d[0], 2.86, d[1]], [d[0], 3.04, d[1]], [e[0], 3.04, e[1]], 'liso', ROJO);
  }
  for (const i of [0, C.length - 1]) {
    const a = B.pts[i], e = C[i];
    cuad([a[0], 2.8, a[1]], [e[0], 2.86, e[1]], [e[0], 3.04, e[1]], [a[0], 3.17, a[1]], 'liso', ROJO);
  }

  // ---------- ground floor ----------
  // grey blind panel by the right corner
  banda(B, 0.95, 2.15, 0.9, 2.05, 0.04, 'metal', 0x8b8789);
  banda(B, 0.9, 2.2, 2.03, 2.09, 0.06, 'metal', 0x6f6c6e);
  banda(B, 0.9, 2.2, 0.86, 0.92, 0.06, 'metal', 0x6f6c6e);
  banda(B, 1.18, 1.32, 1.75, 1.95, 0.055, 'liso', BLANCO);

  // andatti poster
  banda(B, 2.5, 6.0, 0.12, 2.24, 0.03, 'metal', 0xd8d4c8);
  banda(B, 2.55, 5.95, 0.17, 2.19, 0.05, 'liso', AMAR);
  texto(B, 'ANDATTI', 5.6, 1.15, 1.76, 0.2, 0.045, 0.065, NEGRO);
  texto(B, 'TODOS LOS DIAS', 5.7, 1.4, 1.53, 0.12, 0.028, 0.065, NEGRO);
  for (let i = 0; i < 4; i++) {
    const s = 4.35 + i * 0.36, y = 0.58 + i * 0.06;
    banda(B, s, s + 0.31, y, y + 0.6, 0.065, 'liso', NEGRO);
    banda(B, s + 0.06, s + 0.25, y + 0.24, y + 0.36, 0.08, 'liso', 0xd9cfb8);
  }
  texto(B, 'PRUEBALOS', 4.0, 1.25, 1.66, 0.19, 0.045, 0.065, NEGRO);
  texto(B, 'PARA DARLE MAS', 4.1, 1.45, 1.36, 0.17, 0.035, 0.065, NEGRO);
  texto(B, 'SABOR A TU RUTINA', 4.1, 1.48, 1.07, 0.17, 0.032, 0.065, NEGRO);
  banda(B, 2.75, 3.95, 0.76, 0.93, 0.065, 'liso', NEGRO);

  // roller shutter
  persiana(B, 6.1, 7.2, 0.02, 2.2, 0.14, GRIS, 0x747270);

  // shop entrance on the rounded corner
  banda(B, 7.5, 9.55, 0, 2.35, 0.03, 'metal', 0x2c2b2b);
  vidriera(B, 7.6, 9.45, 0.04, 2.25, 4, 0.05);
  banda(B, 7.6, 9.45, 2.0, 2.2, 0.09, 'liso', ROJO);
  banda(B, 8.48, 8.52, 0.9, 1.35, 0.12, 'metal', 0xc8c8c8);
  // posters and side window on the left curve
  banda(B, 9.65, 10.1, 0.9, 1.9, 0.05, 'liso', ROJO);
  banda(B, 9.72, 10.03, 1.35, 1.75, 0.065, 'liso', BLANCO);
  vidriera(B, 10.4, 12.5, 0.7, 2.25, 4, 0.04);

  // rear and right side, ground floor
  const bl = B.L - 2.22;
  vidriera(B, bl - 1.7, bl - 0.7, 1.6, 2.3, 2, 0.03);
  banda(B, bl - 4.1, bl - 3.1, 0, 2.15, 0.04, 'metal', 0x54565a);
  banda(B, bl - 3.32, bl - 3.24, 0.95, 1.1, 0.06, 'metal', 0xc0c0c0);

  // ---------- upper floor: ribbon glazing ----------
  vidriera(A, 0.3, 1.95, 3.22, 4.62, 2, 0.03);
  vidriera(A, 2.1, 6.2, 3.22, 4.62, 4, 0.03);
  persiana(A, 6.25, 6.6, 3.22, 4.55, 0.1, 0xb4b2ae, 0x7e7c79);
  persiana(A, 6.98, 7.33, 3.22, 4.55, 0.1, 0xb4b2ae, 0x7e7c79);
  vidriera(A, 7.4, 12.3, 3.22, 4.62, 5, 0.03);

  // ---------- red fascia ----------
  const fin = 12.9;
  banda(A, 0, fin, 4.55, 5.5, 0.13, 'liso', ROJO);
  repisa(A, 0, fin, 0, 0.13, 4.55, 'liso', 0xa81c22);
  repisa(A, 0, fin, -0.08, 0.13, 5.5, 'liso', 0xb81f26);
  banda(A, 0, fin, 5.22, 5.5, -0.08, 'concreto', OSCURO);
  for (const s of [0, fin]) {
    const a = en(A, s, -0.08), b = en(A, s, 0.13);
    cuad([a[0], 4.55, a[1]], [b[0], 4.55, b[1]], [b[0], 5.5, b[1]], [a[0], 5.5, a[1]], 'liso', ROJO);
  }
  // grey coping on the rest of the perimeter
  banda(A, fin, A.L, 5.3, 5.47, 0.05, 'concreto', 0x8a8680);
  repisa(A, fin, A.L, -0.08, 0.05, 5.47, 'concreto', 0x8a8680);
  repisa(A, fin, A.L, 0, 0.05, 5.3, 'concreto', 0x6d6a66);

  // OXXO signs
  function oxxo(s0, s1) {
    const w = s1 - s0;
    banda(A, s0, s1, 4.58, 5.52, 0.16, 'liso', BLANCO);
    banda(A, s0 + 0.03, s1 - 0.03, 4.61, 5.49, 0.175, 'liso', AMAR);
    banda(A, s0 + 0.03, s1 - 0.03, 4.74, 5.36, 0.19, 'liso', ROJO);
    texto(A, 'OXXO', s1 - w * 0.1, w * 0.87, 4.85, 0.4, 0.1, 0.21, BLANCO);
  }
  oxxo(0.15, 1.85);
  oxxo(6.75, 8.55);

  // 24 HORAS
  texto(A, '24', 4.65, 0.72, 4.96, 0.37, 0.085, 0.15, BLANCO);
  texto(A, 'HORAS', 4.68, 0.76, 4.7, 0.15, 0.035, 0.15, BLANCO);

  // ---------- upper floor: right side and rear windows ----------
  const al = A.L - 0.5;
  vidriera(A, al - 1.9, al - 0.7, 3.75, 4.65, 2, 0.03);
  vidriera(A, al - 3.9, al - 2.7, 3.75, 4.65, 2, 0.03);
  const at = al - 4.66 - 3.4;
  vidriera(A, at + 0.9, at + 2.4, 3.75, 4.65, 2, 0.03);
  vidriera(A, at - 2.6, at - 1.1, 3.75, 4.65, 2, 0.03);

  // ---------- black water tank on the roof ----------
  const tx = 4.5, tz = 3.9, N = 14;
  caja(tx - 0.5, tx + 0.5, 5.15, 5.5, tz - 0.5, tz + 0.5, 'concreto', OSCURO);
  const aro = (r, y, i) => {
    const t = i / N * Math.PI * 2;
    return [tx + r * Math.cos(t), y, tz + r * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    const cono = (r0, y0, r1, y1, col) =>
      cuad(aro(r0, y0, i), aro(r0, y0, i + 1), aro(r1, y1, i + 1), aro(r1, y1, i), 'liso', col);
    cono(0.44, 5.5, 0.56, 6.5, 0x29292a);
    cono(0.56, 6.5, 0.63, 6.5, 0x202021);
    cono(0.63, 6.5, 0.63, 6.62, 0x343435);
    cono(0.63, 6.62, 0.12, 6.74, 0x2c2c2d);
  }
  caja(tx - 0.12, tx + 0.12, 6.66, 6.75, tz - 0.12, tz + 0.12, 'liso', 0x2c2c2d);
}
