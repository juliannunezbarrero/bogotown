export const medidas = { ancho: 12.6, fondo: 24.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STUCCO = 0x353940, NEGRO = 0x17181b, FASCIA = 0x3b424c, BEIGE = 0xc9b48c,
        SOFFIT = 0xcfc4b2, GRIS = 0xa39d92, VID = 0x46525c, VOSC = 0x1d2126, BLANCO = 0xdedcd6;

  // box attached to a wall plane, projecting outwards by d
  function sale(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
  }
  // long horizontal brick / stone slats
  function lajas(cara, a0, a1, y0, y1, p, base){
    const tonos = base || [0xc7ad7b, 0xb99d6b, 0xcdb688, 0xbfa473];
    pano(cara, a0, a1, y0, y1, p - 0.012, 'liso', base ? 0x8f8c84 : 0x7d6743);
    const n = Math.max(1, Math.round((y1 - y0) / 0.13)), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      sale(cara, a0, a1, y0 + i * h + 0.012, y0 + (i + 1) * h - 0.012, p, 0.05, 'liso', tonos[(i * 3 + (i >> 2)) % tonos.length]);
  }

  // ---------- MASSING ----------
  const tramos = [[0, 8, 12.5], [8, 16, 12.3], [16, 24.5, 12.1]];
  tramos.forEach(([z0, z1, x1], i) => {
    caja(4.66, x1, 3.0, 6.05, z0, z1, 'concreto', STUCCO);
    caja(4.66, x1, 0, 3.0, i === 0 ? 0.35 : z0, z1, 'concreto', STUCCO);
    caja(4.66, x1 + (i === 2 ? 0 : 0.04), 6.05, 6.75, i === 0 ? -0.7 : z0, i === 2 ? 24.6 : z1, 'concreto', FASCIA);
  });
  caja(0.6, 4.7, 0, 6.05, 4.7, 18.2, 'concreto', STUCCO);
  caja(1.9, 4.7, 0, 5.95, 18.2, 24.5, 'concreto', STUCCO);
  // deep eaves
  caja(0, 4.66, 6.05, 6.75, 4.0, 18.2, 'concreto', FASCIA);
  caja(1.4, 4.66, 5.95, 6.4, 18.2, 24.6, 'concreto', FASCIA);
  // light soffits
  caja(4.7, 12.45, 5.99, 6.05, -0.64, 0, 'liso', SOFFIT);
  caja(0.06, 4.6, 5.99, 6.05, 4.06, 4.7, 'liso', SOFFIT);
  caja(0.06, 0.6, 5.99, 6.05, 4.7, 18.14, 'liso', SOFFIT);
  caja(1.46, 1.9, 5.9, 5.95, 18.2, 24.5, 'liso', SOFFIT);
  // weathered coping
  caja(4.66, 12.54, 6.75, 6.81, -0.7, -0.5, 'concreto', 0x6f7071);
  caja(0, 4.66, 6.75, 6.81, 4.0, 4.2, 'concreto', 0x6f7071);
  caja(0, 0.2, 6.75, 6.81, 4.2, 18.2, 'concreto', 0x6f7071);
  caja(4.66, 4.86, 6.75, 6.81, -0.5, 4.0, 'concreto', 0x6f7071);
  // roof surfaces
  techo(4.9, 12.05, -0.45, 24.4, 6.77, 'concreto', 0x77777a);
  techo(0.25, 4.9, 4.25, 18.1, 6.77, 'concreto', 0x77777a);
  techo(1.6, 4.6, 18.3, 24.4, 6.42, 'concreto', 0x6d6e70);

  // rooftop volume with a small gabled roof
  caja(5.2, 8.8, 6.7, 7.3, 15.5, 20, 'concreto', 0x4a4d52);
  inclinado(5.1, 8.9, 7.28, 15.4, 7.85, 17.75, 'metal', 0x44484e);
  inclinado(5.1, 8.9, 7.85, 17.75, 7.28, 20.1, 'metal', 0x44484e);
  cuad([5.2, 7.3, 15.5], [5.2, 7.3, 20], [5.2, 7.84, 17.8], [5.2, 7.84, 17.7], 'concreto', 0x4a4d52);
  cuad([8.8, 7.3, 15.5], [8.8, 7.3, 20], [8.8, 7.84, 17.8], [8.8, 7.84, 17.7], 'concreto', 0x4a4d52);
  // antennas
  [[3.2, 15.8, 8.6], [3.9, 17.0, 8.4]].forEach(([x, z, h]) => {
    caja(x - 0.025, x + 0.025, 6.7, h, z - 0.025, z + 0.025, 'metal', 0x6a6c70);
    for (let i = 0; i < 3; i++)
      caja(x - 0.5 + i * 0.1, x + 0.5 - i * 0.1, h - 0.15 - i * 0.16, h - 0.12 - i * 0.16, z - 0.02, z + 0.02, 'metal', 0x6a6c70);
  });
  // satellite dish
  caja(10.17, 10.23, 6.7, 7.4, 0.5, 0.56, 'metal', 0x3a3c40);
  {
    const c = [10.2, 7.38, 0.5], r = 0.42, q = [];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      q.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), c[2] - 0.12 + 0.12 * Math.sin(a)]);
    }
    for (let i = 0; i < 8; i += 2) cuad(c, q[i], q[i + 1], q[(i + 2) % 8], 'metal', 0x34363a);
    caja(10.18, 10.22, 7.35, 7.39, 0.1, 0.52, 'metal', 0x55585c);
  }

  // ---------- MAIN FACADE, RIGHT BLOCK, UPPER FLOOR ----------
  lajas('frente', 4.66, 9.2, 3.12, 4.28, 0);
  sale('frente', 4.66, 9.2, 4.28, 4.35, 0, 0.09, 'liso', BEIGE);
  lajas('frente', 4.66, 4.9, 4.35, 5.42, 0);
  sale('frente', 4.9, 7.4, 5.42, 5.99, 0, 0.03, 'liso', 0x1e2024);
  ventana('frente', 4.9, 7.4, 4.35, 5.42, 0, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  lajas('frente', 7.4, 9.25, 4.35, 5.42, 0);
  ventana('frente', 7.9, 9.25, 5.46, 5.96, 0, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1, grosor: 0.05});
  sale('frente', 8.05, 8.17, 5.2, 5.4, 0, 0.18, 'liso', NEGRO);
  ventana('frente', 9.28, 11.5, 4.35, 5.5, 0, {vidrio: 0x2a3036, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 9.28, 11.5, 5.5, 5.96, 0, {vidrio: 0x2a3036, marco: NEGRO, nx: 4, ny: 1, grosor: 0.05});
  // projecting concrete planter box
  sale('frente', 9.12, 11.9, 3.1, 4.28, 0, 0.42, 'concreto', GRIS);
  sale('frente', 9.1, 11.92, 4.28, 4.34, 0, 0.45, 'concreto', 0x8b867c);

  // ---------- MAIN FACADE, RIGHT BLOCK, GROUND FLOOR ----------
  const g = 0.35;
  caja(4.66, 6.1, 2.88, 3.1, -0.05, g, 'liso', 0x25272b);
  caja(6.1, 11.4, 2.88, 3.1, -0.05, g, 'liso', BEIGE);
  lajas('frente', 4.7, 6.1, 0, 2.15, g, [0xd6d3cb, 0xcac7bf, 0xdedbd3]);
  ventana('frente', 4.72, 6.05, 2.2, 2.85, g, {vidrio: VOSC, marco: NEGRO, nx: 6, ny: 2, grosor: 0.05});
  // black folding gate
  for (let i = 0; i < 8; i++)
    caja(4.76 + i * 0.12, 4.79 + i * 0.12, 0, 2.15, g - 0.14, g - 0.1, 'metal', NEGRO);
  [0.08, 0.75, 1.4, 2.1].forEach(y => caja(4.74, 5.65, y, y + 0.05, g - 0.15, g, 'metal', NEGRO));
  // concrete piers and shopfronts
  caja(6.1, 6.68, 0, 2.88, 0, g + 0.02, 'concreto', 0x9a9388);
  ventana('frente', 6.68, 7.6, 0.03, 2.86, g, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  caja(7.6, 8.1, 0, 2.88, 0, g + 0.02, 'concreto', 0x9a9388);
  ventana('frente', 8.1, 9.05, 0.03, 2.86, g, {vidrio: 0x5b6569, marco: NEGRO, nx: 1, ny: 1});
  caja(8.18, 8.22, 0.85, 1.7, g - 0.14, g, 'metal', NEGRO);
  ventana('frente', 9.05, 11.3, 0.03, 2.86, g, {vidrio: 0x78848a, marco: NEGRO, nx: 1, ny: 1});
  caja(11.3, 11.42, 0, 2.9, 0, g + 0.02, 'concreto', 0x9a9388);
  // black awning beam
  caja(5.4, 8.1, 2.62, 2.84, -0.65, g, 'metal', 0x202329);
  caja(5.32, 5.4, 2.64, 2.8, -0.65, -0.4, 'liso', 0xc7a63c);
  // door at the right
  caja(11.45, 12.3, 0, 2.3, g - 0.05, g + 0.02, 'metal', 0x1d1f23);
  rejilla(11.5, 12.25, 0.08, 2.22, 2, 3, (a0, a1, y0, y1) =>
    caja(a0, a1, y0, y1, g - 0.08, g, 'metal', 0x292c31), {margenX: 0.05, margenY: 0.06});
  aviso('frente', 11.75, 12.0, 2.4, 2.52, g - 0.02, '14-08', {fondo: 0xe8e8e8, tinta: 0x111111});
  caja(12.3, 12.5, 0, 3.0, 0, g + 0.02, 'concreto', STUCCO);
  caja(12.32, 12.48, 2.2, 2.55, -0.1, 0.02, 'metal', 0x24262a);

  // return wall between the two front planes
  lajas('izq', 0, 3.95, 3.12, 5.9, 4.66);
  lajas('izq', g, 4.3, 0, 2.9, 4.66, [0xd6d3cb, 0xcac7bf, 0xdedbd3]);

  // ---------- CASTEL CORNER ----------
  caja(0.06, 4.6, 3.05, 4.15, 4.05, 9.2, 'metal', 0x1e1f23);
  caja(0.03, 4.62, 4.13, 4.19, 4.02, 9.23, 'metal', 0x101113);
  for (let i = 1; i < 6; i++) caja(0.06 + i * 0.757, 0.075 + i * 0.757, 3.06, 4.13, 4.035, 4.06, 'metal', 0x0c0d0e);
  for (let i = 1; i < 9; i++) caja(0.045, 0.07, 3.06, 4.13, 4.05 + i * 0.572, 4.065 + i * 0.572, 'metal', 0x0c0d0e);
  aviso('frente', 2.0, 4.2, 3.3, 3.88, 4.025, 'CASTEL', {fondo: 0x1e1f23, tinta: 0xf4f4f4});
  aviso('izq', 4.12, 5.9, 3.2, 3.78, 0.035, 'CASTEL', {fondo: 0x1e1f23, tinta: 0xf4f4f4});
  // glazed corner display over a recessed black plinth
  caja(0.3, 4.58, 0.68, 3.05, 4.4, 6.0, 'vidrio', 0x7b878c);
  caja(0.14, 4.6, 0.56, 0.7, 4.2, 6.1, 'liso', NEGRO);
  caja(0.55, 4.1, 0, 0.56, 4.6, 5.95, 'liso', 0x0f1012);
  ventana('frente', 0.3, 4.58, 0.7, 3.05, 4.4, {vidrio: 0x7b878c, marco: 0x24262a, nx: 3, ny: 1, grosor: 0.04, saliente: 0.03});
  ventana('izq', 4.4, 6.0, 0.7, 3.05, 0.3, {vidrio: 0x7b878c, marco: 0x24262a, nx: 1, ny: 1, grosor: 0.04, saliente: 0.03});
  // Castel front, upper floor
  ventana('frente', 1.9, 4.2, 4.35, 5.5, 4.7, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1});
  ventana('frente', 1.9, 4.2, 5.5, 5.96, 4.7, {vidrio: 0x87929a, marco: 0x55585c, nx: 2, ny: 1, grosor: 0.04});
  aviso('frente', 2.5, 3.5, 5.55, 5.8, 4.62, '3223453478', {fondo: 0xe6e8ec, tinta: 0x24345c});
  aviso('frente', 2.55, 3.45, 4.95, 5.4, 4.62, 'ARRIENDA', {fondo: 0xe9c9d2, tinta: 0xb02a48});
  aviso('frente', 2.55, 3.45, 4.6, 4.9, 4.62, '31879 88321', {fondo: 0xf0f0f0, tinta: 0x1b2350});
  lajas('frente', 4.2, 4.66, 4.35, 5.95, 4.7);
  sale('frente', 0.6, 4.62, 4.17, 4.35, 4.7, 0.09, 'liso', BEIGE);

  // ---------- LEFT STREET FACADE, UPPER FLOOR ----------
  const L = 0.6;
  sale('izq', 4.7, 9.2, 4.17, 4.35, L, 0.09, 'liso', BEIGE);
  ventana('izq', 5.0, 8.4, 4.35, 5.5, L, {vidrio: VID, marco: NEGRO, nx: 5, ny: 1});
  ventana('izq', 5.0, 8.4, 5.5, 5.96, L, {vidrio: 0x87929a, marco: 0x55585c, nx: 4, ny: 1, grosor: 0.04});
  aviso('izq', 5.65, 6.75, 4.68, 5.42, L - 0.09, 'ARRIENDA 6460451', {fondo: 0x2f76b8, tinta: 0xffffff});
  aviso('izq', 7.0, 7.95, 5.12, 5.42, L - 0.09, '3115681932', {fondo: 0xe8eaee, tinta: 0x24345c});
  aviso('izq', 7.0, 7.95, 4.8, 5.1, L - 0.09, '3223453478', {fondo: 0xe8eaee, tinta: 0x24345c});
  aviso('izq', 7.0, 7.95, 4.48, 4.78, L - 0.09, '3223453499', {fondo: 0xe8eaee, tinta: 0x24345c});
  lajas('izq', 8.4, 9.2, 4.35, 5.42, L);
  sale('izq', 8.45, 8.8, 5.42, 5.99, L, 0.05, 'liso', 0xb79a68);
  ventana('izq', 9.2, 11.3, 4.3, 5.42, L, {vidrio: 0x2b3137, marco: NEGRO, nx: 3, ny: 1});
  for (let i = 1; i < 12; i++) caja(L - 0.05, L, 4.36, 5.36, 9.2 + i * 0.175, 9.215 + i * 0.175, 'metal', 0x8d8b84);
  aviso('izq', 9.95, 10.75, 4.85, 5.38, L - 0.09, 'ARRIENDA', {fondo: 0xe9c9d2, tinta: 0xb02a48});
  aviso('izq', 9.95, 10.7, 4.55, 4.82, L - 0.09, '31879 88321', {fondo: 0xf0f0f0, tinta: 0x1b2350});
  lajas('izq', 11.3, 15.2, 4.3, 5.42, L);
  lajas('izq', 9.2, 15.2, 3.12, 4.3, L);
  sale('izq', 13.6, 14.3, 4.9, 5.35, L, 0.08, 'liso', BLANCO);
  // clerestory strip under the eave
  ventana('izq', 8.85, 12.1, 5.46, 5.97, L, {vidrio: 0x5a5a54, marco: 0x4a4640, nx: 12, ny: 1, grosor: 0.04});
  sale('izq', 12.1, 12.35, 5.42, 5.99, L, 0.05, 'liso', 0xa58c62);
  ventana('izq', 12.35, 15.2, 5.46, 5.97, L, {vidrio: 0x34383b, marco: 0x2c2c2c, nx: 10, ny: 1, grosor: 0.04});
  // rear window with louvres and beige apron
  ventana('izq', 15.3, 17.8, 4.3, 5.5, L, {vidrio: 0x3a4248, marco: NEGRO, nx: 3, ny: 5, grosor: 0.05});
  ventana('izq', 15.3, 17.8, 5.5, 5.96, L, {vidrio: VOSC, marco: NEGRO, nx: 6, ny: 1, grosor: 0.05});
  sale('izq', 15.2, 18.1, 3.55, 4.25, L, 0.3, 'liso', 0xc3b79f);

  // ---------- LEFT STREET FACADE, GROUND FLOOR ----------
  ventana('izq', 6.15, 8.2, 0.03, 2.9, L, {vidrio: 0x3d464b, marco: NEGRO, nx: 2, ny: 1});
  caja(L - 0.12, L, 0, 0.06, 6.15, 8.2, 'liso', 0x3a3a3a);
  caja(L - 0.12, L + 0.02, 0, 3.05, 8.2, 8.4, 'liso', BLANCO);
  lajas('izq', 8.4, 10.2, 0, 0.36, L);
  sale('izq', 8.38, 10.25, 0.36, 0.48, L, 0.2, 'liso', NEGRO);
  ventana('izq', 8.4, 10.2, 0.48, 2.95, L, {vidrio: 0x7d888c, marco: BLANCO, nx: 1, ny: 1, grosor: 0.1, saliente: 0.12});
  lajas('izq', 10.2, 10.65, 0, 2.6, L);
  // double black door
  sale('izq', 10.68, 12.42, 0, 2.45, L, 0.05, 'metal', 0x121214);
  rejilla(10.74, 12.36, 0.06, 2.4, 2, 1, (a0, a1, y0, y1) => {
    sale('izq', a0, a1, y0, y1, L, 0.09, 'metal', 0x1f1f22);
    for (let k = 0; k < 3; k++)
      for (let j = 0; j < 3; j++) {
        const w = (a1 - a0) / 3, a = a0 + k * w + 0.06, b = y0 + 0.12 + j * 0.72 + (k % 2) * 0.08;
        sale('izq', a, a + w - 0.12, b, b + 0.52, L, 0.12, 'metal', 0x2b2a2c);
      }
  }, {margenX: 0.02, margenY: 0});
  sale('izq', 11.5, 11.58, 1.05, 1.2, L, 0.15, 'metal', 0xb08a50);
  aviso('izq', 11.2, 11.55, 2.46, 2.58, L - 0.07, '14-12', {fondo: 0xeeeeee, tinta: 0x111111});
  lajas('izq', 12.42, 12.75, 0, 2.6, L);
  caja(0.08, L + 0.02, 2.6, 2.85, 10.4, 12.75, 'metal', 0x25272b);
  sale('izq', 9.2, 12.8, 2.95, 3.12, L, 0.07, 'liso', 0x25272b);

  // bar: dark front, slatted brick and sloping black awning
  lajas('izq', 12.8, 14.6, 0.0, 2.7, L);
  ventana('izq', 14.7, 17.9, 0.05, 2.6, L, {vidrio: 0x14171a, marco: NEGRO, nx: 4, ny: 1});
  const TOLDO = 0x1b1c1f;
  cuad([L, 3.5, 12.7], [L, 3.5, 18.2], [0.02, 2.65, 18.2], [0.02, 2.65, 12.7], 'liso', TOLDO);
  cuad([L, 3.5, 12.7], [0.02, 2.65, 12.7], [0.02, 2.42, 12.7], [L, 2.42, 12.7], 'liso', TOLDO);
  caja(0.01, 0.05, 2.42, 2.66, 12.7, 18.2, 'liso', 0x232428);
  caja(0.005, 0.05, 2.64, 2.68, 12.7, 18.2, 'liso', 0xcfcfcb);
  [12.75, 15.4, 18.1].forEach(z => caja(0.02, 0.07, 0, 2.5, z, z + 0.05, 'metal', NEGRO));
  // slatted black planters with a glass screen
  caja(0.05, 0.42, 0, 0.85, 12.8, 16.6, 'liso', 0x25262a);
  for (let i = 0; i < 5; i++) caja(0.03, 0.06, 0.05 + i * 0.16, 0.17 + i * 0.16, 12.8, 16.6, 'liso', 0x303136);
  caja(0.09, 0.38, 0.85, 1.08, 12.85, 16.55, 'liso', 0x3f5230);
  cuad([0.05, 0.85, 12.8], [L, 0.85, 12.8], [L, 2.45, 12.8], [0.05, 2.45, 12.8], 'vidrio', 0x5d686a);
  cuad([0.05, 0, 12.8], [L, 0, 12.8], [L, 0.85, 12.8], [0.05, 0.85, 12.8], 'liso', 0x25262a);

  // ---------- REAR SET-BACK SECTION ----------
  const R = 1.9;
  ventana('izq', 18.7, 21.2, 4.25, 5.6, R, {vidrio: 0x3a4248, marco: NEGRO, nx: 3, ny: 5, grosor: 0.05});
  ventana('izq', 21.6, 24.0, 4.25, 5.6, R, {vidrio: 0x3a4248, marco: NEGRO, nx: 3, ny: 5, grosor: 0.05});
  sale('izq', 18.4, 24.3, 3.4, 4.15, R, 0.12, 'liso', 0xc3b79f);
  aviso('izq', 19.6, 22.6, 3.45, 4.1, R - 0.14, 'DONDE CHOPA', {fondo: 0xd9cf4a, tinta: 0x1f6a5a});
  cuad([R, 3.35, 18.2], [R, 3.35, 23.6], [1.42, 2.65, 23.6], [1.42, 2.65, 18.2], 'liso', TOLDO);
  caja(1.41, 1.45, 2.42, 2.66, 18.2, 23.6, 'liso', 0x232428);
  caja(1.42, 1.47, 0, 2.5, 23.5, 23.55, 'metal', NEGRO);
  ventana('izq', 18.6, 21.0, 0.05, 2.6, R, {vidrio: 0x1b1f22, marco: NEGRO, nx: 3, ny: 1});
  ventana('izq', 21.4, 24.0, 0.7, 2.6, R, {vidrio: 0x59656a, marco: 0x8d8f90, nx: 3, ny: 1});
  // the two round bar signs on brackets, perpendicular to the wall
  [[5.05, 'DONDE'], [4.4, 'PIRANA']].forEach(([y, t], k) => {
    const r = 0.29, cx = 0.31, z = 18.0;
    const o = [];
    for (let i = 0; i < 8; i++) o.push([cx + r * Math.cos(i * Math.PI / 4 + Math.PI / 8), y + r * Math.sin(i * Math.PI / 4 + Math.PI / 8), z]);
    for (let i = 0; i < 8; i += 2) cuad([cx, y, z], o[i], o[i + 1], o[(i + 2) % 8], 'liso', k ? 0x23301c : 0x101010);
    caja(0.2, L + 0.02, y - 0.02, y + 0.02, z + 0.005, z + 0.04, 'metal', NEGRO);
    aviso('frente', cx - 0.22, cx + 0.22, y - 0.1, y + 0.1, z - 0.02, t, {fondo: k ? 0x23301c : 0x101010, tinta: k ? 0x9ccc3c : 0xe0c060});
  });

  // ---------- BACK ----------
  [[2.4, 4.2], [5.4, 7.2], [8.0, 9.8], [10.3, 11.7]].forEach(([a, b], i) => {
    ventana('fondo', a, b, 4.2, 5.4, 24.5, {vidrio: VID, marco: 0x2a2c30, nx: 2, ny: 1});
    if (i !== 2) ventana('fondo', a, b, 1.1, 2.3, 24.5, {vidrio: VID, marco: 0x2a2c30, nx: 2, ny: 1});
  });
  caja(8.4, 9.4, 0, 2.2, 24.48, 24.56, 'metal', 0x2a2c30);
}
