export const medidas = { ancho: 19.1, fondo: 37.3, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb09b7e, LAD2 = 0xa08b70, CON = 0xaaa396, CON2 = 0x8f897e;
  const NEG = 0x24272c, SPAN = 0x353b47, VID = 0x9fb0ba, VOSC = 0x46525a;
  const ROSA = 0xd02a5e, MAG = 0x9a1849, MAD = 0x33261e, AMA = 0xc2923a, GRAVA = 0x77736b;
  const XD = 14.95, H = 2.8;
  const pisos = [8.2, 11.0, 13.8, 16.6, 19.4, 22.2]; // floors 3 to 8

  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  const parapeto = (x0, x1, z0, z1, y, h, mat, col) => {
    const t = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, mat, col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', GRAVA);
  };

  // ---------- LEFT WING (Krika) ----------
  caja(0.05, 4.0, 0, 5.4, 1.45, 22.3, 'ladrillo', LAD2);
  techo(0.05, 4.0, 1.7, 22.3, 5.42, 'concreto', GRAVA);
  caja(0.55, 4.0, 0, 3.95, 1.39, 1.5, 'liso', ROSA);
  caja(0.55, 4.0, 3.95, 4.5, 1.42, 1.5, 'concreto', CON2);
  caja(0.55, 4.0, 4.5, 5.7, 1.38, 1.65, 'liso', MAG);
  aviso('frente', 0.75, 3.85, 1.75, 3.1, 1.36, 'Krika', {fondo: ROSA, tinta: 0xffffff});
  aviso('frente', 1.5, 3.8, 1.35, 1.73, 1.36, 'COSMETICS', {fondo: ROSA, tinta: 0xffffff});
  aviso('frente', 1.4, 3.3, 4.72, 5.48, 1.35, 'Krika', {fondo: MAG, tinta: 0xffffff});

  // ---------- GROUND FLOOR OF THE TOWER ----------
  caja(4.0, 11.0, 0, 3.8, 1.6, 14, 'ladrillo', LAD);
  caja(11.0, XD, 0, 3.8, 9, 14, 'liso', MAD);
  caja(4.0, 4.7, 0, 3.8, 0.1, 1.6, 'concreto', CON);
  caja(9.8, 11.0, 0, 3.8, 0.6, 1.6, 'ladrillo', LAD);
  caja(14.1, XD, 0, 3.8, 0.1, 1.1, 'concreto', CON);
  aviso('frente', 9.95, 10.85, 2.6, 2.95, 0.57, '93A-38', {fondo: LAD, tinta: 0x1c1c1c});
  // shopfront
  caja(4.7, 9.8, 3.15, 3.8, 1.45, 1.6, 'liso', 0x17181b);
  aviso('frente', 5.0, 6.7, 3.27, 3.68, 1.42, 'VOGUE', {fondo: 0x17181b, tinta: 0xffffff});
  ventana('frente', 4.7, 6.8, 0.05, 3.15, 1.58, {vidrio: VOSC, marco: NEG});
  pano('frente', 4.85, 6.65, 0.35, 2.85, 1.5, 'liso', 0xd9a9a0);
  pano('frente', 5.95, 6.6, 1.75, 2.75, 1.48, 'liso', ROSA);
  aviso('frente', 5.55, 6.6, 0.6, 1.25, 1.47, 'EXTRA VOLUMEN', {fondo: 0xc93482, tinta: 0xffffff});
  aviso('frente', 4.85, 6.65, 0.2, 0.42, 1.46, 'NUEVO & NUEVO', {fondo: ROSA, tinta: 0xffffff});
  aviso('frente', 4.85, 6.65, 2.85, 3.07, 1.46, 'NUEVO & NUEVO', {fondo: ROSA, tinta: 0xffffff});
  ventana('frente', 6.8, 8.5, 0.05, 3.15, 1.58, {vidrio: 0x6b6460, marco: NEG, nx: 2});
  ventana('frente', 8.5, 9.8, 0.05, 3.15, 1.58, {vidrio: VOSC, marco: NEG});
  pano('frente', 8.7, 9.6, 0.3, 1.5, 1.5, 'liso', 0xa82349);
  // wood slats at the back of the passage and driveway
  for (let i = 0; i < 13; i++) {
    const x = 11.15 + i * 0.29;
    caja(x, x + 0.12, 0, 3.8, 8.92, 9, 'liso', 0x4a372a);
  }
  // yellow stair in the passage
  for (let i = 0; i < 12; i++) {
    const x = 14.3 - i * 0.27, y = i * 0.317;
    caja(x - 0.29, x, y, y + 0.32, 5, 6.1, 'metal', AMA);
  }
  for (const z of [4.97, 6.13]) {
    cuad([14.35, 0, z], [14.35, 0.3, z], [11.05, 3.8, z], [11.05, 3.5, z], 'metal', AMA);
    cuad([14.35, 0.95, z], [14.35, 1.02, z], [11.75, 3.8, z], [11.68, 3.8, z], 'metal', AMA);
    for (let i = 0; i < 9; i++) {
      const x = 14.3 - i * 0.28, y = (14.35 - x) * 1.06;
      caja(x - 0.03, x, y, Math.min(3.8, y + 1), z - 0.015, z + 0.015, 'metal', AMA);
    }
  }

  // concrete slab / canopy
  caja(4.0, XD, 3.8, 4.5, -0.6, 14, 'concreto', CON);
  soffit(4.0, XD, -0.6, 9, 3.79, 0x77726a);
  for (let i = 0; i < 6; i++) {
    const x = 5.3 + i * 1.7;
    soffit(x, x + 0.18, 0.2, 0.38, 3.77, 0xffe2a8);
  }

  // ---------- SECOND FLOOR ----------
  caja(4.0, XD, 4.5, 8.2, 0.12, 14, 'ladrillo', LAD);
  caja(4.0, XD, 7.6, 8.2, 0, 0.12, 'ladrillo', LAD);
  caja(14.4, XD, 4.5, 7.6, 0, 0.12, 'ladrillo', LAD);
  caja(4.0, 14.4, 4.5, 4.72, -0.1, 0.12, 'metal', NEG);
  ventana('frente', 4.05, 14.4, 5.75, 7.6, 0.1, {vidrio: VOSC, marco: NEG, nx: 8});
  ventana('frente', 4.05, 14.4, 4.72, 5.75, 0.1, {vidrio: VOSC, marco: NEG, nx: 8, ny: 2});

  // ---------- TOWER, LEFT PART (loggias) ----------
  caja(4.0, 9.1, 8.2, 19.4, 1.6, 14, 'ladrillo', LAD);
  caja(4.0, 4.7, 8.2, 19.4, 0, 1.6, 'ladrillo', LAD);
  for (let k = 0; k < 4; k++) {
    const f = pisos[k], t = f + H;
    caja(4.7, 9.1, t - 0.45, t, 0, 1.6, 'ladrillo', LAD);
    soffit(4.7, 9.1, 0, 1.6, t - 0.46, 0x3a3a3c);
    caja(4.7, 9.1, f, f + 0.06, -0.05, 0.12, 'concreto', CON);
    pano('frente', 4.7, 9.1, f, t - 0.45, 1.58, 'liso', 0x34363a);
    ventana('frente', 4.75, 8.1, f + 0.05, f + 2.2, 1.55, {vidrio: VID, marco: NEG, nx: 3});
    baranda('frente', 4.7, 9.1, f + 0.06, 0.05, {alto: 0.98, color: NEG, cada: 0.16});
  }
  // 7th floor set back behind the terrace
  caja(4.0, 9.1, 19.4, 22.2, 4, 14, 'ladrillo', LAD);
  parapeto(4.0, 9.1, 4, 14, 22.2, 0.5, 'ladrillo', LAD);
  techo(4.2, 9.1, 0.2, 4, 19.43, 'concreto', 0x8a7f72);
  ventana('frente', 4.5, 8.7, 19.5, 21.8, 3.98, {vidrio: VID, marco: NEG, nx: 4});
  baranda('frente', 4.0, 9.1, 19.4, 0.08, {alto: 1.05, color: NEG, cada: 0.16});
  baranda('izq', 0.08, 4, 19.4, 4.06, {alto: 1.05, color: NEG, cada: 0.16});
  // pergola
  for (const x of [4.05, 8.95]) {
    caja(x, x + 0.12, 19.4, 21.9, 0.1, 0.22, 'metal', NEG);
    caja(x, x + 0.12, 21.88, 22.06, -0.6, 4.05, 'metal', NEG);
  }
  caja(4.0, 9.1, 21.88, 22.1, -0.66, -0.56, 'metal', NEG);
  for (let i = 0; i < 17; i++) {
    const z = -0.45 + i * 0.26;
    caja(4.0, 9.1, 22.04, 22.14, z, z + 0.12, 'liso', 0x6d4434);
    soffit(4.0, 9.1, z, z + 0.12, 22.035, 0x6d4434);
  }

  // ---------- TOWER, RIGHT PART ----------
  caja(9.1, XD, 8.2, 25.0, 0.35, 14, 'ladrillo', LAD);
  caja(9.1, 10.7, 8.2, 25.0, 0, 0.35, 'ladrillo', LAD);
  caja(14.4, XD, 8.2, 22.2, 0, 0.35, 'ladrillo', LAD);
  for (let k = 0; k < 5; k++) {
    const f = pisos[k];
    caja(10.7, 14.4, f, f + 0.5, 0.06, 0.35, 'metal', SPAN);
    ventana('frente', 10.7, 14.4, f + 0.5, f + 2.65, 0.33, {vidrio: VID, marco: NEG, nx: 3});
    caja(10.7, 14.4, f + 2.65, f + H, 0.03, 0.35, 'concreto', CON2);
    baranda('frente', 10.7, 14.4, f + 0.5, 0.1, {alto: 0.95, color: NEG, cada: 0.6});
    caja(10.7, 14.4, f + 0.72, f + 0.76, 0.08, 0.12, 'metal', NEG);
  }
  // 8th floor, corner glazing
  caja(10.7, XD, 22.2, 25.0, 0, 0.35, 'ladrillo', LAD);
  ventana('frente', 10.8, 14.93, 22.5, 24.7, 0, {vidrio: VID, marco: NEG, nx: 3});
  ventana('der', 0.02, 1.7, 22.5, 24.7, XD, {vidrio: VID, marco: NEG});
  parapeto(9.1, XD, 0, 14, 25.0, 0.9, 'ladrillo', LAD);

  // ---------- CORE AND REAR BODY ----------
  caja(4.0, 14.9, 0, 26.0, 14, 18.5, 'concreto', CON);
  parapeto(4.0, 14.9, 14, 18.5, 26.0, 0.6, 'concreto', CON);
  for (let k = 0; k < 6; k++) {
    // slab joints on the concrete core
    pano('der', 14, 18.5, pisos[k] - 0.03, pisos[k] + 0.03, 14.92, 'liso', CON2);
    pano('izq', 14, 18.5, pisos[k] - 0.03, pisos[k] + 0.03, 3.98, 'liso', CON2);
  }
  caja(4.0, XD, 0, 22.2, 18.5, 33, 'ladrillo', LAD);
  parapeto(4.0, XD, 18.5, 33, 22.2, 0.7, 'ladrillo', LAD);

  // ---------- SIDE WINDOWS ----------
  const lateral = (cara, p, z0, z1, f, n) =>
    ventana(cara, z0, z1, f + 0.85, f + 2.35, p, {vidrio: VID, marco: NEG, nx: n});
  for (let k = 0; k < 6; k++) {
    const f = pisos[k];
    // right side, front body
    lateral('der', XD, 2.4, 4.4, f, 2);
    lateral('der', XD, 5.2, 7.2, f, 2);
    for (let i = 0; i < 4; i++) {
      const z = 8.2 + i * 1.45;
      ventana('der', z, z + 0.5, f + 0.4, f + 2.45, XD, {vidrio: VOSC, marco: NEG, grosor: 0.05});
    }
    // left side, front body
    const px = k < 5 ? 4.0 : 9.1;
    if (k !== 4) lateral('izq', px, 2.4, 4.4, f, 2);
    lateral('izq', px, 5.2, 7.2, f, 2);
    lateral('izq', px, 8.4, 10.4, f, 2);
    lateral('izq', px, 11.4, 13.2, f, 2);
    // rear body
    if (k < 5) {
      for (const cara of ['der', 'izq']) {
        const p = cara === 'der' ? XD : 4.0;
        ventana(cara, 19.4, 19.9, f + 0.4, f + 2.45, p, {vidrio: VOSC, marco: NEG, grosor: 0.05});
        ventana(cara, 21.2, 21.7, f + 0.4, f + 2.45, p, {vidrio: VOSC, marco: NEG, grosor: 0.05});
        lateral(cara, p, 23.2, 25.2, f, 2);
        lateral(cara, p, 26.4, 28.4, f, 2);
        lateral(cara, p, 29.6, 31.6, f, 2);
      }
      rejilla(4.5, 14.45, f + 0.6, f + 2.4, 3, 1, (a0, a1, y0, y1) => {
        ventana('fondo', a0, a1, y0, y1, 33, {vidrio: VID, marco: NEG, nx: 3});
      }, {margenX: 0.35, margenY: 0});
    }
  }

  // ---------- RIGHT WING (over the driveway) ----------
  caja(XD, 18.95, 3.8, 7.2, 1.4, 11.85, 'ladrillo', LAD);
  parapeto(XD, 18.95, 1.4, 11.85, 7.2, 0.3, 'ladrillo', LAD);
  soffit(XD, 18.95, 1.4, 8, 3.79, 0x6b665f);
  ventana('frente', 15.85, 18.3, 4.75, 6.75, 1.4, {vidrio: VOSC, marco: NEG});
  caja(15.85, 18.3, 5.18, 5.24, 1.33, 1.4, 'metal', NEG);
  caja(15.75, 18.4, 4.62, 4.73, 1.28, 1.4, 'concreto', CON2);
  caja(XD, 18.95, 0, 3.8, 8, 11.85, 'liso', MAD);
  for (let i = 0; i < 13; i++) {
    const x = 15.1 + i * 0.29;
    caja(x, x + 0.12, 0, 3.8, 7.92, 8, 'liso', 0x4a372a);
  }
  caja(18.45, 18.95, 0, 3.8, 1.4, 2.0, 'concreto', CON);
  caja(18.75, 18.95, 0, 3.8, 2.0, 8, 'ladrillo', LAD2);

  // ---------- LOW REAR VOLUME ----------
  caja(0.05, 18.95, 0, 4.2, 22.3, 37.1, 'ladrillo', LAD2);
  techo(0.05, 4.0, 22.3, 37.1, 4.23, 'concreto', GRAVA);
  techo(XD, 18.95, 22.3, 37.1, 4.23, 'concreto', GRAVA);
  techo(4.0, XD, 33, 37.1, 4.23, 'concreto', GRAVA);
  caja(0.05, 18.95, 4.2, 4.7, 36.9, 37.1, 'ladrillo', LAD2);
  caja(0.05, 0.25, 4.2, 4.7, 22.3, 36.9, 'ladrillo', LAD2);
  caja(18.75, 18.95, 4.2, 4.7, 22.3, 36.9, 'ladrillo', LAD2);
  rejilla(1, 18, 1.1, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 37.1, {vidrio: VOSC, marco: NEG, nx: 2});
  }, {margenX: 0.5, margenY: 0});
}
