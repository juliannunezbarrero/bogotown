export const medidas = { ancho: 8.1, fondo: 15.6, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb9b9b8, GRIS2 = 0xa6a6a4, NAVY = 0x1b1f3b, NAVY2 = 0x141730;
  const TOLDO = 0x2f3b66, TOLDO2 = 0x46517c, ZOC = 0x8d8a80;
  const VBAJO = 0x767b80, VALTO = 0x3d3936, MARCO = 0xc4c4c0, LETRA = 0xd8d6cc;
  const XI = 1.9, XD = 7.9, ZF = 1.6, ZB = 15.6, ZT = 8.6, ZE = 13.4;

  // ---------- Upper body, party walls and roof ----------
  caja(XI, XD, 0, 6.2, ZF, ZB, 'concreto', GRIS);
  techo(XI + 0.15, XD - 0.15, ZF + 0.15, ZB - 0.15, 6.22, 'concreto', 0x77756f);
  // front parapet, split by a notch between the bays
  caja(XI, 4.82, 6.2, 6.9, ZF, ZF + 0.18, 'concreto', GRIS);
  caja(4.98, XD, 6.2, 6.9, ZF, ZF + 0.18, 'concreto', GRIS);
  caja(4.82, 4.98, 6.2, 6.72, ZF + 0.03, ZF + 0.18, 'concreto', GRIS2);
  // left parapet, three panels
  const zs = [ZF + 0.18, 5.1, 8.7, ZB];
  for (let i = 0; i < 3; i++) {
    const a = zs[i] + (i ? 0.08 : 0), b = zs[i + 1] - (i < 2 ? 0.08 : 0);
    caja(XI, XI + 0.18, 6.2, 6.9, a, b, 'concreto', GRIS);
    if (i < 2) caja(XI + 0.03, XI + 0.18, 6.2, 6.72, b, b + 0.16, 'concreto', GRIS2);
  }
  caja(XD - 0.18, XD, 6.2, 6.9, ZF + 0.18, ZB, 'concreto', GRIS2);
  caja(XI + 0.18, XD - 0.18, 6.2, 6.9, ZB - 0.18, ZB, 'ladrillo', 0x8b817a);
  // roof elements
  caja(6.3, 7.4, 6.2, 7.2, 3.2, 4.3, 'liso', 0x34363a);
  caja(3.6, 5.2, 6.2, 6.5, 7.5, 10.5, 'metal', 0x8f9496);
  techo(3.7, 5.1, 7.6, 10.4, 6.52, 'vidrio', 0x7f8f98);
  caja(XI + 0.2, XI + 0.9, 6.2, 7.1, 14.6, 15.4, 'ladrillo', 0x7d746d);

  // ---------- Upper windows: wide / narrow / wide ----------
  const trio = (cara, a, b, p) => {
    const w = b - a, c1 = a + w * 0.4, c2 = a + w * 0.58;
    ventana(cara, a, c1, 4.78, 5.75, p, {vidrio: VALTO, marco: MARCO, grosor: 0.05});
    ventana(cara, c1, c2, 4.78, 5.75, p, {vidrio: VALTO, marco: MARCO, grosor: 0.05});
    ventana(cara, c2, b, 4.78, 5.75, p, {vidrio: VALTO, marco: MARCO, grosor: 0.05});
  };
  trio('frente', 2.3, 4.7, ZF);
  trio('frente', 5.1, 7.5, ZF);
  trio('izq', 2.0, 4.85, XI);
  trio('izq', 5.4, 8.3, XI);
  // sills and lintels
  caja(2.2, 4.78, 4.68, 4.77, ZF - 0.1, ZF, 'concreto', GRIS);
  caja(5.02, 7.6, 4.68, 4.77, ZF - 0.1, ZF, 'concreto', GRIS);
  caja(2.2, 4.78, 5.76, 5.82, ZF - 0.07, ZF, 'concreto', GRIS2);
  caja(5.02, 7.6, 5.76, 5.82, ZF - 0.07, ZF, 'concreto', GRIS2);
  caja(XI - 0.1, XI, 4.68, 4.77, 1.9, 4.95, 'concreto', GRIS);
  caja(XI - 0.1, XI, 4.68, 4.77, 5.3, 8.4, 'concreto', GRIS);
  // pilasters and panel joints
  caja(4.82, 4.98, 4.4, 6.2, ZF - 0.05, ZF, 'concreto', GRIS2);
  caja(XI - 0.05, XI, 4.4, 6.2, 5.02, 5.18, 'concreto', GRIS2);
  caja(XI - 0.05, XI, 4.4, 6.2, 8.62, 8.78, 'concreto', GRIS2);
  pano('izq', 10.1, 10.13, 5.95, 6.9, XI - 0.01, 'liso', 0x8f8f8d);
  // small lettering on the upper glass
  aviso('frente', 2.5, 3.1, 5.1, 5.35, ZF - 0.07, 'TRES', {fondo: VALTO, tinta: 0xb5b0a8});
  aviso('frente', 5.3, 5.9, 5.1, 5.35, ZF - 0.07, 'TRES', {fondo: VALTO, tinta: 0xb5b0a8});

  // ---------- Glazed ground-floor extension ----------
  caja(0.13, XD, 0, 0.5, 0.27, ZF, 'concreto', ZOC);
  caja(0.13, XI, 0, 0.5, ZF, ZE, 'concreto', ZOC);
  caja(0.2, 1.2, 0.5, 2.95, 0.35, ZF, 'liso', NAVY);
  caja(3.15, XD, 0.5, 2.95, 0.35, ZF, 'liso', NAVY);
  caja(1.2, 3.15, 0.5, 2.95, 0.95, ZF, 'liso', NAVY2);
  caja(0.2, XI, 0.5, 2.95, ZF, ZE, 'liso', NAVY);
  caja(0.12, XD, 2.89, 2.95, -0.12, ZF, 'liso', NAVY2);
  caja(0.12, 0.3, 2.89, 2.95, ZF, ZE, 'liso', NAVY2);

  // front shop windows, three to the right of the entrance
  rejilla(3.2, 7.86, 1.3, 2.86, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.35, {vidrio: VBAJO, marco: NAVY, grosor: 0.08});
    caja(a0 - 0.03, a0 + 0.04, 0.5, 1.3, 0.3, 0.35, 'liso', NAVY2);
  }, {margenX: 0.02, margenY: 0});
  // window with the white poster, left of the door
  ventana('frente', 0.26, 1.16, 1.3, 2.86, 0.35, {vidrio: VBAJO, marco: NAVY, grosor: 0.07});
  aviso('frente', 0.33, 1.09, 1.36, 2.4, 0.27, 'DE LOS TRES', {fondo: 0xe4e6ee, tinta: 0x26305c});
  // menu and QR on the first right-hand window
  pano('frente', 3.55, 3.85, 1.72, 2.0, 0.27, 'liso', 0xb9bcbd);
  pano('frente', 3.65, 4.05, 1.4, 1.66, 0.27, 'liso', 0xdedfdb);

  // recessed double door with small panes
  ventana('frente', 1.27, 2.05, 1.3, 2.72, 0.95, {vidrio: 0x55585c, marco: NAVY, grosor: 0.09, nx: 3, ny: 5});
  ventana('frente', 2.09, 2.87, 1.3, 2.72, 0.95, {vidrio: 0x55585c, marco: NAVY, grosor: 0.09, nx: 3, ny: 5});
  caja(1.3, 2.02, 0.58, 1.22, 0.91, 0.95, 'liso', NAVY);
  caja(2.12, 2.84, 0.58, 1.22, 0.91, 0.95, 'liso', NAVY);
  caja(1.98, 2.02, 1.35, 1.6, 0.85, 0.95, 'metal', 0x9a9a98);
  // oblique cheek to the right of the door
  cuad([2.9, 0.5, 0.95], [3.15, 0.5, 0.35], [3.15, 1.3, 0.35], [2.9, 1.3, 0.95], 'liso', NAVY);
  cuad([2.9, 1.3, 0.95], [3.15, 1.3, 0.35], [3.15, 2.89, 0.35], [2.9, 2.89, 0.95], 'vidrio', VBAJO);
  // steps
  caja(1.2, 3.1, 0, 0.36, -0.02, 0.27, 'concreto', 0x9c9a92);
  caja(1.25, 3.3, 0, 0.18, -0.4, -0.02, 'concreto', 0x7f7468);

  // left side shop windows
  rejilla(0.45, 13.3, 1.3, 2.86, 8, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.2, {vidrio: VBAJO, marco: NAVY, grosor: 0.08});
    caja(0.15, 0.2, 0.5, 1.3, a0 - 0.03, a0 + 0.04, 'liso', NAVY2);
  }, {margenX: 0.02, margenY: 0});

  // ---------- Low awning, wrapping the corner ----------
  const YA = 3.35, YT = 4.45, ZA = -0.15, XA = 0.1;
  cuad([XA, YA, ZA], [XD, YA, ZA], [XD, YT, ZF], [XI, YT, ZF], 'liso', TOLDO);
  cuad([XA, YA, ZT], [XA, YA, ZA], [XI, YT, ZF], [XI, YT, ZT], 'liso', TOLDO2);
  cuad([XD, 2.95, ZA], [XD, YA, ZA], [XD, YT, ZF], [XD, 2.95, ZF], 'liso', NAVY);
  caja(XA, XD, 2.9, YA, ZA, ZA + 0.05, 'liso', NAVY2);
  caja(XA, XA + 0.05, 2.9, YA, ZA + 0.05, ZT, 'liso', NAVY2);
  // metal flashing where the awning meets the wall
  caja(XI, XD, YT - 0.03, YT + 0.04, ZF - 0.05, ZF, 'metal', 0x6f7075);
  caja(XI - 0.05, XI, YT - 0.03, YT + 0.04, ZF, ZT, 'metal', 0x6f7075);
  // lettering
  aviso('frente', 1.5, 4.0, 2.96, 3.31, ZA - 0.02, 'DE LOS TRES', {fondo: NAVY2, tinta: LETRA});
  aviso('frente', 5.4, 7.4, 3.0, 3.25, ZA - 0.02, '· COCINA PERUANA ·', {fondo: NAVY2, tinta: LETRA});
  aviso('izq', 1.0, 3.0, 3.0, 3.25, XA - 0.02, '· COMFORT FOOD ·', {fondo: NAVY2, tinta: LETRA});

  // ---------- Tall steep awning at the rear of the left side ----------
  const YS = 4.1, YP = 5.9;
  cuad([XA, YS, ZE], [XA, YS, ZT], [XI, YP, ZT], [XI, YP, ZE], 'liso', TOLDO);
  caja(XA, XA + 0.05, 2.9, YS, ZT, ZE, 'liso', NAVY);
  for (const z of [ZT, ZE]) {
    cuad([XA, 2.9, z], [XI, 2.9, z], [XI, YP, z], [XA, YS, z], 'liso', NAVY);
  }
  // translucent band on the rear end face
  cuad([0.3, 3.65, ZE + 0.02], [1.75, 4.85, ZE + 0.02], [1.75, 5.5, ZE + 0.02], [0.3, 4.08, ZE + 0.02], 'vidrio', 0x77756f);
  // awning seams
  for (let i = 1; i < 3; i++) {
    const z = ZT + (ZE - ZT) * i / 3;
    cuad([XA, YS + 0.015, z], [XA, YS + 0.015, z + 0.04], [XI, YP + 0.015, z + 0.04], [XI, YP + 0.015, z], 'liso', 0x25305a);
  }
  // end face below the awning: dark framed panels
  for (let i = 0; i < 2; i++) {
    const a = 0.28 + i * 0.8;
    ventana('fondo', a, a + 0.72, 0.9, 2.8, ZE, {vidrio: 0x23263a, marco: NAVY2, grosor: 0.06});
  }

  // ---------- Inferred plain rear ----------
  ventana('fondo', 2.6, 4.2, 4.5, 5.6, ZB - 0.07, {vidrio: VALTO, marco: MARCO, nx: 3, saliente: 0.05});
  ventana('fondo', 5.4, 7.0, 4.5, 5.6, ZB - 0.07, {vidrio: VALTO, marco: MARCO, nx: 3, saliente: 0.05});
}
