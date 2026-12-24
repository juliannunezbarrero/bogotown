export const medidas = { ancho: 21.3, fondo: 30.5, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb26c4d, BD = 0x94553c, CON = 0xaaa49a, MAR = 0x3a3836, NEG = 0x1b1b1d, ROOF = 0x8b857c;
  const F = 0.9, S = 4.6, T = 20.3, P = 21.2;
  const XL = 3, XR = 17.8, ZT = 9.5, ZB = 30.4;
  const wy = i => 6.2 + 3 * i;
  const VID = { d: 0x3c4446, m: 0x747e7e, l: 0xa9b3af, w: 0xd3d6d0 };

  // ---------- GROUND FLOOR MASSING ----------
  caja(0, 11, 0, S, 3.2, ZB, 'ladrillo', B);
  caja(11, 14.2, 0, S, 3.2, ZB - 0.05, 'ladrillo', B);
  caja(14.2, XR, 0, S, 9, ZB - 0.05, 'ladrillo', B);

  // ---------- UPPER MASSING ----------
  caja(XL + 0.02, XR - 0.15, S, T, F + 0.15, ZT, 'ladrillo', B);       // front core, behind the bands
  caja(XL, XR, S, T, ZT, ZB, 'ladrillo', B);                            // rear body
  caja(0, XL, S, 11.9, 3.2, 9, 'ladrillo', B);                          // low link on the left
  caja(0, XL, S, 20, 9, ZB, 'ladrillo', B);
  caja(14.5, 18.3, 0, 22.7, 9.4, 18.2, 'ladrillo', B);                  // stair and lift tower
  caja(XR, 21.2, 0, 20, 18.2, ZB, 'ladrillo', B);                       // rear right wing

  // soffit of the overhang
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, S - 0.02, z0], [x1, S - 0.02, z0], [x1, S - 0.02, z1], [x0, S - 0.02, z1], 'liso', 0x5b4a40);
  sof(XL, XR, F, 3.2);
  sof(14.2, XR, 3.2, 9);

  // ---------- PROJECTING BRICK BANDS ----------
  const banda = (y0, y1) => {
    caja(XL, XR, y0, y1, F, ZT, 'ladrillo', B);
    for (const y of [y0 + 0.02, y1 - 0.22]) {
      pano('frente', XL, XR, y, y + 0.2, F - 0.012, 'ladrillo', BD);
      pano('der', F, 9.4, y, y + 0.2, XR + 0.012, 'ladrillo', BD);
    }
  };
  banda(S, wy(0));
  for (let i = 0; i < 4; i++) banda(wy(i) + 1.8, wy(i + 1));

  // top band and parapets
  caja(XL, XR, 20, P, F, F + 0.28, 'ladrillo', B);
  caja(XR - 0.28, XR, 20, P, F + 0.28, 9.4, 'ladrillo', B);
  caja(XL, XL + 0.28, 20, P, F + 0.28, ZB, 'ladrillo', B);
  caja(XL + 0.28, XR, T, P, ZB - 0.28, ZB, 'ladrillo', B);
  caja(XR - 0.28, XR, T, P, 18.2, ZB - 0.28, 'ladrillo', B);
  pano('frente', XL, XR, P - 0.22, P - 0.02, F - 0.012, 'ladrillo', BD);
  pano('frente', XL, XR, 20.02, 20.22, F - 0.012, 'ladrillo', BD);
  pano('der', F, 9.4, P - 0.22, P - 0.02, XR + 0.012, 'ladrillo', BD);
  pano('der', F, 9.4, 20.02, 20.22, XR + 0.012, 'ladrillo', BD);

  // ---------- RIBBON WINDOWS: FRONT (14 panes) AND RIGHT SIDE (8 panes) ----------
  const filas = ['mddddmlwwwwwww', 'wwwwwwwwwwwwww', 'ddddmlllllllll', 'mmwwwwwwwwwwww', 'mmmmlddddddddd'];
  const lados = ['wwwwwwww', 'wwwwwwww', 'llllllll', 'wwwwwlww', 'ddddmddd'];
  const pz = F + 0.15, px = XR - 0.15;
  for (let i = 0; i < 5; i++) {
    const y0 = wy(i), y1 = y0 + 1.8;
    const w = (px - XL - 0.05) / 14;
    for (let k = 0; k < 14; k++) {
      const a = XL + 0.05 + k * w;
      ventana('frente', a, a + w, y0, y1, pz, { vidrio: VID[filas[i][k]], marco: MAR, grosor: 0.045, saliente: 0.05 });
    }
    const d = (9.4 - pz) / 8;
    for (let k = 0; k < 8; k++) {
      const a = pz + k * d;
      ventana('der', a, a + d, y0, y1, px, { vidrio: VID[lados[i][k]], marco: MAR, grosor: 0.045, saliente: 0.05 });
    }
  }
  // pale partition ends seen on the top floor
  for (const x of [10.35, 13.45]) caja(x - 0.06, x + 0.06, wy(4), wy(4) + 1.8, pz - 0.07, pz + 0.05, 'liso', 0xd8d6cf);
  // rental notices behind the glass
  const nota = { fondo: 0xf1f1ec, tinta: 0x25262a };
  aviso('frente', 11.35, 12.2, 6.6, 7.55, pz - 0.07, 'SE ARRIENDA', nota);
  aviso('frente', 7.35, 8.15, 18.75, 19.1, pz - 0.07, 'SE ARRIENDA', nota);
  aviso('frente', 11.5, 12.3, 18.9, 19.45, pz - 0.07, 'SE ARRIENDA', nota);

  // ---------- LEFT LINK ----------
  ventana('frente', 0.4, 2.85, 6.2, 8, 3.2, { vidrio: VID.d, marco: MAR, nx: 3 });
  ventana('frente', 0.4, 2.85, 9.2, 11, 3.2, { vidrio: VID.d, marco: MAR, nx: 3 });
  baranda('frente', 0.05, 2.95, 11.9, 3.3, { alto: 0.9, color: 0x3a3a3a, cada: 0.3 });
  for (let i = 2; i < 5; i++)
    ventana('frente', 0.5, 2.8, wy(i), wy(i) + 1.6, 9, { vidrio: VID.d, marco: MAR, nx: 2 });

  // ---------- COLUMNS ----------
  for (const x of [4.1, 10.55, 17.05]) caja(x, x + 0.7, 0, S, F + 0.25, F + 1.15, 'concreto', CON);

  // ---------- SHOP 1: GARMIN ----------
  const sz = 3.2;
  caja(0.2, 4.5, 2.95, S - 0.05, sz - 0.18, sz, 'liso', NEG);
  aviso('frente', 0.6, 3.9, 3.35, 4.15, sz - 0.2, 'GARMIN', { fondo: NEG, tinta: 0xf4f4f4 });
  ventana('frente', 0.25, 2.9, 0.15, 2.95, sz, { vidrio: 0x2b3032, marco: NEG, nx: 2 });
  ventana('frente', 2.95, 4.45, 0.05, 2.95, sz, { vidrio: 0x353b3d, marco: NEG, nx: 2 });

  // ---------- SHOP 2: BIKE HOUSE ----------
  caja(4.7, 10.8, 2.95, S - 0.05, sz - 0.3, sz, 'liso', NEG);
  aviso('frente', 5.1, 10.4, 3.2, 4.35, sz - 0.32, 'bikehouse', { fondo: NEG, tinta: 0xffffff });
  ventana('frente', 4.8, 6.7, 0.15, 2.95, sz, { vidrio: 0x2b3133, marco: NEG, nx: 2 });
  ventana('frente', 6.7, 8.3, 0.05, 2.95, sz, { vidrio: 0x3b4345, marco: 0x4a4a4a, nx: 2 });
  ventana('frente', 8.3, 10.8, 0.15, 2.95, sz, { vidrio: 0x2b3133, marco: NEG, nx: 2 });
  for (const x of [7.4, 7.6]) caja(x - 0.02, x + 0.02, 0.9, 1.7, sz - 0.1, sz, 'metal', 0xc4c4c4);

  // ---------- SHOP 3: TIENDA DIETETICA ----------
  const COB = 0x8c5030;
  caja(11, 14.25, 4.0, S - 0.05, sz - 0.12, sz, 'liso', COB);
  caja(14.1, 14.3, 0, S - 0.05, sz - 0.12, sz + 0.1, 'liso', COB);
  ventana('frente', 11.25, 12.2, 2.45, 3.95, sz, { vidrio: 0x3f8a60, marco: COB });
  caja(12.2, 14.2, 3.0, 4.05, sz - 0.25, sz, 'liso', 0x2f7f69);
  aviso('frente', 12.25, 14.15, 3.05, 4.0, sz - 0.27, 'tienda dietetica', { fondo: 0x2f7f69, tinta: 0xe9f3ea });
  ventana('frente', 12.2, 14.1, 2.45, 2.98, sz, { vidrio: 0x3a6656, marco: COB, nx: 2 });
  ventana('frente', 11.25, 12.7, 0.3, 2.42, sz, { vidrio: 0x5a5648, marco: COB, nx: 2 });
  ventana('frente', 12.7, 14.1, 0.05, 2.42, sz, { vidrio: 0x3a3d38, marco: COB, nx: 2 });
  // glazed return towards the porch
  ventana('der', 3.4, 5.6, 0.3, 3.9, 14.2, { vidrio: 0x4a4f49, marco: COB, nx: 2, ny: 2 });

  // ---------- RECESSED BUILDING ENTRANCE ----------
  aviso('frente', 14.7, 17.3, 3.15, 3.75, 8.97, 'FUTURO', { fondo: B, tinta: 0x3a2a22 });
  ventana('frente', 14.8, 17.2, 0.05, 2.7, 9, { vidrio: 0x2e3233, marco: 0x4a3a30, nx: 3 });

  // ---------- TOWER, RIGHT FACE ----------
  for (let i = 0; i < 5; i++) {
    ventana('der', 14.3, 17.7, wy(i) + 0.5, wy(i) + 1.25, 18.3, { vidrio: VID.m, marco: MAR, nx: 3 });
    pano('der', 9.4, 18.2, wy(i) - 0.1, wy(i) - 0.03, 18.312, 'ladrillo', BD);
  }
  ventana('der', 10.4, 11.1, 4.9, 5.5, 18.3, { vidrio: VID.d, marco: MAR });
  ventana('der', 12.6, 12.95, 3.9, 5.6, 18.3, { vidrio: VID.d, marco: MAR });
  ventana('der', 10.2, 12.2, 1.5, 3.2, 18.3, { vidrio: 0x2d2f30, marco: MAR, nx: 2 });
  ventana('der', 11, 12.2, 21.3, 21.8, 18.3, { vidrio: VID.d, marco: MAR });
  pano('der', 9.4, 18.2, 22.48, 22.68, 18.312, 'ladrillo', BD);

  // ---------- REAR RIGHT WING ----------
  for (let i = 0; i < 5; i++) {
    const y0 = wy(i) - 0.3, y1 = y0 + 1.7;
    ventana('frente', 18.5, 21.1, y0, y1, 18.2, { vidrio: i % 2 ? VID.l : VID.m, marco: MAR, nx: 3 });
    ventana('der', 18.6, 23.6, y0, y1, 21.2, { vidrio: VID.m, marco: MAR, nx: 5 });
    ventana('der', 24.8, 29.8, y0, y1, 21.2, { vidrio: i % 2 ? VID.d : VID.l, marco: MAR, nx: 5 });
  }
  ventana('frente', 18.7, 20.9, 0.05, 2.7, 18.2, { vidrio: 0x2d2f30, marco: MAR, nx: 2 });
  ventana('der', 19.5, 23, 1.2, 3, 21.2, { vidrio: VID.d, marco: MAR, nx: 4 });

  // ---------- BACK ----------
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 3.8, 9.8, wy(i), wy(i) + 1.7, ZB, { vidrio: i % 2 ? VID.l : VID.m, marco: MAR, nx: 6 });
    ventana('fondo', 11, 17, wy(i), wy(i) + 1.7, ZB, { vidrio: i % 2 ? VID.m : VID.l, marco: MAR, nx: 6 });
    ventana('fondo', 18.4, 20.6, wy(i), wy(i) + 1.7, ZB, { vidrio: VID.d, marco: MAR, nx: 2 });
  }
  ventana('fondo', 4, 9, 1.2, 3, ZB, { vidrio: VID.d, marco: MAR, nx: 5 });

  // ---------- ROOF ----------
  techo(XL + 0.28, XR - 0.28, F + 0.28, 9.4, T + 0.02, 'concreto', ROOF);
  techo(XL + 0.28, 14.5, 9.4, ZB - 0.28, T + 0.02, 'concreto', ROOF);
  techo(14.5, XR - 0.28, 18.2, ZB - 0.28, T + 0.02, 'concreto', ROOF);
  techo(0.2, XL, 3.4, 8.95, 11.92, 'concreto', ROOF);
  techo(0.2, XL - 0.05, 9.2, ZB - 0.2, 20.02, 'concreto', ROOF);
  techo(XR + 0.05, 21, 18.4, ZB - 0.2, 20.02, 'concreto', ROOF);
  techo(14.75, 18.05, 9.65, 17.95, 22.72, 'concreto', ROOF);
  caja(7, 10.5, T, 21.9, 19, 23, 'ladrillo', BD);                       // plant room
  caja(5, 6.4, T, 21.1, 14, 15.4, 'metal', 0x9c9f9f);
  // slender antennas on the tower
  for (const [x, z, h] of [[15.2, 10, 24], [16.6, 12.5, 23.7], [17.8, 16.5, 24]])
    caja(x - 0.03, x + 0.03, 22.7, h, z - 0.03, z + 0.03, 'metal', 0x8a8d90);
}
