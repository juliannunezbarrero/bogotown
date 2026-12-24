export const medidas = { ancho: 16.8, fondo: 5.8, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.8, D = 5.8, H = 3.9, X0 = 0.93;
  const BRICK = 0xa9573c, PIL = 0xb05c40, BASE = 0xb0603f, JOINT = 0x6e3425;
  const CAP = 0x6b5846, BLUE = 0x1c4a9c, DARK = 0x2a2c30, WHITE = 0xe4e4e0;

  // ---- Courtyard floor ----
  caja(0, W, 0, 0.06, 0.05, D, 'concreto', 0x8d8780);

  // ---- Street wall, returns and back wall ----
  caja(X0, W, 0, H, 0, 0.25, 'ladrillo', BRICK);
  caja(X0, X0 + 0.25, 0, H, 0.25, D, 'ladrillo', BRICK);
  caja(W - 0.25, W, 0, H, 0.25, D, 'ladrillo', BRICK);
  caja(X0 + 0.25, W - 0.25, 0, H, D - 0.25, D, 'ladrillo', BRICK);
  caja(0, X0, 0, 2.5, D - 0.2, D, 'ladrillo', BRICK);

  // Smooth painted plinth
  caja(X0, W, 0, 0.62, -0.05, 0, 'liso', BASE);
  // Subtle change of brickwork at mid height
  caja(X0, W, 2.33, 2.36, -0.012, 0, 'liso', 0x91492f);

  // Thin projecting coping and the course below it
  caja(X0, W, H - 0.1, H - 0.04, -0.09, 0, 'ladrillo', PIL);
  caja(X0, W, H - 0.04, H + 0.03, -0.14, 0.3, 'concreto', CAP);
  caja(X0, X0 + 0.3, H - 0.04, H + 0.03, 0.3, D, 'concreto', CAP);
  caja(W - 0.3, W, H - 0.04, H + 0.03, 0.3, D, 'concreto', CAP);

  // ---- Brick pilasters with marked courses ----
  const pil = [1.18, 3.95, 6.72, 9.49, 12.26, 15.03];
  for (const x of pil) {
    caja(x, x + 0.27, 0.62, H - 0.1, -0.1, 0, 'ladrillo', PIL);
    caja(x - 0.02, x + 0.29, 0, 0.62, -0.13, 0, 'liso', BASE);
    for (let y = 0.74; y < H - 0.15; y += 0.125) {
      pano('frente', x, x + 0.27, y, y + 0.018, -0.106, 'liso', JOINT);
    }
  }

  // Worn and patched brick areas
  const marks = [
    [3.35, 1.62, 0.22, 0.05], [3.5, 1.5, 0.18, 0.05], [3.62, 1.38, 0.14, 0.05],
    [2.55, 2.05, 0.3, 0.03], [5.1, 1.95, 0.35, 0.03], [8.2, 1.7, 0.28, 0.04],
    [11.2, 1.45, 0.3, 0.04], [13.6, 2.0, 0.25, 0.04]
  ];
  for (const [x, y, w, h] of marks) {
    pano('frente', x, x + w, y, y + h, -0.008, 'liso', 0x7c3d2a);
  }

  // ---- White one-way arrow sign ----
  caja(5.48, 6.06, 2.73, 2.92, -0.03, 0, 'metal', 0x55524d);
  aviso('frente', 5.5, 6.04, 2.75, 2.9, -0.036, '→', {fondo: 0xe2dfd6, tinta: 0x222222});

  // ---- Blue metal gate at the left end ----
  caja(0, 0.6, 0.04, 2.5, 0.06, 0.13, 'metal', BLUE);
  caja(0, 0.6, 2.43, 2.5, 0.02, 0.06, 'metal', 0x2859ae);
  caja(0, 0.6, 0.04, 0.12, 0.02, 0.06, 'metal', 0x173d82);
  caja(0.53, 0.6, 0.12, 2.43, 0.02, 0.06, 'metal', 0x2859ae);
  caja(0.6, X0, 0, 2.5, 0, 0.3, 'liso', 0xa65a42);
  // Mesh above the gate
  for (let i = 0; i <= 6; i++) {
    const x = i * 0.095;
    caja(x, x + 0.012, 2.5, 2.84, 0.09, 0.102, 'metal', 0x8b8f90);
  }
  for (let j = 1; j <= 3; j++) {
    caja(0, X0, 2.5 + j * 0.11, 2.512 + j * 0.11, 0.09, 0.102, 'metal', 0x8b8f90);
  }

  // Metal gate bracket and its stay rods
  caja(0.62, 1.16, 2.15, 2.43, -0.16, 0, 'metal', 0x687064);
  for (const y of [2.22, 2.36]) {
    cuad([1.14, y, -0.15], [1.95, 2.36, 0], [1.95, 2.385, 0], [1.14, y + 0.025, -0.15], 'metal', 0x9a9d98);
  }
  caja(1.93, 1.96, 2.26, 2.44, -0.03, 0, 'metal', 0x858780);

  // ---- Electric fence ----
  caja(0.83, 0.88, 2.5, 4.35, 0.12, 0.17, 'metal', DARK);
  caja(0.72, 0.76, 2.5, 4.2, 0.2, 0.24, 'metal', DARK);
  for (let i = 0; i < 4; i++) {
    const y = 3.62 + i * 0.18;
    caja(0.8, 0.91, y, y + 0.05, 0.1, 0.19, 'liso', 0x17181a);
  }
  const posts = [1.0, 8.85, 16.7];
  for (const x of posts) {
    caja(x, x + 0.05, H, 4.85, 0.1, 0.15, 'metal', WHITE);
    caja(x - 0.01, x + 0.06, 4.74, 4.79, 0.08, 0.17, 'liso', DARK);
  }
  for (let k = 0; k < 2; k++) {
    const a = posts[k] + 0.025, b = posts[k + 1] + 0.025, n = 8;
    for (let i = 0; i < n; i++) {
      const t = i / n, u = (i + 1) / n;
      const xa = a + (b - a) * t, xb = a + (b - a) * u;
      const ya = 4.76 - 0.32 * t * (1 - t), yb = 4.76 - 0.32 * u * (1 - u);
      cuad([xa, ya, 0.125], [xb, yb, 0.125], [xb, yb + 0.014, 0.125], [xa, ya + 0.014, 0.125], 'metal', DARK);
    }
  }

  // ---- Inferred low rear volume, set back behind the blind street wall ----
  // The street wall has no windows; the glazing faces the inner courtyard.
  const R0 = X0 + 0.25, R1 = W - 0.25, Z = 3.4, ZB = D - 0.25;
  caja(R0, R1, 0, 4.2, Z, ZB, 'ladrillo', 0x9b553f);
  inclinado(R0, R1, 4.27, Z - 0.15, 4.55, ZB, 'metal', 0x555a5c);
  caja(R0, R1, 4.15, 4.27, Z - 0.15, Z, 'metal', 0x4a4e50);
  pano('fondo', R0, R1, 4.2, 4.55, ZB, 'liso', 0x9b553f);
  cuad([R0, 4.2, Z], [R0, 4.2, ZB], [R0, 4.55, ZB], [R0, 4.29, Z], 'liso', 0x9b553f);
  cuad([R1, 4.2, Z], [R1, 4.2, ZB], [R1, 4.55, ZB], [R1, 4.29, Z], 'liso', 0x9b553f);
  rejilla(R0 + 0.2, R1 - 0.2, 0.9, 4.1, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      caja(a0 + 0.6, a1 - 0.6, 0.06, 2.3, Z - 0.05, Z, 'metal', 0x454a4d);
    } else {
      ventana('frente', a0, a1, y0, 2.5, Z, {vidrio: 0x53636b, marco: 0x45494b, nx: 3, ny: 1});
    }
    ventana('frente', a0, a1, 2.75, y1, Z, {vidrio: 0x53636b, marco: 0x45494b, nx: 3, ny: 2});
  }, {margenX: 0.15, margenY: 0});
}
