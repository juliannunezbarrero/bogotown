export const medidas = { ancho: 23.1, fondo: 13.8, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5f48, LAD2 = 0x87513e, CREMA = 0xd3c296, CREMA2 = 0xb9a878;
  const CONC = 0xa79f90, GRIS = 0x77746e, VID = 0x6f8796, MARCO = 0x3c3b39;
  const B = 2.5, H = 2.65, N = 5, T = B + H * N; // T = 15.75
  const ZF = 0.46;

  // ---------- main volumes, raised over the open ground floor ----------
  caja(4.7, 17.6, B, T, ZF, 13.7, 'liso', CREMA);
  caja(1.05, 4.7, B, T + 0.5, 1.25, 11.95, 'ladrillo', LAD);
  caja(0.06, 1.05, B, T + 0.5, 7.85, 11.95, 'ladrillo', LAD);
  caja(17.6, 21.68, B, T + 0.7, 1.15, 11.55, 'ladrillo', LAD);
  caja(21.68, 22.1, B, T + 0.7, 8.6, 11.55, 'ladrillo', LAD);

  // undersides of the raised volumes
  const bajo = (x0, x1, z0, z1) =>
    cuad([x0, B, z0], [x1, B, z0], [x1, B, z1], [x0, B, z1], 'concreto', CONC);
  bajo(4.7, 17.6, ZF, 13.7);
  bajo(1.05, 4.7, 1.25, 11.95);
  bajo(0.06, 1.05, 7.85, 11.95);
  bajo(17.6, 21.68, 1.15, 11.55);
  bajo(21.68, 22.1, 8.6, 11.55);

  // ---------- ground floor: columns, recessed core, brick base ----------
  for (const x of [4.75, 8.0, 11.2, 14.3, 17.2]) {
    for (const z of [0.9, 4.4, 13.2]) {
      caja(x, x + 0.4, 0, B, z, z + 0.4, 'concreto', CONC);
    }
  }
  for (const x of [18.6, 21.2]) {
    for (const z of [1.3, 5.0, 11.0]) {
      caja(x, x + 0.4, 0, B, z, z + 0.4, 'concreto', CONC);
    }
  }
  caja(1.1, 1.9, 0, B, 1.3, 11.9, 'ladrillo', LAD2);
  caja(0.1, 1.1, 0, B, 7.9, 11.9, 'ladrillo', LAD2);
  caja(3.9, 4.6, 0, B, 1.3, 2.2, 'ladrillo', LAD2);
  caja(6.5, 16.2, 0, B, 6.2, 12.6, 'liso', CREMA2);
  caja(16.2, 20.4, 0, B, 7.2, 11.4, 'ladrillo', LAD2);
  // lobby entrance and glazing in the recessed core
  ventana('frente', 10.2, 12.4, 0.05, 2.25, 6.2, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 7.1, 9.3, 0.9, 2.2, 6.2, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 13.3, 15.5, 0.9, 2.2, 6.2, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 8.2, 10.0, 0.9, 2.1, 12.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 12.4, 14.2, 0.9, 2.1, 12.6, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- main cream facade ----------
  // [x0, x1, vertical divisions]: irregular mix of wide and slot windows
  const vf = [
    [4.98, 6.2, 2], [7.6, 8.12, 1], [8.95, 9.4, 1],
    [10.7, 11.3, 1], [12.2, 12.95, 1], [15.75, 17.15, 2]
  ];
  // lower edge beam
  caja(4.7, 17.6, B, B + 0.16, ZF - 0.04, ZF + 0.1, 'liso', CREMA2);
  for (let k = 0; k < N; k++) {
    const y = B + k * H;
    for (const [a, b, n] of vf) {
      ventana('frente', a, b, y + 1.0, y + 2.35, ZF, {vidrio: VID, marco: MARCO, nx: n, grosor: 0.06, saliente: 0.05});
    }
    // fine joints of the cream cladding
    if (k > 0) pano('frente', 4.7, 17.6, y - 0.025, y + 0.025, ZF - 0.012, 'liso', CREMA2);
    pano('frente', 4.7, 17.6, y + 0.78, y + 0.795, ZF - 0.01, 'liso', CREMA2);
  }

  // ---------- brick crown over the cream facade ----------
  caja(4.7, 17.6, T, T + 0.9, ZF, ZF + 0.25, 'ladrillo', LAD);
  caja(4.7, 17.6, T, T + 0.9, 13.45, 13.7, 'ladrillo', LAD);
  caja(4.7, 4.95, T, T + 0.9, ZF + 0.25, 13.45, 'ladrillo', LAD);
  caja(17.35, 17.6, T, T + 0.9, ZF + 0.25, 13.45, 'ladrillo', LAD);
  techo(4.95, 17.35, ZF + 0.25, 13.45, T + 0.03, 'concreto', GRIS);
  // copings
  caja(4.7, 17.6, T + 0.9, T + 0.97, ZF - 0.03, ZF + 0.28, 'concreto', CONC);
  caja(4.7, 17.6, T + 0.9, T + 0.97, 13.42, 13.73, 'concreto', CONC);
  // side wing roofs
  techo(1.15, 4.7, 1.35, 11.85, T + 0.52, 'concreto', GRIS);
  techo(17.6, 21.58, 1.25, 11.45, T + 0.72, 'concreto', GRIS);

  // stair / lift tower with slanted brick top, stepping up near the right
  const tx0 = 14.1, tx1 = 17.3, tz0 = 0.75, tz1 = 5.6, ty0 = 16.9, ty1 = 17.68;
  caja(tx0, tx1, T, ty0, tz0, tz1, 'ladrillo', LAD);
  cuad([tx0, ty0, tz0], [tx1, ty0, tz0], [tx1, ty1, tz0], [tx0, ty0 + 0.1, tz0], 'ladrillo', LAD);
  cuad([tx0, ty0, tz1], [tx1, ty0, tz1], [tx1, ty1, tz1], [tx0, ty0 + 0.1, tz1], 'ladrillo', LAD);
  cuad([tx1, ty0, tz0], [tx1, ty0, tz1], [tx1, ty1, tz1], [tx1, ty1, tz0], 'ladrillo', LAD);
  cuad([tx0, ty0, tz0], [tx0, ty0, tz1], [tx0, ty0 + 0.1, tz1], [tx0, ty0 + 0.1, tz0], 'ladrillo', LAD);
  cuad([tx0, ty0 + 0.1, tz0], [tx1, ty1, tz0], [tx1, ty1, tz1], [tx0, ty0 + 0.1, tz1], 'concreto', GRIS);
  // rear water tank room
  caja(7.2, 10.4, T, T + 1.5, 8.2, 11.4, 'ladrillo', LAD2);
  techo(7.2, 10.4, 8.2, 11.4, T + 1.52, 'concreto', GRIS);

  // ---------- sides and back ----------
  for (let k = 0; k < N; k++) {
    const y = B + k * H, o = {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04};
    const s = {vidrio: VID, marco: MARCO, saliente: 0.04};
    // left
    ventana('izq', 2.6, 4.2, y + 0.95, y + 2.3, 1.05, o);
    ventana('izq', 5.5, 6.3, y + 0.95, y + 2.3, 1.05, s);
    ventana('izq', 9.1, 10.7, y + 0.95, y + 2.3, 0.06, o);
    // right
    ventana('der', 2.5, 4.1, y + 0.95, y + 2.3, 21.68, o);
    ventana('der', 5.6, 6.4, y + 0.95, y + 2.3, 21.68, s);
    ventana('der', 9.3, 10.8, y + 0.95, y + 2.3, 22.1, o);
    // back
    rejilla(5.2, 17.1, y + 0.95, y + 2.3, 5, 1, (a, b, c, d, i) => {
      ventana('fondo', a, b, c, d, 13.7, i % 2 ? s : o);
    }, {margenX: 0.5, margenY: 0});
    ventana('fondo', 1.8, 3.4, y + 0.95, y + 2.3, 11.95, o);
    ventana('fondo', 19.2, 20.8, y + 0.95, y + 2.3, 11.55, o);
    if (k > 0) pano('fondo', 4.7, 17.6, y - 0.025, y + 0.025, 13.712, 'liso', CREMA2);
  }
}
