export const medidas = { ancho: 16.1, fondo: 8.0, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.1;
  const GRIS = 0x8b8a86, GRIS2 = 0x7d7c79, OSC = 0x4b4d50, NAR = 0xef6a2c, BLA = 0xe6e6e3;
  const AMA = 0xe39a1c, NEG = 0x1d1f23, VID = 0x39444b, MAR = 0x8f9496, MORA = 0x4a3a86;
  const AZUL = 0x26356f, ROJO = 0xb3262a;

  // ---------- forecourt slab ----------
  caja(0, W, 0, 0.08, 0, 8, 'concreto', 0x77767a);

  // ---------- main volume ----------
  const ZF = 5.2;                 // ground floor glazing plane
  caja(0.15, 15.95, 0.08, 3.1, ZF, 7.85, 'liso', OSC);
  caja(0.08, 16.02, 3.0, 8.5, 5.06, 7.92, 'metal', 0x6d6c6a);
  cuad([0.08, 3.0, 5.06], [16.02, 3.0, 5.06], [16.02, 3.0, 5.2], [0.08, 3.0, 5.2], 'liso', 0x55565a);

  // horizontal metal slats wrapping all the sides
  const nS = 20, hS = 5.5 / nS;
  for (let i = 0; i < nS; i++) {
    const y = 3.0 + i * hS;
    caja(0.03, 16.07, y + 0.04, y + hS, 5.0, 7.97, 'metal', i % 3 === 1 ? GRIS2 : GRIS);
  }
  // panel joints
  for (let k = 1; k < 7; k++) {
    const x = k * 2.3;
    pano('frente', x - 0.015, x + 0.015, 3.04, 8.5, 4.99, 'metal', 0x6a6a68);
  }
  // darker vertical louvre strip at the left
  caja(0.5, 1.4, 3.1, 8.45, 4.96, 5.05, 'metal', 0x5b5d5f);
  for (let i = 0; i < 26; i++) {
    const y = 3.18 + i * 0.2;
    caja(0.53, 1.37, y, y + 0.09, 4.9, 4.98, 'metal', 0x8f9190);
  }

  // ---------- roof ----------
  techo(0.03, 16.07, 5.0, 7.97, 8.51, 'concreto', 0x77787a);
  caja(0.03, 16.07, 8.5, 8.66, 5.0, 5.12, 'metal', 0x9a9a97);
  caja(0.03, 16.07, 8.5, 8.66, 7.85, 7.97, 'metal', 0x9a9a97);
  caja(0.03, 0.15, 8.5, 8.66, 5.12, 7.85, 'metal', 0x9a9a97);
  caja(15.95, 16.07, 8.5, 8.66, 5.12, 7.85, 'metal', 0x9a9a97);
  caja(7.1, 8.5, 8.5, 9.35, 5.7, 6.8, 'metal', 0xc3c5c4);
  for (let i = 0; i < 4; i++) pano('frente', 7.2, 8.4, 8.72 + i * 0.14, 8.79 + i * 0.14, 5.68, 'metal', 0x8d9091);
  caja(11.6, 13.4, 8.5, 9.05, 6.1, 7.2, 'metal', 0xa7abac);
  inclinado(11.6, 13.4, 9.06, 6.1, 9.3, 7.2, 'vidrio', 0x6f7f88);
  caja(11.6, 13.4, 9.0, 9.3, 7.14, 7.2, 'metal', 0xa7abac);
  caja(3.0, 3.9, 8.5, 9.0, 6.4, 7.2, 'metal', 0xb4b6b5);

  // ---------- BODYTECH sign ----------
  caja(8.5, 15.95, 7.55, 8.68, 4.82, 5.02, 'liso', NEG);
  aviso('frente', 9.75, 15.85, 7.66, 8.58, 4.8, 'BODYTECH', {fondo: NEG, tinta: 0xf2f2f2});
  cuad([8.65, 8.42, 4.8], [9.72, 8.42, 4.8], [9.45, 8.22, 4.8], [9.0, 8.26, 4.8], 'liso', 0xf2f2f2);
  cuad([9.3, 8.26, 4.79], [9.62, 8.26, 4.79], [9.12, 7.76, 4.79], [8.82, 7.72, 4.79], 'liso', 0xd9dadb);

  // ---------- ground floor, street side ----------
  // motorcycle shop
  ventana('frente', 0.3, 2.7, 0.15, 2.25, ZF, {vidrio: 0x22282c, marco: 0x33363a, nx: 3, ny: 1});
  caja(0.25, 2.8, 2.3, 2.95, 5.08, 5.22, 'liso', NEG);
  aviso('frente', 0.3, 2.75, 2.35, 2.9, 5.06, 'MOTOPROMOTO', {fondo: NEG, tinta: 0xf2cf1d});
  // red poster
  caja(2.9, 3.75, 0.5, 2.7, 5.12, 5.22, 'liso', 0x6e1f2a);
  pano('frente', 3.0, 3.65, 1.75, 2.5, 5.11, 'liso', 0xc9343a);
  pano('frente', 3.08, 3.57, 0.75, 1.55, 5.11, 'liso', 0xd9b7a4);
  ventana('frente', 3.9, 5.35, 0.15, 2.8, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 2});
  // white poster
  caja(5.5, 6.4, 0.45, 2.7, 5.12, 5.22, 'liso', 0xe9e9ec);
  pano('frente', 5.58, 6.32, 1.95, 2.55, 5.11, 'liso', MORA);
  pano('frente', 5.65, 6.2, 0.7, 1.6, 5.11, 'liso', 0xd97a3a);
  // glazed bays
  rejilla(6.55, 10.35, 0.55, 2.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, {vidrio: 0x4b575d, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.08, margenY: 0.03});
  // Bodytech entrance with black panel
  caja(10.5, 11.75, 0.08, 2.75, 5.1, 5.22, 'liso', NEG);
  aviso('frente', 10.6, 11.65, 2.1, 2.5, 5.08, 'BODYTECH', {fondo: NEG, tinta: 0xffffff});
  pano('frente', 10.82, 11.43, 0.9, 1.85, 5.08, 'liso', 0xe4e4e4);
  cuad([10.9, 1.65, 5.07], [11.36, 1.65, 5.07], [11.18, 1.1, 5.07], [10.98, 1.1, 5.07], 'liso', NEG);
  ventana('frente', 11.9, 13.0, 0.12, 2.85, ZF, {vidrio: VID, marco: 0xb4b8b9, nx: 2, ny: 1});
  ventana('frente', 13.08, 14.5, 0.5, 2.85, ZF, {vidrio: 0x5a676d, marco: 0xb4b8b9, nx: 2, ny: 2});
  // red door
  ventana('frente', 14.62, 15.4, 0.1, 2.3, ZF, {vidrio: 0x59393a, marco: ROJO, grosor: 0.12, nx: 2, ny: 3});
  ventana('frente', 14.62, 15.85, 2.38, 2.85, ZF, {vidrio: 0x5a676d, marco: 0xb4b8b9});

  // planters by the wall
  const mac = [4.1, 7.0, 9.0, 13.3];
  for (let i = 0; i < mac.length; i++) {
    const x = mac[i];
    caja(x, x + 0.9, 0.08, 0.5, 4.7, 5.05, 'concreto', 0xd2d0ca);
    caja(x + 0.06, x + 0.84, 0.5, 0.78, 4.76, 4.99, 'liso', 0x3f6034);
  }
  // access railing
  baranda('frente', 10.0, 14.4, 0.08, 4.5, {alto: 0.95, color: 0xb9bcbd, cada: 0.45});
  // yellow and black kerb
  for (let i = 0; i < 24; i++) {
    const x = 0.3 + i * 0.64;
    caja(x, x + 0.64, 0.08, 0.24, 4.2, 4.36, 'liso', i % 2 ? 0x222222 : 0xe5b51f);
  }

  // ---------- right side ----------
  rejilla(5.35, 7.75, 0.5, 2.85, 2, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 15.95, {vidrio: 0x4b575d, marco: MAR, nx: 1, ny: 2});
  }, {margenX: 0.08, margenY: 0.03});
  // ---------- back: service door and high windows ----------
  caja(2.0, 3.1, 0.08, 2.3, 7.83, 7.9, 'metal', 0x6d7276);
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 5 + i * 2.6, 6.5 + i * 2.6, 1.7, 2.6, 7.85, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- service station canopy ----------
  const CB = 4.65, CT = 5.6, CZ0 = 0.04, CZ1 = 4.6;
  caja(0.04, 16.06, CB, CT, CZ0, CZ1, 'liso', BLA);
  cuad([0.04, CB, CZ0], [16.06, CB, CZ0], [16.06, CB, CZ1], [0.04, CB, CZ1], 'liso', 0xd6d7d5);
  techo(0.12, 15.98, 0.12, 4.52, CT + 0.01, 'metal', 0xa9abaa);
  // ties to the main volume
  for (const x of [1.9, 7.5, 13.2]) caja(x, x + 0.2, 5.05, 5.3, 4.5, 5.1, 'metal', 0x9a9c9c);
  // orange fascia with the curved white start at the left and white tip at the right
  const y0 = CB + 0.12;
  cuad([1.95, CT, 0.02], [15.85, CT, 0.02], [15.45, y0, 0.02], [1.0, y0, 0.02], 'liso', NAR);
  cuad([1.0, y0, 0.02], [1.2, y0 + 0.42, 0.02], [1.95, CT, 0.02], [1.8, y0, 0.02], 'liso', NAR);
  cuad([0.08, y0, 0.02], [0.5, y0, 0.02], [0.95, CT - 0.08, 0.02], [0.6, CT - 0.2, 0.02], 'liso', 0xd9472b);
  pano('frente', 0.04, 16.06, CB, CB + 0.07, 0.025, 'liso', 0xbfc1c0);
  pano('der', 0.5, CZ1, y0, CT, 16.08, 'liso', NAR);
  pano('izq', 0.5, CZ1, y0, CT, 0.02, 'liso', NAR);
  aviso('frente', 2.3, 5.3, y0 + 0.08, CT - 0.08, 0.005, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  // soffit lamps
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
    const x = 1.0 + i * 2.6, z = 0.9 + j * 2.4, y = CB - 0.015;
    cuad([x, y, z], [x + 0.6, y, z], [x + 0.6, y, z + 0.4], [x, y, z + 0.4], 'liso', 0xfafaf2);
  }
  // vent pipes above the canopy
  for (let i = 0; i < 3; i++) {
    caja(12.6 + i * 0.16, 12.67 + i * 0.16, CT, 6.35, 3.2, 3.27, 'metal', 0xc6c8c8);
    caja(12.57 + i * 0.16, 12.7 + i * 0.16, 6.35, 6.43, 3.17, 3.3, 'metal', 0x8c8e8e);
  }

  // ---------- columns, islands and pumps ----------
  const cols = [1.75, 7.45, 13.15];
  for (let i = 0; i < 3; i++) {
    const x = cols[i];
    caja(x - 0.75, x + 1.35, 0.08, 0.26, 1.2, 3.2, 'concreto', 0xd79a22);
    caja(x, x + 0.55, 0.2, CB + 0.02, 1.8, 2.6, 'liso', AMA);
    // flared head and slanted foot
    cuad([x, 3.4, 1.79], [x + 0.55, 3.4, 1.79], [x + 0.55, CB, 1.79], [x - 0.35, CB, 1.79], 'liso', AMA);
    cuad([x, 3.4, 1.8], [x - 0.35, CB, 1.8], [x - 0.35, CB, 2.6], [x, 3.4, 2.6], 'liso', 0xc98414);
    cuad([x, 3.4, 2.61], [x + 0.55, 3.4, 2.61], [x + 0.55, CB, 2.61], [x - 0.35, CB, 2.61], 'liso', AMA);
    cuad([x + 0.55, 0.26, 1.79], [x + 1.0, 0.26, 1.79], [x + 0.55, 1.5, 1.79], [x + 0.5, 1.5, 1.79], 'liso', AMA);
    // pump
    caja(x - 0.62, x + 0.02, 0.26, 2.0, 1.85, 2.5, 'metal', 0xb9bcbd);
    pano('frente', x - 0.57, x - 0.05, 1.4, 1.88, 1.83, 'vidrio', 0x20262b);
    pano('frente', x - 0.57, x - 0.05, 0.4, 0.95, 1.83, 'liso', NAR);
    pano('fondo', x - 0.57, x - 0.05, 1.4, 1.88, 2.52, 'vidrio', 0x20262b);
    for (let h = 0; h < 3; h++) caja(x - 0.54 + h * 0.18, x - 0.48 + h * 0.18, 0.7, 1.35, 1.77, 1.86, 'liso', 0x1b1b1b);
    // hanging brand pennant and round badge
    const c = i === 0 ? 0x5a3524 : AZUL;
    cuad([x - 1.0, 4.35, 1.74], [x + 0.1, 4.35, 1.74], [x - 0.05, 3.8, 1.74], [x - 0.7, 3.8, 1.74], 'liso', c);
    caja(x - 1.0, x + 0.1, 4.33, CB, 1.74, 1.8, 'liso', c);
    aviso('frente', x - 0.68, x - 0.08, 3.95, 4.25, 1.72, i === 0 ? 'Max Pro' : 'Dito', {fondo: c, tinta: 0xffffff});
    caja(x + 0.5, x + 1.0, 3.85, 4.35, 1.95, 2.05, 'liso', 0x2c2450);
    aviso('frente', x + 0.55, x + 0.95, 3.95, 4.25, 1.93, 'P', {fondo: 0x2c2450, tinta: 0xffffff});
  }

  // purple banner hanging from the canopy edge
  caja(11.7, 15.7, 3.85, CB + 0.02, 0.08, 0.12, 'liso', 0x8f86c4);
  aviso('frente', 11.75, 14.25, 4.25, 4.6, 0.06, 'TANQUEA, AHORRA Y PUNTO', {fondo: 0x8f86c4, tinta: 0x2b2160});
  aviso('frente', 11.75, 14.0, 3.9, 4.22, 0.06, 'Acumula y redime AQUÍ', {fondo: 0x8f86c4, tinta: 0x2b2160});
  aviso('frente', 14.3, 15.68, 3.88, 4.62, 0.06, 'Puntos', {fondo: 0x35256f, tinta: 0xffffff});
}
