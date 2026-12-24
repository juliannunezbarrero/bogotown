export const medidas = { ancho: 11.0, fondo: 25.3, alto: 4.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x8e4038, ROJO2 = 0x9c4a3e, TEJA = 0xa5503f, CREMA = 0xd9c9b0;
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd4d5d4, OLIVA = 0x7d7049, OLIVA2 = 0x5f5535;
  const GRIS = 0x9a9d9f, GRIS2 = 0x74787b, LAMINA = 0xa9a69e, LADR = 0x9a5f47;

  // ---------- Main volumes ----------
  // garage bay, set back behind the pilasters
  caja(0, 3.3, 0, 2.95, 0.18, 0.7, 'liso', ROJO);
  // long tiled wall
  caja(3.3, 8.8, 0, 2.95, 0, 0.6, 'liso', ROJO);
  // left wing, right wing, rear body (around a narrow patio)
  caja(0.02, 3.9, 0, 3.4, 0.6, 25.2, 'concreto', 0xc9c5bd);
  caja(5.9, 8.8, 0, 3.4, 0.55, 17.6, 'concreto', 0xc9c5bd);
  caja(3.8, 10.93, 0, 3.3, 17.5, 24.6, 'concreto', 0xc4c0b8);
  // upholstery shop
  caja(8.8, 10.95, 0, 3.08, 0.22, 10, 'liso', BLANCO);
  caja(8.8, 10.93, 0, 2.7, 9.9, 17.6, 'concreto', 0xc4c0b8);

  // ---------- White parapet ----------
  caja(0, 8.8, 2.9, 3.8, -0.06, 0.2, 'liso', BLANCO);
  caja(0, 8.8, 3.76, 3.83, -0.1, 0.24, 'concreto', 0xb9b8b4);
  caja(0, 0.18, 3.3, 3.8, 0.2, 25.2, 'liso', BLANCO2);
  caja(3.75, 3.9, 3.3, 3.55, 0.2, 17.5, 'concreto', 0xb5b1a8);
  caja(5.9, 6.05, 3.3, 3.55, 0.2, 17.5, 'concreto', 0xb5b1a8);
  // exposed brick return above the shop roof
  caja(8.62, 8.82, 3.0, 3.8, 0.2, 17.6, 'ladrillo', LADR);
  caja(0.18, 3.9, 3.3, 3.6, 25.0, 25.2, 'ladrillo', LADR);
  caja(3.9, 10.93, 3.2, 3.5, 24.42, 24.6, 'ladrillo', LADR);
  // faint stains on the parapet
  for (let i = 0; i < 9; i++) {
    const x = 0.6 + i * 0.93;
    pano('frente', x, x + 0.18 + (i % 3) * 0.12, 3.5 - (i % 2) * 0.12, 3.76, -0.066, 'liso', 0xd3d3d0);
  }

  // ---------- Fibre-cement roofs ----------
  inclinado(0.18, 3.75, 3.68, 0.2, 3.44, 25.0, 'concreto', LAMINA);
  inclinado(6.05, 8.62, 3.68, 0.2, 3.44, 17.6, 'concreto', LAMINA);
  techo(3.75, 10.9, 17.5, 24.42, 3.33, 'concreto', 0x99968f);
  for (let i = 0; i < 9; i++) {
    const x = 0.4 + i * 0.4;
    inclinado(x, x + 0.12, 3.71, 0.2, 3.47, 25.0, 'concreto', 0x8b8880);
  }
  for (let i = 0; i < 6; i++) {
    const x = 6.25 + i * 0.4;
    inclinado(x, x + 0.12, 3.71, 0.2, 3.47, 17.6, 'concreto', 0x8b8880);
  }

  // ---------- Garage doors ----------
  caja(0, 0.28, 0, 2.95, -0.06, 0.3, 'liso', ROJO2);
  caja(1.95, 2.3, 0, 2.95, -0.06, 0.3, 'liso', ROJO2);
  caja(3.18, 3.42, 0, 2.95, -0.06, 0.3, 'liso', ROJO2);
  caja(0.2, 3.3, 2.42, 2.95, 0.0, 0.3, 'liso', ROJO);
  const porton = (a, b, hojas) => {
    caja(a, b, 0, 2.42, 0.12, 0.2, 'metal', OLIVA2);
    pano('frente', a + 0.05, b - 0.05, 1.25, 2.34, 0.11, 'vidrio', 0x4b4631);
    const n = Math.round((b - a) / 0.125), w = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + i * w + 0.015, a + (i + 1) * w - 0.03, 0.06, 2.38, 0.07, 0.13, 'metal', OLIVA);
    for (const y of [0.04, 1.18, 2.32]) caja(a, b, y, y + 0.08, 0.05, 0.13, 'metal', OLIVA);
    for (let h = 1; h < hojas; h++) {
      const x = a + (b - a) * h / hojas;
      caja(x - 0.03, x + 0.03, 0.04, 2.4, 0.045, 0.13, 'metal', OLIVA2);
    }
  };
  porton(0.28, 1.95, 2);
  porton(2.3, 3.18, 1);

  // ---------- Tiled wall ----------
  caja(3.42, 8.8, 0, 0.68, -0.03, 0.1, 'liso', 0xa4513f);
  caja(3.5, 8.42, 0.72, 2.62, -0.02, 0.1, 'liso', CREMA);
  const tonos = [TEJA, 0x9b4a3c, 0xab5946, 0xa14d40];
  const filas = 6, cols = 12, tw = 4.92 / cols, th = 1.9 / filas;
  for (let j = 0; j < filas; j++) {
    const corr = (j % 2) * tw * 0.5;
    for (let i = 0; i <= cols; i++) {
      const a = Math.max(3.5, 3.5 + i * tw - corr) + 0.02;
      const b = Math.min(8.42, 3.5 + (i + 1) * tw - corr) - 0.02;
      if (b - a < 0.08) continue;
      const y = 0.72 + j * th;
      caja(a, b, y + 0.02, y + th - 0.02, -0.04, 0, 'liso', tonos[(i * 3 + j * 5) % 4]);
    }
  }
  // splash of white paint at the upper left
  cuad([3.45, 2.9, -0.066], [4.45, 2.9, -0.066], [4.25, 2.5, -0.05], [3.5, 2.62, -0.05], 'liso', BLANCO);
  cuad([3.6, 2.62, -0.052], [4.25, 2.52, -0.052], [4.02, 2.2, -0.052], [3.85, 2.25, -0.052], 'liso', BLANCO);
  // end pilaster and meter boxes
  caja(8.48, 8.8, 0, 2.92, -0.05, 0.2, 'liso', 0x86372f);
  caja(8.18, 8.44, 1.45, 1.8, -0.16, 0, 'metal', 0x7e352d);
  pano('frente', 8.23, 8.39, 1.58, 1.74, -0.166, 'liso', 0x4d2723);
  caja(8.08, 8.38, 0.28, 0.72, -0.09, 0, 'metal', 0x9a4438);
  for (let i = 0; i < 4; i++)
    pano('frente', 8.13, 8.33, 0.35 + i * 0.09, 0.39 + i * 0.09, -0.096, 'liso', 0x5d2a24);

  // ---------- Upholstery shop front ----------
  caja(8.8, 9.4, 0, 3.08, 0, 0.3, 'liso', BLANCO);
  caja(10.6, 10.95, 0, 3.08, 0, 0.3, 'liso', BLANCO);
  caja(9.4, 10.6, 2.12, 3.08, 0, 0.3, 'liso', BLANCO);
  caja(10.6, 10.95, 0, 0.9, -0.012, 0.1, 'liso', 0x6f8199);
  // barred metal gate with glass behind
  caja(9.4, 10.6, 0, 2.12, 0.16, 0.24, 'metal', GRIS2);
  ventana('frente', 9.45, 9.98, 0.75, 2.06, 0.155, {vidrio: 0x3c464d, marco: GRIS, grosor: 0.05, saliente: 0.03});
  ventana('frente', 10.02, 10.55, 0.75, 2.06, 0.155, {vidrio: 0x3c464d, marco: GRIS, grosor: 0.05, saliente: 0.03});
  for (let i = 0; i < 12; i++) {
    const x = 9.44 + i * 0.097;
    caja(x, x + 0.045, 0.04, 2.08, 0.08, 0.17, 'metal', GRIS);
  }
  for (const y of [0.03, 0.72, 2.04]) caja(9.4, 10.6, y, y + 0.07, 0.07, 0.17, 'metal', GRIS);
  caja(9.93, 10.07, 0.03, 2.1, 0.06, 0.17, 'metal', 0xb0b3b5);
  caja(9.96, 10.04, 0.92, 1.06, 0.02, 0.08, 'metal', 0x8d7440);
  // patch and address plate
  pano('frente', 9.38, 9.76, 2.4, 2.86, -0.006, 'liso', 0xd2d2ce);
  caja(9.8, 10.08, 2.42, 2.55, -0.025, 0.02, 'metal', 0x3a3532);
  // small barred opening beside the vertical sign
  ventana('frente', 8.83, 8.97, 1.05, 1.85, 0, {vidrio: 0x59636a, marco: GRIS, grosor: 0.025, saliente: 0.03, ny: 4});

  // vertical sign TAPICERIA
  caja(8.99, 9.36, 0.22, 1.94, -0.1, 0.02, 'metal', 0x7b2d25);
  const letras = 'TAPICERIA';
  for (let i = 0; i < 9; i++) {
    const y1 = 1.91 - i * 0.185;
    aviso('frente', 9.01, 9.34, y1 - 0.185, y1, -0.108, letras[i], {fondo: 0xb0402f, tinta: 0xf0e8dc});
  }

  // ---------- Corrugated shop roof and eave ----------
  caja(8.8, 10.95, 3.06, 3.12, -0.32, 10, 'metal', 0x8f8d88);
  for (let i = 0; i < 14; i++) {
    const x = 8.82 + i * 0.152;
    caja(x, x + 0.08, 3.1, 3.17, -0.36, 10, 'metal', 0xaaa8a2);
  }
  for (let i = 0; i < 9; i++) {
    const x = 8.95 + i * 0.22;
    pano('frente', x, x + 0.1, 2.86, 3.06, -0.008, 'liso', 0xb9bbbd); // scalloped shade
  }

  // ---------- Two-sided rooftop billboard ----------
  caja(8.9, 10.95, 3.14, 3.27, 0.0, 0.14, 'ladrillo', 0xa58a6a);
  caja(10.8, 10.95, 3.1, 3.27, 0.0, 3.9, 'ladrillo', 0xa58a6a);
  caja(8.92, 10.95, 3.25, 4.6, -0.04, 0.05, 'metal', 0xdedfd8);
  caja(10.86, 10.95, 3.25, 4.6, 0.0, 3.9, 'metal', 0xdedfd8);
  aviso('frente', 8.95, 10.92, 4.18, 4.57, -0.05, 'MUEBLES ENSERES', {fondo: 0xe3e6da, tinta: 0x2c2c2c});
  pano('frente', 8.95, 10.92, 3.62, 4.18, -0.048, 'liso', 0xdfe3d6);
  pano('frente', 9.12, 10.75, 3.68, 4.12, -0.054, 'liso', 0xf0f0ee);
  aviso('frente', 8.95, 10.92, 3.28, 3.62, -0.05, '313 8013395', {fondo: 0xd5dcc0, tinta: 0x26282a});
  aviso('der', 0.03, 3.87, 4.15, 4.57, 10.96, 'TAPIZAMOS', {fondo: 0xe2e4d6, tinta: 0x2c2c2c});
  aviso('der', 0.03, 3.87, 3.72, 4.15, 10.96, 'SUS MUEBLES', {fondo: 0xdde0c9, tinta: 0x2c2c2c});
  aviso('der', 0.03, 3.87, 3.28, 3.72, 10.96, '313 8013395', {fondo: 0xd3dab8, tinta: 0x26282a});
  // steel frame behind the panels
  for (const x of [9.1, 9.9]) {
    caja(x, x + 0.06, 3.1, 4.5, 0.04, 0.12, 'metal', 0x6d6f70);
    cuad([x, 4.4, 0.1], [x + 0.06, 4.4, 0.1], [x + 0.06, 3.12, 1.2], [x, 3.12, 1.2], 'metal', 0x6d6f70);
  }
  for (const z of [1.2, 2.5, 3.75]) {
    caja(10.79, 10.87, 3.1, 4.5, z, z + 0.06, 'metal', 0x6d6f70);
    cuad([10.8, 4.4, z], [10.8, 4.4, z + 0.06], [9.8, 3.12, z + 0.06], [9.8, 3.12, z], 'metal', 0x6d6f70);
  }

  // ---------- Right side: corrugated cladding over party wall ----------
  caja(10.9, 10.965, 1.9, 3.05, 0.4, 9.9, 'metal', 0xc3c8cc);
  for (let i = 0; i < 9; i++)
    caja(10.9, 10.985, 1.94 + i * 0.122, 1.99 + i * 0.122, 0.4, 9.9, 'metal', 0xd8dcdf);

  // ---------- Left party wall ----------
  pano('izq', 0.7, 25.1, 0, 0.6, 0.012, 'liso', 0xa8a49b);

  // ---------- Patio and rear openings ----------
  for (let i = 0; i < 4; i++) {
    const z = 2.5 + i * 3.8;
    ventana('der', z, z + 1.4, 1.0, 2.2, 3.9, {vidrio: 0x4d5a62, marco: 0xd0d0cc, nx: 2});
    ventana('izq', z, z + 1.4, 1.0, 2.2, 5.9, {vidrio: 0x4d5a62, marco: 0xd0d0cc, nx: 2});
  }
  ventana('fondo', 1.1, 2.7, 1.0, 2.2, 25.2, {vidrio: 0x4d5a62, marco: 0xd0d0cc, nx: 2, saliente: 0.05});
  ventana('fondo', 5.0, 6.6, 1.0, 2.2, 24.6, {vidrio: 0x4d5a62, marco: 0xd0d0cc, nx: 2});
  ventana('fondo', 8.4, 10.0, 1.0, 2.2, 24.6, {vidrio: 0x4d5a62, marco: 0xd0d0cc, nx: 2});
  caja(7.1, 7.95, 0, 2.1, 24.55, 24.65, 'metal', 0x6d6459);
}
