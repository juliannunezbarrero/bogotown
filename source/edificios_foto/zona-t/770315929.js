export const medidas = { ancho: 19.8, fondo: 20.8, alto: 27.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xa9714f, L2 = 0x99634a, LD = 0x8a5540, C = 0xa7a69c, CR = 0xd2c6a6;
  const N = 0x1d1e20, V = 0x8c9a9f, V2 = 0xb4bcbb, VD = 0x4d5a61, TC = 0x9c4f38, G = 0x55595c;
  const H = 2.75, S0 = 7.15, HW = 1.6, TOP = 23.6;
  const sof = (x0, x1, z0, z1, y, m, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- main tower ----------
  caja(5.1, 16.6, 0, TOP, 1.6, 19.6, 'ladrillo', L);
  caja(6.25, 14.1, 5.95, TOP, 0.3, 1.7, 'ladrillo', L);
  caja(10.2, 16.6, 0, 5.95, 0.3, 1.7, 'ladrillo', L);
  // left pier, ending in a chimney
  caja(5.1, 6.0, 0, 25.8, 1.1, 2.7, 'ladrillo', L);
  caja(5.3, 5.8, 25.8, 25.9, 1.3, 2.5, 'liso', G);
  // tall right pier
  caja(14.1, 16.6, 5.95, 27.3, 0, 2.2, 'ladrillo', L);
  pano('izq', 0.6, 1.6, 26.2, 26.9, 14.08, 'liso', N);

  // front skin, lower right
  caja(10.2, 16.6, 0, 4.4, 0, 0.3, 'ladrillo', L);
  caja(10.2, 12.2, 4.4, 5.95, 0, 0.3, 'ladrillo', L);
  caja(14.1, 16.6, 4.4, 5.95, 0, 0.3, 'ladrillo', L);
  // front skin between bays and window column
  caja(9.6, 12.2, 5.95, 18.15, 0, 0.3, 'ladrillo', L);
  sof(10.9, 12.2, 0, 0.3, 5.95, 'ladrillo', L);
  caja(9.6, 10.9, 18.15, TOP, 0, 0.3, 'ladrillo', L);

  // corner bays: brick bands and recessed windows
  let y = 5.95;
  for (let k = 0; k < 6; k++) {
    const s = S0 + k * H, t = s + HW;
    caja(6.0, 9.6, y, s, 0, 1.6, 'ladrillo', L);
    pano('frente', 6.0, 9.6, s - 0.2, s, -0.01, 'ladrillo', L2);
    const g = k === 2 || k === 0 ? V2 : (k > 3 ? VD : V);
    ventana('frente', 6.25, 8.85, s, t, 0.29, {vidrio: g, marco: N});
    ventana('frente', 8.85, 9.6, s, t, 0.29, {vidrio: g, marco: N, ny: k % 2 ? 2 : 1});
    ventana('izq', 0.3, 1.1, s, t, 6.24, {vidrio: g, marco: N});
    sof(6.0, 9.6, 0, 1.1, t, 'ladrillo', L2);
    pano('frente', 6.0, 9.6, t, t + 0.22, -0.01, 'ladrillo', L2);
    y = t;
  }
  aviso('frente', 7.1, 8.1, 15.75, 16.75, 0.2, 'SE VENDE', {fondo: 0xf1eeee, tinta: 0xc23a36});
  caja(6.0, 9.6, y, TOP, 0, 1.6, 'ladrillo', L);

  // stair-like window column with concrete spandrels
  for (let k = 0; k < 5; k++) {
    const s = 4.4 + k * H, t = s + HW;
    ventana('frente', 12.2, 13.65, s, t, 0.27, {vidrio: k === 2 ? VD : (k === 0 ? V : V2), marco: N});
    ventana('frente', 13.65, 14.1, s, t, 0.27, {vidrio: k === 2 ? VD : V, marco: N});
    caja(12.2, 14.1, t, s + H, 0.12, 0.3, 'concreto', C);
    sof(12.2, 14.1, 0.12, 0.3, t, 'concreto', C);
  }
  // wide window and arch
  const w0 = 10.9, w1 = 14.1, ys = 20.9, cx = 12.5, R = 1.6;
  ventana('frente', w0, 13.5, 18.15, 19.8, 0.27, {vidrio: VD, marco: N});
  ventana('frente', 13.5, w1, 18.15, 19.8, 0.27, {vidrio: VD, marco: N});
  caja(w0, w1, 19.8, ys, 0.12, 0.3, 'concreto', C);
  sof(w0, w1, 0.12, 0.3, 19.8, 'concreto', C);
  pano('frente', w0, w1, ys, 22.55, 0.27, 'vidrio', V2);
  caja(w0, w1, 22.55, TOP, 0, 0.3, 'ladrillo', L);
  const n = 16;
  for (let i = 0; i < n; i++) {
    const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
    const xa = cx + R * Math.cos(a), ya = ys + R * Math.sin(a);
    const xb = cx + R * Math.cos(b), yb = ys + R * Math.sin(b);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, 22.55, 0], [xa, 22.55, 0], 'ladrillo', L);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.3], [xa, ya, 0.3], 'ladrillo', L2);
    const q = 1.13;
    cuad([xa, ya, -0.012], [xb, yb, -0.012],
      [cx + R * q * Math.cos(b), ys + R * q * Math.sin(b), -0.012],
      [cx + R * q * Math.cos(a), ys + R * q * Math.sin(a), -0.012], 'ladrillo', L2);
  }

  // ---------- recessed entrance ----------
  sof(6.0, 10.9, 0, 1.6, 5.95, 'ladrillo', L2);
  cuad([8.9, 0, 1.6], [10.2, 0, 0], [10.2, 5.95, 0], [8.9, 5.95, 1.6], 'ladrillo', L);
  for (let i = 0; i < 30; i++) {
    const yy = i * 0.198;
    caja(10.1, 10.28, yy, yy + 0.1, -0.09, 0.1, 'ladrillo', LD);
  }
  ventana('frente', 6.5, 8.3, 4.35, 5.85, 1.59, {vidrio: V2, marco: N});
  ventana('frente', 8.3, 8.85, 4.35, 5.85, 1.59, {vidrio: V, marco: N});
  pano('frente', 6.45, 8.9, 2.7, 3.0, 1.58, 'ladrillo', L2);
  ventana('frente', 6.7, 8.8, 0.02, 2.65, 1.59, {vidrio: 0x30302f, marco: 0x2b211d, nx: 2, grosor: 0.1});
  aviso('frente', 6.7, 7.6, 2.74, 2.98, 1.54, '9-71', {fondo: L2, tinta: 0x1b1b1b});
  // terracotta pilaster and beam
  caja(6.0, 6.4, 2.6, 5.94, 1.0, 1.65, 'liso', TC);
  sof(6.0, 6.4, 1.0, 1.6, 2.6, 'liso', TC);
  caja(5.1, 6.2, 5.6, 5.94, 1.03, 1.2, 'liso', TC);
  pano('frente', 5.25, 5.95, 1.95, 2.45, 1.08, 'metal', N);
  // lamps
  caja(10.7, 10.76, 3.5, 4.4, -0.12, 0.02, 'metal', N);
  caja(10.5, 11.0, 4.4, 4.5, -0.3, 0.02, 'metal', 0xc9c9c6);
  // low window
  ventana('frente', 11.0, 14.2, 0.9, 2.2, 0, {vidrio: 0x33302f, marco: N, nx: 3});
  pano('frente', 10.9, 14.3, 2.28, 2.5, -0.01, 'ladrillo', L2);

  // cream stone planters
  caja(10.4, 16.9, 0, 0.8, -0.9, 0, 'concreto', CR);
  techo(10.55, 16.75, -0.75, -0.02, 0.81, 'liso', 0x514936);
  caja(5.2, 8.0, 0, 0.75, -1.2, 1.1, 'concreto', CR);
  techo(5.35, 7.85, -1.05, 1.0, 0.76, 'liso', 0x514936);
  for (let i = 0; i < 6; i++) {
    const px = 12.6 + i * 0.7;
    cuad([px, 0.8, -0.4], [px + 0.08, 0.8, -0.4], [px - 0.35, 1.75, -0.45], [px - 0.38, 1.75, -0.45], 'liso', 0x596944);
    cuad([px, 0.8, -0.4], [px + 0.08, 0.8, -0.4], [px + 0.42, 1.7, -0.35], [px + 0.38, 1.7, -0.35], 'liso', 0x66774c);
    cuad([px, 0.8, -0.4], [px + 0.1, 0.8, -0.4], [px + 0.06, 1.95, -0.5], [px + 0.03, 1.95, -0.5], 'liso', 0x596944);
  }

  // ---------- garage wing, left ----------
  caja(0, 5.1, 0, 4.4, 0.35, 20.6, 'ladrillo', L);
  caja(0, 0.25, 0, 4.4, 0, 0.35, 'ladrillo', L);
  caja(4.95, 5.1, 0, 2.7, 0, 0.35, 'metal', N);
  caja(0.25, 5.1, 2.7, 4.4, 0, 0.35, 'concreto', C);
  sof(0.25, 5.1, 0, 0.35, 2.7, 'concreto', C);
  for (let i = 1; i < 4; i++) pano('frente', 0.25, 5.1, 2.7 + i * 0.42, 2.725 + i * 0.42, -0.01, 'liso', 0x77776f);
  pano('frente', 0.25, 4.95, 0, 2.7, 0.33, 'liso', 0x241b18);
  for (let i = 0; i < 20; i++) {
    const a = 0.33 + i * 0.23;
    caja(a, a + 0.15, 0.1, 2.6, 0.26, 0.34, 'liso', 0x633526);
  }
  for (const a of [0.25, 1.8, 3.3]) caja(a, a + 0.09, 0, 2.7, 0.2, 0.34, 'metal', N);
  aviso('frente', 1.92, 2.18, 1.5, 1.85, 0.24, 'P', {fondo: 0xd6a22c, tinta: 0x222222});
  // glazed room above the garage
  caja(0.05, 5.1, 4.4, 5.8, 0.12, 5.0, 'liso', 0x3a3d3e);
  caja(0, 5.1, 5.8, 6.0, 0, 5.1, 'metal', N);
  caja(0, 5.1, 4.4, 4.52, 0, 0.14, 'metal', N);
  rejilla(0.1, 5.05, 4.5, 5.82, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.11, {vidrio: i === 3 ? 0x9fb5b3 : V, marco: N, grosor: 0.09});
  });
  ventana('izq', 0.3, 4.8, 4.5, 5.8, 0.05, {vidrio: V, marco: N, nx: 4, saliente: 0.04});
  // upper terrace
  caja(0.05, 3.1, 5.9, 6.35, 1.8, 5.0, 'ladrillo', L);
  baranda('frente', 0.1, 3.1, 6.35, 1.86, {alto: 1.05, color: N, vidrio: V2});
  baranda('izq', 1.9, 4.95, 6.35, 0.12, {alto: 1.05, color: N, vidrio: V2});
  baranda('izq', 5.2, 20.5, 4.4, 0.1, {alto: 1.1, color: N, cada: 0.3});
  techo(0.05, 3.05, 5.15, 20.5, 4.42, 'concreto', 0x8f7c6c);

  // ---------- set-back strip of the tower ----------
  caja(3.1, 5.15, 4.4, 22.7, 2.0, 18.8, 'ladrillo', L);
  for (let k = 0; k < 6; k++) {
    const s = 7.0 + k * H, t = s + (k === 5 ? 0.7 : 1.15);
    ventana('frente', 3.4, 5.0, s, t, 1.99, {vidrio: k === 2 ? V2 : VD, marco: N});
    pano('frente', 3.1, 5.1, t + 0.06, t + 0.25, 1.98, 'ladrillo', L2);
    pano('frente', 3.1, 5.1, s - 0.3, s - 0.1, 1.98, 'ladrillo', L2);
    for (let j = 0; j < 4; j++) {
      const a = 3.6 + j * 3.8;
      ventana('izq', a, a + 1.9, s, s + 1.3, 3.1, {vidrio: V, marco: N, nx: 2});
    }
  }
  // slanted glass at the top of the strip
  inclinado(3.1, 5.1, 22.7, 2.1, 23.6, 3.5, 'vidrio', V);
  caja(3.1, 5.15, 22.7, 23.6, 3.5, 18.8, 'ladrillo', L);
  cuad([3.1, 22.7, 2.1], [3.1, 22.7, 3.5], [3.1, 23.6, 3.5], [3.1, 23.6, 3.5], 'metal', G);

  // ---------- right side of the tower ----------
  // narrow slot of windows and concrete
  pano('der', 2.35, 3.05, 4.5, 22.6, 16.615, 'concreto', C);
  for (let k = 0; k < 7; k++) {
    const s = 4.7 + k * H;
    ventana('der', 2.4, 3.0, s, s + 1.4, 16.62, {vidrio: VD, marco: N});
  }
  caja(16.6, 16.72, 4.5, 23.4, 3.5, 3.65, 'metal', TC);
  // projecting horizontal bands with ribbon windows
  const b0 = 5.2, b1 = 18.6, bx = 17.6;
  caja(16.5, bx - 0.25, 6.0, 20.6, b0 + 0.25, b1 - 0.1, 'ladrillo', L);
  sof(16.6, bx, b0, b1, 6.0, 'ladrillo', L2);
  let yb = 6.0;
  for (let k = 0; k < 5; k++) {
    const s = S0 + k * H, t = s + 1.5;
    caja(16.5, bx, yb, s, b0, b1, 'ladrillo', L);
    rejilla(b0 + 0.25, b1 - 0.1, s, t, 7, 1, (a0, a1, y0, y1, i) => {
      ventana('der', a0, a1, y0, y1, bx - 0.24, {vidrio: (i + k) % 3 ? V2 : V, marco: N, nx: i % 2 ? 2 : 1});
    });
    ventana('frente', 16.62, bx - 0.25, s, t, b0 + 0.24, {vidrio: VD, marco: N});
    sof(16.6, bx, b0, b1, t, 'ladrillo', L2);
    yb = t;
  }
  caja(16.5, bx, yb, 20.75, b0, b1, 'ladrillo', L);
  // set-back top floor with dark roof edge
  rejilla(b0 + 0.6, b1 - 0.3, 20.95, 22.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 16.62, {vidrio: V2, marco: N, nx: 2});
  });
  caja(16.4, 17.0, 22.75, 23.2, b0 + 0.3, b1, 'metal', G);
  sof(16.6, 17.0, b0 + 0.3, b1, 22.75, 'metal', G);

  // ---------- low wing on the right ----------
  caja(16.6, 19.8, 0, 4.5, 0.05, 20.6, 'ladrillo', L);
  techo(16.65, 19.75, 0.1, 20.5, 4.52, 'concreto', 0x98846f);
  pano('frente', 16.6, 19.8, 4.2, 4.5, 0.04, 'ladrillo', L2);
  caja(17.2, 19.1, 0, 2.9, -0.02, 0.1, 'metal', N);
  for (let d = 0; d < 2; d++) {
    const a = 17.28 + d * 0.92;
    for (let i = 0; i < 18; i++) {
      pano('frente', a, a + 0.82, 0.2 + i * 0.145, 0.26 + i * 0.145, -0.03, 'metal', 0x3b3d40);
    }
  }
  caja(19.1, 19.8, 0, 0.8, -0.9, 0.06, 'concreto', CR);
  baranda('frente', 16.65, 19.75, 4.5, 0.12, {alto: 2.3, color: N, cada: 0.16});
  caja(16.6, 19.8, 5.6, 5.66, 0.1, 0.15, 'metal', N);
  baranda('der', 0.15, 5.0, 4.5, 19.7, {alto: 2.3, color: N, cada: 0.25});
  caja(19.5, 19.8, 4.5, 6.6, 5.0, 20.6, 'ladrillo', L);
  // terrace greenery
  for (let i = 0; i < 5; i++) {
    const a = 17.3 + i * 0.44;
    caja(a, a + 0.5, 4.5, 5.2 + ((i * 7) % 4) * 0.25, 0.6 + (i % 2) * 0.25, 1.4, 'liso', i % 2 ? 0x4c6136 : 0x5d713f);
  }

  // ---------- back ----------
  for (let k = 0; k < 7; k++) {
    const s = 4.6 + k * H;
    rejilla(5.7, 16.1, s, s + 1.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 19.6, {vidrio: V, marco: N, nx: 2});
    }, {margenX: 0.45, margenY: 0});
    pano('fondo', 5.1, 16.6, s - 0.4, s - 0.2, 19.61, 'ladrillo', L2);
  }
  ventana('fondo', 7.5, 9.5, 0.05, 2.4, 19.6, {vidrio: VD, marco: N, nx: 2});

  // ---------- roof ----------
  techo(5.2, 16.5, 2.8, 19.5, TOP + 0.02, 'concreto', 0x8b8378);
  caja(6.0, 14.1, TOP, TOP + 0.3, 0.35, 0.6, 'metal', G);
  caja(5.1, 5.3, TOP, 24.0, 2.7, 19.6, 'ladrillo', L);
  caja(16.4, 16.6, TOP, 24.0, 2.2, 19.6, 'ladrillo', L);
  caja(5.3, 16.4, TOP, 24.0, 19.4, 19.6, 'ladrillo', L);
  caja(9.0, 13.0, TOP, 25.7, 9.5, 14.0, 'ladrillo', L);
  caja(8.85, 13.15, 25.7, 25.85, 9.35, 14.15, 'concreto', C);
  pano('frente', 10.4, 11.3, TOP, 25.6, 9.48, 'metal', G);
  caja(14.6, 15.8, TOP, 25.4, 15.5, 16.6, 'ladrillo', L);
}
