export const medidas = { ancho: 18, fondo: 31.9, alto: 19 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6450, BR2 = 0x8f5a48, BRS = 0xa86f58;
  const DARK = 0x2b2725, POST = 0x4a3a33, MARCO = 0x3a322e;
  const CLARO = 0xc3ccca, CORT = 0xb0b4ad, OSC = 0x39434a, GRIS = 0x7f8b8d;
  const BLANCO = 0xe2e0d8, LOSA = 0x8d8880;
  const X0 = 3.4, X1 = 14.6, ZF = 0.35, ZT = 17.5;
  const Y1 = 4.6, P = 2.9, HB = 1.5, TOP = 17.7;

  // ---------- Ground floor of the tower ----------
  caja(X0, X1, 0, Y1, 2.4, ZT, 'ladrillo', BR);
  caja(X0, 4.0, 0, Y1, ZF, 2.4, 'ladrillo', BR);
  caja(9.6, X1, 0, Y1, ZF, 2.4, 'ladrillo', BR);
  caja(8.6, 9.6, 0, 1.5, ZF, 2.4, 'ladrillo', BR);
  // brick fascia above the garage ramp
  caja(4.0, 9.6, 1.5, 2.5, ZF, 2.4, 'ladrillo', BR);
  cuad([4.0, 1.49, ZF], [8.6, 1.49, ZF], [8.6, 1.49, 2.4], [4.0, 1.49, 2.4], 'liso', DARK);
  // garage door, deep in shadow
  pano('frente', 4.0, 8.6, 0, 1.5, 2.36, 'metal', 0x25282a);
  for (let i = 1; i < 12; i++) {
    const x = 4.0 + i * 4.6 / 12;
    pano('frente', x - 0.025, x + 0.025, 0, 1.5, 2.33, 'metal', 0x4a4d4e);
  }
  // recessed entrance above the garage
  pano('frente', 4.0, 9.6, 2.5, Y1, 2.37, 'liso', 0x332d2a);
  ventana('frente', 4.3, 6.4, 2.55, 4.3, 2.36, {vidrio: 0x2f383c, marco: DARK, nx: 2});
  ventana('frente', 6.8, 9.3, 2.55, 4.3, 2.36, {vidrio: 0x2f383c, marco: DARK, nx: 3});
  cuad([4.0, 4.58, ZF], [9.6, 4.58, ZF], [9.6, 4.58, 2.4], [4.0, 4.58, 2.4], 'liso', 0x5a5049);
  caja(6.45, 6.75, 2.5, Y1, 0.6, 0.9, 'ladrillo', BR2);
  // planter hedge box on the fascia
  caja(7.7, 9.5, 2.5, 2.75, 0.45, 0.95, 'ladrillo', BR2);
  // black sign of the building
  caja(5.9, 7.3, 1.55, 2.75, 0.27, ZF, 'liso', 0x1d1d1f);
  aviso('frente', 5.95, 7.25, 1.6, 2.7, 0.25, 'NUY', {fondo: 0x1d1d1f, tinta: 0xd8d4c8});
  // shuttered ground-floor window
  ventana('frente', 11.4, 14.0, 2.1, 4.0, ZF, {vidrio: 0xc9cbc4, marco: BLANCO, nx: 3, ny: 6});
  caja(11.3, 14.1, 1.98, 2.1, 0.25, ZF, 'ladrillo', BR2);
  // low brick base
  caja(9.6, X1, 0, 0.5, 0.27, ZF, 'ladrillo', BR2);

  // ---------- Typical floors: brick bands and continuous glazing ----------
  const vid = [
    [CORT, CORT, CORT],
    [OSC, OSC, OSC],
    [CLARO, OSC, 0xb5b6a4],
    [CLARO, CLARO, GRIS]
  ];
  for (let i = 0; i < 5; i++) {
    const y = Y1 + P * i;
    caja(X0, X1, y, y + HB, ZF, ZT, 'ladrillo', BR);
    caja(X0 - 0.03, X1 + 0.03, y + HB - 0.08, y + HB, ZF - 0.04, ZF + 0.02, 'ladrillo', BR2);
    if (i === 4) break;
    const a = y + HB, b = y + P;
    caja(X0, X1, a, b, 1.7, ZT, 'ladrillo', BR);
    caja(3.6, 14.4, a, b, 0.62, 1.7, 'liso', POST);
    caja(14.4, X1, a, b, 0.5, 1.7, 'ladrillo', BR);
    cuad([X0, b - 0.01, ZF], [X1, b - 0.01, ZF], [X1, b - 0.01, 0.62], [X0, b - 0.01, 0.62], 'liso', 0x5e463c);
    const bays = [[3.6, 7.2, 2], [7.75, 11.1, 2], [11.5, 14.4, 2]];
    for (let k = 0; k < 3; k++) {
      ventana('frente', bays[k][0], bays[k][1], a, b, 0.62,
        {vidrio: vid[i][k], marco: MARCO, nx: bays[k][2], grosor: 0.06});
    }
    // brown posts between bays
    caja(7.25, 7.7, a, b, 0.48, 0.62, 'liso', POST);
    caja(11.14, 11.46, a, b, 0.48, 0.62, 'liso', POST);
    // glazing turning the left corner
    ventana('izq', 0.64, 1.68, a, b, 3.6, {vidrio: vid[i][0], marco: MARCO, grosor: 0.06});
  }

  // ---------- Glazed crown and thin dark roof ----------
  caja(3.7, 14.3, TOP, 18.5, 0.75, 6, 'liso', 0xa9b0ae);
  const cw = 10.6 / 9;
  for (let i = 0; i < 9; i++) {
    const a = 3.7 + i * cw;
    if (i === 4) pano('frente', a, a + cw, TOP, 18.5, 0.71, 'liso', 0x5d3a2c);
    else ventana('frente', a, a + cw, TOP, 18.5, 0.75, {vidrio: 0xaebbbd, marco: 0xc9cac5, grosor: 0.05});
  }
  ventana('izq', 0.8, 5.9, TOP, 18.5, 3.7, {vidrio: 0xaebbbd, marco: 0xc9cac5, nx: 4, grosor: 0.05});
  ventana('der', 0.8, 5.9, TOP, 18.5, 14.3, {vidrio: 0xaebbbd, marco: 0xc9cac5, nx: 4, grosor: 0.05});
  caja(3.25, 14.75, 18.5, 18.64, 0.15, 6.4, 'metal', 0x3d3431);
  cuad([3.25, 18.49, 0.15], [14.75, 18.49, 0.15], [14.75, 18.49, 6.4], [3.25, 18.49, 6.4], 'liso', 0x4b403b);
  // main roof
  techo(X0 + 0.2, X1 - 0.2, 6, ZT - 0.2, TOP + 0.02, 'concreto', LOSA);
  caja(X0, X0 + 0.2, TOP, TOP + 0.4, 6, ZT, 'ladrillo', BR2);
  caja(X1 - 0.2, X1, TOP, TOP + 0.4, 6, ZT, 'ladrillo', BR2);
  caja(X0, X1, TOP, TOP + 0.4, ZT - 0.2, ZT, 'ladrillo', BR2);
  caja(7.2, 10.8, TOP, 19, 10, 14, 'ladrillo', BR);

  // ---------- Left entrance wing, steps and terrace ----------
  caja(0.1, X0, 0, 5.3, 4.6, 14, 'ladrillo', BR);
  techo(0.15, X0, 4.65, 14, 5.32, 'concreto', LOSA);
  caja(0.05, X0, 4.4, 5.35, 4.45, 4.6, 'ladrillo', BR2);
  for (let i = 0; i < 8; i++) {
    caja(1.2, 3.2, i * 0.2, (i + 1) * 0.2, 2.2 + i * 0.2, 4.6, 'concreto', 0xaaa69c);
  }
  caja(0.1, 1.2, 0, 1.3, 2.3, 4.6, 'ladrillo', BRS);
  techo(0.2, 1.1, 2.4, 4.6, 1.32, 'liso', 0x47593a);
  caja(3.2, X0, 0, 1.9, 2.2, 4.6, 'ladrillo', BRS);
  ventana('frente', 0.35, 1.5, 1.9, 4.0, 4.6, {vidrio: 0x5b5a56, marco: BLANCO, nx: 4, ny: 6, grosor: 0.05});
  ventana('frente', 1.7, 3.0, 1.6, 4.0, 4.6, {vidrio: 0x4d4642, marco: 0x3b2a24, nx: 4, ny: 4});
  baranda('frente', 0.1, X0, 5.35, 4.55, {alto: 1.2, color: 0x4a3d36, cada: 0.2});
  baranda('izq', 4.55, 14, 5.3, 0.15, {alto: 1.2, color: 0x4a3d36, cada: 0.25});

  // ---------- Right low wing with terrace (lot notch left open) ----------
  caja(X1, 17.92, 0, 5.3, 0.45, 8.35, 'ladrillo', BR);
  techo(X1, 17.87, 0.5, 8.3, 5.32, 'concreto', LOSA);
  caja(X1, 17.95, 4.4, 5.35, 0.41, 0.6, 'ladrillo', BR2);
  ventana('frente', 15.1, 17.4, 2.1, 4.0, 0.45, {vidrio: 0xc9cbc4, marco: BLANCO, nx: 3, ny: 6});
  caja(15.0, 17.5, 1.98, 2.1, 0.41, 0.46, 'ladrillo', BR2);
  baranda('frente', X1, 17.9, 5.35, 0.5, {alto: 1.2, color: 0x4a3d36, cada: 0.2});
  baranda('der', 0.5, 8.3, 5.3, 17.87, {alto: 1.2, color: 0x4a3d36, cada: 0.25});
  caja(X1, 17.92, 0, 5.3, 9.88, 17, 'ladrillo', BR);
  techo(X1, 17.87, 9.93, 17, 5.32, 'concreto', LOSA);
  baranda('der', 9.95, 17, 5.3, 17.87, {alto: 1.2, color: 0x4a3d36, cada: 0.25});

  // ---------- Rear, wider volume ----------
  const HR = 17;
  caja(0.05, 9, 0, HR, 14, 31.65, 'ladrillo', BRS);
  caja(9, 17.92, 0, HR, 17, 31.65, 'ladrillo', BRS);
  techo(0.25, X0, 14.2, 31.45, HR + 0.02, 'concreto', LOSA);
  techo(X0, 17.7, 17.5, 31.45, HR + 0.02, 'concreto', LOSA);
  caja(0.05, 0.25, HR, HR + 0.4, 14, 31.65, 'ladrillo', BR2);
  caja(17.72, 17.92, HR, HR + 0.4, 17, 31.65, 'ladrillo', BR2);
  caja(0.05, 17.92, HR, HR + 0.4, 31.45, 31.65, 'ladrillo', BR2);
  caja(0.05, X0, HR, HR + 0.4, 14, 14.2, 'ladrillo', BR2);
  caja(X1, 17.92, HR, HR + 0.4, 17, 17.2, 'ladrillo', BR2);

  // ---------- Side and rear windows ----------
  for (let i = 0; i < 4; i++) {
    const a = Y1 + P * i + 1.3, b = a + 1.5;
    const o = {vidrio: i % 2 ? GRIS : CLARO, marco: BLANCO, nx: 2, saliente: 0.1};
    const n = {vidrio: OSC, marco: MARCO};
    const zd = [4.2, 8.3, 12.6];
    for (let k = 0; k < 3; k++) {
      ventana('der', zd[k], zd[k] + 1.8, a, b, X1, o);
    }
    ventana('der', 6.7, 7.3, a, b, X1, n);
    ventana('izq', 5.2, 6.8, a, b, X0, o);
    ventana('izq', 8.3, 8.9, a, b, X0, n);
    ventana('izq', 10.6, 12.2, a, b, X0, o);
    ventana('frente', 15.4, 17.1, a, b, 17, o);
    for (let k = 0; k < 3; k++) {
      ventana('der', 18.8 + k * 4.2, 20.8 + k * 4.2, a, b, 17.92, o);
      ventana('izq', 17.2 + k * 4.8, 18.8 + k * 4.8, a, b, 0.05, o);
    }
  }
  rejilla(0.8, 17.2, Y1 + 0.95, Y1 + 0.95 + P * 4, 5, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 31.65, {vidrio: GRIS, marco: MARCO, nx: 2});
  }, {margenX: 0.45, margenY: 0.7});
  ventana('fondo', 2, 6.5, 0.9, 3.2, 31.65, {vidrio: OSC, marco: MARCO, nx: 4});
  ventana('fondo', 11.5, 16, 0.9, 3.2, 31.65, {vidrio: OSC, marco: MARCO, nx: 4});
}
