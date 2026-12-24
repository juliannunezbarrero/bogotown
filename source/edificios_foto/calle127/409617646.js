export const medidas = { ancho: 15.9, fondo: 7.5, alto: 3.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa65f42, LAD2 = 0x8c4c36, SALMON = 0xa8694f, NEGRO = 0x24211f;
  const TEJA = 0x7d7e7c, TEJA2 = 0x5f6160, CREMA = 0xcabf9f, VID = 0x39434a;

  // corrugated sheet: zigzag of narrow sloped strips
  function corrugado(x0, x1, ya, za, yb, zb, paso, h, c1, c2){
    const n = Math.round((x1 - x0) / paso), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', c1);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', c2);
    }
    cuad([x0, ya - 0.02, za], [x1, ya - 0.02, za], [x1, yb - 0.02, zb], [x0, yb - 0.02, zb], 'liso', 0x4d4a46);
  }

  // ground slab joining everything
  caja(0, 15.9, 0, 0.06, 0, 7.5, 'concreto', 0x77705f);

  // ---------- main single-storey house, set back behind the wall ----------
  const hx0 = 0.9, hx1 = 10.2, hz0 = 2.6, hz1 = 7.2;
  caja(hx0, hx1, 0, 2.5, hz0, hz1, 'liso', SALMON);
  caja(hx0 - 0.02, hx1 + 0.02, 0, 0.35, hz0 - 0.03, hz1 + 0.03, 'liso', 0x6f4336);
  for (const x of [hx0, hx1])
    cuad([x, 2.5, hz0], [x, 3.17, 4.9], [x, 2.5, hz1], [x, 2.5, 4.9], 'liso', SALMON);
  corrugado(0.6, 10.5, 2.35, 2.0, 3.2, 4.9, 0.24, 0.06, TEJA, TEJA2);
  corrugado(0.6, 10.5, 2.438, 7.5, 3.2, 4.9, 0.24, 0.06, TEJA, TEJA2);
  caja(0.6, 10.5, 3.17, 3.29, 4.8, 5.0, 'liso', 0x686a69);
  caja(0.6, 10.5, 2.24, 2.37, 2.02, 2.08, 'liso', 0x3d3834);
  for (let i = 0; i < 9; i++){
    const x = 1.0 + i * 1.13;
    caja(x, x + 0.08, 2.27, 2.37, 2.06, 2.62, 'liso', 0x3d3834);
  }
  // house front openings
  const vent = [[1.3, 2.7], [3.1, 4.4], [5.0, 6.3], [7.7, 9.0]];
  for (const [a, b] of vent){
    ventana('frente', a, b, 1.0, 2.05, hz0, {vidrio: VID, marco: 0xd2cdc0, nx: 4, ny: 2});
    caja(a - 0.08, b + 0.08, 0.9, 0.97, hz0 - 0.1, hz0 + 0.02, 'concreto', 0x9b8d7c);
  }
  caja(6.6, 7.45, 0.06, 2.1, hz0 - 0.05, hz0 + 0.02, 'metal', 0x3b302a);
  // inferred back and sides
  rejilla(1.3, 9.8, 1.0, 2.05, 5, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, hz1, {vidrio: VID, marco: 0xd2cdc0, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('izq', 4.2, 5.6, 1.0, 2.05, hx0, {vidrio: VID, marco: 0xd2cdc0, nx: 2});

  // ---------- street wall: leaning-look brick panels and fenced gaps ----------
  const H = 2.0;
  for (const [a, b] of [[0, 2.2], [4.35, 6.6], [8.75, 11.2]]){
    caja(a, b, 0, H, 0, 0.25, 'ladrillo', LAD);
    caja(a, b, H, H + 0.06, 0, 0.25, 'ladrillo', LAD2);
    pano('frente', a, b, 0, 0.12, -0.01, 'concreto', 0x6e5649);
  }
  for (const [a, b] of [[2.2, 4.35], [6.6, 8.75]]){
    caja(a, b, 0, 0.18, 0.03, 0.22, 'concreto', 0x7d7468);
    baranda('frente', a, b, 0.18, 0.12, {alto: 1.75, color: NEGRO, cada: 0.14});
    caja(a, b, 1.88, 1.95, 0.09, 0.15, 'metal', NEGRO);
    caja(a, a + 0.06, 0.1, 1.95, 0.08, 0.16, 'metal', NEGRO);
    caja(b - 0.06, b, 0.1, 1.95, 0.08, 0.16, 'metal', NEGRO);
  }
  // faded graffiti on the first panel
  const trazos = [[0.45, 1.15, 0.7, 1.3], [0.7, 1.3, 0.78, 1.05], [0.88, 1.08, 1.0, 1.32],
    [1.0, 1.32, 1.12, 1.08], [1.22, 1.1, 1.24, 1.36], [1.35, 1.34, 1.6, 1.36],
    [1.47, 1.35, 1.46, 1.1], [1.68, 1.1, 1.82, 1.36], [0.6, 0.93, 1.6, 0.99]];
  for (const [xa, ya, xb, yb] of trazos)
    cuad([xa, ya, -0.012], [xb, yb, -0.012], [xb + 0.035, yb + 0.035, -0.012], [xa + 0.035, ya + 0.035, -0.012], 'liso', 0x49302a);

  // perimeter walls
  caja(0, 0.2, 0, 1.9, 0.25, 7.5, 'ladrillo', LAD);
  caja(15.7, 15.9, 0, 1.9, 3.2, 7.5, 'ladrillo', LAD);
  caja(10.2, 15.7, 0, 1.9, 7.3, 7.5, 'ladrillo', LAD);
  caja(0.2, 0.9, 0, 1.9, 7.0, 7.2, 'ladrillo', LAD);

  // ---------- entrance pavilion on the right ----------
  // side wall of the passage
  caja(10.95, 11.2, 0, 2.15, 0.25, 3.2, 'ladrillo', LAD);
  // gatehouse
  caja(13.5, 15.85, 0, 2.15, 0, 3.2, 'ladrillo', LAD);
  pano('frente', 13.5, 15.85, 0, 0.12, -0.01, 'concreto', 0x6e5649);
  ventana('frente', 13.58, 14.65, 0.75, 2.0, 0, {vidrio: 0x2f383d, marco: NEGRO, nx: 5, ny: 3});
  ventana('der', 1.0, 2.2, 1.0, 1.95, 15.85, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('fondo', 14.0, 15.2, 1.0, 1.95, 3.2, {vidrio: VID, marco: NEGRO, nx: 3});
  caja(13.46, 13.52, 0.06, 2.0, 1.2, 2.05, 'metal', 0x3b302a);
  // cream ring beam
  caja(10.4, 15.88, 2.1, 2.36, -0.08, 0.2, 'concreto', CREMA);
  caja(10.95, 15.88, 2.1, 2.88, 3.0, 3.2, 'concreto', CREMA);
  for (const [a, b] of [[10.95, 11.15], [15.68, 15.88]]){
    caja(a, b, 2.1, 2.36, 0.2, 3.0, 'concreto', CREMA);
    for (const x of [a, b])
      cuad([x, 2.36, 0], [x, 2.36, 3.1], [x, 2.88, 3.1], [x, 2.44, 0], 'concreto', CREMA);
  }
  // roof: large-profile fibre-cement tiles, ends visible above the beam
  corrugado(10.3, 15.9, 2.39, -0.4, 2.93, 3.35, 0.4, 0.1, 0x9a978e, 0x74726c);
  for (let i = 0; i < 14; i++){
    const x = 10.45 + i * 0.4;
    caja(x, x + 0.1, 2.27, 2.385, -0.34, -0.06, 'concreto', 0xb3a98d);
  }
  // pale roofed link between house and pavilion
  caja(10.2, 11.2, 0, 2.5, 3.2, 6.6, 'liso', SALMON);
  caja(10.2, 11.35, 2.5, 2.6, 3.2, 6.75, 'concreto', 0xb9b8b0);
  ventana('der', 4.2, 5.6, 1.0, 2.05, 11.2, {vidrio: VID, marco: 0xd2cdc0, nx: 2});

  // dark metal gate, two leaves of vertical slats
  const g0 = 11.2, g1 = 13.5;
  for (const y of [0.12, 1.05, 1.95]) caja(g0, g1, y, y + 0.07, 0.1, 0.15, 'metal', NEGRO);
  for (const x of [g0, (g0 + g1) / 2 - 0.05, g1 - 0.1])
    caja(x, x + 0.1, 0.04, 2.12, 0.06, 0.18, 'metal', 0x1d1a18);
  for (let i = 0; i < 14; i++){
    const x = g0 + 0.14 + i * 0.152;
    caja(x, x + 0.085, 0.08, 2.04, 0.07, 0.11, 'metal', 0x302925);
  }
  caja(12.42, 12.54, 0.95, 1.12, 0.03, 0.1, 'metal', 0x55504a);
}
