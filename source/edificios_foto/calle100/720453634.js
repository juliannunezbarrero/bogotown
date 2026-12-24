export const medidas = { ancho: 13.5, fondo: 29.8, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e5e0, W2 = 0xd6d5cf, GR = 0xb4b4b0, RED = 0xc3262b, YEL = 0xf0b92e;
  const DK = 0x2b2f33, MET = 0x54585c, GL = 0x50606a, FR = 0xe9e8e3, ORG = 0xe07a2c, NAVY = 0x27305c;
  const H = 6.5;

  // ---------- massing ----------
  caja(0.3, 4.6, 0, H, 1.0, 28.4, 'liso', W);
  caja(4.6, 13.5, 0, 4.2, 0.2, 29.7, 'liso', W);
  caja(4.6, 8.8, 4.2, H, 1.2, 29.7, 'liso', W);
  caja(8.8, 13.5, 4.2, 6.4, 0.2, 29.7, 'liso', W);
  caja(1.0, 4.6, 0, H, 28.4, 29.7, 'liso', W);

  // roof surfaces, parapets and copings
  techo(0.5, 13.3, 1.4, 28.2, H + 0.02, 'concreto', 0x9c9a94);
  caja(0.3, 8.8, H, 6.75, 1.0, 1.2, 'liso', W2);
  caja(8.8, 13.5, 6.4, 6.75, 0.05, 0.4, 'liso', W2);
  caja(8.7, 8.95, 6.4, 6.75, 0.05, 1.2, 'liso', W2);
  caja(13.3, 13.5, 6.4, 6.8, 0.4, 29.7, 'liso', W2);
  caja(1.0, 13.3, H, 6.8, 29.5, 29.7, 'liso', W2);
  caja(0.3, 0.55, H, 6.7, 1.2, 28.4, 'liso', W2);
  caja(4.6, 8.8, 4.2, 4.32, 0.1, 1.2, 'concreto', GR);
  // low fibre-cement roofs behind the billboard
  for (let i = 0; i < 3; i++) {
    const z0 = 6 + i * 7.4, z1 = z0 + 6.4, zm = z0 + 3.2;
    inclinado(4, 12.6, H, z0, 7.3, zm, 'concreto', 0xa7a39a);
    inclinado(4, 12.6, 7.3, zm, H, z1, 'concreto', 0x99958c);
    cuad([4, H, z0], [4, H, z1], [4, 7.3, zm], [4, 7.3, zm], 'liso', W2);
    cuad([12.6, H, z0], [12.6, H, z1], [12.6, 7.3, zm], [12.6, 7.3, zm], 'liso', W2);
  }
  caja(9.6, 11.4, H, 7.9, 3, 5, 'liso', W2);

  // ---------- left side, upper windows ----------
  const sideWin = [[2.4, 6.4, 4], [10.9, 13.2, 2], [15.8, 21.0, 5], [21.8, 24.4, 3], [25.2, 27.8, 3]];
  for (const [a, b, n] of sideWin) {
    ventana('izq', a, b, 4.75, 6.15, 0.3, {vidrio: GL, marco: FR, nx: n, ny: 1});
    caja(0.18, 0.3, 4.62, 4.72, a - 0.1, b + 0.1, 'concreto', GR);
  }
  ventana('izq', 7.8, 9.0, 5.3, 6.1, 0.3, {vidrio: GL, marco: FR, nx: 2});

  // ---------- left side, ground floor ----------
  // blue poster beside the corner
  pano('izq', 2.0, 3.9, 0.7, 2.9, 0.28, 'liso', 0x2f86a8);
  pano('izq', 2.2, 3.7, 1.8, 2.7, 0.265, 'liso', 0xbfdde2);
  // graffiti strokes
  const strokeL = (z, y, dz, dy) => cuad([0.28, y, z], [0.28, y, z + 0.08], [0.28, y + dy, z + dz + 0.08], [0.28, y + dy, z + dz], 'liso', 0x77777a);
  for (let i = 0; i < 6; i++) strokeL(4.3 + i * 0.28, 1.4 + (i % 2) * 0.15, i % 2 ? 0.3 : -0.2, 0.55);
  // white roller shutter
  const shutter = (a, b, top) => {
    pano('izq', a, b, 0.05, top, 0.28, 'metal', 0xd3d4d2);
    for (let y = 0.3; y < top - 0.1; y += 0.3) caja(0.255, 0.3, y, y + 0.035, a, b, 'metal', 0xaeb0b0);
    caja(0.2, 0.3, 0, top + 0.1, a - 0.1, a, 'metal', 0x9a9c9c);
    caja(0.2, 0.3, 0, top + 0.1, b, b + 0.1, 'metal', 0x9a9c9c);
  };
  shutter(6.8, 9.6, 2.9);
  shutter(10.0, 12.8, 2.9);
  aviso('izq', 7.2, 12.4, 2.4, 2.95, 0.22, 'COMPAÑIA', {fondo: 0xeeeeea, tinta: 0x2c4c86});
  // teal shopfront and glazed entrance with posters
  ventana('izq', 13.4, 15.6, 0.3, 2.95, 0.3, {vidrio: 0x3f7684, marco: 0xdededa, nx: 2, ny: 1});
  ventana('izq', 16.2, 20.2, 0.1, 2.95, 0.3, {vidrio: 0x3c5d60, marco: 0xdededa, nx: 4, ny: 1});
  pano('izq', 16.5, 17.2, 1.0, 2.2, 0.21, 'liso', 0x46a89d);
  pano('izq', 18.5, 19.1, 1.0, 2.2, 0.21, 'liso', 0xe8e4d2);
  // bakery: dark glass divided by white piers
  for (let i = 0; i < 4; i++) {
    const a = 21.2 + i * 1.75;
    ventana('izq', a, a + 1.55, i === 2 ? 0.05 : 0.45, 3.0, 0.3, {vidrio: 0x23292d, marco: 0xe3e1db, nx: 2, ny: i === 2 ? 1 : 2});
  }
  caja(0.24, 0.3, 0, 0.35, 1.0, 28.4, 'concreto', 0x9b9a96);

  // ---------- sign bands ----------
  // striped band along the side
  caja(0.1, 0.3, 3.35, 4.25, 0.8, 20.6, 'liso', RED);
  for (let z = 1.0; z < 19.9; z += 0.9)
    cuad([0.085, 3.36, z], [0.085, 3.36, z + 0.42], [0.085, 4.24, z + 0.84], [0.085, 4.24, z + 0.42], 'liso', YEL);
  aviso('izq', 9.2, 12.6, 3.35, 4.25, 0.06, 'Paisa', {fondo: RED, tinta: 0xffd23a});
  aviso('izq', 18.8, 20.5, 3.3, 4.3, 0.06, '24', {fondo: 0xf3c02f, tinta: 0xb91f26});
  caja(0.06, 0.1, 3.3, 4.3, 18.8, 20.5, 'liso', YEL);
  // red bakery sign
  caja(0.08, 0.3, 3.25, 4.25, 20.8, 28.3, 'liso', 0xb8232a);
  aviso('izq', 22.6, 26.4, 3.32, 4.18, 0.06, 'PanPaYa!', {fondo: 0xb8232a, tinta: 0xffffff});
  pano('izq', 20.9, 21.9, 3.35, 4.15, 0.06, 'liso', ORG);
  pano('izq', 27.4, 28.2, 3.35, 4.15, 0.06, 'liso', ORG);
  // striped band turning the corner onto the front
  caja(0.1, 4.6, 3.35, 4.25, 0.8, 1.0, 'liso', RED);
  for (let x = 0.15; x < 3.8; x += 0.9)
    cuad([x, 3.36, 0.785], [x + 0.42, 3.36, 0.785], [x + 0.8, 4.24, 0.785], [x + 0.38, 4.24, 0.785], 'liso', YEL);
  aviso('frente', 1.5, 3.1, 3.38, 4.22, 0.76, 'Paisa', {fondo: RED, tinta: 0xffd23a});

  // ---------- front, ground floor ----------
  // corner shop
  ventana('frente', 1.5, 4.4, 0.08, 3.05, 1.0, {vidrio: 0x32383c, marco: 0xb9bbb9, nx: 3, ny: 1});
  pano('frente', 2.6, 3.35, 0.4, 1.6, 0.91, 'liso', 0xc93b48);
  pano('frente', 2.6, 3.35, 1.7, 2.8, 0.91, 'liso', 0xe6d8cf);
  pano('frente', 3.55, 4.25, 0.5, 2.7, 0.91, 'liso', 0xd2606a);
  // white shutter wall with graffiti
  pano('frente', 5.0, 8.4, 0.1, 3.1, 0.18, 'liso', 0xdcdad3);
  caja(4.9, 8.5, 3.1, 3.2, 0.1, 0.2, 'metal', GR);
  const strokeF = (x0, y0, x1, y1) => cuad([x0, y0, 0.165], [x0 + 0.08, y0, 0.165], [x1 + 0.08, y1, 0.165], [x1, y1, 0.165], 'liso', 0x8a6a62);
  for (let i = 0; i < 5; i++) {
    const x = 5.3 + i * 0.58;
    strokeF(x, 0.8, x + 0.12, 2.3);
    strokeF(x + 0.12, 2.3, x + 0.42, 1.7);
    strokeF(x + 0.42, 1.7, x + 0.2, 1.0);
  }
  // bakery shop on the right, dark opening and door
  ventana('frente', 9.0, 11.4, 0.08, 2.75, 0.2, {vidrio: 0x2a2825, marco: 0x6b5a48, nx: 3, ny: 1});
  ventana('frente', 11.6, 13.2, 0.5, 2.75, 0.2, {vidrio: 0x3a3630, marco: 0x6b5a48, nx: 2, ny: 1});
  pano('frente', 11.75, 12.35, 0.7, 1.6, 0.11, 'liso', 0xd99a3a);
  caja(8.8, 13.4, 3.25, 4.1, 0.02, 0.2, 'liso', 0x39302b);
  aviso('frente', 8.9, 11.6, 3.3, 4.05, 0.0, 'PANOCHAS', {fondo: 0xd9682a, tinta: 0xfff0c0});
  pano('frente', 11.8, 13.3, 3.35, 4.0, 0.0, 'liso', 0xe8b23c);
  // striped canvas awning
  for (let i = 0; i < 16; i++) {
    const x = 8.8 + i * 0.285, c = i % 2 ? 0x3a3a3a : 0xe9e6dc;
    inclinado(x, x + 0.285, 2.65, -0.9, 3.25, 0.2, 'liso', c);
    pano('frente', x, x + 0.285, 2.42, 2.65, -0.9, 'liso', c);
  }
  caja(8.8, 8.84, 2.62, 2.66, -0.9, 0.2, 'metal', MET);
  caja(13.32, 13.36, 2.62, 2.66, -0.9, 0.2, 'metal', MET);

  // ---------- front, upper floor ----------
  ventana('frente', 0.9, 4.1, 4.75, 6.15, 1.0, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  ventana('frente', 5.2, 8.2, 4.75, 6.15, 1.2, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  ventana('frente', 10.2, 12.6, 4.65, 6.0, 0.2, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  caja(0.8, 4.2, 4.62, 4.72, 0.88, 1.0, 'concreto', GR);
  caja(5.1, 8.3, 4.62, 4.72, 1.08, 1.2, 'concreto', GR);
  caja(10.1, 12.7, 4.5, 4.62, 0.08, 0.2, 'concreto', GR);

  // ---------- billboard over the left side ----------
  const B0 = 6.4, B1 = 11.0, P = 0.33;
  caja(0.35, 0.5, B0, B1, 1.1, 28.3, 'liso', 0xe4e5e3);
  // text half (far end)
  pano('izq', 14.6, 28.2, B0 + 0.1, B1 - 0.1, P, 'liso', 0xdedccb);
  pano('izq', 14.6, 25.6, 6.55, 8.7, P - 0.02, 'liso', 0x3c7268);
  aviso('izq', 18.2, 28.0, 9.65, 10.8, P - 0.03, 'Apartamentos', {fondo: 0xdedccb, tinta: 0xdf6d22});
  aviso('izq', 17.6, 23.6, 8.85, 9.6, P - 0.03, 'Con Acabados', {fondo: 0xdedccb, tinta: 0x3f6a4a});
  aviso('izq', 18.4, 25.2, 8.05, 8.6, P - 0.04, 'Ubicación privilegiada', {fondo: 0x3c7268, tinta: 0xffffff});
  pano('izq', 21.6, 25.2, 6.7, 7.9, P - 0.04, 'liso', 0xb8653a);
  for (let i = 0; i < 3; i++) pano('izq', 17.6, 21.0, 6.8 + i * 0.4, 6.98 + i * 0.4, P - 0.04, 'liso', 0xd9e2d6);
  // builder mascot
  pano('izq', 26.2, 27.5, 6.55, 7.6, P - 0.03, 'liso', 0x34548a);
  pano('izq', 26.2, 27.5, 7.6, 8.2, P - 0.03, 'liso', ORG);
  pano('izq', 26.5, 27.2, 8.2, 8.8, P - 0.03, 'liso', 0xd9a27c);
  pano('izq', 26.35, 27.35, 8.8, 9.15, P - 0.03, 'liso', 0xf0a92c);
  // small house logos
  for (let i = 0; i < 2; i++) {
    const z = 14.9 + i * 1.5;
    cuad([P - 0.03, 9.7, z], [P - 0.03, 9.7, z + 1.2], [P - 0.03, 10.5, z + 0.7], [P - 0.03, 10.5, z + 0.5], 'liso', i ? 0x6d8f3c : ORG);
  }
  // family photograph (near end)
  pano('izq', 1.2, 14.6, B0 + 0.1, B1 - 0.1, P, 'liso', 0xa9aaa2);
  pano('izq', 1.2, 4.6, 7.2, B1 - 0.1, P - 0.015, 'liso', 0x9a7c66);
  rejilla(1.4, 4.4, 7.4, 10.7, 4, 5, (a, b, c, d) => pano('izq', a, b, c, d, P - 0.025, 'liso', 0xc6b39c), {margenX: 0.12, margenY: 0.12});
  pano('izq', 1.2, 14.6, 6.5, 7.15, P - 0.02, 'liso', 0x7a6a5b);
  const person = (z, y, shirt, s) => {
    const p = P - 0.03;
    cuad([p, 6.6, z - 0.9 * s], [p, 6.6, z + 0.9 * s], [p, 7.2, z + 0.5 * s], [p, 7.2, z - 0.5 * s], 'liso', 0x4b5f7c);
    cuad([p, 7.2, z - 0.5 * s], [p, 7.2, z + 0.5 * s], [p, y, z + 0.6 * s], [p, y, z - 0.6 * s], 'liso', shirt);
    pano('izq', z - 0.28 * s, z + 0.28 * s, y, y + 0.7 * s, p - 0.005, 'liso', 0xb98566);
    pano('izq', z - 0.32 * s, z + 0.32 * s, y + 0.5 * s, y + 0.8 * s, p - 0.01, 'liso', 0x3d2c24);
  };
  person(12.6, 8.7, 0xe4e2da, 1);
  person(10.4, 8.0, 0xc98f86, 0.8);
  person(8.5, 8.0, 0xd8d3c4, 0.8);
  person(6.2, 8.8, 0x5d7686, 1);
  // raised arms forming a roof
  const q = P - 0.035;
  cuad([q, 8.6, 12.2], [q, 8.9, 12.2], [q, 10.6, 9.4], [q, 10.3, 9.4], 'liso', 0xc29274);
  cuad([q, 8.7, 6.6], [q, 9.0, 6.6], [q, 10.6, 9.4], [q, 10.3, 9.4], 'liso', 0xc29274);

  // steel lattice behind the billboard
  for (let i = 0; i <= 9; i++) {
    const z = 1.3 + i * 2.95;
    caja(0.5, 0.6, H, B1, z, z + 0.1, 'metal', MET);
    cuad([0.55, 10.2, z], [0.55, 10.35, z], [2.5, H + 0.12, z], [2.5, H, z], 'metal', MET);
  }
  for (let k = 0; k < 4; k++) caja(0.5, 0.58, 7.1 + k * 1.2, 7.18 + k * 1.2, 1.3, 27.95, 'metal', MET);

  // ---------- flagpoles ----------
  const flag = (x, z, y, c) => {
    cuad([x, y, z], [x, y - 1.3, z], [x + 0.35, y - 1.5, z + 0.18], [x + 0.45, y - 0.35, z + 0.2], 'liso', c);
    cuad([x, y - 0.45, z - 0.01], [x, y - 0.85, z - 0.01], [x + 0.4, y - 1.1, z + 0.17], [x + 0.42, y - 0.7, z + 0.17], 'liso', c === NAVY ? ORG : NAVY);
  };
  const poles = [[0.5, 0.92, 13.6], [2.5, 0.92, 13.1], [4.45, 0.92, 12.5], [6.6, 1.12, 12.2], [8.5, 1.12, 11.8]];
  poles.forEach(([x, z, top], i) => {
    caja(x, x + 0.08, 4.25, top, z, z + 0.08, 'metal', 0x44474b);
    flag(x + 0.06, z + 0.04, top - 0.1, i % 2 ? ORG : NAVY);
  });
  for (let i = 0; i < 5; i++) {
    const z = 5.6 + i * 5.5;
    caja(0.5, 0.57, 9.5, 12.7, z, z + 0.07, 'metal', 0x44474b);
    flag(0.55, z + 0.03, 12.6, i % 2 ? NAVY : ORG);
  }

  // ---------- back ----------
  for (let i = 0; i < 4; i++) {
    const a = 1.9 + i * 2.95;
    ventana('fondo', a, a + 1.7, 4.6, 5.9, 29.7, {vidrio: GL, marco: FR, nx: 2});
    if (i !== 1) ventana('fondo', a, a + 1.7, 1.3, 2.6, 29.7, {vidrio: GL, marco: FR, nx: 2});
  }
  pano('fondo', 5.0, 6.1, 0.02, 2.3, 29.72, 'metal', 0x73777a);
}
