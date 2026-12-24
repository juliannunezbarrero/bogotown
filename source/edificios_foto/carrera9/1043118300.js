export const medidas = { ancho: 44.5, fondo: 20.7, alto: 26.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xcfc6b3, CON2 = 0xb9b1a0, BRI = 0x98674f, BRI2 = 0x6b4536;
  const LOU = 0x8d8c8e, LOUD = 0x4c4b4e, GL = 0x4c6a66, GLG = 0x4f8370, GLD = 0x26302f;
  const MAR = 0xc4c7c5, MARD = 0x3a3d3e, AZUL = 0x2b78c8, TOLDO = 0x2446a8, NEG = 0x1d1d22;
  const ZB = 20.6, ZG = 2.2;
  const F = i => 3.8 + 3.4 * i; // floor levels of storeys 2..7

  const cil = (cx, cz, r, y0, y1) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', CON);
    }
    techo(cx - r * 0.7, cx + r * 0.7, cz - r * 0.7, cz + r * 0.7, y1, 'concreto', CON);
  };
  const lamas = (a0, a1, y0, y1, z) => {
    pano('frente', a0, a1, y0, y1, z - 0.02, 'metal', LOUD);
    const n = Math.max(1, Math.round((y1 - y0) / 0.25)), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, y0 + i * h + 0.03, y0 + (i + 1) * h - 0.04, z - 0.1, z, 'metal', LOU);
  };

  // ---------- Main volumes ----------
  caja(4.5, 40, 0, 6.9, ZG, ZB, 'concreto', CON);
  caja(4.6, 39.9, 6.9, 21.0, 0.35, ZB, 'concreto', CON);
  caja(4.6, 39.9, 6.6, 6.9, 0.3, ZG, 'concreto', CON);
  // set-back top storey
  caja(4.5, 40, 21.0, 24.0, 4.2, ZB, 'concreto', CON);
  caja(4.5, 40, 24.0, 24.3, 1.6, ZB, 'concreto', CON2);
  caja(4.5, 40, 24.0, 24.9, 1.6, 2.1, 'concreto', CON);

  // ---------- Brick facade with recessed windows ----------
  const nC = 8, w = 1.8, paso = 3.43, xi = 4.5 + (35.5 - 7 * paso - w) / 2;
  const sill = j => 8.5 + 3.4 * j, hv = 1.95;
  for (let j = 0; j <= 4; j++) {
    const y0 = j === 0 ? 6.9 : sill(j - 1) + hv;
    const y1 = j === 4 ? 21.6 : sill(j);
    caja(4.5, 40, y0, y1, 0, 0.35, 'ladrillo', BRI);
  }
  for (let j = 0; j < 4; j++) {
    const y0 = sill(j), y1 = y0 + hv;
    for (let i = 0; i <= nC; i++) {
      const a = i === 0 ? 4.5 : xi + (i - 1) * paso + w;
      const b = i === nC ? 40 : xi + i * paso;
      caja(a, b, y0, y1, 0, 0.35, 'ladrillo', BRI);
    }
    for (let i = 0; i < nC; i++) {
      const a = xi + i * paso;
      ventana('frente', a, a + w, y0, y1 - 0.38, 0.34, {vidrio: GL, marco: MAR, grosor: 0.05});
      ventana('frente', a, a + w, y1 - 0.38, y1, 0.34, {vidrio: GL, marco: MAR, grosor: 0.05, nx: 2});
      caja(a - 0.08, a + w + 0.08, y0 - 0.09, y0, -0.07, 0.35, 'concreto', CON);
      caja(a - 0.04, a + w + 0.04, y1, y1 + 0.07, -0.03, 0.3, 'concreto', CON2);
    }
  }
  pano('frente', 4.5, 40, 6.9, 7.13, -0.015, 'ladrillo', BRI2);
  caja(4.5, 40, 21.6, 21.7, 0, 0.4, 'concreto', CON);
  caja(4.5, 4.8, 21.0, 21.6, 0.35, 4.2, 'ladrillo', BRI);
  caja(39.7, 40, 21.0, 21.6, 0.35, 4.2, 'ladrillo', BRI);
  // green glazed returns at both ends of the brick volume
  ventana('der', 0.4, 3.55, 6.95, 20.95, 39.91, {vidrio: GLG, marco: MAR, nx: 2, ny: 16, grosor: 0.05});
  ventana('izq', 0.4, 3.55, 6.95, 20.95, 4.59, {vidrio: GLG, marco: MAR, nx: 2, ny: 16, grosor: 0.05});
  // top storey glazing
  for (let i = 0; i < 5; i++)
    ventana('frente', 4.8 + i * 7.1, 11.3 + i * 7.1, 21.3, 23.8, 4.2, {vidrio: GLG, marco: MARD, nx: 5});

  // ---------- Round columns ----------
  for (let i = 1; i < 5; i++) {
    const x = 4.5 + 7.1 * i;
    cil(x, 1.7, 0.38, 0, 6.6);
    cil(x, 1.85, 0.3, 21.0, 25.1);
  }
  cil(40.42, 3.05, 0.38, 0, 25.1);
  cil(4.08, 3.05, 0.38, 0, 25.1);

  // ---------- Ground floors, front ----------
  const bx = i => 4.5 + 7.1 * i;
  // bay 0: louvres, bay 1: louvres + glass
  lamas(4.6, 8.05, 3.1, 6.55, ZG);
  lamas(8.1, 11.25, 3.1, 6.55, ZG);
  lamas(11.95, 15.7, 3.1, 6.55, ZG);
  ventana('frente', 4.6, 11.25, 0.1, 3.1, ZG, {vidrio: GLD, marco: MARD, nx: 5});
  ventana('frente', 11.95, 15.7, 0.1, 3.1, ZG, {vidrio: GLD, marco: MARD, nx: 3});
  ventana('frente', 15.75, 18.35, 0.1, 6.55, ZG, {vidrio: GL, marco: MAR, nx: 2, ny: 9, grosor: 0.05});
  // bay 2: entrance
  ventana('frente', 19.05, 20.8, 0.1, 6.55, ZG, {vidrio: GL, marco: MAR, ny: 9, grosor: 0.05});
  ventana('frente', 20.8, 23.8, 2.7, 6.55, ZG, {vidrio: GL, marco: MAR, nx: 2, ny: 5, grosor: 0.05});
  ventana('frente', 23.8, 25.45, 0.1, 6.55, ZG, {vidrio: GL, marco: MAR, ny: 9, grosor: 0.05});
  ventana('frente', 20.8, 23.8, 0.05, 2.7, ZG, {vidrio: GLD, marco: MAR, nx: 3, grosor: 0.09});
  caja(20.85, 23.75, 3.35, 5.1, 1.98, ZG, 'liso', AZUL);
  aviso('frente', 20.85, 23.75, 3.35, 5.1, 1.96, 'cencosud', {fondo: AZUL, tinta: 0xffffff});
  caja(20.85, 23.75, 2.7, 3.3, 2.04, ZG, 'liso', NEG);
  aviso('frente', 20.85, 23.75, 2.75, 3.25, 2.02, 'AV 9a No 125-30', {fondo: NEG, tinta: 0xffffff});
  // bay 3: full glazing, right half on a plinth
  ventana('frente', 26.15, 28.6, 0.1, 6.55, ZG, {vidrio: GL, marco: MAR, nx: 2, ny: 9, grosor: 0.05});
  ventana('frente', 28.6, 32.55, 0.9, 6.55, ZG, {vidrio: GL, marco: MAR, nx: 2, ny: 8, grosor: 0.05});
  caja(28.6, 32.55, 0, 0.9, 2.05, ZG, 'concreto', CON);
  // bay 4: glass above louvres
  ventana('frente', 33.25, 39.9, 3.4, 6.55, ZG, {vidrio: GL, marco: MAR, nx: 3, ny: 4, grosor: 0.06});
  lamas(33.25, 36.55, 0.25, 3.35, ZG);
  lamas(36.6, 39.9, 0.25, 3.35, ZG);

  // restaurant terrace with black awning
  inclinado(4.7, 18.1, 2.5, -1.3, 3.3, ZG, 'liso', NEG);
  caja(4.7, 18.1, 2.2, 2.5, -1.34, -1.28, 'liso', NEG);
  caja(4.7, 18.1, 2.47, 2.54, -1.38, -1.28, 'metal', 0xd5d5d3);
  caja(4.7, 18.1, 0, 0.12, -1.3, ZG, 'concreto', 0x77736c);
  pano('frente', 4.8, 18.0, 0.12, 2.3, -1.22, 'vidrio', GLD);
  pano('izq', -1.22, ZG, 0.12, 2.5, 4.8, 'vidrio', GLD);
  pano('der', -1.22, ZG, 0.12, 2.5, 18.0, 'vidrio', GLD);
  caja(4.8, 18.0, 0.62, 0.85, -1.28, -1.22, 'metal', 0xa5a39d);
  for (let i = 0; i <= 9; i++) {
    const x = 4.8 + i * 1.46;
    caja(x, x + 0.07, 0.1, 2.5, -1.31, -1.22, 'metal', 0xc9cbcb);
  }

  // ---------- Right wing ----------
  caja(39.9, 42.5, 0, 24.2, 3.6, ZB, 'concreto', CON);
  caja(42.4, 43.7, 0, 24.9, 2.6, 9.1, 'concreto', CON);
  caja(42.5, 43.7, 0, 24.4, 15.3, ZB, 'concreto', CON);
  caja(42.5, 43.7, 24.0, 24.9, 9.1, 15.3, 'concreto', CON);
  caja(40, 42.4, 23.5, 24.9, 2.6, 3.7, 'concreto', CON);
  // ---------- Left wing ----------
  caja(2.0, 4.6, 0, 24.2, 3.6, ZB, 'concreto', CON);
  caja(0.15, 2.0, 0, 24.9, 2.6, 15.3, 'concreto', CON);
  caja(0.15, 2.0, 0, 24.4, 15.3, ZB, 'concreto', CON);
  caja(2.0, 4.5, 23.5, 24.9, 2.6, 3.7, 'concreto', CON);

  // recessed louvre strips with small windows
  const tiras = [[40.8, 42.4], [2.0, 3.7]];
  for (const [a, b] of tiras) {
    let y = 0.2;
    for (let i = 1; i <= 5; i++) {
      const v0 = F(i) + 0.9, v1 = v0 + 1.25;
      lamas(a, b, y, v0, 3.6);
      ventana('frente', a, b, v0, v1, 3.6, {vidrio: GL, marco: MAR, nx: 2, grosor: 0.05});
      y = v1;
    }
    lamas(a, b, y, 23.5, 3.6);
  }

  // concrete joints
  for (let k = 1; k < 14; k++) {
    const y = 0.4 + k * 1.7;
    if (y < 21) {
      pano('der', 2.6, 9.1, y, y + 0.04, 43.71, 'liso', 0xaba390);
      pano('izq', 2.6, ZB, y, y + 0.04, 0.14, 'liso', 0xaba390);
    }
    pano('der', 15.3, ZB, y, y + 0.04, 43.71, 'liso', 0xaba390);
  }

  // balconies on the right side
  for (let i = 0; i < 6; i++) {
    const y = F(i);
    caja(42.5, 44.45, y - 0.55, y, 9.1, 15.3, 'concreto', CON);
    ventana('der', 9.3, 14.4, y + 0.05, y + 2.6, 42.5, {vidrio: GL, marco: MARD, nx: 4});
    baranda('der', 9.15, 15.25, y, 44.38, {alto: 1.05, color: 0x2c2d30, cada: 0.35});
    baranda('frente', 43.7, 44.38, y, 9.15, {alto: 1.05, color: 0x2c2d30, cada: 0.3});
    baranda('fondo', 43.7, 44.38, y, 15.25, {alto: 1.05, color: 0x2c2d30, cada: 0.3});
  }
  // ground floor under the blue awning
  ventana('der', 9.3, 12.4, 0.1, 2.9, 42.5, {vidrio: GLD, marco: MARD, nx: 3});
  ventana('der', 12.6, 15.1, 0.1, 2.9, 42.5, {vidrio: GLD, marco: MARD, nx: 2});
  cuad([43.7, 3.7, 9.0], [43.7, 3.7, 15.4], [44.45, 2.5, 15.9], [44.45, 2.5, 8.5], 'liso', TOLDO);
  cuad([43.7, 3.7, 9.0], [44.45, 2.5, 8.5], [43.7, 2.5, 8.5], [43.7, 3.7, 9.0], 'liso', TOLDO);
  cuad([43.7, 3.7, 15.4], [44.45, 2.5, 15.9], [43.7, 2.5, 15.9], [43.7, 3.7, 15.4], 'liso', TOLDO);
  caja(44.4, 44.46, 2.25, 2.52, 8.5, 15.9, 'liso', TOLDO);

  // rooftop signs on both side walls
  caja(43.7, 43.86, 21.2, 24.3, 2.9, 8.9, 'liso', AZUL);
  aviso('der', 2.9, 8.9, 21.2, 24.3, 43.88, 'cencosud', {fondo: AZUL, tinta: 0xffffff});
  caja(0.04, 0.15, 21.2, 24.3, 2.9, 8.9, 'liso', AZUL);
  aviso('izq', 2.9, 8.9, 21.2, 24.3, 0.02, 'cencosud', {fondo: AZUL, tinta: 0xffffff});

  // left side: inferred column of windows
  for (let i = 0; i < 6; i++)
    ventana('izq', 10.4, 14.0, F(i) + 0.9, F(i) + 2.5, 0.15, {vidrio: GL, marco: MARD, nx: 3});

  // ---------- Back (inferred) ----------
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < nC; i++) {
      const a = xi + i * paso;
      ventana('fondo', a, a + w, F(j) + 1.0, F(j) + 2.8, ZB, {vidrio: GL, marco: MAR, nx: 2});
    }
  for (let i = 0; i < 4; i++)
    ventana('fondo', 7 + i * 8.5, 10 + i * 8.5, 0.9, 2.8, ZB, {vidrio: GLD, marco: MARD, nx: 3});

  // ---------- Roof ----------
  techo(4.6, 39.9, 2.1, 20.3, 24.32, 'concreto', 0x8f8c85);
  caja(4.5, 40, 24.3, 24.9, 20.3, ZB, 'concreto', CON);
  caja(4.5, 4.75, 24.2, 24.9, 2.1, 20.3, 'concreto', CON);
  caja(39.75, 40, 24.2, 24.9, 2.1, 20.3, 'concreto', CON);
  caja(17, 26, 24.3, 26.7, 11.5, 17, 'concreto', CON);
  caja(16.9, 26.1, 26.7, 26.8, 11.4, 17.1, 'concreto', CON2);
  ventana('frente', 18, 19.2, 24.4, 26.3, 11.5, {vidrio: GLD, marco: MARD});
  caja(29, 31.4, 24.3, 25.6, 12, 14.2, 'metal', 0xa7aaa9);
  caja(32.4, 34.8, 24.3, 25.6, 12, 14.2, 'metal', 0xa7aaa9);
}
