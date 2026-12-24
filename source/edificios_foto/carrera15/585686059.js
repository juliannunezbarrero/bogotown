export const medidas = { ancho: 16.4, fondo: 34.2, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e4, CONC = 0xa39a86, PIEDRA = 0x6b5543, OSC = 0x35312f;
  const VID = 0x1b2024, MARCO = 0xd9dad8, NEGRO = 0x24262a, ROSA = 0xb52a78;
  const GRIS = 0x8f9499, CUB = 0xc3c7ca, JUNTA = 0xc9cac8;

  // ---------- MASSING ----------
  // recessed ground floor
  caja(1.3, 12.55, 0, 2.8, 1.3, 33.95, 'liso', 0x8a7a68);
  caja(12.55, 16.1, 0, 2.8, 2.35, 33.95, 'liso', 0xcfc8bc);
  // projecting white band
  caja(0.1, 12.55, 2.8, 4.2, 0.12, 33.98, 'liso', BLANCO);
  caja(12.55, 16.1, 2.8, 4.2, 2.35, 33.98, 'liso', BLANCO);
  // second storey, concrete
  caja(0.35, 12.55, 4.2, 7.05, 0.35, 33.95, 'concreto', CONC);
  caja(12.55, 16.1, 4.2, 6.3, 2.4, 33.95, 'concreto', CONC);
  // soffits of the overhang
  cuad([0.1, 2.8, 0.12], [12.55, 2.8, 0.12], [12.55, 2.8, 1.3], [0.1, 2.8, 1.3], 'liso', 0x77706a);
  cuad([0.1, 2.8, 1.3], [1.3, 2.8, 1.3], [1.3, 2.8, 33.98], [0.1, 2.8, 33.98], 'liso', 0x77706a);
  // white upper hall
  caja(0.5, 16.05, 6.3, 10.6, 2.5, 33.9, 'liso', BLANCO);

  // ---------- VAULTED ROOF ----------
  const X0 = 0.38, X1 = 16.1, C = (X0 + X1) / 2, H = (X1 - X0) / 2, N = 18;
  const arco = (x) => 10.62 + 1.85 * (1 - Math.pow((x - C) / H, 2));
  const ZF = 2.24, ZB = 33.96;
  for (let i = 0; i < N; i++) {
    const a = X0 + (X1 - X0) * i / N, b = X0 + (X1 - X0) * (i + 1) / N;
    const ya = arco(a), yb = arco(b);
    cuad([a, ya, ZF], [b, yb, ZF], [b, yb, ZB], [a, ya, ZB], 'metal', CUB);
    // gables
    cuad([a, 10.55, 2.5], [b, 10.55, 2.5], [b, yb, 2.5], [a, ya, 2.5], 'liso', BLANCO);
    cuad([a, 10.55, 33.9], [b, 10.55, 33.9], [b, yb, 33.9], [a, ya, 33.9], 'liso', BLANCO);
    // curved steel rim, front and back
    cuad([a, ya - 0.2, ZF], [b, yb - 0.2, ZF], [b, yb, ZF], [a, ya, ZF], 'metal', GRIS);
    cuad([a, ya - 0.2, ZF], [b, yb - 0.2, ZF], [b, yb - 0.2, 2.5], [a, ya - 0.2, 2.5], 'metal', GRIS);
    cuad([a, ya - 0.2, ZB], [b, yb - 0.2, ZB], [b, yb, ZB], [a, ya, ZB], 'metal', GRIS);
    // roof ribs at the trusses
    for (let k = 1; k < 8; k++) {
      const z = ZF + (ZB - ZF) * k / 8;
      cuad([a, ya + 0.03, z - 0.07], [b, yb + 0.03, z - 0.07], [b, yb + 0.03, z + 0.07], [a, ya + 0.03, z + 0.07], 'metal', 0xa9aeb2);
    }
  }
  // eaves: grey length near the street, white further back
  caja(0.36, 0.56, 10.0, 10.66, 2.3, 10.5, 'metal', GRIS);
  caja(0.36, 0.56, 10.15, 10.66, 10.5, 33.95, 'liso', 0xf0f0ee);
  caja(16.0, 16.12, 10.4, 10.66, 2.3, 33.95, 'metal', GRIS);
  // panel joints on the gable
  for (let i = 1; i < 8; i++) {
    const x = 0.5 + 15.55 * i / 8;
    pano('frente', x - 0.02, x + 0.02, 7.05, arco(x) - 0.1, 2.48, 'liso', JUNTA);
  }
  // hall side wall: ledge and pilasters
  caja(0.38, 0.52, 9.1, 9.2, 2.5, 33.9, 'liso', JUNTA);
  for (let k = 0; k <= 6; k++) {
    const z = 2.55 + k * 5.18;
    caja(0.42, 0.52, 7.05, 10.2, z, z + 0.2, 'liso', 0xd6d7d5);
  }

  // ---------- MAIN FACADE, SECOND STOREY ----------
  const P = 0.35, W0 = 4.25, W1 = 5.85;
  const grandes = [[0.42, 2.3], [2.78, 4.8], [5.28, 6.15], [6.6, 7.52], [7.98, 10.15], [10.63, 12.5]];
  for (const g of grandes) ventana('frente', g[0], g[1], W0, W1, P, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04});
  const angostas = [[2.32, 2.76], [4.82, 5.26], [7.54, 7.96], [10.17, 10.61]];
  for (const g of angostas) ventana('frente', g[0], g[1], W0, W1, P, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08});
  caja(6.2, 6.55, 4.2, 4.75, 0.24, 0.36, 'liso', 0xd2d2ce);
  // white sill and parapet coping
  caja(0.3, 12.55, 4.2, 4.27, 0.2, 0.36, 'metal', 0xb9bab8);
  caja(0.32, 12.55, 6.98, 7.08, 0.3, 0.6, 'concreto', 0x8c8474);
  // vertical joints of the concrete parapet
  for (let i = 1; i < 12; i++) {
    const x = 0.35 + i * 1.017;
    pano('frente', x - 0.012, x + 0.012, 5.95, 6.98, 0.335, 'concreto', 0x8a816e);
  }
  // joints of the white band
  for (let i = 1; i < 8; i++) pano('frente', i * 1.46 - 0.01, i * 1.46 + 0.01, 2.85, 4.15, 0.108, 'liso', 0xd3d4d2);

  // right bay: no concrete parapet, black steel beam
  ventana('frente', 12.62, 13.05, W0, W1, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.08});
  ventana('frente', 13.07, 14.4, W0, W1, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 14.42, 15.65, W0, W1, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('frente', 15.67, 16.05, W0, W1, 2.4, {vidrio: VID, marco: MARCO, grosor: 0.08});
  caja(12.55, 16.1, 6.2, 6.5, 2.25, 2.55, 'metal', NEGRO);
  caja(15.95, 16.1, 6.5, 10.6, 2.3, 2.52, 'metal', 0x3a3f47);

  // dark sign band at the right
  pano('frente', 11.8, 12.55, 2.8, 4.2, 0.1, 'liso', OSC);
  pano('der', 0.12, 2.35, 2.8, 4.2, 12.56, 'liso', OSC);
  caja(12.55, 16.1, 2.8, 4.2, 2.24, 2.36, 'liso', OSC);

  // ---------- MAIN FACADE, GROUND FLOOR ----------
  const G = 1.3;
  caja(1.2, 12.55, 2.42, 2.8, 1.18, 1.32, 'liso', 0x5a4636);
  caja(1.2, 12.55, 0, 0.15, 1.18, 1.32, 'concreto', 0x5d554c);
  const pil = [[1.18, 1.7], [6.45, 6.9], [12.05, 12.55]];
  for (const q of pil) caja(q[0], q[1], 0, 2.8, 1.1, 1.5, 'concreto', PIEDRA);
  ventana('frente', 1.7, 6.45, 0.15, 2.42, G, {vidrio: 0x2c3431, marco: 0x4a4038, grosor: 0.06, nx: 3});
  ventana('frente', 6.9, 12.05, 0.15, 2.42, G, {vidrio: 0x23282a, marco: 0x4a4038, grosor: 0.06, nx: 3});
  aviso('frente', 2.9, 5.1, 1.75, 2.25, 1.2, 'ARRIENDA', {fondo: 0xe9e9e6, tinta: 0x222222});
  aviso('frente', 7.15, 9.3, 1.4, 1.75, 1.2, 'ARRIENDA', {fondo: 0xe9e9e6, tinta: 0x222222});
  aviso('frente', 9.8, 10.65, 1.55, 2.15, 1.2, 'SE ARRIENDA', {fondo: 0xf2f0ee, tinta: 0xc8202a});

  // pink shopfront and shuttered window
  ventana('frente', 12.65, 13.95, 0.08, 2.4, 2.35, {vidrio: 0x2b2c30, marco: ROSA, grosor: 0.1, saliente: 0.1});
  ventana('frente', 13.95, 16.02, 0.08, 2.4, 2.35, {vidrio: 0x33363a, marco: ROSA, grosor: 0.08, saliente: 0.08, nx: 2});
  for (let i = 0; i < 13; i++) {
    const y = 0.28 + i * 0.16;
    pano('frente', 14.05, 15.93, y, y + 0.025, 2.29, 'metal', 0xa7a9aa);
  }
  aviso('frente', 12.85, 13.7, 1.65, 2.1, 2.24, 'SE ARRIENDA', {fondo: 0xe8e8e8, tinta: 0x333333});

  // ---------- LEFT FACADE (side street) ----------
  const nb = 7, z0 = 0.5, paso = (33.75 - z0) / nb;
  caja(0.2, 0.36, 4.2, 4.27, 0.3, 33.9, 'metal', 0xb9bab8);
  caja(0.32, 0.6, 6.98, 7.08, 0.35, 33.9, 'concreto', 0x8c8474);
  caja(1.18, 1.32, 2.42, 2.8, 1.3, 33.9, 'liso', 0x5a4636);
  for (let k = 0; k < nb; k++) {
    const a = z0 + k * paso, b = a + paso;
    // second storey: large pane, narrow sash, large pane
    ventana('izq', a, a + 1.95, W0, W1, 0.35, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04});
    ventana('izq', a + 1.97, a + 2.4, W0, W1, 0.35, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.08});
    ventana('izq', a + 2.42, b - 0.4, W0, W1, 0.35, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04});
    for (let j = 1; j <= 3; j++) {
      const z = a + j * paso / 3 - 0.2;
      pano('izq', z - 0.012, z + 0.012, 5.95, 6.98, 0.335, 'concreto', 0x8a816e);
    }
    // ground floor
    const ga = Math.max(a, 1.5);
    caja(1.12, 1.5, 0, 2.8, b - 0.45, b, 'concreto', PIEDRA);
    if (k < 5) {
      ventana('izq', ga, b - 0.45, 0.15, 2.42, 1.3, {vidrio: 0x2a302f, marco: 0x4a4038, grosor: 0.06, nx: 3});
    } else {
      pano('izq', ga, b - 0.45, 0, 2.42, 1.28, 'liso', 0xd8d6d0);
      ventana('izq', ga + 0.9, ga + 3.0, 0, 2.3, 1.28, {vidrio: 0x3a3d40, marco: 0x6b6e70, grosor: 0.08, nx: 2});
    }
  }

  // ---------- RIGHT PARTY WALL ----------
  pano('der', 2.4, 33.95, 0, 6.3, 16.12, 'liso', 0xd3d1cb);
  for (let k = 1; k < 7; k++) {
    const z = 2.5 + k * 4.48;
    pano('der', z - 0.02, z + 0.02, 6.3, 10.4, 16.07, 'liso', JUNTA);
  }

  // ---------- BACK ----------
  pano('fondo', 0.35, 16.1, 4.2, 6.3, 33.97, 'liso', 0xd9d8d3);
  for (let i = 0; i < 5; i++) {
    const x = 1.2 + i * 3;
    ventana('fondo', x, x + 2.0, 4.6, 5.8, 33.98, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 6.8, 9.2, 0, 2.4, 33.95, {vidrio: 0x3a3d40, marco: 0x6b6e70, nx: 2});
}
