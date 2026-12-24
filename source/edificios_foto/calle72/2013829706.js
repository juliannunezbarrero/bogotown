export const medidas = { ancho: 25.8, fondo: 67.1, alto: 29.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc3c8cf, JUNTA = 0x858b94, LAD = 0x9a5f45, LAD2 = 0x8a523b;
  const AZUL = 0x1d2f86, AZUL2 = 0x14205f, OSC = 0x1c2027, VIS = 0x4b4a4a, SPAN = 0x20252e;
  const MARCO = 0x24262b, CONC = 0x8d8b85, REJA = 0xb9bcbe, TECHO = 0x77756f;

  // Panel joints on a wall face
  function juntas(cara, a0, a1, y0, y1, p, da, dy){
    const na = Math.max(1, Math.round((a1 - a0) / da)), ny = Math.max(1, Math.round((y1 - y0) / dy));
    for (let i = 1; i < na; i++){
      const a = a0 + (a1 - a0) * i / na;
      pano(cara, a - 0.015, a + 0.015, y0, y1, p, 'liso', JUNTA);
    }
    for (let j = 1; j < ny; j++){
      const y = y0 + (y1 - y0) * j / ny;
      pano(cara, a0, a1, y - 0.015, y + 0.015, p, 'liso', JUNTA);
    }
  }
  // Metal security grille
  function reja(a0, a1, y0, y1, p, paso, pasoY){
    const n = Math.round((a1 - a0) / paso), m = Math.round((y1 - y0) / pasoY);
    for (let i = 0; i <= n; i++){
      const a = a0 + 0.02 + (a1 - a0 - 0.04) * i / n;
      pano('frente', a - 0.018, a + 0.018, y0, y1, p, 'metal', REJA);
    }
    for (let j = 0; j <= m; j++){
      const y = y0 + 0.02 + (y1 - y0 - 0.04) * j / m;
      pano('frente', a0, a1, y - 0.018, y + 0.018, p - 0.01, 'metal', REJA);
    }
  }

  // ---------- MASSING ----------
  caja(0.5, 20, 0, 5.2, 0.3, 37, 'ladrillo', LAD);
  techo(0.5, 20, 0.3, 37, 5.22, 'concreto', TECHO);
  caja(0.5, 0.75, 5.1, 5.5, 1.4, 37, 'ladrillo', LAD2);
  caja(19.75, 20, 5.1, 5.5, 1.4, 37, 'ladrillo', LAD2);
  caja(0.5, 20, 5.1, 5.5, 36.75, 37, 'ladrillo', LAD2);
  // white panelled front body
  caja(3.3, 17.15, 5, 28.4, 1.5, 8.5, 'liso', BLANCO);
  techo(3.3, 17.15, 1.5, 8.5, 28.42, 'concreto', TECHO);
  // rear brick tower
  caja(3.5, 17.1, 5, 26.8, 8.4, 32, 'ladrillo', LAD);
  techo(3.5, 17.1, 8.5, 32, 26.82, 'concreto', TECHO);
  caja(3.5, 3.75, 26.7, 27.2, 8.5, 32, 'ladrillo', LAD2);
  caja(16.85, 17.1, 26.7, 27.2, 8.5, 32, 'ladrillo', LAD2);
  caja(3.5, 17.1, 26.7, 27.2, 31.75, 32, 'ladrillo', LAD2);
  // roof plant
  caja(8, 13, 26.7, 29.1, 14, 20, 'ladrillo', LAD2);
  techo(8, 13, 14, 20, 29.12, 'concreto', TECHO);
  caja(5.2, 6.8, 26.7, 27.9, 23, 25, 'metal', 0x9a9da0);

  // ---------- FRONT GLASS BAY ----------
  caja(4.8, 17.1, 5.9, 25.7, -0.3, 1.6, 'liso', OSC);
  const V = 1.6, S = 1.4, Y0 = 6.0;
  const pil = 0.62, bw = (12.3 - 3 * pil) / 4;
  for (let b = 0; b < 4; b++){
    const x0 = 4.8 + b * (bw + pil), x1 = x0 + bw;
    for (let f = 0; f < 7; f++){
      const y = Y0 + f * (V + S);
      const tono = (f === 2 || f === 4) ? 0x625649 : (f % 2 ? 0x4b4c50 : VIS);
      ventana('frente', x0, x1, y, y + V, -0.3, {vidrio: tono, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
      // extra mullion of the opening sash
      const xm = (b % 2) ? x0 + bw * 0.25 : x0 + bw * 0.75;
      caja(xm - 0.02, xm + 0.02, y, y + V, -0.35, -0.29, 'metal', MARCO);
      if (f < 6) ventana('frente', x0, x1, y + V, y + V + S, -0.3, {vidrio: SPAN, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
    }
    if (b < 3){
      caja(x1, x1 + pil, 5.9, 25.7, -0.75, -0.25, 'liso', BLANCO);
      for (let k = 1; k < 28; k++){
        const y = 6 + k * 0.7;
        pano('frente', x1, x1 + pil, y - 0.015, y + 0.015, -0.765, 'liso', JUNTA);
      }
    }
  }
  // glazed returns of the bay
  for (let f = 0; f < 7; f++){
    const y = Y0 + f * (V + S);
    ventana('der', -0.28, 1.48, y, y + V, 17.1, {vidrio: VIS, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2});
    ventana('izq', -0.28, 1.48, y, y + V, 4.8, {vidrio: VIS, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2});
    if (f < 6){
      ventana('der', -0.28, 1.48, y + V, y + V + S, 17.1, {vidrio: SPAN, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2});
      ventana('izq', -0.28, 1.48, y + V, y + V + S, 4.8, {vidrio: SPAN, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2});
    }
  }
  // open sashes
  function hoja(x, y, dx){
    cuad([x, y, -0.3], [x + dx, y, -0.85], [x + dx, y + 1.35, -0.85], [x, y + 1.35, -0.3], 'vidrio', 0x353a42);
    caja(x + dx - 0.03, x + dx + 0.03, y, y + 1.35, -0.88, -0.82, 'metal', MARCO);
  }
  const b2 = 4.8 + bw + pil;
  hoja(b2 + 0.65, Y0 + 4 * 3 + 0.12, -0.3);
  hoja(b2 + 0.65, Y0 + 3 + 0.12, -0.3);
  hoja(4.8 + 2 * (bw + pil) + bw - 0.65, Y0 + 3 + 0.12, 0.3);
  cuad([4.8, 9.12, 0.2], [4.4, 9.12, -0.25], [4.4, 10.5, -0.25], [4.8, 10.5, 0.2], 'vidrio', 0x353a42);

  // ---------- CROWN ----------
  caja(4.8, 17.15, 25.6, 27.2, -0.75, 1.6, 'liso', BLANCO);
  techo(4.8, 17.15, -0.75, 1.6, 27.21, 'liso', 0xb0b5bb);
  juntas('frente', 4.8, 17.15, 25.6, 27.2, -0.77, 0.95, 0.8);
  juntas('der', -0.75, 1.5, 25.6, 27.2, 17.17, 1.1, 0.8);
  caja(4.8, 17.15, 27.1, 28.4, 0.1, 1.6, 'liso', BLANCO);
  techo(4.8, 17.15, 0.1, 1.6, 28.42, 'liso', 0xb0b5bb);
  juntas('frente', 4.8, 17.15, 27.2, 28.4, 0.08, 0.95, 0.6);
  baranda('frente', 4.9, 17.05, 28.4, 0.25, {alto: 0.55, color: 0x8b9096, cada: 1.2});
  baranda('der', 0.25, 8.4, 28.4, 17.05, {alto: 0.55, color: 0x8b9096, cada: 1.2});
  baranda('izq', 1.6, 8.4, 28.4, 3.4, {alto: 0.55, color: 0x8b9096, cada: 1.2});

  // white cladding joints
  juntas('frente', 3.3, 4.8, 5.5, 28.4, 1.48, 0.75, 0.7);
  juntas('izq', 1.5, 8.5, 5.5, 28.4, 3.28, 1.2, 0.7);
  juntas('der', 1.5, 8.5, 5.5, 28.4, 17.17, 1.2, 0.7);

  // ---------- LEFT SIDE: tall glazed strips between brick piers ----------
  const tiras = [[9.0, 14.0, 4], [14.7, 18.4, 3], [19.1, 22.5, 3], [23.2, 25.6, 2]];
  for (const [z0, z1, n] of tiras){
    for (let f = 0; f < 7; f++){
      const y = Y0 + f * (V + S);
      ventana('izq', z0, z1, y, y + V, 3.5, {vidrio: 0x434c5c, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: n});
      if (f < 6) ventana('izq', z0, z1, y + V, y + V + S, 3.5, {vidrio: 0x222a38, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: n});
    }
  }
  for (const z of [8.75, 14.35, 18.75, 22.85, 25.85])
    caja(3.3, 3.55, 5.1, 26.8, z - 0.22, z + 0.22, 'ladrillo', LAD);
  caja(3.3, 3.55, 25.7, 26.8, 8.5, 26.07, 'ladrillo', LAD);

  // ---------- RIGHT SIDE: brick with horizontal windows ----------
  for (let f = 0; f < 7; f++){
    const y = Y0 + f * 3 + 0.35;
    ventana('der', 9.6, 17.0, y, y + 1.2, 17.1, {vidrio: 0x2b3038, marco: MARCO, grosor: 0.06, saliente: 0.03, nx: 6});
    ventana('der', 18.6, 21.6, y, y + 1.2, 17.1, {vidrio: 0x2b3038, marco: MARCO, grosor: 0.06, saliente: 0.03, nx: 3});
    ventana('der', 23.6, 24.4, y + 0.4, y + 1.2, 17.1, {vidrio: 0x2b3038, marco: MARCO, saliente: 0.03});
    ventana('der', 26.4, 27.2, y + 0.4, y + 1.2, 17.1, {vidrio: 0x2b3038, marco: MARCO, saliente: 0.03});
    // rear
    for (let k = 0; k < 3; k++)
      ventana('fondo', 4.6 + k * 4.2, 7.6 + k * 4.2, y, y + 1.3, 32, {vidrio: 0x2b3038, marco: MARCO, saliente: 0.04, nx: 3});
  }
  caja(17.05, 17.25, 5.1, 26.8, 31.6, 31.8, 'metal', 0x3b3d40);

  // ---------- PODIUM ----------
  caja(4.6, 7.1, 0, 4.2, -0.15, 0.4, 'ladrillo', LAD);
  caja(15.2, 17.1, 0, 4.2, -0.15, 0.4, 'ladrillo', LAD);
  caja(4.6, 17.3, 4.15, 6.0, -0.95, 1.55, 'liso', BLANCO);
  techo(4.6, 17.3, -0.95, 1.5, 6.01, 'liso', 0xaeb3b9);
  juntas('frente', 4.6, 17.3, 4.15, 6.0, -0.97, 1.25, 0.62);
  juntas('der', -0.95, 1.5, 4.15, 6.0, 17.32, 1.2, 0.62);
  juntas('izq', -0.95, 0, 4.15, 6.0, 4.58, 1, 0.62);
  // Fiduprevisora sign, orange to purple gradient
  caja(5.3, 15.95, 4.62, 5.98, -1.08, -0.9, 'metal', 0x8c8f94);
  const grad = [0xcf7750, 0xd98757, 0xd9804f, 0xc96a4a, 0xb4554a, 0x9c444a];
  for (let i = 0; i < 6; i++)
    pano('frente', 5.35 + i * 0.85, 5.35 + (i + 1) * 0.85, 4.67, 5.93, -1.1, 'liso', grad[i]);
  aviso('frente', 10.45, 15.9, 4.67, 5.93, -1.1, '{fiduprevisora)', {fondo: 0x74254a, tinta: 0xf3e6e4});
  // downlights under the band
  for (const x of [8.4, 11.8, 15.4]) caja(x - 0.14, x + 0.14, 4.02, 4.18, -0.9, -0.65, 'metal', 0x222222);

  // Porvenir shopfront
  ventana('frente', 7.1, 9.3, 3.2, 4.15, 0.3, {vidrio: 0x22282c, marco: MARCO, nx: 2});
  ventana('frente', 9.3, 15.2, 3.2, 4.15, 0.3, {vidrio: 0x2a3236, marco: MARCO, nx: 3});
  caja(7.1, 15.2, 2.2, 3.2, -0.25, 0.35, 'liso', 0x1d3a33);
  aviso('frente', 7.15, 11.0, 2.25, 3.17, -0.27, 'porvenir', {fondo: 0x1d3a33, tinta: 0xe9ece6});
  aviso('frente', 11.0, 13.3, 2.4, 3.0, -0.27, 'Pensiones y Cesantías', {fondo: 0x1d3a33, tinta: 0xc9d2cb});
  pano('frente', 13.4, 15.2, 2.2, 2.42, -0.27, 'liso', 0xc65a3a);
  // sun logo
  const cx = 14.35, cy = 2.42;
  for (let k = 0; k < 9; k++){
    const a = Math.PI * k / 9, b = Math.PI * (k + 1) / 9, m = (a + b) / 2;
    cuad([cx, cy, -0.29], [cx + 0.45 * Math.cos(a), cy + 0.45 * Math.sin(a), -0.29],
      [cx + 0.7 * Math.cos(m), cy + 0.7 * Math.sin(m), -0.29],
      [cx + 0.45 * Math.cos(b), cy + 0.45 * Math.sin(b), -0.29], 'liso', 0xe08a3c);
  }
  // shutter, pillars, entrance and right-hand window
  ventana('frente', 7.1, 9.55, 0.1, 2.2, 0.3, {vidrio: 0x596063, marco: 0x777b7d, nx: 2});
  reja(7.15, 9.5, 0.1, 2.2, 0.12, 0.17, 0.26);
  caja(7.1, 9.55, 0, 0.12, 0, 0.35, 'concreto', CONC);
  caja(9.55, 10.0, 0, 2.2, -0.2, 0.35, 'concreto', CONC);
  caja(12.6, 13.2, 0, 2.2, -0.2, 0.35, 'concreto', CONC);
  ventana('frente', 10.0, 12.6, 0.1, 2.2, 0.3, {vidrio: 0x1f2428, marco: 0x2b2d2f, nx: 3});
  reja(10.0, 10.7, 0.1, 2.2, 0.1, 0.14, 0.3);
  reja(11.8, 12.6, 0.1, 2.2, 0.1, 0.14, 0.3);
  pano('frente', 11.1, 11.4, 1.2, 1.55, 0.2, 'liso', 0xe6e6e2);
  caja(10.0, 12.6, 0, 0.12, -0.2, 0.35, 'concreto', CONC);
  inclinado(10.9, 12.3, 0.01, -1.2, 0.12, -0.18, 'concreto', 0xa09d94);
  caja(13.2, 15.2, 0, 0.5, -0.1, 0.35, 'ladrillo', LAD);
  ventana('frente', 13.2, 15.2, 0.5, 2.2, 0.3, {vidrio: 0x41494c, marco: MARCO, nx: 2});
  reja(13.2, 15.2, 0.5, 2.2, 0.12, 0.16, 0.24);
  pano('frente', 13.4, 13.85, 1.1, 1.7, 0.1, 'liso', 0xd5dad9);

  // ---------- LEFT BLUE WING: O.CULTO COFFEE ----------
  caja(0.5, 4.6, 4.2, 5.5, -0.15, 1.5, 'liso', AZUL);
  techo(0.5, 4.6, -0.15, 1.5, 5.51, 'liso', AZUL2);
  caja(0.5, 0.88, 0, 4.25, -0.15, 0.6, 'liso', AZUL);
  for (const x of [1.55, 2.6, 3.6]) pano('frente', x - 0.015, x + 0.015, 4.2, 5.5, -0.17, 'liso', AZUL2);
  pano('frente', 0.5, 4.6, 4.83, 4.86, -0.17, 'liso', AZUL2);
  for (const y of [1, 2, 3, 4]) pano('frente', 0.5, 0.88, y, y + 0.03, -0.17, 'liso', AZUL2);
  caja(0.88, 1.2, 0, 4.2, 0, 0.35, 'ladrillo', LAD);
  ventana('frente', 1.2, 4.6, 2.95, 4.15, 0.3, {vidrio: 0x5d564a, marco: MARCO, nx: 2});
  caja(1.1, 4.6, 2.22, 2.95, -0.25, 0.35, 'liso', AZUL);
  aviso('frente', 1.5, 4.2, 2.52, 2.92, -0.27, 'O·CULTO', {fondo: AZUL, tinta: 0xc99a6c});
  aviso('frente', 2.2, 3.5, 2.25, 2.5, -0.27, 'COFFEE', {fondo: AZUL, tinta: 0xc99a6c});
  caja(1.2, 3.1, 0, 0.5, 0, 0.35, 'ladrillo', LAD);
  ventana('frente', 1.2, 3.1, 0.5, 2.22, 0.3, {vidrio: 0x30363a, marco: MARCO, nx: 2});
  aviso('frente', 1.6, 2.7, 1.25, 1.6, 0.2, 'O·CULTO', {fondo: 0x30363a, tinta: 0xe4e4e0});
  caja(1.3, 2.05, 0.48, 0.75, 0.02, 0.24, 'concreto', 0xb3b5b2);
  caja(2.2, 3.0, 0.48, 0.75, 0.02, 0.24, 'concreto', 0xb3b5b2);
  caja(3.1, 3.25, 0, 2.22, 0, 0.35, 'metal', 0x2a2c2f);
  ventana('frente', 3.25, 4.6, 0.05, 2.22, 0.3, {vidrio: 0x4d4840, marco: MARCO, nx: 2});

  // ---------- RIGHT BLUE WING: PASAJE COMERCIAL ----------
  caja(17.1, 20, 4.2, 5.5, -0.15, 1.5, 'liso', AZUL);
  techo(17.1, 20, -0.15, 1.5, 5.51, 'liso', AZUL2);
  caja(19.5, 20, 0, 4.25, -0.15, 0.6, 'liso', AZUL);
  for (const x of [18.1, 19.1]) pano('frente', x - 0.015, x + 0.015, 4.2, 5.5, -0.17, 'liso', AZUL2);
  pano('frente', 17.3, 20, 4.83, 4.86, -0.17, 'liso', AZUL2);
  for (const y of [0.9, 1.8, 2.7, 3.6]) pano('frente', 19.5, 20, y, y + 0.03, -0.17, 'liso', AZUL2);
  caja(17.1, 17.4, 0, 4.2, 0, 0.35, 'ladrillo', LAD);
  caja(19.3, 19.5, 0, 4.2, 0, 0.35, 'ladrillo', LAD);
  ventana('frente', 17.4, 19.3, 3.1, 4.15, 0.3, {vidrio: 0x5a605f, marco: MARCO, nx: 3, ny: 3});
  caja(17.3, 19.4, 2.4, 3.1, -0.12, 0.35, 'concreto', 0xa7a49a);
  aviso('frente', 17.8, 18.9, 2.76, 3.05, -0.14, '10-03', {fondo: 0xa7a49a, tinta: 0x222222});
  aviso('frente', 17.4, 19.3, 2.44, 2.75, -0.14, 'Pasaje Comercial', {fondo: 0xa7a49a, tinta: 0x222222});
  ventana('frente', 17.4, 19.3, 0.3, 2.4, 0.3, {vidrio: 0x34383a, marco: MARCO, nx: 2});
  caja(17.2, 19.5, 0, 0.3, -0.2, 0.35, 'ladrillo', LAD2);
  caja(17.2, 19.6, 0, 0.2, -0.55, -0.18, 'ladrillo', LAD2);
  caja(17.2, 19.7, 0, 0.1, -0.9, -0.53, 'ladrillo', LAD2);

  // ---------- REAR LOW-RISE BLOCK ----------
  const HB = 12.6;
  caja(16.6, 19.9, 0, HB, 36.9, 41.6, 'ladrillo', LAD);
  caja(19.8, 25.7, 0, HB, 37.8, 41.6, 'ladrillo', LAD);
  caja(10.8, 25.7, 0, HB, 41.5, 66.7, 'ladrillo', LAD);
  techo(16.6, 19.9, 36.9, 41.6, HB + 0.02, 'concreto', TECHO);
  techo(19.9, 25.7, 37.8, 41.6, HB + 0.02, 'concreto', TECHO);
  techo(10.8, 25.7, 41.6, 66.7, HB + 0.02, 'concreto', TECHO);
  caja(25.45, 25.7, HB - 0.1, HB + 0.5, 37.8, 66.7, 'ladrillo', LAD2);
  caja(10.8, 11.05, HB - 0.1, HB + 0.5, 41.5, 66.7, 'ladrillo', LAD2);
  caja(10.8, 25.7, HB - 0.1, HB + 0.5, 66.45, 66.7, 'ladrillo', LAD2);
  caja(19.9, 25.7, HB - 0.1, HB + 0.5, 37.8, 38.05, 'ladrillo', LAD2);
  for (let f = 0; f < 4; f++){
    const y = 0.8 + f * 3.05;
    ventana('frente', 20.4, 22.7, y, y + 2.3, 37.8, {vidrio: 0x2e3a42, marco: MARCO, nx: 2, ny: 2});
    ventana('frente', 23.1, 25.4, y, y + 2.3, 37.8, {vidrio: 0x2e3a42, marco: MARCO, nx: 2, ny: 2});
    for (let k = 0; k < 6; k++)
      ventana('der', 39 + k * 4.6, 42.2 + k * 4.6, y + 0.3, y + 1.8, 25.7, {vidrio: 0x2e3a42, marco: MARCO, nx: 3});
    for (let k = 0; k < 5; k++)
      ventana('izq', 43 + k * 4.7, 46.2 + k * 4.7, y + 0.3, y + 1.8, 10.8, {vidrio: 0x2e3a42, marco: MARCO, nx: 3});
    for (let k = 0; k < 3; k++)
      ventana('fondo', 12 + k * 4.7, 15.2 + k * 4.7, y + 0.3, y + 1.8, 66.7, {vidrio: 0x2e3a42, marco: MARCO, nx: 3});
  }
}
