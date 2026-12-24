export const medidas = { ancho: 10, fondo: 24.1, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, PIEDRA = 0x34363b, CREMA = 0xc6b78f, LONA = 0x3b3139;
  const VID = 0x87949a, MURO = 0xa39b8b, CEM = 0xaaa596;

  // ---------- massing ----------
  caja(0, 10, 0, 3.9, 0.3, 16, 'concreto', MURO);
  caja(0, 10, 3.9, 9.6, 0, 16, 'concreto', MURO);
  caja(0, 10, 0, 6.6, 16, 24, 'concreto', MURO);

  // ---------- upper facade ----------
  pano('frente', 0.5, 10, 4.2, 9.5, -0.015, 'concreto', CREMA);
  for (let y = 4.45; y < 9.4; y += 0.24) {
    pano('frente', 0.5, 1.1, y, y + 0.02, -0.022, 'liso', 0x9c8f6c);
  }
  // dark stone pilaster on the left
  caja(0, 0.5, 3.9, 9.5, -0.1, 0, 'concreto', PIEDRA);
  for (let y = 4.3; y < 9.4; y += 0.3) {
    pano('frente', 0, 0.5, y, y + 0.025, -0.11, 'liso', 0x222429);
  }
  caja(0.33, 0.42, 4.1, 9.5, -0.2, -0.1, 'metal', 0x3d4148);
  // window partly hidden by the billboard
  ventana('frente', 0.55, 1.5, 6.6, 8.2, -0.02, {vidrio: 0x6d8088, marco: NEGRO, ny: 2});
  caja(0.52, 1.5, 6.3, 6.58, -0.07, 0, 'liso', 0x3b3d40);

  // dark stone crown
  caja(0, 10, 9.5, 10.15, -0.2, 0.3, 'concreto', PIEDRA);
  for (let y = 9.65; y < 10.1; y += 0.15) {
    pano('frente', 0, 10, y, y + 0.02, -0.21, 'liso', 0x202227);
  }
  caja(0, 10, 10.13, 10.2, -0.26, 0.34, 'metal', 0x25272b);

  // ---------- corrugated roof ----------
  inclinado(0, 8.7, 10.15, 0.25, 11, 1.2, 'metal', 0x45484d);
  for (let i = 0; i <= 43; i++) {
    const x = 0.02 + i * 0.2;
    cuad([x, 10.18, 0.23], [x + 0.06, 10.18, 0.23], [x + 0.06, 11.02, 1.17], [x, 11.02, 1.17], 'metal', 0x2b2d31);
  }
  caja(0, 8.75, 10.98, 11.06, 1.1, 1.35, 'metal', 0x292b2f);
  inclinado(0, 8.7, 11, 1.3, 9.6, 8, 'metal', 0x55585c);
  for (const x of [0.01, 8.69]) {
    cuad([x, 9.6, 0.25], [x, 10.15, 0.25], [x, 11, 1.2], [x, 9.6, 1.2], 'metal', 0x36393e);
    cuad([x, 9.6, 1.2], [x, 11, 1.2], [x, 11, 1.3], [x, 9.6, 8], 'metal', 0x36393e);
  }
  // flat roofs, parapets and rooftop elements
  techo(0, 10, 8, 16, 9.62, 'concreto', 0x77756f);
  techo(8.7, 10, 0.3, 8, 9.62, 'concreto', 0x77756f);
  caja(0, 0.18, 9.6, 10.05, 8, 16, 'concreto', MURO);
  caja(9.82, 10, 9.6, 10.05, 0.3, 16, 'concreto', MURO);
  caja(0.18, 9.82, 9.6, 10.05, 15.82, 16, 'concreto', MURO);
  caja(5.8, 8.4, 9.6, 10.9, 11, 14, 'concreto', 0x969083);
  pano('frente', 6.6, 7.5, 9.62, 10.75, 10.98, 'metal', 0x4b4e52);
  caja(1.5, 2.7, 9.6, 10.4, 10.5, 11.5, 'metal', 0x9a9d9e);
  techo(0, 10, 16, 24, 6.62, 'concreto', 0x7d7a73);
  caja(0, 0.18, 6.6, 7.1, 16, 24, 'concreto', MURO);
  caja(9.82, 10, 6.6, 7.1, 16, 24, 'concreto', MURO);
  caja(0.18, 9.82, 6.6, 7.1, 23.82, 24, 'concreto', MURO);

  // ---------- billboard ----------
  const B = -0.4;
  caja(0.9, 10, 4.9, 9.4, B, 0, 'liso', LONA);
  pano('frente', 0.9, 1.06, 4.9, 9.4, B - 0.01, 'liso', 0xc9c5cc);
  pano('frente', 1.06, 1.18, 4.9, 9.4, B - 0.01, 'liso', 0x89828c);
  pano('frente', 1.18, 1.32, 4.9, 9.4, B - 0.01, 'liso', 0x5b525c);
  // light beam
  pano('frente', 3.55, 3.72, 4.9, 9.4, B - 0.01, 'liso', 0x625861);
  pano('frente', 3.72, 3.84, 4.9, 9.4, B - 0.01, 'liso', 0xa29ba3);
  pano('frente', 3.84, 3.96, 4.9, 9.4, B - 0.01, 'liso', 0x746a74);
  pano('frente', 3.96, 4.24, 4.9, 9.4, B - 0.01, 'liso', 0xded9dd);
  pano('frente', 4.24, 4.36, 4.9, 9.4, B - 0.01, 'liso', 0x8e858d);
  // N logo
  pano('frente', 1.65, 2.13, 6.45, 8.25, B - 0.015, 'liso', 0xa8484b);
  pano('frente', 2.67, 3.15, 6.45, 8.25, B - 0.015, 'liso', 0xa8484b);
  cuad([1.65, 8.25, B - 0.025], [2.13, 8.25, B - 0.025], [3.15, 6.45, B - 0.025], [2.67, 6.45, B - 0.025], 'liso', 0xd7686a);
  // cast list
  const nombres = [
    ['ROBERT DENIRO', 1.55], ['JESSE PLEMONS', 1.6], ['LIZZY CAPLAN', 1.4],
    ['CONNIE BRITTON', 1.7], ['JOAN ALLEN', 1.2], ['MATTHEW MODINE', 1.85], ['ANGELA BASSETT', 1.75]
  ];
  for (let i = 0; i < nombres.length; i++) {
    const y = 8.92 - i * 0.39;
    aviso('frente', 4.75, 4.75 + nombres[i][1], y, y + 0.25, B - 0.02, nombres[i][0], {fondo: LONA, tinta: 0xd6d0d3});
  }
  aviso('frente', 6.05, 7.65, 5.72, 6.08, B - 0.02, 'SOLO EN', {fondo: LONA, tinta: 0xf0edef});
  aviso('frente', 7.8, 9.85, 5.62, 6.2, B - 0.02, 'NETFLIX', {fondo: LONA, tinta: 0xe0504c});
  // portrait cropped at the upper right
  cuad([8.75, 9.38, B - 0.012], [9.98, 9.38, B - 0.012], [9.98, 6.9, B - 0.012], [9.35, 7.6, B - 0.012], 'liso', 0x6d5250);
  cuad([9.1, 9.38, B - 0.018], [9.98, 9.38, B - 0.018], [9.98, 7.4, B - 0.018], [9.5, 7.95, B - 0.018], 'liso', 0xa17c72);
  pano('frente', 8.85, 9.6, 8.88, 8.92, B - 0.025, 'liso', 0x2a2226);
  pano('frente', 8.95, 9.5, 8.45, 8.48, B - 0.025, 'liso', 0x2a2226);
  // billboard edge
  caja(0.88, 10, 4.85, 4.91, B - 0.04, 0, 'metal', 0x2a2a2d);
  caja(0.88, 10, 9.38, 9.43, B - 0.04, 0, 'metal', 0x2a2a2d);

  // floodlights below and above the billboard
  for (const x of [1.35, 3.75, 6.2, 8.8]) {
    caja(x - 0.03, x + 0.03, 4.5, 4.56, -1.1, 0, 'metal', NEGRO);
    caja(x - 0.03, x + 0.03, 4.5, 4.72, -1.1, -1.04, 'metal', NEGRO);
    caja(x - 0.2, x + 0.2, 4.7, 4.82, -1.22, -0.95, 'metal', 0x141517);
    cuad([x, 4.35, -0.01], [x, 4.42, -0.01], [x, 4.56, -0.7], [x, 4.5, -0.7], 'metal', NEGRO);
  }
  for (const x of [0.9, 2.6, 4.3, 6.2, 8, 9.5]) {
    caja(x - 0.03, x + 0.03, 9.95, 10.02, -1.3, -0.15, 'metal', NEGRO);
    caja(x - 0.17, x + 0.17, 9.86, 9.97, -1.42, -1.18, 'metal', 0x141517);
    cuad([x, 9.55, -0.2], [x, 9.63, -0.2], [x, 10, -0.9], [x, 9.95, -0.9], 'metal', NEGRO);
  }

  // ---------- black awning ----------
  caja(0, 10, 3.35, 3.8, -0.95, -0.88, 'liso', NEGRO);
  inclinado(0, 10, 3.8, -0.95, 4.25, 0, 'metal', 0x303237);
  caja(0, 10, 3.72, 3.8, -0.9, 0.3, 'liso', 0x17181a);
  caja(0, 10, 4.2, 4.28, -0.12, 0, 'metal', 0x3a3c41);
  caja(0, 10, 3.77, 3.83, -1, -0.9, 'metal', 0x3a3c41);
  for (const x of [0.01, 9.99]) {
    cuad([x, 3.75, -0.95], [x, 3.8, -0.95], [x, 4.25, 0], [x, 3.75, 0], 'liso', NEGRO);
  }
  aviso('frente', 0.7, 2.1, 3.4, 3.74, -0.965, 'La Chula', {fondo: NEGRO, tinta: 0xc8ad72});

  // ---------- ground floor ----------
  pano('frente', 0, 10, 0, 3.75, 0.285, 'liso', NEGRO);
  caja(0, 10, 0, 0.14, -0.3, 0.3, 'concreto', 0x292a2d);
  // glazing: side pane, door, three fixed panes, second door
  const op = {vidrio: VID, marco: NEGRO, grosor: 0.06};
  ventana('frente', 0.06, 0.62, 0.16, 2.75, 0.27, op);
  ventana('frente', 0.68, 2.18, 0.16, 2.75, 0.27, {vidrio: 0x7c8b91, marco: NEGRO, grosor: 0.09});
  ventana('frente', 0.06, 2.18, 2.8, 3.35, 0.27, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: 2});
  const paneles = [[2.3, 3.45], [3.55, 4.65], [4.75, 5.8]];
  for (const q of paneles) ventana('frente', q[0], q[1], 0.16, 3.35, 0.27, op);
  ventana('frente', 6, 7.7, 0.16, 2.8, 0.27, {vidrio: 0x7c8b91, marco: NEGRO, grosor: 0.1});
  ventana('frente', 6, 7.7, 2.85, 3.35, 0.27, op);
  // embroidered vertical bands on the glass
  for (const x of [2.42, 3.67, 4.87, 6.2]) {
    const top = x > 6 ? 2.65 : 3.22;
    pano('frente', x, x + 0.24, 0.28, top, 0.245, 'liso', 0xa9afae);
    pano('frente', x, x + 0.025, 0.28, top, 0.235, 'liso', 0x25272a);
    pano('frente', x + 0.215, x + 0.24, 0.28, top, 0.235, 'liso', 0x25272a);
    for (let y = 0.42; y < top - 0.1; y += 0.2) {
      cuad([x + 0.12, y - 0.08, 0.232], [x + 0.2, y, 0.232], [x + 0.12, y + 0.08, 0.232], [x + 0.04, y, 0.232], 'liso', 0x25272a);
    }
  }
  // mullion posts and handles
  for (const x of [0, 2.19, 3.45, 4.65, 5.83, 7.72]) {
    caja(x, x + 0.1, 0.14, 3.75, 0.1, 0.3, 'metal', NEGRO);
  }
  caja(0.84, 0.88, 1, 1.5, 0.14, 0.28, 'metal', 0x8d9092);
  caja(7.48, 7.52, 1, 1.5, 0.14, 0.28, 'metal', 0x8d9092);
  // patterned threshold
  pano('frente', 6, 7.7, 0.01, 0.13, -0.31, 'liso', 0xc9c8c2);
  for (let i = 0; i < 10; i++) {
    const x = 6.085 + i * 0.17;
    cuad([x, 0.02, -0.32], [x + 0.06, 0.07, -0.32], [x, 0.12, -0.32], [x - 0.06, 0.07, -0.32], 'liso', 0x2a2b2d);
  }
  // dark wall with the gold sign
  caja(7.82, 10, 0.14, 3.72, 0.05, 0.3, 'concreto', 0x2a2930);
  aviso('frente', 8.3, 9.9, 2.45, 3.25, 0.03, 'La Ca', {fondo: 0x2a2930, tinta: 0xdba83e});

  // concrete planters with foliage
  const jard = [[2.2, 3.62], [3.66, 5.02], [5.06, 6.4], [7.8, 9.2]];
  for (let k = 0; k < jard.length; k++) {
    const a = jard[k][0], b = jard[k][1];
    caja(a, b, 0, 0.68, -0.95, -0.3, 'concreto', CEM);
    caja(a + 0.06, b - 0.06, 0.66, 0.82, -0.9, -0.35, 'liso', 0x2f4a29);
    for (let i = 0; i < 16; i++) {
      const x = a + 0.18 + (b - a - 0.36) * i / 15;
      const s = i % 2 ? 1 : -1;
      const h = 0.95 + ((i * 7 + k * 3) % 5) * 0.12;
      const z = -0.78 + (i % 4) * 0.1;
      const c = [0x3f6535, 0x527b40, 0x2f512c][i % 3];
      cuad([x, 0.72, z], [x + 0.13, (0.72 + h) / 2 + 0.05, z - 0.06], [x + s * 0.16, h, z - 0.1], [x - 0.13, (0.72 + h) / 2, z + 0.04], 'liso', c);
    }
  }
  // tall broad leaves in the two right-hand planters by the glass
  for (const cx of [4.3, 5.7]) {
    for (let i = 0; i < 5; i++) {
      const d = (i - 2) * 0.24, h = 1.85 - Math.abs(i - 2) * 0.16;
      cuad([cx, 0.75, -0.6], [cx + d * 0.6 + 0.13, 1.3, -0.62], [cx + d, h, -0.68], [cx + d * 0.6 - 0.11, 1.35, -0.58], 'liso', i % 2 ? 0x5b8748 : 0x487339);
    }
  }

  // ---------- back ----------
  rejilla(0.6, 9.4, 3.7, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.2, 24, {vidrio: 0x66777f, marco: 0x303236, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 1, 3.2, 1.2, 2.6, 24, {vidrio: 0x66777f, marco: 0x303236, nx: 2});
  ventana('fondo', 6.8, 9, 1.2, 2.6, 24, {vidrio: 0x66777f, marco: 0x303236, nx: 2});
  pano('fondo', 4.4, 5.6, 0, 2.3, 24.03, 'metal', 0x474a4e);
  pano('fondo', 0, 10, 3.3, 3.45, 24.02, 'liso', 0x87806f);
  // upper windows looking over the lower rear volume
  for (const x of [1.2, 4.1, 7]) {
    ventana('fondo', x, x + 1.8, 7.5, 8.9, 16, {vidrio: 0x66777f, marco: 0x303236, nx: 2});
  }
}
