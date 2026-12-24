export const medidas = { ancho: 18.1, fondo: 21.6, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8f5a48, BR2 = 0x6e4338, WH = 0xdedcd6, GL = 0x46515c, MK = 0x2b2826;
  const BZ = 0x4a3a2c, CO = 0x8d8a84, GR = 0x77736d;
  const X0 = 0.1, X1 = 18.0;          // party walls
  const L = 6.8, D = 11.9;            // recess between both bays
  const F = 0.5, R = 1.9;             // bay plane, recess plane
  const B = 3.7, H = 2.7, S = 1.15;   // first band, storey height, spandrel height
  const T = B + 4 * H;                // underside of the roof band
  const Z1 = 9.3, Z2 = 13.5, Z3 = 21.5;

  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MAIN VOLUMES ----------
  caja(X0, X1, B, T, R, Z1, 'ladrillo', BR);
  caja(6.5, 12.5, 0, T + 0.7, Z1, Z2, 'ladrillo', BR);
  caja(X0, X1, 0, T + 0.7, Z2, Z3, 'ladrillo', BR);
  // continuous roof band, also spans over the recess
  caja(X0, X1, T, T + 0.7, F, Z1, 'ladrillo', BR);
  caja(X0, X1, T, T + 0.13, F - 0.05, F, 'liso', WH);
  soffit(X0, X1, F - 0.05, R, T - 0.005, 0x8a8781);

  // ---------- GROUND FLOOR ----------
  caja(X0, L, 0, B, 1.3, Z1, 'ladrillo', BR);
  caja(L, D, 0, B, 2.8, Z1, 'ladrillo', BR);
  caja(D, X1, 0, B, 1.7, Z1, 'ladrillo', BR);
  caja(D, 14.3, 0, B, 1.3, 1.7, 'ladrillo', BR);
  caja(14.3, 17.6, 1.9, B, 1.3, 1.7, 'ladrillo', BR);
  caja(17.6, X1, 0, B, 1.3, 1.7, 'ladrillo', BR);
  soffit(X0, X1, F - 0.05, 2.8, B - 0.005, 0xc9c6bf);

  // garage door, vertical dark boards and white lintel
  pano('frente', 14.3, 17.6, 0, 1.9, 1.68, 'liso', 0x33231d);
  for (let i = 0; i < 17; i++) {
    const x = 14.34 + i * 0.193;
    caja(x, x + 0.15, 0, 1.9, 1.63, 1.69, 'liso', 0x3b2922);
  }
  soffit(14.3, 17.6, 1.3, 1.7, 1.895, WH);
  caja(14.2, 17.7, 1.9, 2.04, 1.25, 1.31, 'liso', WH);

  // ground floor windows below the bays
  const gwin = (a, b, y0) => {
    ventana('frente', a, b, y0, 3.55, 1.3, { vidrio: 0x5b5a52, marco: BZ, grosor: 0.09, nx: 1, ny: 1 });
    const m = a + (b - a) * 0.76;
    caja(m, m + 0.07, y0, 3.55, 1.22, 1.3, 'metal', BZ);
    caja(a - 0.05, b + 0.05, y0 - 0.13, y0, 1.22, 1.31, 'ladrillo', BR2);
  };
  gwin(12.4, 14.75, 2.35);
  gwin(15.05, 17.4, 2.35);
  gwin(0.6, 3.3, 1.75);
  gwin(3.8, 6.3, 1.75);

  // raised planters / plinth and entrance steps
  caja(X0, L, 0, 1.0, 0.7, 1.3, 'ladrillo', 0x9a5540);
  caja(X0, L, 1.0, 1.1, 0.65, 1.3, 'concreto', CO);
  caja(9.5, 14.1, 0, 1.35, 0.6, 1.3, 'ladrillo', 0x9a5540);
  caja(9.5, D, 0, 1.35, 1.3, 1.7, 'ladrillo', 0x9a5540);
  caja(9.45, 14.15, 1.35, 1.46, 0.55, 1.3, 'concreto', CO);
  caja(9.45, D, 1.35, 1.46, 1.3, 1.75, 'concreto', CO);
  techo(9.65, 13.95, 0.75, 1.25, 1.47, 'liso', 0x3f5a30);
  caja(L, D, 0, 0.9, 1.75, 2.8, 'concreto', CO);
  for (let i = 0; i < 4; i++)
    caja(L, 9.45, 0, 0.18 * (i + 1), 0.7 + i * 0.26, 1.75, 'concreto', 0x99958d);

  // dark glazed entrance
  caja(L, 7.5, 0.9, B, 2.7, 2.8, 'liso', 0xc4c1ba);
  ventana('frente', 7.5, 9.1, 0.9, 3.5, 2.8, { vidrio: 0x23272b, marco: MK, nx: 2, ny: 1 });
  ventana('frente', 9.1, D, 0.9, 3.5, 2.8, { vidrio: 0x23272b, marco: MK, nx: 3, ny: 1 });
  aviso('frente', 10.3, 11.7, 2.75, 3.05, 2.72, 'EDIFICIO', { fondo: 0x23272b, tinta: 0xd8d8d4 });

  // ---------- FOUR UPPER STOREYS ----------
  for (let i = 0; i < 4; i++) {
    const y = B + i * H, w0 = y + S, w1 = y + H;
    const g = i === 0 ? 0x4b4a40 : GL;
    const o = { vidrio: g, marco: MK, grosor: 0.045, saliente: 0.04 };

    // left bay
    caja(X0, L, y, w0, F, R, 'ladrillo', BR);
    caja(X0, L + 0.05, y, y + 0.13, F - 0.05, R, 'liso', WH);
    caja(X0, L + 0.06, w0 - 0.13, w0, F - 0.06, R, 'ladrillo', BR2);
    caja(X0, 0.4, w0, w1, F, R, 'ladrillo', BR);
    caja(0.4, L - 0.08, w0, w1, F + 0.1, R, 'vidrio', g);
    ventana('frente', 0.4, L - 0.08, w0, w1, F + 0.1, { ...o, nx: 4, ny: 1 });
    ventana('der', F + 0.1, R, w0, w1, L - 0.08, { ...o, nx: 2, ny: 1 });

    // right bay
    caja(D, X1, y, w0, F, R, 'ladrillo', BR);
    caja(D - 0.05, X1, y, y + 0.13, F - 0.05, R, 'liso', WH);
    caja(D - 0.06, X1, w0 - 0.13, w0, F - 0.06, R, 'ladrillo', BR2);
    caja(17.72, X1, w0, w1, F, R, 'ladrillo', BR);
    caja(D + 0.08, 17.72, w0, w1, F + 0.1, R, 'vidrio', g);
    ventana('frente', D + 0.08, 17.72, w0, w1, F + 0.1, { ...o, nx: 4, ny: 1 });
    ventana('izq', F + 0.1, R, w0, w1, D + 0.08, { ...o, nx: 2, ny: 1 });

    // undersides of the projecting bands
    if (i > 0) {
      soffit(X0, L + 0.05, F - 0.05, R, y - 0.005, WH);
      soffit(D - 0.05, X1, F - 0.05, R, y - 0.005, WH);
    }

    // recessed centre: two windows with a slim brick pier
    caja(L, D, y, y + 0.13, R - 0.05, R, 'liso', WH);
    caja(L, D, w0 - 0.13, w0, R - 0.06, R, 'ladrillo', BR2);
    ventana('frente', L, 9.22, w0, w1, R, { ...o, nx: 2, ny: 1 });
    ventana('frente', 9.48, D, w0, w1, R, { ...o, nx: 2, ny: 1 });
  }

  // small street number plate on the first band
  pano('frente', 9.3, 9.65, 3.95, 4.07, R - 0.02, 'liso', 0x2c6a78);

  // ---------- LIGHT WELLS AND BACK ----------
  for (let i = 0; i < 5; i++) {
    const y0 = i === 0 ? 1.5 : B + (i - 1) * H + S;
    const y1 = i === 0 ? 3.1 : y0 + 1.4;
    const o = { vidrio: GL, marco: 0xc9c9c5, nx: 2, ny: 1 };
    const wells = [[1.2, 2.8], [4.0, 5.6], [13.4, 15.0], [15.8, 17.4]];
    for (const [a, b] of wells) {
      ventana('fondo', a, b, y0, y1, Z1, o);
      ventana('frente', a, b, y0, y1, Z2, o);
    }
    ventana('izq', 10.4, 12.2, y0, y1, 6.5, o);
    ventana('der', 10.4, 12.2, y0, y1, 12.5, o);
    rejilla(0.6, 17.5, y0, y1, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, Z3, { vidrio: GL, marco: MK, nx: 3, ny: 1 });
    }, { margenX: 0.35, margenY: 0 });
    if (i > 0) {
      const y = B + (i - 1) * H;
      caja(X0, X1, y, y + 0.13, Z3, Z3 + 0.05, 'liso', WH);
      caja(X0, X1, y0 - 0.13, y0, Z3, Z3 + 0.05, 'ladrillo', BR2);
    }
  }
  caja(X0, X1, T, T + 0.13, Z3, Z3 + 0.05, 'liso', WH);

  // ---------- ROOF ----------
  const Y = T + 0.7, P = T + 1.35;
  techo(X0, X1, F, Z1, Y + 0.01, 'concreto', GR);
  techo(6.5, 12.5, Z1, Z2, Y + 0.01, 'concreto', GR);
  techo(X0, X1, Z2, Z3, Y + 0.01, 'concreto', GR);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, Y, P - 0.12, z0, z1, 'ladrillo', BR);
    caja(x0, x1, P - 0.12, P, z0, z1, 'ladrillo', BR2);
  };
  par(X0, X1, F, F + 0.2);
  par(X0, X0 + 0.2, F + 0.2, Z1);
  par(X1 - 0.2, X1, F + 0.2, Z1);
  par(X0 + 0.2, 6.5, Z1 - 0.2, Z1);
  par(12.5, X1 - 0.2, Z1 - 0.2, Z1);
  par(6.5, 6.7, Z1 - 0.2, Z2 + 0.2);
  par(12.3, 12.5, Z1 - 0.2, Z2 + 0.2);
  par(X0 + 0.2, 6.5, Z2, Z2 + 0.2);
  par(12.5, X1 - 0.2, Z2, Z2 + 0.2);
  par(X0, X0 + 0.2, Z2, Z3 - 0.2);
  par(X1 - 0.2, X1, Z2, Z3 - 0.2);
  par(X0, X1, Z3 - 0.2, Z3);

  // brick chimney
  caja(4.2, 5.3, Y, 16.75, 2.6, 3.5, 'ladrillo', BR);
  caja(4.1, 5.4, 16.75, 16.9, 2.5, 3.6, 'concreto', CO);
  caja(4.4, 4.7, 16.9, 17.2, 2.9, 3.2, 'metal', 0x6c6c6a);
  caja(4.85, 5.1, 16.9, 17.15, 2.9, 3.15, 'metal', 0x6c6c6a);

  // stair and lift housing
  caja(7.8, 11.2, Y, 17.1, 9.7, 13.0, 'ladrillo', BR);
  caja(7.7, 11.3, 17.1, 17.25, 9.6, 13.1, 'concreto', CO);
  ventana('frente', 8.6, 10.4, 15.9, 16.8, 9.7, { vidrio: GL, marco: MK, nx: 2, ny: 1 });

  // sloped white-framed skylight over the right bay
  const a = 11.8, b = 17.0, yt = 16.8;
  caja(a, b, Y, yt, 3.5, 6.0, 'liso', 0xcfccc5);
  inclinado(a, b, Y, 1.8, yt, 3.5, 'vidrio', 0x8b99a3);
  for (const x of [a, b])
    cuad([x, Y, 1.8], [x, Y, 3.5], [x, yt, 3.5], [x, yt - 0.03, 3.47], 'vidrio', 0x8b99a3);
  for (let i = 0; i <= 8; i++) {
    const x = a + i * (b - a - 0.07) / 8;
    inclinado(x, x + 0.07, Y + 0.03, 1.79, yt + 0.03, 3.49, 'metal', 0xe6e5e0);
  }
  caja(a, b, yt - 0.02, yt + 0.06, 3.42, 3.56, 'metal', 0xe6e5e0);
}
