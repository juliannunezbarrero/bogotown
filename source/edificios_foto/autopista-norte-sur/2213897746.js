export const medidas = { ancho: 9.3, fondo: 10.7, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc4a6, TEAL = 0x3f9c8e, BLANCO = 0xe6e4dc, REMATE = 0x6e6459;
  const GRIS = 0x8f8d87, OSCURO = 0x232426, VID = 0x57483f, VID2 = 0x8d9296, NEGRO = 0x141416;
  const TOP = 9.8, B = 2.8, ROOF = 9.2;
  const pisos = [[4.1, 5.7], [6.9, 8.5]];

  // ---------- Main volumes ----------
  caja(2.42, 9.0, 0, B, 0.95, 9.85, 'concreto', 0xb3aa96);        // ground floor, set back
  caja(2.6, 8.9, B, ROOF, 0.32, 9.7, 'liso', CREMA);              // upper core
  techo(2.65, 8.8, 0.5, 9.65, ROOF + 0.02, 'concreto', 0x85827b);

  // Front: projecting cream blocks and recessed teal bay
  caja(2.38, 5.5, B, TOP, 0.1, 0.4, 'liso', CREMA);
  caja(5.5, 7.0, B, TOP, 0.28, 0.5, 'liso', TEAL);
  caja(7.0, 9.0, B, TOP, 0.1, 0.4, 'liso', CREMA);
  caja(2.36, 5.52, TOP, TOP + 0.07, 0.06, 0.44, 'liso', REMATE);
  caja(5.52, 6.98, TOP, TOP + 0.07, 0.24, 0.52, 'liso', REMATE);
  caja(6.98, 9.0, TOP, TOP + 0.07, 0.06, 0.44, 'liso', REMATE);

  // Left side: vertical teal and cream stripes [z0, z1, colour, x, top]
  const franjas = [
    [0.4, 2.0, TEAL, 2.36, TOP],
    [2.0, 3.3, CREMA, 2.4, TOP - 0.1],
    [3.3, 5.6, TEAL, 2.38, TOP],
    [5.6, 8.8, CREMA, 2.4, 9.5],
    [8.8, 9.85, TEAL, 2.36, TOP]
  ];
  for (const [z0, z1, c, x, t] of franjas) {
    caja(x, 2.65, B, t, z0, z1, 'liso', c);
    caja(x - 0.03, 2.68, t, t + 0.06, z0, z1, 'liso', REMATE);
  }

  // Right party wall and back wall, with parapets
  caja(8.8, 9.0, B, TOP, 0.4, 9.85, 'liso', 0xc2b89d);
  caja(8.78, 9.0, TOP, TOP + 0.06, 0.44, 9.85, 'liso', REMATE);
  caja(2.65, 8.8, B, 9.6, 9.65, 9.85, 'liso', CREMA);
  caja(2.65, 8.78, 9.6, 9.66, 9.62, 9.87, 'liso', REMATE);

  // ---------- Upper windows ----------
  for (const [y0, y1] of pisos) {
    const yt = y1 - 0.42;
    // Front left: large pane plus narrow sash with transom
    ventana('frente', 2.46, 3.62, y0, y1, 0.09, {vidrio: VID, marco: BLANCO, grosor: 0.05});
    ventana('frente', 3.62, 4.12, y0, yt, 0.09, {vidrio: VID, marco: BLANCO, grosor: 0.05});
    ventana('frente', 3.62, 4.12, yt, y1, 0.09, {vidrio: VID, marco: BLANCO, grosor: 0.05});
    caja(2.4, 4.2, y0 - 0.08, y0, 0.0, 0.12, 'liso', BLANCO);
    // Teal bay: narrow sash on the left, large pane on the right
    const v = y0 > 6 ? VID2 : VID;
    ventana('frente', 5.53, 5.95, y0, yt, 0.27, {vidrio: v, marco: BLANCO, grosor: 0.05});
    ventana('frente', 5.53, 5.95, yt, y1, 0.27, {vidrio: v, marco: BLANCO, grosor: 0.05});
    ventana('frente', 5.95, 6.97, y0, y1, 0.27, {vidrio: v, marco: BLANCO, grosor: 0.05});
    caja(5.5, 7.0, y0 - 0.08, y0, 0.16, 0.3, 'liso', BLANCO);
    // Left side: wide window across the teal and cream stripes
    caja(2.35, 2.5, y0 - 0.03, y1 + 0.03, 2.57, 5.43, 'liso', BLANCO);
    ventana('izq', 2.6, 4.75, y0, y1, 2.34, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 2});
    ventana('izq', 4.75, 5.4, y0, yt, 2.34, {vidrio: VID2, marco: BLANCO, grosor: 0.05, saliente: 0.04});
    ventana('izq', 4.75, 5.4, yt, y1, 2.34, {vidrio: VID2, marco: BLANCO, grosor: 0.05, saliente: 0.04});
    caja(2.3, 2.45, y0 - 0.09, y0 - 0.02, 2.55, 5.45, 'liso', BLANCO);
    // Left side: small window near the back
    ventana('izq', 7.75, 8.6, y0, y1, 2.39, {vidrio: 0x4a4d50, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 2});
    caja(2.33, 2.45, y0 - 0.07, y0, 7.7, 8.65, 'liso', BLANCO);
    // Back (inferred)
    ventana('fondo', 3.4, 5.0, y0, y1, 9.86, {vidrio: VID2, marco: BLANCO, nx: 2});
    ventana('fondo', 6.5, 8.1, y0, y1, 9.86, {vidrio: VID2, marco: BLANCO, nx: 2});
  }
  ventana('fondo', 3.4, 4.6, 1.1, 2.2, 9.86, {vidrio: 0x4a4d50, marco: BLANCO, nx: 2});
  pano('fondo', 6.6, 7.6, 0, 2.2, 9.87, 'metal', 0x6b6d6e);

  // ---------- Ground floor shopfront ----------
  caja(2.42, 9.0, B - 0.06, B + 0.01, 0.12, 0.95, 'liso', 0x4b4a47);   // soffit
  // Corner: light roller shutter
  caja(2.4, 2.52, 0, B - 0.05, 0.14, 0.95, 'metal', 0xc4c3bc);
  for (let i = 0; i < 16; i++) {
    const y = 0.1 + i * 0.165;
    caja(2.37, 2.4, y, y + 0.07, 0.16, 0.95, 'metal', 0xaaa9a3);
  }
  caja(2.4, 2.58, 0, B - 0.05, 0.12, 0.26, 'liso', 0x3a3a3a);
  caja(8.82, 9.0, 0, B - 0.05, 0.14, 0.95, 'liso', 0x4c4a47);
  pano('frente', 2.52, 8.82, 0, B - 0.06, 0.93, 'liso', OSCURO);
  caja(2.52, 8.82, 2.35, B - 0.06, 0.8, 0.94, 'liso', 0x33322f);
  caja(2.52, 3.1, 0, 2.35, 0.84, 0.94, 'liso', 0x57544e);
  // Glazed display, entrance and right bay
  ventana('frente', 3.15, 4.45, 0.12, 2.3, 0.91, {vidrio: 0x2f3739, marco: 0x8b8d8e, grosor: 0.06, nx: 2});
  ventana('frente', 4.75, 5.75, 0.03, 2.3, 0.91, {vidrio: 0x1d2224, marco: 0x55585a, grosor: 0.06});
  ventana('frente', 5.75, 6.85, 0.03, 2.3, 0.91, {vidrio: 0x1d2224, marco: 0x55585a, grosor: 0.06});
  ventana('frente', 7.2, 8.75, 0.12, 2.3, 0.91, {vidrio: 0x2f3739, marco: 0x8b8d8e, grosor: 0.06, nx: 2});
  caja(4.48, 4.72, 0, 2.35, 0.78, 0.94, 'liso', 0x3d3b38);
  caja(6.9, 7.15, 0, 2.35, 0.78, 0.94, 'liso', 0x8d8574);
  caja(2.52, 8.82, 0, 0.08, 0.7, 0.95, 'concreto', 0x7d7a74);

  // ---------- "Mir Motos" sign ----------
  caja(3.1, 7.5, 2.82, 3.88, -0.04, 0.29, 'liso', NEGRO);
  aviso('frente', 4.35, 7.05, 3.12, 3.8, -0.06, 'Mir Motos', {fondo: 0x141416, tinta: 0xf2f2f2});
  aviso('frente', 5.5, 7.4, 2.88, 3.08, -0.06, 'MIRMOTOS134@HOTMAIL.COM', {fondo: 0x141416, tinta: 0xe8e8e8});
  // Bulldog emblem, simplified
  const q = (a0, a1, y0, y1, c, d) => pano('frente', a0, a1, y0, y1, -0.06 - d, 'liso', c);
  const L = 0xe4e4e2;
  q(3.52, 4.0, 3.2, 3.6, L, 0);            // head
  q(3.44, 3.58, 3.5, 3.7, L, 0.004);       // ears
  q(3.94, 4.08, 3.5, 3.7, L, 0.004);
  q(3.46, 3.7, 2.98, 3.26, L, 0.008);      // jowls
  q(3.82, 4.06, 2.98, 3.26, L, 0.008);
  q(3.58, 3.7, 3.4, 3.48, NEGRO, 0.012);   // eyes
  q(3.82, 3.94, 3.4, 3.48, NEGRO, 0.012);
  q(3.69, 3.83, 3.22, 3.34, NEGRO, 0.012); // nose
  q(3.62, 3.9, 3.06, 3.11, NEGRO, 0.012);  // mouth
  q(3.71, 3.81, 3.64, 3.8, 0xb8b8b6, 0);
  for (let i = 0; i < 5; i++) {
    q(3.18 + (i % 2) * 0.1, 3.24 + (i % 2) * 0.1, 3.0 + i * 0.16, 3.07 + i * 0.16, 0xa9a9a7, 0);
    q(4.14 + (i % 2) * 0.09, 4.19 + (i % 2) * 0.09, 3.0 + i * 0.16, 3.07 + i * 0.16, 0xa9a9a7, 0);
  }
  q(7.17, 7.4, 3.5, 3.76, 0xc9c9c7, 0);    // ornament on the right
  q(7.24, 7.33, 3.58, 3.68, NEGRO, 0.006);
  q(7.24, 7.31, 3.16, 3.5, 0xc9c9c7, 0);

  // ---------- Single-storey side shed ----------
  const yR = x => 2.32 + 0.17 * x;
  const n = 22, zA = 0.88, zB = 5.88;
  for (let i = 0; i < n; i++) {            // corrugated sheet roof
    const a = zA + (zB - zA) * i / n, b = zA + (zB - zA) * (i + 1) / n, m = (a + b) / 2;
    cuad([0.02, yR(0), a], [2.42, yR(2.42), a], [2.42, yR(2.42) + 0.04, m], [0.02, yR(0) + 0.04, m], 'metal', 0xb9bab6);
    cuad([0.02, yR(0) + 0.04, m], [2.42, yR(2.42) + 0.04, m], [2.42, yR(2.42), b], [0.02, yR(0), b], 'metal', 0x93958f);
  }
  caja(0.03, 0.11, 2.22, 2.33, 0.9, 5.86, 'metal', 0x77766f);
  cuad([0.02, yR(0) - 0.1, 0.89], [2.42, yR(2.42) - 0.1, 0.89], [2.42, yR(2.42), 0.89], [0.02, yR(0), 0.89], 'metal', 0xd6d4cb);
  caja(0.05, 0.13, 0, 2.3, 0.92, 1.0, 'metal', 0x5f605d);
  caja(0.05, 0.13, 0, 2.3, 2.92, 3.02, 'metal', 0x5f605d);
  // Sheet metal enclosure towards the back
  caja(0.06, 0.14, 0, 2.3, 3.0, 5.82, 'metal', 0x9a9d9b);
  for (let i = 0; i < 14; i++) {
    const z = 3.08 + i * 0.195;
    caja(0.03, 0.06, 0.03, 2.22, z, z + 0.07, 'metal', 0x868a89);
  }
  caja(0.06, 2.42, 0, 2.3, 5.72, 5.84, 'liso', 0x9b978d);
  cuad([0.06, 2.3, 5.8], [2.42, 2.3, 5.8], [2.42, yR(2.42), 5.8], [0.06, yR(0), 5.8], 'liso', 0x9b978d);
  // Graffiti
  const g = (z0, z1, y0, y1, c) => pano('izq', z0, z1, y0, y1, 0.02, 'liso', c);
  g(4.5, 5.2, 1.15, 1.9, 0xdedcd4);
  g(4.62, 4.78, 1.5, 1.68, 0x2c2c2e);
  g(4.92, 5.08, 1.5, 1.68, 0x2c2c2e);
  g(4.68, 5.02, 1.25, 1.33, 0x2c2c2e);
  g(3.95, 4.05, 1.2, 1.85, 0xb5453f);
  g(3.6, 3.95, 1.45, 1.55, 0xb5453f);
  g(3.5, 3.6, 1.2, 1.85, 0xb5453f);
  aviso('izq', 3.3, 5.5, 0.4, 0.85, 0.02, 'AHOCHENTA', {fondo: 0x9a9d9b, tinta: 0x3f79a8});
  // Wall inside the open part of the shed and counter
  pano('izq', 1.0, 5.72, 0, 2.6, 2.4, 'ladrillo', 0xb9b2a4);
  pano('izq', 1.3, 2.7, 0, 2.15, 2.38, 'liso', 0x2c2b2a);
  caja(0.13, 0.6, 0, 0.95, 2.1, 2.95, 'metal', 0x8b9294);
  caja(0.1, 0.65, 0.95, 1.0, 2.05, 3.0, 'metal', 0xc2c5c4);

  // Ground-floor side wall behind the shed
  pano('izq', 6.3, 9.8, 0, 2.7, 2.4, 'liso', 0xa7a498);
  ventana('izq', 7.7, 8.8, 1.2, 2.2, 2.39, {vidrio: 0x3f4447, marco: 0x8b8d8e, saliente: 0.04, nx: 2});

  // ---------- Roof: water tanks, skylight, dish, antennas ----------
  const tanque = (cx, cz, r0, r1, y0, y1, c, tapa) => {
    const k = 12, P = (r, y, i) => {
      const t = 2 * Math.PI * i / k;
      return [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    };
    for (let i = 0; i < k; i++) {
      cuad(P(r0, y0, i), P(r0, y0, i + 1), P(r1, y1, i + 1), P(r1, y1, i), 'liso', c);
      cuad(P(r1 + 0.05, y1, i), P(r1 + 0.05, y1, i + 1), P(0.08, y1 + 0.12, i + 1), P(0.08, y1 + 0.12, i), 'liso', tapa);
    }
  };
  caja(2.75, 4.2, ROOF, 9.65, 4.5, 8.7, 'concreto', 0xa49c8a);
  tanque(3.45, 7.9, 0.46, 0.56, 9.65, 10.6, 0x1f2022, 0x2b2c2e);
  tanque(3.45, 6.55, 0.44, 0.54, 9.65, 10.3, 0x8a8471, 0x9a937f);
  tanque(3.45, 5.25, 0.44, 0.54, 9.65, 10.25, 0x8a8471, 0x9a937f);
  // Slanted dark skylight near the front
  caja(3.6, 5.0, ROOF, 9.75, 1.3, 2.5, 'liso', 0x6d6a64);
  inclinado(3.55, 5.05, 9.78, 1.25, 10.2, 2.5, 'vidrio', 0x2c3136);
  pano('fondo', 3.6, 5.0, 9.74, 10.2, 2.5, 'liso', 0x4a4a48);
  cuad([3.6, 9.74, 1.3], [3.6, 9.74, 2.5], [3.6, 10.2, 2.5], [3.6, 9.79, 1.3], 'liso', 0x4a4a48);
  cuad([5.0, 9.74, 1.3], [5.0, 9.74, 2.5], [5.0, 10.2, 2.5], [5.0, 9.79, 1.3], 'liso', 0x4a4a48);
  // Antennas
  caja(2.75, 2.78, ROOF, 10.8, 0.6, 0.63, 'metal', 0x55565a);
  caja(5.4, 5.43, ROOF, 10.5, 0.6, 0.63, 'metal', 0x55565a);
  caja(2.8, 2.83, ROOF, 10.7, 3.0, 3.03, 'metal', 0x55565a);
  caja(2.8, 2.83, 10.5, 10.53, 2.7, 3.33, 'metal', 0x55565a);
  // Satellite dish
  caja(3.0, 3.05, ROOF, 10.2, 0.8, 0.85, 'metal', 0x6a6b6d);
  cuad([2.78, 10.0, 0.78], [3.28, 10.0, 0.78], [3.28, 10.42, 0.92], [2.78, 10.42, 0.92], 'metal', 0x8d8f90);
}
