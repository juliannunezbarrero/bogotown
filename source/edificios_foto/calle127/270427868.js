export const medidas = { ancho: 13.2, fondo: 21.7, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.2, D = 21.7, H = 7.25;
  const GRIS = 0xb3b1ac, GRIS2 = 0xa3a19c, CLARO = 0xc6c5c1, PUERTA = 0xc9cac8;
  const MARCO = 0xd3d5d4, VID = 0x35454b, AZUL = 0x2c3d86, VERDE = 0x86bf7c;
  const R = 0.35; // depth of the facade recesses

  // ---- Main volume ----
  caja(0.06, W - 0.06, 0, 6.0, R, D - 0.06, 'concreto', GRIS);

  // ---- Front skin, leaving real recesses ----
  caja(0, W, 4.95, H - 0.1, 0, R, 'liso', GRIS);
  caja(0, 0.2, 0, 4.95, 0, R, 'liso', GRIS);
  caja(3.05, 3.25, 0, 4.95, 0, R, 'liso', GRIS);
  caja(11.95, W, 0, 4.95, 0, R, 'liso', GRIS);
  caja(3.25, 11.95, 2.3, 2.75, 0.04, R, 'liso', CLARO);
  caja(3.25, 11.95, 0, 0.14, 0, R, 'concreto', 0x8b8a86);
  // wall over the gate, around the high vent
  caja(0.2, 1.1, 3.1, 4.95, 0, R, 'liso', GRIS);
  caja(2.1, 3.05, 3.1, 4.95, 0, R, 'liso', GRIS);
  caja(1.1, 2.1, 3.1, 3.5, 0, R, 'liso', GRIS);
  caja(1.1, 2.1, 4.75, 4.95, 0, R, 'liso', GRIS);
  // coping and thin joints
  caja(0, W, H - 0.1, H, -0.05, R + 0.05, 'liso', CLARO);
  caja(0, W, 4.95, 5.02, -0.04, 0, 'liso', GRIS2);
  pano('frente', 12.55, 12.58, 0.1, 4.95, -0.01, 'liso', 0x8f8d89);

  // ---- High louvred vent ----
  ventana('frente', 1.1, 2.1, 3.5, 4.75, R, {vidrio: 0x59615f, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
  for (let i = 0; i < 8; i++) {
    const y = 3.62 + i * 0.135;
    caja(1.16, 2.04, y, y + 0.05, R - 0.07, R, 'metal', 0xa9aca9);
  }

  // ---- Metal gate with pedestrian door ----
  caja(0.2, 3.05, 0, 3.1, 0.2, R, 'metal', PUERTA);
  rejilla(0.2, 3.05, 0.05, 3.1, 3, 2, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, 0.185, 'metal', 0xbfc1bf);
  }, {margenX: 0, margenY: 0});
  for (const x of [0.2, 1.13, 2.08, 3.0])
    caja(x, x + 0.05, 0, 3.1, 0.15, 0.2, 'metal', 0x9c9f9d);
  caja(0.2, 3.05, 1.55, 1.61, 0.15, 0.2, 'metal', 0x9c9f9d);
  caja(0.2, 3.05, 3.04, 3.1, 0.15, 0.2, 'metal', 0x9c9f9d);
  caja(1.98, 2.04, 1.0, 1.25, 0.12, 0.2, 'metal', 0x55585a);

  // ---- Shopfront: four bays on two levels ----
  const b0 = 3.25, bw = (11.95 - 3.25) / 4;
  const POSTER = [0xd5e8e6, 0xa9d3d3, 0xc5e2df, 0xb5dadb];
  const TINTA = [0x4fa5ad, 0xe9f3f1, 0x58b0a4, 0x3f93a8];
  for (let i = 0; i < 4; i++) {
    const a = b0 + i * bw, b = a + bw;
    if (i > 0) caja(a - 0.07, a + 0.07, 0.14, 4.95, 0.06, R, 'liso', CLARO);
    const l = a + (i ? 0.07 : 0), r = b - (i < 3 ? 0.07 : 0);

    // upper windows, with translucent promotional vinyls
    ventana('frente', l, r, 2.75, 4.95, R, {vidrio: 0x7fa3a5, marco: MARCO, nx: 2, ny: 1});
    const m = (l + r) / 2;
    for (let k = 0; k < 2; k++) {
      const p0 = (k ? m : l) + 0.12, p1 = (k ? r : m) - 0.12;
      const c = (i + k) % 4;
      pano('frente', p0, p1, 3.08, 4.78, R - 0.035, 'liso', POSTER[c]);
      pano('frente', p0 + 0.08, p1 - 0.08, 4.32, 4.6, R - 0.045, 'liso', TINTA[c]);
      pano('frente', p0 + 0.18, p1 - 0.18, 3.5, 4.12, R - 0.045, 'liso', TINTA[(c + 2) % 4]);
      pano('frente', p0 + 0.08, p1 - 0.08, 3.2, 3.28, R - 0.045, 'liso', 0x4c8f9c);
    }

    // ground floor
    if (i === 2) {
      // glazed double entrance door
      ventana('frente', l, r, 0.14, 2.3, R, {vidrio: 0x26343a, marco: 0xe0e2e1, nx: 2, ny: 1, grosor: 0.09});
      caja(m - 0.14, m - 0.1, 0.85, 1.5, R - 0.12, R, 'metal', 0xd8dadb);
      caja(m + 0.1, m + 0.14, 0.85, 1.5, R - 0.12, R, 'metal', 0xd8dadb);
    } else {
      ventana('frente', l, r, 0.14, 2.3, R, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      // low product vinyls
      for (let k = 0; k < 2; k++) {
        const p0 = (k ? m : l) + 0.16, p1 = (k ? r : m) - 0.16;
        pano('frente', p0, p1, 0.32, 0.85, R - 0.035, 'liso', (i + k) % 2 ? 0x5f9c62 : 0x3b5b9a);
        pano('frente', p0 + 0.1, p1 - 0.1, 0.45, 0.68, R - 0.045, 'liso', 0xdfe9e6);
      }
    }
  }
  caja(6.9, 10.5, 0, 0.1, -0.3, 0, 'concreto', 0x94928d);

  // ---- Sign ----
  caja(1.05, 11.1, 5.38, 6.78, -0.14, 0, 'metal', 0xdadcda);
  pano('frente', 1.09, 3.7, 5.42, 6.74, -0.15, 'liso', 0xe4e8e3);
  aviso('frente', 1.25, 2.0, 5.58, 6.58, -0.16, 'P', {fondo: 0xe4e8e3, tinta: VERDE});
  aviso('frente', 2.0, 2.8, 5.58, 6.58, -0.16, 'Q', {fondo: 0xe4e8e3, tinta: AZUL});
  aviso('frente', 2.8, 3.55, 5.58, 6.58, -0.16, 'P', {fondo: 0xe4e8e3, tinta: VERDE});
  pano('frente', 3.7, 11.06, 5.42, 6.74, -0.15, 'liso', AZUL);
  aviso('frente', 3.85, 10.95, 5.93, 6.68, -0.16, 'TIENDAS ESPECIALIZADAS', {fondo: AZUL, tinta: 0xf2f4f7});
  aviso('frente', 4.9, 9.9, 5.48, 5.9, -0.16, 'Productos para la limpieza y desinfección', {fondo: AZUL, tinta: 0xf2f4f7});

  // ---- Side and back parapets ----
  caja(0.06, 0.26, 6.0, 6.85, R, D - 0.06, 'concreto', GRIS);
  caja(W - 0.26, W - 0.06, 6.0, 6.85, R, D - 0.06, 'concreto', GRIS);
  caja(0.26, W - 0.26, 6.0, 6.95, D - 0.26, D - 0.06, 'concreto', GRIS);

  // ---- Low gabled metal roof hidden behind the parapets ----
  const z0 = R, z1 = D - 0.26, xm = W / 2, ye = 6.05, yr = 6.85;
  const xl = 0.26, xr = W - 0.26, TEJA = 0x9a9f9f;
  cuad([xl, ye, z0], [xm, yr, z0], [xm, yr, z1], [xl, ye, z1], 'metal', TEJA);
  cuad([xm, yr, z0], [xr, ye, z0], [xr, ye, z1], [xm, yr, z1], 'metal', TEJA);
  const yAt = x => yr - (yr - ye) * Math.abs(x - xm) / (xm - xl);
  // standing seams
  for (let z = 1.4; z < z1 - 0.2; z += 1.0) {
    cuad([xl, ye + 0.03, z], [xm, yr + 0.03, z], [xm, yr + 0.03, z + 0.06], [xl, ye + 0.03, z + 0.06], 'metal', 0x858a8a);
    cuad([xm, yr + 0.03, z], [xr, ye + 0.03, z], [xr, ye + 0.03, z + 0.06], [xm, yr + 0.03, z + 0.06], 'metal', 0x858a8a);
  }
  // translucent skylight strips
  for (const z of [4.55, 9.55, 14.55]) {
    for (const s of [-1, 1]) {
      const a = xm + s * 1.4, b = xm + s * 4.8;
      cuad([a, yAt(a) + 0.04, z], [b, yAt(b) + 0.04, z], [b, yAt(b) + 0.04, z + 0.75], [a, yAt(a) + 0.04, z + 0.75], 'liso', 0xd2dad6);
    }
  }
  caja(xm - 0.15, xm + 0.15, yr - 0.05, yr + 0.06, z0, z1, 'metal', 0x858a8a);

  // ---- Blank party walls with slim concrete columns ----
  for (let i = 0; i < 5; i++) {
    const z = R + i * (D - 0.06 - R - 0.3) / 4;
    caja(0, 0.06, 0, 6.85, z, z + 0.3, 'concreto', GRIS2);
    caja(W - 0.06, W, 0, 6.85, z, z + 0.3, 'concreto', GRIS2);
  }

  // ---- Back ----
  const zb = D - 0.06;
  rejilla(1.0, 12.2, 3.6, 4.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, zb, {vidrio: 0x4b5a5e, marco: 0xb9bcba, nx: 3, ny: 1, saliente: 0.05});
  }, {margenX: 0, margenY: 0});
  pano('fondo', 1.5, 2.5, 0, 2.2, zb + 0.02, 'metal', 0x858987);
  pano('fondo', 8.2, 11.4, 0, 3.0, zb + 0.02, 'metal', 0xb0b3b1);
  for (let i = 1; i < 6; i++)
    pano('fondo', 8.2, 11.4, i * 0.5, i * 0.5 + 0.03, zb + 0.035, 'metal', 0x858987);
}
