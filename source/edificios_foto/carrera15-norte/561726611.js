export const medidas = { ancho: 41.3, fondo: 21, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PUR = 0x5f4853, PUR2 = 0x54404a, BLA = 0xdddbd7, GRIS = 0xc3c0bb;
  const VID = 0x8ea2a4, VOSC = 0x4d5a5e, MAR = 0xe6e6e3, CAF = 0x4e3730, NEG = 0x1d1b1c;
  const W = 41.3, ZW = 1.5, ZB = 0.6, ZG = 0.8, H = 2.8, YT = 13.3, YP = 14.0;

  // ---------- main volumes ----------
  caja(0.7, W, 0, YT, ZW, 15, 'concreto', PUR);
  caja(0.7, 11, 0, YT, 15, 21, 'concreto', PUR);
  caja(31.3, W, 0, YT, 15, 21, 'concreto', PUR);
  techo(0.75, W - 0.05, 1.6, 15, YT + 0.02, 'concreto', 0x8f8a85);
  techo(0.75, 10.95, 15, 20.95, YT + 0.02, 'concreto', 0x8f8a85);
  techo(31.35, W - 0.05, 15, 20.95, YT + 0.02, 'concreto', 0x8f8a85);

  // perimeter parapets
  caja(0.7, 0.9, YT, YP, ZW, 21, 'concreto', BLA);
  caja(W - 0.2, W, YT, YP, ZW, 21, 'concreto', PUR);
  caja(0.9, 11, YT, YP, 20.8, 21, 'concreto', BLA);
  caja(31.3, W - 0.2, YT, YP, 20.8, 21, 'concreto', BLA);
  caja(11, 31.3, YT, YP, 14.8, 15, 'concreto', BLA);
  caja(10.8, 11, YT, YP, 15, 20.8, 'concreto', BLA);
  caja(31.3, 31.5, YT, YP, 15, 20.8, 'concreto', BLA);

  // ---------- set-back top floor ----------
  caja(2.0, W - 0.2, YT, 15.5, 3.2, 13, 'concreto', BLA);
  caja(1.9, W - 0.2, 15.5, 15.75, 3.0, 13.1, 'concreto', GRIS);
  techo(1.95, W - 0.25, 3.1, 13.0, 15.77, 'concreto', 0x8a8580);

  // purple towers between the bays, rising above the terraces
  const torre = (a, b, top) => caja(a, b, 0, top, 1.44, 8, 'concreto', PUR);
  torre(7.1, 10.0, 16.2);
  torre(20.6, 23.6, 16.2);
  torre(26.4, 28.4, 16.2);
  torre(36.0, 37.2, 16.0);

  // stair and lift core with antenna
  caja(9.6, 13.2, 15.7, 18.2, 4.5, 9.5, 'concreto', PUR2);
  techo(9.65, 13.15, 4.55, 9.45, 18.22, 'concreto', 0x77706d);
  caja(12.2, 12.25, 18.2, 19.6, 6, 6.05, 'metal', 0x777777);
  caja(11.85, 12.6, 19.2, 19.24, 6, 6.04, 'metal', 0x777777);
  caja(11.95, 12.5, 18.95, 18.99, 6, 6.04, 'metal', 0x777777);

  // ---------- fins with sloping tops ----------
  function aleta(a, b, z0, z1, top, back){
    caja(a, b, 0, back, z0, z1, 'concreto', PUR2);
    const m = z0 + 1.0;
    caja(a, b, back, top, z0, m, 'concreto', PUR2);
    inclinado(a, b, top, m, back, z1, 'concreto', PUR2);
    cuad([a, back, m], [a, top, m], [a, back, z1], [a, back, z1], 'concreto', PUR2);
    cuad([b, back, m], [b, top, m], [b, back, z1], [b, back, z1], 'concreto', PUR2);
  }
  aleta(13.4, 14.4, 0.4, 6, 16.9, 15.7);
  aleta(25.4, 26.4, 0.5, 6, 16.5, 15.6);
  aleta(31.6, 32.6, 0.4, 6, 16.8, 15.7);

  // left corner wall, its top sloping down toward the side street
  caja(0.1, 2.6, 0, YP, 4.0, 4.5, 'concreto', PUR2);
  cuad([0.1, YP, 4.0], [2.6, YP, 4.0], [2.6, 16.4, 4.0], [2.6, 16.4, 4.0], 'concreto', PUR2);
  cuad([0.1, YP, 4.5], [2.6, YP, 4.5], [2.6, 16.4, 4.5], [2.6, 16.4, 4.5], 'concreto', PUR2);
  cuad([0.1, YP, 4.0], [2.6, 16.4, 4.0], [2.6, 16.4, 4.5], [0.1, YP, 4.5], 'concreto', PUR2);
  cuad([2.6, YP, 4.0], [2.6, 16.4, 4.0], [2.6, 16.4, 4.5], [2.6, YP, 4.5], 'concreto', PUR2);

  // ---------- projecting bays on the main facade ----------
  // posts: fractions of the width where a vertical profile stands
  function franja(a, b, y0, y1, p, posts, ny, vid){
    ventana('frente', a, b, y0, y1, p, {vidrio: vid || VID, marco: MAR, grosor: 0.07, saliente: 0.06, nx: 1, ny: ny || 1});
    for (const f of posts){
      const x = a + (b - a) * f;
      caja(x - 0.035, x + 0.035, y0, y1, p - 0.07, p + 0.02, 'metal', MAR);
    }
  }
  function mirador(a, b, posts, izq, der){
    for (let k = 0; k < 4; k++){
      const y = 4.3 + k * H;
      caja(a, b, y, y + (k === 3 ? 1.4 : 1.3), ZB, ZW, 'concreto', BLA);
      if (k < 3){
        const y0 = y + 1.3, y1 = y + H;
        caja(a + 0.12, b - 0.12, y0, y1, ZG, ZW, 'liso', GRIS);
        franja(a + 0.12, b - 0.12, y0, y1, ZG, posts);
        if (izq) ventana('izq', ZG + 0.03, ZW - 0.08, y0, y1, a + 0.12, {vidrio: VID, marco: MAR, grosor: 0.05});
        if (der) ventana('der', ZG + 0.03, ZW - 0.08, y0, y1, b - 0.12, {vidrio: VID, marco: MAR, grosor: 0.05});
      }
    }
    // terrace railing on the top band
    baranda('frente', a + 0.05, b - 0.05, YP, ZB + 0.08, {alto: 0.38, color: 0xd2d0cc, cada: 0.22});
    // glazing of the set-back top floor
    const c = Math.max(a + 0.3, 2.3);
    ventana('frente', c, b - 0.3, 13.6, 15.2, 3.2, {vidrio: VID, marco: MAR, nx: Math.max(2, Math.round((b - c) / 1.3))});
  }
  const largo = [0.19, 0.25, 0.485, 0.505, 0.73, 0.79];
  const corto = [0.42, 0.49, 0.87];
  mirador(0.5, 7.1, largo, true, true);
  mirador(10.0, 13.4, corto, true, false);
  mirador(14.4, 20.6, largo, false, true);
  mirador(28.4, 31.6, corto, true, false);
  mirador(32.6, 36.0, corto, false, true);
  mirador(37.2, W, [0.22, 0.29, 0.62, 0.7], true, false);

  // ---------- recess with narrow white strips ----------
  for (let k = 0; k < 3; k++){
    const y0 = 6.25 + k * H, y1 = y0 + 0.75;
    caja(7.1, 9.95, y0, y1, 1.38, 1.5, 'liso', BLA);
    ventana('frente', 7.2, 8.4, y0 + 0.04, y1 - 0.04, 1.38, {vidrio: VOSC, marco: MAR, nx: 2});
    ventana('frente', 9.35, 9.88, y0 + 0.04, y1 - 0.04, 1.38, {vidrio: VOSC, marco: MAR});
  }
  ventana('frente', 8.15, 9.65, 13.85, 15.3, 1.44, {vidrio: VID, marco: MAR, grosor: 0.1, nx: 2});
  caja(7.1, 10.0, 4.27, 4.33, 1.39, 1.5, 'liso', BLA);
  caja(8.0, 8.2, 4.9, 5.1, 1.41, 1.5, 'liso', NEG);

  // ---------- purple tower with single windows ----------
  for (let k = 0; k < 4; k++){
    const y0 = 5.65 + k * 2.77;
    ventana('frente', 21.25, 23.15, y0, y0 + 1.45, 1.44, {vidrio: VID, marco: MAR, grosor: 0.12, saliente: 0.1, nx: 2});
  }
  ventana('frente', 21.25, 23.15, 2.4, 4.2, 1.44, {vidrio: VID, marco: MAR, grosor: 0.09, nx: 4, ny: 6});

  // ---------- white vertical strip ----------
  caja(23.6, 25.4, 0, 15.6, 1.36, 6, 'concreto', BLA);
  for (let k = 0; k < 4; k++){
    const y0 = 5.95 + k * H;
    ventana('frente', 23.7, 25.3, y0, y0 + 1.1, 1.36, {vidrio: VOSC, marco: MAR, nx: 2});
  }
  ventana('frente', 23.7, 25.3, 3.2, 4.2, 1.36, {vidrio: VOSC, marco: MAR, nx: 5, ny: 3});
  pano('frente', 23.8, 24.7, 1.7, 3.1, 1.34, 'liso', 0xcfcdca);

  // ---------- purple towers with small projecting square windows ----------
  for (let k = 0; k < 4; k++){
    const y0 = 6.0 + k * H;
    caja(27.0, 27.9, y0, y0 + 0.95, 1.26, 1.5, 'liso', MAR);
    ventana('frente', 27.05, 27.85, y0 + 0.05, y0 + 0.9, 1.26, {vidrio: VOSC, marco: MAR, grosor: 0.1});
    if (k < 3) ventana('frente', 36.2, 37.0, y0, y0 + 0.95, 1.44, {vidrio: VOSC, marco: MAR, grosor: 0.1});
  }
  caja(27.0, 27.9, 3.1, 4.05, 1.26, 1.5, 'liso', MAR);
  ventana('frente', 27.05, 27.85, 3.15, 4.0, 1.26, {vidrio: VOSC, marco: MAR, grosor: 0.1});

  // ---------- ground floor windows with white security bars ----------
  const reja = (a, b, nx) => ventana('frente', a, b, 2.4, 4.22, ZW, {vidrio: VID, marco: MAR, grosor: 0.08, nx: nx, ny: 6});
  reja(0.95, 3.6, 6);
  reja(3.68, 4.45, 2);
  reja(4.53, 6.75, 5);
  ventana('frente', 8.35, 9.55, 2.25, 4.22, 1.44, {vidrio: VID, marco: MAR, grosor: 0.12, nx: 3, ny: 6});
  reja(14.6, 17.2, 5);
  reja(17.6, 20.3, 5);
  reja(28.7, 31.4, 5);
  reja(32.8, 35.7, 6);
  reja(37.5, 40.6, 6);

  // ---------- entrance ----------
  caja(10.25, 13.35, 1.6, 4.3, 1.4, 1.52, 'liso', 0x3a3234);
  ventana('frente', 10.35, 11.0, 1.65, 4.22, 1.4, {vidrio: VOSC, marco: MAR, ny: 6});
  ventana('frente', 11.0, 12.2, 1.65, 4.22, 1.4, {vidrio: 0x33393b, marco: MAR, nx: 2, ny: 6});
  ventana('frente', 12.2, 13.3, 1.65, 4.22, 1.4, {vidrio: VOSC, marco: MAR, nx: 2, ny: 6});
  caja(10.35, 13.3, 2.62, 2.76, 1.31, 1.42, 'metal', MAR);
  aviso('frente', 11.55, 12.95, 4.82, 5.1, ZB - 0.02, 'CAÑAVERAL', {fondo: BLA, tinta: 0x222222});
  aviso('frente', 9.62, 10.0, 3.9, 4.15, 1.42, '110-84', {fondo: PUR, tinta: 0x191517});

  // stairs: dark risers, terracotta treads
  for (let i = 0; i < 8; i++){
    const y = (i + 1) * 0.2, z = -1.5 + i * 0.28;
    caja(10.1, 14.4, 0, y - 0.04, z + 0.02, ZW, 'concreto', 0x2b2526);
    caja(10.1, 14.4, y - 0.04, y, z, ZW, 'liso', 0x91523f);
  }
  for (const x of [10.13, 14.33]){
    cuad([x, 1.1, -1.4], [x, 2.5, 0.6], [x, 2.56, 0.6], [x, 1.16, -1.4], 'metal', NEG);
    cuad([x, 0.4, -1.4], [x, 1.8, 0.6], [x, 1.84, 0.6], [x, 0.44, -1.4], 'metal', NEG);
    for (let i = 0; i <= 10; i++){
      const z = -1.4 + i * 0.2, y = 1.1 + i * 0.14;
      caja(x - 0.012, x + 0.012, 0.1, y + 0.03, z - 0.012, z + 0.012, 'metal', NEG);
    }
  }

  // ---------- raised planters / semi-basement plinth ----------
  function jardinera(a, b, rejas){
    caja(a, b, 0, 1.65, -1.45, ZW, 'liso', CAF);
    caja(a, b, 1.65, 1.72, -1.5, -1.25, 'liso', 0x5b423a);
    techo(a + 0.02, b - 0.02, -1.25, 1.42, 1.68, 'concreto', 0xa39b90);
    for (let x = a + 1.2; x < b - 0.2; x += 1.2)
      pano('frente', x, x + 0.02, 0, 1.65, -1.46, 'liso', 0x3a2823);
    pano('frente', a, b, 0.82, 0.84, -1.46, 'liso', 0x3a2823);
    for (const [r0, r1] of rejas){
      pano('frente', r0, r1, 0.75, 1.2, -1.47, 'liso', 0x121112);
      for (let x = r0 + 0.12; x < r1; x += 0.24)
        pano('frente', x, x + 0.03, 0.75, 1.2, -1.48, 'metal', 0x3b3738);
    }
  }
  jardinera(0.1, 10.1, [[1.2, 6.0]]);
  jardinera(14.4, W, [[16.0, 19.8], [22.0, 25.5], [28.6, 31.4], [34.5, 38.5]]);

  // ---------- left side ----------
  for (let k = 0; k < 4; k++){
    const y = 4.3 + k * H;
    caja(0, 0.8, y, y + (k === 3 ? 1.4 : 1.3), 4.5, 10, 'concreto', BLA);
    if (k < 3){
      caja(0.15, 0.8, y + 1.3, y + H, 4.6, 9.88, 'liso', GRIS);
      ventana('izq', 4.62, 9.86, y + 1.3, y + H, 0.15, {vidrio: VID, marco: MAR, nx: 5});
      ventana('fondo', 0.2, 0.66, y + 1.3, y + H, 9.88, {vidrio: VID, marco: MAR, grosor: 0.05});
    }
  }
  baranda('izq', 4.55, 9.95, YP, 0.08, {alto: 0.38, color: 0xd2d0cc, cada: 0.22});
  ventana('izq', 5, 9.4, 2.4, 4.2, 0.7, {vidrio: VID, marco: MAR, nx: 6, ny: 5});
  for (let k = 0; k < 4; k++){
    const y0 = k === 0 ? 2.6 : 3.1 + k * H;
    ventana('izq', 11.4, 12.4, y0, y0 + 1.1, 0.7, {vidrio: VOSC, marco: MAR, grosor: 0.1});
    ventana('izq', 14.2, 16.4, y0, y0 + 1.4, 0.7, {vidrio: VID, marco: MAR, nx: 3});
    ventana('izq', 17.8, 20.0, y0, y0 + 1.4, 0.7, {vidrio: VID, marco: MAR, nx: 3});
  }
  ventana('izq', 5.2, 9.2, 13.7, 15.2, 2.0, {vidrio: VID, marco: MAR, nx: 4});

  // ---------- back ----------
  function trasera(a, b, n, p){
    for (let k = 1; k < 4; k++)
      caja(a, b, 1.5 + k * H, 1.75 + k * H, p - 0.1, Math.min(p + 0.05, 21), 'concreto', BLA);
    rejilla(a, b, 1.7, 1.7 + 4 * H, n, 4, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0 + 0.85, y0 + 2.35, p, {vidrio: VID, marco: MAR, nx: 3, saliente: 0.04});
    }, {margenX: 0.5, margenY: 0});
  }
  trasera(0.9, 10.8, 3, 20.95);
  trasera(11.2, 31.1, 6, 15);
  trasera(31.5, 41.1, 3, 20.95);
  ventana('fondo', 14, 19, 13.8, 15.2, 13, {vidrio: VID, marco: MAR, nx: 4});
  ventana('fondo', 23, 28, 13.8, 15.2, 13, {vidrio: VID, marco: MAR, nx: 4});

  // ---------- right side: party wall with slab lines ----------
  for (let k = 0; k < 4; k++)
    pano('der', 1.6, 20.9, 4.3 + k * H, 4.42 + k * H, W - 0.001 + 0.001, 'concreto', PUR2);
}
