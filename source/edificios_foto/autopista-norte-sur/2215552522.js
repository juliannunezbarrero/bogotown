export const medidas = { ancho: 11.1, fondo: 14.2, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb9bcc2, GRISCL = 0xc9cbcf, NEGRO = 0x232428, PANEL = 0x2a2b30, FONDO = 0x0d0d10;
  const BLANCO = 0xf1f0ec, NARANJA = 0xdc9a3c, BEIGE = 0xc9c3b2;
  const YB = 3.45, YP = 4.25, YT = 7.58, H = 7.9, YR = 5.2;

  // Oblique facade frames: s = along the facade (left to right), d = outwards
  const F = { ox: 0, oz: 0, ux: 0.9857, uz: 0.1687, nx: 0.1687, nz: -0.9857, L: 11.2 };
  const R = { ox: 11.04, oz: 1.89, ux: -0.0082, uz: 0.99997, nx: 0.99997, nz: 0.0082, L: 12.2 };
  const P = (f, s, y, d) => [
    Math.min(11.1, Math.max(0, f.ox + f.ux * s + f.nx * d)), y,
    Math.min(14.2, f.oz + f.uz * s + f.nz * d)];
  const quad = (f, a0, a1, y0, y1, d, m, c) =>
    cuad(P(f, a0, y0, d), P(f, a1, y0, d), P(f, a1, y1, d), P(f, a0, y1, d), m, c);
  const box = (f, a0, a1, y0, y1, d0, d1, m, c) => {
    quad(f, a0, a1, y0, y1, d1, m, c);
    quad(f, a0, a1, y0, y1, d0, m, c);
    cuad(P(f, a0, y0, d0), P(f, a0, y0, d1), P(f, a0, y1, d1), P(f, a0, y1, d0), m, c);
    cuad(P(f, a1, y0, d0), P(f, a1, y0, d1), P(f, a1, y1, d1), P(f, a1, y1, d0), m, c);
    cuad(P(f, a0, y1, d0), P(f, a1, y1, d0), P(f, a1, y1, d1), P(f, a0, y1, d1), m, c);
    cuad(P(f, a0, y0, d0), P(f, a1, y0, d0), P(f, a1, y0, d1), P(f, a0, y0, d1), m, c);
  };
  // Raised stroke between two points of the facade
  const trazo = (f, x0, y0, x1, y1, w, d0, d1, c) => {
    const l = Math.hypot(x1 - x0, y1 - y0);
    const tx = (x1 - x0) / l, ty = (y1 - y0) / l, e = w * 0.22, h = w / 2;
    const q = [
      [x0 - tx * e - ty * h, y0 - ty * e + tx * h],
      [x1 + tx * e - ty * h, y1 + ty * e + tx * h],
      [x1 + tx * e + ty * h, y1 + ty * e - tx * h],
      [x0 - tx * e + ty * h, y0 - ty * e - tx * h]];
    const a = q.map(p => P(f, p[0], p[1], d0)), b = q.map(p => P(f, p[0], p[1], d1));
    cuad(b[0], b[1], b[2], b[3], 'liso', c);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(a[i], a[j], b[j], b[i], 'liso', c);
    }
  };

  // ---------- Main volume ----------
  const base = [[0, 0.41], [10.64, 2.23], [10.54, 14.09], [0, 14.2]];
  const cols = [FONDO, FONDO, BEIGE, BEIGE];
  for (let i = 0; i < 4; i++) {
    const a = base[i], b = base[(i + 1) % 4];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], YR, b[1]], [a[0], YR, a[1]], i < 2 ? 'liso' : 'concreto', cols[i]);
  }
  cuad([0, YR, 0.41], [10.64, YR, 2.23], [10.54, YR, 14.09], [0, YR, 14.2], 'concreto', 0x8d8b86);
  // Low parapets on the party walls
  caja(0, 0.18, YR - 0.1, YR + 0.45, 0.45, 14.1, 'concreto', BEIGE);
  caja(0.05, 10.6, YR - 0.1, YR + 0.45, 13.88, 14.06, 'concreto', BEIGE);

  // ---------- Ground floor ----------
  const vanosF = [[0.85, 2.65], [3.45, 5.1], [5.9, 7.75], [8.65, 10.35]];
  const vanosR = [[0.6, 2.75], [3.45, 5.05], [5.8, 7.6], [8.6, 10.5]];
  const pilares = (f, v) => {
    let s = 0;
    for (const o of v) { box(f, s, o[0], 0, 3.05, -0.45, -0.05, 'liso', NEGRO); s = o[1]; }
    box(f, s, f.L, 0, 3.05, -0.45, -0.05, 'liso', NEGRO);
    box(f, 0, f.L, 2.95, YB + 0.02, -0.45, -0.04, 'liso', 0x1d1e21);
  };
  pilares(F, vanosF);
  pilares(R, vanosR);

  const vitrina = (f, a, b) => {
    box(f, a, b, 0, 0.16, -0.42, -0.12, 'liso', NEGRO);
    quad(f, a, b, 0.14, 2.97, -0.32, 'vidrio', 0x9fb3b0);
    const m = (a + b) / 2, c = 0xd2d5d6;
    box(f, a, a + 0.06, 0.14, 2.97, -0.34, -0.26, 'metal', c);
    box(f, b - 0.06, b, 0.14, 2.97, -0.34, -0.26, 'metal', c);
    box(f, m - 0.03, m + 0.03, 0.14, 2.97, -0.34, -0.26, 'metal', c);
    box(f, a, b, 0.14, 0.21, -0.34, -0.26, 'metal', c);
    box(f, a, b, 2.72, 2.97, -0.4, -0.18, 'metal', 0xb9bbbd);
  };
  for (const o of vanosF) vitrina(F, o[0], o[1]);
  vitrina(R, vanosR[3][0], vanosR[3][1]);
  box(R, 9.42, 9.46, 0.95, 1.5, -0.33, -0.2, 'metal', 0xe0e0e0);
  box(R, 9.64, 9.68, 0.95, 1.5, -0.33, -0.2, 'metal', 0xe0e0e0);

  // Roller shutters on the side street
  for (let k = 0; k < 3; k++) {
    const a = vanosR[k][0], b = vanosR[k][1], n = 20, h = 2.97 / n;
    for (let i = 0; i < n; i++) {
      const y = i * h;
      cuad(P(R, a, y, -0.21), P(R, b, y, -0.21), P(R, b, y + h * 0.8, -0.25), P(R, a, y + h * 0.8, -0.25), 'liso', 0xd3d4d6);
      cuad(P(R, a, y + h * 0.8, -0.25), P(R, b, y + h * 0.8, -0.25), P(R, b, y + h, -0.21), P(R, a, y + h, -0.21), 'liso', 0x9fa1a5);
    }
  }
  // Blue graffiti on the first shutter
  const graf = [[0.75, 1.5], [0.95, 2.0], [1.0, 1.45], [1.25, 1.95], [1.3, 1.5], [1.55, 1.85], [1.6, 1.4], [1.85, 2.05], [1.95, 1.5], [2.2, 1.9], [2.25, 1.45], [2.55, 1.75]];
  for (let i = 0; i < graf.length - 1; i++)
    trazo(R, graf[i][0], graf[i][1], graf[i + 1][0], graf[i + 1][1], 0.045, -0.26, -0.2, 0x4d7295);

  // Small street plate next to the corner
  box(F, 10.45, 10.95, 3.08, 3.32, -0.06, -0.01, 'liso', 0xe4e5e2);

  // ---------- Grey upper frame ----------
  const marco = (f) => {
    box(f, 0, f.L, YB, YP, -0.45, 0, 'liso', GRISCL);
    box(f, 0, f.L, YT, H, -0.42, 0, 'liso', GRIS);
  };
  marco(F);
  marco(R);
  box(F, 0, 0.5, YP, YT, -0.6, 0, 'liso', GRIS);
  box(F, 0.5, 2.85, YP, YT, -0.42, -0.06, 'liso', GRIS);
  box(F, 2.85, 3.4, YP, YT, -0.42, 0, 'liso', GRIS);
  box(R, 7.95, 8.55, YP, YT, -0.42, 0, 'liso', GRIS);
  box(R, 8.55, 11.7, YP, YT, -0.42, -0.06, 'liso', GRIS);
  box(R, 11.7, 12.2, YP, YT, -0.6, 0, 'liso', GRIS);

  // ---------- Perforated black screens (real openings) ----------
  const fr = (v) => v - Math.floor(v);
  const azar = (i, j, k) => fr(Math.sin(i * 12.9898 + j * 78.233 + k * 37.719) * 43758.5453);
  const celosia = (f, a0, a1, dens, k) => {
    const nx = Math.round((a1 - a0) / 0.205), ny = 16;
    const w = (a1 - a0) / nx, h = (YT - YP) / ny, g = 0.045;
    for (let j = 0; j < ny; j++) {
      const y = YP + j * h;
      quad(f, a0, a1, y, y + g, -0.25, 'liso', PANEL);
      let s = a0;
      for (let i = 0; i < nx; i++) {
        const u = (i + 0.5) / nx, v = (j + 0.5) / ny;
        const r = 0.55 * azar(Math.floor(i / 2), Math.floor(j / 2), k) + 0.45 * azar(i, j, k + 5);
        if (i > 0 && i < nx - 1 && r < dens(u, v)) {
          const x = a0 + i * w;
          quad(f, s, x + g / 2, y + g, y + h, -0.25, 'liso', PANEL);
          s = x + w - g / 2;
        }
      }
      quad(f, s, a1, y + g, y + h, -0.25, 'liso', PANEL);
    }
  };
  celosia(F, 3.4, 10.99, (u, v) => {
    if (v < 0.25) return 0.45;
    if (v < 0.62) return u > 0.9 ? 0.45 : (u < 0.12 ? 0.33 : 0.1);
    return u > 0.78 ? 0.6 : (u > 0.55 ? 0.44 : 0.33);
  }, 1);
  celosia(R, 0.21, 7.95, (u, v) => {
    if (v < 0.25) return u > 0.4 ? 0.46 : 0.3;
    if (v < 0.6) return u < 0.08 || u > 0.9 ? 0.48 : 0.12;
    return u < 0.3 ? 0.58 : (u > 0.65 ? 0.62 : 0.42);
  }, 2);
  // Steel posts holding the screens above the roof
  for (const s of [5.3, 7.2, 9.1]) box(F, s, s + 0.07, YR - 0.05, YT + 0.05, -0.42, -0.3, 'metal', 0x2c2d30);
  for (const s of [2.1, 4.1, 6.1]) box(R, s, s + 0.07, YR - 0.05, YT + 0.05, -0.42, -0.3, 'metal', 0x2c2d30);

  // ---------- Raised "vertihome" lettering ----------
  const arco = (a0, a1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      r.push([0.36 + 0.36 * Math.cos(t), 0.5 + 0.38 * Math.sin(t)]);
    }
    return r;
  };
  const letraE = { a: 1.05, l: [[[0.04, 0.5], [0.7, 0.5]], arco(0, 310, 8)] };
  const letras = [
    { a: 1.02, l: [[[0, 0.9], [0.35, 0.12], [0.7, 0.9]]] },
    letraE,
    { a: 0.75, l: [[[0, 0.06], [0, 0.94]], [[0, 0.6], [0.18, 0.84], [0.42, 0.88]]] },
    { a: 0.85, l: [[[0.22, 1.3], [0.22, 0.2], [0.48, 0.12]], [[0, 0.88], [0.48, 0.88]]] },
    { a: 0.4, l: [[[0, 0.06], [0, 0.9]], [[0, 1.2], [0, 1.32]]] },
    { a: 0.97, l: [[[0, 0.06], [0, 1.38]], [[0, 0.62], [0.28, 0.88], [0.58, 0.68], [0.58, 0.06]]] },
    { a: 1.07, l: [arco(0, 360, 10)] },
    { a: 1.37, l: [[[0, 0.06], [0, 0.9]], [[0, 0.68], [0.25, 0.88], [0.5, 0.68], [0.5, 0.06]], [[0.5, 0.68], [0.75, 0.88], [1, 0.68], [1, 0.06]]] },
    letraE
  ];
  const rotulo = (f, s0, y0, sx, sy, w, d0, d1, c1, c2) => {
    let s = s0;
    letras.forEach((le, n) => {
      for (const pl of le.l)
        for (let i = 0; i < pl.length - 1; i++)
          trazo(f, s + pl[i][0] * sx, y0 + pl[i][1] * sy, s + pl[i + 1][0] * sx, y0 + pl[i + 1][1] * sy, w, d0, d1, n < 5 ? c1 : c2);
      s += le.a * sx;
    });
  };
  rotulo(F, 4.55, 5.1, 0.65, 0.78, 0.18, -0.27, -0.06, BLANCO, NARANJA);
  rotulo(R, 0.85, 5.1, 0.73, 0.8, 0.195, -0.27, -0.06, 0xe3e4e6, NARANJA);

  // Curved roof emblem above the letters
  const emblema = (f, s0, an, y0, al, c) => {
    const sup = [[0, 0.03], [0.12, 0.17], [0.25, 0.45], [0.35, 0.8], [0.42, 1], [0.5, 0.82], [0.63, 0.5], [0.8, 0.24], [1, 0.1]];
    const inf = [[0, 0], [0.12, 0.08], [0.25, 0.27], [0.35, 0.55], [0.42, 0.72], [0.5, 0.55], [0.63, 0.28], [0.8, 0.12], [1, 0.06]];
    const q = (p, d) => P(f, s0 + p[0] * an, y0 + p[1] * al, d);
    for (let i = 0; i < sup.length - 1; i++) {
      cuad(q(inf[i], -0.06), q(inf[i + 1], -0.06), q(sup[i + 1], -0.06), q(sup[i], -0.06), 'liso', c);
      cuad(q(sup[i], -0.27), q(sup[i + 1], -0.27), q(sup[i + 1], -0.06), q(sup[i], -0.06), 'liso', c);
      cuad(q(inf[i], -0.27), q(inf[i + 1], -0.27), q(inf[i + 1], -0.06), q(inf[i], -0.06), 'liso', c);
    }
  };
  emblema(F, 5.0, 4.4, 6.3, 0.98, BLANCO);
  emblema(R, 1.7, 4.4, 6.35, 0.98, 0xc3c5c9);

  // ---------- Hanging banners ----------
  // Main street: Christmas banner
  box(F, 0.5, 2.85, 3.2, 7.45, -0.07, 0.03, 'liso', 0xcfc2aa);
  quad(F, 1.95, 2.8, 4.3, 7.35, 0.036, 'liso', 0xddd8cc);
  quad(F, 2.1, 2.7, 4.6, 7.2, 0.042, 'liso', 0xb9c0c2);
  quad(F, 0.52, 2.83, 3.22, 3.85, 0.036, 'liso', 0xb99a72);
  for (let i = 0; i < 5; i++) {
    const y = 4.15 + i * 0.43, w = 0.44 - i * 0.075;
    cuad(P(F, 0.98 - w, y, 0.045), P(F, 0.98 + w, y, 0.045), P(F, 0.98 + w * 0.35, y + 0.52, 0.045), P(F, 0.98 - w * 0.35, y + 0.52, 0.045), 'liso', i % 2 ? 0x4a4a30 : 0x3c4029);
    quad(F, 0.98 - w * 0.5, 0.98 - w * 0.5 + 0.07, y + 0.1, y + 0.17, 0.052, 'liso', 0xb5382c);
    quad(F, 0.98 + w * 0.3, 0.98 + w * 0.3 + 0.07, y + 0.2, y + 0.27, 0.052, 'liso', 0xd9b45a);
  }
  quad(F, 0.93, 1.03, 3.85, 4.17, 0.045, 'liso', 0x5b4330);
  box(F, 1.2, 2.75, 3.65, 4.15, 0.02, 0.05, 'liso', 0xa7a6a6);
  box(F, 1.3, 2.65, 4.1, 4.5, 0.02, 0.045, 'liso', 0xb6b5b4);
  quad(F, 1.45, 1.75, 4.05, 4.35, 0.058, 'liso', 0xb02f2b);
  quad(F, 1.85, 2.15, 4.05, 4.35, 0.058, 'liso', 0xeeeae2);
  // "35%"
  const linea = (pts, x, y, e) => {
    for (let i = 0; i < pts.length - 1; i++)
      trazo(F, x + pts[i][0] * e, y + pts[i][1] * e, x + pts[i + 1][0] * e, y + pts[i + 1][1] * e, 0.05, 0.02, 0.055, 0xc0392b);
  };
  linea([[0, 1], [0.6, 1], [0.6, 0], [0, 0]], 1.32, 6.05, 0.32);
  linea([[0.15, 0.5], [0.6, 0.5]], 1.32, 6.05, 0.32);
  linea([[0.6, 1], [0, 1], [0, 0.55], [0.6, 0.5], [0.6, 0], [0, 0]], 1.6, 6.05, 0.32);
  linea([[0, 0], [0.5, 1]], 1.87, 6.05, 0.32);
  quad(F, 1.32, 1.85, 5.82, 5.9, 0.036, 'liso', 0x8c5a4a);

  // Side street: furniture banner
  box(R, 8.6, 11.65, 3.15, 7.4, -0.07, 0.03, 'liso', 0xb9a78f);
  quad(R, 8.65, 11.6, 3.2, 4.2, 0.036, 'liso', 0x8a6f58);
  quad(R, 10.3, 11.5, 4.2, 6.2, 0.036, 'liso', 0xd6cbbb);
  box(R, 9.0, 10.9, 3.75, 4.4, 0.02, 0.046, 'liso', 0x5d3a35);
  box(R, 9.1, 10.8, 4.35, 4.95, 0.02, 0.042, 'liso', 0x6d4640);
  quad(R, 9.3, 9.75, 4.3, 4.7, 0.05, 'liso', 0xd8cfc0);
  quad(R, 10.0, 10.45, 4.3, 4.7, 0.05, 'liso', 0xa23a32);
  rotulo(R, 8.95, 6.35, 0.29, 0.36, 0.08, 0.02, 0.05, BLANCO, 0xb23a30);

  // ---------- Spotlights on arms over the main facade ----------
  for (const s of [0.7, 5.6, 9.6]) {
    box(F, s, s + 0.05, 7.78, 7.83, -0.1, 0.7, 'metal', 0x55575a);
    box(F, s - 0.13, s + 0.18, 7.66, 7.8, 0.55, 0.78, 'metal', 0x333538);
  }
}
