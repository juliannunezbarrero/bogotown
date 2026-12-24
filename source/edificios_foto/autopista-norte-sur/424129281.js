export const medidas = { ancho: 10.5, fondo: 24.5, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1f2125, NEGRO2 = 0x292b30, MARCO = 0x17181b, GRIS = 0x8b8a85;
  const VID = 0x39444a, VOSC = 0x20262b, BLANCO = 0xe9ebec;
  const W = 10.5, F = 24.4;

  // ---------- Main volumes ----------
  caja(0, W, 0, 7.2, 0.45, 2.2, 'liso', NEGRO);
  caja(0, W, 0, 7.2, 2.2, F, 'concreto', GRIS);

  // Front frame: piers, central divider, tall fascia, floor band
  caja(0, 0.5, 0, 6.1, 0, 0.45, 'liso', NEGRO);
  caja(10.1, W, 0, 6.1, 0, 0.45, 'liso', NEGRO);
  caja(5.15, 5.35, 0, 6.1, 0, 0.45, 'liso', NEGRO);
  caja(0, W, 6.1, 8.1, 0, 0.45, 'liso', NEGRO);
  caja(0.5, 5.15, 3.08, 3.35, 0.05, 0.45, 'liso', NEGRO2);
  caja(5.35, 10.1, 3.08, 3.35, 0.05, 0.45, 'liso', NEGRO2);
  // Metal coping and subtle fascia joints
  caja(0, W, 8.02, 8.1, -0.04, 0, 'metal', 0x303238);
  for (const x of [2.6, 5.25, 7.9]) pano('frente', x - 0.01, x + 0.01, 6.12, 8.0, -0.006, 'liso', 0x121316);

  // Parapets
  caja(0, 0.2, 7.2, 8.0, 0.45, 2.2, 'liso', NEGRO);
  caja(W - 0.2, W, 7.2, 8.0, 0.45, 2.2, 'liso', NEGRO);
  caja(0, 0.2, 7.2, 7.65, 2.2, F, 'concreto', GRIS);
  caja(W - 0.2, W, 7.2, 7.65, 2.2, F, 'concreto', GRIS);
  caja(0.2, W - 0.2, 7.2, 7.65, F - 0.2, F, 'concreto', GRIS);

  // ---------- Fascia signs ----------
  const S = -0.02;
  const q = (a, z, c) => cuad([a[0], a[1], z], [a[2], a[3], z], [a[4], a[5], z], [a[6], a[7], z], 'liso', c);
  // MUNDO uniformes: slanted wing logo
  q([1.02, 7.02, 1.32, 7.02, 1.62, 7.36, 1.3, 7.36], S, BLANCO);
  q([1.38, 6.98, 1.6, 6.98, 1.88, 7.26, 1.66, 7.3], S, 0x7fa6d6);
  aviso('frente', 2.0, 4.85, 6.85, 7.5, S, 'MUNDO', {fondo: NEGRO, tinta: 0xdfe1e3});
  aviso('frente', 3.3, 4.85, 6.53, 6.83, S, 'uniformes', {fondo: NEGRO, tinta: 0xdfe1e3});
  // los pinos: dot and two stacked curves
  q([6.38, 7.5, 6.46, 7.42, 6.54, 7.5, 6.46, 7.58], S, BLANCO);
  const curva = (cx, y, r, h, g) => {
    const xs = [-1, -0.5, 0, 0.5, 1], ys = [1, 0.3, 0, 0.3, 1];
    for (let i = 0; i < 4; i++) {
      q([cx + xs[i] * r, y + ys[i] * h, cx + xs[i + 1] * r, y + ys[i + 1] * h,
         cx + xs[i + 1] * r, y + ys[i + 1] * h + g, cx + xs[i] * r, y + ys[i] * h + g], S, BLANCO);
    }
  };
  curva(6.46, 7.2, 0.2, 0.08, 0.08);
  curva(6.46, 6.98, 0.31, 0.12, 0.09);
  aviso('frente', 6.95, 9.75, 6.95, 7.55, S, 'los pinos', {fondo: NEGRO, tinta: 0xf4f5f6});
  aviso('frente', 6.95, 9.75, 6.6, 6.9, S, 'Centro de Experiencia', {fondo: NEGRO, tinta: 0xe4e6e8});

  // ---------- Left billboard: two people in uniform ----------
  caja(0.5, 5.15, 3.35, 6.1, 0.12, 0.45, 'liso', 0x9eabae);
  const B = 0.1, B2 = 0.085, B3 = 0.07;
  pano('frente', 0.5, 5.15, 3.35, 3.65, B, 'liso', 0x8c999d);
  const PIEL = 0xb98d7c, ROSA = 0xb9757a, MALVA = 0x77656f, PELO = 0x4b3b38;
  // standing woman
  q([1.0, 3.7, 1.28, 3.7, 1.36, 4.6, 1.02, 4.6], B2, ROSA);
  q([1.3, 3.7, 1.55, 3.7, 1.6, 4.6, 1.3, 4.6], B2, ROSA);
  q([0.98, 4.55, 1.62, 4.55, 1.56, 5.35, 1.08, 5.35], B2, ROSA);
  q([1.56, 5.3, 1.6, 5.05, 1.86, 4.75, 1.8, 5.0], B2, PIEL);
  q([1.2, 5.35, 1.46, 5.35, 1.48, 5.72, 1.2, 5.72], B2, PIEL);
  q([1.14, 5.5, 1.24, 5.45, 1.46, 5.84, 1.2, 5.84], B3, PELO);
  // seated man
  q([2.02, 4.5, 2.55, 4.5, 2.6, 5.2, 2.02, 5.2], B2, MALVA);
  q([1.75, 4.15, 2.3, 4.35, 2.4, 4.65, 1.8, 4.6], B2, MALVA);
  q([2.3, 4.35, 2.85, 4.2, 2.8, 4.6, 2.3, 4.65], B2, MALVA);
  q([1.78, 3.75, 2.0, 3.75, 2.05, 4.25, 1.78, 4.25], B2, MALVA);
  q([2.55, 3.75, 2.78, 3.75, 2.84, 4.3, 2.6, 4.3], B2, MALVA);
  q([2.05, 4.65, 2.5, 4.6, 2.5, 4.74, 2.05, 4.79], B3, PIEL);
  q([2.18, 5.2, 2.42, 5.2, 2.44, 5.55, 2.16, 5.55], B2, PIEL);
  q([2.14, 5.48, 2.46, 5.48, 2.42, 5.66, 2.18, 5.66], B3, PELO);
  // small brand marks along the bottom
  for (const x of [0.7, 1.7, 2.9, 4.1]) pano('frente', x, x + 0.6, 3.47, 3.54, B2, 'liso', 0x596367);
  // panel seams
  for (const x of [2.05, 3.6]) pano('frente', x, x + 0.012, 3.66, 6.08, 0.06, 'liso', 0x8c999c);

  // ---------- Right billboard: los pinos ----------
  const FB = 0x8d9b9c;
  caja(5.35, 10.1, 3.35, 6.1, 0.12, 0.45, 'liso', FB);
  aviso('frente', 5.5, 8.05, 5.45, 5.88, B, 'LA EVOLUCIÓN', {fondo: FB, tinta: 0xc9d3d2});
  aviso('frente', 5.5, 7.75, 5.18, 5.4, B, 'DE LAS TIENDAS MÉDICAS', {fondo: FB, tinta: 0xb9c5c4});
  for (let i = 0; i < 4; i++) pano('frente', 5.55, 6.75 - (i % 2) * 0.25, 4.92 - i * 0.18, 4.97 - i * 0.18, B, 'liso', 0xabb8b8);
  aviso('frente', 5.5, 7.85, 3.86, 4.18, B, '301 371 83 34', {fondo: FB, tinta: 0x25323c});
  // woman in a dark jacket, and the person facing her
  const JAC = 0x29252f, RUB = 0x9a7a5c, CARA = 0xc7a18e;
  q([7.95, 3.75, 9.35, 3.75, 9.05, 4.75, 8.35, 4.95], B, JAC);
  q([9.0, 3.75, 9.7, 3.95, 9.5, 4.45, 8.95, 4.45], B, JAC);
  q([8.4, 4.75, 8.8, 4.75, 8.95, 5.95, 8.5, 5.75], B, RUB);
  q([8.7, 4.95, 9.08, 5.0, 9.15, 5.75, 8.75, 5.85], B2, CARA);
  q([8.62, 5.65, 9.12, 5.72, 9.0, 5.98, 8.66, 5.95], B3, RUB);
  q([9.5, 3.75, 10.08, 3.75, 10.08, 4.85, 9.65, 4.75], B2, 0xb4b2ae);
  q([9.5, 4.8, 10.05, 4.75, 10.08, 5.6, 9.6, 5.6], B, 0xb68f7e);
  q([9.65, 5.25, 10.08, 4.95, 10.08, 5.9, 9.65, 5.8], B2, 0x75665d);
  q([9.1, 4.4, 9.35, 4.35, 9.7, 4.95, 9.5, 5.05], B3, CARA);
  aviso('frente', 5.35, 10.1, 3.35, 3.75, 0.06, 'www.tiendamedicalospinos.com', {fondo: 0x3b4144, tinta: 0xf0f2f2});

  // ---------- Recessed shopfront ----------
  const G = 0.45;
  const v = (a, b, y0, y1, c, nx, ny) =>
    ventana('frente', a, b, y0, y1, G, {vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.06, nx: nx, ny: ny});
  // left shop: display, entrance, display
  v(0.5, 2.75, 0.3, 3.08, VID, 2, 1);
  v(2.75, 4.05, 0.05, 2.45, VOSC, 2, 1);
  v(2.75, 4.05, 2.45, 3.08, VID, 1, 1);
  v(4.05, 5.15, 0.3, 3.08, VID, 1, 1);
  caja(0.5, 2.72, 0, 0.3, 0.3, G, 'liso', 0xc9cac7);
  caja(4.08, 5.15, 0, 0.3, 0.3, G, 'liso', 0xc9cac7);
  caja(2.75, 4.05, 0, 0.05, 0.25, G, 'concreto', 0x77756f);
  // right shop: tall glazing with a glass door
  v(5.35, 6.7, 0.08, 3.08, VID, 1, 1);
  v(6.7, 7.95, 0.08, 3.08, VID, 1, 1);
  v(7.95, 8.95, 0.08, 2.35, VOSC, 1, 1);
  v(7.95, 8.95, 2.35, 3.08, VID, 1, 1);
  v(8.95, 10.1, 0.08, 3.08, VID, 1, 1);
  caja(5.35, 10.1, 0, 0.08, 0.32, G, 'metal', 0x4a4c4e);
  // frosted safety strip
  for (const r of [[5.42, 6.63], [6.77, 7.88], [9.02, 10.04]])
    pano('frente', r[0], r[1], 1.88, 1.94, 0.42, 'liso', 0xaab4b6);
  // door handles
  for (const x of [3.3, 3.46, 8.1]) caja(x, x + 0.035, 0.85, 1.5, 0.35, G, 'metal', 0xc4c7c9);

  // Small camera and floodlights on the front
  caja(5.19, 5.31, 4.55, 4.67, -0.16, 0, 'metal', 0xd5d6d6);
  caja(5.2, 5.3, 3.75, 3.86, -0.14, 0, 'metal', 0xc4c6c7);
  caja(0.55, 0.85, 6.0, 6.1, -0.12, 0.12, 'metal', 0x111215);

  // ---------- Side party walls: slight pilasters ----------
  for (let i = 1; i < 5; i++) {
    const z = 2.2 + i * 4.44;
    pano('izq', z - 0.02, z + 0.02, 0, 7.6, -0.005, 'liso', 0x6f6e6a);
    pano('der', z - 0.02, z + 0.02, 0, 7.6, W + 0.005, 'liso', 0x6f6e6a);
  }

  // ---------- Back facade ----------
  rejilla(0.8, 9.7, 4.2, 5.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, {vidrio: VID, marco: 0x3a3c3e, nx: 2, ny: 1, saliente: 0.05});
  }, {margenX: 0.3, margenY: 0.1});
  ventana('fondo', 1.1, 4.2, 1.2, 2.5, F, {vidrio: VID, marco: 0x3a3c3e, nx: 3, ny: 1, saliente: 0.05});
  pano('fondo', 6.6, 9.0, 0, 2.6, F + 0.02, 'metal', 0x55585b);
  for (let i = 1; i < 6; i++) pano('fondo', 6.6, 9.0, i * 0.43, i * 0.43 + 0.03, F + 0.03, 'metal', 0x3d4042);

  // ---------- Roof ----------
  techo(0.2, W - 0.2, 0.45, F - 0.2, 7.22, 'metal', 0x8f9496);
  for (let i = 1; i < 14; i++) {
    const z = 0.6 + i * 1.65;
    caja(0.2, W - 0.2, 7.2, 7.27, z, z + 0.06, 'metal', 0x7b8083);
  }
  for (const z of [7.5, 14.1]) {
    caja(3.4, 7.1, 7.2, 7.45, z, z + 1.3, 'metal', 0x6e7375);
    techo(3.5, 7.0, z + 0.1, z + 1.2, 7.47, 'vidrio', 0x8fa5ad);
  }
  caja(7.8, 9.0, 7.2, 7.95, 18.6, 19.6, 'metal', 0xb9bcbc);
  caja(1.4, 2.4, 7.2, 7.9, 19.0, 19.9, 'metal', 0xb9bcbc);
}
