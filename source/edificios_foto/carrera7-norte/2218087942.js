export const medidas = { ancho: 22.5, fondo: 40.5, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb9785a, BRICK2 = 0xc98757, CREMA = 0xb8ab98, TEJA = 0x9c5a44, TEJA2 = 0x874b39;
  const VID = 0x465054, MARCO = 0x5b5d59, TALUD = 0x5a5c3a, GRIS = 0x8d877c;

  // Raised base: the building stands on a terrace above the street
  const B = 4.5;
  caja(12.25, 22.3, 0, B, 0.7, 39.8, 'concreto', TALUD);
  caja(0.2, 12.25, 0, B, 9.3, 17.0, 'concreto', TALUD);

  // ---------- Main long hall, gable end to the street ----------
  const X0 = 12.4, X1 = 22.1, Z0 = 0.9, Z1 = 39.7, XM = 17.25;
  const EAVE = 10.75, RIDGE = 13.0, S = (RIDGE - EAVE) / (XM - X0);
  caja(X0, X1, B, EAVE, Z0, Z1, 'ladrillo', BRICK);
  // Concrete footing
  caja(X0 - 0.06, X1 + 0.06, B, B + 0.35, Z0 - 0.06, Z1 + 0.06, 'concreto', GRIS);

  // Gable walls
  for (const z of [Z0, Z1]) {
    for (const x of [X0, X1]) {
      cuad([x, EAVE - 0.1, z], [XM, EAVE - 0.1, z], [XM, RIDGE + 0.05, z], [x, EAVE + 0.05, z], 'ladrillo', BRICK);
    }
  }

  // Tiled roof with thickness
  const RX0 = 12.1, RX1 = 22.4, RZ0 = 0.62, RZ1 = 39.95, T = 0.2;
  const yE = RIDGE - S * (XM - RX0);
  for (const x of [RX0, RX1]) {
    cuad([x, yE + T, RZ0], [XM, RIDGE + T, RZ0], [XM, RIDGE + T, RZ1], [x, yE + T, RZ1], 'liso', TEJA);
    cuad([x, yE, RZ0], [XM, RIDGE, RZ0], [XM, RIDGE, RZ1], [x, yE, RZ1], 'liso', CREMA);
    for (const z of [RZ0, RZ1]) {
      cuad([x, yE, z], [XM, RIDGE, z], [XM, RIDGE + T, z], [x, yE + T, z], 'liso', CREMA);
    }
    cuad([x, yE, RZ0], [x, yE + T, RZ0], [x, yE + T, RZ1], [x, yE, RZ1], 'liso', CREMA);
    // Tile courses
    for (let i = 0; i < 48; i++) {
      const z = RZ0 + 0.35 + i * 0.81;
      cuad([x, yE + T + 0.02, z], [XM, RIDGE + T + 0.02, z], [XM, RIDGE + T + 0.02, z + 0.22], [x, yE + T + 0.02, z + 0.22], 'liso', TEJA2);
    }
  }
  caja(XM - 0.2, XM + 0.2, RIDGE + 0.05, 13.3, RZ0, RZ1, 'liso', TEJA2);

  // Glazed gable triangles with fine grid
  const GB = 10.78, GT = 12.75;
  const gable = (z, d) => {
    const zg = z + d * 0.03;
    for (const s of [-1, 1]) {
      const xe = XM + s * 3.9;
      cuad([xe, GB, zg], [XM, GB, zg], [XM, GT, zg], [xe, GT - S * 3.9, zg], 'vidrio', VID);
      // Sloping frame
      cuad([xe, GT - S * 3.9, z + d * 0.07], [XM, GT, z + d * 0.07], [XM, GT + 0.1, z + d * 0.07], [xe, GT - S * 3.9 + 0.1, z + d * 0.07], 'metal', MARCO);
    }
    const za = Math.min(z, z + d * 0.07), zb = Math.max(z, z + d * 0.07);
    for (let k = 0; k < 7; k++) {
      const y = GB + k * 0.27;
      const h = Math.min(3.9, (GT - y) / S - 0.08);
      if (h > 0.1) caja(XM - h, XM + h, y, y + 0.045, za, zb, 'metal', MARCO);
    }
    for (let k = -3; k <= 3; k++) {
      const x = XM + k * 1.2;
      caja(x - 0.035, x + 0.035, GB, GT - S * Math.abs(k * 1.2) - 0.02, za, zb, 'metal', MARCO);
    }
  };
  gable(Z0, -1);
  gable(Z1, 1);

  // Lighter brick beam above the upper window band, and sill course
  caja(X0 - 0.05, X1 + 0.05, 9.95, 10.6, Z0 - 0.05, Z1 + 0.05, 'ladrillo', BRICK2);
  caja(X0 - 0.08, X1 + 0.08, 7.84, 7.98, Z0 - 0.08, Z1 + 0.08, 'concreto', CREMA);

  // Front and back ends: upper glazed band, lower windows
  const endWindows = (cara, p) => {
    rejilla(X0 + 0.25, X1 - 0.25, 8.02, 9.9, 4, 1, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 4, ny: 5, grosor: 0.06});
    }, {margenX: 0.06, margenY: 0});
    rejilla(X0 + 0.3, X1 - 0.3, 5.55, 7.15, 4, 1, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 3, ny: 3});
    }, {margenX: 0.38, margenY: 0});
  };
  endWindows('frente', Z0);
  endWindows('fondo', Z1);

  // Long sides: continuous upper band and regular lower windows
  const N = 10, bay = (Z1 - Z0) / N;
  for (let i = 0; i < N; i++) {
    const a = Z0 + i * bay, b = a + bay;
    for (const cara of ['der', 'izq']) {
      const p = cara === 'der' ? X1 : X0;
      const wing = cara === 'izq' && (i === 2 || i === 3);
      if (wing) continue;
      ventana(cara, a + 0.15, b - 0.15, 8.02, 9.9, p, {vidrio: VID, marco: MARCO, nx: 5, ny: 4, grosor: 0.06});
      for (let k = 0; k < 2; k++) {
        if (cara === 'izq' && i === 4 && k === 0) continue;
        const c = a + bay * (0.25 + 0.5 * k);
        ventana(cara, c - 0.6, c + 0.6, 5.65, 7.1, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
        const q0 = cara === 'der' ? X1 : X0 - 0.1;
        caja(q0, q0 + 0.1, 5.53, 5.65, c - 0.7, c + 0.7, 'concreto', CREMA);
      }
    }
  }

  // Downpipes
  caja(17.2, 17.3, B, 10.7, Z0 - 0.15, Z0, 'metal', 0x77736a);
  for (const i of [0, 3, 6, 10]) {
    const z = i === 0 ? Z0 + 0.06 : (i === 10 ? Z1 - 0.06 : Z0 + i * bay);
    caja(X1, X1 + 0.12, B, 10.7, z - 0.05, z + 0.05, 'metal', 0x77736a);
  }

  // ---------- Low left wing ----------
  const WX0 = 0.4, WX1 = 12.4, WZ0 = 9.6, WZ1 = 16.8, WE = 7.75, WR = 9.2, ZM = 13.2;
  caja(WX0, WX1, B, WE, WZ0, WZ1, 'ladrillo', BRICK);
  caja(WX0 - 0.05, WX1, B, B + 0.3, WZ0 - 0.05, WZ1 + 0.05, 'concreto', GRIS);
  const WS = (WR - WE) / (ZM - WZ0);
  for (const z of [WZ0, WZ1]) {
    cuad([WX0, WE - 0.1, z], [WX0, WE - 0.1, ZM], [WX0, WR + 0.03, ZM], [WX0, WE + 0.03, z], 'ladrillo', BRICK);
  }
  for (const s of [-1, 1]) {
    const zr = s < 0 ? 9.32 : 17.04;
    const ye = WR - WS * Math.abs(ZM - zr);
    cuad([0.2, ye + 0.15, zr], [WX1, ye + 0.15, zr], [WX1, WR + 0.15, ZM], [0.2, WR + 0.15, ZM], 'liso', TEJA);
    cuad([0.2, ye, zr], [WX1, ye, zr], [WX1, WR, ZM], [0.2, WR, ZM], 'liso', CREMA);
    cuad([0.2, ye, zr], [WX1, ye, zr], [WX1, ye + 0.15, zr], [0.2, ye + 0.15, zr], 'liso', CREMA);
    cuad([0.2, ye, zr], [0.2, WR, ZM], [0.2, WR + 0.15, ZM], [0.2, ye + 0.15, zr], 'liso', CREMA);
    for (let i = 0; i < 15; i++) {
      const x = 0.45 + i * 0.8;
      cuad([x, ye + 0.17, zr], [x + 0.22, ye + 0.17, zr], [x + 0.22, WR + 0.17, ZM], [x, WR + 0.17, ZM], 'liso', TEJA2);
    }
  }
  caja(0.2, WX1, WR + 0.03, WR + 0.24, ZM - 0.15, ZM + 0.15, 'liso', TEJA2);

  // Wing front: windows, door and pale slatted shutter
  for (const x of [1.2, 3.6]) {
    ventana('frente', x, x + 1.7, 5.55, 7.05, WZ0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }
  caja(6.1, 7.1, B, 6.8, WZ0 - 0.07, WZ0, 'metal', 0x4c4740);
  caja(7.9, 11.5, B, 7.1, WZ0 - 0.06, WZ0, 'metal', 0xb5aa8c);
  for (let k = 0; k < 8; k++) {
    caja(7.9, 11.5, B + 0.25 + k * 0.29, B + 0.3 + k * 0.29, WZ0 - 0.1, WZ0 - 0.05, 'metal', 0x8f866d);
  }
  // Wing back and end
  for (let k = 0; k < 4; k++) {
    ventana('fondo', 1.2 + k * 2.8, 2.9 + k * 2.8, 5.55, 7.05, WZ1, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }
  for (const z of [10.7, 14.0]) {
    ventana('izq', z, z + 1.7, 5.55, 7.05, WX0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }
}
