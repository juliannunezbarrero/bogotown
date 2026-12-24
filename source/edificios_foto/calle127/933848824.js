export const medidas = { ancho: 52.7, fondo: 23.1, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e7e1, BL2 = 0xd9d7d0, TEJA = [0xb0714c, 0xa5633f, 0xbb7d57, 0x99593a];
  const LAD = 0x8a4a38, NEG = 0x1e1f22, VID = 0x39444b, MAD = 0x4a3328, TURQ = 0x7cc4b8;
  const VERDE = 0x2f7d4f, REJA = 0xe4e3de, PISO = 0xa9573f, GRIS = 0xb9b7b0;

  // Clay-tile gable roof, ridge parallel to the street
  function tejado(x0, x1, zf, zr, zb, ye, yr) {
    const n = Math.max(2, Math.round((x1 - x0) / 0.36)), d = (x1 - x0) / n, h = 0.1;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, m = a + d / 2, b = a + d;
      const c = TEJA[(i * 7 + (i % 3)) % 4], c2 = 0x874c33;
      cuad([a, ye, zf], [m, ye + h, zf], [m, yr + h, zr], [a, yr, zr], 'liso', c);
      cuad([m, ye + h, zf], [b, ye, zf], [b, yr, zr], [m, yr + h, zr], 'liso', c2);
      cuad([a, ye, zb], [m, ye + h, zb], [m, yr + h, zr], [a, yr, zr], 'liso', c);
      cuad([m, ye + h, zb], [b, ye, zb], [b, yr, zr], [m, yr + h, zr], 'liso', c2);
    }
    cuad([x0, ye - 0.08, zf], [x1, ye - 0.08, zf], [x1, yr - 0.08, zr], [x0, yr - 0.08, zr], 'liso', BL2);
    cuad([x0, ye - 0.08, zb], [x1, ye - 0.08, zb], [x1, yr - 0.08, zr], [x0, yr - 0.08, zr], 'liso', BL2);
    caja(x0, x1, ye - 0.2, ye + 0.01, zf, zf + 0.1, 'liso', BL);
    caja(x0, x1, ye - 0.2, ye + 0.01, zb - 0.1, zb, 'liso', BL);
    caja(x0, x1, yr - 0.05, yr + 0.14, zr - 0.12, zr + 0.12, 'liso', 0x9a5a3c);
    for (const x of [x0, x1]) {
      cuad([x, ye - 0.22, zf], [x, ye + 0.06, zf], [x, yr + 0.06, zr], [x, yr - 0.22, zr], 'liso', BL);
      cuad([x, ye - 0.22, zb], [x, ye + 0.06, zb], [x, yr + 0.06, zr], [x, yr - 0.22, zr], 'liso', BL);
    }
  }
  // Gable wall in plane x
  function hastial(x, w0, w1, zf, zr, zb, ye, yr) {
    const h0 = ye + (yr - ye) * (w0 - zf) / (zr - zf), h1 = ye + (yr - ye) * (zb - w1) / (zb - zr);
    cuad([x, 4.6, w0], [x, h0 - 0.02, w0], [x, yr - 0.02, zr], [x, 4.6, zr], 'liso', BL);
    cuad([x, 4.6, w1], [x, h1 - 0.02, w1], [x, yr - 0.02, zr], [x, 4.6, zr], 'liso', BL);
  }
  function chimenea(x, z) {
    caja(x - 0.32, x + 0.32, 7.2, 8.6, z - 0.32, z + 0.32, 'liso', 0xcdbfa8);
    caja(x - 0.45, x + 0.45, 8.6, 8.72, z - 0.45, z + 0.45, 'liso', 0xa5633f);
    caja(x - 0.25, x + 0.25, 8.72, 8.95, z - 0.25, z + 0.25, 'liso', 0xb98a6a);
  }
  function porton(a0, a1, n) {
    const d = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(Math.max(a0 + i * d, a0 + 0.06), a1 - 0.06);
      caja(x - 0.06, x + 0.06, 0, 2.7, 0.02, 0.14, 'metal', REJA);
    }
    caja(a0, a1, 0.05, 0.2, 0.04, 0.12, 'metal', REJA);
    caja(a0, a1, 1.3, 1.38, 0.05, 0.11, 'metal', REJA);
    caja(a0, a1, 2.55, 2.7, 0.04, 0.12, 'metal', REJA);
    baranda('frente', a0, a1, 0.1, 0.08, { alto: 2.5, color: REJA, cada: 0.2 });
  }

  const F = 3.5, B = 15;

  // ===== LEFT WING (set back) =====
  caja(0.7, 3.4, 0, 2.7, 8, 17, 'ladrillo', LAD);
  caja(0.5, 3.4, 2.7, 5.15, 7.8, 17, 'liso', BL);
  caja(3.4, 6, 0, 5.15, 15, 17, 'liso', BL);
  tejado(0.2, 3.65, 7.35, 12.4, 17.4, 5.0, 7.35);
  hastial(0.49, 7.8, 17, 7.35, 12.4, 17.4, 5.0, 7.35);
  tejado(3.65, 6.1, 14.6, 16, 17.4, 5.0, 5.65);
  ventana('frente', 0.75, 3.2, 3.2, 4.8, 7.8, { vidrio: VID, marco: MAD, nx: 3, ny: 1 });
  aviso('frente', 0.85, 2.75, 3.95, 4.7, 7.7, 'ALCAYA', { fondo: 0x2a2628, tinta: 0xe0503a });
  aviso('frente', 0.85, 2.75, 3.3, 3.95, 7.7, 'Compramos tu vehículo', { fondo: 0x2a2628, tinta: 0xf0e8e0 });
  inclinado(0.9, 3.4, 2.45, 7.2, 2.85, 7.8, 'liso', TEJA[1]);
  caja(0.9, 3.4, 2.36, 2.45, 7.2, 7.8, 'liso', 0x874c33);
  ventana('frente', 1.1, 3.1, 0.7, 2.2, 8, { vidrio: 0x22282c, marco: NEG, nx: 5, ny: 2 });
  // side volume on the side street
  caja(0.25, 0.7, 0, 5.3, 12.8, 15.2, 'liso', BL);
  ventana('izq', 9, 11, 0.8, 2.1, 0.7, { vidrio: VID, marco: MAD, nx: 3 });
  ventana('izq', 15.6, 16.6, 3.3, 4.6, 0.5, { vidrio: VID, marco: MAD, nx: 2 });

  // ===== HOUSE A: ALCAYA + CRE =====
  caja(3.4, 9.2, 0, 5.35, F, B, 'liso', BL);
  caja(9.2, 15, 0, 5.35, 5, B, 'liso', BL);
  caja(9.2, 15, 2.6, 2.9, F, 5, 'liso', BL);
  caja(9.2, 15, 5.0, 5.35, F, F + 0.25, 'liso', BL);
  caja(14.7, 15, 0, 5.0, F, F + 0.3, 'liso', TURQ);
  caja(9.2, 9.45, 2.9, 5.0, F, 5, 'liso', BL);
  tejado(3.15, 15.25, 3, 9, 15.4, 5.2, 8);
  hastial(3.39, F, B, 3, 9, 15.4, 5.2, 8);
  hastial(15.01, F, B, 3, 9, 15.4, 5.2, 8);
  chimenea(12, 9.2);
  // Alcaya, upper floor
  ventana('frente', 4.7, 8.6, 3.75, 5.0, F, { vidrio: VID, marco: MAD, nx: 4 });
  aviso('frente', 5.3, 8.0, 4.4, 4.92, 3.4, 'PAGO INMEDIATO', { fondo: 0x3a2526, tinta: 0xf0d8d0 });
  aviso('frente', 5.3, 8.0, 3.85, 4.4, 3.4, 'PAGO 24 HORAS', { fondo: 0x3a2526, tinta: 0xe0503a });
  caja(3.6, 9.2, 2.4, 3.6, 3.36, F, 'liso', 0xe2703a);
  aviso('frente', 5.0, 9.1, 2.5, 3.5, 3.34, 'ALCAYA', { fondo: 0xe2703a, tinta: 0x3a2420 });
  for (let k = 0; k < 2; k++) {
    const y = 2.6 + k * 0.38;
    cuad([3.9, y, 3.33], [4.4, y + 0.38, 3.33], [4.4, y + 0.6, 3.33], [3.9, y + 0.2, 3.33], 'liso', 0x3a2420);
    cuad([4.9, y, 3.33], [4.4, y + 0.38, 3.33], [4.4, y + 0.6, 3.33], [4.9, y + 0.2, 3.33], 'liso', 0x3a2420);
  }
  // Alcaya, ground floor
  caja(3.4, 3.95, 0, 2.4, 3.35, F, 'ladrillo', LAD);
  caja(8.7, 9.2, 0, 2.4, 3.35, F, 'ladrillo', LAD);
  ventana('frente', 4.1, 8.55, 0.05, 2.3, F, { vidrio: 0x23292d, marco: BL2, nx: 5, ny: 2 });
  ventana('izq', 4.3, 5.5, 0.05, 2.3, 3.4, { vidrio: 0x4b555a, marco: REJA, nx: 3, ny: 4 });
  caja(3.32, 3.4, 0, 2.3, 5.8, 7.8, 'ladrillo', LAD);
  // CRE balcony
  caja(9.2, 14.7, 2.9, 3.75, F, F + 0.12, 'liso', BL);
  aviso('frente', 9.3, 11.3, 2.85, 3.75, 3.42, 'CRE', { fondo: 0xdfe3d4, tinta: 0x26352b });
  aviso('frente', 11.3, 14.6, 2.85, 3.75, 3.42, 'RESONANCIA MAGNÉTICA VETERINARIA', { fondo: 0x4b7f4e, tinta: 0xf2f2e8 });
  ventana('frente', 10, 13, 3.0, 4.9, 5, { vidrio: 0x3b4d48, marco: NEG, nx: 3 });
  ventana('frente', 13.3, 14.5, 2.95, 4.9, 5, { vidrio: VID, marco: MAD });
  // CRE ground floor, turquoise
  caja(9.2, 15, 0, 2.6, 4.7, 5, 'liso', TURQ);
  ventana('frente', 9.5, 10.6, 0.3, 2.3, 4.7, { vidrio: VID, marco: TURQ, nx: 3, ny: 4 });
  ventana('frente', 10.9, 13.2, 0.6, 2.3, 4.7, { vidrio: 0x5b6d70, marco: BL, nx: 3, ny: 2 });
  ventana('frente', 13.5, 14.6, 0.05, 2.3, 4.7, { vidrio: VID, marco: BL, nx: 2, ny: 4 });
  aviso('frente', 13.6, 14.65, 2.2, 2.58, 3.45, 'AV. CALLE 127 70D 80', { fondo: 0x24408a, tinta: 0xffffff });
  caja(13.6, 14.7, 2.2, 2.6, 3.47, 3.6, 'liso', 0x24408a);

  // ===== LINK 1 =====
  caja(15, 19.6, 0, 5.05, 5.5, 14.5, 'liso', BL);
  tejado(15.05, 19.55, 5, 9.6, 14.9, 4.9, 7);
  ventana('frente', 15.5, 17.2, 3.1, 4.7, 5.5, { vidrio: 0xe4e8e0, marco: NEG });
  aviso('frente', 15.6, 17.1, 3.55, 4.6, 5.4, 'CRE', { fondo: 0xeef0ea, tinta: 0x2f7d4f });
  aviso('frente', 15.6, 17.1, 3.18, 3.55, 5.4, 'Teléfonos: (1) 629 23 64', { fondo: 0x2f7d4f, tinta: 0xffffff });
  ventana('frente', 17.6, 19.3, 3.2, 4.65, 5.5, { vidrio: VID, marco: NEG, nx: 3 });
  ventana('frente', 15.4, 17.0, 0.05, 2.3, 5.5, { vidrio: VID, marco: BL2, nx: 4, ny: 3 });
  ventana('frente', 17.4, 19.2, 0.9, 2.3, 5.5, { vidrio: VID, marco: BL2, nx: 2 });

  // front yard and white gates
  caja(3.4, 16.7, 0, 0.05, 0.1, 5.5, 'liso', PISO);
  porton(7, 16.7, 3);

  // ===== HOUSE B: AUTOS BOGOTA + RICLA =====
  caja(19.6, 31, 0, 2.7, 7, B, 'liso', 0x6d6c69);
  caja(19.6, 19.85, 0, 2.7, F, 7, 'liso', BL);
  caja(30.75, 31, 0, 2.7, F, 7, 'liso', BL);
  caja(25.3, 25.6, 0, 2.7, F, F + 0.3, 'liso', BL2);
  caja(19.6, 31, 2.7, 2.95, F, B, 'liso', BL);
  caja(19.6, 25.5, 2.95, 5.35, 5, B, 'liso', BL);
  caja(25.5, 31, 2.95, 5.35, F, B, 'liso', BL);
  caja(19.6, 19.85, 2.95, 5.35, F, 5, 'liso', BL);
  tejado(19.35, 31.25, 3, 9, 15.4, 5.2, 8);
  hastial(19.59, F, B, 3, 9, 15.4, 5.2, 8);
  hastial(31.01, F, B, 3, 9, 15.4, 5.2, 8);
  chimenea(23.2, 9.2);
  pano('frente', 19.9, 30.7, 0.05, 2.65, 6.98, 'liso', 0x3a3a3b);
  ventana('frente', 20.6, 24.4, 0.1, 2.4, 6.96, { vidrio: 0x2a3034, marco: GRIS, nx: 4 });
  ventana('frente', 20.0, 25.2, 3.0, 4.95, 5, { vidrio: VID, marco: NEG, nx: 4 });
  baranda('frente', 19.8, 25.5, 2.95, F + 0.05, { alto: 1.0, color: GRIS, vidrio: 0xa9b8ba });
  caja(22.4, 22.55, 2.95, 5.2, F + 0.1, F + 0.25, 'liso', NEG);
  // black sign
  caja(19.7, 25.5, 4.85, 6.45, 2.85, 3.1, 'liso', NEG);
  caja(19.9, 25.3, 5.2, 6.2, 3.1, 4.4, 'liso', NEG);
  aviso('frente', 21.9, 25.4, 5.6, 6.3, 2.83, 'AUTOS BOGOTÁ', { fondo: NEG, tinta: 0xf2f2f2 });
  aviso('frente', 21.9, 25.4, 5.05, 5.55, 2.83, 'www.autosbogota.com.co', { fondo: NEG, tinta: 0xe0e0e0 });
  for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) {
    const R = 0.85 - r * 0.32, q = R - 0.12, a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8, cx = 20.85, cy = 5.25;
    cuad([cx + R * Math.cos(a), cy + R * Math.sin(a), 2.82], [cx + R * Math.cos(b), cy + R * Math.sin(b), 2.82],
      [cx + q * Math.cos(b), cy + q * Math.sin(b), 2.82], [cx + q * Math.cos(a), cy + q * Math.sin(a), 2.82], 'liso', 0x9fc0b8);
  }
  // Ricla: white projecting frontage
  caja(25.5, 31.2, 2.9, 6.35, 2.75, 5.2, 'liso', 0xe6e7e8);
  cuad([27.7, 3.0, 2.72], [30.1, 3.0, 2.72], [30.7, 4.9, 2.72], [27.1, 4.9, 2.72], 'vidrio', 0x46555c);
  for (let i = 1; i < 4; i++) caja(27.6 + i * 0.63, 27.65 + i * 0.63, 3.0, 4.9, 2.69, 2.75, 'metal', BL2);
  for (let i = 1; i < 3; i++) caja(27.6, 30.2, 3.0 + i * 0.62, 3.05 + i * 0.62, 2.69, 2.75, 'metal', BL2);
  cuad([27.0, 4.85, 2.7], [31.1, 4.85, 2.7], [31.1, 6.25, 2.7], [27.4, 6.25, 2.7], 'liso', NEG);
  cuad([28.0, 5.25, 2.68], [30.2, 5.25, 2.68], [30.2, 5.95, 2.68], [28.0, 5.95, 2.68], 'liso', 0xd8c832);
  cuad([28.2, 5.95, 2.68], [30.0, 5.95, 2.68], [29.6, 6.15, 2.68], [28.6, 6.15, 2.68], 'liso', 0x2459a8);
  aviso('frente', 28.06, 30.14, 5.31, 5.9, 2.66, 'RICLA', { fondo: 0x2459a8, tinta: 0xf4e04a });
  // autosbogota.com.co canopy
  caja(16.7, 26.3, 2.7, 3.4, 0, 0.25, 'liso', BL2);
  aviso('frente', 17.7, 22.6, 2.76, 3.34, -0.02, 'autosbogota.com.co', { fondo: 0xdcdad4, tinta: 0x2f6db5 });
  aviso('frente', 16.85, 17.6, 2.76, 3.34, -0.02, 'AB', { fondo: NEG, tinta: 0xd0d8d8 });
  caja(16.7, 26.3, 2.72, 2.86, 0.25, 5.5, 'metal', 0xc4c4c0);
  caja(16.7, 16.95, 0, 2.7, 0, 0.25, 'liso', REJA);
  caja(26.05, 26.3, 0, 2.7, 0, 0.25, 'liso', REJA);
  caja(16.72, 16.8, 0, 2.7, 0.25, 5.5, 'metal', REJA);
  for (let i = 0; i < 12; i++) caja(26.15, 26.23, 0, 2.7, 0.3 + i * 0.27, 0.48 + i * 0.27, 'metal', REJA);
  caja(16.95, 26.05, 0, 0.04, 0.1, 7, 'concreto', 0x6b6b6a);
  // dark carport
  caja(26.3, 33.3, 2.7, 2.92, 0, 3.6, 'metal', 0x2a2b2e);
  caja(29.8, 33.3, 2.92, 2.98, 0.6, 3.6, 'metal', 0x2f69b0);
  caja(26.32, 26.5, 0, 2.7, 0.02, 0.2, 'metal', NEG);
  caja(33.1, 33.3, 0, 2.7, 0.02, 0.2, 'metal', NEG);
  baranda('frente', 31.2, 33.1, 0.05, 0.1, { alto: 2.6, color: NEG, cada: 0.15 });
  caja(26.3, 33.3, 0, 0.05, 0.05, 6.98, 'liso', 0x9a4034);

  // ===== LINK 2 =====
  caja(31, 33, 0, 5.05, 7, 14.5, 'liso', BL);
  tejado(31.05, 32.95, 6.5, 10, 14.9, 4.9, 6.6);
  ventana('frente', 31.5, 32.6, 3.1, 4.7, 7, { vidrio: VID, marco: MAD, nx: 2 });
  ventana('frente', 31.4, 32.6, 0.05, 2.3, 7, { vidrio: 0x23292d, marco: NEG, nx: 2 });

  // ===== HOUSE C: AMANECER MEDICO =====
  caja(33, 44.4, 0, 5.35, F, B, 'liso', BL);
  tejado(32.75, 44.65, 3, 9, 15.4, 5.2, 8);
  hastial(32.99, F, B, 3, 9, 15.4, 5.2, 8);
  hastial(44.41, F, B, 3, 9, 15.4, 5.2, 8);
  chimenea(41, 9.2);
  ventana('frente', 33.4, 37.3, 3.65, 5.05, F, { vidrio: VID, marco: MAD, nx: 4 });
  caja(33.3, 37.4, 2.95, 3.65, 3.3, F, 'liso', 0x6b4434);
  caja(33.3, 37.4, 3.27, 3.33, 3.27, 3.3, 'liso', MAD);
  caja(37.45, 37.9, 0, 5.2, 3.2, F, 'liso', BL);
  ventana('frente', 38.1, 41.4, 3.1, 5.05, F, { vidrio: 0x4d5f66, marco: GRIS, nx: 3 });
  aviso('frente', 40.6, 41.35, 4.2, 5.0, 3.4, 'Tel. 61', { fondo: 0xdfe6de, tinta: VERDE });
  ventana('frente', 42.1, 44.2, 3.7, 4.95, F, { vidrio: VID, marco: NEG, nx: 3 });
  caja(37.5, 44.7, 5.05, 6.1, 2.75, 3.15, 'liso', 0xe8eae8);
  aviso('frente', 38.4, 40.0, 5.12, 6.03, 2.73, 'AMANECER MEDICO', { fondo: 0xe8eae8, tinta: 0x3c8a5c });
  aviso('frente', 42.4, 44.65, 5.12, 6.03, 2.73, 'Hechos Para Tu Bienestar', { fondo: 0xe8eae8, tinta: 0x27305e });
  const disco = (cx, cy, r, z, col) => {
    for (let i = 0; i < 4; i++) {
      const p = k => [cx + r * Math.cos(k * Math.PI / 4), cy + r * Math.sin(k * Math.PI / 4), z];
      cuad([cx, cy, z], p(i * 2), p(i * 2 + 1), p(i * 2 + 2), 'liso', col);
    }
  };
  disco(37.98, 5.57, 0.36, 2.72, 0x7d8f8a);
  disco(40.45, 5.57, 0.36, 2.72, 0x7f9c86);
  disco(41.25, 5.57, 0.36, 2.72, 0xc9a944);
  disco(42.03, 5.57, 0.36, 2.72, 0x5f9fc0);
  // ground floor shopfront
  ventana('frente', 33.4, 37.3, 0.1, 2.5, F, { vidrio: 0x2c3438, marco: GRIS, nx: 4 });
  caja(37.9, 38.2, 0, 2.7, 3.3, F, 'liso', VERDE);
  ventana('frente', 38.2, 41.4, 0.05, 2.7, F, { vidrio: 0x34474a, marco: GRIS, nx: 3 });
  caja(41.4, 41.9, 0, 2.7, 3.25, F, 'liso', VERDE);
  ventana('frente', 42.6, 44.2, 0.3, 2.6, F, { vidrio: 0x34474a, marco: BL2, nx: 2 });
  // side gate canopy
  caja(33.3, 38.7, 2.7, 2.85, 0, F, 'metal', 0xc6c6c2);
  porton(33.3, 38.7, 2);
  caja(33.3, 43.2, 0, 0.05, 0.05, F, 'liso', PISO);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++)
    if ((i * 3 + j * 5) % 4 < 2) techo(38.8 + i * 0.48, 39.28 + i * 0.48, 0.2 + j * 0.52, 0.72 + j * 0.52, 0.06, 'liso', (i + j) % 2 ? 0xd9b9a0 : 0xb8452f);

  // ===== LINK 3 + DELICIOUS PLACE =====
  caja(44.4, 47.2, 0, 5.05, 5, 14.5, 'liso', BL);
  tejado(44.45, 47.15, 4.5, 9.4, 14.9, 4.9, 7);
  ventana('frente', 44.7, 46.9, 3.6, 4.75, 5, { vidrio: 0xc9d0d0, marco: BL2, nx: 3 });
  aviso('frente', 45.0, 46.85, 4.2, 4.7, 4.9, 'SE ARRIENDA', { fondo: 0xeeeeea, tinta: 0x24262a });
  aviso('frente', 45.0, 46.85, 3.7, 4.2, 4.9, 'O SE VENDE ESTE PREDIO', { fondo: 0xeeeeea, tinta: 0x24262a });
  caja(43.2, 47, 2.7, 2.95, 0, 5, 'liso', BL2);
  caja(43.2, 43.65, 0, 2.7, 0, 0.35, 'liso', BL);
  caja(46.8, 47, 0, 2.7, 0, 0.35, 'liso', BL);
  caja(43.2, 43.35, 0, 2.7, 0.35, F, 'liso', BL);
  caja(43.6, 47, 2.85, 3.8, -0.1, 0.1, 'liso', 0x4c2a55);
  aviso('frente', 43.65, 46.95, 3.2, 3.76, -0.12, 'DElicious Place', { fondo: 0x4c2a55, tinta: 0xf0dfe8 });
  aviso('frente', 43.65, 46.95, 2.9, 3.2, -0.12, 'PALETAS ARTESANALES - POSTRES TRADICIONALES', { fondo: 0x4c2a55, tinta: 0xe3b84c });
  ventana('frente', 44.6, 47.0, 0.05, 2.6, 5, { vidrio: 0x2c2522, marco: MAD, nx: 3 });
  for (let i = 0; i < 9; i++) caja(43.75, 43.8, 0, 2.7, 0.4 + i * 0.3, 0.5 + i * 0.3, 'metal', REJA);
  caja(43.2, 47, 0, 0.05, 0.05, 5, 'liso', 0x8f4c38);

  // ===== HOUSE D =====
  caja(47.2, 52.55, 0, 5.35, F, B, 'liso', BL);
  tejado(47.0, 52.68, 3, 9, 15.4, 5.2, 8);
  hastial(47.19, F, B, 3, 9, 15.4, 5.2, 8);
  hastial(52.56, F, B, 3, 9, 15.4, 5.2, 8);
  caja(47.3, 47.5, 2.95, 5.1, 3.44, F, 'liso', 0x8fb79a);
  caja(52.2, 52.4, 2.95, 5.1, 3.44, F, 'liso', 0x8fb79a);
  ventana('frente', 48.7, 51.4, 3.5, 5.0, F, { vidrio: 0x7d8c8a, marco: 0x7fa48a, nx: 6, ny: 2 });
  aviso('frente', 50.7, 51.3, 4.3, 4.9, 3.4, 'SE VENDE', { fondo: 0xeeeeea, tinta: 0x24262a });
  caja(47, 52.65, 2.7, 2.98, 0, F, 'liso', BL2);
  caja(47, 47.2, 0, 2.7, 0, 0.2, 'liso', REJA);
  caja(52.4, 52.65, 0, 2.7, 0, 0.25, 'liso', REJA);
  caja(52.5, 52.62, 0, 2.7, 0.25, F, 'liso', BL);
  porton(47.2, 50, 1);
  pano('frente', 47.3, 49.9, 0.2, 2.5, 0.16, 'metal', 0xa9adae);
  for (let i = 0; i < 9; i++) caja(52.3, 52.36, 0, 2.7, 0.3 + i * 0.32, 0.4 + i * 0.32, 'metal', REJA);
  ventana('frente', 47.5, 49.8, 0.1, 2.4, F, { vidrio: 0x2c3438, marco: BL2, nx: 3 });
  pano('frente', 50.1, 52.3, 0.05, 2.5, 3.48, 'liso', 0x4d4640);
  caja(47, 52.5, 0, 0.05, 0.05, F, 'liso', 0x9c6148);

  // ===== CORNER GARDEN FENCE =====
  caja(0.05, 7, 0, 0.5, 0.05, 0.25, 'concreto', 0xd2cfc6);
  caja(0.05, 0.25, 0, 0.5, 0.25, 17, 'concreto', 0xd2cfc6);
  baranda('frente', 0.1, 7, 0.5, 0.15, { alto: 1.3, color: NEG, cada: 0.2 });
  baranda('izq', 0.1, 17, 0.5, 0.15, { alto: 1.3, color: NEG, cada: 0.25 });
  for (let i = 0; i < 6; i++) caja(0.02, 0.34, 0, 1.9, 0.02 + i * 3.3, 0.36 + i * 3.3, 'ladrillo', LAD);
  caja(3.3, 3.65, 0, 1.9, 0.02, 0.36, 'ladrillo', LAD);
  caja(6.7, 7, 0, 1.9, 0.02, 0.36, 'ladrillo', LAD);

  // ===== BACK =====
  for (const [a, b] of [[6.4, 14.6], [20, 30.6], [33.4, 44], [47.5, 52.3]]) {
    const n = Math.round((b - a) / 2.7);
    rejilla(a, b, 3.3, 4.7, n, 1, (u0, u1, v0, v1) => {
      ventana('fondo', u0, u1, v0, v1, B, { vidrio: VID, marco: MAD, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
  }
  for (const [a, b, z] of [[9.5, 15, 19.5], [19.6, 26, 20], [36, 44.4, 20], [47.2, 52.5, 18.5]]) {
    caja(a, b, 0, 2.7, B, z, 'liso', BL2);
    inclinado(a, b, 3.05, z, 3.2, B, 'liso', TEJA[1]);
    caja(a, b, 2.7, 3.03, B, z, 'liso', 0x9a5a3c);
    ventana('fondo', a + 0.6, a + 2.4, 0.9, 2.2, z, { vidrio: VID, marco: BL, nx: 2 });
    ventana('fondo', b - 2.0, b - 0.8, 0.05, 2.2, z, { vidrio: VID, marco: MAD, nx: 2 });
  }
}
