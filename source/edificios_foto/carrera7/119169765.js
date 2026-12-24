export const medidas = { ancho: 18.1, fondo: 36.5, alto: 37 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9623f, BR2 = 0x9c5838, GR = 0x9da3a8, GR2 = 0xb4b8bb, OSC = 0x1d1e20;
  const MARCO = 0x8d9699, V1 = 0x9fb0ba, V2 = 0xc3cbcd, V3 = 0x5f6d76, VERDE = 0x3d5228;
  const H = 2.75, B = 4.4;
  const piso = k => B + H * (k - 1);
  const XT = 4.0, XR = 18.0;            // tower, left and right faces
  const ZL = 10.75, ZU = 11.65, ZB = 34.6; // lower front, upper front, back

  // ---------- PODIUM (garage level) ----------
  const px0 = 0.75, px1 = 12.6, pz = 0.12;
  // front wall split around the garage door so that the door is recessed
  caja(px0, 5.6, 0, 3.2, pz, 5.5, 'ladrillo', BR);
  caja(7.5, px1, 0, 3.2, pz, 5.5, 'ladrillo', BR);
  caja(5.6, 7.5, 0, 3.2, 0.5, 5.5, 'liso', OSC);
  caja(px0, 9, 0, 3.2, 5.5, ZL, 'ladrillo', BR);
  caja(px0, px1, 3.2, 4.2, 0.2, ZL, 'concreto', GR);
  // grey band and brick parapet
  caja(px0, px1, 3.2, 3.8, pz, 0.3, 'liso', GR);
  caja(12.3, px1 + 0.05, 3.2, 3.8, 0.3, ZL, 'liso', GR);
  caja(px0, px1, 3.8, 4.35, pz, 0.45, 'ladrillo', BR2);
  caja(12.25, px1, 3.8, 4.35, 0.45, ZL, 'ladrillo', BR2);
  caja(px0, px0 + 0.3, 3.8, 4.35, 0.45, ZL, 'ladrillo', BR2);
  caja(px0, px1 + 0.05, 3.76, 3.86, 0.06, 0.3, 'concreto', GR2);
  // garage columns on the driveway side
  caja(12.2, 12.6, 0, 3.2, 7.9, 8.3, 'concreto', GR);
  caja(12.2, 12.6, 0, 3.2, 10.35, ZL, 'concreto', GR);
  // garage door
  pano('frente', 5.6, 7.5, 0, 2.4, 0.46, 'metal', 0xa7abad);
  for (let i = 1; i < 6; i++) caja(5.6, 7.5, i * 0.4 - 0.02, i * 0.4 + 0.02, 0.42, 0.5, 'metal', 0x868b8e);
  caja(5.6, 7.5, 2.38, 2.48, 0.38, 0.5, 'metal', GR);
  for (let i = 0; i < 12; i++) {
    const x = 5.68 + i * 0.157;
    caja(x, x + 0.04, 2.45, 3.2, 0.4, 0.5, 'metal', GR2);
  }
  // barred openings
  const reja = (a, b) => {
    pano('frente', a, b, 2.4, 3.2, pz - 0.015, 'liso', OSC);
    caja(a - 0.12, b + 0.12, 2.28, 2.4, 0.03, 0.2, 'concreto', GR2);
    caja(a - 0.05, a, 2.4, 3.2, 0.06, 0.16, 'metal', 0x6d7375);
    caja(b, b + 0.05, 2.4, 3.2, 0.06, 0.16, 'metal', 0x6d7375);
    const n = Math.round((b - a) / 0.15);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.02, x + 0.02, 2.4, 3.2, 0.06, 0.13, 'metal', GR2);
    }
  };
  reja(1.45, 3.2);
  reja(9.75, 11.45);
  aviso('frente', 8.9, 11.3, 3.32, 3.68, pz - 0.02, 'EDIFICIO HORIZONTE 89-10', { fondo: GR, tinta: 0x4a4335 });
  aviso('frente', 11.65, 12.45, 3.27, 3.62, pz - 0.03, 'Carrera 7', { fondo: 0x1f4a3e, tinta: 0xffffff });
  // terrace railing and planted hedge
  baranda('frente', px0 + 0.05, px1 - 0.05, 4.35, 0.25, { alto: 1.15, color: GR, cada: 0.3 });
  baranda('der', 0.25, ZL, 4.35, 12.45, { alto: 1.15, color: GR, cada: 0.35 });
  caja(px0 + 0.3, 12.25, 4.15, 4.95, 0.45, 1.15, 'liso', VERDE);
  caja(11.6, 12.25, 4.15, 4.9, 1.15, 10.2, 'liso', VERDE);
  for (let i = 0; i < 14; i++) {
    const x = 1.15 + i * 0.78;
    caja(x, x + 0.5, 4.9, 5.03 + (i * 7 % 5) * 0.03, 0.5, 1.08, 'liso', i % 2 ? 0x48602f : 0x354a24);
  }

  // ---------- TOWER BASE with open garage on the right ----------
  caja(0.6, 12.6, 0, B, ZL, 22, 'ladrillo', BR);
  caja(XT, XR, 0, B, 15, ZB, 'ladrillo', BR);
  caja(12.6, XR, 3.1, B, ZL, 15, 'ladrillo', BR);
  caja(17.65, XR, 0, 3.1, ZL, 15, 'ladrillo', BR);
  pano('frente', 12.6, 17.65, 0, 3.1, 14.97, 'liso', OSC);
  caja(12.7, XR, 3.1, 3.65, ZL - 0.12, ZL, 'concreto', GR);
  // barred gates
  caja(12.65, 17.65, 2.65, 2.77, 10.82, 10.92, 'metal', GR2);
  caja(12.65, 17.65, 1.2, 1.3, 10.82, 10.92, 'metal', GR2);
  caja(12.65, 17.65, 0.08, 0.18, 10.82, 10.92, 'metal', GR2);
  [12.65, 14.2, 15.95, 17.5].forEach(x => caja(x, x + 0.14, 0, 3.1, 10.78, 10.94, 'metal', GR));
  for (let i = 1; i < 30; i++) {
    const x = 12.7 + i * 0.165;
    caja(x - 0.02, x + 0.02, 0.1, 2.7, 10.85, 10.89, 'metal', GR2);
  }

  // ---------- MAIN VOLUMES ----------
  const y5 = piso(5), y11 = piso(11);
  caja(XT, XR, B, y5, ZL, ZB, 'ladrillo', BR);
  caja(XT, XR, y5, y11, ZU, ZB, 'ladrillo', BR);
  // coping on the step above the 4th row
  caja(XT, XR, y5, y5 + 0.22, ZL, ZL + 0.25, 'ladrillo', BR);
  caja(XT - 0.05, XR + 0.04, y5 + 0.22, y5 + 0.36, ZL - 0.08, ZL + 0.3, 'concreto', GR2);
  caja(XR - 0.25, XR, y5, y5 + 0.22, ZL + 0.25, ZU, 'ladrillo', BR);
  caja(XT, XT + 0.25, y5, y5 + 0.22, ZL + 0.25, ZU, 'ladrillo', BR);

  // left low wing: two storeys, then a third one set back
  const y3 = piso(3), y4 = piso(4);
  caja(0.6, XT, B, y3, ZL, 22, 'ladrillo', BR);
  caja(0.6, XT, y3, y4, ZL + 1.1, 22, 'ladrillo', BR);
  caja(0.6, XT, y4, y4 + 0.45, ZL + 1.1, ZL + 1.35, 'ladrillo', BR);
  caja(0.6, 0.85, y4, y4 + 0.45, ZL + 1.35, 22, 'ladrillo', BR);
  caja(0.55, XT, y4 + 0.45, y4 + 0.55, ZL + 1.03, ZL + 1.4, 'concreto', GR2);
  caja(0.55, XT, y3 - 0.02, y3 + 0.12, ZL - 0.08, ZL + 0.25, 'concreto', GR2);
  baranda('frente', 0.65, XT, y3 + 0.12, ZL + 0.1, { alto: 0.6, color: GR, vidrio: 0xb9c6ca });

  // ---------- FRONT WINDOWS ----------
  const vent = (a, b, y0, y1, p, vid, cort) => {
    ventana('frente', a, b, y0, y1, p, { vidrio: vid, marco: MARCO });
    const w = Math.min(0.5, (b - a) * 0.22);
    caja(a + w - 0.03, a + w + 0.03, y0, y1, p - 0.05, p, 'metal', MARCO);
    caja(b - w - 0.03, b - w + 0.03, y0, y1, p - 0.05, p, 'metal', MARCO);
    // small hoppers in the side lights
    caja(a, a + w, y1 - 0.45, y1 - 0.4, p - 0.05, p, 'metal', MARCO);
    caja(b - w, b, y1 - 0.45, y1 - 0.4, p - 0.05, p, 'metal', MARCO);
    if (cort) for (let i = 1; i < 4; i++) {
      const y = y0 + (y1 - y0) * i / 4;
      caja(a + w, b - w, y - 0.02, y + 0.02, p - 0.03, p, 'liso', 0xd5d6d2);
    }
    caja(a - 0.08, b + 0.08, y0 - 0.12, y0 - 0.01, p - 0.12, p, 'concreto', GR);
    caja(a - 0.08, b + 0.08, y1 + 0.01, y1 + 0.1, p - 0.09, p, 'concreto', GR);
  };
  const cols = [[5.0, 7.1], [7.5, 10.4], [11.3, 14.3], [14.8, 16.9]];
  const tonos = [
    [V2, V1, V3, V1],
    [V2, V2, V3, V3],
    [V2, V2, V2, V2],
    [V2, V1, V1, V3]
  ];
  for (let k = 1; k <= 4; k++) {
    const f = piso(k);
    cols.forEach((c, i) => vent(c[0], c[1], f + 0.75, f + 2.3, ZL, tonos[k - 1][i], k === 2 && i === 1));
  }
  // open casement leaves of the 4th row
  const ya = y4 + 0.8, yb = y4 + 2.25;
  cuad([11.3, ya, ZL], [11.05, ya, ZL - 0.2], [11.05, yb, ZL - 0.2], [11.3, yb, ZL], 'metal', GR2);
  cuad([16.9, ya, ZL], [17.15, ya, ZL - 0.2], [17.15, yb, ZL - 0.2], [16.9, yb, ZL], 'metal', GR2);
  // wing windows
  vent(1.3, 3.4, piso(1) + 0.75, piso(1) + 2.3, ZL, V2, false);
  vent(1.3, 3.4, piso(2) + 0.6, piso(2) + 2.2, ZL, V2, false);
  vent(1.3, 3.4, y3 + 0.7, y3 + 2.2, ZL + 1.1, V2, false);

  // upper floors 5 to 10
  for (let k = 5; k <= 10; k++) {
    const f = piso(k);
    vent(5.0, 6.85, f + 0.8, f + 2.3, ZU, k % 2 ? V1 : V2, false);
    vent(14.95, 16.9, f + 0.8, f + 2.3, ZU, k % 3 ? V1 : V2, false);
    ventana('frente', 7.45, 10.25, f + 0.25, f + 2.3, ZU, { vidrio: k % 2 ? V3 : V1, marco: MARCO, nx: 4 });
    ventana('frente', 11.4, 14.2, f + 0.25, f + 2.3, ZU, { vidrio: k % 2 ? V1 : V3, marco: MARCO, nx: 4 });
  }

  // ---------- FACETED BALCONIES (floors 6 to 10) ----------
  const P = [[7.1, 11.1], [10.7, 10.62], [14.65, 11.1]];
  for (let k = 6; k <= 10; k++) {
    const f = piso(k), b0 = f - 0.3, b1 = f + 0.03, b2 = f + 0.82, b3 = f + 0.9;
    // slab core that ties the balcony to the wall
    caja(P[0][0], P[2][0], b0, b1, 11.1, ZU, 'concreto', GR);
    for (let i = 0; i < 2; i++) {
      const [xa, za] = P[i], [xb, zb] = P[i + 1];
      const q = (y0, y1, m, c) => cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], m, c);
      q(b0, b1, 'concreto', GR2);
      q(b1, b2, 'ladrillo', BR);
      q(b2, b3, 'concreto', GR);
      cuad([xa, b0, za], [xb, b0, zb], [xb, b0, ZU], [xa, b0, ZU], 'concreto', GR);
      cuad([xa, b1, za], [xb, b1, zb], [xb, b1, ZU], [xa, b1, ZU], 'concreto', GR);
      // parapet thickness: coping and inner face
      cuad([xa, b3, za], [xb, b3, zb], [xb, b3, zb + 0.16], [xa, b3, za + 0.16], 'concreto', GR2);
      cuad([xa, b1, za + 0.16], [xb, b1, zb + 0.16], [xb, b3, zb + 0.16], [xa, b3, za + 0.16], 'ladrillo', BR2);
    }
    caja(P[0][0], P[0][0] + 0.12, b1, b3, 11.1, ZU, 'ladrillo', BR);
    caja(P[2][0] - 0.12, P[2][0], b1, b3, 11.1, ZU, 'ladrillo', BR);
    // planters seen on some balconies
    if (k === 8 || k === 10) caja(10, 11.4, b1, b3 + 0.28, 10.9, 11.25, 'liso', VERDE);
    if (k === 7) caja(7.4, 9, b1, b3 + 0.2, 11.15, 11.45, 'liso', 0x55703a);
  }

  // ---------- PENTHOUSE ----------
  const zp = 13.3, yr = y11 + 2.8;
  caja(XT - 0.1, XR + 0.05, y11 - 0.2, y11 + 0.12, 10.62, zp, 'concreto', GR);
  caja(XT - 0.1, XR + 0.05, y11 + 0.12, y11 + 0.65, 10.62, 10.82, 'concreto', GR2);
  caja(XT - 0.1, XT + 0.1, y11 + 0.12, y11 + 0.65, 10.82, zp, 'concreto', GR2);
  caja(XR - 0.15, XR + 0.05, y11 + 0.12, y11 + 0.65, 10.82, zp, 'concreto', GR2);
  baranda('frente', XT, XR, y11 + 0.65, 10.72, { alto: 0.55, color: GR2, cada: 0.25 });
  baranda('der', 10.72, zp, y11 + 0.65, XR - 0.05, { alto: 0.55, color: GR2, cada: 0.3 });
  baranda('izq', 10.72, zp, y11 + 0.65, XT, { alto: 0.55, color: GR2, cada: 0.3 });
  caja(XT, XR, y11, yr, zp, ZB, 'ladrillo', BR);
  ventana('frente', 4.6, 8.8, y11 + 0.15, y11 + 2.45, zp, { vidrio: V3, marco: MARCO, nx: 4 });
  ventana('frente', 9.6, 17.4, y11 + 0.15, y11 + 2.45, zp, { vidrio: V3, marco: MARCO, nx: 7 });
  // higher roof slab on the right, dark pergola on the left
  caja(9.2, XR + 0.05, yr, yr + 0.45, 11.7, 24, 'concreto', GR);
  caja(9.15, XR + 0.08, yr + 0.45, yr + 0.53, 11.6, 24.05, 'concreto', 0x6f7476);
  caja(17.75, XR, y11 + 0.12, yr, 11.8, zp, 'ladrillo', BR);
  caja(9.2, 9.45, y11 + 0.12, yr, 11.9, 12.15, 'concreto', GR);
  caja(XT, 9.2, yr, yr + 0.12, 11.9, zp + 0.4, 'liso', 0x34383b);
  caja(XT, XT + 0.15, y11 + 0.12, yr, 11.9, 12.05, 'metal', 0x4a4f52);
  for (let i = 0; i < 6; i++) caja(4.2 + i * 0.83, 4.9 + i * 0.83, yr + 0.12, yr + 0.18, 12, 13.5, 'vidrio', 0x26313a);
  // roof with parapets
  techo(XT, XR, zp, ZB, yr + 0.02, 'concreto', 0x8b8a85);
  caja(XT, XT + 0.2, yr, yr + 0.4, zp + 0.4, ZB, 'ladrillo', BR);
  caja(XR - 0.2, XR, yr, yr + 0.4, 24.05, ZB, 'ladrillo', BR);
  caja(XT, XR, yr, yr + 0.4, ZB - 0.2, ZB, 'ladrillo', BR);
  // lift and water-tank house
  caja(8.2, 13.2, yr, 36.85, 25, 30, 'ladrillo', BR2);
  caja(8.1, 13.3, 36.85, 37, 24.9, 30.1, 'concreto', GR);
  pano('der', 26.5, 27.4, yr + 0.05, yr + 1.95, 13.22, 'metal', 0x6b7072);

  // ---------- RIGHT SIDE ----------
  const lat = (cara, a, b, y0, y1, p, v, nx) => ventana(cara, a, b, y0, y1, p, { vidrio: v, marco: MARCO, nx });
  for (let k = 1; k <= 10; k++) {
    const f = piso(k);
    if (k >= 2 && k <= 4) lat('der', 12.3, 12.85, f + 0.8, f + 2.2, XR, V3, 1);
    if (k % 3 === 0) lat('der', 18, 19.6, f + 1.5, f + 2.1, XR, V3, 2);
    else lat('der', 17.4, 20.2, f + 0.8, f + 2.2, XR, k % 2 ? V1 : V3, 3);
    lat('der', 22.4, 24.2, f + 0.95, f + 2.2, XR, k % 2 ? V3 : V1, 2);
    lat('der', 26.6, 27.6, f + 1.2, f + 2.2, XR, V3, 1);
    lat('der', 30.2, 32.6, f + 0.8, f + 2.2, XR, k % 3 ? V1 : V2, 3);
  }
  lat('der', 14.2, 18.6, y11 + 1.0, y11 + 2.4, XR, V3, 4);
  lat('der', 22.4, 24.2, y11 + 0.95, y11 + 2.2, XR, V1, 2);
  lat('der', 30.2, 32.6, y11 + 0.9, y11 + 2.2, XR, V1, 3);

  // ---------- LEFT SIDE ----------
  for (let k = 1; k <= 11; k++) {
    const f = piso(k);
    if (k >= 5) {
      lat('izq', 14.6, 16.2, f + 0.95, f + 2.2, XT, V3, 2);
      lat('izq', 18.4, 20.8, f + 0.8, f + 2.2, XT, k % 2 ? V1 : V3, 3);
    }
    lat('izq', 24, 25.6, f + 0.95, f + 2.2, XT, k % 2 ? V3 : V1, 2);
    lat('izq', 29.4, 31.8, f + 0.8, f + 2.2, XT, k % 3 ? V1 : V2, 3);
  }

  // ---------- BACK ----------
  for (let k = 1; k <= 11; k++) {
    const f = piso(k);
    [[4.9, 7.0], [7.9, 10.4], [11.5, 14.0], [14.9, 17.0]].forEach((c, i) => {
      lat('fondo', c[0], c[1], f + 0.8, f + 2.25, ZB, (i + k) % 3 ? V1 : V3, 3);
    });
  }
  pano('fondo', 10.4, 11.5, 0, 2.2, ZB + 0.02, 'metal', 0x6b7072);
  lat('fondo', 1.4, 3.2, piso(2) + 0.8, piso(2) + 2.2, 22, V1, 2);
  lat('fondo', 1.4, 3.2, y3 + 0.8, y3 + 2.2, 22, V1, 2);
}
