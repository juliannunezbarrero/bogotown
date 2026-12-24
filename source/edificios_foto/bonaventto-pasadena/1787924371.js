export const medidas = { ancho: 27, fondo: 8.9, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x4a93bd, AZUL2 = 0x3d80a8, BLANCO = 0xe6e5e0, JUNTA = 0x877b67;
  const VID = 0x59656a, MARCO = 0xc9cac6, GRIS = 0x9aa3a9, TEJA = 0x99948b, ZOC = 0x6b4a45;
  const R = 26.6;
  const h = (a, b) => {
    const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };

  // ---------- Main volume ----------
  caja(7.1, R, 0, 6.5, 1.3, 8.8, 'liso', AZUL);

  // Flat blue front, with a recessed panel
  caja(7.1, 9.5, 0, 6.5, 0.3, 1.3, 'liso', AZUL);
  caja(10.9, 14.2, 0, 6.5, 0.3, 1.3, 'liso', AZUL);
  caja(9.5, 10.9, 0, 0.8, 0.3, 1.3, 'liso', AZUL);
  caja(9.5, 10.9, 3.2, 6.5, 0.3, 1.3, 'liso', AZUL);
  caja(9.5, 10.9, 0.8, 3.2, 0.6, 1.3, 'liso', AZUL2);
  caja(7.1, 14.2, 0, 0.25, 0.26, 0.3, 'liso', ZOC);

  // Upper left window and narrow ground floor window
  ventana('frente', 7.7, 9.2, 4.4, 6.2, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(7.55, 9.35, 4.25, 4.4, 0.1, 0.3, 'liso', BLANCO);
  ventana('frente', 7.6, 8.5, 0.9, 2.9, 0.3, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  caja(7.5, 8.6, 0.78, 0.9, 0.15, 0.3, 'liso', AZUL2);

  // Corner windows: front panes plus chamfered side
  cuad([14.2, 0, 0.3], [14.8, 0, 0.9], [14.8, 6.5, 0.9], [14.2, 6.5, 0.3], 'liso', AZUL);
  const chaflan = (t0, t1, y0, y1, s, mat, col) => {
    const q = s * 0.7071;
    const P = (t, y) => [14.2 + 0.6 * t + q, y, 0.3 + 0.6 * t - q];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
  };
  for (const [y0, ym, y1] of [[0.55, 2.2, 3.12], [4.45, 5.7, 6.35]]) {
    ventana('frente', 12.1, 14.18, y0, ym, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', 12.1, 14.18, ym, y1, 0.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    chaflan(0.02, 0.98, y0, y1, 0.02, 'metal', MARCO);
    chaflan(0.1, 0.9, y0 + 0.07, ym - 0.04, 0.035, 'vidrio', VID);
    chaflan(0.1, 0.9, ym + 0.04, y1 - 0.07, 0.035, 'vidrio', VID);
    caja(12.0, 14.2, y0 - 0.08, y0, 0.22, 0.3, 'liso', BLANCO);
  }

  // Curved blue volume
  const C = (t, y, s) => [16.35 - (1.55 + s) * Math.cos(t), y, 1.3 - (1.15 + s) * Math.sin(t)];
  const tIni = 0.3, N = 18;
  for (let i = 0; i < N; i++) {
    const a = tIni + (Math.PI - tIni) * i / N;
    const b = tIni + (Math.PI - tIni) * (i + 1) / N;
    cuad(C(a, 0, 0), C(b, 0, 0), C(b, 6.5, 0), C(a, 6.5, 0), 'liso', AZUL);
    cuad(C(a, 0, 0.02), C(b, 0, 0.02), C(b, 0.2, 0.02), C(a, 0.2, 0.02), 'liso', ZOC);
  }
  const curvo = (a, b, y0, y1, s, mat, col) =>
    cuad(C(a, y0, s), C(b, y0, s), C(b, y1, s), C(a, y1, s), mat, col);
  curvo(1.86, 2.13, 1.55, 4.35, 0.035, 'metal', 0xa9a79f);
  for (const [y0, y1] of [[1.62, 2.1], [2.14, 2.62], [2.66, 3.18], [3.78, 4.28]])
    curvo(1.9, 2.09, y0, y1, 0.05, 'vidrio', VID);

  // ---------- Stone volume ----------
  caja(20.8, R, 0, 6.5, 0.4, 1.3, 'concreto', JUNTA);
  caja(17.9, 20.8, 3.75, 6.5, 0.4, 1.3, 'concreto', JUNTA);
  caja(20.8, R, 0, 4.2, 0, 0.4, 'concreto', JUNTA);
  caja(17.9, 20.8, 3.75, 4.2, 0, 0.4, 'concreto', JUNTA);
  caja(17.9, 21.0, 4.2, 6.2, 0, 0.4, 'concreto', 0xa99b81);
  caja(21.55, 24.9, 4.2, 6.2, 0, 0.4, 'concreto', 0xa99b81);
  caja(25.45, R, 4.2, 6.2, 0, 0.4, 'concreto', 0xa99b81);
  caja(17.9, R, 6.2, 6.5, 0, 0.4, 'concreto', JUNTA);
  ventana('frente', 21.0, 21.55, 4.2, 6.2, 0.4, {vidrio: VID, marco: 0xa8a69d, grosor: 0.05});
  ventana('frente', 24.9, 25.45, 4.2, 6.2, 0.4, {vidrio: VID, marco: 0xa8a69d, grosor: 0.05});

  // Irregular ashlar cladding
  const tonos = [0xc9bca2, 0xc2b59b, 0xd0c4ac, 0xbdb096, 0xc7b99c, 0xcbbfa8];
  const tono = (a, b) => {
    const v = h(a + 7, b + 13);
    if (v > 0.96) return 0xc9a26c;
    if (v > 0.93) return 0xaea48f;
    return tonos[Math.floor(v * 6.4) % 6];
  };
  const filas = [0, 0.42, 0.78, 1.22, 1.6, 2.0, 2.4, 2.82, 3.2, 3.75, 4.2, 4.6, 5.0, 5.45, 5.8, 6.2, 6.5];
  const g = 0.011;
  for (let r = 0; r < filas.length - 1; r++) {
    const y0 = filas[r], y1 = filas[r + 1];
    const tramos = y0 >= 4.19 && y1 <= 6.21
      ? [[17.9, 21.0], [21.55, 24.9], [25.45, R]]
      : [[y0 < 3.74 ? 20.8 : 17.9, R]];
    let k = 0;
    for (const [xa, xb] of tramos) {
      let x = xa;
      while (x < xb - 0.01) {
        let w = 0.32 + 0.36 * h(r, k);
        if (xb - x - w < 0.25) w = xb - x;
        if (h(r + 40, k) > 0.8) {
          const ym = y0 + (y1 - y0) * (0.4 + 0.2 * h(r, k + 90));
          caja(x + g, x + w - g, y0 + g, ym - g, -0.03, 0, 'concreto', tono(r, k));
          caja(x + g, x + w - g, ym + g, y1 - g, -0.03, 0, 'concreto', tono(r + 20, k));
        } else {
          caja(x + g, x + w - g, y0 + g, y1 - g, -0.03, 0, 'concreto', tono(r, k));
        }
        x += w;
        k++;
      }
    }
    // Stone return inside the entrance recess
    if (y1 <= 3.21) {
      const zm = 0.4 + 0.5 * h(r, 200);
      pano('izq', 0.01, zm - g, y0 + g, y1 - g, 20.785, 'concreto', tono(r, 201));
      pano('izq', zm + g, 1.24, y0 + g, y1 - g, 20.785, 'concreto', tono(r, 202));
    }
  }
  // Rough projecting stones
  for (const [x, y, w, a] of [
    [19.35, 4.85, 0.24, 0.55], [23.15, 5.8, 0.5, 0.36], [24.05, 3.85, 0.34, 0.32],
    [21.25, 2.22, 0.34, 0.33], [26.05, 5.75, 0.25, 0.5], [23.5, 0.05, 0.48, 0.33],
    [25.6, 1.15, 0.36, 0.36]
  ]) {
    caja(x, x + w, y, y + a, -0.08, 0, 'concreto', 0x8c7658);
    caja(x + 0.05, x + w - 0.07, y + 0.06, y + a - 0.08, -0.12, -0.08, 'concreto', 0x9d8564);
  }
  caja(20.755, 20.8, 1.95, 2.35, 0.35, 0.7, 'concreto', 0x8c7658);

  aviso('frente', 20.88, 21.22, 2.58, 2.74, -0.05, '48 - 81', {fondo: 0x1f4a3d, tinta: 0xffffff});
  caja(26.15, 26.55, 2.75, 3.0, -0.05, -0.02, 'metal', 0x23594a);

  // ---------- Entrance ----------
  caja(17.7, 20.8, 0, 0.45, 0.4, 1.3, 'concreto', 0xb5afa2);
  caja(17.6, 20.8, 0, 0.3, 0.08, 0.4, 'concreto', 0xaaa497);
  caja(17.5, 20.8, 0, 0.15, -0.24, 0.08, 'concreto', 0xa19b8f);
  caja(17.9, 20.8, 0.45, 3.2, 1.22, 1.3, 'metal', MARCO);
  const DV = 0x3d443f;
  const puertas = [[17.97, 18.55, 5], [18.65, 20.05, 9], [20.15, 20.73, 5]];
  for (const [a, b, n] of puertas) {
    ventana('frente', a, b, 0.52, 2.76, 1.22, {vidrio: DV, marco: 0xd5d6d3, grosor: 0.08});
    ventana('frente', a, b, 2.82, 3.14, 1.22, {vidrio: DV, marco: 0xd5d6d3, grosor: 0.05});
    for (let i = 1; i < n; i++) {
      const x = a + 0.08 + (b - a - 0.16) * i / n;
      caja(x - 0.01, x + 0.01, 0.58, 2.7, 1.17, 1.22, 'metal', 0xcfd0cc);
    }
    for (const y of [0.95, 2.3])
      caja(a + 0.06, b - 0.06, y, y + 0.03, 1.165, 1.22, 'metal', 0xcfd0cc);
  }
  caja(18.67, 18.74, 1.5, 1.62, 1.1, 1.22, 'metal', 0x8b8d8c);

  // ---------- White canopy ----------
  caja(11.6, 20.95, 3.2, 3.75, -0.6, 1.3, 'liso', BLANCO);
  for (const x of [12.5, 19.2]) caja(x, x + 0.24, 3.1, 3.2, 0, 0.2, 'metal', 0x5a2925);

  // ---------- Main roof ----------
  caja(7.1, 26.9, 6.5, 7.1, -0.7, 8.9, 'liso', BLANCO);
  caja(7.1, 26.9, 7.06, 7.14, -0.75, -0.7, 'metal', 0xb9b9b5);
  inclinado(7.1, 26.9, 7.1, -0.7, 7.9, 4.1, 'concreto', TEJA);
  cuad([7.1, 7.1, 8.9], [26.9, 7.1, 8.9], [26.9, 7.9, 4.1], [7.1, 7.9, 4.1], 'concreto', TEJA);
  for (const x of [7.1, 26.9]) {
    cuad([x, 7.1, -0.7], [x, 7.1, 4.1], [x, 7.9, 4.1], [x, 7.5, 1.7], 'liso', BLANCO);
    cuad([x, 7.1, 4.1], [x, 7.1, 8.9], [x, 7.5, 6.5], [x, 7.9, 4.1], 'liso', BLANCO);
  }
  // Fine joints on the fascia
  for (let x = 7.5; x < 26.8; x += 0.4)
    pano('frente', x, x + 0.012, 6.52, 7.04, -0.71, 'liso', 0xc6c5bf);

  // ---------- Garage wing with gable ----------
  caja(0, 7.1, 0, 5.3, 0, 6.35, 'liso', AZUL);
  for (const z of [0, 6.35]) {
    cuad([0, 5.3, z], [3, 5.3, z], [3, 6.6, z], [0, 5.9, z], 'liso', AZUL);
    cuad([3, 5.3, z], [7.1, 5.3, z], [7.1, 5.5, z], [3, 6.6, z], 'liso', AZUL);
  }
  pano('izq', 0, 6.35, 5.3, 5.9, 0, 'liso', AZUL);
  pano('izq', 0, 6.35, 0, 5.3, -0.005, 'concreto', 0xcfcdc6);
  for (const [xa, ya, xb, yb] of [[0, 5.9, 3, 6.6], [3, 6.6, 7.1, 5.5]]) {
    const e = 0.3, zf = -0.6, zb = 6.38;
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zb], [xa, ya, zb], 'liso', BLANCO);
    cuad([xa, ya + e, zf], [xb, yb + e, zf], [xb, yb + e, zb], [xa, ya + e, zb], 'concreto', TEJA);
    cuad([xa, ya, zf], [xb, yb, zf], [xb, yb + e, zf], [xa, ya + e, zf], 'liso', BLANCO);
    cuad([xa, ya, zb], [xb, yb, zb], [xb, yb + e, zb], [xa, ya + e, zb], 'liso', BLANCO);
  }
  pano('izq', -0.6, 6.38, 5.9, 6.2, 0, 'liso', BLANCO);
  pano('der', -0.6, 0.3, 5.5, 5.8, 7.1, 'liso', BLANCO);

  ventana('frente', 1.4, 4.1, 3.85, 5.45, 0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  caja(1.3, 4.2, 3.76, 3.85, -0.1, 0, 'liso', AZUL2);
  caja(5.55, 7.05, 4.6, 5.48, -0.03, 0, 'liso', 0xd9b56a);

  // Two-leaf garage door
  caja(1.0, 6.2, 0, 2.95, -0.04, 0, 'metal', 0xb4babd);
  for (const [a, b] of [[1.1, 3.55], [3.65, 6.1]]) {
    caja(a, b, 0.06, 2.65, -0.07, -0.04, 'metal', GRIS);
    for (let x = a + 0.08; x < b - 0.06; x += 0.16)
      caja(x, x + 0.05, 0.1, 2.6, -0.095, -0.07, 'metal', 0xabb3b8);
  }
  caja(1.0, 6.2, 2.7, 2.85, -0.1, -0.04, 'metal', 0xc3c7c8);
  caja(0, 1.0, 0, 0.25, -0.03, 0, 'liso', ZOC);
  caja(6.2, 7.1, 0, 0.25, -0.03, 0, 'liso', ZOC);

  // ---------- Right side ----------
  pano('der', 0, 8.8, 0, 6.5, R + 0.01, 'liso', AZUL);
  for (const [a, b] of [[1.3, 3.5], [5.2, 7.4]]) {
    ventana('der', a, b, 4.4, 6.1, R + 0.01, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    caja(R, R + 0.18, 4.26, 4.4, a - 0.1, b + 0.1, 'liso', BLANCO);
  }
  ventana('der', 1.3, 3.5, 1.0, 2.7, R + 0.01, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('der', 5.7, 6.7, 0.05, 2.5, R + 0.01, {vidrio: DV, marco: MARCO, nx: 2, ny: 2});

  // ---------- Back ----------
  for (const x of [9, 13, 17, 21.5]) {
    ventana('fondo', x, x + 1.8, 4.3, 5.8, 8.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', x, x + 1.8, 1.1, 2.6, 8.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  ventana('fondo', 2.4, 4.4, 3.7, 5.1, 6.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
}
