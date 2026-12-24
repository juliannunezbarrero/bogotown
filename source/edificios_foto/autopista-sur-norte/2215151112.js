export const medidas = { ancho: 11.5, fondo: 23.8, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.6, F = 2.2, B = 23.8, H = 4.9;
  const PIEDRA = 0x87827a, JUNTA = 0x6b675f, NEGRO = 0x23252a, OSCURO = 0x4a4540;
  const AZUL = 0x25357f, AMAR = 0xf0b323, NARANJA = 0xd9622b, BLANCO = 0xe6e6e2;
  const GRIS = 0x9a9c9c, VID = 0x2b3338;

  // ---------- main volumes ----------
  caja(0, W, 0, 4.5, F, 20.3, 'concreto', PIEDRA);
  caja(0, W, 0, 4.5, 20.3, B, 'ladrillo', 0xa8603f);
  techo(0.2, W - 0.2, F + 0.2, B - 0.2, 4.52, 'concreto', 0x77756f);
  // parapets
  caja(0, W, 4.5, H, F, F + 0.22, 'concreto', PIEDRA);
  caja(0, 0.22, 4.5, H, F + 0.22, B, 'concreto', PIEDRA);
  caja(W - 0.22, W, 4.5, H, F + 0.22, 20.3, 'concreto', PIEDRA);
  caja(W - 0.22, W, 4.5, H, 20.3, B, 'ladrillo', 0xa8603f);
  caja(0.22, W - 0.22, 4.5, H, B - 0.22, B, 'ladrillo', 0xa8603f);
  // metal coping
  caja(0, W + 0.03, H, H + 0.05, F - 0.03, F + 0.25, 'metal', 0x5d5b57);
  caja(W - 0.25, W + 0.03, H, H + 0.05, F + 0.25, B, 'metal', 0x5d5b57);
  caja(0, 0.25, H, H + 0.05, F + 0.25, B, 'metal', 0x5d5b57);

  // fine stone courses, front and right side
  for (let i = 0; i < 5; i++) {
    const y = 3.5 + i * 0.28;
    caja(0, W, y, y + 0.02, F - 0.012, F + 0.02, 'concreto', JUNTA);
  }
  for (let i = 0; i < 16; i++) {
    const y = 0.35 + i * 0.28;
    caja(W - 0.02, W + 0.012, y, y + 0.02, F, 8.5, 'concreto', JUNTA);
  }

  // ---------- front wall under the awning ----------
  caja(4.15, W, 0.1, 3.3, F - 0.04, F + 0.02, 'concreto', 0x625a52);
  caja(0, 4.15, 2.75, 3.3, F - 0.06, F + 0.02, 'liso', 0x33302e);
  ventana('frente', 0.15, 1.25, 0.35, 2.7, F, {vidrio: VID, marco: NEGRO, ny: 2});
  ventana('frente', 1.3, 2.6, 0.35, 2.7, F, {vidrio: VID, marco: NEGRO, ny: 2});
  ventana('frente', 2.7, 4.05, 0.12, 2.7, F, {vidrio: 0x1d2327, marco: NEGRO, nx: 2});
  caja(0, 2.65, 0, 0.35, F - 0.06, F + 0.02, 'liso', 0x3a3532);
  // door handles
  caja(3.27, 3.31, 0.9, 1.5, F - 0.14, F + 0.01, 'metal', 0xb8b8b8);
  caja(3.44, 3.48, 0.9, 1.5, F - 0.14, F + 0.01, 'metal', 0xb8b8b8);
  // orange-brown menu poster
  caja(1.35, 2.5, 1.2, 2.55, F - 0.12, F + 0.01, 'liso', 0x9b4a2c);
  aviso('frente', 1.45, 2.4, 2.05, 2.4, F - 0.13, 'MENÚ', {fondo: 0x9b4a2c, tinta: 0xf2d9b0});
  // small notices
  caja(4.35, 4.65, 1.35, 1.8, F - 0.07, F, 'liso', 0xb4532f);

  // large dark metal EL CORRAL sign on the terrace wall
  const elipse = (cx, cy, rx, ry, z, color, t0, t1) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      const xa = rx * Math.cos(a), xb = rx * Math.cos(b);
      const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', color);
    }
  };
  const PI2 = Math.PI / 2;
  caja(5.95, 7.25, 1.0, 2.0, F - 0.09, F, 'metal', 0x2a1d18);
  elipse(6.6, 1.5, 0.85, 0.72, F - 0.095, 0x2a1d18, -PI2, PI2);
  elipse(6.6, 1.5, 0.75, 0.62, F - 0.105, 0x5b483d, -PI2, PI2);
  caja(5.6, 7.6, 1.22, 1.72, F - 0.14, F, 'metal', 0x241813);
  aviso('frente', 5.66, 7.54, 1.27, 1.67, F - 0.15, 'EL CORRAL', {fondo: 0x241813, tinta: 0xc79a7c});

  // ---------- fascia signs ----------
  // SUBWAY
  caja(3.55, 5.85, 3.93, 4.5, F - 0.14, F, 'liso', 0x1c3a22);
  aviso('frente', 3.62, 4.68, 3.98, 4.45, F - 0.15, 'SUB', {fondo: 0x1c3a22, tinta: 0xffffff});
  aviso('frente', 4.68, 5.78, 3.98, 4.45, F - 0.15, 'WAY', {fondo: 0x1c3a22, tinta: 0xf4d23a});
  // arrows at both ends
  caja(5.8, 5.95, 4.3, 4.42, F - 0.14, F, 'liso', 0xf4d23a);
  cuad([5.93, 4.18, F - 0.14], [6.17, 4.36, F - 0.14], [6.17, 4.36, F - 0.14], [5.93, 4.55, F - 0.14], 'liso', 0xf4d23a);
  caja(3.45, 3.6, 4.0, 4.12, F - 0.14, F, 'liso', 0xffffff);
  cuad([3.47, 3.88, F - 0.14], [3.47, 4.24, F - 0.14], [3.24, 4.06, F - 0.14], [3.24, 4.06, F - 0.14], 'liso', 0xffffff);

  // EL CORRAL
  const cx = 8.75, cy = 4.25;
  caja(cx - 0.5, cx + 0.5, cy - 0.35, cy + 0.35, F - 0.1, F, 'liso', 0x2b2b2b);
  elipse(cx, cy, 0.68, 0.55, F - 0.105, 0xf0efe8, -PI2, PI2);
  elipse(cx, cy, 0.61, 0.49, F - 0.115, 0x2b2b2b, -PI2, PI2);
  elipse(cx, cy, 0.57, 0.45, F - 0.125, 0xf2b434, -PI2, PI2);
  // scroll ends of the frame
  for (const s of [-1, 1]) for (const v of [-1, 1]) {
    const x = cx + s * 0.68, y = cy + v * 0.36;
    caja(x - 0.12, x + 0.12, y - 0.08, y + 0.08, F - 0.09, F, 'liso', 0xe9e8e2);
    caja(x - 0.06, x + 0.06, y - 0.035, y + 0.035, F - 0.1, F, 'liso', 0x3a3a3a);
  }
  caja(cx - 0.85, cx + 0.85, cy - 0.19, cy + 0.19, F - 0.15, F, 'liso', 0xf0efe8);
  caja(cx - 0.81, cx + 0.81, cy - 0.155, cy + 0.155, F - 0.17, F, 'liso', 0x3a2a24);
  aviso('frente', cx - 0.79, cx + 0.79, cy - 0.14, cy + 0.14, F - 0.18, 'EL CORRAL', {fondo: 0x3a2a24, tinta: 0xf0642f});

  // Café
  caja(0.75, 1.45, 3.95, 4.5, F - 0.1, F, 'liso', 0x2b2618);
  elipse(1.1, 4.22, 0.62, 0.5, F - 0.105, 0xe3c22e, -PI2, PI2);
  elipse(1.1, 4.22, 0.55, 0.43, F - 0.115, 0x2b2618, -PI2, PI2);
  aviso('frente', 0.68, 1.52, 4.05, 4.4, F - 0.125, 'Café', {fondo: 0x2b2618, tinta: 0xf0d64a});

  // ---------- terrace ----------
  caja(0, W, 0, 0.12, 0, F, 'concreto', 0x7d7770);
  // curved white awning, in three facets
  const perfil = [[F, 3.38], [1.1, 3.27], [0.1, 3.02], [-0.5, 2.68]];
  const X1 = 11.0;
  for (let i = 0; i < 3; i++) {
    const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
    cuad([0, ya, za], [X1, ya, za], [X1, yb, zb], [0, yb, zb], 'liso', 0xd6d5d0);
    // ribs
    for (let k = 0; k <= 6; k++) {
      const x = k * (X1 - 0.06) / 6;
      cuad([x, ya + 0.025, za], [x + 0.06, ya + 0.025, za], [x + 0.06, yb + 0.025, zb], [x, yb + 0.025, zb], 'metal', 0xf0f0ec);
      cuad([x + 0.03, ya + 0.025, za], [x + 0.03, yb + 0.025, zb], [x + 0.03, yb - 0.09, zb], [x + 0.03, ya - 0.09, za], 'metal', 0x55585a);
    }
  }
  caja(0, X1, 2.62, 2.7, -0.53, -0.47, 'metal', 0xc4c4c0);
  caja(0, X1, 2.9, 3.02, 0.06, 0.16, 'metal', NEGRO);
  // awning posts and wall brackets
  for (const x of [0.05, 4.2, 7.85, 10.48]) {
    caja(x, x + 0.1, 0, 2.95, 0.06, 0.16, 'metal', NEGRO);
    caja(x, x + 0.1, 0.1, 3.3, F - 0.12, F, 'metal', NEGRO);
  }
  for (const x of [0.75, 4.3, 7.75, 10.1]) {
    caja(x, x + 0.14, 3.3, 3.9, F - 0.12, F, 'metal', 0xa9acab);
  }

  // dark fence: posts, rails, bars and upper glass
  const valla = 1.65;
  for (let k = 0; k <= 8; k++) {
    const x = k * (W - 0.08) / 8;
    caja(x, x + 0.08, 0, valla + 0.05, 0, 0.08, 'metal', NEGRO);
  }
  baranda('frente', 0, W, 0.1, 0.05, {alto: 1.1, color: NEGRO, cada: 0.16});
  caja(0, W, 1.16, 1.22, 0.02, 0.07, 'metal', NEGRO);
  caja(0, W, valla - 0.05, valla, 0.02, 0.07, 'metal', NEGRO);
  for (let k = 0; k < 8; k++) {
    const x = k * (W - 0.08) / 8;
    if (k % 2 === 0) pano('frente', x + 0.08, x + 1.315, 1.22, valla - 0.05, 0.045, 'vidrio', 0x59656a);
  }
  for (const [cara, x] of [['izq', 0.05], ['der', W - 0.05]]) {
    baranda(cara, 0.08, F, 0.1, x, {alto: 1.1, color: NEGRO, cada: 0.16});
    caja(x - 0.03, x + 0.03, valla - 0.05, valla, 0.05, F, 'metal', NEGRO);
    caja(x - 0.04, x + 0.04, 0, valla + 0.05, 1.1, 1.18, 'metal', NEGRO);
  }
  // red number display hanging under the awning
  caja(5.2, 5.6, 2.55, 2.8, 0.06, 0.16, 'liso', 0x151515);
  caja(5.37, 5.43, 2.8, 2.95, 0.08, 0.14, 'metal', NEGRO);
  aviso('frente', 5.23, 5.57, 2.57, 2.78, 0.05, '0', {fondo: 0x151515, tinta: 0xff3322});

  // ---------- right side: stone wall and directory sign ----------
  caja(W - 0.02, W + 0.03, 0, 0.3, F, 8.5, 'concreto', 0x5f5b55);
  caja(W, W + 0.12, 2.4, 4.6, 3.6, 5.8, 'liso', 0x6d4a3a);
  const placas = [
    ['RESTAURANTES', NARANJA, 0xffffff, 4.27, 4.55],
    ['AUTO-GAS', 0xf1f1ec, 0x2d4c96, 3.8, 4.22],
    ['EL CORRAL', 0xf1f1ec, 0xd9622b, 3.33, 3.75],
    ['SUBWAY', 0xf1f1ec, 0x2f8a3d, 2.8, 3.28],
    ['EN LA RUTA', NARANJA, 0xffffff, 2.46, 2.75]
  ];
  for (const [t, f, k, y0, y1] of placas) {
    aviso('der', 3.67, 5.73, y0, y1, W + 0.13, t, {fondo: f, tinta: k});
  }

  // ---------- right side: En La Ruta store ----------
  const S0 = 8.5, S1 = 19.5;
  caja(W - 0.05, W + 0.12, 3.3, H, S0, S1, 'liso', AZUL);
  caja(W - 0.05, W + 0.1, 2.5, 3.1, S0, S1, 'liso', 0x202c62);
  caja(W - 0.05, W + 0.08, 0, 0.35, S0, 13.8, 'liso', 0x34383f);
  caja(W - 0.05, W + 0.08, 0, 0.35, 16.0, S1, 'liso', 0x34383f);
  // white canopy
  caja(W - 0.05, 11.5, 3.05, 3.36, 7.6, 21.4, 'metal', BLANCO);
  caja(W, 11.44, 3.02, 3.05, 7.7, 21.3, 'liso', 0xb9bab8);
  // glazing
  for (let i = 0; i < 4; i++) {
    const z = S0 + 0.05 + i * 1.31;
    ventana('der', z, z + 1.28, 0.35, 2.5, W, {vidrio: VID, marco: 0x8d9194});
  }
  ventana('der', 13.85, 15.95, 0.05, 2.5, W, {vidrio: 0x46545c, marco: 0xd5d7d7, nx: 2, grosor: 0.1});
  for (let i = 0; i < 3; i++) {
    const z = 16.05 + i * 1.14;
    ventana('der', z, z + 1.11, 0.35, 2.5, W, {vidrio: VID, marco: 0x8d9194});
  }
  // window advertising
  caja(W, W + 0.09, 0.5, 1.75, 11.3, 13.5, 'liso', 0xe39a3a);
  caja(W, W + 0.09, 1.75, 2.25, 11.3, 13.5, 'liso', 0x2c449c);
  aviso('der', 11.4, 13.4, 1.82, 2.18, W + 0.1, 'ANTOJOS', {fondo: 0x2c449c, tinta: 0xffffff});
  // logo
  caja(W + 0.1, W + 0.2, 3.62, 4.62, 9.1, 12.6, 'liso', AMAR);
  caja(W + 0.1, W + 0.2, 3.76, 4.48, 8.95, 12.75, 'liso', AMAR);
  aviso('der', 9.2, 12.5, 3.72, 4.52, W + 0.21, 'En La Ruta', {fondo: AMAR, tinta: 0x24398c});
  // yellow pier and brick end
  caja(W - 0.05, W + 0.16, 0, H + 0.05, S1, 20.3, 'liso', 0xe2ab2b);
  caja(W - 0.02, W + 0.04, 0, 0.3, 20.3, B, 'concreto', 0x77716a);

  // ---------- back: service door and high windows ----------
  // kept flush so that nothing exceeds the lot depth
  pano('fondo', 1.2, 2.3, 0, 2.2, B, 'metal', 0x6d7173);
  for (let i = 0; i < 3; i++) {
    const x = 3.6 + i * 2.2;
    pano('fondo', x, x + 1.2, 2.5, 3.2, B, 'vidrio', VID);
  }

  // ---------- rooftop equipment ----------
  // round pale extractor behind the SUBWAY sign
  const prisma = (px, pz, r, y0, y1, color) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ax = px + r * Math.cos(a), az = pz + r * Math.sin(a);
      const bx = px + r * Math.cos(b), bz = pz + r * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'metal', color);
      cuad([ax, y1, az], [bx, y1, bz], [px, y1 + 0.08, pz], [px, y1 + 0.08, pz], 'metal', color);
    }
  };
  prisma(5.2, 4.6, 0.38, 4.5, 5.25, 0xb9bab5);
  prisma(5.2, 4.6, 0.52, 5.2, 5.42, 0xcfcfca);
  caja(7.6, 9.2, 4.5, 5.35, 8.8, 10.2, 'metal', 0xb4b6b4);
  caja(7.75, 9.05, 5.35, 5.42, 8.95, 10.05, 'metal', 0x4b4e50);
  caja(2.2, 3.6, 4.5, 5.3, 13.0, 14.3, 'metal', GRIS);
  caja(2.35, 3.45, 5.3, 5.36, 13.15, 14.15, 'metal', 0x4b4e50);
  caja(6.0, 6.25, 4.5, 5.6, 16.0, 16.25, 'metal', 0x8b8e8e);
}
