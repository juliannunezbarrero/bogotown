export const medidas = { ancho: 15.1, fondo: 25.8, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.1, D = 25.8;
  const ROJO = 0xb23a44, ROJO_OSC = 0x8f2c36, GRIS = 0x85877f, JUNTA = 0x686a64;
  const PANEL = 0xa3a3a0, MADERA = 0xb98f5c, FONDO_MAD = 0x4a3524;
  const ALU = 0xc4c8ca, OSCURO = 0x33393d, BLANCO = 0xf4f4f2;

  // ---------- Main volumes ----------
  caja(0.06, W - 0.06, 0, 12.3, 0, 23.8, 'concreto', GRIS);
  caja(0.06, W - 0.06, 0, 11.7, 23.8, D - 0.1, 'concreto', GRIS);
  techo(0.3, W - 0.3, 0.3, 23.6, 12.32, 'concreto', 0x8d8d88);
  techo(0.1, W - 0.1, 23.8, D - 0.15, 11.72, 'concreto', 0x8d8d88);

  // Parapets
  caja(0.03, 0.28, 12.3, 12.8, 0.3, 23.8, 'concreto', 0x92948d);
  caja(W - 0.28, W - 0.03, 12.3, 12.8, 0.3, 23.8, 'concreto', 0x92948d);
  caja(0.28, W - 0.28, 12.3, 12.8, 23.55, 23.8, 'concreto', 0x92948d);

  // Projecting upper floors
  caja(0.9, W, 5.6, 11.5, -0.7, 0, 'liso', OSCURO);

  // Red frame: left column with its side return, and top band
  caja(0, 0.9, 5.6, 11.5, -1.0, 0.3, 'liso', ROJO);
  caja(0, W, 11.5, 13.2, -1.0, 0.3, 'liso', ROJO);
  caja(0, W, 13.13, 13.2, -1.04, 0.34, 'metal', ROJO_OSC);
  cuad([0.9, 11.49, -1.0], [W, 11.49, -1.0], [W, 11.49, -0.7], [0.9, 11.49, -0.7], 'liso', ROJO_OSC);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.012, x + 0.012, 11.5, 13.12, -1.012, 'liso', ROJO_OSC);
  }
  for (const y of [7.6, 9.6, 11.5]) {
    pano('frente', 0, 0.9, y - 0.012, y + 0.012, -1.012, 'liso', ROJO_OSC);
  }

  // ---------- Sign band ----------
  caja(0.02, W, 3.9, 5.6, -1.0, 0, 'liso', PANEL);
  pano('izq', -1.0, 0.3, 3.9, 5.6, 0.005, 'liso', ROJO);
  pano('frente', 0.02, 1.0, 4.74, 4.76, -1.01, 'liso', 0x7d7e7c);
  cuad([0.02, 3.895, -1.0], [W, 3.895, -1.0], [W, 3.895, 0], [0.02, 3.895, 0], 'liso', 0x8c8c8a);
  pano('frente', 1.0, W, 4.12, 5.52, -1.015, 'liso', FONDO_MAD);
  const nl = 74, paso = (W - 1.0) / nl;
  for (let i = 0; i < nl; i++) {
    const x = 1.0 + i * paso;
    caja(x + 0.03, x + 0.145, 4.12, 5.52, -1.08, -1.0, 'liso', i % 3 === 1 ? 0xad8350 : MADERA);
  }

  // Raised white CHALLENGER letters
  const trazos = {
    C: [[0, 0.34, 0.08, 0.92], [0.1, 1, 0.76, 1], [0.1, 1, 0, 0.24]],
    H: [[0, 0.34, 0, 1], [0.66, 1, 0, 1], [0.34, 0.66, 0.38, 0.62]],
    A: [[0, 0.34, 0, 0.92], [0.66, 1, 0, 0.92], [0.1, 0.9, 0.76, 1], [0.34, 0.66, 0.28, 0.5]],
    L: [[0, 0.34, 0, 1], [0.34, 1, 0, 0.24]],
    E: [[0, 0.34, 0, 1], [0.34, 1, 0.78, 1], [0.34, 0.9, 0.39, 0.61], [0.34, 1, 0, 0.22]],
    N: [[0, 0.3, 0, 1], [0.7, 1, 0, 1]],
    G: [[0, 0.34, 0.08, 0.92], [0.1, 1, 0.76, 1], [0.1, 1, 0, 0.24], [0.68, 1, 0.24, 0.52], [0.52, 0.68, 0.36, 0.52]],
    R: [[0, 0.34, 0, 1], [0.34, 0.92, 0.78, 1], [0.68, 1, 0.52, 0.92], [0.34, 0.92, 0.36, 0.56]]
  };
  const palabra = 'CHALLENGER', lx = 4.8, lp = 0.68, lw = 0.61, ly = 4.32, lh = 1.0;
  for (let i = 0; i < palabra.length; i++) {
    const x = lx + i * lp, letra = palabra[i];
    for (const t of trazos[letra]) {
      caja(x + t[0] * lw, x + t[1] * lw, ly + t[2] * lh, ly + t[3] * lh, -1.2, -1.06, 'liso', BLANCO);
    }
    if (letra === 'N') {
      cuad([x + 0.02, ly + lh, -1.205], [x + 0.26, ly + lh, -1.205],
           [x + lw - 0.02, ly, -1.205], [x + lw - 0.26, ly, -1.205], 'liso', BLANCO);
    }
    if (letra === 'R') {
      cuad([x + 0.24, ly + 0.4, -1.205], [x + 0.46, ly + 0.4, -1.205],
           [x + lw + 0.02, ly, -1.205], [x + lw - 0.21, ly, -1.205], 'liso', BLANCO);
    }
  }

  // ---------- Curtain wall: 8 columns, 6 uneven rows ----------
  const gx0 = 0.9, nc = 8, cw = (W - gx0) / nc;
  const filas = [5.6, 6.4, 7.2, 8.1, 8.85, 9.95, 11.5];
  const tonos = [0x9aabb8, 0xa4b3be, 0x92a4b2, 0x9fafbb];
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < nc; i++) {
      pano('frente', gx0 + i * cw, gx0 + (i + 1) * cw, filas[j], filas[j + 1], -0.715,
        'vidrio', tonos[(i * 3 + j * 5) % 4]);
    }
  }
  for (let i = 0; i <= nc; i++) {
    const x = Math.min(W - 0.02, Math.max(gx0 + 0.02, gx0 + i * cw));
    caja(x - 0.018, x + 0.018, 5.6, 11.5, -0.745, -0.7, 'metal', OSCURO);
  }
  for (let j = 0; j < 7; j++) {
    const y = Math.min(11.48, Math.max(5.62, filas[j]));
    caja(gx0, W, y - 0.016, y + 0.016, -0.74, -0.7, 'metal', OSCURO);
  }

  // Open awning panes
  const abierta = (col, yTop, alto, sale, color) => {
    const a = gx0 + col * cw + 0.04, b = gx0 + (col + 1) * cw - 0.04;
    const yb = yTop - alto, zf = -0.72 - sale;
    pano('frente', a, b, yb, yTop, -0.73, 'liso', 0x23282b);
    cuad([a, yTop, -0.72], [b, yTop, -0.72], [b, yb, zf], [a, yb, zf], 'vidrio', color);
    caja(a, b, yb - 0.03, yb + 0.03, zf - 0.02, zf + 0.02, 'metal', 0xb9bdbe);
    for (const x of [a, b - 0.03]) {
      cuad([x, yTop, -0.72], [x + 0.03, yTop, -0.74], [x + 0.03, yb, zf - 0.01], [x, yb, zf - 0.01], 'metal', OSCURO);
      caja(x, x + 0.03, yb, yb + 0.03, zf, -0.7, 'metal', OSCURO);
    }
  };
  abierta(0, 9.95, 0.5, 0.42, 0x59636a);
  abierta(2, 9.95, 0.5, 0.42, 0xaebac2);
  abierta(2, 6.12, 0.45, 0.4, 0xc3ccd1);

  // ---------- Ground floor ----------
  // Timber slat wall on the left
  pano('frente', 0.06, 2.4, 0, 3.9, -0.015, 'liso', FONDO_MAD);
  for (let i = 0; i < 13; i++) {
    const x = 0.08 + i * 0.178;
    caja(x, x + 0.11, 0, 3.9, -0.1, 0, 'liso', i % 3 === 1 ? 0xad8350 : MADERA);
  }
  // Slats return around the corner
  pano('izq', 0, 0.6, 0, 3.9, 0.045, 'liso', FONDO_MAD);
  for (let i = 0; i < 3; i++) {
    caja(0, 0.06, 0, 3.9, 0.04 + i * 0.19, 0.15 + i * 0.19, 'liso', MADERA);
  }
  // Low black planter
  caja(0.5, 2.35, 0, 0.75, -0.5, 0, 'liso', 0x25272a);
  techo(0.56, 2.29, -0.44, -0.12, 0.76, 'liso', 0x3a3129);

  // Grey piers
  caja(2.4, 2.8, 0, 3.9, -0.22, 0, 'liso', 0x9b9f9f);
  caja(14.65, W, 0, 3.9, -0.22, 0, 'liso', 0x9b9f9f);

  // Roller shutter housing
  caja(2.8, 14.65, 3.5, 3.9, -0.3, 0, 'metal', 0x8b8f90);
  for (let i = 0; i < 4; i++) {
    pano('frente', 2.8, 14.65, 3.55 + i * 0.09, 3.57 + i * 0.09, -0.31, 'metal', 0x5f6466);
  }
  cuad([2.8, 3.495, -0.3], [14.65, 3.495, -0.3], [14.65, 3.495, 0], [2.8, 3.495, 0], 'metal', 0x6d7172);

  // Shopfront glazing, transoms above
  const VID = 0x39454b;
  caja(2.8, 14.65, 0, 0.12, -0.1, 0, 'liso', 0x9a9c9a);
  const mont = [2.8, 4.0, 5.2, 6.4, 9.4, 11.0, 12.6, 14.65];
  for (let i = 0; i < mont.length - 1; i++) {
    const a = mont[i], b = mont[i + 1];
    ventana('frente', a, b, 2.72, 3.5, -0.01, { vidrio: 0x30393e, marco: ALU, grosor: 0.06, saliente: 0.07, nx: i === 3 ? 2 : 1, ny: 1 });
    if (i !== 3) {
      ventana('frente', a, b, 0.12, 2.72, -0.01, { vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.07 });
    }
  }
  // Entrance: fixed sidelight and double glass door
  ventana('frente', 6.4, 7.4, 0.12, 2.72, -0.01, { vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.07 });
  ventana('frente', 7.4, 9.4, 0.05, 2.72, -0.01, { vidrio: 0x2a3338, marco: ALU, grosor: 0.08, saliente: 0.11, nx: 2, ny: 1 });
  caja(8.24, 8.28, 0.9, 1.7, -0.17, -0.01, 'metal', 0xdfe2e3);
  caja(8.52, 8.56, 0.9, 1.7, -0.17, -0.01, 'metal', 0xdfe2e3);
  // Street number
  aviso('frente', 6.6, 9.2, 2.92, 3.3, -0.1, 'AK 45 # 127 B 71', { fondo: 0x30393e, tinta: 0xd5d8d9 });
  // Small notices on the glass
  pano('frente', 6.65, 7.15, 1.0, 1.9, -0.03, 'liso', 0x2f4d86);
  pano('frente', 9.65, 9.95, 1.5, 1.9, -0.03, 'liso', 0xe6e8e8);

  // ---------- Left side: blank panelled concrete wall ----------
  for (let i = 1; i <= 9; i++) {
    const y = i * 1.23;
    pano('izq', 0.6, D - 0.1, y - 0.012, y + 0.012, 0.045, 'liso', JUNTA);
  }
  for (let i = 1; i <= 8; i++) {
    const z = 0.6 + i * 2.75;
    pano('izq', z - 0.012, z + 0.012, 0, 12.3, 0.043, 'liso', JUNTA);
  }
  for (const z of [6.1, 14.35]) {
    caja(0.01, 0.06, 0, 12.3, z - 0.07, z + 0.07, 'liso', 0xa9aaa3);
  }
  // Repair patches
  const parches = [[2.2, 10.2], [4.4, 8.9], [8.0, 9.6], [10.3, 7.6], [12.6, 10.4], [17.2, 8.4], [20.4, 10.0]];
  for (const q of parches) {
    pano('izq', q[0], q[0] + 0.45, q[1], q[1] + 0.22, 0.04, 'liso', 0x9d9e96);
  }

  // ---------- Right side: party wall ----------
  for (let i = 1; i <= 4; i++) {
    pano('der', 0.3, D - 0.1, i * 2.46 - 0.012, i * 2.46 + 0.012, W - 0.045, 'liso', JUNTA);
  }

  // ---------- Back ----------
  const zb = D - 0.1;
  for (const y of [4.0, 7.9]) {
    pano('fondo', 0.06, W - 0.06, y - 0.06, y + 0.06, zb + 0.01, 'liso', 0x74766f);
  }
  rejilla(0.8, W - 0.8, 4.4, 11.4, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1 - 0.4, zb, { vidrio: 0x71828c, marco: 0x4b5154, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0.1 });
  ventana('fondo', 1.5, 4.5, 1.4, 3.1, zb, { vidrio: 0x5d6b73, marco: 0x4b5154, nx: 3, ny: 1 });
  pano('fondo', 6.2, 9.4, 0, 3.2, zb + 0.02, 'metal', 0x7b8082);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 6.2, 9.4, i * 0.32 - 0.012, i * 0.32 + 0.012, zb + 0.03, 'metal', 0x5c6163);
  }
  pano('fondo', 11.2, 12.2, 0, 2.2, zb + 0.02, 'metal', 0x555b5e);

  // ---------- Rooftop equipment, hidden behind the parapet ----------
  for (let i = 0; i < 3; i++) {
    const x = 4.0 + i * 2.6;
    caja(x, x + 1.2, 12.3, 13.0, 15.5, 16.5, 'metal', 0xb4b8b8);
    techo(x + 0.2, x + 1.0, 15.65, 16.35, 13.01, 'metal', 0x53595b);
  }
  caja(10.8, 13.6, 12.3, 13.1, 19.5, 22.5, 'concreto', 0x8f918a);
}
