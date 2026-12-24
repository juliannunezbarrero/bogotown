export const medidas = { ancho: 10.1, fondo: 21.5, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdde0, NEGRO = 0x2a2b2f, GRAFITO = 0x3a3b41, LOSA = 0x232427;
  const VID = 0x4f6865, MARCO = 0xb9bcbc, TUBO = 0x85878a, CHAPA = 0xa9adb0, AMAR = 0xc9942f;
  const L = 0.1, R = 10.1, B = 21.4, Y0 = 4.0, YT = 17.3, YM = 16.2;
  const ZC = 0.7;   // recessed central panel
  const XS = 0.6;   // recessed bay on the left side
  const sills = [5.0, 8.0, 11.0, 14.0];

  // ---------- Main volumes ----------
  caja(0.9, R, 0, Y0, 1.2, B, 'liso', NEGRO);
  caja(XS, R, Y0, YT, ZC, B, 'liso', BLANCO);
  // front piers and top band framing the recess
  caja(L, 1.25, Y0, YT, 0, ZC, 'liso', BLANCO);
  caja(8.45, R, Y0, YT, 0, ZC, 'liso', BLANCO);
  caja(1.25, 8.45, YM, YT, 0, ZC, 'liso', BLANCO);
  // left side skin framing its own recess
  caja(L, XS, Y0, YT, ZC, 13.4, 'liso', BLANCO);
  caja(L, XS, Y0, YT, 20.2, B, 'liso', BLANCO);
  caja(L, XS, YM, YT, 13.4, 20.2, 'liso', BLANCO);

  // soffits of the overhang
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(L, 1.25, 0, ZC, Y0, 0xb9babd);
  sof(8.45, R, 0, ZC, Y0, 0xb9babd);
  sof(XS, R, ZC, 1.2, Y0, 0x8d8e91);
  sof(L, 0.9, ZC, 13.4, Y0, 0xb9babd);
  sof(XS, 0.9, 13.4, 20.2, Y0, 0xb9babd);
  sof(L, 0.9, 20.2, B, Y0, 0xb9babd);

  // dark splayed reveals of the front frame
  cuad([1.25, Y0, 0], [1.95, Y0, ZC - 0.01], [1.95, YM, ZC - 0.01], [1.25, YM, 0], 'liso', GRAFITO);
  cuad([8.45, Y0, 0], [7.95, Y0, ZC - 0.01], [7.95, YM, ZC - 0.01], [8.45, YM, 0], 'liso', GRAFITO);
  cuad([1.25, YM - 0.01, 0], [8.45, YM - 0.01, 0], [8.45, YM - 0.01, ZC], [1.25, YM - 0.01, ZC], 'liso', GRAFITO);
  pano('frente', 1.95, 7.95, 16.0, YM, ZC - 0.015, 'liso', GRAFITO);
  sof(1.25, 1.95, 0.02, ZC, Y0 + 0.01, GRAFITO);
  sof(7.95, 8.45, 0.02, ZC, Y0 + 0.01, GRAFITO);

  // dark reveals of the left side frame
  cuad([L, Y0, 13.4], [XS - 0.01, Y0, 13.95], [XS - 0.01, YM, 13.95], [L, YM, 13.4], 'liso', GRAFITO);
  cuad([L, Y0, 20.2], [XS - 0.01, Y0, 19.65], [XS - 0.01, YM, 19.65], [L, YM, 20.2], 'liso', GRAFITO);
  sof(L, XS, 13.4, 20.2, YM - 0.01, GRAFITO);
  pano('izq', 13.95, 19.65, 15.95, YM, XS - 0.015, 'liso', GRAFITO);

  // ---------- Upper windows ----------
  sills.forEach((s, i) => {
    const h = i === 3 ? 1.75 : 1.95;
    const o = { vidrio: VID, marco: MARCO, grosor: 0.05 };
    // front: narrow sash + large pane + narrow sash
    ventana('frente', 2.75, 3.08, s, s + h, ZC, o);
    ventana('frente', 3.08, 6.9, s, s + h, ZC, o);
    ventana('frente', 6.9, 7.25, s, s + h, ZC, o);
    caja(2.7, 7.3, s - 0.07, s, ZC - 0.08, ZC, 'liso', 0xb4b6b8);
    // left side
    ventana('izq', 1.3, 3.5, s, s + h, L, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 5.0, 8.3, s, s + h, L, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('izq', 9.3, 12.6, s, s + h, L, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('izq', 14.7, 18.9, s, s + h, XS, { vidrio: VID, marco: MARCO, nx: 3 });
    // back
    ventana('fondo', 1.5, 4.3, s, s + 1.6, B, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 5.9, 8.7, s, s + 1.6, B, { vidrio: VID, marco: MARCO, nx: 2 });
  });

  // lettering on the second floor glass
  aviso('frente', 3.2, 6.8, 5.75, 6.45, ZC - 0.07, 'STUDIO PILATES SYNERGY', { fondo: 0x3b4d4b, tinta: 0xa9dccb });
  aviso('frente', 4.25, 6.5, 5.2, 5.45, ZC - 0.07, '502  Cel. 320 234 2716', { fondo: 0x3b4d4b, tinta: 0xa3c4ba });
  // fine joint across the facade
  pano('frente', L, 1.25, 4.98, 5.0, -0.01, 'liso', 0x9b9da0);
  pano('frente', 8.45, R, 4.98, 5.0, -0.01, 'liso', 0xb5b7ba);

  // ---------- Round projecting sign ----------
  {
    const cy = 5.7, cz = -0.72, r = 0.45, xa = 0.45, xb = 0.6, n = 16;
    const P = (x, k) => {
      const t = k * Math.PI * 2 / n;
      return [x, cy + r * Math.sin(t), cz + r * Math.cos(t)];
    };
    for (let k = 0; k < n; k++) {
      cuad(P(xa, k), P(xa, k + 1), P(xb, k + 1), P(xb, k), 'liso', 0xc4c5c6);
    }
    for (let k = 0; k < n; k += 2) {
      cuad([xa, cy, cz], P(xa, k), P(xa, k + 1), P(xa, k + 2), 'liso', 0xeeeeee);
      cuad([xb, cy, cz], P(xb, k), P(xb, k + 1), P(xb, k + 2), 'liso', 0xeeeeee);
    }
    aviso('izq', cz - 0.38, cz + 0.38, cy - 0.17, cy + 0.03, xa - 0.012, 'pilatesynergy', { fondo: 0xeeeeee, tinta: 0x8a2a2c });
    aviso('der', cz - 0.38, cz + 0.38, cy - 0.17, cy + 0.03, xb + 0.012, 'pilatesynergy', { fondo: 0xeeeeee, tinta: 0x8a2a2c });
    cuad([xa - 0.012, cy + 0.06, cz - 0.1], [xa - 0.012, cy + 0.1, cz - 0.05], [xa - 0.012, cy + 0.32, cz + 0.12], [xa - 0.012, cy + 0.27, cz + 0.13], 'liso', 0xb8292f);
    caja(0.49, 0.56, cy - 0.04, cy + 0.04, -0.3, 0, 'metal', 0x222222);
    caja(0.43, 0.62, cy - 0.1, cy + 0.1, -0.04, 0, 'metal', 0x222222);
  }

  // ---------- Corrugated canopy and TOSTAO sign ----------
  caja(1.85, 7.9, 3.55, 4.25, -0.15, ZC, 'metal', CHAPA);
  sof(1.85, 7.9, -0.15, 1.2, 3.55, 0x3a3b3d);
  for (let k = 0; k < 44; k++) {
    const x = 1.87 + k * 0.137;
    caja(x, x + 0.065, 3.55, 4.25, -0.18, -0.15, 'metal', 0xc3c7c9);
  }
  aviso('frente', 3.85, 5.65, 3.8, 4.24, -0.2, "TOSTAO'", { fondo: 0xb3b7b9, tinta: 0x1d1c1c });
  aviso('frente', 4.4, 5.1, 3.63, 3.79, -0.2, 'Café & Pan', { fondo: 0xb3b7b9, tinta: 0x2a2828 });
  for (const x of [4.15, 5.05]) {
    caja(x, x + 0.04, 4.25, 4.55, -0.1, -0.06, 'metal', 0x18181a);
    caja(x - 0.06, x + 0.1, 4.25, 4.37, -0.17, -0.02, 'metal', 0x18181a);
  }
  // dark canopy on the side street
  caja(0.13, 0.9, 3.6, Y0, 2.2, 12.8, 'metal', 0x4a4d50);
  for (let k = 0; k < 42; k++) {
    const z = 2.25 + k * 0.25;
    caja(0.1, 0.13, 3.6, Y0, z, z + 0.12, 'metal', 0x5c6063);
  }

  // ---------- Terrace ----------
  const TY = 0.9;
  caja(0.02, 6.6, 0, TY, -1.5, 1.2, 'liso', 0x2c2d30);
  caja(0.02, 0.9, 0, TY, 1.2, 13.4, 'liso', 0x2c2d30);
  techo(0.02, 6.6, -1.5, 1.2, TY + 0.01, 'concreto', 0x66686b);
  techo(0.02, 0.9, 1.2, 13.4, TY + 0.01, 'concreto', 0x66686b);
  caja(0.9, 6.0, TY, TY + 0.13, 0.85, 1.2, 'liso', 0x303135);
  // tubular railing
  for (const h of [0.35, 0.7, 1.05]) {
    const y = TY + h, t = h > 1 ? 0.06 : 0.035;
    caja(0.05, 6.55, y - t, y, -1.45, -1.45 + t, 'metal', TUBO);
    caja(6.55 - t, 6.55, y - t, y, -1.45, 0.95, 'metal', TUBO);
    caja(0.05, 0.05 + t, y - t, y, -1.45, 13.3, 'metal', TUBO);
  }
  for (const x of [0.05, 2.2, 4.35, 6.49]) caja(x, x + 0.06, TY, TY + 1.05, -1.45, -1.39, 'metal', TUBO);
  for (const z of [-0.3, 0.89]) caja(6.49, 6.55, TY, TY + 1.05, z, z + 0.06, 'metal', TUBO);
  for (let k = 1; k <= 7; k++) {
    const z = -1.45 + k * 2.1;
    caja(0.05, 0.11, TY, TY + 1.05, z, z + 0.06, 'metal', TUBO);
  }

  // ---------- Ground floor, front ----------
  // black tiled wall
  rejilla(0.92, 2.72, TY + 0.13, 3.9, 2, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.18, 'liso', 0x35363a);
  }, { margenX: 0.012, margenY: 0.012 });
  // brick mural
  caja(2.8, 5.8, 1.55, 3.55, 1.12, 1.2, 'ladrillo', 0xb58a5c);
  caja(2.8, 5.8, 1.03, 1.55, 1.1, 1.2, 'liso', 0x1e1f22);
  {
    const cx = 4.3, cy = 2.58, r0 = 0.33, r1 = 0.6, n = 24;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), 1.105],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), 1.105],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), 1.105],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), 1.105], 'liso', 0x1f1c1b);
    }
    // diagonal yellow strokes
    for (const d of [-0.36, -0.08, 0.2]) {
      const xb = cx - 1.02 + d, xt = cx + 0.92 + d;
      cuad([xb, 1.58, 1.09], [xb + 0.18, 1.58, 1.09], [xt + 0.18, 3.52, 1.09], [xt, 3.52, 1.09], 'liso', AMAR);
    }
    // black dashes between strokes
    for (const [x, y] of [[3.93, 2.32], [4.12, 2.2], [4.42, 2.88], [4.6, 2.76]]) {
      cuad([x - 0.12, y - 0.1, 1.08], [x - 0.03, y - 0.13, 1.08], [x + 0.14, y + 0.07, 1.08], [x + 0.05, y + 0.1, 1.08], 'liso', 0x1f1c1b);
    }
  }
  // dark glazed cafe door
  ventana('frente', 5.88, 6.85, TY + 0.02, 3.5, 1.2, { vidrio: 0x25292b, marco: 0x1b1c1e, ny: 2 });
  // entrance: dark glass above the gate
  ventana('frente', 6.98, 9.28, 2.0, 3.0, 1.2, { vidrio: 0x2c3133, marco: 0x1a1a1c, grosor: 0.09 });
  ventana('frente', 6.98, 9.28, 3.0, 3.85, 1.2, { vidrio: 0x2c3133, marco: 0x1a1a1c, grosor: 0.09, nx: 2 });
  pano('frente', 6.98, 9.28, 0.02, 1.95, 1.18, 'liso', 0x101113);
  for (const y of [0.04, 0.9, 1.86]) caja(6.95, 9.3, y, y + 0.08, 1.07, 1.2, 'metal', 0x1d1d20);
  for (let k = 0; k <= 18; k++) {
    const x = 6.96 + k * 0.127;
    caja(x, x + 0.045, 0.02, 1.94, 1.08, 1.14, 'metal', 0x222226);
  }
  caja(8.08, 8.16, 0.02, 1.94, 1.05, 1.2, 'metal', 0x1d1d20);
  // black pier at the right end
  caja(9.35, 9.95, 0, Y0, 0.75, 1.2, 'liso', 0x242529);
  caja(9.95, R, 0, Y0, 0.85, 1.2, 'liso', 0x596474);
  for (const y of [1.0, 2.0, 3.0]) pano('frente', 9.35, 9.95, y, y + 0.02, 0.74, 'liso', 0x4a4b50);

  // ---------- Ground floor, side and back ----------
  for (let k = 0; k < 4; k++) {
    const z = 2.4 + k * 2.7;
    ventana('izq', z, z + 2.2, 1.2, 3.4, 0.9, { vidrio: 0x34403f, marco: 0x1c1d1f, nx: 2 });
  }
  ventana('izq', 14.6, 16.6, 1.2, 3.2, 0.9, { vidrio: 0x34403f, marco: 0x1c1d1f, nx: 2 });
  ventana('izq', 17.6, 19.8, 1.2, 3.2, 0.9, { vidrio: 0x34403f, marco: 0x1c1d1f, nx: 2 });
  caja(4.2, 5.4, 0, 2.3, B, B + 0.05, 'metal', 0x4c4f52);
  ventana('fondo', 6.4, 8.8, 1.3, 2.8, B, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- Top: coping, set-back dark storey, roof ----------
  techo(L, R, 0, B, YT + 0.01, 'concreto', 0x9c9d9e);
  caja(L, R, YT, YT + 0.12, 0, 0.18, 'liso', 0xd0d1d4);
  caja(L, L + 0.18, YT, YT + 0.12, 0.18, B, 'liso', 0xd0d1d4);
  caja(R - 0.18, R, YT, YT + 0.12, 0.18, B, 'liso', 0xd0d1d4);
  caja(0.7, 9.8, YT, 18.7, 1.0, 20.8, 'liso', 0x62646a);
  pano('frente', 0.7, 9.8, YT, 18.7, 0.985, 'liso', GRAFITO);
  caja(0.55, 9.9, 18.7, 19.3, 0.85, 20.95, 'liso', LOSA);
  sof(0.55, 9.9, 0.85, 1.0, 18.7, LOSA);
  sof(0.55, 0.7, 1.0, 20.8, 18.7, LOSA);
  techo(0.75, 9.7, 1.05, 20.75, 19.31, 'concreto', 0x6d6e70);
  for (let k = 0; k < 6; k++) {
    const z = 1.6 + k * 3.15;
    ventana('izq', z, z + 2.5, 17.6, 18.6, 0.7, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 2.0, 4.6, 17.6, 18.6, 20.8, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 5.8, 8.4, 17.6, 18.6, 20.8, { vidrio: VID, marco: MARCO, nx: 2 });
  // roof railing
  for (const y of [19.55, 19.8]) {
    caja(0.7, 9.75, y, y + 0.04, 1.0, 1.04, 'metal', 0x3b3d42);
    caja(0.7, 0.74, y, y + 0.04, 1.04, 20.7, 'metal', 0x3b3d42);
    caja(9.71, 9.75, y, y + 0.04, 1.04, 20.7, 'metal', 0x3b3d42);
  }
  for (let k = 0; k <= 6; k++) {
    const x = 0.7 + k * 1.501;
    caja(x, x + 0.04, 19.3, 19.84, 1.0, 1.04, 'metal', 0x3b3d42);
  }
  for (let k = 1; k <= 9; k++) {
    const z = 1.0 + k * 2.18;
    caja(0.7, 0.74, 19.3, 19.84, z, z + 0.04, 'metal', 0x3b3d42);
    caja(9.71, 9.75, 19.3, 19.84, z, z + 0.04, 'metal', 0x3b3d42);
  }
  // low plant box and skylight on the roof
  caja(6.0, 9.0, 19.3, 20.0, 14.5, 18.0, 'concreto', 0x8b8c8e);
  caja(2.4, 4.6, 19.3, 19.55, 9.0, 12.0, 'metal', 0x8d9092);
  techo(2.5, 4.5, 9.1, 11.9, 19.56, 'vidrio', VID);
}
