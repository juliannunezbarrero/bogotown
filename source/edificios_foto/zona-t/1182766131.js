export const medidas = { ancho: 17.9, fondo: 22.4, alto: 26.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa5634a, LD = 0x8a4d39, LC = 0xb58a75, LP = 0x9a5a44;
  const MET = 0xa3a49d, OSC = 0x24211f, VID = 0x35454a, NEG = 0x1b1b1c;
  const N = 7, H = 2.8, S0 = 4.8, VH = 1.65, SOF = 3.5, ROOF = 23.8, TOP = 24.4;
  const sill = k => S0 + H * k;
  const head = k => S0 + H * k + VH;

  // ---------- GROUND FLOOR, FRONT VOLUME ----------
  caja(0.4, 4.6, 0, SOF, 1.2, 7, 'ladrillo', LP);
  caja(4.6, 6.0, 0, SOF, 2.4, 7, 'ladrillo', LP);
  caja(6.0, 7.0, 0, SOF, 1.2, 7, 'ladrillo', L);
  caja(7.0, 12.2, 0, SOF, 2.6, 7, 'ladrillo', LP);
  caja(12.2, 13.0, 0, SOF, 1.2, 7, 'ladrillo', L);
  ventana('frente', 1.2, 2.9, 0.9, 3.0, 1.2, {vidrio: 0x2a3436, marco: NEG, nx: 2});
  caja(1.1, 3.0, 0.75, 0.9, 1.08, 1.2, 'ladrillo', LD);
  ventana('frente', 4.75, 5.85, 0.5, 3.2, 2.4, {vidrio: 0x263032, marco: NEG});
  // soffit beneath the projecting storeys
  cuad([1.2, SOF, 0], [13, SOF, 0], [13, SOF, 2.6], [1.2, SOF, 2.6], 'liso', 0x7a5546);
  cuad([0.2, SOF, 1.1], [1.2, SOF, 1.1], [1.2, SOF, 2.2], [0.2, SOF, 2.2], 'liso', 0x7a5546);

  // entrance: steps, planters, glazing, timber door
  for (let i = 0; i < 6; i++) {
    const y = 0.17 * (i + 1), z = -1.4 + 0.3 * i;
    caja(6.2, 12.2, 0.17 * i, y, z, 2.6, 'ladrillo', i % 2 ? 0x8b4f3d : 0x945641);
    pano('frente', 6.2, 12.2, y - 0.05, y, z - 0.01, 'ladrillo', 0x6f3c30);
  }
  caja(5.2, 6.2, 0, 1.2, -1.45, 1.2, 'ladrillo', L);
  caja(5.2, 6.2, 1.2, 1.28, -1.45, 1.2, 'ladrillo', LD);
  caja(12.2, 13.0, 0, 1.2, -1.45, 1.2, 'ladrillo', L);
  caja(12.2, 13.0, 1.2, 1.28, -1.45, 1.2, 'ladrillo', LD);
  ventana('frente', 7.05, 10.1, 1.02, 3.4, 2.6, {vidrio: 0x3a4646, marco: 0x4a3a34, ny: 4});
  caja(10.1, 11.65, 1.02, 3.45, 2.5, 2.6, 'liso', 0x4d2620);
  pano('frente', 10.86, 10.89, 1.05, 3.42, 2.49, 'liso', 0x2b1411);
  caja(10.72, 10.78, 1.9, 2.25, 2.44, 2.5, 'metal', 0xb0a890);
  ventana('frente', 11.68, 12.17, 1.02, 3.4, 2.6, {vidrio: 0x3a4646, marco: 0x4a3a34, ny: 2});
  // handrail
  caja(7.9, 7.96, 0.1, 1.1, -1.3, -1.24, 'metal', NEG);
  caja(7.9, 7.96, 1.0, 1.98, 0.3, 0.36, 'metal', NEG);
  inclinado(7.88, 7.98, 1.1, -1.3, 1.98, 0.36, 'metal', NEG);
  cuad([7.9, 1.0, -1.3], [7.9, 1.1, -1.3], [7.9, 1.98, 0.36], [7.9, 1.88, 0.36], 'metal', NEG);
  cuad([7.96, 1.0, -1.3], [7.96, 1.1, -1.3], [7.96, 1.98, 0.36], [7.96, 1.88, 0.36], 'metal', NEG);

  // ---------- UPPER STOREYS, FRONT VOLUME ----------
  caja(1.3, 12.8, SOF, ROOF, 0.3, 7, 'liso', 0x55534e);
  caja(0.5, 1.3, SOF, ROOF, 1.3, 7, 'liso', 0x55534e);
  // solid side walls behind the glazed corners
  caja(0.2, 0.6, SOF, ROOF, 2.2, 7, 'ladrillo', L);
  caja(12.7, 13.0, SOF, ROOF, 1.3, 7, 'ladrillo', L);

  const tri = (y, mat, col) =>
    cuad([1.2, y, 1.1], [0.2, y, 1.1], [0.7, y, 0.55], [1.2, y, 0], mat, col);
  const banda = (y0, y1) => {
    caja(1.2, 13.0, y0, y1, 0, 1.3, 'ladrillo', L);
    caja(0.2, 1.2, y0, y1, 1.1, 2.2, 'ladrillo', L);
    cuad([0.2, y0, 1.1], [1.2, y0, 0], [1.2, y1, 0], [0.2, y1, 1.1], 'ladrillo', L);
    tri(y0, 'ladrillo', LD);
    tri(y1, 'ladrillo', LD);
    cuad([1.2, y0, 0], [13, y0, 0], [13, y0, 0.3], [1.2, y0, 0.3], 'ladrillo', LD);
  };
  const hiladas = (y0, y1) => {
    pano('frente', 1.2, 13.0, y1 - 0.2, y1, -0.012, 'ladrillo', LD);
    pano('frente', 1.2, 13.0, y0, y0 + 0.2, -0.012, 'ladrillo', LD);
  };
  for (let k = 0; k < N; k++) {
    const y0 = k === 0 ? SOF : head(k - 1);
    banda(y0, sill(k));
    hiladas(y0, sill(k));
  }
  banda(head(N - 1), ROOF);
  hiladas(head(N - 1), TOP);

  for (let k = 0; k < N; k++) {
    const a = sill(k), b = head(k);
    // three large panes separated by narrow opening casements
    ventana('frente', 1.32, 6.0, a, b, 0.3, {vidrio: 0x2d3a3d, marco: MET, nx: 2, grosor: 0.05});
    ventana('frente', 6.0, 6.4, a, b, 0.3, {vidrio: 0x596466, marco: MET, grosor: 0.09});
    ventana('frente', 6.4, 9.2, a, b, 0.3, {vidrio: k === 2 ? 0x9fb0ae : 0x3b494b, marco: MET});
    ventana('frente', 9.2, 9.6, a, b, 0.3, {vidrio: 0x4a5557, marco: MET, grosor: 0.09});
    ventana('frente', 9.6, 10.0, a, b, 0.3, {vidrio: 0x4a5557, marco: MET, grosor: 0.09});
    ventana('frente', 10.0, 12.78, a, b, 0.3, {vidrio: k === 0 ? 0x8b9ba3 : 0x4b5c60, marco: MET, nx: 2, grosor: 0.05});
    if (k === 0) pano('frente', 6.5, 9.1, b - 0.42, b - 0.08, 0.27, 'liso', 0xb9b9aa);
    if (k === 1) pano('frente', 6.5, 9.1, a + 0.2, a + 0.27, 0.27, 'metal', 0xc5c6bf);
    // open casement leaves
    const hoja = (x, dx) => {
      const y0 = a + 0.06, y1 = b - 0.06, zf = -0.12;
      cuad([x, y0, 0.28], [x + dx, y0, zf], [x + dx, y1, zf], [x, y1, 0.28], 'vidrio', 0x66757a);
      caja(x + dx - 0.03, x + dx + 0.03, a, b, zf - 0.03, zf + 0.03, 'metal', 0xc2c3bc);
    };
    hoja(6.05, -0.14);
    if (k % 2 === 0) hoja(9.95, 0.12);
    if (k % 3 !== 2) hoja(9.25, -0.1);
    // chamfered glazed left corner and its return
    cuad([0.5, a, 1.3], [1.3, a, 0.3], [1.3, b, 0.3], [0.5, b, 1.3], 'vidrio', 0x6b7c80);
    caja(1.25, 1.34, a, b, 0.24, 0.33, 'metal', MET);
    caja(0.46, 0.55, a, b, 1.25, 1.34, 'metal', MET);
    ventana('izq', 1.34, 2.18, a, b, 0.5, {vidrio: 0x7e8d90, marco: MET});
    // glazed return at the right corner
    ventana('der', 0.34, 1.28, a, b, 12.8, {vidrio: 0x5c6b6e, marco: MET});
    // narrow windows on the right flank
    ventana('der', 4.1, 4.75, a, b, 13.0, {vidrio: VID, marco: 0x6f6d68});
    ventana('der', 5.35, 6.0, a, b, 13.0, {vidrio: VID, marco: 0x6f6d68});
  }

  // ---------- LEFT SIDE: garage base with terrace, set-back wall ----------
  caja(0.45, 1.4, 0, 3.6, 7, 11.95, 'ladrillo', LP);
  pano('izq', 7.5, 11.2, 0, 2.6, 0.43, 'liso', OSC);
  caja(0.41, 0.45, 2.6, 2.8, 7.3, 11.4, 'ladrillo', LD);
  baranda('izq', 7.05, 11.9, 3.6, 0.55, {alto: 1.7, color: NEG, cada: 0.16});

  // ---------- MIDDLE AND REAR VOLUMES ----------
  caja(1.4, 13.0, 0, ROOF, 7, 12, 'ladrillo', L);
  caja(1.55, 13.0, 0, ROOF, 12, 17.1, 'ladrillo', L);
  caja(0.15, 12.35, 0, ROOF, 17.1, 22.2, 'ladrillo', L);
  for (let k = 0; k < N; k++) {
    const a = sill(k), b = head(k);
    ventana('izq', 8.2, 9.8, a, b, 1.4, {vidrio: VID, marco: 0x6f6d68, nx: 2});
    caja(1.25, 1.4, a - 0.16, a, 8.0, 10.0, 'ladrillo', LD);
    ventana('izq', 13.6, 15.2, a, b, 1.55, {vidrio: VID, marco: 0x6f6d68, nx: 2});
  }
  rejilla(0.6, 11.9, S0 - 0.55, S0 - 0.55 + H * N, 4, N, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.55, y0 + 0.55 + VH, 22.2, {vidrio: VID, marco: MET, nx: 2});
  }, {margenX: 0, margenY: 0});
  ventana('fondo', 1.5, 4.5, 0.9, 2.7, 22.2, {vidrio: VID, marco: MET, nx: 3});
  ventana('fondo', 7.5, 10.5, 0.1, 2.7, 22.2, {vidrio: VID, marco: MET, nx: 3});

  // ---------- SET-BACK RIGHT WING ----------
  const WS = 3.3, WZ = 6.4;
  caja(13.0, 17.2, WS, ROOF, WZ, 15.2, 'ladrillo', LC);
  caja(13.0, 17.2, 0, WS, 8.2, 15.2, 'ladrillo', LP);
  caja(16.8, 17.2, 0, WS, WZ, 8.2, 'ladrillo', L);
  cuad([13, WS, WZ], [17.2, WS, WZ], [17.2, WS, 8.2], [13, WS, 8.2], 'liso', 0x5e463c);
  pano('frente', 13.0, 16.8, 0, WS, 8.17, 'liso', OSC);
  pano('frente', 13.0, 17.2, WS, WS + 0.2, WZ - 0.012, 'ladrillo', LD);
  // garage gate
  for (let i = 0; i <= 20; i++) {
    const x = 13.02 + i * 0.186;
    caja(x, x + 0.05, 0, WS, 6.85, 6.9, 'metal', 0x3a2c26);
  }
  caja(13.0, 16.8, 0.1, 0.2, 6.83, 6.92, 'metal', 0x3a2c26);
  caja(13.0, 16.8, 2.75, 2.85, 6.83, 6.92, 'metal', 0x3a2c26);
  caja(13.0, 16.8, WS - 0.1, WS, 6.83, 6.92, 'metal', 0x3a2c26);
  for (let k = 0; k < N; k++) {
    const a = sill(k), b = head(k);
    ventana('frente', 14.95, 16.85, a, b, WZ, {vidrio: k === 0 ? 0x2b3233 : 0x4c5a5d, marco: 0x5a5650});
    if (k > 0) pano('frente', 15.03, 16.77, b - (k % 2 ? 0.75 : 0.45), b - 0.08, WZ - 0.03, 'liso', 0xc9c6bc);
    caja(14.9, 16.9, a + 0.28, a + 0.33, WZ - 0.08, WZ, 'metal', 0x5a5650);
    caja(14.85, 16.95, a - 0.15, a, WZ - 0.09, WZ, 'ladrillo', LD);
    pano('frente', 14.85, 16.95, b, b + 0.2, WZ - 0.012, 'ladrillo', LD);
    ventana('fondo', 14.2, 16.2, a, b, 15.2, {vidrio: VID, marco: MET, nx: 2});
  }

  // ---------- ROOF ----------
  const R = 0x8d8a84, t = 0.22, yr = ROOF + 0.02;
  techo(1.2, 13.0, 0, 7, yr, 'concreto', R);
  techo(0.2, 1.2, 1.1, 7, yr, 'concreto', R);
  techo(1.4, 13.0, 7, 12, yr, 'concreto', R);
  techo(1.55, 13.0, 12, 17.1, yr, 'concreto', R);
  techo(0.15, 12.35, 17.1, 22.2, yr, 'concreto', R);
  techo(13.0, 17.2, WZ, 15.2, yr, 'concreto', R);
  const pret = (x0, x1, z0, z1, c) => caja(x0, x1, ROOF, TOP, z0, z1, 'ladrillo', c || L);
  pret(1.2, 13.0, 0, t);
  cuad([0.2, ROOF, 1.1], [1.2, ROOF, 0], [1.2, TOP, 0], [0.2, TOP, 1.1], 'ladrillo', L);
  cuad([0.42, ROOF, 1.2], [1.3, ROOF, t], [1.3, TOP, t], [0.42, TOP, 1.2], 'ladrillo', L);
  cuad([0.2, TOP, 1.1], [1.2, TOP, 0], [1.3, TOP, t], [0.42, TOP, 1.2], 'ladrillo', LD);
  pret(0.2, 0.2 + t, 1.1, 7);
  pret(0.2 + t, 1.4 + t, 7 - t, 7);
  pret(1.4, 1.4 + t, 7, 12);
  pret(1.55, 1.55 + t, 12, 17.1);
  pret(0.15, 1.55 + t, 17.1, 17.1 + t);
  pret(0.15, 0.15 + t, 17.1 + t, 22.2);
  pret(0.15 + t, 12.35, 22.2 - t, 22.2);
  pret(12.35 - t, 12.35, 17.1, 22.2 - t);
  pret(12.35 - t, 13.0, 17.1 - t, 17.1);
  pret(13.0 - t, 13.0, 15.2, 17.1 - t);
  pret(13.0, 17.2, 15.2 - t, 15.2, LC);
  pret(17.2 - t, 17.2, WZ + t, 15.2 - t, LC);
  pret(13.0, 17.2, WZ, WZ + t, LC);
  pret(13.0 - t, 13.0, t, WZ + t);
  // lift and stair housing
  caja(5.2, 9.6, ROOF, 26.25, 9.2, 13.6, 'ladrillo', LP);
  caja(5.1, 9.7, 26.25, 26.4, 9.1, 13.7, 'concreto', 0x9a968e);
  ventana('izq', 10.4, 11.6, 24.9, 25.7, 5.2, {vidrio: VID, marco: MET});
  caja(8.1, 9.0, ROOF, 25.9, 9.14, 9.2, 'metal', 0x5b5a57);
}
