export const medidas = { ancho: 12.8, fondo: 30.3, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, BARRA = 0x232428, BLANCO = 0xe6e5df, GRIS = 0xa9a9a7;
  const MURO = 0xd3d3cf, PIEDRA = 0x51443d, VIDRIO = 0x3b4146, ROJO = 0xc9252c;

  // ---------- volumes ----------
  caja(0.1, 12.7, 0, 3.5, 0.15, 21.6, 'liso', MURO);
  caja(0.1, 8.75, 0, 3.3, 21.6, 30.1, 'liso', MURO);
  caja(0.05, 8.75, 3.3, 3.45, 21.6, 30.15, 'metal', GRIS);

  // ---------- vaulted metal roofs ----------
  function boveda(z0, z1, yBase, flecha, n) {
    const alt = t => yBase + flecha * (1 - Math.pow(Math.abs(2 * t - 1), 2));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = alt(t0), yb = alt(t1);
      // white sheets and grey translucent strips
      const tramos = [[0.03, 3.1, BLANCO], [3.1, 4.3, GRIS], [4.3, 8.7, BLANCO], [8.7, 9.45, GRIS], [9.45, 12.77, BLANCO]];
      for (const [a, b, c] of tramos) {
        cuad([a, ya, za], [b, ya, za], [b, yb, zb], [a, yb, zb], 'metal', c);
      }
      // standing ribs
      for (let k = 0; k < 32; k++) {
        const x = 0.2 + k * 0.4;
        cuad([x, ya + 0.025, za], [x + 0.05, ya + 0.025, za], [x + 0.05, yb + 0.025, zb], [x, yb + 0.025, zb], 'metal', 0xc3c3be);
      }
      // side gables
      const ga = Math.max(za, 0.15), gb = Math.min(zb, 21.6);
      if (gb > ga) {
        const yga = ya + (yb - ya) * (ga - za) / (zb - za);
        const ygb = ya + (yb - ya) * (gb - za) / (zb - za);
        for (const x of [0.1, 12.7]) {
          cuad([x, 3.45, ga], [x, 3.45, gb], [x, ygb, gb], [x, yga, ga], 'liso', 0xdededa);
        }
        // dark edge trim of the vault
        for (const x of [0.04, 12.76]) {
          cuad([x, ya - 0.1, za], [x, yb - 0.1, zb], [x, yb + 0.03, zb], [x, ya + 0.03, za], 'metal', 0xbdbdb8);
        }
      }
    }
  }
  boveda(-0.5, 13, 3.62, 1.7, 14);
  boveda(13, 21.65, 3.62, 1.2, 8);
  caja(0.05, 12.75, 3.45, 3.68, 12.85, 13.15, 'metal', 0x77797a);
  caja(0.05, 12.75, 3.45, 3.64, 21.5, 21.66, 'metal', 0x77797a);

  // ---------- eave, gutter and sign fascia ----------
  caja(0.03, 12.77, 3.42, 3.64, -0.52, -0.36, 'metal', 0x202326);
  caja(0.05, 12.75, 3.42, 3.5, -0.4, 0.2, 'metal', 0x2a2c2f);
  caja(0.1, 12.1, 2.62, 3.42, -0.1, 0.16, 'liso', NEGRO);
  caja(0.1, 12.1, 2.52, 2.63, -0.06, 0.16, 'metal', 0x2b2c2f);

  // stone pillar on the right, steel posts
  caja(12.1, 12.72, 0, 3.42, -0.12, 0.4, 'concreto', PIEDRA);
  for (let i = 1; i < 6; i++) caja(12.09, 12.73, i * 0.57, i * 0.57 + 0.015, -0.13, 0.3, 'liso', 0x3a302b);
  const postes = [[0.1, 0.24], [4.45, 4.6], [8.95, 9.2], [12.0, 12.1]];
  for (const [a, b] of postes) caja(a, b, 0, 2.62, -0.06, 0.18, 'metal', NEGRO);

  // ---------- gates: smoked panes behind black bars ----------
  const portones = [[0.24, 4.45], [4.6, 8.95], [9.2, 12.0]];
  for (const [a, b] of portones) {
    pano('frente', a, b, 0.05, 2.52, 0.12, 'vidrio', VIDRIO);
    caja(a, b, 0.03, 0.13, -0.03, 0.16, 'metal', BARRA);
    caja(a, b, 2.42, 2.52, -0.03, 0.16, 'metal', BARRA);
    caja(a, b, 0.92, 0.97, -0.02, 0.03, 'metal', BARRA);
    caja(a, b, 1.75, 1.8, -0.02, 0.03, 'metal', BARRA);
    const n = Math.round((b - a) / 0.15);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.014, x + 0.014, 0.1, 2.45, -0.02, 0.015, 'metal', BARRA);
    }
    const m = (a + b) / 2;
    if (b - a > 3.5) caja(m - 0.05, m + 0.05, 0.05, 2.5, -0.04, 0.03, 'metal', NEGRO);
  }
  caja(9.45, 9.53, 0.05, 2.5, -0.04, 0.03, 'metal', NEGRO);

  // ---------- signs ----------
  const P = -0.115;
  aviso('frente', 0.35, 1.75, 3.13, 3.36, P, 'Cristian Tach', {fondo: NEGRO, tinta: 0xc33a35});
  aviso('frente', 0.35, 1.45, 2.72, 3.06, P, 'Defender', {fondo: 0xe9a51e, tinta: 0x1a1a1a});
  aviso('frente', 1.9, 2.55, 2.98, 3.22, P, '+x', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 1.85, 2.6, 2.78, 2.95, P, 'tuningbox', {fondo: NEGRO, tinta: 0xe88a2a});
  // angular white logo
  const trazo = (x0, y0, x1, y1, w, c) =>
    cuad([x0, y0, P], [x0 + w, y0, P], [x1 + w, y1, P], [x1, y1, P], 'liso', c);
  trazo(2.83, 2.92, 3.13, 3.36, 0.035, 0xf0f0f0);
  trazo(3.13, 3.36, 3.09, 2.88, 0.035, 0xf0f0f0);
  trazo(2.8, 3.08, 3.28, 3.18, 0.05, 0xf0f0f0);
  trazo(3.28, 3.18, 2.98, 2.9, 0.04, 0xf0f0f0);
  aviso('frente', 2.8, 3.4, 2.67, 2.84, P, 'Lujos & rejillas', {fondo: NEGRO, tinta: 0xd8504a});
  aviso('frente', 3.7, 4.6, 3.02, 3.24, P, 'SPEED', {fondo: NEGRO, tinta: 0xeeeeee});
  aviso('frente', 3.7, 4.6, 2.78, 3.0, P, 'HATCH', {fondo: NEGRO, tinta: 0xe9a51e});
  aviso('frente', 4.95, 5.85, 3.08, 3.32, P, 'TORK', {fondo: NEGRO, tinta: 0xeeeeee});
  aviso('frente', 5.0, 5.8, 2.76, 3.0, P, 'RACING', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 6.6, 8.3, 2.95, 3.25, P, 'DEFENDER', {fondo: NEGRO, tinta: 0xe4e4e4});
  aviso('frente', 2.6, 2.9, 2.52, 2.65, P, 'CALLE 127', {fondo: 0x111111, tinta: 0xffffff});

  // MATTIO: round emblem, lettering, white and red band
  const cx = 8.98, cy = 3.12;
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8;
    const q = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), P];
    cuad(q(0.19, a), q(0.25, a), q(0.25, b), q(0.19, b), 'liso', 0xf2f2f2);
  }
  trazo(8.82, 3.2, 8.95, 2.95, 0.06, 0xf2f2f2);
  trazo(8.95, 2.95, 9.12, 3.23, 0.06, 0xf2f2f2);
  aviso('frente', 9.27, 10.25, 3.0, 3.26, P, 'MATTIO', {fondo: NEGRO, tinta: 0xf4f4f4});
  pano('frente', 8.75, 9.28, 2.72, 2.85, P, 'liso', 0xf0f0f0);
  pano('frente', 9.28, 10.2, 2.72, 2.85, P, 'liso', ROJO);

  // ---------- left side: black bars over a white wall ----------
  caja(0.04, 0.12, 3.38, 3.52, 0.15, 13, 'metal', NEGRO);
  caja(0.04, 0.12, 2.55, 2.66, 0.15, 13, 'metal', NEGRO);
  caja(0.04, 0.12, 0.28, 0.36, 0.15, 13, 'metal', NEGRO);
  for (let i = 0; i < 65; i++) {
    const z = 0.25 + i * 0.196;
    caja(0.04, 0.08, 0.3, 2.6, z, z + 0.06, 'metal', BARRA);
  }
  for (const z of [0.16, 3.2, 6.4, 9.6, 12.9]) caja(0.03, 0.12, 0, 3.45, z, z + 0.1, 'metal', NEGRO);
  caja(0.02, 0.1, 1.85, 2.4, 3.5, 5.1, 'metal', 0x121212);
  aviso('izq', 3.5, 5.1, 1.85, 2.4, 0.012, 'SASTRERIA', {fondo: 0x121212, tinta: 0xf5f5f5});
  // panel joints on the gable
  for (const [z, y] of [[3.2, 4.65], [6.4, 5.2], [9.6, 4.75]]) caja(0.07, 0.11, 3.45, y, z, z + 0.04, 'metal', GRIS);

  // ---------- right side: plain wall with pilasters ----------
  for (let i = 1; i < 6; i++) caja(12.68, 12.76, 0, 3.5, i * 4.2, i * 4.2 + 0.25, 'concreto', 0xa7a6a1);
  caja(12.68, 12.76, 0, 0.45, 0.4, 21.6, 'concreto', 0x77716c);

  // ---------- back ----------
  ventana('fondo', 1.2, 3.2, 1.3, 2.5, 30.1, {vidrio: 0x49535b, marco: 0x2a2c2f, nx: 3, ny: 1, saliente: 0.04});
  ventana('fondo', 5.6, 7.6, 1.3, 2.5, 30.1, {vidrio: 0x49535b, marco: 0x2a2c2f, nx: 3, ny: 1, saliente: 0.04});
  caja(4.0, 4.9, 0, 2.2, 30.05, 30.15, 'metal', 0x3a3c3f);
  ventana('fondo', 9.7, 11.7, 1.5, 2.6, 21.6, {vidrio: 0x49535b, marco: 0x2a2c2f, nx: 3, ny: 1, saliente: 0.04});

  // ---------- tall slim light poles fixed to the facade ----------
  for (const x of [0.12, 12.02]) {
    caja(x, x + 0.11, 0, 5.6, -0.24, -0.1, 'metal', 0x34373b);
    caja(x + 0.02, x + 0.09, 5.6, 7.6, -0.21, -0.13, 'metal', 0x34373b);
    caja(x + 0.02, x + 0.09, 7.58, 7.65, -1.35, -0.1, 'metal', 0x34373b);
    caja(x - 0.02, x + 0.13, 7.53, 7.6, -1.4, -0.95, 'metal', 0x4a4d50);
  }
}
