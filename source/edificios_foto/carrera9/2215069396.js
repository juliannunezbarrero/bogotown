export const medidas = { ancho: 9.3, fondo: 10.9, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8bd88, CREMA2 = 0xcdb27e, ROJO = 0x6e2c22, LAD = 0xb9705a, LAD2 = 0xa9604a;
  const CONC = 0xa79c8e, OSC = 0x1f1b1a, ZINC = 0x8b8983, VID = 0x6f8797;
  const X0 = 0.08, X1 = 9.1, XR = 9.22, ZF = -0.3, ZB = 10.7, ZE = 10.8;
  const P1 = 3.0, P2 = 5.6, P3 = 8.0;

  // ---------- Ground floor ----------
  caja(X0, X1, 0, P1, 1.0, ZB, 'liso', CREMA);
  // front wall pieces around the recessed openings
  caja(X0, 0.85, 0, P1, 0, 1.0, 'liso', CREMA);
  caja(4.08, 4.26, 0, P1, 0, 1.0, 'liso', CREMA);
  caja(6.55, 7.9, 0, P1, 0, 1.0, 'liso', CREMA);
  caja(9.0, X1, 0, P1, 0, 1.0, 'liso', CREMA);
  caja(0.85, 4.08, 2.7, P1, 0, 1.0, 'liso', CREMA);
  caja(4.26, 6.55, 2.7, P1, 0, 1.0, 'liso', CREMA);
  caja(7.9, 9.0, 2.5, P1, 0, 1.0, 'liso', CREMA);
  // dark interiors
  pano('frente', 0.85, 4.08, 0, 2.7, 0.98, 'liso', OSC);
  pano('frente', 4.26, 6.55, 0, 2.7, 0.98, 'liso', OSC);
  pano('frente', 7.9, 9.0, 0, 2.5, 0.98, 'liso', 0x3c3431);

  // opening frames
  function marco(a0, a1, y0, y1, z0, z1, g, abajo) {
    caja(a0 - g, a0, y0, y1 + g, z0, z1, 'liso', ROJO);
    caja(a1, a1 + g, y0, y1 + g, z0, z1, 'liso', ROJO);
    caja(a0, a1, y1, y1 + g, z0, z1, 'liso', ROJO);
    if (abajo) caja(a0 - g, a1 + g, y0 - g, y0, z0, z1, 'liso', ROJO);
  }
  marco(0.85, 4.08, 0, 2.7, -0.05, 0.12, 0.08, false);
  marco(4.26, 6.55, 0, 2.7, -0.05, 0.12, 0.08, false);
  marco(7.9, 9.0, 0, 2.5, -0.05, 0.12, 0.08, false);

  // left shop: glazed display with sign, and open doorway
  caja(0.85, 2.8, 0, 0.55, 0.1, 0.2, 'liso', CREMA2);
  ventana('frente', 0.85, 2.8, 0.55, 2.2, 0.14, {vidrio: 0x4d5b5c, marco: ROJO, nx: 3, ny: 1});
  caja(0.85, 2.8, 2.2, 2.7, 0.08, 0.2, 'liso', 0x5f9a80);
  aviso('frente', 0.9, 2.75, 2.24, 2.66, 0.07, 'CARRERIA', {fondo: 0x79b699, tinta: 0x24543f});
  caja(2.8, 2.9, 0, 2.7, 0.05, 0.2, 'liso', ROJO);
  // shelves of goods at the back of the shops
  for (let i = 0; i < 3; i++) {
    caja(3.0, 3.95, 0.6 + i * 0.6, 0.66 + i * 0.6, 0.75, 1.0, 'liso', 0x6d5138);
    caja(4.4, 5.75, 0.6 + i * 0.6, 0.66 + i * 0.6, 0.75, 1.0, 'liso', 0x6d5138);
  }
  // folded cream metal doors
  caja(4.26, 4.42, 0, 2.7, 0.06, 0.5, 'metal', 0xb9a57f);
  caja(5.85, 6.55, 0, 2.7, 0.06, 0.16, 'metal', 0xc9b48a);
  ventana('frente', 5.95, 6.45, 2.1, 2.6, 0.06, {vidrio: VID, marco: 0xa58d64, grosor: 0.04, saliente: 0.03});
  for (let i = 0; i < 4; i++) {
    caja(5.97, 6.43, 0.15 + i * 0.48, 0.52 + i * 0.48, 0.03, 0.07, 'metal', 0xb49d72);
  }
  // entrance door on the right
  caja(8.2, 9.0, 0, 2.5, 0.55, 0.65, 'metal', 0x5b4c48);
  caja(8.3, 8.9, 0.2, 1.1, 0.51, 0.56, 'metal', 0x6d5c56);
  caja(8.3, 8.9, 1.25, 2.3, 0.51, 0.56, 'metal', 0x6d5c56);
  // red skirting
  caja(6.63, 7.82, 0, 0.6, -0.04, 0.02, 'liso', 0x7c3026);
  caja(9.08, 9.2, 0, 0.6, -0.04, 0.02, 'liso', 0x7c3026);
  caja(X0, 0.77, 0, 0.6, -0.04, 0.02, 'liso', 0x7c3026);
  // tool rack on the wall
  caja(6.75, 7.75, 1.8, 1.84, -0.07, 0.01, 'metal', 0x4a4038);
  caja(6.75, 7.75, 1.2, 1.24, -0.07, 0.01, 'metal', 0x4a4038);
  for (let i = 0; i < 6; i++) {
    caja(6.8 + i * 0.16, 6.88 + i * 0.16, 1.22, 1.82, -0.06, 0.01, 'metal', i % 3 === 1 ? 0xb08a4a : 0x8c9296);
  }
  // house numbers
  aviso('frente', 4.02, 4.32, 2.81, 2.95, -0.06, '96-15', {fondo: 0x26483a, tinta: 0xffffff});
  aviso('frente', 8.28, 8.6, 2.66, 2.82, -0.02, '96-13', {fondo: 0x26483a, tinta: 0xffffff});

  // ---------- Second floor (overhanging) ----------
  caja(X0, X1, P1, P2, ZF, ZB, 'liso', CREMA);

  // ---------- Third floor: rooms, open terrace behind the facade ----------
  caja(X0, 3.5, P2, P3, ZF, 3.5, 'liso', CREMA);
  caja(X0, X1, P2, P3, 3.5, ZB, 'liso', CREMA);
  const ZW = -0.12;
  caja(3.5, X1, P2, 6.6, ZF, ZW, 'liso', CREMA);
  caja(3.5, X1, 7.75, P3, ZF, ZW, 'liso', CREMA);
  caja(3.5, 4.06, 6.6, 7.75, ZF, ZW, 'liso', CREMA);
  caja(6.05, 7.0, 6.6, 7.75, ZF, ZW, 'liso', CREMA);
  caja(8.7, X1, 6.6, 7.75, ZF, ZW, 'liso', CREMA);
  caja(6.4, 6.52, P2, P3, ZW, 3.5, 'ladrillo', LAD);
  pano('frente', 3.5, 6.4, P2, P3, 3.48, 'ladrillo', LAD);
  pano('frente', 6.52, X1, P2, P3, 3.48, 'ladrillo', 0x6d4438);
  pano('der', ZW, 3.5, P2, P3, 3.52, 'ladrillo', LAD);
  techo(3.5, X1, ZW, 3.5, P2 + 0.02, 'concreto', CONC);
  marco(4.13, 5.98, 6.67, 7.68, ZF - 0.06, ZW, 0.07, true);
  marco(7.07, 8.63, 6.67, 7.68, ZF - 0.06, ZW, 0.07, true);
  // rafters under the covered part
  for (let i = 0; i < 4; i++) {
    caja(6.52, X1, 7.85, P3, 0.3 + i * 0.8, 0.4 + i * 0.8, 'liso', 0x4b3a30);
  }
  // potted plants on the sills
  const matas = [4.25, 4.75, 5.2, 5.6, 7.45, 7.95, 8.3];
  for (let i = 0; i < matas.length; i++) {
    const m = matas[i], h = 0.14 + (i % 3) * 0.06;
    caja(m, m + 0.2, 6.66, 6.8, -0.29, -0.13, 'liso', i % 2 ? 0x9a5238 : 0xb9aa94);
    caja(m - 0.03, m + 0.24, 6.8, 6.8 + h, -0.31, -0.12, 'liso', i % 2 ? 0x55703a : 0x6f8742);
  }

  // ---------- Front windows ----------
  ventana('frente', 0.97, 2.96, 6.6, 7.75, ZF, {vidrio: 0x3b5688, marco: ROJO, nx: 3, ny: 1});
  ventana('frente', 0.95, 2.82, 4.0, 5.35, ZF, {vidrio: VID, marco: ROJO, nx: 3, ny: 1});
  ventana('frente', 3.95, 6.0, 4.0, 5.35, ZF, {vidrio: VID, marco: ROJO, nx: 3, ny: 1});
  ventana('frente', 7.08, 8.92, 4.0, 5.35, ZF, {vidrio: VID, marco: ROJO, nx: 2, ny: 1});
  // small dark board below the central window
  caja(4.55, 5.6, 3.74, 3.94, ZF - 0.1, ZF + 0.02, 'liso', 0x5c4536);
  // small lamp
  caja(6.72, 6.82, 5.32, 5.42, ZF - 0.12, ZF + 0.02, 'metal', 0x3a302c);

  // ---------- Red-brown bands and corner trim ----------
  const bandas = [P1, P2];
  for (let i = 0; i < 2; i++) {
    const y = bandas[i];
    caja(0.02, XR, y - 0.05, y + 0.06, ZF - 0.07, ZF + 0.02, 'liso', ROJO);
    caja(0.02, X0 + 0.02, y - 0.05, y + 0.06, ZF, ZE, 'liso', ROJO);
  }
  caja(X1, 9.16, P1, P3, ZF - 0.02, ZF + 0.1, 'liso', ROJO);

  // ---------- Right side: bare brick with concrete frame ----------
  caja(X1, XR, P1, P3, ZF + 0.1, 0, 'liso', CREMA);
  caja(X1, XR, 0, P3, 0, ZE, 'ladrillo', LAD);
  const cols = [0.05, 5.1, 10.45];
  for (let i = 0; i < 3; i++) {
    caja(XR - 0.02, XR + 0.03, 0, P3, cols[i], cols[i] + 0.3, 'concreto', CONC);
  }
  caja(XR - 0.02, XR + 0.025, P1 - 0.2, P1 + 0.05, 0.05, 10.75, 'concreto', CONC);
  caja(XR - 0.02, XR + 0.025, P2 - 0.2, P2 + 0.05, 0.05, 10.75, 'concreto', CONC);
  caja(XR - 0.02, XR + 0.02, P3 - 0.16, P3, 0.05, 10.75, 'concreto', CONC);
  // small opening near the back
  ventana('der', 9.1, 9.9, 6.75, 7.3, XR, {vidrio: 0x2f3436, marco: CONC, grosor: 0.05, saliente: 0.03});

  // ---------- Left side: painted wall ----------
  ventana('izq', 6.1, 9.7, 6.45, 7.5, X0, {vidrio: 0x3f8270, marco: ROJO, nx: 3, ny: 1});
  ventana('izq', 8.2, 9.5, 4.3, 5.3, X0, {vidrio: VID, marco: ROJO, nx: 2, ny: 1});
  ventana('izq', 6.0, 7.9, 4.3, 5.3, X0, {vidrio: VID, marco: ROJO, nx: 2, ny: 1});
  // broad ground-floor door panels with brown trim
  const puertas = [[1.0, 4.4], [5.0, 8.0]];
  for (let i = 0; i < 2; i++) {
    const a = puertas[i][0], b = puertas[i][1];
    caja(0.05, 0.1, 0, 2.55, a, b, 'metal', CREMA2);
    caja(0.03, 0.1, 0, 2.62, a - 0.07, a, 'liso', ROJO);
    caja(0.03, 0.1, 0, 2.62, b, b + 0.07, 'liso', ROJO);
    caja(0.03, 0.1, 2.55, 2.62, a, b, 'liso', ROJO);
    const m = (a + b) / 2;
    caja(0.03, 0.1, 0, 2.55, m - 0.025, m + 0.025, 'liso', ROJO);
  }

  // ---------- Back: brick party wall with modest windows ----------
  caja(X0, X1, 0, P3, ZB, ZE, 'ladrillo', LAD2);
  caja(X0, X1, P1 - 0.2, P1 + 0.05, ZE - 0.02, ZE + 0.03, 'concreto', CONC);
  caja(X0, X1, P2 - 0.2, P2 + 0.05, ZE - 0.02, ZE + 0.03, 'concreto', CONC);
  for (let f = 0; f < 2; f++) {
    const y = f ? 6.6 : 4.1;
    ventana('fondo', 1.5, 2.9, y, y + 1.0, ZE, {vidrio: VID, marco: ROJO, nx: 2, ny: 1});
    ventana('fondo', 6.2, 7.6, y, y + 1.0, ZE, {vidrio: VID, marco: ROJO, nx: 2, ny: 1});
  }

  // ---------- Zinc roof, open above the central terrace ----------
  caja(0.02, 3.55, P3, P3 + 0.1, -0.45, 3.45, 'metal', ZINC);
  caja(6.35, 9.28, P3, P3 + 0.1, -0.45, 3.45, 'metal', ZINC);
  caja(3.55, 6.35, P3, P3 + 0.1, -0.45, -0.08, 'metal', ZINC);
  caja(0.02, 9.28, P3, P3 + 0.1, 3.45, 10.87, 'metal', ZINC);
  // corrugation ribs
  for (let i = 0; i < 31; i++) {
    const x = 0.1 + i * 0.3;
    const abierto = x > 3.45 && x < 6.35;
    if (abierto) {
      caja(x, x + 0.1, P3 + 0.08, P3 + 0.15, -0.47, -0.08, 'metal', 0x77716a);
      caja(x, x + 0.1, P3 + 0.08, P3 + 0.15, 3.45, 10.87, 'metal', 0x9a9790);
    } else {
      caja(x, x + 0.1, P3 + 0.08, P3 + 0.15, -0.47, 10.87, 'metal', 0x9a9790);
    }
  }
  // brown fascia and brackets
  caja(0.01, 9.29, P3 - 0.07, P3 + 0.08, -0.5, -0.43, 'liso', ROJO);
  caja(0.01, 0.07, P3 - 0.07, P3 + 0.08, -0.45, 10.87, 'liso', ROJO);
  for (let i = 0; i < 4; i++) {
    const x = 0.4 + i * 2.8;
    if (x < 9) caja(x, x + 0.06, P3 - 0.16, P3, -0.46, ZF + 0.01, 'liso', ROJO);
  }
}
