export const medidas = { ancho: 13.0, fondo: 34.9, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa89c84, CON2 = 0xb8b0a0, BEIGE = 0xb3a78f;
  const OSC = 0x24262a, MAR = 0x3a3431, VID = 0x39434c, VID2 = 0x2c343b;
  const Z0 = 0.35, ZB = 2.75, XL = 0.1, XR = 12.9, XA = 2.05, XB = 10.9;
  const Y0 = 4.3, H = 3.2, N = 5, YT = Y0 + H * N; // 20.3

  // ---------- volumes ----------
  caja(XL, XR, 0, YT, ZB, 31.4, 'concreto', CON);             // main body
  caja(2.85, 11.4, 0, YT, 31.4, 34.6, 'concreto', CON);       // rear body
  caja(XA, XB, 0, 0.9, Z0, ZB, 'concreto', BEIGE);            // entrance plinth
  caja(XA, XB, Y0, YT, Z0, ZB, 'liso', OSC);                  // projecting glass volume
  caja(XA, XB, 3.6, Y0, Z0 - 0.1, ZB, 'concreto', CON);       // concrete band under the glass
  cuad([XA, 3.6, Z0 - 0.1], [XB, 3.6, Z0 - 0.1], [XB, 3.6, ZB], [XA, 3.6, ZB], 'concreto', 0x8a8172);

  // ---------- curtain wall ----------
  // one storey: narrow strip at the slab, tall pane above
  function cortina(cara, a0, a1, p, n, desde) {
    const w = (a1 - a0) / n;
    for (let f = desde; f < N; f++) {
      const y = Y0 + f * H;
      for (let i = 0; i < n; i++) {
        const a = a0 + i * w;
        ventana(cara, a, a + w, y, y + 0.38, p, {vidrio: VID2, marco: MAR, grosor: 0.04, saliente: 0.05});
        ventana(cara, a, a + w, y + 0.38, y + H, p, {vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.06});
      }
    }
  }
  cortina('frente', XA, XB, Z0, 4, 0);
  cortina('der', Z0, ZB, XB, 2, 0);
  cortina('izq', Z0, ZB, XA, 2, 0);

  // recessed corners, dark backing and glass
  pano('frente', XB, XR - 0.12, Y0, YT, ZB - 0.02, 'liso', OSC);
  pano('frente', XL + 0.12, XA, Y0, YT, ZB - 0.02, 'liso', OSC);
  cortina('frente', XB, XR - 0.12, ZB - 0.03, 2, 0);
  cortina('frente', XL + 0.12, XA, ZB - 0.03, 1, 0);

  // on the upper storeys the glass turns the right corner
  cortina('der', ZB, ZB + 1.6, XR, 1, 2);

  // corner posts
  caja(XB - 0.1, XB + 0.05, Y0, YT, Z0 - 0.05, Z0 + 0.1, 'metal', MAR);
  caja(XA - 0.05, XA + 0.1, Y0, YT, Z0 - 0.05, Z0 + 0.1, 'metal', MAR);

  // tilted-open awning panes near the top
  const w4 = (XB - XA) / 4;
  for (const [i, f] of [[0, 4], [1, 4], [2, 4], [1, 3]]) {
    const a = XA + i * w4 + 0.75, y = Y0 + f * H + 0.45;
    cuad([a, y + 0.55, Z0 - 0.06], [a + 1.3, y + 0.55, Z0 - 0.06],
         [a + 1.3, y, Z0 - 0.28], [a, y, Z0 - 0.28], 'vidrio', VID);
    caja(a, a + 1.3, y - 0.04, y + 0.03, Z0 - 0.3, Z0, 'metal', MAR);
  }

  // ---------- ground floor ----------
  for (const x of [XA + 0.05, 4.9, 7.7, XB - 0.5]) {
    caja(x, x + 0.45, 0.9, 3.6, Z0 + 0.1, Z0 + 0.6, 'concreto', CON);
  }
  pano('frente', XA, XB, 0.9, 3.6, ZB - 0.02, 'liso', OSC);
  for (let i = 0; i < 4; i++) {
    const a = XA + i * w4;
    if (i === 1) {
      ventana('frente', a + 0.1, a + w4 - 0.1, 0.9, 3.2, ZB - 0.03, {vidrio: VID2, marco: MAR, nx: 2, ny: 1});
    } else {
      ventana('frente', a + 0.1, a + w4 - 0.1, 1.0, 3.2, ZB - 0.03, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
  }
  caja(XA, XB, 3.25, 3.6, ZB - 0.15, ZB, 'metal', 0x2b2927);
  // entrance opening in the railing at the second bay
  baranda('frente', XA, XA + w4, 0.9, Z0 + 0.05, {alto: 0.9, color: 0x33302d, cada: 0.25});
  baranda('frente', XA + 2 * w4, XB, 0.9, Z0 + 0.05, {alto: 0.9, color: 0x33302d, cada: 0.25});
  // steps up to the door
  for (let s = 0; s < 3; s++) {
    caja(XA + w4, XA + 2 * w4, 0, 0.7 - s * 0.22, Z0 - 0.3 * (s + 1), Z0 - 0.3 * s, 'ladrillo', 0x96604a);
  }
  // service door and window in the recessed corners
  ventana('frente', XB + 0.4, XR - 0.4, 0.1, 2.5, ZB, {vidrio: VID2, marco: MAR, nx: 2});
  ventana('frente', XL + 0.4, XA - 0.3, 1.1, 3.0, ZB, {vidrio: VID2, marco: MAR});

  // ---------- right side: rough concrete, few openings ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + f * H;
    for (const z of [12.5, 15.5, 23, 26]) {
      ventana('der', z, z + 1.8, y + 0.9, y + 2.6, XR, {vidrio: VID2, marco: MAR, nx: 2});
    }
    // left side, light-well windows
    for (const z of [13, 22]) {
      ventana('izq', z, z + 1.8, y + 0.9, y + 2.6, XL, {vidrio: VID2, marco: MAR, nx: 2});
    }
    // back
    for (let i = 0; i < 4; i++) {
      const a = 3.2 + i * 2.0;
      ventana('fondo', a, a + 1.7, y + 0.8, y + 2.7, 34.6, {vidrio: VID, marco: MAR, nx: 2});
    }
  }
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 3.6 + i * 2.6, 5.4 + i * 2.6, 1.0, 3.0, 34.6, {vidrio: VID2, marco: MAR, nx: 2});
  }

  // ---------- concrete crown and roof ----------
  techo(XL, XR, ZB, 31.4, YT + 0.03, 'concreto', 0x85817a);
  techo(2.85, 11.4, 31.4, 34.6, YT + 0.03, 'concreto', 0x85817a);
  techo(XA, XB, Z0, ZB, YT + 0.03, 'concreto', 0x85817a);

  const P = YT + 1.0, Q = YT + 1.45;
  // front parapet, with a sloped upper face
  caja(XA - 0.05, XB + 0.05, YT, YT + 0.6, Z0 - 0.12, Z0 + 0.45, 'concreto', CON2);
  caja(XA - 0.05, XB + 0.05, YT + 0.6, P, Z0 + 0.12, Z0 + 0.45, 'concreto', CON2);
  inclinado(XA - 0.05, XB + 0.05, YT + 0.6, Z0 - 0.12, P, Z0 + 0.12, 'concreto', CON2);
  // returns of the projecting volume
  caja(XB - 0.3, XB + 0.05, YT, P, Z0 + 0.45, ZB, 'concreto', CON2);
  caja(XA - 0.05, XA + 0.3, YT, P, Z0 + 0.45, ZB, 'concreto', CON2);
  // taller parapet over the recessed corners
  caja(XB - 0.3, XR, YT, Q, ZB - 0.15, ZB + 0.35, 'concreto', CON2);
  caja(XL, XA + 0.3, YT, P, ZB - 0.1, ZB + 0.3, 'concreto', CON2);
  // side and rear parapets
  caja(XR - 0.3, XR, YT, Q, ZB + 0.35, 8, 'concreto', CON2);
  caja(XR - 0.3, XR, YT, P, 8, 31.4, 'concreto', CON);
  caja(XL, XL + 0.3, YT, P, ZB + 0.3, 31.4, 'concreto', CON);
  caja(XL, 2.85, YT, P, 31.1, 31.4, 'concreto', CON);
  caja(11.4, XR, YT, P, 31.1, 31.4, 'concreto', CON);
  caja(2.85, 3.15, YT, P, 31.1, 34.6, 'concreto', CON);
  caja(11.1, 11.4, YT, P, 31.1, 34.6, 'concreto', CON);
  caja(2.85, 11.4, YT, P, 34.3, 34.6, 'concreto', CON);

  // lift and stair core, set back from the street
  caja(4.5, 9.0, YT, 23.4, 15, 20.5, 'concreto', CON);
  caja(4.35, 9.15, 23.4, 23.6, 14.85, 20.65, 'concreto', CON2);
  ventana('frente', 5.0, 5.95, YT + 0.05, YT + 2.2, 15, {vidrio: VID2, marco: MAR});
  // roof equipment and skylight
  caja(3.0, 4.6, YT, YT + 1.1, 24, 25.6, 'metal', 0x9a9d9e);
  caja(5.4, 7.0, YT, YT + 1.1, 24, 25.6, 'metal', 0x9a9d9e);
  caja(4.5, 8.5, YT, YT + 0.4, 8.5, 11.5, 'concreto', CON2);
  techo(4.7, 8.3, 8.7, 11.3, YT + 0.43, 'vidrio', 0x6f8088);
}
