export const medidas = { ancho: 17.3, fondo: 15.6, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd9dbdc, JUNTA = 0xa9adb0, OSC = 0x3c4043, VERDE = 0x2f7d34, VERDEO = 0x1d4f25;
  const X0 = 0.8, X1 = 17.3, ZB = 13.4, H = 6.2, HP = 6.55, S = 3.2;

  // ---------- Volumes ----------
  caja(X0, 4.4, 0, S, 0, ZB, 'liso', BL);
  caja(11.3, X1, 0, S, 0, ZB, 'liso', BL);
  caja(4.4, 11.3, 0, S, 1.5, ZB, 'liso', 0x2e2b29);
  caja(X0, X1, S, H, 0, ZB, 'liso', BL);
  caja(4.75, X1, 0, 5.4, ZB, 15.15, 'concreto', 0xc4c4c0);
  techo(4.75, X1, ZB, 15.15, 5.42, 'metal', 0x8d9193);

  // roof and parapets
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZB - 0.2, H + 0.02, 'metal', 0x8f9496);
  caja(X0, X1, H, HP, 0, 0.2, 'liso', BL);
  caja(X0, X1, H, HP, ZB - 0.2, ZB, 'liso', BL);
  caja(X0, X0 + 0.2, H, HP, 0.2, ZB - 0.2, 'liso', BL);
  caja(X1 - 0.2, X1, H, HP, 0.2, ZB - 0.2, 'liso', BL);
  caja(X0 - 0.03, 13.4, HP, HP + 0.08, -0.08, 0.24, 'metal', OSC);
  caja(X0 - 0.03, X0 + 0.24, HP, HP + 0.08, 0.24, ZB, 'metal', OSC);
  caja(X0 + 0.24, X1, HP, HP + 0.08, ZB - 0.24, ZB, 'metal', OSC);
  caja(X1 - 0.24, X1, HP, HP + 0.08, 5, ZB - 0.24, 'metal', OSC);
  for (let z = 2; z < 13; z += 1.8) caja(X0 + 0.25, 13.3, H + 0.02, H + 0.07, z, z + 0.05, 'metal', 0x7b8083);

  // raised block at the right end
  caja(13.4, X1, H, 8.2, 0, 5, 'liso', 0xdfe1e2);
  caja(13.35, X1, 8.2, 8.28, -0.05, 5.05, 'metal', 0xb5b9bb);
  ventana('izq', 0.3, 4.7, 6.75, 8.05, 13.4, {vidrio: 0xc3cccf, marco: 0x9da2a4, nx: 4, ny: 2});

  // reddish rooftop room and tank
  caja(6, 10, H, 7.7, 9.6, 12.8, 'liso', 0x9b4a3d);
  caja(5.92, 10.08, 7.7, 7.78, 9.52, 12.88, 'metal', 0x6e3a32);
  ventana('frente', 7, 8.6, 6.6, 7.4, 9.6, {vidrio: 0x3a4448, marco: 0x55504c, nx: 2});
  caja(11.2, 12.2, H, 7.1, 7.5, 8.5, 'metal', 0x9a9fa1);

  // ---------- Cladding joints ----------
  const g = 0.014;
  const vf = (x, y0, y1) => pano('frente', x - g, x + g, y0, y1, -0.012, 'liso', JUNTA);
  const hf = (a, b, y) => pano('frente', a, b, y - g, y + g, -0.012, 'liso', JUNTA);
  const filas = [4.3, 5.45];
  for (let i = 1; i <= 5; i++) vf(X0 + i * 1.09, 3.45, HP);
  vf(7.28, 3.45, HP);
  vf(13.35, 3.45, HP);
  for (let i = 1; i <= 2; i++) vf(13.35 + i * 1.32, 3.45, 8.2);
  for (const y of filas) { hf(X0, 7.28, y); hf(13.35, X1, y); }
  hf(13.4, X1, HP);
  for (let i = 1; i <= 10; i++) {
    const z = i * 1.22;
    const y0 = z > 9.6 && z < 12.8 ? 5.7 : 3.45;
    pano('izq', z - g, z + g, y0, HP, X0 - 0.012, 'liso', JUNTA);
    pano('der', z - g, z + g, 0, HP, X1 + 0.005, 'liso', JUNTA);
  }
  for (const y of filas) {
    pano('izq', 0, 9.6, y - g, y + g, X0 - 0.012, 'liso', JUNTA);
    pano('der', 0, ZB, y - g, y + g, X1 + 0.005, 'liso', JUNTA);
  }
  // panel fixings
  for (let i = 0; i < 6; i++) for (const y of [3.85, 4.85, 6.0]) {
    for (const d of [0.16, 0.93]) {
      const x = X0 + i * 1.09 + d;
      pano('frente', x - 0.02, x + 0.02, y - 0.02, y + 0.02, -0.013, 'metal', 0x858a8d);
    }
  }

  // ---------- Main upper window with metal grille ----------
  ventana('frente', 7.35, 13.25, 3.55, 5.6, 0, {vidrio: 0x33413f, marco: 0xd2d5d6, grosor: 0.12, saliente: 0.12});
  const reja = 0x74817c;
  pano('frente', 7.72, 7.8, 3.67, 5.48, -0.06, 'metal', 0xc3c7c8);
  pano('frente', 12.72, 12.8, 3.67, 5.48, -0.06, 'metal', 0xc3c7c8);
  const n = 20, paso = (12.72 - 7.8) / n;
  for (let i = 0; i < n; i++) {
    const x = 7.8 + i * paso;
    if (i > 0) pano('frente', x - 0.014, x + 0.014, 3.67, 5.48, -0.05, 'metal', reja);
    for (let j = 0; j < 4; j++) {
      const y = 3.82 + j * 0.42 + (i % 2) * 0.21;
      if (y < 5.42) cuad([x, y, -0.05], [x + paso, y + 0.07, -0.05], [x + paso, y + 0.1, -0.05], [x, y + 0.03, -0.05], 'metal', reja);
    }
  }
  aviso('frente', 7.45, 10.6, 5.78, 6.42, -0.025, 'SATORI', {fondo: BL, tinta: 0x3a3a3c});
  aviso('frente', 10.6, 13.1, 5.78, 6.25, -0.025, 'JIU JITSU', {fondo: BL, tinta: 0x55585a});

  // ---------- Left side: window and sign ----------
  ventana('izq', 9.8, 12.6, 3.65, 5.5, X0, {vidrio: 0x46565b, marco: 0xd2d5d6, grosor: 0.1, nx: 5, ny: 2});
  aviso('izq', 9.8, 12.6, 5.75, 6.35, X0 - 0.025, 'SATORI JIU JITSU', {fondo: BL, tinta: 0x3a3a3c});

  // ---------- Canopy over front and left side ----------
  const POL = 0xc9cecf, YB = 3.12, YA = 3.42, ZC = -0.95;
  cuad([X0, YA, 0], [X1, YA, 0], [X1, YB, ZC], [0.02, YB, ZC], 'liso', POL);
  cuad([X0, YA, 0], [0.02, YB, ZC], [0.02, YB, 0], [X0, YA, 0.02], 'liso', POL);
  cuad([X0, YA, 0], [0.02, YB, 0], [0.77, YB, 13.3], [X0, YA, 13.3], 'liso', POL);
  caja(0.02, X1, YB - 0.09, YB + 0.03, ZC - 0.05, ZC, 'metal', 0xe3e5e6);
  cuad([0.02, YB - 0.09, ZC], [0.02, YB + 0.03, ZC], [0.02, YB + 0.03, 0], [0.02, YB - 0.09, 0], 'metal', 0xe3e5e6);
  cuad([0.02, YB - 0.09, 0], [0.02, YB + 0.03, 0], [0.77, YB + 0.03, 13.3], [0.77, YB - 0.09, 13.3], 'metal', 0xe3e5e6);
  caja(X0, X1, YA - 0.02, YA + 0.06, -0.06, 0, 'metal', 0xb9bdbf);
  for (let i = 0; i <= 14; i++) {
    const x = X0 + 0.03 + i * 1.17;
    cuad([x, YA + 0.015, 0], [x + 0.05, YA + 0.015, 0], [x + 0.05, YB + 0.02, ZC], [x, YB + 0.02, ZC], 'metal', 0x9ba0a2);
  }
  for (let i = 1; i <= 10; i++) {
    const z = i * 1.22, xe = 0.02 + 0.75 * z / 13.3;
    cuad([X0, YA + 0.015, z], [X0, YA + 0.015, z + 0.05], [xe, YB + 0.02, z + 0.05], [xe, YB + 0.02, z], 'metal', 0x9ba0a2);
  }

  // ---------- Ground floor: green VENAGRO mural ----------
  pano('frente', X0, 4.4, 0.3, 3.05, -0.015, 'liso', VERDE);
  pano('frente', X0, 4.4, 0, 0.3, -0.015, 'liso', 0x25302a);
  cuad([X0, 0.3, -0.02], [1.5, 0.3, -0.02], [1.15, 3.05, -0.02], [X0, 3.05, -0.02], 'liso', 0xd98a35);
  cuad([3.5, 0.3, -0.02], [4.4, 0.3, -0.02], [4.4, 1.5, -0.02], [4.0, 1.1, -0.02], 'liso', 0x6fae3b);
  caja(1.2, 4.2, 1.95, 2.85, -0.06, 0, 'liso', 0x23392a);
  aviso('frente', 1.25, 4.15, 2.22, 2.8, -0.07, 'VENAGRO', {fondo: 0x23392a, tinta: 0x8fd04a});
  aviso('frente', 1.25, 4.15, 1.99, 2.22, -0.07, 'Frescura a tu alcance!', {fondo: 0x23392a, tinta: 0xffffff});
  aviso('frente', 1.2, 2.5, 1.5, 1.82, -0.03, 'DOMICILIOS', {fondo: 0xc22f2b, tinta: 0xffffff});
  aviso('frente', 2.55, 4.3, 1.5, 1.85, -0.03, '9260839', {fondo: VERDEO, tinta: 0xffffff});

  pano('izq', 0, ZB, 0.35, 3.05, X0 - 0.015, 'liso', VERDE);
  pano('izq', 0, ZB, 0, 0.35, X0 - 0.015, 'liso', 0x25302a);
  pano('izq', 0, 1.7, 0.35, 3.05, X0 - 0.02, 'liso', 0xd0a052);
  pano('izq', 10.8, ZB, 0.35, 3.05, X0 - 0.02, 'liso', 0xb9572f);
  aviso('izq', 2.6, 9.6, 1.95, 2.85, X0 - 0.035, 'VENAGRO', {fondo: 0x23392a, tinta: 0x8fd04a});
  aviso('izq', 2.6, 5.9, 1.35, 1.75, X0 - 0.035, 'DOMICILIOS', {fondo: 0xc22f2b, tinta: 0xffffff});
  aviso('izq', 6.1, 9.6, 1.35, 1.75, X0 - 0.035, '9260839', {fondo: VERDEO, tinta: 0xffffff});

  // ---------- Open shopfront (recessed) ----------
  pano('frente', 4.4, 11.3, 2.65, S, 1.48, 'liso', 0x3a2a24);
  rejilla(4.5, 11.2, 0.1, 2.6, 5, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 1.5, {vidrio: 0x2b2a28, marco: 0x4a4642, grosor: 0.05, nx: 2});
  }, {margenX: 0.05, margenY: 0});
  caja(7.1, 7.45, 0, S, 0.02, 0.4, 'ladrillo', 0x8a4536);
  caja(4.4, 11.3, 2.88, S, 0, 0.12, 'metal', 0x55595a);
  const frutas = [0xd8842b, 0xc8382c, 0xe3c33a, 0x6ea53a, 0xb5452f, 0x8fbf45];
  // green counters
  for (const [a, b] of [[4.7, 5.5], [5.65, 7.0], [7.65, 8.9]]) {
    caja(a, b, 0, 0.85, 0.65, 1.25, 'liso', 0x3f9a3b);
    caja(a, b, 0.85, 0.91, 0.6, 1.3, 'liso', 0x2a2d2b);
    const m = 3, w = (b - a) / m;
    for (let i = 0; i < m; i++) caja(a + i * w + 0.03, a + (i + 1) * w - 0.03, 0.91, 1.05, 0.7, 1.2, 'liso', frutas[(i + Math.round(a)) % 6]);
  }
  // stepped fruit stand on the right
  for (let k = 0; k < 4; k++) {
    const z0 = 0.15 + k * 0.32, h = 0.45 + k * 0.4;
    caja(9.9, 11.25, 0, h, z0, z0 + 0.32, 'liso', 0xd8d6cc);
    for (let i = 0; i < 4; i++) caja(9.93 + i * 0.33, 10.22 + i * 0.33, h, h + 0.13, z0 + 0.03, z0 + 0.29, 'liso', frutas[(i + k * 2) % 6]);
  }

  // ---------- Fruit mural ----------
  pano('frente', 11.3, 13.45, 0.25, 3.05, -0.015, 'liso', 0x3a9440);
  pano('frente', 11.3, 13.45, 0, 0.25, -0.015, 'liso', 0x25302a);
  cuad([11.3, 0.25, -0.02], [12.1, 0.25, -0.02], [11.6, 1.0, -0.02], [11.3, 1.3, -0.02], 'liso', 0xc8482f);
  cuad([12.9, 0.25, -0.02], [13.45, 0.25, -0.02], [13.45, 1.2, -0.02], [13.15, 0.9, -0.02], 'liso', 0x86bd42);
  const textos = ['Frutas', 'Verduras', 'Carnes', 'Huevos'];
  for (let i = 0; i < 4; i++) aviso('frente', 11.5, 13.25, 2.42 - i * 0.5, 2.88 - i * 0.5, -0.03, textos[i], {fondo: i % 2 ? 0x3a9440 : 0xb93a35, tinta: 0xffffff});

  // ---------- SATORI door ----------
  ventana('frente', 13.68, 14.68, 0.05, 2.95, 0, {vidrio: 0x25282b, marco: 0x8c9093, grosor: 0.08});
  const sil = ['SA', 'TO', 'RI'];
  for (let i = 0; i < 3; i++) aviso('frente', 13.85, 14.5, 2.2 - i * 0.52, 2.7 - i * 0.52, -0.05, sil[i], {fondo: 0x25282b, tinta: 0xf0f0f0});
  caja(14.5, 14.54, 0.9, 1.15, -0.1, 0, 'metal', 0xc0c4c6);

  // ---------- SATORI poster ----------
  pano('frente', 14.78, 17.22, 0.7, 3.05, -0.015, 'liso', 0xe2dfda);
  pano('frente', 14.78, 17.22, 0, 0.7, -0.015, 'liso', 0x26282a);
  cuad([15.75, 0.7, -0.02], [17.22, 0.7, -0.02], [17.22, 3.05, -0.02], [16.2, 3.05, -0.02], 'liso', 0xd8412f);
  aviso('frente', 14.88, 16.05, 2.25, 2.62, -0.03, 'SATORI', {fondo: 0xe2dfda, tinta: 0x2b2b2d});
  cuad([15.4, 2.65, -0.03], [15.55, 2.65, -0.03], [15.62, 2.92, -0.03], [15.33, 2.92, -0.03], 'liso', 0xc9402f);
  aviso('frente', 16.3, 17.15, 2.68, 2.88, -0.03, 'Brazilian', {fondo: 0xd8412f, tinta: 0xffffff});
  aviso('frente', 16.25, 17.15, 2.36, 2.66, -0.03, 'JIU', {fondo: 0xd8412f, tinta: 0xffffff});
  aviso('frente', 16.2, 17.15, 2.02, 2.34, -0.03, 'JITSU', {fondo: 0xd8412f, tinta: 0xffffff});
  aviso('frente', 16.3, 17.15, 1.2, 1.42, -0.03, 'NIÑOS', {fondo: 0xd8412f, tinta: 0xffffff});
  // fighters' silhouettes
  cuad([14.95, 0.8, -0.025], [15.35, 0.75, -0.025], [15.75, 1.55, -0.025], [15.4, 1.8, -0.025], 'liso', 0x33363a);
  cuad([15.35, 0.95, -0.027], [16.1, 0.8, -0.027], [16.2, 1.05, -0.027], [15.6, 1.4, -0.027], 'liso', 0xc99a78);

  // ---------- Floodlights on the front edge ----------
  for (const x of [1.2, 7.0, 12.9]) caja(x, x + 0.25, HP - 0.08, HP + 0.06, -0.25, 0, 'metal', 0x2c2f31);

  // ---------- Back ----------
  rejilla(5.6, 16.6, 3.5, 4.8, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 15.15, {vidrio: 0x46525a, marco: 0x8c9093, nx: 2});
  }, {margenX: 0.6, margenY: 0});
  caja(8, 9.1, 0, 2.2, 15.15, 15.19, 'metal', 0x5c6266);
  ventana('fondo', 1.8, 3.6, 3.8, 5.1, ZB, {vidrio: 0x46525a, marco: 0x8c9093, nx: 2});
}
