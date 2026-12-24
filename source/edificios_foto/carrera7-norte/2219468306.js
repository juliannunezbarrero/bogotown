export const medidas = { ancho: 10.3, fondo: 25, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa86c51, LAD2 = 0x935a43, OSC = 0x2b2826, VID = 0x39424b, VID2 = 0x55606a;
  const PERS = 0xa39c8e, MAD = 0x6b3524, MAD2 = 0x4a2419, GRIS = 0x8b8780, VERDE = 0x4c6b35, PIED = 0xcfc9bd;
  const B = 4.6, F = 2.65, X = 10.12, XB = 9.95;
  const T5 = B + 5 * F + 0.55, R = B + 6 * F + 0.5;
  const fl = n => B + (n - 1) * F; // floor level of upper row n (1..6)
  const sg = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // ---------- MASSING: ground level ----------
  caja(0.1, 8.6, 0, B, 1.5, 8.7, 'ladrillo', LAD);
  caja(8.6, XB, 0, B, 1.5, 3.0, 'ladrillo', LAD);
  caja(8.6, XB, 0, B, 5.4, 8.7, 'ladrillo', LAD);
  caja(3.6, XB, 0, B, 8.7, 13.7, 'ladrillo', LAD);
  caja(0.1, XB, 0, B, 13.7, 22.5, 'ladrillo', LAD);
  caja(2.6, XB, 0, B, 22.5, 24.9, 'ladrillo', LAD);
  // ---------- MASSING: upper floors, stepped front ----------
  caja(0.1, 3.6, B, fl(4), 0.1, 8.7, 'ladrillo', LAD);
  caja(0.1, 3.6, fl(4), fl(6), 1.9, 8.7, 'ladrillo', LAD);
  caja(0.1, 3.6, fl(6), R, 3.6, 8.7, 'ladrillo', LAD);
  caja(3.6, 7.2, B, T5, 0.4, 3.2, 'ladrillo', LAD);
  caja(7.2, X, B, fl(5), 0.75, 3.2, 'ladrillo', LAD);
  caja(7.2, 8.9, fl(5), T5, 0.75, 3.2, 'ladrillo', LAD);
  caja(8.9, X, fl(5), T5, 1.7, 3.2, 'ladrillo', LAD);
  caja(3.6, X, B, R, 3.2, 21, 'ladrillo', LAD);
  caja(0.1, 3.6, B, R, 13.7, 21, 'ladrillo', LAD);
  caja(2.6, X, B, fl(5), 21, 24.9, 'ladrillo', LAD);
  caja(0.1, 2.6, B, fl(5), 21, 22.5, 'ladrillo', LAD);

  // ---------- Soldier courses at the base of the overhang and at the tops ----------
  const banda = (c, a0, a1, y0, y1, p) => pano(c, a0, a1, y0, y1, p + sg(c) * 0.012, 'ladrillo', LAD2);
  banda('frente', 0.1, 3.6, B, B + 0.25, 0.1);
  banda('frente', 3.6, 7.2, B, B + 0.25, 0.4);
  banda('frente', 7.2, X, B, B + 0.25, 0.75);
  banda('der', 0.75, 24.9, B, B + 0.25, X);
  banda('der', 5.4, 24.9, 2.25, 2.5, XB);
  banda('frente', 0.1, 3.6, fl(4) - 0.25, fl(4), 0.1);
  banda('frente', 3.6, 7.2, T5 - 0.25, T5, 0.4);
  banda('frente', 7.2, 8.9, T5 - 0.25, T5, 0.75);
  banda('der', 1.7, 3.2, T5 - 0.25, T5, X);
  banda('der', 3.2, 21, R - 0.25, R, X);

  // ---------- Vertical glazed strips with dark spandrels ----------
  const tira = (c, a0, a1, p, n0, n1, lado) => {
    const s = sg(c), w = Math.min(0.5, (a1 - a0) * 0.27);
    pano(c, a0, a1, fl(n0) + 0.3, fl(n1) + 2.5, p + s * 0.015, 'metal', OSC);
    for (let n = n0; n <= n1; n++) {
      const y0 = fl(n) + 0.38, y1 = fl(n) + 2.42, p2 = p + s * 0.03;
      const v = n === 1 ? VID2 : VID;
      if (lado === 'i') {
        ventana(c, a0, a0 + w, y0, y1, p2, {vidrio: v, marco: OSC, grosor: 0.05, ny: 2});
        ventana(c, a0 + w, a1, y0, y1, p2, {vidrio: v, marco: OSC, grosor: 0.06, nx: 2});
      } else if (lado === 'd') {
        ventana(c, a0, a1 - w, y0, y1, p2, {vidrio: v, marco: OSC, grosor: 0.06, nx: 2});
        ventana(c, a1 - w, a1, y0, y1, p2, {vidrio: v, marco: OSC, grosor: 0.05, ny: 2});
      } else {
        ventana(c, a0, a1, y0, y1, p2, {vidrio: v, marco: OSC, grosor: 0.05});
      }
    }
  };
  const vent = (c, a0, a1, y0, y1, p, nx) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: VID, marco: OSC, nx: nx || 1});

  // Main facade
  tira('frente', 1.25, 3.56, 0.1, 1, 2, 'i');
  tira('der', 0.12, 0.39, 3.6, 1, 2, '');
  tira('frente', 4.9, 7.16, 0.4, 1, 5, 'i');
  tira('der', 0.42, 0.74, 7.2, 1, 5, '');
  tira('frente', 9.1, X - 0.03, 0.75, 1, 4, 'i');
  tira('der', 0.78, 1.35, X, 1, 4, '');
  // Left block, third row
  vent('frente', 0.2, 0.8, fl(3) + 1.3, fl(3) + 1.95, 0.1);
  inclinado(0.2, 0.8, fl(3) + 1.35, -0.18, fl(3) + 1.95, 0.04, 'vidrio', VID);
  vent('frente', 1.1, 1.35, fl(3) + 0.75, fl(3) + 2.05, 0.1);
  vent('frente', 1.35, 3.0, fl(3) + 0.75, fl(3) + 2.05, 0.1, 2);
  // Left block, fifth row (set back)
  vent('frente', 0.55, 1.2, fl(5) + 1.2, fl(5) + 1.95, 1.9);
  vent('frente', 1.5, 3.3, fl(5) + 0.8, fl(5) + 2.1, 1.9, 2);
  // Small windows of the right block
  for (const n of [1, 2, 3, 4]) vent('frente', 7.45, 8.15, fl(n) + 1.2, fl(n) + 1.95, 0.75);
  vent('frente', 7.45, 8.5, fl(5) + 0.9, fl(5) + 2.1, 0.75, 2);
  aviso('frente', 8.45, 8.9, B + 0.4, B + 0.7, 0.73, 'CALLE', {fondo: 0x24262a, tinta: 0xd8d8d0});

  // ---------- Glazed terrace, left block, fourth row ----------
  const y4 = fl(4);
  caja(0.2, 3.5, y4, y4 + 1.95, 0.6, 1.9, 'vidrio', VID);
  ventana('frente', 0.2, 3.5, y4 + 0.1, y4 + 1.95, 0.6, {vidrio: VID, marco: OSC, nx: 4});
  ventana('izq', 0.6, 1.9, y4 + 0.1, y4 + 1.95, 0.2, {vidrio: VID, marco: OSC, nx: 2});
  caja(0.1, 3.6, y4 + 1.95, y4 + 2.07, 0.25, 1.9, 'metal', OSC);
  baranda('frente', 0.12, 3.58, y4, 0.18, {alto: 0.8, color: OSC, cada: 0.6});
  caja(0.1, 3.6, y4 + 0.35, y4 + 0.43, 0.14, 0.2, 'metal', OSC);
  caja(0.1, 0.16, y4, y4 + 0.43, 0.14, 0.2, 'metal', OSC);
  baranda('izq', 0.18, 1.9, y4, 0.16, {alto: 0.8, color: OSC, cada: 0.6});

  // ---------- Glazed corner terrace, fifth row ----------
  const y5 = fl(5);
  caja(8.98, X - 0.08, y5, y5 + 1.95, 0.85, 1.7, 'vidrio', VID2);
  ventana('frente', 8.98, X - 0.08, y5, y5 + 1.95, 0.85, {vidrio: VID2, marco: OSC, nx: 2, ny: 2});
  ventana('der', 0.85, 1.7, y5, y5 + 1.95, X - 0.08, {vidrio: VID2, marco: OSC, nx: 2, ny: 2});
  caja(8.9, X, y5 + 1.95, y5 + 2.05, 0.78, 1.7, 'metal', OSC);

  // ---------- Roof terrace glasshouses along the front ----------
  const invern = (x0, x1, y, z0, z1, h, nx) => {
    caja(x0, x1, y, y + h, z0, z1, 'vidrio', 0x7f8d92);
    ventana('frente', x0, x1, y, y + h, z0, {vidrio: 0x7f8d92, marco: OSC, nx: nx, ny: 2});
    caja(x0 - 0.06, x1 + 0.06, y + h, y + h + 0.08, z0 - 0.08, z1, 'metal', OSC);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + (x1 - x0 - 0.05) * i / nx;
      caja(x, x + 0.05, y + h + 0.08, y + h + 0.13, z0 - 0.08, z1, 'metal', OSC);
    }
  };
  invern(0.2, 3.5, fl(6), 2.35, 3.6, 2.0, 5);
  baranda('frente', 0.15, 3.58, fl(6), 1.98, {alto: 0.8, color: OSC, cada: 0.5});
  invern(3.75, 7.1, T5, 0.8, 3.2, 1.75, 5);
  baranda('frente', 5.0, 7.15, T5, 0.47, {alto: 0.6, color: OSC, cada: 0.5});
  invern(7.3, 8.7, T5, 1.2, 3.2, 1.6, 2);
  baranda('frente', 8.8, X - 0.05, T5, 1.78, {alto: 0.8, color: OSC, cada: 0.35});
  baranda('der', 1.78, 3.2, T5, X - 0.06, {alto: 0.8, color: OSC, cada: 0.35});
  techo(3.65, X - 0.05, 0.8, 3.2, T5 + 0.01, 'concreto', GRIS);

  // ---------- Side street facade ----------
  vent('der', 1.75, 2.95, fl(5) + 0.85, fl(5) + 2.2, X, 2);
  tira('der', 4.0, 5.7, X, 1, 5, 'd');
  tira('der', 7.95, 10.1, X, 1, 6, 'd');
  tira('der', 10.55, 12.9, X, 1, 6, 'd');
  tira('der', 15.55, 17.5, X, 1, 4, 'd');
  vent('der', 15.8, 16.5, fl(6) + 1.4, fl(6) + 2.05, X);
  vent('der', 17.9, 20.0, fl(6) + 0.85, fl(6) + 2.15, X, 2);
  vent('der', 17.9, 20.0, fl(5) + 0.85, fl(5) + 2.15, X, 2);
  for (const n of [1, 2, 3, 4]) {
    vent('der', 18.7, 19.5, fl(n) + 1.35, fl(n) + 2.0, X);
    vent('der', 20.6, 22.7, fl(n) + 0.85, fl(n) + 2.1, X, 2);
  }
  cuad([X + 0.03, fl(4) + 2.0, 18.7], [X + 0.03, fl(4) + 2.0, 19.5], [10.29, fl(4) + 1.45, 19.5], [10.29, fl(4) + 1.45, 18.7], 'vidrio', VID);

  // Chimney shafts running up the side facade
  for (const [z0, z1] of [[5.9, 7.7], [13.15, 15.2]]) {
    caja(9.2, 10.28, B, R + 1.35, z0, z1, 'ladrillo', LAD);
    caja(9.12, 10.3, R + 1.35, R + 1.6, z0 - 0.08, z1 + 0.08, 'ladrillo', LAD2);
    const m = (z0 + z1) / 2;
    for (const d of [-0.42, 0.42]) {
      pano('der', m + d - 0.2, m + d + 0.2, R + 0.75, R + 1.12, 10.292, 'liso', 0x211d1b);
      pano('izq', m + d - 0.2, m + d + 0.2, R + 0.75, R + 1.12, 9.19, 'liso', 0x211d1b);
    }
  }

  // First level windows above the garage
  for (const [a, b, n] of [[6.2, 9.3, 4], [10.0, 12.6, 3], [15.2, 17.3, 2], [20.5, 22.6, 2]]) {
    ventana('der', a, b, 2.8, 4.15, XB, {vidrio: VID2, marco: OSC, nx: n});
    if (n < 4) for (let k = 0; k < 4; k++)
      pano('der', a + 0.1, b - 0.5, 2.95 + k * 0.28, 3.08 + k * 0.28, XB + 0.045, 'liso', PERS);
  }
  vent('der', 18.8, 19.6, 3.3, 4.1, XB);

  // Timber slatted garage front
  pano('der', 6.0, 24.6, 0, 2.2, XB + 0.012, 'liso', MAD2);
  for (let i = 0; i < 74; i++) {
    const z = 6.05 + i * 0.25;
    if (i === 38) continue;
    caja(XB, XB + 0.07, 0.05, 2.17, z, z + 0.15, 'liso', MAD);
  }
  caja(XB, XB + 0.1, 2.15, 2.25, 6.0, 24.6, 'metal', OSC);

  // Side entrance: recess, marble steps, brick cheeks, timber door
  caja(8.6, 10.2, 0, 1.35, 3.0, 3.45, 'ladrillo', LAD);
  caja(8.6, 10.2, 0, 1.35, 4.95, 5.4, 'ladrillo', LAD);
  techo(8.7, 10.1, 3.08, 3.38, 1.36, 'liso', VERDE);
  techo(8.7, 10.1, 5.02, 5.32, 1.36, 'liso', VERDE);
  for (let i = 0; i < 7; i++)
    caja(8.6, 10.2 - i * 0.2, i * 0.18, (i + 1) * 0.18, 3.45, 4.95, 'concreto', PIED);
  caja(8.6, 8.68, 1.26, 3.7, 3.5, 4.9, 'liso', MAD2);
  ventana('der', 3.6, 4.15, 1.4, 3.6, 8.68, {vidrio: VID, marco: MAD2});
  pano('der', 4.25, 4.8, 1.4, 3.6, 8.69, 'liso', MAD);

  // ---------- Main street ground floor ----------
  ventana('frente', 0.9, 3.3, 1.35, 4.05, 1.5, {vidrio: VID, marco: OSC, nx: 3});
  aviso('frente', 1.0, 3.05, 2.85, 4.0, 1.38, 'SE ARRIENDA LOCAL COMERCIAL', {fondo: 0xe9e6e0, tinta: 0xb3262b});
  caja(1.0, 3.05, 2.86, 3.99, 1.4, 1.5, 'liso', 0xe0ddd6);
  ventana('frente', 5.2, 7.2, 1.3, 4.05, 1.5, {vidrio: 0x2c3238, marco: OSC, nx: 3});
  caja(6.17, 6.23, 2.2, 2.8, 1.4, 1.5, 'metal', 0xa8a8a4);
  ventana('frente', 8.65, XB - 0.05, 1.35, 4.05, 1.5, {vidrio: VID2, marco: OSC, nx: 2, ny: 2});
  ventana('der', 1.55, 2.9, 1.35, 4.05, XB, {vidrio: VID2, marco: OSC, nx: 2, ny: 2});
  caja(9.75, 10.05, 0, B, 0.85, 1.15, 'concreto', 0xb5aea1);
  // Planters and steps
  const jardin = (x0, x1, z0, h) => {
    caja(x0, x1, 0, h, z0, 1.5, 'ladrillo', LAD);
    techo(x0 + 0.18, x1 - 0.18, z0 + 0.18, 1.45, h + 0.012, 'liso', VERDE);
  };
  jardin(0.1, 5.0, -0.7, 1.2);
  caja(5.0, 6.9, 0, 1.2, -1.2, 0.4, 'ladrillo', LAD);
  techo(5.15, 6.75, -1.05, 0.25, 1.212, 'liso', VERDE);
  jardin(8.5, 10.2, -1.2, 1.2);
  caja(5.0, 8.5, 0, 1.3, 0.4, 1.5, 'concreto', PIED);
  for (let i = 0; i < 7; i++)
    caja(6.9, 8.5, i * 0.1625, (i + 1) * 0.1625, -1.4 + i * 0.257, 0.4, 'concreto', PIED);

  // ---------- Rear stepped terrace ----------
  techo(2.7, X - 0.1, 21, 24.8, fl(5) + 0.012, 'concreto', GRIS);
  caja(6.5, X - 0.1, fl(5), fl(5) + 2.0, 21, 24.5, 'vidrio', VID2);
  ventana('der', 21.05, 24.5, fl(5), fl(5) + 2.0, X - 0.1, {vidrio: VID2, marco: OSC, nx: 5, ny: 2});
  ventana('fondo', 6.5, X - 0.1, fl(5), fl(5) + 2.0, 24.5, {vidrio: VID2, marco: OSC, nx: 4, ny: 2});
  caja(6.4, X, fl(5) + 2.0, fl(5) + 2.12, 21, 24.65, 'metal', OSC);
  baranda('fondo', 2.65, X - 0.02, fl(5), 24.8, {alto: 0.9, color: OSC, cada: 0.4});
  baranda('izq', 22.5, 24.8, fl(5), 2.68, {alto: 0.9, color: OSC, cada: 0.4});

  // ---------- Back and light well ----------
  for (let n = 1; n <= 4; n++) {
    vent('fondo', 3.3, 5.3, fl(n) + 0.8, fl(n) + 2.15, 24.9, 2);
    vent('fondo', 6.9, 9.2, fl(n) + 0.8, fl(n) + 2.15, 24.9, 2);
    vent('fondo', 0.7, 1.9, fl(n) + 1.0, fl(n) + 2.1, 22.5);
  }
  for (let n = 5; n <= 6; n++) {
    vent('fondo', 1.0, 2.8, fl(n) + 0.8, fl(n) + 2.1, 21, 2);
    vent('fondo', 4.0, 5.8, fl(n) + 0.8, fl(n) + 2.1, 21, 2);
  }
  vent('fondo', 7.2, 9.2, fl(6) + 0.8, fl(6) + 2.1, 21, 2);
  for (let n = 1; n <= 6; n++) {
    vent('izq', 9.4, 10.8, fl(n) + 0.9, fl(n) + 2.1, 3.6, 2);
    vent('izq', 11.6, 13.0, fl(n) + 0.9, fl(n) + 2.1, 3.6, 2);
    vent('fondo', 1.0, 2.6, fl(n) + 0.9, fl(n) + 2.1, 8.7, 2);
    vent('frente', 1.0, 2.6, fl(n) + 0.9, fl(n) + 2.1, 13.7, 2);
  }

  // ---------- Roof ----------
  techo(3.6, X, 3.2, 21, R + 0.012, 'concreto', GRIS);
  techo(0.1, 3.6, 3.6, 8.7, R + 0.012, 'concreto', GRIS);
  techo(0.1, 3.6, 13.7, 21, R + 0.012, 'concreto', GRIS);
  const P = R + 0.35;
  const muro = (x0, x1, z0, z1) => caja(x0, x1, R, P, z0, z1, 'ladrillo', LAD2);
  muro(X - 0.2, X, 3.2, 21);
  muro(3.6, X - 0.2, 3.2, 3.4);
  muro(0.1, 3.6, 3.6, 3.8);
  muro(0.1, 0.3, 3.8, 8.7);
  muro(0.3, 3.8, 8.5, 8.7);
  muro(3.6, 3.8, 8.7, 13.7);
  muro(0.3, 3.8, 13.7, 13.9);
  muro(0.1, 0.3, 13.7, 21);
  muro(0.3, X - 0.2, 20.8, 21);
  // Lift and stair housing
  caja(4.3, 7.2, R, R + 1.7, 9.2, 13.2, 'ladrillo', LAD);
  caja(4.2, 7.3, R + 1.7, R + 1.85, 9.1, 13.3, 'concreto', GRIS);
  pano('der', 10.4, 11.3, R + 0.02, R + 1.6, 7.215, 'metal', 0x55575a);
  // Telecom antennas
  const antena = (x, z, h) => {
    caja(x - 0.04, x + 0.04, R, R + h, z - 0.04, z + 0.04, 'metal', 0x9a9c9d);
    caja(x + 0.04, x + 0.2, R + h - 1.3, R + h - 0.1, z - 0.13, z + 0.13, 'liso', 0xd9dad8);
  };
  antena(9.4, 4.2, 2.5);
  antena(9.4, 5.1, 2.3);
  antena(9.0, 8.6, 3.0);
  antena(9.4, 10.6, 3.2);
  antena(9.4, 11.3, 3.0);
  antena(8.9, 11.0, 2.7);
  caja(8.9, 9.4, R + 0.9, R + 0.96, 10.97, 11.03, 'metal', 0x9a9c9d);
  caja(9.37, 9.43, R + 0.9, R + 0.96, 10.6, 11.3, 'metal', 0x9a9c9d);
}
