export const medidas = { ancho: 22, fondo: 24.8, alto: 33.6 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8765e, BW = 0x9c5f47, BD = 0x80503f, BP = 0x5e4a46;
  const MARCO = 0x4a4038, VID = 0x47525c, NEGRO = 0x1b1c1e, MARMOL = 0xcfc8ba;
  const ROJO = 0xd2482a, PISO = 0x77706a, GRIS = 0x8b8780;

  // box with a closed underside
  const cj = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };

  const Y0 = 4.0, SILL = 5.8, PISOH = 2.9, VH = 1.5, N = 9;
  const TOP = 32.2, ZC = 1.4, ZB = 19;

  // ---------- TOWER CORE ----------
  cj(4.7, 17.3, Y0, 31.6, ZC, ZB, 'ladrillo', BW);
  cj(5.12, 16.88, Y0, 31.6, 1.18, ZC, 'ladrillo', BW);
  techo(4.95, 17.05, 1.65, ZB - 0.25, 31.63, 'concreto', GRIS);
  caja(4.7, 4.95, 31.6, 32.0, ZC, ZB, 'ladrillo', BW);
  caja(17.05, 17.3, 31.6, 32.0, ZC, ZB, 'ladrillo', BW);
  caja(4.95, 17.05, 31.6, 32.0, ZB - 0.25, ZB, 'ladrillo', BW);
  // roof plant room, set back from the street
  caja(8.6, 13.4, 31.6, 33.5, 10, 15, 'ladrillo', BW);
  caja(8.5, 13.5, 33.45, 33.6, 9.9, 15.1, 'concreto', GRIS);

  // ---------- PROJECTING FRONT: brick bands and ribbon windows ----------
  const banda = (y0, y1) => {
    cj(5.5, 16.5, y0, y1, 0, ZC, 'ladrillo', BR);
    cj(5.45, 16.55, y1 - 0.12, y1, -0.05, ZC, 'ladrillo', BD);
    cj(5.47, 16.53, y0, y0 + 0.2, -0.03, ZC, 'ladrillo', BD);
  };
  banda(Y0, SILL);
  const g = 0.38, m = 2.1, e = 1.47;
  const anchos = [e, m, m, m, e];
  for (let i = 0; i < N; i++) {
    const y0 = SILL + i * PISOH, y1 = y0 + VH;
    caja(5.62, 16.38, y0, y1, 0.14, ZC, 'metal', MARCO);
    let x = 5.62;
    for (let k = 0; k < 5; k++) {
      ventana('frente', x, x + anchos[k], y0 + 0.02, y1 - 0.02, 0.14,
        { vidrio: (i + k) % 3 === 0 ? 0x596570 : VID, marco: MARCO, grosor: 0.05, saliente: 0.05 });
      x += anchos[k];
      if (k < 4) {
        if (i === 0 && (k === 1 || k === 2)) {
          ventana('frente', x + 0.01, x + 0.17, y0 + 0.03, y1 - 0.03, 0.14, { vidrio: VID, marco: MARCO, grosor: 0.03, saliente: 0.08 });
          ventana('frente', x + 0.21, x + 0.37, y0 + 0.03, y1 - 0.03, 0.14, { vidrio: VID, marco: MARCO, grosor: 0.03, saliente: 0.08 });
        } else {
          ventana('frente', x + 0.03, x + 0.27, y0 + 0.03, y1 - 0.03, 0.14, { vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.08 });
        }
        x += g;
      }
    }
    // glass returns at both corners
    ventana('izq', 0.18, 1.16, y0 + 0.02, y1 - 0.02, 5.62, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    ventana('der', 0.18, 1.16, y0 + 0.02, y1 - 0.02, 16.38, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05 });
    banda(y1, i === N - 1 ? TOP : y0 + PISOH);
  }
  techo(5.6, 16.4, 0.1, ZC, TOP + 0.0, 'concreto', GRIS);

  // ---------- TOWER SIDES AND BACK ----------
  for (let i = 1; i < N; i++) {
    const y0 = SILL + i * PISOH + 0.1, y1 = y0 + 1.35;
    for (let k = 0; k < 3; k++) {
      const z = 6.4 + k * 4.1;
      ventana('izq', z, z + 2.6, y0, y1, 4.7, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('der', z, z + 2.6, y0, y1, 17.3, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    for (let k = 0; k < 4; k++) {
      const x = 5.4 + k * 2.95;
      ventana('fondo', x, x + 2.35, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }

  // ---------- LOW SIDE WINGS AND REAR PODIUM ----------
  const HW = 8.2, HP = 8.9;
  caja(0, 4.7, 0, HW, 1.75, 24.8, 'ladrillo', BW);
  caja(17.3, 22, 0, HW, 1.9, 24.8, 'ladrillo', BW);
  cj(17.3, 22, Y0, HW, 1.75, 1.9, 'ladrillo', BW);
  caja(4.7, 17.3, 0, Y0, 4, 24.8, 'ladrillo', BW);
  caja(4.7, 17.3, Y0, HW, ZB, 24.8, 'ladrillo', BW);
  techo(0.25, 4.7, 2, 24.55, HW + 0.03, 'concreto', GRIS);
  techo(17.3, 21.75, 2, 24.55, HW + 0.03, 'concreto', GRIS);
  techo(4.7, 17.3, ZB, 24.55, HW + 0.03, 'concreto', GRIS);
  caja(0, 0.25, HW, HP, 1.75, 24.8, 'ladrillo', BW);
  caja(21.75, 22, HW, HP, 1.75, 24.8, 'ladrillo', BW);
  caja(0.25, 21.75, HW, HP, 24.55, 24.8, 'ladrillo', BW);
  for (let k = 0; k < 6; k++) {
    const x = 1.0 + k * 3.5;
    ventana('fondo', x, x + 2.4, 5.7, 7.2, 24.8, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', x, x + 2.4, 1.5, 3.0, 24.8, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  for (let s = 0; s < 2; s++) {
    const R = (a, b) => s === 0 ? [a, b] : [22 - b, 22 - a];
    const bloque = (a, b, y0, y1, z0, z1, c) => { const r = R(a, b); cj(r[0], r[1], y0, y1, z0, z1, 'ladrillo', c); };
    bloque(0, 1.5, 4.5, HP, 1.3, 2.0, BW);            // outer pier
    bloque(1.5, 4.7, HW, HP - 0.08, 1.75, 2.0, BW);   // recessed parapet
    bloque(1.85, 4.3, 7.25, HP + 0.02, 1.3, 1.95, BW);  // upper projecting box
    bloque(1.83, 4.32, 7.25, 7.42, 1.27, 1.75, BD);
    bloque(1.85, 4.3, 4.5, 5.65, 1.3, 1.75, BW);      // lower projecting box
    bloque(1.83, 4.32, 5.53, 5.67, 1.27, 1.75, BD);
    bloque(1.83, 4.32, 4.5, 4.64, 1.27, 1.75, BD);
    const a = R(1.5, 3.5), b = R(3.5, 4.7);
    ventana('frente', a[0], a[1], 5.7, 7.22, 1.75, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', b[0], b[1], 5.7, 7.22, 1.75, { vidrio: VID, marco: MARCO });
  }

  // ---------- GARAGE (left wing) ----------
  caja(0, 0.55, 0, 4.5, 1.3, 1.75, 'ladrillo', BW);
  cj(0.55, 4.7, 3.0, 4.5, 1.3, 1.75, 'ladrillo', BW);
  cj(0.55, 4.7, 3.0, 3.18, 1.27, 1.75, 'ladrillo', BD);
  pano('frente', 0.55, 4.7, 0, 3.0, 1.73, 'metal', 0x121315);
  const riel = (y0, y1) => cj(0.55, 4.7, y0, y1, 1.56, 1.75, 'metal', NEGRO);
  riel(0.04, 0.16); riel(0.85, 0.93); riel(2.42, 2.55); riel(2.9, 3.0);
  for (let k = 0; k <= 6; k++) {
    const x = 0.55 + k * (4.07 / 6);
    caja(x, x + 0.08, 0, 3.0, 1.54, 1.75, 'metal', NEGRO);
  }
  for (let k = 1; k < 36; k++) {
    const x = 0.55 + k * (4.15 / 36);
    caja(x - 0.012, x + 0.012, 0.1, 2.95, 1.61, 1.66, 'metal', 0x2b2c2f);
  }
  aviso('frente', 2.3, 2.62, 1.85, 2.08, 1.53, 'GARAJE', { fondo: 0xe8e8e4, tinta: 0x333333 });

  // ---------- GROUND FLOOR UNDER THE TOWER ----------
  const PL = 0.85;
  cuad([5.5, 3.99, 0], [16.5, 3.99, 0], [16.5, 3.99, 4], [5.5, 3.99, 4], 'liso', 0x3a332f);
  caja(4.9, 22, 0, PL, -0.2, 4, 'ladrillo', BP);
  techo(4.9, 22, -0.2, 4, PL + 0.01, 'liso', PISO);
  // brick piers
  caja(4.7, 5.9, 0, Y0, 1.3, 4, 'ladrillo', BW);
  caja(10.5, 11.3, 0, Y0, 1.3, 4, 'ladrillo', BW);
  caja(12.7, 13.7, 0, Y0, 1.3, 4, 'ladrillo', BW);
  caja(16.6, 17.3, 0, Y0, 1.3, 4, 'ladrillo', BW);
  caja(21.3, 22, 0, 4.5, 1.3, 1.95, 'ladrillo', BW);
  cj(17.3, 21.3, 3.3, 4.5, 1.3, 1.95, 'ladrillo', BW);

  // entrance: two nested marble portals in a deep recess
  caja(5.9, 10.5, PL, Y0, 3.2, 4, 'liso', 0x2a2523);
  caja(6.1, 6.5, PL, 3.8, 2.0, 3.2, 'liso', MARMOL);
  caja(9.8, 10.2, PL, 3.8, 2.0, 3.2, 'liso', MARMOL);
  cj(6.5, 9.8, 3.45, 3.8, 2.0, 3.2, 'liso', MARMOL);
  ventana('frente', 6.5, 6.9, PL, 3.45, 3.0, { vidrio: 0x2c3136, marco: NEGRO, grosor: 0.04 });
  ventana('frente', 9.4, 9.8, PL, 3.45, 3.0, { vidrio: 0x2c3136, marco: NEGRO, grosor: 0.04 });
  caja(6.5, 9.8, PL, 3.45, 3.0, 3.2, 'metal', NEGRO);
  caja(6.9, 7.28, PL, 3.3, 2.45, 3.2, 'liso', MARMOL);
  caja(9.02, 9.4, PL, 3.3, 2.45, 3.2, 'liso', MARMOL);
  cj(7.28, 9.02, 3.0, 3.3, 2.45, 3.2, 'liso', MARMOL);
  ventana('frente', 7.28, 9.02, PL, 3.0, 2.98, { vidrio: 0x2a2e33, marco: NEGRO, nx: 2 });
  caja(8.68, 8.72, 1.5, 2.6, 2.88, 2.99, 'metal', 0xc8c8c8);
  aviso('frente', 10.62, 11.18, 3.0, 3.2, 1.28, '19-38', { fondo: BW, tinta: 0x3a2a22 });
  aviso('frente', 10.62, 10.9, 2.82, 2.94, 1.28, '19-38', { fondo: 0x1f6a78, tinta: 0xffffff });

  // shopfronts
  caja(11.3, 12.7, PL, Y0, 1.9, 4, 'metal', NEGRO);
  ventana('frente', 11.3, 12.7, PL + 0.05, 3.25, 1.9, { vidrio: 0x5b6a6c, marco: 0x9a9a96, nx: 2 });
  cj(11.3, 12.7, 3.25, 3.95, 1.4, 1.95, 'liso', ROJO);
  caja(13.7, 16.6, PL, Y0, 2.4, 4, 'metal', NEGRO);
  ventana('frente', 13.7, 15.5, PL + 0.03, 3.3, 2.4, { vidrio: 0x5a5148, marco: NEGRO, nx: 2 });
  ventana('frente', 15.5, 16.6, PL + 0.03, 3.3, 2.4, { vidrio: 0x5a5148, marco: NEGRO });
  ventana('frente', 17.3, 21.3, PL + 0.05, 3.28, 1.88, { vidrio: 0x5b6266, marco: 0x3b3b3b, nx: 3 });

  // Panamericana fascia, continuous to the right end
  cj(13.7, 21.95, 3.3, 3.98, 1.12, 1.32, 'liso', ROJO);
  cj(13.7, 16.6, 3.3, 3.98, 1.32, 2.42, 'liso', 0x2a2523);
  const capsula = (x0, x1, yc, r, p, color) => {
    const L = r * 1.1, n = 6;
    pano('frente', x0, x1, yc - r, yc + r, p, 'liso', color);
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const h0 = r * Math.sqrt(1 - t0 * t0);
      const h1 = Math.max(0.015, r * Math.sqrt(Math.max(0, 1 - t1 * t1)));
      cuad([x1 + L * t0, yc - h0, p], [x1 + L * t1, yc - h1, p], [x1 + L * t1, yc + h1, p], [x1 + L * t0, yc + h0, p], 'liso', color);
      cuad([x0 - L * t0, yc - h0, p], [x0 - L * t1, yc - h1, p], [x0 - L * t1, yc + h1, p], [x0 - L * t0, yc + h0, p], 'liso', color);
    }
  };
  capsula(15.3, 17.5, 3.64, 0.29, 1.105, 0x222222);
  capsula(15.3, 17.5, 3.64, 0.25, 1.09, 0xd9d9d6);
  aviso('frente', 15.2, 17.6, 3.48, 3.8, 1.075, 'PANAMERICANA', { fondo: 0xd9d9d6, tinta: 0x18181a });
  capsula(20.2, 21.4, 3.64, 0.27, 1.105, 0xf0eeea);
  aviso('frente', 20.15, 21.45, 3.49, 3.79, 1.09, 'Express', { fondo: 0xf0eeea, tinta: 0xd8481f });

  // building name on the first brick band
  aviso('frente', 7.5, 8.15, 4.86, 5.1, -0.015, 'ONE', { fondo: BR, tinta: 0x4a3428 });
  aviso('frente', 7.5, 9.1, 4.52, 4.76, -0.015, 'HUNDRED', { fondo: BR, tinta: 0x4a3428 });

  // ---------- STEPS, PLANTERS AND TERRACE RAILING ----------
  const gradas = (x0, x1) => {
    for (let k = 0; k < 4; k++) {
      const y = 0.17 * (k + 1), z = -1.4 + k * 0.3;
      caja(x0, x1, 0, y, z, -0.2, 'ladrillo', BP);
      techo(x0, x1, z + 0.06, k < 3 ? z + 0.3 : -0.2, y + 0.008, 'liso', PISO);
    }
  };
  gradas(6.2, 11.3);
  gradas(12.7, 16.3);
  const matera = (x0, x1) => {
    caja(x0, x1, 0, 1.2, -1.5, -0.1, 'ladrillo', BP);
    caja(x0 - 0.0, x1, 1.2, 1.28, -1.5, -0.1, 'ladrillo', 0x6d5750);
    caja(x0 + 0.1, x1 - 0.1, 1.28, 1.55, -1.4, -0.2, 'liso', 0x8d9a35);
    caja(x0 + 0.2, x1 - 0.2, 1.55, 1.65, -1.3, -0.3, 'liso', 0xa3ad3e);
  };
  matera(4.9, 6.2);
  matera(11.3, 12.7);
  matera(16.3, 17.7);
  caja(5.25, 5.85, 0.15, 0.35, -1.5, -1.45, 'metal', 0x161616);
  baranda('frente', 17.7, 21.95, PL, -0.12, { alto: 0.95, color: 0x9a9d9f, cada: 1.0 });
}
