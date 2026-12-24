export const medidas = { ancho: 17, fondo: 24, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4babf, ACERO = 0xc6ccd0, OSC = 0x1d242b, NAVY = 0x232d3f;
  const PARA = 0xa3a7b3, AMAR = 0xf2dc1e, BLANCO = 0xe4e5e8, LIMA = 0xc3c565, NEGRO = 0x1c1d1c;
  const X0 = 0.15, X1 = 16.9, ZB = 19;
  const J = [0.2, 3.2, 6.1, 9.4, 12.8, 16.0];

  // ---------- massing ----------
  caja(X0, 6.1, 0, 4.4, 0, ZB, 'liso', GRIS);
  caja(7.7, X1, 0, 4.4, 0, ZB, 'liso', GRIS);
  caja(6.1, 7.7, 0, 4.4, 1.2, ZB, 'liso', OSC);
  caja(6.1, 7.7, 3.6, 4.4, 0, 1.2, 'liso', OSC);
  caja(X0, X1, 4.4, 16.2, 0, ZB, 'liso', GRIS);
  // lower rear volume
  caja(3.6, X1, 0, 8.9, ZB, 23.85, 'concreto', 0xa9aaa6);
  // rear glazed stair tower
  caja(X0, 3.6, 0, 18.3, ZB, 23, 'liso', GRIS);
  caja(0.05, 3.7, 18.3, 18.6, ZB - 0.1, 23.1, 'metal', PARA);

  // ---------- parapet and roof ----------
  caja(0, 17, 15.3, 17, -0.35, 0.15, 'metal', PARA);
  caja(0, 0.3, 15.3, 17, 0.15, ZB, 'metal', PARA);
  caja(16.7, 17, 15.3, 17, 0.15, ZB, 'metal', PARA);
  caja(3.6, 16.7, 16.2, 17, ZB - 0.25, ZB, 'metal', PARA);
  for (let i = 1; i < 10; i++) {
    pano('frente', i * 1.7 - 0.02, i * 1.7 + 0.02, 15.32, 16.98, -0.36, 'liso', 0x70747f);
  }
  techo(0.3, 16.7, 0.15, ZB - 0.25, 16.23, 'concreto', 0x8d8f8e);
  techo(3.7, 16.8, ZB + 0.05, 23.75, 8.93, 'concreto', 0x8d8f8e);
  caja(9, 12, 16.2, 16.9, 9, 11.5, 'metal', 0x9da2a5);
  caja(5, 6.4, 16.2, 16.95, 13, 14.4, 'metal', 0xb0b4b5);

  // ---------- helpers for the main facade ----------
  const barra = (a, b, y0, y1, c, s) => caja(a, b, y0, y1, -s, 0, 'metal', c);
  const diag = (xa, ya, xb, yb, w, z, c) =>
    cuad([xa, ya, z], [xa + w, ya, z], [xb + w, yb, z], [xb, yb, z], 'liso', c);
  const rect = (a, b, y0, y1, z, c) => pano('frente', a, b, y0, y1, z, 'liso', c);

  // ---------- upper curtain wall ----------
  for (let i = 0; i < 5; i++) {
    pano('frente', J[i], J[i + 1], 5.4, 8.9, -0.02, 'vidrio', 0x4d5a60);
    pano('frente', J[i], J[i + 1], 9.1, 12.3, -0.02, 'vidrio', 0x52667c);
    pano('frente', J[i], J[i + 1], 12.55, 15.3, -0.02, 'vidrio', 0x30435c);
  }
  // third floor: ceiling beam, white columns, braces, bars
  rect(0.2, 16, 11.95, 12.3, -0.04, 0xa9b4bd);
  diag(0.35, 9.15, 2.75, 11.95, 0.4, -0.05, ACERO);
  diag(15.55, 9.15, 13.9, 11.95, 0.4, -0.05, ACERO);
  barra(4.65, 5.05, 9.1, 12.5, ACERO, 0.07);
  barra(12.2, 12.5, 9.1, 12.3, ACERO, 0.07);
  rect(7.7, 8.5, 9.15, 11.3, -0.035, 0x8fa9bb);
  rect(11.4, 12.0, 9.15, 11.3, -0.035, 0x8fa9bb);
  for (let k = 0; k < 3; k++) {
    barra(0.2, 16, 9.45 + k * 0.32, 9.48 + k * 0.32, 0x93a0ab, 0.05);
    barra(0.2, 16, 12.85 + k * 0.3, 12.88 + k * 0.3, 0x7d8b99, 0.05);
  }
  // fourth floor: blinds at different heights
  const blinds = [[0.75, 3.05, 14.0], [3.3, 6.0, 13.55], [6.2, 8.35, 13.95],
    [8.75, 9.3, 12.85], [9.5, 12.7, 12.8], [12.9, 15.9, 12.8]];
  for (const b of blinds) pano('frente', b[0], b[1], b[2], 14.85, -0.035, 'vidrio', 0x9db0bf);
  rect(0.2, 16, 14.9, 15.3, -0.04, 0x8b9aa8);
  barra(0.2, 0.65, 12.55, 15.3, 0xa7b2bb, 0.045);
  barra(8.4, 8.7, 12.5, 15.3, ACERO, 0.07);
  // slab edges
  barra(0.15, 16, 8.9, 9.1, 0x3b4552, 0.07);
  barra(0.15, 16, 12.3, 12.55, NAVY, 0.075);
  // second floor right brace, beside the banner
  diag(15.55, 5.6, 14.4, 8.3, 0.4, -0.05, ACERO);

  // glass joints and spider fittings
  for (let i = 0; i < 6; i++) {
    const x = J[i];
    barra(x - 0.025, x + 0.025, 5.4, 15.3, 0x77848e, 0.085);
    for (const y of [9.35, 10.7, 12.1, 12.8, 14.9]) {
      caja(x - 0.09, x + 0.09, y - 0.05, y + 0.05, -0.12, 0, 'metal', 0xd5dade);
    }
  }

  // ---------- large banner ----------
  caja(0.2, 14.4, 5.5, 8.85, -0.12, 0, 'liso', LIMA);
  aviso('frente', 0.95, 6.0, 7.8, 8.7, -0.135, 'LIMPIEZA,', {fondo: LIMA, tinta: 0x25281d});
  aviso('frente', 0.95, 5.9, 6.75, 7.65, -0.135, 'EL NUEVO', {fondo: LIMA, tinta: 0x25281d});
  aviso('frente', 0.95, 3.9, 5.7, 6.6, -0.135, 'WOW.', {fondo: LIMA, tinta: 0x25281d});
  // vacuum cleaner
  const zb = -0.14, zc = -0.155;
  diag(4.7, 5.75, 5.6, 5.95, 0.6, zb, NEGRO);
  diag(5.5, 5.9, 7.2, 7.8, 0.14, zb, NEGRO);
  diag(7.2, 7.8, 7.95, 7.9, 0.14, zb, NEGRO);
  diag(7.95, 7.9, 8.05, 6.7, 0.12, zb, NEGRO);
  rect(6.5, 7.9, 5.85, 6.3, zb, NEGRO);
  diag(6.7, 6.3, 7.2, 6.85, 0.7, zb, 0x33352f);
  rect(6.95, 7.4, 6.2, 6.5, zc, AMAR);
  rect(7.45, 7.85, 5.8, 6.2, zc, 0x6e7068);
  // pressure washer
  rect(8.25, 9.35, 5.85, 7.3, zb, 0xe0d02a);
  rect(8.4, 8.55, 7.3, 8.65, zb, NEGRO);
  rect(9.15, 9.3, 7.3, 8.65, zb, NEGRO);
  rect(8.4, 9.3, 8.5, 8.68, zb, NEGRO);
  rect(8.45, 9.15, 6.8, 7.7, zc, NEGRO);
  rect(8.3, 9.3, 6.25, 6.4, zc, NEGRO);
  rect(9.05, 9.5, 5.75, 6.2, zc, NEGRO);
  // garden photograph
  rect(9.6, 14.35, 5.55, 8.8, zb, 0xa7aaa0);
  rect(9.6, 10.8, 6.8, 8.8, zc, 0xc4c6c0);
  rect(10.75, 12.0, 6.6, 8.2, zc, 0x57654a);
  rect(12.8, 14.35, 6.5, 8.1, zc, 0x5d6b4e);
  rect(12.0, 14.35, 8.1, 8.8, zc, 0xc9cbc6);
  for (let i = 0; i < 14; i++) {
    const gx = 10.8 + (i % 7) * 0.5, gy = 6.75 + ((i * 5) % 7) * 0.18;
    rect(gx, gx + 0.22, gy, gy + 0.13, -0.165, i % 2 ? 0x7d8a67 : 0x3f4c36);
  }
  // girl
  const zg = -0.175;
  rect(12.2, 12.65, 8.2, 8.55, zg, 0x393a35);
  rect(12.27, 12.58, 7.9, 8.25, zg - 0.01, 0xd0c9bd);
  rect(12.05, 12.85, 6.95, 7.9, zg, 0xe0e0da);
  rect(12.15, 12.35, 5.95, 6.95, zg, 0xc7c4ba);
  rect(12.55, 12.75, 5.95, 6.95, zg, 0xc7c4ba);
  rect(12.0, 12.35, 5.82, 5.97, zg, NEGRO);
  rect(12.55, 12.92, 5.82, 5.97, zg, NEGRO);
  diag(10.5, 6.1, 12.7, 7.4, 0.1, zg - 0.015, 0x33342f);

  // ---------- fascia sign ----------
  caja(0.05, 5.2, 4.4, 5.42, -0.3, 0, 'liso', AMAR);
  caja(5.2, 11.9, 4.4, 5.42, -0.3, 0, 'liso', BLANCO);
  caja(11.9, 16.95, 4.4, 5.42, -0.3, 0, 'liso', AMAR);
  aviso('frente', 0.3, 3.8, 4.5, 4.95, -0.315, 'KÄRCHER CENTER BOGOTÁ', {fondo: AMAR, tinta: 0x24230f});
  aviso('frente', 13.2, 16.75, 4.5, 4.95, -0.315, 'KÄRCHER CENTER BOGOTÁ', {fondo: AMAR, tinta: 0x24230f});
  aviso('frente', 7.3, 9.8, 4.75, 5.32, -0.315, 'KÄRCHER', {fondo: BLANCO, tinta: 0x111111});
  rect(7.45, 9.65, 4.62, 4.71, -0.315, AMAR);

  // ---------- shopfront ----------
  const V = 0x27323a;
  const tramos = [[0.2, 3.2], [3.2, 6.1], [7.7, 9.4], [9.4, 12.8], [12.8, 16.0]];
  for (const t of tramos) pano('frente', t[0], t[1], 0.15, 4.4, -0.02, 'vidrio', V);
  pano('frente', 6.1, 7.7, 3.6, 4.4, -0.02, 'vidrio', V);
  pano('frente', 6.15, 7.65, 0.1, 3.55, 1.17, 'vidrio', 0x161d22);
  for (const x of [0.2, 3.2, 6.1, 7.7, 9.4, 12.8, 16.0]) {
    barra(x - 0.03, x + 0.03, 0.12, 4.4, 0x87919a, 0.07);
    for (const y of [0.3, 3.65]) {
      if (x > 0.3) caja(x - 0.1, x + 0.1, y - 0.06, y + 0.06, -0.11, 0, 'metal', 0xcdd2d5);
    }
  }
  barra(X0, 6.1, 0, 0.15, 0x24272a, 0.08);
  barra(7.7, 16.9, 0, 0.15, 0x24272a, 0.08);
  barra(6.1, 9.4, 3.57, 3.64, 0x87919a, 0.07);
  // door handles and door notices
  caja(7.85, 7.91, 1.0, 2.2, -0.13, 0, 'metal', 0xdadddf);
  caja(9.2, 9.26, 1.0, 2.2, -0.13, 0, 'metal', 0xdadddf);
  rect(8.2, 8.6, 1.75, 2.5, -0.04, 0xe6d66a);
  rect(5.6, 5.9, 2.4, 2.9, -0.04, 0x3f83c4);
  // window lettering
  aviso('frente', 0.45, 2.3, 3.75, 4.25, -0.04, '¡COMPRA', {fondo: V, tinta: 0xffffff});
  aviso('frente', 2.85, 4.3, 3.75, 4.25, -0.04, 'AQUÍ!', {fondo: V, tinta: 0xffffff});
  aviso('frente', 0.35, 2.5, 3.38, 3.62, -0.04, '· Descuentos exclusivos', {fondo: V, tinta: 0xe8e8e8});
  aviso('frente', 0.35, 2.5, 3.08, 3.32, -0.04, '· Servicio Técnico Directo', {fondo: V, tinta: 0xe8e8e8});
  aviso('frente', 0.35, 2.1, 2.78, 3.02, -0.04, '· Parqueadero Gratis', {fondo: V, tinta: 0xe8e8e8});
  rect(2.3, 5.8, 2.05, 2.2, -0.04, 0xc5cbd0);
  rect(3.8, 4.7, 0.5, 1.5, -0.04, 0x9fb0ba);
  // yellow displays in the shop window
  rect(11.0, 12.0, 0.35, 1.0, -0.04, 0xd3c02a);
  rect(8.75, 9.2, 0.25, 0.5, -0.04, 0xd3c02a);
  rect(8.8, 9.25, 1.3, 1.6, -0.04, 0xd3c02a);
  rect(15.4, 15.7, 0.5, 1.3, -0.04, 0xb5a52c);

  // ---------- corrugated metal strip at the right end ----------
  caja(16.0, 16.92, 0.15, 4.4, -0.09, 0, 'metal', 0xa5a9ac);
  caja(16.0, 16.92, 5.42, 15.3, -0.09, 0, 'metal', 0xa5a9ac);
  for (let y = 0.35; y < 15.2; y += 0.2) {
    if (y > 4.25 && y < 5.45) continue;
    rect(16.03, 16.89, y, y + 0.06, -0.1, 0x777d82);
  }

  // ---------- left side ----------
  const pisos = [[5.5, 8.5], [9.25, 12.05], [12.7, 15.1]];
  const nb = 6, z0 = 0.15, dz = (ZB - 0.3) / nb;
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < nb; i++) {
      const a = z0 + i * dz;
      ventana('izq', a + 0.1, a + dz - 0.1, pisos[f][0], pisos[f][1], X0,
        {vidrio: i === 0 ? 0x7c929e : 0x44545f, marco: 0xd9dddf, grosor: 0.09, nx: 2, ny: f === 0 ? 1 : 2});
    }
    caja(0.06, X0, pisos[f][1] + 0.12, pisos[f][1] + 0.3, 0, ZB, 'metal', 0xd2d6d8);
  }
  ventana('izq', 0.15, 3.1, 0.15, 4.3, X0, {vidrio: 0x82939a, marco: 0xaeb5b9, nx: 2});
  for (let i = 1; i < nb; i++) {
    const a = z0 + i * dz;
    ventana('izq', a + 0.5, a + dz - 0.5, 2.6, 3.8, X0, {vidrio: 0x44545f, marco: 0xc4c9cb, nx: 2});
  }
  for (let i = 1; i < 11; i++) {
    pano('izq', i * 1.72 - 0.02, i * 1.72 + 0.02, 15.32, 16.98, -0.0 + 0.0, 'liso', 0x70747f);
  }

  // stair tower glazing
  for (let k = 0; k < 5; k++) {
    const y = 1.0 + k * 3.45;
    ventana('izq', ZB + 0.15, 22.85, y, y + 3.2, X0, {vidrio: 0x708590, marco: 0xd2d7da, nx: 3, ny: 2});
    ventana('fondo', 0.35, 3.4, y, y + 3.2, 23, {vidrio: 0x708590, marco: 0xd2d7da, nx: 2, ny: 2});
  }
  ventana('frente', 0.45, 3.4, 17.05, 18.2, ZB, {vidrio: 0x708590, marco: 0xd2d7da, nx: 2});
  ventana('der', ZB + 0.2, 22.8, 9.3, 12.8, 3.6, {vidrio: 0x708590, marco: 0xd2d7da, nx: 2, ny: 2});
  ventana('der', ZB + 0.2, 22.8, 13.2, 18.0, 3.6, {vidrio: 0x708590, marco: 0xd2d7da, nx: 2, ny: 3});

  // ---------- back ----------
  for (let f = 1; f < 3; f++) {
    rejilla(3.9, 16.7, pisos[f][0], pisos[f][1], 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, ZB, {vidrio: 0x44545f, marco: 0xd0d4d6, nx: 2});
    }, {margenX: 0.3, margenY: 0.2});
  }
  rejilla(3.9, 16.7, 5.4, 8.2, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 23.85, {vidrio: 0x44545f, marco: 0xc4c9cb, nx: 2});
  }, {margenX: 0.4, margenY: 0.3});
  pano('fondo', 5, 8, 0, 3.2, 23.88, 'metal', 0x7d8387);
  ventana('fondo', 10, 15.5, 1.2, 3.2, 23.85, {vidrio: 0x44545f, marco: 0xc4c9cb, nx: 3});
  baranda('fondo', 3.8, 16.8, 8.9, 23.75, {alto: 1.0, color: 0xb9bfc3, cada: 0.6});

  // ---------- right side: blank party wall with slab lines ----------
  for (const y of [4.6, 8.9, 12.3]) {
    pano('der', 0.05, ZB - 0.05, y, y + 0.2, 16.93, 'concreto', 0x989c9d);
  }
}
