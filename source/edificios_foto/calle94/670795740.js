export const medidas = { ancho: 12.9, fondo: 11.3, alto: 12.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9e6, PIZARRA = 0x54585d, PIZ_OSC = 0x3c4044, LADR = 0xb5694a;
  const NEGRO = 0x1d1f21, VID = 0x20282c, VIDC = 0x71858c, MADERA = 0x9a5a30, MAD_OSC = 0x6d3d20;
  const PIEDRA = 0x8b7d69, VERDE = 0x4c6135, VERDE2 = 0x6b7d45, GRIS = 0x9b9c99;
  const L = 0.02, R = 12.88, L2 = 1.52, B = 11.25;

  // ---------- Ground floor: white volume with a deep glazed recess ----------
  caja(L, R, 0, 3.6, 1.4, 5.05, 'liso', BLANCO);
  caja(L2, R, 0, 3.6, 5.05, B, 'liso', BLANCO);
  caja(L, 2.8, 0, 3.6, 0.15, 1.4, 'liso', BLANCO);
  caja(10.7, 11.0, 0, 3.6, 0.15, 1.4, 'liso', BLANCO);
  caja(12.7, R, 0, 3.6, 0.15, 1.4, 'liso', BLANCO);
  // slab over the recess and white parapet band
  caja(L, R, 3.45, 3.62, 0.15, 1.4, 'liso', BLANCO);
  cuad([2.8, 3.45, 0.15], [R, 3.45, 0.15], [R, 3.45, 1.4], [2.8, 3.45, 1.4], 'liso', 0xc9c9c5);
  caja(L, R, 3.45, 4.4, 0.15, 0.4, 'liso', BLANCO);
  caja(L, 0.22, 3.6, 4.4, 0.4, 5.05, 'liso', BLANCO);
  caja(0.22, L2, 3.6, 4.4, 4.85, 5.05, 'liso', BLANCO);
  caja(12.68, R, 3.6, 4.4, 0.4, 3.0, 'liso', BLANCO);
  techo(0.22, 12.68, 0.4, 3.0, 3.64, 'concreto', 0x8c8a84);
  techo(0.22, L2, 3.0, 4.85, 3.64, 'concreto', 0x8c8a84);
  // dark lining and glazing of the recess
  pano('frente', 2.8, 10.7, 0, 3.45, 1.38, 'liso', NEGRO);
  rejilla(2.85, 10.65, 0.15, 3.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.37, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 2});
  }, {margenX: 0.02, margenY: 0});
  // small dark lettering on the white wall (illegible in the photos)
  for (let i = 0; i < 9; i++) {
    if (i === 6) continue;
    pano('frente', 1.0 + i * 0.14, 1.09 + i * 0.14, 2.45, 2.57, 0.135, 'liso', 0x4a4a4a);
  }
  // timber entrance
  caja(11.0, 12.7, 0, 3.45, 0.55, 1.4, 'liso', MADERA);
  for (let i = 1; i < 8; i++) {
    const x = 11.0 + i * 1.7 / 8;
    pano('frente', x - 0.012, x + 0.012, 0.05, 3.42, 0.535, 'liso', MAD_OSC);
  }
  caja(11.95, 12.0, 0.9, 2.1, 0.47, 0.55, 'metal', 0x2b2b2b);

  // ---------- Stone garden wall and planting ----------
  caja(L, 10.8, 0, 1.1, -0.55, 0.15, 'concreto', PIEDRA);
  caja(L, 10.85, 1.1, 1.18, -0.6, 0.15, 'concreto', 0xa39783);
  for (let r = 1; r < 5; r++) pano('frente', L, 10.8, r * 0.22 - 0.01, r * 0.22 + 0.01, -0.56, 'liso', 0x6a5e4f);
  for (let r = 0; r < 5; r++) {
    for (let i = 0; i < 20; i++) {
      const x = 0.3 + i * 0.53 + (r % 2) * 0.26;
      if (x < 10.7) pano('frente', x - 0.01, x + 0.01, r * 0.22, r * 0.22 + 0.22, -0.56, 'liso', 0x6a5e4f);
    }
  }
  for (let i = 0; i < 30; i++) {
    const x = 0.15 + i * 0.35, h = 0.2 + ((i * 7) % 5) * 0.05;
    caja(x, x + 0.33, 1.17, 1.18 + h, -0.42 + (i % 3) * 0.04, 0.05, 'liso', i % 3 ? VERDE : VERDE2);
  }

  // ---------- Second floor: set back behind the terrace ----------
  caja(L2, R, 3.6, 6.3, 3.0, B, 'liso', BLANCO);
  pano('frente', 2.1, 12.6, 3.65, 6.2, 2.98, 'liso', NEGRO);
  rejilla(2.15, 12.55, 3.7, 6.1, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.97, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 2});
  }, {margenX: 0.02, margenY: 0});
  caja(L2, 2.1, 3.6, 6.25, 1.25, 3.0, 'liso', BLANCO);
  caja(12.6, R, 3.6, 6.25, 1.25, 3.0, 'liso', BLANCO);
  // spiky plants along the terrace edge
  caja(0.3, 12.6, 3.62, 4.42, 0.4, 0.75, 'liso', 0x55503f);
  for (let i = 0; i < 48; i++) {
    const x = 0.45 + i * 0.253, h = 0.35 + ((i * 5) % 7) * 0.05, z = 0.5 + (i % 3) * 0.07;
    const c = i % 4 === 0 ? 0x8c8f55 : (i % 2 ? VERDE : VERDE2);
    cuad([x - 0.05, 4.4, z], [x + 0.05, 4.4, z], [x + 0.2, 4.4 + h, z - 0.08], [x + 0.17, 4.4 + h, z - 0.08], 'liso', c);
    cuad([x - 0.05, 4.4, z], [x + 0.05, 4.4, z], [x - 0.14, 4.4 + h * 0.9, z + 0.05], [x - 0.17, 4.4 + h * 0.9, z + 0.05], 'liso', c);
  }

  // ---------- Large slate roof ----------
  const zA = 1.0, zB = 3.6, yA = 6.35, yB = 8.0;
  caja(L2, R, 6.2, yA, zA, 3.7, 'liso', PIZ_OSC);
  cuad([L2, 6.2, zA], [R, 6.2, zA], [R, 6.2, 3.0], [L2, 6.2, 3.0], 'liso', 0x35373a);
  inclinado(L2, R, yA, zA, yB, zB, 'concreto', PIZARRA);
  for (const x of [L2, R]) {
    cuad([x, 6.3, zA], [x, yA, zA], [x, yB, zB], [x, 6.3, zB], 'liso', PIZARRA);
  }
  const n = 9;
  for (let k = 1; k < n; k++) {
    const t = k / n, d = 0.012;
    const y = yA + (yB - yA) * t, z = zA + (zB - zA) * t;
    inclinado(L2, R, y + 0.015, z - 0.01, y + 0.015 + d * 1.65, z - 0.01 + d * 2.6, 'liso', PIZ_OSC);
    for (let i = 0; i < 18; i++) {
      const x = L2 + 0.3 + i * 0.63 + (k % 2) * 0.31;
      if (x > R - 0.1) continue;
      const y2 = yA + (yB - yA) * (k + 1) / n, z2 = zA + (zB - zA) * (k + 1) / n;
      inclinado(x, x + 0.02, y + 0.015, z - 0.01, y2 + 0.015, z2 - 0.01, 'liso', PIZ_OSC);
    }
  }
  caja(L2, R, 6.3, yB, zB, B, 'liso', PIZARRA);
  techo(L2 + 0.05, R - 0.05, zB + 0.05, B - 0.05, yB + 0.015, 'concreto', 0x74767a);

  // ---------- Set-back brick upper volume ----------
  const X0 = 4.0, X1 = 10.6, Z0 = 5.3, Z1 = 11.2;
  caja(X0, X1, 8.0, 10.6, Z0, Z1, 'ladrillo', LADR);
  ventana('frente', 4.5, 6.2, 9.0, 10.05, Z0, {vidrio: VIDC, marco: 0x39332f, nx: 2});
  ventana('frente', 7.1, 8.4, 9.0, 10.05, Z0, {vidrio: VIDC, marco: 0x39332f, nx: 2});
  ventana('frente', 9.0, 10.2, 9.0, 10.05, Z0, {vidrio: VIDC, marco: 0x39332f, nx: 2});
  caja(X0 - 0.06, X1 + 0.06, 10.55, 10.68, Z0 - 0.08, Z1 + 0.03, 'liso', BLANCO);

  // clerestory with a gently pitched white roof
  const c0 = X0 + 0.1, c1 = X1 - 0.1, d0 = Z0 + 0.1, d1 = Z1 - 0.1, h0 = 11.3, h1 = 11.82;
  cuad([c0, 10.65, d0], [c1, 10.65, d0], [c1, h1, d0], [c0, h0, d0], 'liso', GRIS);
  cuad([c0, 10.65, d1], [c1, 10.65, d1], [c1, h1, d1], [c0, h0, d1], 'liso', GRIS);
  cuad([c0, 10.65, d0], [c0, 10.65, d1], [c0, h0, d1], [c0, h0, d0], 'liso', GRIS);
  cuad([c1, 10.65, d0], [c1, 10.65, d1], [c1, h1, d1], [c1, h1, d0], 'liso', GRIS);
  const e0 = X0 - 0.15, e1 = X1 + 0.15, f0 = Z0 - 0.3, f1 = B, q0 = 11.28, q1 = 11.82, g = 0.18;
  cuad([e0, q0 + g, f0], [e1, q1 + g, f0], [e1, q1 + g, f1], [e0, q0 + g, f1], 'liso', 0xd9dad7);
  cuad([e0, q0, f0], [e1, q1, f0], [e1, q1, f1], [e0, q0, f1], 'liso', 0xc4c5c2);
  cuad([e0, q0, f0], [e1, q1, f0], [e1, q1 + g, f0], [e0, q0 + g, f0], 'liso', BLANCO);
  cuad([e0, q0, f1], [e1, q1, f1], [e1, q1 + g, f1], [e0, q0 + g, f1], 'liso', BLANCO);
  cuad([e0, q0, f0], [e0, q0, f1], [e0, q0 + g, f1], [e0, q0 + g, f0], 'liso', BLANCO);
  cuad([e1, q1, f0], [e1, q1, f1], [e1, q1 + g, f1], [e1, q1 + g, f0], 'liso', BLANCO);
  ventana('frente', 4.3, 6.1, 10.75, 11.25, d0, {vidrio: VIDC, marco: BLANCO, nx: 2});
  ventana('frente', 6.4, 7.3, 10.75, 11.38, d0, {vidrio: VIDC, marco: BLANCO});
  ventana('frente', 7.5, 8.8, 10.75, 11.47, d0, {vidrio: VIDC, marco: BLANCO, nx: 2});
  ventana('frente', 9.0, 10.3, 10.75, 11.58, d0, {vidrio: VIDC, marco: BLANCO, nx: 2});

  // ---------- Sides and back (inferred) ----------
  ventana('izq', 6.0, 7.6, 9.0, 10.05, X0, {vidrio: VIDC, marco: 0x39332f, nx: 2});
  ventana('izq', 8.7, 10.3, 9.0, 10.05, X0, {vidrio: VIDC, marco: 0x39332f, nx: 2});
  ventana('der', 6.0, 7.6, 9.0, 10.05, X1, {vidrio: VIDC, marco: 0x39332f, nx: 2});
  ventana('izq', 6.2, 7.6, 4.6, 5.8, L2, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 8.6, 10.0, 4.6, 5.8, L2, {vidrio: VID, marco: NEGRO, nx: 2});
  // back frames are kept nearly flush so they stay inside the lot
  rejilla(2.0, 12.4, 4.5, 5.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: NEGRO, saliente: 0.03, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  rejilla(2.0, 12.4, 1.0, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: NEGRO, saliente: 0.03, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  rejilla(4.2, 10.4, 9.0, 10.05, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VIDC, marco: 0x39332f, saliente: 0.04, nx: 2});
  }, {margenX: 0.3, margenY: 0});

  // rooftop equipment on the flat part of the slate volume
  caja(11.2, 12.3, 8.0, 8.7, 8.0, 9.2, 'metal', 0xa9acad);
}
