export const medidas = { ancho: 17.6, fondo: 19.6, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9603f, BR2 = 0x9a5438, BR3 = 0x7f432f, TAN = 0xb57f50;
  const NEGRO = 0x1b1c1e, REJA = 0x17181a, VID = 0x42585a, VIDC = 0x7f9995, ROOF = 0x77726b;
  const XR = 17.5;   // right wall of the front volume
  const XM = 16.5;   // right wall of the set-back middle and rear volumes
  const XB = 13.2;   // joint between main front and recessed right bay
  const ZR = 0.6;    // set-back of the right bay
  const D = 0.3;     // thickness of the front skin (window reveals)
  const ZS = 6, ZA = 14.5, ZF = 19.5;

  // ---------- massing ----------
  caja(0, XB, 0, 9.9, D, ZA, 'ladrillo', BR);
  caja(XB, XR, 0, 9.9, ZR + D, ZS, 'ladrillo', BR);
  caja(XB, XM, 0, 9.9, ZS, ZA, 'ladrillo', BR);
  caja(0, XM, 0, 6.4, ZA, ZF, 'ladrillo', TAN);

  // ---------- front skin with real openings ----------
  // fills [x0,x1] except the listed openings
  const relleno = (x0, x1, y0, y1, z0, z1, huecos, color) => {
    let x = x0;
    for (const h of huecos) {
      if (h[0] - x > 0.01) caja(x, h[0], y0, y1, z0, z1, 'ladrillo', color);
      x = h[1];
    }
    if (x1 - x > 0.01) caja(x, x1, y0, y1, z0, z1, 'ladrillo', color);
  };

  const cortina = (a0, a1, y0, y1, z) => {
    pano('frente', a0, a1, y0, y1, z - 0.02, 'metal', NEGRO);
    const n = Math.round((y1 - y0) / 0.2);
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.5) * (y1 - y0) / n;
      caja(a0, a1, y - 0.02, y + 0.02, z - 0.06, z, 'metal', 0x2c2e31);
    }
  };

  const fachada = (x0, x1, z, altas, medias, bajas) => {
    const zc = z + D;
    // ground floor
    relleno(x0, x1, 0, 2.45, z, zc, bajas, BR);
    for (const b of bajas) {
      if (b[2] > 0) caja(b[0], b[1], 0, b[2], z, zc, 'ladrillo', BR);
      if (b[3]) {
        pano('frente', b[0], b[1], b[2], 2.45, zc - 0.02, 'metal', 0x141517);
        caja(b[0], b[0] + 0.07, 0, 2.45, zc - 0.08, zc, 'metal', 0x303236);
        caja(b[1] - 0.07, b[1], 0, 2.45, zc - 0.08, zc, 'metal', 0x303236);
        caja(b[1] - 0.2, b[1] - 0.14, 0.95, 1.2, zc - 0.1, zc, 'metal', 0x8a8c8e);
      } else cortina(b[0], b[1], b[2], 2.45, zc);
    }
    // second floor
    caja(x0, x1, 2.45, 3.7, z, zc, 'ladrillo', BR);
    relleno(x0, x1, 3.7, 5.2, z, zc, medias, BR);
    caja(x0, x1, 5.2, 6.35, z, zc, 'ladrillo', BR);
    for (const m of medias) {
      ventana('frente', m[0], m[1], 3.7, 5.2, zc, {vidrio: VID, marco: NEGRO, nx: m[2] ? 8 : 3, ny: m[2] ? 5 : 1, grosor: m[2] ? 0.04 : 0.06});
      caja(m[0] - 0.05, m[1] + 0.05 , 3.6, 3.7, z - 0.05, zc, 'ladrillo', BR3);
    }
    // third floor: piers in front, window bays slightly recessed
    const bahias = altas.map(a => [a[0] - 0.12, a[1] + 0.12]);
    relleno(x0, x1, 6.35, 9.8, z, zc, bahias, BR);
    altas.forEach((a, i) => {
      const b = bahias[i], zp = z + 0.12;
      caja(b[0], b[1], 6.35, 7.05, zp, zc, 'ladrillo', BR2);
      caja(b[0], b[1], 8.45, 9.0, zp, zc, 'ladrillo', BR2);
      caja(b[0], b[1], 9.68, 9.8, zp, zc, 'ladrillo', BR2);
      caja(b[0], a[0], 7.05, 8.45, zp, zc, 'ladrillo', BR2);
      caja(a[1], b[1], 7.05, 8.45, zp, zc, 'ladrillo', BR2);
      caja(b[0], a[0], 9.0, 9.68, zp, zc, 'ladrillo', BR2);
      caja(a[1], b[1], 9.0, 9.68, zp, zc, 'ladrillo', BR2);
      caja(b[0], b[1], 6.97, 7.05, z + 0.04, zc, 'ladrillo', BR3);
      ventana('frente', a[0], a[1], 7.05, 8.45, zc, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1, grosor: 0.06});
      ventana('frente', a[0], a[1], 9.0, 9.68, zc, {vidrio: VIDC, marco: NEGRO, nx: 4, ny: 1, grosor: 0.06});
      // central ventilation louvres
      const w = a[1] - a[0], l0 = a[0] + w * (a[2] ? 0.5 : 0.36), l1 = a[0] + w * (a[2] ? 0.7 : 0.64);
      caja(l0, l1, 9.05, 9.63, zc - 0.05, zc, 'metal', 0x25282a);
      for (let k = 0; k < 4; k++) caja(l0, l1, 9.12 + k * 0.13, 9.15 + k * 0.13, zc - 0.08, zc, 'metal', 0x3b3f41);
    });
    // cornice
    caja(x0, x1, 9.8, 10.2, z, zc, 'ladrillo', BR);
    caja(x0, x1, 9.84, 9.92, z - 0.05, z, 'ladrillo', BR3);
    // string course with brick dentils
    caja(x0, x1, 6.02, 6.12, z - 0.07, z, 'ladrillo', BR3);
    const n = Math.floor((x1 - x0) / 0.3);
    for (let i = 0; i < n; i++) {
      const c = x0 + (i + 0.5) * (x1 - x0) / n;
      caja(c - 0.07, c + 0.07, 6.12, 6.2, z - 0.05, z, 'ladrillo', BR3);
    }
  };

  fachada(0, XB, 0,
    [[0.3, 2.75], [3.6, 5.6], [6.5, 8.9], [9.8, 12.2]],
    [[0.25, 2.7, 0], [3.55, 5.55, 1], [6.45, 8.85, 1], [9.75, 12.15, 0]],
    [[0.12, 0.7, 0, 1], [1.1, 4.45, 0, 0], [4.9, 5.7, 0, 1], [6.2, 8.85, 0.85, 0], [9.6, 12.5, 0, 0]]);
  fachada(XB, XR, ZR,
    [[13.9, 16.7, 1]],
    [[13.85, 16.7, 1]],
    [[13.5, 16.75, 0, 0]]);

  // ---------- parapets and copings ----------
  const petoZ = (x0, x1, z0, z1) => caja(x0, x1, 9.9, 10.2, z0, z1, 'ladrillo', BR);
  petoZ(0, 0.25, D, ZA);
  petoZ(XR - 0.25, XR, ZR + D, ZS);
  petoZ(XM - 0.25, XM, ZS, ZA);
  petoZ(XM - 0.25, XR - 0.25, ZS - 0.25, ZS);
  petoZ(0.25, XM - 0.25, ZA - 0.25, ZA);
  const COP = 0x84503d;
  caja(0, XB + 0.1, 10.2, 10.4, -0.1, 0.35, 'ladrillo', COP);
  caja(XB - 0.25, XB + 0.1, 10.2, 10.4, 0.35, ZR + 0.35, 'ladrillo', COP);
  petoZ(XB - 0.25, XB, D, ZR + D);
  caja(XB + 0.1, 17.6, 10.2, 10.4, ZR - 0.1, ZR + 0.35, 'ladrillo', COP);
  caja(XR - 0.3, 17.6, 10.2, 10.4, ZR + 0.35, ZS + 0.1, 'ladrillo', COP);
  caja(XM - 0.3, XR - 0.3, 10.2, 10.4, ZS - 0.3, ZS + 0.1, 'ladrillo', COP);
  caja(XM - 0.3, XM + 0.1, 10.2, 10.4, ZS + 0.1, ZA + 0.1, 'ladrillo', COP);
  caja(0, 0.3, 10.2, 10.4, 0.35, ZA + 0.1, 'ladrillo', COP);
  caja(0.3, XM - 0.3, 10.2, 10.4, ZA - 0.3, ZA + 0.1, 'ladrillo', COP);

  // roof surfaces
  techo(0.25, XB, D, ZA - 0.25, 9.93, 'concreto', ROOF);
  techo(XB, XM - 0.25, ZR + D, ZA - 0.25, 9.93, 'concreto', ROOF);
  techo(XM - 0.25, XR - 0.25, ZR + D, ZS - 0.25, 9.93, 'concreto', ROOF);

  // rear annex top
  caja(XM - 0.2, XM + 0.08, 6.4, 6.65, ZA, ZF, 'ladrillo', BR3);
  caja(0, 0.2, 6.4, 6.65, ZA, ZF, 'ladrillo', BR3);
  caja(0, XM + 0.08, 6.4, 6.65, ZF - 0.2, ZF + 0.08, 'ladrillo', BR3);
  techo(0.2, XM - 0.2, ZA, ZF - 0.2, 6.43, 'concreto', ROOF);

  // ---------- right side ----------
  caja(XR, XR + 0.07, 6.02, 6.12, ZR - 0.07, ZS, 'ladrillo', BR3);
  caja(XR, XR + 0.05, 9.84, 9.92, ZR, ZS, 'ladrillo', BR3);
  caja(XM, XM + 0.07, 6.02, 6.12, ZS, ZA, 'ladrillo', BR3);
  caja(XM, XM + 0.05, 9.84, 9.92, ZS, ZA, 'ladrillo', BR3);
  for (let i = 0; i < 17; i++) {
    const c = ZR + 0.2 + i * 0.31;
    caja(XR, XR + 0.05, 6.12, 6.2, c - 0.07, c + 0.07, 'ladrillo', BR3);
  }
  for (let i = 0; i < 27; i++) {
    const c = ZS + 0.2 + i * 0.31;
    caja(XM, XM + 0.05, 6.12, 6.2, c - 0.07, c + 0.07, 'ladrillo', BR3);
  }
  const vDer = (z0, z1, y0, y1, nx, ny) => {
    ventana('der', z0, z1, y0, y1, XM, {vidrio: VID, marco: NEGRO, nx, ny});
    caja(XM, XM + 0.09, y0 - 0.1, y0, z0 - 0.08, z1 + 0.08, 'ladrillo', BR3);
  };
  ventana('der', 3.5, 4.5, 7.05, 8.45, XR, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(XR, XR + 0.08, 6.95, 7.05, 3.42, 4.58, 'ladrillo', BR3);
  vDer(7.2, 10.0, 7.05, 8.6, 3, 1);
  vDer(11.6, 13.0, 7.05, 8.6, 2, 1);
  vDer(7.2, 10.0, 3.8, 5.2, 6, 4);
  vDer(11.6, 13.0, 3.8, 5.2, 3, 4);
  vDer(16.2, 17.8, 3.8, 5.2, 2, 1);
  // dark ground-floor openings on the side
  const oscuro = (z0, z1) => {
    caja(XM, XM + 0.05, 0, 2.45, z0, z1, 'metal', NEGRO);
    for (let i = 0; i < 11; i++) caja(XM + 0.05, XM + 0.08, 0.15 + i * 0.21, 0.19 + i * 0.21, z0, z1, 'metal', 0x2c2e31);
  };
  oscuro(7.2, 12.6);
  oscuro(16.4, 17.5);

  // ---------- back ----------
  rejilla(0.4, XM - 0.4, 7.05, 8.45, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZA, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  rejilla(0.4, XM - 0.4, 3.8, 5.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  rejilla(0.4, XM - 0.4, 1.0, 2.3, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) caja(a0 + 0.4, a1 - 0.4, 0, 2.3, ZF, ZF + 0.05, 'metal', NEGRO);
    else ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0});

  // ---------- rental banner ----------
  const AM = 0xd9cf62, TI = 0x25261c;
  caja(6.3, 10.05, 5.88, 6.8, -0.11, 0, 'liso', AM);
  aviso('frente', 6.33, 10.02, 6.36, 6.78, -0.125, 'SE ARRIENDA EDIFICIO', {fondo: AM, tinta: TI});
  aviso('frente', 6.33, 8.5, 6.13, 6.36, -0.125, '322 733 79 79', {fondo: AM, tinta: TI});
  aviso('frente', 6.33, 8.5, 5.9, 6.13, -0.125, '316 151 79 11', {fondo: AM, tinta: TI});
  aviso('frente', 8.5, 10.02, 5.98, 6.36, -0.125, 'COMERCIAL', {fondo: AM, tinta: TI});

  // ---------- floodlights, street plate, downpipe ----------
  for (const x of [3.12, 12.7]) {
    caja(x - 0.04, x + 0.04, 5.55, 5.7, -0.2, 0, 'metal', 0x4a4c4e);
    cuad([x - 0.2, 5.55, -0.32], [x + 0.2, 5.55, -0.32], [x + 0.2, 5.95, -0.12], [x - 0.2, 5.95, -0.12], 'metal', 0x6d7478);
    caja(x - 0.2, x + 0.2, 5.55, 5.95, -0.12, 0, 'metal', 0x55585a);
    caja(x - 0.13, x + 0.13, 5.22, 5.36, -0.15, 0, 'metal', 0xc9c4b4);
  }
  caja(16.98, 17.36, 3.05, 3.32, ZR - 0.03, ZR, 'liso', 0x1f7a52);
  caja(0.03, 0.12, 0, 9.8, -0.09, 0, 'metal', 0x3a2f2b);

  // ---------- front railing on low brick wall ----------
  const ZV = -1.2, HV = 2.3;
  const tramo = (x0, x1, base) => {
    if (base > 0) caja(x0, x1, 0, base, ZV - 0.1, ZV + 0.1, 'ladrillo', BR2);
    baranda('frente', x0, x1, base, ZV, {alto: HV - base, color: REJA, cada: 0.16});
    caja(x0, x1, HV - 0.32, HV - 0.27, ZV - 0.03, ZV + 0.03, 'metal', REJA);
    caja(x0, x1, base + 0.1, base + 0.15, ZV - 0.03, ZV + 0.03, 'metal', REJA);
    const n = Math.max(1, Math.round((x1 - x0) / 0.32));
    for (let i = 0; i < n; i++) {
      const c = x0 + (i + 0.5) * (x1 - x0) / n;
      caja(c - 0.012, c + 0.012, HV - 0.05, HV + 0.13, ZV - 0.012, ZV + 0.012, 'metal', REJA);
    }
  };
  tramo(0.05, 5.8, 0);
  tramo(5.8, 9.5, 0.45);
  tramo(9.5, 13.3, 0);
  tramo(13.3, 17.5, 0.45);
  for (const x of [0.05, 2.9, 5.8, 9.5, 11.4, 13.3, 17.5]) {
    caja(x - 0.05, x + 0.05, 0, HV + 0.15, ZV - 0.05, ZV + 0.05, 'metal', REJA);
  }
  // side returns tie the railing back to the building
  caja(0, 0.12, 0, 0.45, ZV, 0, 'ladrillo', BR2);
  baranda('izq', ZV, 0, 0.45, 0.06, {alto: HV - 0.45, color: REJA, cada: 0.16});
  caja(XR - 0.12, XR, 0, 0.45, ZV, ZR, 'ladrillo', BR2);
  baranda('der', ZV, ZR, 0.45, XR - 0.06, {alto: HV - 0.45, color: REJA, cada: 0.16});
}
