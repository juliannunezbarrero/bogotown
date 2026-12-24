export const medidas = { ancho: 34.8, fondo: 12.2, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1747a6, AZUL_OSC = 0x14357c, NAVY = 0x18244f, BLANCO = 0xe4e7ea, GRIS = 0x73787d;
  const MURAL = 0x0e4fae, PETALO = 0x36a3e6, VIDRIO = 0x33424c, ACERO = 0x3a4348;

  // Curved profile: roof top, roof underside and top of the blue panels
  const curva = x => Math.pow(Math.max(0, (x - 4) / 30.8), 1.8);
  const T = x => 7.4 + 2.8 * curva(x);
  const U = x => T(x) - 0.75;
  const B = x => 5.6 + 3.0 * curva(x);
  const cols = [3.8, 9.85, 15.9, 21.95, 28.0, 33.7];

  // ---------- Main volumes ----------
  caja(3.8, 34, 0, 3.75, 0.5, 12, 'liso', BLANCO);
  const N = 20, x0 = 3.8, paso = (34 - x0) / N;
  for (let i = 0; i < N; i++) {
    const a = x0 + i * paso, b = a + paso;
    caja(a, b, 3.75, U(a) + 0.35, 0.5, 12, 'liso', BLANCO);
    // tall blue panel with sloped white coping
    cuad([a, 4.1, 0.08], [b, 4.1, 0.08], [b, B(b), 0.08], [a, B(a), 0.08], 'liso', AZUL);
    cuad([a, B(a), 0], [b, B(b), 0], [b, B(b) + 0.18, 0], [a, B(a) + 0.18, 0], 'liso', BLANCO);
    cuad([a, B(a) + 0.18, 0], [b, B(b) + 0.18, 0], [b, B(b) + 0.18, 0.5], [a, B(a) + 0.18, 0.5], 'liso', BLANCO);
    cuad([a, B(a), 0], [b, B(b), 0], [b, B(b), 0.08], [a, B(a), 0.08], 'liso', BLANCO);
    // clerestory under the roof
    cuad([a, B(a) + 0.18, 0.46], [b, B(b) + 0.18, 0.46], [b, U(b), 0.46], [a, U(a), 0.46], 'vidrio', 0x8b9aa5);
  }

  // Left bay: blue volume over the vehicle entrance
  caja(0, 3.8, 3.9, U(0) + 0.35, -0.15, 12, 'liso', AZUL);
  caja(0, 2.1, 0, 3.9, 5, 12, 'liso', 0x8b8e90);
  caja(2.1, 3.8, 0, 3.9, 0, 12, 'liso', GRIS);
  caja(0, 0.5, 0, 3.9, 0, 0.55, 'liso', BLANCO);
  caja(0, 0.54, 0, 1.1, -0.04, 0.59, 'liso', GRIS);
  pano('frente', 0.6, 1.9, 0, 2.6, 4.97, 'metal', 0x3b4146);

  // ---------- Curved roof slab ----------
  const M = 24, zf = -1.3, zb = 12.2, w = 34.8 / M;
  for (let i = 0; i < M; i++) {
    const a = i * w, b = Math.min(34.8, a + w);
    cuad([a, T(a), zf], [b, T(b), zf], [b, T(b), zb], [a, T(a), zb], 'liso', 0x3f5d95);
    cuad([a, U(a), zf], [b, U(b), zf], [b, U(b), zb], [a, U(a), zb], 'liso', AZUL_OSC);
    cuad([a, U(a), zf], [b, U(b), zf], [b, T(b), zf], [a, T(a), zf], 'liso', 0x1a429a);
    cuad([a, U(a), zb], [b, U(b), zb], [b, T(b), zb], [a, T(a), zb], 'liso', 0x1a429a);
  }
  for (const x of [0, 34.8])
    cuad([x, U(x), zf], [x, U(x), zb], [x, T(x), zb], [x, T(x), zf], 'liso', 0x1a429a);

  // ---------- White band and columns ----------
  caja(3.8, 34, 3.45, 4.1, -0.08, 0.5, 'liso', BLANCO);
  cols.forEach((c, i) => {
    const m = i === 5 ? 0.4 : 0.26;
    const a = i === 0 ? 3.7 : c - m, b = i === 0 ? 4.25 : i === 5 ? 34.1 : c + m;
    caja(a, b, 0, U(a) + 0.25, -0.18, 0.5, 'liso', BLANCO);
    caja(a - 0.03, b + 0.03, 0, 1.1, -0.22, 0.5, 'liso', GRIS);
  });

  // ---------- Ground floor ----------
  const petalo = (cx, cy, ang, largo, ancho, z, color) => {
    const n = 7, dx = Math.cos(ang), dy = Math.sin(ang);
    const pt = (k, s) => {
      const t = k / n, r = ancho * 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.35)), 0.75) * s;
      return [cx + dx * largo * t - dy * r, cy + dy * largo * t + dx * r, z];
    };
    for (let k = 0; k < n; k++) {
      // tiny minimum width is avoided at the tips by the profile itself
      const e0 = k === 0 ? 0.02 : k, e1 = k === n - 1 ? n - 0.02 : k + 1;
      cuad(pt(e0, -1), pt(e1, -1), pt(e1, 1), pt(e0, 1), 'liso', color);
    }
  };
  const flor = (cx, cy, s, z, color) => {
    petalo(cx, cy, 2.55, 1.5 * s, 0.85 * s, z, color);
    petalo(cx, cy, 1.95, 1.45 * s, 0.75 * s, z, color);
    petalo(cx, cy, 1.1, 1.45 * s, 0.75 * s, z, color);
    petalo(cx, cy, 0.45, 1.5 * s, 0.85 * s, z, color);
    petalo(cx, cy, -1.9, 0.9 * s, 0.3 * s, z, color);
  };

  // Three bays with blue vinyl murals
  for (let i = 0; i < 3; i++) {
    const a = cols[i] + (i === 0 ? 0.55 : 0.36), b = cols[i + 1] - 0.36;
    caja(a, b, 0, 0.45, 0.25, 0.5, 'liso', GRIS);
    ventana('frente', a, b, 0.45, 3.4, 0.5, {vidrio: VIDRIO, marco: 0x8d959b, nx: 4});
    pano('frente', a + 0.08, b - 0.08, 0.52, i === 0 ? 3.2 : 2.75, 0.42, 'liso', MURAL);
    const fx = i === 0 ? a + 2.3 : i === 1 ? a + 1.7 : b - 1.8;
    flor(fx, 1.4, 1.0, 0.39, PETALO);
    if (i === 1) petalo(b - 0.4, 0.75, 2.2, 1.7, 0.8, 0.39, 0x2380cf);
  }

  // Shop window with visible shelving tones
  {
    const a = cols[3] + 0.36, b = cols[4] - 0.36;
    caja(a, b, 0, 0.3, 0.25, 0.5, 'liso', GRIS);
    ventana('frente', a, b, 0.3, 3.4, 0.5, {vidrio: 0x4a5557, marco: 0xaeb5b9, nx: 4, ny: 2});
  }
  // Entrance: side windows, sliding doors and transom
  {
    const a = cols[4] + 0.36, b = cols[5] - 0.5;
    ventana('frente', a, b, 2.6, 3.4, 0.5, {vidrio: 0x4a5557, marco: 0xc4cacd, nx: 4});
    ventana('frente', a, a + 1.2, 0.1, 2.6, 0.5, {vidrio: 0x55646a, marco: 0xc4cacd});
    ventana('frente', a + 1.2, a + 3.4, 0.02, 2.6, 0.5, {vidrio: 0x6c7f86, marco: 0xd5dadd, nx: 2, grosor: 0.1, saliente: 0.1});
    ventana('frente', a + 3.4, b, 0.1, 2.6, 0.5, {vidrio: 0x55646a, marco: 0xc4cacd});
    pano('frente', a + 0.25, a + 0.95, 0.8, 1.9, 0.42, 'liso', 0x2c7fcf);
  }

  // ---------- Main sign across the two right-hand bays ----------
  caja(22.3, 33.25, 3.95, 5.1, -0.32, 0.1, 'liso', NAVY);
  pano('frente', 22.5, 23.5, 4.03, 5.02, -0.34, 'liso', 0xf2f4f6);
  flor(23.0, 4.42, 0.3, -0.36, 0x1c59b8);
  aviso('frente', 23.6, 28.7, 4.05, 5.0, -0.34, 'FARMATODO', {fondo: NAVY, tinta: 0xffffff});
  aviso('frente', 30.7, 33.1, 4.3, 4.95, -0.34, '24 horas', {fondo: NAVY, tinta: 0xe5333f});

  // ---------- Right side ----------
  const zs = [0.5, 4.2, 8.1, 11.6];
  for (let i = 0; i < 3; i++) {
    const a = zs[i] + 0.4, b = zs[i + 1];
    pano('der', a, b, 4.1, 8.5, 34.03, 'liso', AZUL);
    if (i < 2) ventana('der', a, b, 0.35, 3.4, 34, {vidrio: 0x4a5557, marco: 0xaeb5b9, nx: 3});
    else pano('der', a, b, 0.35, 3.4, 34.03, 'liso', MURAL);
    ventana('der', a, b, 8.65, 9.25, 34, {vidrio: 0x8b9aa5, marco: BLANCO, nx: 2});
  }
  for (const z of zs) {
    caja(34, 34.1, 0, 9.4, z, z + 0.4, 'liso', BLANCO);
    caja(34, 34.13, 0, 1.1, z, z + 0.4, 'liso', GRIS);
  }
  caja(34, 34.12, 3.45, 4.1, 0.5, 12, 'liso', BLANCO);
  // blue lightbox near the corner
  caja(34, 34.4, 5.2, 8.2, 1.4, 3.6, 'liso', 0x1f62c4);
  aviso('der', 1.5, 3.5, 6.2, 7.2, 34.42, 'FARMATODO', {fondo: 0x1f62c4, tinta: 0xffffff});

  // ---------- Back ----------
  pano('fondo', 0, 34, 0, 1.1, 12.03, 'liso', GRIS);
  for (let i = 0; i < 5; i++) {
    const a = cols[i] + 0.5, b = cols[i + 1] - 0.4;
    ventana('fondo', a, b, 4.6, 5.6, 12, {vidrio: 0x5a6870, marco: 0xaeb5b9, nx: 4});
    caja(cols[i] - 0.2, cols[i] + 0.2, 0, U(cols[i]) + 0.1, 12, 12.12, 'liso', 0xcfd3d6);
  }
  caja(17.5, 19.3, 0, 2.4, 12, 12.1, 'metal', 0x555d63);

  // ---------- Rooftop billboards ----------
  // Dark V-shaped billboard at the left
  for (const x of [2.6, 6.0]) caja(x, x + 0.25, 7.2, 12, 6.1, 6.35, 'metal', 0x2f5548);
  caja(2.1, 6.5, 10.1, 12.1, 5.9, 6.1, 'metal', ACERO);
  caja(2.1, 6.5, 9.95, 10.1, 5.5, 6.4, 'metal', ACERO);
  for (let i = 1; i < 5; i++) caja(2.1 + i * 0.88 - 0.03, 2.1 + i * 0.88 + 0.03, 10.1, 12.1, 5.85, 5.9, 'metal', 0x59636a);
  caja(7.2, 7.45, 7.2, 12.9, 8.6, 8.85, 'metal', 0x2f5548);
  cuad([6.5, 10.1, 5.9], [7.4, 10.1, 9.2], [7.4, 13, 9.2], [6.5, 13, 5.9], 'metal', 0x2d3439);
  cuad([6.5, 10.1, 6.1], [7.2, 10.1, 9.2], [7.2, 13, 9.2], [6.5, 13, 6.1], 'metal', 0x2d3439);

  // Blue billboard at the right
  for (const x of [28.9, 31.6]) caja(x, x + 0.18, 9, 11.7, 5.2, 5.4, 'metal', ACERO);
  caja(28.7, 32, 10, 11.8, 5.0, 5.2, 'liso', 0x1f62c4);
  aviso('frente', 28.8, 31.9, 10.3, 11.6, 4.98, 'FARMATODO', {fondo: 0x1f62c4, tinta: 0xffffff});
}
