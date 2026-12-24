export const medidas = { ancho: 15.6, fondo: 22.1, alto: 31.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9805f, LAD2 = 0x9a7152, GRIS = 0x56626d, COP = 0x4b5a69;
  const MARCO = 0xd3d6d6, OSC = 0x2b3136, TUBO = 0x51443c;
  const VID = [0xa9b4ba, 0x8c989f, 0xb9c1c4, 0x76838b, 0x9aa7ae];
  const PB = 2.6, H = 2.5, N = 10;
  const XL = 1.0, XR = 14.5, ZF = 0.25, ZM = 18.0, ZB = 21.8;
  const TL = 0.05, TR = 15.3;
  const YT = PB + 9 * H;      // underside of the projecting top storey
  const YR = PB + N * H;      // roof slab
  const YP = YR + 0.95;       // parapet
  const vid = (i, j) => VID[(i * 3 + j * 2 + ((i * j) % 3)) % VID.length];

  // ---------- main volumes ----------
  caja(XL, XR, 0, YT, ZF, ZM, 'ladrillo', LAD);
  caja(5.2, XR, 0, YT, ZM, ZB, 'ladrillo', LAD);
  // top storey, projecting over both sides
  caja(TL, TR, YT, YR, ZF, ZM, 'ladrillo', LAD);
  caja(5.2, TR, YT, YR, ZM, ZB, 'ladrillo', LAD);
  // soffits
  cuad([TL, YT, ZF], [XL, YT, ZF], [XL, YT, ZM], [TL, YT, ZM], 'concreto', 0x5a5450);
  cuad([XR, YT, ZF], [TR, YT, ZF], [TR, YT, ZB], [XR, YT, ZB], 'concreto', 0x5a5450);

  // ---------- roof and parapets ----------
  techo(TL + 0.2, TR - 0.2, ZF + 0.2, ZM - 0.2, YR + 0.03, 'concreto', 0x8b8a86);
  techo(5.4, TR - 0.2, ZM - 0.2, ZB - 0.2, YR + 0.03, 'concreto', 0x8b8a86);
  const muro = (x0, x1, z0, z1, y) => {
    caja(x0, x1, YR, y, z0, z1, 'ladrillo', LAD);
    caja(x0 - 0.04, x1 + 0.04, y, y + 0.14, z0 - 0.04, z1 + 0.04, 'liso', COP);
  };
  muro(TL, 2.4, ZF, ZF + 0.2, YP);
  muro(2.4, 12.8, ZF, ZF + 0.2, YP + 0.3);
  muro(12.8, TR, ZF, ZF + 0.2, YP);
  muro(TL, TL + 0.2, ZF + 0.2, ZM, YP);
  muro(TR - 0.2, TR, ZF + 0.2, ZB, YP);
  muro(TL + 0.2, 5.4, ZM - 0.2, ZM, YP);
  muro(5.2, 5.4, ZM, ZB, YP);
  muro(5.4, TR - 0.2, ZB - 0.2, ZB, YP);

  // rooftop hut with white gabled roof, and antenna
  const hx0 = 4.6, hx1 = 8.6, hz0 = 4.0, hz1 = 8.0, hy = YR + 1.7, hc = YR + 2.7, hm = 6.6;
  caja(hx0, hx1, YR, hy, hz0, hz1, 'liso', 0xcfd0cc);
  cuad([hx0, hy, hz0], [hm, hc, hz0], [hm, hc, hz1], [hx0, hy, hz1], 'metal', 0xb9bfc2);
  cuad([hx1, hy, hz0], [hm, hc, hz0], [hm, hc, hz1], [hx1, hy, hz1], 'metal', 0xb9bfc2);
  cuad([hx0, hy, hz0], [hx1, hy, hz0], [hm, hc, hz0], [hm, hc, hz0], 'liso', 0xe2e2de);
  cuad([hx0, hy, hz1], [hx1, hy, hz1], [hm, hc, hz1], [hm, hc, hz1], 'liso', 0xe2e2de);
  ventana('frente', 6.0, 7.2, YR + 0.95, YR + 1.6, hz0, { vidrio: 0x59656d, marco: 0xe2e2de });
  caja(6.57, 6.63, YR + 2.6, 31.55, 4.4, 4.46, 'metal', 0x6b6f72);
  caja(5.9, 7.3, 31.2, 31.25, 4.4, 4.46, 'metal', 0x6b6f72);
  caja(6.15, 7.05, 30.85, 30.9, 4.4, 4.46, 'metal', 0x6b6f72);

  // ---------- main facade ----------
  caja(6.85, 8.45, 0, YP + 0.3, 0.08, ZF, 'liso', GRIS);
  const colsF = [[1.45, 3.05, false], [5.15, 6.78, true], [8.52, 10.15, true], [12.25, 13.85, false]];
  for (let i = 0; i < N; i++) {
    const y = PB + i * H;
    colsF.forEach((c, j) => {
      if (i === N - 1 && !c[2]) return; // outer columns are blank on the top storey
      ventana('frente', c[0], c[1], y + 0.9, y + 2.15, ZF, { vidrio: vid(i, j), marco: MARCO, grosor: 0.06, nx: 2, ny: 2 });
      caja(c[0] - 0.05, c[1] + 0.05, y + 0.8, y + 0.88, ZF - 0.08, ZF, 'concreto', 0x927460);
    });
  }
  // downpipes near both corners
  caja(1.12, 1.22, 0, YR + 0.2, ZF - 0.1, ZF, 'metal', TUBO);
  caja(14.2, 14.3, 0, YR + 0.2, ZF - 0.1, ZF, 'metal', TUBO);

  // ground floor: brick to the left, grey base with barred openings to the right
  ventana('frente', 1.45, 3.05, 0.95, 2.1, ZF, { vidrio: 0x5c676e, marco: MARCO, nx: 2 });
  ventana('frente', 4.7, 6.5, 0.95, 2.1, ZF, { vidrio: 0x5c676e, marco: MARCO, nx: 2 });
  caja(8.45, XR, 0, PB, 0.13, ZF, 'liso', 0x66727d);
  [[8.75, 11.1], [11.35, 13.95]].forEach(g => {
    pano('frente', g[0], g[1], 1.0, 2.25, 0.12, 'vidrio', OSC);
    baranda('frente', g[0], g[1], 1.0, 0.1, { alto: 1.25, color: 0xc9cccc, cada: 0.22 });
  });

  // ---------- left side ----------
  // projecting brick bay and grey vertical bands, up to the soffit
  caja(0.68, XL, 0, YT, 2.5, 4.85, 'ladrillo', LAD);
  caja(0.8, XL, 0, YT, 4.85, 6.25, 'liso', GRIS);
  caja(0.8, XL, 0, YT, 12.75, 13.8, 'liso', GRIS);
  const colsI = [[2.8, 4.6, 0.68], [6.35, 8.2, XL], [10.85, 12.65, XL], [13.9, 15.6, XL]];
  for (let i = 0; i < N - 1; i++) {
    const y = PB + i * H;
    colsI.forEach((c, j) => {
      ventana('izq', c[0], c[1], y + 0.65, y + 2.2, c[2], { vidrio: vid(i + 1, j + 1), marco: MARCO, grosor: 0.06, nx: 2, ny: 2 });
    });
  }
  [2.2, 4.8, 7.7, 11.2, 13.8, 16.4].forEach((z, j) => {
    ventana('izq', z - 0.6, z + 0.6, YT + 0.8, YT + 2.15, TL, { vidrio: vid(9, j), marco: MARCO, grosor: 0.06, saliente: 0.04, nx: 2 });
  });
  // ground floor of the left side, with entrance
  ventana('izq', 2.8, 4.6, 0.9, 2.15, 0.68, { vidrio: 0x5c676e, marco: MARCO, nx: 2 });
  ventana('izq', 6.4, 8.2, 0.9, 2.15, XL, { vidrio: 0x5c676e, marco: MARCO, nx: 2 });
  ventana('izq', 9.0, 10.6, 0.05, 2.25, XL, { vidrio: 0x3a444b, marco: OSC, nx: 2 });
  caja(0.35, XL, 2.35, 2.5, 8.7, 10.9, 'concreto', 0x7d8287);
  ventana('izq', 13.95, 15.6, 0.9, 2.15, XL, { vidrio: 0x5c676e, marco: MARCO, nx: 2 });

  // ---------- right side ----------
  caja(XR, XR + 0.2, 0, YT, 5.0, 6.3, 'liso', GRIS);
  caja(XR, XR + 0.2, 0, YT, 14.2, 15.4, 'liso', GRIS);
  const colsD = [[3.2, 4.9], [6.4, 8.1], [12.4, 14.1], [15.5, 17.2]];
  for (let i = 0; i < N - 1; i++) {
    const y = PB + i * H;
    colsD.forEach((c, j) => {
      ventana('der', c[0], c[1], y + 0.8, y + 2.15, XR, { vidrio: vid(i + 2, j), marco: MARCO, grosor: 0.06, nx: 2 });
    });
  }
  [2.4, 5.4, 8.6, 12.0, 15.2, 18.6].forEach((z, j) => {
    ventana('der', z - 0.6, z + 0.6, YT + 0.8, YT + 2.15, TR, { vidrio: vid(8, j), marco: MARCO, grosor: 0.06, nx: 2 });
  });
  colsD.forEach(c => {
    ventana('der', c[0], c[1], 1.0, 2.1, XR, { vidrio: 0x5c676e, marco: MARCO, nx: 2 });
  });

  // ---------- back ----------
  caja(9.2, 10.5, 0, YP, ZB, ZB + 0.15, 'liso', GRIS);
  const colsB = [[6.0, 7.4], [7.75, 9.1], [10.6, 11.95], [12.6, 14.0]];
  for (let i = 0; i < N; i++) {
    const y = PB + i * H;
    colsB.forEach((c, j) => {
      ventana('fondo', c[0], c[1], y + 0.9, y + 2.15, ZB, { vidrio: vid(i, j + 2), marco: MARCO, grosor: 0.06, nx: 2 });
    });
    ventana('fondo', 2.2, 3.8, y + 0.9, y + 2.15, ZM, { vidrio: vid(i, 4), marco: MARCO, grosor: 0.06, nx: 2 });
  }
  ventana('fondo', 6.2, 7.3, 0.05, 2.2, ZB, { vidrio: 0x3a444b, marco: OSC });
  ventana('fondo', 11.0, 13.6, 1.0, 2.1, ZB, { vidrio: 0x5c676e, marco: MARCO, nx: 3 });

  // brick base course on the visible left stretch of the front
  caja(XL, 6.85, 0, 0.45, ZF - 0.06, ZF, 'ladrillo', LAD2);
}
