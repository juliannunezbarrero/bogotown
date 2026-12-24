export const medidas = { ancho: 12, fondo: 21.1, alto: 6.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, D = 21.1;
  const BLANCO = 0xe9eaec, BLANCO2 = 0xdcdee1, GRIS = 0xa9adb2, JUNTA = 0x7f8489;
  const AZUL = 0x1f3f9e, TINTA = 0x1c3990, AMARILLO = 0xe0ab35, VERDE = 0x4c8f4a;
  const CORTINA = 0x9298a1, LAMA = 0x7f858f, ALU = 0xa4a9ae, VID = 0x3d5f7d, OSC = 0x2b3138;

  // ---------- Massing ----------
  caja(0, 8.35, 0, 2.8, 0.3, D, 'liso', BLANCO);
  caja(8.35, 11.15, 0, 2.8, 0.9, D, 'liso', BLANCO2);
  caja(11.15, W, 0, 2.8, 0.3, D, 'liso', BLANCO);
  caja(0, W, 2.8, 5.7, 0, D, 'liso', BLANCO);

  // ---------- Parapets and blue coping ----------
  caja(0, W, 5.37, 6.33, -0.25, 0.1, 'liso', BLANCO);
  caja(0, W, 6.33, 6.45, -0.32, 0.18, 'liso', AZUL);
  caja(0, 0.2, 5.7, 6.33, 0.1, D, 'liso', BLANCO2);
  caja(W - 0.2, W, 5.7, 6.33, 0.1, D, 'liso', BLANCO2);
  caja(0.2, W - 0.2, 5.7, 6.33, D - 0.2, D, 'liso', BLANCO2);
  caja(0, 0.2, 6.33, 6.38, 0.18, D, 'metal', 0x8b9095);
  caja(W - 0.2, W, 6.33, 6.38, 0.18, D, 'metal', 0x8b9095);
  caja(0.2, W - 0.2, 6.33, 6.38, D - 0.2, D, 'metal', 0x8b9095);

  // ---------- Low gabled sheet roof behind the parapet ----------
  const zr = 10.5, yb = 5.74, yr = 6.22;
  inclinado(0.2, W - 0.2, yb, 0.1, yr, zr, 'metal', 0x9a9fa3);
  inclinado(0.2, W - 0.2, yb, D - 0.2, yr, zr, 'metal', 0x9a9fa3);
  caja(0.2, W - 0.2, yr - 0.05, yr + 0.04, zr - 0.15, zr + 0.15, 'metal', 0x868b90);
  for (let i = 0; i < 3; i++) {
    const x = 2 + i * 3.6;
    inclinado(x, x + 0.8, yb + 0.115, 2.2, yr - 0.045, 9.3, 'liso', 0xcfd8dc);
    inclinado(x, x + 0.8, yb + 0.115, D - 2.3, yr - 0.045, 11.7, 'liso', 0xcfd8dc);
  }

  // ---------- Ground floor: white piers and lintel ----------
  caja(2.2, 2.82, 0, 2.8, 0, 0.3, 'liso', BLANCO);
  caja(0, 2.2, 2.45, 2.8, 0, 0.3, 'liso', BLANCO);
  caja(2.82, 7.75, 2.45, 2.8, 0, 0.3, 'liso', BLANCO);
  caja(11.7, W, 2.45, 2.8, 0, 0.3, 'liso', BLANCO);
  caja(2.42, 2.6, 2.14, 2.32, -0.02, 0, 'liso', 0xc3c7ca);

  // ---------- Roller shutters ----------
  const cortina = (a, b) => {
    caja(a, b, 0, 2.14, 0.17, 0.3, 'metal', CORTINA);
    for (let y = 0.12; y < 2.08; y += 0.1) {
      caja(a, b, y, y + 0.03, 0.145, 0.17, 'metal', LAMA);
    }
    caja(a, b, 0, 0.07, 0.13, 0.17, 'metal', 0x6d737b);
    // ribbed housing above the curtain
    caja(a, b, 2.14, 2.45, 0.06, 0.3, 'metal', 0x9da2a9);
    const n = Math.max(2, Math.round((b - a) / 0.16));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.015, x + 0.015, 2.16, 2.43, 0.052, 'metal', 0x777d85);
    }
  };
  cortina(0, 2.2);
  cortina(2.82, 7.75);
  cortina(11.7, W);
  caja(5.15, 5.45, 0.1, 0.24, 0.135, 0.17, 'metal', 0x686e76);

  // ---------- Entrance: blue pillars, header, recessed glazing ----------
  caja(7.75, 8.35, 0, 2.8, -0.22, 0.9, 'liso', AZUL);
  caja(11.15, 11.7, 0, 2.8, -0.22, 0.9, 'liso', AZUL);
  caja(8.35, 11.15, 2.42, 2.8, -0.12, 0.9, 'metal', GRIS);
  caja(8.35, 11.15, 2.38, 2.44, -0.15, 0, 'metal', 0x7b8187);
  caja(9.65, 9.95, 2.55, 2.68, -0.15, -0.12, 'liso', 0x5d646b);
  caja(8.35, 11.15, 0, 0.05, 0.1, 0.9, 'concreto', 0x8d8b86);
  ventana('frente', 8.38, 9.7, 0.05, 2.02, 0.82, {vidrio: 0x34444c, marco: ALU, grosor: 0.06});
  caja(8.35, 9.72, 0.05, 2.42, 0.82, 0.9, 'metal', OSC);
  caja(9.72, 10.62, 0.05, 2.42, 0.84, 0.9, 'liso', 0x3a4146);
  pano('frente', 9.76, 10.58, 0.08, 2.0, 0.83, 'vidrio', 0x28333a);
  caja(10.62, 11.15, 0.05, 2.42, 0.82, 0.9, 'metal', ALU);
  ventana('frente', 10.64, 11.13, 0.05, 2.02, 0.82, {vidrio: 0x5b6e74, marco: ALU, grosor: 0.05});
  ventana('frente', 8.38, 11.12, 2.04, 2.4, 0.82, {vidrio: 0x43606f, marco: ALU, grosor: 0.05, nx: 3});
  caja(9.6, 9.64, 0.75, 1.4, 0.7, 0.82, 'metal', 0xd0d4d6);

  // ---------- Grey fascia band with signs ----------
  caja(0, W, 2.8, 4.3, -0.25, 0, 'liso', GRIS);
  caja(0, W, 4.27, 4.32, -0.28, 0, 'metal', 0xbfc3c7);
  caja(0, W, 2.78, 2.83, -0.28, 0, 'metal', 0x8b9096);
  for (const x of [2.66, 5.3, 10.87]) {
    pano('frente', x - 0.012, x + 0.012, 2.83, 4.27, -0.256, 'liso', JUNTA);
  }

  // Virrey Solis sign and emblem
  aviso('frente', 0.06, 1.42, 3.5, 3.88, -0.262, 'VIRREY SOLIS', {fondo: GRIS, tinta: TINTA});
  pano('frente', 0.08, 0.95, 3.38, 3.46, -0.262, 'liso', TINTA);
  aviso('frente', 0.99, 1.42, 3.32, 3.48, -0.262, 'I.P.S.', {fondo: GRIS, tinta: TINTA});
  const lx = 1.98, lz = -0.262;
  cuad([lx - 0.46, 3.62, lz], [lx - 0.27, 3.72, lz], [lx, 3.42, lz], [lx, 3.18, lz], 'liso', TINTA);
  cuad([lx + 0.46, 3.62, lz], [lx + 0.27, 3.72, lz], [lx, 3.42, lz], [lx, 3.18, lz], 'liso', VERDE);
  cuad([lx + 0.38, 3.62, lz - 0.004], [lx + 0.24, 3.7, lz - 0.004], [lx, 3.42, lz - 0.004], [lx, 3.25, lz - 0.004], 'liso', TINTA);
  const disco = (cx, cy, r, z, color) => {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + r * Math.cos(b), cy - r * Math.sin(b), z],
           [cx + r * Math.cos(a), cy - r * Math.sin(a), z], 'liso', color);
    }
  };
  disco(lx, 3.75, 0.24, lz - 0.008, TINTA);
  cuad([lx - 0.14, 3.75, lz - 0.012], [lx, 3.87, lz - 0.012], [lx + 0.14, 3.75, lz - 0.012], [lx, 3.61, lz - 0.012], 'liso', 0x7fa3c9);

  // Salud Total sign with yellow swoosh
  aviso('frente', 6.05, 9.62, 3.36, 4.08, -0.262, 'SaludTotal', {fondo: GRIS, tinta: TINTA});
  aviso('frente', 9.64, 10.14, 3.38, 3.56, -0.262, 'EPS-S', {fondo: GRIS, tinta: TINTA});
  cuad([6.02, 3.33, -0.264], [10.0, 3.3, -0.264], [10.26, 3.2, -0.264], [6.35, 3.25, -0.264], 'liso', AMARILLO);
  cuad([6.2, 3.23, -0.264], [10.26, 3.18, -0.264], [9.6, 3.14, -0.264], [6.5, 3.16, -0.264], 'liso', 0xcf9a2c);

  // ---------- Upper floor windows, set between fascia and parapet ----------
  for (const [a, b] of [[0.53, 1.33], [4.99, 5.83], [8.54, 9.4]]) {
    ventana('frente', a, b, 4.33, 5.2, 0, {vidrio: VID, marco: 0x8d979d, grosor: 0.05, saliente: 0.04});
    caja(a + 0.04, b - 0.04, 4.99, 5.03, -0.05, 0, 'metal', 0x8d979d);
  }
  // Camera on the fascia and small lamp under the parapet
  caja(6.36, 6.46, 4.32, 4.42, -0.24, -0.08, 'liso', 0xd8dadc);
  caja(6.3, 6.52, 4.4, 4.47, -0.3, -0.12, 'liso', 0xc4c8cb);
  caja(1.33, 1.43, 5.42, 5.52, -0.33, -0.25, 'metal', 0x4a4f55);

  // ---------- Back facade ----------
  rejilla(0.6, W - 0.6, 3.7, 4.9, 4, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.6, c + 0.6, y0, y1, D - 0.07, {vidrio: VID, marco: 0x8d979d, nx: 2, saliente: 0.06});
    pano('fondo', c - 0.53, c + 0.53, y0 + 0.07, y1 - 0.07, D, 'vidrio', VID);
  });
  pano('fondo', 1.2, 2.2, 0, 2.15, D, 'metal', 0x747a81);
  for (const x of [5.1, 8.1]) {
    pano('fondo', x, x + 1.2, 1.2, 2.2, D, 'vidrio', VID);
  }

  // ---------- Roof equipment, hidden from the street ----------
  caja(8.9, 10.1, 5.7, 6.4, 17.6, 18.6, 'metal', 0xb5babd);
}
