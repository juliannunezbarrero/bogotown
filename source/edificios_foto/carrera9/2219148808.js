export const medidas = { ancho: 14.1, fondo: 17.1, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd6d3c8, W2 = 0xc4c0b4, B = 0x8f9db0, B2 = 0x7d8b9f, B3 = 0xa3afbf;
  const K = 0x17191c, G = 0x3a444c, OLD = 0x8b8174, AL = 0xa9aaa6;

  // ---------- WHITE HOUSE: left projecting body ----------
  caja(0, 4.8, 0, 7.0, 0.9, 17.1, 'liso', W);
  caja(0, 4.8, 2.2, 7.0, 0, 0.9, 'liso', W);
  cuad([0, 2.2, 0], [4.8, 2.2, 0], [4.8, 2.2, 0.9], [0, 2.2, 0.9], 'liso', W2);
  caja(4.35, 4.8, 0, 2.2, 0, 0.9, 'liso', W);
  caja(0, 0.3, 0, 2.2, 0, 0.9, 'liso', W);
  // semi-basement garage gate
  pano('frente', 0.5, 4.2, 0.05, 1.95, 0.87, 'metal', 0x25211f);
  for (let i = 0; i <= 18; i++) {
    const x = 0.5 + i * 0.2;
    caja(x, x + 0.06, 0.05, 1.95, 0.8, 0.88, 'metal', 0x46403b);
  }
  caja(0.4, 4.3, 1.95, 2.08, 0.76, 0.9, 'liso', W2);
  // first floor window with projecting surround
  caja(0.5, 4.0, 2.4, 2.58, -0.3, 0, 'liso', W);
  caja(0.5, 4.0, 4.5, 4.68, -0.3, 0, 'liso', W);
  cuad([0.5, 2.4, -0.3], [4.0, 2.4, -0.3], [4.0, 2.4, 0], [0.5, 2.4, 0], 'liso', W2);
  cuad([0.5, 4.5, -0.3], [4.0, 4.5, -0.3], [4.0, 4.5, 0], [0.5, 4.5, 0], 'liso', W2);
  caja(0.5, 0.65, 2.58, 4.5, -0.3, 0, 'liso', W);
  caja(3.85, 4.0, 2.58, 4.5, -0.3, 0, 'liso', W);
  ventana('frente', 0.65, 3.85, 2.58, 4.5, -0.03, {vidrio: G, marco: AL, nx: 4, ny: 1});
  ventana('frente', 4.25, 4.55, 2.9, 4.4, 0, {vidrio: G, marco: AL});
  // slab line and upper floor strip window
  caja(0, 4.8, 4.88, 5.02, -0.08, 0, 'liso', W2);
  ventana('frente', 0.3, 4.4, 5.2, 6.65, 0, {vidrio: 0x59636a, marco: AL, nx: 5, ny: 1});
  caja(0.2, 4.5, 5.08, 5.2, -0.14, 0, 'liso', W);
  // parapet
  caja(0, 4.88, 6.9, 7.4, -0.12, 0.25, 'concreto', W2);
  caja(0, 0.2, 7.0, 7.4, 0.25, 6, 'concreto', W2);

  // ---------- WHITE HOUSE: recessed entrance bay ----------
  caja(4.8, 7.0, 0, 7.0, 3.0, 17.1, 'liso', W);
  caja(4.8, 7.0, 3.8, 7.0, 1.5, 3.0, 'liso', W);
  cuad([4.8, 3.8, 1.5], [7.0, 3.8, 1.5], [7.0, 3.8, 3.0], [4.8, 3.8, 3.0], 'liso', W2);
  for (let i = 0; i < 6; i++) {
    caja(4.8, 7.0, 0, 0.2 * (i + 1), 1.5 + i * 0.2, 3.0, 'ladrillo', 0x93604a);
  }
  pano('frente', 5.3, 6.3, 1.2, 3.35, 2.97, 'liso', 0x4b3527);
  caja(5.2, 5.3, 1.2, 3.45, 2.92, 3.0, 'liso', W2);
  caja(6.3, 6.4, 1.2, 3.45, 2.92, 3.0, 'liso', W2);
  caja(5.2, 6.4, 3.35, 3.45, 2.92, 3.0, 'liso', W2);
  // sloping white handrail
  cuad([4.9, 1.05, 1.52], [4.9, 1.13, 1.52], [4.9, 2.18, 2.7], [4.9, 2.1, 2.7], 'metal', 0xe8e8e4);
  for (let i = 0; i < 6; i++) {
    const z = 1.55 + i * 0.2;
    caja(4.88, 4.92, 0.2 * (i + 1), 1.1 + i * 0.18, z, z + 0.04, 'metal', 0xe8e8e4);
  }
  ventana('frente', 4.95, 6.85, 5.2, 6.65, 1.5, {vidrio: G, marco: 0x55585a, nx: 3, ny: 1});
  caja(4.88, 7.0, 6.9, 7.4, 1.42, 1.75, 'concreto', W2);

  // ---------- WHITE HOUSE: rear upper volume and old roof ----------
  caja(0.3, 6.6, 7.0, 8.1, 6.0, 17.0, 'concreto', 0xaaa79e);
  inclinado(0.3, 6.6, 8.12, 5.8, 8.8, 11.5, 'concreto', OLD);
  cuad([0.3, 8.8, 11.5], [6.6, 8.8, 11.5], [6.6, 8.12, 17.0], [0.3, 8.12, 17.0], 'concreto', OLD);
  cuad([0.3, 8.1, 5.8], [0.3, 8.8, 11.5], [0.3, 8.1, 17.0], [0.3, 8.1, 11.5], 'concreto', 0xaaa79e);
  cuad([6.6, 8.1, 5.8], [6.6, 8.8, 11.5], [6.6, 8.1, 17.0], [6.6, 8.1, 11.5], 'concreto', 0xaaa79e);
  ventana('frente', 1.2, 2.8, 7.25, 7.95, 6.0, {vidrio: G, marco: AL, nx: 2});
  ventana('frente', 4.2, 5.8, 7.25, 7.95, 6.0, {vidrio: G, marco: AL, nx: 2});
  techo(0.2, 4.8, 0.25, 6.0, 7.03, 'concreto', 0x85827a);
  techo(4.8, 7.0, 1.75, 6.0, 7.03, 'concreto', 0x85827a);

  // ---------- BLUE GARAGE: recessed left bay ----------
  caja(7.0, 9.3, 0, 7.3, 1.5, 17.1, 'liso', B);
  ventana('frente', 7.3, 9.1, 5.5, 7.0, 1.5, {vidrio: G, marco: 0x33383d, nx: 3, ny: 1});
  caja(7.0, 9.3, 5.28, 5.42, 1.42, 1.5, 'liso', B3);
  caja(7.0, 9.3, 7.2, 7.5, 1.42, 1.8, 'liso', B2);

  // ---------- BLUE GARAGE: projecting right bay with tall opening ----------
  caja(9.3, 14.1, 4.2, 7.5, 0, 3.6, 'liso', B);
  caja(9.3, 14.1, 0, 7.5, 3.6, 17.1, 'liso', B);
  caja(9.3, 9.95, 0, 4.2, 0, 3.6, 'liso', B);
  caja(13.45, 14.1, 0, 4.2, 0, 3.6, 'liso', B);
  cuad([9.95, 4.19, 0], [13.45, 4.19, 0], [13.45, 4.19, 3.6], [9.95, 4.19, 3.6], 'liso', 0x4a4f55);
  // battered piers flaring forward at the base
  const pier = (x0, x1, d) => {
    cuad([x0, 0, -d], [x1, 0, -d], [x1, 4.2, -0.02], [x0, 4.2, -0.02], 'liso', B3);
    cuad([x0, 0, -d], [x0, 0, 0], [x0, 4.2, 0], [x0, 4.2, -0.02], 'liso', B2);
    cuad([x1, 0, -d], [x1, 0, 0], [x1, 4.2, 0], [x1, 4.2, -0.02], 'liso', B2);
  };
  pier(9.3, 9.9, 0.7);
  pier(13.5, 14.1, 0.7);
  // dark back of the opening: glazed screen with black frames
  pano('frente', 9.95, 13.45, 0, 4.19, 3.57, 'liso', 0x24282c);
  ventana('frente', 10.1, 11.6, 0.1, 4.0, 3.55, {vidrio: 0x20272c, marco: K, nx: 2, ny: 3});
  // red and black shelving seen at the back
  for (let i = 0; i < 4; i++) {
    const y = 0.9 + i * 0.72;
    caja(11.8, 13.2, y, y + 0.06, 3.2, 3.57, 'liso', 0x8d7358);
    caja(11.95, 12.45, y + 0.06, y + 0.42, 3.25, 3.55, 'liso', i % 2 ? 0xb5b5b2 : 0x9c2926);
    caja(12.6, 13.05, y + 0.06, y + 0.36, 3.25, 3.55, 'liso', i % 2 ? 0x9c2926 : 0x2b2d30);
  }
  // black steel frame around the opening
  caja(9.95, 10.05, 0, 4.2, 0.02, 0.14, 'metal', K);
  caja(13.35, 13.45, 0, 4.2, 0.02, 0.14, 'metal', K);
  caja(9.95, 13.45, 4.06, 4.2, 0.02, 0.14, 'metal', K);
  // left glass leaf, swung open over the forecourt
  cuad([9.99, 0.08, -1.4], [9.99, 0.08, 0.05], [9.99, 4.06, 0.05], [9.99, 4.06, -1.4], 'vidrio', 0x263139);
  caja(9.95, 10.03, 0.03, 4.1, -1.45, -1.36, 'metal', K);
  caja(9.95, 10.03, 0.03, 4.1, -0.06, 0.03, 'metal', K);
  for (const y of [0.03, 1.3, 2.75, 4.0]) {
    caja(9.95, 10.03, y, y + 0.1, -1.4, 0, 'metal', K);
  }
  aviso('izq', -1.25, -0.15, 1.75, 2.25, 9.93, "Doug's Garage", {fondo: 0x263139, tinta: 0xcfd6da});
  // right leaf folded inwards
  cuad([13.4, 0.05, 0.1], [13.4, 0.05, 1.7], [13.4, 4.06, 1.7], [13.4, 4.06, 0.1], 'vidrio', 0x263139);
  caja(13.36, 13.45, 0, 4.1, 1.65, 1.75, 'metal', K);
  // meter box on the right pier
  caja(13.65, 13.95, 1.3, 1.95, -0.52, 0, 'metal', 0xc3c4c0);

  // sign fascia with raised border
  caja(9.3, 14.1, 4.2, 4.34, -0.12, 0, 'liso', B3);
  caja(9.3, 14.1, 5.24, 5.4, -0.16, 0, 'liso', B3);
  caja(9.3, 9.5, 4.34, 5.24, -0.12, 0, 'liso', B3);
  caja(13.9, 14.1, 4.34, 5.24, -0.12, 0, 'liso', B3);
  aviso('frente', 10.3, 13.1, 4.48, 5.12, -0.03, "Doug's Garage", {fondo: B, tinta: 0x15171a});

  // upper windows with white security bars
  ventana('frente', 9.7, 11.6, 5.55, 7.1, 0, {vidrio: G, marco: 0x4a4f54, nx: 2, ny: 1});
  ventana('frente', 11.8, 13.7, 5.55, 7.1, 0, {vidrio: G, marco: 0x4a4f54, nx: 2, ny: 1});
  baranda('frente', 9.7, 11.6, 5.5, -0.09, {alto: 1.6, color: 0xc9ccce, cada: 0.16});
  baranda('frente', 11.8, 13.7, 5.5, -0.09, {alto: 1.6, color: 0xc9ccce, cada: 0.16});
  caja(9.7, 13.7, 6.28, 6.32, -0.11, 0, 'metal', 0xc9ccce);
  // roof fascia
  caja(9.2, 14.1, 7.4, 7.85, -0.3, 0.3, 'liso', B2);
  cuad([9.3, 7.4, -0.3], [14.1, 7.4, -0.3], [14.1, 7.4, 0], [9.3, 7.4, 0], 'liso', B2);
  caja(9.3, 9.5, 7.5, 7.85, 0.3, 5.0, 'liso', B2);
  caja(13.9, 14.1, 7.5, 7.85, 0.3, 5.0, 'liso', B2);
  techo(9.5, 13.9, 0.3, 5.0, 7.53, 'concreto', 0x7f8284);
  techo(7.0, 9.3, 1.8, 17.1, 7.33, 'concreto', 0x7f8284);

  // rear raised volume with corrugated roof
  caja(10.2, 14.1, 7.5, 9.1, 5.0, 13.5, 'concreto', 0xb1b3b1);
  inclinado(10.05, 14.1, 9.14, 4.8, 9.45, 13.5, 'metal', 0x77726b);
  cuad([10.2, 9.1, 13.5], [14.1, 9.1, 13.5], [14.1, 9.45, 13.5], [10.2, 9.45, 13.5], 'concreto', 0xb1b3b1);
  cuad([10.2, 9.1, 5.0], [10.2, 9.1, 13.5], [10.2, 9.45, 13.5], [10.2, 9.14, 5.0], 'concreto', 0xb1b3b1);
  cuad([14.1, 9.1, 5.0], [14.1, 9.1, 13.5], [14.1, 9.45, 13.5], [14.1, 9.14, 5.0], 'concreto', 0xb1b3b1);
  for (let i = 0; i < 14; i++) {
    const x = 10.1 + i * 0.29;
    caja(x, x + 0.12, 9.05, 9.2, 4.8, 5.02, 'metal', 0x625c55);
  }
  ventana('izq', 6.5, 8.5, 7.9, 8.8, 10.2, {vidrio: G, marco: AL, nx: 3});

  // ---------- BACK FACADE (inferred) ----------
  for (const y of [2.7, 5.3]) {
    ventana('fondo', 0.8, 2.8, y, y + 1.3, 17.1, {vidrio: G, marco: AL, nx: 2});
    ventana('fondo', 4.2, 6.2, y, y + 1.3, 17.1, {vidrio: G, marco: AL, nx: 2});
    ventana('fondo', 7.8, 9.6, y, y + 1.3, 17.1, {vidrio: G, marco: AL, nx: 2});
    ventana('fondo', 11.2, 13.2, y, y + 1.3, 17.1, {vidrio: G, marco: AL, nx: 2});
  }
  pano('fondo', 3.0, 3.9, 0, 2.1, 17.1, 'metal', 0x5a5c5c);
  pano('fondo', 9.9, 10.8, 0, 2.1, 17.1, 'metal', 0x5a5c5c);
}
