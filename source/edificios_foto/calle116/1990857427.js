export const medidas = { ancho: 13.9, fondo: 24.9, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8705a, BR2 = 0x94604c, CO = 0x9f9c91, CO2 = 0x8f8d83;
  const MARCO = 0x2f2b28, OSC = 0x25272a, ROOF = 0x77736b, COP = 0x5d4f48;
  const VID = [0x4b5255, 0x5d5c58, 0x3f474b, 0x67625c];
  const G = 3.0, H = 2.65, N = 6;
  const base = i => G + H * i;
  const TOP = base(N); // 18.9
  const R5 = base(5);  // 16.25

  // Sloped-roof cap over a volume whose flat top is at TOP
  function remate(x0, x1, z0, h0, z1, h1, colIzq, matIzq, colDer, matDer){
    cuad([x0, TOP, z0], [x0, TOP, z1], [x0, h1, z1], [x0, h0, z0], matIzq, colIzq);
    cuad([x1, TOP, z0], [x1, TOP, z1], [x1, h1, z1], [x1, h0, z0], matDer, colDer);
    inclinado(x0, x1, h0, z0, h1, z1, 'concreto', ROOF);
  }

  // ---------- FRONT BLOCK ----------
  caja(0.4, 13.8, 0, 2.9, 1.0, 1.6, 'ladrillo', BR2);
  caja(0.4, 9.9, 2.9, TOP, 0.3, 1.6, 'ladrillo', BR);
  caja(9.9, 13.8, 2.9, 17.35, 0.3, 1.6, 'ladrillo', BR);
  cuad([0.4, 2.9, 0.3], [13.8, 2.9, 0.3], [13.8, 2.9, 1.0], [0.4, 2.9, 1.0], 'concreto', CO2);
  caja(0.4, 13.8, 0, TOP, 1.6, 4.6, 'concreto', CO);
  caja(1.5, 13.8, 0, TOP, 4.6, 6.8, 'concreto', CO);
  caja(1.5, 13.8, 0, TOP, 6.8, 7.5, 'ladrillo', BR);

  // Roof profile: rises toward the ridge, then falls to the back
  remate(0.4, 9.9, 0.3, 19.3, 1.6, 19.7, BR, 'ladrillo', BR, 'ladrillo');
  pano('frente', 0.4, 9.9, TOP, 19.3, 0.3, 'ladrillo', BR);
  remate(0.4, 13.8, 1.6, 19.7, 4.6, 20.6, CO, 'concreto', CO, 'concreto');
  pano('frente', 9.9, 13.8, 17.35, 19.7, 1.58, 'ladrillo', BR);
  remate(0.4, 13.8, 4.6, 20.6, 7.5, 19.0, BR, 'ladrillo', CO, 'concreto');
  pano('fondo', 0.4, 13.8, TOP, 19.0, 7.5, 'ladrillo', BR);

  // ---------- LEFT SIDE: brick bay with recessed balconies ----------
  caja(0.4, 1.5, 0, TOP, 4.6, 5.2, 'ladrillo', BR);
  caja(0.4, 1.5, 0, TOP, 6.9, 7.5, 'ladrillo', BR);
  caja(0.4, 1.5, 0, base(1) + 0.1, 5.2, 6.9, 'ladrillo', BR);
  for (let i = 1; i < N; i++) {
    const y0 = base(i) + 0.1, y1 = base(i) + 1.95;
    const sig = i === N - 1 ? TOP : base(i + 1) + 0.1;
    caja(0.4, 1.5, y1, sig, 5.2, 6.9, 'ladrillo', BR);
    cuad([0.4, y1, 5.2], [1.5, y1, 5.2], [1.5, y1, 6.9], [0.4, y1, 6.9], 'concreto', CO2);
    ventana('izq', 5.25, 6.85, y0 + 0.03, y1 - 0.05, 1.5, {vidrio: 0x3d4447, marco: MARCO, nx: 2});
    baranda('izq', 5.2, 6.9, y0, 0.5, {alto: 0.85, color: OSC, cada: 0.2});
  }
  // attic vent and downpipe
  pano('izq', 5.75, 6.2, 19.0, 19.45, 0.385, 'liso', 0x3a302c);
  caja(0.33, 0.4, 0.2, 20.4, 4.62, 4.7, 'metal', 0xb9b8b2);

  // Small slots in the right-hand concrete wall
  for (let i = 1; i < N; i += 2) {
    ventana('der', 2.6, 3.0, base(i) + 1.5, base(i) + 1.8, 13.8, {vidrio: 0x33383a, marco: MARCO, grosor: 0.04});
    ventana('der', 3.3, 3.7, base(i) + 1.5, base(i) + 1.8, 13.8, {vidrio: 0x33383a, marco: MARCO, grosor: 0.04});
  }

  // ---------- MAIN FACADE: brick piers ----------
  function pilar(x0, x1, zf, top){
    caja(x0, x1, 0, top, zf, 0.31, 'ladrillo', BR);
    caja(x0, x1, 0, 2.9, 0.3, 1.0, 'ladrillo', BR);
  }
  pilar(0.4, 1.4, 0.0, TOP);
  pilar(3.7, 4.6, -0.3, R5);
  pilar(6.7, 7.2, -0.3, R5);
  pilar(9.0, 9.9, -0.1, TOP);
  pilar(13.0, 13.8, 0.0, R5);

  // Bays: concrete spandrels and window strips
  const vanos = [
    {a: 1.4, b: 3.7, z: 0.1, n: 6, nx: 2, bar: false},
    {a: 4.6, b: 6.7, z: -0.08, n: 5, nx: 2, bar: false},
    {a: 7.2, b: 9.0, z: 0.1, n: 6, nx: 2, bar: true},
    {a: 9.9, b: 13.0, z: 0.1, n: 5, nx: 3, bar: true}
  ];
  vanos.forEach((v, j) => {
    for (let i = 0; i < v.n; i++) {
      const y = base(i);
      caja(v.a, v.b, i === 0 ? 2.75 : y, y + 1.25, v.z, 0.32, 'concreto', CO);
      cuad([v.a, y - (i === 0 ? 0.25 : 0), v.z], [v.b, y - (i === 0 ? 0.25 : 0), v.z],
           [v.b, y - (i === 0 ? 0.25 : 0), 0.32], [v.a, y - (i === 0 ? 0.25 : 0), 0.32], 'concreto', CO2);
      ventana('frente', v.a + 0.02, v.b - 0.02, y + 1.27, y + H - 0.03, 0.3,
        {vidrio: VID[(i * 3 + j * 2 + (i >> 1)) % 4], marco: MARCO, nx: v.nx, grosor: 0.06});
      if (v.bar) baranda('frente', v.a, v.b, y + 1.25, v.z + 0.05, {alto: 0.45, color: OSC, cada: 0.3});
    }
  });

  // Projecting brick beam closing the central bay, with the wide top window
  caja(3.7, 7.2, R5, R5 + 0.85, -0.38, 0.31, 'ladrillo', BR);
  caja(3.7, 7.2, R5 + 0.85, R5 + 0.95, -0.42, 0.31, 'concreto', COP);
  cuad([4.6, R5, -0.38], [6.7, R5, -0.38], [6.7, R5, 0.31], [4.6, R5, 0.31], 'ladrillo', BR2);
  ventana('frente', 3.85, 7.05, R5 + 1.0, TOP - 0.03, 0.28, {vidrio: 0x3a4145, marco: MARCO, nx: 2});

  // Projecting brick beam over the right bay, and its terrace
  caja(9.9, 13.8, R5, 17.35, -0.38, 0.31, 'ladrillo', BR);
  caja(9.9, 13.8, 17.35, 17.45, -0.42, 0.45, 'concreto', COP);
  cuad([9.9, R5, -0.38], [13.8, R5, -0.38], [13.8, R5, 0.31], [9.9, R5, 0.31], 'ladrillo', BR2);
  ventana('frente', 10.4, 13.2, 17.45, 18.75, 1.57, {vidrio: 0x596064, marco: MARCO, nx: 3});
  baranda('frente', 9.95, 13.75, 17.45, 0.2, {alto: 0.6, color: 0x55524d, cada: 0.35});
  caja(9.9, 13.8, 19.6, 19.75, 1.45, 1.65, 'concreto', COP);

  // Top cornice
  caja(0.4, 9.9, TOP, 19.35, -0.12, 0.32, 'ladrillo', BR);
  caja(0.4, 9.9, 19.35, 19.45, -0.17, 0.4, 'concreto', COP);

  // ---------- GROUND FLOOR ----------
  // left shop
  ventana('frente', 1.75, 3.65, 0.35, 2.3, 1.0, {vidrio: 0x4d5a60, marco: 0x3a3a3a, nx: 3, ny: 2});
  caja(1.4, 3.7, 2.35, 2.75, 0.8, 1.0, 'liso', 0x3c5a78);
  caja(1.42, 1.72, 0.6, 2.35, 0.75, 1.0, 'liso', 0xe0c02c);
  // central shop with open entrance
  ventana('frente', 4.65, 5.65, 0.05, 2.3, 1.0, {vidrio: 0x23282b, marco: 0x333333});
  ventana('frente', 5.7, 6.65, 0.35, 2.3, 1.0, {vidrio: 0x4d5a60, marco: 0x3a3a3a, ny: 2});
  caja(4.6, 6.7, 2.35, 2.75, 0.8, 1.0, 'liso', 0xc9b23a);
  // timber entrance to the flats
  caja(7.3, 8.9, 0, 2.5, 0.9, 1.0, 'liso', 0x7a4a2c);
  rejilla(7.4, 8.8, 0.25, 2.35, 4, 4, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: 0x3a3430, marco: 0x5e3820, grosor: 0.04, saliente: 0.03});
  }, {margenX: 0.04, margenY: 0.05});
  // right shops
  ventana('frente', 9.95, 11.2, 0.35, 2.3, 1.0, {vidrio: 0x4d5a60, marco: 0x3a3a3a, nx: 2, ny: 2});
  ventana('frente', 11.25, 12.05, 0.05, 2.3, 1.0, {vidrio: 0x23282b, marco: 0x333333});
  ventana('frente', 12.1, 12.95, 0.35, 2.3, 1.0, {vidrio: 0x4d5a60, marco: 0x3a3a3a, ny: 2});
  caja(9.9, 13.0, 2.35, 2.75, 0.8, 1.0, 'liso', 0x3f6d94);

  // ---------- MIDDLE LINK (recessed on both sides) ----------
  caja(1.4, 8.8, 0, TOP, 7.5, 11.5, 'concreto', CO);
  caja(1.4, 1.6, TOP, 19.1, 7.5, 11.5, 'concreto', COP);
  for (let i = 0; i < N; i++) {
    const y = base(i);
    const g = VID[(i + 1) % 4];
    ventana('izq', 7.9, 9.4, y + 1.0, y + 2.3, 1.4, {vidrio: g, marco: MARCO, nx: 2});
    ventana('izq', 9.9, 11.1, y + 1.0, y + 2.3, 1.4, {vidrio: VID[i % 4], marco: MARCO, nx: 2});
    ventana('der', 7.8, 8.8, y + 1.0, y + 2.3, 8.8, {vidrio: g, marco: MARCO});
    // light well, seen from the right
    ventana('frente', 10.6, 13.2, y + 0.9, y + 2.3, 9.1, {vidrio: 0x3d4447, marco: MARCO, nx: 3});
    ventana('fondo', 10.0, 12.6, y + 1.0, y + 2.3, 7.5, {vidrio: g, marco: MARCO, nx: 2});
  }

  // ---------- REAR BLOCK ----------
  caja(0.4, 8.8, 0, TOP, 11.5, 16.9, 'ladrillo', BR);
  caja(8.8, 13.8, 0, TOP, 9.1, 9.9, 'ladrillo', BR);
  caja(8.8, 13.8, 0, TOP, 9.9, 16.2, 'concreto', CO);
  caja(8.8, 13.8, 0, TOP, 16.2, 16.9, 'ladrillo', BR);
  remate(0.4, 8.8, 11.5, 20.0, 16.9, 19.0, BR, 'ladrillo', BR, 'ladrillo');
  pano('frente', 0.4, 8.8, TOP, 20.0, 11.5, 'ladrillo', BR);
  remate(8.8, 13.8, 9.1, 20.2, 16.9, 19.0, BR, 'ladrillo', CO, 'concreto');
  pano('frente', 8.8, 13.8, TOP, 20.2, 9.1, 'ladrillo', BR);
  pano('fondo', 0.4, 13.8, TOP, 19.0, 16.9, 'ladrillo', BR);
  for (let i = 0; i < N; i++) {
    const y = base(i);
    ventana('izq', 12.3, 13.7, y + 0.9, y + 2.3, 0.4, {vidrio: VID[(i + 2) % 4], marco: MARCO, nx: 2});
    ventana('izq', 14.7, 16.1, y + 0.9, y + 2.3, 0.4, {vidrio: VID[i % 4], marco: MARCO, nx: 2});
    ventana('fondo', 1.2, 3.8, y + 1.0, y + 2.4, 16.9, {vidrio: VID[(i + 1) % 4], marco: MARCO, nx: 3});
    ventana('fondo', 5.0, 7.6, y + 1.0, y + 2.4, 16.9, {vidrio: VID[(i + 3) % 4], marco: MARCO, nx: 3});
    if (i > 2) {
      ventana('fondo', 9.7, 12.7, y + 1.0, y + 2.4, 16.9, {vidrio: VID[i % 4], marco: MARCO, nx: 3});
    }
  }

  // ---------- LOW REAR WING ----------
  const TD = base(3);
  caja(8.6, 13.8, 0, TD, 16.9, 24.8, 'ladrillo', BR);
  caja(8.6, 13.8, TD, TD + 0.45, 24.6, 24.8, 'ladrillo', BR);
  caja(8.6, 8.8, TD, TD + 0.45, 16.9, 24.6, 'ladrillo', BR);
  caja(13.6, 13.8, TD, TD + 0.45, 16.9, 24.6, 'ladrillo', BR);
  techo(8.8, 13.6, 16.9, 24.6, TD + 0.02, 'concreto', ROOF);
  for (let i = 0; i < 3; i++) {
    const y = base(i);
    ventana('fondo', 9.3, 13.1, y + 0.95, y + 2.3, 24.8, {vidrio: VID[(i + 1) % 4], marco: MARCO, nx: 4});
    ventana('izq', 18.0, 20.0, y + 0.95, y + 2.3, 8.6, {vidrio: VID[i % 4], marco: MARCO, nx: 2});
    ventana('izq', 21.4, 23.4, y + 0.95, y + 2.3, 8.6, {vidrio: VID[(i + 2) % 4], marco: MARCO, nx: 2});
  }
  caja(10.6, 11.7, 0, 2.2, 24.8, 24.86, 'metal', 0x4a4c4d);

  // ---------- ROOFTOP ----------
  // brick chimney with its flared cap
  caja(8.45, 9.65, 19.2, 20.45, 0.7, 1.9, 'ladrillo', BR);
  caja(8.3, 9.8, 20.45, 20.6, 0.55, 2.05, 'ladrillo', BR2);
  caja(8.12, 9.98, 20.6, 20.95, 0.37, 2.23, 'concreto', 0x75665d);
  caja(8.35, 9.75, 20.95, 21.2, 0.6, 2.0, 'concreto', 0x665850);
  // small vent
  caja(5.6, 6.2, 19.2, 19.85, 0.7, 1.3, 'metal', 0x55565a);
  caja(5.5, 6.3, 19.85, 19.95, 0.6, 1.4, 'metal', 0x3c3d40);
}
