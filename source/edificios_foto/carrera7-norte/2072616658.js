export const medidas = { ancho: 12, fondo: 32.1, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x2b2c30, JUNTA = 0x45474c, NEGRO = 0x17181b, LATERAL = 0x4a4e54,
        CHAPA = 0x3d4147, COSTURA = 0x2a2d32, ALU = 0xb4bbc0, VID = 0x38566b,
        VIDOSC = 0x26333a, COBRE = 0xd9936f, ROJO = 0xb3202a, LOSA = 0x3a3c40;

  // ---------- MASSING ----------
  const zM = 2.2, zR = 4, zB = 24, H = 20.8, HR = 20.3;
  const xa = 0.8, xb = 11.6, yT = 16;
  caja(0, 12, 0, HR, zR, zB, 'liso', LATERAL);
  // tall frame behind the projecting glass volume
  caja(0, xa, 0, HR, zM, zR, 'liso', PIEDRA);
  caja(xb, 12, 0, HR, zM, zR, 'liso', PIEDRA);
  caja(xa, xb, 18.2, HR, zM, zR, 'liso', PIEDRA);
  cuad([xa, 18.2, zM], [xb, 18.2, zM], [xb, 18.2, zR], [xa, 18.2, zR], 'liso', NEGRO);
  // projecting front volume
  caja(xa, xb, 4, yT, 0, zR, 'liso', PIEDRA);
  cuad([xa, 4, 0], [xb, 4, 0], [xb, 4, zR], [xa, 4, zR], 'liso', NEGRO);
  // low rear volume
  caja(0, 12, 0, 9.6, zB, 32.1, 'concreto', 0x74777a);
  techo(0.2, 11.8, zB, 31.9, 9.62, 'concreto', 0x85878a);

  // ---------- PARAPETS AND ROOF ----------
  caja(0, 12, HR, H, zM, zM + 0.25, 'liso', PIEDRA);
  caja(0, 12, HR, H, zB - 0.25, zB, 'liso', LATERAL);
  caja(0, 0.25, HR, H, zM + 0.25, zB - 0.25, 'liso', CHAPA);
  caja(11.75, 12, HR, H, zM + 0.25, zB - 0.25, 'liso', CHAPA);
  techo(0.25, 11.75, zM + 0.25, zB - 0.25, HR + 0.02, 'concreto', 0x77797b);
  caja(2, 4, HR, 20.7, 9, 11, 'metal', 0x9a9fa3);
  caja(5, 7, HR, 20.7, 9, 11, 'metal', 0x9a9fa3);
  caja(7.5, 10, HR, 20.65, 15, 18, 'vidrio', VIDOSC);

  // ---------- MAIN GLASS: 7 BANDS ----------
  const g0 = 1.65, g1 = 11.15, y0 = 5, y1 = 15.4, n = 7, dh = (y1 - y0) / n;
  for (let j = 0; j < n; j++) {
    const b = y0 + j * dh;
    ventana('frente', g0, g1, b, b + dh, 0, {vidrio: VID, marco: ALU, grosor: 0.045, saliente: 0.07});
    for (let i = 1; i < 6; i++) {
      const x = g0 + (g1 - g0) * i / 6;
      caja(x - 0.012, x + 0.012, b + 0.05, b + dh - 0.05, -0.035, 0, 'metal', 0x27343d);
    }
  }
  // top-hinged panes standing open at both ends
  const abierta = (a, b, j) => {
    const lo = y0 + j * dh + 0.08, hi = y0 + (j + 1) * dh - 0.03;
    cuad([a, lo, -0.42], [b, lo, -0.42], [b, hi, -0.05], [a, hi, -0.05], 'vidrio', 0x6d9cc4);
    for (const x of [a, b - 0.05])
      cuad([x, lo, -0.44], [x + 0.05, lo, -0.44], [x + 0.05, hi, -0.07], [x, hi, -0.07], 'metal', ALU);
    cuad([a, lo, -0.44], [b, lo, -0.44], [b, lo + 0.06, -0.425], [a, lo + 0.06, -0.425], 'metal', ALU);
  };
  abierta(g0 + 0.03, g0 + 1.05, 0);
  abierta(g0 + 0.03, g0 + 1.05, 3);
  abierta(g1 - 1.05, g1 - 0.03, 0);
  abierta(g1 - 1.05, g1 - 0.03, 3);

  // ---------- STONE CLADDING JOINTS ----------
  const e = 0.012;
  for (let c = 0; c < 2; c++)
    for (let x = xa + 0.3 + c * 0.15; x < xb - 0.05; x += 0.3)
      pano('frente', x, x + 0.014, 4 + c * 0.5, 4.5 + c * 0.5, -e, 'liso', JUNTA);
  pano('frente', xa, xb, 4.49, 4.505, -e, 'liso', JUNTA);
  for (let k = 0; k < 14; k++) {
    const y = 5 + k * 0.75, d = (k % 2) * 0.14;
    pano('frente', xa, g0, y, y + 0.014, -e, 'liso', JUNTA);
    pano('frente', g1, xb, y, y + 0.014, -e, 'liso', JUNTA);
    pano('frente', xa + 0.28 + d, xa + 0.294 + d, y, y + 0.75, -e, 'liso', JUNTA);
    pano('frente', g1 + 0.15 + d, g1 + 0.164 + d, y, y + 0.75, -e, 'liso', JUNTA);
  }
  for (let k = 0; k < 16; k++) {
    const y = 4 + k * 0.75, d = (k % 2) * 0.2;
    for (const [cara, p] of [['izq', xa - e], ['der', xb + e]]) {
      pano(cara, 0, zM, y, y + 0.014, p, 'liso', JUNTA);
      for (let i = 0; i < 5; i++)
        pano(cara, 0.3 + i * 0.4 + d, 0.314 + i * 0.4 + d, y, Math.min(y + 0.75, yT), p, 'liso', JUNTA);
    }
  }
  // round vent on the left return, approximated by two crossed boxes
  caja(xa - 0.22, xa, 7.8, 8.2, 1.2, 1.75, 'metal', 0x111214);
  caja(xa - 0.22, xa, 7.72, 8.28, 1.3, 1.65, 'metal', 0x111214);

  // ---------- TERRACE ----------
  techo(xa, xb, 0, zR, yT + 0.015, 'concreto', 0x6b6d70);
  baranda('frente', xa + 0.05, xb - 0.05, yT, 0.08, {alto: 1.15, color: 0xaab4b8, vidrio: 0x9fc0c8, cada: 1.2});
  baranda('izq', 0.08, zM, yT, xa + 0.08, {alto: 1.15, color: 0xaab4b8, vidrio: 0x9fc0c8, cada: 1.1});
  baranda('der', 0.08, zM, yT, xb - 0.08, {alto: 1.15, color: 0xaab4b8, vidrio: 0x9fc0c8, cada: 1.1});
  for (let i = 0; i <= 9; i++) {
    const x = xa + 0.08 + i * (xb - xa - 0.2) / 9;
    caja(x, x + 0.04, yT - 0.25, yT + 1.1, -0.03, 0.04, 'metal', 0x8d979c);
  }
  ventana('frente', xa + 0.2, xb - 0.2, yT + 0.05, 18.1, zR, {vidrio: VIDOSC, marco: 0x222428, nx: 6});

  // ---------- TOP FASCIA, LOGO ----------
  for (let i = 1; i < 10; i++)
    pano('frente', i * 1.2, i * 1.2 + 0.015, 18.2, H, zM - e, 'liso', JUNTA);
  pano('frente', 0, 12, 19.5, 19.515, zM - e, 'liso', JUNTA);
  aviso('frente', 3, 9, 18.45, 19.35, zM - 0.04, 'JOMEDICAL', {fondo: PIEDRA, tinta: COBRE});
  const rombo = (cx, cy, r, t, col) => {
    const P = [[0, 1], [1, 0], [0, -1], [-1, 0]], z = zM - 0.05;
    for (let i = 0; i < 4; i++) {
      const a = P[i], b = P[(i + 1) % 4], q = r - t;
      cuad([cx + a[0] * r, cy + a[1] * r, z], [cx + b[0] * r, cy + b[1] * r, z],
           [cx + b[0] * q, cy + b[1] * q, z], [cx + a[0] * q, cy + a[1] * q, z], 'metal', col);
    }
  };
  rombo(6, 20.27, 0.32, 0.1, COBRE);
  rombo(6, 19.83, 0.32, 0.1, COBRE);
  rombo(5.78, 20.05, 0.32, 0.1, 0xc9ccd0);
  rombo(6.22, 20.05, 0.32, 0.1, 0xc9ccd0);

  // ---------- GROUND FLOOR ----------
  const zS = 1.5, yP = 0.69;
  caja(xa, 1.7, 0, 4, 0, zR, 'liso', PIEDRA);
  caja(11.3, xb, 0, 4, 0, zR, 'liso', PIEDRA);
  caja(3.6, 10.25, 0, 4, zS, zR, 'liso', NEGRO);
  caja(3.6, 3.9, 0, 3.5, 0.3, zS, 'liso', PIEDRA);
  // lintel carrying the signs
  caja(1.7, 11.3, 3.5, 4, 0.02, 0.35, 'liso', NEGRO);
  cuad([1.7, 3.5, 0.02], [11.3, 3.5, 0.02], [11.3, 3.5, 0.35], [1.7, 3.5, 0.35], 'liso', NEGRO);
  aviso('frente', 3.5, 6.3, 3.55, 3.95, -0.01, 'Av. Cra 7 No. 124-25', {fondo: NEGRO, tinta: 0xd5d6d6});
  aviso('frente', 2.1, 2.75, 3.62, 3.88, -0.01, 'Parqueadero Privado', {fondo: NEGRO, tinta: 0xd5d6d6});
  aviso('frente', 2.8, 3.02, 3.64, 3.86, -0.01, 'P', {fondo: 0xdadada, tinta: 0x17181b});
  // steps and platform
  for (let s = 0; s < 3; s++) {
    caja(3.9, 10.25, s * 0.23, (s + 1) * 0.23, 0.05 + s * 0.33, zS, 'liso', LOSA);
    pano('frente', 3.9, 10.25, (s + 1) * 0.23 - 0.03, (s + 1) * 0.23, 0.04 + s * 0.33, 'liso', 0x65686c);
  }
  // glass entrance
  ventana('frente', 3.95, 6.4, yP, 3.5, zS, {vidrio: 0x4b5d5b, marco: 0x55595b, grosor: 0.05, nx: 4});
  for (const x of [5.08, 5.24])
    caja(x, x + 0.03, 1.4, 2.5, zS - 0.12, zS, 'metal', 0xc3c7ca);
  caja(6.42, 6.75, yP, 3.5, 0.9, zS, 'liso', NEGRO);
  aviso('frente', 6.46, 6.71, 3.15, 3.4, 0.88, 'E', {fondo: 0xc0272d, tinta: 0xffffff});
  // Envia shop
  ventana('frente', 6.8, 10.2, yP, 2.95, zS, {vidrio: 0x54615f, marco: 0x7b8082, grosor: 0.05, nx: 4});
  caja(6.8, 10.2, 2.95, 3.5, zS - 0.1, zS, 'liso', ROJO);
  aviso('frente', 8.25, 9.75, 3.0, 3.45, zS - 0.12, 'envia', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.55, 8.05, 3.0, 3.45, zS - 0.12, 'e', {fondo: ROJO, tinta: 0xffffff});
  cuad([7.65, 3.04, zS - 0.13], [7.95, 3.04, zS - 0.13], [8.3, 3.28, zS - 0.13], [7.95, 3.12, zS - 0.13], 'liso', 0xffffff);
  // parking entrance
  pano('frente', 1.7, 3.6, 0, 4, zR - 0.02, 'liso', 0x121315);
  for (let k = 1; k < 12; k++)
    pano('frente', 1.75, 3.55, k * 0.28, k * 0.28 + 0.025, zR - 0.04, 'metal', 0x2e3033);
  // right passage: ramp, red wall, door
  inclinado(10.25, 11.3, 0.02, 0.05, yP, 3, 'concreto', 0x77797a);
  techo(10.25, 11.3, 3, zR, yP, 'concreto', 0x77797a);
  pano('izq', 0.4, zR, 0, 3.5, 11.28, 'liso', 0x7d1a20);
  ventana('frente', 10.35, 11.2, yP, 3.1, zR, {vidrio: VIDOSC, marco: 0x3a3d40});

  // ---------- SIDE WALLS ----------
  for (const [cara, p, q] of [['izq', -0.0, 0.0], ['der', 12, 12]]) {
    const s = cara === 'izq' ? 0.004 : -0.004;
    // standing-seam upper cladding, kept inside the lot width
    const x0 = cara === 'izq' ? 0 : 11.94, x1 = x0 + 0.06;
    pano(cara, zM, zB, 15.6, H, p, 'metal', CHAPA);
    for (let z = zM + 0.6; z < zB - 0.1; z += 0.6)
      pano(cara, z, z + 0.035, 15.6, H, p, 'liso', COSTURA);
    pano(cara, zM, zB, 15.55, 15.62, q, 'liso', COSTURA);
    for (let y = 3.1; y < 15; y += 3.1)
      pano(cara, zM, zB, y, y + 0.03, p, 'liso', 0x3b3f44);
  }

  // ---------- REAR ----------
  rejilla(0.8, 11.2, 10.2, 19.6, 4, 3, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, zB, {vidrio: VID, marco: 0x6d7377, nx: 2});
  }, {margenX: 0.3, margenY: 0.6});
  rejilla(0.8, 11.2, 3.4, 9.4, 4, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 32.04, {vidrio: VID, marco: 0x6d7377, nx: 2, saliente: 0.05});
  }, {margenX: 0.3, margenY: 0.6});
}
