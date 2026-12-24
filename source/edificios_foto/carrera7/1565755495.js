export const medidas = { ancho: 42.8, fondo: 39.6, alto: 31.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb9b6b0, BORDE = 0xa19e98, BLANCO = 0xdddbdd, LOSA = 0xc9c7c5;
  const VID = 0x55616b, VID2 = 0x8c989e, MARCO = 0xd6d5d0, OSC = 0x59616a;
  const Y0 = 4.0, H = 2.8, N = 9, TOP = Y0 + H * N;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Street podium ----------
  caja(0.5, 42.4, 0, 3.9, 0, 15.1, 'concreto', BLANCO);
  // cantilevered planters on both sides of the entrance
  const vuelos = [[0.5, 20.2], [24.0, 42.4]];
  for (const [a, b] of vuelos) {
    caja(a, b, 3.55, 4.4, -0.9, 0.5, 'concreto', BLANCO);
    cuad([a, 3.55, -0.9], [b, 3.55, -0.9], [b, 3.25, 0], [a, 3.25, 0], 'liso', LOSA);
    cuad([a, 3.55, -0.9], [a, 3.55, 0], [a, 3.25, 0], [a, 3.25, 0], 'liso', LOSA);
    cuad([b, 3.55, -0.9], [b, 3.55, 0], [b, 3.25, 0], [b, 3.25, 0], 'liso', LOSA);
    baranda('frente', a + 0.1, b - 0.1, 4.4, 0.35, {alto: 0.8, color: 0xb8c0c2, vidrio: 0xb9c8c8});
  }
  // side parapets of the terrace
  caja(0.5, 0.75, 3.9, 4.4, 0.5, 15.1, 'concreto', BLANCO);
  caja(42.15, 42.4, 3.9, 4.4, 0.5, 15.1, 'concreto', BLANCO);

  // long barred garage vents with white panels below
  for (const s of [1.2, 24.9]) {
    for (let k = 0; k < 5; k++) {
      const a = s + k * 3.5, b = a + 2.6;
      ventana('frente', a, b, 2.3, 2.88, 0, {vidrio: 0x14171b, marco: 0x7b828a, grosor: 0.06, saliente: 0.07});
      for (let m = 1; m < 10; m++) {
        const x = a + 0.26 * m;
        pano('frente', x - 0.035, x + 0.035, 2.34, 2.84, -0.045, 'metal', 0x7b828a);
      }
      caja(a - 0.06, b + 0.06, 1.55, 2.27, -0.16, 0, 'liso', 0xe4e2e4);
      soffit(a - 0.06, b + 0.06, -0.16, 0, 1.55, LOSA);
    }
  }

  // entrance
  caja(20.2, 24.0, 3.9, 4.55, 0, 0.5, 'concreto', BLANCO);
  caja(20.95, 23.25, 0, 2.6, -0.05, 0, 'metal', 0x6b7178);
  pano('frente', 21.05, 23.15, 0.05, 2.5, -0.065, 'metal', 0x858b92);
  for (let k = 1; k < 7; k++) {
    pano('frente', 21.05 + k * 0.3 - 0.015, 21.05 + k * 0.3 + 0.015, 0.05, 2.5, -0.08, 'metal', 0x5c6269);
  }
  aviso('frente', 21.2, 23.0, 3.4, 3.85, -0.03, 'EL VIREY', {fondo: BLANCO, tinta: 0x3a3a3c});
  aviso('frente', 21.5, 22.7, 3.0, 3.36, -0.03, '89-90', {fondo: BLANCO, tinta: 0x3a3a3c});

  // ---------- Tower volumes ----------
  const XL = 3.4, A = 12.4, B1 = 15.7, B2 = 22.5, C = 25.8, D = 34.9, XR = 36.9, ZB = 38;
  caja(XL, XR, 0, TOP, 14.3, ZB, 'concreto', GRIS);
  caja(XL, A, 3.8, TOP, 12.5, 14.3, 'concreto', GRIS);
  caja(C, D, 3.8, TOP, 12.5, 14.3, 'concreto', GRIS);
  caja(A, B1, 3.8, TOP, 12.95, 14.3, 'concreto', GRIS);
  caja(B2, C, 3.8, TOP, 12.95, 14.3, 'concreto', GRIS);
  caja(D, XR, 3.8, TOP - 0.5, 13.3, 14.3, 'concreto', GRIS);

  // narrow opening sash, drawn as two white mullions
  const hojas = (a0, a1, y0, y1, p, izquierda) => {
    const m = izquierda ? a0 + 0.28 : a1 - 0.28;
    const n = izquierda ? a0 + 0.56 : a1 - 0.56;
    for (const x of [m, n]) pano('frente', x - 0.025, x + 0.025, y0 + 0.05, y1 - 0.05, p - 0.05, 'liso', MARCO);
  };

  // ---------- Three-column bays with the checkerboard of deep frames ----------
  const crujia = (x0, x1, izquierda) => {
    const w = (x1 - x0) / 3;
    for (let i = 0; i < N; i++) {
      const y = Y0 + i * H;
      for (let j = 0; j < 3; j++) {
        const a = x0 + j * w, b = a + w;
        const hondo = i === N - 1 || (i > 0 && (i + j) % 2 === 1);
        const vid = (i * 3 + j * 5) % 4 === 0 ? VID2 : VID;
        const zf = hondo ? 11.95 : 12.3;
        caja(a, b, y, y + 0.68, zf, 12.5, 'concreto', GRIS);
        soffit(a, b, zf, 12.5, y, BORDE);
        caja(a, b, y + 0.66, y + 0.75, zf - 0.07, 12.5, 'liso', BORDE);
        if (hondo) {
          caja(a, a + 0.22, y + 0.75, y + 2.5, zf, 12.5, 'concreto', GRIS);
          caja(b - 0.22, b, y + 0.75, y + 2.5, zf, 12.5, 'concreto', GRIS);
          caja(a, b, y + 2.5, y + H, zf, 12.5, 'concreto', GRIS);
          soffit(a, b, zf, 12.5, y + 2.5, BORDE);
        }
        const m = hondo ? 0.24 : 0.14;
        ventana('frente', a + m, b - m, y + 0.77, y + 2.48, 12.5, {vidrio: vid, marco: MARCO, grosor: 0.06});
        hojas(a + m, b - m, y + 0.77, y + 2.48, 12.5, izquierda);
      }
    }
    // crown
    caja(x0 - 0.12, x1 + 0.12, TOP, TOP + 0.55, 11.8, 14.6, 'concreto', GRIS);
    soffit(x0 - 0.12, x1 + 0.12, 11.8, 12.5, TOP, BORDE);
    caja(x0 - 0.14, x1 + 0.14, TOP + 0.55, TOP + 0.65, 11.72, 14.6, 'liso', 0x77766f);
  };
  crujia(XL, A, true);
  crujia(C, D, false);

  // ---------- Recessed centre: windows and paired balconies ----------
  const xm = (B1 + B2) / 2;
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    for (const [a, b, iz] of [[A, B1, true], [B2, C, false]]) {
      ventana('frente', a + 0.12, b - 0.12, y + 0.72, y + 2.5, 12.95,
        {vidrio: (i + (iz ? 1 : 0)) % 3 === 0 ? VID2 : VID, marco: MARCO, grosor: 0.06});
      hojas(a + 0.12, b - 0.12, y + 0.72, y + 2.5, 12.95, iz);
      caja(a, b, y + 0.58, y + 0.7, 12.83, 12.95, 'liso', BORDE);
    }
    // balcony tray
    caja(B1, B2, y - 0.3, y + 0.45, 12.4, 14.3, 'concreto', GRIS);
    soffit(B1, B2, 12.4, 14.3, y - 0.3, BORDE);
    caja(B1 - 0.06, B2 + 0.06, y + 0.42, y + 0.5, 12.33, 12.6, 'liso', BORDE);
    caja(xm - 0.1, xm + 0.1, y + 0.45, y + H - 0.3, 12.75, 14.3, 'liso', 0xc6c3bd);
    for (const [a, b] of [[B1, xm - 0.1], [xm + 0.1, B2]]) {
      if (i === N - 1 && a === B1) {
        // balcony enclosed with glass on the top floor
        ventana('frente', a, b, y + 0.5, y + H, 12.6, {vidrio: VID2, marco: MARCO, grosor: 0.05, nx: 3});
        caja(a, b, y + H - 0.12, y + H, 12.6, 14.3, 'liso', GRIS);
      } else {
        ventana('frente', a + 0.1, b - 0.1, y + 0.46, y + 2.4, 14.3, {vidrio: 0x434c53, marco: MARCO, grosor: 0.06});
        const x = (a + b) / 2;
        pano('frente', x - 0.03, x + 0.03, y + 0.5, y + 2.36, 14.25, 'liso', MARCO);
        baranda('frente', a + 0.04, b - 0.04, y + 0.5, 12.47, {alto: 0.55, color: 0xdad9d4, cada: 0.3});
      }
    }
  }
  // roof slab over the centre
  caja(A + 0.12, C - 0.12, TOP, TOP + 0.28, 12.3, 14.6, 'concreto', GRIS);
  soffit(A + 0.12, C - 0.12, 12.3, 14.3, TOP, BORDE);

  // ---------- Set-back single column on the right ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    const alto = i === N - 1 ? 2.1 : 2.45;
    ventana('frente', D + 0.25, XR - 0.25, y + 0.75, y + alto, 13.3, {vidrio: i % 3 === 1 ? VID2 : VID, marco: MARCO, grosor: 0.06});
    pano('frente', XR - 0.63, XR - 0.58, y + 0.8, y + alto - 0.05, 13.25, 'liso', MARCO);
    caja(D, XR + 0.1, y + 0.58, y + 0.7, 13.12, 13.3, 'liso', BORDE);
  }
  caja(D, XR + 0.1, TOP - 0.5, TOP - 0.3, 13.15, 14.3, 'liso', BORDE);

  // ---------- Low three-storey wing on the right ----------
  const LX = 39.3, LT = Y0 + 3 * H;
  caja(XR, LX, 3.8, LT, 13.5, 15.1, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) {
    const y = Y0 + i * H;
    ventana('frente', XR + 0.35, LX - 0.35, y + 0.75, y + 2.35, 13.5, {vidrio: VID, marco: MARCO, grosor: 0.06});
    caja(XR, LX + 0.08, y + 0.56, y + 0.7, 13.35, 13.5, 'liso', BORDE);
  }
  caja(XR, LX + 0.1, LT, LT + 0.2, 13.35, 15.1, 'liso', BORDE);
  baranda('frente', XR + 0.1, LX, LT + 0.2, 13.45, {alto: 0.9, color: 0xdad9d4, cada: 0.25});

  // ---------- Right side ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    caja(XR, XR + 0.13, y + 0.56, y + 0.7, 15.3, ZB, 'liso', BORDE);
    rejilla(15.7, ZB - 0.4, y + 0.75, y + 2.45, 5, 1, (a, b, c, d, k) => {
      const m = k % 2 === 0 ? 0.6 : 1.1;
      ventana('der', a + m, b - m, c, d, XR, {vidrio: (i + k) % 4 === 0 ? VID2 : VID, marco: MARCO, grosor: 0.07});
    }, {margenX: 0, margenY: 0});
  }

  // ---------- Left side: mostly blank, small service windows ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    pano('izq', 16, ZB, y - 0.06, y + 0.06, XL - 0.02, 'liso', BORDE);
    for (const z of [19.5, 29.5]) {
      ventana('izq', z, z + 1.5, y + 1.0, y + 2.3, XL, {vidrio: VID, marco: OSC, grosor: 0.06});
    }
  }

  // ---------- Back ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    caja(XL, XR, y + 0.56, y + 0.7, ZB, ZB + 0.13, 'liso', BORDE);
    const w = (XR - XL) / 8;
    for (let k = 0; k < 8; k++) {
      const a = XL + k * w + 0.55, b = XL + (k + 1) * w - 0.55;
      pano('fondo', a - 0.07, b + 0.07, y + 0.7, y + 2.5, ZB + 0.02, 'liso', MARCO);
      pano('fondo', a, b, y + 0.77, y + 2.43, ZB + 0.045, 'vidrio', (i + k) % 4 === 0 ? VID2 : VID);
    }
  }

  // ---------- Roof ----------
  techo(XL + 0.2, XR - 0.2, 14.6, ZB - 0.2, TOP + 0.03, 'concreto', 0x8f8c86);
  caja(XL, XL + 0.22, TOP, TOP + 0.55, 14.6, ZB, 'concreto', GRIS);
  caja(XR - 0.22, XR, TOP, TOP + 0.55, 14.3, ZB, 'concreto', GRIS);
  caja(XL + 0.22, XR - 0.22, TOP, TOP + 0.55, ZB - 0.22, ZB, 'concreto', GRIS);
  caja(D + 0.14, XR - 0.22, TOP, TOP + 0.55, 14.3, 14.55, 'concreto', GRIS);
  // lift and stair housing
  caja(16, 22.2, TOP, 31.7, 22, 29, 'concreto', GRIS);
  caja(15.85, 22.35, 31.7, 31.9, 21.85, 29.15, 'liso', BORDE);
  ventana('frente', 17, 18.8, TOP + 0.9, TOP + 1.8, 22, {vidrio: VID, marco: OSC});
  caja(26, 28.4, TOP, TOP + 1.3, 25, 27.6, 'liso', 0xa8a6a0);
}
