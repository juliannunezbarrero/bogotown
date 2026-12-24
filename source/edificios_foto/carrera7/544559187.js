export const medidas = { ancho: 16, fondo: 34.7, alto: 22.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa2563e, BR2 = 0x8c4733, BR3 = 0xb0644a;
  const GL = 0x3b4650, GLB = 0x6f8ba0, MK = 0x2c2a29;
  const CON = 0xa59d90, NEG = 0x232426, GRIS = 0x6d6f6e;
  const F = 2.9, B = 0.1;

  // ---------- Lot slab ----------
  caja(0, 16, 0, B, 0, 34.7, 'concreto', 0x8b8780);

  // ---------- Painted street wall on the main street ----------
  const WH = 2.65;
  caja(0, 2.15, 0, WH, 0.06, 0.24, 'liso', GRIS);
  caja(2.15, 14.3, 0, WH, 0.06, 0.24, 'liso', NEG);
  caja(14.3, 16, 0, WH, 0.06, 0.24, 'liso', 0x303133);
  caja(0, 16, WH, WH + 0.07, 0.03, 0.27, 'metal', 0x3a3b3c);
  for (const x of [2.15, 4.75, 7.2, 14.3]) caja(x - 0.04, x + 0.04, 0, WH, 0.02, 0.08, 'metal', 0x151617);
  // side fences up to the building
  caja(0, 0.16, 0, 2.5, 0.24, 15.2, 'ladrillo', BR2);
  caja(15.84, 16, 0, 2.5, 0.24, 15.2, 'ladrillo', BR2);

  // flat painted shapes
  const Z = 0.045;
  const poly = (cx, cy, rx, ry, z, col) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z]);
    }
    for (let i = 0; i < 5; i++) cuad(p[i], p[i + 1], p[10 - i], p[11 - i], 'liso', col);
  };
  const trazo = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };

  // grey and white mural at the left
  const mural = [[0.15, 0.7, 0.45, 2.1], [0.45, 2.1, 0.75, 0.8], [0.75, 0.8, 1.05, 2.2],
    [1.1, 1.0, 1.45, 2.0], [1.45, 2.0, 1.75, 0.9], [1.25, 1.4, 1.95, 1.5], [1.7, 2.2, 2.0, 1.1]];
  for (const m of mural) {
    trazo(m[0], m[1], m[2], m[3], 0.32, Z, 0x1f2021);
    trazo(m[0], m[1], m[2], m[3], 0.18, Z - 0.012, 0xd9d9d4);
  }

  // site billboard
  caja(2.35, 4.6, 0.35, 2.5, 0.02, 0.08, 'metal', 0x4b514f);
  aviso('frente', 2.45, 4.5, 0.45, 0.95, 0.01, '680 11 06', {fondo: 0x3d4644, tinta: 0xe8e8e4});
  pano('frente', 2.95, 4.0, 1.1, 1.75, 0.01, 'liso', 0xc9cbc8);
  trazo(3.05, 1.25, 3.85, 1.55, 0.09, 0.0, 0x4b4d4e);
  trazo(3.1, 1.55, 3.8, 1.3, 0.09, 0.0, 0x4b4d4e);
  pano('frente', 2.6, 4.3, 1.95, 2.05, 0.01, 'liso', 0xaeb3b0);
  pano('frente', 2.6, 3.9, 2.2, 2.28, 0.01, 'liso', 0xaeb3b0);
  // small notice and access door
  pano('frente', 5.15, 5.65, 1.7, 2.2, Z, 'liso', 0xc5ced2);
  caja(5.95, 7.0, 0.05, 2.35, 0.02, 0.08, 'metal', 0x2d2f32);
  caja(6.82, 6.9, 1.05, 1.25, -0.01, 0.03, 'metal', 0x8d8f90);

  // purple head
  poly(8.3, 1.65, 0.82, 0.82, Z, 0xd8d3dc);
  poly(8.3, 1.65, 0.7, 0.7, Z - 0.012, 0x8d73a5);
  trazo(7.85, 1.75, 8.7, 1.95, 0.1, Z - 0.024, 0x3a2f45);
  trazo(7.9, 1.4, 8.6, 1.25, 0.1, Z - 0.024, 0x3a2f45);
  trazo(8.25, 1.9, 8.35, 1.35, 0.08, Z - 0.024, 0xc7b6d4);

  // yellow lettering
  const AM = 0xe0ad35;
  trazo(8.7, 0.62, 11.3, 0.85, 0.5, Z, 0x0e0e0e);
  trazo(8.75, 0.62, 11.25, 0.85, 0.34, Z - 0.012, AM);
  const letras = [
    [10.0, 2.15, 9.3, 2.05], [9.3, 2.1, 9.3, 1.6], [9.3, 1.65, 9.9, 1.55], [9.85, 1.6, 9.8, 1.1], [9.85, 1.12, 9.15, 1.08],
    [10.2, 2.2, 10.2, 1.1], [11.0, 2.25, 11.0, 1.15], [10.2, 2.2, 11.0, 2.2], [10.2, 1.2, 11.0, 1.2],
    [11.3, 2.3, 11.3, 1.2]
  ];
  for (const m of letras) trazo(m[0], m[1], m[2], m[3], 0.46, Z, 0x0e0e0e);
  for (const m of letras) trazo(m[0], m[1], m[2], m[3], 0.3, Z - 0.012, AM);
  poly(10.6, 1.7, 0.36, 0.42, Z - 0.024, 0x8f83b8);
  trazo(10.4, 1.7, 10.8, 1.7, 0.1, Z - 0.036, 0x2a2438);

  // utility cabinet set into the wall
  caja(11.6, 12.75, 0, 2.8, -0.35, 0.26, 'concreto', 0xb3ad98);
  caja(11.5, 12.85, 2.8, 2.92, -0.42, 0.3, 'concreto', 0x918b7b);
  rejilla(11.68, 12.67, 0.35, 2.65, 2, 2, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, -0.38, -0.34, 'metal', 0x9d9b8c);
    pano('frente', a0 + 0.1, a1 - 0.1, y1 - 0.35, y1 - 0.15, -0.39, 'liso', 0x4b4c47);
  }, {margenX: 0.04, margenY: 0.05});
  for (let i = 0; i < 4; i++) pano('frente', 11.62 + i * 0.29, 11.76 + i * 0.29, 0.05, 0.28, -0.365, 'liso', 0xd9a72c);

  // purple heart
  poly(13.25, 1.75, 0.37, 0.42, Z, 0x8c70ad);
  poly(13.8, 1.75, 0.37, 0.42, Z - 0.006, 0x8c70ad);
  cuad([12.92, 1.6, Z - 0.012], [14.13, 1.6, Z - 0.012], [13.6, 0.65, Z - 0.012], [13.45, 0.65, Z - 0.012], 'liso', 0x8c70ad);
  trazo(13.2, 1.9, 13.5, 1.2, 0.08, Z - 0.02, 0xc9b8da);

  // yellow and black mural at the right
  const am2 = [[14.55, 0.5, 14.95, 1.3], [14.95, 1.2, 14.6, 2.3], [15.0, 2.35, 15.5, 1.6], [15.5, 1.7, 15.05, 0.8],
    [15.1, 0.55, 15.75, 0.6], [15.65, 0.75, 15.75, 2.2], [14.6, 1.7, 15.7, 1.4]];
  for (const m of am2) trazo(m[0], m[1], m[2], m[3], 0.24, Z, 0xd6c643);

  // ---------- Brick apartment building, set back behind the wall ----------
  const X0 = 0.4, X1 = 15.4, ZF = 15.2, ZB = 34.4;
  const H = B + 6 * F;            // 17.5
  caja(X0, X1, 0, H, ZF, ZB, 'ladrillo', BR);
  // projecting right-hand block of the front
  const XP = 9.7, ZP = 14.5, HP = H + 0.95;
  caja(XP, X1, 0, HP, ZP, 20.2, 'ladrillo', BR3);
  techo(XP + 0.2, X1 - 0.2, ZP + 0.2, 20, HP + 0.02, 'concreto', 0x8d8780);

  // Main terrace and parapets
  techo(X0, X1, ZF, ZB, H + 0.02, 'concreto', 0x928b82);
  caja(X0, XP, H, H + 0.8, ZF, ZF + 0.2, 'ladrillo', BR);
  caja(X0, X0 + 0.2, H, H + 0.8, ZF, ZB, 'ladrillo', BR);
  caja(X1 - 0.2, X1, H, H + 0.8, 20.2, ZB, 'ladrillo', BR);
  caja(X0, X1, H, H + 0.8, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(X0 - 0.04, XP, H + 0.8, H + 0.88, ZF - 0.04, ZF + 0.24, 'concreto', CON);
  caja(XP - 0.04, X1 + 0.04, HP, HP + 0.08, ZP - 0.04, ZP + 0.24, 'concreto', CON);

  // Front: four columns of small windows
  for (let j = 0; j < 6; j++) {
    const y = B + j * F;
    for (let i = 0; i < 4; i++) {
      const c = 1.65 + i * 2.25;
      if (j === 0 && i === 3) continue;
      const w = j === 1 && (i === 1 || i === 2) ? 0.95 : 0.65;
      ventana('frente', c - w, c + w, y + 0.95, y + 2.25, ZF, {vidrio: GL, marco: MK, nx: 2});
      caja(c - w - 0.08, c + w + 0.08, y + 0.83, y + 0.93, ZF - 0.1, ZF + 0.02, 'ladrillo', BR2);
    }
    // two wide columns with planters
    for (let i = 0; i < 2; i++) {
      const a = XP + 0.5 + i * 2.6, b = a + 2.1;
      if (j === 5 && i === 1) {
        ventana('frente', a, b, y + 0.5, y + 3.2, ZP, {vidrio: GLB, marco: MK, nx: 3, ny: 2});
      } else {
        ventana('frente', a, b, y + 0.9, y + 2.35, ZP, {vidrio: GL, marco: MK, nx: 3});
      }
      if (j > 0) {
        caja(a - 0.08, b + 0.08, y + 0.35, y + 0.78, ZP - 0.32, ZP + 0.02, 'ladrillo', BR2);
        caja(a, b, y + 0.78, y + 0.94, ZP - 0.27, ZP - 0.08, 'liso', 0x56703c);
      }
    }
    if (j > 0) caja(X0, XP, y - 0.05, y + 0.05, ZF - 0.03, ZF + 0.02, 'ladrillo', BR2);
  }
  // Entrance
  ventana('frente', 7.45, 9.35, B, 2.45, ZF, {vidrio: 0x44525a, marco: 0x1f2122, nx: 2});
  caja(7.2, 9.7, 2.6, 2.8, ZF - 1.2, ZF + 0.02, 'concreto', CON);

  // Right side: glazed bays alternating with punched windows
  const bahias = [[21.6, 24.2], [28.2, 30.8]];
  for (const q of bahias) {
    caja(X1 - 0.05, 15.8, 0, H + 1.5, q[0], q[1], 'ladrillo', BR3);
    caja(X1 - 1.8, X1, H, H + 1.5, q[0], q[1], 'ladrillo', BR3);
    techo(X1 - 1.8, 15.8, q[0], q[1], H + 1.52, 'concreto', 0x8d8780);
    for (let j = 0; j < 6; j++) {
      const y = B + j * F, top = j === 5;
      ventana('der', q[0] + 0.35, q[1] - 0.35, y + (top ? 0.5 : 0.8), y + (top ? 3.7 : 2.4), 15.8,
        {vidrio: top ? GLB : GL, marco: MK, nx: 3, ny: top ? 2 : 1});
    }
  }
  for (let j = 0; j < 6; j++) {
    const y = B + j * F;
    for (const c of [16.1, 18.6, 25.35, 27.05, 32.6]) {
      ventana('der', c - 0.6, c + 0.6, y + 0.95, y + 2.25, X1, {vidrio: GL, marco: MK, nx: 2});
      caja(X1 - 0.02, X1 + 0.1, y + 0.83, y + 0.93, c - 0.68, c + 0.68, 'ladrillo', BR2);
    }
    // Left side
    for (const c of [17.2, 20.2, 26.6, 29.6, 32.6]) {
      ventana('izq', c - 0.65, c + 0.65, y + 0.95, y + 2.25, X0, {vidrio: GL, marco: MK, nx: 2});
      caja(X0 - 0.1, X0 + 0.02, y + 0.83, y + 0.93, c - 0.73, c + 0.73, 'ladrillo', BR2);
    }
    // Back
    for (let i = 0; i < 5; i++) {
      const c = 2.1 + i * 2.95;
      ventana('fondo', c - 0.8, c + 0.8, y + 0.95, y + 2.3, ZB, {vidrio: GL, marco: MK, nx: 2});
    }
  }
  // Left side stair shaft
  caja(0.12, X0 + 0.05, 0, H + 1.4, 22.1, 24.7, 'ladrillo', BR2);
  caja(X0, X0 + 1.8, H, H + 1.4, 22.1, 24.7, 'ladrillo', BR2);
  techo(0.12, X0 + 1.8, 22.1, 24.7, H + 1.42, 'concreto', 0x8d8780);
  for (let j = 0; j < 6; j++) ventana('izq', 23.05, 23.75, B + j * F + 0.7, B + j * F + 2.4, 0.12, {vidrio: GL, marco: MK, saliente: 0.05});

  // ---------- Stepped penthouse and roof ----------
  const P = H + 2.9;
  caja(3, 12.6, H, P, 20.6, 32.2, 'ladrillo', BR);
  caja(2.85, 12.75, P, P + 0.18, 20.45, 32.35, 'concreto', CON);
  rejilla(3.2, 9.5, H + 0.35, P - 0.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 20.6, {vidrio: GLB, marco: MK, nx: 2});
  }, {margenX: 0.15, margenY: 0.05});
  rejilla(20.9, 32, H + 0.8, P - 0.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 12.6, {vidrio: GLB, marco: MK, nx: 2});
    ventana('izq', a0, a1, y0, y1, 3, {vidrio: GLB, marco: MK, nx: 2});
  }, {margenX: 0.45, margenY: 0.05});
  rejilla(3.3, 12.3, H + 0.8, P - 0.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.2, {vidrio: GL, marco: MK, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  // lift and water-tank tower
  caja(5.6, 9.8, P, 22.15, 24.2, 28.6, 'ladrillo', BR3);
  caja(5.5, 9.9, 22.15, 22.3, 24.1, 28.7, 'concreto', CON);
  pano('frente', 6.2, 7.6, P + 0.6, P + 1.3, 24.18, 'metal', 0x55585a);
  // terrace railings over the parapets
  baranda('frente', X0 + 0.1, XP - 0.1, H + 0.88, ZF + 0.1, {alto: 0.4, color: 0x3a3a3a, cada: 0.6});
  baranda('der', 24.3, 28.1, H + 0.8, X1 - 0.1, {alto: 0.4, color: 0x3a3a3a, cada: 0.6});
}
