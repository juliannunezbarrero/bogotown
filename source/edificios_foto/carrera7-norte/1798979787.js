export const medidas = { ancho: 12.0, fondo: 28.6, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x978c80, JUNTA = 0x756c63, LATERAL = 0x8d857b, CLARO = 0xb4b3ae;
  const MARCO = 0xa9abaa, VID = 0x26323a, VIDCLARO = 0x53625f, OSC = 0x1b1a1a;
  const PUERTA = 0x35271f, LAMA = 0x4b382d, NEGRO = 0x131315, AMAR = 0xe0ae45;
  const F = 0.1, R = 1.5, C = 3.2; // left block plane, upper facade plane, core front

  // ---------- MAIN MASSING ----------
  caja(0, 12, 0, 11.4, C, 22.6, 'concreto', LATERAL);
  caja(0, 4.0, 0, 7.75, 22.6, 28.45, 'concreto', LATERAL);
  caja(8.4, 12, 0, 7.75, 22.6, 28.45, 'concreto', LATERAL);

  // ---------- PROJECTING LEFT BLOCK ----------
  caja(0, 6.2, 0, 8.1, 1.1, C, 'concreto', PIEDRA);
  caja(0, 0.7, 0, 3.4, F, 1.1, 'concreto', PIEDRA);
  caja(5.6, 6.2, 0, 3.4, F, 1.1, 'concreto', PIEDRA);
  caja(0, 6.2, 3.4, 8.1, F, 1.1, 'concreto', PIEDRA);
  techo(0, 6.2, F, 2.1, 8.11, 'concreto', 0x81796f);

  // stone cladding joints
  const jf = F - 0.012;
  for (let k = 1; k < 7; k++) {
    const y = 3.4 + k * 0.671;
    pano('frente', 0, 6.2, y - 0.012, y + 0.012, jf, 'liso', JUNTA);
    pano('der', F, 1.85, y - 0.012, y + 0.012, 6.212, 'liso', JUNTA);
  }
  for (let k = 0; k < 7; k++) {
    const y0 = 3.4 + k * 0.671;
    for (let i = 0; i < 4; i++) {
      const x = 1.0 + i * 1.5 + (k % 2) * 0.35;
      if (x < 6.1) pano('frente', x - 0.008, x + 0.008, y0, y0 + 0.671, jf, 'liso', JUNTA);
    }
  }
  for (let k = 1; k <= 5; k++) {
    const y = k * 0.68;
    pano('frente', 0, 0.7, y - 0.012, y + 0.012, jf, 'liso', JUNTA);
    pano('frente', 5.6, 6.2, y - 0.012, y + 0.012, jf, 'liso', JUNTA);
    pano('der', F, 1.85, y - 0.012, y + 0.012, 6.212, 'liso', JUNTA);
  }

  // recessed slatted garage / entrance door
  caja(0.7, 5.6, 0, 3.4, 0.98, 1.1, 'metal', PUERTA);
  for (let k = 0; k < 27; k++) {
    const y = 0.1 + k * 0.12;
    caja(0.8, 5.5, y, y + 0.06, 0.94, 0.98, 'metal', LAMA);
  }
  for (const x of [0.7, 1.45, 4.35, 5.5]) caja(x, x + 0.1, 0, 3.4, 0.91, 0.98, 'metal', 0x2a1f19);
  caja(0.7, 5.6, 3.3, 3.4, 0.91, 0.98, 'metal', 0x2a1f19);
  caja(4.55, 4.62, 1.0, 1.25, 0.88, 0.94, 'metal', 0xb8b8b4);
  pano('izq', 0.45, 0.62, 1.4, 1.7, 5.588, 'metal', 0xc4c4c0);

  // building name
  aviso('frente', 4.3, 5.9, 4.17, 4.35, F - 0.03, 'e d i f i c i o', {fondo: PIEDRA, tinta: 0x2b2725});
  aviso('frente', 4.3, 5.9, 3.77, 4.17, F - 0.03, 'ROSGUB', {fondo: PIEDRA, tinta: 0x1f1c1b});
  aviso('frente', 5.2, 5.9, 3.59, 3.77, F - 0.03, '134 -38', {fondo: PIEDRA, tinta: 0x2b2725});

  // ---------- UPPER FRAME (3rd floor) ----------
  caja(0, 0.55, 8.1, 10.5, R, C, 'concreto', PIEDRA);
  caja(4.9, 5.7, 8.1, 10.5, R, C, 'concreto', PIEDRA);
  caja(11.3, 12, 0, 10.5, R, C, 'concreto', PIEDRA);
  caja(0, 12, 10.5, 11.4, R, C, 'concreto', PIEDRA);
  caja(0.55, 4.9, 8.1, 10.5, 2.1, C, 'liso', OSC);
  caja(5.7, 11.3, 7.75, 10.5, 2.1, C, 'liso', OSC);
  ventana('frente', 0.55, 4.9, 8.1, 10.5, 2.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 5.7, 11.3, 7.75, 10.5, 2.1, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});

  // concrete balcony slab and thin railings
  caja(6.2, 11.3, 7.3, 7.75, R, C, 'concreto', 0x9d9384);
  baranda('frente', 6.2, 11.3, 7.75, 1.6, {alto: 0.9, color: 0x4b4039, cada: 0.85});
  baranda('frente', 3.9, 4.9, 8.1, 1.6, {alto: 0.65, color: 0x6b5540, cada: 0.5});

  // parapet
  caja(0, 12, 11.4, 12.4, R, 1.75, 'concreto', PIEDRA);
  caja(0, 0.2, 11.4, 12.4, 1.75, 22.4, 'concreto', LATERAL);
  caja(11.8, 12, 11.4, 12.4, 1.75, 22.4, 'concreto', LATERAL);
  caja(0, 12, 11.4, 12.4, 22.4, 22.6, 'concreto', LATERAL);

  const ju = R - 0.012;
  for (const y of [11.13, 11.76]) {
    pano('frente', 0, 12, y - 0.012, y + 0.012, ju, 'liso', JUNTA);
    pano('der', R, 22.5, y - 0.012, y + 0.012, 12, 'liso', JUNTA);
  }
  for (let k = 0; k < 3; k++) {
    const y0 = 10.5 + k * 0.63;
    for (let i = 0; i < 8; i++) {
      const x = 0.7 + i * 1.5 + (k % 2) * 0.5;
      if (x < 11.9) pano('frente', x - 0.008, x + 0.008, y0, y0 + 0.63, ju, 'liso', JUNTA);
    }
  }
  for (let k = 1; k < 16; k++) {
    const y = k * 0.66;
    pano('frente', 11.3, 12, y - 0.012, y + 0.012, ju, 'liso', JUNTA);
  }

  // ---------- RIGHT BAY: double-height glazing ----------
  caja(6.2, 11.3, 2.9, 7.3, 2.0, C, 'liso', CLARO);
  ventana('frente', 6.2, 11.3, 5.0, 6.45, 2.0, {vidrio: VIDCLARO, marco: 0xc5c9c8, nx: 1, ny: 1});
  ventana('frente', 6.2, 11.3, 6.45, 7.3, 2.0, {vidrio: VIDCLARO, marco: 0xc5c9c8, nx: 1, ny: 1});
  pano('frente', 8.85, 9.25, 5.07, 6.38, 1.97, 'liso', 0x8d9791);
  pano('frente', 8.85, 9.25, 6.52, 7.23, 1.97, 'liso', 0x808a84);

  // ---------- BATTERY SHOP SIGN ----------
  caja(6.2, 11.3, 3.3, 5.0, 1.85, 2.0, 'liso', NEGRO);
  const s = 1.835, s2 = 1.825, s3 = 1.815;
  pano('frente', 6.3, 7.0, 4.05, 4.65, s, 'liso', 0xe9e9e6);
  pano('frente', 6.4, 6.55, 4.65, 4.74, s, 'liso', 0xe9e9e6);
  pano('frente', 6.75, 6.9, 4.65, 4.74, s, 'liso', 0xe9e9e6);
  cuad([6.6, 4.85, s2], [6.8, 4.85, s2], [6.66, 4.4, s2], [6.42, 4.36, s2], 'liso', 0xe9a52c);
  cuad([6.56, 4.46, s3], [6.78, 4.46, s3], [6.5, 3.92, s3], [6.48, 3.95, s3], 'liso', 0xe9a52c);
  pano('frente', 6.8, 6.96, 4.3, 4.34, s2, 'liso', NEGRO);
  pano('frente', 6.86, 6.9, 4.24, 4.4, s2, 'liso', NEGRO);
  aviso('frente', 7.1, 9.45, 4.2, 4.72, s, 'Pilas & Baterías', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 7.5, 9.15, 3.97, 4.17, s, 'Expertos en Energía', {fondo: AMAR, tinta: 0x1a1a1a});
  aviso('frente', 6.45, 7.3, 3.6, 3.77, s, 'Encuéntranos en:', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 7.35, 9.3, 3.53, 3.87, s, 'www.tubateria.com', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 9.65, 11.15, 4.68, 4.9, s, 'SERVICIO A DOMICILIO', {fondo: AMAR, tinta: 0x1a1a1a});
  aviso('frente', 9.65, 11.15, 4.32, 4.65, s, '601 466 1515', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 9.65, 11.15, 3.97, 4.3, s, '318 593 6964', {fondo: NEGRO, tinta: 0xffffff});
  rejilla(9.75, 11.1, 3.5, 3.85, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, s, 'liso', 0xd9d9d6);
    cuad([a0 + 0.06, y0 + 0.08, s2], [a0 + 0.12, y0 + 0.06, s2], [a1 - 0.05, y1 - 0.08, s2], [a1 - 0.1, y1 - 0.05, s2], 'liso', 0x55555a);
  }, {margenX: 0.04, margenY: 0.02});

  // ---------- SHOP GROUND FLOOR ----------
  caja(8.75, 9.35, 0, 2.9, 2.0, C, 'liso', CLARO);
  caja(6.2, 6.3, 0, 2.9, 2.0, C, 'liso', CLARO);
  caja(11.2, 11.3, 0, 2.9, 2.0, C, 'liso', CLARO);
  pano('frente', 6.3, 8.75, 0, 2.9, C - 0.02, 'liso', 0x2a2827);
  pano('frente', 9.35, 11.2, 0, 2.9, C - 0.02, 'liso', 0x242426);
  // rolled-up shutter in the left bay
  caja(6.3, 8.75, 2.7, 2.9, 2.1, 2.35, 'metal', 0xa3a6a6);
  // half-lowered shutter in the right bay
  caja(9.35, 11.2, 1.85, 2.9, 2.1, 2.16, 'metal', 0xb0b2b1);
  for (let k = 0; k < 10; k++) {
    const y = 1.87 + k * 0.103;
    pano('frente', 9.35, 11.2, y, y + 0.025, 2.09, 'metal', 0x7f8283);
  }
  // purple painted emblem on the shutter
  for (let k = 0; k < 10; k++) {
    const a = Math.PI * (1 + k / 10), b = Math.PI * (1 + (k + 1) / 10);
    const cx = 10.3, cy = 2.85, r0 = 0.52, r1 = 0.64, z = 2.08;
    cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
         [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', 0x8a4c9c);
  }
  cuad([10.05, 2.8, 2.08], [10.17, 2.8, 2.08], [10.42, 2.45, 2.08], [10.3, 2.45, 2.08], 'liso', 0x8a4c9c);

  // ---------- SIDES: blank party walls with slab lines ----------
  for (const y of [3.6, 7.5]) {
    pano('izq', 1.2, 28.4, y - 0.03, y + 0.03, 0, 'liso', 0x7b736a);
    pano('der', 3.2, 28.4, y - 0.03, y + 0.03, 12, 'liso', 0x7b736a);
  }

  // ---------- BACK ----------
  for (const y of [0.9, 4.6]) {
    ventana('fondo', 0.7, 3.3, y, y + 1.7, 28.45, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 9.0, 11.4, y, y + 1.7, 28.45, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 4.7, 7.7, 4.6, 6.4, 22.6, {vidrio: VID, marco: MARCO, nx: 3});
  rejilla(0.4, 11.6, 8.5, 10.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.6, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  caja(5.6, 6.8, 0, 2.3, 22.6, 22.66, 'metal', 0x4a4643);

  // ---------- ROOFS ----------
  techo(0.2, 11.8, 1.75, 22.4, 11.415, 'concreto', 0x77736d);
  for (const [a, b] of [[0, 4.0], [8.4, 12]]) {
    techo(a + 0.15, b - 0.15, 22.6, 28.3, 7.765, 'concreto', 0x77736d);
    caja(a, b, 7.75, 8.15, 28.3, 28.45, 'concreto', LATERAL);
    caja(a, a + 0.15, 7.75, 8.15, 22.6, 28.3, 'concreto', LATERAL);
    caja(b - 0.15, b, 7.75, 8.15, 22.6, 28.3, 'concreto', LATERAL);
  }
  // low skylight and roof equipment, hidden behind the parapet
  caja(4.4, 7.6, 11.4, 11.75, 10, 14, 'concreto', 0x8a857d);
  inclinado(4.4, 7.6, 11.76, 10, 12.1, 12, 'vidrio', 0x4b5d66);
  inclinado(4.4, 7.6, 12.1, 12, 11.76, 14, 'vidrio', 0x4b5d66);
  cuad([4.4, 11.75, 10], [4.4, 11.75, 14], [4.4, 12.1, 12], [4.4, 12.1, 12], 'metal', MARCO);
  cuad([7.6, 11.75, 10], [7.6, 11.75, 14], [7.6, 12.1, 12], [7.6, 12.1, 12], 'metal', MARCO);
  caja(9.2, 10.3, 11.4, 12.2, 17, 18, 'metal', 0x9fa2a2);
  caja(1.6, 2.6, 11.4, 12.1, 18, 19, 'metal', 0x9fa2a2);
}
