export const medidas = { ancho: 16.4, fondo: 21.1, alto: 30.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x5b7698, AZUL_OSC = 0x3d4f66, GRIS_V = 0x8b949b, OSCURO = 0x2b2e33;
  const PANEL = 0x4b4b51, JUNTA = 0x34343a, ALERO = 0x4d504f, ALERO_CL = 0x77796f;
  const METAL = 0x74777b, MARCO = 0x34383d, CLARO = 0x9a9c9c;
  const XI = 0.12, XD = 15.3, ZB = 1.0, ZF = -0.4, ZT = 20.95;
  const YB0 = 3.2, YB1 = 5.2, YG = 16.3, YP = 18.0;

  // Right edge of the tower: leans outwards as it rises
  const R = y => 7.9 + 1.4 * (y - 6.8) / 22.1;

  // ---------- Main volumes ----------
  caja(XI, 8.0, 0, 6.9, 1.35, ZT, 'liso', 0x45474b);
  caja(7.9, XD, 0, 17.6, 1.35, ZT, 'liso', 0x5c5f63);
  caja(7.9, XD, YB1, 17.6, ZB, 1.4, 'liso', 0x3c4046);

  // ---------- Dark panelled base band ----------
  caja(XI, XD + 0.05, YB0, YB1, 0.93, 1.45, 'liso', PANEL);
  for (const y of [3.85, 4.5]) pano('frente', XI, XD + 0.05, y - 0.015, y + 0.015, 0.92, 'liso', JUNTA);
  for (let i = 1; i < 10; i++) {
    const x = XI + i * 1.52;
    pano('frente', x - 0.015, x + 0.015, YB0, YB1, 0.92, 'liso', JUNTA);
  }
  caja(XI, XD + 0.05, YB0 - 0.1, YB0, 0.9, 1.45, 'metal', 0x2f3034);

  // Raised clinic sign
  caja(XI, 4.3, 3.45, 5.1, 0.8, 0.95, 'liso', 0x424248);
  aviso('frente', 0.3, 4.1, 3.75, 4.85, 0.785, 'Clínica 127', { fondo: 0x424248, tinta: 0xe8e8e4 });
  // Drugstore sign with white chevron logo
  aviso('frente', 8.5, 14.6, 3.7, 4.75, 0.905, 'Droguería Colsubsidio', { fondo: PANEL, tinta: 0xf4f4f2 });
  const zl = 0.89;
  cuad([7.65, 4.22, zl], [8.3, 4.72, zl], [8.42, 4.55, zl], [7.98, 4.22, zl], 'liso', 0xf4f4f2);
  cuad([7.65, 4.22, zl], [7.98, 4.22, zl], [8.42, 3.89, zl], [8.3, 3.72, zl], 'liso', 0xf4f4f2);
  cuad([8.08, 4.22, zl], [8.42, 4.44, zl], [8.42, 4.22, zl], [8.42, 4.0, zl], 'liso', 0xf4f4f2);

  // ---------- Ground floor ----------
  caja(XI, XD, 0, 0.18, 1.05, 1.4, 'concreto', 0x77777a);
  // Clinic entrance with light grey portal
  caja(XI, 0.5, 0, YB0, 0.95, 1.4, 'liso', CLARO);
  caja(2.75, 3.15, 0, YB0, 0.95, 1.4, 'liso', CLARO);
  caja(0.5, 2.75, 2.6, YB0, 0.95, 1.4, 'liso', CLARO);
  ventana('frente', 0.5, 2.75, 0.05, 2.6, 1.32, { vidrio: OSCURO, marco: MARCO, nx: 4 });
  // Glazed shopfront
  ventana('frente', 3.2, 6.3, 0.18, 3.08, 1.25, { vidrio: 0x74858c, marco: 0x8a8d8e, nx: 3 });
  caja(6.3, 6.5, 0, YB0, 1.0, 1.4, 'liso', PANEL);
  // Secondary door
  ventana('frente', 6.5, 7.8, 0.05, 2.55, 1.28, { vidrio: 0x3b444b, marco: 0xa0a2a2, nx: 2 });
  pano('frente', 6.5, 7.8, 2.6, 3.1, 1.3, 'vidrio', 0x4c5960);
  caja(7.8, 9.1, 0, YB0, 1.0, 1.4, 'liso', PANEL);
  pano('frente', 7.8, 9.1, 1.58, 1.61, 0.99, 'liso', JUNTA);
  // Drugstore shopfront
  caja(9.1, 14.8, 0, 0.55, 1.05, 1.4, 'concreto', 0x85868a);
  ventana('frente', 9.1, 14.8, 0.55, 3.08, 1.22, { vidrio: 0x7d9292, marco: 0xa3a6a6, nx: 4 });
  pano('frente', 9.1, 14.8, 2.45, 2.51, 1.14, 'metal', 0xa3a6a6);
  caja(14.8, XD, 0, YB0, 1.0, 1.4, 'liso', PANEL);

  // ---------- Recessed glazing below the tower ----------
  caja(XI, 7.95, YB1, 6.85, 1.05, 1.4, 'liso', 0x25272b);
  pano('frente', XI, 7.9, YB1 + 0.05, 6.75, 1.03, 'vidrio', 0x35414c);
  for (let i = 0; i <= 5; i++) {
    const x = XI + 0.05 + i * 1.53;
    caja(x - 0.03, x + 0.03, YB1, 6.8, 0.98, 1.06, 'metal', MARCO);
  }

  // ---------- Projecting glass tower ----------
  const niveles = [
    [6.8, 0.45], [7.75, 0.16], [9.9, 0.4],
    [11.8, 0.16], [12.75, 0.16], [14.65, 0.4],
    [16.55, 0.16], [17.5, 0.16], [19.4, 0.4],
    [21.3, 0.16], [22.25, 0.16], [24.15, 0.4],
    [26.05, 0.16], [27.0, 0.16], [28.9, 0.4]
  ];
  const NX = 7, NZ = 14;
  for (let k = 0; k < niveles.length; k++) {
    const [y, g] = niveles[k];
    const grueso = g > 0.3;
    const s = grueso ? 0.36 : 0.22;
    caja(XI, R(y) + s, y - g / 2, y + g / 2, ZF - s, 21.05, 'metal', ALERO);
    if (grueso) {
      // Lighter lip on the main slab ledges
      pano('frente', XI, R(y) + s, y + g / 2 - 0.12, y + g / 2 - 0.02, ZF - s - 0.01, 'metal', ALERO_CL);
      pano('der', ZF - s, 21.05, y + g / 2 - 0.12, y + g / 2 - 0.02, R(y) + s + 0.01, 'metal', ALERO_CL);
    }
    if (k === niveles.length - 1) break;
    const y1 = niveles[k + 1][0];
    const ra = R(y), rb = R(y1);
    const alta = y1 - y > 1.2;
    caja(XI, ra - 0.05, y, y1, ZF + 0.05, ZT - 0.06, 'liso', 0x3b434d);
    // Front, right side and back skins following the lean
    cuad([XI, y, ZF], [ra, y, ZF], [rb, y1, ZF], [XI, y1, ZF], 'vidrio', alta ? AZUL : 0x526c8d);
    cuad([ra, y, ZF], [ra, y, ZT], [rb, y1, ZT], [rb, y1, ZF], 'vidrio', AZUL_OSC);
    cuad([ra, y, ZT], [XI, y, ZT], [XI, y1, ZT], [rb, y1, ZT], 'vidrio', 0x50657f);
    // Slim mullions
    const m = 0.02;
    for (let i = 1; i <= NX; i++) {
      const xa = XI + (ra - XI) * i / NX - (i === NX ? m : 0);
      const xb = XI + (rb - XI) * i / NX - (i === NX ? m : 0);
      for (const z of [ZF - 0.025, ZT + 0.025])
        cuad([xa - m, y, z], [xa + m, y, z], [xb + m, y1, z], [xb - m, y1, z], 'metal', 0x39485a);
    }
    for (let i = 0; i <= NZ; i++) {
      const z = ZF + 0.03 + (ZT - ZF - 0.06) * i / NZ;
      cuad([ra + 0.025, y, z - m], [ra + 0.025, y, z + m], [rb + 0.025, y1, z + m], [rb + 0.025, y1, z - m], 'metal', 0x2c3743);
    }
  }
  // Left party wall joints
  for (let i = 1; i < 5; i++)
    pano('izq', ZF + i * 4.2, ZF + i * 4.2 + 0.05, 7.1, 28.7, XI - 0.01, 'liso', 0x2f363e);

  // Signs at the top
  aviso('frente', 1.1, 7.7, 27.3, 28.55, ZF - 0.05, 'Clínica 127', { fondo: 0x3f5673, tinta: 0xf6f6f4 });
  const xs = R(28.9) + 0.04;
  aviso('der', 2.6, 14.5, 27.3, 28.55, xs, 'Colsubsidio Clínica 127', { fondo: 0x344359, tinta: 0xf6f6f4 });
  // Yellow chevron logo on the side
  const xl = xs + 0.02;
  cuad([xl, 27.93, 15.9], [xl, 28.55, 15.2], [xl, 28.3, 14.9], [xl, 27.93, 15.4], 'liso', 0xf2b91d);
  cuad([xl, 27.93, 15.9], [xl, 27.93, 15.4], [xl, 27.56, 14.9], [xl, 27.3, 15.2], 'liso', 0xf2b91d);

  // ---------- Tower roof ----------
  techo(XI + 0.1, 9.2, ZF, 20.9, 29.12, 'concreto', 0x85868a);
  baranda('frente', 0.3, 9.2, 29.1, ZF + 0.1, { alto: 0.45, color: 0x8d9194, cada: 1.5 });
  baranda('der', ZF + 0.1, 20.7, 29.1, 9.2, { alto: 0.45, color: 0x8d9194, cada: 1.5 });
  caja(1.2, 6.2, 29.0, 29.75, 7, 15, 'liso', 0x707378);
  for (const x of [0.6, 3.6, 6.8]) for (const z of [1.6, 5.6])
    caja(x - 0.05, x + 0.05, 29.0, 29.9, z - 0.05, z + 0.05, 'metal', 0x55585c);
  for (const z of [1.6, 5.6]) caja(0.4, 7.0, 29.82, 29.92, z - 0.06, z + 0.06, 'metal', 0x55585c);
  for (let i = 0; i < 17; i++) {
    const x = 0.45 + i * 0.4;
    caja(x, x + 0.1, 29.9, 30.08, 1.2, 6.0, 'metal', 0x4a5a78);
  }

  // ---------- Lower right block: glass curtain wall ----------
  const filas = [1.55, 0.85, 1.95, 1.15, 1.2, 1.05, 1.15, 1.05, 1.15];
  let suma = 0;
  for (const f of filas) suma += f;
  const ys = [YB1];
  for (const f of filas) ys.push(ys[ys.length - 1] + f * (YG - YB1) / suma);
  const X0 = 7.95, NC = 5, PW = (XD - X0) / NC;
  pano('frente', X0, XD, YB1, YG, 0.98, 'vidrio', GRIS_V);
  pano('der', ZB, ZT, YB1, YG, XD + 0.02, 'vidrio', 0x9aa2a8);
  for (let i = 0; i <= NC; i++) {
    const x = Math.min(X0 + i * PW, XD - 0.03);
    caja(x - 0.025, x + 0.025, YB1, YG, 0.94, 1.02, 'metal', MARCO);
  }
  for (const y of ys) {
    caja(X0, XD, y - 0.025, y + 0.025, 0.94, 1.02, 'metal', MARCO);
    caja(XD - 0.02, XD + 0.06, y - 0.025, y + 0.025, ZB, ZT, 'metal', MARCO);
  }
  for (let i = 0; i <= 13; i++) {
    const z = ZB + 0.03 + (ZT - ZB - 0.06) * i / 13;
    caja(XD - 0.02, XD + 0.06, YB1, YG, z - 0.025, z + 0.025, 'metal', MARCO);
  }
  // Two open awning sashes
  for (const j of [6, 8]) {
    const xa = X0 + PW + 0.04, xb = xa + PW - 0.08, y0 = ys[j] + 0.05, y1 = ys[j + 1] - 0.03;
    pano('frente', xa, xb, y0, y1, 0.965, 'liso', 0x20242a);
    cuad([xa, y0 + 0.08, 0.45], [xb, y0 + 0.08, 0.45], [xb, y1, 0.95], [xa, y1, 0.95], 'vidrio', 0x9fa8ae);
    cuad([xa, y0, 0.44], [xb, y0, 0.44], [xb, y0 + 0.1, 0.44], [xa, y0 + 0.1, 0.44], 'metal', 0x202327);
    cuad([xa, y0 + 0.04, 0.45], [xa, y0 + 0.04, 0.96], [xa, y1, 0.96], [xa, y1, 0.93], 'metal', 0x2a2e33);
  }
  // Dark projecting frames on the right facade
  caja(XD, XD + 0.22, YB1, 11.2, 6.9, 7.15, 'metal', OSCURO);
  caja(XD, XD + 0.22, 10.9, YG, 5.4, 5.65, 'metal', OSCURO);
  caja(XD, XD + 0.22, 10.9, 11.2, 5.4, 7.15, 'metal', OSCURO);

  // Metal panel parapet
  caja(X0, XD + 0.1, YG, YP, 0.92, 1.2, 'metal', METAL);
  caja(XD - 0.2, XD + 0.1, YG, YP, 1.2, ZT, 'metal', METAL);
  caja(X0, XD + 0.1, YG, YP, ZT - 0.2, ZT + 0.05, 'metal', METAL);
  caja(X0, XD + 0.12, YG - 0.14, YG + 0.04, 0.86, 1.2, 'metal', 0x303338);
  for (const y of [16.87, 17.44]) {
    pano('frente', X0, XD + 0.1, y - 0.015, y + 0.015, 0.91, 'liso', 0x505357);
    pano('der', 0.92, ZT, y - 0.015, y + 0.015, XD + 0.11, 'liso', 0x505357);
  }
  for (let i = 1; i < NC; i++)
    pano('frente', X0 + i * PW - 0.015, X0 + i * PW + 0.015, YG + 0.04, YP, 0.91, 'liso', 0x505357);
  for (let i = 1; i < 13; i++)
    pano('der', ZB + i * 1.53, ZB + i * 1.53 + 0.03, YG, YP, XD + 0.11, 'liso', 0x505357);

  // Block roof, set-back plant volume and louvres
  techo(X0, XD - 0.2, 1.2, ZT - 0.2, 17.62, 'concreto', 0x7d7f82);
  caja(8.2, 13.6, 17.5, 18.45, 2.2, 9.5, 'liso', 0x686c71);
  caja(8.2, 13.8, 18.45, 18.57, 2.0, 9.7, 'metal', 0x43474c);
  for (let i = 0; i < 9; i++)
    caja(9.4 + i * 0.4, 9.5 + i * 0.4, 18.55, 18.8, 2.1, 5.2, 'metal', 0x3b3e43);
  baranda('frente', 10, XD, YP, 1.05, { alto: 0.35, color: 0x9a9da0, cada: 1.5 });

  // ---------- Right side, base ----------
  pano('der', ZB, ZT, YB0, YB1, XD + 0.06, 'liso', PANEL);
  for (const y of [3.85, 4.5]) pano('der', ZB, ZT, y - 0.015, y + 0.015, XD + 0.07, 'liso', JUNTA);
  pano('der', 1.4, ZT, 0, YB0, XD + 0.01, 'liso', 0x55565b);
  for (let i = 0; i < 5; i++) {
    const z = 1.8 + i * 3.8;
    ventana('der', z, z + 2.9, 0.5, 2.95, XD + 0.02, { vidrio: 0x566570, marco: MARCO, nx: 2 });
  }

  // ---------- Back facade ----------
  rejilla(8.2, 15.1, 5.4, 16.2, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZT + 0.01, { vidrio: 0x7b868e, marco: MARCO, nx: 2 });
  }, { margenX: 0.15, margenY: 0.45 });
  rejilla(0.4, 15.1, 0.6, 3.0, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZT + 0.01, { vidrio: 0x56636d, marco: MARCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0.1 });
}
