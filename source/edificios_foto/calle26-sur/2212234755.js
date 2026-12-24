export const medidas = { ancho: 73.4, fondo: 76.2, alto: 39.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x9d978e, FIN = 0x8f8a83, JUNTA = 0x77726b, LOSA = 0x85827d;
  const VID = 0x6f8ea3, VIDT = 0x4f749c, AZUL = 0x31558f, MARCO = 0x4a5157, OSC = 0x3c4146;
  const L = 42.95, R = 73.25, A = 45.75, B = 70.45;
  const ZF = 2.2, ZV = 2.5, ZT = 5.6, ZB = 34.7;
  const TOP = 37.4, SOF = 36.2, PISO = 30, PAR = 31;
  const filaTop = k => 29.15 - 3.3 * k;
  const ALTV = 1.55;

  // ---------- Main tower massing ----------
  caja(L, R, 4.2, PISO, ZV, ZB, 'concreto', PIEDRA);
  caja(L, R, 0, 4.2, 5, ZB, 'concreto', PIEDRA);
  caja(L, A, 0, 4.2, ZV, 5, 'concreto', FIN);
  caja(B, R, 0, 4.2, ZV, 5, 'concreto', FIN);
  caja(L, R, PISO, SOF, ZT, ZB, 'concreto', PIEDRA);
  caja(L, A, PISO, SOF, ZV, ZT, 'concreto', FIN);
  caja(B, R, PISO, SOF, ZV, ZT, 'concreto', FIN);

  // Splayed full-height side fins
  cuad([L, 0, 0], [A, 0, ZV], [A, SOF, ZV], [L, SOF, 0], 'concreto', FIN);
  cuad([R, 0, 0], [B, 0, ZV], [B, SOF, ZV], [R, SOF, 0], 'concreto', FIN);
  pano('izq', 0, ZV, 0, SOF, L, 'concreto', FIN);
  pano('der', 0, ZV, 0, SOF, R, 'concreto', FIN);

  // Stone coursing on fins and blank ends of the side walls
  const ox = 0.015, oz = 0.02;
  for (let y = 0.66; y < SOF - 0.2; y += 0.66) {
    cuad([L + 0.05 + ox, y, 0.045 - oz], [A - 0.08 + ox, y, ZV - 0.07 - oz],
         [A - 0.08 + ox, y + 0.035, ZV - 0.07 - oz], [L + 0.05 + ox, y + 0.035, 0.045 - oz], 'liso', JUNTA);
    cuad([R - 0.05 - ox, y, 0.045 - oz], [B + 0.08 - ox, y, ZV - 0.07 - oz],
         [B + 0.08 - ox, y + 0.035, ZV - 0.07 - oz], [R - 0.05 - ox, y + 0.035, 0.045 - oz], 'liso', JUNTA);
    pano('izq', 0.05, 8.6, y, y + 0.035, L - 0.015, 'liso', JUNTA);
    pano('der', 0.05, 8.6, y, y + 0.035, R + 0.015, 'liso', JUNTA);
  }
  for (let z = 1.7; z < 8.7; z += 1.7) {
    pano('izq', z, z + 0.03, 0, SOF, L - 0.015, 'liso', JUNTA);
    pano('der', z, z + 0.03, 0, SOF, R + 0.015, 'liso', JUNTA);
  }

  // ---------- Front: eight ribbon-window storeys ----------
  const nP = 20, paso = (B - A) / nP;
  for (let k = 0; k < 8; k++) {
    const t = filaTop(k), b = t - ALTV;
    ventana('frente', A, B, b, t, ZV, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: nP, ny: 1});
    // occasional deep-blue panes, as in the photos
    for (let i = 0; i < nP; i++) {
      if ((i * 7 + k * 5) % 17 === 3) {
        pano('frente', A + i * paso + 0.06, A + (i + 1) * paso - 0.06, b + 0.08, t - 0.08, ZV - 0.05, 'vidrio', AZUL);
      }
    }
    // spandrel above this ribbon
    const s1 = k === 0 ? PAR : filaTop(k - 1) - ALTV;
    caja(A, B, t, s1, ZF, ZV, 'concreto', PIEDRA);
    for (let j = 1; j < 3; j++) {
      const y = t + (s1 - t) * j / 3;
      pano('frente', A, B, y, y + 0.03, ZF - 0.012, 'liso', JUNTA);
    }
    for (let i = 1; i < 10; i++) {
      const x = A + i * (B - A) / 10;
      pano('frente', x, x + 0.025, t, s1, ZF - 0.012, 'liso', JUNTA);
    }
  }
  caja(A, B, 4.0, filaTop(7) - ALTV, ZF, ZV, 'concreto', PIEDRA);

  // Sign and emblem on the terrace parapet
  aviso('frente', 64.1, 67.6, 29.5, 30.85, ZF - 0.04, 'sura', {fondo: PIEDRA, tinta: 0xf2f2ee});
  for (let i = 0; i < 4; i++) {
    const y = 29.65 + i * 0.27, z = ZF - 0.05;
    cuad([67.75 + i * 0.06, y + 0.12, z], [68.6 - i * 0.05, y, z],
         [68.75 - i * 0.05, y + 0.12, z], [67.85 + i * 0.06, y + 0.24, z], 'liso', 0xe6e6e0);
  }

  // ---------- Recessed double-height terrace ----------
  const cols = [48.2, 55.45, 62.75];
  baranda('frente', A, B, PAR, ZF + 0.15, {alto: 0.45, color: 0x596066, cada: 1.2});
  const bordes = [A, 48.2, 55.45, 62.75, 69.3];
  for (let i = 0; i < 4; i++) {
    const a = bordes[i] + 0.05, b = bordes[i + 1] - 0.05;
    const n = i === 0 ? 2 : 6;
    ventana('frente', a, b, PISO + 0.1, 35.1, ZT, {vidrio: VIDT, marco: OSC, grosor: 0.08, saliente: 0.08, nx: n, ny: 2});
  }
  caja(A, B, 35.15, SOF, ZT - 0.35, ZT, 'liso', OSC);
  pano('frente', 69.3, B, PISO, 35.15, ZT - 0.02, 'liso', OSC);

  function columna(cx, cz, r, y0, y1) {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
      const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], 'concreto', 0x99958e);
    }
  }
  for (const c of cols) {
    columna(c, 3.5, 0.6, PISO, SOF);
    columna(c, 3.5, 0.6, 0, 4.2);
  }

  // ---------- Roof with open pergola along the front ----------
  caja(L, R, SOF, TOP, 0, 0.85, 'concreto', LOSA);
  caja(L, A, SOF, TOP, 0.85, 3.1, 'concreto', LOSA);
  caja(B, R, SOF, TOP, 0.85, 3.1, 'concreto', LOSA);
  caja(L, R, SOF, TOP, 3.1, ZB, 'concreto', LOSA);
  const nr = 14, pr = (B - A) / nr;
  for (let i = 1; i < nr; i++) {
    const x = A + i * pr;
    caja(x - 0.28, x + 0.28, SOF, TOP - 0.15, 0.85, 3.1, 'concreto', 0x77756f);
  }
  pano('frente', L, R, 36.75, 36.79, -0.015, 'liso', JUNTA);
  for (let i = 1; i < 12; i++) {
    const x = L + i * (R - L) / 12;
    pano('frente', x, x + 0.03, SOF, TOP, -0.015, 'liso', JUNTA);
  }
  techo(L + 0.4, R - 0.4, 3.6, ZB - 0.4, TOP + 0.02, 'liso', 0x8b8a86);
  caja(53, 64, TOP, 39.2, 17, 27, 'concreto', 0x8d8982);
  pano('frente', 55, 62, 37.8, 38.8, 16.98, 'metal', 0x656a6d);
  caja(66, 69, TOP, 38.7, 20, 24, 'metal', 0x9a9d9e);
  caja(48, 50.5, TOP, 38.6, 20, 23, 'metal', 0x9a9d9e);
  for (const x of [47, 67.4]) {
    caja(x, x + 0.07, TOP, 38.9, 0.4, 0.47, 'metal', 0x55595c);
    caja(x - 0.25, x + 0.32, 38.3, 38.36, 0.4, 0.47, 'metal', 0x55595c);
  }

  // ---------- Ground floor: recessed glazed lobby ----------
  for (let i = 0; i < 4; i++) {
    const a = bordes[i] + 0.1, b = (i === 3 ? B : bordes[i + 1]) - 0.1;
    if (i === 2) continue;
    ventana('frente', a, b, 0.3, 3.7, 5, {vidrio: 0x46565f, marco: OSC, grosor: 0.08, saliente: 0.06, nx: i === 0 ? 2 : 5, ny: 2});
  }
  ventana('frente', 55.55, 57.4, 0.3, 3.7, 5, {vidrio: 0x46565f, marco: OSC, nx: 1, ny: 2});
  ventana('frente', 57.5, 59.1, 0.02, 2.7, 5, {vidrio: 0x54666f, marco: 0x2b2f32, grosor: 0.09});
  ventana('frente', 59.1, 60.7, 0.02, 2.7, 5, {vidrio: 0x54666f, marco: 0x2b2f32, grosor: 0.09});
  ventana('frente', 57.5, 60.7, 2.8, 3.7, 5, {vidrio: 0x46565f, marco: OSC, nx: 2});
  ventana('frente', 60.8, 62.65, 0.3, 3.7, 5, {vidrio: 0x46565f, marco: OSC, nx: 1, ny: 2});
  caja(57, 61.2, 2.72, 2.86, 3.6, 5, 'metal', 0x6b7073);

  // ---------- Tower sides and back ----------
  for (let k = 0; k < 8; k++) {
    const t = filaTop(k), b = t - ALTV;
    ventana('izq', 9, 32.5, b, t, L, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 12});
    ventana('der', 9, 32.5, b, t, R, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 12});
    pano('izq', 8.7, ZB, t + 0.85, t + 0.89, L - 0.012, 'liso', JUNTA);
    pano('der', 8.7, ZB, t + 0.85, t + 0.89, R + 0.012, 'liso', JUNTA);
    if (b > 13) {
      ventana('fondo', 45.5, 70.7, b, t, ZB, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 12});
    }
  }
  ventana('izq', 9, 32.5, 31.2, 34.8, L, {vidrio: VIDT, marco: MARCO, nx: 10, ny: 2});
  ventana('der', 9, 32.5, 31.2, 34.8, R, {vidrio: VIDT, marco: MARCO, nx: 10, ny: 2});
  ventana('fondo', 45.5, 70.7, 31.2, 34.8, ZB, {vidrio: VIDT, marco: MARCO, nx: 10, ny: 2});
  ventana('der', 9, 32.5, 0.8, 3.4, R, {vidrio: 0x46565f, marco: OSC, nx: 8});
  ventana('izq', 9, 32.5, 0.8, 3.4, L, {vidrio: 0x46565f, marco: OSC, nx: 8});

  // ---------- Lower rear volumes following the lot ----------
  const H = 12.4, ZW = 60.3, ZE = 76.0;
  caja(L, R, 0, H, ZB, ZW, 'concreto', PIEDRA);
  caja(38.15, L, 0, H, 47.5, ZW, 'concreto', PIEDRA);
  caja(7.1, R, 0, H, ZW, ZE, 'concreto', PIEDRA);

  function muro(p, q, nx, nz) {
    cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], H, q[1]], [p[0], H, p[1]], 'concreto', PIEDRA);
    const e = 0.03, m = (u, y) => [p[0] + (q[0] - p[0]) * u + nx * e, y, p[1] + (q[1] - p[1]) * u + nz * e];
    for (let k = 0; k < 3; k++) {
      const y0 = 1.3 + k * 4;
      cuad(m(0.06, y0), m(0.94, y0), m(0.94, y0 + 1.8), m(0.06, y0 + 1.8), 'vidrio', VID);
    }
  }
  muro([L, ZB], [39.7, 41.6], -0.9, -0.42);
  muro([39.7, 41.6], [38.15, 47.5], -0.97, -0.25);
  cuad([L, H, ZB], [39.7, H, 41.6], [38.15, H, 47.5], [L, H, 47.5], 'liso', 0x8b8a86);

  muro([0.12, ZW], [0.2, 68.9], -1, 0);
  muro([0.2, 68.9], [1.7, 72.2], -0.91, 0.41);
  muro([1.7, 72.2], [4.3, 74.8], -0.71, 0.71);
  muro([4.3, 74.8], [7.1, ZE], -0.39, 0.92);
  pano('frente', 0.12, 7.1, 0, H, ZW, 'concreto', PIEDRA);
  cuad([7.1, H, ZW], [0.12, H, ZW], [0.2, H, 68.9], [1.7, H, 72.2], 'liso', 0x8b8a86);
  cuad([7.1, H, ZW], [1.7, H, 72.2], [4.3, H, 74.8], [7.1, H, ZE], 'liso', 0x8b8a86);

  for (let k = 0; k < 3; k++) {
    const y0 = 1.3 + k * 4, y1 = y0 + 1.8;
    const o = {vidrio: VID, marco: MARCO, grosor: 0.06};
    ventana('frente', 1.5, 36.5, y0, y1, ZW, {...o, nx: 14});
    ventana('fondo', 9, 71, y0, y1, ZE, {...o, nx: 20});
    ventana('der', 37, 74, y0, y1, R, {...o, nx: 14});
    ventana('izq', 48.5, 59.3, y0, y1, 38.15, {...o, nx: 5});
  }

  // Roof finish, parapets and equipment of the rear volumes
  techo(L, R - 0.3, ZB, ZE - 0.3, H + 0.02, 'liso', 0x8b8a86);
  techo(7.1, L, ZW + 0.3, ZE - 0.3, H + 0.02, 'liso', 0x8b8a86);
  caja(R - 0.3, R, H, H + 0.8, ZB, ZE, 'concreto', LOSA);
  caja(7.1, R - 0.3, H, H + 0.8, ZE - 0.3, ZE, 'concreto', LOSA);
  caja(0.15, 38.15, H, H + 0.8, ZW, ZW + 0.3, 'concreto', LOSA);
  caja(38.15, 38.45, H, H + 0.8, 47.5, ZW + 0.3, 'concreto', LOSA);
  caja(52, 58, H, H + 1.8, 48, 53, 'metal', 0x9a9d9e);
  caja(62, 66, H, H + 1.6, 64, 69, 'metal', 0x9a9d9e);
}
