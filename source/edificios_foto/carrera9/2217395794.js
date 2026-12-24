export const medidas = { ancho: 18.7, fondo: 26.5, alto: 31.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8f9490, GRIS2 = 0x868b87, JUNTA = 0x666b68, LAD = 0xb87850, LAD2 = 0xa96c48;
  const AZUL = 0x2b3f8c, AZUL2 = 0x223374, MARCO = 0xc9ccca, ACERO = 0xb4b9ba, LOSA = 0x9c9a94, CUB = 0x77787a;
  const N = 12, B = 1.0, H = 2.45, R = B + N * H; // R = 30.4
  const T = 31.2, TI = 30.15, PI = 30.75;
  const ZF = 0.5, ZB = 26.1, XD = 17.6, XR = 16.2, XG = 16.9;
  const piso = i => B + i * H;
  const vid = (i, k) => [0x71838e, 0x94a2a8, 0x5c6c77, 0xaeb7b8][(i * 3 + k * 5 + ((i * k) % 3)) % 4];

  // ---------- main volumes ----------
  caja(7.7, XR, 0, R, ZF, ZB, 'concreto', GRIS);
  caja(5.2, 7.7, 0, R, 1.9, 24.8, 'concreto', GRIS);
  // oblique corners, front and back
  cuad([5.2, 0, 1.9], [7.7, 0, ZF], [7.7, T, ZF], [5.2, T, 1.9], 'concreto', GRIS2);
  cuad([5.2, 0, 24.8], [7.7, 0, ZB], [7.7, T, ZB], [5.2, T, 24.8], 'concreto', GRIS2);
  cuad([5.2, R, 1.9], [7.7, R, ZF], [7.7, R, 1.9], [6.45, R, 1.9], 'concreto', CUB);
  cuad([5.2, R, 24.8], [7.7, R, ZB], [7.7, R, 24.8], [6.45, R, 24.8], 'concreto', CUB);
  // lower left wing, with its recessed centre
  caja(0, 5.2, 0, TI, 1.9, 7.5, 'concreto', GRIS);
  caja(0.9, 5.2, 0, TI, 7.5, 19.2, 'concreto', GRIS2);
  caja(0, 5.2, 0, TI, 19.2, 24.8, 'concreto', GRIS);
  // brick bodies of the right side facade
  caja(XR, XG, 0, R, ZF, 7.0, 'concreto', GRIS);
  caja(XG, XD, 0, R, ZF, 7.0, 'ladrillo', LAD);
  caja(XR, XG, 0, R, 19.6, ZB, 'concreto', GRIS);
  caja(XG, XD, 0, R, 19.6, ZB, 'ladrillo', LAD);
  caja(XR, XD + 0.1, 0, 31.5, 12.8, 13.8, 'ladrillo', LAD);

  // ---------- roof and parapets ----------
  techo(5.2, XR, 1.9, 24.8, R + 0.02, 'concreto', CUB);
  techo(0.9, 5.2, 1.9, 24.8, TI + 0.02, 'concreto', CUB);
  caja(7.7, XG, R, T, ZF, ZF + 0.2, 'concreto', GRIS);
  caja(7.7, XG, R, T, ZB - 0.2, ZB, 'concreto', GRIS);
  caja(XG, XD, R, T, ZF, ZF + 0.2, 'ladrillo', LAD);
  caja(XG, XD, R, T, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(XD - 0.2, XD, R, T, ZF + 0.2, 7.0, 'ladrillo', LAD);
  caja(XD - 0.2, XD, R, T, 19.6, ZB - 0.2, 'ladrillo', LAD);
  caja(XR, XD - 0.2, R, T, 6.8, 7.0, 'ladrillo', LAD);
  caja(XR, XD - 0.2, R, T, 19.6, 19.8, 'ladrillo', LAD);
  caja(XR - 0.2, XR, R, T - 0.2, 7.0, 19.6, 'concreto', GRIS);
  caja(5.2, 5.4, R, T, 1.9, 24.8, 'concreto', GRIS);
  caja(0, 5.2, TI, PI, 1.9, 2.1, 'concreto', GRIS);
  caja(0, 5.2, TI, PI, 24.6, 24.8, 'concreto', GRIS);
  caja(0, 0.2, TI, PI, 2.1, 7.5, 'concreto', GRIS);
  caja(0, 0.2, TI, PI, 19.2, 24.6, 'concreto', GRIS);
  caja(0.9, 1.1, TI, PI, 7.5, 19.2, 'concreto', GRIS);
  caja(0.2, 1.1, TI, PI, 7.3, 7.5, 'concreto', GRIS);
  caja(0.2, 1.1, TI, PI, 19.2, 19.4, 'concreto', GRIS);
  caja(8.5, 11.5, R, 31.3, 11.0, 15.0, 'concreto', GRIS2);

  // ---------- horizontal joints of the grey panels ----------
  const e = 0.012, h = 0.035;
  for (let i = 0; i < N; i++) {
    for (const d of [0, 0.78]) {
      const y = piso(i) + d;
      pano('frente', 7.7, XG, y, y + h, ZF - e, 'liso', JUNTA);
      pano('fondo', 7.7, XG, y, y + h, ZB + e, 'liso', JUNTA);
      pano('frente', 0, 5.2, y, y + h, 1.9 - e, 'liso', JUNTA);
      pano('fondo', 0, 5.2, y, y + h, 24.8 + e, 'liso', JUNTA);
      pano('izq', 1.9, 7.5, y, y + h, -e + 0.002, 'liso', JUNTA);
      pano('izq', 19.2, 24.8, y, y + h, -e + 0.002, 'liso', JUNTA);
      cuad([5.2, y, 1.885], [7.7, y, ZF - 0.015], [7.7, y + h, ZF - 0.015], [5.2, y + h, 1.885], 'liso', JUNTA);
    }
  }
  pano('frente', 7.7, XG, R, R + h, ZF - e, 'liso', JUNTA);

  // ---------- blue vertical strips ----------
  pano('frente', 10.9, 11.55, B, R - 0.25, ZF - 0.03, 'liso', AZUL);
  pano('frente', 3.5, 4.15, B, TI - 0.2, 1.87, 'liso', AZUL);
  pano('fondo', 10.9, 11.55, B, R - 0.25, ZB + 0.03, 'liso', AZUL);
  pano('fondo', 3.5, 4.15, B, TI - 0.2, 24.83, 'liso', AZUL);

  // ---------- windows of the grey faces ----------
  for (let i = 0; i < N; i++) {
    const f = piso(i), y0 = f + (i === 0 ? 0.15 : 0.88), y1 = f + 2.15;
    ventana('frente', 8.1, 9.55, y0, y1, ZF, { vidrio: vid(i, 1), marco: MARCO, nx: 2 });
    ventana('frente', 13.9, 14.95, y0, y1, ZF, { vidrio: vid(i, 2), marco: MARCO, nx: 2 });
    ventana('frente', 0.8, 2.2, y0, y1, 1.9, { vidrio: vid(i, 3), marco: MARCO, nx: 2 });
    ventana('frente', 10.95, 11.5, f + 1.4, f + 2.15, ZF - 0.03, { vidrio: vid(i, 4), marco: MARCO, grosor: 0.05 });
    ventana('frente', 3.55, 4.1, f + 1.4, f + 2.15, 1.87, { vidrio: vid(i, 5), marco: MARCO, grosor: 0.05 });
    // back, inferred with the same rhythm
    ventana('fondo', 8.1, 9.55, y0, y1, ZB, { vidrio: vid(i, 2), marco: MARCO });
    ventana('fondo', 13.9, 14.95, y0, y1, ZB, { vidrio: vid(i, 3), marco: MARCO });
    ventana('fondo', 0.8, 2.2, y0, y1, 24.8, { vidrio: vid(i, 1), marco: MARCO });
    // left side, inside the recess
    ventana('izq', 9.6, 10.8, f + 0.88, y1, 0.9, { vidrio: vid(i, 4), marco: MARCO });
    ventana('izq', 15.9, 17.1, f + 0.88, y1, 0.9, { vidrio: vid(i, 6), marco: MARCO });
  }

  // ---------- right side facade: brick with blue panels ----------
  const XP = XD + 0.18;
  const enPanel = i => i === 3 || i === 4 || i === 6 || i === 7 || i === 9 || i === 10;
  for (let s = 0; s < 2; s++) {
    const seg = (a, b) => s === 0 ? [a, b] : [26.6 - b, 26.6 - a];
    const [p0, p1] = seg(0.95, 4.7);
    for (const i of [3, 6, 9]) {
      caja(XD, XP, piso(i) + 0.2, piso(i + 1) + 2.4, p0, p1, 'liso', AZUL);
    }
    for (let i = 0; i < N; i++) {
      const f = piso(i), p = enPanel(i) ? XP : XD;
      const [a0, a1] = seg(1.4, 2.65), [b0, b1] = seg(3.65, 4.25), [c0, c1] = seg(5.1, 6.25);
      ventana('der', a0, a1, f + 0.85, f + 2.15, p, { vidrio: vid(i, 1 + s), marco: MARCO, nx: 2 });
      ventana('der', b0, b1, f + 1.35, f + 2.15, p, { vidrio: vid(i, 3 + s), marco: MARCO, grosor: 0.05 });
      ventana('der', c0, c1, f + 0.85, f + 2.15, XD, { vidrio: vid(i, 6 + s), marco: MARCO, nx: 2 });
    }
  }

  // ---------- recessed balconies ----------
  const azulB = i => i === 2 || (i % 2 === 1 && i > 1);
  for (const [z0, z1] of [[7.0, 12.8], [13.8, 19.6]]) {
    caja(XR, XD, 0, B, z0, z1, 'concreto', 0xb5b4ae);
    for (let i = 0; i < N; i++) {
      const f = piso(i);
      ventana('der', z0 + 0.5, z1 - 0.5, f + 0.05, f + 2.1, XR, { vidrio: vid(i, z0 > 10 ? 2 : 5), marco: MARCO, nx: 4 });
      if (i > 0) caja(XR, XD, f - 0.2, f, z0, z1, 'concreto', LOSA);
      let base = f;
      if (azulB(i)) {
        const zm = z0 + 3.5;
        caja(XD - 0.02, XD + 0.2, f - 0.35, f + 0.42, z0, z1, 'liso', AZUL);
        caja(XD, XD + 0.18, f + 0.42, f + 0.78, z0 + 1.0, zm, 'liso', AZUL);
        base = f + 0.42;
      } else if (i > 1) {
        caja(XD - 0.05, XD + 0.08, f - 0.28, f + 0.35, z0, z1, 'ladrillo', LAD2);
        base = f + 0.35;
      } else if (i === 1) {
        caja(XD - 0.05, XD + 0.06, f - 0.3, f + 0.08, z0, z1, 'ladrillo', LAD2);
        base = f + 0.08;
      }
      // tubular handrails
      const x0 = XD - 0.02, x1 = XD + 0.03;
      caja(x0, x1, f + 1.02, f + 1.08, z0, z1, 'metal', ACERO);
      caja(x0, x1, f + 0.8, f + 0.84, z0, z1, 'metal', ACERO);
      if (i < 2) caja(x0, x1, f + 0.5, f + 0.54, z0, z1, 'metal', ACERO);
      for (let k = 0; k < 3; k++) {
        const z = z0 + 0.6 + k * (z1 - z0 - 1.2) / 2;
        caja(x0, x1, base, f + 1.02, z - 0.025, z + 0.025, 'metal', ACERO);
      }
    }
    // blue pergola over the top balcony
    caja(XD - 0.1, XD + 0.1, R - 0.3, R, z0, z1, 'liso', AZUL2);
    caja(XR, XR + 0.12, R - 0.3, R, z0, z1, 'liso', AZUL2);
    for (let k = 0; k < 8; k++) {
      const z = z0 + 0.4 + k * (z1 - z0 - 0.8) / 7;
      caja(XR + 0.12, XD - 0.1, R - 0.24, R - 0.03, z - 0.06, z + 0.06, 'liso', AZUL2);
    }
  }
}
