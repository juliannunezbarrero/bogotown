export const medidas = { ancho: 15.5, fondo: 10.8, alto: 13.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5f43, BR2 = 0x87503a, COR = 0x4b352c, CON = 0x9d9685;
  const GL = 0x2b2e33, MAR = 0x827a6c, NEG = 0x1b1a1a, ORO = 0x9a7a3c;
  const X0 = 0.15, X1 = 15.4, Z1 = 10.7, YB = 3.55, YT = 12;

  // box measured from a street wall plane, d = depth inwards
  const bx = (cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, d0, d1, mat, col);
    else caja(X0 + d0, X0 + d1, y0, y1, a0, a1, mat, col);
  };
  const pl = (cara, d) => cara === 'frente' ? d : X0 + d;

  // ---------- main volumes ----------
  caja(X0 + 0.25, X1, YB, YT, 0.25, Z1, 'ladrillo', BR);
  caja(1.0, 10.5, 0, 3.6, 0.9, Z1, 'liso', 0x3a302b);
  caja(10.5, X1, 0, 3.6, 1.7, Z1, 'ladrillo', BR);
  // soffits of the overhang
  cuad([X0, YB, 0], [X1, YB, 0], [X1, YB, 1.7], [X0, YB, 1.7], 'liso', 0x54443b);
  cuad([X0, YB, 1.7], [1.0, YB, 1.7], [1.0, YB, Z1], [X0, YB, Z1], 'liso', 0x54443b);

  // ---------- brick skin with recessed window bays ----------
  const S0 = 4.1, S1 = 11.15;
  const rows = [[4.15, 5.85, 0.52], [6.4, 8.45, 0.78], [9.0, 11.0, 0.78]];
  const skin = (cara, ini, fin, bays) => {
    bx(cara, ini, fin, YB, S0, 0, 0.25, 'ladrillo', BR);
    bx(cara, ini, fin, S1, YT, 0, 0.25, 'ladrillo', BR);
    let a = ini;
    for (const [b0, b1] of bays) {
      bx(cara, a, b0, S0, S1, 0, 0.25, 'ladrillo', BR);
      a = b1;
      // stepped brick surround
      bx(cara, b0 - 0.3, b0, S0 - 0.25, S1 + 0.25, -0.05, 0.02, 'ladrillo', BR2);
      bx(cara, b1, b1 + 0.3, S0 - 0.25, S1 + 0.25, -0.05, 0.02, 'ladrillo', BR2);
      bx(cara, b0, b1, S1, S1 + 0.25, -0.05, 0.02, 'ladrillo', BR2);
      bx(cara, b0, b1, S0 - 0.25, S0, -0.05, 0.02, 'ladrillo', BR2);
      // concrete spandrels
      bx(cara, b0, b1, S0, 4.15, 0.02, 0.25, 'concreto', CON);
      bx(cara, b0, b1, 5.85, 6.4, 0.04, 0.25, 'concreto', CON);
      bx(cara, b0, b1, 8.45, 9.0, 0.04, 0.25, 'concreto', CON);
      bx(cara, b0, b1, 11.0, S1, 0.04, 0.25, 'concreto', CON);
      for (const [y0, y1, h] of rows) {
        ventana(cara, b0, b1, y0, y1, pl(cara, 0.25), {vidrio: GL, marco: MAR, grosor: 0.07, saliente: 0.06, nx: 4, ny: 1});
        baranda(cara, b0, b1, y0, pl(cara, 0.1), {alto: h, color: NEG, cada: 0.16});
        for (let k = 0; k < 6; k++) {
          const c = b0 + (b1 - b0) * (k + 0.5) / 6;
          bx(cara, c - 0.025, c + 0.025, y0, y0 + h * 0.75, 0.07, 0.12, 'metal', ORO);
        }
      }
    }
    bx(cara, a, fin, S0, S1, 0, 0.25, 'ladrillo', BR);
  };
  skin('frente', X0, X1, [[2.05, 5.2], [6.8, 9.95], [11.5, 14.65]]);
  skin('izq', 0.25, Z1, [[2.2, 5.3], [7.1, 10.2]]);

  // ---------- right side and back (simpler) ----------
  for (const [y0, y1] of rows) {
    for (const z of [2.4, 6.9]) {
      ventana('der', z, z + 1.7, y0 + 0.1, y1, X1, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
      caja(X1 - 0.05, X1 + 0.07, y0 - 0.05, y0 + 0.1, z - 0.1, z + 1.8, 'concreto', CON);
    }
    for (const x of [2.4, 7.2, 12.0]) {
      ventana('fondo', x, x + 1.9, y0 + 0.1, y1, Z1, {vidrio: GL, marco: MAR, nx: 2, ny: 1});
      caja(x - 0.1, x + 2.0, y0 - 0.05, y0 + 0.1, Z1 - 0.05, Z1 + 0.07, 'concreto', CON);
    }
  }
  pano('fondo', 7.4, 8.5, 0, 2.2, Z1 + 0.02, 'metal', 0x4a4a4a);

  // ---------- cornices (broken under the oculus) ----------
  for (const [a, b] of [[0, 6.8], [9.7, 15.5]]) {
    caja(a, b, 11.8, 12.03, -0.15, 0.1, 'liso', COR);
    caja(Math.max(a, 0.07), Math.min(b, 15.45), 11.66, 11.8, -0.08, 0.1, 'ladrillo', BR2);
  }
  caja(0, 0.3, 11.8, 12.03, 0.1, 10.8, 'liso', COR);
  caja(0.07, 0.3, 11.66, 11.8, 0.1, 10.75, 'ladrillo', BR2);
  caja(15.3, 15.5, 11.8, 12.03, 0.1, 10.8, 'liso', COR);
  caja(0.3, 15.3, 11.8, 12.03, 10.6, 10.8, 'liso', COR);
  techo(0.3, 3.4, 0.1, 10.6, 12.02, 'concreto', 0x77716a);
  techo(13.1, 15.3, 0.1, 10.6, 12.02, 'concreto', 0x77716a);

  // ---------- pediment and gabled roof ----------
  const AX = 8.25, AY = 13.83, EY = 12.03, T = 0.2, ZF = -0.18;
  for (const e of [3.2, 13.3]) {
    const w = e < AX ? e + 0.2 : e - 0.2;
    for (const z of [0, Z1]) {
      cuad([w, 11.98, z], [AX, 11.98, z], [AX, AY - 0.1, z], [w, 12.08, z], 'ladrillo', BR);
    }
    cuad([e, EY, ZF], [AX, AY, ZF], [AX, AY, 10.8], [e, EY, 10.8], 'liso', 0x5c4236);
    cuad([e, EY - T, ZF], [AX, AY - T, ZF], [AX, AY, ZF], [e, EY, ZF], 'liso', COR);
    cuad([e, EY - T, ZF], [AX, AY - T, ZF], [AX, AY - T, 0], [e, EY - T, 0], 'liso', 0x3e2c25);
    cuad([w, EY - T - 0.05, -0.09], [AX, AY - T - 0.14, -0.09], [AX, AY - T, -0.09], [w, EY - T + 0.07, -0.09], 'ladrillo', BR2);
    cuad([w, EY - T - 0.05, -0.09], [AX, AY - T - 0.14, -0.09], [AX, AY - T - 0.14, 0], [w, EY - T - 0.05, 0], 'ladrillo', BR2);
  }

  // ---------- oculus ----------
  const OY = 12.38, N = 20;
  const pt = (r, i, z) => {
    const t = i / N * Math.PI * 2;
    return [AX + r * Math.cos(t), OY + r * Math.sin(t), z];
  };
  for (let i = 0; i < N; i++) {
    cuad(pt(0.5, i, -0.07), pt(0.68, i, -0.07), pt(0.68, i + 1, -0.07), pt(0.5, i + 1, -0.07), 'ladrillo', BR2);
    cuad(pt(0.68, i, -0.07), pt(0.68, i + 1, -0.07), pt(0.68, i + 1, 0), pt(0.68, i, 0), 'ladrillo', BR2);
    cuad(pt(0.5, i, -0.07), pt(0.5, i + 1, -0.07), pt(0.5, i + 1, 0), pt(0.5, i, 0), 'ladrillo', 0x5d3a2c);
    if (i % 2 === 0) cuad([AX, OY, -0.02], pt(0.51, i, -0.02), pt(0.51, i + 1, -0.02), pt(0.51, i + 2, -0.02), 'vidrio', 0x25282c);
    cuad(pt(0.2, i, -0.045), pt(0.24, i, -0.045), pt(0.24, i + 1, -0.045), pt(0.2, i + 1, -0.045), 'metal', NEG);
  }
  for (let k = 0; k < 4; k++) {
    const t = k * Math.PI / 4, c = Math.cos(t), s = Math.sin(t), r = 0.5, h = 0.02;
    cuad([AX - r * c - h * s, OY - r * s + h * c, -0.04], [AX + r * c - h * s, OY + r * s + h * c, -0.04],
      [AX + r * c + h * s, OY + r * s - h * c, -0.04], [AX - r * c + h * s, OY - r * s - h * c, -0.04], 'metal', 0x57483a);
  }

  // ---------- "SE ARRIENDA" banner ----------
  const AM = 0xf2d21f, RO = 0xc4281e;
  caja(6.95, 10.0, 5.38, 7.25, -0.08, 0.09, 'liso', AM);
  aviso('frente', 7.0, 9.95, 6.8, 7.21, -0.09, 'SE ARRIENDA', {fondo: AM, tinta: RO});
  aviso('frente', 7.0, 9.95, 6.52, 6.8, -0.09, 'PARA OFICINAS', {fondo: AM, tinta: RO});
  aviso('frente', 7.0, 9.95, 6.27, 6.52, -0.09, 'AREA: 460 MTS EN 3 PISOS', {fondo: AM, tinta: RO});
  aviso('frente', 7.0, 9.95, 5.84, 6.27, -0.09, '320 211 45 34', {fondo: AM, tinta: 0x1a1a1a});
  aviso('frente', 7.0, 9.95, 5.41, 5.84, -0.09, '732 56 79', {fondo: AM, tinta: 0x1a1a1a});

  // ---------- ground floor: fascias ----------
  const DK = 0x352a26, NA = 0xf45a2a, FZ = 0.3;
  caja(0.55, 5.7, 2.8, YB, FZ, 0.95, 'liso', DK);
  caja(0.55, 1.05, 2.8, YB, 0.95, Z1, 'liso', DK);
  caja(5.7, 8.1, 2.72, YB, FZ - 0.05, 0.95, 'liso', 0x141416);
  caja(8.1, 10.55, 2.72, YB, FZ - 0.05, 0.95, 'liso', 0xeeeeec);
  caja(5.85, 10.1, 2.42, 2.72, 0.4, 0.95, 'liso', 0x17171a);
  caja(10.55, X1, 2.85, YB, FZ, 1.75, 'ladrillo', 0x9a5745);
  aviso('frente', 2.1, 4.6, 2.88, 3.47, FZ - 0.02, "DUNKIN'", {fondo: DK, tinta: NA});
  aviso('izq', 2.9, 5.5, 2.88, 3.47, 0.53, "DUNKIN'", {fondo: DK, tinta: NA});
  aviso('frente', 5.95, 7.9, 2.82, 3.45, FZ - 0.07, 'LASKA', {fondo: 0x141416, tinta: 0xf4f4f4});
  aviso('frente', 8.3, 10.35, 2.82, 3.45, FZ - 0.07, 'mônt', {fondo: 0xeeeeec, tinta: 0x151515});
  aviso('frente', 11.8, 14.1, 2.93, 3.47, FZ - 0.02, 'TOWERS', {fondo: 0x9a5745, tinta: 0xff5a62});
  // painted leaves at both ends of the TOWERS sign
  const hoja = (x, y, dx, dy, col) => cuad([x, y, FZ - 0.015], [x + dx * 0.6, y + dy * 0.25, FZ - 0.015],
    [x + dx, y + dy, FZ - 0.015], [x + dx * 0.3, y + dy * 0.7, FZ - 0.015], 'liso', col);
  hoja(10.6, 2.9, 0.5, 0.6, 0x3a9a8c);
  hoja(10.85, 2.88, 0.6, 0.4, 0xd9a43a);
  hoja(10.6, 3.2, 0.3, 0.32, 0x3f78b0);
  hoja(15.35, 2.9, -0.55, 0.6, 0x2f7d55);
  hoja(15.1, 2.88, -0.6, 0.35, 0x3f9a6a);
  hoja(15.36, 3.15, -0.35, 0.37, 0x24634a);

  // ---------- ground floor: piers ----------
  caja(0.55, 1.2, 0, 2.8, 0.35, 1.0, 'ladrillo', BR);
  caja(5.4, 5.85, 0, 2.8, 0.4, 0.95, 'ladrillo', BR);
  caja(10.1, 10.5, 0, 2.72, 0.4, 1.7, 'liso', 0xdcd8d2);
  caja(0.55, 1.05, 0, 2.8, 5.3, 5.85, 'ladrillo', BR);
  caja(0.55, 1.05, 0, 2.8, 10.2, Z1, 'ladrillo', BR);

  // Dunkin' glazing, front and side
  const VG = 0x33383a, MO = 0x2a2624;
  caja(1.2, 5.4, 0, 0.18, 0.78, 0.92, 'concreto', 0x6d655c);
  ventana('frente', 1.2, 3.9, 0.18, 2.8, 0.9, {vidrio: VG, marco: MO, nx: 2, ny: 1});
  ventana('frente', 3.9, 5.4, 0.18, 2.8, 0.9, {vidrio: VG, marco: MO, nx: 2, ny: 1});
  caja(0.88, 1.02, 0, 0.18, 1.0, 5.3, 'concreto', 0x6d655c);
  ventana('izq', 1.0, 5.3, 0.18, 2.8, 1.0, {vidrio: VG, marco: MO, nx: 4, ny: 1});
  ventana('izq', 5.85, 7.1, 0.05, 2.8, 1.0, {vidrio: VG, marco: MO, nx: 1, ny: 1});
  pano('izq', 6.0, 6.95, 0.3, 2.4, 0.93, 'liso', 0xe9e2da);
  caja(0.93, 1.01, 0.3, 2.4, 6.0, 6.95, 'liso', 0xe9e2da);
  aviso('izq', 6.05, 6.9, 1.2, 1.6, 0.915, "DUNKIN'", {fondo: 0xe9e2da, tinta: NA});
  ventana('izq', 7.1, 8.9, 0.05, 2.8, 1.0, {vidrio: VG, marco: 0x8d9190, nx: 2, ny: 1});
  ventana('izq', 8.9, 10.2, 0.05, 2.8, 1.0, {vidrio: VG, marco: MO, nx: 1, ny: 1});

  // LASKA / mont shopfront
  caja(5.85, 10.1, 0, 0.12, 0.75, 0.92, 'liso', 0x1c1c1e);
  ventana('frente', 5.85, 7.9, 0.12, 2.42, 0.9, {vidrio: 0x2c3135, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 7.9, 8.75, 0.12, 2.42, 0.9, {vidrio: 0x1d2023, marco: 0x3a3a3c, grosor: 0.1, saliente: 0.1});
  ventana('frente', 8.75, 10.1, 0.12, 2.42, 0.9, {vidrio: 0x2c3135, marco: NEG, nx: 1, ny: 1});
  caja(8.6, 8.64, 0.9, 1.5, 0.74, 0.9, 'metal', 0xb9b9b9);

  // TOWERS: pink shop with recessed entrance
  const RS = 0xe07a74, RC = 0xf0a09a;
  caja(10.5, 10.8, 0, 2.85, 0.4, 1.7, 'liso', RS);
  caja(14.85, X1, 0, 2.85, 0.4, 1.7, 'liso', RS);
  caja(10.8, 14.85, 2.55, 2.85, 0.5, 1.7, 'liso', RS);
  caja(10.8, 11.9, 0, 2.55, 0.65, 1.7, 'liso', RS);
  caja(13.75, 14.85, 0, 2.55, 0.65, 1.7, 'liso', RS);
  ventana('frente', 10.85, 11.85, 0.2, 2.5, 0.65, {vidrio: 0xa8605e, marco: RC, grosor: 0.05});
  ventana('frente', 13.8, 14.8, 0.2, 2.5, 0.65, {vidrio: 0xa8605e, marco: RC, grosor: 0.05});
  ventana('frente', 11.9, 13.75, 0, 2.55, 1.7, {vidrio: 0xc56d6b, marco: RC, grosor: 0.08, nx: 2, ny: 1});
  cuad([11.9, 0.02, 0.65], [13.75, 0.02, 0.65], [13.75, 0.02, 1.7], [11.9, 0.02, 1.7], 'liso', 0xd99a92);
}
