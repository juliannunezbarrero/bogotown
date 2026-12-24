export const medidas = { ancho: 24.5, fondo: 7.4, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c6044, BR2 = 0xa9623f, W = 0xe6e8e9, W2 = 0xd3d6d8, YE = 0xd6a23e, YE2 = 0xb98a32;
  const AL = 0xc3c7c9, DK = 0x3a3d40, WOOD = 0x6e4836, GL = 0x7f919d, GR = 0x9a9a96;
  const L = 0.3, R = 24.4, B = 7.3, U = 2.9, F = 2.7, H = 12, G = 0.7;
  const fl = [U, U + F, U + 2 * F];
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Ground floor ----------
  caja(0.42, 14, 0, U, G, B, 'liso', W);
  caja(14, R, 0, U, G + 0.12, B, 'liso', W2);
  soffit(L, 9.6, 0, G + 0.02, U - 0.01, W2);
  soffit(12.4, R, 0, G + 0.14, U - 0.01, W2);
  soffit(L, 0.44, 0, B, U - 0.01, W2);

  // ---------- Upper floors: left brick body ----------
  caja(1.7, 4.4, U, H, 0, 2.75, 'ladrillo', BR);
  caja(L, 1.7, U, H, 1.95, 2.75, 'ladrillo', BR);
  // corner windows: brick bands with inset wrap-around glass
  const corner = [0xc9d0d3, 0x625f63, 0x74838f];
  let yb = U;
  for (let i = 0; i < 3; i++) {
    const s = fl[i] + 0.95, t = fl[i] + 2.72;
    caja(L, 1.7, yb, s, 0, 1.95, 'ladrillo', BR);
    caja(L + 0.07, 1.7, s, t, 0.07, 1.95, 'vidrio', corner[i]);
    soffit(L, 1.7, 0, 1.95, t - 0.005, W2);
    caja(L, 1.7, s, s + 0.05, 0, 0.09, 'metal', AL);
    caja(L, L + 0.09, s, s + 0.05, 0, 1.95, 'metal', AL);
    caja(L, 1.7, t - 0.07, t, 0, 0.09, 'metal', AL);
    caja(L, L + 0.09, t - 0.07, t, 0, 1.95, 'metal', AL);
    caja(1.28, 1.34, s, t, 0.01, 0.09, 'metal', W);
    caja(1.64, 1.7, s, t, 0.01, 0.09, 'metal', W);
    caja(1.34, 1.64, s + 0.5, s + 0.56, 0.01, 0.09, 'metal', W);
    caja(L + 0.01, L + 0.09, s, t, 1.55, 1.61, 'metal', W);
    caja(L + 0.01, L + 0.09, s, t, 1.89, 1.95, 'metal', W);
    caja(L + 0.01, L + 0.09, s + 0.5, s + 0.56, 1.61, 1.89, 'metal', W);
    yb = t;
  }
  caja(L, 1.7, yb, H, 0, 1.95, 'ladrillo', BR);

  // balcony bay (recessed) on the left side
  caja(1.4, 4.4, U, H, 2.75, 3.95, 'liso', W);
  caja(L, 4.4, U, H, 3.95, 4.1, 'ladrillo', BR);
  caja(L, 1.4, U, U + 0.32, 2.75, 3.95, 'ladrillo', BR);
  caja(L, 1.4, 11.1, H, 2.75, 3.95, 'ladrillo', BR);
  soffit(L, 1.4, 2.75, 3.95, 11.09, W);
  for (let i = 0; i < 3; i++) {
    const y = fl[i] + 0.32;
    if (i > 0) {
      caja(0.06, 1.4, y - 0.45, y, 2.75, 3.95, 'liso', W);
      soffit(0.06, 1.4, 2.75, 3.95, y - 0.455, W2);
    } else {
      caja(0.06, L, y - 0.12, y, 2.75, 3.95, 'ladrillo', BR);
    }
    ventana('izq', 2.85, 3.8, y + 0.02, y + 2.05, 1.4, { vidrio: 0x5f7180, marco: AL, nx: 2, ny: 1 });
    baranda('izq', 2.78, 3.92, y, 0.12, { alto: 0.9, color: AL, cada: 0.28 });
    baranda('frente', 0.12, L, y, 2.79, { alto: 0.9, color: AL, cada: 0.2 });
    baranda('fondo', 0.12, L, y, 3.91, { alto: 0.9, color: AL, cada: 0.2 });
    if (i < 2) {
      // planters
      caja(0.45, 0.7, y, y + 0.3, 2.95, 3.3, 'liso', i ? 0x9a5134 : W);
      caja(0.45, 0.7, y, y + 0.3, 3.42, 3.75, 'liso', i ? 0x5a4a3c : W);
      caja(0.42, 0.74, y + 0.3, y + 0.62, 2.92, 3.32, 'liso', 0x4b6636);
      caja(0.42, 0.74, y + 0.3, y + 0.75, 3.4, 3.76, 'liso', 0x3f5a30);
    }
  }
  // soldier-course at the foot of the brick
  pano('izq', 0, 4.1, U, U + 0.26, L - 0.012, 'ladrillo', BR2);
  pano('frente', L, 4.4, U, U + 0.26, -0.012, 'ladrillo', BR2);

  // ---------- White bodies ----------
  caja(L, 9.6, U, 11.75, 4.1, B, 'liso', W);
  caja(4.4, 9.6, U, H, 0, 4.1, 'liso', W);
  caja(9.6, 12.4, U, H, G, B, 'liso', W);
  caja(12.4, 20.1, U, H, 0, B, 'liso', W);
  // ---------- Right brick body and yellow party wall ----------
  caja(20.1, R, U, H, 0, B, 'ladrillo', BR);
  pano('frente', 20.1, R, U, U + 0.26, -0.012, 'ladrillo', BR2);
  caja(R, R + 0.05, 0, H, 0.02, B, 'liso', YE);
  // raised yellow wall at the back of the terrace
  caja(21.2, R + 0.05, H, 13.9, 4.7, 6.6, 'liso', YE);

  // ---------- Left side windows ----------
  for (let i = 0; i < 3; i++) {
    const s = fl[i] + 1.0;
    ventana('izq', 5.25, 6.6, s, s + 1.45, L, { vidrio: [0xa9b4b4, 0x59605c, 0x62717c][i], marco: AL, nx: 2, ny: 1 });
    pano('izq', 4.1, B, fl[i] + 0.55, fl[i] + 0.575, L - 0.01, 'liso', 0xb4b8bb);
  }
  ventana('izq', 5.35, 6.8, 1.15, 2.75, 0.42, { vidrio: 0x9aa3a4, marco: AL, nx: 2, ny: 1 });
  ventana('izq', 4.35, 4.95, 2.1, 2.78, 0.42, { vidrio: 0x3c4247, marco: DK, nx: 4, ny: 1 });
  ventana('izq', 1.6, 3.35, 1.15, 2.75, 0.42, { vidrio: 0x9aa3a4, marco: AL, nx: 2, ny: 1 });
  caja(0.36, 0.42, 1.07, 1.15, 1.55, 3.4, 'liso', W2);
  for (const y of [0.45, 0.85]) pano('izq', G, B, y, y + 0.025, 0.41, 'liso', 0xb4b8bb);

  // ---------- Main facade: left ground floor ----------
  ventana('frente', 1.3, 3.4, 0.95, 2.45, G, { vidrio: 0xa3abab, marco: AL, nx: 2, ny: 1 });
  ventana('frente', 1.3, 3.4, 2.45, 2.8, G, { vidrio: 0x8b9494, marco: AL });
  caja(1.22, 3.48, 0.87, 0.95, G - 0.1, G, 'liso', GR);
  caja(4.4, 4.7, 2.55, U, 0.05, G, 'liso', W);
  soffit(4.4, 4.7, 0.05, G, 2.55, W2);
  for (const y of [0.3, 0.62]) pano('frente', 0.42, 9.6, y, y + 0.025, G - 0.01, 'liso', 0xb4b8bb);
  for (const x of [3.95, 4.45, 8.75, 9.6]) pano('frente', x, x + 0.02, 0, U, G - 0.01, 'liso', 0xc0c4c6);

  // horizontal kitchen + bathroom windows with louvres
  const strip = (y0, y1, p) => {
    ventana('frente', 5.1, 6.55, y0, y1, p, { vidrio: 0x8fa0ab, marco: AL, nx: 2, ny: 1, grosor: 0.05 });
    const louvre = (a, b, c, d) => {
      pano('frente', a, b, c, d, p - 0.01, 'metal', 0x55595c);
      const n = Math.max(2, Math.round((d - c) / 0.1));
      for (let k = 0; k < n; k++) {
        const y = c + (d - c) * k / n;
        caja(a, b, y + 0.02, y + 0.07, p - 0.05, p, 'metal', 0xb4b8b9);
      }
    };
    louvre(6.55, 7.3, y0, y1);
    ventana('frente', 8.0, 8.75, y0, y0 + 0.36, p, { vidrio: 0x6d7c86, marco: AL, grosor: 0.05 });
    louvre(8.0, 8.75, y0 + 0.36, y1);
    caja(4.98, 8.88, y0 - 0.09, y0, p - 0.13, p, 'liso', W);
    soffit(4.98, 8.88, p - 0.13, p, y0 - 0.092, 0xaeb2b5);
  };
  strip(1.35, 2.0, G);
  for (let i = 0; i < 3; i++) strip(fl[i] + 1.45, fl[i] + 2.12, 0);
  // vent grilles
  for (const v of [[7.75, 2.42], [8.75, 0.72]]) {
    pano('frente', v[0], v[0] + 0.28, v[1], v[1] + 0.26, G - 0.015, 'metal', 0xd8cfae);
    for (let k = 0; k < 4; k++)
      pano('frente', v[0] + 0.04, v[0] + 0.24, v[1] + 0.04 + k * 0.05, v[1] + 0.065 + k * 0.05, G - 0.02, 'metal', 0x5a5443);
  }
  // score lines in the white render
  for (let i = 0; i < 3; i++) {
    for (const d of i ? [0.2, 0.55] : [0.55]) {
      pano('frente', 4.4, 9.6, fl[i] + d, fl[i] + d + 0.03, -0.01, 'liso', 0xaeb3b7);
      pano('frente', 12.4, 20.1, fl[i] + d - 0.5 + 0.02, fl[i] + d - 0.5 + 0.05, -0.01, 'liso', 0xaeb3b7);
    }
  }
  pano('frente', 4.4, 4.43, U, H, -0.01, 'liso', 0xaeb3b7);

  // ---------- Recessed stair bay with entrance ----------
  for (let i = 0; i < 3; i++)
    ventana('frente', 9.85, 12.15, fl[i] + 0.5, fl[i] + 2.6, G, { vidrio: 0x8ea2ae, marco: AL, nx: 2, ny: 3 });
  ventana('frente', 10.3, 11.7, 0.05, 2.3, G, { vidrio: 0x5d6b74, marco: W, nx: 2, ny: 1 });
  caja(10.1, 11.9, 2.42, 2.52, 0.1, G, 'liso', W2);
  caja(10.2, 11.8, 0, 0.06, G - 0.35, G, 'concreto', GR);

  // ---------- French windows with railings ----------
  for (let i = 0; i < 3; i++) {
    for (const a of [13.2, 16.9]) {
      const y = fl[i] + 0.2;
      ventana('frente', a, a + 2.0, y, y + 2.2, 0, { vidrio: GL, marco: AL, nx: 2, ny: 1 });
      caja(a - 0.08, a + 2.08, y - 0.08, y, -0.24, 0, 'liso', W);
      soffit(a - 0.08, a + 2.08, -0.24, 0, y - 0.082, W2);
      baranda('frente', a - 0.04, a + 2.04, y, -0.2, { alto: 0.9, color: 0x6b7074, cada: 0.18 });
    }
    // windows of the right brick body
    const s = fl[i] + 0.8;
    ventana('frente', 21.0, 23.0, s, s + 1.65, 0, { vidrio: 0x8b9ca8, marco: W, nx: 2, ny: 1 });
    caja(20.95, 23.05, s - 0.07, s, -0.08, 0, 'liso', W2);
  }

  // ---------- Garage doors in timber slats ----------
  const P = G + 0.12;
  const garage = (a, b) => {
    pano('frente', a, b, 0, U, P - 0.01, 'liso', 0x2f221c);
    const n = 15;
    for (let k = 0; k < n; k++) {
      const y = 0.05 + k * 0.155;
      caja(a + 0.06, b - 0.06, y, y + 0.115, P - 0.06, P, 'liso', WOOD);
    }
    caja(a, b, 2.38, 2.48, P - 0.1, P, 'metal', GR);
    for (let k = 0; k < 3; k++)
      caja(a + 0.06, b - 0.06, 2.51 + k * 0.13, 2.6 + k * 0.13, P - 0.06, P, 'liso', WOOD);
    caja(a, a + 0.08, 0, U, P - 0.1, P, 'metal', GR);
    caja(b - 0.08, b, 0, U, P - 0.1, P, 'metal', GR);
  };
  garage(14.0, 16.6);
  garage(16.6, 19.2);
  caja(19.2, 20.5, 0, U, G - 0.05, P, 'ladrillo', BR);
  garage(20.5, 23.7);
  caja(23.7, R + 0.05, 0, U, 0.12, P, 'concreto', 0xa9aaa6);

  // ---------- Right side (yellow party wall) ----------
  const q = R + 0.056;
  const frameLines = (z0, z1, y0, y1) => {
    pano('der', z0, z1, y0, y0 + 0.03, q, 'liso', YE2);
    pano('der', z0, z1, y1 - 0.03, y1, q, 'liso', YE2);
    pano('der', z0, z0 + 0.03, y0, y1, q, 'liso', YE2);
    pano('der', z1 - 0.03, z1, y0, y1, q, 'liso', YE2);
  };
  for (let i = 0; i < 3; i++) frameLines(0.7, 5.9, fl[i] + 0.4, fl[i] + 2.5);
  frameLines(5.0, 6.3, 12.3, 13.6);
  for (let i = 1; i < 3; i++)
    ventana('der', 6.45, 7.0, fl[i] + 1.3, fl[i] + 1.9, R + 0.05, { vidrio: 0x55626b, marco: W, grosor: 0.05, saliente: 0.03 });

  // ---------- Back ----------
  for (let i = 0; i < 3; i++) {
    for (const a of [2.0, 6.2, 14.0, 17.4, 21.4])
      ventana('fondo', a, a + 1.4, fl[i] + 1.0, fl[i] + 2.3, B, { vidrio: GL, marco: AL, nx: 2, ny: 1 });
    pano('fondo', L, 20.1, fl[i] + 0.1, fl[i] + 0.13, B + 0.01, 'liso', 0xb4b8bb);
  }

  // ---------- Roof ----------
  techo(L + 0.15, 9.6, 4.15, B - 0.1, 11.765, 'concreto', 0xa39c92);
  techo(L + 0.15, 9.6, 0.15, 4.0, 12.015, 'concreto', 0xa58674);
  techo(9.6, 12.4, G + 0.15, B - 0.1, 12.015, 'concreto', 0xa39c92);
  techo(12.4, R - 0.1, 0.15, B - 0.1, 12.015, 'concreto', 0xa39c92);

  // terrace glass balustrades
  const gv = { alto: 0.75, color: AL, vidrio: 0xb9d0d8 };
  baranda('izq', 0.1, 3.45, H, L + 0.1, gv);
  baranda('izq', 4.15, B - 0.1, 11.75, L + 0.1, gv);
  baranda('frente', L + 0.1, 9.5, H, 0.1, gv);
  baranda('fondo', L + 0.1, 9.6, 11.75, B - 0.1, gv);
  baranda('frente', 12.5, 20.0, H, 0.1, gv);
  baranda('fondo', 12.5, 21.0, H, B - 0.1, gv);

  // white pier and pergola above the balcony bay
  caja(L, 1.3, H, 12.95, 3.5, 4.1, 'liso', W);
  caja(L + 0.05, L + 0.2, 12.72, 12.9, 1.9, 3.5, 'concreto', 0xb9bbb8);
  caja(1.15, 1.3, 12.72, 12.9, 1.9, 3.5, 'concreto', 0xb9bbb8);
  caja(L + 0.05, 1.3, H, 12.9, 1.8, 1.95, 'concreto', 0xb9bbb8);
  // roof planting
  caja(0.55, 0.95, H, 12.5, 2.1, 3.4, 'liso', 0x66803f);
  caja(0.55, 0.9, H, 12.35, 0.4, 1.6, 'liso', 0x597338);
  caja(0.55, 0.9, 11.75, 12.2, 4.4, 5.6, 'liso', 0x597338);

  // stair head with glazed canopy
  caja(9.7, 12.4, H, 14.0, 3.0, 6.4, 'liso', W);
  ventana('frente', 10.0, 12.1, 12.2, 13.7, 3.0, { vidrio: GL, marco: AL, nx: 2, ny: 1 });
  techo(9.7, 12.4, 3.0, 6.4, 14.01, 'concreto', GR);
  for (const x of [9.75, 12.27]) {
    caja(x, x + 0.08, H, 13.5, G + 0.1, G + 0.18, 'metal', W);
  }
  caja(9.75, 12.35, 13.42, 13.5, G + 0.1, G + 0.18, 'metal', W);
  inclinado(9.75, 12.35, 13.5, G + 0.1, 13.9, 3.0, 'vidrio', 0xa9c0cb);
  cuad([9.75, 13.49, G + 0.1], [12.35, 13.49, G + 0.1], [12.35, 13.89, 3.0], [9.75, 13.89, 3.0], 'vidrio', 0xa9c0cb);

  // glazed terrace enclosure over the right brick body
  const T = 13.7, x0 = 20.2, x1 = R - 0.02;
  for (let k = 0; k < 4; k++) {
    const x = x0 + (x1 - 0.08 - x0) * k / 3;
    caja(x, x + 0.08, H, T, 0.08, 0.16, 'metal', W);
    caja(x, x + 0.08, T - 0.08, T, 0.08, 4.7, 'metal', W);
  }
  caja(x0, x1, T - 0.08, T, 0.08, 0.16, 'metal', W);
  caja(x0, x1, H + 0.8, H + 0.85, 0.09, 0.15, 'metal', W);
  for (const z of [2.3, 4.6]) {
    caja(x1 - 0.08, x1, H, T, z, z + 0.08, 'metal', W);
    caja(x0, x0 + 0.08, H, T, z, z + 0.08, 'metal', W);
  }
  caja(x1 - 0.06, x1, H + 0.8, H + 0.85, 0.1, 4.7, 'metal', W);
  pano('frente', x0, x1, H, H + 0.8, 0.12, 'vidrio', 0xb3cad4);
  pano('der', 0.12, 4.7, H, T - 0.08, x1 - 0.04, 'vidrio', 0xb3cad4);
  cuad([x0, T + 0.01, 0.08], [x1, T + 0.01, 0.08], [x1, T + 0.01, 4.7], [x0, T + 0.01, 4.7], 'vidrio', 0xb3cad4);
  caja(22.9, 24.0, H, 12.6, 4.0, 4.6, 'liso', 0x66803f);
}
