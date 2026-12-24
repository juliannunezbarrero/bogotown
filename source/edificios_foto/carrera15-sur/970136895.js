export const medidas = { ancho: 19.5, fondo: 16.3, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5f45, LAD2 = 0x8a523b, OCRE = 0xb07a2a, OSC = 0x2b2522, VID = 0x46525a, VOSC = 0x2c3438;
  const MAR = 0x3a2f2a, BLANCO = 0xe4e2dc, GRIS = 0xb9b4aa, ROJO = 0xc8202c, AZUL = 0x1f3f9a;
  const X0 = 0.2, XL = 17.9, XC = 18.3, XU = 18.6, ZF = -0.9, ZR = -0.55, ZB = 16.2, ZN = 11.75;
  const YS = 5.7, YT = 17.0, YP = 17.6, PISO = 2.7, SILL = 7.15, HV = 1.3;

  // ---------- Lower body (ground and second floors) ----------
  caja(X0, XL, 0, YS + 0.05, 1.6, ZN, 'ladrillo', LAD);
  caja(3.05, XL, 0, YS + 0.05, ZN, ZB, 'ladrillo', LAD);
  caja(X0, XL, 2.5, YS + 0.05, 0, 1.6, 'ladrillo', LAD);
  const huecos = [[0.35, 2.3], [2.6, 4.5], [4.9, 7.0], [7.3, 9.5], [9.9, 11.85], [12.5, 14.85], [15.3, 17.2]];
  let ant = X0;
  for (const h of huecos) {
    caja(ant, h[0], 0, 2.5, 0, 1.6, 'ladrillo', LAD);
    ant = h[1];
  }
  caja(ant, XL, 0, 2.5, 0, 1.6, 'ladrillo', LAD);

  // Shop 1: white security gate
  pano('frente', 0.35, 2.3, 0, 2.5, 0.3, 'liso', 0x4a4744);
  ventana('frente', 0.4, 2.25, 0.9, 2.45, 0.28, {vidrio: VOSC, marco: BLANCO, nx: 2});
  for (let i = 0; i <= 14; i++) {
    const x = 0.36 + i * 0.135;
    pano('frente', x, x + 0.03, 0, 2.5, 0.05, 'metal', BLANCO);
  }
  for (let j = 0; j < 5; j++) pano('frente', 0.35, 2.3, 0.1 + j * 0.57, 0.15 + j * 0.57, 0.045, 'metal', BLANCO);

  // Building entrance, deeply recessed
  pano('frente', 2.6, 4.5, 0, 2.5, 1.58, 'liso', OSC);
  ventana('frente', 2.75, 4.35, 0.05, 2.3, 1.56, {vidrio: VOSC, marco: 0x55504a, nx: 2});
  cuad([2.6, 2.49, 0], [4.5, 2.49, 0], [4.5, 2.49, 1.6], [2.6, 2.49, 1.6], 'liso', 0x4b3a30);
  caja(2.6, 4.5, 0, 0.05, 0.02, 1.6, 'concreto', 0x8c7a66);
  caja(2.6, 2.68, 0, 2.5, 0.1, 1.1, 'metal', 0x4a4541);

  // Display window
  caja(4.9, 7.0, 0, 0.5, 0.02, 1.6, 'ladrillo', LAD2);
  caja(4.85, 7.05, 0.5, 0.58, -0.06, 0.4, 'concreto', GRIS);
  ventana('frente', 4.9, 7.0, 0.58, 2.5, 0.15, {vidrio: 0x7b7263, marco: BLANCO, nx: 2});
  for (let j = 1; j < 5; j++) pano('frente', 4.98, 6.92, 0.58 + j * 0.37, 0.62 + j * 0.37, 0.1, 'liso', 0xc9b596);

  // El Lago shop: door with glazed sides
  ventana('frente', 7.3, 8.05, 0, 2.28, 0.2, {vidrio: 0x7d8b90, marco: BLANCO, ny: 3});
  ventana('frente', 8.05, 8.75, 0, 2.28, 0.4, {vidrio: VOSC, marco: BLANCO});
  ventana('frente', 8.75, 9.5, 0, 2.28, 0.2, {vidrio: 0x9fb0b5, marco: BLANCO, ny: 3});
  caja(7.3, 9.5, 2.28, 2.5, 0.02, 0.6, 'liso', AZUL);

  // La 15 convenience shop
  pano('frente', 9.9, 11.85, 0, 2.5, 0.5, 'liso', OSC);
  ventana('frente', 9.95, 10.95, 0, 2.45, 0.35, {vidrio: 0x4a3f38, marco: 0x6b6660, ny: 5});
  ventana('frente', 10.95, 11.8, 0, 1.6, 0.25, {vidrio: 0x5d574e, marco: BLANCO, nx: 2, ny: 3});
  const prod = [0xb5422f, 0xd9b23c, 0x4f7a4a, 0xc9c2b0, 0x3d5a96, 0xc46a2c];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++)
    pano('frente', 10.04 + i * 0.145, 10.15 + i * 0.145, 0.56 + j * 0.49, 0.78 + j * 0.49, 0.28, 'liso', prod[(i * 2 + j * 3) % 6]);

  // Goods shop
  pano('frente', 12.5, 14.85, 0, 2.5, 0.5, 'liso', OSC);
  ventana('frente', 12.5, 13.9, 0.25, 1.6, 0.15, {vidrio: 0x6d5f4c, marco: BLANCO, nx: 2, ny: 3});
  caja(12.5, 13.9, 0, 0.25, 0.1, 0.6, 'liso', 0x35509a);
  ventana('frente', 12.5, 13.9, 1.6, 2.5, 0.25, {vidrio: 0x544d45, marco: 0x9a9690, nx: 3});
  ventana('frente', 13.9, 14.85, 0, 2.5, 0.42, {vidrio: 0x3d3833, marco: 0x77726b, ny: 4});

  // Super Todo
  caja(15.3, 17.2, 0, 1.15, 0.05, 0.6, 'liso', 0x1b2f78);
  caja(15.3, 17.2, 1.15, 1.25, 0.0, 0.6, 'liso', ROJO);
  caja(15.3, 17.2, 0, 0.1, 0.01, 0.3, 'liso', ROJO);
  ventana('frente', 15.3, 17.2, 1.25, 2.5, 0.3, {vidrio: 0x7e8486, marco: BLANCO, nx: 3});
  aviso('frente', 16.45, 17.1, 0.25, 1.05, 0.03, 'SUPER TODO', {fondo: ROJO, tinta: 0xffffff});
  // yellow star painted on the corner pier
  cuad([17.55, 1.2, -0.02], [17.62, 1.6, -0.02], [17.55, 2.05, -0.02], [17.48, 1.6, -0.02], 'liso', 0xe0c03a);
  cuad([17.3, 1.6, -0.025], [17.55, 1.53, -0.025], [17.8, 1.6, -0.025], [17.55, 1.67, -0.025], 'liso', 0xe0c03a);

  // ---------- Ground floor signs ----------
  caja(0.22, 2.5, 2.72, 3.42, -0.12, 0.02, 'metal', BLANCO);
  aviso('frente', 0.25, 2.47, 2.75, 3.39, -0.14, 'CENTRO trodat', {fondo: 0xf0eeea, tinta: ROJO});
  aviso('frente', 2.85, 4.65, 2.75, 3.65, -0.02, 'EDIFICIO CONDOR II', {fondo: LAD2, tinta: 0x2a1c16});
  caja(5.9, 8.4, 2.87, 3.32, -0.14, 0.02, 'metal', 0xd8d8d4);
  aviso('frente', 5.93, 8.37, 2.9, 3.29, -0.16, 'El Lago de los Cisnes', {fondo: 0xe6e6e2, tinta: 0x77777c});
  caja(9.95, 11.9, 2.8, 3.36, -0.14, 0.02, 'metal', 0x4a2350);
  aviso('frente', 9.97, 11.88, 3.09, 3.34, -0.16, 'CAFETERÍA CIGARRERÍA', {fondo: 0x5a2a66, tinta: 0xf0d8e8});
  aviso('frente', 9.97, 11.88, 2.82, 3.09, -0.16, 'LA 15', {fondo: 0xb52030, tinta: 0xffffff});
  caja(15.0, 17.88, 2.88, 3.4, -0.2, 0.02, 'metal', 0x8a1c26);
  aviso('frente', 15.02, 16.85, 2.9, 3.38, -0.22, 'SUPER TODO', {fondo: ROJO, tinta: 0xffe25a});
  aviso('frente', 16.85, 17.86, 2.9, 3.38, -0.22, 'Super Todo', {fondo: AZUL, tinta: 0xffffff});
  caja(9.52, 9.88, 1.15, 2.35, -0.08, 0.02, 'liso', ROJO);
  aviso('frente', 9.53, 9.87, 1.95, 2.3, -0.1, 'Claro', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 9.53, 9.87, 1.2, 1.9, -0.1, 'Recargas', {fondo: ROJO, tinta: 0xffffff});
  caja(11.9, 12.42, 1.0, 2.45, -0.1, 0.02, 'liso', 0x2a211c);
  const letras = 'RECARGAS';
  for (let i = 0; i < 8; i++)
    aviso('frente', 11.93, 12.39, 2.43 - (i + 1) * 0.175, 2.43 - i * 0.175, -0.12, letras[i], {fondo: 0xe8662a, tinta: 0x1c1412});

  // ---------- Second floor windows ----------
  const Y2 = 3.95, Y2T = 5.5;
  const v2 = [[0.7, 2.75, 2], [2.85, 4.9, 2], [5.5, 7.5, 2], [7.8, 9.8, 5], [10.1, 12.0, 2], [12.9, 15.05, 2], [15.15, 17.35, 2]];
  for (const v of v2) ventana('frente', v[0], v[1], Y2, Y2T, 0, {vidrio: VID, marco: MAR, nx: v[2]});
  for (const s of [[0.6, 5.0], [5.4, 12.1], [12.8, 17.45]]) caja(s[0], s[1], Y2 - 0.1, Y2, -0.1, 0.05, 'ladrillo', LAD2);
  const P2 = -0.09;
  aviso('frente', 1.75, 2.35, 4.85, 5.25, P2, 'VENDO', {fondo: 0xe6c435, tinta: 0x7a2a1c});
  aviso('frente', 1.5, 2.6, 4.03, 4.5, P2, 'PLOTTER', {fondo: 0xe8e8e8, tinta: 0x1c2440});
  aviso('frente', 3.3, 3.95, 4.8, 5.2, P2, 'SE ARRIENDA', {fondo: 0xe8e8e4, tinta: 0x555555});
  aviso('frente', 2.95, 4.8, 4.03, 4.5, P2, 'PLANOS PLOTTER COPIAS', {fondo: 0xdfe6ee, tinta: 0x2a4aa0});
  aviso('frente', 5.95, 7.0, 4.88, 5.44, P2, 'VENDO LOCALES 310 305 5109', {fondo: 0xf0ece6, tinta: 0xb02a26});
  aviso('frente', 8.3, 9.25, 4.35, 4.95, P2, 'SE ARRIENDA INF.', {fondo: 0xf0ece6, tinta: 0xb02a26});
  aviso('frente', 13.05, 14.9, 5.05, 5.42, P2, 'FOTOPLANOS', {fondo: 0x59636a, tinta: 0x101c58});
  aviso('frente', 13.05, 14.9, 4.62, 5.03, P2, 'COPIAS A COLOR SCANNER', {fondo: 0x59636a, tinta: 0xc02a2a});
  aviso('frente', 13.05, 14.9, 4.02, 4.58, P2, 'SERVICIO A DOMICILIO', {fondo: 0x1c2a6c, tinta: 0xffffff});
  aviso('frente', 15.3, 17.2, 5.05, 5.42, P2, 'PLOTTER', {fondo: 0x59636a, tinta: 0x101c58});
  aviso('frente', 15.3, 17.2, 4.62, 5.03, P2, 'COPIAS E IMPRESION', {fondo: 0x59636a, tinta: 0xc02a2a});
  aviso('frente', 15.3, 17.2, 4.02, 4.58, P2, 'DISEÑO GRAFICO', {fondo: 0x1c2a6c, tinta: 0xffffff});

  // Sloped brick corbels carrying the overhang
  for (const c of [[X0, 0.6], [4.98, 5.38], [12.15, 12.75], [17.5, XL]]) {
    const a = c[0], b = c[1];
    cuad([a, 4.6, 0], [b, 4.6, 0], [b, 5.4, -0.86], [a, 5.4, -0.86], 'ladrillo', LAD2);
    cuad([a, 5.4, -0.86], [b, 5.4, -0.86], [b, YS, -0.86], [a, YS, -0.86], 'ladrillo', LAD2);
    for (const x of c) cuad([x, 4.6, 0], [x, 5.4, -0.86], [x, YS, -0.86], [x, YS, 0], 'ladrillo', LAD2);
  }

  // ---------- Upper body: four projecting storeys ----------
  caja(X0, XC, YS, YT, ZR, ZN, 'ladrillo', LAD);
  caja(3.05, XC, YS, YT, ZN, ZB, 'ladrillo', LAD);
  // ochre soffits
  cuad([X0, YS, ZF], [XU, YS, ZF], [XU, YS, 0.02], [X0, YS, 0.02], 'liso', OCRE);
  cuad([XL, YS, 0], [XU, YS, 0], [XU, YS, ZB], [XL, YS, ZB], 'liso', OCRE);

  // Front skin: end piers, brick bands, recessed glazing
  const FA = 0.6, FB = 18.0;
  caja(X0, FA, YS, YP, ZF, ZR, 'ladrillo', LAD);
  caja(FB, XU, YS, YP, ZF, ZR, 'ladrillo', LAD);
  for (let k = 0; k <= 4; k++) {
    const y0 = k === 0 ? YS : SILL + (k - 1) * PISO + HV;
    const y1 = k === 4 ? YP : SILL + k * PISO;
    caja(FA, FB, y0, y1, ZF, ZR, 'ladrillo', LAD);
    if (k > 0) cuad([FA, y0, ZF], [FB, y0, ZF], [FB, y0, ZR], [FA, y0, ZR], 'liso', OCRE);
  }
  const nb = 6, paso = (FB - FA) / nb;
  for (let k = 0; k < 4; k++) {
    const y0 = SILL + k * PISO;
    for (let i = 0; i < nb; i++) {
      const a = FA + i * paso + (i ? 0.13 : 0), b = FA + (i + 1) * paso - (i < nb - 1 ? 0.13 : 0);
      ventana('frente', a, b, y0, y0 + HV, ZR, {vidrio: (i + k) % 3 === 1 ? 0x65727a : VID, marco: MAR, nx: 2});
      if (i) caja(a - 0.26, a, y0, y0 + HV, ZR - 0.12, ZR, 'liso', 0x40302a);
    }
  }
  // magenta poster on the third floor
  aviso('frente', 12.4, 14.7, SILL + 0.1, SILL + 1.2, ZR - 0.09, 'ESTETICA Y BELLEZA', {fondo: 0x8c2a62, tinta: 0xf2dce8});

  // ---------- Right side ----------
  const S = [[ZR, 0.1], [2.4, 5.0], [11.5, ZB]];
  for (const s of S) caja(XC, XU, YS, YP, s[0], s[1], 'ladrillo', LAD);
  const lateral = (z0, z1, vanos) => {
    let y = YS;
    for (const v of vanos) {
      caja(XC, XU, y, v[0], z0, z1, 'ladrillo', LAD);
      const zm = (z0 + z1) / 2;
      if (v[2] > 1) {
        ventana('der', z0, zm - 0.1, v[0], v[1], XC, {vidrio: VID, marco: MAR, nx: v[2] / 2, ny: v[3]});
        ventana('der', zm + 0.1, z1, v[0], v[1], XC, {vidrio: VID, marco: MAR, nx: v[2] / 2, ny: v[3]});
        caja(XC, XC + 0.12, v[0], v[1], zm - 0.1, zm + 0.1, 'liso', 0x40302a);
      } else ventana('der', z0, z1, v[0], v[1], XC, {vidrio: VID, marco: MAR, nx: 2});
      cuad([XC, v[1], z0], [XU, v[1], z0], [XU, v[1], z1], [XC, v[1], z1], 'liso', OCRE);
      y = v[1];
    }
    caja(XC, XU, y, YP, z0, z1, 'ladrillo', LAD);
  };
  const va = [];
  for (let k = 0; k < 4; k++) va.push([SILL + k * PISO, SILL + k * PISO + HV, 1, 1]);
  lateral(0.1, 2.4, va);
  lateral(5.0, 11.5, [[SILL, SILL + HV, 4, 1], [SILL + PISO, SILL + PISO + HV, 4, 1], [12.45, 16.6, 4, 4]]);

  // lower right side
  ventana('der', 0.6, 2.6, Y2, Y2T, XL, {vidrio: VID, marco: MAR, nx: 2});
  ventana('der', 4.2, 7.4, Y2, Y2T, XL, {vidrio: 0x8f9c96, marco: MAR, nx: 2});
  ventana('der', 7.6, 10.8, Y2, Y2T, XL, {vidrio: 0x8f9c96, marco: MAR, nx: 2});
  aviso('der', 4.5, 7.1, 4.1, 5.35, XL + 0.09, 'SALUD Y BELLEZA', {fondo: 0xd5dccb, tinta: 0x4c6b4a});
  aviso('der', 7.9, 10.5, 4.1, 5.35, XL + 0.09, 'ESTETICA', {fondo: 0xd5dccb, tinta: 0x4c6b4a});
  pano('der', 4.2, 10.8, 0, 2.6, XL + 0.02, 'metal', 0x3a2c28);
  for (let i = 0; i <= 22; i++) pano('der', 4.2 + i * 0.295, 4.26 + i * 0.295, 0, 2.6, XL + 0.04, 'metal', 0x6a3a30);
  ventana('der', 0.8, 2.6, 0.9, 2.4, XL, {vidrio: VOSC, marco: BLANCO, nx: 2});

  // ---------- Left party wall: brick with pale render grid ----------
  const PX = X0 - 0.015;
  for (const z of [1.5, 4.9, 8.3, 11.4]) pano('izq', z, z + 0.32, YS, 16.4, PX, 'liso', GRIS);
  for (let k = 0; k < 4; k++) {
    const y = 8.0 + k * PISO;
    for (const z of [1.82, 5.22, 8.62]) pano('izq', z, z + (z > 8 ? 2.78 : 3.08), y, y + 0.28, PX, 'liso', GRIS);
  }

  // ---------- Back ----------
  for (let k = 0; k < 5; k++) {
    const y0 = k === 0 ? Y2 : SILL + (k - 1) * PISO;
    for (let i = 0; i < 4; i++)
      ventana('fondo', 4.0 + i * 3.5, 6.5 + i * 3.5, y0, y0 + HV, ZB, {vidrio: VID, marco: MAR, nx: 2});
  }
  pano('fondo', 9.5, 10.6, 0, 2.2, ZB + 0.02, 'metal', 0x55504a);

  // ---------- Roof ----------
  techo(X0, XC, ZR, ZN, YT + 0.02, 'concreto', 0x8b8680);
  techo(3.05, XC, ZN, ZB, YT + 0.02, 'concreto', 0x8b8680);
  caja(X0, X0 + 0.2, YT, YP, ZR, ZN, 'ladrillo', LAD);
  caja(X0, 3.25, YT, YP, ZN - 0.2, ZN, 'ladrillo', LAD);
  caja(3.05, 3.25, YT, YP, ZN, ZB, 'ladrillo', LAD);
  caja(3.25, XC, YT, YP, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(X0, XU, YP, YP + 0.06, ZF, ZF + 0.35, 'concreto', 0x6e5a50);

  // Glazed penthouse set back behind the parapet
  const PH = 19.1, PA = 0.45, PB = 17.2, Z1 = 0.6, Z2 = 10.8;
  caja(PA, PB, YT, PH, Z1, Z2, 'ladrillo', LAD);
  caja(PA - 0.15, PB, PH, PH + 0.12, Z1 - 0.25, Z2 + 0.1, 'liso', 0x7c3a2e);
  ventana('izq', 0.8, 4.8, YP + 0.05, PH - 0.05, PA, {vidrio: 0xb4bfc4, marco: 0x8f9292, nx: 3});
  for (let i = 0; i < 6; i++)
    ventana('frente', 0.7 + i * 2.75, 3.2 + i * 2.75, YP + 0.1, PH - 0.1, Z1, {vidrio: 0x7f8c93, marco: 0x5c4a42, nx: 2});
  for (let i = 0; i < 4; i++)
    ventana('fondo', 1.5 + i * 4, 4.0 + i * 4, YP + 0.1, PH - 0.1, Z2, {vidrio: VID, marco: MAR, nx: 2});
  // slanted glass crown on the right side
  const G0 = 4.0, G1 = 10.7;
  cuad([XC, YP, G0], [XC, YP, G1], [PB, PH, G1], [PB, PH, G0], 'vidrio', 0x6f8791);
  for (const z of [G0, G1]) cuad([PB, YT, z], [XC, YT, z], [XC, YP, z], [PB, PH, z], 'vidrio', 0x6f8791);
  for (let i = 0; i <= 5; i++) {
    const z = G0 + i * (G1 - G0 - 0.08) / 5;
    cuad([XC + 0.02, YP + 0.02, z], [XC + 0.02, YP + 0.02, z + 0.08], [PB + 0.02, PH + 0.02, z + 0.08], [PB + 0.02, PH + 0.02, z], 'metal', 0x4a4d50);
  }
  // white vents visible above the front parapet
  for (let i = 0; i < 4; i++) caja(9.0 + i * 0.35, 9.2 + i * 0.35, YT, 18.15, -0.35, -0.15, 'metal', 0xdcdcd8);
  caja(14.2, 15.8, YT, 18.0, -0.4, 0.2, 'metal', 0xd2d2ce);
  // rear stair and tank housing
  caja(7.0, 11.0, YT, 18.9, Z2, 14.2, 'ladrillo', LAD2);
  techo(7.0, 11.0, Z2 + 0.1, 14.2, 18.92, 'concreto', 0x8b8680);
}
