export const medidas = { ancho: 16.4, fondo: 34.7, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c34, JUNTA = 0x43454f, BLANCO = 0xe6e6e4, SOFITO = 0xc9c8c3;
  const VID = 0x8f9ca3, VIDOSC = 0x4a565e, CORTINA = 0xb9c0c2, ALU = 0xc3c7ca, REJA = 0x9aa1a8, PICA = 0xc5ccda;
  const B = 4.15, H = 2.75, N = 5, TOP = 18.5, ZB = 34.5, XI = 3.0, XD = 16.3;

  // ---------- main volume ----------
  caja(XI, XD, 0, 18.0, 1.7, ZB, 'liso', BLANCO);
  techo(XI, XD, 1.7, ZB, 18.02, 'concreto', 0x8d8c88);
  // dark parapet ring
  caja(XI - 0.04, XI + 0.25, 17.5, TOP, 1.7, ZB, 'liso', NEGRO);
  caja(XD - 0.25, XD + 0.04, 17.5, TOP, 1.7, ZB, 'liso', NEGRO);
  caja(XI - 0.04, XD + 0.04, 17.5, TOP, ZB - 0.2, ZB + 0.05, 'liso', NEGRO);

  // ---------- stepped front ----------
  caja(XI, 6.4, B, TOP, 0.9, 1.7, 'liso', NEGRO);
  caja(6.4, 9.9, B, TOP, 0.85, 1.7, 'liso', NEGRO);
  caja(9.9, 13.35, B, TOP, 0.55, 1.7, 'liso', NEGRO);
  caja(13.35, XD, B, TOP, 0.3, 1.7, 'liso', NEGRO);
  // dark crown over the white frame
  caja(6.4, 9.9, 17.55, TOP + 0.01, 0.6, 0.85, 'liso', NEGRO);
  caja(9.9, 13.35, 17.55, TOP + 0.01, 0.3, 0.55, 'liso', NEGRO);
  // white pillars
  caja(6.4, 7.1, B, 17.55, 0.6, 0.85, 'liso', BLANCO);
  caja(9.6, 9.9, B, 17.55, 0.6, 0.85, 'liso', BLANCO);
  caja(9.9, 10.5, B, 17.55, 0.3, 0.55, 'liso', BLANCO);
  caja(13.2, 13.35, B, 17.55, 0.3, 0.55, 'liso', BLANCO);

  for (let j = 0; j < N; j++) {
    const y = B + H * j;
    const yb = j === N - 1 ? 17.55 : y + H;
    caja(7.1, 9.6, y + 2.2, yb, 0.6, 0.85, 'liso', BLANCO);
    caja(10.5, 13.2, y + 2.2, yb, 0.3, 0.55, 'liso', BLANCO);

    // large windows: narrow side lights and a wide centre pane
    const cols = [[7.1, 9.6, 0.85], [10.5, 13.2, 0.55]];
    for (let c = 0; c < 2; c++) {
      const a = cols[c][0], b = cols[c][1], p = cols[c][2];
      const centro = (j + c) % 3 === 1 ? VIDOSC : ((j + c) % 3 === 0 ? CORTINA : VID);
      ventana('frente', a, a + 0.4, y + 0.02, y + 2.2, p, {vidrio: VIDOSC, marco: ALU, grosor: 0.05});
      ventana('frente', a + 0.4, b - 0.45, y + 0.02, y + 2.2, p, {vidrio: centro, marco: ALU, grosor: 0.05});
      ventana('frente', b - 0.45, b, y + 0.02, y + 2.2, p, {vidrio: VIDOSC, marco: ALU, grosor: 0.05});
      // louvre at the lower left corner
      for (let k = 0; k < 4; k++) {
        pano('frente', a + 0.05, a + 0.35, y + 0.1 + k * 0.12, y + 0.16 + k * 0.12, p - 0.07, 'metal', ALU);
      }
      baranda('frente', a, b, y, p - 0.13, {alto: 0.6, color: ALU, cada: 1.25});
    }

    // corner window wrapping onto the left side
    ventana('frente', XI, 4.45, y + 0.75, y + 2.15, 0.9, {vidrio: CORTINA, marco: ALU});
    ventana('izq', 0.92, 1.65, y + 0.75, y + 2.15, XI, {vidrio: VID, marco: ALU});

    // tile joints
    const js = [0.3, 2.4];
    for (let k = 0; k < 2; k++) {
      pano('frente', XI, 6.4, y + js[k], y + js[k] + 0.02, 0.885, 'liso', JUNTA);
      pano('frente', 13.35, XD, y + js[k], y + js[k] + 0.02, 0.285, 'liso', JUNTA);
    }
    pano('frente', 4.5, 6.4, y + 1.35, y + 1.37, 0.885, 'liso', JUNTA);
  }
  for (let k = 0; k < 3; k++) {
    pano('frente', 4.65 + k * 0.6, 4.67 + k * 0.6, B, TOP, 0.885, 'liso', JUNTA);
  }
  pano('frente', 15.5, 15.52, B, TOP, 0.285, 'liso', JUNTA);

  // small windows in the right dark strip (2nd and 4th upper floors)
  ventana('frente', 13.95, 15.15, B + H + 0.9, B + H + 2.0, 0.3, {vidrio: CORTINA, marco: ALU, ny: 3});
  ventana('frente', 13.75, 14.95, B + 3 * H + 0.9, B + 3 * H + 2.0, 0.3, {vidrio: VIDOSC, marco: ALU});

  // ---------- fascia over the ground floor ----------
  caja(XI, 6.4, 3.1, B, 0.7, 1.7, 'liso', NEGRO);
  caja(6.4, 9.9, 3.1, B, 0.35, 1.7, 'liso', NEGRO);
  caja(9.9, XD, 3.1, B, 0.05, 1.7, 'liso', NEGRO);
  const sof = (x0, x1, z0, z1) => cuad([x0, 3.09, z0], [x1, 3.09, z0], [x1, 3.09, z1], [x0, 3.09, z1], 'liso', SOFITO);
  sof(0, XI, 0.6, 1.7);
  sof(XI, 6.4, 0.7, 1.7);
  sof(6.4, 9.9, 0.35, 1.7);
  sof(9.9, XD, 0.05, 1.7);
  pano('frente', XI, 6.4, 3.62, 3.64, 0.685, 'liso', JUNTA);
  pano('frente', 6.4, 9.9, 3.62, 3.64, 0.335, 'liso', JUNTA);
  pano('frente', 9.9, XD, 3.62, 3.64, 0.035, 'liso', JUNTA);

  // ---------- single-storey garage wing on the left ----------
  caja(0, XI, 0, 4.2, 1.7, 16, 'liso', NEGRO);
  techo(0.2, XI, 1.7, 15.8, 4.22, 'concreto', 0x85837e);
  caja(0, XI, 3.1, 4.6, 0.6, 1.0, 'liso', NEGRO);
  caja(0, XI, 3.1, 4.2, 1.0, 1.7, 'liso', NEGRO);
  caja(0, 0.2, 4.2, 4.6, 1.0, 16, 'liso', NEGRO);
  caja(0.2, XI, 4.2, 4.6, 15.8, 16, 'liso', NEGRO);
  pano('frente', 0, XI, 3.85, 3.87, 0.585, 'liso', JUNTA);
  for (let k = 1; k < 5; k++) pano('frente', k * 0.6, k * 0.6 + 0.02, 3.1, 4.6, 0.585, 'liso', JUNTA);

  // ground-floor piers
  caja(0, 0.35, 0, 3.1, 0.75, 1.7, 'liso', NEGRO);
  caja(2.95, 3.4, 0, 3.1, 0.75, 1.7, 'liso', NEGRO);
  caja(2.95, 3.4, 0, 0.3, 0.1, 0.75, 'liso', NEGRO);
  caja(6.2, 6.7, 0, 3.1, 0.75, 1.7, 'liso', NEGRO);
  caja(14.3, XD, 0, 3.1, 0.6, 1.7, 'liso', NEGRO);

  // garage doors with horizontal slats
  const puertas = [[0.35, 2.95], [3.4, 6.2]];
  for (let d = 0; d < 2; d++) {
    const a = puertas[d][0], b = puertas[d][1];
    pano('frente', a, b, 0, 3.1, 1.66, 'liso', 0x24272b);
    caja(a, a + 0.09, 0, 3.1, 1.0, 1.15, 'metal', REJA);
    caja(b - 0.09, b, 0, 3.1, 1.0, 1.15, 'metal', REJA);
    caja(a, b, 0.02, 0.12, 1.0, 1.15, 'metal', REJA);
    caja(a, b, 2.12, 2.24, 1.0, 1.15, 'metal', REJA);
    caja(a, b, 3.0, 3.1, 1.0, 1.15, 'metal', REJA);
    for (let k = 0; k < 17; k++) {
      const y = 0.2 + k * 0.113;
      caja(a + 0.09, b - 0.09, y, y + 0.055, 1.05, 1.1, 'metal', REJA);
    }
    for (let k = 0; k < 6; k++) {
      const y = 2.31 + k * 0.115;
      caja(a + 0.09, b - 0.09, y, y + 0.055, 1.05, 1.1, 'metal', REJA);
    }
    const m = (a + b) / 2;
    caja(m - 0.32, m + 0.32, 1.3, 1.58, 1.02, 1.06, 'liso', 0xe8c61c);
    aviso('frente', m - 0.32, m + 0.32, 1.3, 1.58, 1.01, 'PUERTA AUTOMÁTICA', {fondo: 0xe8c61c, tinta: 0x15150f});
  }

  // ---------- recessed glazed lobby ----------
  ventana('frente', 6.7, 14.3, 0.05, 3.08, 1.7, {vidrio: 0x5d6c70, marco: ALU, nx: 5, ny: 3});
  caja(7.9, 10.1, 1.75, 3.0, 1.55, 1.7, 'liso', 0x1c1d21);
  aviso('frente', 7.95, 10.05, 2.5, 2.97, 1.535, 'Zebra 127', {fondo: 0x3a4146, tinta: 0xf2f2f2});
  aviso('frente', 7.95, 10.05, 2.13, 2.47, 1.535, 'A.C. 127 No 18B-14', {fondo: 0x1c1d21, tinta: 0xf2f2f2});
  aviso('frente', 7.95, 10.05, 1.78, 2.11, 1.535, 'CRA. 18B No 127-11/25', {fondo: 0x1c1d21, tinta: 0xf2f2f2});
  caja(8.2, 8.26, 0.8, 1.2, 1.55, 1.68, 'metal', ALU);

  // ---------- white picket fence on its low wall ----------
  caja(6.7, 6.9, 0, 0.35, -1.1, 1.7, 'concreto', 0xa9a69c);
  caja(6.9, XD, 0, 0.35, -1.1, -0.9, 'concreto', 0xa9a69c);
  caja(16.1, XD, 0, 0.35, -0.9, 0.6, 'concreto', 0xa9a69c);
  for (let k = 0; k < 47; k++) {
    const x = 6.78 + k * 0.204;
    caja(x, x + 0.08, 0.3, 1.9, -1.03, -0.97, 'metal', PICA);
  }
  for (let k = 0; k < 8; k++) {
    const z = -0.78 + k * 0.204;
    caja(6.77, 6.83, 0.3, 1.9, z, z + 0.08, 'metal', PICA);
    caja(16.17, 16.23, 0.3, 1.9, z - 0.1, z - 0.02, 'metal', PICA);
  }
  caja(6.78, 16.24, 0.65, 0.71, -0.97, -0.94, 'metal', PICA);
  caja(6.78, 16.24, 1.5, 1.56, -0.97, -0.94, 'metal', PICA);

  // ---------- long left side: white with staggered windows and dark panels ----------
  for (let j = 0; j < N; j++) {
    const y = B + H * j;
    ventana('izq', 2.5, 2.95, y + 0.6, y + 2.15, XI, {vidrio: VIDOSC, marco: ALU});
    for (let i = 0; i < 8; i++) {
      const z = 4.2 + i * 3.75;
      const alt = (i + j) % 2 === 0;
      const zw = alt ? z : z + 1.1;
      const zp = alt ? z + 1.9 : z;
      ventana('izq', zw, zw + 1.9, y + 0.35, y + 2.25, XI, {vidrio: j % 2 ? VID : CORTINA, marco: ALU, nx: 2});
      pano('izq', zp, zp + 1.1, y + 0.05, y + 2.55, XI - 0.02, 'liso', NEGRO);
    }
  }

  // ---------- right side: dark return, then white with windows ----------
  pano('der', 1.7, 5.0, 0, 17.5, XD + 0.02, 'liso', NEGRO);
  for (let j = 0; j < N; j++) {
    const y = B + H * j;
    for (let i = 0; i < 7; i++) {
      const z = 6.0 + i * 4.05;
      const alt = (i + j) % 2 === 0;
      const zw = alt ? z : z + 1.1;
      const zp = alt ? z + 1.9 : z;
      ventana('der', zw, zw + 1.9, y + 0.35, y + 2.25, XD, {vidrio: VID, marco: ALU, nx: 2});
      pano('der', zp, zp + 1.1, y + 0.05, y + 2.55, XD + 0.02, 'liso', NEGRO);
    }
  }
  pano('der', 5.0, ZB, 0, 3.9, XD + 0.02, 'liso', NEGRO);
  for (let i = 0; i < 5; i++) {
    ventana('der', 7 + i * 5.3, 9.4 + i * 5.3, 0.9, 2.7, XD + 0.02, {vidrio: VIDOSC, marco: ALU, nx: 3});
  }

  // ---------- back ----------
  pano('fondo', XI, XD, 0, 3.9, ZB + 0.02, 'liso', NEGRO);
  rejilla(XI + 0.4, XD - 0.4, B, B + H * N, 4, N, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.35, y0 + 2.25, ZB, {vidrio: (i + j) % 2 ? VID : CORTINA, marco: ALU, nx: 2});
  });
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 4 + i * 4.1, 6.8 + i * 4.1, 0.3, 2.7, ZB + 0.02, {vidrio: VIDOSC, marco: ALU, nx: 3});
  }

  // ---------- rooftop ----------
  caja(4.7, 11.3, 18.0, 20.0, 4.2, 12.5, 'liso', BLANCO);
  caja(4.3, 11.7, 20.0, 20.3, 3.7, 13.0, 'liso', 0xf0f0ee);
  techo(4.4, 11.6, 3.8, 12.9, 20.31, 'concreto', 0xa3a29d);
  ventana('izq', 6.0, 8.5, 18.7, 19.7, 4.7, {vidrio: VIDOSC, marco: ALU, nx: 2});
  caja(7.9, 8.1, 20.3, 21.0, 5.0, 5.2, 'metal', 0x6d7073);
  caja(8, 12, 18.0, 19.6, 24, 29, 'liso', BLANCO);
  techo(8, 12, 24, 29, 19.61, 'concreto', 0xa3a29d);
}
