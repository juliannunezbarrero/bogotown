export const medidas = { ancho: 22.5, fondo: 33, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x96553f, LAD2 = 0x7f4534, CREMA = 0xd6cfb0, FASCIA = 0xc3bda3;
  const MARCO = 0x25211f, NEGRO = 0x14110f, GRIS = 0x85827b;
  const CORT = [0xc6cbca, 0xb4bbbb, 0xd2d4d0, 0xa3abad, 0xbfc5c6];
  const OSC = 0x59636a;
  const Y0 = 2.2, H = 2.6, YT = 14.6;
  const F = i => Y0 + H * i;
  const vid = (i, j) => ((i * 3 + j * 5) % 7 === 4 ? OSC : CORT[(i * 2 + j) % 5]);

  // ---------- Semi-basement plinth ----------
  caja(0, 22.35, 0, Y0, 0, 20, 'ladrillo', LAD);
  caja(6, 22.35, 0, Y0, 20, 32.9, 'ladrillo', LAD);
  caja(14.6, 22.42, Y0 - 0.1, Y0 + 0.06, -0.06, 0.5, 'ladrillo', LAD2);
  caja(21.3, 22.42, Y0 - 0.1, Y0 + 0.06, 0.5, 32.9, 'ladrillo', LAD2);
  caja(0.7, 22.38, 0, 0.18, -0.04, 0.2, 'concreto', 0x6d625a);
  // barred ventilation slots
  const slots = [[0.8, 2.9], [3.8, 6.1], [6.9, 9.25], [10.3, 12.75], [13.8, 16.3], [17.4, 19.9]];
  for (const [a, b] of slots) {
    pano('frente', a, b, 0.88, 1.36, -0.012, 'liso', NEGRO);
    caja(a - 0.05, b + 0.05, 0.78, 0.88, -0.06, 0.02, 'ladrillo', LAD2);
    const n = 13;
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      caja(x - 0.015, x + 0.015, 0.88, 1.36, -0.04, 0.01, 'metal', 0x3a3532);
    }
  }
  for (let k = 0; k < 7; k++) {
    const a = 1.5 + k * 4.4;
    if (k !== 2) pano('der', a, a + 2.3, 0.9, 1.36, 22.362, 'liso', NEGRO);
  }

  // ---------- Main massing ----------
  caja(0, 20.8, Y0, YT, 1.9, 20, 'ladrillo', LAD);
  caja(6, 20.8, Y0, YT, 20, 32.9, 'ladrillo', LAD);
  caja(0.7, 6.4, Y0, YT, 0, 1.9, 'ladrillo', LAD);        // left block
  caja(14.6, 20.4, Y0, YT, 0, 1.9, 'ladrillo', LAD);      // right block
  caja(0, 0.7, 0, 15.75, -0.25, 2.4, 'ladrillo', LAD2);   // party pilaster
  caja(6.4, 6.85, Y0, YT, 0.6, 1.9, 'liso', CREMA);
  caja(14.15, 14.6, Y0, YT, 0.6, 1.9, 'liso', CREMA);
  caja(6.85, 9.35, Y0, YT, 0.45, 1.9, 'liso', CREMA);     // bay C
  caja(11.2, 14.15, Y0, YT, 0.45, 1.9, 'liso', CREMA);    // bay D
  caja(20.4, 21.3, Y0, YT, 0.5, 3.8, 'ladrillo', LAD);    // corner bay

  // window made of a wide pane and a narrow one
  const doble = (cara, a0, a1, y0, y1, p, c, izq) => {
    const w = (a1 - a0) * 0.24;
    const m = izq ? a0 + w : a1 - w;
    ventana(cara, a0, m, y0, y1, p, { vidrio: c, marco: MARCO, grosor: 0.05 });
    ventana(cara, m, a1, y0, y1, p, { vidrio: c, marco: MARCO, grosor: 0.05 });
  };
  const alf = (a, b, y) => caja(a - 0.06, b + 0.06, y - 0.1, y, -0.08, 0.03, 'ladrillo', LAD2);

  // ---------- Main facade ----------
  for (let i = 0; i < 5; i++) {
    const s = F(i) + 0.55, t = F(i) + 1.95;
    // left block
    doble('frente', 0.98, 3.15, s, t, 0, vid(i, 0), false);
    alf(0.98, 3.15, s);
    doble('frente', 4.0, 6.36, s, t, 0, vid(i, 1), true);
    ventana('der', 0.04, 0.56, s, t, 6.4, { vidrio: vid(i, 1), marco: MARCO, grosor: 0.05 });
    alf(4.0, 6.36, s);
    // central bays: brick bands and wide glazing
    const b0 = i === 0 ? Y0 : F(i) - 0.55, b1 = F(i) + 0.38;
    caja(6.82, 9.45, b0, b1, 0.2, 0.95, 'ladrillo', LAD);
    caja(11.1, 14.18, b0, b1, 0.2, 0.95, 'ladrillo', LAD);
    caja(6.8, 9.48, b1 - 0.08, b1, 0.16, 0.95, 'ladrillo', LAD2);
    caja(11.07, 14.2, b1 - 0.08, b1, 0.16, 0.95, 'ladrillo', LAD2);
    const bt = F(i) + 2.03;
    ventana('frente', 6.88, 9.33, b1, bt, 0.45, { vidrio: i === 4 ? OSC : vid(i, 2), marco: MARCO, nx: 3, ny: 1, grosor: 0.06 });
    ventana('frente', 11.23, 14.12, b1, bt, 0.45, { vidrio: i === 4 ? OSC : vid(i, 3), marco: MARCO, nx: 3, ny: 1, grosor: 0.06 });
    ventana('der', 0.5, 0.95, b1, bt, 9.35, { vidrio: vid(i, 2), marco: MARCO, grosor: 0.05 });
    ventana('izq', 0.5, 0.95, b1, bt, 11.2, { vidrio: vid(i, 3), marco: MARCO, grosor: 0.05 });
    // recess between the bays
    ventana('frente', 9.5, 11.05, F(i) + 0.75, F(i) + 1.9, 1.9, { vidrio: i % 2 ? 0x8b9598 : OSC, marco: MARCO, nx: 3, ny: 1, grosor: 0.05 });
    caja(9.4, 11.15, F(i) + 0.65, F(i) + 0.75, 1.8, 1.95, 'ladrillo', LAD2);
    // right block
    doble('frente', 14.64, 16.5, s, t, 0, vid(i, 4), false);
    ventana('izq', 0.04, 0.56, s, t, 14.6, { vidrio: vid(i, 4), marco: MARCO, grosor: 0.05 });
    alf(14.64, 16.5, s);
    ventana('frente', 16.95, 18.0, s, t, 0, { vidrio: vid(i, 5), marco: MARCO, nx: i === 0 ? 1 : 2, ny: 1, grosor: 0.05 });
    alf(16.95, 18.0, s);
    doble('frente', 18.65, 20.0, s, t, 0, i === 1 ? OSC : vid(i, 6), false);
    alf(18.65, 20.0, s);
    // corner bay wrapping onto the side street
    ventana('frente', 20.46, 21.27, s, t, 0.5, { vidrio: vid(i, 7), marco: MARCO, grosor: 0.05 });
    ventana('der', 0.54, 3.5, s, t, 21.3, { vidrio: vid(i, 7), marco: MARCO, nx: 3, ny: 1, grosor: 0.05 });
    caja(20.4, 21.4, s - 0.1, s, 0.42, 3.8, 'ladrillo', LAD2);
  }
  // security bars seen on the second floor
  baranda('frente', 11.3, 14.05, F(1) + 0.38, 0.37, { alto: 0.6, color: MARCO, cada: 0.16 });
  baranda('frente', 9.5, 11.05, F(1) + 0.75, 1.82, { alto: 1.0, color: MARCO, cada: 0.16 });
  baranda('frente', 16.95, 18.0, F(1) + 0.55, -0.07, { alto: 1.0, color: MARCO, cada: 0.14 });
  // street plate and downpipe
  pano('frente', 19.75, 20.3, 4.3, 4.5, -0.02, 'liso', 0x2f7a5a);
  caja(0.76, 0.82, 1.2, YT, -0.06, 0.01, 'metal', 0x8a5a48);

  // ---------- Right side facade ----------
  caja(20.7, 20.9, Y0, YT, 3.8, 5.6, 'liso', CREMA);
  caja(20.0, 21.5, Y0, 15.9, 5.6, 10.5, 'ladrillo', LAD);
  caja(20.0, 21.5, Y0, 15.9, 17, 18.2, 'ladrillo', LAD);
  caja(20.0, 21.5, Y0, 15.9, 24, 28.4, 'ladrillo', LAD);
  caja(20.7, 20.9, Y0, YT, 18.2, 24, 'liso', CREMA);
  caja(20.7, 20.9, Y0, YT, 28.4, 29.8, 'liso', CREMA);
  for (let i = 0; i < 5; i++) {
    const s = F(i) + 0.55, t = F(i) + 1.95;
    const o = (j, nx) => ({ vidrio: vid(i, j), marco: MARCO, nx: nx, ny: 1, grosor: 0.06 });
    ventana('der', 6.0, 10.1, s, t, 21.5, o(1, 4));
    caja(21.45, 21.58, s - 0.1, s, 5.9, 10.2, 'ladrillo', LAD2);
    ventana('der', 24.4, 28.0, s, t, 21.5, o(2, 4));
    caja(21.45, 21.58, s - 0.1, s, 24.3, 28.1, 'ladrillo', LAD2);
    // recessed stretch, with a planted balcony at the top
    if (i === 4) {
      ventana('der', 10.8, 13.6, F(i) + 0.05, t, 20.8, o(3, 3));
      caja(20.7, 21.45, F(i) - 0.55, F(i) + 0.05, 10.5, 13.75, 'ladrillo', LAD);
      baranda('der', 10.55, 13.7, F(i) + 0.05, 21.4, { alto: 0.9, color: MARCO, cada: 0.2 });
    } else {
      caja(20.7, 21.15, i === 0 ? Y0 : F(i) - 0.55, F(i) + 0.45, 10.5, 13.75, 'ladrillo', LAD);
      ventana('der', 10.7, 13.6, F(i) + 0.45, t, 20.8, o(3, 3));
    }
    caja(20.7, 21.15, i === 0 ? Y0 : F(i) - 0.55, F(i) + 0.45, 13.75, 17, 'ladrillo', LAD);
    ventana('der', 13.95, 16.8, F(i) + 0.45, t, 20.8, o(4, 3));
    ventana('der', 18.6, 21.0, s, t, 20.9, o(5, 3));
    ventana('der', 21.3, 23.7, s, t, 20.9, o(6, 3));
    caja(20.8, 21.1, i === 0 ? Y0 : F(i) - 0.55, F(i) + 0.45, 18.2, 24, 'ladrillo', LAD);
    ventana('der', 30.2, 32.5, s, t, 20.8, o(0, 2));
  }
  // side entrance in the plinth
  pano('der', 11.2, 13.4, 0, 2.05, 22.365, 'liso', 0x2a2522);
  pano('der', 11.3, 12.25, 0.08, 1.95, 22.38, 'vidrio', 0x4c565a);
  pano('der', 12.35, 13.3, 0.08, 1.95, 22.38, 'vidrio', 0x4c565a);

  // ---------- Rear and rear-left courtyard ----------
  for (let i = 0; i < 5; i++) {
    const s = F(i) + 0.55, t = F(i) + 1.95;
    rejilla(6.6, 20.4, s, t, 5, 1, (a, b, y0, y1, k) => {
      ventana('fondo', a, b, y0, y1, 32.9, { vidrio: vid(i, k), marco: MARCO, nx: 2, ny: 1 });
    }, { margenX: 0.45, margenY: 0 });
    ventana('fondo', 1.2, 2.8, s, t, 20, { vidrio: vid(i, 1), marco: MARCO, nx: 2, ny: 1 });
    ventana('fondo', 3.7, 5.3, s, t, 20, { vidrio: vid(i, 3), marco: MARCO, nx: 2, ny: 1 });
    for (let k = 0; k < 3; k++) {
      const a = 21.3 + k * 4;
      ventana('izq', a, a + 2, s, t, 6, { vidrio: vid(i, k + 2), marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // ---------- Top: cream fascias and flat roof ----------
  caja(0.7, 9.5, YT, 15.35, -0.18, 2.1, 'concreto', FASCIA);
  caja(11.0, 21.5, YT, 15.35, -0.18, 2.1, 'concreto', FASCIA);
  caja(20.0, 21.5, YT, 15.35, 2.1, 5.6, 'concreto', FASCIA);
  caja(9.5, 11.0, YT, 15.15, 1.9, 2.1, 'ladrillo', LAD);
  caja(0, 20.95, YT, 15.2, 2.1, 20, 'concreto', FASCIA);
  caja(6, 20.95, YT, 15.2, 20, 32.9, 'concreto', FASCIA);
  techo(0.3, 19.9, 2.5, 19.8, 15.22, 'concreto', GRIS);
  techo(6.3, 19.9, 19.8, 32.6, 15.22, 'concreto', GRIS);
  // low gable on the side street
  const xa = 13.5, xb = 20.93, za = 10.5, zm = 17, zb = 24, yb = 15.18, yp = 16.5;
  inclinado(xa, xb, yb, za, yp, zm, 'concreto', 0x9a8f80);
  inclinado(xa, xb, yb, zb, yp, zm, 'concreto', 0x9a8f80);
  cuad([xb, yb, za], [xb, yb, zm], [xb, yb, zb], [xb, yp, zm], 'liso', CREMA);
  cuad([xa, yb, za], [xa, yb, zm], [xa, yb, zb], [xa, yp, zm], 'liso', CREMA);
  // stair head and chimney
  caja(8, 12.2, 15.15, 16.5, 13, 18, 'ladrillo', LAD);
  techo(8, 12.2, 13, 18, 16.51, 'concreto', GRIS);
  caja(9.6, 9.9, 15.1, 16.2, 2.5, 2.8, 'concreto', 0x6f7270);
}
