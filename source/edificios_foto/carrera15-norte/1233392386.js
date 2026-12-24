export const medidas = { ancho: 17.0, fondo: 28.3, alto: 29.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17, ZB = 28.1, ZW = 0.4, ZS = 3.5;
  const BLANCO = 0xd3d0ca, BLANCO2 = 0xc6c3bd, GRIS = 0x8d8b86, PARED = 0xb5b2ab;
  const MARCO = 0x2b2a29, VID = 0x2d3843;
  const Y0 = 5.0, ROOF = 20.7, TOP = 21.2;
  const sill = [7.85, 10.55, 13.25, 15.95, 18.65], HV = 1.5;

  // ---------- main volumes ----------
  caja(0, W, Y0, ROOF, ZW, ZB, 'concreto', PARED);
  caja(6, W, 0, Y0, ZS, ZB, 'concreto', PARED);
  caja(0, 6, 2.4, Y0, ZS, ZB, 'concreto', BLANCO2);
  caja(0, 6, 0, 2.4, 6.0, ZB, 'concreto', PARED);
  // soffits of the arcade and of the entrance recess
  cuad([0, 4.99, 0], [W, 4.99, 0], [W, 4.99, ZS], [0, 4.99, ZS], 'liso', 0xa9a7a2);
  cuad([0, 2.39, ZS], [6, 2.39, ZS], [6, 2.39, 6], [0, 2.39, 6], 'liso', 0xa9a7a2);

  // ---------- facade relief: end posts and horizontal bands ----------
  caja(0, 0.5, Y0, TOP, 0, ZW, 'liso', BLANCO);
  caja(W - 0.5, W, Y0, TOP, 0, ZW, 'liso', BLANCO);
  caja(0.5, W - 0.5, Y0, sill[0], 0, ZW, 'liso', BLANCO);
  for (let i = 0; i < 5; i++) {
    const a = sill[i] + HV;
    const b = i < 4 ? sill[i + 1] : TOP;
    caja(0.5, W - 0.5, a, b, 0, ZW, 'liso', BLANCO);
  }
  // moulding under the first row, and parapet coping
  caja(0, W, 7.12, 7.26, -0.08, 0, 'liso', BLANCO2);
  caja(0, W, TOP - 0.12, TOP, -0.06, 0, 'liso', BLANCO2);

  // ---------- strip windows: three groups of two wide panes plus casements ----------
  const tonos = [0x2d3843, 0x35424e, 0x28323c, 0x4a5257, 0x313c46, 0x6a6457];
  const op = (v) => ({ vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.07 });
  const paneles = [
    [0.5, 2.7], [2.7, 4.9], [4.9, 5.4],
    [5.85, 6.25], [6.25, 8.4], [8.4, 10.5], [10.5, 10.9],
    [11.35, 11.75], [11.75, 14.1], [14.1, 16.5]
  ];
  for (let f = 0; f < 5; f++) {
    const y0 = sill[f], y1 = y0 + HV;
    for (let k = 0; k < paneles.length; k++) {
      const p = paneles[k];
      let t = tonos[(f * 3 + k * 2) % 5];
      if (k === 8 && (f === 1 || f === 2)) t = tonos[5];
      ventana('frente', p[0], p[1], y0, y1, ZW, op(t));
    }
    caja(5.4, 5.85, y0, y1, 0.18, ZW, 'concreto', GRIS);
    caja(10.9, 11.35, y0, y1, 0.18, ZW, 'concreto', GRIS);
  }
  // letting notices on the glass
  aviso('frente', 3.3, 4.3, sill[2] + 0.55, sill[2] + 1.2, 0.34, 'SE ARRIENDA', { fondo: 0xb9bcc0, tinta: 0x7a2f35 });
  aviso('frente', 9.0, 9.9, sill[3] + 0.4, sill[3] + 1.1, 0.34, 'SE ARRIENDA', { fondo: 0xc9bd3c, tinta: 0x2b2b2b });
  aviso('frente', 14.9, 15.8, sill[4] + 0.5, sill[4] + 1.1, 0.34, 'SE VENDE', { fondo: 0xc4c4c4, tinta: 0x8a3038 });

  // ---------- arcade piers ----------
  const pilares = [[0, 0.8], [5.65, 6.25], [8.55, 9.15], [11.15, 11.75], [13.75, 14.35], [16.3, 17]];
  for (const p of pilares) caja(p[0], p[1], 0, Y0, 0, 1.4, 'liso', BLANCO);
  // small dark emblem on the first inner pier
  caja(5.85, 6.05, 3.2, 3.5, -0.08, 0, 'metal', 0x2a2a2a);

  // ---------- entrance bay ----------
  const vTienda = { vidrio: 0x27313a, marco: 0x3a3a3a, grosor: 0.07 };
  ventana('frente', 0.3, 2.9, 3.25, 4.9, ZS, vTienda);
  ventana('frente', 3.0, 5.8, 3.25, 4.9, ZS, { vidrio: 0x27313a, marco: 0x3a3a3a, nx: 2 });
  aviso('frente', 2.2, 4.0, 2.55, 3.05, ZS - 0.03, '124-67', { fondo: 0xc6c3bd, tinta: 0x55504a });
  ventana('frente', 1.0, 3.6, 0, 2.3, 6.0, { vidrio: 0x1f272d, marco: 0x2b2b2b, nx: 3 });
  caja(4.4, 4.7, 0, 2.4, ZS, 6.0, 'liso', BLANCO2);
  ventana('frente', 4.75, 5.95, 0.4, 2.3, 6.0, vTienda);

  // ---------- shops ----------
  const tiendas = [[6.0, 8.85], [8.85, 11.45], [11.45, 14.05], [14.05, 17.0]];
  const zocalo = [0x2b4b8c, 0xb52a26, 0x4a4643, 0xc9a02c];
  for (let i = 0; i < 4; i++) {
    const a = tiendas[i][0], b = tiendas[i][1];
    // dividing jambs
    caja(a, a + 0.15, 0, Y0, ZS - 0.15, ZS, 'liso', BLANCO2);
    // glazed shopfront and separate door
    const d = b - 1.05;
    caja(a + 0.15, d, 0, 0.4, ZS - 0.1, ZS, 'liso', zocalo[i]);
    ventana('frente', a + 0.15, d, 0.4, 2.35, ZS, { vidrio: 0x2a333a, marco: 0x55585a, nx: 2 });
    ventana('frente', d, b - 0.02, 0, 2.35, ZS, { vidrio: 0x1e252a, marco: 0x55585a });
    // mezzanine display window
    ventana('frente', a + 0.15, b - 0.02, 3.55, 4.92, ZS, { vidrio: 0x252d34, marco: 0x333333, nx: 2 });
    // fascia carrying the signs
    caja(a + 0.15, b, 2.38, 3.52, ZS - 0.2, ZS, 'liso', 0xd9d6cf);
  }
  const zA = ZS - 0.23;
  aviso('frente', 6.25, 8.8, 2.97, 3.5, zA, 'Flores y Decoraciones', { fondo: 0xe6e3d5, tinta: 0x2b58a0 });
  aviso('frente', 6.25, 8.8, 2.4, 2.95, zA, 'DEPRIS', { fondo: 0xeeeeee, tinta: 0x22479c });
  aviso('frente', 9.05, 11.4, 2.97, 3.5, zA, 'LA MODA', { fondo: 0xb9ad7c, tinta: 0x3a332a });
  aviso('frente', 9.05, 11.4, 2.4, 2.95, zA, 'La Rebaja', { fondo: 0xe0a62a, tinta: 0xb81f22 });
  aviso('frente', 11.65, 14.0, 2.97, 3.5, zA, 'VILLE MOR', { fondo: 0x2e2a31, tinta: 0xd8d2cc });
  aviso('frente', 11.65, 14.0, 2.4, 2.95, zA, 'DROGUERIA', { fondo: 0xc5312b, tinta: 0xf2d24a });
  aviso('frente', 14.25, 16.95, 2.97, 3.5, zA, 'BOUTIQUE', { fondo: 0x2b2927, tinta: 0xd9d3c5 });
  aviso('frente', 14.25, 16.95, 2.4, 2.95, zA, 'FERREDEPOSITO UNIMAS', { fondo: 0xe3b52e, tinta: 0x8f2420 });
  // LED signs in the mezzanine windows
  aviso('frente', 6.8, 8.1, 4.4, 4.75, ZS - 0.08, 'OPCION', { fondo: 0x17191c, tinta: 0xe0392e });
  aviso('frente', 9.4, 11.0, 4.4, 4.75, ZS - 0.08, 'DE PRENDAS', { fondo: 0x17191c, tinta: 0xd5e6ef });

  // ---------- back facade ----------
  for (let f = 0; f < 5; f++) {
    rejilla(0.8, W - 0.8, sill[f], sill[f] + HV, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.25, margenY: 0 });
    pano('fondo', 0, W, sill[f] - 0.25, sill[f] - 0.12, ZB + 0.02, 'liso', GRIS);
  }
  rejilla(0.8, W - 0.8, 3.3, 4.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.25, margenY: 0 });
  caja(7.4, 9.6, 0, 2.4, ZB, ZB + 0.06, 'metal', 0x55585a);

  // ---------- roof ----------
  techo(0.2, W - 0.2, ZW, ZB - 0.2, ROOF + 0.02, 'concreto', 0x8f8c86);
  caja(0, 0.22, ROOF, TOP, ZW, ZB, 'liso', BLANCO2);
  caja(W - 0.22, W, ROOF, TOP, ZW, ZB, 'liso', BLANCO2);
  caja(0.22, W - 0.22, ROOF, TOP, ZB - 0.22, ZB, 'liso', BLANCO2);
  // glass balustrade of the terrace
  const bg = { alto: 1.0, color: 0x8b9294, vidrio: 0xb4c6ca, cada: 1.5 };
  baranda('frente', 0.15, W - 0.15, TOP, 0.2, bg);
  baranda('izq', 0.2, 12, TOP, 0.12, bg);
  baranda('der', 0.2, 12, TOP, W - 0.12, bg);
  // low dark canopy at the right end of the terrace
  for (const x of [12.9, 16.2]) for (const z of [1.4, 4.2])
    caja(x, x + 0.08, ROOF, 22.2, z, z + 0.08, 'metal', 0x3c4044);
  caja(12.7, 16.5, 22.2, 22.3, 1.2, 4.5, 'metal', 0x3a4148);
  // stair and lift head, set well back
  caja(5.5, 11.0, ROOF, 23.3, 14, 19.5, 'concreto', PARED);
  caja(5.35, 11.15, 23.3, 23.45, 13.85, 19.65, 'concreto', GRIS);
  pano('frente', 6.2, 7.1, ROOF + 0.02, 22.8, 13.97, 'metal', 0x5b5f61);
  ventana('frente', 8.2, 10.2, 21.7, 22.7, 14, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- telecom lattice mast ----------
  const mx0 = 8.2, mx1 = 9.2, mz0 = 5.0, mz1 = 6.0, my1 = 28.6, MC = 0x85898b;
  caja(mx0 - 0.2, mx1 + 0.2, ROOF, ROOF + 0.25, mz0 - 0.2, mz1 + 0.2, 'concreto', GRIS);
  for (const x of [mx0, mx1 - 0.09]) for (const z of [mz0, mz1 - 0.09])
    caja(x, x + 0.09, ROOF, my1, z, z + 0.09, 'metal', MC);
  const nT = 7, y00 = ROOF + 0.25, dh = (my1 - y00) / nT, g = 0.07;
  for (let i = 0; i < nT; i++) {
    const ya = y00 + i * dh, yb = ya + dh;
    for (const z of [mz0 + 0.04, mz1 - 0.04]) {
      caja(mx0, mx1, yb - 0.06, yb, z - 0.03, z + 0.03, 'metal', MC);
      cuad([mx0, ya, z], [mx1, yb - g, z], [mx1, yb, z], [mx0, ya + g, z], 'metal', MC);
      cuad([mx1, ya, z], [mx0, yb - g, z], [mx0, yb, z], [mx1, ya + g, z], 'metal', MC);
    }
    for (const x of [mx0 + 0.04, mx1 - 0.04]) {
      caja(x - 0.03, x + 0.03, yb - 0.06, yb, mz0, mz1, 'metal', MC);
      cuad([x, ya, mz0], [x, yb - g, mz1], [x, yb, mz1], [x, ya + g, mz0], 'metal', MC);
    }
  }
  // antenna panels on brackets
  for (const y of [24.8, 26.9]) {
    caja(mx0 - 0.5, mx1 + 0.5, y + 0.7, y + 0.78, mz0 - 0.06, mz0 + 0.02, 'metal', MC);
    for (const x of [mx0 - 0.6, mx0 + 0.38, mx1 + 0.36])
      caja(x, x + 0.24, y, y + 1.6, mz0 - 0.2, mz0 - 0.05, 'liso', 0xb9bcbc);
    caja(mx0 - 0.5, mx1 + 0.5, y + 0.7, y + 0.78, mz1 - 0.02, mz1 + 0.06, 'metal', MC);
    for (const x of [mx0 - 0.6, mx1 + 0.36])
      caja(x, x + 0.24, y, y + 1.6, mz1 + 0.05, mz1 + 0.2, 'liso', 0xb9bcbc);
  }
  caja(8.67, 8.73, my1 - 0.06, 29.0, mz0, mz0 + 0.06, 'metal', MC);
}
