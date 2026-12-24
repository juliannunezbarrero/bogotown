export const medidas = { ancho: 10.1, fondo: 15.9, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, CREMA = 0xd9cfb4, NEGRO = 0x1d1d20, GRIS = 0x8d9091;
  const VID = 0x65736f, VOSC = 0x2c3336, ORO = 0xc9a869, MARCO = 0xd5d9d7;
  const X0 = 0.1, X1 = 10.0, ZP = 0.6, ZA = 0.2;

  // ---------- Volumes ----------
  caja(X0, X1, 0, 3.2, ZP, 11.6, 'liso', BLANCO);
  caja(X0, X1, 3.2, 5.65, ZA, 11.6, 'liso', BLANCO);
  caja(X0, 4.75, 0, 5.65, 11.6, 15.8, 'liso', 0xd6d3cb);
  caja(6.15, X1, 0, 5.65, 11.6, 15.6, 'liso', 0xd6d3cb);

  // Slab edge and thin roof fascia
  caja(0.02, 10.08, 3.18, 3.38, 0.08, 0.7, 'liso', 0xd2d0c9);
  caja(0.02, 10.08, 5.65, 5.8, 0.06, 11.6, 'liso', 0xcfcec6);
  caja(0.02, 4.78, 5.65, 5.8, 11.6, 15.85, 'liso', 0xcfcec6);
  caja(6.12, 10.08, 5.65, 5.8, 11.6, 15.65, 'liso', 0xcfcec6);

  // Roof: metal sheet with ribs
  techo(0.15, 9.95, 0.2, 11.5, 5.815, 'metal', 0xb4b8b8);
  for (let i = 1; i < 14; i++) caja(i * 0.7, i * 0.7 + 0.05, 5.8, 5.86, 0.3, 11.4, 'metal', 0xa2a7a8);
  // Low party parapets
  caja(0.02, 0.16, 5.8, 6.0, 3.4, 15.8, 'liso', 0xc8c5bc);
  caja(9.94, 10.08, 5.8, 6.0, 3.4, 15.6, 'liso', 0xc8c5bc);
  // Skylight and clay vents
  caja(6.8, 8.6, 5.8, 6.05, 6, 8, 'metal', GRIS);
  techo(6.9, 8.5, 6.1, 7.9, 6.06, 'vidrio', VID);
  caja(0.4, 1.0, 5.8, 6.15, 3.0, 3.4, 'concreto', 0x6b5a50);
  for (let i = 0; i < 3; i++) caja(0.42 + i * 0.2, 0.56 + i * 0.2, 6.15, 6.5, 3.1, 3.3, 'liso', 0x5a3a2e);

  // ---------- Glazed upper floor ----------
  const ejes = [0.1, 3.3, 6.65, 10.0];
  for (let i = 0; i < 3; i++) {
    const a = ejes[i] + 0.04, b = ejes[i + 1] - 0.04;
    ventana('frente', a, b, 3.4, 5.63, ZA, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
  }
  for (let i = 0; i < 4; i++) {
    const c = Math.min(Math.max(ejes[i], 0.14), 9.96);
    caja(c - 0.05, c + 0.05, 3.38, 5.65, 0.1, 0.24, 'metal', 0xe0e3e1);
  }
  const zg = 0.155;
  // Pale interior partitions seen behind the glass
  pano('frente', 2.8, 3.08, 3.46, 5.57, zg, 'liso', 0xb9beb8);
  pano('frente', 9.05, 9.5, 3.46, 5.57, zg, 'liso', 0xb9beb8);
  pano('frente', 1.6, 1.62, 3.46, 5.57, zg, 'metal', 0xa5b0ac);

  // Planters and plants behind the glass
  pano('frente', 0.45, 0.85, 3.46, 4.0, zg, 'liso', 0xe6e6e0);
  pano('frente', 1.65, 2.6, 3.46, 3.7, zg, 'liso', 0xcfcbb8);
  pano('frente', 8.0, 8.6, 3.46, 3.85, zg, 'liso', 0xe0dac8);
  const hoja = (x, y, dx, dy, w, c) =>
    cuad([x - w, y, zg], [x + w, y, zg], [x + dx + w * 0.3, y + dy, zg], [x + dx - w * 0.3, y + dy, zg], 'liso', c);
  for (let i = 0; i < 5; i++) {
    hoja(0.65, 4.0, (i - 2) * 0.12, 0.7 - Math.abs(i - 2) * 0.13, 0.06, 0x4f6f3c);
    hoja(8.3, 3.85, (i - 2) * 0.2, 0.75 - Math.abs(i - 2) * 0.12, 0.06, 0x5f7f4c);
  }
  for (let i = 0; i < 10; i++) hoja(1.72 + i * 0.088, 3.7, ((i * 3) % 5 - 2) * 0.03, 0.25 + ((i * 7) % 4) * 0.05, 0.05, 0x5d7440);

  // Hanging blossom and dried trunk
  pano('frente', 5.3, 5.52, 3.46, 5.4, zg, 'liso', 0x65503f);
  for (let i = 0; i < 64; i++) {
    const x = 3.75 + ((i * 37) % 64) / 64 * 4.1;
    const lar = 0.2 + 0.75 * (1 - Math.abs(x - 5.8) / 2.3);
    const y = 5.5 - ((i * 23) % 17) / 17 * lar;
    const s = 0.04 + (i % 3) * 0.013;
    pano('frente', x - s, x + s, y - s * 1.4, y + s, 0.15, 'liso', i % 4 === 0 ? 0x8a705a : (i % 2 ? 0xd9c4bd : 0xc4aaa2));
  }

  // Hairdresser lettering
  aviso('frente', 3.6, 6.35, 4.88, 5.18, 0.142, 'JUAN CARLOS TRUJILLO', {fondo: 0x4b5552, tinta: 0xd0b67c});
  aviso('frente', 4.35, 5.6, 4.62, 4.82, 0.142, 'PELUQUERÍA', {fondo: 0x4b5552, tinta: 0xd0b67c});
  // Gold scissors
  cuad([3.95, 3.91, 0.145], [3.95, 3.96, 0.145], [5.1, 4.2, 0.145], [5.1, 4.17, 0.145], 'liso', ORO);
  cuad([3.95, 4.05, 0.145], [3.95, 4.1, 0.145], [5.1, 3.95, 0.145], [5.1, 3.92, 0.145], 'liso', ORO);
  for (let k = 0; k < 2; k++) {
    const y = 3.78 + k * 0.25;
    pano('frente', 3.65, 3.97, y, y + 0.035, 0.145, 'liso', ORO);
    pano('frente', 3.65, 3.97, y + 0.15, y + 0.185, 0.145, 'liso', ORO);
    pano('frente', 3.65, 3.69, y, y + 0.185, 0.145, 'liso', ORO);
    pano('frente', 3.93, 3.97, y, y + 0.185, 0.145, 'liso', ORO);
  }
  // White filigree in pane corners
  const filigrana = (x, y, sx, sy) => {
    for (let k = 0; k < 4; k++) {
      const u = x + sx * k * 0.085, v = y + sy * k * 0.085, l = 0.3 - k * 0.07;
      pano('frente', Math.min(u, u + sx * l), Math.max(u, u + sx * l), v - 0.012, v + 0.012, 0.148, 'liso', 0xeeeeea);
      pano('frente', u - 0.012, u + 0.012, Math.min(v, v + sy * l), Math.max(v, v + sy * l), 0.148, 'liso', 0xeeeeea);
    }
  };
  filigrana(3.45, 3.5, 1, 1);
  filigrana(6.5, 3.5, -1, 1);
  filigrana(9.85, 3.5, -1, 1);
  filigrana(9.85, 5.53, -1, -1);
  filigrana(0.25, 5.53, 1, -1);

  // ---------- Left shop: glazing and awning ----------
  caja(X0, 3.25, 0, 0.35, 0.5, ZP, 'concreto', 0x77736c);
  ventana('frente', 0.15, 3.2, 0.35, 2.95, ZP, {vidrio: VOSC, marco: 0x55595a, nx: 3, ny: 1});
  pano('frente', 0.22, 3.13, 1.35, 1.95, 0.525, 'liso', 0x7c8483);
  aviso('frente', 1.35, 3.0, 1.42, 1.88, 0.515, 'Estación', {fondo: 0x7c8483, tinta: 0xf0f0ec});
  const TOLDO = 0xaaa091;
  cuad([0.05, 3.12, 0.6], [3.3, 3.12, 0.6], [3.3, 2.5, -1.0], [0.05, 2.5, -1.0], 'liso', TOLDO);
  cuad([0.05, 2.5, -1.0], [3.3, 2.5, -1.0], [3.3, 2.25, -1.0], [0.05, 2.25, -1.0], 'liso', 0x91887b);
  for (const x of [0.05, 3.3]) {
    cuad([x, 3.12, 0.6], [x, 2.5, -1.0], [x, 2.25, -1.0], [x, 2.6, 0.6], 'liso', 0x9da4a4);
  }
  for (let i = 1; i < 5; i++) {
    const x = 0.05 + i * 0.65;
    cuad([x, 3.125, 0.59], [x + 0.025, 3.125, 0.59], [x + 0.025, 2.505, -1.0], [x, 2.505, -1.0], 'liso', 0x968c7e);
  }
  caja(0.07, 0.15, 0, 2.52, -0.98, -0.9, 'metal', GRIS);
  caja(3.17, 3.29, 0, 2.52, -0.98, -0.86, 'metal', 0xa3a8aa);

  // ---------- Central entrances ----------
  ventana('frente', 3.45, 4.25, 0.05, 2.45, ZP, {vidrio: 0x48575a, marco: 0x8b9190, grosor: 0.06});
  for (let i = 0; i < 6; i++) pano('frente', 3.55, 4.15, 0.75 + i * 0.13, 0.79 + i * 0.13, 0.53, 'liso', 0x8c9a9a);
  aviso('frente', 3.53, 3.95, 2.24, 2.36, 0.525, '78-60', {fondo: 0x35393a, tinta: 0xe8e8e8});
  pano('frente', 4.0, 4.14, 2.02, 2.17, 0.525, 'liso', 0xd9e2ea);
  caja(4.16, 4.2, 0.95, 1.3, 0.5, 0.56, 'metal', 0xd0d0d0);
  // White metal door
  caja(4.46, 5.42, 0, 2.38, 0.56, ZP, 'liso', 0xc9c8c3);
  caja(4.51, 5.37, 0.03, 2.33, 0.54, 0.58, 'liso', 0xeeede8);
  caja(4.58, 4.62, 0.95, 1.18, 0.49, 0.55, 'metal', 0x333333);
  aviso('frente', 4.7, 5.15, 2.42, 2.57, 0.585, '78 58', {fondo: BLANCO, tinta: 0x77746c});

  // ---------- E·A shop ----------
  caja(5.5, 5.88, 0, 2.55, 0.5, ZP, 'liso', CREMA);
  caja(9.55, X1, 0, 2.55, 0.5, ZP, 'liso', CREMA);
  // Grey stone plinth
  caja(5.88, 8.5, 0, 0.65, 0.42, ZP, 'concreto', 0x8c8b86);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) {
    const a = 5.9 + i * 0.43;
    pano('frente', a, a + 0.41, 0.02 + j * 0.16, 0.16 + j * 0.16, 0.412, 'concreto', [0x96958f, 0x7f7f7b, 0xa09e97][(i + j * 2) % 3]);
  }
  // Black gridded window
  ventana('frente', 5.88, 8.5, 0.65, 2.55, ZP, {vidrio: VOSC, marco: NEGRO, grosor: 0.09, saliente: 0.1, nx: 3, ny: 1});
  for (let i = 1; i < 12; i++) {
    const x = 5.88 + i * 0.218;
    pano('frente', x - 0.012, x + 0.012, 0.72, 2.48, 0.53, 'metal', NEGRO);
  }
  for (let j = 1; j < 7; j++) {
    const y = 0.65 + j * 0.27;
    pano('frente', 5.95, 8.43, y - 0.012, y + 0.012, 0.528, 'metal', NEGRO);
  }
  // Black gridded door
  ventana('frente', 8.5, 9.55, 0.04, 2.55, ZP, {vidrio: 0x25282a, marco: NEGRO, grosor: 0.12, saliente: 0.1, nx: 2, ny: 1});
  for (let i = 1; i < 5; i++) pano('frente', 8.6 + i * 0.17, 8.625 + i * 0.17, 0.12, 2.45, 0.53, 'metal', 0x111113);
  for (let j = 1; j < 9; j++) pano('frente', 8.6, 9.45, 0.04 + j * 0.27, 0.065 + j * 0.27, 0.528, 'metal', 0x111113);
  caja(8.68, 8.72, 0.95, 1.35, 0.44, 0.54, 'metal', ORO);
  // Wall lamps
  caja(5.64, 5.76, 1.75, 1.95, 0.4, 0.5, 'metal', NEGRO);
  caja(9.72, 9.84, 1.75, 1.95, 0.4, 0.5, 'metal', NEGRO);
  // Projecting black fascia
  caja(5.45, 10.06, 2.52, 3.2, -0.35, 0.6, 'liso', NEGRO);
  aviso('frente', 7.35, 8.35, 2.77, 3.15, -0.365, 'E·A', {fondo: NEGRO, tinta: 0xd8b98a});
  aviso('frente', 7.4, 8.3, 2.62, 2.74, -0.365, 'ELKIN ALZATE', {fondo: NEGRO, tinta: 0xb8a588});

  // ---------- Sides ----------
  // Glazed return at the front left, blank party walls behind
  ventana('izq', 0.3, 3.2, 3.42, 5.6, X0, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
  for (let i = 0; i < 4; i++) {
    const z = 3.6 + i * 3.9;
    caja(0.06, 0.1, 0, 5.65, z, z + 0.25, 'concreto', 0xc4c0b6);
    caja(10.0, 10.04, 0, 5.65, z, z + 0.25, 'concreto', 0xc4c0b6);
  }

  // ---------- Back and light well ----------
  for (let p = 0; p < 2; p++) {
    const y = p === 0 ? 1.0 : 3.9;
    ventana('fondo', 0.7, 2.1, y, y + 1.3, 15.8, {vidrio: VID, marco: MARCO, nx: 2});
    if (p) ventana('fondo', 2.8, 4.2, y, y + 1.3, 15.8, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 6.7, 9.4, y, y + 1.3, 15.6, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 5.0, 5.9, y, y + 1.2, 11.6, {vidrio: VID, marco: MARCO});
    ventana('der', 12.8, 14.2, y, y + 1.2, 4.75, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 12.8, 14.2, y, y + 1.2, 6.15, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(3.0, 3.95, 0, 2.2, 15.78, 15.85, 'metal', 0x747a7b);
}
