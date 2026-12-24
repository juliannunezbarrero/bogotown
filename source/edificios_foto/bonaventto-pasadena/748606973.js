export const medidas = { ancho: 26.9, fondo: 21.4, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, LATERAL = 0xc9cacb, FASCIA = 0xcfcdc1, PIEDRA = 0xb9aa8c;
  const LADR = 0xb08a63, TEJA = 0x8f5b43, MADERA = 0x3a271d, OSCURO = 0x3b3733;
  const VID = 0x5f7078, CORT = 0x9aa3a3, LOSA = 0x99968e;

  // ---------- LEFT HOUSE: tan brick, gabled front ----------
  const zb = 0.75, zf = 15, xr = 12.7, xp = 5.4, ya = 6.3, yp = 8.85;
  caja(0, xr, 0, 2.75, zb, zf, 'liso', 0xa39a8e);
  caja(0, xr, 2.75, ya, zb, zf, 'ladrillo', LADR);
  caja(0, xr, 2.65, 2.9, 0.63, zb, 'concreto', 0xc2b8a6);
  for (const z of [zb, zf]) {
    cuad([0, ya, z], [xr, ya, z], [xp, yp, z], [xp / 2, (ya + yp) / 2, z], 'ladrillo', LADR);
  }
  // tiled roof slopes and front verge boards
  cuad([0, ya + 0.08, 0.63], [xp, yp + 0.08, 0.63], [xp, yp + 0.08, zf], [0, ya + 0.08, zf], 'ladrillo', TEJA);
  cuad([xp, yp + 0.08, 0.63], [xr, ya + 0.08, 0.63], [xr, ya + 0.08, zf], [xp, yp + 0.08, zf], 'ladrillo', TEJA);
  cuad([0, ya - 0.14, 0.63], [xp, yp - 0.14, 0.63], [xp, yp + 0.08, 0.63], [0, ya + 0.08, 0.63], 'liso', 0x6b5040);
  cuad([xp, yp - 0.14, 0.63], [xr, ya - 0.14, 0.63], [xr, ya + 0.08, 0.63], [xp, yp + 0.08, 0.63], 'liso', 0x6b5040);
  // openings
  ventana('frente', 0.9, 4.3, 0.8, 2.35, zb, {vidrio: VID, marco: OSCURO, nx: 4});
  caja(5.2, 6.4, 0, 2.3, 0.69, zb, 'liso', MADERA);
  ventana('frente', 6.5, 7.1, 0.3, 2.3, zb, {vidrio: VID, marco: OSCURO, ny: 3});
  caja(8.3, 11.8, 0, 2.4, 0.69, zb, 'metal', 0x6d655c);
  for (let i = 1; i < 7; i++) caja(8.3 + i * 0.5 - 0.02, 8.3 + i * 0.5 + 0.02, 0, 2.4, 0.66, 0.69, 'metal', 0x4d4842);
  ventana('frente', 1.0, 4.4, 3.8, 5.45, zb, {vidrio: VID, marco: OSCURO, nx: 4});
  ventana('frente', 5.4, 6.7, 3.8, 5.45, zb, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('frente', 8.1, 11.5, 3.8, 5.45, zb, {vidrio: VID, marco: OSCURO, nx: 4});
  ventana('frente', 4.7, 6.1, 6.7, 7.8, zb, {vidrio: VID, marco: OSCURO, nx: 2});

  // ---------- WHITE HOUSE, LEFT UNIT ----------
  const A = 12.7, B = 16.9, C = 20.6, D = 26.8;
  caja(A, C, 0, 2.6, 3.0, zf, 'liso', BLANCO);
  caja(A, C, 2.6, 2.9, 2.0, 4.1, 'liso', BLANCO);
  caja(A, B, 2.9, 5.6, 4.0, zf, 'liso', BLANCO);
  caja(A, C, 2.6, 2.9, 4.1, zf, 'liso', BLANCO);
  caja(B, C, 2.9, 5.6, 2.1, zf, 'liso', BLANCO);
  caja(A, C, 5.6, 6.25, 1.7, zf, 'concreto', FASCIA);
  caja(A, B, 5.52, 5.6, 1.85, 4.0, 'liso', 0x5a4032);
  caja(A, C, 6.25, 6.31, 1.64, 1.95, 'liso', 0xe0dfd8);
  // balcony
  baranda('frente', A + 0.05, B - 0.03, 2.9, 2.08, {alto: 0.95, color: 0xf0f0ee, cada: 0.2});
  ventana('frente', 13.0, 14.8, 3.1, 5.2, 4.0, {vidrio: CORT, marco: OSCURO, nx: 3});
  caja(15.2, 16.3, 2.9, 5.2, 3.93, 4.0, 'liso', MADERA);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++)
    pano('frente', 15.32 + i * 0.47, 15.7 + i * 0.47, 3.05 + j * 0.53, 3.45 + j * 0.53, 3.92, 'liso', 0x54382a);
  // projecting upper bay with wide window
  ventana('frente', 17.05, 20.45, 3.65, 5.5, 2.1, {vidrio: CORT, marco: OSCURO, nx: 4});
  caja(B, C, 3.5, 3.6, 2.0, 2.1, 'liso', 0xf3f2ee);
  // ground floor
  ventana('frente', 13.0, 16.6, 0.65, 2.35, 3.0, {vidrio: CORT, marco: 0xdcdcd8, nx: 5});
  caja(17.05, 18.1, 0, 2.1, 2.94, 3.0, 'liso', 0xf4f4f1);
  ventana('frente', 17.25, 17.9, 0.5, 1.9, 2.94, {vidrio: VID, marco: 0xe8e8e4, nx: 4, grosor: 0.04, saliente: 0.03});
  pano('frente', 17.4, 17.75, 2.25, 2.4, 2.97, 'liso', 0x25262a);
  caja(18.6, 20.3, 0, 2.3, 2.93, 3.0, 'liso', MADERA);
  rejilla(18.7, 20.2, 0.1, 2.2, 4, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 2.92, 'liso', 0x54382a);
  }, {margenX: 0.05, margenY: 0.05});
  pano('frente', 19.2, 19.55, 2.38, 2.53, 2.97, 'liso', 0x25262a);

  // ---------- WHITE HOUSE, RIGHT UNIT ----------
  caja(C, D, 0, 5.6, 3.0, zf, 'liso', LATERAL);
  caja(22.6, D, 2.6, 5.6, 0.85, 3.0, 'liso', BLANCO);
  caja(22.6, 24.4, 0, 2.6, 1.3, 3.0, 'concreto', PIEDRA);
  caja(C, D, 5.6, 6.3, 1.7, zf, 'concreto', FASCIA);
  caja(22.2, D, 5.6, 6.3, 0.65, 1.7, 'concreto', FASCIA);
  cuad([C, 5.6, 1.7], [22.2, 5.6, 0.65], [22.2, 6.3, 0.65], [C, 6.3, 1.7], 'concreto', FASCIA);
  for (const y of [5.6, 6.3])
    cuad([C, y, 1.7], [22.2, y, 0.65], [22.2, y, 1.7], [21.4, y, 1.7], 'concreto', FASCIA);
  // concave stone wall
  const pt = (t, y, k) => [C + 2 * k * Math.sin(t), y, 0.85 + 2.15 * k * Math.cos(t)];
  const N = 10, H = Math.PI / 2;
  for (let i = 0; i < N; i++) {
    const t0 = H * i / N, t1 = H * (i + 1) / N;
    cuad(pt(t0, 0, 1), pt(t1, 0, 1), pt(t1, 5.6, 1), pt(t0, 5.6, 1), 'concreto', PIEDRA);
  }
  caja(22.6, 22.7, 0, 2.6, 0.85, 1.3, 'concreto', PIEDRA);
  // slit windows on the curved wall
  const rendija = (t0, t1, y0, y1) => {
    cuad(pt(t0 - 0.03, y0 - 0.06, 0.985), pt(t1 + 0.03, y0 - 0.06, 0.985), pt(t1 + 0.03, y1 + 0.06, 0.985), pt(t0 - 0.03, y1 + 0.06, 0.985), 'liso', OSCURO);
    cuad(pt(t0, y0, 0.97), pt(t1, y0, 0.97), pt(t1, y1, 0.97), pt(t0, y1, 0.97), 'vidrio', 0x3e474c);
  };
  rendija(1.2, 1.38, 3.1, 5.45);
  rendija(0.9, 1.06, 0.9, 2.5);
  // wall lamps
  for (const [t, y] of [[0.5, 4.2], [0.35, 2.3], [1.3, 2.2]]) {
    const p = pt(t, y, 0.97);
    caja(p[0] - 0.09, p[0] + 0.09, y - 0.15, y + 0.15, p[2] - 0.09, p[2] + 0.09, 'metal', 0x25221f);
  }
  // upper wide window with sill
  ventana('frente', 23.3, 26.45, 3.55, 5.3, 0.85, {vidrio: CORT, marco: OSCURO, nx: 4});
  caja(23.2, 26.55, 3.42, 3.5, 0.72, 0.85, 'liso', 0xd6d5d0);
  // recessed entrance under the overhang
  caja(24.6, 26.4, 0, 2.35, 2.93, 3.0, 'liso', MADERA);
  rejilla(24.7, 26.3, 0.1, 2.25, 4, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 2.92, 'liso', 0x54382a);
  }, {margenX: 0.05, margenY: 0.05});
  caja(25.4, 25.65, 2.45, 2.6, 2.0, 2.25, 'metal', 0x25221f);
  // blank grey-white side wall
  pano('der', 0.85, 3.0, 2.6, 5.6, 26.81, 'liso', LATERAL);
  pano('der', 0.65, zf, 5.6, 6.15, 26.81, 'liso', LATERAL);

  // ---------- ROOF OF THE WHITE HOUSE ----------
  techo(A, C, 1.95, zf, 6.27, 'concreto', LOSA);
  techo(C, D, 1.7, zf, 6.32, 'concreto', LOSA);
  caja(C - 0.1, C + 0.1, 6.25, 6.5, 2.2, zf, 'liso', BLANCO);
  caja(17.6, 18.9, 6.25, 6.65, 6.5, 8.0, 'liso', 0x6b5040);
  caja(23.6, D, 6.3, 6.85, 12.6, zf, 'liso', LATERAL);
  // water tank
  const cx = 25.2, cz = 13.8, r = 0.65;
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
    const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
    cuad([x0, 6.85, z0], [x1, 6.85, z1], [x1, 7.9, z1], [x0, 7.9, z0], 'liso', 0x8f8e86);
    cuad([x0, 7.9, z0], [x1, 7.9, z1], [(x1 + cx) / 2, 7.98, (z1 + cz) / 2], [cx, 8.05, cz], 'liso', 0xa3a299);
  }
  // antenna
  caja(24.0, 24.05, 6.85, 8.1, 13.0, 13.05, 'metal', 0x777777);
  caja(23.65, 24.4, 7.9, 7.94, 13.0, 13.04, 'metal', 0x777777);

  // ---------- REAR ----------
  caja(0, 6.2, 0, 2.8, zf, 21.3, 'liso', 0xb9b0a2);
  techo(0, 6.2, zf, 21.3, 2.83, 'concreto', LOSA);
  caja(16.6, D, 0, 2.8, zf, 21.3, 'liso', BLANCO);
  inclinado(16.6, D, 3.3, zf, 2.83, 21.3, 'ladrillo', TEJA);
  for (const x of [16.6, D])
    cuad([x, 2.8, zf], [x, 2.8, 21.3], [x, 2.83, 21.3], [x, 3.3, zf], 'liso', BLANCO);
  ventana('fondo', 1.2, 4.8, 0.9, 2.3, 21.3, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('fondo', 17.6, 20.4, 0.9, 2.3, 21.3, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('fondo', 22.4, 25.6, 0.9, 2.3, 21.3, {vidrio: VID, marco: OSCURO, nx: 3});
  for (const [a, b] of [[1.2, 4.2], [7.6, 10.8], [13.4, 16.0], [17.4, 20.0], [21.6, 25.6]])
    ventana('fondo', a, b, 3.8, 5.2, zf, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('fondo', 7.4, 9.8, 0.2, 2.3, zf, {vidrio: VID, marco: OSCURO, nx: 3});
  ventana('fondo', 13.4, 15.8, 0.2, 2.3, zf, {vidrio: VID, marco: OSCURO, nx: 3});
}
