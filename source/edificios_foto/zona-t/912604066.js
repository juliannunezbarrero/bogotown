export const medidas = { ancho: 6.9, fondo: 9.3, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcdb68a, BLANCO = 0xcfc8b6, COPING = 0x4b4640;
  const PUERTA = 0x5a4545, PANEL = 0x6b6057, JUNTA = 0x2b2524;
  const VID = 0x59666b, MARCO = 0x34373a;
  const tonos = [0xd6c194, 0xcbb07c, 0xd9cba8, 0xc9b58c, 0xdcc9a0, 0xc6a873, 0xd2c5a6];
  const H = 6.2;

  // ---- Courtyard floor and perimeter walls ----
  caja(0, 6.9, 0, 0.1, 0.05, 9.3, 'concreto', 0x99958c);
  caja(0, 0.33, 0, H, 0, 0.4, 'concreto', PIEDRA);
  caja(5.05, 6.9, 0, H, 0, 0.4, 'concreto', PIEDRA);
  caja(0, 0.2, 0, H, 0.4, 9.3, 'concreto', 0xc2b08a);
  caja(6.7, 6.9, 0, H, 0.4, 1.3, 'concreto', 0xc2b08a);
  caja(0.2, 1.5, 0, H, 9.1, 9.3, 'concreto', 0xb9ad94);

  // Vertical stone slabs on the street wall
  const losas = (a0, a1, y0, y1, p, n, filas, s) => {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const desf = ((i * 3 + s) % 4) * 0.22;
      let y = y0;
      for (let j = 0; j < filas; j++) {
        const yf = j === filas - 1 ? y1 : y0 + (y1 - y0) * (j + 1) / filas - desf;
        pano('frente', a0 + i * w, a0 + (i + 1) * w, y, yf, p, 'liso', tonos[(i * 5 + j * 3 + s) % 7]);
        y = yf;
      }
    }
  };
  losas(0, 0.33, 0, H, -0.008, 1, 4, 2);
  losas(5.05, 6.9, 0, H, -0.008, 5, 4, 1);
  // Weathered base and stains under the coping
  pano('frente', 5.05, 6.9, 0, 0.16, -0.014, 'concreto', 0x8f8064);
  pano('frente', 0, 0.33, 0, 0.16, -0.014, 'concreto', 0x8f8064);
  pano('frente', 5.05, 6.9, 6.02, 6.14, -0.014, 'concreto', 0x9c8a68);
  pano('frente', 6.36, 6.46, 5.1, 6.02, -0.014, 'concreto', 0xa39474);

  // Thin dark coping
  caja(0, 6.9, H, H + 0.07, -0.04, 0.44, 'concreto', COPING);

  // ---- Large metal gate, recessed ----
  caja(0.33, 5.05, 0, H, 0.16, 0.36, 'metal', JUNTA);
  const gx = [0.38, 1.92, 3.44, 5.0];
  const altos = [0x6a6057, 0x72675b, 0x685651];
  const bajos = [0x594444, 0x5f4a49, 0x5b4545];
  for (let i = 0; i < 3; i++) {
    caja(gx[i] + 0.012, gx[i + 1] - 0.012, 3.86, 6.17, 0.12, 0.17, 'liso', altos[i]);
    caja(gx[i] + 0.012, gx[i + 1] - 0.012, 0.06, 3.79, 0.12, 0.17, 'liso', bajos[i]);
  }
  // Hinges
  [0.55, 1.5, 2.5, 3.4].forEach((y) => {
    caja(3.39, 3.48, y - 0.15, y + 0.15, 0.06, 0.13, 'metal', 0x3a2f2e);
  });
  // Lock and pull handle
  caja(1.98, 2.15, 1.98, 2.24, 0.08, 0.13, 'metal', 0x25262a);
  pano('frente', 2.03, 2.1, 2.07, 2.16, 0.075, 'metal', 0x9a9a98);
  caja(2.25, 2.3, 1.62, 2.5, 0.03, 0.07, 'metal', 0x8b8380);
  caja(2.25, 2.3, 1.68, 1.74, 0.06, 0.13, 'metal', 0x8b8380);
  caja(2.25, 2.3, 2.38, 2.44, 0.06, 0.13, 'metal', 0x8b8380);

  // No parking sign
  caja(2.42, 2.96, 2.48, 3.16, 0.095, 0.13, 'liso', 0xf0f0ee);
  const cx = 2.69, cy = 2.91, N = 20;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const P = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), 0.086];
    cuad(P(0.165, a), P(0.21, a), P(0.21, b), P(0.165, b), 'liso', 0xc3282d);
  }
  aviso('frente', 2.59, 2.79, 2.79, 3.03, 0.09, 'P', {fondo: 0xf0f0ee, tinta: 0x151515});
  cuad([2.56, 3.02, 0.082], [2.59, 3.05, 0.082], [2.82, 2.8, 0.082], [2.79, 2.77, 0.082], 'liso', 0xc3282d);
  aviso('frente', 2.45, 2.93, 2.59, 2.69, 0.088, 'PROHIBIDO', {fondo: 0xf0f0ee, tinta: 0x222222});
  aviso('frente', 2.45, 2.93, 2.5, 2.59, 0.088, 'PARQUEAR', {fondo: 0xf0f0ee, tinta: 0x222222});

  // Small yellow plate on the wall
  caja(5.42, 5.79, 3.36, 3.68, -0.03, 0.02, 'liso', 0xe0d38a);
  pano('frente', 5.49, 5.72, 3.48, 3.6, -0.036, 'liso', 0x2c2a22);
  pano('frente', 5.47, 5.74, 3.4, 3.43, -0.036, 'liso', 0x4a4632);

  // Floodlight below the coping
  caja(6.52, 6.76, 5.98, 6.12, -0.18, -0.04, 'metal', 0x3b3c3d);
  caja(6.61, 6.67, 6.04, 6.12, -0.06, 0.02, 'metal', 0x3b3c3d);
  pano('frente', 6.54, 6.74, 6.0, 6.1, -0.186, 'vidrio', 0xc8cdd0);

  // ---- Pale rear volume, three storeys ----
  const W = 9.3;
  caja(1.5, 4.9, 0, W, 5.6, 9.3, 'concreto', BLANCO);
  techo(1.6, 4.6, 5.7, 9.2, W + 0.01, 'concreto', 0x9b9a94);
  caja(1.5, 4.9, W, W + 0.14, 5.55, 5.75, 'concreto', 0xe0dccf);
  caja(1.5, 1.66, W, W + 0.14, 5.75, 9.3, 'concreto', 0xe0dccf);
  caja(1.66, 4.6, W, W + 0.14, 9.14, 9.3, 'concreto', 0xe0dccf);
  [[1.0, 2.4], [4.0, 5.5], [7.1, 8.6]].forEach((v) => {
    ventana('frente', 1.75, 2.85, v[0], v[1], 5.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    ventana('frente', 3.45, 4.75, v[0], v[1], 5.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    ventana('izq', 6.6, 8.2, v[0], v[1], 1.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  });

  // ---- Stone volume on the right, with oblique side facing the courtyard ----
  const T = 10.6;
  const A = [6.1, 1.2], B = [4.6, 6.5];
  caja(4.6, 6.9, 0, T, 6.5, 9.3, 'concreto', PIEDRA);
  pano('frente', 6.1, 6.9, 0, T, 1.2, 'concreto', PIEDRA);
  pano('der', 1.2, 6.5, 0, T, 6.9, 'concreto', 0xbfae8c);
  cuad([A[0], 0, A[1]], [B[0], 0, B[1]], [B[0], T, B[1]], [A[0], T, A[1]], 'concreto', PIEDRA);
  cuad([6.1, T, 1.2], [6.9, T, 1.2], [6.9, T, 6.5], [4.6, T, 6.5], 'concreto', 0x8f8c80);
  techo(4.7, 6.8, 6.5, 9.2, T + 0.01, 'concreto', 0x8f8c80);

  // Quad on the oblique wall: t along the wall, d outward offset
  const nxo = -0.962, nzo = -0.272;
  const obl = (t0, t1, y0, y1, d, mat, col) => {
    const q = (t, y) => [A[0] + (B[0] - A[0]) * t + nxo * d, y, A[1] + (B[1] - A[1]) * t + nzo * d];
    cuad(q(t0, y0), q(t1, y0), q(t1, y1), q(t0, y1), mat, col);
  };
  // Stone cladding on the oblique wall
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) {
    obl(i / 7, (i + 1) / 7, 5.6 + j, 6.6 + j, 0.01, 'liso', tonos[(i * 3 + j * 2) % 7]);
  }
  // Ribbon windows with five panes
  [[4.0, 5.3], [7.6, 9.2]].forEach((v) => {
    obl(0.1, 0.84, v[0] - 0.08, v[1] + 0.08, 0.025, 'metal', MARCO);
    for (let i = 0; i < 5; i++) {
      const t = 0.115 + i * 0.143;
      obl(t, t + 0.133, v[0], v[1], 0.04, 'vidrio', VID);
    }
  });
  // Greenish metal edge along the roof
  obl(0, 1, T - 0.16, T + 0.12, 0.05, 'metal', 0x737b6c);
  cuad([6.052, T + 0.12, 1.186], [4.552, T + 0.12, 6.486], [4.8, T + 0.12, 6.55], [6.3, T + 0.12, 1.25], 'metal', 0x7f8778);
  cuad([4.8, T, 6.55], [6.3, T, 1.25], [6.3, T + 0.12, 1.25], [4.8, T + 0.12, 6.55], 'metal', 0x737b6c);

  // Projecting corner pier and street-side window
  caja(6.0, 6.3, 0, 10.93, 1.08, 1.45, 'concreto', 0xcfb27c);
  caja(5.97, 6.33, 10.9, 11.0, 1.05, 1.48, 'concreto', 0x8b7655);
  for (let j = 0; j < 5; j++) {
    pano('frente', 6.0, 6.3, 6.2 + j * 0.92, 7.1 + j * 0.92, 1.072, 'liso', tonos[(j * 3 + 1) % 7]);
  }
  ventana('frente', 6.36, 6.86, 6.75, 9.3, 1.2, {vidrio: 0x66757a, marco: MARCO, nx: 2, ny: 5, grosor: 0.05});
  pano('frente', 6.3, 6.9, 9.4, T, 1.19, 'liso', 0xd3b987);
  caja(6.3, 6.9, T, T + 0.14, 1.12, 1.4, 'concreto', 0x9b8763);
  caja(6.76, 6.9, T, T + 0.14, 1.4, 9.3, 'concreto', 0x9b8763);
  caja(4.6, 6.76, T, T + 0.14, 9.16, 9.3, 'concreto', 0x9b8763);
  caja(4.6, 4.74, T, T + 0.14, 6.5, 9.16, 'concreto', 0x9b8763);

  // ---- Inferred back facade ----
  [[1.0, 2.3], [4.1, 5.4], [7.2, 8.5]].forEach((v) => {
    ventana('fondo', 1.9, 3.0, v[0], v[1], 9.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 3.4, 4.4, v[0], v[1], 9.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 5.1, 6.4, v[0], v[1], 9.3, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  });
}
