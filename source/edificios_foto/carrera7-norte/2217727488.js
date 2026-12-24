export const medidas = { ancho: 23.3, fondo: 49.4, alto: 4.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- lot lines and roof heights ----------
  const Zf = x => x <= 18.4 ? Math.max(0, (x - 3.8) * 0.1986) : 2.9 + (x - 18.4) * 0.449;
  const xl = z => (z - 14.3) * 0.1909 + 0.2;
  const xr = z => z <= 35.1 ? 23.1 : 23.1 - (z - 35.1) * 0.1314;
  const YA = z => 3.1 + 0.02 * z;
  const H = z => z <= 16 ? 2.45 + 0.165 * (z - 2.9) : 4.61 - (z - 16) * 0.21;
  const D1 = z => z <= 30 ? 2.93 + (z - 24) * 0.16 : 3.89 - (z - 30) * 0.16;
  const D2 = z => 4.1 - (z - 36) * 0.08;
  const lerp = (a, b, t) => a + (b - a) * t;

  // ---------- helpers ----------
  // corrugated roof made of folded strips
  const ondula = (a0, b0, a1, b1, zf, z1, Y, n, segs, cols) => {
    for (let i = 0; i < n; i++) {
      const u0 = i / n, u1 = (i + 1) / n;
      const h0 = i % 2 ? 0.055 : 0, h1 = i % 2 ? 0 : 0.055;
      const f0 = lerp(a0, b0, u0), f1 = lerp(a0, b0, u1);
      const g0 = lerp(a1, b1, u0), g1 = lerp(a1, b1, u1);
      const za = zf(f0), zb = zf(f1);
      for (let s = 0; s < segs; s++) {
        const t0 = s / segs, t1 = (s + 1) / segs;
        const p = lerp(za, z1, t0), q = lerp(zb, z1, t0);
        const r = lerp(zb, z1, t1), w = lerp(za, z1, t1);
        const c = cols[(Math.floor(i / 4) * 5 + s * 3 + Math.floor(i / 12)) % cols.length];
        cuad([lerp(f0, g0, t0), Y(p) + h0, p], [lerp(f1, g1, t0), Y(q) + h1, q],
             [lerp(f1, g1, t1), Y(r) + h1, r], [lerp(f0, g0, t1), Y(w) + h0, w], 'metal', c);
      }
    }
  };
  // vertical wall between two plan points
  const muro = (xa, za, xb, zb, y0, ya, yb, mat, col) =>
    cuad([xa, y0, za], [xb, y0, zb], [xb, yb, zb], [xa, ya, za], mat, col);
  // panel parallel to the oblique front, d metres behind the lot line
  const fq = (x0, x1, y0, y1, d, mat, col) =>
    muro(x0, Zf(x0) + d, x1, Zf(x1) + d, y0, y1, y1, mat, col);
  const poste = (x, d, y1, r, mat, col) => {
    const z = Zf(x) + d;
    caja(x - r, x + r, 0, y1, z - r, z + r, mat, col);
  };
  const cosa = (x0, x1, y0, y1, d, f, mat, col) => {
    const z = Zf((x0 + x1) / 2) + d;
    caja(x0, x1, y0, y1, z, z + f, mat, col);
  };

  const zinc = [0x99978f, 0x85827a, 0xaaa8a0, 0x7a756c, 0x918c82, 0x6f6257, 0xa09d94];
  const oscuro = [0x5a534b, 0x4c463f, 0x665d53, 0x57483c, 0x6d675e];
  const viejo = [0x7d7a73, 0x8c8981, 0x6e655b, 0x959289, 0x75706a];
  const MADERA = 0x9a7350, NEGRO = 0x241f1b, HIERRO = 0x2b2a2a, OXIDO = 0x5a3d2d;

  // ---------- floor ----------
  cuad([4.05, 0.04, 0.12], [18.4, 0.04, 2.98], [18.4, 0.04, 10], [4.05, 0.04, 10], 'concreto', 0x85807a);
  cuad([18.4, 0.04, 2.98], [23.15, 0.04, 5.12], [23.15, 0.04, 10], [18.4, 0.04, 10], 'concreto', 0x85807a);

  // ---------- roofs ----------
  ondula(4.03, 14.05, 4.03, 14.05, x => Zf(x) + 0.03, 10, YA, 46, 2, oscuro);
  ondula(14.0, 23.24, 14.0, 23.24, x => Zf(x) + 0.05, 10, H, 44, 3, zinc);
  ondula(4.05, 23.24, 4.05, 23.24, () => 10, 16, H, 88, 2, zinc);
  ondula(4.05, 23.24, 4.05, 23.24, () => 16, 24, H, 80, 2, viejo);
  caja(4.05, 23.24, 4.56, 4.7, 15.88, 16.12, 'metal', 0x7d786f);
  cuad([0.14, 2.514, 14.5], [4.1, 2.91, 14.5], [4.1, 2.91, 24], [2.05, 2.705, 24], 'metal', 0x857f76);
  ondula(xl(24), xr(24), xl(30), xr(30), () => 24, 30, D1, 72, 1, viejo);
  ondula(xl(30), xr(30), xl(36), xr(36), () => 30, 36, D1, 72, 1, zinc);
  ondula(xl(36), xr(36), xl(48.5), xr(48.5), () => 36, 48.5, D2, 64, 2, viejo);

  // ---------- front canopy: structure ----------
  fq(4.05, 14.0, 2.93, 3.12, 0.1, 'liso', 0x3a2f28);
  fq(4.05, 14.0, 2.8, 2.9, 0.9, 'liso', 0x2e2621);
  for (let i = 0; i < 9; i++) {
    const x = 4.2 + i * 1.2, z = Zf(x) + 0.1;
    caja(x - 0.04, x + 0.04, 2.95, 3.13, z, z + 2.9, 'liso', 0x35291f);
  }
  // dark backdrop of the yard
  muro(4.1, Zf(4.1) + 3, 13.95, Zf(13.95) + 3, 0, YA(3.06), YA(5.02), 'liso', NEGRO);
  // step up to the main roof
  pano('frente', 4.05, 14, 3.2, H(10) + 0.03, 10, 'metal', 0x8b877e);
  // pale corrugated cladding over the lower roof
  for (let i = 0; i < 10; i++) {
    const a = 2.15 + i * 0.5, b = a + 0.5;
    cuad([14.04, H(a), a], [14.04, H(b), b], [14.04, YA(b) + 0.03, b], [14.04, YA(a) + 0.03, a],
      'metal', i % 2 ? 0xc3c1b8 : 0xb2b0a7);
  }
  cuad([14.04, 3.14, 7.15], [14.04, 3.2, 10], [14.04, H(10), 10], [14.04, H(7.15), 7.15], 'metal', 0x9c998f);
  // posts
  poste(4.15, 0.15, 3.1, 0.05, 'liso', 0x4a4038);
  poste(4.55, 0.55, 3.1, 0.07, 'metal', 0x5b2b23);
  poste(6.95, 0.14, 2.3, 0.04, 'metal', OXIDO);
  poste(8.6, 0.16, 3.1, 0.06, 'liso', 0x41362d);
  poste(10.3, 0.16, 3.12, 0.07, 'liso', 0xd9d8d2);
  poste(13.75, 0.16, 3.15, 0.08, 'liso', 0xdedcd5);
  poste(12.0, 1.6, 3.13, 0.05, 'liso', 0x3b3028);

  // ---------- mesh fence and gates ----------
  const malla = (x0, x1, y0, y1) => {
    const alto = y1 - y0, w = 0.014, paso = 0.27;
    const n = Math.floor((x1 - x0 + alto) / paso);
    for (let k = 1; k <= n; k++) {
      const c = x0 - alto + k * paso;
      const a = Math.max(x0, c), b = Math.min(x1 - w, c + alto);
      if (b - a < 0.05) continue;
      for (let m = 0; m < 2; m++) {
        const ya = m ? y1 - (a - c) : y0 + (a - c);
        const yb = m ? y1 - (b - c) : y0 + (b - c);
        const za = Zf(a) + 0.12, zb = Zf(b) + 0.12;
        cuad([a, ya, za], [a + w, ya, za], [b + w, yb, zb], [b, yb, zb], 'metal', 0x6d6c66);
      }
    }
    fq(x0, x1, y1 - 0.03, y1 + 0.03, 0.11, 'metal', OXIDO);
    fq(x0, x1, y0 - 0.03, y0 + 0.03, 0.11, 'metal', OXIDO);
  };
  malla(4.15, 6.95, 0.1, 1.95);
  malla(6.95, 8.6, 0.1, 2.25);
  malla(8.6, 10.3, 0.1, 2.25);
  fq(4.15, 6.95, 1.48, 1.54, 0.1, 'metal', 0x77706a);
  // gate braces
  const tirante = (xa, ya, xb, yb) => cuad(
    [xa, ya, Zf(xa) + 0.1], [xa + 0.07, ya, Zf(xa + 0.07) + 0.1],
    [xb + 0.07, yb, Zf(xb + 0.07) + 0.1], [xb, yb, Zf(xb) + 0.1], 'metal', 0x6b4b39);
  tirante(4.2, 0.1, 6.8, 1.5);
  tirante(7.0, 2.2, 8.5, 0.1);
  tirante(8.65, 2.2, 10.2, 0.1);
  fq(7.0, 8.55, 0.05, 1.0, 0.2, 'liso', 0x28362f);
  fq(8.65, 10.2, 0.05, 1.0, 0.2, 'liso', 0x2c3a33);

  // ---------- salvaged goods in the yard ----------
  cosa(4.3, 5.6, 0, 1.15, 0.4, 0.8, 'ladrillo', 0x4b4944);
  cosa(4.3, 5.4, 1.15, 1.3, 0.4, 0.7, 'ladrillo', 0x8a4a35);
  cosa(4.25, 4.75, 1.3, 2.25, 0.6, 0.12, 'liso', 0xb59a78);
  cosa(4.75, 5.55, 1.3, 2.45, 0.42, 0.25, 'liso', 0xe6e8ea);
  cosa(4.87, 5.43, 1.45, 2.3, 0.4, 0.06, 'liso', 0xc9ced3);
  cosa(5.6, 6.85, 0, 2.4, 0.5, 0.3, 'liso', 0xcfcab9);
  cosa(5.75, 6.7, 1.3, 2.2, 0.46, 0.08, 'liso', 0xb9b4a4);
  cosa(6.1, 6.7, 0, 0.6, 0.24, 0.1, 'liso', 0xa9b3a2);
  cosa(7.0, 8.5, 0, 2.75, 1.3, 0.3, 'liso', 0x5a3524);
  cosa(7.1, 7.75, 0, 2.0, 0.6, 0.1, 'liso', 0xa8794f);
  cosa(7.9, 8.5, 0, 2.2, 0.55, 0.1, 'liso', 0xb3854f);
  for (let i = 0; i < 4; i++)
    cosa(7.98, 8.42, 1.05 + i * 0.28, 1.25 + i * 0.28, 0.52, 0.05, 'liso', 0x956b3e);
  cosa(8.7, 9.2, 0, 1.6, 0.6, 0.15, 'liso', 0x6e4a31);
  cosa(9.0, 9.7, 0, 2.05, 1.0, 0.2, 'liso', 0x4c2c20);
  cosa(9.15, 9.6, 0, 1.2, 0.45, 0.1, 'liso', 0xa98557);
  cosa(9.72, 10.15, 0, 1.8, 0.6, 0.1, 'liso', 0xb9bcba);
  // fan discs
  for (const cx of [7.55, 8.3]) {
    const cz = Zf(cx) + 0.17;
    for (let k = 0; k < 4; k++) {
      const a = k * Math.PI / 4, b = a + Math.PI / 4;
      const pt = t => { const x = cx + 0.24 * Math.cos(t); return [x, 0.6 + 0.24 * Math.sin(t), Zf(x) + 0.17]; };
      cuad(pt(a), pt(b), pt(a + Math.PI), pt(b + Math.PI), 'metal', 0xb9bbb8);
    }
    caja(cx - 0.05, cx + 0.05, 0.55, 0.65, cz - 0.03, cz + 0.05, 'metal', 0x6f716e);
  }
  // second-hand windows leaning at the back of the yard
  const usada = (x0, x1, y1, d) => {
    const z = Zf(x0) + d;
    caja(x0, x1, 0, y1, z, z + 0.15, 'liso', 0x4d4038);
    ventana('frente', x0 + 0.05, x1 - 0.05, 0.9, y1 - 0.05, z, {vidrio: 0x39454b, marco: 0x8d8f8d, nx: 2, ny: 1});
  };
  usada(8.7, 9.7, 2.6, 1.7);
  usada(10.5, 11.4, 2.4, 2.4);

  // ---------- open bay ----------
  cosa(10.42, 10.68, 0, 1.85, 0.2, 0.7, 'liso', 0xa4492f);
  cosa(10.75, 11.4, 0, 0.7, 1.7, 0.5, 'liso', 0x3d2219);
  cosa(10.8, 11.25, 0.7, 1.05, 1.75, 0.35, 'liso', 0x9db4c4);
  cosa(11.45, 12.1, 0, 0.5, 1.3, 0.5, 'liso', 0x5c2c1f);
  cosa(11.5, 11.95, 0.5, 0.82, 1.4, 0.4, 'liso', 0x9d7146);
  cosa(12.05, 12.5, 0, 0.85, 1.8, 0.4, 'liso', 0x7d4c2e);
  cosa(11.5, 12.6, 0, 2.3, 2.4, 0.4, 'liso', 0x3a221a);
  cosa(12.75, 13.6, 0, 2.15, 1.3, 0.6, 'liso', 0x74452b);
  for (let i = 0; i < 3; i++)
    cosa(12.8 + i * 0.27, 13.02 + i * 0.27, 0.15, 2.05, 1.27, 0.05, 'liso', 0x3b2118);
  for (let i = 0; i < 2; i++) {
    const x = 11.95 + i * 0.4, d = 0.95 - i * 0.2;
    cosa(x + 0.08, x + 0.3, 0, 0.26, d + 0.05, 0.4, 'liso', 0xdcdedd);
    cosa(x, x + 0.38, 0.26, 0.42, d - 0.05, 0.5, 'liso', 0xf0f1ef);
    cosa(x, x + 0.38, 0.42, 0.75, d + 0.28, 0.17, 'liso', 0xe8eae8);
  }

  // ---------- low right section: blue wall ----------
  const inclin = (x0, x1, d, mat, col) => {
    const a = Zf(x0) + d, b = Zf(x1) + d;
    muro(x0, a, x1, b, 0, H(a), H(b), mat, col);
  };
  muro(13.95, Zf(13.95) + 0.3, 13.95, 10, 0, H(Zf(13.95) + 0.3), YA(10), 'ladrillo', 0x6f5647);
  inclin(13.95, 15.2, 0.5, 'concreto', 0x6f93b3);
  fq(14.05, 15.1, 1.75, 2.2, 0.48, 'liso', 0x6d6f62);
  fq(14.3, 15.0, 1.1, 1.18, 0.48, 'liso', 0xd5dde0);
  fq(14.15, 14.75, 0.45, 0.8, 0.48, 'liso', 0xb8c9d3);
  fq(14.65, 15.12, 0.75, 1.0, 0.48, 'liso', 0x33404e);
  muro(15.2, Zf(15.2) + 0.5, 15.2, Zf(15.2) + 0.9, 0, 2.3, 2.35, 'concreto', 0x5f7f9c);
  // open metal gate
  poste(13.98, 0.2, 2.1, 0.03, 'metal', HIERRO);
  poste(15.2, 0.2, 2.35, 0.05, 'metal', HIERRO);
  for (let i = 0; i < 8; i++) fq(13.98, 15.2, 0.12 + i * 0.27, 0.145 + i * 0.27, 0.2, 'metal', HIERRO);
  for (let i = 1; i < 5; i++) poste(13.98 + i * 0.244, 0.2, 2.02, 0.012, 'metal', HIERRO);

  // ---------- low right section: wall behind the bars ----------
  const tablas = [0x8d6847, 0xa98259, 0x6b4a34, 0xb59468, 0x7a5a40, 0xc0b49c];
  for (let i = 0; i < 4; i++) inclin(15.2 + i * 0.8, 16.0 + i * 0.8, 0.9, 'liso', tablas[i]);
  for (let i = 0; i < 5; i++) inclin(18.4 + i * 0.78, 19.18 + i * 0.78, 0.9, 'liso', tablas[(i + 2) % 6]);
  const zc = Zf(22.3) + 0.9;
  muro(22.3, zc, 22.3, 8.5, 0, H(zc), H(8.5), 'liso', 0x87643f);
  muro(22.3, 8.5, 23.1, 8.5, 0, H(8.5), H(8.5), 'liso', 0x6d5038);
  // windows / glazed panels
  const vent = (x0, x1, y0, y1, nx) => {
    const z = Zf(x0) + 0.82;
    caja(x0 - 0.04, x1 + 0.04, 0, y1 + 0.06, z, Zf(x1) + 0.95, 'liso', 0x70543d);
    ventana('frente', x0, x1, y0, y1, z, {vidrio: 0x46525a, marco: 0xd2cec3, nx: nx, ny: 2});
  };
  vent(15.5, 16.3, 0.8, 2.0, 2);
  vent(16.6, 17.5, 0.7, 2.0, 2);
  vent(17.7, 18.3, 0.8, 2.0, 1);
  vent(19.0, 19.8, 0.8, 2.05, 2);
  vent(20.5, 21.3, 0.8, 2.05, 2);
  // timber and doors stored beside the side fence
  caja(22.35, 22.55, 0, 1.9, 6.3, 7.0, 'liso', 0xb08a5c);
  caja(22.35, 22.6, 0, 2.1, 7.2, 8.1, 'liso', 0xa27848);

  // iron bars: front, chamfer and side
  for (let x = 15.35; x < 23.05; x += 0.2) poste(x, 0.17, 2.0, 0.017, 'metal', HIERRO);
  for (let z = 5.45; z < 8.5; z += 0.2) caja(23.09, 23.125, 0, 2.0, z - 0.017, z + 0.017, 'metal', HIERRO);
  for (const y of [0.3, 1.05, 1.75]) {
    fq(15.2, 18.4, y, y + 0.06, 0.15, 'metal', HIERRO);
    fq(18.4, 23.1, y, y + 0.06, 0.15, 'metal', HIERRO);
    muro(23.13, 5.25, 23.13, 8.5, y, y + 0.06, y + 0.06, 'metal', HIERRO);
  }
  for (const x of [17.0, 18.4, 20.8, 23.05])
    poste(x, 0.2, H(Zf(x) + 0.2) + 0.02, 0.05, 'liso', x < 18 ? 0xc9c5ba : 0x4a3c31);
  // eave beam
  muro(14.05, Zf(14.05) + 0.12, 18.4, 3.02, 2.2, H(2.15), H(3.02), 'liso', 0x4c3d31);
  muro(18.4, 3.02, 23.15, Zf(23.15) + 0.12, 2.3, H(3.02), H(5.15), 'liso', 0x4c3d31);
  // poster on the bars
  fq(15.65, 16.15, 1.05, 1.85, 0.13, 'liso', 0xe3c23a);
  fq(15.7, 16.1, 1.2, 1.65, 0.12, 'liso', 0x4c9fc4);

  // ---------- right side: patched gable wall ----------
  const tramos = [8.5, 9.7, 10.9, 12.1, 13.3, 14.6, 16, 17.2, 18.4, 19.6, 20.8, 22.4, 24];
  const parche = [0x8f6a4b, 0xa37c58, 0x977150, 0xab845e, 0x9c7552, 0xa8815c, 0x8b6748, 0xb08a64, 0x99724f, 0xa47d59, 0x8d8a83, 0x7d7b76];
  for (let i = 0; i < 12; i++) {
    const a = tramos[i], b = tramos[i + 1];
    muro(23.1, a, 23.1, b, 0, H(a), H(b), i > 9 ? 'metal' : 'liso', parche[i]);
    caja(23.08, 23.13, 0, H(a) - 0.03, a - 0.03, a + 0.03, 'liso', 0x5c4431);
  }
  const lamina = (z0, z1, y0, y1) => {
    const n = Math.max(2, Math.round((z1 - z0) / 0.2));
    for (let i = 0; i < n; i++)
      pano('der', lerp(z0, z1, i / n), lerp(z0, z1, (i + 1) / n), y0, y1, 23.14, 'metal', i % 2 ? 0x8b8f91 : 0x9da1a2);
  };
  lamina(8.6, 11.6, 0, 2.6);
  lamina(12.1, 13.2, 0, 2.7);
  lamina(16.1, 17.1, 0, 3.0);
  lamina(17.8, 19.4, 0.3, 2.9);
  aviso('der', 8.8, 12.9, 0.55, 1.95, 23.17, 'DAPES', {fondo: 0x93979a, tinta: 0xf1f1ee});
  aviso('der', 14.3, 15.9, 0.6, 1.7, 23.17, 'POS', {fondo: 0x9c7552, tinta: 0xeeeeea});
  aviso('der', 17.3, 19.5, 0.5, 1.8, 23.17, 'APS', {fondo: 0x93979a, tinta: 0xf1f1ee});
  // openings under the roof line
  pano('der', 9.0, 10.8, 2.75, 3.15, 23.13, 'liso', 0x2a231e);
  pano('der', 17.2, 18.2, 3.1, 3.7, 23.13, 'liso', 0x33291f);

  // ---------- left side ----------
  const izqCol = [0x7c7a74, 0x6a4c38, 0x8d8a83, 0x5f4636, 0x807d76, 0x74563f];
  for (let i = 0; i < 6; i++) {
    const a = 3.06 + i * 1.157, b = a + 1.157;
    muro(4.1, a, 4.1, b, 0, YA(a), YA(b), i % 2 ? 'liso' : 'metal', izqCol[i]);
  }
  caja(4.06, 4.14, 0, 1.6, 0.35, 0.43, 'liso', 0x4c4036);
  for (const y of [0.4, 1.0, 1.6]) muro(4.1, 0.2, 4.1, 3.06, y, y + 0.06, y + 0.06, 'metal', OXIDO);
  muro(4.1, 10, 4.1, 14.6, 0, H(10), H(14.6), 'metal', 0x86837b);
  muro(4.1, 14.6, 4.1, 16, 0, H(14.6), H(16), 'metal', 0x7a766e);
  muro(4.1, 16, 4.1, 24, 0, H(16), H(24), 'metal', 0x827e76);
  // brick lean-to on the wide part of the lot
  muro(0.2, 14.6, 4.1, 14.6, 0, 2.5, 2.9, 'ladrillo', 0x9a7a5e);
  pano('frente', 0.5, 1.7, 0, 1.9, 14.57, 'metal', 0x8f9292);
  ventana('frente', 2.3, 3.4, 1.0, 1.9, 14.58, {vidrio: 0x3b464c, marco: 0x6b6459, nx: 2});
  muro(0.2, 14.6, 2.08, 24, 0, 2.5, 2.69, 'ladrillo', 0x9a7a5e);
  muro(2.05, 24, 4.1, 24, 0, 2.93, 2.93, 'ladrillo', 0x8c6d54);

  // ---------- rear sheds ----------
  const lado = (f, za, zb, Y, mat, col) => muro(f(za), za, f(zb), zb, 0, Y(za), Y(zb), mat, col);
  lado(xl, 24, 30, D1, 'ladrillo', 0x94755a);
  lado(xl, 30, 36, D1, 'ladrillo', 0x9a7a5e);
  lado(xl, 36, 48.5, D2, 'ladrillo', 0x8f7057);
  lado(xr, 24, 30, D1, 'metal', 0x87847d);
  lado(xr, 30, 35.1, D1, 'metal', 0x7b7770);
  lado(xr, 35.1, 36, D1, 'metal', 0x7b7770);
  lado(xr, 36, 48.5, D2, 'ladrillo', 0x94755a);
  muro(xl(36), 36, xr(36), 36, 0, 4.1, 4.1, 'metal', 0x8b877e);
  muro(xl(48.5), 48.5, xr(48.5), 48.5, 0, D2(48.5), D2(48.5), 'ladrillo', 0x957659);
  for (let i = 0; i < 3; i++)
    ventana('fondo', 8.5 + i * 4.4, 9.9 + i * 4.4, 1.1, 2.1, 48.5, {vidrio: 0x3b464c, marco: 0x6b6459, nx: 2});
}
