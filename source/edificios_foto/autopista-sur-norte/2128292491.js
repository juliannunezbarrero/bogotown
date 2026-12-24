export const medidas = { ancho: 19.1, fondo: 29.4, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694c, BR2 = 0x95593f, MARCO = 0x24211f, VID = 0x8fa3b0, VOSC = 0x3a444c;
  const LOSA = 0xb9b2a8, ROJO = 0x8c3a32, TECHO = 0x8b857d, PORTON = 0x3a2c22;
  const ANCHO = 19.1, ATRAS = 29.2;
  const Y0 = 3.0, PISO = 2.7, SILL = 3.95, HV = 1.75, R = 0.2;

  // ---------- Ground floor ----------
  const ZB = 1.5, ZI = 2.7;
  caja(0, ANCHO, 0, Y0, ZI, ATRAS, 'ladrillo', BR);
  caja(0, 0.3, 0, Y0, ZB, ZI, 'ladrillo', BR);
  caja(3.75, 11.5, 0, Y0, ZB, ZI, 'ladrillo', BR);
  caja(12.7, 14.3, 0, Y0, ZB, ZI, 'ladrillo', BR);
  caja(18.85, ANCHO, 0, Y0, ZB, ZI, 'ladrillo', BR);
  caja(14.3, 18.85, 0, Y0, 2.1, ZI, 'ladrillo', BR2);

  // garage gate, recessed
  caja(0.3, 3.75, 0, Y0, 2.25, ZI, 'metal', 0x15110e);
  caja(0.3, 3.75, 2.65, Y0, 2.0, 2.25, 'metal', PORTON);
  caja(0.3, 3.75, 0.05, 0.3, 2.12, 2.25, 'metal', PORTON);
  caja(0.3, 3.75, 1.3, 1.42, 2.12, 2.25, 'metal', PORTON);
  const nl = 20, pl = 3.45 / nl;
  for (let i = 0; i < nl; i++) {
    const x = 0.3 + pl * i;
    caja(x + 0.025, x + pl - 0.025, 0.05, 2.65, 2.08, 2.25, 'metal', PORTON);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 0.3 + i * (3.45 - 0.08) / 4;
    caja(x, x + 0.08, 0, 2.65, 2.04, 2.25, 'metal', 0x2a201a);
  }

  // ground floor windows
  ventana('frente', 4.45, 7.2, 0.95, 2.75, ZB, {vidrio: 0x6f7a78, marco: MARCO, nx: 3});
  ventana('frente', 7.9, 8.8, 1.85, 2.7, ZB, {vidrio: VOSC, marco: MARCO, nx: 3});
  ventana('frente', 9.1, 11.15, 0.95, 2.75, ZB, {vidrio: 0xb4bcbc, marco: MARCO, nx: 3});
  caja(8.0, 8.25, 2.76, 2.9, 1.32, ZB, 'metal', 0x222222);

  // entrance, recessed
  ventana('frente', 11.55, 12.65, 0.45, 2.7, ZI, {vidrio: VOSC, marco: MARCO, nx: 2, saliente: 0.08});
  caja(13.1, 13.45, 1.6, 1.95, 1.45, ZB, 'metal', 0x4a4540);

  // recessed striped glass below the right bay
  ventana('frente', 14.4, 18.75, 0.6, 2.85, 2.1, {vidrio: 0x5c6a6c, marco: MARCO, nx: 4});
  for (let i = 0; i < 7; i++) {
    const y = 0.95 + i * 0.25;
    caja(14.48, 18.67, y, y + 0.09, 2.03, 2.1, 'liso', 0xc9cfcd);
  }

  // raised access platform, railing and planters
  caja(11.4, 19.0, 0, 0.45, 0.8, ZI, 'liso', ROJO);
  caja(10.9, 11.4, 0, 0.22, 0.8, ZB, 'liso', ROJO);
  baranda('frente', 12.6, 15.2, 0.45, 0.9, {alto: 0.9, color: 0x4a4744, cada: 0.3});
  caja(4.5, 10.9, 0, 0.18, 0.55, ZB, 'liso', ROJO);
  caja(4.5, 10.9, 0.18, 0.5, 0.58, ZB, 'ladrillo', BR);
  caja(4.65, 10.75, 0.5, 0.75, 0.72, ZB, 'liso', 0x5d7034);
  caja(15.4, 18.9, 0.45, 0.8, 0.85, 1.35, 'ladrillo', BR);
  caja(15.5, 18.8, 0.8, 1.0, 0.93, 1.27, 'liso', 0x4c6232);

  // ---------- Pale slab edge below the overhanging storeys ----------
  caja(0, ANCHO, 2.92, 3.04, 1.25, 2.9, 'concreto', LOSA);
  caja(4.55, 10.05, 2.92, 3.04, 0.4, 1.25, 'concreto', LOSA);
  caja(15.25, ANCHO, 2.92, 3.04, 0.03, 1.25, 'concreto', LOSA);

  // ---------- Upper volumes ----------
  const YR = 16.9, YP = 17.4, YP4 = 17.75, YT = 19.95;
  const Z1 = 1.3, Z2 = 0.45, Z4 = 0.08;
  caja(0, ANCHO, Y0, YR, Z1 + R, ATRAS, 'ladrillo', BR);
  caja(4.6, 10.0, Y0, YR, Z2 + R, Z1 + R, 'ladrillo', BR);
  caja(4.6, 10.0, YR, YT - 0.35, Z2 + R, 9, 'ladrillo', BR);
  caja(15.3, ANCHO, Y0, YP4, Z4 + R, 6, 'ladrillo', BR);

  // Brick skin with truly recessed openings.
  // each opening: [x0, x1, bottom offset, top offset, mullions[], glass]
  function bahia(x0, x1, z, pisos, yTop, vanos) {
    const zg = z + R;
    let yb = Y0;
    for (let f = 0; f < pisos; f++) {
      const a = SILL + f * PISO, b = a + HV;
      caja(x0, x1, yb, a, z, zg, 'ladrillo', BR);
      yb = b;
      let x = x0;
      for (const v of vanos) {
        if (v[0] > x) caja(x, v[0], a, b, z, zg, 'ladrillo', BR);
        const ya = a + v[2], yc = b - v[3];
        if (v[2] > 0) caja(v[0], v[1], a, ya, z, zg, 'ladrillo', BR);
        if (v[3] > 0) caja(v[0], v[1], yc, b, z, zg, 'ladrillo', BR);
        ventana('frente', v[0], v[1], ya, yc, zg, {vidrio: v[5], marco: MARCO, grosor: 0.07, saliente: 0.07});
        for (const m of v[4]) {
          caja(m - 0.035, m + 0.035, ya, yc, zg - 0.07, zg, 'metal', MARCO);
        }
        x = v[1];
      }
      if (x < x1) caja(x, x1, a, b, z, zg, 'ladrillo', BR);
    }
    caja(x0, x1, yb, yTop, z, zg, 'ladrillo', BR);
  }

  // 1: left bay above the garage
  bahia(0, 4.0, Z1, 5, YP, [[0.35, 3.8, 0, 0, [0.8], 0xa3a9ab]]);
  // 2: projecting bay, one storey taller
  bahia(4.6, 10.0, Z2, 6, YT, [[4.9, 9.75, 0, 0, [5.3, 7.35, 9.35], VID]]);
  // 3: recessed bay with the small service windows
  bahia(10.0, 15.3, Z1, 5, YP, [
    [10.6, 12.85, 0, 0, [12.5], VID],
    [13.45, 14.6, 0.95, 0.2, [14.02], VOSC]
  ]);
  // 4: right projecting bay
  bahia(15.3, ANCHO, Z4, 5, YP4, [[15.65, 18.7, 0, 0, [18.3], 0x9aa9b0]]);

  // oblique returns between bays
  function oblicua(xa, za, xb, zb, y0, y1, xc, zc) {
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'ladrillo', BR2);
    const mx = (xa + xc) / 2, mz = (za + zc) / 2;
    cuad([xa, y1, za], [xb, y1, zb], [xc, y1, zc], [mx, y1, mz], 'ladrillo', BR);
    cuad([xa, y0, za], [xb, y0, zb], [xc, y0, zc], [mx, y0, mz], 'concreto', LOSA);
  }
  oblicua(4.0, Z1, 4.6, Z2, Y0, YP, 4.6, Z1);
  oblicua(10.25, Z1, 10.0, Z2, Y0, YP, 10.0, Z1);
  oblicua(14.95, Z1, 15.3, Z4, Y0, YP, 15.3, Z1);
  // closes the skin between the left bay and the projecting bay
  caja(4.0, 4.6, Y0, YP, Z1, Z1 + R, 'ladrillo', BR);

  // ---------- Roof ----------
  techo(0.2, ANCHO - 0.2, 1.5, 29.0, YR + 0.02, 'concreto', TECHO);
  caja(0, 0.2, YR, YP, Z1 + R, ATRAS, 'ladrillo', BR);
  caja(ANCHO - 0.2, ANCHO, YR, YP, 6, ATRAS, 'ladrillo', BR);
  caja(0.2, ANCHO - 0.2, YR, YP, ATRAS - 0.2, ATRAS, 'ladrillo', BR);
  techo(15.4, 19.0, 0.35, 5.9, YP4 + 0.02, 'concreto', TECHO);

  // sixth-storey volume: parapet, roof, rear and side windows
  techo(4.8, 9.8, 0.65, 8.8, YT - 0.33, 'concreto', TECHO);
  caja(4.6, 4.8, YT - 0.35, YT, Z2 + R, 9, 'ladrillo', BR);
  caja(9.8, 10.0, YT - 0.35, YT, Z2 + R, 9, 'ladrillo', BR);
  caja(4.8, 9.8, YT - 0.35, YT, 8.8, 9, 'ladrillo', BR);
  ventana('fondo', 5.3, 9.3, 17.4, 19.2, 9, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 4.5, 7.5, 17.5, 19.2, 10.0, {vidrio: VID, marco: MARCO, nx: 2});

  // brick chimney at the right corner of the tall bay
  caja(8.75, 9.95, YT - 0.35, 20.35, 0.9, 2.2, 'ladrillo', BR);
  caja(8.9, 9.8, 20.35, 20.95, 1.05, 2.05, 'ladrillo', BR);
  caja(8.75, 9.95, 20.95, 21.2, 0.9, 2.2, 'ladrillo', BR2);
  for (let i = 0; i < 2; i++) {
    pano('frente', 9.0 + i * 0.4, 9.28 + i * 0.4, 20.5, 20.85, 1.03, 'liso', 0x2a1f1a);
    pano('der', 1.15 + i * 0.45, 1.45 + i * 0.45, 20.5, 20.85, 9.82, 'liso', 0x2a1f1a);
  }

  // stair and lift housing
  caja(10.8, 14.6, YR, 19.4, 12, 17, 'ladrillo', BR);
  caja(10.7, 14.7, 19.4, 19.55, 11.9, 17.1, 'concreto', LOSA);
  ventana('frente', 11.3, 12.2, YR + 0.1, 19.0, 12, {vidrio: VOSC, marco: MARCO});

  // ---------- Building name ----------
  aviso('frente', 15.6, 18.0, 3.52, 3.78, 0.055, 'EDIFICIO PORTOVECCHIO', {fondo: BR, tinta: 0x2a211d});
  aviso('frente', 15.9, 17.8, 3.18, 3.42, 0.055, 'AK. CR. 45 No 94-34', {fondo: BR, tinta: 0x2a211d});

  // ---------- Rear facade (inferred, same rhythm) ----------
  for (let f = 0; f < 5; f++) {
    const a = SILL + f * PISO, b = a + HV;
    ventana('fondo', 0.8, 4.0, a, b, ATRAS, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 5.0, 9.4, a, b, ATRAS, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 10.7, 12.9, a, b, ATRAS, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 13.5, 14.5, a + 0.95, b - 0.2, ATRAS, {vidrio: VOSC, marco: MARCO});
    ventana('fondo', 15.4, 18.4, a, b, ATRAS, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 1.0, 4.0, 0.9, 2.5, ATRAS, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 5.5, 9.0, 0.1, 2.5, ATRAS, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 15.4, 18.4, 0.9, 2.5, ATRAS, {vidrio: VID, marco: MARCO, nx: 2});
}
