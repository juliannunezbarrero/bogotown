export const medidas = { ancho: 13.5, fondo: 25.1, alto: 9.4 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.5, H = 9.4, F = 0.45, B = 24.9, R = 8.7;
  const blanco = 0xeeeff0, reves = 0xdfe1e4, junta = 0xc9ccd0, lateral = 0xd9dadb;
  const gris = 0x8b8f93, grisOsc = 0x65696d, azul = 0x1c3479;
  const vid = 0x4b5c60, marco = 0xb9bec2;

  // ---------- Main volume, flat roof and parapets ----------
  caja(0, W, 0, R, F, B, 'liso', lateral);
  caja(0, 0.2, R, H, F, B, 'liso', lateral);
  caja(W - 0.2, W, R, H, F, B, 'liso', lateral);
  caja(0.2, W - 0.2, R, H, B - 0.2, B, 'liso', lateral);
  techo(0.2, W - 0.2, F, B - 0.2, R + 0.02, 'concreto', 0x9b9c9a);

  // ---------- Front wall with real openings ----------
  const muro = (a, b, c, d) => caja(a, b, c, d, 0, F, 'liso', blanco);
  // ground floor piers
  muro(0, 1.0, 0, 2.95);
  muro(5.7, 6.65, 0, 2.95);
  muro(12.3, W, 0, 2.95);
  // band between floors
  muro(0, W, 2.95, 4.25);
  // upper floor piers
  muro(0, 1.0, 4.25, 6.95);
  muro(5.35, 6.45, 4.25, 6.95);
  muro(11.9, W, 4.25, 6.95);
  // band under the sign, sign sides and parapet
  muro(0, W, 6.95, 7.65);
  muro(0, 1.0, 7.65, 8.75);
  muro(12.15, W, 7.65, 8.75);
  muro(0, W, 8.75, H);

  // ---------- Panel joints ----------
  const jh = (a, b, y) => pano('frente', a, b, y, y + 0.018, -0.01, 'liso', junta);
  const jv = (x, c, d) => pano('frente', x, x + 0.018, c, d, -0.01, 'liso', junta);
  jh(0, W, 9.05);
  jh(0, W, 7.3);
  jh(0, W, 4.12);
  for (const y of [1.0, 2.0, 5.2, 6.1, 8.2]) {
    jh(0, y < 3 ? 0.84 : 1.0, y);
    jh(y < 3 ? 12.62 : 12.15, W, y);
  }
  for (const y of [5.2, 6.1]) jh(5.35, 6.45, y);
  for (const y of [1.0, 2.0]) jh(5.92, 6.45, y);
  for (const x of [2.45, 4.65, 6.85, 9.05, 11.25]) {
    jv(x, 8.75, H);
    jv(x, 6.95, 7.65);
    jv(x, 3.5, 4.25);
  }
  jv(0.5, 0, H);
  jv(5.9, 4.25, 6.95);
  jv(12.9, 2.95, H);

  // ---------- Upper windows with splayed reveals ----------
  const vano = (o0, o1, i0, i1, y0, yo, yi) => {
    cuad([o0, y0, 0], [i0, y0, F], [i0, yi, F], [o0, yo, 0], 'liso', reves);
    cuad([o1, y0, 0], [i1, y0, F], [i1, yi, F], [o1, yo, 0], 'liso', reves);
    cuad([o0, yo, 0], [o1, yo, 0], [i1, yi, F], [i0, yi, F], 'liso', 0xd3d6da);
  };
  vano(1.0, 5.35, 1.25, 5.1, 4.25, 6.95, 6.65);
  vano(6.45, 11.9, 6.75, 11.65, 4.25, 6.95, 6.65);

  const alto = (a, b, divs) => {
    ventana('frente', a, b, 4.25, 6.65, F, {vidrio: vid, marco: marco, grosor: 0.05, saliente: 0.05});
    for (const x of divs) caja(x - 0.015, x + 0.015, 4.3, 6.6, F - 0.04, F, 'metal', 0x7f888b);
  };
  alto(1.25, 5.1, [2.87, 4.0]);
  alto(6.75, 11.65, [8.35, 10.0]);
  // roller blinds behind the glass
  pano('frente', 1.3, 2.84, 5.15, 6.6, F - 0.03, 'liso', 0xc9d1d1);
  pano('frente', 2.9, 5.05, 6.2, 6.6, F - 0.03, 'liso', 0x9ba7a7);
  pano('frente', 8.38, 9.97, 5.75, 6.6, F - 0.03, 'liso', 0xb4bfbe);

  // ---------- Recessed corporate sign ----------
  caja(1.0, 12.15, 7.65, 8.75, 0.25, F, 'liso', reves);
  caja(1.0, 12.15, 7.65, 8.42, 0.15, 0.25, 'liso', azul);
  aviso('frente', 4.35, 8.4, 7.7, 8.38, 0.13, 'Banco de Bogotá', {fondo: azul, tinta: 0xffffff});
  // round logo
  const cx = 8.85, cy = 8.035;
  const arco = (r0, r1, g0, g1, z, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  arco(0.23, 0.33, 75, 285, 0.13, 0xd8323c);
  arco(0.23, 0.33, -75, 75, 0.13, 0xf3f3f3);
  arco(0.11, 0.18, 60, 250, 0.13, 0xf3f3f3);
  arco(0.11, 0.18, -110, 60, 0.13, 0xe9b43a);

  // street number
  aviso('frente', 5.5, 6.45, 3.78, 3.98, -0.02, 'Cra 11 # 73-29', {fondo: blanco, tinta: 0x222222});

  // ---------- Grey portals ----------
  const portal = (a, b) => {
    caja(a, b, 2.98, 3.4, -0.4, 0, 'metal', gris);
    caja(a - 0.05, b + 0.05, 3.4, 3.48, -0.45, 0, 'metal', 0xa3a7aa);
    caja(a, b, 2.9, 2.98, -0.32, 0, 'metal', grisOsc);
    caja(a + 0.04, a + 0.22, 0, 2.9, -0.16, 0, 'metal', gris);
    caja(b - 0.22, b - 0.04, 0, 2.9, -0.16, 0, 'metal', gris);
  };
  portal(0.8, 5.9);
  portal(6.45, 12.5);

  // ---------- Garage: two large white leaves ----------
  caja(1.0, 1.2, 0, 2.95, 0.2, F, 'liso', 0xc3c6c9);
  caja(5.45, 5.7, 0, 2.95, 0.2, F, 'liso', 0xc3c6c9);
  caja(1.2, 5.45, 2.72, 2.95, 0.2, F, 'liso', 0xb5b8bb);
  caja(1.22, 3.31, 0.05, 2.68, 0.3, F, 'metal', 0xe6e7e8);
  caja(3.34, 5.43, 0.05, 2.68, 0.3, F, 'metal', 0xe6e7e8);
  pano('frente', 1.2, 5.45, 0, 2.72, 0.44, 'liso', 0x55585b);

  // ---------- Bank entrance ----------
  caja(6.15, 12.6, 0, 0.1, -1.1, 0, 'concreto', 0x9a9994);
  caja(6.4, 12.5, 0.1, 0.2, -0.75, 0, 'concreto', 0xa9a8a3);
  caja(6.65, 12.3, 0, 0.2, 0, F, 'concreto', 0xa9a8a3);
  caja(6.65, 6.95, 0.2, 2.95, 0.15, F, 'liso', blanco);
  caja(12.05, 12.3, 0.2, 2.95, 0.15, F, 'liso', blanco);
  caja(6.95, 12.05, 2.75, 2.95, 0.15, F, 'liso', reves);
  // left shop window
  caja(6.95, 7.95, 0.2, 0.45, 0.25, F, 'liso', blanco);
  ventana('frente', 6.95, 7.95, 0.45, 2.75, F - 0.02, {vidrio: 0x46494a, marco: marco, grosor: 0.05});
  // glass sliding doors
  ventana('frente', 7.95, 9.65, 0.2, 2.75, F - 0.02, {vidrio: 0x59666a, marco: 0xc4c8ca, grosor: 0.07, nx: 2});
  caja(8.68, 8.71, 1.0, 1.6, 0.33, F, 'metal', 0xe0e2e3);
  caja(8.89, 8.92, 1.0, 1.6, 0.33, F, 'metal', 0xe0e2e3);
  pano('frente', 8.08, 8.55, 1.55, 2.2, 0.38, 'liso', 0x9eb7ae);
  // pier and right shop window
  caja(9.65, 9.9, 0.2, 2.75, 0.2, F, 'liso', blanco);
  caja(9.9, 12.05, 0.2, 0.45, 0.25, F, 'liso', blanco);
  ventana('frente', 9.9, 12.05, 0.45, 2.75, F - 0.02, {vidrio: 0x40494c, marco: marco, grosor: 0.05, nx: 2});

  // notice and small camera on the right pier
  pano('frente', 12.7, 13.2, 1.65, 2.3, -0.02, 'liso', 0xd2d4d5);
  for (let i = 0; i < 5; i++) {
    pano('frente', 12.76, 13.14, 1.75 + i * 0.1, 1.78 + i * 0.1, -0.03, 'liso', 0x8d9194);
  }
  caja(13.1, 13.24, 3.05, 3.2, -0.16, 0, 'metal', 0x3b3d40);

  // ---------- Parapet copings ----------
  caja(0, W, H - 0.05, H, -0.03, 0, 'liso', 0xe0e2e4);

  // ---------- Party walls: discreet slab and panel joints ----------
  for (const y of [4.1, 8.7]) {
    pano('der', F, B, y, y + 0.03, W, 'liso', 0xbfc1c3);
    pano('izq', F, B, y, y + 0.03, 0, 'liso', 0xbfc1c3);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 12.7, 4.8, 6.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: vid, marco: marco, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  ventana('fondo', 1.3, 4.6, 1.1, 2.8, B, {vidrio: vid, marco: marco, nx: 3});
  ventana('fondo', 8.9, 12.2, 1.1, 2.8, B, {vidrio: vid, marco: marco, nx: 3});
  caja(6.2, 7.3, 0, 2.3, B, B + 0.05, 'metal', gris);

  // ---------- Roof equipment, hidden behind the parapet ----------
  const equipo = (x, z) => {
    caja(x, x + 1.1, R, R + 0.6, z, z + 0.8, 'metal', 0xc2c5c6);
    techo(x + 0.2, x + 0.9, z + 0.1, z + 0.7, R + 0.61, 'metal', 0x54585b);
  };
  equipo(2.2, 9);
  equipo(3.8, 9);
  equipo(9.6, 17);
  for (const z of [7, 13]) {
    caja(6.0, 8.0, R, R + 0.25, z, z + 2, 'liso', 0xc9cbcc);
    techo(6.12, 7.88, z + 0.12, z + 1.88, R + 0.27, 'vidrio', 0x7d9096);
  }
}
