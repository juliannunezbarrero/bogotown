export const medidas = { ancho: 8.8, fondo: 23.1, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdedfde, W2 = 0xebebe8, SH = 0xc6c8c8, TEAL = 0x3f8088, CURT = 0xa9aca3,
        GL = 0x596a70, FR = 0xe6e8e6, BLK = 0x17181b, DK = 0x34383a, ROOF = 0x85878a;
  const F = 1.6;   // set-back main wall
  const P = 0.4;   // projecting left volume

  // ---- main volume with parapets ----
  caja(0, 8.8, 0, 6.15, F, 23.0, 'liso', W);
  techo(0.18, 8.62, F + 0.2, 22.8, 6.17, 'concreto', ROOF);
  caja(0, 8.8, 6.15, 6.6, F, F + 0.2, 'liso', W);
  caja(0, 0.18, 6.15, 6.6, F + 0.2, 23.0, 'liso', W);
  caja(8.62, 8.8, 6.15, 6.6, F + 0.2, 23.0, 'liso', W);
  caja(0.18, 8.62, 6.15, 6.6, 22.8, 23.0, 'liso', W);
  caja(0, 8.8, 6.6, 6.65, F, F + 0.22, 'liso', SH);

  // ---- projecting left volume, up to the window heads ----
  caja(0, 0.55, 0, 2.35, P, F, 'liso', W);
  caja(3.4, 4.0, 0, 2.35, P, F, 'liso', W);
  caja(0, 4.0, 2.35, 4.7, P, F, 'liso', W);
  caja(0, 4.0, 4.7, 4.82, P - 0.1, F, 'liso', W2);

  // recessed black garage door
  caja(0.55, 3.4, 0, 2.35, 0.85, F, 'metal', BLK);
  for (let i = 1; i < 8; i++) caja(0.55, 3.4, i * 0.29, i * 0.29 + 0.025, 0.83, 0.85, 'metal', 0x2b2d31);
  for (let i = 1; i < 4; i++) {
    const x = 0.55 + i * 0.7125;
    caja(x - 0.015, x + 0.015, 0, 2.35, 0.82, 0.85, 'metal', 0x303237);
  }

  // portico: pilasters, entablature, pediment
  for (const [a, b] of [[0.14, 0.5], [3.45, 3.81]]) {
    caja(a, b, 0, 2.35, 0.24, P, 'liso', W2);
    caja(a - 0.05, b + 0.05, 0, 0.18, 0.21, P, 'liso', SH);
    caja(a - 0.05, b + 0.05, 2.2, 2.35, 0.21, P, 'liso', W2);
  }
  caja(0.02, 3.98, 2.35, 2.62, 0.21, P, 'liso', W2);
  caja(0.02, 3.98, 2.62, 2.68, 0.2, P, 'liso', SH);
  cuad([0.05, 2.68, 0.24], [3.95, 2.68, 0.24], [2.05, 3.27, 0.24], [1.95, 3.27, 0.24], 'liso', W2);
  // raking cornices
  cuad([0.02, 2.68, 0.2], [0.02, 2.68, P], [2.0, 3.33, P], [2.0, 3.33, 0.2], 'liso', W2);
  cuad([3.98, 2.68, 0.2], [3.98, 2.68, P], [2.0, 3.33, P], [2.0, 3.33, 0.2], 'liso', W2);
  cuad([0.02, 2.68, 0.2], [0.3, 2.68, 0.2], [2.0, 3.24, 0.2], [2.0, 3.33, 0.2], 'liso', SH);
  cuad([3.98, 2.68, 0.2], [3.7, 2.68, 0.2], [2.0, 3.24, 0.2], [2.0, 3.33, 0.2], 'liso', SH);
  // round emblem
  caja(1.88, 2.12, 2.77, 3.09, 0.21, 0.24, 'liso', 0x8b8f91);
  caja(1.84, 2.16, 2.81, 3.05, 0.21, 0.24, 'liso', 0x8b8f91);
  caja(1.92, 2.08, 2.85, 3.01, 0.2, 0.22, 'liso', W2);

  // ---- upper windows, left volume (wrapping its corners) ----
  const y0 = 3.38, y1 = 4.65;
  ventana('frente', 0.06, 1.35, y0, y1, P, {vidrio: TEAL, marco: FR, grosor: 0.05, nx: 2});
  ventana('frente', 1.35, 3.45, y0, y1, P, {vidrio: CURT, marco: FR, grosor: 0.05, nx: 3});
  ventana('frente', 3.45, 3.96, y0, y1, P, {vidrio: TEAL, marco: FR, grosor: 0.05});
  ventana('der', P + 0.06, F - 0.06, y0, y1, 4.0, {vidrio: TEAL, marco: FR, grosor: 0.05, nx: 2});

  // ---- upper windows, right part ----
  const win = (a, b, c, n) => ventana('frente', a, b, y0, y1, F, {vidrio: c, marco: FR, grosor: 0.05, nx: n || 1});
  win(4.12, 4.65, TEAL);
  win(4.65, 5.25, GL);
  win(5.25, 5.85, GL);
  win(6.05, 7.3, CURT, 2);
  win(7.3, 7.75, GL);
  win(7.75, 8.68, TEAL);
  // transom bars on the opening sashes
  caja(4.65, 5.85, 4.28, 4.33, F - 0.05, F, 'metal', FR);
  caja(7.3, 7.75, 4.28, 4.33, F - 0.05, F, 'metal', FR);
  // sill and head bands
  caja(4.0, 8.8, 3.27, 3.35, F - 0.08, F, 'liso', W2);
  caja(4.0, 8.8, 4.7, 4.77, F - 0.08, F, 'liso', W2);

  // ---- ground floor right: teal entrance door ----
  caja(7.35, 8.62, 0, 0.1, F - 0.12, F, 'concreto', 0x9a9b98);
  ventana('frente', 7.4, 7.7, 0.1, 2.35, F, {vidrio: 0x7e9ca2, marco: FR, grosor: 0.05, ny: 3});
  ventana('frente', 7.7, 8.57, 0.1, 1.0, F, {vidrio: 0x2c7480, marco: FR, grosor: 0.06});
  ventana('frente', 7.7, 8.57, 1.0, 2.05, F, {vidrio: 0x6f9299, marco: FR, grosor: 0.06});
  ventana('frente', 7.7, 8.57, 2.05, 2.35, F, {vidrio: TEAL, marco: FR, grosor: 0.05});
  pano('frente', 7.84, 8.43, 1.25, 1.85, F - 0.04, 'liso', 0xd5d8d4);
  caja(7.85, 8.15, 2.62, 2.74, F - 0.03, F, 'liso', 0x7f8486); // house number

  // ---- graffiti ----
  const trazo = (pts, c, g) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = pts[i], [d, e] = pts[i + 1];
      const l = Math.sqrt((d - a) * (d - a) + (e - b) * (e - b));
      const nx = -(e - b) / l * g, ny = (d - a) / l * g, z = F - 0.012;
      cuad([a - nx, b - ny, z], [d - nx, e - ny, z], [d + nx, e + ny, z], [a + nx, b + ny, z], 'liso', c);
    }
  };
  const aro = (cx, cy, rx, ry, c) => {
    const q = [];
    for (let i = 0; i <= 8; i++) q.push([cx + rx * Math.cos(i * Math.PI / 4), cy + ry * Math.sin(i * Math.PI / 4)]);
    trazo(q, c, 0.013);
  };
  const G1 = 0x9b8794, G2 = 0x7d3c70;
  aro(4.5, 1.3, 0.2, 0.22, G1);
  aro(4.85, 1.15, 0.25, 0.2, G1);
  aro(5.25, 1.35, 0.24, 0.17, G1);
  aro(5.55, 1.1, 0.26, 0.18, G1);
  trazo([[4.3, 1.0], [4.7, 0.88], [5.2, 0.95], [5.8, 0.85]], G1, 0.013);
  aro(6.3, 1.6, 0.16, 0.13, G2);
  aro(6.55, 1.5, 0.15, 0.16, G2);
  trazo([[6.1, 1.75], [6.65, 1.72], [6.2, 1.42], [6.75, 1.32]], G2, 0.02);
  trazo([[6.2, 0.6], [6.45, 0.85], [6.5, 0.65], [6.75, 1.05], [6.8, 0.75], [6.95, 1.1]], G2, 0.018);

  // ---- black pipe standing on the ledge ----
  caja(2.36, 2.46, 4.82, 7.86, 1.4, 1.5, 'metal', BLK);
  caja(2.2, 2.62, 4.82, 4.9, 1.3, 1.58, 'metal', BLK);
  caja(2.24, 2.46, 7.78, 7.88, 1.4, 1.5, 'metal', BLK);
  caja(2.38, 2.44, 6.2, 6.26, 1.5, F, 'metal', BLK);

  // ---- roof structures, set back ----
  caja(0.7, 5.8, 6.15, 6.85, 9, 17, 'liso', 0xb9bbb9);
  caja(0.6, 5.9, 6.85, 6.95, 8.9, 17.1, 'metal', DK);
  caja(3.9, 5.3, 6.95, 7.5, 11, 13, 'concreto', 0xb0b0aa);

  // ---- left side: exposed white wall with a few windows ----
  caja(0, 0.02, 0, 0.35, F, 23.0, 'liso', SH);
  for (const z of [6.2, 10.2, 14.2]) {
    ventana('izq', z, z + 2.4, 1.2, 2.5, 0, {vidrio: GL, marco: FR, saliente: 0.0, nx: 4, ny: 2});
  }
  for (const z of [6.6, 14.6]) {
    ventana('izq', z, z + 1.6, 3.9, 4.9, 0, {vidrio: GL, marco: FR, saliente: 0.0, nx: 2});
  }

  // ---- back ----
  for (const x of [0.9, 3.6, 6.3]) {
    ventana('fondo', x, x + 1.6, 3.5, 4.7, 23.0, {vidrio: GL, marco: FR, nx: 2});
  }
  ventana('fondo', 0.9, 2.5, 1.0, 2.2, 23.0, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 6.3, 7.9, 1.0, 2.2, 23.0, {vidrio: GL, marco: FR, nx: 2});
  caja(3.9, 4.9, 0, 2.15, 23.0, 23.04, 'metal', 0x6d7376);
}
