export const medidas = { ancho: 24.1, fondo: 40.6, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2da, PUERTA = 0xeef0f1, SOMBRA = 0xc3c6c8, CREMA = 0xc6a878, CREMA2 = 0xb39463;
  const PIEDRA = 0xc4a77a, PIEDRA2 = 0xae9064, OCRE = 0xb08d5a, OSCURO = 0x2b2f35, NARANJA = 0xc8693a;
  const VID = 0x39424d, AZUL = 0x566b75, GRIS = 0x8d9294, MARCO = 0xd8d6cd;
  const X0 = 0.12, X1 = 12.08;

  // ---------- main street volume ----------
  caja(X0, X1, 0, 5.5, 0.5, 21.15, 'concreto', BLANCO);
  // front skin, left bay
  caja(X0, 3.2, 2.75, 5.5, 0, 0.5, 'liso', BLANCO);
  caja(X0, 0.5, 0, 2.75, 0, 0.5, 'liso', BLANCO);
  // front skin, right bay
  caja(7.0, X1, 3.1, 5.5, 0, 0.5, 'liso', BLANCO);
  caja(4.45, X1, 2.75, 3.1, -0.04, 0.5, 'liso', CREMA);
  caja(11.75, X1, 0, 2.75, 0, 0.5, 'liso', CREMA);
  caja(4.45, 7.0, 5.3, 5.5, 0, 0.5, 'liso', CREMA);

  // stone-clad pier with fine horizontal courses
  caja(3.2, 4.45, 0, 5.5, -0.05, 0.5, 'concreto', PIEDRA2);
  for (let i = 0; i < 53; i++) {
    const d = [0.10, 0.075, 0.115, 0.085][i % 4];
    caja(3.19, 4.46, i * 0.101 + 0.01, i * 0.101 + 0.085, -d, 0, 'concreto', i % 3 === 1 ? 0xb99b6d : PIEDRA);
  }

  // ---------- projecting ribbed fascia ----------
  caja(X0, X1, 5.35, 5.85, -0.35, 0.6, 'liso', CREMA);
  caja(X0, X1, 5.85, 5.92, -0.4, 0.65, 'liso', 0xa98a5c);
  caja(X0, X1, 5.31, 5.35, -0.36, 0, 'liso', 0x8a6e47);
  for (let i = 0; i < 48; i++) {
    const x = X0 + 0.1 + i * 0.25;
    caja(x, x + 0.035, 5.36, 5.84, -0.38, -0.35, 'liso', CREMA2);
  }
  // orange drain tubes
  for (const x of [2.5, 5.35, 8.0, 10.1, 11.75]) {
    caja(x - 0.05, x + 0.05, 5.68, 5.78, -0.95, -0.3, 'liso', NARANJA);
  }

  // ---------- left garage ----------
  caja(0.5, 3.2, 0, 2.75, 0.2, 0.5, 'liso', PUERTA);
  for (let i = 0; i < 18; i++) {
    const x = 0.58 + i * 0.147;
    caja(x, x + 0.03, 0.06, 2.28, 0.17, 0.2, 'metal', 0xdfe2e4);
  }
  pano('frente', 1.86, 1.885, 0.03, 2.75, 0.165, 'liso', 0x8f9496);
  caja(0.5, 3.2, 2.28, 2.33, 0.15, 0.2, 'liso', SOMBRA);
  for (const x of [1.0, 2.55]) {
    pano('frente', x, x + 0.52, 2.42, 2.65, 0.19, 'liso', OSCURO);
    for (let j = 0; j < 4; j++) caja(x, x + 0.52, 2.44 + j * 0.055, 2.46 + j * 0.055, 0.16, 0.2, 'metal', 0x9a9d9e);
  }
  caja(1.93, 1.98, 1.0, 1.2, 0.13, 0.2, 'metal', 0x777777);

  // ---------- wide garage, two panelled leaves ----------
  caja(4.45, 11.75, 0, 2.75, 0.18, 0.5, 'liso', PUERTA);
  const hoja = (a, b, z, cols) => {
    caja(a, b, 0.04, 2.72, z, 0.18, 'liso', PUERTA);
    rejilla(a + 0.05, b - 0.05, 0.08, 2.68, cols, 4, (p, q, r, s) => {
      pano('frente', p + 0.04, q - 0.04, r + 0.04, s - 0.04, z - 0.005, 'liso', SOMBRA);
      caja(p + 0.065, q - 0.065, r + 0.07, s - 0.065, z - 0.03, z, 'liso', PUERTA);
    }, { margenX: 0, margenY: 0 });
  };
  hoja(4.5, 8.27, 0.08, 2);
  hoja(8.3, 11.72, 0.12, 2);
  pano('frente', 8.265, 8.305, 0.04, 2.72, 0.07, 'liso', 0x8f9496);
  caja(8.1, 8.14, 1.2, 1.4, 0.02, 0.08, 'metal', 0x9c3b33);

  // no-parking signs: ring, P and lettering
  const senal = (xc, y0, z, w, h) => {
    pano('frente', xc - w / 2, xc + w / 2, y0, y0 + h, z, 'liso', 0xf6f6f4);
    const cy = y0 + h * 0.6, R = w * 0.36, r = w * 0.27, n = 16, zz = z - 0.008;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([xc + R * Math.cos(a), cy + R * Math.sin(a), zz], [xc + R * Math.cos(b), cy + R * Math.sin(b), zz],
           [xc + r * Math.cos(b), cy + r * Math.sin(b), zz], [xc + r * Math.cos(a), cy + r * Math.sin(a), zz], 'liso', 0xc3262c);
    }
    const u = w * 0.05;
    pano('frente', xc - 2 * u, xc - u, cy - 3.6 * u, cy + 3.6 * u, zz, 'liso', 0x151515);
    pano('frente', xc - u, xc + 2 * u, cy + 2.6 * u, cy + 3.6 * u, zz, 'liso', 0x151515);
    pano('frente', xc - u, xc + 2 * u, cy - 0.5 * u, cy + 0.5 * u, zz, 'liso', 0x151515);
    pano('frente', xc + u, xc + 2 * u, cy + 0.5 * u, cy + 2.6 * u, zz, 'liso', 0x151515);
    const k = r * 0.72, t = w * 0.03;
    cuad([xc - k - t, cy + k - t, zz - 0.006], [xc - k + t, cy + k + t, zz - 0.006],
         [xc + k + t, cy - k + t, zz - 0.006], [xc + k - t, cy - k - t, zz - 0.006], 'liso', 0xc3262c);
    aviso('frente', xc - w * 0.46, xc + w * 0.46, y0 + 0.02, y0 + h * 0.2, zz, 'GARAJE EN USO', { fondo: 0xf6f6f4, tinta: 0x151515 });
  };
  senal(1.42, 1.35, 0.155, 0.42, 0.52);
  senal(6.85, 1.72, 0.03, 0.58, 0.7);
  senal(10.4, 1.78, 0.07, 0.58, 0.7);
  aviso('frente', 4.8, 5.1, 2.84, 3.0, -0.05, '8-32', { fondo: 0x4b5148, tinta: 0xf0f0e8 });

  // ---------- upper left window with security bars ----------
  const reja = (a, b, y0, y1, n) => {
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.009, x + 0.009, y0, y1, -0.045, 0, 'metal', 0x9a9b9d);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      for (let i = 0; i < n; i++) if ((i + j) % 2 === 0) {
        const x = a + (b - a) * i / n;
        caja(x, x + (b - a) / n, y - 0.009, y + 0.009, -0.04, 0, 'metal', 0x9a9b9d);
      }
    }
  };
  ventana('frente', 1.15, 1.7, 4.02, 5.28, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  ventana('frente', 1.7, 2.65, 4.02, 5.28, 0, { vidrio: 0x4b545e, marco: MARCO, grosor: 0.05 });
  ventana('frente', 2.65, 3.17, 4.02, 5.28, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  reja(1.2, 3.12, 4.06, 5.24, 14);
  caja(1.05, 3.19, 3.93, 4.02, -0.13, 0, 'liso', 0xd9d6cc);

  // ---------- recessed stair window behind white slats ----------
  ventana('frente', 4.45, 7.0, 3.1, 5.3, 0.48, { vidrio: 0x3b3f42, marco: 0x77736a, grosor: 0.05, nx: 3, ny: 2 });
  for (let i = 0; i < 10; i++) {
    const y = 3.2 + i * 0.208, s = i % 2;
    caja(4.45, 7.0, y + 0.03, y + 0.055, 0.1, 0.13, 'metal', 0xd5d7d8);
    caja(s ? 4.47 : 4.72, s ? 6.72 : 6.96, y, y + 0.09, 0.03, 0.1, 'liso', 0xf3f4f5);
  }
  for (const x of [4.47, 5.72, 6.94]) caja(x, x + 0.035, 3.1, 5.3, 0.1, 0.14, 'metal', 0xd5d7d8);

  // ---------- upper right window and planter box ----------
  ventana('frente', 9.05, 9.6, 3.9, 5.27, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  ventana('frente', 9.6, 10.95, 3.9, 5.27, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  ventana('frente', 10.95, 11.5, 3.9, 5.27, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  reja(9.1, 11.45, 3.95, 5.23, 16);
  caja(9.0, 11.95, 3.1, 3.85, -0.42, 0, 'liso', CREMA);
  caja(8.97, 11.98, 3.8, 3.87, -0.45, 0, 'liso', 0xd2b88b);
  for (let i = 0; i < 12; i++) {
    const x = 9.1 + i * 0.25;
    caja(x, x + 0.035, 3.12, 3.8, -0.45, -0.42, 'liso', CREMA2);
  }
  for (let i = 0; i < 20; i++) {
    const x = 9.05 + i * 0.148;
    caja(x, x + 0.05, 3.86, 4.06, -0.43, -0.4, 'liso', 0xeeeeea);
  }

  // solar lamp, camera, conduit
  caja(7.8, 7.86, 3.75, 4.3, -0.08, 0, 'metal', GRIS);
  caja(7.6, 8.05, 3.72, 3.86, -0.35, 0, 'metal', 0x6d7173);
  cuad([7.6, 4.12, -0.4], [8.05, 4.12, -0.4], [8.05, 4.4, -0.02], [7.6, 4.4, -0.02], 'metal', 0x35404a);
  caja(7.8, 7.86, 4.1, 4.2, -0.36, 0, 'metal', GRIS);
  caja(0.3, 0.42, 4.95, 5.05, -0.28, 0, 'liso', 0xf2f2f2);
  caja(0.36, 0.4, 0.3, 3.3, -0.04, 0, 'metal', 0xcfcdc6);
  caja(0.13, 0.18, 2.5, 5.35, -0.05, 0, 'metal', 0x55575a);

  // ---------- roof of the front volume ----------
  techo(X0, X1, 0.6, 21.1, 5.52, 'concreto', 0x8f8c85);
  caja(X0, X0 + 0.15, 5.5, 5.92, 0.6, 21.1, 'concreto', BLANCO);
  caja(X1 - 0.15, X1, 5.5, 5.92, 0.6, 21.1, 'concreto', BLANCO);

  // set-back ochre upper volume with blue-grey metal cover
  caja(X0, 7.2, 5.5, 7.05, 3, 14, 'concreto', OCRE);
  caja(X0, 7.25, 7.05, 7.13, 2.95, 14.05, 'liso', 0x9a7a4c);
  caja(X0 + 0.2, 6.2, 7.1, 7.5, 4.6, 13.6, 'metal', AZUL);
  techo(X0 + 0.2, 6.2, 4.6, 13.6, 7.51, 'metal', 0x62767f);
  for (let i = 0; i < 4; i++) ventana('der', 4 + i * 2.5, 5.4 + i * 2.5, 5.95, 6.8, 7.2, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 1.5, 3.2, 5.95, 6.8, 14, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 4.4, 6.1, 5.95, 6.8, 14, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(3.3, 3.4, 7.1, 7.75, 3.6, 3.7, 'metal', GRIS);

  // translucent patio roof on the right
  caja(7.9, 11.9, 5.5, 5.95, 5, 13, 'metal', 0x7c8583);
  inclinado(7.9, 11.9, 5.95, 5, 6.75, 9, 'metal', 0x71807d);
  inclinado(7.9, 11.9, 6.75, 9, 5.95, 13, 'metal', 0x71807d);
  for (const x of [7.9, 11.9]) cuad([x, 5.95, 5], [x, 5.95, 9], [x, 5.95, 13], [x, 6.75, 9], 'metal', 0x7c8583);
  for (let i = 0; i <= 8; i++) {
    const x = 7.9 + i * 0.49;
    cuad([x, 5.96, 5], [x + 0.05, 5.96, 5], [x + 0.05, 6.77, 9], [x, 6.77, 9], 'metal', 0xb4bcba);
  }

  // mast with floodlight and satellite dish
  caja(5.66, 5.74, 5.85, 7.3, 0.2, 0.28, 'metal', 0x2c2d2f);
  caja(5.42, 5.98, 7.22, 7.42, 0.1, 0.36, 'metal', 0x232426);
  const plato = (cx, cy, cz, R) => {
    caja(cx - 0.025, cx + 0.025, 5.5, cy, cz, cz + 0.05, 'metal', GRIS);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2, m = (i + 0.5) / 12 * Math.PI * 2, b = (i + 1) / 12 * Math.PI * 2;
      const P = t => [cx + R * Math.cos(t), cy + R * Math.sin(t), cz - 0.12 + 0.12 * Math.sin(t)];
      cuad([cx, cy, cz + 0.02], P(a), P(m), P(b), 'metal', 0x777b7d);
    }
    caja(cx - 0.012, cx + 0.012, cy - 0.012, cy + 0.012, cz - 0.3, cz + 0.03, 'metal', 0x444648);
  };
  plato(6.3, 6.65, 0.7, 0.3);

  // razor wire coil along the front edge
  const alambre = (xa, xb, vueltas, R, cy, cz) => {
    const n = vueltas * 8;
    const P = (i, e) => {
      const t = i / 8 * Math.PI * 2;
      return [xa + (xb - xa) * i / n + e, cy - R * Math.cos(t), cz + R * Math.sin(t)];
    };
    for (let i = 0; i < n; i++) cuad(P(i, 0), P(i, 0.014), P(i + 1, 0.014), P(i + 1, 0), 'metal', 0xa3a6a6);
  };
  alambre(0.2, 12.0, 44, 0.22, 6.13, 0.25);
  alambre(0.16, 0.85, 6, 0.42, 6.32, 0.25);

  // ---------- rear wing across the full lot ----------
  const Z0 = 21.15, Z1 = 39.6, XA = 0.12, XB = 24.05, ZM = (Z0 + Z1) / 2;
  caja(XA, XB, 0, 5.5, Z0, Z1, 'concreto', 0xd9d6cc);
  caja(XA, XB, 5.5, 5.65, Z0, Z1, 'liso', CREMA2);
  inclinado(XA, XB, 5.65, Z0, 7.0, ZM, 'metal', 0x7d8688);
  inclinado(XA, XB, 7.0, ZM, 5.65, Z1, 'metal', 0x7d8688);
  for (const x of [XA, XB]) cuad([x, 5.65, Z0], [x, 5.65, ZM], [x, 5.65, Z1], [x, 7.0, ZM], 'concreto', 0xd9d6cc);
  caja(XA, XB, 6.95, 7.05, ZM - 0.15, ZM + 0.15, 'metal', 0x697274);

  // courtyard-facing front of the rear wing
  rejilla(12.6, 23.7, 3.5, 5.0, 4, 1, (a, b, y0, y1) => {
    ventana('frente', a + 0.4, b - 0.4, y0, y1, Z0, { vidrio: VID, marco: MARCO, nx: 3 });
    caja(a + 0.32, b - 0.32, y0 - 0.08, y0, Z0 - 0.04, Z0, 'liso', 0xd9d6cc);
  }, { margenX: 0, margenY: 0 });
  for (const x of [15.8, 18.6, 21.3]) ventana('frente', x, x + 1.8, 0.95, 2.4, Z0, { vidrio: VID, marco: MARCO, nx: 2 });
  pano('frente', 13.2, 14.3, 0, 2.3, Z0 - 0.02, 'liso', 0xc9cccd);

  // back face
  rejilla(0.8, 23.4, 3.5, 5.0, 7, 1, (a, b, y0, y1) => {
    ventana('fondo', a + 0.6, b - 0.6, y0, y1, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0, margenY: 0 });
  rejilla(0.8, 23.4, 0.95, 2.4, 7, 1, (a, b, y0, y1, i) => {
    if (i === 3) pano('fondo', a + 1, b - 1, 0, 2.3, Z1 + 0.02, 'liso', 0xc9cccd);
    else ventana('fondo', a + 0.6, b - 0.6, y0, y1, Z1, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0, margenY: 0 });
}
