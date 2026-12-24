export const medidas = { ancho: 20.0, fondo: 39.8, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe3e3e4, BEI = 0xcbc1b7, VID = 0x4a545b, MAR = 0x2f2d2c;
  const MAD = 0x6b4030, TECHO = 0x8d8b87, GRIS = 0xb9b9b8, ZOC = 0x8a7f78, CORT = 0x8f9490;
  const X0 = 0.08, X1 = 19.9;      // side walls
  const C0 = 6.8, C1 = 13.4;       // central projecting bay
  const ZB = -1.0;                 // front plane of the bay
  const ZF = 11;                   // depth of front block
  const S = [1.55, 4.3, 7.0, 9.7, 12.4]; // window sills per storey
  const H = 1.5;

  // ---------- FRONT BLOCK ----------
  caja(X0, X1, 0, 12.4, 0, ZF, 'liso', BL);
  // left bay, fifth storey
  caja(X0, C0, 12.4, 14.65, 0, ZF, 'liso', BL);
  caja(X0, C0, 14.65, 14.8, -0.08, ZF, 'liso', GRIS);
  // central bay: projecting on storeys 2 to 5, taller than the sides
  caja(C0, C1, 3.7, 15.1, ZB, 0, 'liso', BEI);
  caja(C0, C1, 12.4, 15.1, 0, ZF, 'liso', BL);
  cuad([C0, 3.7, ZB], [C1, 3.7, ZB], [C1, 3.7, 0], [C0, 3.7, 0], 'liso', BEI);
  caja(C0 - 0.1, C1 + 0.1, 15.1, 15.28, ZB - 0.1, ZF, 'liso', GRIS);
  pano('frente', C0, C1, 14.15, 15.1, ZB - 0.015, 'liso', BL);
  techo(C0 + 0.2, C1 - 0.2, ZB + 0.2, ZF - 0.2, 15.3, 'concreto', TECHO);
  techo(X0 + 0.2, C0 - 0.15, 0.2, ZF - 0.2, 14.82, 'concreto', TECHO);

  // stone plinth
  caja(X0, X1, 0, 0.65, -0.07, 0, 'concreto', ZOC);

  // ---------- LEFT BAY WINDOWS ----------
  for (let f = 0; f < 5; f++) {
    ventana('frente', 0.65, 6.3, S[f], S[f] + H, 0, {vidrio: VID, marco: MAR, nx: 2});
    if (f > 0 && f < 4) {
      pano('frente', 0.8, 3.3, S[f] + 0.1, S[f] + H - 0.1, -0.03, 'vidrio', CORT);
    }
  }

  // ---------- CENTRAL BAY WINDOWS ----------
  // second storey: small brown grilled windows
  for (const a of [7.1, 11.6]) {
    ventana('frente', a, a + 1.4, S[1], S[1] + H, ZB, {vidrio: 0x5b4238, marco: MAD, nx: 3, ny: 3});
  }
  ventana('frente', 8.9, 11.2, S[1], S[1] + H, ZB, {vidrio: VID, marco: MAR, nx: 2});
  for (let f = 2; f < 4; f++) {
    ventana('frente', 7.25, 12.95, S[f], S[f] + H, ZB, {vidrio: VID, marco: MAR, nx: 2});
    pano('frente', 7.4, 9.95, S[f] + 0.1, S[f] + H - 0.1, ZB - 0.03, 'vidrio', CORT);
  }
  // fifth storey: near full-width glazing turning the corners
  ventana('frente', C0 + 0.08, C1 - 0.08, S[4], S[4] + 1.65, ZB, {vidrio: 0x7d898f, marco: MAR, nx: 2});
  ventana('izq', ZB + 0.08, -0.12, S[4], S[4] + 1.65, C0, {vidrio: 0x7d898f, marco: MAR});
  ventana('der', ZB + 0.08, 0.7, S[4], S[4] + 1.65, C1, {vidrio: 0x7d898f, marco: MAR, nx: 2});

  // ---------- RIGHT BAY WINDOWS ----------
  for (let f = 0; f < 4; f++) {
    ventana('frente', 13.9, 19.2, S[f], S[f] + H, 0, {vidrio: VID, marco: MAR, nx: 2});
    if (f > 0) {
      pano('frente', f === 3 ? 16.7 : 14.05, f === 3 ? 19.05 : 16.4, S[f] + 0.1, S[f] + H - 0.1, -0.03, 'vidrio', CORT);
      pano('frente', 16.68, 19.05, S[f] + 0.1, S[f] + H - 0.1, -0.035, 'vidrio', f === 3 ? CORT : 0x737b7c);
    }
  }

  // ---------- GROUND FLOOR: grilles and recessed-looking entrance ----------
  for (const r of [[0.65, 6.3], [13.9, 19.2]]) {
    const n = Math.round((r[1] - r[0]) / 0.28);
    for (let i = 0; i <= n; i++) {
      const x = r[0] + (r[1] - r[0]) * i / n;
      pano('frente', x - 0.018, x + 0.018, S[0], S[0] + H, -0.09, 'metal', 0xc9c9c6);
    }
    for (const y of [S[0] + 0.45, S[0] + 1.0]) {
      pano('frente', r[0], r[1], y, y + 0.04, -0.09, 'metal', 0xc9c9c6);
    }
  }
  caja(8.8, 11.4, 0, 0.18, -0.9, 0, 'concreto', 0xa49d95);
  ventana('frente', 9.0, 11.2, 0.18, 2.75, -0.07, {vidrio: 0x353c40, marco: MAD, nx: 3, grosor: 0.1});
  ventana('frente', 7.1, 8.5, S[0], S[0] + H, 0, {vidrio: VID, marco: MAR});
  ventana('frente', 11.7, 13.1, S[0], S[0] + H, 0, {vidrio: VID, marco: MAR});

  // ---------- RIGHT PENTHOUSE: timber and glass, behind a parapet ----------
  techo(C1, X1 - 0.2, 0.2, ZF - 0.2, 12.42, 'concreto', TECHO);
  caja(C1, X1, 12.4, 12.85, 0, 0.18, 'liso', BL);
  caja(X1 - 0.18, X1, 12.4, 12.85, 0.18, ZF, 'liso', BL);
  caja(C1, X1 - 0.18, 12.4, 12.85, ZF - 0.18, ZF, 'liso', BL);
  const P1 = 19.1, PZ0 = 0.8, PZ1 = 8.2;
  caja(C1, P1, 12.4, 14.1, PZ0, PZ1, 'liso', MAD);
  caja(C1, P1 + 0.25, 14.1, 14.28, PZ0 - 0.25, PZ1 + 0.2, 'liso', 0x573629);
  techo(C1 + 0.1, P1 + 0.1, PZ0, PZ1, 14.3, 'concreto', 0x77706a);
  ventana('frente', C1 + 0.15, P1 - 0.05, 12.8, 14.0, PZ0, {vidrio: 0x59666c, marco: MAD, nx: 5, grosor: 0.1});
  ventana('der', PZ0 + 0.1, PZ1 - 0.1, 12.8, 14.0, P1, {vidrio: 0x59666c, marco: MAD, nx: 6, grosor: 0.1});

  // ---------- RIGHT SIDE WALL: one column of small windows ----------
  for (let f = 1; f < 4; f++) {
    ventana('der', 5.2, 6.0, S[f] + 0.35, S[f] + 1.25, X1, {vidrio: 0x30363a, marco: MAR, saliente: 0.05});
  }

  // ---------- CHIMNEYS ----------
  const chimenea = (x, z, y0, y1) => {
    caja(x - 0.4, x + 0.4, y0, y1, z - 0.35, z + 0.35, 'liso', BL);
    caja(x - 0.5, x + 0.5, y1, y1 + 0.13, z - 0.45, z + 0.45, 'concreto', 0x77777a);
  };
  chimenea(17.3, 5.0, 14.28, 15.5);
  chimenea(19.2, 9.3, 12.4, 14.7);

  // ---------- CONNECTOR beside the light court ----------
  caja(2.0, 14.0, 0, 14.2, ZF, 16, 'liso', BL);
  techo(2.2, 13.8, ZF, 16, 14.22, 'concreto', TECHO);
  for (let f = 0; f < 5; f++) {
    ventana('der', 12.2, 14.8, S[f], S[f] + 1.3, 14.0, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 12.2, 14.8, S[f], S[f] + 1.3, 2.0, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- REAR BLOCK ----------
  const R0 = 2.0, R1 = 19.6, RZ0 = 16, RZ1 = 30;
  caja(R0, R1, 0, 14.4, RZ0, RZ1, 'liso', BL);
  caja(R0, R1, 14.4, 14.9, RZ0, RZ0 + 0.2, 'liso', BL);
  caja(R0, R1, 14.4, 14.9, RZ1 - 0.2, RZ1, 'liso', BL);
  caja(R0, R0 + 0.2, 14.4, 14.9, RZ0 + 0.2, RZ1 - 0.2, 'liso', BL);
  caja(R1 - 0.2, R1, 14.4, 14.9, RZ0 + 0.2, RZ1 - 0.2, 'liso', BL);
  techo(R0 + 0.2, R1 - 0.2, RZ0 + 0.2, RZ1 - 0.2, 14.42, 'concreto', TECHO);
  for (let f = 0; f < 5; f++) {
    // street-facing part visible through the side passage
    ventana('frente', 14.4, 15.4, S[f] + 0.4, S[f] + 1.2, RZ0, {vidrio: 0x30363a, marco: MAR});
    ventana('frente', 16.1, 19.2, S[f], S[f] + H, RZ0, {vidrio: 0x7c8283, marco: MAR, nx: 2});
    // back
    ventana('fondo', 2.7, 7.3, S[f], S[f] + H, RZ1, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 8.7, 12.9, S[f], S[f] + H, RZ1, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 14.3, 18.9, S[f], S[f] + H, RZ1, {vidrio: VID, marco: MAR, nx: 2});
    // sides
    if (f > 0) {
      ventana('der', 20.2, 21.0, S[f] + 0.35, S[f] + 1.25, R1, {vidrio: 0x30363a, marco: MAR});
      ventana('der', 25.2, 26.0, S[f] + 0.35, S[f] + 1.25, R1, {vidrio: 0x30363a, marco: MAR});
    }
  }

  // ---------- ROOFTOP: stair and tank volume, rear chimneys ----------
  caja(8.0, 12.0, 14.2, 16.2, 12.0, 17.5, 'liso', BL);
  caja(7.9, 12.1, 16.2, 16.35, 11.9, 17.6, 'liso', GRIS);
  pano('der', 13.0, 13.9, 14.25, 16.05, 12.02, 'metal', 0x6d6f70);
  chimenea(18.6, 18.5, 14.4, 15.7);
  chimenea(18.6, 26.5, 14.4, 15.7);
}
