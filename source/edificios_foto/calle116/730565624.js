export const medidas = { ancho: 21.3, fondo: 18.0, alto: 4.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2a55ae, AZUL_LETRERO = 0x1c3f9c, BEIGE = 0xcdc6b6, LADRILLO = 0x9b694f;
  const LADRILLO_CLARO = 0xb98a68, CONCRETO = 0x8f8a80, BANDA = 0x6c6761, CUBIERTA = 0x85827c;
  const OSCURO = 0x26292e, VIDRIO = 0x39454f, BLANCO = 0xe9e9e4;

  // ===== CORNER SHOP: main volume =====
  caja(0.45, 7.0, 0, 3.55, 3.2, 12.2, 'liso', BEIGE);
  caja(7.0, 9.9, 0, 3.55, 4.7, 12.2, 'liso', BEIGE);
  // roof over the recessed corner entrance
  caja(7.0, 9.9, 2.85, 3.55, 3.2, 4.7, 'liso', BEIGE);
  // lower blue wing towards the back
  caja(0.75, 9.9, 0, 3.4, 12.2, 17.95, 'liso', AZUL);

  // roofs and parapets
  techo(0.5, 9.85, 3.25, 12.2, 3.57, 'concreto', CUBIERTA);
  techo(0.8, 9.85, 12.2, 17.9, 3.42, 'concreto', CUBIERTA);
  caja(0.75, 0.95, 3.4, 3.7, 12.2, 17.95, 'liso', AZUL);
  caja(0.95, 9.9, 3.4, 3.7, 17.75, 17.95, 'liso', AZUL);
  caja(0.45, 9.9, 3.5, 3.85, 12.05, 12.25, 'liso', AZUL);

  // continuous blue sign band wrapping the corner
  caja(0.22, 0.5, 2.85, 3.9, 3.15, 12.25, 'liso', AZUL_LETRERO);
  caja(0.5, 9.75, 2.85, 3.9, 3.15, 3.4, 'liso', AZUL_LETRERO);
  aviso('izq', 3.3, 8.2, 2.98, 3.78, 0.205, 'CHALLENGER', {fondo: AZUL_LETRERO, tinta: 0xffffff});
  aviso('izq', 8.7, 12.0, 3.12, 3.5, 0.205, 'Electrodomésticos para el Hogar', {fondo: AZUL_LETRERO, tinta: 0xffffff});

  // ===== Side street facade (left) =====
  // display window next to the corner
  caja(0.36, 0.5, 0, 0.5, 3.6, 6.4, 'liso', AZUL);
  caja(0.36, 0.5, 0.5, 2.85, 3.6, 3.72, 'liso', AZUL);
  caja(0.36, 0.5, 0.5, 2.85, 6.28, 6.4, 'liso', AZUL);
  ventana('izq', 3.72, 6.28, 0.5, 2.7, 0.45, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1});
  for (let i = 0; i < 4; i++) {
    const z = 3.88 + i * 0.6;
    caja(0.4, 0.5, 0.58, 1.3, z, z + 0.48, 'liso', BLANCO);
    caja(0.385, 0.5, 1.05, 1.18, z + 0.07, z + 0.41, 'liso', 0x6f9fd0);
  }
  // blind blue square panel
  caja(0.39, 0.5, 1.3, 2.65, 6.8, 8.05, 'liso', AZUL);
  // large glazed entrance
  caja(0.38, 0.5, 0, 0.12, 8.6, 11.95, 'liso', AZUL);
  ventana('izq', 8.65, 11.95, 0.12, 2.75, 0.45, {vidrio: 0x2a333b, marco: OSCURO, nx: 5, ny: 1});
  caja(0.37, 0.5, 2.25, 2.33, 8.65, 11.95, 'metal', OSCURO);
  for (let i = 0; i < 2; i++) {
    const z = 9.88 + i * 0.75;
    caja(0.34, 0.47, 0.95, 1.4, z, z + 0.05, 'metal', 0xb8bcc0);
  }
  caja(0.36, 0.5, 0, 2.85, 11.97, 12.2, 'liso', AZUL);
  // windows of the blue wing
  ventana('izq', 12.8, 14.45, 1.0, 2.45, 0.75, {vidrio: VIDRIO, marco: 0xd9dcde, nx: 2, ny: 1});
  ventana('izq', 14.7, 16.4, 1.0, 2.45, 0.75, {vidrio: VIDRIO, marco: 0xd9dcde, nx: 2, ny: 1});
  caja(0.66, 0.8, 0, 0.3, 12.2, 17.6, 'liso', 0x214690);
  // projecting blue fin at the far end
  caja(0.2, 0.8, 0, 3.7, 17.6, 17.95, 'liso', AZUL);

  // ===== Corner shop front, set back from the avenue =====
  caja(0.45, 7.0, 0, 0.45, 3.13, 3.25, 'liso', AZUL);
  ventana('frente', 1.2, 2.6, 0.6, 2.6, 3.2, {vidrio: VIDRIO, marco: AZUL, grosor: 0.12, nx: 1, ny: 1});
  ventana('frente', 3.4, 4.8, 0.6, 2.6, 3.2, {vidrio: VIDRIO, marco: AZUL, grosor: 0.12, nx: 1, ny: 1});
  ventana('frente', 5.4, 6.6, 0.6, 2.6, 3.2, {vidrio: VIDRIO, marco: AZUL, grosor: 0.12, nx: 1, ny: 1});
  // recessed entrance with steps
  for (let i = 0; i < 3; i++) {
    caja(7.0, 9.85, i * 0.16, (i + 1) * 0.16, 3.2 + i * 0.3, 4.72, 'concreto', 0xb3a998);
  }
  ventana('frente', 7.7, 9.2, 0.48, 2.7, 4.7, {vidrio: 0x2a333b, marco: AZUL, nx: 2, ny: 1});
  baranda('der', 3.85, 4.65, 0.48, 7.1, {alto: 0.9, color: 0x4a4d50, cada: 0.2});
  baranda('izq', 3.85, 4.65, 0.48, 9.7, {alto: 0.9, color: 0x4a4d50, cada: 0.2});

  // ===== BRICK SHOPS ON THE AVENUE =====
  caja(9.85, 21.1, 0, 3.6, 0.7, 17.95, 'ladrillo', LADRILLO);
  // brick parapet and concrete band projecting above the shopfronts
  caja(9.85, 21.1, 2.95, 4.15, 0.06, 0.75, 'ladrillo', LADRILLO);
  caja(9.85, 21.1, 2.6, 2.95, 0.03, 0.75, 'concreto', BANDA);
  caja(9.83, 21.12, 4.15, 4.24, 0.02, 0.8, 'concreto', 0x75594a);
  // lighter brick courses
  for (let j = 0; j < 4; j++) {
    const y = 3.08 + j * 0.27;
    for (let i = 0; i < 9; i++) {
      const x = 9.95 + i * 1.22 + (j % 2) * 0.35;
      pano('frente', x, x + 0.68, y, y + 0.09, 0.052, 'ladrillo', (i + j) % 3 === 0 ? 0x7d4c3c : LADRILLO_CLARO);
    }
  }
  // brick plinth
  caja(9.85, 21.1, 0, 0.5, 0.12, 0.75, 'ladrillo', LADRILLO);
  caja(9.85, 21.1, 0.5, 0.56, 0.09, 0.75, 'concreto', BANDA);
  // piers
  const pilares = [[9.85, 10.3], [13.35, 13.95], [17.0, 17.6], [20.65, 21.1]];
  for (const [a, b] of pilares) caja(a, b, 0, 2.62, 0.05, 0.75, 'concreto', CONCRETO);
  // three shop bays
  const vanos = [[10.3, 13.35], [13.95, 17.0], [17.6, 20.65]];
  vanos.forEach(([a, b], k) => {
    ventana('frente', a, b, 0.56, 2.6, 0.7, {vidrio: VIDRIO, marco: OSCURO, nx: 4, ny: 1});
    const w = (b - a) / 4;
    // coloured door / pale panels behind the display
    const c = k === 2 ? 1 : 2;
    caja(a + c * w + 0.06, a + (c + 1) * w - 0.06, 0.6, 2.2, 0.655, 0.72, 'liso', k === 2 ? 0x642832 : 0xb9bcb8);
    if (k === 2) caja(a + 2 * w + 0.06, a + 3 * w - 0.06, 0.6, 2.2, 0.655, 0.72, 'liso', 0xaeb5ae);
    // small scalloped valance hanging from the band
    caja(a, b, 2.5, 2.62, 0.3, 0.36, 'liso', 0x55585a);
    const n = 7, s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a + i * s + 0.04, x1 = a + (i + 1) * s - 0.04, xm = (x0 + x1) / 2;
      cuad([x0, 2.52, 0.295], [x1, 2.52, 0.295], [x1, 2.36, 0.295], [x0, 2.36, 0.295], 'liso', 0xd8d8d0);
      cuad([x0, 2.36, 0.295], [x1, 2.36, 0.295], [xm + 0.03, 2.27, 0.295], [xm - 0.03, 2.27, 0.295], 'liso', 0xd8d8d0);
    }
  });
  // small emblem on the band
  caja(18.95, 19.3, 2.62, 2.93, 0.005, 0.06, 'liso', 0xd4cdbd);
  caja(19.02, 19.23, 2.69, 2.86, 0.0, 0.03, 'liso', 0x4a4540);

  // roof of the brick wing
  techo(9.9, 21.05, 0.8, 17.9, 3.62, 'concreto', CUBIERTA);
  caja(9.85, 10.05, 3.55, 4.0, 0.75, 17.95, 'ladrillo', LADRILLO);
  caja(20.9, 21.1, 3.55, 4.0, 0.75, 17.95, 'ladrillo', LADRILLO);
  caja(10.05, 20.9, 3.55, 4.0, 17.75, 17.95, 'ladrillo', LADRILLO);
  // skylights and rooftop equipment
  for (let i = 0; i < 3; i++) {
    const z = 4.5 + i * 4;
    caja(14.2, 16.4, 3.58, 3.8, z, z + 1.3, 'metal', 0x9a9d9e);
    techo(14.3, 16.3, z + 0.1, z + 1.2, 3.82, 'vidrio', 0x6f8490);
  }
  caja(4.2, 5.4, 3.5, 4.15, 8.2, 9.1, 'metal', 0xb4b6b5);
  caja(18.3, 19.4, 3.55, 4.15, 11.0, 11.9, 'metal', 0xb4b6b5);

  // ===== Back: plain wall with small high windows =====
  for (let i = 0; i < 3; i++) {
    const x = 11.6 + i * 3.1;
    ventana('fondo', x, x + 1.3, 1.9, 2.7, 17.95, {vidrio: VIDRIO, marco: 0x5a5d60, saliente: 0.04, nx: 2, ny: 1});
  }
  ventana('fondo', 3.0, 4.4, 1.9, 2.7, 17.95, {vidrio: VIDRIO, marco: 0xd9dcde, saliente: 0.04, nx: 2, ny: 1});
  pano('fondo', 6.6, 7.6, 0, 2.15, 17.97, 'metal', 0x4b5157);
}
