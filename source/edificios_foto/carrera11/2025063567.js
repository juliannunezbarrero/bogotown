export const medidas = { ancho: 16.0, fondo: 28.9, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8e9196, GRIS2 = 0x84878c, CLARO = 0xa9acb0, OSC = 0x34363a;
  const BLANCO = 0xe4e5e3, VOSC = 0x2f373c, CORT = 0xb4b6b3, PISO = 0x9b9a96, NEGRO = 0x1b1c1e;
  const YT = 12.6, YP = 12.9, PB = 3.7;

  // ---------- main volumes ----------
  caja(0, 16, PB, YT, 0, 11.7, 'liso', GRIS);
  caja(0, 16, 0, PB, 3, 11.7, 'liso', GRIS2);
  caja(0, 2.6, 0, YT, 11.7, 12.9, 'liso', GRIS2);
  caja(2.6, 10.9, 0, YT, 11.7, 16.7, 'liso', GRIS2);
  caja(0, 16, 0, YT, 16.7, 28.8, 'liso', GRIS2);
  // ground floor front, with two recessed entrances
  caja(0, 4.8, 0, PB, 0, 3, 'liso', GRIS);
  caja(7.75, 10.7, 0, PB, 0, 3, 'liso', GRIS);
  caja(13.75, 16, 0, PB, 0, 3, 'liso', GRIS);
  caja(4.8, 7.75, 0, 0.9, 0, 3, 'concreto', PISO);
  caja(10.7, 13.75, 0, 0.9, 0, 3, 'concreto', PISO);
  caja(4.8, 7.75, 3.15, PB, 0, 3, 'liso', GRIS2);
  caja(10.7, 13.75, 3.15, PB, 0, 3, 'liso', GRIS);

  // ---------- roof surfaces and parapets ----------
  const TEJ = 0x77736d;
  techo(0.2, 15.8, 0.2, 11.6, YT + 0.02, 'concreto', TEJ);
  techo(2.8, 10.7, 11.6, 16.8, YT + 0.02, 'concreto', TEJ);
  techo(0.2, 15.8, 16.8, 28.6, YT + 0.02, 'concreto', TEJ);
  caja(0, 16, YT, YP, 0, 0.2, 'liso', GRIS);
  caja(0, 0.2, YT, YP, 0.2, 12.9, 'liso', GRIS2);
  caja(15.8, 16, YT, YP, 0.2, 11.7, 'liso', GRIS2);
  caja(10.9, 15.8, YT, YP, 11.5, 11.7, 'liso', GRIS2);
  caja(0.2, 2.6, YT, YP, 12.7, 12.9, 'liso', GRIS2);
  caja(2.6, 2.8, YT, YP, 12.9, 16.7, 'liso', GRIS2);
  caja(10.7, 10.9, YT, YP, 11.7, 16.7, 'liso', GRIS2);
  caja(0, 2.6, YT, YP, 16.7, 16.9, 'liso', GRIS2);
  caja(10.9, 16, YT, YP, 16.7, 16.9, 'liso', GRIS2);
  caja(0, 0.2, YT, YP, 16.9, 28.8, 'liso', GRIS2);
  caja(15.8, 16, YT, YP, 16.9, 28.8, 'liso', GRIS2);
  caja(0.2, 15.8, YT, YP, 28.6, 28.8, 'liso', GRIS2);
  caja(0, 16, YP - 0.04, YP + 0.03, -0.05, 0.22, 'liso', CLARO);

  // ---------- light lines at slab levels ----------
  for (const y of [6.38, 9.18, 11.72]) caja(0, 16, y, y + 0.07, -0.03, 0, 'liso', CLARO);
  caja(0, 16, 3.62, 3.72, -0.04, 0, 'liso', CLARO);

  // window strip with unequal panes; narrow panes are casements with a transom
  function tira(a0, a1, y0, y1, pesos, vidrio, marco) {
    let suma = 0;
    for (const w of pesos) suma += w;
    let a = a0;
    for (const w of pesos) {
      const b = a + (a1 - a0) * w / suma;
      ventana('frente', a, b, y0, y1, 0, { vidrio, marco, grosor: 0.055, saliente: 0.06 });
      if (w < 1) caja(a + 0.04, b - 0.04, y1 - 0.48, y1 - 0.43, -0.055, 0, 'metal', marco);
      a = b;
    }
  }
  const P5 = [0.62, 1.2, 0.62, 1.2, 0.55], P3 = [0.55, 1.6, 0.55];
  const izqV = [VOSC, 0xc3c5c3, VOSC];
  const latV = [0x4a5257, 0xa6aaa9, VOSC];

  // ---------- three upper floors ----------
  for (let i = 0; i < 3; i++) {
    const b = 3.7 + i * 2.8;
    // long dark balcony / planter
    caja(3.95, 12.0, b, b + 0.14, -0.7, 0, 'liso', OSC);
    caja(3.95, 12.0, b + 0.14, b + 0.55, -0.7, -0.6, 'liso', OSC);
    caja(3.95, 4.05, b + 0.14, b + 0.55, -0.6, 0, 'liso', OSC);
    caja(11.9, 12.0, b + 0.14, b + 0.55, -0.6, 0, 'liso', OSC);
    caja(3.93, 12.02, b + 0.53, b + 0.58, -0.73, -0.57, 'liso', 0x484b50);
    // central windows
    tira(4.15, 7.88, b + 0.5, b + 2.3, P5, izqV[i], BLANCO);
    tira(8.08, 11.8, b + 0.5, b + 2.3, P5, CORT, BLANCO);
    // side windows
    tira(0.2, 2.95, b + 1.0, b + 2.35, P3, latV[i], BLANCO);
    tira(13.0, 15.75, b + 1.0, b + 2.35, P3, CORT, i === 2 ? BLANCO : 0xc9cbca);
    caja(0.12, 3.03, b + 0.93, b + 1.0, -0.09, 0, 'liso', CLARO);
    caja(12.92, 15.83, b + 0.93, b + 1.0, -0.09, 0, 'liso', CLARO);
  }
  // blinds on the third floor, left apartment
  for (let k = 0; k < 7; k++) {
    const y = 7.2 + k * 0.21;
    pano('frente', 4.95, 5.95, y, y + 0.05, -0.05, 'liso', 0x8f9292);
    pano('frente', 6.65, 7.3, y, y + 0.05, -0.05, 'liso', 0x8f9292);
  }
  // security grille on the top right window
  for (let k = 0; k < 5; k++) caja(13.06 + k * 0.11, 13.08 + k * 0.11, 10.3, 11.65, -0.1, 0, 'metal', 0xd8d9d7);
  for (let k = 0; k < 5; k++) caja(13.02, 13.55, 10.45 + k * 0.25, 10.47 + k * 0.25, -0.1, 0, 'metal', 0xd8d9d7);
  // plants in the balconies
  const verdes = [[5.7, 6.5, 4.2], [7.1, 7.4, 4.2], [4.3, 5.4, 7.0], [8.2, 8.7, 7.0], [5.0, 5.4, 9.8]];
  for (const [a, c, y] of verdes) {
    caja(a, c, y - 0.3, y + 0.17, -0.6, -0.4, 'liso', 0x4c6638);
    caja(a + 0.1, c - 0.1, y - 0.1, y + 0.26, -0.56, -0.42, 'liso', 0x5d7843);
  }

  // ---------- ground floor, left: EVA window and garage grille ----------
  ventana('frente', 0.25, 1.75, 1.5, 3.2, 0, { vidrio: 0x989da0, marco: 0xb9bcbe });
  ventana('frente', 1.75, 3.3, 1.5, 3.2, 0, { vidrio: 0x3b4042, marco: 0xb9bcbe });
  ventana('frente', 3.3, 4.65, 1.5, 3.2, 0, { vidrio: 0x5a3540, marco: 0xb9bcbe });
  aviso('frente', 1.95, 3.1, 2.0, 2.75, -0.07, 'EVA', { fondo: 0x3b4042, tinta: 0xc9b483 });
  pano('frente', 3.4, 4.55, 1.6, 3.1, -0.07, 'liso', 0xb04a70);
  pano('frente', 3.95, 4.5, 1.65, 2.8, -0.08, 'liso', 0xd9c3c2);
  aviso('frente', 3.42, 3.93, 2.4, 2.8, -0.08, 'EVA', { fondo: 0xb04a70, tinta: 0xffffff });
  caja(0, 4.8, 1.3, 1.4, -0.06, 0, 'liso', CLARO);
  pano('frente', 0.6, 3.4, 0.03, 1.0, -0.02, 'liso', NEGRO);
  for (let k = 0; k <= 14; k++) caja(0.6 + k * 0.195, 0.69 + k * 0.195, 0.03, 1.0, -0.07, 0, 'metal', BLANCO);
  caja(0.55, 3.45, 0.96, 1.04, -0.08, 0, 'metal', BLANCO);
  caja(0.55, 3.45, 0.02, 0.09, -0.08, 0, 'metal', BLANCO);

  // ---------- main residential entrance ----------
  pano('frente', 4.8, 7.75, 0.9, 3.15, 2.98, 'liso', NEGRO);
  ventana('frente', 4.9, 7.65, 0.92, 3.1, 2.97, { vidrio: 0x20282b, marco: 0x4a4038, nx: 4 });
  caja(7.62, 7.95, 0.9, 3.15, -0.05, 0.35, 'liso', 0x75604a);
  for (let s = 0; s < 5; s++) caja(4.85, 6.15, 0, 0.9 - s * 0.18, -0.28 * (s + 1), -0.28 * s, 'concreto', s % 2 ? 0xa3a29e : PISO);
  inclinado(6.3, 7.7, 0.02, -1.45, 0.9, 0, 'concreto', 0xa5a49f);
  for (const x of [6.3, 7.7]) {
    cuad([x, 0, -1.45], [x, 0, 0], [x, 0.9, 0], [x, 0.02, -1.45], 'concreto', PISO);
    cuad([x, 0.85, -1.45], [x, 0.91, -1.45], [x, 1.81, 0], [x, 1.75, 0], 'metal', 0xc5c8ca);
    cuad([x, 0.45, -1.45], [x, 0.49, -1.45], [x, 1.39, 0], [x, 1.35, 0], 'metal', 0xc5c8ca);
    for (let k = 0; k < 4; k++) {
      const z = -1.45 + k * 0.47, y = (z + 1.45) * 0.62;
      caja(x - 0.02, x + 0.02, y, y + 0.88, z, z + 0.04, 'metal', 0xc5c8ca);
    }
  }
  // sign over the entrance
  aviso('frente', 4.95, 6.2, 3.2, 3.58, -0.05, '96 - 05', { fondo: 0x7b7a73, tinta: 0x25241f });
  aviso('frente', 6.25, 9.35, 3.2, 3.6, -0.06, 'CORTINAS DEL CHICO', { fondo: 0x51473a, tinta: 0xd9b765 });

  // ---------- curtain shop ----------
  ventana('frente', 8.1, 9.35, 1.5, 3.08, 0, { vidrio: 0x667276, marco: BLANCO });
  ventana('frente', 9.35, 10.6, 1.5, 3.08, 0, { vidrio: 0x7e898b, marco: BLANCO });
  aviso('frente', 9.45, 10.5, 2.52, 2.78, -0.07, 'CORTINAS', { fondo: 0xe6eef0, tinta: 0x2f86ad });
  caja(8.0, 10.7, 1.38, 1.48, -0.08, 0, 'liso', CLARO);

  // ---------- right shop entrance ----------
  pano('frente', 10.7, 13.75, 0.9, 3.15, 2.98, 'liso', NEGRO);
  ventana('frente', 10.75, 11.75, 0.92, 3.12, 1.2, { vidrio: 0x4a5557, marco: BLANCO, nx: 2 });
  caja(10.7, 11.75, 3.05, 3.15, 1.15, 1.3, 'metal', BLANCO);
  // folded white doors
  for (let k = 0; k < 4; k++) {
    const x = 11.75 + k * 0.24;
    cuad([x, 0.9, 0.25], [x + 0.2, 0.9, 1.1], [x + 0.2, 3.15, 1.1], [x, 3.15, 0.25], 'liso', k % 2 ? 0xcfd1cf : BLANCO);
    caja(x - 0.03, x + 0.03, 0.9, 3.15, 0.2, 0.27, 'metal', BLANCO);
  }
  ventana('frente', 12.75, 13.7, 0.92, 3.1, 2.97, { vidrio: 0x252b2d, marco: 0x3a3a3a });
  for (let s = 0; s < 5; s++) caja(10.85, 14.35, 0, 0.9 - s * 0.18, -0.28 * (s + 1), -0.28 * s, 'concreto', s % 2 ? 0xa3a29e : PISO);
  // stair handrail
  cuad([10.9, 0.95, -1.4], [10.9, 1.01, -1.4], [10.9, 1.86, 0], [10.9, 1.8, 0], 'metal', 0xc5c8ca);
  for (let k = 0; k < 3; k++) caja(10.88, 10.92, 0.1, 1.0 + k * 0.38, -1.38 + k * 0.62, -1.34 + k * 0.62, 'metal', 0xc5c8ca);

  // red round logo on the black window
  ventana('frente', 13.95, 15.7, 1.45, 3.12, 0, { vidrio: 0x1d1f21, marco: 0x55585b });
  const cx = 14.82, cy = 2.3, N = 12;
  for (let k = 0; k < N; k++) {
    const t = k * 2 * Math.PI / N, u = t + 0.36, m = t + 0.18;
    const q = (r, g) => [cx + r * Math.cos(g), cy + r * Math.sin(g), -0.075];
    cuad(q(0.4, t), q(0.7, t + 0.05), q(0.7, u - 0.05), q(0.4, u), 'liso', 0xc0342b);
    cuad(q(0, m), q(0.33, t), q(0.35, m), q(0.33, t + 0.5236), 'liso', 0xc0342b);
  }

  // ---------- set-back penthouse ----------
  caja(1.2, 12.3, YT, 14.85, 3.2, 11.3, 'liso', GRIS);
  caja(4.8, 7.95, YT, 14.95, 0.9, 3.2, 'liso', CLARO);
  tira3(4.85, 7.9, 12.95, 14.85, 0.9);
  function tira3(a0, a1, y0, y1, p) {
    const c = [a0, a0 + 0.85, a0 + 1.95, a0 + 2.45, a1];
    for (let k = 0; k < 4; k++) ventana('frente', c[k], c[k + 1], y0, y1, p, { vidrio: 0x8b979c, marco: 0xd5d8d8 });
  }
  ventana('izq', 1.1, 3.1, 12.95, 14.85, 4.8, { vidrio: 0x7d898e, marco: 0xd5d8d8, nx: 2 });
  caja(4.7, 8.05, 14.95, 15.05, 0.8, 3.3, 'metal', 0xb9bcbd);
  // covered terrace
  caja(7.95, 12.4, 14.62, 14.8, 1.0, 3.3, 'metal', 0x55575a);
  caja(7.95, 12.4, 14.74, 14.86, 0.92, 1.05, 'metal', 0xb5b7b8);
  caja(12.2, 12.32, YT, 14.62, 1.05, 1.17, 'metal', 0x85888b);
  ventana('frente', 8.2, 12.1, 12.8, 14.5, 3.2, { vidrio: 0x3b4347, marco: 0xc9cccc, nx: 5 });
  baranda('frente', 8.0, 12.2, YP, 0.12, { alto: 0.55, color: 0x6d7073, cada: 0.35 });
  techo(1.2, 12.3, 3.2, 11.3, 14.87, 'concreto', 0x6e6b66);
  // right terrace with pale screens
  caja(12.4, 12.55, YT, 14.3, 1.0, 5.5, 'liso', 0xd0d3d4);
  for (let k = 0; k < 4; k++) ventana('frente', 12.55 + k * 0.78, 13.33 + k * 0.78, YP, 13.85, 0.3, { vidrio: 0xaab3b7, marco: BLANCO });
  caja(12.5, 15.75, YT, YP + 0.03, 0.2, 0.36, 'liso', GRIS);
  caja(12.5, 15.75, YP, 13.85, 0.3, 0.36, 'liso', CLARO);
  // pipe, vent, stair head and tank
  caja(7.98, 8.06, 14.6, 15.5, 1.1, 1.18, 'metal', 0x4c4e50);
  caja(11.4, 11.65, 14.8, 15.15, 2.4, 2.65, 'metal', 0x3c3d3f);
  caja(11.32, 11.73, 15.15, 15.25, 2.32, 2.73, 'metal', 0x3c3d3f);
  caja(4.2, 8.2, YT, 14.7, 12.2, 16, 'liso', GRIS2);
  caja(9, 10.4, YT, 13.9, 17.5, 19, 'concreto', 0x9a9994);

  // ---------- back facade and light wells ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.1 : 1.9 + f * 2.8;
    rejilla(0.8, 15.2, y, y + 1.5, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 28.8, { vidrio: i % 2 ? 0x8f9696 : 0x46515a, marco: 0xd3d5d4, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
    if (f > 0) pano('fondo', 0, 16, y - 1.05, y - 0.95, 28.82, 'liso', CLARO);
    ventana('fondo', 11.8, 15.2, y, y + 1.4, 11.7, { vidrio: 0x46515a, marco: 0xd3d5d4, nx: 3 });
    ventana('frente', 11.8, 15.2, y, y + 1.4, 16.7, { vidrio: 0x46515a, marco: 0xd3d5d4, nx: 3 });
    ventana('der', 12.8, 15.6, y, y + 1.4, 10.9, { vidrio: 0x5a656a, marco: 0xd3d5d4, nx: 2 });
    ventana('izq', 13.7, 15.5, y, y + 1.4, 2.6, { vidrio: 0x5a656a, marco: 0xd3d5d4, nx: 2 });
  }
  ventana('fondo', 4.8, 7.6, 12.9, 14.3, 16, { vidrio: 0x46515a, marco: 0xd3d5d4, nx: 2 });
}
