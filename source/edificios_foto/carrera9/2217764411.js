export const medidas = { ancho: 7.7, fondo: 16.8, alto: 13 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e3df, W2 = 0xc9c9c6, BR = 0x8a5a45, BR2 = 0x7c4a38;
  const MW = 0xf0f0ec, MD = 0x4a3730, WOOD = 0x54291d, G = 0x59656b, SIDE = 0xcfccc4;
  const X = 3.5; // junction between the brick-banded bay and the white bay

  // ---------- massing ----------
  caja(0, X, 0, 2.7, 0.7, 14.3, 'liso', W);
  caja(X, 7.7, 0, 2.7, 1.3, 14.3, 'liso', W);
  caja(0, X, 2.6, 10.6, 0.2, 14.3, 'liso', W);
  caja(X, 7.7, 2.7, 5.5, 0.35, 14.3, 'liso', W);
  caja(X, 7.7, 5.5, 11.1, 0.0, 14.3, 'liso', W);
  // single-storey rear annex (follows the notched lot)
  caja(0, 6.9, 0, 2.8, 14.3, 16.7, 'concreto', SIDE);
  caja(0, 6.9, 2.8, 2.95, 14.3, 16.75, 'concreto', 0xa5a29b);

  // ---------- left bay: brick bands and strip windows ----------
  const bands = [[2.7, 3.5], [5.05, 5.95], [7.5, 8.4], [9.85, 10.5]];
  for (const [a, b] of bands) {
    caja(0.16, X - 0.16, a, b, 0.08, 0.25, 'ladrillo', BR);
    caja(0, X, b, b + 0.08, 0.02, 0.25, 'liso', W);
    caja(0, X, a - 0.08, a, 0.02, 0.25, 'liso', W);
  }
  caja(0, 0.16, 2.6, 10.6, 0.0, 0.25, 'liso', W);
  caja(X - 0.16, X, 2.6, 10.6, 0.0, 0.25, 'liso', W);
  const wins = [[3.62, 4.93], [6.07, 7.38], [8.52, 9.73]];
  for (const [a, b] of wins) {
    ventana('frente', 0.2, X - 0.2, a, b, 0.2, {vidrio: 0x87949a, marco: MW, grosor: 0.07, saliente: 0.07, nx: 3, ny: 1});
    // lower transom of the white frames
    caja(0.2, X - 0.2, a + 0.32, a + 0.37, 0.14, 0.22, 'metal', MW);
  }
  // For-sale sign on the third-floor window
  caja(0.95, 2.35, 6.5, 7.3, 0.09, 0.22, 'liso', 0xeeeeee);
  aviso('frente', 0.95, 2.35, 6.98, 7.3, 0.08, 'VENDE', {fondo: 0xb3262b, tinta: 0xffffff});
  aviso('frente', 0.95, 2.35, 6.74, 6.98, 0.08, '3156638247', {fondo: 0xeeeeee, tinta: 0x26262c});
  aviso('frente', 0.95, 2.35, 6.5, 6.74, 0.08, '3173817824', {fondo: 0xeeeeee, tinta: 0x26262c});

  // garage gate: white slatted metal over a solid base
  pano('frente', 0.15, X - 0.2, 0.05, 2.45, 0.68, 'liso', 0x3a3d3f);
  caja(0.15, X - 0.2, 0.03, 1.0, 0.56, 0.7, 'metal', MW);
  caja(0.15, X - 0.2, 2.3, 2.42, 0.56, 0.7, 'metal', MW);
  for (let i = 0; i <= 18; i++) {
    const x = 0.15 + i * (X - 0.42) / 18;
    caja(x, x + 0.07, 1.0, 2.3, 0.58, 0.68, 'metal', MW);
  }
  caja(1.7, 1.78, 0.03, 2.42, 0.53, 0.6, 'metal', W2);
  caja(0, 0.15, 0, 2.6, 0.2, 0.75, 'liso', W);
  caja(X - 0.2, X, 0, 2.7, 0.2, 1.35, 'liso', W);

  // ---------- right bay: white facade ----------
  // projecting slab edges
  caja(X, 7.7, 2.65, 3.1, -0.1, 0.4, 'liso', W2);
  caja(X, 7.7, 5.4, 5.8, -0.1, 0.4, 'liso', W2);
  caja(X, 7.7, 8.12, 8.24, -0.05, 0.1, 'liso', W2);
  // second floor
  ventana('frente', 3.75, 4.95, 3.65, 5.2, 0.35, {vidrio: G, marco: MD, nx: 2, ny: 1});
  ventana('frente', 5.5, 7.5, 3.65, 5.2, 0.35, {vidrio: 0x8b9294, marco: MD, nx: 3, ny: 1});
  for (let i = 1; i < 14; i++) {
    const x = 5.5 + i * 2 / 14;
    caja(x - 0.012, x + 0.012, 3.68, 5.17, 0.27, 0.36, 'metal', 0xd2d0ca);
  }
  caja(5.42, 7.58, 3.55, 3.65, 0.25, 0.4, 'liso', W2);
  // third and fourth floors
  for (const y of [6.35, 8.95]) {
    ventana('frente', 3.75, 5.0, y, y + 1.5, 0.0, {vidrio: 0x48545a, marco: MD, nx: 2, ny: 1});
    ventana('frente', 5.5, 7.5, y, y + 1.5, 0.0, {vidrio: G, marco: MD, nx: 3, ny: 1});
    caja(3.7, 5.05, y - 0.08, y, -0.08, 0.05, 'liso', W2);
    caja(5.45, 7.55, y - 0.08, y, -0.08, 0.05, 'liso', W2);
  }

  // recessed entrance: tiled step, timber door, brick wall
  caja(X, 7.7, 0, 0.14, 0.3, 1.35, 'liso', 0x9a4e36);
  caja(X, 5.3, 0.14, 0.26, 0.75, 1.35, 'liso', 0xa7553a);
  caja(3.65, 5.15, 0.26, 2.6, 1.2, 1.35, 'liso', WOOD);
  rejilla(3.72, 5.08, 0.36, 2.5, 3, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) {
      for (let k = 0; k < 4; k++) {
        const y = y0 + k * (y1 - y0) / 4;
        caja(a0, a1, y + 0.05, y + (y1 - y0) / 4 - 0.03, 1.15, 1.22, 'liso', 0x6b3726);
      }
      caja(a1 - 0.09, a1 - 0.05, 1.1, 1.45, 1.08, 1.17, 'metal', 0xb59a5a);
    } else {
      pano('frente', a0, a1, y0 + 0.1, y1, 1.19, 'vidrio', 0x3d4244);
      for (let k = 1; k < 4; k++) {
        const x = a0 + k * (a1 - a0) / 4;
        caja(x - 0.015, x + 0.015, y0 + 0.1, y1, 1.14, 1.21, 'liso', WOOD);
      }
    }
  }, {margenX: 0.03, margenY: 0.02});
  caja(5.2, 5.4, 0, 2.7, 0.5, 1.35, 'liso', W);
  caja(5.4, 7.5, 0.14, 2.65, 0.9, 1.35, 'ladrillo', BR2);
  caja(7.5, 7.7, 0, 2.7, 0.35, 1.35, 'liso', W);
  // low planter in front of the brick wall
  caja(5.5, 7.4, 0.1, 0.5, 0.45, 0.95, 'ladrillo', BR);
  techo(5.58, 7.32, 0.52, 0.88, 0.51, 'liso', 0x3f5a2c);

  // ---------- roof, left: terrace and set-back top floor ----------
  caja(0, X, 10.6, 10.85, 0.05, 0.25, 'liso', W);
  caja(0, 0.15, 10.6, 10.85, 0.25, 2.2, 'liso', W);
  baranda('frente', 0.05, X - 0.05, 10.85, 0.15, {alto: 0.6, color: 0xdcdcd8, cada: 0.5});
  techo(0.15, X, 0.25, 2.2, 10.62, 'concreto', 0x9c7a68);
  caja(0, X, 10.6, 12.5, 2.2, 10.5, 'liso', W);
  caja(0, X, 12.5, 12.65, 2.0, 10.6, 'concreto', 0xb4b2ac);
  ventana('frente', 0.3, X - 0.3, 10.95, 12.25, 2.2, {vidrio: 0x6d7a81, marco: MW, nx: 3, ny: 1});
  ventana('fondo', 0.6, 2.8, 11.1, 12.2, 10.5, {vidrio: G, marco: MW, nx: 2, ny: 1});
  caja(0, X, 10.6, 10.9, 14.1, 14.3, 'liso', W);
  caja(0, 0.15, 10.6, 10.9, 10.5, 14.1, 'liso', W);
  techo(0.15, X, 10.6, 14.1, 10.62, 'concreto', 0x8f8d88);

  // ---------- roof, right: parapet, stair box and water tank ----------
  caja(X, 7.7, 11.1, 11.45, 0.0, 0.18, 'liso', W);
  caja(X, 7.7, 11.45, 11.53, -0.06, 0.24, 'liso', W2);
  caja(X, 7.7, 11.1, 11.45, 14.12, 14.3, 'liso', W);
  caja(7.52, 7.7, 11.1, 11.45, 0.18, 14.12, 'liso', W);
  caja(X, X + 0.15, 11.1, 11.45, 0.18, 2.2, 'liso', W);
  techo(X, 7.52, 0.18, 14.12, 11.12, 'concreto', 0x8f8d88);
  caja(X, 5.6, 11.1, 12.7, 6.0, 9.2, 'concreto', SIDE);
  caja(X, 5.7, 12.7, 12.82, 5.9, 9.3, 'concreto', 0xa9a7a1);
  caja(3.9, 4.9, 12.82, 13.0, 6.8, 7.9, 'concreto', 0x8c8c88);
  caja(6.2, 7.0, 11.1, 11.5, 3.5, 4.5, 'metal', W2);
  techo(6.25, 6.95, 3.55, 4.45, 11.51, 'vidrio', 0x7d8d94);

  // ---------- rear facade ----------
  for (let f = 0; f < 3; f++) {
    const y = 3.7 + f * 2.6;
    ventana('fondo', 0.5, 3.0, y, y + 1.35, 14.3, {vidrio: G, marco: MW, nx: 3, ny: 1});
    ventana('fondo', 4.0, 5.0, y + 0.4, y + 1.35, 14.3, {vidrio: 0x7d888c, marco: MW, nx: 1, ny: 1});
    ventana('fondo', 5.5, 7.2, y, y + 1.35, 14.3, {vidrio: G, marco: MW, nx: 2, ny: 1});
  }
  ventana('fondo', 0.8, 3.0, 0.9, 2.2, 16.7, {vidrio: G, marco: MW, nx: 2, ny: 1, saliente: 0.05});
  caja(4.4, 5.4, 0, 2.15, 16.65, 16.76, 'metal', 0x77726a);

  // ---------- party walls: exposed slab lines, kept flush within the lot ----------
  for (const y of [2.62, 5.3, 7.95]) {
    pano('izq', 0.3, 14.2, y, y + 0.22, 0.0, 'concreto', 0xb9b6ae);
    pano('der', 0.5, 14.2, y + 0.1, y + 0.32, 7.7, 'concreto', 0xb9b6ae);
  }
}
