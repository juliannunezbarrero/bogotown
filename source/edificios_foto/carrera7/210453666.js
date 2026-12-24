export const medidas = { ancho: 21.0, fondo: 37.3, alto: 36.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b8e90, BANDA = 0x85888a, MURO = 0x94979a, ESTUCO = 0x9da1a8, CLARO = 0xa9adb2;
  const REJA = 0x5b6067, OSCURO = 0x1b1d20, NEGRO = 0x222325, LADRILLO = 0x9a5238;
  const VID = 0xb4c1c8, VID2 = 0x7f8f99, MARCO = 0x4a4e52;
  const X1 = 20.9;

  // ---------- Garage podium ----------
  caja(0, X1, 0, 5.0, 0.7, 29.7, 'concreto', MURO);
  caja(0, 18.0, 0, 5.0, 29.7, 35.0, 'concreto', MURO);
  techo(0.05, X1 - 0.05, 0.75, 29.6, 5.02, 'concreto', 0x85857f);

  // Fascia: rough lower band, horizontal shadow slot, upper band and coping
  caja(0, X1, 3.0, 3.12, -0.06, 0.7, 'liso', CLARO);
  caja(0, X1, 3.12, 4.02, 0, 0.7, 'concreto', ESTUCO);
  caja(0, X1, 4.02, 4.2, 0.04, 0.7, 'liso', CLARO);
  caja(0, X1, 4.2, 4.42, 0.4, 0.7, 'liso', OSCURO);
  caja(0, X1, 4.42, 4.92, 0, 0.7, 'concreto', ESTUCO);
  caja(0, X1, 4.92, 5.06, -0.12, 0.7, 'liso', CLARO);
  const tacos = [[0, 0.3], [3.5, 3.75], [8.2, 8.45], [18.3, 19.1], [19.4, 20.0], [20.3, X1]];
  for (const [a, b] of tacos) caja(a, b, 4.2, 4.42, 0.02, 0.4, 'concreto', ESTUCO);

  // Building name and address
  aviso('frente', 3.9, 5.3, 3.4, 3.72, -0.02, 'HUITACA', {fondo: ESTUCO, tinta: 0x17181a});
  aviso('frente', 5.6, 7.9, 3.42, 3.7, -0.02, 'CRA. 7 No. 89-50', {fondo: ESTUCO, tinta: 0x17181a});

  // Piers
  const pilares = [[0, 0.4], [6.9, 7.3], [13.3, 13.7], [20.2, X1]];
  for (const [a, b] of pilares) caja(a, b, 0, 3.0, 0.12, 0.7, 'concreto', CLARO);
  aviso('frente', 6.94, 7.26, 2.1, 2.45, 0.1, '89-50', {fondo: CLARO, tinta: 0x17181a});
  caja(7.02, 7.2, 1.45, 1.75, 0.08, 0.12, 'metal', 0xb5b8ba);

  // Louvred metal gates
  const hoja = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, 0.66, 'liso', OSCURO);
    caja(a, a + 0.08, y0, y1, 0.52, 0.7, 'metal', REJA);
    caja(b - 0.08, b, y0, y1, 0.52, 0.7, 'metal', REJA);
    caja(a, b, y0, y0 + 0.1, 0.54, 0.7, 'metal', REJA);
    caja(a, b, y1 - 0.08, y1, 0.54, 0.7, 'metal', REJA);
    const n = Math.max(1, Math.round((y1 - y0) / 0.48));
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h;
      if (i > 0) caja(a + 0.08, b - 0.08, y - 0.02, y + 0.08, 0.57, 0.7, 'metal', REJA);
      for (let k = 1; k <= 4; k++) {
        const yy = y + 0.08 + k * (h - 0.1) / 5;
        pano('frente', a + 0.08, b - 0.08, yy - 0.022, yy + 0.022, 0.62, 'metal', REJA);
      }
    }
  };
  for (let i = 0; i < 3; i++) {
    const w = 6.5 / 3;
    hoja(0.4 + i * w, 0.4 + (i + 1) * w, 0.05, 2.98);
    hoja(13.7 + i * w, 13.7 + (i + 1) * w, 0.05, 2.98);
  }
  // Central bay with pedestrian door
  hoja(7.3, 8.5, 0.05, 2.2);
  hoja(7.3, 8.5, 2.2, 2.98);
  caja(8.24, 8.36, 1.0, 1.2, 0.47, 0.54, 'metal', 0xa8abad);
  hoja(8.5, 10.9, 0.05, 2.98);
  hoja(10.9, 13.3, 0.05, 2.98);

  // ---------- Terrace fence ----------
  caja(0.1, 20.8, 5.06, 5.2, 0.2, 0.3, 'metal', NEGRO);
  caja(0.1, 20.8, 6.72, 6.8, 0.2, 0.3, 'metal', NEGRO);
  const nb = 118;
  for (let i = 0; i <= nb; i++) {
    const x = 0.12 + i * (20.62 / nb);
    caja(x, x + 0.035, 5.05, 7.05, 0.225, 0.26, 'metal', NEGRO);
    cuad([x, 7.03, 0.24], [x + 0.035, 7.03, 0.24], [x + 0.035, 7.42, 0.0], [x, 7.42, 0.0], 'metal', NEGRO);
  }
  for (let i = 0; i <= 7; i++) {
    const x = 0.1 + i * 2.94;
    caja(x, x + 0.07, 5.0, 6.8, 0.26, 0.34, 'metal', NEGRO);
  }
  // Glazed screen behind the left part of the fence
  for (let i = 0; i < 5; i++)
    ventana('frente', 0.2 + i * 2.1, 0.2 + (i + 1) * 2.1, 5.02, 6.65, 0.46, {vidrio: 0x9aa5a8, marco: 0x555a5c, grosor: 0.05});
  caja(0.2, 10.7, 5.0, 6.65, 0.47, 0.53, 'liso', 0x8d9698);

  // Right return: brick garden wall and railing; left return wall
  caja(20.6, X1, 5.0, 5.9, 1.2, 3.8, 'ladrillo', LADRILLO);
  caja(20.6, X1, 5.0, 6.7, 3.8, 6.4, 'ladrillo', LADRILLO);
  caja(20.6, X1, 5.0, 7.5, 6.4, 12.0, 'ladrillo', LADRILLO);
  caja(20.72, 20.78, 6.72, 6.8, 0.25, 6.45, 'metal', NEGRO);
  for (let i = 0; i < 24; i++) {
    const z = 0.4 + i * 0.25;
    caja(20.73, 20.765, 5.0, 7.2, z, z + 0.035, 'metal', NEGRO);
  }
  caja(0, 0.2, 5.0, 6.8, 0.55, 12.0, 'ladrillo', LADRILLO);

  // ---------- Tower ----------
  const N = 10, H = 2.8, B = 5.0, R = B + N * H; // roof slab 33.0
  const RT = R + 0.85, RB = 30.2;
  caja(0.9, 20.2, B, R, 9.0, 24.0, 'concreto', GRIS);
  caja(1.8, 19.2, B, R, 24.0, 29.0, 'concreto', GRIS);
  caja(3.2, 17.6, B, RB, 29.0, 33.6, 'concreto', GRIS);
  caja(6.2, 15.4, B, R, 8.0, 9.0, 'concreto', GRIS);

  for (let i = 0; i < N; i++) {
    const yb = B + H * (i + 1) - 0.3, yt = yb + 1.15;
    const g0 = i === 0 ? B + 0.05 : B + H * i + 0.85;

    // Deep projecting central parapets
    caja(5.8, 15.8, yb, yt, 7.0, 8.05, 'concreto', BANDA);
    caja(5.8, 6.2, yb, yt, 8.05, 9.0, 'concreto', BANDA);
    caja(15.4, 15.8, yb, yt, 8.05, 9.0, 'concreto', BANDA);
    caja(5.76, 15.84, yt - 0.08, yt, 6.95, 7.12, 'liso', 0x55585b);
    // Wing bands, wrapping the corners
    caja(0.6, 5.8, yb, yt, 8.7, 9.05, 'concreto', BANDA);
    caja(15.8, 20.5, yb, yt, 8.7, 9.05, 'concreto', BANDA);
    caja(0.6, 0.95, yb, yt, 9.05, 12.4, 'concreto', BANDA);
    caja(20.15, 20.5, yb, yt, 9.05, 12.4, 'concreto', BANDA);
    caja(0.57, 5.8, yt - 0.07, yt, 8.66, 8.8, 'liso', 0x55585b);
    caja(15.8, 20.53, yt - 0.07, yt, 8.66, 8.8, 'liso', 0x55585b);

    // Front ribbon glazing
    ventana('frente', 6.25, 10.8, g0, yb, 8.0, {vidrio: i % 3 === 1 ? VID2 : VID, marco: MARCO, nx: 2, grosor: 0.06});
    ventana('frente', 10.8, 15.35, g0, yb, 8.0, {vidrio: VID, marco: MARCO, nx: 2, grosor: 0.06});
    ventana('izq', 8.05, 8.95, g0, yb, 6.2, {vidrio: VID2, marco: MARCO, grosor: 0.05});
    ventana('der', 8.05, 8.95, g0, yb, 15.4, {vidrio: VID2, marco: MARCO, grosor: 0.05});
    ventana('frente', 0.95, 6.1, g0, yb, 9.0, {vidrio: VID, marco: MARCO, nx: 2, grosor: 0.06});
    ventana('frente', 15.5, 20.15, g0, yb, 9.0, {vidrio: VID, marco: MARCO, nx: 2, grosor: 0.06});
    // Corner glazing on both sides
    ventana('izq', 9.05, 12.3, g0, yb, 0.9, {vidrio: VID2, marco: MARCO, nx: 2, grosor: 0.06});
    ventana('der', 9.05, 12.3, g0, yb, 20.2, {vidrio: VID2, marco: MARCO, nx: 2, grosor: 0.06});

    // Small side windows
    const w0 = B + H * i + 0.95, w1 = w0 + 1.3;
    for (const [a, b] of [[14.2, 15.2], [17.4, 18.9], [21.2, 22.2]]) {
      ventana('izq', a, b, w0, w1, 0.9, {vidrio: VID2, marco: MARCO});
      ventana('der', a, b, w0, w1, 20.2, {vidrio: VID2, marco: MARCO});
    }
    ventana('izq', 25.6, 27.4, w0, w1, 1.8, {vidrio: VID2, marco: MARCO, nx: 2});
    ventana('der', 25.6, 27.4, w0, w1, 19.2, {vidrio: VID2, marco: MARCO, nx: 2});
    // Floor joints on the blank side walls
    pano('izq', 12.4, 24.0, yb + 0.25, yb + 0.31, 0.885, 'liso', 0x6d7072);
    pano('der', 12.4, 24.0, yb + 0.25, yb + 0.31, 20.215, 'liso', 0x6d7072);

    // Rear facade
    if (i < N - 1) {
      rejilla(3.6, 17.2, w0 - 0.1, w1 + 0.1, 4, 1, (a0, a1, y0, y1) => {
        ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 33.6, {vidrio: VID2, marco: MARCO, nx: 2});
      });
      caja(3.1, 17.7, yb + 0.15, yb + 0.6, 33.55, 33.8, 'concreto', BANDA);
    } else {
      ventana('fondo', 5.0, 9.5, w0, w1, 29.0, {vidrio: VID2, marco: MARCO, nx: 3});
      ventana('fondo', 11.3, 15.8, w0, w1, 29.0, {vidrio: VID2, marco: MARCO, nx: 3});
    }
  }

  // ---------- Roof ----------
  const PISO = 0x77797a;
  techo(0.95, 20.15, 9.05, 23.95, R + 0.02, 'concreto', PISO);
  techo(6.2, 15.4, 8.05, 9.05, R + 0.02, 'concreto', PISO);
  techo(1.85, 19.15, 23.95, 28.95, R + 0.02, 'concreto', PISO);
  techo(3.25, 17.55, 29.0, 33.55, RB + 0.02, 'concreto', PISO);
  // Parapets
  caja(0.9, 1.15, R, RT, 12.4, 24.0, 'concreto', BANDA);
  caja(19.95, 20.2, R, RT, 12.4, 24.0, 'concreto', BANDA);
  caja(0.9, 2.05, R, RT, 23.75, 24.0, 'concreto', BANDA);
  caja(18.95, 20.2, R, RT, 23.75, 24.0, 'concreto', BANDA);
  caja(1.8, 2.05, R, RT, 24.0, 29.0, 'concreto', BANDA);
  caja(18.95, 19.2, R, RT, 24.0, 29.0, 'concreto', BANDA);
  caja(2.05, 18.95, R, RT, 28.75, 29.0, 'concreto', BANDA);
  caja(3.2, 3.45, RB, RB + 0.9, 29.0, 33.6, 'concreto', BANDA);
  caja(17.35, 17.6, RB, RB + 0.9, 29.0, 33.6, 'concreto', BANDA);
  caja(3.45, 17.35, RB, RB + 0.9, 33.35, 33.6, 'concreto', BANDA);
  // Lift and machine room
  caja(7.8, 13.4, R, 36.4, 16.0, 22.0, 'concreto', GRIS);
  caja(7.6, 13.6, 36.4, 36.6, 15.8, 22.2, 'liso', 0x6d7072);
  ventana('frente', 8.4, 10.0, 34.3, 35.4, 16.0, {vidrio: VID2, marco: MARCO, nx: 2});
  pano('fondo', 11.4, 12.4, R + 0.02, 35.1, 22.02, 'metal', REJA);
  caja(3.6, 5.4, R, 34.3, 18.0, 20.0, 'metal', 0x8f9496);
  caja(15.6, 17.0, R, 34.1, 19.0, 20.6, 'metal', 0x8f9496);
}
