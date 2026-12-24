export const medidas = { ancho: 10.1, fondo: 7.6, alto: 7.42 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 6.0, R = 7.3;
  const CREMA = 0xcfc5ae, CREMA2 = 0xbdb29b, ZOC = 0x8d8578, TEJA = 0xa5573f, TEJA2 = 0x8c4633;
  const MARCO = 0xe4e0d6, VID = 0x2c3a48, MET = 0x5b4a3e;
  const L = Math.sqrt(10.1 * 10.1 + 2.5 * 2.5);
  const dx = 10.1 / L, dz = 2.5 / L;

  // point on the oblique facade: s along it, o outwards
  const P = (s, y, o) => [dx * s + dz * o, y, dz * s - dx * o];
  // box attached to the oblique facade
  const bar = (s0, s1, y0, y1, o, mat, col) => {
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
    cuad(P(s0, y1, o), P(s1, y1, o), P(s1, y1, 0), P(s0, y1, 0), mat, col);
    cuad(P(s0, y0, 0), P(s1, y0, 0), P(s1, y0, o), P(s0, y0, o), mat, col);
    cuad(P(s0, y0, 0), P(s0, y0, o), P(s0, y1, o), P(s0, y1, 0), mat, col);
    cuad(P(s1, y0, o), P(s1, y0, 0), P(s1, y1, 0), P(s1, y1, o), mat, col);
  };
  const vent = (s0, s1, y0, y1, nx) => {
    const g = 0.07;
    cuad(P(s0, y0, 0.02), P(s1, y0, 0.02), P(s1, y1, 0.02), P(s0, y1, 0.02), 'vidrio', VID);
    bar(s0, s1, y0, y0 + g, 0.07, 'liso', MARCO);
    bar(s0, s1, y1 - g, y1, 0.07, 'liso', MARCO);
    bar(s0, s0 + g, y0 + g, y1 - g, 0.07, 'liso', MARCO);
    bar(s1 - g, s1, y0 + g, y1 - g, 0.07, 'liso', MARCO);
    for (let i = 1; i < nx; i++) {
      const c = s0 + (s1 - s0) * i / nx;
      bar(c - 0.025, c + 0.025, y0 + g, y1 - g, 0.06, 'liso', MARCO);
    }
    bar(s0 - 0.08, s1 + 0.08, y0 - 0.09, y0, 0.13, 'concreto', CREMA2);
  };

  // main volume and oblique front wedge
  caja(0.2, 10.1, 0, H, 2.5, 7.6, 'concreto', CREMA);
  cuad([0, 0, 0], [10.1, 0, 2.5], [10.1, H, 2.5], [0, H, 0], 'concreto', CREMA);
  cuad([0.2, 0, 7.6], [0, 0, 0], [0, H, 0], [0.2, H, 7.6], 'concreto', CREMA);

  // gables
  cuad([0.1, H, 3.8], [0.2, H, 7.6], [0.1, R, 3.8], [0, H, 0], 'concreto', CREMA);
  cuad([10.1, H, 5.05], [10.1, H, 7.6], [10.1, R, 5.05], [10.1, H, 2.5], 'concreto', CREMA);

  // clay tile roof
  const ye = H - 0.1;
  const A = [0, ye, -0.3], B = [10.1, ye, 2.2];
  const C = [0.1, R, 3.8], D = [10.1, R, 5.05];
  const E = [0.2, H, 7.6], F = [10.1, H, 7.6];
  cuad(A, B, D, C, 'liso', TEJA);
  cuad(F, E, C, D, 'liso', TEJA);
  cuad([0, ye - 0.12, -0.3], [10.1, ye - 0.12, 2.2], B, A, 'liso', TEJA2);
  cuad([0, ye - 0.12, -0.3], [10.1, ye - 0.12, 2.2], [10.1, ye - 0.12, 2.5], [0, ye - 0.12, 0], 'liso', CREMA2);
  const mix = (a, b, t, h) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + h, a[2] + (b[2] - a[2]) * t];
  const N = 34;
  for (let i = 0; i < N; i++) {
    const t = (i + 0.5) / N, w = 0.009;
    const col = i % 3 === 0 ? TEJA2 : 0xb0634a;
    [[A, B], [E, F]].forEach(([a, b]) => {
      const m0 = mix(a, b, t, 0.07), m1 = mix(C, D, t, 0.07);
      cuad(mix(a, b, t - w, 0), m0, m1, mix(C, D, t - w, 0), 'liso', col);
      cuad(m0, mix(a, b, t + w, 0), mix(C, D, t + w, 0), m1, 'liso', col);
    });
  }
  // ridge cap
  cuad([0.1, R - 0.03, 3.62], [10.1, R - 0.03, 4.87], [10.1, R + 0.11, 5.05], [0.1, R + 0.11, 3.8], 'liso', TEJA2);
  cuad([10.1, R - 0.03, 5.23], [0.1, R - 0.03, 3.98], [0.1, R + 0.11, 3.8], [10.1, R + 0.11, 5.05], 'liso', TEJA2);

  // facade: plinth and floor band
  bar(0.02, 1.0, 0, 0.45, 0.04, 'concreto', ZOC);
  bar(2.1, 6.3, 0, 0.45, 0.04, 'concreto', ZOC);
  bar(9.3, 10.36, 0, 0.45, 0.04, 'concreto', ZOC);
  bar(0.02, 10.36, 2.95, 3.12, 0.06, 'concreto', CREMA2);

  // upper floor
  vent(1.0, 2.3, 3.95, 5.4, 2);
  vent(3.65, 5.05, 3.95, 5.4, 2);
  vent(6.15, 7.5, 3.95, 5.4, 2);
  vent(8.5, 9.6, 3.95, 5.4, 2);

  // ground floor: door, windows and metal garage door
  bar(1.0, 2.1, 0, 2.45, 0.05, 'liso', MARCO);
  bar(1.09, 2.01, 0, 2.1, 0.08, 'metal', MET);
  cuad(P(1.09, 2.15, 0.065), P(2.01, 2.15, 0.065), P(2.01, 2.38, 0.065), P(1.09, 2.38, 0.065), 'vidrio', VID);
  bar(1.88, 1.93, 0.95, 1.15, 0.13, 'metal', 0xb8b4aa);
  bar(0.85, 2.25, 2.5, 2.6, 0.5, 'concreto', CREMA2);
  vent(3.65, 5.05, 1.0, 2.4, 2);
  bar(6.3, 9.3, 0, 2.55, 0.05, 'liso', CREMA2);
  bar(6.4, 9.2, 0, 2.45, 0.07, 'metal', MET);
  for (let i = 1; i < 10; i++) {
    const s = 6.4 + 0.28 * i;
    bar(s - 0.02, s + 0.02, 0.05, 2.4, 0.1, 'metal', 0x4a3c33);
  }

  // back facade
  [[1.3, 2.6], [4.4, 5.7], [7.5, 8.8]].forEach(([a, b], i) => {
    ventana('fondo', a, b, 3.95, 5.3, 7.6, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.03 });
    if (i !== 1) ventana('fondo', a, b, 1.0, 2.3, 7.6, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.03 });
  });
  pano('fondo', 4.55, 5.5, 0, 2.1, 7.62, 'metal', MET);

  // right side: mostly blank wall with small windows
  ventana('der', 4.5, 5.4, 4.1, 5.2, 10.1, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.03 });
  ventana('der', 4.6, 5.3, 1.5, 2.3, 10.1, { vidrio: VID, marco: MARCO, saliente: 0.03 });
}
