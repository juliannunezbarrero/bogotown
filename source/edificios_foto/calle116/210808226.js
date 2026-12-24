export const medidas = { ancho: 20.1, fondo: 37.7, alto: 16.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe1e3e5, LAD = 0xa65f43, LAD2 = 0x96543b, SILL = 0x5b564f, MARCO = 0x3a3835;
  const REJA = 0x85877c, CUB = 0x6d6b68, OSC = 0x2b2a2a;
  const VID = [0x4d565b, 0x46535a, 0x7d8a90, 0x69777e, 0x86939a];
  const N = 5, PASO = 2.72, Y0 = 1.95, HV = 1.4, H = 15;
  const ZB = 1.0, ZL = 1.6; // white wall plane, recessed brick bays

  // ---------- Massing ----------
  caja(0.15, 6.95, 0, H, ZB, 14, 'liso', BL);
  caja(6.95, 12.95, 0, H, ZL, 14, 'ladrillo', LAD);
  caja(12.95, 18.75, 0, H, ZB, 14, 'liso', BL);
  caja(18.75, 20.1, 0, H, 2.6, 14, 'liso', BL);
  caja(4.5, 20.1, 0, H - 0.1, 14, 22, 'liso', 0xd9dad9);
  caja(0.15, 14, 0, H, 22, 37.55, 'liso', BL);
  caja(14, 20.1, 0, H, 22, 31, 'liso', BL);

  // Central brick tower with chimney crown
  caja(8.9, 11.05, 0, 16.4, 0, 3, 'ladrillo', LAD);
  caja(9.0, 10.95, 16.4, 16.7, 0.1, 2.9, 'liso', OSC);
  caja(8.9, 9.1, 16.4, 16.7, 0, 3, 'ladrillo', LAD);
  caja(9.88, 10.08, 16.4, 16.7, 0, 3, 'ladrillo', LAD);
  caja(10.85, 11.05, 16.4, 16.7, 0, 3, 'ladrillo', LAD);
  caja(8.88, 11.07, 16.7, 16.85, 0, 3.02, 'concreto', 0x6b4a3d);

  // Right-hand brick pier, in two stepped planes
  caja(18.75, 19.35, 0, 15.2, 0.5, 2.6, 'ladrillo', LAD2);
  caja(19.35, 20.1, 0, 15.5, 0.05, 2.6, 'ladrillo', LAD);
  caja(18.73, 19.35, 15.2, 15.28, 0.48, 2.62, 'concreto', 0x6b4a3d);
  caja(19.33, 20.1, 15.5, 15.6, 0.03, 2.62, 'concreto', 0x6b4a3d);

  // Plinth
  caja(0.12, 6.95, 0, 0.35, ZB - 0.04, ZB + 0.1, 'concreto', 0x8f8d88);
  caja(12.95, 18.75, 0, 0.35, ZB - 0.04, ZB + 0.1, 'concreto', 0x8f8d88);

  // ---------- Main facade ----------
  for (let k = 0; k < N; k++) {
    const a = Y0 + k * PASO, b = a + HV;
    const v = VID[k], v2 = VID[(k + 2) % 5];

    // Left corner window, wrapping onto the side
    ventana('frente', 0.17, 1.95, a, b, ZB, {vidrio: v2, marco: MARCO, nx: 1});
    pano('frente', 1.5, 1.55, a, b, ZB - 0.05, 'metal', MARCO);
    ventana('izq', ZB + 0.02, ZB + 1.1, a, b, 0.15, {vidrio: v2, marco: MARCO});
    caja(0.01, 2.05, a - 0.12, a, ZB - 0.16, ZB + 1.2, 'concreto', SILL);
    caja(0.03, 2.02, b, b + 0.07, ZB - 0.12, ZB + 1.15, 'concreto', SILL);

    // Small square window with heavy frame
    ventana('frente', 3.2, 3.98, a + 0.58, a + 1.32, ZB, {vidrio: 0x3f474a, marco: 0x5a5650, grosor: 0.14, saliente: 0.12});

    // Projecting louvred screen
    pano('frente', 5.15, 6.75, a - 0.05, b + 0.1, ZB - 0.02, 'liso', 0x3d3f3b);
    for (let s = 0; s < 10; s++) {
      const x = 5.15 + s * 0.168;
      caja(x, x + 0.088, a - 0.05, b + 0.1, ZB - 0.2, ZB, 'liso', REJA);
    }
    caja(5.13, 6.77, a - 0.1, a - 0.04, ZB - 0.21, ZB, 'liso', 0x6e7067);
    caja(5.13, 6.77, b + 0.09, b + 0.15, ZB - 0.21, ZB, 'liso', 0x6e7067);

    // Left brick bay
    ventana('frente', 7.02, 8.82, a, b, ZL, {vidrio: v, marco: MARCO});
    pano('frente', 8.32, 8.38, a, b, ZL - 0.05, 'metal', MARCO);
    caja(6.95, 8.9, a - 0.12, a, ZL - 0.14, ZL, 'concreto', SILL);
    caja(6.95, 8.9, b, b + 0.06, ZL - 0.08, ZL, 'concreto', SILL);

    // Right brick bay (entrance on the ground floor)
    if (k > 0) {
      ventana('frente', 11.12, 12.88, a, b, ZL, {vidrio: v2, marco: MARCO});
      pano('frente', 11.55, 11.61, a, b, ZL - 0.05, 'metal', MARCO);
      caja(11.05, 12.95, a - 0.12, a, ZL - 0.14, ZL, 'concreto', SILL);
    }
    caja(11.05, 12.95, b, b + 0.06, ZL - 0.08, ZL, 'concreto', SILL);

    // Paired windows of the right white volume
    ventana('frente', 14.3, 15.88, a, b, ZB, {vidrio: v, marco: MARCO});
    pano('frente', 15.4, 15.46, a, b, ZB - 0.05, 'metal', MARCO);
    ventana('frente', 16.02, 17.95, a, b, ZB, {vidrio: k % 2 ? v2 : v, marco: MARCO});
    pano('frente', 16.45, 16.51, a, b, ZB - 0.05, 'metal', MARCO);
    caja(14.2, 18.05, a - 0.12, a, ZB - 0.15, ZB, 'concreto', SILL);
    caja(14.2, 18.05, b, b + 0.06, ZB - 0.1, ZB, 'concreto', SILL);
  }

  // Entrance
  ventana('frente', 11.2, 12.8, 0.05, 2.45, ZL, {vidrio: 0x30383b, marco: 0x2b2927, nx: 2});
  ventana('frente', 11.2, 12.8, 2.55, 3.35, ZL, {vidrio: 0x30383b, marco: 0x2b2927, nx: 2});
  caja(11.05, 12.95, 2.45, 2.57, 0.6, ZL, 'concreto', SILL);

  // Lettering on the white wall
  aviso('frente', 2.7, 4.3, 4.68, 4.98, ZB - 0.03, 'EDIFICIO', {fondo: BL, tinta: 0x222222});
  aviso('frente', 2.7, 4.95, 4.26, 4.66, ZB - 0.03, 'RIONARE', {fondo: BL, tinta: 0x222222});
  aviso('frente', 2.95, 4.5, 3.94, 4.24, ZB - 0.03, 'CRA 54', {fondo: BL, tinta: 0x222222});
  aviso('frente', 3.25, 4.85, 3.62, 3.92, ZB - 0.03, '118-38', {fondo: BL, tinta: 0x222222});

  // ---------- Left side, courtyard and back ----------
  // Brick fins on the courtyard edges
  caja(0.05, 1.3, 0, 15.4, 21.4, 23.2, 'ladrillo', LAD);
  caja(4.1, 4.9, 0, 15.3, 17.2, 18.4, 'ladrillo', LAD);
  for (let k = 0; k < N; k++) {
    const a = Y0 + k * PASO, b = a + HV, v = VID[(k + 1) % 5];
    const lado = [[5.2, 6.2], [9.6, 11.4], [25, 26.8], [29.4, 30.4], [33.6, 35.6]];
    for (const [c, d] of lado) {
      ventana('izq', c, d, a, b, 0.15, {vidrio: v, marco: MARCO, nx: d - c > 1.5 ? 2 : 1});
      caja(0.04, 0.15, a - 0.1, a, c - 0.08, d + 0.08, 'concreto', SILL);
    }
    ventana('izq', 14.7, 16.6, a, b, 4.5, {vidrio: v, marco: MARCO, nx: 2});
    ventana('izq', 19, 20.9, a, b, 4.5, {vidrio: v, marco: MARCO, nx: 2});
    ventana('frente', 1.9, 3.8, a, b, 22, {vidrio: v, marco: MARCO, nx: 2});

    // Back
    rejilla(0.6, 13.6, a, b, 4, 1, (p, q, r, s) => {
      ventana('fondo', p, q, r, s, 37.55, {vidrio: v, marco: MARCO, nx: 2});
      caja(p - 0.06, q + 0.06, r - 0.1, r, 37.55, 37.66, 'concreto', SILL);
    }, {margenX: 0.55, margenY: 0});
    ventana('fondo', 15.2, 18.6, a, b, 31, {vidrio: v, marco: MARCO, nx: 3});
    ventana('der', 32.2, 34.6, a, b, 14, {vidrio: v, marco: MARCO, nx: 2});
  }
  // Rear service door
  caja(6.3, 7.5, 0, 1.8, 37.55, 37.62, 'metal', 0x4a4a48);

  // ---------- Roof ----------
  techo(0.3, 18.7, 1.8, 13.9, H + 0.02, 'concreto', CUB);
  techo(4.7, 20, 14, 22, H - 0.08, 'concreto', CUB);
  techo(0.3, 13.9, 22.1, 37.4, H + 0.02, 'concreto', CUB);
  techo(13.9, 20, 22.1, 30.9, H + 0.02, 'concreto', CUB);
  // Copings and low parapets
  caja(0.08, 6.95, H, H + 0.13, ZB - 0.07, ZB + 0.2, 'concreto', 0x77746f);
  caja(6.95, 8.9, H, H + 0.13, ZL - 0.07, ZL + 0.2, 'concreto', 0x77746f);
  caja(11.05, 12.95, H, H + 0.13, ZL - 0.07, ZL + 0.2, 'concreto', 0x77746f);
  caja(12.95, 18.75, H, H + 0.13, ZB - 0.07, ZB + 0.2, 'concreto', 0x55524e);
  caja(0.08, 0.33, H, H + 0.13, ZB + 0.2, 14, 'concreto', 0x77746f);
  caja(0.08, 0.33, H, H + 0.13, 23.2, 37.55, 'concreto', 0x77746f);
  caja(0.08, 14, H, H + 0.13, 37.35, 37.6, 'concreto', 0x77746f);
  caja(14, 20.1, H, H + 0.13, 30.8, 31.05, 'concreto', 0x77746f);

  // Terrace railing
  baranda('frente', 0.25, 3.5, H + 0.13, ZB + 0.1, {alto: 0.5, color: 0x4a4a48, cada: 0.2});
  baranda('izq', ZB + 0.1, 9, H + 0.13, 0.2, {alto: 0.5, color: 0x4a4a48, cada: 0.25});

  // Glazed penthouse
  caja(3.5, 8.9, H, 16.15, 2.1, 9, 'liso', 0xcfd0ce);
  caja(3.4, 8.9, 16.15, 16.28, 1.95, 9.15, 'metal', 0x3b3a39);
  ventana('frente', 3.6, 6.6, H + 0.15, 16.12, 2.1, {vidrio: 0x4b4d4f, marco: OSC, nx: 3});
  ventana('frente', 6.75, 8.85, H + 0.15, 16.12, 2.1, {vidrio: 0x4b4d4f, marco: OSC, nx: 2});
  ventana('izq', 2.3, 8.6, H + 0.15, 16.1, 3.5, {vidrio: 0x4b4d4f, marco: OSC, nx: 5});

  // Low dark pitched roof on the right
  const TEJA = 0x45423f;
  inclinado(12.95, 18.75, H + 0.05, 1.2, 15.85, 6.5, 'concreto', TEJA);
  inclinado(12.95, 18.75, 15.85, 6.5, H + 0.05, 11.8, 'concreto', TEJA);
  for (const x of [12.95, 18.75]) {
    cuad([x, H, 1.2], [x, H, 11.8], [x, 15.85, 6.5], [x, H + 0.05, 1.2], 'liso', 0xc9cac8);
  }

  // Stair / tank house at the rear
  caja(7, 11.5, H - 0.1, 16.6, 16, 21, 'liso', 0xd5d6d4);
  techo(7, 11.5, 16, 21, 16.62, 'concreto', CUB);

  // TV antenna
  caja(13.3, 13.35, H, 16.75, 2.0, 2.05, 'metal', 0x777777);
  caja(12.85, 13.8, 16.55, 16.59, 2.0, 2.05, 'metal', 0x777777);
  caja(13.0, 13.65, 16.3, 16.34, 2.0, 2.05, 'metal', 0x777777);
}
