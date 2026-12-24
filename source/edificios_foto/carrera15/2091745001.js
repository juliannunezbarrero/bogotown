export const medidas = { ancho: 18.9, fondo: 34.3, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xbcb09b, BANDA = 0xb5a88f, CLARO = 0xd0c6b4, LATERAL = 0xaea28d;
  const OSCURO = 0x2f2d2b, VID = 0x39424a, ORO = 0xa8894a, COPING = 0x4b4a48;
  const LOSETA = 0x96675a, ESCALON = 0x6f625a;
  const F = 0.5;      // upper facade plane
  const G = 1.0;      // recessed ground floor plane
  const R = 16.2;     // right side of the main block
  const B = 29.9;     // back of the main block
  const S = 3.5;      // underside of the projecting upper floors
  const H = 1.75, PISO = 3.1, V0 = 5.1;
  const TOP = 16.75;

  // ---------- Raised platform and steps ----------
  caja(0, 15.9, 0, 0.2, -1.4, G, 'concreto', ESCALON);
  caja(0, 15.9, 0.2, 0.4, -1.05, G, 'concreto', ESCALON);
  caja(0, 15.9, 0.4, 0.6, -0.7, 7.2, 'liso', LOSETA);
  techo(0, 2.6, -0.7, G, 0.615, 'liso', 0x3f7350);
  // Parapet of the garage ramp and handrail
  caja(15.9, 16.2, 0, 1.45, -0.9, 9.7, 'concreto', BANDA);
  baranda('der', -0.7, 1.6, 0.6, 15.6, {alto: 0.95, color: 0xa9aaa8, cada: 0.75});

  // ---------- Ground floor ----------
  caja(0, 13.3, 0, S, G, B, 'concreto', CLARO);
  caja(13.3, R, 0, S, 7.0, B, 'concreto', LATERAL);
  caja(13.05, 13.45, 0.6, S, 0.75, 1.2, 'liso', 0xdad3c6);

  // Pet shop at the left end
  ventana('frente', 0.1, 1.55, 0.7, 3.15, G, {vidrio: 0x3b4a4c, marco: 0x1f1f1f, nx: 2});
  ventana('frente', 1.6, 2.5, 0.62, 3.15, G, {vidrio: 0x35443f, marco: 0x1f1f1f});
  caja(0, 2.65, 3.2, 4.4, 0.28, F + 0.1, 'liso', 0x1c1b1d);
  aviso('frente', 0.08, 2.57, 3.35, 4.25, 0.26, 'DOGLAMOUR', {fondo: 0x1c1b1d, tinta: 0xf4f1ea});
  const colores = [0x3a9ad0, 0xe0a030, 0xc8372e];
  for (let i = 0; i < 3; i++) {
    pano('frente', 0.12 + i * 0.27, 0.34 + i * 0.27, 3.27, 3.33, 0.25, 'liso', colores[i]);
  }

  // Jewellery display windows with gold frames
  const vitrina = (a0, a1, y0, y1) => {
    caja(a0 - 0.14, a1 + 0.14, y0 - 0.14, y1 + 0.14, G - 0.1, G + 0.05, 'liso', ORO);
    ventana('frente', a0, a1, y0, y1, G - 0.1, {vidrio: 0x3a3428, marco: 0x6d5428, grosor: 0.06, saliente: 0.04});
  };
  vitrina(3.7, 5.1, 1.75, 2.85);
  vitrina(9.7, 11.85, 1.75, 2.85);

  // Jewellery entrance: wooden surround and dark doors
  caja(5.75, 6.0, 0.6, 3.3, G - 0.2, G + 0.05, 'liso', 0x5d3327);
  caja(7.8, 8.05, 0.6, 3.3, G - 0.2, G + 0.05, 'liso', 0x5d3327);
  caja(5.65, 8.15, 3.12, 3.4, G - 0.28, G + 0.05, 'liso', 0x5d3327);
  ventana('frente', 6.0, 7.8, 0.62, 3.12, G, {vidrio: 0x2a2320, marco: 0x3a241b, nx: 3, ny: 2});
  aviso('frente', 8.25, 9.4, 2.0, 2.7, G - 0.02, 'Salop', {fondo: CLARO, tinta: 0x9a7a30});

  // Covered side entrance under the overhang
  caja(13.3, 13.38, 1.5, 2.75, 1.75, 2.75, 'liso', ORO);
  ventana('der', 1.88, 2.62, 1.63, 2.62, 13.38, {vidrio: 0x4b4335, marco: 0x6d5428, saliente: 0.03});
  ventana('der', 3.9, 6.8, 0.65, 3.2, 13.3, {vidrio: 0x23282b, marco: OSCURO, nx: 3});
  ventana('frente', 13.6, 15.8, 0.65, 3.2, 7.0, {vidrio: 0x23282b, marco: OSCURO, nx: 3});
  ventana('der', 11.0 - 3.3, 9.3, 1.7, 2.9, R, {vidrio: VID, marco: OSCURO, nx: 2});

  // Undersides of the overhang
  const bajo = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  bajo(0, 13.3, F, G, S, 0x9d927f);
  bajo(13.3, R, F, 7.0, S, 0x9d927f);

  // ---------- Upper floors: solid bands + window layers ----------
  const XC = 14.3, ZC = 5.2, RE = 0.35;
  caja(0, R, S, V0, F, B, 'concreto', BANDA);
  for (let j = 0; j < 4; j++) {
    const y0 = V0 + j * PISO, y1 = y0 + H;
    const sig = j < 3 ? y0 + PISO : TOP;

    if (j < 3) {
      // recessed glazed corner
      caja(0, XC, y0, y1, F, B, 'concreto', PIEDRA);
      caja(XC, R - RE, y0, y1, F + RE, B, 'concreto', LATERAL);
      caja(R - RE, R, y0, y1, ZC, B, 'concreto', LATERAL);
      ventana('frente', XC + 0.03, R - RE, y0, y1, F + RE, {vidrio: VID, marco: OSCURO, nx: 2});
      ventana('der', F + RE, ZC - 0.03, y0, y1, R - RE, {vidrio: VID, marco: OSCURO, nx: 5});
      bajo(XC, R, F, F + RE, y1, 0x8f8574);
      bajo(R - RE, R, F + RE, ZC, y1, 0x8f8574);
    } else {
      caja(0, R, y0, y1, F, B, 'concreto', PIEDRA);
      ventana('der', F + 0.15, 4.0, y0, y1, R, {vidrio: VID, marco: OSCURO, nx: 4});
    }
    // band above this floor
    caja(0, R, y1, sig, F, B, 'concreto', BANDA);

    // main ribbon window
    const a0 = j === 3 ? 0.3 : 3.3;
    ventana('frente', a0, 12.0, y0, y1, F, {
      vidrio: j % 2 ? 0x46505a : VID, marco: OSCURO, grosor: 0.08, nx: j === 3 ? 11 : 8
    });
    caja(a0 - 0.05, 12.05, y0 - 0.07, y0, F - 0.1, F + 0.02, 'liso', 0x6a6359);

    // long right side: repeated window groups
    for (let k = 0; k < 4; k++) {
      const z0 = 6.4 + k * 5.6;
      ventana('der', z0, z0 + 4.3, y0, y1, R, {vidrio: VID, marco: OSCURO, grosor: 0.08, nx: 4});
      caja(R - 0.02, R + 0.08, y0 - 0.07, y0, z0 - 0.05, z0 + 4.35, 'liso', 0x6a6359);
    }

    // rear facade
    for (let k = 0; k < 3; k++) {
      const x0 = 1.4 + k * 4.9;
      ventana('fondo', x0, x0 + 3.6, y0, y1, B, {vidrio: VID, marco: OSCURO, nx: 3});
    }
  }

  // Thin shadow joints that mark the slab lines
  for (let j = 0; j < 4; j++) {
    const y = V0 + j * PISO - 0.55;
    pano('der', F, B, y, y + 0.03, R + 0.01, 'liso', 0x887d6b);
    pano('izq', F, B, y, y + 0.03, -0.0 + 0.0, 'liso', 0x958a77);
  }
  // Stone cladding joints on the blank part of the facade
  for (let j = 0; j < 4; j++) {
    const y0 = V0 + j * PISO;
    for (let k = 0; k < 2; k++) {
      const x = 12.75 + k * 0.75;
      pano('frente', x, x + 0.02, y0, y0 + H, F - 0.01, 'liso', 0x9a8f7c);
      if (j < 3) pano('frente', 1.0 + k, 1.02 + k, y0, y0 + H, F - 0.01, 'liso', 0x9a8f7c);
    }
  }

  // ---------- Signs on the band ----------
  const letras = ['J', 'O', 'Y', 'E', 'R', 'I', 'A'];
  for (let i = 0; i < letras.length; i++) {
    const x = 3.7 + i * 0.98;
    aviso('frente', x, x + 0.5, 3.72, 4.27, F - 0.02, letras[i], {fondo: BANDA, tinta: 0x7d6636});
  }
  // Eye emblem and institute lettering
  const ex = 14.75, ey = 4.72, ez = F - 0.02;
  cuad([ex - 0.42, ey, ez], [ex, ey - 0.17, ez], [ex + 0.42, ey, ez], [ex, ey + 0.17, ez], 'liso', 0x3b362f);
  cuad([ex - 0.24, ey, ez - 0.01], [ex, ey - 0.1, ez - 0.01], [ex + 0.24, ey, ez - 0.01], [ex, ey + 0.1, ez - 0.01], 'liso', BANDA);
  pano('frente', ex - 0.08, ex + 0.08, ey - 0.08, ey + 0.08, ez - 0.02, 'liso', 0x2a2622);
  aviso('frente', 13.95, 15.55, 4.2, 4.45, ez, 'INSTITUTO', {fondo: BANDA, tinta: 0x3b362f});
  aviso('frente', 13.95, 15.55, 3.93, 4.18, ez, 'BARRAQUER', {fondo: BANDA, tinta: 0x3b362f});
  aviso('frente', 13.95, 15.55, 3.66, 3.91, ez, 'OFTALMOLOGIA', {fondo: BANDA, tinta: 0x3b362f});

  // ---------- Roof ----------
  techo(0.2, R - 0.2, F + 0.2, B - 0.2, TOP + 0.02, 'concreto', 0x77736c);
  const P = TOP + 0.35;
  caja(0, R, TOP, P, F, F + 0.2, 'concreto', BANDA);
  caja(0, R, TOP, P, B - 0.2, B, 'concreto', BANDA);
  caja(0, 0.2, TOP, P, F + 0.2, B - 0.2, 'concreto', BANDA);
  caja(R - 0.2, R, TOP, P, F + 0.2, B - 0.2, 'concreto', BANDA);
  caja(0, R + 0.12, P, P + 0.12, F - 0.15, F + 0.25, 'metal', COPING);
  caja(0, R, P, P + 0.12, B - 0.25, B, 'metal', COPING);
  caja(0, 0.25, P, P + 0.12, F + 0.25, B - 0.25, 'metal', COPING);
  caja(R - 0.25, R + 0.12, P, P + 0.12, F + 0.25, B - 0.25, 'metal', COPING);
  // Stair and lift housing, set back from the street
  caja(5.8, 10.2, TOP, 18.75, 14, 19, 'concreto', 0xa39985);
  caja(5.7, 10.3, 18.75, 18.9, 13.9, 19.1, 'concreto', 0x6d6a64);
  ventana('der', 15, 16, TOP + 0.1, 18.5, 10.2, {vidrio: 0x3a3a3a, marco: OSCURO});

  // ---------- Low side wing with terrace ----------
  caja(R, 18.8, 0, 3.7, 9.75, 29.9, 'concreto', BANDA);
  techo(R, 18.8, 9.75, 29.9, 3.72, 'concreto', 0x7d7870);
  ventana('frente', 17.5, 18.3, 1.5, 3.0, 9.75, {vidrio: 0x3a4145, marco: OSCURO});
  pano('frente', 16.35, 17.25, 0, 2.3, 9.73, 'metal', 0x34312f);
  baranda('frente', R + 0.05, 18.75, 3.7, 9.85, {alto: 1.1, color: 0x2b2a29, cada: 0.18});
  baranda('der', 9.85, 29.8, 3.7, 18.7, {alto: 1.1, color: 0x2b2a29, cada: 0.8});

  // ---------- Low rear annex ----------
  caja(6.5, 12.1, 0, 3.5, 29.9, 34.2, 'concreto', LATERAL);
  techo(6.5, 12.1, 29.9, 34.2, 3.52, 'concreto', 0x7d7870);
  ventana('fondo', 7.3, 9.3, 1.2, 2.7, 34.2, {vidrio: VID, marco: OSCURO, nx: 2});
  pano('fondo', 10.2, 11.2, 0, 2.3, 34.22, 'metal', 0x4a4744);
}
