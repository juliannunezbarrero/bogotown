export const medidas = { ancho: 19.5, fondo: 37.5, alto: 26.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xd3b98c, C2 = 0xc4a97c, NEG = 0x25272b, GRIS = 0x9a9c9c, MARCO = 0xb9b6ac;
  const B = 4.3, H = 3.05, HG = 2.4, N = 6, TOP = B + N * H, BASE = 3.7;
  const vid = i => i === 0 ? 0x74695f : (i === 1 ? 0x8295a3 : 0x9db2c1);

  // Large pane with the low transom seen on every storey
  const vent = (cara, a0, a1, y0, y1, p, nx, v) => {
    ventana(cara, a0, a1, y0, y0 + 0.6, p, { vidrio: v, marco: MARCO, grosor: 0.05, nx: nx, ny: 1 });
    ventana(cara, a0, a1, y0 + 0.6, y1, p, { vidrio: v, marco: MARCO, grosor: 0.05, nx: nx, ny: 1 });
  };

  // ---------- Ground floor ----------
  caja(0.1, 6.9, 0, BASE, 4.3, 11, 'liso', C);
  caja(0.1, 19.3, 0, BASE, 11, 37.4, 'liso', C);
  caja(6.9, 19.3, 0, BASE, 9.6, 11, 'liso', C);

  // ---------- Main upper body ----------
  caja(0.1, 19.3, BASE, TOP, 11, 37.4, 'liso', C);
  caja(0.1, 3.4, BASE, TOP, 8, 11, 'liso', C);
  caja(3.4, 3.9, BASE, TOP + 0.4, 4.4, 11, 'liso', C);

  // ---------- Three stepped glass bays ----------
  const bays = [[3.9, 9, 3.9, 5.9], [9, 14.3, 5.9, 7.9], [14.3, 19.3, 7.9, 10.9]];
  bays.forEach((b, k) => {
    const x0 = b[0], x1 = b[1], z0 = b[2], zr = b[3];
    caja(k ? x0 - 0.12 : x0, x1 - 0.12, BASE, TOP, z0 + 0.12, 11, 'liso', C2);
    caja(x0, x1, BASE, B, z0, 11, 'liso', C);
    cuad([x0, BASE - 0.01, z0], [x1, BASE - 0.01, z0], [x1, BASE - 0.01, 11], [x0, BASE - 0.01, 11], 'liso', 0xd9ccb0);
    for (let i = 0; i < N; i++) {
      const y0 = B + i * H, y1 = y0 + HG;
      caja(x0, x1, y1, y0 + H, z0, 11, 'liso', C);
      cuad([x0, y1 - 0.005, z0], [x1, y1 - 0.005, z0], [x1, y1 - 0.005, z0 + 0.13], [x0, y1 - 0.005, z0 + 0.13], 'liso', C2);
      vent('frente', x0 + 0.04, x1 - 0.13, y0, y1, z0 + 0.12, 3, vid(i));
      vent('der', z0 + 0.13, zr - 0.02, y0, y1, x1 - 0.12, 1, vid(i));
      // Small ventilation louvre in the return
      pano('der', z0 + 0.4, z0 + 1.3, y0 + 0.65, y0 + 0.9, x1 - 0.045, 'metal', 0xc6cac9);
    }
    // Parapet and bay roof
    caja(x0, x1, TOP, TOP + 0.4, z0, z0 + 0.15, 'liso', C);
    caja(x1 - 0.15, x1, TOP, TOP + 0.4, z0 + 0.15, zr, 'liso', C);
    techo(x0, x1 - 0.15, z0 + 0.15, 11, TOP + 0.02, 'concreto', 0x8d8a84);
  });

  // ---------- Black fire escape at the left ----------
  [0.15, 1.42, 3.27].forEach(x => {
    caja(x, x + 0.12, BASE, TOP + 0.2, 4.55, 4.67, 'metal', NEG);
    caja(x, x + 0.12, BASE, TOP + 0.2, 7.85, 7.97, 'metal', NEG);
  });
  for (let i = 0; i <= N; i++) {
    const y = i === N ? TOP : 3.95 + i * H;
    caja(1.42, 3.4, y - 0.15, y, 4.55, 8, 'metal', NEG);
    cuad([1.42, y - 0.16, 4.55], [3.4, y - 0.16, 4.55], [3.4, y - 0.16, 8], [1.42, y - 0.16, 8], 'metal', NEG);
    caja(0.15, 1.42, y - 0.15, y, 4.55, 5.2, 'metal', NEG);
    cuad([0.15, y - 0.16, 4.55], [1.42, y - 0.16, 4.55], [1.42, y - 0.16, 5.2], [0.15, y - 0.16, 5.2], 'metal', NEG);
    baranda('frente', 0.2, 3.35, y, 4.62, { alto: 1, color: NEG, cada: 0.45 });
    if (i < N) {
      const yn = i === N - 1 ? TOP : y + H, ym = (y + yn) / 2;
      cuad([0.2, y, 5.2], [0.8, y, 5.2], [0.8, ym, 7.3], [0.2, ym, 7.3], 'metal', NEG);
      cuad([0.8, yn, 5.2], [1.4, yn, 5.2], [1.4, ym, 7.3], [0.8, ym, 7.3], 'metal', NEG);
      caja(0.15, 1.42, ym - 0.1, ym, 7.3, 8, 'metal', NEG);
      baranda('izq', 4.65, 7.9, y, 0.18, { alto: 1, color: NEG, cada: 0.8 });
      pano('frente', 2.0, 2.9, y, y + 2.1, 7.98, 'liso', 0x8d8272);
      pano('frente', 3.0, 3.25, y + 0.9, y + 1.5, 7.97, 'liso', 0xa3312b);
    }
  }

  // ---------- Entrance and access ----------
  pano('frente', 4.9, 6.1, 0.6, 2.8, 4.28, 'metal', 0x92959a);
  pano('frente', 5.94, 6.0, 1.55, 1.75, 4.26, 'metal', 0x333333);
  // Accessible ramp on the left
  caja(3.5, 6.6, 0, 0.6, 2.3, 4.3, 'concreto', 0xa09c94);
  cuad([0.3, 0.03, 2.3], [3.5, 0.6, 2.3], [3.5, 0.6, 4.3], [0.3, 0.03, 4.3], 'concreto', 0xaaa69e);
  cuad([0.3, 0, 2.3], [3.5, 0, 2.3], [3.5, 0.6, 2.3], [0.3, 0.03, 2.3], 'concreto', 0x99958d);
  baranda('frente', 3.5, 6.55, 0.6, 2.36, { alto: 0.95, color: 0xb5b8ba, cada: 1 });
  for (let k = 0; k < 3; k++) {
    baranda('frente', 0.4 + k * 1.03, 1.43 + k * 1.03, 0.04 + k * 0.183, 2.36, { alto: 0.95, color: 0xb5b8ba, cada: 1 });
  }
  // Black granite platform and steps
  caja(6.9, 9, 0, 0.7, 4.4, 9.6, 'liso', 0x2b2c2f);
  caja(9, 14.3, 0, 0.7, 6.2, 9.6, 'liso', 0x2b2c2f);
  caja(14.3, 19.3, 0, 0.7, 8.1, 9.6, 'liso', 0x2b2c2f);
  caja(9, 11.4, 0, 0.23, 5.0, 6.2, 'liso', 0x3a3b3e);
  caja(9, 11.4, 0.23, 0.46, 5.5, 6.2, 'liso', 0x3a3b3e);
  techo(9, 14.3, 6.2, 9.6, 0.71, 'liso', 0x77746f);
  // Grey louvred gate
  caja(6.9, 8.6, 0.7, BASE, 5.1, 9.6, 'liso', C);
  pano('frente', 7.0, 8.5, 0.75, 3.55, 5.08, 'metal', 0x6e7173);
  for (let k = 0; k < 14; k++) caja(7.0, 8.5, 0.82 + k * 0.2, 0.93 + k * 0.2, 5.02, 5.1, 'metal', 0xb3b5b4);
  // Beige pier and corner column
  caja(8.6, 9.1, 0.7, BASE, 6.1, 6.7, 'liso', C);
  caja(18.8, 19.3, 0.7, BASE, 8.2, 8.7, 'liso', C);
  // Glazed lobby
  ventana('frente', 8.7, 12.4, 0.7, 3.5, 9.6, { vidrio: 0x7f9695, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 12.4, 14.4, 0.7, 3.5, 9.6, { vidrio: 0x92a9a8, marco: 0xd5d7d5, nx: 2, ny: 1 });
  ventana('frente', 14.4, 19.2, 0.7, 3.5, 9.6, { vidrio: 0x7f9695, marco: MARCO, nx: 4, ny: 1 });
  pano('frente', 8.8, 12.3, 1.4, 2.0, 9.52, 'liso', 0xc3d0ce);
  pano('frente', 14.5, 19.1, 1.4, 2.0, 9.52, 'liso', 0xc3d0ce);
  pano('frente', 14.6, 15.2, 2.2, 2.8, 9.51, 'liso', 0x24509b);
  aviso('frente', 9.5, 13.2, 3.74, 4.27, 5.87, 'Clínica Eirén', { fondo: C, tinta: 0x2f3b86 });

  // ---------- Right side facade ----------
  caja(19.3, 19.5, 0, 3.0, 9.6, 37.4, 'liso', 0xe6e6e3);
  const pil = [[10.9, 11.5, 25.6], [20.1, 20.7, 23.3], [27.2, 27.7, 23.1], [34.4, 34.9, 23.1]];
  pil.forEach(q => caja(19.3, 19.46, 3.0, q[2], q[0], q[1], 'liso', C));
  for (let i = 0; i < N; i++) {
    const y0 = B + i * H, y1 = y0 + HG;
    vent('der', 11.6, 20.0, y0, y1, 19.3, 3, vid(i));
    vent('der', 22.7, 24.4, y0 + 0.1, y1, 19.3, 1, vid(i));
    ventana('der', 24.75, 27.0, y0 + 1.45, y0 + 2.15, 19.3, { vidrio: vid(i), marco: MARCO, nx: 3, ny: 1 });
    vent('der', 27.8, 34.3, y0, y1, 19.3, 2, vid(i));
    vent('der', 35.0, 37.2, y0, y1, 19.3, 1, vid(i));
    pano('der', 20.7, 27.2, y1 + 0.3, y1 + 0.34, 19.31, 'liso', 0xae9468);
    caja(19.3, 19.38, y1 + 0.08, y0 + H - 0.08, 11.5, 20.1, 'liso', C);
    caja(19.3, 19.38, y1 + 0.08, y0 + H - 0.08, 27.7, 34.4, 'liso', C);
  }
  // Air conditioning units above the boundary wall
  for (let k = 0; k < 4; k++) {
    const z = 30.2 + k * 1.3 + (k > 1 ? 0.3 : 0);
    caja(19.3, 19.48, 3.0, 3.85, z, z + 1.05, 'metal', 0xd0d0c9);
    pano('der', z + 0.15, z + 0.75, 3.12, 3.72, 19.49, 'metal', 0x777a79);
  }

  // ---------- Back facade ----------
  for (let i = 0; i < N; i++) {
    const y0 = B + i * H;
    [[0.8, 6.2, 3], [7.2, 9.0, 1], [10.0, 12.2, 2], [13.2, 18.7, 3]].forEach(w =>
      ventana('fondo', w[0], w[1], y0 + 0.3, y0 + HG, 37.4, { vidrio: vid(i), marco: MARCO, nx: w[2], ny: 1 }));
    pano('fondo', 0.1, 19.3, y0 + HG + 0.3, y0 + HG + 0.35, 37.42, 'liso', 0xae9468);
  }
  pano('fondo', 2, 6, 0, 2.8, 37.42, 'metal', 0x74777a);
  ventana('fondo', 8, 9.2, 0, 2.3, 37.4, { vidrio: 0x74828a, marco: MARCO });
  ventana('fondo', 13.2, 18.7, 1, 2.8, 37.4, { vidrio: 0x74828a, marco: MARCO, nx: 3 });

  // ---------- Left side: mostly blank party wall ----------
  for (let i = 0; i < N; i++) {
    const y0 = B + i * H;
    [14, 21, 28, 34].forEach(z =>
      ventana('izq', z, z + 1.4, y0 + 0.8, y0 + 2.2, 0.1, { vidrio: 0x80909b, marco: MARCO, nx: 2, saliente: 0.04 }));
    pano('izq', 8, 37.4, y0 + HG + 0.3, y0 + HG + 0.35, 0.08, 'liso', 0xae9468);
  }

  // ---------- Roof and attic ----------
  techo(0.25, 19.15, 11, 37.25, TOP + 0.02, 'concreto', 0x8d8a84);
  techo(0.25, 3.4, 8, 11, TOP + 0.02, 'concreto', 0x8d8a84);
  caja(0.1, 0.25, TOP, TOP + 0.6, 8, 37.4, 'liso', C);
  caja(0.25, 19.3, TOP, TOP + 0.6, 37.25, 37.4, 'liso', C);
  caja(19.15, 19.3, TOP, TOP + 0.6, 31.5, 37.25, 'liso', C);

  // Tall wall carrying the sign, and the slightly lower rear attic
  caja(9.5, 19.3, TOP, 25.6, 10.95, 24.6, 'liso', C);
  techo(9.7, 19.1, 11.15, 24.4, 25.62, 'concreto', 0x85827c);
  caja(11, 19.3, TOP, 24.95, 24.6, 31.5, 'liso', C);
  techo(11.2, 19.1, 24.6, 31.3, 24.97, 'concreto', 0x85827c);
  vent('der', 22.7, 24.4, TOP + 0.5, TOP + 2.6, 19.3, 1, vid(5));
  pano('der', 24.6, 31.5, 24.82, 24.95, 19.32, 'metal', 0x6b6862);
  ventana('frente', 10.3, 13.8, TOP + 0.3, TOP + 2.4, 10.95, { vidrio: vid(5), marco: MARCO, nx: 3 });

  // Covered corner terrace
  caja(11, 19.3, 24.75, 24.95, 31.5, 34.9, 'liso', C);
  cuad([11, 24.74, 31.5], [19.3, 24.74, 31.5], [19.3, 24.74, 34.9], [11, 24.74, 34.9], 'liso', 0xa9a18f);
  caja(19.12, 19.27, TOP, 24.75, 34.7, 34.85, 'metal', 0xd2d0c8);
  caja(11.05, 11.2, TOP, 24.75, 34.7, 34.85, 'metal', 0xd2d0c8);
  ventana('fondo', 12, 18.5, TOP + 0.05, TOP + 2, 31.5, { vidrio: 0x74828a, marco: MARCO, nx: 4 });

  // Butterfly logo and lettering
  const X = 19.36, AZ = 0x4b8fd0, VE = 0x79b456;
  cuad([X, 24.25, 12.65], [X, 24.65, 11.95], [X, 25.2, 12.05], [X, 24.95, 12.6], 'liso', AZ);
  cuad([X, 24.25, 12.75], [X, 25.0, 12.8], [X, 25.3, 13.35], [X, 24.65, 13.4], 'liso', 0x3e78c0);
  cuad([X, 24.15, 12.65], [X, 24.1, 12.0], [X, 23.6, 11.95], [X, 23.55, 12.4], 'liso', 0x62b6b0);
  cuad([X, 24.15, 12.75], [X, 23.95, 13.4], [X, 23.4, 13.5], [X, 23.45, 12.95], 'liso', VE);
  aviso('der', 13.6, 20.9, 23.45, 24.95, 19.34, 'Clínica Eirén', { fondo: C, tinta: 0x343c86 });

  // Dark rooftop pergola behind the sign
  for (let k = 0; k < 7; k++) {
    const z = 12.4 + k * 1.25;
    caja(18.5, 18.6, 25.6, 26.45, z, z + 0.1, 'metal', NEG);
    caja(14.4, 14.5, 25.6, 26.45, z, z + 0.1, 'metal', NEG);
    caja(14.2, 18.9, 26.4, 26.55, z, z + 0.1, 'metal', NEG);
    cuad([14.2, 26.39, z], [18.9, 26.39, z], [18.9, 26.39, z + 0.1], [14.2, 26.39, z + 0.1], 'metal', NEG);
  }
  caja(14.2, 18.9, 26.55, 26.65, 12.2, 20.2, 'metal', 0x3b3c3e);
  cuad([14.2, 26.54, 12.2], [18.9, 26.54, 12.2], [18.9, 26.54, 20.2], [14.2, 26.54, 20.2], 'metal', 0x9a917f);

  // Rooftop equipment
  caja(16.8, 17.7, 25.6, 26.4, 21.2, 22.1, 'metal', 0xb9bbb8);
  caja(15.2, 16.2, 25.6, 26.3, 21.2, 22.2, 'metal', GRIS);
  caja(3, 5.2, TOP, TOP + 1.3, 17, 19.5, 'metal', 0xb0b2af);
  caja(3, 5.2, TOP, TOP + 1.1, 22, 24, 'metal', GRIS);
  caja(4, 7.5, TOP, TOP + 2.2, 28, 32, 'liso', C2);
}
