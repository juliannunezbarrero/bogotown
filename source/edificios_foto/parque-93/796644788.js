export const medidas = { ancho: 31.0, fondo: 30.1, alto: 28.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x967361, BR2 = 0x7d5d4e, CO = 0xb9b2a4, BL = 0xcfcbc3, SO = 0xaaa69c;
  const PI = 0xc6b594, VI = 0x4a565c, VC = 0x8fa3a6, MA = 0x3b3835, RA = 0xa9c4c6;
  const MADERA = 0x6b3f28, OSC = 0x25211f;
  const X0 = 5.0, X1 = 30.7, ZF = 2.2, ZB = 29.0;
  const Y = k => 3.9 + 3.1 * (k - 2);
  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MAIN MASSING ----------
  caja(X0, X1, 3.55, Y(8), ZF, ZB, 'ladrillo', BR);
  // set-back top storey
  caja(7.2, 29.2, Y(8), 25.3, 3.0, 27.2, 'ladrillo', BR);
  // brick spine between the two halves of the facade
  caja(18, 20, 3.55, 28.2, 1.1, 8.5, 'ladrillo', BR2);
  sofito(18, 20, 1.1, ZF, 3.54, SO);
  caja(17.95, 20.05, 28.0, 28.18, 1.05, 8.55, 'concreto', CO);

  // ---------- LEFT PODIUM ----------
  caja(0.1, X0, 0, 4.2, 1.25, 29.9, 'ladrillo', 0xb39478);
  caja(0.1, X0, 4.2, 4.32, 1.2, 1.5, 'concreto', CO);
  pano('frente', 0.65, 4.65, 0.05, 2.95, 1.22, 'liso', MADERA);
  for (let i = 0; i <= 20; i++) {
    const x = 0.65 + i * 0.195;
    caja(x, x + 0.08, 0.05, 2.95, 1.17, 1.25, 'liso', 0x7d4c31);
  }
  caja(0.55, 4.75, 2.95, 3.07, 1.17, 1.25, 'metal', MA);
  baranda('frente', 0.15, 4.95, 4.32, 1.35, { alto: 1.2, color: 0x33383a, cada: 0.2 });
  baranda('izq', 1.35, 29.8, 4.2, 0.18, { alto: 1.2, color: 0x33383a, cada: 0.4 });
  baranda('fondo', 0.15, 4.95, 4.2, 29.8, { alto: 1.2, color: 0x33383a, cada: 0.4 });

  // ---------- GROUND FLOOR ----------
  caja(X0, X1, 0, 3.55, 14, ZB, 'ladrillo', BR);
  sofito(X0, X1, ZF, 14, 3.53, SO);
  caja(X0, 6.6, 0, 3.55, 2.6, 14, 'concreto', PI);
  pano('frente', 6.6, 16.2, 0, 3.55, 13.96, 'liso', OSC);
  pano('frente', 7.4, 10.6, 0.05, 2.7, 13.92, 'metal', 0x4b4a48);
  caja(11.7, 13.8, 0, 3.55, 2.6, 5.2, 'concreto', PI);
  caja(12.2, 13.3, 0, 3.55, 8.5, 9.6, 'concreto', PI);
  caja(16.2, 19.4, 0, 3.55, 2.4, 14, 'concreto', PI);
  for (let i = 1; i < 6; i++)
    pano('frente', 16.2, 19.4, i * 0.59, i * 0.59 + 0.015, 2.385, 'liso', 0xa99878);
  aviso('frente', 16.6, 19.0, 2.45, 2.9, 2.37, 'LA RESERVA', { fondo: PI, tinta: 0x6d604b });
  aviso('frente', 17.2, 18.4, 1.95, 2.35, 2.37, '93-65', { fondo: PI, tinta: 0x6d604b });
  caja(19.4, X1, 0, 3.55, 6, 14, 'liso', 0x4c3a30);
  caja(13.8, X1, 0, 0.3, 2.45, 6, 'concreto', 0xc8c2b4);
  // recessed lobby, wooden door and glazing
  pano('frente', 19.7, 21.5, 0.3, 3.2, 5.96, 'liso', MADERA);
  caja(20.57, 20.63, 0.3, 3.2, 5.9, 6, 'metal', MA);
  ventana('frente', 21.6, 23.5, 0.35, 3.3, 5.98, { vidrio: VI, marco: MA, nx: 2 });
  ventana('frente', 25.0, 29.0, 0.35, 3.3, 5.98, { vidrio: VI, marco: MA, nx: 4 });
  caja(23.5, 25.0, 0, 3.55, 2.6, 6, 'concreto', PI);
  caja(29.0, 30.5, 0, 3.55, 2.6, 6, 'concreto', PI);

  // ---------- FRONT BALCONIES ----------
  const balcon = (x0, x1, z0, z1, y, mat, col, h) => {
    caja(x0, x1, y - 0.35, y, z0, z1, 'concreto', CO);
    sofito(x0, x1, z0, z1, y - 0.36, SO);
    caja(x0, x1, y, y + h, z0, z0 + 0.18, mat, col);
    caja(x0, x0 + 0.18, y, y + h, z0 + 0.18, z1, mat, col);
    caja(x1 - 0.18, x1, y, y + h, z0 + 0.18, z1, mat, col);
    if (mat === 'ladrillo') {
      pano('frente', x0, x1, y - 0.12, y + 0.01, z0 - 0.01, mat, col);
      caja(x0, x1, y - 0.35, y - 0.12, z0 - 0.08, z0, 'concreto', BL);
      caja(x0, x1, y + h, y + h + 0.05, z0 - 0.03, z0 + 0.2, 'concreto', CO);
    }
    const yr = y + h + (mat === 'ladrillo' ? 0.05 : 0);
    const o = { alto: 0.35, color: 0x9aa3a5, vidrio: RA };
    baranda('frente', x0 + 0.05, x1 - 0.05, yr, z0 + 0.09, o);
    baranda('izq', z0 + 0.1, z1, yr, x0 + 0.09, o);
    baranda('der', z0 + 0.1, z1, yr, x1 - 0.09, o);
  };

  for (let k = 2; k <= 8; k++) {
    const y = Y(k);
    // left half: brick bands, concrete on the top storey
    if (k < 8) balcon(X0, k < 5 ? 18.4 : 18.0, 0.35, ZF, y, 'ladrillo', BR, 0.8);
    else balcon(5.3, 17.6, 0.35, 3.0, y, 'concreto', CO, 0.8);

    // right half: pale concrete trays
    if (k <= 4) {
      balcon(k === 4 ? 19.6 : 20.0, X1, 0.3, ZF, y, 'liso', BL, 0.85);
      pano('frente', 20.0, X1, y + 0.22, y + 0.26, 0.285, 'liso', 0x85827c);
    } else if (k <= 6) {
      balcon(20.0, 30.6, 0.3, ZF, y, 'concreto', BL, 0.75);
    } else {
      const zb = k === 8 ? 3.0 : ZF;
      balcon(20.1, 25.2, 0.3, zb, y, 'concreto', BL, 0.75);
      balcon(25.2, 30.5, 0.65, zb, y, 'concreto', BL, 0.75);
    }

    // floor-to-ceiling glazing behind the balconies
    const p = k === 8 ? 2.99 : ZF - 0.01;
    const a = k === 8 ? 7.7 : 6.0;
    const v = k < 5 ? VC : VI;
    ventana('frente', a, 11.2, y + 0.08, y + 2.55, p, { vidrio: v, marco: MA, nx: 3 });
    ventana('frente', 11.9, 17.5, y + 0.08, y + 2.55, p, { vidrio: v, marco: MA, nx: 4 });
    ventana('frente', 20.5, 26.8, y + 0.08, y + 2.55, p, { vidrio: VI, marco: MA, nx: 4 });
    ventana('frente', 27.4, k === 8 ? 28.9 : 30.2, y + 0.08, y + 2.55, p, { vidrio: VI, marco: MA, nx: 2 });
  }

  // ---------- LEFT SIDE ----------
  // brick with a window column near the front, louvred concrete bays behind
  for (let k = 2; k <= 7; k++) {
    const y = Y(k);
    const yb = k === 2 ? 4.35 : y + 0.55;
    caja(4.9, X0, k === 2 ? 4.2 : y - 0.35, yb, 8.0, 11.2, 'concreto', CO);
    ventana('izq', 8.0, 11.2, yb, y + 2.75, 4.99, { vidrio: k % 2 ? VI : VC, marco: MA, nx: 2 });
    caja(4.7, X0, k === 2 ? 4.2 : y - 0.35, yb, 14.6, 28.6, 'concreto', CO);
    ventana('izq', 14.7, 16.6, yb, y + 2.75, 4.99, { vidrio: VI, marco: MA });
    baranda('izq', 14.7, 16.6, yb, 4.78, { alto: 0.5, color: 0x9aa3a5, vidrio: RA });
    pano('izq', 16.8, 28.4, yb, y + 2.75, 4.96, 'metal', 0x77756f);
    const n = 9, d = (y + 2.75 - yb) / n;
    for (let i = 0; i < n; i++)
      caja(4.84, X0, yb + i * d, yb + i * d + d * 0.5, 16.8, 28.4, 'metal', 0x98958d);
  }
  caja(4.7, X0, Y(8) - 0.35, Y(8) + 0.6, 14.6, 28.6, 'concreto', CO);
  ventana('izq', 6.0, 11.0, Y(8) + 0.1, 25.0, 7.19, { vidrio: VI, marco: MA, nx: 3 });
  ventana('izq', 15.0, 24.0, Y(8) + 0.1, 25.0, 7.19, { vidrio: VI, marco: MA, nx: 5 });

  // ---------- RIGHT SIDE ----------
  for (let k = 2; k <= 7; k++) {
    const y = Y(k);
    caja(X1, 30.78, y - 0.35, y, ZF, ZB, 'concreto', CO);
    ventana('der', 5.0, 7.2, y + 0.8, y + 2.6, 30.71, { vidrio: VI, marco: MA, nx: 2 });
    ventana('der', 12.5, 15.3, y + 0.8, y + 2.6, 30.71, { vidrio: VC, marco: MA, nx: 2 });
    ventana('der', 21.5, 24.5, y + 0.8, y + 2.6, 30.71, { vidrio: VI, marco: MA, nx: 2 });
  }
  ventana('der', 6.0, 11.0, Y(8) + 0.1, 25.0, 29.21, { vidrio: VI, marco: MA, nx: 3 });
  ventana('der', 15.0, 23.0, Y(8) + 0.1, 25.0, 29.21, { vidrio: VI, marco: MA, nx: 4 });

  // ---------- BACK ----------
  for (let k = 2; k <= 8; k++) {
    const y = Y(k);
    const p = k === 8 ? 27.21 : 29.01;
    if (k < 8) {
      caja(6.0, 16.6, y - 0.35, y + 0.7, ZB, 29.35, 'concreto', CO);
      caja(19.4, 30.0, y - 0.35, y + 0.7, ZB, 29.35, 'concreto', CO);
      sofito(6.0, 16.6, ZB, 29.35, y - 0.36, SO);
      sofito(19.4, 30.0, ZB, 29.35, y - 0.36, SO);
    }
    const yb = k === 8 ? y + 0.1 : y + 0.72;
    ventana('fondo', 7.6, 11.4, yb, y + 2.55, p, { vidrio: VI, marco: MA, nx: 3 });
    ventana('fondo', 12.4, 16.2, yb, y + 2.55, p, { vidrio: VC, marco: MA, nx: 3 });
    ventana('fondo', 19.8, 23.6, yb, y + 2.55, p, { vidrio: VI, marco: MA, nx: 3 });
    ventana('fondo', 24.8, 28.6, yb, y + 2.55, p, { vidrio: VC, marco: MA, nx: 3 });
    ventana('fondo', 17.5, 18.5, y + 1.2, y + 2.4, p, { vidrio: VI, marco: MA });
  }
  ventana('fondo', 20.0, 28.0, 0.9, 2.8, 29.01, { vidrio: VI, marco: MA, nx: 5 });
  pano('fondo', 7.0, 11.5, 0.05, 2.8, 29.03, 'liso', MADERA);

  // ---------- TOP-STOREY TERRACE EDGES ----------
  const yt = Y(8), rt = { alto: 1.0, color: 0x9aa3a5, vidrio: RA };
  baranda('izq', 3.0, 28.8, yt, 5.12, rt);
  baranda('der', 3.0, 28.8, yt, 30.58, rt);
  baranda('fondo', 5.12, 30.58, yt, 28.85, rt);

  // ---------- ROOF ----------
  const techoVol = (x0, x1, z0, z1) => {
    caja(x0, x1, 25.3, 25.75, z0, z1, 'concreto', CO);
    sofito(x0, x1, z0, z1, 25.29, SO);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, 25.77, 'concreto', 0x8f8b84);
    caja(x0, x1, 25.75, 26.6, z0, z0 + 0.2, 'concreto', CO);
    caja(x0, x1, 25.75, 26.6, z1 - 0.2, z1, 'concreto', CO);
    caja(x0, x0 + 0.2, 25.75, 26.6, z0 + 0.2, z1 - 0.2, 'concreto', CO);
    caja(x1 - 0.2, x1, 25.75, 26.6, z0 + 0.2, z1 - 0.2, 'concreto', CO);
    pano('frente', x0, x1, 25.85, 25.89, z0 - 0.012, 'liso', 0x85827c);
  };
  techoVol(7.0, 18.0, 1.7, 27.4);
  techoVol(20.0, 27.2, 1.5, 27.4);
  techoVol(27.2, 29.6, 2.3, 27.4);
  caja(18, 20, 25.2, 26.6, 8.5, 27.4, 'concreto', CO);
  // lift and plant room
  caja(15.0, 22.5, 25.7, 27.8, 11.5, 17.5, 'ladrillo', BR);
  caja(14.9, 22.6, 27.8, 27.95, 11.4, 17.6, 'concreto', CO);
  pano('fondo', 18.2, 19.2, 26.6, 27.7, 17.52, 'metal', 0x6a6c6b);
  caja(10.0, 11.6, 25.7, 26.9, 18.0, 19.6, 'metal', 0x9b9d9c);
  caja(24.0, 25.6, 25.7, 26.9, 20.0, 21.6, 'metal', 0x9b9d9c);
}
