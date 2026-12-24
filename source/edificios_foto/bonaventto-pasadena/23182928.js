export const medidas = { ancho: 9.0, fondo: 23.7, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, BLANCO2 = 0xdcdcd6, LADR = 0xa4603f, NEGRO = 0x2b3033;
  const REJA = 0x343c40, VIDRIO = 0x4b5a63, CORTINA = 0xaab3ba, GRIS = 0x7d7f78;
  const VERDES = [0x7f8a62, 0x8a946c, 0x76805e, 0x8b8f78];
  const VERDES2 = [0x68724f, 0x737d5a, 0x626b50, 0x74786a];
  const GRISES = [0x85867c, 0x7b7d74], GRISES2 = [0x6c6e66, 0x64665f];

  // Corrugated roof: folded ribs in overlapping rows
  function teja(x0, x1, y0, z0, y1, z1, filas, claros, oscuros){
    const n = Math.max(2, Math.round((x1 - x0) / 0.3)), d = (x1 - x0) / n;
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', oscuros[0]);
    for (let f = 0; f < filas; f++){
      const t0 = f / filas, t1 = (f + 1) / filas;
      const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
      const ya = y0 + (y1 - y0) * t0 + 0.04, yb = y0 + (y1 - y0) * t1 + 0.01;
      for (let i = 0; i < n; i++){
        const a = x0 + i * d, m = a + d / 2, b = a + d;
        const k = (i * 3 + f * 5 + ((i * f) % 3)) % claros.length;
        cuad([a, ya, za], [m, ya + 0.07, za], [m, yb + 0.07, zb], [a, yb, zb], 'liso', claros[k]);
        cuad([m, ya + 0.07, za], [b, ya, za], [b, yb, zb], [m, yb + 0.07, zb], 'liso', oscuros[k]);
      }
    }
  }

  // ---------- MASSING ----------
  // two-storey body, set back on the left
  caja(0, 6.1, 0, 5.22, 4.8, 10, 'liso', BLANCO);
  caja(6.1, 9, 0, 4.4, 4.8, 10, 'liso', BLANCO);
  caja(0, 9, 0, 4.95, 10, 15.2, 'liso', BLANCO2);
  // single-storey front body on the right
  caja(4.4, 9, 0, 2.82, 0, 4.8, 'ladrillo', LADR);
  // rear wings
  caja(0.1, 3.5, 0, 2.6, 15.2, 23.5, 'liso', BLANCO2);
  caja(5.5, 9, 0, 2.6, 15.2, 19.3, 'liso', BLANCO2);

  // side walls following the roof slopes
  cuad([9, 0, 0], [9, 2.9, 0], [9, 6.27, 10], [9, 0, 10], 'liso', BLANCO2);
  cuad([9, 0, 10], [9, 6.27, 10], [9, 4.98, 15.2], [9, 0, 15.2], 'liso', BLANCO2);
  cuad([0, 0, 4.8], [0, 5.35, 4.8], [0, 6.27, 10], [0, 0, 10], 'liso', BLANCO2);
  cuad([0, 0, 10], [0, 6.27, 10], [0, 4.98, 15.2], [0, 0, 15.2], 'liso', BLANCO2);
  cuad([4.39, 0, 0], [4.39, 2.9, 0], [4.39, 4.52, 4.8], [4.39, 0, 4.8], 'liso', BLANCO);
  cuad([6.11, 4.45, 4.8], [6.11, 5.35, 4.8], [6.11, 6.28, 10], [6.11, 6.2, 10], 'liso', BLANCO);
  pano('frente', 0, 6.1, 5.2, 5.37, 4.79, 'liso', BLANCO);
  pano('frente', 4.4, 9, 2.8, 2.93, -0.01, 'liso', NEGRO);

  // ---------- ROOFS ----------
  teja(0, 6.1, 5.3, 4.4, 6.3, 10, 4, VERDES, VERDES2);
  teja(6.1, 9, 2.8, -0.4, 6.3, 10, 7, VERDES, VERDES2);
  teja(4.4, 6.1, 2.8, -0.4, 4.55, 4.8, 4, VERDES, VERDES2);
  teja(0, 9, 4.92, 15.4, 6.3, 10, 3, GRISES, GRISES2);
  caja(0, 9, 6.24, 6.42, 9.88, 10.12, 'liso', 0x7c8464);
  // eaves boards
  caja(0, 6.1, 5.2, 5.31, 4.42, 4.8, 'liso', 0x55584f);
  caja(4.4, 9, 2.66, 2.8, -0.3, 0, 'liso', NEGRO);
  // rear wing roofs
  teja(0.1, 3.5, 2.65, 23.6, 3.1, 15.2, 3, GRISES, GRISES2);
  teja(5.5, 9, 2.65, 19.4, 3.1, 15.2, 2, GRISES, GRISES2);
  for (const x of [0.1, 3.5])
    cuad([x, 2.5, 15.2], [x, 3.1, 15.2], [x, 2.66, 23.5], [x, 2.5, 23.5], 'liso', BLANCO2);
  for (const x of [5.5, 9])
    cuad([x, 2.5, 15.2], [x, 3.1, 15.2], [x, 2.66, 19.3], [x, 2.5, 19.3], 'liso', BLANCO2);

  // black water tank by the ridge
  const cx = 0.8, cz = 10.3, r = 0.5;
  for (let i = 0; i < 10; i++){
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
    const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
    cuad([ax, 6.0, az], [bx, 6.0, bz], [bx, 6.7, bz], [ax, 6.7, az], 'liso', 0x25282a);
    const mx = cx + r * Math.cos((a + b) / 2) * 0.5, mz = cz + r * Math.sin((a + b) / 2) * 0.5;
    cuad([ax, 6.7, az], [bx, 6.7, bz], [mx, 6.77, mz], [cx, 6.8, cz], 'liso', 0x303437);
  }

  // satellite dish
  caja(6.38, 6.43, 4.6, 5.45, 5.6, 5.65, 'metal', 0x6a6d6e);
  for (let i = 0; i < 8; i++){
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4, R = 0.32;
    cuad([6.4, 5.4, 5.6],
      [6.4 + R * Math.cos(a), 5.4 + R * 0.8 * Math.sin(a), 5.5 + 0.1 * Math.sin(a)],
      [6.4 + R * Math.cos(b), 5.4 + R * 0.8 * Math.sin(b), 5.5 + 0.1 * Math.sin(b)],
      [6.4 + R * Math.cos(c), 5.4 + R * 0.8 * Math.sin(c), 5.5 + 0.1 * Math.sin(c)], 'metal', 0x777b7b);
  }

  // ---------- MAIN FACADE ----------
  // upper floor: wide window and small window over the low roof
  ventana('frente', 1.75, 4.25, 3.85, 4.9, 4.8, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 3, ny: 1});
  caja(1.68, 4.32, 3.75, 3.83, 4.68, 4.8, 'liso', BLANCO2);
  ventana('frente', 4.85, 5.8, 4.68, 5.14, 4.8, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2, ny: 1});
  // ground floor behind the carport
  caja(0.12, 4.4, 2.62, 2.8, 4.6, 4.8, 'liso', 0x4a4a47);
  pano('frente', 0.35, 3.05, 0.05, 2.5, 4.78, 'liso', 0x3b3634);
  for (let i = 0; i <= 9; i++)
    caja(0.35 + i * 0.29, 0.39 + i * 0.29, 0.05, 2.5, 4.74, 4.8, 'liso', 0x2c2927);
  caja(3.3, 4.2, 0, 2.3, 4.73, 4.8, 'liso', 0x5a3b28);
  ventana('frente', 3.45, 4.05, 1.5, 2.1, 4.73, {vidrio: VIDRIO, marco: 0x40291c});
  // brick front: large barred window with pale curtains
  ventana('frente', 5.0, 8.15, 0.85, 2.5, 0, {vidrio: CORTINA, marco: 0x353d42, grosor: 0.09, saliente: 0.08, nx: 4, ny: 1});
  for (let i = 1; i < 12; i++){
    const x = 5.0 + i * 3.15 / 12;
    caja(x - 0.012, x + 0.012, 0.88, 2.47, -0.09, 0, 'metal', 0xd5d8d8);
  }
  caja(4.9, 8.25, 0.72, 0.85, -0.14, 0, 'liso', 0x3d4549);
  // garden-side window towards the driveway
  ventana('izq', 1.6, 3.0, 1.0, 2.3, 4.39, {vidrio: VIDRIO, marco: 0x353d42, nx: 2});

  // ---------- FORECOURT AND FENCE ----------
  const ZR = -1.4;
  caja(0, 4.4, 0, 0.05, ZR, 4.8, 'liso', 0xa0583f);
  techo(1.4, 2.7, ZR + 0.1, 4.0, 0.06, 'liso', 0x6d8a45);
  caja(4.4, 9, 0, 0.08, ZR, 0, 'liso', 0x64803f);
  caja(0, 0.12, 0, 2.0, ZR, 4.8, 'concreto', BLANCO);
  caja(8.86, 9, 0, 2.5, ZR, 0, 'concreto', BLANCO);
  cuad([8.8, 2.5, ZR - 0.05], [9, 2.62, ZR - 0.05], [9, 2.62, 0], [8.8, 2.5, 0], 'liso', 0xa9694a);
  // low white rough wall under the garden fence
  caja(4.4, 9, 0, 0.5, ZR - 0.05, ZR + 0.12, 'concreto', BLANCO);
  // posts
  for (const x of [0.0, 2.17, 4.36, 6.6, 8.86])
    caja(x, x + 0.1, 0, 2.45, ZR - 0.03, ZR + 0.07, 'metal', REJA);
  // rails
  for (const y of [0.14, 1.15, 2.12]) caja(0, 4.4, y, y + 0.07, ZR - 0.01, ZR + 0.05, 'metal', REJA);
  for (const y of [0.58, 2.12]) caja(4.4, 9, y, y + 0.08, ZR - 0.01, ZR + 0.05, 'metal', REJA);
  // bars with pointed tips
  for (let i = 1; i < 60; i++){
    const x = i * 0.15, y0 = x < 4.4 ? 0.1 : 0.5;
    caja(x - 0.014, x + 0.014, y0, 2.42, ZR, ZR + 0.03, 'metal', REJA);
    cuad([x - 0.035, 2.42, ZR + 0.015], [x, 2.38, ZR + 0.015], [x + 0.035, 2.42, ZR + 0.015], [x, 2.54, ZR + 0.015], 'metal', REJA);
  }
  // electricity meter on the right pier
  caja(8.8, 8.98, 1.1, 1.5, ZR - 0.09, ZR, 'metal', GRIS);

  // ---------- REAR ----------
  ventana('fondo', 0.7, 2.7, 3.5, 4.6, 15.2, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 3});
  ventana('fondo', 3.95, 5.05, 3.6, 4.5, 15.2, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2});
  ventana('fondo', 6.2, 8.2, 3.5, 4.6, 15.2, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 3});
  ventana('fondo', 3.9, 5.1, 0.1, 2.3, 15.2, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2});
  ventana('fondo', 1.0, 2.6, 0.9, 2.1, 23.5, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2});
  ventana('fondo', 6.4, 8.1, 0.9, 2.1, 19.3, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2});
  ventana('der', 17.0, 18.4, 0.9, 2.1, 3.5, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2});
  ventana('der', 20.4, 21.8, 0.9, 2.1, 3.5, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2});
  ventana('izq', 16.6, 18.0, 0.9, 2.1, 5.5, {vidrio: VIDRIO, marco: 0x3a3d3e, nx: 2});
}
