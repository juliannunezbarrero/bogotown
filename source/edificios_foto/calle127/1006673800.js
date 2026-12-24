export const medidas = { ancho: 20.1, fondo: 18.5, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8755c, BR2 = 0x9c6a53, LIGHT = 0xb99a84, DARK = 0x25272a, FR = 0x303236;
  const GL = 0x8d979d, GD = 0x4b5459, ROOF = 0x85817a;
  const H = 2.75, X0 = 2.7, X1 = 18.1, XT = 5.4, F = 0.35, ZB = 16.3;
  const sill = i => 1.0 + H * i, head = i => 2.5 + H * i;
  const TOP = 16.5, PAR = 16.95, TERR = 14.2;

  // ---------- massing ----------
  caja(X0, X1, 0, TERR, F, ZB, 'ladrillo', BR);
  caja(XT, X1, TERR, TOP, F, ZB, 'ladrillo', BR);
  caja(X0, XT, TERR, TOP, 4, ZB, 'ladrillo', BR);
  caja(6, 15, 0, TOP, ZB, 18.45, 'ladrillo', BR2);
  caja(0, X0, 0, TERR, 1.5, 14.5, 'ladrillo', BR);
  caja(0.02, X0, TERR, TOP - 0.6, 4.5, 14.5, 'ladrillo', BR);
  caja(X1, 20.1, 0, TOP - 0.3, 5, 14.5, 'ladrillo', BR2);

  // ---------- projecting brick bands of the main facade ----------
  caja(X0, X1, 0, sill(0), 0, F, 'ladrillo', BR);
  for (let i = 1; i <= 4; i++) caja(X0, X1, head(i - 1), sill(i), 0, F, 'ladrillo', BR);
  caja(X0, XT, head(4), TERR, 0, F, 'ladrillo', BR);
  caja(XT, X1, head(4), sill(5), 0, F, 'ladrillo', BR);
  caja(XT, X1, head(5), PAR, 0, F, 'ladrillo', BR);
  for (let i = 0; i <= 5; i++) {
    const a = i === 5 ? XT : X0;
    // pale soldier course over each ribbon, dark sill below it
    caja(a, X1, head(i) + 0.01, head(i) + 0.13, -0.03, 0.1, 'ladrillo', LIGHT);
    caja(a, X1, sill(i) - 0.05, sill(i) + 0.03, -0.04, 0.3, 'metal', 0x4a4643);
  }
  caja(XT, X1, PAR, PAR + 0.08, -0.05, F, 'concreto', 0x9d968b);

  // ---------- ribbon windows ----------
  const cols = [
    [0x7d878c, 0x8a9296, 0xa3a9a8],
    [0x4a5358, 0x596267, 0xb4bab9],
    [0x9aa2a5, 0x8c969b, 0x687277],
    [0xa1a9aa, 0x949da1, 0x626d74],
    [0xa3abad, 0x9aa3a7, 0x7e898f],
    [0x9aa4a9, 0xa0a9ad, 0x9aa4a9]
  ];
  for (let i = 0; i <= 5; i++) {
    const y0 = sill(i) + 0.03, y1 = head(i);
    if (i < 5) {
      caja(X0, X0 + 0.12, y0, y1, 0.02, F, 'ladrillo', BR2);
      ventana('frente', X0 + 0.12, 5.4, y0, y1, F, {vidrio: cols[i][0], marco: FR, nx: i === 2 || i === 0 ? 1 : 2, ny: 1});
      caja(5.4, 5.54, y0, y1, 0.12, F, 'metal', DARK);
    } else {
      caja(XT, 5.54, y0, y1, 0.02, F, 'metal', DARK);
    }
    ventana('frente', 5.54, 7.9, y0, y1, F, {vidrio: cols[i][1], marco: FR, nx: i === 3 ? 2 : 1, ny: 1});
    // dark ribbed panel between the rooms
    caja(7.9, 8.75, y0, y1, 0.2, F, 'metal', DARK);
    for (let k = 0; k < 4; k++) caja(7.95 + k * 0.2, 8.03 + k * 0.2, y0, y1, 0.13, 0.2, 'metal', 0x3d4044);
    // long four-pane window up to the corner
    const w = (X1 - 0.14 - 8.75) / 4;
    for (let k = 0; k < 4; k++) {
      const c = (i === 3 || i === 4) && k === 3 ? GD : cols[i][2];
      ventana('frente', 8.75 + k * w, 8.75 + (k + 1) * w, y0, y1, F, {vidrio: c, marco: FR, grosor: 0.05});
      if (i === 1) {
        for (let s = 0; s < 8; s++) {
          const y = y0 + 0.12 + s * 0.165;
          caja(8.82 + k * w, 8.68 + (k + 1) * w, y, y + 0.085, 0.29, F, 'liso', 0xd3d6d3);
        }
      }
      if (i === 0) {
        for (let s = 0; s < 7; s++) {
          const x = 8.95 + k * w + s * 0.31;
          caja(x, x + 0.13, y0 + 0.06, y1 - 0.06, 0.29, F, 'liso', 0xb9bcb7);
        }
      }
    }
    caja(X1 - 0.14, X1, y0, y1, 0.02, F, 'metal', DARK);
  }
  // white security bars, ground floor
  for (let k = 0; k < 15; k++) caja(5.66 + k * 0.15, 5.69 + k * 0.15, sill(0), head(0), 0.22, 0.26, 'metal', 0xd0d2cf);
  caja(5.54, 7.9, 1.7, 1.74, 0.21, 0.27, 'metal', 0xd0d2cf);

  // ---------- glazed terrace, top left of the main block ----------
  const GT = 16.85;
  caja(X0 + 0.05, XT - 0.02, TERR, GT - 0.08, 0.12, 4, 'vidrio', 0x9eabb2);
  caja(X0, XT, GT - 0.1, GT, 0.05, 4.05, 'metal', FR);
  caja(X0, XT, TERR, TERR + 0.1, 0.04, 0.2, 'metal', FR);
  for (let k = 0; k <= 4; k++) {
    const x = X0 + k * (XT - X0 - 0.08) / 4;
    caja(x, x + 0.08, TERR, GT - 0.1, 0.05, 0.2, 'metal', FR);
  }
  caja(X0, XT, 15.75, 15.82, 0.06, 0.18, 'metal', FR);
  for (let k = 1; k <= 3; k++) caja(X0, X0 + 0.1, TERR, GT - 0.1, k * 1.2, k * 1.2 + 0.08, 'metal', FR);

  // ---------- left wing: small windows and lower glasshouse ----------
  for (let i = 0; i < 5; i++) {
    const y0 = sill(i) + 0.08, y1 = head(i) - 0.08;
    ventana('frente', 0.4, 2.1, y0, y1, 1.5, {vidrio: 0x4a403b, marco: DARK, nx: 2, ny: 1});
    caja(0.32, 2.18, y0 - 0.1, y0, 1.42, 1.55, 'ladrillo', LIGHT);
    caja(0.32, 2.18, y1, y1 + 0.1, 1.46, 1.55, 'ladrillo', LIGHT);
  }
  caja(0.05, X0, TERR, 15.75, 1.62, 4.5, 'vidrio', 0xa9b5ba);
  inclinado(0, X0, 15.78, 1.55, 16.35, 4.5, 'vidrio', 0xa3b0b6);
  cuad([0.05, 15.75, 1.6], [0.05, 15.75, 4.5], [0.05, 16.35, 4.5], [0.05, 15.77, 1.6], 'vidrio', 0xa9b5ba);
  caja(0, X0, 15.68, 15.78, 1.53, 1.68, 'metal', 0x5d6266);
  caja(0, X0, TERR, TERR + 0.09, 1.53, 1.68, 'metal', 0x5d6266);
  caja(0, X0, 15.0, 15.05, 1.55, 1.66, 'metal', 0x5d6266);
  for (let k = 0; k <= 4; k++) {
    const x = k * (X0 - 0.07) / 4;
    caja(x, x + 0.07, TERR, 15.7, 1.54, 1.68, 'metal', 0x5d6266);
  }
  caja(0, X0, 15.9, 16.4, 4.5, 4.7, 'ladrillo', BR);

  // ---------- right recess: entrance and narrow stair windows ----------
  caja(18.35, 19.85, 0, 2.3, 4.93, 5.05, 'metal', DARK);
  ventana('frente', 18.42, 19.78, 0.08, 2.22, 4.93, {vidrio: GD, marco: FR, nx: 2, ny: 1});
  caja(X1, 20.1, 2.45, 2.62, 3.9, 5.05, 'concreto', 0xa39b8f);
  for (let i = 1; i <= 5; i++) {
    ventana('frente', 18.35, 18.95, sill(i), head(i) - 0.1, 5, {vidrio: 0x3f464a, marco: DARK});
  }

  // ---------- side facades ----------
  for (let i = 0; i <= 4; i++) {
    for (let k = 0; k < 2; k++) {
      ventana('izq', 5.5 + k * 4.2, 6.9 + k * 4.2, sill(i) + 0.1, head(i) - 0.1, 0.07, {vidrio: 0x59636a, marco: DARK, nx: 2, ny: 1, saliente: 0.05});
      ventana('der', 7 + k * 3.8, 8.3 + k * 3.8, sill(i) + 0.1, head(i) - 0.1, 20.03, {vidrio: 0x59636a, marco: DARK, nx: 2, ny: 1, saliente: 0.05});
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i <= 5; i++) {
    const y0 = sill(i), y1 = head(i);
    ventana('fondo', 3.2, 5.6, y0, y1, ZB, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('fondo', 15.4, 17.7, y0, y1, ZB, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    ventana('fondo', 6.6, 10.1, y0, y1, 18.42, {vidrio: GL, marco: FR, nx: 3, ny: 1, saliente: 0.06});
    ventana('fondo', 10.9, 14.4, y0, y1, 18.42, {vidrio: GL, marco: FR, nx: 3, ny: 1, saliente: 0.06});
  }

  // ---------- roof ----------
  techo(XT, X1 - 0.2, F, ZB - 0.2, TOP + 0.02, 'concreto', ROOF);
  techo(X0 + 0.2, XT, 4.1, ZB - 0.2, TOP + 0.02, 'concreto', ROOF);
  techo(6.2, 14.8, ZB - 0.2, 18.25, TOP + 0.02, 'concreto', ROOF);
  techo(0.2, X0, 4.7, 14.3, TOP - 0.58, 'concreto', ROOF);
  techo(X1, 19.9, 5.2, 14.3, TOP - 0.28, 'concreto', ROOF);
  // parapets
  caja(X1 - 0.2, X1, TOP, PAR, F, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.2, TOP, PAR, 4.05, ZB, 'ladrillo', BR);
  caja(X0 + 0.2, 6.2, TOP, PAR, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(14.8, X1 - 0.2, TOP, PAR, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(6, 6.2, TOP, PAR, ZB, 18.45, 'ladrillo', BR2);
  caja(14.8, 15, TOP, PAR, ZB, 18.45, 'ladrillo', BR2);
  caja(6.2, 14.8, TOP, PAR, 18.25, 18.45, 'ladrillo', BR2);
  caja(0.02, 0.2, 15.9, 16.4, 4.7, 14.5, 'ladrillo', BR);
  caja(0.2, X0, 15.9, 16.4, 14.3, 14.5, 'ladrillo', BR);
  caja(19.9, 20.1, 16.2, 16.6, 5, 14.5, 'ladrillo', BR2);
  caja(X1, 19.9, 16.2, 16.6, 5, 5.2, 'ladrillo', BR2);
  caja(X1, 19.9, 16.2, 16.6, 14.3, 14.5, 'ladrillo', BR2);
  // lift and stair housing, vents
  caja(9, 12.6, TOP, 18.25, 9.5, 13.5, 'ladrillo', BR2);
  caja(8.9, 12.7, 18.25, 18.4, 9.4, 13.6, 'concreto', 0x9d968b);
  ventana('frente', 9.5, 10.4, TOP + 0.05, 18.05, 9.5, {vidrio: GD, marco: DARK});
  caja(14.8, 15.6, TOP, 17.6, 11, 11.8, 'ladrillo', BR);
  caja(6.6, 7.4, TOP, 17.6, 12, 12.8, 'ladrillo', BR);
}
