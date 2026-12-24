export const medidas = { ancho: 17.4, fondo: 28.6, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e2, W2 = 0xd6d6d1, G = 0x9c9c97, ROJO = 0xa8272b, ROJO2 = 0x7f1b20;
  const VINO = 0x8c1c2c, NEG = 0x1d1e20, VID = 0x2b3338, ESM = 0x8f9a99, ROOF = 0x85847f;

  // ---------- MASSING ----------
  // Bakery (left), lower volume
  caja(0.1, 6.3, 0, 3.6, 1.0, 21.6, 'liso', W);
  techo(0.3, 6.3, 1.3, 21.4, 3.63, 'concreto', ROOF);
  // Taller right-hand volume
  caja(6.3, 17.3, 0, 4.9, 1.6, 21.6, 'liso', W);
  techo(6.5, 17.1, 1.8, 21.4, 4.93, 'concreto', ROOF);
  // Rear volumes following the lot
  caja(15.9, 17.3, 0, 3.2, 21.6, 28.4, 'liso', W2);
  caja(13.65, 15.9, 0, 3.2, 25.4, 28.4, 'liso', W2);
  techo(15.95, 17.25, 21.65, 28.35, 3.22, 'concreto', ROOF);
  techo(13.7, 15.95, 25.45, 28.35, 3.22, 'concreto', ROOF);

  // ---------- PARAPETS ----------
  caja(6.3, 6.5, 4.85, 5.4, 1.3, 21.6, 'liso', W2);
  caja(17.1, 17.3, 4.85, 5.4, 1.3, 21.6, 'liso', W2);
  caja(6.5, 17.1, 4.85, 5.4, 21.4, 21.6, 'liso', W2);
  caja(0.1, 0.3, 3.55, 3.85, 1.0, 21.6, 'liso', W2);
  caja(0.3, 6.3, 3.55, 3.85, 21.4, 21.6, 'liso', W2);

  // ---------- BAKERY: front beam and sign ----------
  caja(0.1, 6.3, 2.85, 3.6, 0.22, 1.05, 'liso', W);
  caja(0.1, 6.3, 3.6, 4.75, 0.12, 0.75, 'liso', VINO);
  caja(0.1, 6.3, 4.75, 4.81, 0.08, 0.78, 'metal', 0xa84a55);
  caja(0.1, 6.3, 3.55, 3.61, 0.08, 0.78, 'metal', 0xa84a55);
  caja(6.24, 6.3, 3.6, 4.75, 0.08, 0.14, 'metal', 0xa84a55);
  aviso('frente', 0.4, 3.6, 3.75, 4.6, 0.09, "Pan Pa' Ya!", {fondo: VINO, tinta: 0xf4f0ea});

  // Bakery front glazing
  caja(0.1, 6.3, 0, 0.42, 0.9, 1.05, 'liso', W);
  rejilla(0.2, 6.2, 0.42, 2.85, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.99, {vidrio: VID, marco: NEG, grosor: 0.06});
    pano('frente', a0 + 0.07, a1 - 0.07, 0.5, 1.3, 0.96, 'liso', ESM);
    aviso('frente', a0 + 0.07, a1 - 0.07, 1.3, 1.5, 0.955, "Pan Pa' Ya!", {fondo: 0xc9cdca, tinta: 0x4a4f50});
  }, {margenX: 0, margenY: 0});
  aviso('frente', 2.75, 3.45, 1.85, 2.4, 0.95, '30%', {fondo: 0x3a1a18, tinta: 0xffffff});
  aviso('frente', 4.0, 4.5, 2.05, 2.2, 0.95, 'ABIERTO', {fondo: 0xb52a2a, tinta: 0xffffff});

  // ---------- BAKERY: driveway side ----------
  const lado = (z0, z1, n) => {
    for (let i = 0; i < n; i++) {
      const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
      ventana('izq', a, b, 0.45, 2.9, 0.09, {vidrio: VID, marco: NEG, grosor: 0.05, saliente: 0.05, ny: 1});
      pano('izq', a + 0.06, b - 0.06, 0.52, 2.2, 0.06, 'liso', ESM);
    }
  };
  lado(1.05, 4.0, 3);
  lado(5.2, 8.8, 4);
  ventana('izq', 4.0, 5.2, 0.02, 2.9, 0.09, {vidrio: 0x17191b, marco: NEG, grosor: 0.07, saliente: 0.05, nx: 2});
  // Painted brick wall further back
  pano('izq', 8.85, 21.6, 0, 3.4, 0.08, 'ladrillo', 0xdededa);
  caja(0.04, 0.12, 3.4, 3.55, 1.0, 21.6, 'liso', W2);

  // ---------- UPPER WHITE FASCIA ----------
  caja(6.3, 10.3, 2.95, 5.4, 0.25, 1.65, 'liso', W);
  caja(10.3, 17.3, 3.55, 5.4, 0.25, 1.65, 'liso', W);
  caja(6.3, 17.3, 5.4, 5.45, 0.22, 1.68, 'concreto', G);
  // panel joints
  for (const x of [8.4, 10.3, 13.5, 15.4]) {
    pano('frente', x, x + 0.025, x < 10 ? 4.2 : 3.6, 5.4, 0.24, 'liso', 0xb5b5b0);
  }
  pano('frente', 6.3, 10.3, 4.55, 4.58, 0.24, 'liso', 0xb5b5b0);

  // ---------- PIZZERIA ----------
  // left pier
  caja(6.3, 6.95, 0, 2.95, 0.35, 1.65, 'liso', W);
  // right pier, flared towards the base
  caja(9.75, 10.3, 0, 2.95, 0.35, 1.65, 'liso', W);
  cuad([9.35, 0, 0.35], [9.75, 0, 0.35], [9.75, 2.95, 0.35], [9.72, 2.95, 0.35], 'liso', W);
  cuad([9.35, 0, 0.35], [9.35, 0, 1.6], [9.72, 2.95, 1.6], [9.72, 2.95, 0.35], 'liso', W2);
  // step and recessed glazing
  caja(6.95, 9.75, 0, 0.14, 0.4, 1.65, 'concreto', 0x5d5b58);
  ventana('frente', 6.95, 7.45, 0.14, 2.95, 1.58, {vidrio: VID, marco: NEG, grosor: 0.06});
  ventana('frente', 7.45, 8.75, 0.14, 2.95, 1.58, {vidrio: 0x1b1a19, marco: NEG, grosor: 0.07, nx: 2});
  ventana('frente', 8.75, 9.72, 0.14, 2.95, 1.58, {vidrio: VID, marco: NEG, grosor: 0.06});
  // pizza poster
  pano('frente', 8.75, 9.3, 0.2, 1.75, 1.49, 'liso', 0xe9e3d6);
  aviso('frente', 8.8, 9.25, 1.3, 1.65, 1.47, 'PIZZA', {fondo: 0xe9e3d6, tinta: 0x9c3a22});
  pano('frente', 8.82, 9.23, 0.35, 0.95, 1.47, 'liso', 0xd08a3c);
  // menu board and small plaque on the pier
  aviso('frente', 6.42, 6.85, 0.25, 1.05, 0.33, 'MENU', {fondo: 0xd9cfae, tinta: 0x5a3a22});
  pano('frente', 6.5, 6.72, 2.3, 2.5, 0.33, 'liso', 0xd9a63a);
  // yellow box sign
  caja(7.35, 8.4, 3.05, 4.2, 0.02, 0.27, 'liso', 0xc98f22);
  pano('frente', 7.43, 8.32, 3.13, 4.12, 0.0, 'liso', 0xe2ad3a);
  aviso('frente', 7.48, 8.27, 3.5, 3.98, -0.02, 'Pizza', {fondo: 0xf0dfae, tinta: 0x9c2a22});
  pano('frente', 7.55, 8.2, 3.22, 3.42, -0.02, 'liso', 0xa8322a);

  // ---------- RED BARN SHOP ----------
  caja(10.3, 13.3, 0, 3.55, 0.55, 1.65, 'liso', ROJO);
  for (let y = 0.2; y < 3.5; y += 0.2) {
    pano('frente', 10.3, 13.3, y, y + 0.025, 0.54, 'liso', ROJO2);
  }
  // gambrel hood
  const zf = -0.4, zb = 0.27;
  const pts = [[10.2, 3.45], [10.5, 3.9], [11.8, 4.6], [13.1, 3.9], [13.4, 3.45]];
  cuad([10.2, 3.45, zf], [13.4, 3.45, zf], [13.1, 3.9, zf], [10.5, 3.9, zf], 'liso', ROJO);
  cuad([10.5, 3.9, zf], [11.8, 3.9, zf], [13.1, 3.9, zf], [11.8, 4.6, zf], 'liso', ROJO);
  for (let i = 0; i < 4; i++) {
    const a = pts[i], b = pts[i + 1];
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0x96252a);
    // edge trim
    cuad([a[0], a[1], zf - 0.02], [b[0], b[1], zf - 0.02], [b[0], b[1] - 0.09, zf - 0.02], [a[0], a[1] - 0.05, zf - 0.02], 'liso', ROJO2);
  }
  cuad([10.2, 3.45, zf], [13.4, 3.45, zf], [13.4, 3.45, 0.56], [10.2, 3.45, 0.56], 'liso', ROJO2);
  for (let y = 3.6; y < 4.5; y += 0.15) {
    const h = y < 3.9 ? 1.6 - (y - 3.45) / 0.45 * 0.3 : 1.3 * (4.6 - y) / 0.7;
    const m = Math.max(0.05, h - 0.1);
    pano('frente', 11.8 - m, 11.8 + m, y, y + 0.02, zf - 0.01, 'liso', ROJO2);
  }
  // signs
  caja(10.8, 12.8, 2.68, 3.15, 0.42, 0.56, 'liso', 0x55504c);
  aviso('frente', 10.83, 12.77, 2.71, 3.12, 0.4, 'SANTA REYES', {fondo: 0xe9e6dd, tinta: 0x2c2a2a});
  pano('frente', 11.15, 12.45, 2.36, 2.62, 0.5, 'liso', 0xc4473f);
  // door
  ventana('frente', 11.28, 12.32, 0.02, 2.3, 0.53, {vidrio: VID, marco: 0x2a2220, grosor: 0.08, nx: 2});
  pano('frente', 11.86, 12.2, 1.25, 1.95, 0.45, 'liso', 0xb83a33);
  pano('frente', 11.86, 12.2, 0.45, 1.25, 0.45, 'liso', 0x4d7a3c);
  // white X shutters
  const zx = 0.5;
  const equis = (a0, a1, y0, y1) => {
    const t = 0.07;
    caja(a0, a1, y0, y0 + t, zx, 0.56, 'liso', 0xf0eeea);
    caja(a0, a1, y1 - t, y1, zx, 0.56, 'liso', 0xf0eeea);
    caja(a0, a0 + t, y0 + t, y1 - t, zx, 0.56, 'liso', 0xf0eeea);
    caja(a1 - t, a1, y0 + t, y1 - t, zx, 0.56, 'liso', 0xf0eeea);
    const dx = a1 - a0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * 0.035, ny = dx / L * 0.035;
    const i = 0.05;
    const p = a0 + i, q = a1 - i, r = y0 + i, s = y1 - i;
    cuad([p + nx, r + ny, zx + 0.01], [p - nx, r - ny, zx + 0.01], [q - nx, s - ny, zx + 0.01], [q + nx, s + ny, zx + 0.01], 'liso', 0xf0eeea);
    cuad([p - nx, s + ny, zx + 0.015], [p + nx, s - ny, zx + 0.015], [q + nx, r - ny, zx + 0.015], [q - nx, r + ny, zx + 0.015], 'liso', 0xf0eeea);
  };
  equis(10.45, 11.17, 0.95, 2.3);
  equis(12.43, 13.15, 0.95, 2.3);
  equis(10.45, 11.17, 0.3, 0.88);
  equis(12.43, 13.15, 0.3, 0.88);

  // ---------- RIGHT END: narrow glazing + painted brick ----------
  caja(13.3, 13.42, 0, 3.55, 0.6, 1.65, 'liso', W);
  caja(13.42, 14.25, 0, 0.2, 1.1, 1.65, 'liso', W2);
  ventana('frente', 13.42, 14.25, 0.2, 2.8, 1.58, {vidrio: 0x55625f, marco: 0x4a4d4e, grosor: 0.06});
  ventana('frente', 13.42, 14.25, 2.8, 3.55, 1.58, {vidrio: VID, marco: 0x4a4d4e, grosor: 0.06});
  caja(14.25, 17.3, 0, 3.55, 1.0, 1.65, 'ladrillo', 0xe4e3df);
  ventana('frente', 14.95, 16.45, 0.95, 3.0, 0.99, {vidrio: VID, marco: NEG, grosor: 0.09, saliente: 0.08});
  pano('frente', 15.05, 16.35, 2.4, 2.9, 0.95, 'liso', 0x7a2a22);
  for (let i = 0; i < 5; i++) {
    const x = 15.12 + i * 0.25;
    pano('frente', x, x + 0.15, 2.5 + (i % 2) * 0.12, 2.66 + (i % 2) * 0.12, 0.94, 'liso', i % 2 ? 0xd9812f : 0xc23a2c);
  }
  pano('frente', 15.4, 16.0, 1.2, 1.6, 0.95, 'liso', 0x5b3b2a);

  // ---------- ROOF DETAILS ----------
  // wire-mesh screen behind the parapet
  for (const x of [13.5, 14.15, 14.8]) caja(x, x + 0.04, 4.9, 6.5, 2.0, 2.04, 'metal', 0x8b8d8c);
  for (let k = 0; k < 7; k++) {
    const y = 5.25 + k * 0.2;
    caja(13.5, 14.84, y, y + 0.02, 2.0, 2.03, 'metal', 0x9a9c9b);
  }
  for (const x of [13.7, 13.92, 14.36, 14.58]) caja(x, x + 0.015, 4.9, 6.47, 2.0, 2.03, 'metal', 0x9a9c9b);
  // skylights and extract units
  for (const z of [7, 12, 17]) {
    caja(8.4, 9.8, 4.9, 5.15, z, z + 1.8, 'metal', 0xa9abaa);
    techo(8.5, 9.7, z + 0.1, z + 1.7, 5.17, 'vidrio', 0x71858c);
  }
  caja(13, 14.1, 4.9, 5.7, 11, 12, 'metal', 0xb0b2b0);
  caja(2.4, 3.4, 3.6, 4.3, 10, 11, 'metal', 0xb0b2b0);

  // ---------- BACK ----------
  ventana('fondo', 1.6, 3.0, 1.3, 2.5, 21.61, {vidrio: VID, marco: 0x6a6c6c, nx: 2});
  ventana('fondo', 7.6, 9.2, 1.3, 2.5, 21.61, {vidrio: VID, marco: 0x6a6c6c, nx: 2});
  ventana('fondo', 11.2, 12.8, 1.3, 2.5, 21.61, {vidrio: VID, marco: 0x6a6c6c, nx: 2});
  pano('fondo', 4.4, 5.4, 0, 2.2, 21.63, 'metal', 0x6f7273);
  ventana('fondo', 14.7, 15.9, 1.4, 2.4, 28.41, {vidrio: VID, marco: 0x6a6c6c, nx: 2});
}
