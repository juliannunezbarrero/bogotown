export const medidas = { ancho: 26.2, fondo: 19.0, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, PANEL = 0x222327, NERV = 0x2d2f34, VIGA = 0x17181a;
  const ROJO = 0xb3222a, ROJO2 = 0xc93038, ROJO3 = 0x8f1a22, VINO = 0x6a1420;
  const VID = 0x3c4650, VOSC = 0x20262b, CONC = 0x9a9484, TOLDO = 0x44474c;
  const XI = 0.15, XD = 21.0, ZF = 7.4, ZB = 18.65, ZG = 8.3, ZR = 13.0;
  const ejes = [0.3, 5.45, 10.6, 15.7, 20.88];

  // ---- Main volumes ----
  caja(XI, XD, 0, 3.8, ZG, ZB, 'liso', NEGRO);
  caja(XI, XD, 3.7, 7.25, ZF, ZB, 'metal', PANEL);

  // ---- Upper front: three corrugated bays and one glazed bay ----
  for (let b = 0; b < 3; b++) {
    const a = ejes[b] + 0.2, c = ejes[b + 1] - 0.2, n = 19;
    for (let i = 0; i < n; i++) {
      const x = a + (c - a) * (i + 0.5) / n;
      caja(x - 0.05, x + 0.05, 3.9, 7.0, ZF - 0.06, ZF + 0.02, 'metal', NERV);
    }
  }
  ventana('frente', 15.85, 20.74, 3.98, 6.98, ZF, {vidrio: VID, marco: VIGA, grosor: 0.06, saliente: 0.06, nx: 3, ny: 6});
  for (const x of ejes) caja(x - 0.13, x + 0.13, 3.6, 7.1, 7.23, ZF + 0.05, 'metal', VIGA);

  // Perimeter beams
  caja(0.05, 21.3, 7.0, 7.62, 7.2, 7.65, 'metal', VIGA);
  caja(20.8, 21.3, 7.0, 7.55, 7.6, ZB, 'metal', VIGA);
  caja(0.05, 0.4, 7.0, 7.6, 7.6, ZB, 'metal', VIGA);
  caja(0.05, 21.3, 7.0, 7.6, ZB - 0.2, ZB + 0.08, 'metal', VIGA);
  caja(0.1, 21.12, 3.62, 3.86, 7.22, ZF + 0.05, 'metal', VIGA);

  // ---- Gabled metal roof ----
  const rx0 = 0.1, rx1 = 20.75, ye = 7.6, yr = 9.25;
  cuad([rx0, ye, 7.35], [rx1, ye, 7.35], [rx1, yr, ZR], [rx0, yr, ZR], 'metal', 0x292b2f);
  cuad([rx0, yr, ZR], [rx1, yr, ZR], [rx1, ye, ZB], [rx0, ye, ZB], 'metal', 0x292b2f);
  for (let i = 0; i <= 40; i++) {
    const x = rx0 + 0.04 + (rx1 - rx0 - 0.08) * i / 40;
    cuad([x - 0.03, ye + 0.04, 7.35], [x + 0.03, ye + 0.04, 7.35], [x + 0.03, yr + 0.04, ZR], [x - 0.03, yr + 0.04, ZR], 'metal', 0x3a3d42);
    cuad([x - 0.03, yr + 0.04, ZR], [x + 0.03, yr + 0.04, ZR], [x + 0.03, ye + 0.04, ZB], [x - 0.03, ye + 0.04, ZB], 'metal', 0x3a3d42);
  }
  caja(rx0, rx1, yr - 0.05, yr + 0.08, ZR - 0.15, ZR + 0.15, 'metal', VIGA);

  // Gable ends: glazed on the right, sheet metal on the left
  const gx = 20.6;
  cuad([gx, 7.2, 7.4], [gx, 7.2, ZR], [gx, yr, ZR], [gx, ye, 7.4], 'vidrio', VID);
  cuad([gx, 7.2, ZR], [gx, 7.2, ZB], [gx, ye, ZB], [gx, yr, ZR], 'vidrio', VID);
  cuad([0.2, 7.2, 7.4], [0.2, 7.2, ZR], [0.2, yr, ZR], [0.2, ye, 7.4], 'metal', PANEL);
  cuad([0.2, 7.2, ZR], [0.2, 7.2, ZB], [0.2, ye, ZB], [0.2, yr, ZR], 'metal', PANEL);
  for (let i = 1; i < 8; i++) {
    const z = 7.4 + (ZB - 7.4) * i / 8;
    const h = z < ZR ? ye + (yr - ye) * (z - 7.4) / (ZR - 7.4) : yr - (yr - ye) * (z - ZR) / (ZB - ZR);
    caja(gx - 0.03, gx + 0.05, 7.2, h - 0.02, z - 0.035, z + 0.035, 'metal', VIGA);
  }

  // ---- Right side: large glazed bays ----
  const zs = [7.55, 11.25, 14.95, 18.5];
  for (let b = 0; b < 3; b++) {
    ventana('der', zs[b] + 0.15, zs[b + 1] - 0.15, 3.98, 6.98, XD, {vidrio: VID, marco: VIGA, grosor: 0.06, saliente: 0.06, nx: 3, ny: 6});
    if (b > 0) ventana('der', zs[b] + 0.15, zs[b + 1] - 0.15, 0.3, 3.3, XD, {vidrio: VOSC, marco: VIGA, nx: 3, ny: 3});
  }
  ventana('der', 8.6, 11.0, 0.1, 3.0, XD, {vidrio: VOSC, marco: VIGA, nx: 2, ny: 1});
  for (const z of zs) caja(XD - 0.05, XD + 0.17, 0, 7.1, z - 0.13, z + 0.13, 'metal', VIGA);
  caja(XD - 0.05, XD + 0.14, 3.6, 3.86, 7.45, ZB, 'metal', VIGA);

  // ---- Left side: ribbed blank wall ----
  for (let i = 0; i < 36; i++) {
    const z = 7.6 + i * 0.306;
    caja(XI - 0.05, XI + 0.02, 3.8, 7.0, z - 0.05, z + 0.05, 'metal', NERV);
  }
  for (const z of zs) caja(XI - 0.09, XI + 0.05, z < 8 ? 3.6 : 0, 7.05, z - 0.12, z + 0.12, 'metal', VIGA);

  // ---- Back ----
  for (let i = 0; i < 60; i++) {
    const x = 0.4 + i * 0.342;
    caja(x - 0.05, x + 0.05, 3.8, 7.0, ZB - 0.02, ZB + 0.05, 'metal', NERV);
  }
  for (const x of ejes) caja(x - 0.12, x + 0.12, 0, 7.05, ZB - 0.02, ZB + 0.09, 'metal', VIGA);
  for (let b = 0; b < 4; b++) ventana('fondo', ejes[b] + 1.5, ejes[b + 1] - 1.5, 1.5, 2.8, ZB, {vidrio: VOSC, marco: VIGA, nx: 3, ny: 1});

  // ---- Recessed ground floor front ----
  for (let b = 0; b < 4; b++) {
    ventana('frente', ejes[b] + 0.3, ejes[b + 1] - 0.3, 0.3, 3.2, ZG, {vidrio: b === 3 ? VID : VOSC, marco: VIGA, grosor: 0.08, nx: 5, ny: 3});
    caja(ejes[b] - 0.12, ejes[b] + 0.12, 0, 3.75, ZF, ZF + 0.25, 'metal', VIGA);
  }
  caja(20.76, 21.0, 0, 3.75, ZF, ZF + 0.25, 'metal', VIGA);

  // ---- Terrace canopy ----
  const tx0 = 0.12, tx1 = 16.4, zc = 5.0;
  cuad([tx0, 3.42, zc], [tx1, 3.42, zc], [tx1, 3.72, ZF], [tx0, 3.72, ZF], 'metal', 0x303338);
  caja(tx0, tx1, 3.28, 3.44, zc - 0.06, zc + 0.08, 'metal', VIGA);
  for (let i = 0; i <= 12; i++) {
    const x = tx0 + 0.04 + (tx1 - tx0 - 0.08) * i / 12;
    cuad([x - 0.04, 3.46, zc], [x + 0.04, 3.46, zc], [x + 0.04, 3.76, ZF], [x - 0.04, 3.76, ZF], 'metal', VIGA);
  }
  // Scalloped valance
  const festones = (a, b, n, y, z) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + i * w;
      cuad([x, y, z], [x + w, y, z], [x + w * 0.94, y - 0.14, z], [x + w * 0.06, y - 0.14, z], 'liso', TOLDO);
      cuad([x + w * 0.06, y - 0.14, z], [x + w * 0.94, y - 0.14, z], [x + w * 0.68, y - 0.27, z], [x + w * 0.32, y - 0.27, z], 'liso', TOLDO);
    }
  };
  festones(tx0, tx1, 27, 3.3, zc - 0.03);
  festones(16.45, 21.0, 8, 3.66, 7.27);

  // Terrace enclosure: posts, black sheeting and bars
  for (let i = 0; i <= 4; i++) {
    const x = 0.2 + (tx1 - 0.32) * i / 4;
    caja(x - 0.07, x + 0.07, 0, 3.4, zc - 0.05, zc + 0.09, 'metal', VIGA);
  }
  caja(tx0, tx1, 0, 1.75, zc, zc + 0.06, 'liso', 0x141518);
  caja(tx0, tx1, 1.72, 1.8, zc - 0.02, zc + 0.08, 'metal', VIGA);
  for (let i = 0; i < 54; i++) {
    const x = 0.35 + i * 0.3;
    if (x < tx1 - 0.05) caja(x - 0.015, x + 0.015, 1.75, 3.32, zc + 0.01, zc + 0.04, 'metal', VIGA);
  }
  // Sheeting along the terrace's right end
  caja(tx1 - 0.06, tx1, 0, 1.9, zc, 7.5, 'liso', 0x141518);

  // Concrete planters against the terrace
  const jard = (a, n) => {
    for (let i = 0; i < n; i++) {
      const x = a + i * 1.3;
      caja(x, x + 1.26, 0, 0.88, 4.15, 5.02, 'concreto', i % 2 ? CONC : 0xa39d8c);
      techo(x + 0.08, x + 1.18, 4.23, 4.94, 0.89, 'liso', 0x2f3a20);
    }
  };
  jard(1.5, 7);
  jard(11.7, 3);

  // ---- Red street gate under the glazed bay ----
  caja(16.42, 16.62, 0, 2.75, 7.24, 7.5, 'concreto', 0xb5b0a6);
  caja(16.62, 21.1, 0.06, 2.5, 7.3, 7.36, 'metal', ROJO2);
  for (let i = 0; i < 20; i++) {
    const x = 16.8 + i * 0.22;
    caja(x - 0.03, x + 0.03, 0.12, 2.45, 7.25, 7.31, 'metal', ROJO);
  }
  for (const y of [0.04, 1.98, 2.44]) caja(16.62, 21.1, y, y + 0.09, 7.22, 7.38, 'metal', ROJO2);
  caja(16.62, 16.72, 0.04, 2.53, 7.22, 7.38, 'metal', ROJO2);
  for (let i = 0; i < 17; i++) {
    const x = 16.75 + i * 0.265;
    caja(x - 0.02, x + 0.02, 2.5, 2.78, 7.28, 7.33, 'metal', ROJO2);
  }
  caja(16.8, 16.93, 0.62, 0.8, 7.21, 7.3, 'metal', 0x18181a);
  caja(21.02, 21.34, 0, 3.15, 7.24, 7.62, 'metal', ROJO);

  // ---- Red corrugated enclosure with the CHANCHAN sign ----
  caja(20.98, 25.4, 0, 0.05, 7.4, 18.7, 'concreto', 0x77736b);
  caja(21.3, 25.4, 0, 0.05, 4.15, 7.4, 'concreto', 0x77736b);
  for (let i = 0; i < 6; i++) {
    const a = 21.27 + i * 0.695;
    caja(a, a + 0.695, 0, 3.2 + (i % 3) * 0.05, 4.12, 4.2, 'metal', i % 2 ? ROJO : 0xaa2028);
  }
  for (let i = 0; i < 24; i++) {
    const x = 21.36 + i * 0.174;
    caja(x - 0.03, x + 0.03, 0, 3.18, 4.08, 4.14, 'metal', i % 4 ? ROJO : ROJO3);
  }
  aviso('frente', 21.55, 25.25, 0.95, 2.4, 4.05, 'CHANCHAN', {fondo: VINO, tinta: 0xe9e4da});

  // Return from the street fence to the gate
  caja(21.27, 21.34, 0, 3.2, 4.15, 7.4, 'metal', ROJO);
  for (let i = 0; i < 13; i++) {
    const z = 4.35 + i * 0.23;
    caja(21.23, 21.28, 0, 3.15, z - 0.03, z + 0.03, 'metal', ROJO3);
  }

  // Oblique right-hand fence, folded like corrugated sheet
  const fx = z => 25.44 + (z - 4.12) * 0.045;
  const nf = 74, dz = (18.8 - 4.12) / nf;
  for (let i = 0; i < nf; i++) {
    const z0 = 4.12 + i * dz, z1 = z0 + dz;
    const a = fx(z0) - (i % 2 ? 0.07 : 0), b = fx(z1) - (i % 2 ? 0 : 0.07);
    const h = 3.2 + (Math.floor(i / 6) % 3) * 0.05;
    cuad([a, 0, z0], [b, 0, z1], [b, h, z1], [a, h, z0], 'metal', i % 2 ? ROJO : 0xa61f27);
  }
  // Rear closure of the side yard
  caja(20.95, 26.05, 0, 3.2, 18.6, 18.75, 'metal', ROJO);

  // ---- Red fence at the left end of the terrace ----
  caja(0.05, 0.13, 0, 3.1, 4.12, 7.5, 'metal', ROJO);
  for (let i = 0; i < 14; i++) {
    const z = 4.25 + i * 0.23;
    caja(0.01, 0.07, 0, 3.05, z - 0.03, z + 0.03, 'metal', ROJO3);
  }
  caja(0.05, 1.3, 0, 3.1, 4.12, 4.2, 'metal', ROJO);
  for (let i = 0; i < 6; i++) {
    const x = 0.18 + i * 0.2;
    caja(x - 0.03, x + 0.03, 0, 3.05, 4.07, 4.14, 'metal', ROJO3);
  }
}
