export const medidas = { ancho: 15.2, fondo: 24.9, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdc8ba, LADO = 0xc2bcac, MARRON = 0x30282a, NEGRO = 0x1b1b1d;
  const VID = 0x36424a, VID2 = 0x46525a, PAPEL = 0xc3c7bb, CORTINA = 0xaaa9a1;
  const MARCO = 0x2a2526, TECHO = 0x85827b, PIEDRA = 0x81776a;
  const W = 15.2, ZG = 0.25, XI = 0.08;
  const Y1 = 2.6, YV = 3.2, YB = 11.15, YP = 12.7, YT = 14.25, YR = 14.52;

  // ---------- Ground floor, set back under the overhang ----------
  const ZP = 1.3, ZE = 2.2;
  caja(0.3, 7.95, 0, Y1, ZP, 9.4, 'liso', NEGRO);
  caja(7.95, 11.25, 0, Y1, ZE, 9.4, 'liso', NEGRO);
  caja(11.25, W, 0, Y1, ZP, 9.4, 'liso', NEGRO);
  caja(2.1, W, 0, Y1, 9.4, 15.6, 'concreto', LADO);
  caja(0.12, W, 0, Y1, 15.6, 24.75, 'concreto', LADO);

  // ---------- Upper body ----------
  caja(XI, W, Y1, YP, ZG, 9.4, 'concreto', LADO);
  caja(2.1, W, Y1, YP, 9.4, 15.6, 'concreto', LADO);
  caja(0.12, W, Y1, YP, 15.6, 24.75, 'concreto', LADO);
  // soffit of the overhang
  cuad([0, Y1, 0], [W, Y1, 0], [W, Y1, ZE], [0, Y1, ZE], 'concreto', 0x9d988c);

  // light concrete frame on the facade
  caja(0, W, Y1, YV, 0, ZG, 'concreto', CREMA);
  caja(0, W, YB, YP, 0, ZG, 'concreto', CREMA);
  caja(0, 0.35, YV, YB, 0, ZG, 'concreto', CREMA);
  // metal trim at the glass edges
  caja(0.35, W, YV, YV + 0.08, 0.06, ZG, 'metal', MARCO);
  caja(0.35, W, YB - 0.08, YB, 0.06, ZG, 'metal', MARCO);

  // ---------- Curtain wall: 4 bays, 5 rows ----------
  const X0 = 0.35, paso = (W - X0) / 4, pil = 0.2, est = 0.36;
  const filas = [3.28, 5.55, 6.98, 8.32, 9.75, 11.07];
  for (let b = 0; b < 4; b++) {
    const a = X0 + b * paso, c = a + paso;
    const i0 = a + (b === 0 ? 0.08 : pil), i1 = c - pil;
    for (let f = 0; f < 5; f++) {
      const y0 = filas[f], y1 = filas[f + 1];
      const cortina = b === 3 && f === 4;
      const v = cortina ? CORTINA : ((f + b) % 2 ? VID : VID2);
      ventana('frente', i0, i0 + est, y0, y1, ZG,
        { vidrio: (b === 2 && f === 2) || cortina ? CORTINA : VID, marco: MARCO, grosor: 0.05, saliente: 0.07 });
      ventana('frente', i0 + est, i1 - est, y0, y1, ZG,
        { vidrio: f === 0 ? VID : v, marco: MARCO, grosor: 0.06, saliente: 0.09, nx: f === 0 ? 1 : 2, ny: 1 });
      ventana('frente', i1 - est, i1, y0, y1, ZG,
        { vidrio: (b === 2 && f === 2) || cortina ? CORTINA : VID, marco: MARCO, grosor: 0.05, saliente: 0.07 });
    }
    // slim pale bars in the narrow panes of the lowest row
    for (const s of [i0 + est / 2, i1 - est / 2]) {
      caja(s - 0.015, s + 0.015, filas[0], filas[1], 0.17, ZG, 'metal', 0x8b8b88);
      for (let k = 1; k < 4; k++) {
        const y = filas[0] + k * 0.56;
        caja(s - 0.13, s + 0.13, y, y + 0.025, 0.17, ZG, 'metal', 0x77777a);
      }
    }
  }
  // paired brown steel piers between bays
  for (let b = 1; b <= 4; b++) {
    const x = X0 + b * paso;
    const xb = Math.min(W, x + pil);
    caja(x - pil, xb, YV, YB, 0.1, ZG, 'metal', MARRON);
    caja(x - pil, x - pil + 0.07, YV, YB, 0.01, 0.1, 'metal', 0x3c3231);
    if (b < 4) caja(xb - 0.07, xb, YV, YB, 0.01, 0.1, 'metal', 0x3c3231);
  }
  // letting notice in the last bay
  aviso('frente', 13.4, 14.4, 3.55, 4.3, 0.15, 'SE ARRIENDA', { fondo: 0xe6e8e6, tinta: 0x333333 });

  // ---------- Shopfronts ----------
  const oscuro = { vidrio: 0x23292d, marco: NEGRO, grosor: 0.05 };
  const papel = { vidrio: PAPEL, marco: 0x55534f, grosor: 0.05 };
  // shop 1
  ventana('frente', 0.5, 2.65, 0.12, 2.12, ZP, papel);
  ventana('frente', 0.5, 2.65, 2.14, 2.52, ZP, oscuro);
  ventana('frente', 2.72, 3.75, 0.05, 2.12, ZP, { vidrio: 0x4c5654, marco: 0x55534f, grosor: 0.08 });
  ventana('frente', 2.72, 3.75, 2.14, 2.52, ZP, oscuro);
  caja(3.82, 4.14, 0, Y1, ZP - 0.12, ZP, 'liso', NEGRO);
  // shop 2
  ventana('frente', 4.2, 6.72, 0.12, 2.12, ZP, papel);
  ventana('frente', 4.2, 7.52, 2.14, 2.52, ZP, oscuro);
  ventana('frente', 6.76, 7.52, 0.05, 2.12, ZP, { vidrio: 0xb3b8ab, marco: 0x77756f, grosor: 0.07 });
  aviso('frente', 6.8, 6.98, 1.35, 1.95, ZP - 0.07, 'ABIERTO', { fondo: 0x27456f, tinta: 0xffffff });
  // stone pier and dark pier flanking the entrance
  caja(7.56, 7.98, 0, Y1, ZP - 0.12, ZP + 0.1, 'concreto', PIEDRA);
  pano('der', ZP, ZE, 0, Y1, 7.97, 'concreto', PIEDRA);
  caja(11.2, 11.58, 0, Y1, ZP - 0.12, ZP + 0.1, 'liso', NEGRO);
  // recessed main entrance
  caja(7.95, 11.25, 0, 0.1, ZP, ZE, 'concreto', 0x6f655d);
  ventana('frente', 8.02, 8.95, 0.12, 2.5, ZE, { vidrio: 0x59645f, marco: 0x8d8d89, grosor: 0.07 });
  ventana('frente', 9.0, 10.5, 0.12, 2.12, ZE, { vidrio: 0x22282b, marco: 0x8d8d89, grosor: 0.06, nx: 2 });
  ventana('frente', 9.0, 10.5, 2.14, 2.5, ZE, oscuro);
  ventana('frente', 10.55, 11.2, 0.12, 2.5, ZE, { vidrio: 0x2b3336, marco: 0x8d8d89, grosor: 0.06 });
  for (const x of [9.66, 9.81]) caja(x, x + 0.03, 0.8, 1.5, ZE - 0.12, ZE, 'metal', 0xb9b9b5);
  // shop 3
  ventana('frente', 11.62, 14.1, 0.12, 2.12, ZP, papel);
  ventana('frente', 11.62, 14.98, 2.14, 2.52, ZP, oscuro);
  ventana('frente', 14.15, 14.98, 0.05, 2.12, ZP, { vidrio: 0xbfc3b8, marco: 0x77756f, grosor: 0.07 });
  aviso('frente', 12.4, 13.5, 1.6, 1.98, ZP - 0.07, '3105603006', { fondo: PAPEL, tinta: 0x2a2d30 });
  // door handles
  for (const x of [3.55, 6.88, 14.3]) caja(x, x + 0.035, 0.85, 1.3, ZP - 0.1, ZP, 'metal', 0x9a9a96);
  // yellow gate at the left edge
  for (let k = 0; k < 3; k++) caja(0.02 + k * 0.1, 0.06 + k * 0.1, 0, 2.3, 1.4, 1.45, 'metal', 0xb08a2c);
  for (const y of [0.15, 1.2, 2.25]) caja(0, 0.32, y, y + 0.05, 1.4, 1.46, 'metal', 0xb08a2c);

  // ---------- Black canvas awning ----------
  const t0 = 7.55, t1 = 11.35, zt = -1.1, ya = 3.2, yb = 2.55, yc = 2.28;
  inclinado(t0, t1, yb, zt, ya, 0, 'liso', 0x202126);
  cuad([t0, yc, zt], [t1, yc, zt], [t1, yb, zt], [t0, yb, zt], 'liso', 0x18191d);
  for (const x of [t0, t1]) {
    cuad([x, yb, 0], [x, yb, zt], [x, yb + 0.01, zt], [x, ya, 0], 'liso', 0x1a1b1f);
    cuad([x, yc, 0], [x, yc, zt], [x, yb, zt], [x, yb, 0], 'liso', 0x1a1b1f);
  }
  for (let k = 1; k < 6; k++) {
    const x = t0 + (t1 - t0) * k / 6;
    cuad([x - 0.012, yb + 0.012, zt], [x + 0.012, yb + 0.012, zt],
      [x + 0.012, ya + 0.012, 0], [x - 0.012, ya + 0.012, 0], 'liso', 0x35363c);
  }

  // ---------- Glazed top floor ----------
  const ZA = 0.5;
  caja(XI, W, YP, YT, ZA, 9.4, 'liso', 0x4a4442);
  caja(2.1, W, YP, YT, 9.4, 15.6, 'concreto', LADO);
  for (let b = 0; b < 4; b++) {
    const a = X0 + b * paso, c = a + paso;
    const i0 = b === 0 ? 0.14 : a + 0.12, i1 = c - 0.12;
    const v = b === 0 ? 0x7d8a8e : (b === 3 ? 0x687278 : VID);
    const m = b === 0 ? 0x6a6660 : MARCO;
    ventana('frente', i0, i1 - 0.3, YP + 0.04, YT - 0.04, ZA, { vidrio: v, marco: m, grosor: 0.06, nx: 2 });
    ventana('frente', i1 - 0.3, i1, YP + 0.04, YT - 0.04, ZA, { vidrio: v, marco: m, grosor: 0.05 });
    caja(c - 0.12, Math.min(W, c + 0.12), YP, YT, ZA - 0.14, ZA, 'metal', MARRON);
  }
  ventana('izq', 0.6, 4.4, YP + 0.04, YT - 0.04, XI, { vidrio: 0x6d797d, marco: 0x5a5652, saliente: 0.05, nx: 3 });

  // roof slab with thin light edge and dark shadow line
  caja(0, W, YT, YT + 0.1, 0.22, 9.4, 'metal', 0x3a3636);
  caja(0, W, YT + 0.1, YR, 0.08, 9.4, 'concreto', 0xb9b5a8);
  caja(2.1, W, YT, YR, 9.4, 15.6, 'concreto', 0xb9b5a8);
  techo(0.15, W - 0.15, 0.25, 9.35, YR + 0.015, 'concreto', TECHO);
  techo(2.25, W - 0.15, 9.35, 15.45, YR + 0.015, 'concreto', TECHO);
  // small rooftop equipment
  caja(6.2, 7.5, YR, 15.15, 3.2, 4.6, 'concreto', 0x55524e);
  caja(8.6, 9.2, YR, 14.95, 3.0, 3.6, 'metal', 0x6d6c69);
  caja(10.2, 13.0, YR, 15.3, 10.5, 13.5, 'concreto', LADO);

  // ---------- Rear terrace over the back volume ----------
  techo(0.3, W - 0.18, 15.6, 24.57, YP + 0.015, 'concreto', TECHO);
  caja(0.12, 0.3, YP, 13.4, 15.6, 24.75, 'concreto', CREMA);
  caja(W - 0.18, W, YP, 13.4, 15.6, 24.75, 'concreto', CREMA);
  caja(0.3, W - 0.18, YP, 13.4, 24.57, 24.75, 'concreto', CREMA);
  caja(0.3, 2.1, YP, 13.4, 15.6, 15.78, 'concreto', CREMA);
  rejilla(2.6, 14.7, YP + 0.1, YT - 0.1, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 15.6, { vidrio: VID, marco: MARCO, nx: 2 }), { margenX: 0.2, margenY: 0.03 });

  // ---------- Back facade ----------
  const pisos = [[3.9, 5.2], [6.7, 8.0], [9.6, 10.9]];
  for (const [y0, y1] of pisos) {
    for (let b = 0; b < 4; b++) {
      const a = 0.8 + b * 3.55;
      ventana('fondo', a, a + 2.85, y0, y1, 24.75, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3 });
    }
  }
  ventana('fondo', 1.0, 2.1, 0.05, 2.2, 24.75, { vidrio: 0x3a4142, marco: MARCO, saliente: 0.05 });
  for (let b = 1; b < 4; b++)
    ventana('fondo', 0.8 + b * 3.55, 3.65 + b * 3.55, 1.0, 2.2, 24.75, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3 });

  // ---------- Light court on the left side ----------
  for (const [y0, y1] of pisos) {
    ventana('izq', 10.0, 12.2, y0, y1, 2.1, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 12.8, 15.0, y0, y1, 2.1, { vidrio: VID, marco: MARCO, nx: 2 });
  }
}
