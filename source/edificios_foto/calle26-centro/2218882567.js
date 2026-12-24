export const medidas = { ancho: 8.1, fondo: 28.0, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1;
  const GRIS = 0x8d8b85, GRIS_OSC = 0x5b5852, LADR = 0x8a5340, LADR2 = 0x7a4a3a;
  const ZINC = 0xa3a6a6, ZINC_OSC = 0x858a8b, MURAL = 0x8c9d99, VINO = 0x562932;
  const OCRE = 0xbf9550, CREMA = 0xd3ccb5, AZULG = 0x667f80, CLARO = 0xaebbb5;

  // Solid with a sloping top: ya at x0, yb at x1
  function prisma(x0, x1, base, ya, yb, z0, z1, mat, col, matT, colT) {
    cuad([x0, base, z0], [x1, base, z0], [x1, yb, z0], [x0, ya, z0], mat, col);
    cuad([x1, base, z1], [x0, base, z1], [x0, ya, z1], [x1, yb, z1], mat, col);
    cuad([x0, base, z1], [x0, base, z0], [x0, ya, z0], [x0, ya, z1], mat, col);
    cuad([x1, base, z0], [x1, base, z1], [x1, yb, z1], [x1, yb, z0], mat, col);
    cuad([x0, ya, z0], [x1, yb, z0], [x1, yb, z1], [x0, ya, z1], matT, colT);
  }

  // ---------- 1. Low maroon wall on the street line ----------
  caja(0, W, 0, 2.7, 0, 0.3, 'liso', VINO);
  // red figures along the lower part
  for (let i = 0; i < 5; i++) {
    const c = 0.8 + i * 1.62;
    const col = i % 2 ? 0x8f423e : 0xa0524a;
    cuad([c - 0.55, 0.3, -0.015], [c - 0.2, 0.3, -0.015], [c - 0.05, 1.75, -0.015], [c - 0.45, 1.75, -0.015], 'liso', col);
    cuad([c + 0.15, 0.3, -0.015], [c + 0.5, 0.3, -0.015], [c + 0.42, 1.75, -0.015], [c + 0.1, 1.75, -0.015], 'liso', col);
    cuad([c - 0.55, 0.3, -0.02], [c + 0.5, 0.3, -0.02], [c + 0.4, 0.6, -0.02], [c - 0.42, 0.6, -0.02], 'liso', col);
  }
  // wavy bands and white crests
  function onda(y, amp, gr, paso, fase, col, z) {
    const n = Math.round(W / paso);
    for (let i = 0; i < n; i++) {
      const xa = i * W / n, xb = (i + 1) * W / n;
      const ya = y + amp * Math.sin(i * 1.9 + fase), yb = y + amp * Math.sin((i + 1) * 1.9 + fase);
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + gr, z], [xa, ya + gr, z], 'liso', col);
    }
  }
  onda(1.92, 0.1, 0.22, 0.4, 0.4, 0x7d3039, -0.025);
  onda(2.3, 0.08, 0.2, 0.36, 2.0, 0x8c3a42, -0.025);
  onda(2.12, 0.11, 0.06, 0.3, 1.1, 0xc9c0c4, -0.035);
  onda(2.36, 0.12, 0.07, 0.27, 0.2, 0xd8d2d3, -0.035);
  onda(2.52, 0.07, 0.06, 0.33, 2.6, 0xb9adb5, -0.035);

  // ---------- 2. Tall mural wall with irregular top ----------
  const perfil = [[0, 6.1], [2.3, 6.1], [3.4, 6.25], [4.6, 6.6], [6.0, 6.9], [7.1, 6.8], [W, 6.55]];
  function tope(x) {
    for (let i = 0; i < perfil.length - 1; i++) {
      const a = perfil[i], b = perfil[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return 6.55;
  }
  for (let i = 0; i < perfil.length - 1; i++) {
    const a = perfil[i], b = perfil[i + 1];
    prisma(a[0], b[0], 0, a[1], b[1], 0.25, 0.55, 'liso', MURAL, 'concreto', 0x9a9a90);
  }
  function punto(x, y, z) {
    const px = Math.max(0.03, Math.min(W - 0.03, x));
    return [px, Math.max(2.72, Math.min(tope(px) - 0.06, y)), z];
  }
  function arco(cx, cy, rx, ry, g, a0, a1, n, col, z) {
    for (let i = 0; i < n; i++) {
      const t = a0 + (a1 - a0) * i / n, u = a0 + (a1 - a0) * (i + 1) / n;
      cuad(
        punto(cx + rx * Math.cos(t), cy + ry * Math.sin(t), z),
        punto(cx + rx * Math.cos(u), cy + ry * Math.sin(u), z),
        punto(cx + (rx - g) * Math.cos(u), cy + (ry - g) * Math.sin(u), z),
        punto(cx + (rx - g) * Math.cos(t), cy + (ry - g) * Math.sin(t), z),
        'liso', col);
    }
  }
  function trazo(x0, y0, x1, y1, g, col, z) {
    cuad(punto(x0, y0, z), punto(x0 + g, y0, z), punto(x1 + g, y1, z), punto(x1, y1, z), 'liso', col);
  }
  const PI = Math.PI;
  // blue-grey and pale background shapes
  trazo(2.3, 2.8, 3.1, 6.0, 0.7, AZULG, 0.238);
  trazo(0.1, 4.7, 0.5, 6.0, 1.2, CLARO, 0.238);
  trazo(6.9, 2.8, 7.4, 5.6, 0.5, CLARO, 0.238);
  trazo(4.7, 3.0, 5.6, 5.8, 0.8, CLARO, 0.238);
  arco(5.4, 4.6, 2.55, 2.2, 0.25, 0.1, PI * 1.05, 16, AZULG, 0.238);
  // large ochre letter in the centre and right
  arco(5.5, 4.75, 2.1, 1.85, 0.6, -0.3, PI * 1.2, 20, OCRE, 0.225);
  arco(5.5, 4.75, 1.5, 1.3, 0.28, 0.2, PI * 1.25, 16, CREMA, 0.215);
  trazo(3.7, 3.0, 4.2, 4.4, 0.5, OCRE, 0.225);
  trazo(4.4, 2.85, 5.6, 3.5, 0.9, CREMA, 0.215);
  trazo(5.2, 4.3, 6.0, 5.4, 0.35, AZULG, 0.215);
  // ring on the left
  arco(0.9, 4.0, 1.5, 1.25, 0.4, -0.2, PI * 1.1, 16, CREMA, 0.225);
  arco(0.9, 3.8, 1.05, 0.85, 0.28, 0, PI * 2, 16, OCRE, 0.215);
  // pale hand at the lower right
  cuad(punto(6.6, 3.1, 0.22), punto(7.7, 3.5, 0.22), punto(8.0, 4.1, 0.22), punto(6.9, 3.6, 0.22), 'liso', CREMA);
  cuad(punto(7.2, 3.8, 0.21), punto(8.0, 4.2, 0.21), punto(8.0, 4.4, 0.21), punto(7.3, 4.05, 0.21), 'liso', OCRE);

  // ---------- 3. Main hall with curved metal roof ----------
  const curva = [[0, 9.7], [0.6, 9.55], [1.2, 9.25], [1.8, 8.88], [2.3, 8.5], [3.1, 8.05], [4.0, 7.65]];
  const HZ0 = 1.1, HZ1 = 27.7;
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    prisma(a[0], b[0], 0, a[1], b[1], HZ0, HZ1, 'concreto', GRIS, 'metal', ZINC);
    // roof edge at front and back
    for (const z of [HZ0 - 0.1, HZ1]) {
      prisma(a[0], b[0], Math.min(a[1], b[1]) - 0.1, a[1] + 0.08, b[1] + 0.08, z, z + 0.12, 'metal', 0xb4b4ae, 'metal', 0xb4b4ae);
    }
    // sheet joints
    for (let k = 1; k < 18; k++) {
      const z = HZ0 + k * (HZ1 - HZ0) / 18;
      cuad([a[0], a[1] + 0.025, z], [b[0], b[1] + 0.025, z], [b[0], b[1] + 0.025, z + 0.09], [a[0], a[1] + 0.025, z + 0.09], 'metal', ZINC_OSC);
    }
  }
  // right side: brick infill, concrete columns, beam and gutter
  pano('der', HZ0, HZ1, 0, 7.45, 4.02, 'ladrillo', LADR);
  caja(3.95, 4.1, 6.55, 6.8, 2.6, HZ1, 'concreto', 0x8b8379);
  caja(3.92, 4.18, 7.45, 7.65, 2.6, HZ1, 'metal', 0xb9bab5);
  for (let k = 0; k < 4; k++) caja(3.95, 4.09, 0, 7.45, 3.2 + k * 2.7, 3.45 + k * 2.7, 'concreto', 0x8b8379);

  // high window of the grey facade
  ventana('frente', 0.04, 0.8, 6.35, 7.15, HZ0, {vidrio: 0x34414a, marco: 0x5d5e5b, nx: 2, grosor: 0.05});

  // roof ventilators
  for (const z of [8, 17.5]) {
    caja(0.35, 0.95, 9.2, 9.95, z - 0.3, z + 0.3, 'metal', 0xb5b2a6);
    caja(0.15, 1.15, 9.95, 10.25, z - 0.5, z + 0.5, 'metal', 0xc6c2b4);
    caja(0.28, 1.02, 10.25, 10.42, z - 0.37, z + 0.37, 'metal', 0xaaa79b);
  }

  // ---------- 4. Louvred concrete tower ----------
  caja(2.3, 4.0, 0, 8.65, 1.0, 2.6, 'concreto', 0x77726a);
  pano('frente', 2.4, 3.55, 5.6, 8.5, 0.98, 'vidrio', 0x252b2e);
  caja(3.55, 4.0, 0, 8.65, 0.6, 1.0, 'concreto', 0x858075);
  caja(2.3, 2.4, 0, 8.65, 0.65, 1.0, 'concreto', 0x6d685f);
  for (let i = 0; i < 6; i++) {
    const y = 5.75 + i * 0.48;
    caja(2.32, 3.6, y, y + 0.2, 0.58, 1.0, 'concreto', i % 2 ? 0x777267 : 0x69645b);
  }
  caja(2.25, 4.08, 8.6, 8.75, 0.56, 2.68, 'concreto', 0x8f897b);
  for (let i = 0; i < 5; i++) {
    pano('der', 1.2, 2.4, 6.0 + i * 0.48, 6.22 + i * 0.48, 4.015, 'liso', GRIS_OSC);
  }

  // ---------- 5. Low shed behind the mural ----------
  caja(4.0, W, 0, 4.4, 0.5, 12.1, 'ladrillo', LADR2);
  inclinado(4.0, W, 4.45, 0.55, 5.1, 12.0, 'metal', ZINC_OSC);
  cuad([W, 4.4, 0.55], [W, 4.4, 12], [W, 5.1, 12], [W, 4.45, 0.55], 'ladrillo', LADR2);
  for (let k = 1; k < 6; k++) {
    const x = 4.0 + k * 0.68;
    cuad([x, 4.475, 0.55], [x + 0.06, 4.475, 0.55], [x + 0.06, 5.125, 12], [x, 5.125, 12], 'metal', 0x9da1a1);
  }

  // ---------- 6. Rear brick volume with a low asymmetric gable ----------
  const bz0 = 12, bz1 = 27.7;
  const hastial = [[4.0, 8.4], [5.2, 8.8], [W, 7.9]];
  for (let i = 0; i < 2; i++) {
    const a = hastial[i], b = hastial[i + 1];
    prisma(a[0], b[0], 0, a[1], b[1], bz0, bz1, 'ladrillo', LADR, 'metal', 0x8b8986);
    prisma(a[0], b[0], Math.min(a[1], b[1]) - 0.12, a[1] + 0.1, b[1] + 0.1, bz0 - 0.12, bz0 + 0.15, 'concreto', 0x74655b, 'concreto', 0x857a70);
    for (let k = 1; k < 10; k++) {
      const z = bz0 + k * (bz1 - bz0) / 10;
      cuad([a[0], a[1] + 0.025, z], [b[0], b[1] + 0.025, z], [b[0], b[1] + 0.025, z + 0.08], [a[0], a[1] + 0.025, z + 0.08], 'metal', 0x73716e);
    }
  }
  // small chimney
  caja(6.95, 7.45, 7.8, 8.65, 12.5, 13.0, 'ladrillo', 0x5c4038);
  caja(6.85, 7.55, 8.65, 8.78, 12.4, 13.1, 'concreto', 0x4f4a46);
  // aerial
  caja(7.68, 7.72, 7.8, 10.2, 12.7, 12.74, 'metal', 0x77797a);
  caja(7.4, 8.0, 10.0, 10.03, 12.7, 12.74, 'metal', 0x77797a);
  caja(7.48, 7.92, 9.65, 9.68, 12.7, 12.74, 'metal', 0x77797a);

  // ---------- 7. Rear facade (inferred) ----------
  rejilla(4.4, 7.8, 1.0, 7.2, 2, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, bz1, {vidrio: 0x3b474d, marco: 0x6a6964, nx: 3});
  }, {margenX: 0.25, margenY: 0.3});
  pano('fondo', 0.7, 3.3, 0, 3.4, HZ1 + 0.02, 'metal', 0x5f686b);
  for (let i = 1; i < 6; i++) {
    caja(0.7, 3.3, i * 0.56, i * 0.56 + 0.05, HZ1, HZ1 + 0.06, 'metal', 0x4d5558);
  }
}
