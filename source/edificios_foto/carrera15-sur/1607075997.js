export const medidas = { ancho: 17.2, fondo: 12.9, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcbbfa8, PIEDRA2 = 0xb5a88f, BLANCO = 0xd9dadb, GRIS = 0xb4b3ad;
  const VID = 0x233c5e, VID2 = 0x34587f, OSC = 0x1b2229, MARCO = 0x141a22, JUNTA = 0x92948f;
  const ZB = 12.7, XG = 16.0, XR = 17.1;
  const Y1 = 5.7, H = 3.1, N = 5, YT = Y1 + H * N, YP = 22.1;

  // ---------- Volumes ----------
  caja(0.1, XG, 0, Y1, 0, ZB, 'concreto', PIEDRA);
  caja(0.1, 4.0, Y1, 21.6, 0, ZB, 'concreto', GRIS);
  caja(4.0, 12.9, Y1, YT, 0.6, ZB, 'liso', BLANCO);
  caja(12.9, XR, Y1, YT, 9.3, ZB, 'liso', BLANCO);
  // right-hand glass prism, wrapping the corner
  caja(12.9, XR, Y1, YT, -1.0, 9.3, 'vidrio', VID);
  caja(12.1, 12.9, Y1, YT, -0.4, 0.6, 'vidrio', VID);
  cuad([12.1, Y1, -0.4], [12.9, Y1, -1.0], [12.9, YT, -1.0], [12.1, YT, -0.4], 'vidrio', VID);
  // left-hand glass prism with its angled facet
  caja(4.0, 9.0, Y1, YT, -0.4, 0.6, 'vidrio', VID);
  cuad([9.0, Y1, -0.4], [9.9, Y1, 0.6], [9.9, YT, 0.6], [9.0, YT, -0.4], 'vidrio', VID2);

  // soffits of the overhangs
  const ys = Y1 - 0.01;
  cuad([12.9, ys, -1.0], [XR, ys, -1.0], [XR, ys, 0], [12.9, ys, 0], 'liso', 0xc9c3b6);
  cuad([12.1, ys, -0.4], [12.9, ys, -1.0], [12.9, ys, 0], [12.1, ys, 0], 'liso', 0xc9c3b6);
  cuad([XG, ys, 0], [XR, ys, 0], [XR, ys, ZB], [XG, ys, ZB], 'liso', 0xc9c3b6);
  cuad([4.0, ys, -0.4], [9.0, ys, -0.4], [9.36, ys, 0], [4.0, ys, 0], 'liso', 0xc9c3b6);

  // white crown running across the whole glazed part
  caja(4.0, 17.15, YT, YP, -1.05, ZB, 'liso', 0xe2e2e0);
  cuad([4.0, YT - 0.01, -1.05], [17.15, YT - 0.01, -1.05], [17.15, YT - 0.01, 0.6], [4.0, YT - 0.01, 0.6], 'liso', 0xc4c6c8);
  techo(4.35, 16.8, -0.7, ZB - 0.35, YP + 0.01, 'concreto', 0x8b8982);
  techo(0.35, 3.9, 0.3, ZB - 0.3, 21.61, 'concreto', 0x8b8982);
  for (let i = 1; i < 9; i++) {
    const z = -1.05 + i * 1.53;
    pano('der', z - 0.012, z + 0.012, YT, YP, 17.16, 'liso', JUNTA);
  }
  for (let i = 1; i < 9; i++) {
    const x = 4 + i * 1.46;
    pano('frente', x - 0.012, x + 0.012, YT, YP, -1.06, 'liso', JUNTA);
  }

  // dark rooftop structures
  const cubierta = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1 - 0.12, z0, z1, 'metal', 0x30343a);
    caja(x0 - 0.1, x1 + 0.1, y1 - 0.12, y1, z0 - 0.1, z1 + 0.1, 'metal', 0x202429);
    ventana('der', z0 + 0.2, z1 - 0.2, y0 + 0.25, y1 - 0.25, x1, {vidrio: OSC, marco: 0x454a50, nx: 3});
    ventana('frente', x0 + 0.2, x1 - 0.2, y0 + 0.25, y1 - 0.25, z0, {vidrio: OSC, marco: 0x454a50, nx: 3});
  };
  cubierta(13.2, 16.6, 2.4, 5.8, YP, 23.4);
  cubierta(13.2, 16.6, 7.4, 10.8, YP, 23.4);
  cubierta(0.7, 3.5, 1.0, 5.0, 21.6, 23.1);

  // ---------- Curtain wall grid: two bands per storey ----------
  for (let k = 0; k <= N * 2; k++) {
    const y = Math.min(Y1 + k * H / 2, YT - 0.07);
    const h = k === 0 ? 0.14 : 0.07;
    caja(12.9, 17.15, y, y + h, -1.05, -1.0, 'metal', MARCO);
    caja(XR, 17.15, y, y + h, -1.0, 9.3, 'metal', MARCO);
    cuad([12.08, y, -0.43], [12.9, y, -1.04], [12.9, y + h, -1.04], [12.08, y + h, -0.43], 'metal', MARCO);
    pano('izq', -0.4, 0.6, y, y + h, 12.08, 'metal', MARCO);
    caja(4.0, 9.0, y, y + h, -0.45, -0.4, 'metal', MARCO);
    cuad([9.0, y, -0.44], [9.93, y, 0.58], [9.93, y + h, 0.58], [9.0, y + h, -0.44], 'metal', MARCO);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 12.92 + i * (17.12 - 12.92) / 4;
    pano('frente', x - 0.02, x + 0.02, Y1, YT, -1.03, 'metal', MARCO);
  }
  for (let i = 0; i <= 9; i++) {
    const z = -0.98 + i * 10.26 / 9;
    pano('der', z - 0.02, z + 0.02, Y1, YT, 17.13, 'metal', MARCO);
  }
  for (let i = 0; i <= 5; i++) {
    const x = 4.03 + i * 4.94 / 5;
    pano('frente', x - 0.02, x + 0.02, Y1, YT, -0.43, 'metal', MARCO);
  }
  // lighter reflective panes, slightly varied
  for (let k = 0; k < N * 2; k++) {
    for (let i = 0; i < 9; i++) {
      if ((k * 5 + i * 3) % 7 < 2) {
        const z = -0.98 + i * 10.26 / 9, y = Y1 + k * H / 2;
        pano('der', z + 0.03, z + 1.1, y + 0.15, y + H / 2 - 0.02, 17.115, 'vidrio', 0x2c4b74);
      }
    }
  }

  // ---------- Upper storeys: white and concrete parts ----------
  for (let f = 0; f < N; f++) {
    const y = Y1 + f * H;
    // left concrete strip
    ventana('frente', 0.5, 2.65, y + 0.85, y + 2.85, 0, {vidrio: OSC, marco: 0x3a3f45, nx: 2});
    pano('frente', 0.1, 4.0, y + 0.42, y + 0.45, -0.015, 'liso', 0x7f7f7a);
    pano('frente', 0.1, 4.0, y + 3.04, y + 3.07, -0.015, 'liso', 0x7f7f7a);
    // recessed white core
    for (let j = 0; j < 2; j++) {
      pano('frente', 9.93, 12.1, y + j * 1.55 + 0.4, y + j * 1.55 + 0.425, 0.585, 'liso', JUNTA);
    }
    caja(10.0, 12.05, y + 2.45, y + 2.95, 0.54, 0.6, 'metal', 0x20252b);
    for (let j = 0; j < 3; j++) {
      caja(10.0, 12.05, y + 2.53 + j * 0.15, y + 2.57 + j * 0.15, 0.49, 0.55, 'metal', 0x555b61);
    }
    // right side, white panels with one square window per storey
    ventana('der', 10.2, 12.15, y + 0.75, y + 2.85, XR, {vidrio: VID, marco: MARCO, nx: 2});
    pano('der', 9.3, ZB, y + 0.36, y + 0.385, XR + 0.015, 'liso', JUNTA);
    pano('der', 9.3, 10.15, y + 1.8, y + 1.825, XR + 0.015, 'liso', JUNTA);
    pano('der', 12.2, ZB, y + 1.8, y + 1.825, XR + 0.015, 'liso', JUNTA);
  }
  caja(2.95, 3.95, Y1, 21.6, -0.12, 0, 'liso', BLANCO);

  // ---------- Main facade: ground floor and mezzanine ----------
  // stone joints
  for (const y of [2.98, 3.75]) pano('frente', 0.1, XG, y, y + 0.025, -0.012, 'liso', PIEDRA2);
  for (const y of [0.75, 1.5, 4.5]) pano('frente', 9.75, 12.5, y, y + 0.02, -0.012, 'liso', PIEDRA2);
  for (const x of [10.7, 11.7]) pano('frente', x, x + 0.02, 0, 5.1, -0.012, 'liso', PIEDRA2);

  ventana('frente', 0.75, 4.8, 3.9, 5.45, 0, {vidrio: 0x353c3d, marco: 0x2a2d2e, nx: 2});
  ventana('frente', 5.4, 9.6, 3.9, 5.45, 0, {vidrio: 0x2a3134, marco: 0x2a2d2e, nx: 3});
  ventana('frente', 12.6, 15.4, 3.9, 5.5, 0, {vidrio: 0x3b454a, marco: 0x202326, nx: 2});
  ventana('frente', 10.1, 12.1, 5.12, 5.6, 0, {vidrio: 0x1c2c40, marco: MARCO, nx: 2});
  ventana('frente', 10.0, 12.05, 2.3, 2.85, 0, {vidrio: 0x15191c, marco: 0x24282b, nx: 4});

  // left shopfront behind its grille
  ventana('frente', 0.6, 4.5, 0.25, 2.8, 0, {vidrio: 0x2b3233, marco: 0x24282a, nx: 4});
  for (let i = 1; i < 10; i++) {
    pano('frente', 0.65, 4.45, 0.25 + i * 0.25, 0.27 + i * 0.25, -0.05, 'metal', 0x596062);
  }
  // entrance
  ventana('frente', 5.0, 7.0, 0.05, 2.8, 0, {vidrio: 0x232a2c, marco: 0x24282a, nx: 4, ny: 2});
  for (let i = 1; i < 10; i++) {
    pano('frente', 5.05, 6.95, 0.05 + i * 0.26, 0.07 + i * 0.26, -0.05, 'metal', 0x596062);
  }
  pano('frente', 5.88, 5.94, 0.95, 1.55, -0.07, 'metal', 0xaaa99f);
  caja(7.05, 8.35, 0.05, 2.8, -0.05, 0, 'liso', 0x1d4a9c);
  ventana('frente', 8.4, 9.5, 0.05, 2.8, 0, {vidrio: 0x1b2022, marco: 0x24282a, nx: 2});

  // boarded blue shopfront on the right
  ventana('frente', 12.5, 15.45, 0, 2.85, 0, {vidrio: 0x1b2022, marco: 0x22272c});
  caja(12.6, 15.35, 0.05, 2.75, -0.05, 0, 'liso', 0x1d4a9c);
  for (const x of [13.5, 14.45]) pano('frente', x, x + 0.02, 0.05, 2.75, -0.056, 'liso', 0x143672);

  // graffiti strokes
  const trazo = (x, y, w, h, n, color) => {
    for (let i = 0; i < n; i++) {
      const xa = x + i * w / n, xb = x + (i + 1) * w / n;
      const ya = y + (i % 2 ? h : 0), yb = y + (i % 2 ? 0 : h);
      cuad([xa, ya, -0.065], [xb, yb, -0.065], [xb, yb + 0.06, -0.065], [xa, ya + 0.06, -0.065], 'liso', color);
    }
  };
  trazo(12.85, 2.1, 0.8, 0.35, 6, 0xe4e9ee);
  trazo(14.2, 2.15, 0.95, 0.3, 7, 0xb9d2ea);
  trazo(12.8, 1.4, 0.95, 0.25, 6, 0xc5d7ea);
  trazo(14.1, 1.45, 0.7, 0.35, 5, 0xd8d34a);
  trazo(12.9, 0.7, 0.8, 0.3, 6, 0xd8d34a);
  trazo(14.0, 0.65, 1.15, 0.35, 8, 0xe4e9ee);
  trazo(7.2, 1.6, 0.6, 0.35, 5, 0xd8d34a);
  trazo(7.4, 0.95, 0.8, 0.3, 6, 0xe4e9ee);
  trazo(7.5, 0.35, 0.6, 0.2, 5, 0xd8d34a);
  caja(11.55, 11.9, 1.0, 1.3, -0.06, 0, 'metal', 0x25282a);

  aviso('frente', 6.0, 7.5, 3.12, 3.7, -0.03, 'SE VENDE 315 624 7775', {fondo: PIEDRA, tinta: 0x246a9b});

  // ---------- Right side: ground floor and mezzanine ----------
  for (const y of [2.98, 3.75]) pano('der', 0, ZB, y, y + 0.025, XG + 0.012, 'liso', PIEDRA2);
  ventana('der', 0.5, 3.6, 3.9, 5.5, XG, {vidrio: 0x3b454a, marco: 0x202326, nx: 2});
  ventana('der', 3.7, 6.8, 3.9, 5.5, XG, {vidrio: 0x2d3539, marco: 0x202326, nx: 2});
  ventana('der', 7.4, 12.2, 3.9, 5.5, XG, {vidrio: 0x2d3539, marco: 0x202326, nx: 4});
  ventana('der', 0.5, 6.4, 0.2, 2.85, XG, {vidrio: 0x20282b, marco: 0x202326, nx: 5});
  ventana('der', 7.1, 8.7, 2.3, 2.8, XG, {vidrio: 0x15191c, marco: 0x24282b, nx: 4});
  // garage door
  caja(XG, XG + 0.05, 0, 2.9, 9.2, 12.0, 'metal', 0x25282a);
  for (let i = 1; i < 10; i++) {
    pano('der', 9.25, 11.95, i * 0.28, i * 0.28 + 0.025, XG + 0.06, 'metal', 0x484d50);
  }
  aviso('der', 0.7, 2.6, 3.1, 3.72, XG + 0.03, 'SE VENDE 315 624 7775', {fondo: PIEDRA, tinta: 0x246a9b});

  // ---------- Back facade (inferred) ----------
  rejilla(0.8, 16.4, Y1, YT, 5, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x2a3b4e, marco: 0x3a3f45, nx: 2});
  }, {margenX: 0.6, margenY: 0.75});
  for (let f = 0; f <= N; f++) {
    pano('fondo', 0.1, f === 0 ? XG : XR, Y1 + f * H - 0.06, Y1 + f * H, ZB + 0.015, 'liso', JUNTA);
  }
  rejilla(0.8, 15.4, 3.6, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x2a3134, marco: 0x3a3f45, nx: 2});
  }, {margenX: 0.6, margenY: 0.3});
  caja(7.0, 8.1, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x4a4e50);

  // ---------- Left party wall: blank, with slab lines ----------
  for (let f = 0; f <= N; f++) {
    pano('izq', 0, ZB, Y1 + f * H - 0.05, Y1 + f * H, 0.085, 'liso', 0x8f8e88);
  }
}
