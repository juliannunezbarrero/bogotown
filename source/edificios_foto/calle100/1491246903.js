export const medidas = { ancho: 13.0, fondo: 35.8, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, GRIS = 0x6b6e72, LOSA = 0xb4b8bc, ROJO = 0xc4202a, AMAR = 0xe8c23a;
  const VID = 0x6f8a8a, VOSC = 0x3a4648, ALU = 0xc3c7c9, OSC = 0x2c2e30, DUCTO = 0xa9adae;
  const XL = 0.24, XR = 8.9, ZF = 0.3, ZB = 25.88;

  // cylinder / cone frustum
  function cil(cx, cz, r0, r1, y0, y1, color, n = 10){
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)],
           [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'metal', color);
    }
  }
  function sombrerete(cx, cz, y, r, h){
    cil(cx, cz, r * 0.62, r * 0.62, y, y + h * 0.4, DUCTO);
    cil(cx, cz, r * 0.62, r, y + h * 0.4, y + h * 0.52, 0xc4c8c8);
    cil(cx, cz, r, r, y + h * 0.52, y + h * 0.72, DUCTO);
    cil(cx, cz, r, r * 0.8, y + h * 0.72, y + h * 0.8, 0x85898a);
    cil(cx, cz, r * 0.95, r * 0.95, y + h * 0.8, y + h * 0.93, 0xc4c8c8);
    cil(cx, cz, r * 0.95, 0.02, y + h * 0.93, y + h, DUCTO);
  }

  // ===== Volumes =====
  caja(XL, XR, 0, 6.9, ZF, ZB, 'liso', BLANCO);
  caja(XL, 7.84, 0, 6.4, ZB, 35.7, 'concreto', 0x85888a);
  caja(7.84, 12.9, 0, 4.0, 29.78, 35.7, 'concreto', 0xb9b8b2);

  // Projecting roof slab
  caja(0.22, 9.58, 6.9, 7.5, -0.7, 25.86, 'liso', LOSA);
  caja(0.22, 9.58, 7.5, 7.56, -0.7, 25.86, 'metal', 0x8f9498);
  techo(0.5, 9.3, -0.4, 25.6, 7.575, 'concreto', 0x85878a);

  // Rear roofs with parapets
  techo(XL, 7.84, ZB, 35.7, 6.415, 'concreto', 0x77797b);
  caja(XL, 0.42, 6.4, 6.7, ZB, 35.7, 'concreto', GRIS);
  caja(7.66, 7.84, 6.4, 6.7, ZB, 35.7, 'concreto', 0x85888a);
  caja(0.42, 7.66, 6.4, 6.7, 35.5, 35.7, 'concreto', 0x85888a);
  techo(7.84, 12.9, 29.78, 35.7, 4.015, 'concreto', 0x77797b);
  caja(12.72, 12.9, 4.0, 4.25, 29.78, 35.7, 'concreto', 0xb9b8b2);
  caja(7.84, 12.72, 4.0, 4.25, 29.78, 29.96, 'concreto', 0xb9b8b2);
  caja(7.84, 12.72, 4.0, 4.25, 35.52, 35.7, 'concreto', 0xb9b8b2);

  // ===== Left party wall: dark grey, almost blank =====
  pano('izq', 1.3, ZB, 0, 6.9, 0.225, 'concreto', GRIS);
  pano('izq', ZB, 35.7, 0, 6.7, 0.225, 'concreto', GRIS);
  ventana('izq', 2.8, 3.5, 5.7, 6.2, 0.225, {vidrio: 0x1f2426, marco: OSC, grosor: 0.05, saliente: 0.02});

  // ===== Main facade, upper floor =====
  ventana('frente', 6.15, 8.75, 4.35, 6.8, ZF, {vidrio: VID, marco: ALU, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', 5.15, 5.8, 6.05, 6.6, ZF, {vidrio: 0x23282a, marco: OSC, grosor: 0.05});
  // Kitchen extraction ducts
  caja(0.95, 1.45, 4.15, 6.9, 0.05, ZF, 'metal', 0x9a9d9c);
  for (let i = 0; i < 4; i++) caja(0.93, 1.47, 4.6 + i * 0.6, 4.64 + i * 0.6, 0.02, 0.06, 'metal', 0x7d8182);
  caja(1.75, 2.2, 5.9, 6.9, -0.2, ZF, 'metal', DUCTO);
  caja(1.47, 1.92, 4.15, 5.2, -0.2, ZF, 'metal', DUCTO);
  cuad([1.47, 5.2, -0.2], [1.92, 5.2, -0.2], [2.2, 5.9, -0.2], [1.75, 5.9, -0.2], 'metal', 0xb8bcbc);
  cuad([1.47, 5.2, -0.2], [1.47, 5.2, ZF], [1.75, 5.9, ZF], [1.75, 5.9, -0.2], 'metal', 0x8f9393);
  cuad([1.92, 5.2, -0.2], [1.92, 5.2, ZF], [2.2, 5.9, ZF], [2.2, 5.9, -0.2], 'metal', 0x8f9393);
  for (const y of [6.0, 6.45]) caja(1.72, 2.23, y, y + 0.05, -0.23, ZF, 'metal', 0x7d8182);
  for (const y of [4.6, 5.15]) caja(1.44, 1.95, y, y + 0.05, -0.23, ZF, 'metal', 0x7d8182);

  // Caracol Rojo sign band, front
  caja(0.24, 9.2, 3.35, 4.15, 0.05, ZF, 'liso', ROJO);
  pano('frente', 0.24, 9.2, 3.35, 3.65, 0.04, 'liso', AMAR);
  aviso('frente', 4.0, 6.9, 3.68, 4.12, 0.03, 'CARACOL ROJO', {fondo: ROJO, tinta: 0xfff2c0});
  aviso('frente', 4.5, 6.4, 3.38, 3.63, 0.03, 'COMIDA DE MAR', {fondo: AMAR, tinta: 0x3a1a10});
  aviso('frente', 0.4, 2.9, 3.78, 3.98, 0.03, 'Bueno para comer, bueno para gozar', {fondo: ROJO, tinta: 0xf0c060});
  // Snail logo
  function disco(cx, cy, r, z, color){
    for (let i = 0; i < 6; i++){
      const a = i / 6 * Math.PI, b = (i + 1) / 6 * Math.PI;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + r * Math.cos(b), cy - r * Math.sin(b), z], [cx + r * Math.cos(a), cy - r * Math.sin(a), z], 'liso', color);
    }
  }
  disco(3.5, 3.78, 0.33, 0.032, 0xf2d9b0);
  disco(3.5, 3.78, 0.27, 0.024, 0xd8382c);
  disco(3.54, 3.8, 0.15, 0.016, 0xf0b090);
  disco(3.54, 3.8, 0.07, 0.008, 0xc4202a);

  // ===== Glazed terrace below the sign =====
  const ZT = -0.85;
  caja(0.24, 8.9, 0, 0.55, ZT, ZF, 'concreto', 0x9b9d9c);
  caja(0.3, 8.84, 0.55, 2.55, ZT + 0.06, ZF, 'vidrio', 0x59686a);
  rejilla(0.45, 8.84, 0.55, 2.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZT + 0.05, {vidrio: 0x667779, marco: ALU, grosor: 0.05, saliente: 0.05});
  }, {margenX: 0.02, margenY: 0});
  caja(0.24, 0.48, 0, 3.35, ZT, ZF, 'liso', BLANCO);
  caja(8.7, 8.9, 0, 2.6, ZT, ZF, 'liso', BLANCO);
  caja(0.24, 8.9, 2.22, 2.32, ZT - 0.05, ZT + 0.1, 'liso', 0xe6e8e8);
  caja(0.24, 8.9, 2.5, 2.65, ZT - 0.08, ZT + 0.1, 'liso', 0xe6e8e8);
  inclinado(0.24, 8.9, 2.65, ZT - 0.08, 3.35, 0.2, 'liso', 0xa4a9a8);
  for (let i = 0; i <= 8; i++){
    const x = 0.26 + i * 1.07;
    cuad([x, 2.67, ZT - 0.08], [x + 0.06, 2.67, ZT - 0.08], [x + 0.06, 3.37, 0.2], [x, 3.37, 0.2], 'liso', 0xdfe2e2);
  }
  for (const x of [0.24, 8.9]) cuad([x, 2.6, ZT], [x, 2.6, ZF], [x, 3.35, ZF], [x, 2.65, ZT], 'liso', 0xb9bdbc);
  // Restaurant picture on the glass
  pano('frente', 3.85, 5.4, 1.45, 2.15, ZT - 0.03, 'liso', 0x6d3024);
  pano('frente', 4.0, 4.55, 1.55, 2.02, ZT - 0.04, 'liso', 0xb8593a);
  pano('frente', 4.7, 5.25, 1.6, 2.05, ZT - 0.04, 'liso', 0xc98a55);

  // Planter with grasses
  caja(0.24, 9.2, 0, 0.42, -1.4, ZT, 'concreto', 0x8a8d8d);
  techo(0.32, 9.12, -1.34, ZT - 0.02, 0.43, 'liso', 0x4a4030);
  const verdes = [0x5f7a35, 0x77903f, 0x4c662d, 0x9a9c50];
  for (let i = 0; i < 88; i++){
    const x = 0.45 + i * 0.097, z = -1.25 + (i * 7 % 5) * 0.06;
    const h = 0.95 + (i * 13 % 7) * 0.09, d = ((i * 5 % 9) - 4) * 0.045;
    cuad([x - 0.035, 0.4, z], [x + 0.035, 0.4, z], [x + d + 0.01, h + 0.25, z - 0.04], [x + d - 0.01, h + 0.25, z - 0.04], 'liso', verdes[i % 4]);
  }

  // ===== Right facade: long commercial front =====
  const N = 5, PASO = (ZB - ZF) / N;
  caja(XR, 9.15, 3.35, 4.15, ZF, ZB, 'liso', 0xd0d2d0);
  caja(XR, 9.1, 4.15, 4.3, ZF, ZB, 'liso', BLANCO);
  for (let i = 0; i <= N; i++){
    const z = Math.min(ZB - 0.3, ZF + i * PASO - (i ? 0.15 : 0));
    caja(XR, 9.2, 0, 6.9, z, z + 0.3, 'liso', 0xecece8);
  }
  for (let i = 0; i < N; i++){
    const a = ZF + i * PASO + (i ? 0.15 : 0.3), b = ZF + (i + 1) * PASO - (i === N - 1 ? 0.3 : 0.15);
    // Upper floor: large glazing, louvred strip in some bays
    const lama = i !== 1 && i !== 4;
    const c = lama ? b - 1.15 : b - 0.08;
    ventana('der', a + 0.08, c, 4.4, 6.8, XR, {vidrio: VID, marco: ALU, nx: 3, ny: 1, grosor: 0.06});
    if (lama){
      pano('der', c + 0.1, b - 0.05, 4.4, 6.8, XR + 0.02, 'metal', 0x75797b);
      for (let k = 0; k < 10; k++)
        caja(XR, XR + 0.08, 4.46 + k * 0.235, 4.55 + k * 0.235, c + 0.1, b - 0.05, 'metal', 0xb3b7b8);
    }
    // Ground floor shopfront: transom, panes and door
    const m = i === 0 ? a + 1.6 : a + 0.05;
    const p = b - 1.75;
    ventana('der', m, p, 0.35, 2.55, XR, {vidrio: VOSC, marco: i % 2 ? OSC : ALU, nx: i === 0 ? 1 : 2, ny: 1});
    ventana('der', p + 0.06, b - 0.05, 0.05, 2.55, XR, {vidrio: 0x2e383a, marco: i % 2 ? OSC : ALU, nx: 2, ny: 1});
    ventana('der', m, b - 0.05, 2.62, 3.28, XR, {vidrio: 0x4d5c5e, marco: ALU, nx: 4, ny: 1, grosor: 0.05});
    caja(XR, 9.0, 0, 0.35, m, p, 'concreto', 0x85868a);
    for (const t of [0.27, 0.73]){
      const zt = p + (b - p) * t;
      caja(XR, 9.0, 1.0, 1.5, zt - 0.02, zt + 0.02, 'metal', ALU);
    }
  }
  // Food poster next to the corner
  pano('der', 0.68, 2.1, 0.3, 3.2, XR + 0.03, 'liso', 0xd5532d);
  pano('der', 0.85, 1.93, 0.7, 1.9, XR + 0.04, 'liso', 0xe9b071);
  pano('der', 1.0, 1.75, 1.0, 1.6, XR + 0.05, 'liso', 0xb3331f);
  pano('der', 0.85, 1.93, 2.3, 2.9, XR + 0.04, 'liso', 0xf3dfb4);

  // Signs of each unit
  const zb = i => ZF + i * PASO;
  caja(9.1, 9.2, 3.35, 4.15, ZF, zb(1) - 0.05, 'liso', ROJO);
  pano('der', ZF, zb(1) - 0.05, 3.35, 3.65, 9.21, 'liso', AMAR);
  aviso('der', 1.4, 4.4, 3.68, 4.12, 9.215, 'CARACOL ROJO', {fondo: ROJO, tinta: 0xfff2c0});
  aviso('der', 1.9, 3.9, 3.38, 3.63, 9.22, 'COMIDA DE MAR', {fondo: AMAR, tinta: 0x3a1a10});
  const cols = [0x5a3a28, 0x2350a0, 0xb8262c, 0x34373b];
  const acc = [0xd99a4a, 0xf0c52e, 0xe9e6e0, 0xc9ccce];
  for (let i = 1; i < N; i++){
    const a = zb(i) + 0.08, b = zb(i + 1) - 0.08;
    caja(9.1, 9.2, 3.4, 4.1, a, b, 'liso', cols[i - 1]);
    pano('der', a + 0.15, a + 0.85, 3.5, 4.0, 9.21, 'liso', acc[i - 1]);
    pano('der', a + 1.15, b - 0.5, 3.66, 3.86, 9.21, 'liso', acc[i - 1]);
  }

  // ===== Rear volumes =====
  ventana('der', 26.6, 28.8, 4.4, 5.9, 7.84, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('der', 26.7, 27.7, 0.05, 2.3, 7.84, {vidrio: VOSC, marco: OSC});
  ventana('der', 31.0, 34.4, 1.2, 2.8, 12.9, {vidrio: VID, marco: ALU, nx: 3, ny: 1, saliente: 0.05});
  ventana('frente', 9.0, 11.8, 0.1, 2.7, 29.78, {vidrio: VOSC, marco: ALU, nx: 3, ny: 1});
  rejilla(0.8, 7.4, 4.3, 5.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 35.7, {vidrio: VID, marco: ALU, nx: 2, ny: 1, saliente: 0.05});
  }, {margenX: 0.4, margenY: 0});
  rejilla(0.8, 12.4, 1.2, 2.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 35.7, {vidrio: VOSC, marco: ALU, nx: 2, ny: 1, saliente: 0.05});
  }, {margenX: 0.5, margenY: 0});

  // ===== Rooftop extraction cowls and equipment =====
  caja(1.7, 2.3, 7.5, 7.75, 0.0, 0.6, 'metal', 0x8f9393);
  sombrerete(2.0, 0.3, 7.7, 0.48, 1.45);
  caja(1.15, 1.6, 7.5, 7.7, 0.9, 1.35, 'metal', 0x8f9393);
  sombrerete(1.38, 1.12, 7.65, 0.27, 0.75);
  for (const z of [9.5, 16.5]){
    caja(1.0, 1.7, 7.5, 7.8, z - 0.35, z + 0.35, 'metal', 0x8f9393);
    sombrerete(1.35, z, 7.75, 0.42, 1.2);
  }
  caja(4.2, 5.4, 7.5, 8.2, 12.0, 13.0, 'metal', 0xb5b8b8);
  caja(4.4, 5.6, 7.5, 8.2, 20.0, 21.0, 'metal', 0xb5b8b8);
}
