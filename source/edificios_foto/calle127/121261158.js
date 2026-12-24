export const medidas = { ancho: 13.0, fondo: 18.8, alto: 7.5 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAM = 0x98a5b0, LAM2 = 0x84919d, OSC = 0x252b33, BLANCO = 0xdcd9d0;
  const PIEDRA = 0x827d72, ROJO = 0x9a4f41, VID = 0x2b343b, MORADO = 0x6a2850;
  const HIERRO = 0x1c1c1e, MURO = 0xb3ada1, TEJA = 0x8d959a;

  // flat ring / disc facing the street
  const anillo = (cx, cy, r0, r1, z, mat, col, n) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], mat, col);
    }
  };

  // ===== LEFT VOLUME: ROY ALPHA =====
  const X0 = 0.05, X1 = 7.3, ZF = 0.25, ZB = 18.6;
  caja(X0, X1, 0, 2.05, 1.1, ZB, 'concreto', MURO);
  caja(X0, X1, 2.05, 5.75, ZF, ZB, 'liso', LAM);
  // raised end piers of the facade, with the open notch between them
  caja(X0, 0.7, 5.75, 6.6, ZF, 1.0, 'metal', LAM);
  caja(5.6, X1, 5.75, 6.6, ZF, 1.0, 'metal', LAM);
  // blank party wall and rear face
  pano('izq', 1.3, ZB, 0, 5.75, X0 - 0.01, 'concreto', MURO);
  pano('fondo', X0, X1, 0, 5.75, ZB + 0.01, 'concreto', MURO);

  // corrugated cladding ribs
  for (let i = 0; i <= 36; i++) {
    const x = 0.08 + i * 0.198;
    const enVentana = x > 0.6 && x < 6.6;
    const enHueco = x > 0.68 && x < 5.58;
    const y1 = enHueco ? 5.75 : 6.6;
    if (enVentana) {
      caja(x, x + 0.06, 2.05, 3.25, ZF - 0.04, ZF, 'metal', LAM2);
      caja(x, x + 0.06, 4.8, y1, ZF - 0.04, ZF, 'metal', LAM2);
    } else {
      caja(x, x + 0.06, 2.05, y1, ZF - 0.04, ZF, 'metal', LAM2);
    }
  }
  // edge trims
  caja(X0, X1, 2.0, 2.09, ZF - 0.06, 1.1, 'metal', 0x6d7780);
  caja(X0, 0.7, 6.54, 6.6, ZF - 0.05, 1.0, 'metal', 0xb8c0c6);
  caja(5.6, X1, 6.54, 6.6, ZF - 0.05, 1.0, 'metal', 0xb8c0c6);

  // truss across the notch
  caja(0.7, 5.6, 5.75, 5.9, 0.4, 0.9, 'liso', 0xd5d8d8);
  pano('frente', 0.7, 5.6, 5.9, 6.4, 0.9, 'liso', 0x323c46);
  pano('fondo', 0.7, 5.6, 5.9, 6.4, 0.92, 'liso', 0x323c46);
  caja(0.7, 5.6, 5.9, 5.97, 0.6, 0.7, 'metal', OSC);
  caja(0.7, 5.6, 6.4, 6.48, 0.6, 0.92, 'metal', OSC);
  const paso = 4.9 / 10;
  for (let i = 0; i < 10; i++) {
    const a = 0.7 + i * paso, b = a + paso;
    caja(a, a + 0.05, 5.97, 6.4, 0.62, 0.68, 'metal', OSC);
    const ya = i % 2 ? 6.38 : 5.95, yb = i % 2 ? 5.95 : 6.38;
    cuad([a, ya, 0.65], [b, yb, 0.65], [b, yb + 0.06, 0.65], [a, ya + 0.06, 0.65], 'metal', OSC);
  }

  // long dark window band
  ventana('frente', 0.65, 6.55, 3.3, 4.75, ZF, {vidrio: VID, marco: 0x40474d, grosor: 0.07, saliente: 0.07, nx: 5, ny: 1});

  // main lettering and gold disc
  caja(2.2, 5.45, 4.9, 5.6, 0.18, ZF, 'metal', LAM);
  aviso('frente', 2.2, 5.45, 4.92, 5.58, 0.17, 'ROY ALPHA', {fondo: LAM, tinta: 0x30343a});
  caja(5.78, 6.32, 4.98, 5.52, 0.18, ZF, 'metal', 0xb08c35);
  anillo(6.05, 5.25, 0.1, 0.4, 0.16, 'metal', 0xc79c38, 20);
  anillo(6.05, 5.25, 0.02, 0.1, 0.16, 'liso', 0x5a4a22, 10);
  anillo(6.05, 5.25, 0.24, 0.27, 0.15, 'liso', 0x8c6c24, 20);
  // small lettering, lower left
  caja(0.3, 2.3, 2.45, 3.1, 0.18, ZF, 'metal', LAM);
  aviso('frente', 0.3, 2.3, 2.77, 3.1, 0.17, 'ROY ALPHA S.A.', {fondo: LAM, tinta: 0x30343a});

  // vertical PELUQUERIA sign
  caja(6.62, 7.28, 2.0, 6.65, 0.05, ZF, 'liso', MORADO);
  pano('frente', 6.7, 7.2, 2.07, 6.58, 0.04, 'liso', 0x1d1920);
  const letras = 'PELUQUERÍA';
  for (let i = 0; i < 10; i++) {
    const yt = 6.55 - i * 0.445;
    aviso('frente', 6.73, 7.17, yt - 0.43, yt, 0.03, letras[i], {fondo: 0x1d1920, tinta: 0xf2f0ec});
  }

  // recessed ground floor
  caja(X0, 0.4, 0, 2.05, 0.35, 1.1, 'concreto', BLANCO);
  caja(7.05, X1, 0, 2.05, 0.35, 1.1, 'concreto', BLANCO);
  ventana('frente', 0.5, 2.6, 0.75, 1.95, 1.1, {vidrio: VID, marco: 0x33373a, nx: 3, ny: 1});
  ventana('frente', 2.75, 6.95, 0.75, 1.36, 1.1, {vidrio: VID, marco: 0x33373a, nx: 6, ny: 1});
  caja(2.7, 7.05, 1.38, 2.0, 0.98, 1.1, 'liso', 0xc9cbc8);
  for (let i = 0; i < 3; i++) {
    const cx = 3.4 + i * 1.45;
    aviso('frente', cx - 0.17, cx + 0.17, 1.5, 1.88, 0.97, 'R', {fondo: 0xc9cbc8, tinta: 0x25272a});
    anillo(cx, 1.69, 0.21, 0.27, 0.965, 'liso', 0xb03a38, 16);
    cuad([cx - 0.19, 1.85, 0.96], [cx - 0.15, 1.88, 0.96], [cx + 0.19, 1.53, 0.96], [cx + 0.15, 1.5, 0.96], 'liso', 0xb03a38);
  }
  // stone planter wall
  caja(2.6, 7.05, 0, 0.62, 0.45, 1.1, 'concreto', PIEDRA);
  caja(2.55, 7.05, 0.62, 0.7, 0.4, 1.1, 'concreto', 0x9a958a);
  caja(0.4, 2.6, 0, 0.4, 0.75, 1.1, 'concreto', PIEDRA);

  // low gabled metal roof behind the facade
  const xm = (X0 + X1) / 2, yr = 6.3;
  cuad([X0, 5.76, 1.0], [xm, yr, 1.0], [xm, yr, ZB], [X0, 5.76, ZB], 'metal', TEJA);
  cuad([X1, 5.76, 1.0], [xm, yr, 1.0], [xm, yr, ZB], [X1, 5.76, ZB], 'metal', TEJA);
  for (const z of [1.0, ZB]) {
    cuad([xm, 5.75, z], [X1, 5.75, z], [xm, yr, z], [X0, 5.75, z], 'metal', LAM2);
  }
  caja(xm - 0.12, xm + 0.12, 6.22, 6.36, 1.0, ZB, 'metal', 0x757d82);
  for (let i = 0; i < 4; i++) {
    const z = 2.6 + i * 4;
    caja(1.5, 2.7, 5.85, 6.45, z, z + 1.5, 'liso', 0xd3d8d8);
    caja(4.6, 5.8, 5.85, 6.45, z, z + 1.5, 'liso', 0xd3d8d8);
  }
  // thin mast at the left corner
  caja(0.3, 0.34, 6.55, 7.5, 0.6, 0.64, 'metal', 0x4a4d50);

  // ===== RIGHT VOLUME: PELUQUERIA =====
  const R0 = 7.3, R1 = 12.65, ZP = 3.2, ZW = 3.5, PISO = 0.9;
  caja(R0, R1, 0, 4.7, ZW, ZB, 'concreto', BLANCO);
  caja(R0, R1, 4.7, 6.0, 6.0, ZB, 'metal', LAM);
  for (let i = 0; i < 21; i++) {
    const x = R0 + 0.08 + i * 0.255;
    caja(x, x + 0.07, 5.45, 6.0, 5.96, 6.0, 'metal', LAM2);
  }
  caja(R0, R1, 5.96, 6.06, 5.92, ZB, 'metal', TEJA);
  // sloping metal roof over the entrance
  inclinado(R0, R1, 4.92, 2.9, 5.5, 6.0, 'metal', 0xa3adb4);
  for (let i = 0; i < 14; i++) {
    const x = R0 + 0.05 + i * 0.4;
    inclinado(x, x + 0.05, 4.94, 2.9, 5.52, 6.0, 'metal', LAM2);
  }
  cuad([R1, 4.68, 2.9], [R1, 4.68, 6.0], [R1, 5.5, 6.0], [R1, 4.92, 2.9], 'metal', LAM);

  // fascia with signs
  caja(R0, R1, 3.65, 4.9, 2.9, ZW, 'liso', 0xe3dfd8);
  caja(R0, R1, 4.84, 4.93, 2.84, 2.95, 'metal', 0x9aa3a9);
  caja(R0, R1, 3.6, 3.67, 2.86, 2.95, 'liso', MORADO);
  aviso('frente', 7.9, 12.0, 4.27, 4.82, 2.89, 'Peluquería', {fondo: 0xe3dfd8, tinta: 0x77736f});
  aviso('frente', 7.9, 12.0, 3.7, 4.25, 2.89, 'Rizos y Lisos', {fondo: 0xe3dfd8, tinta: 0x7a2348});

  // stucco front with two arches
  caja(R0, R1, 0, PISO, 3.0, ZW, 'concreto', PIEDRA);
  caja(R0, 7.7, PISO, 3.65, ZP, ZW, 'concreto', BLANCO);
  caja(9.6, 10.0, PISO, 3.65, ZP, ZW, 'concreto', BLANCO);
  caja(12.2, R1, PISO, 3.65, ZP, ZW, 'concreto', BLANCO);
  caja(7.7, 9.6, 3.35, 3.65, ZP, ZW, 'concreto', BLANCO);
  caja(10.0, 12.2, 3.35, 3.65, ZP, ZW, 'concreto', BLANCO);
  caja(7.7, 9.6, PISO, 1.4, ZP, ZW, 'concreto', BLANCO);

  const arco = (a0, a1) => {
    const cx = (a0 + a1) / 2, r = (a1 - a0) / 2, n = 12;
    const f = t => [cx - r * Math.cos(t), 2.55 + 0.74 * Math.sin(t)];
    for (let i = 0; i < n; i++) {
      const p = f(Math.PI * i / n), q = f(Math.PI * (i + 1) / n);
      cuad([p[0], p[1], ZP], [q[0], q[1], ZP], [q[0], 3.36, ZP], [p[0], 3.36, ZP], 'concreto', BLANCO);
      cuad([p[0], p[1], ZP], [q[0], q[1], ZP], [q[0], q[1], ZW], [p[0], p[1], ZW], 'concreto', 0xc4c0b6);
    }
  };
  arco(7.7, 9.6);
  arco(10.0, 12.2);
  ventana('frente', 7.7, 9.6, 1.4, 3.35, ZW, {vidrio: VID, marco: HIERRO, nx: 2, ny: 2});
  ventana('frente', 10.0, 12.2, PISO, 3.35, ZW, {vidrio: 0x23282b, marco: HIERRO, nx: 2, ny: 1});

  // wrought-iron grilles
  for (let i = 1; i < 12; i++) {
    const x = 7.7 + i * 1.9 / 12;
    caja(x - 0.012, x + 0.012, 1.4, 3.35, 3.34, 3.365, 'metal', HIERRO);
  }
  for (let i = 1; i < 15; i++) {
    const x = 10.0 + i * 2.2 / 15;
    caja(x - 0.012, x + 0.012, PISO, 3.35, 3.34, 3.365, 'metal', HIERRO);
  }
  for (const y of [1.9, 2.6]) caja(7.7, 9.6, y, y + 0.04, 3.33, 3.37, 'metal', HIERRO);
  for (const y of [1.0, 1.9, 2.6]) caja(10.0, 12.2, y, y + 0.05, 3.33, 3.37, 'metal', HIERRO);
  caja(11.07, 11.13, PISO, 3.35, 3.32, 3.38, 'metal', HIERRO);

  // red entrance steps with pale nosings
  for (let i = 0; i < 5; i++) {
    const z = 1.35 + i * 0.34, y = 0.18 * (i + 1);
    caja(9.6, 12.4, 0, y - 0.04, z, 3.0, 'ladrillo', ROJO);
    caja(9.6, 12.4, y - 0.04, y, z - 0.03, i === 4 ? ZP : 3.0, 'liso', i === 4 ? ROJO : 0xa86252);
  }
  // terraced stone planters beside the steps
  caja(R0, 9.6, 0, 0.45, 1.4, 3.0, 'concreto', PIEDRA);
  caja(R0, 9.6, 0.45, 0.8, 2.0, 3.0, 'concreto', PIEDRA);
  caja(R0, 9.6, 0.8, 1.1, 2.55, 3.2, 'concreto', 0x8f897d);
  techo(R0 + 0.12, 9.48, 1.5, 1.98, 0.46, 'concreto', 0x4c5a34);
  techo(R0 + 0.12, 9.48, 2.1, 2.53, 0.81, 'concreto', 0x4c5a34);
  caja(12.4, R1, 0, 1.0, 1.4, 3.2, 'concreto', PIEDRA);

  // ===== REAR =====
  rejilla(0.6, 6.8, 3.2, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB + 0.01, {vidrio: VID, marco: 0x50565a, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  rejilla(7.7, 12.3, 1.2, 2.7, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x50565a, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.1});
  caja(2.9, 4.0, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x555b5f);
}
