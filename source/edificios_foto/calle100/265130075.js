export const medidas = { ancho: 20.5, fondo: 30.6, alto: 32.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a6650, BR2 = 0x8c5a46, OSC = 0x26282a, MARCO = 0x1f2224;
  const VF = 0x8d9da5, VL = 0x3f524e, VD = 0x566268, GRIS = 0x77756f;
  const L = 0.1, R = 16.46, ZB = 24.9;
  // band k (1..8): underside height and front plane; the lower ones step back
  const yb = k => 2.7 + 3.1 * (k - 1);
  const zb = k => k === 1 ? 0 : k === 2 ? 0.9 : k === 3 ? 1.8 : 2.7;
  const HB = 1.5;

  // ---------- GROUND FLOOR ----------
  caja(0.9, R, 0, 2.7, 1.0, ZB, 'liso', OSC);
  caja(0.2, 0.9, 0, 2.7, 14, ZB, 'ladrillo', BR);
  caja(6, R, 0, 2.7, ZB, 30.4, 'ladrillo', BR);
  caja(R, 20.4, 0, 2.7, 2.9, 30.4, 'ladrillo', BR2);

  // front shopfronts
  ventana('frente', 0.95, 2.2, 0.1, 2.6, 1.0, {vidrio: 0x2e3638, marco: MARCO});
  ventana('frente', 2.2, 4.7, 0.1, 2.2, 1.0, {vidrio: 0x343b3e, marco: MARCO, nx: 2});
  ventana('frente', 4.7, 6.3, 0.05, 2.2, 1.0, {vidrio: 0x5a4030, marco: 0x3a2a22, nx: 2});
  ventana('frente', 6.3, 7.8, 0.1, 2.2, 1.0, {vidrio: 0x343b3e, marco: MARCO});
  ventana('frente', 7.8, 10, 0.1, 2.2, 1.0, {vidrio: 0x4b5a62, marco: MARCO});
  aviso('frente', 7.9, 9.9, 0.55, 2.1, 0.92, 'VER LOS DETALLES, VER SIN LÍMITES.', {fondo: 0x3b3a40, tinta: 0xffffff});
  aviso('frente', 7.9, 9.9, 0.2, 0.55, 0.92, 'óptica dr. méndez', {fondo: 0xd9dde2, tinta: 0x2a5fa8});
  aviso('frente', 2.2, 10, 2.2, 2.7, 0.93, 'óptica dr. méndez', {fondo: 0xc9c5bf, tinta: 0x2b2b2b});
  ventana('frente', 10, 13.4, 0.1, 2.2, 1.0, {vidrio: 0x6d8494, marco: 0x3b4a63, nx: 3});
  ventana('frente', 13.4, 15.6, 0.05, 2.2, 1.0, {vidrio: 0x46586a, marco: 0x24408a, nx: 2});
  aviso('frente', 10, 15.6, 2.2, 2.7, 0.93, 'Lafam', {fondo: 0x1c3a94, tinta: 0xffffff});
  aviso('frente', 11.3, 12.1, 0.8, 1.95, 0.92, 'Lafam', {fondo: 0xb9d0e2, tinta: 0x1c3a94});
  aviso('frente', 14.6, 15.4, 0.7, 2.0, 0.92, '50%', {fondo: 0xc23a48, tinta: 0xffffff});
  ventana('frente', 15.6, 16.4, 0.05, 2.6, 1.0, {vidrio: 0x7f8b8c, marco: MARCO});
  ventana('frente', 16.55, 20.3, 0.05, 2.6, 2.9, {vidrio: 0x7f8b8c, marco: MARCO, nx: 3});
  aviso('frente', 17.0, 18.1, 1.4, 2.2, 2.82, 'SE ARRIENDA', {fondo: 0xe6cf2e, tinta: 0x1a1a1a});
  aviso('frente', 18.7, 19.9, 1.4, 2.2, 2.82, 'SE ARRIENDA', {fondo: 0xe8e4e0, tinta: 0xb03030});

  // left side: shop windows, then brick with the office entrance
  for (let i = 0; i < 5; i++) {
    const a = 1.1 + i * 2.55;
    ventana('izq', a, a + 2.5, 0.1, 2.2, 0.9, {vidrio: i % 2 ? 0x55625f : 0x323b3c, marco: MARCO, nx: 2});
  }
  aviso('izq', 1.1, 8.7, 2.2, 2.65, 0.83, 'óptica dr. méndez', {fondo: 0xc9c5bf, tinta: 0x2b2b2b});
  aviso('izq', 1.5, 2.9, 0.4, 2.0, 0.82, 'óptica', {fondo: 0x4a4648, tinta: 0xffffff});
  ventana('izq', 17.4, 20.6, 0.05, 2.15, 0.2, {vidrio: 0x2b3334, marco: MARCO, nx: 3});
  aviso('izq', 17.6, 20.4, 2.2, 2.65, 0.17, '100-16', {fondo: 0x6f4938, tinta: 0x1c1a19});

  // ---------- BRICK BANDS AND GLAZED STOREYS ----------
  for (let k = 1; k <= 7; k++) caja(L, R, yb(k), yb(k) + HB, zb(k), ZB, 'ladrillo', BR);
  caja(L, R, yb(8), yb(8) + 0.8, 2.7, 10.3, 'ladrillo', BR);
  caja(L, R, yb(8), yb(8) + HB, 10.3, ZB, 'ladrillo', BR);

  for (let k = 2; k <= 8; k++) {
    const y0 = yb(k) - 1.6, y1 = yb(k), z = zb(k) + 0.25;
    caja(0.35, 16.2, y0, y1, z, ZB, 'liso', OSC);
    const fin = k === 2 ? 16.15 : 12.48;
    if (k <= 5) {
      ventana('frente', 0.85, 8.4, y0, y1, z, {vidrio: VF, marco: MARCO, grosor: 0.05, nx: 4});
      ventana('frente', 8.4, 9.2, y0, y1, z, {vidrio: 0x2c3335, marco: MARCO, nx: 2});
      ventana('frente', 9.2, fin, y0, y1, z, {vidrio: k === 2 ? VD : VF, marco: MARCO, grosor: 0.05, nx: k === 2 ? 4 : 2});
    } else {
      ventana('frente', 0.6, 10.9, y0, y1, z, {vidrio: VF, marco: MARCO, grosor: 0.05, nx: 5});
      ventana('frente', 10.9, fin, y0, y1, z, {vidrio: 0x4a4644, marco: MARCO, grosor: 0.05});
    }
    ventana('izq', z + 0.35, 12.5, y0, y1, 0.35, {vidrio: VL, marco: MARCO, grosor: 0.05, nx: 6});
    ventana('izq', 12.5, 23.4, y0, y1, 0.35, {vidrio: VL, marco: MARCO, grosor: 0.05, nx: 6});
    // right side: bays behind the tower
    for (let i = 0; i < 6; i++) {
      const a = 5.55 + i * 3.2;
      ventana('der', a, a + 3.1, y0, y1, 16.2, {vidrio: k === 8 ? 0x9aa5a6 : VD, marco: MARCO, grosor: 0.06, nx: k === 8 ? 4 : 2});
    }
  }

  // full-height brick pier at the far end of the left side
  caja(0.12, 1.6, 2.7, 28.8, 23.4, 24.88, 'ladrillo', BR);

  // street plate on the corner
  aviso('frente', 0.75, 1.85, 3.25, 3.75, -0.03, 'Av Calle 100 · Carrera 19', {fondo: 0x2f6b52, tinta: 0xffffff});

  // ---------- SET-BACK TOP STOREY ----------
  caja(0.35, 16.2, 25.2, 27.5, 10.55, ZB, 'liso', OSC);
  caja(L, R, 27.5, 28.2, 10.3, ZB, 'ladrillo', BR);
  ventana('izq', 10.7, 23.4, 25.9, 27.5, 0.35, {vidrio: VL, marco: MARCO, grosor: 0.05, nx: 7});
  ventana('frente', 0.5, 16.1, 25.3, 27.5, 10.55, {vidrio: 0x39454a, marco: MARCO, nx: 8});
  ventana('der', 10.7, 24.7, 25.9, 27.5, 16.2, {vidrio: VD, marco: MARCO, nx: 9});
  // upper parapet and roof
  caja(L, R, 28.2, 28.8, 10.3, 10.55, 'ladrillo', BR);
  caja(L, R, 28.2, 28.8, 24.65, ZB, 'ladrillo', BR);
  caja(L, L + 0.25, 28.2, 28.8, 10.55, 24.65, 'ladrillo', BR);
  caja(R - 0.25, R, 28.2, 28.8, 10.55, 24.65, 'ladrillo', BR);
  techo(L + 0.25, R - 0.25, 10.55, 24.65, 28.22, 'concreto', GRIS);
  // front terrace: parapet, floor, railing
  caja(L, 12.5, 25.2, 25.9, 2.7, 2.95, 'ladrillo', BR);
  caja(L, L + 0.25, 25.2, 25.9, 2.95, 10.3, 'ladrillo', BR);
  caja(R - 0.25, R, 25.2, 25.9, 5.5, 10.3, 'ladrillo', BR);
  techo(L + 0.25, R - 0.25, 2.95, 10.3, 25.22, 'concreto', GRIS);
  baranda('frente', 0.2, 12.45, 25.9, 2.82, {alto: 0.4, color: 0x3a3c3e, cada: 1.5});
  baranda('izq', 2.85, 10.2, 25.9, 0.22, {alto: 0.4, color: 0x3a3c3e, cada: 1.5});
  // roof equipment
  caja(0.6, 4.2, 28.2, 30, 21.4, 24.4, 'metal', 0x3b3e42);
  caja(8.5, 12.5, 28.2, 30, 17, 21, 'ladrillo', BR2);
  techo(8.5, 12.5, 17, 21, 30.02, 'concreto', GRIS);
  caja(2.0, 2.06, 30, 32.4, 22, 22.06, 'metal', 0x8a8c8e);
  caja(3.4, 3.45, 30, 31.4, 22.6, 22.65, 'metal', 0x8a8c8e);
  caja(3.1, 3.75, 31.1, 31.15, 22.6, 22.65, 'metal', 0x8a8c8e);

  // ---------- BRICK TOWER WITH VERTICAL LETTERING ----------
  caja(12.5, 16.5, 5.8, 26.6, 0.88, 5.5, 'ladrillo', BR);
  techo(12.7, 16.3, 1.08, 5.3, 26.62, 'concreto', GRIS);

  const F = {
    C: [[1,1,0,1,0,0,1,0]],
    O: [[0,0,0,1,1,1,1,0,0,0]],
    N: [[0,0,0,1,1,0,1,1]],
    S: [[1,1,0,1,0,.5,1,.5,1,0,0,0]],
    R: [[0,0,0,1,1,1,1,.5,0,.5],[.4,.5,1,0]],
    I: [[.5,0,.5,1]],
    F: [[1,1,0,1,0,0],[0,.5,.8,.5]],
    A: [[0,0,.5,1,1,0],[.2,.4,.8,.4]],
    E: [[1,1,0,1,0,0,1,0],[0,.5,.8,.5]],
    L: [[0,1,0,0,1,0]]
  };
  const texto = 'CONSORCIO FINANCIERO NACIONAL';
  const paso = 0.63, an = 0.42, al = 0.8, g = 0.055, zl = 0.83;
  for (let i = 0; i < texto.length; i++) {
    const trazos = F[texto[i]];
    if (!trazos) continue;
    const yL = 7.1 + i * paso;
    for (const t of trazos) {
      for (let j = 0; j + 3 < t.length; j += 2) {
        // letters rotated: they read upwards, tops pointing left
        const xa = 14.2 - t[j + 1] * al, ya = yL + t[j] * an;
        const xb = 14.2 - t[j + 3] * al, yB = yL + t[j + 2] * an;
        const dx = xb - xa, dy = yB - ya, d = Math.sqrt(dx * dx + dy * dy);
        const ux = dx / d * g, uy = dy / d * g;
        cuad([xa - ux - uy, ya - uy + ux, zl], [xb + ux - uy, yB + uy + ux, zl],
             [xb + ux + uy, yB + uy - ux, zl], [xa - ux + uy, ya - uy - ux, zl], 'liso', 0xb5a88c);
      }
    }
  }

  // ---------- RIGHT-HAND PODIUM AND GLAZED TERRACE ----------
  caja(R, 20.5, 2.7, 4.2, 2.1, 30.4, 'ladrillo', BR);
  techo(16.5, 20.3, 12, 30.2, 4.22, 'concreto', GRIS);
  caja(16.2, 20.1, 4.2, 5.8, 2.7, 12, 'liso', OSC);
  caja(16.2, 20.3, 5.8, 6.1, 2.45, 12.1, 'metal', 0x2b2d30);
  ventana('frente', 16.55, 20.05, 4.2, 5.8, 2.7, {vidrio: VD, marco: MARCO, nx: 4});
  ventana('der', 2.8, 11.9, 4.2, 5.8, 20.1, {vidrio: VD, marco: MARCO, nx: 7});
  baranda('frente', 12.8, 16.4, 4.2, 0.45, {alto: 0.45, color: 0x2b2d30, cada: 1.2});
  baranda('frente', 16.55, 20.4, 4.2, 2.25, {alto: 0.45, color: 0x2b2d30, cada: 1.2});
  baranda('der', 12.2, 30.2, 4.2, 20.4, {alto: 0.9, color: 0x2b2d30, cada: 1.5});

  // ---------- REAR VOLUME ----------
  for (let k = 1; k <= 8; k++) {
    caja(6, R, yb(k), yb(k) + HB, ZB, 30.4, 'ladrillo', BR);
    if (k > 1) {
      const y0 = yb(k) - 1.6, y1 = yb(k);
      caja(6, 16.2, y0, y1, ZB, 30.15, 'liso', OSC);
      ventana('fondo', 6.3, 11.2, y0, y1, 30.15, {vidrio: VD, marco: MARCO, nx: 3});
      ventana('fondo', 11.2, 16.1, y0, y1, 30.15, {vidrio: VD, marco: MARCO, nx: 3});
      ventana('der', 25, 30.05, y0, y1, 16.2, {vidrio: VD, marco: MARCO, nx: 3});
    }
  }
  techo(6.1, 16.3, 25, 30.3, 25.92, 'concreto', GRIS);
  ventana('fondo', 8, 10.4, 0.05, 2.3, 30.4, {vidrio: 0x2e3638, marco: MARCO, nx: 2});

  // dark curtain-wall stair volume with vertical fins
  caja(2.15, 6, 0, 26.4, ZB, 30.35, 'metal', 0x25272a);
  ventana('izq', 25.0, 30.3, 3.0, 26.1, 2.15, {vidrio: 0x8b866c, marco: MARCO, saliente: 0.04, nx: 5, ny: 15});
  ventana('izq', 25.2, 30.1, 0.1, 2.7, 2.15, {vidrio: 0x333b3c, marco: MARCO, saliente: 0.04, nx: 4});
  for (let i = 0; i <= 5; i++) {
    const z = 24.98 + i * 1.05;
    caja(2.02, 2.2, 2.8, 26.4, z, z + 0.08, 'metal', 0x1c1e20);
  }
  ventana('fondo', 2.4, 5.8, 3.0, 26.1, 30.35, {vidrio: 0x6d6c5e, marco: MARCO, nx: 3, ny: 15});
  techo(2.25, 5.95, 25, 30.25, 26.42, 'concreto', GRIS);
}
