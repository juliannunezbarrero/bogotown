export const medidas = { ancho: 8.2, fondo: 21.5, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x27418f, AZUL2 = 0x20357a, BLANCO = 0xe4e6ea, MURO = 0xc9c7c0;
  const LAMINA = 0x85838a, OSCURO = 0x2b2d33;

  // ---------- Main hall ----------
  caja(0, 8.2, 0, 5.2, 0.5, 21.5, 'concreto', MURO);
  // Side and rear parapets
  caja(0, 0.2, 5.2, 5.65, 0.5, 21.5, 'concreto', MURO);
  caja(8.0, 8.2, 5.2, 5.65, 0.5, 21.5, 'concreto', MURO);
  caja(0.2, 8.0, 5.2, 5.45, 21.3, 21.5, 'concreto', MURO);
  // Low gabled metal roof, hidden behind the front parapet
  const rz0 = 0.5, rz1 = 21.3, yA = 5.3, yR = 6.05, xm = 4.1;
  cuad([0.2, yA, rz0], [xm, yR, rz0], [xm, yR, rz1], [0.2, yA, rz1], 'metal', 0x9a9c9b);
  cuad([xm, yR, rz0], [8.0, yA, rz0], [8.0, yA, rz1], [xm, yR, rz1], 'metal', 0x929493);
  cuad([0.2, 5.2, rz1], [xm, 5.2, rz1], [xm, yR, rz1], [0.2, yA, rz1], 'liso', MURO);
  cuad([xm, 5.2, rz1], [8.0, 5.2, rz1], [8.0, yA, rz1], [xm, yR, rz1], 'liso', MURO);
  caja(xm - 0.15, xm + 0.15, yR - 0.08, yR + 0.05, rz0, rz1, 'metal', 0x858786);
  // Translucent roof sheets
  for (let i = 0; i < 4; i++) {
    const z = 3.5 + i * 4.6;
    const h = x => yA + (yR - yA) * (x - 0.2) / (xm - 0.2) + 0.025;
    cuad([0.9, h(0.9), z], [3.6, h(3.6), z], [3.6, h(3.6), z + 0.9], [0.9, h(0.9), z + 0.9], 'liso', 0xc3cdca);
    cuad([7.3, h(0.9), z], [4.6, h(3.6), z], [4.6, h(3.6), z + 0.9], [7.3, h(0.9), z + 0.9], 'liso', 0xc3cdca);
  }

  // ---------- Blue portal ----------
  caja(0, 0.35, 0, 6.2, 0, 0.5, 'liso', AZUL);
  caja(7.35, 8.2, 0, 6.2, 0, 0.5, 'liso', AZUL);
  caja(0.35, 7.35, 4.8, 6.2, 0, 0.5, 'liso', AZUL);
  caja(7.45, 8.2, 6.2, 6.28, -0.05, 0.5, 'liso', AZUL2);
  caja(7.4, 8.2, 4.72, 4.82, -0.06, 0.02, 'liso', AZUL2);
  // Darker plinths
  caja(0, 0.35, 0, 0.3, -0.03, 0.02, 'liso', AZUL2);
  caja(7.35, 8.2, 0, 0.3, -0.03, 0.02, 'liso', AZUL2);

  // ---------- Projecting sign fascia ----------
  caja(0.1, 7.45, 4.8, 6.55, -0.28, 0.12, 'liso', AZUL);
  caja(0.07, 7.48, 6.53, 6.6, -0.31, 0.15, 'liso', 0x3a55a3);
  caja(0.1, 7.45, 4.74, 4.8, -0.28, 0.12, 'metal', OSCURO);
  aviso('frente', 1.0, 3.5, 6.08, 6.45, -0.3, 'Colchones', {fondo: AZUL, tinta: 0xf2f3f7});
  aviso('frente', 0.75, 6.95, 5.3, 6.08, -0.3, 'Happy Sleep', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 2.8, 6.4, 4.95, 5.27, -0.3, '¡Descansa, duerme... sueña!', {fondo: AZUL, tinta: 0xe6e9f5});
  // Five-pointed stars
  const estrella = (cx, cy, r) => {
    for (let k = 0; k < 5; k++) {
      const a = Math.PI / 2 + k * Math.PI * 2 / 5, b = Math.PI / 5;
      const q = r * 0.45, z = -0.31;
      cuad([cx, cy, z],
        [cx + q * Math.cos(a - b), cy + q * Math.sin(a - b), z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + q * Math.cos(a + b), cy + q * Math.sin(a + b), z], 'liso', 0xf4f5fa);
    }
  };
  estrella(0.75, 6.26, 0.14);
  estrella(6.72, 5.1, 0.19);
  estrella(0.6, 5.12, 0.12);

  // ---------- Dark strip above the shutter ----------
  caja(0.35, 7.35, 4.3, 4.8, 0.26, 0.5, 'metal', OSCURO);
  rejilla(0.4, 7.3, 4.34, 4.74, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.25, {vidrio: 0x38434c, marco: 0x4a4d52, grosor: 0.04, saliente: 0.03});
  }, {margenX: 0.02, margenY: 0});
  // Light fittings under the fascia
  for (let i = 0; i < 5; i++) {
    const x = 1.0 + i * 1.35;
    caja(x, x + 0.45, 4.66, 4.75, -0.2, -0.02, 'metal', 0xd2d3d0);
  }
  // Shutter motor housing at the right
  caja(6.75, 7.75, 4.3, 4.75, -0.22, 0.27, 'metal', 0x8d9095);

  // ---------- Roller shutter ----------
  caja(0.35, 7.35, 0, 4.3, 0.36, 0.5, 'metal', LAMINA);
  caja(0.35, 0.45, 0, 4.3, 0.24, 0.38, 'metal', 0x5b5e66);
  caja(7.25, 7.35, 0, 4.3, 0.24, 0.38, 'metal', 0x5b5e66);
  caja(0.45, 7.25, 0, 0.12, 0.27, 0.37, 'metal', 0x55565b);

  // Graffiti strokes
  const trazo = (x1, y1, x2, y2, w, z, c) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
    cuad([x1 - ex + nx, y1 - ey + ny, z], [x2 + ex + nx, y2 + ey + ny, z],
      [x2 + ex - nx, y2 + ey - ny, z], [x1 - ex - nx, y1 - ey - ny, z], 'liso', c);
  };
  // Upper pale green tags
  const verdes = [
    [1.5, 2.95, 2.1, 3.9], [2.1, 3.9, 2.5, 3.0], [1.7, 3.3, 2.7, 3.5],
    [2.8, 2.95, 3.1, 3.95], [3.1, 3.95, 3.7, 3.6], [3.7, 3.6, 3.0, 3.35],
    [3.1, 3.35, 3.9, 2.95], [4.2, 3.0, 4.4, 3.9], [4.4, 3.9, 5.1, 3.75],
    [4.3, 3.45, 5.0, 3.4], [4.2, 3.0, 5.0, 2.95], [5.3, 3.9, 5.7, 3.05],
    [5.7, 3.05, 6.2, 3.85], [6.2, 3.85, 6.6, 3.0], [5.4, 3.2, 6.8, 3.5]
  ];
  for (const t of verdes) trazo(t[0], t[1], t[2], t[3], 0.25, 0.342, 0x5f756f);
  for (const t of verdes) trazo(t[0], t[1], t[2], t[3], 0.14, 0.326, 0x9db5ab);
  // Large lilac lettering
  const letras = [
    [1.75, 0.55, 1.9, 2.35], [1.9, 2.35, 2.75, 2.25], [1.8, 1.5, 2.65, 1.5], [2.65, 1.5, 2.85, 0.6],
    [3.3, 0.6, 3.3, 2.3], [3.3, 2.3, 4.0, 2.3], [3.3, 1.45, 3.9, 1.45], [3.3, 0.6, 4.05, 0.6],
    [4.5, 0.6, 4.6, 2.3], [4.6, 2.3, 5.05, 1.35], [5.05, 1.35, 5.5, 2.3], [5.5, 2.3, 5.6, 0.6],
    [6.0, 2.25, 6.85, 2.25], [6.85, 2.25, 6.05, 0.65], [6.05, 0.65, 6.9, 0.65]
  ];
  for (const t of letras) trazo(t[0], t[1], t[2], t[3], 0.52, 0.342, 0x2e2935);
  for (const t of letras) trazo(t[0], t[1], t[2], t[3], 0.36, 0.326, 0xa596b1);
  // Reddish tag at lower left
  trazo(0.65, 0.4, 1.25, 1.0, 0.13, 0.326, 0x87505f);
  trazo(0.65, 1.1, 1.2, 0.5, 0.13, 0.326, 0x87505f);
  // Slat joints drawn over the paint
  for (let i = 1; i < 34; i++) {
    const y = 0.12 + i * 0.123;
    pano('frente', 0.45, 7.25, y, y + 0.022, 0.31, 'metal', 0x54535b);
  }

  // ---------- Right pillar details ----------
  caja(7.62, 7.98, 1.55, 2.4, -0.1, 0.02, 'metal', 0x7f8796);
  pano('frente', 7.68, 7.92, 1.95, 2.3, -0.115, 'liso', 0x3b4252);
  caja(7.77, 7.82, 2.4, 4.72, -0.05, 0.02, 'metal', 0x4a5e9c);
  trazo(7.62, 0.7, 7.85, 1.3, 0.05, -0.015, 0xb9c3df);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 7.4, 3.3, 4.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.42, {vidrio: 0x55646c, marco: 0x6d6f70, saliente: 0.05, nx: 3});
  }, {margenX: 0.3, margenY: 0});
  pano('fondo', 3.5, 4.6, 0, 2.2, 21.5, 'metal', 0x5e6468);
}
