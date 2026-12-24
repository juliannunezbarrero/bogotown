export const medidas = { ancho: 10, fondo: 14.9, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d4d3, AZUL = 0x3f74b8, MARCO = 0xe9e9e6;
  const VID = 0x59636a, NEGRO = 0x1c1d20, GRIS = 0x9a9a96, OCRE = 0xb9a481;
  const W = 10, D = 14.9, G = 0.6, SUP = 3.45, ROOF = 7.2, TOP = 7.6;

  // ---------- Main volumes ----------
  caja(0, W, 0, SUP, G, D, 'liso', BLANCO);
  caja(0, W, SUP, ROOF, 0, D, 'liso', BLANCO);
  techo(0.2, W - 0.2, 0.2, D - 0.2, ROOF + 0.01, 'concreto', 0x85857f);
  // parapets and coping
  caja(0, W, ROOF, TOP - 0.1, 0, 0.2, 'liso', BLANCO);
  caja(0, W, TOP - 0.1, TOP, -0.07, 0.24, 'liso', BLANCO2);
  caja(0, 0.2, ROOF, TOP - 0.1, 0.2, D, 'liso', BLANCO2);
  caja(W - 0.2, W, ROOF, TOP - 0.1, 0.2, D, 'liso', BLANCO2);
  caja(0.2, W - 0.2, ROOF, TOP - 0.1, D - 0.2, D, 'liso', BLANCO2);
  // party walls, weathered finish
  pano('izq', G, D, 0, SUP, -0 + 0.0, 'ladrillo', OCRE);
  pano('izq', 0.25, D, SUP, TOP - 0.12, 0.0, 'ladrillo', OCRE);
  pano('der', G, D, 0, SUP, W, 'concreto', 0xc9c8c2);
  pano('der', 0.25, D, SUP, TOP - 0.12, W, 'concreto', 0xc9c8c2);

  // ---------- Blue band ----------
  caja(0, W, 3.55, 4.35, -0.14, 0.05, 'liso', AZUL);
  caja(0, W, 3.43, 3.55, -0.18, 0.1, 'liso', BLANCO);
  caja(0, W, 4.35, 4.42, -0.18, 0.05, 'liso', BLANCO);

  // logo ring and lettering
  const cx = 4.98, cy = 3.95, zl = -0.165, N = 20;
  for (let i = 0; i < N; i++) {
    if (i === 0 || i === 10) continue;
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2, r0 = 0.285, r1 = 0.315;
    cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), zl],
         [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), zl],
         [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), zl],
         [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), zl], 'liso', 0xf0f0ee);
  }
  aviso('frente', cx - 0.2, cx + 0.2, cy - 0.13, cy + 0.15, -0.155, 'mm', {fondo: AZUL, tinta: 0xf4f4f2});
  aviso('frente', 5.36, 6.2, 3.95, 4.17, -0.155, 'Manual', {fondo: AZUL, tinta: 0xf4f4f2});
  aviso('frente', 5.36, 6.2, 3.73, 3.95, -0.155, 'Moderno', {fondo: AZUL, tinta: 0xf4f4f2});
  // small lamp on the band
  caja(4.05, 4.11, 3.72, 3.98, -0.2, -0.14, 'metal', 0x2d4f80);
  caja(4.05, 4.24, 3.7, 3.75, -0.24, -0.14, 'metal', 0x2d4f80);

  // ---------- Upper windows: 4 + 3 + 5 bays with transom ----------
  const alta = [[0.2, 3.35, 4], [3.62, 5.75, 3], [6.05, 9.8, 5]];
  for (const [a, b, n] of alta) {
    ventana('frente', a, b, 4.5, 6.38, 0, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: n, ny: 1});
    caja(a, b, 5.87, 5.93, -0.06, 0, 'liso', MARCO);
    caja(a - 0.05, b + 0.05, 4.42, 4.5, -0.12, 0, 'liso', BLANCO);
  }
  // round yellow sticker on the central window
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * Math.PI * 2, b = (i + 1) / 10 * Math.PI * 2, x = 4.83, y = 4.72, r = 0.13;
    cuad([x, y, -0.065], [x + r * Math.cos(a), y + r * Math.sin(a), -0.065],
         [x + r * Math.cos((a + b) / 2), y + r * Math.sin((a + b) / 2), -0.065],
         [x + r * Math.cos(b), y + r * Math.sin(b), -0.065], 'liso', 0xd9bd3a);
  }

  // ---------- Ground floor (recessed under the overhang) ----------
  const reja = (a, b, y0, y1, paso) => {
    const n = Math.max(2, Math.round((b - a) / paso));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.01, x + 0.01, y0, y1, G - 0.09, G - 0.07, 'metal', 0xd8d8d4);
    }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.03])
      caja(a, b, y, y + 0.03, G - 0.09, G, 'metal', 0xd8d8d4);
  };
  const baja = [[0.25, 3.4, 4], [6.2, 9.75, 5]];
  for (const [a, b, n] of baja) {
    ventana('frente', a, b, 1.5, 3.32, G, {vidrio: 0x4b545a, marco: MARCO, nx: n, ny: 1});
    caja(a, b, 2.8, 2.86, G - 0.06, G, 'liso', MARCO);
    caja(a - 0.05, b + 0.05, 1.42, 1.5, G - 0.12, G, 'liso', BLANCO2);
    reja(a, b, 1.52, 3.3, 0.14);
  }
  // small window beside the entrance
  ventana('frente', 3.7, 4.4, 2.0, 3.1, G, {vidrio: 0x4b545a, marco: MARCO, nx: 1, ny: 1});
  reja(3.7, 4.4, 2.02, 3.08, 0.14);
  // semi-basement openings
  ventana('frente', 6.45, 7.35, 0.25, 1.1, G, {vidrio: 0x30363a, marco: MARCO, nx: 2, ny: 1});
  reja(6.45, 7.35, 0.27, 1.08, 0.13);
  // plinth
  caja(0, 4.45, 0, 0.2, G - 0.03, G, 'concreto', GRIS);
  caja(5.95, W, 0, 0.2, G - 0.03, G, 'concreto', GRIS);

  // entrance door
  caja(4.62, 5.78, 1.2, 3.3, G - 0.07, G, 'liso', BLANCO2);
  pano('frente', 4.7, 5.7, 1.2, 3.22, G - 0.08, 'liso', 0xeeeeea);
  ventana('frente', 4.76, 5.18, 1.95, 3.05, G - 0.08, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03});
  ventana('frente', 5.22, 5.64, 1.95, 3.05, G - 0.08, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03});
  caja(5.23, 5.27, 1.65, 1.9, G - 0.13, G - 0.08, 'metal', 0x77787a);
  aviso('frente', 5.05, 5.35, 3.32, 3.42, G - 0.02, '11-28'.slice(0, 0) + 'MM', {fondo: 0x26282c, tinta: 0xffffff});

  // landing and steps toward the street
  const X0 = 4.45, X1 = 5.95;
  caja(X0, X1, 0, 1.2, -0.2, G, 'concreto', 0xb9b8b2);
  for (let i = 0; i < 5; i++) {
    const h = 1.0 - i * 0.2, z1 = -0.2 - i * 0.25;
    caja(X0, X1, 0, h, z1 - 0.25, z1, 'concreto', i % 2 ? 0xb0afa9 : 0xb7b6b0);
  }
  // black stair railings
  const inclinada = (x, h) => {
    const zA = -0.2, zB = -1.4, yA = 1.2 + h, yB = 0.2 + h, t = 0.05;
    for (const xx of [x, x + t])
      cuad([xx, yA, zA], [xx, yB, zB], [xx, yB - t, zB], [xx, yA - t, zA], 'metal', NEGRO);
    cuad([x, yA, zA], [x + t, yA, zA], [x + t, yB, zB], [x, yB, zB], 'metal', NEGRO);
    cuad([x, yA - t, zA], [x + t, yA - t, zA], [x + t, yB - t, zB], [x, yB - t, zB], 'metal', NEGRO);
    caja(x, x + t, yA - t, yA, zA, G, 'metal', NEGRO);
  };
  for (const x of [X0 + 0.03, X1 - 0.08]) {
    inclinada(x, 0.9);
    inclinada(x, 0.48);
    caja(x, x + 0.05, 1.2, 2.1, -0.2, -0.15, 'metal', NEGRO);
    caja(x, x + 0.05, 0.2, 1.1, -1.4, -1.35, 'metal', NEGRO);
    caja(x, x + 0.05, 0.6, 1.6, -0.82, -0.77, 'metal', NEGRO);
  }

  // ---------- Downpipes at both ends ----------
  caja(0.03, 0.12, 4.42, 7.45, -0.08, 0, 'liso', 0xdededb);
  caja(0.03, 0.12, 0, 3.45, G - 0.09, G, 'liso', 0xdededb);
  caja(W - 0.12, W - 0.03, 4.42, 7.45, -0.08, 0, 'liso', 0xdededb);
  caja(W - 0.12, W - 0.03, 0, 3.45, G - 0.09, G, 'liso', 0xdededb);

  // ---------- Security camera on the left corner ----------
  caja(0.28, 0.32, TOP, TOP + 0.45, 0.08, 0.12, 'metal', 0xb8b8b6);
  caja(0.2, 0.52, TOP + 0.4, TOP + 0.52, 0.02, 0.17, 'metal', 0xdadad8);

  // ---------- Rooftop platform and black water tanks ----------
  caja(5.6, 9.8, ROOF, 8.2, 2.2, 4.8, 'concreto', 0xa9a8a2);
  const tanque = (x, z, r, h) => {
    const n = 14, y0 = 8.2, y1 = y0 + h, rb = r * 0.8;
    const anillo = (ra, ya, rc, yb, col) => {
      for (let i = 0; i < n; i++) {
        const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
        cuad([x + ra * Math.cos(a), ya, z + ra * Math.sin(a)],
             [x + ra * Math.cos(b), ya, z + ra * Math.sin(b)],
             [x + rc * Math.cos(b), yb, z + rc * Math.sin(b)],
             [x + rc * Math.cos(a), yb, z + rc * Math.sin(a)], 'liso', col);
      }
    };
    anillo(rb, y0, r * 0.96, y1 - 0.2, 0x292b2e);
    anillo(r * 0.96, y1 - 0.2, r * 1.05, y1 - 0.18, 0x36383b);
    anillo(r * 1.05, y1 - 0.18, r * 1.05, y1 - 0.09, 0x36383b);
    anillo(r * 1.05, y1 - 0.09, 0.12, y1, 0x303235);
    anillo(0.12, y1, 0.01, y1, 0x303235);
  };
  tanque(6.35, 2.95, 0.65, 1.4);
  tanque(7.85, 3.75, 0.58, 1.25);
  tanque(9.05, 2.95, 0.65, 1.4);

  // ---------- Rear facade ----------
  rejilla(0.5, W - 0.5, 4.5, 6.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 0.8, 3.2, 1.5, 3.0, D, {vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 1});
  ventana('fondo', 6.8, 9.2, 1.5, 3.0, D, {vidrio: VID, marco: MARCO, saliente: 0, nx: 3, ny: 1});
  pano('fondo', 4.5, 5.5, 0, 2.2, D, 'metal', 0x6d7175);
}
