export const medidas = { ancho: 9.0, fondo: 18.1, alto: 9.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MADERA = 0x5a4030, MADERA2 = 0x755640, TEJA = 0x6e5949, TEJA2 = 0x59473b;
  const OCRE = 0xb08a50, CANA = 0xc09a68, CANA2 = 0xa67d4e, NEGRO = 0x24252a;
  const MARCO = 0xb4bbb2, VID = 0x56645f, CREMA = 0xcfc6b4, LADR = 0x8f5f48;

  // Oblique beam. plano 'xy': points are [x,y], extruded along z; 'zy': points are [z,y], extruded along x
  function viga(a, b, w, s0, s1, plano, color, mat){
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    const q = [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]];
    const P = (c, s) => plano === 'xy' ? [c[0], c[1], s] : [s, c[1], c[0]];
    const m = mat || 'liso';
    cuad(P(q[0], s0), P(q[1], s0), P(q[2], s0), P(q[3], s0), m, color);
    cuad(P(q[0], s1), P(q[1], s1), P(q[2], s1), P(q[3], s1), m, color);
    for (let i = 0; i < 4; i++){
      const c = q[i], d = q[(i + 1) % 4];
      cuad(P(c, s0), P(d, s0), P(d, s1), P(c, s1), m, color);
    }
  }

  // ---------- MASSING ----------
  caja(0.1, 8.9, 0, 6.8, 5.5, 17.9, 'concreto', OCRE);
  caja(2.6, 8.7, 0, 3.95, 0.5, 5.6, 'concreto', CREMA);
  caja(0.1, 2.7, 0, 3.6, 1.7, 5.6, 'concreto', 0x6b6259);
  caja(0.1, 2.7, 3.2, 3.6, 0.5, 1.8, 'concreto', 0x8a7c6b);
  caja(0.1, 0.35, 0, 3.3, 0.45, 1.8, 'concreto', 0x9c9486);

  // ---------- LEFT GATE ----------
  pano('frente', 0.35, 2.3, 0, 3.2, 1.68, 'liso', 0x2e2b29);
  ventana('frente', 0.5, 1.15, 1.0, 2.7, 1.68, {vidrio: VID, marco: NEGRO, ny: 2});
  caja(0.35, 2.3, 0, 0.12, 0.5, 0.58, 'metal', NEGRO);
  caja(0.35, 2.3, 1.2, 1.3, 0.5, 0.58, 'metal', NEGRO);
  caja(0.35, 2.3, 2.6, 2.7, 0.5, 0.58, 'metal', NEGRO);
  for (let i = 0; i <= 14; i++){
    const x = 0.36 + i * 0.136;
    caja(x, x + 0.035, 0, 3.2, 0.52, 0.56, 'metal', NEGRO);
  }
  // Stone-clad pillar between gate and shopfront
  caja(2.25, 2.85, 0, 3.0, 0.3, 0.9, 'ladrillo', 0x9a8575);

  // ---------- SHOPFRONT ----------
  caja(2.85, 8.7, 0, 0.3, 0.38, 0.55, 'concreto', 0xa49c90);
  caja(2.85, 8.7, 2.85, 3.0, 0.36, 0.55, 'metal', MARCO);
  caja(8.5, 8.75, 0, 3.0, 0.34, 0.6, 'concreto', 0xb9ada0);
  const comida = [0xb5532e, 0xd08a3c, 0x9c3f2a, 0xc9a05a, 0xa8643a];
  rejilla(2.88, 8.48, 0.3, 2.85, 5, 1, (a0, a1, y0, y1, i) => {
    const puerta = i === 2;
    ventana('frente', a0 + 0.02, a1 - 0.02, puerta ? 0.05 : y0, y1, puerta ? 0.37 : 0.48,
      {vidrio: VID, marco: MARCO, nx: 2, ny: puerta ? 2 : 1});
    const p = puerta ? 0.335 : 0.44;
    // Food posters
    pano('frente', a0 + 0.12, a1 - 0.12, 1.2, 1.85, p, 'liso', 0xe0cfae);
    for (let k = 0; k < 3; k++){
      const w = (a1 - a0 - 0.32) / 3, x = a0 + 0.16 + k * w;
      pano('frente', x + 0.02, x + w - 0.02, 1.27 + (k % 2) * 0.08, 1.7 + (k % 2) * 0.08, p - 0.012, 'liso', comida[(i + k) % 5]);
    }
    // Security bars
    for (let k = 1; k < 8; k++){
      const x = a0 + (a1 - a0) * k / 8;
      caja(x - 0.012, x + 0.012, 0.28, 2.87, 0.29, 0.315, 'metal', 0x9ba69c);
    }
    caja(a0, a1, 1.05, 1.09, 0.29, 0.38, 'metal', MARCO);
    caja(a0, a1, 2.2, 2.24, 0.29, 0.38, 'metal', MARCO);
    caja(a0, a1, 0.24, 0.3, 0.29, 0.5, 'metal', MARCO);
    caja(a0, a1, 2.85, 2.91, 0.29, 0.5, 'metal', MARCO);
  });

  // ---------- LOG SIGN BAND ----------
  caja(2.5, 8.8, 3.0, 4.05, 0.2, 0.6, 'liso', CANA2);
  for (let i = 0; i < 5; i++){
    const y = 3.0 + i * 0.21;
    caja(2.45, 8.84, y + 0.015, y + 0.195, 0.13, 0.22, 'liso', i % 2 ? CANA : 0xb58c5a);
    caja(8.68, 8.83, y + 0.015, y + 0.195, 0.2, 5.5, 'liso', i % 2 ? CANA2 : 0x94703f);
  }
  aviso('frente', 2.95, 8.5, 3.2, 3.86, 0.115, 'PARRILLA SOPA Y SAZON', {fondo: 0xa9794a, tinta: 0xf6ecd2});

  // ---------- RIGHT SIDE: LOW WALL AND CANE FENCE ----------
  caja(8.6, 8.86, 0, 0.95, 0.6, 5.5, 'concreto', 0xb39a90);
  pano('der', 0.6, 5.5, 0.95, 3.0, 8.715, 'liso', 0x3b332d);
  for (let i = 0; i < 20; i++){
    const z = 0.65 + i * 0.245;
    caja(8.74, 8.82, 0.93, 3.02, z, z + 0.085, 'liso', i % 3 ? 0xb39a78 : 0x8d7355);
  }
  for (const y of [1.15, 2.0, 2.8]) caja(8.7, 8.76, y, y + 0.08, 0.6, 5.5, 'liso', MADERA2);
  caja(8.7, 8.86, 0.95, 1.95, 1.0, 2.7, 'liso', 0xb48f5c);
  pano('der', 1.2, 2.0, 0.35, 0.65, 8.87, 'liso', 0x77676a);

  // ---------- LOWER GABLE ROOF ----------
  const bx0 = 2.15, bx1 = 8.92, bc = 5.5, by = 4.08, bt = 5.3;
  cuad([bx0, by, 0.1], [bc, bt, 0.1], [bc, bt, 5.5], [bx0, by, 5.5], 'liso', TEJA);
  cuad([bx1, by, 0.1], [bc, bt, 0.1], [bc, bt, 5.5], [bx1, by, 5.5], 'liso', TEJA);
  cuad([bx0 + 0.3, 4.02, 0.5], [bx1 - 0.3, 4.02, 0.5], [bc, bt - 0.05, 0.5], [(bx0 + 0.3 + bc) / 2, (4.02 + bt - 0.05) / 2, 0.5], 'liso', 0x4b3a2e);
  for (let i = 0; i < 14; i++){
    const z = 0.12 + i * 0.39;
    viga([bx0, by + 0.03], [bc, bt + 0.03], 0.09, z, z + 0.17, 'xy', i % 2 ? TEJA2 : 0x806957);
    viga([bx1, by + 0.03], [bc, bt + 0.03], 0.09, z, z + 0.17, 'xy', i % 2 ? TEJA2 : 0x806957);
  }
  viga([bx0 + 0.05, by - 0.03], [bc, bt - 0.05], 0.16, 0.05, 0.2, 'xy', MADERA2);
  viga([bx1 - 0.05, by - 0.03], [bc, bt - 0.05], 0.16, 0.05, 0.2, 'xy', MADERA2);
  caja(bc - 0.08, bc + 0.08, 4.0, bt, 0.08, 0.22, 'liso', MADERA);
  viga([bc, 4.1], [4.2, 4.78], 0.1, 0.1, 0.2, 'xy', MADERA);
  viga([bc, 4.1], [6.8, 4.78], 0.1, 0.1, 0.2, 'xy', MADERA);
  caja(bc - 0.12, bc + 0.12, bt - 0.05, bt + 0.12, 0.08, 5.5, 'liso', TEJA2);

  // ---------- "MI RANCHITO" LOGO, perpendicular to the facade ----------
  const lx = 7.2, lz = -0.05, ly = 5.3;
  caja(lx - 0.05, lx + 0.05, 3.95, 5.4, 0.2, 0.32, 'metal', 0x55565a);
  viga([lz - 0.85, ly - 0.95], [lz + 0.85, ly + 0.95], 0.17, lx - 0.06, lx + 0.06, 'zy', 0xe9e7e0);
  viga([lz + 0.85, ly - 0.95], [lz - 0.85, ly + 0.95], 0.17, lx - 0.06, lx + 0.06, 'zy', 0xe9e7e0);
  viga([lz + 0.62, ly + 0.69], [lz + 0.95, ly + 1.06], 0.36, lx - 0.06, lx + 0.06, 'zy', 0xe9e7e0);
  viga([lz - 0.62, ly + 0.69], [lz - 0.95, ly + 1.06], 0.32, lx - 0.06, lx + 0.06, 'zy', 0xe9e7e0);
  for (const s of [-1, 1]){
    for (let i = 0; i < 8; i++){
      const t0 = i * Math.PI / 4, tm = t0 + Math.PI / 8, t1 = t0 + Math.PI / 4;
      const pt = (r, t, d) => [lx + s * d, ly + r * Math.sin(t), lz + r * Math.cos(t)];
      cuad([lx + s * 0.07, ly, lz], pt(0.76, t0, 0.07), pt(0.76, tm, 0.07), pt(0.76, t1, 0.07), 'liso', 0xd9a04a);
      cuad([lx + s * 0.08, ly, lz], pt(0.64, t0, 0.08), pt(0.64, tm, 0.08), pt(0.64, t1, 0.08), 'liso', i < 4 ? 0x4f7fae : 0xa65b35);
    }
  }
  caja(lx - 0.1, lx + 0.1, ly - 0.36, ly + 0.2, lz - 1.2, lz + 1.2, 'liso', 0x2f4a78);
  aviso('der', lz - 1.17, lz + 1.17, ly - 0.33, ly + 0.17, lx + 0.112, 'MI RANCHITO', {fondo: 0x2f4a78, tinta: 0xf4f2ea});
  aviso('izq', lz - 1.17, lz + 1.17, ly - 0.33, ly + 0.17, lx - 0.112, 'MI RANCHITO', {fondo: 0x2f4a78, tinta: 0xf4f2ea});

  // ---------- UPPER OPEN TERRACE ----------
  caja(0.1, 2.6, 3.55, 3.75, 0.5, 5.5, 'liso', MADERA);
  caja(0.15, 2.4, 3.7, 4.75, 1.75, 1.82, 'liso', 0x8eaaa3);
  baranda('frente', 0.12, 2.5, 3.75, 0.6, {alto: 0.95, color: MADERA, cada: 0.25});
  rejilla(0.5, 8.5, 4.4, 6.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.3, a1 - 0.3, y0, y1, 5.5, {vidrio: 0x4d5558, marco: MADERA, nx: 2, ny: 2});
  });

  // Posts, trusses and braces
  const ux0 = 0.08, ux1 = 8.92, uc = 4.6, uy = 6.8, ut = 8.4;
  for (const z of [2.1, 3.8]){
    for (const x of [0.2, 2.9, 6.1, 8.45]){
      caja(x, x + 0.18, 3.5, uy, z, z + 0.18, 'liso', MADERA);
    }
    caja(0.12, 8.85, 6.62, 6.82, z - 0.02, z + 0.2, 'liso', MADERA2);
    caja(uc - 0.09, uc + 0.09, 6.7, ut - 0.05, z, z + 0.18, 'liso', MADERA);
    viga([ux0 + 0.08, uy - 0.05], [uc, ut - 0.1], 0.18, z, z + 0.18, 'xy', MADERA2);
    viga([ux1 - 0.08, uy - 0.05], [uc, ut - 0.1], 0.18, z, z + 0.18, 'xy', MADERA2);
    for (const s of [-1, 1]){
      viga([uc, 6.8], [uc + s * 1.5, 7.76], 0.12, z + 0.02, z + 0.16, 'xy', MADERA);
      viga([uc + s * 1.5, 7.76], [uc + s * 1.9, 6.8], 0.12, z + 0.02, z + 0.16, 'xy', MADERA);
      viga([uc + s * 1.9, 6.8], [uc + s * 2.9, 7.25], 0.12, z + 0.02, z + 0.16, 'xy', MADERA);
    }
    viga([0.3, 5.6], [1.4, 6.7], 0.12, z + 0.02, z + 0.16, 'xy', MADERA2);
    viga([3.0, 5.6], [1.9, 6.7], 0.12, z + 0.02, z + 0.16, 'xy', MADERA2);
    viga([3.0, 5.6], [4.1, 6.7], 0.12, z + 0.02, z + 0.16, 'xy', MADERA2);
    viga([6.2, 5.6], [5.1, 6.7], 0.12, z + 0.02, z + 0.16, 'xy', MADERA2);
    viga([8.5, 5.6], [7.4, 6.7], 0.12, z + 0.02, z + 0.16, 'xy', MADERA2);
  }
  // Longitudinal beams and side braces
  for (const x of [0.2, 8.45]){
    caja(x, x + 0.18, 6.6, 6.8, 1.8, 5.55, 'liso', MADERA2);
    viga([2.2, 5.3], [3.6, 6.65], 0.13, x + 0.02, x + 0.16, 'zy', MADERA);
    viga([5.5, 4.9], [4.0, 6.65], 0.13, x + 0.02, x + 0.16, 'zy', MADERA);
  }
  baranda('der', 2.2, 5.5, 3.95, 8.55, {alto: 0.95, color: MADERA2, cada: 0.25});

  // Upper gable roof
  const uz0 = 1.65, uz1 = 7.9;
  cuad([ux0, uy, uz0], [uc, ut, uz0], [uc, ut, uz1], [ux0, uy, uz1], 'liso', TEJA);
  cuad([ux1, uy, uz0], [uc, ut, uz0], [uc, ut, uz1], [ux1, uy, uz1], 'liso', TEJA);
  for (let i = 0; i < 16; i++){
    const z = uz0 + 0.01 + i * 0.39;
    const c = i % 2 ? TEJA2 : 0x7d6653;
    viga([ux0, uy + 0.03], [uc, ut + 0.03], 0.1, z, z + 0.18, 'xy', c);
    viga([ux1, uy + 0.03], [uc, ut + 0.03], 0.1, z, z + 0.18, 'xy', c);
  }
  caja(uc - 0.13, uc + 0.13, ut - 0.04, ut + 0.14, uz0, uz1, 'liso', TEJA2);
  // Tympanum closing the gable against the rear body
  cuad([0.2, 6.78, 5.5], [8.8, 6.78, 5.5], [uc, ut - 0.04, 5.5], [(0.2 + uc) / 2, (6.78 + ut - 0.04) / 2, 5.5], 'liso', 0x9b7440);

  // ---------- REAR ROOF, ridge parallel to the street ----------
  const rz0 = 5.2, rzc = 9.6, rz1 = 18.0, ry = 6.82, rt = 8.88;
  inclinado(0.05, 8.95, ry, rz0, rt, rzc, 'liso', TEJA);
  cuad([0.05, rt, rzc], [8.95, rt, rzc], [8.95, ry, rz1], [0.05, ry, rz1], 'liso', TEJA);
  for (let i = 0; i < 23; i++){
    const x = 0.06 + i * 0.395;
    const c = i % 2 ? TEJA2 : 0x7d6653;
    viga([rz0, ry + 0.03], [rzc, rt + 0.03], 0.08, x, x + 0.17, 'zy', c);
    viga([rz1, ry + 0.03], [rzc, rt + 0.03], 0.08, x, x + 0.17, 'zy', c);
  }
  caja(0.05, 8.95, rt - 0.06, 9.05, rzc - 0.14, rzc + 0.14, 'liso', TEJA2);
  for (const x of [0.12, 8.88]){
    cuad([x, 6.78, 5.5], [x, 6.78, 17.9], [x, rt - 0.02, rzc], [x, (6.96 + rt - 0.02) / 2, (5.5 + rzc) / 2], 'ladrillo', LADR);
  }

  // ---------- RIGHT SIDE OF REAR BODY ----------
  pano('der', 5.5, 8.0, 3.6, 6.75, 8.915, 'ladrillo', 0xa98350);
  ventana('der', 5.9, 7.3, 4.3, 6.1, 8.92, {vidrio: 0x7d8b90, marco: 0x9a9a94, nx: 2, ny: 2, saliente: 0.05});
  pano('der', 8.0, 17.9, 0, 6.75, 8.912, 'ladrillo', LADR);
  // Left party wall
  pano('izq', 5.5, 17.9, 0, 6.75, 0.09, 'ladrillo', LADR);

  // ---------- BACK ----------
  pano('fondo', 0.1, 8.9, 0, 6.78, 17.915, 'concreto', 0xb5a88f);
  rejilla(0.6, 8.4, 4.1, 6.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0, y1, 17.92, {vidrio: VID, marco: 0x8b8980, nx: 2});
  });
  ventana('fondo', 1.0, 3.0, 1.1, 2.6, 17.92, {vidrio: VID, marco: 0x8b8980, nx: 2});
  ventana('fondo', 6.0, 8.0, 1.1, 2.6, 17.92, {vidrio: VID, marco: 0x8b8980, nx: 2});
  caja(4.0, 5.0, 0, 2.3, 17.85, 17.98, 'metal', 0x4a4440);
}
