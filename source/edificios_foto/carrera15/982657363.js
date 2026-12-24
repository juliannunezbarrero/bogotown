export const medidas = { ancho: 14.5, fondo: 16, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9c988e, CON2 = 0x8a867d, CLARO = 0xaaa69c, OSC = 0x2b2c2d;
  const VID = 0x35352f, MARCO = 0xc4c5c1, REJA = 0xc9cac6, VERDE = 0x4f7a5f, NEGRO = 0x1d1e20;
  const ZL = 0.6, ZR = 1.8; // glazing planes: left bay (forward), right bay (recessed)

  // ---------- main volumes ----------
  caja(0.1, 6.5, 0, 6.6, ZL, 5.3, 'concreto', CON);
  caja(3.9, 6.5, 0, 6.6, 5.3, 16, 'concreto', CON);
  caja(6.5, 14.5, 0, 6.4, ZR, 16, 'concreto', CON);
  techo(0.1, 6.5, ZL, 5.3, 6.62, 'concreto', 0x77756f);
  techo(3.9, 6.5, 5.3, 16, 6.62, 'concreto', 0x77756f);
  techo(6.5, 14.5, ZR, 16, 6.42, 'concreto', 0x77756f);

  // perimeter parapets
  caja(0.1, 0.3, 6.6, 7.0, 1.8, 5.3, 'concreto', CON);
  caja(0.3, 4.1, 6.6, 7.0, 5.1, 5.3, 'concreto', CON);
  caja(3.9, 4.1, 6.6, 7.0, 5.3, 16, 'concreto', CON);
  caja(4.1, 14.3, 6.4, 7.0, 15.8, 16, 'concreto', CON);
  caja(14.3, 14.5, 6.4, 7.0, 3.2, 16, 'concreto', CON);

  // ---------- left bay: end wall, roof slab, green beam ----------
  caja(0.1, 0.7, 0, 6.35, 0.15, ZL, 'concreto', CLARO);
  caja(0.1, 8.8, 6.35, 7.1, 0.25, 2.0, 'concreto', CON);
  caja(0.1, 8.8, 7.02, 7.12, 0.21, 2.0, 'concreto', CON2);
  caja(0.7, 7.3, 5.95, 6.35, 0.38, 0.85, 'metal', VERDE);

  // ---------- right bay: fascia with curved notch ----------
  const F0 = 1.25, F1 = 1.95;
  caja(6.5, 13.4, 5.7, 6.5, F0, F1, 'concreto', CON);
  caja(6.5, 10.9, 6.5, 7.4, F0, F1, 'concreto', CON);
  caja(12.3, 13.4, 6.5, 7.4, F0, F1, 'concreto', CON);
  const n = 8;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const h = 0.9 * (1 - Math.sqrt(1 - (1 - t) * (1 - t)));
    const w = 0.5 / n;
    if (h > 0.01) {
      caja(10.9 + i * w, 10.9 + (i + 1) * w, 6.5, 6.5 + h, F0, F1, 'concreto', CON);
      caja(12.3 - (i + 1) * w, 12.3 - i * w, 6.5, 6.5 + h, F0, F1, 'concreto', CON);
    }
  }

  // large right-hand concrete fin
  caja(13.4, 14.5, 0, 7.8, 0.45, 3.2, 'concreto', CLARO);
  for (const y of [1.6, 3.2, 4.8, 6.4]) pano('frente', 13.4, 14.5, y, y + 0.03, 0.44, 'concreto', CON2);

  // ---------- glazing helpers ----------
  function reja(a0, a1, y0, y1, p) {
    for (const y of [y0 + 0.08, (y0 + y1) / 2, y1 - 0.12]) caja(a0, a1, y, y + 0.05, p - 0.13, p, 'metal', REJA);
    const k = Math.round((a1 - a0) / 0.2);
    for (let i = 0; i <= k; i++) {
      const x = a0 + 0.015 + (a1 - a0 - 0.03) * i / k;
      caja(x - 0.015, x + 0.015, y0, y1, p - 0.15, p - 0.11, 'metal', REJA);
    }
  }

  // ---------- left bay facade ----------
  const wl = 5.8 / 4;
  for (let i = 0; i < 4; i++) {
    const a = 0.7 + i * wl;
    ventana('frente', a, a + wl, 4.5, 5.95, ZL, {vidrio: VID, marco: MARCO, grosor: 0.045});
    ventana('frente', a, a + wl, 1.5, 3.8, ZL, {vidrio: 0x454a4a, marco: MARCO, grosor: 0.045});
  }
  reja(0.7, 6.5, 1.5, 3.8, ZL);
  // glazed return towards the recessed entrance
  ventana('der', ZL, ZR, 4.5, 5.9, 6.5, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('der', ZL, ZR, 1.4, 3.8, 6.5, {vidrio: 0x454a4a, marco: MARCO, grosor: 0.05});

  // main sign
  const zs = 0.36;
  caja(0.5, 6.5, 3.8, 4.5, zs, ZL, 'liso', 0xe9e9e5);
  aviso('frente', 2.35, 3.95, 4.03, 4.47, zs - 0.02, 'Notaría Tercera', {fondo: 0xe9e9e5, tinta: 0x1c1c1c});
  aviso('frente', 3.0, 4.6, 3.83, 4.0, zs - 0.02, 'https://notaria3.co', {fondo: 0xe9e9e5, tinta: 0x333333});
  function franja(x, w, y0, y1, z, c) {
    const d = (y1 - y0) * 0.75;
    cuad([x, y0, z], [x + w, y0, z], [x + w + d, y1, z], [x + d, y1, z], 'liso', c);
  }
  franja(0.85, 0.3, 3.8, 4.5, zs - 0.015, 0xc79a3c);
  franja(1.2, 0.32, 3.8, 4.5, zs - 0.015, NEGRO);
  franja(4.45, 0.16, 3.8, 4.5, zs - 0.015, 0xc79a3c);
  franja(4.7, 0.5, 3.8, 4.5, zs - 0.015, NEGRO);
  franja(5.27, 0.1, 3.8, 4.5, zs - 0.015, 0x8a8a86);
  // logo brackets
  pano('frente', 2.22, 2.29, 3.95, 4.4, zs - 0.015, 'liso', 0xc79a3c);
  pano('frente', 2.22, 2.6, 3.92, 3.98, zs - 0.015, 'liso', 0xc79a3c);
  pano('frente', 3.98, 4.05, 4.12, 4.47, zs - 0.015, 'liso', NEGRO);

  // lower level: garage door and Registro Civil sign
  caja(0.1, 3.0, 1.0, 1.5, 0.1, ZL, 'liso', 0xdedfdc);
  aviso('frente', 0.3, 1.5, 1.06, 1.44, 0.08, 'Registro Civil', {fondo: 0xdedfdc, tinta: 0x222222});
  franja(1.65, 0.16, 1.0, 1.5, 0.085, 0xc79a3c);
  franja(1.9, 0.35, 1.0, 1.5, 0.085, NEGRO);
  pano('frente', 0.7, 3.0, 0, 1.0, ZL - 0.02, 'metal', NEGRO);
  for (let i = 0; i < 6; i++) caja(0.7, 3.0, 0.08 + i * 0.16, 0.12 + i * 0.16, ZL - 0.06, ZL, 'metal', 0x37393b);
  for (let i = 0; i < 5; i++) caja(0.7 + i * 0.56, 0.75 + i * 0.56, 0, 1.0, ZL - 0.07, ZL, 'metal', 0x37393b);
  caja(3.0, 3.2, 0, 1.5, 0.15, ZL, 'concreto', CON);

  // ---------- right bay facade ----------
  const wr = 6.9 / 5;
  for (let i = 0; i < 5; i++) {
    const a = 6.5 + i * wr;
    ventana('frente', a, a + wr, 3.7, 5.7, ZR, {vidrio: VID, marco: MARCO, grosor: 0.045});
    if (i > 0) ventana('frente', a, a + wr, 1.3, 3.7, ZR, {vidrio: 0x4c5352, marco: MARCO, grosor: 0.045});
  }
  ventana('frente', 6.6, 7.85, 1.3, 3.6, ZR, {vidrio: 0x1f2322, marco: 0x55575a, grosor: 0.07, nx: 2});
  caja(6.5, 13.4, 3.66, 3.76, ZR - 0.14, ZR, 'metal', MARCO);
  reja(7.9, 13.4, 1.3, 3.66, ZR);
  // notices fixed to the grille
  caja(10.75, 11.85, 2.7, 3.1, ZR - 0.18, ZR, 'liso', 0xeeeeea);
  pano('frente', 11.2, 11.4, 2.82, 2.98, ZR - 0.19, 'liso', 0xc4322d);
  caja(12.3, 13.25, 1.75, 3.2, ZR - 0.18, ZR, 'liso', 0xe3e4dc);
  pano('frente', 12.68, 12.88, 2.75, 2.95, ZR - 0.19, 'liso', 0xc4322d);
  // round yellow stickers, simplified
  pano('frente', 1.0, 1.22, 3.4, 3.62, ZL - 0.16, 'liso', 0xe2c02c);
  pano('frente', 5.2, 5.42, 3.4, 3.62, ZL - 0.16, 'liso', 0xe2c02c);
  pano('frente', 8.0, 8.22, 3.3, 3.52, ZR - 0.16, 'liso', 0xe2c02c);
  pano('frente', 12.6, 12.82, 3.35, 3.57, ZR - 0.16, 'liso', 0xe2c02c);

  // ---------- access landing and ramp ----------
  caja(6.5, 9.2, 0, 1.3, 0.4, ZR, 'concreto', CON2);
  caja(4.5, 9.2, 1.14, 1.3, -1.2, ZL, 'metal', OSC);
  for (const x of [4.55, 6.1, 7.6, 9.05]) caja(x, x + 0.1, 0, 1.14, -1.15, -1.05, 'metal', OSC);
  baranda('frente', 4.5, 9.2, 1.3, -1.15, {alto: 0.95, color: OSC, cada: 0.6});
  baranda('izq', -1.15, 0.55, 1.3, 4.55, {alto: 0.95, color: OSC, cada: 0.6});

  const X0 = 9.2, X1 = 13.35, Y0 = 1.3, Y1 = 0.12;
  const yr = x => Y0 + (Y1 - Y0) * (x - X0) / (X1 - X0);
  cuad([X0, Y0, -1.2], [X1, Y1, -1.2], [X1, Y1, 0.1], [X0, Y0, 0.1], 'metal', 0x3b3d3f);
  for (const z of [-1.2, 0.1]) {
    cuad([X0, Y0 - 0.16, z], [X1, 0, z], [X1, Y1, z], [X0, Y0, z], 'metal', OSC);
    for (const h of [0.35, 0.62, 0.9])
      cuad([X0, Y0 + h, z], [X1, Y1 + h, z], [X1, Y1 + h + 0.05, z], [X0, Y0 + h + 0.05, z], 'metal', OSC);
    for (let i = 0; i <= 6; i++) {
      const x = X0 + (X1 - X0 - 0.05) * i / 6;
      const za = z < 0 ? z : z - 0.05;
      caja(x, x + 0.05, 0, yr(x) + 0.93, za, za + 0.05, 'metal', OSC);
    }
  }

  // planter below the right-hand windows
  caja(9.2, 13.4, 0, 0.9, 0.6, ZR, 'concreto', CON2);
  caja(9.3, 13.35, 0.9, 1.25, 0.7, 1.6, 'liso', 0x8f9436);

  // ---------- roof equipment ----------
  caja(3.6, 4.6, 6.6, 7.3, 2.6, 3.6, 'metal', 0x3a3b3c);
  caja(4.8, 5.8, 6.6, 7.3, 2.6, 3.6, 'metal', 0x3a3b3c);
  caja(8.6, 10.6, 6.4, 6.8, 7.5, 10.5, 'concreto', CON2);
  techo(8.75, 10.45, 7.65, 10.35, 6.82, 'vidrio', 0x6d7f86);

  // ---------- back facade (inferred) ----------
  rejilla(4.4, 14.0, 1.5, 6.0, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16, {vidrio: 0x4a5355, marco: 0x8d8f8e, saliente: 0, nx: 2});
  }, {margenX: 0.45, margenY: 0.45});

  // side party walls: concrete floor band
  pano('der', 3.2, 16, 3.6, 3.75, 14.5, 'concreto', CON2);
  pano('izq', 5.3, 16, 3.6, 3.75, 3.89, 'concreto', CON2);
}
