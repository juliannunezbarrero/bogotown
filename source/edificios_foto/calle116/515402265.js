export const medidas = { ancho: 33, fondo: 37.8, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d2c0, MARRON = 0x54443f, TAN = 0xa48d74, PIEDRA = 0x8f8279, GRAVA = 0xa89a80;
  const MARCO = 0x2b2d30, REJA = 0xc9c9c2, ACERO = 0x3a3d42, GRIS = 0x8b8a86;
  const H = 16.6, B = 4.4, T = 1.2, ZF = 37.6;
  const SILL = [5.65, 8.35, 11.05, 13.75], HV = 1.5;
  const VID = [0x98a3a8, 0x7f8b92, 0xa9b0b0, 0x59636b, 0x8d989c];

  // ---------- main volumes ----------
  caja(5.5, 33, B, H, 0, 24, 'concreto', CREMA);
  caja(5.5, 33, 0, B, 0.35, 24, 'concreto', CREMA);
  caja(5.5, 19, 0, H, 24, ZF, 'concreto', CREMA);

  // stepped left flank, following the oblique side street
  caja(4.0, 5.5, 0, H, 4, 8.5, 'concreto', CREMA);
  caja(4.3, 5.5, 0, H + 0.3, 8.5, 11.5, 'liso', MARRON);
  caja(2.4, 5.5, 4.2, H, 11.5, 20, 'concreto', CREMA);
  caja(3.0, 5.5, 0, 4.2, 11.5, 20, 'concreto', CREMA);
  caja(4.5, 5.5, 0, H, 20, 24, 'concreto', CREMA);
  caja(1.2, 5.5, 0, H, 24, 30, 'concreto', CREMA);
  caja(1.5, 5.5, 0, H + 0.3, 30, 31.5, 'liso', MARRON);
  caja(0.15, 5.5, 0, H, 31.5, ZF, 'concreto', CREMA);

  // ---------- brown pilasters of the main facade ----------
  caja(5.42, 6.75, 0, H + 0.06, -0.08, 4, 'liso', MARRON);
  caja(12.08, 13.33, B - 0.02, H + 0.06, -0.08, 0.3, 'liso', MARRON);
  caja(18.08, 19.33, B - 0.02, H + 0.06, -0.08, 0.3, 'liso', MARRON);
  caja(26.93, 28.68, B - 0.02, H + 0.06, -0.08, 0.3, 'liso', MARRON);
  caja(31.25, 33, 0, H + 0.06, -0.08, 0.5, 'liso', MARRON);
  // vertical joint of the wide bay
  caja(23.1, 23.2, B, H, -0.03, 0.05, 'liso', 0xc4bdab);
  caja(23.1, 23.2, T, B, 0.32, 0.4, 'liso', 0xc4bdab);

  // ---------- stone base and raised planters ----------
  caja(3.8, 33, 0, T, -1.4, 0.35, 'ladrillo', PIEDRA);
  techo(4.0, 32.9, -1.2, 0.3, T + 0.02, 'concreto', GRAVA);
  caja(6.75, 31.25, T, T + 0.35, 0.29, 0.4, 'ladrillo', PIEDRA);
  caja(3.8, 5.5, 0, T, 0.35, 4, 'ladrillo', PIEDRA);
  caja(2.6, 4.3, 0, T, 4, 11.5, 'ladrillo', PIEDRA);
  caja(1.3, 3.0, 0, T, 11.5, 20, 'ladrillo', PIEDRA);
  caja(0.2, 1.2, 0, T, 24, 31.5, 'ladrillo', PIEDRA);

  // ---------- windows ----------
  // wide pane with narrow casements at the ends
  const ventF = (a0, a1, y0, y1, p, k, lados) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID[k % 5], marco: MARCO, grosor: 0.08});
    const d = Math.min(0.42, (a1 - a0) * 0.17);
    if (lados & 1) caja(a0 + d, a0 + d + 0.07, y0, y1, p - 0.06, p, 'metal', MARCO);
    if (lados & 2) caja(a1 - d - 0.07, a1 - d, y0, y1, p - 0.06, p, 'metal', MARCO);
  };
  const reja = (cara, a0, a1, y0, y1, p) => {
    const n = Math.max(4, Math.round((a1 - a0) / 0.28));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.013, a + 0.013, y0 + 0.05, y1 - 0.05, p, 'metal', REJA);
    }
    for (let j = 1; j < 3; j++) {
      const y = y0 + (y1 - y0) * j / 3;
      pano(cara, a0 + 0.05, a1 - 0.05, y - 0.012, y + 0.012, p, 'metal', REJA);
    }
  };
  const VF = [
    [6.85, 9.2, 3], [9.65, 12.0, 2], [13.42, 15.5, 3], [15.85, 18.0, 3],
    [19.5, 22.95, 3], [23.35, 26.8, 3], [28.76, 31.17, 3]
  ];
  for (let f = 0; f < 4; f++)
    VF.forEach((v, i) => ventF(v[0], v[1], SILL[f], SILL[f] + HV, 0, f * 3 + i * 2, v[2]));
  // the casement left open on the top floor
  cuad([17.98, 13.8, -0.05], [18.05, 13.8, -0.42], [18.05, 15.2, -0.42], [17.98, 15.2, -0.05], 'metal', MARCO);

  const VB = [
    [6.95, 9.2], [9.6, 11.9], [14.1, 15.55], [15.9, 17.3],
    [19.4, 22.95], [23.35, 26.9], [28.76, 31.17]
  ];
  VB.forEach((v, i) => {
    ventF(v[0], v[1], 2.75, 4.28, 0.35, i === 5 ? 3 : i, 3);
    reja('frente', v[0], v[1], 2.75, 4.28, 0.27);
  });

  // left flank
  const izq = (a0, a1, y0, y1, p, k, nx) =>
    ventana('izq', a0, a1, y0, y1, p, {vidrio: VID[k % 5], marco: MARCO, nx: nx, ny: 1});
  const niveles = [2.7].concat(SILL);
  niveles.forEach((y, f) => {
    // corner-window bay next to the main facade
    izq(4.06, 8.1, y, y + HV, 4.0, f + 1, 3);
    ventana('frente', 4.06, 5.36, y, y + HV, 4, {vidrio: VID[(f + 1) % 5], marco: MARCO, nx: 2, ny: 1});
    if (f === 0) {
      reja('izq', 4.06, 8.1, y, y + HV, 3.91);
      reja('frente', 4.06, 5.36, y, y + HV, 3.91);
    }
    // small windows in the brown walls
    izq(10.5, 11.1, y + 0.5, y + 1.3, 4.3, 3, 1);
    // overhanging central volume
    if (f === 0) {
      izq(11.9, 14.2, 2.3, 3.9, 3.0, 3, 2);
      izq(14.4, 16.7, 2.3, 3.9, 3.0, 1, 2);
      izq(16.9, 19.2, 2.3, 3.9, 3.0, 3, 2);
    } else {
      izq(12.0, 14.7, y, y + HV, 2.4, f, 2);
      izq(15.0, 17.7, y, y + HV, 2.4, f + 2, 2);
      izq(20.6, 23.4, y, y + HV, 4.5, 3, 3);
    }
    // second corner-window bay
    izq(24.06, 27.6, y, y + HV, 1.2, f + 2, 3);
    ventana('frente', 1.27, 4.3, y, y + HV, 24, {vidrio: VID[(f + 2) % 5], marco: MARCO, nx: 3, ny: 1});
    // last volume
    izq(31.9, 34.3, y, y + HV, 0.15, f, 2);
    izq(34.8, 37.2, y, y + HV, 0.15, f + 3, 2);
  });
  caja(2.32, 2.5, 4.2, H + 0.05, 18.1, 19.2, 'liso', TAN);
  caja(1.12, 1.3, 0, H + 0.05, 28.2, 29.3, 'liso', TAN);

  // side entrance: steps, glazed door, canopy
  for (let k = 0; k < 6; k++)
    caja(1.7 + 0.33 * k, 4.5, 0.2 * k, 0.2 * (k + 1), 20, 24, 'concreto', 0x9c9287);
  ventana('izq', 20.5, 23.5, T, 3.8, 4.5, {vidrio: 0x3f484e, marco: MARCO, nx: 4, ny: 1});
  caja(2.9, 4.5, 4.0, 4.2, 20, 24, 'concreto', MARRON);

  // rear facades and inner side of the back wing
  niveles.forEach((y, f) => {
    rejilla(19.5, 32.7, y, y + HV, 4, 1, (a0, a1, y0, y1, i) =>
      ventana('fondo', a0, a1, y0, y1, 24, {vidrio: VID[(i + f) % 5], marco: MARCO, nx: 2}), {margenX: 0.5, margenY: 0});
    rejilla(0.6, 18.6, y, y + HV, 5, 1, (a0, a1, y0, y1, i) =>
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID[(i * 2 + f) % 5], marco: MARCO, nx: 2}), {margenX: 0.6, margenY: 0});
    rejilla(24.6, 37.2, y, y + HV, 3, 1, (a0, a1, y0, y1, i) =>
      ventana('der', a0, a1, y0, y1, 19, {vidrio: VID[(i + f + 1) % 5], marco: MARCO, nx: 2}), {margenX: 0.8, margenY: 0});
  });

  // ---------- roof terrace and attic ----------
  techo(5.7, 32.8, 0.25, 23.8, H + 0.02, 'concreto', GRIS);
  techo(5.7, 18.8, 23.8, 37.4, H + 0.02, 'concreto', GRIS);
  caja(8.5, 33, H, 18.6, 3, 23, 'concreto', 0xc9c1b0);
  caja(8.5, 18, H, 18.6, 23, 36.5, 'concreto', 0xc9c1b0);
  techo(8.7, 32.8, 3.2, 22.8, 18.62, 'concreto', 0x77787a);
  techo(8.7, 17.8, 22.8, 36.3, 18.62, 'concreto', 0x77787a);
  caja(16, 20, 18.6, 20.4, 12, 16, 'concreto', CREMA);
  rejilla(8.8, 26.4, 16.8, 18.3, 6, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 3, {vidrio: 0x59636b, marco: MARCO, nx: 3}), {margenX: 0.2, margenY: 0});
  rejilla(4, 36, 16.8, 18.2, 9, 1, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, 8.5, {vidrio: 0x6d777c, marco: MARCO, nx: 3}), {margenX: 0.3, margenY: 0});
  rejilla(9, 32.6, 16.9, 18.2, 6, 1, (a0, a1, y0, y1) => {
    if (a0 > 18.2) ventana('fondo', a0, a1, y0, y1, 23, {vidrio: 0x6d777c, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0});

  // enclosed dark glazed room at the right end
  caja(26.6, 32.95, H, 18.35, 0.25, 3, 'vidrio', 0x4b545c);
  for (let i = 0; i <= 6; i++) {
    const x = 26.6 + i * 1.045;
    caja(x, x + 0.08, H, 18.35, 0.19, 0.3, 'metal', MARCO);
  }
  caja(26.6, 32.95, H, H + 0.1, 0.19, 0.3, 'metal', MARCO);
  caja(26.5, 33, 18.35, 18.5, -0.25, 3, 'metal', ACERO);
  inclinado(26.5, 33, 18.5, -0.25, 18.85, 3, 'metal', 0x4a5160);
  cuad([33, 18.5, -0.25], [33, 18.5, 3], [33, 18.85, 3], [33, 18.85, 3], 'metal', ACERO);

  // sloping pergola over the front terrace
  caja(5.4, 26.6, 17.95, 18.08, -0.3, -0.18, 'metal', ACERO);
  caja(5.4, 26.6, 17.95, 18.08, 0.12, 0.24, 'metal', ACERO);
  cuad([5.4, 18.1, -0.3], [26.6, 18.1, -0.3], [26.6, 18.6, 3], [5.4, 18.6, 3], 'liso', 0xb9b2a4);
  for (let i = 0; i <= 19; i++) {
    const x = 5.4 + i * 1.11;
    cuad([x, 17.95, -0.3], [x, 18.1, -0.3], [x, 18.6, 3], [x, 18.42, 3], 'metal', ACERO);
    cuad([x, 18.07, -0.3], [x + 0.09, 18.07, -0.3], [x + 0.09, 18.57, 3], [x, 18.57, 3], 'metal', ACERO);
    if (i % 2 === 0) caja(x + 0.12, x + 0.2, H, 17.96, 0.14, 0.22, 'metal', ACERO);
  }
  baranda('frente', 6.75, 26.6, H, 0.12, {alto: 0.7, color: ACERO, cada: 0.6});

  // pergola wrapping round the stepped left side
  const tramos = [
    [5.5, 3, 4], [4.0, 4, 8.5], [4.3, 8.5, 11.5], [2.4, 11.5, 20],
    [4.5, 20, 24], [1.2, 24, 30], [1.5, 30, 31.5], [0.15, 31.5, 36.5]
  ];
  tramos.forEach(([x0, z0, z1]) => {
    caja(x0, x0 + 0.12, 18.0, 18.14, z0, z1, 'metal', ACERO);
    cuad([x0, 18.16, z0], [8.5, 18.45, z0], [8.5, 18.45, z1], [x0, 18.16, z1], 'liso', 0xb9b2a4);
    const n = Math.max(1, Math.round((z1 - z0) / 1.2));
    for (let i = 0; i <= n; i++) {
      const z = z0 + (z1 - z0 - 0.08) * i / n;
      caja(x0, 8.5, 18.02, 18.12, z, z + 0.08, 'metal', ACERO);
      if (i % 2 === 0) caja(x0 + 0.08, x0 + 0.16, H, 18.05, z, z + 0.08, 'metal', ACERO);
    }
    techo(x0 + 0.15, 5.7, z0, z1, H + 0.02, 'concreto', GRIS);
  });
}
