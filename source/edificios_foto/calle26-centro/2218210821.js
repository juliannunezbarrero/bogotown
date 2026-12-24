export const medidas = { ancho: 11.6, fondo: 15.8, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xaea798, PIEDRA = 0xb9a681, JUNTA = 0x8f7f61, OSC = 0x45433f, GRIS = 0x77736a;
  const ROJO = 0xb32c28, ROJO2 = 0xc8322c, BLANCO = 0xe4e2dc, VID = 0x5d6a70, FIERRO = 0x383836;
  const XW = 11.45, XB = 11.25, XG = 11.1, ZF = 0.3, ZG = 0.6, ZN = 12.7, ZT = 15.7;
  const Y1 = 3.4, YT = 11.7;

  // ---------- volumes ----------
  // ground floor, set back under the upper storeys
  caja(0.1, XG, 0, Y1, ZG, 9.5, 'ladrillo', ROJO);
  caja(0.1, 10.3, 0, Y1, 9.5, ZN, 'concreto', 0xc9c5ba);
  caja(3.7, 10.3, 0, Y1, ZN, ZT, 'concreto', 0xc9c5ba);
  // upper storeys
  caja(0.1, XB, Y1, YT, ZF, ZN, 'concreto', MURO);
  caja(3.7, XB, Y1, YT, ZN, ZT, 'concreto', MURO);
  caja(XB, XW, Y1, YT, ZF, 7.2, 'concreto', MURO);
  caja(XB, XW, Y1, YT, 9.5, ZT, 'concreto', MURO);
  // soffits of the overhang
  cuad([0.1, Y1, 0.15], [11.6, Y1, 0.15], [11.6, Y1, ZG], [0.1, Y1, ZG], 'concreto', 0x6b675f);
  cuad([XG, Y1, ZG], [11.6, Y1, ZG], [11.6, Y1, 9.5], [XG, Y1, 9.5], 'concreto', 0x6b675f);
  cuad([10.3, Y1, 9.5], [11.6, Y1, 9.5], [11.6, Y1, ZT], [10.3, Y1, ZT], 'concreto', 0x6b675f);
  // dark ledge above the ground floor
  caja(0.1, 11.6, Y1, 3.56, 0.15, ZF, 'concreto', OSC);
  caja(XB, 11.6, Y1, 3.56, 0.15, ZT, 'concreto', OSC);

  // ---------- helpers ----------
  function barra(cara, a0, a1, y0, y1, p, s, col) {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p, 'metal', col);
    else if (cara === 'der') caja(p, p + s, y0, y1, a0, a1, 'metal', col);
    else caja(a0, a1, y0, y1, p, p + s, 'metal', col);
  }
  // window band: upper transom strip; the narrow leaves also have a low bar
  function grupo(cara, a0, a1, y0, y1, p, pesos, abre, marco, vidrio) {
    let tot = 0;
    for (const w of pesos) tot += w;
    let a = a0;
    const h = y1 - y0;
    for (let i = 0; i < pesos.length; i++) {
      const b = a + (a1 - a0) * pesos[i] / tot;
      ventana(cara, a, b, y0, y1, p, {vidrio: vidrio, marco: marco, grosor: 0.045, saliente: 0.06});
      barra(cara, a, b, y0 + h * 0.78, y0 + h * 0.78 + 0.05, p, 0.06, marco);
      if (abre[i]) barra(cara, a, b, y0 + h * 0.3, y0 + h * 0.3 + 0.06, p, 0.07, marco);
      a = b;
    }
  }

  // ---------- upper storeys ----------
  const largo = [1.35, 0.95, 1.35, 0.95, 1.35, 0.95, 1.35];
  const abreL = [0, 1, 0, 1, 0, 1, 0];
  const vidL = [0x30383b, 0x75674f, 0x737f84];
  const bahia = [[4.3, 5.55], [7.0, 8.35], [9.8, 11.55]];
  for (let k = 0; k < 3; k++) {
    const y0 = 4.65 + k * 2.75, y1 = y0 + 1.57;
    const marco = k === 0 ? 0xc9cac6 : FIERRO;

    // main facade
    grupo('frente', 0.5, 3.5, y0, y1, ZF, [1, 1, 1, 1], [0, 1, 0, 1], FIERRO, VID);
    ventana('frente', 4.15, 4.9, y0 + 0.1, y1, ZF, {vidrio: 0x59645f, marco: FIERRO, grosor: 0.06, ny: 2});
    grupo('frente', 5.5, 8.55, y0, y1, ZF, [1, 1, 1, 1], [1, 0, 1, 0], k === 0 ? 0xa9aaa6 : FIERRO, VID);
    caja(0.4, 3.6, y0 - 0.09, y0, ZF - 0.09, ZF, 'concreto', OSC);
    caja(4.05, 5.0, y0 + 0.01, y0 + 0.1, ZF - 0.09, ZF, 'concreto', OSC);
    caja(5.4, 8.65, y0 - 0.09, y0, ZF - 0.09, ZF, 'concreto', OSC);

    // long side facade
    grupo('der', 0.5, 7.0, y0, y1, XW, largo, abreL, marco, vidL[k]);
    caja(XW, 11.57, y0 - 0.1, y0, ZF, 7.15, 'concreto', OSC);
    if (k < 2) caja(XW, 11.55, y1, y1 + 0.07, ZF, 7.15, 'concreto', OSC);
    grupo('der', 9.75, 12.6, y0, y1, XW, [1.1, 0.8, 1.1, 0.8], [0, 1, 0, 1], FIERRO, 0x7f8784);
    grupo('der', 12.8, 15.5, y0, y1, XW, [1.1, 0.8, 1.1, 0.8], [0, 1, 0, 1], k === 0 ? 0xbfc0bb : FIERRO, 0x7f8784);
    caja(XW, 11.56, y0 - 0.09, y0, 9.6, 15.6, 'concreto', OSC);

    // recessed stair bay
    const b0 = bahia[k][0], b1 = bahia[k][1];
    grupo('der', 7.45, 9.25, b0, b1, XB, [1, 1, 1], [0, 0, 0], FIERRO, 0x434d50);
    caja(XB, 11.36, b0 - 0.1, b0, 7.35, 9.35, 'concreto', OSC);

    // rear
    grupo('fondo', 4.4, 6.9, y0, y1, ZT, [1, 1, 1], [0, 1, 0], FIERRO, VID);
    grupo('fondo', 8.0, 10.5, y0, y1, ZT, [1, 1, 1], [0, 1, 0], FIERRO, VID);
    ventana('fondo', 1.1, 2.7, y0, y1, ZN, {vidrio: VID, marco: FIERRO, nx: 2, ny: 2});
  }
  // stair bay panels and dark fins
  pano('der', 7.35, 9.35, 3.56, 4.2, XB + 0.015, 'concreto', GRIS);
  pano('der', 7.35, 9.35, 5.55, 6.9, XB + 0.015, 'concreto', GRIS);
  pano('der', 7.35, 9.35, 8.35, 9.7, XB + 0.015, 'concreto', GRIS);
  caja(XB, 11.55, 3.56, YT, 7.17, 7.35, 'concreto', OSC);
  caja(XB, 11.55, 3.56, YT, 9.35, 9.53, 'concreto', OSC);
  caja(XW, 11.55, 3.56, YT, 15.58, ZT, 'concreto', OSC);
  // concrete panel joints on the spandrels
  for (let k = 0; k < 3; k++) {
    const y0 = k === 0 ? 3.56 : 6.3 + (k - 1) * 2.75, y1 = 4.55 + k * 2.75;
    for (let i = 1; i < 6; i++) pano('der', ZF + i * 1.15, ZF + i * 1.15 + 0.02, y0, y1, XW + 0.01, 'liso', 0x938c7e);
    for (let i = 1; i < 5; i++) pano('der', 9.55 + i * 1.2, 9.57 + i * 1.2, y0, y1, XW + 0.01, 'liso', 0x938c7e);
  }

  // blank stone-clad panel at the corner
  caja(8.72, 11.5, 3.56, YT, 0.2, ZF, 'liso', PIEDRA);
  caja(XW, 11.5, 3.56, YT, 0.2, 0.42, 'liso', PIEDRA);
  for (let i = 1; i < 9; i++) pano('frente', 8.72, 11.5, 3.56 + i * 0.905, 3.58 + i * 0.905, 0.19, 'liso', JUNTA);
  for (let i = 1; i < 3; i++) pano('frente', 8.72 + i * 0.927, 8.74 + i * 0.927, 3.56, YT, 0.19, 'liso', JUNTA);

  // green street plate and downpipes
  pano('der', 0.5, 1.15, 4.05, 4.3, XW + 0.02, 'liso', 0x23614a);
  caja(0.12, 0.24, 3.56, YT, 0.18, ZF, 'metal', 0x4a4a48);

  // ---------- main facade ground floor ----------
  caja(0.1, XG, 0, 0.3, ZG - 0.05, ZG, 'concreto', 0x9b2925);
  // grilled window with white base
  caja(1.2, 2.75, 0, 0.75, ZG - 0.07, ZG, 'concreto', BLANCO);
  ventana('frente', 1.2, 2.75, 0.75, 2.95, ZG, {vidrio: 0x4b4f50, marco: BLANCO, grosor: 0.05, nx: 8, ny: 11});
  // white glazed door
  pano('frente', 3.9, 5.5, 0, 3.0, ZG - 0.06, 'liso', BLANCO);
  ventana('frente', 4.0, 4.7, 0.1, 2.35, ZG - 0.07, {vidrio: 0x8b9696, marco: BLANCO, grosor: 0.09, ny: 2});
  ventana('frente', 4.7, 5.4, 0.1, 2.35, ZG - 0.07, {vidrio: 0x8b9696, marco: BLANCO, grosor: 0.09, ny: 2});
  ventana('frente', 4.0, 5.4, 2.4, 2.92, ZG - 0.07, {vidrio: 0x707b7c, marco: BLANCO, nx: 2});
  // shop window
  caja(6.35, 8.95, 0, 0.75, ZG - 0.07, ZG, 'concreto', BLANCO);
  ventana('frente', 6.35, 8.95, 0.75, 2.45, ZG, {vidrio: 0x7e8784, marco: BLANCO, nx: 3});
  for (let i = 0; i < 12; i++) barra('frente', 6.42 + i * 0.215, 6.45 + i * 0.215, 1.95, 2.42, ZG, 0.05, BLANCO);
  // sign
  caja(5.65, 9.7, 2.5, 3.32, 0.35, ZG, 'liso', 0x6b1b1a);
  aviso('frente', 5.7, 9.65, 2.53, 3.29, 0.33, 'CASA CHINA D.C.', {fondo: 0x7a1f1d, tinta: 0xf5efe4});
  // door next to the corner
  ventana('frente', 9.45, 10.35, 0.05, 2.4, ZG - 0.05, {vidrio: 0x3a3f40, marco: BLANCO, grosor: 0.09, ny: 2});
  // brick piers
  const pil = [[0.1, 1.1], [2.85, 3.8], [5.6, 6.25], [10.5, XG]];
  for (const q of pil) caja(q[0], q[1], 0, q[0] === 5.6 ? 2.5 : 3.2, ZG - 0.12, ZG, 'ladrillo', ROJO);

  // ---------- side ground floor ----------
  caja(XG, XG + 0.06, 0, 0.18, ZG, 2.75, 'concreto', 0xcfc4b8);
  // banner panels with vertical lettering
  function pendon(z0, z1, y0, y1) {
    pano('der', z0, z1, y0, y1, XG + 0.03, 'liso', ROJO2);
    const c = (z0 + z1) / 2, t = 'ALMUERZOS';
    aviso('der', z0 + 0.08, z1 - 0.08, y1 - 0.42, y1 - 0.12, XG + 0.045, 'CASA CHINA', {fondo: 0xe9ded2, tinta: 0xb32c28});
    const paso = (y1 - y0 - 0.95) / t.length;
    for (let i = 0; i < t.length; i++) {
      const y = y1 - 0.5 - (i + 1) * paso;
      aviso('der', c - 0.12, c + 0.12, y, y + paso, XG + 0.045, t[i], {fondo: ROJO2, tinta: 0xf7efe6});
    }
    aviso('der', z0 + 0.06, z1 - 0.06, y0 + 0.08, y0 + 0.35, XG + 0.045, 'COMIDA CHINA', {fondo: ROJO2, tinta: 0xf7efe6});
  }
  pendon(0.68, 1.22, 0.95, 3.15);
  pendon(2.85, 3.6, 1.0, 3.15);
  // roller shutter
  caja(XG, XG + 0.05, 0.12, 2.75, 1.32, 2.65, 'metal', 0xdcdcd8);
  for (let i = 1; i < 17; i++) pano('der', 1.36, 2.61, 0.12 + i * 0.154, 0.14 + i * 0.154, XG + 0.06, 'liso', 0xb2b2ae);
  // window: white blind and white grille
  pano('der', 3.72, 4.72, 0.15, 0.75, XG + 0.03, 'liso', 0xd9d3ca);
  ventana('der', 3.72, 4.72, 0.75, 2.8, XG, {vidrio: 0xc4c2ba, marco: BLANCO, nx: 2});
  ventana('der', 4.72, 5.9, 0.75, 2.8, XG, {vidrio: 0x4a4644, marco: BLANCO, grosor: 0.05, nx: 7, ny: 11});
  // white screen wall by the entrance
  caja(XG, 11.5, 0, 2.55, 5.98, 7.55, 'concreto', 0xe2e0da);
  caja(11.36, 11.5, 0, 1.45, 7.55, 8.1, 'concreto', 0xe2e0da);
  aviso('der', 6.3, 6.75, 1.75, 2.45, 11.515, 'MENU', {fondo: 0xf2eee6, tinta: 0xa33028});
  // building entrance
  pano('der', 7.55, 9.5, 0, Y1, XG + 0.02, 'concreto', 0x8d8270);
  ventana('der', 7.8, 8.55, 0.08, 2.35, XG + 0.03, {vidrio: 0x4d4b43, marco: 0x9a8a6c, grosor: 0.09, ny: 3});
  ventana('der', 8.55, 9.3, 0.08, 2.35, XG + 0.03, {vidrio: 0x4d4b43, marco: 0x9a8a6c, grosor: 0.09, ny: 3});
  ventana('der', 7.8, 9.3, 2.4, 3.0, XG + 0.03, {vidrio: 0x4d4b43, marco: 0x9a8a6c, nx: 3});
  // recessed right section behind the fence
  ventana('der', 10.1, 12.4, 1.0, 2.7, 10.3, {vidrio: 0x5b6668, marco: BLANCO, nx: 4, ny: 2});
  ventana('der', 13.0, 15.2, 1.0, 2.7, 10.3, {vidrio: 0x5b6668, marco: BLANCO, nx: 4, ny: 2});
  caja(10.3, 11.55, 0, 0.12, 9.5, ZT, 'concreto', 0x6f6d62);
  caja(11.35, 11.55, 0, 0.35, 9.5, ZT, 'concreto', 0x85827a);
  baranda('der', 9.55, 15.65, 0.35, 11.45, {alto: 1.75, color: 0xb4b7b5, cada: 0.17});
  caja(10.3, 11.4, 0, Y1, 15.52, ZT, 'concreto', 0xbdb8ac);

  // rear ground floor
  ventana('fondo', 4.5, 6.8, 1.0, 2.5, ZT, {vidrio: VID, marco: FIERRO, nx: 3});
  ventana('fondo', 8.2, 9.2, 0.05, 2.3, ZT, {vidrio: 0x4a4d4c, marco: FIERRO, ny: 2});
  ventana('fondo', 1.1, 2.6, 1.0, 2.4, ZN, {vidrio: VID, marco: FIERRO, nx: 2});

  // ---------- roof ----------
  // thin dark cornice
  caja(0.1, 11.6, YT, 11.88, 0.12, ZN, 'concreto', 0x4d4a45);
  caja(3.7, 11.6, YT, 11.88, ZN, ZT, 'concreto', 0x4d4a45);
  cuad([0.1, YT, 0.12], [11.6, YT, 0.12], [11.6, YT, ZF], [0.1, YT, ZF], 'concreto', 0x4d4a45);
  cuad([XB, YT, ZF], [11.6, YT, ZF], [11.6, YT, ZT], [XB, YT, ZT], 'concreto', 0x4d4a45);
  techo(0.3, 11.4, 0.4, 12.5, 11.9, 'concreto', 0x7c7a74);
  techo(3.9, 11.4, 12.5, 15.5, 11.9, 'concreto', 0x7c7a74);
  // low sheet roof set back from the street edges
  inclinado(1.0, 9.6, 11.88, 2.2, 12.5, 7.0, 'metal', 0x85888a);
  inclinado(1.0, 9.6, 12.5, 7.0, 11.88, 11.8, 'metal', 0x7b7e80);
  cuad([1.0, 11.88, 2.2], [1.0, 12.5, 7.0], [1.0, 11.88, 11.8], [1.0, 11.88, 7.0], 'concreto', 0x8b877e);
  cuad([9.6, 11.88, 2.2], [9.6, 12.5, 7.0], [9.6, 11.88, 11.8], [9.6, 11.88, 7.0], 'concreto', 0x8b877e);
  // stair and tank housing, flue
  caja(7.4, 9.9, 11.88, 12.75, 12.6, 14.8, 'concreto', 0x9a958a);
  caja(10.2, 10.38, 11.88, 12.8, 8.2, 8.38, 'metal', 0x8d9092);
}
