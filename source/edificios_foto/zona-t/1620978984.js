export const medidas = { ancho: 18.4, fondo: 30.6, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0xa9583f, BLANCO = 0xe9e6dd, GRIS = 0x8f8683, MALVA = 0x9c9494;
  const CUBIERTA = 0xb9bcbd, JUNTA = 0x9a9ea0, OSCURO = 0x3a3b3d, VIDRIO = 0xaeb4ba;
  const X0 = 0.1, X1 = 18.4, H = 4.4, ZB = 6.0, HR = 5.9;
  // slightly oblique street facade, following the lot outline
  const zf = x => 0.7 * (x - X0) / (X1 - X0);

  // ---------- Front volume: single tall storey, terracotta ----------
  caja(X0, X1, 0, H, 0.72, ZB, 'liso', TERRA);
  cuad([X0, 0, 0], [X1, 0, 0.7], [X1, H, 0.7], [X0, H, 0], 'liso', TERRA);
  cuad([X0, H, 0], [X1, H, 0.7], [X1, H, 0.74], [X0, H, 0.74], 'liso', TERRA);
  // grey left party wall, with the terracotta returning at the corner
  cuad([X0, 0, 0], [X0, 0, 0.74], [X0, H, 0.74], [X0, H, 0], 'liso', TERRA);
  pano('izq', 0.74, ZB, 0, H, X0 - 0.01, 'liso', GRIS);

  // pale fascia under the roof
  const HF = H + 0.17;
  cuad([X0, H, -0.05], [X1, H, 0.65], [X1, HF, 0.65], [X0, HF, -0.05], 'metal', BLANCO);
  cuad([X0, H, -0.05], [X1, H, 0.65], [X1, H, 0.74], [X0, H, 0.74], 'metal', BLANCO);
  // light grey metal roof rising toward the back
  cuad([X0, HF, -0.05], [X1, HF, 0.65], [X1, HR, ZB], [X0, HR, ZB], 'metal', CUBIERTA);
  for (let i = 0; i <= 26; i++) {
    const x = X0 + 0.08 + i * 0.69;
    const z = zf(x) - 0.05;
    cuad([x, HF + 0.05, z], [x + 0.06, HF + 0.05, z], [x + 0.06, HR + 0.05, ZB], [x, HR + 0.05, ZB], 'metal', JUNTA);
  }
  // gable ends and rear wall of the roof
  cuad([X0, H, -0.05], [X0, H, ZB], [X0, HR, ZB], [X0, HF, -0.05], 'liso', GRIS);
  cuad([X1, H, 0.65], [X1, H, ZB], [X1, HR, ZB], [X1, HF, 0.65], 'liso', GRIS);
  pano('fondo', X0, X1, H, HR, ZB, 'liso', GRIS);
  caja(X0, X1, HR - 0.08, HR + 0.08, ZB - 0.12, ZB, 'metal', JUNTA);

  // ---------- Four barred windows with wide white surrounds ----------
  const centros = [2.6, 6.2, 9.8, 13.4];
  for (let k = 0; k < centros.length; k++) {
    const a0 = centros[k] - 0.78, a1 = centros[k] + 0.78, y0 = 1.4, y1 = 3.45;
    const p = zf(a0) - 0.01;
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.17, saliente: 0.08, nx: 2, ny: 1});
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.07, y0 + 0.02, p - 0.12, p + 0.07, 'liso', BLANCO);
    // horizontal rails anchored in the surround
    const rieles = [1.68, 2.35, 3.02];
    for (let r = 0; r < rieles.length; r++) {
      caja(a0 + 0.12, a1 - 0.12, rieles[r], rieles[r] + 0.03, p - 0.07, p - 0.035, 'metal', 0xd2d0ca);
    }
    for (let b = 0; b < 10; b++) {
      const x = a0 + 0.23 + b * (1.56 - 0.46) / 9;
      caja(x - 0.011, x + 0.011, 1.57, 3.14, p - 0.075, p - 0.045, 'metal', 0xd2d0ca);
    }
  }

  // small notice beside the left corner
  aviso('frente', 0.65, 1.3, 1.55, 1.95, zf(0.65) - 0.02, 'NO PARQUEAR', {fondo: 0xe4e0d6, tinta: 0x333333});

  // ---------- Round white emblem at the right end ----------
  const cx = 16.75, cy = 2.85, N = 28;
  const pt = (u, v, d) => [cx + u, cy + v, zf(cx + u) - d];
  for (let i = 0; i < N; i++) {
    const t0 = i / N * Math.PI * 2, t1 = (i + 1) / N * Math.PI * 2;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const R = 0.64, r = 0.51;
    cuad(pt(R * c0, R * s0, 0.05), pt(R * c1, R * s1, 0.05), pt(r * c1, r * s1, 0.05), pt(r * c0, r * s0, 0.05), 'liso', 0xf0eeea);
    cuad(pt(R * c0, R * s0, 0), pt(R * c1, R * s1, 0), pt(R * c1, R * s1, 0.05), pt(R * c0, R * s0, 0.05), 'liso', 0xd8d5cf);
  }
  const trazo = (u0, v0, u1, v1, w) => {
    const L = Math.sqrt((u1 - u0) * (u1 - u0) + (v1 - v0) * (v1 - v0));
    const nx = -(v1 - v0) / L * w / 2, ny = (u1 - u0) / L * w / 2;
    cuad(pt(u0 + nx, v0 + ny, 0.045), pt(u1 + nx, v1 + ny, 0.045), pt(u1 - nx, v1 - ny, 0.045), pt(u0 - nx, v0 - ny, 0.045), 'liso', 0xf0eeea);
  };
  const letras = [
    [-0.50, 0.12, -0.18, 0.24], [-0.18, 0.24, 0.18, 0.24], [0.18, 0.24, 0.50, 0.12],
    [-0.32, 0.20, -0.32, -0.16], [-0.32, -0.16, -0.23, -0.29], [-0.23, -0.29, -0.10, -0.29],
    [-0.10, -0.29, -0.01, -0.16], [-0.01, -0.16, -0.01, 0.24],
    [-0.01, 0.20, 0.27, -0.28], [0.28, 0.20, 0.28, -0.42]
  ];
  for (let i = 0; i < letras.length; i++) {
    const l = letras[i];
    trazo(l[0], l[1], l[2], l[3], 0.09);
  }

  // ---------- Rear wing: low link, then a three-storey grey block ----------
  const WX = 10.02, ZT = 10, ZF = 30.45, HT = 9.4;
  caja(WX, X1, 0, 4.7, ZB, ZT, 'liso', MALVA);
  techo(WX, X1, ZB, ZT, 4.72, 'concreto', 0x85827e);
  caja(WX, X1, 0, HT, ZT, ZF, 'liso', MALVA);
  techo(WX, X1, ZT, ZF, HT + 0.02, 'concreto', 0x85827e);
  // parapet
  const PC = 0xaaa3a1, HP = 9.75;
  caja(WX, X1, HT, HP, ZT, ZT + 0.18, 'liso', PC);
  caja(WX, X1, HT, HP, ZF - 0.18, ZF, 'liso', PC);
  caja(WX, WX + 0.18, HT, HP, ZT + 0.18, ZF - 0.18, 'liso', PC);
  caja(X1 - 0.18, X1, HT, HP, ZT + 0.18, ZF - 0.18, 'liso', PC);

  // upper windows facing the street, above the terracotta front
  ventana('frente', 11.0, 13.0, 7.5, 8.7, ZT, {vidrio: 0x59636b, marco: 0xd5d3ce, nx: 3});
  ventana('frente', 15.3, 17.9, 7.5, 8.7, ZT, {vidrio: 0x59636b, marco: 0xd5d3ce, nx: 3});
  ventana('frente', 11.0, 13.0, 5.2, 6.5, ZT, {vidrio: 0x59636b, marco: 0xd5d3ce, nx: 3});
  // dark vertical louvres
  pano('frente', 15.3, 17.9, 4.95, 6.9, ZT - 0.02, 'vidrio', 0x3f474d);
  for (let i = 0; i < 10; i++) {
    const x = 15.3 + i * 0.28;
    caja(x, x + 0.08, 4.85, 7.0, ZT - 0.2, ZT, 'metal', OSCURO);
  }

  // courtyard side
  rejilla(11, 29.5, 0.6, 9.0, 5, 3, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, WX, {vidrio: 0x5f6a72, marco: 0xd5d3ce, nx: 3});
  }, {margenX: 0.75, margenY: 0.65});
  ventana('izq', 7.2, 9.2, 1.0, 2.9, WX, {vidrio: 0x5f6a72, marco: 0xd5d3ce, nx: 2});
  // back
  rejilla(WX + 0.3, X1 - 0.3, 0.6, 9.0, 3, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x5f6a72, marco: 0xd5d3ce, nx: 2});
  }, {margenX: 0.45, margenY: 0.65});
  // front volume openings onto the courtyard
  ventana('fondo', 1.2, 3.2, 1.0, 3.0, ZB, {vidrio: 0x5f6a72, marco: BLANCO, nx: 2});
  ventana('fondo', 4.4, 5.6, 0.05, 2.5, ZB, {vidrio: 0x5f6a72, marco: BLANCO});
  ventana('fondo', 6.8, 8.8, 1.0, 3.0, ZB, {vidrio: 0x5f6a72, marco: BLANCO, nx: 2});
  // rooftop stair housing
  caja(14.6, 17.6, HT, HP, 22, 26, 'concreto', 0x9a9692);
}
