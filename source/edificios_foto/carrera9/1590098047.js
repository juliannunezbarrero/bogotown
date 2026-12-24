export const medidas = { ancho: 51.5, fondo: 25.6, alto: 28.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x2e2e31, BANDA = 0x232833, JUNTA = 0x0b0c10, MARCO = 0x15161a;
  const VID = 0x5f6d79, CORT = 0xbfc6ca, VLOCAL = 0x55626a, SOFITO = 0x17181b;

  // ---------- curved footprint: [x, z, fillet cut, fillet segments] ----------
  const V = [
    [2.1, 24.1, 0.7, 1], [0.7, 23.3, 0.8, 1], [0.0, 21.4, 1.0, 2], [1.1, 19.4, 1.2, 2],
    [18.3, 8.6, 8.0, 4], [38.2, 0.0, 3.2, 6], [43.3, 5.8, 2.5, 2], [46.7, 11.1, 3.0, 2],
    [51.5, 23.2, 0.6, 1], [51.2, 24.5, 0.6, 1], [49.7, 25.6, 0.8, 1], [16.6, 25.6, 0, 0]
  ];
  const pts = [], medio = [];
  for (let i = 0; i < V.length; i++) {
    const v = V[i], a = V[(i + V.length - 1) % V.length], b = V[(i + 1) % V.length];
    const n = v[3];
    medio.push(pts.length + n / 2);
    if (n === 0) { pts.push([v[0], v[1]]); continue; }
    const la = Math.hypot(a[0] - v[0], a[1] - v[1]), lb = Math.hypot(b[0] - v[0], b[1] - v[1]);
    const A = [v[0] + (a[0] - v[0]) * v[2] / la, v[1] + (a[1] - v[1]) * v[2] / la];
    const B = [v[0] + (b[0] - v[0]) * v[2] / lb, v[1] + (b[1] - v[1]) * v[2] / lb];
    for (let k = 0; k <= n; k++) {
      const t = k / n, u = 1 - t;
      pts.push([
        u * u * A[0] + 2 * u * t * v[0] + t * t * B[0],
        u * u * A[1] + 2 * u * t * v[1] + t * t * B[1]
      ]);
    }
  }
  const N = pts.length, nor = [], L = [0], mit = [];
  for (let i = 0; i < N; i++) {
    const a = pts[i], b = pts[(i + 1) % N];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    nor.push([-dz / l, dx / l]);
    L.push(L[i] + l);
  }
  for (let i = 0; i < N; i++) {
    const p = nor[(i + N - 1) % N], q = nor[i], d = 1 + p[0] * q[0] + p[1] * q[1];
    mit.push([(p[0] + q[0]) / d, (p[1] + q[1]) / d]);
  }
  const T = L[N];
  const K = medio.map(m => {
    const i = Math.floor(m), f = m - i;
    return L[i] + (L[i + 1] - L[i]) * f;
  });
  // vertex i, moved inwards by o
  const vert = (i, o) => {
    const k = i % N;
    return [pts[k][0] + mit[k][0] * o, pts[k][1] + mit[k][1] * o];
  };
  // point at arc length s, moved inwards by o
  const P = (s, o) => {
    let i = 0;
    while (i < N - 1 && s > L[i + 1]) i++;
    const t = (s - L[i]) / (L[i + 1] - L[i]);
    const a = vert(i, o), b = vert(i + 1, o);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  // flat panel between two arc positions
  const q = (s0, s1, y0, y1, o, mat, col) => {
    const a = P(s0, o), b = P(s1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  // panel following the curve
  const tira = (s0, s1, y0, y1, o, mat, col) => {
    for (let i = 0; i < N; i++) {
      const a = Math.max(s0, L[i]), b = Math.min(s1, L[i + 1]);
      if (b - a > 0.005) q(a, b, y0, y1, o, mat, col);
    }
  };
  // horizontal ring between two offsets
  const anillo = (y, o0, o1, mat, col) => {
    for (let i = 0; i < N; i++) {
      const a = vert(i, o0), b = vert(i + 1, o0), c = vert(i + 1, o1), d = vert(i, o1);
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
    }
  };

  // ---------- massing ----------
  const PB = 3.9, PISO = 2.7, HB = 1.15, NP = 8;
  const TOP = PB + PISO * NP + HB, YR = 25.7;
  const W = 0.5, OM = 0.46, OV = 0.43;
  caja(18.5, 44, 0, YR - 0.01, 10, 25, 'liso', MURO);
  tira(0, T, 0, TOP, W, 'liso', MURO);
  for (let i = 0; i < Math.floor(N / 2); i++) {
    const a = vert(i, W), b = vert(i + 1, W), c = vert(N - 2 - i, W), d = vert(N - 1 - i, W);
    if (N - 2 - i <= i) break;
    cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', 0x77777a);
  }

  // ---------- projecting panelled bands ----------
  const nj = Math.floor(K[8] / 1.3);
  for (let f = 0; f <= NP; f++) {
    const y = PB + PISO * f;
    tira(0, T, y, y + HB, 0.06, 'metal', BANDA);
    anillo(y, 0.06, W, 'liso', f === 0 ? 0xd0cfca : SOFITO);
    anillo(y + HB, 0.06, W, 'metal', 0x14161b);
    for (let k = 1; k <= nj; k++) {
      const s = k * K[8] / nj;
      q(s - 0.012, s + 0.012, y, y + HB, 0.045, 'liso', JUNTA);
    }
  }

  // ---------- upper windows ----------
  const S0 = K[3], R = K[5];
  const win = (s, w, ventDer, y, cort) => {
    const g = 0.07, v = 0.42, yt = y + 0.42, y1 = y + 1.5;
    const col = cort ? CORT : VID;
    q(s, s + w, y + 0.04, y1, OM, 'metal', MARCO);
    q(s + g, s + w - g, y + 0.1, yt - 0.04, OV, 'vidrio', col);
    if (ventDer) {
      q(s + g, s + w - v - 2 * g, yt + 0.03, y1 - g, OV, 'vidrio', col);
      q(s + w - v - g, s + w - g, yt + 0.05, y1 - g, OV, 'vidrio', VID);
    } else {
      q(s + v + 2 * g, s + w - g, yt + 0.03, y1 - g, OV, 'vidrio', col);
      q(s + g, s + g + v, yt + 0.05, y1 - g, OV, 'vidrio', VID);
    }
  };
  const esquina = (s0, s1, n, y, cort) => {
    tira(s0, s1, y + 0.04, y + 1.5, OM, 'metal', MARCO);
    const d = (s1 - s0) / n;
    for (let i = 0; i < n; i++)
      tira(s0 + i * d + 0.05, s0 + (i + 1) * d - 0.05, y + 0.1, y + 1.43, OV, 'vidrio', cort ? CORT : VID);
  };
  const pasoD = (K[8] - R - 4.2) / 7;
  for (let f = 0; f < NP; f++) {
    const y = PB + HB + PISO * f;
    for (let i = 0; i < 11; i++) {
      const der = i % 2 === 1;
      const w = i === 10 ? 1.5 : (der ? 2.25 : 2.1);
      // pairs mirror each other: large pane + vent, vent + large pane
      const ventDer = i < 6 ? !der : der;
      win(S0 + 3.2 + i * 3.36, w, ventDer, y, (i * 3 + f * 5) % 7 < 4);
    }
    esquina(S0 - 2.6, S0 + 1.6, 4, y, f % 3 !== 2);
    esquina(R - 2.2, R + 2.4, 4, y, f % 3 !== 1);
    for (let i = 0; i < 7; i++)
      win(R + 3.9 + i * pasoD, 2.05, i % 2 === 0, y, (i * 2 + f * 3) % 5 < 2);
    for (let i = 0; i < 9; i++)
      ventana('fondo', 18.5 + i * 3.3, 20.6 + i * 3.3, y + 0.05, y + 1.5, 25.1,
        { vidrio: (i + f) % 3 ? VID : CORT, marco: MARCO, nx: 2 });
  }

  // ---------- ground floor shopfronts ----------
  // anchos: pane widths; negative = door reaching the floor
  const local = (s0, anchos) => {
    let tot = 0;
    for (const a of anchos) tot += Math.abs(a);
    tira(s0, s0 + tot, 0.02, 3.88, OM, 'metal', MARCO);
    tira(s0 + 0.05, s0 + tot - 0.05, 3.64, 3.84, OV, 'metal', 0x3b3d40);
    let s = s0;
    for (const a of anchos) {
      const w = Math.abs(a), base = a < 0 ? 0.06 : 0.55;
      if (a > 0) tira(s, s + w, 0.02, 0.48, OV + 0.01, 'liso', MURO);
      tira(s + 0.05, s + w - 0.05, base, 2.38, OV, 'vidrio', VLOCAL);
      tira(s + 0.05, s + w - 0.05, 2.46, 3.56, OV, 'vidrio', VLOCAL);
      if (a < 0) {
        const m = s + w / 2;
        q(m - 0.02, m + 0.02, 0.06, 2.38, 0.42, 'metal', MARCO);
        q(m - 0.15, m - 0.1, 0.85, 1.65, 0.41, 'metal', 0xc9cbcc);
        q(m + 0.1, m + 0.15, 0.85, 1.65, 0.41, 'metal', 0xc9cbcc);
      }
      s += w;
    }
  };
  local(S0 - 2.6, [1.1, 1.1, 1.1, 1.1]);
  local(S0 + 3.3, [1.35, -2.2, 1.1, 1.1]);
  local(S0 + 9.4, [1, 1, 1]);
  local(S0 + 14.6, [1.1, 1.1, -1.7]);
  local(S0 + 18.9, [1.15, 1.15, 1.2, 1.2]);
  local(S0 + 24.1, [1.3, 1.3, -1.3, 0.9]);
  local(S0 + 29.9, [1.15, 1.15, 1.2, 1.2]);
  const ini = S0 + 36.7;
  local(ini, [-2]);
  const pe = (R + 3.5 - ini - 2) / 6;
  local(ini + 2, [pe, pe, pe, pe, pe, pe]);
  local(R + 7.5, [1.2, 1.2, 1.2]);
  local(R + 14, [1.2, 1.2, 1.2]);
  // service door on the right side
  q(R + 20, R + 21.2, 0.02, 2.3, OM, 'metal', 0x3d4045);
  // rear: garage door and service windows
  pano('fondo', 22, 27, 0.02, 2.8, 25.13, 'metal', 0x4a4d52);
  for (let k = 1; k < 6; k++) pano('fondo', 22, 27, k * 0.46, k * 0.46 + 0.03, 25.15, 'liso', 0x25272a);
  pano('fondo', 30, 31.1, 0.02, 2.3, 25.13, 'metal', 0x3d4045);
  for (let i = 0; i < 4; i++)
    ventana('fondo', 34 + i * 3.2, 36 + i * 3.2, 1.6, 2.9, 25.1, { vidrio: VLOCAL, marco: MARCO, nx: 2 });

  // ---------- signs, drawn on the oblique facade ----------
  const LET = {
    S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.22, 0.32, 0.78, 0.32]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    D: [[0, 0, 0, 1], [0, 1, 0.9, 0.8], [0.9, 0.8, 0.9, 0.2], [0.9, 0.2, 0, 0]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.85, 0.5], [0, 0, 1, 0]],
    V: [[0, 1, 0.5, 0], [0.5, 0, 1, 1]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]]
  };
  const trazo = (s0, y0, s1, y1, t, o, col) => {
    const l = Math.hypot(s1 - s0, y1 - y0), ux = (s1 - s0) / l * t / 2, uy = (y1 - y0) / l * t / 2;
    const c = (s, y) => { const p = P(s, o); return [p[0], y, p[1]]; };
    cuad(c(s0 - ux - uy, y0 - uy + ux), c(s1 + ux - uy, y1 + uy + ux),
      c(s1 + ux + uy, y1 + uy - ux), c(s0 - ux + uy, y0 - uy - ux), 'liso', col);
  };
  const texto = (txt, s, y, w, h, paso, t, o, col) => {
    for (let i = 0; i < txt.length; i++) {
      const g = LET[txt[i]];
      if (!g) continue;
      const x = s + i * paso;
      for (const e of g) trazo(x + e[0] * w, y + e[1] * h, x + e[2] * w, y + e[3] * h, t, o, col);
    }
  };
  tira(S0 + 12.9, S0 + 18.6, 2.5, 3.65, 0.38, 'liso', 0xc9695a);
  texto('SALA DE VENTAS', S0 + 13.2, 2.8, 0.26, 0.55, 0.375, 0.085, 0.36, 0xf6f1ec);
  // small red hanging sign below it
  q(S0 + 14.8, S0 + 15.5, 1.05, 2.3, 0.4, 'liso', 0xc4303a);
  q(S0 + 14.9, S0 + 15.4, 1.7, 1.78, 0.385, 'liso', 0xf4eeee);
  q(S0 + 14.9, S0 + 15.4, 1.5, 1.58, 0.385, 'liso', 0xf4eeee);
  // VOU logo on the lobby glass
  const lg = S0 + 25.4, ORO = 0xb39a5c;
  trazo(lg - 0.55, 2.0, lg, 2.8, 0.05, 0.41, ORO);
  trazo(lg, 2.8, lg + 0.55, 2.0, 0.05, 0.41, ORO);
  trazo(lg - 0.55, 2.0, lg + 0.55, 2.0, 0.05, 0.41, ORO);
  texto('VOU', lg - 0.42, 1.5, 0.22, 0.3, 0.31, 0.045, 0.41, ORO);

  // ---------- rooftop ----------
  caja(25, 32, YR - 0.05, 27.95, 14.5, 20, 'liso', 0x3a3a3d);
  caja(24.85, 32.15, 27.95, 28.1, 14.35, 20.15, 'concreto', 0x6d6d70);
  pano('der', 16, 17, YR, 27.8, 32.03, 'metal', 0x55585c);
  caja(35, 37, YR - 0.05, 26.8, 14, 15.6, 'metal', 0x9a9da0);
  caja(38.2, 40.2, YR - 0.05, 26.8, 14, 15.6, 'metal', 0x9a9da0);
  caja(17, 18.6, YR - 0.05, 26.6, 17, 18.6, 'metal', 0x9a9da0);
}
