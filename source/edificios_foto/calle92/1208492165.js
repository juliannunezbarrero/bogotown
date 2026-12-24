export const medidas = { ancho: 9.5, fondo: 26.1, alto: 29.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x4a4d54, JUNTA = 0x2b2d32, FIN = 0x3f4248;
  const LAD = 0xa8613f, BLANCO = 0xcfd2d2, BALCON = 0x92969a, OSC = 0x33363a;
  const VID = 0x6f8799, MARCO = 0xb9bdc0, ALTO = 2.7, BASE = 2.6, N = 9;
  const TOP = BASE + N * ALTO; // 26.9
  const F = i => BASE + i * ALTO;

  // ---------- main core ----------
  caja(0.9, 8.5, 0, TOP, 1.35, 25.9, 'ladrillo', LAD);
  techo(0.9, 8.5, 1.35, 25.9, TOP + 0.02, 'concreto', 0x85868a);

  // ---------- front piers, narrowing in a curve at the base ----------
  const topL = 27.7, topR = 28.3, ZP = 3.2;
  caja(0, 2, BASE, topL, 0, ZP, 'liso', GRIS);
  caja(7.5, 9.5, BASE, topR, 0, ZP, 'liso', GRIS);
  caja(0, 1.2, 0, BASE, 0, ZP, 'liso', GRIS);
  caja(8.3, 9.5, 0, BASE, 0, ZP, 'liso', GRIS);
  const ancho = y => 1.2 + 0.8 * Math.pow(Math.min(y, BASE) / BASE, 2.4);
  const K = 8;
  for (let k = 0; k < K; k++) {
    const y0 = BASE * k / K, y1 = BASE * (k + 1) / K;
    const w0 = ancho(y0), w1 = ancho(y1);
    cuad([1.2, y0, 0], [w0, y0, 0], [w1, y1, 0], [1.2, y1, 0], 'liso', GRIS);
    cuad([w0, y0, 0], [w0, y0, ZP], [w1, y1, ZP], [w1, y1, 0], 'liso', OSC);
    cuad([8.3, y0, 0], [9.5 - w0, y0, 0], [9.5 - w1, y1, 0], [8.3, y1, 0], 'liso', GRIS);
    cuad([9.5 - w0, y0, 0], [9.5 - w0, y0, ZP], [9.5 - w1, y1, ZP], [9.5 - w1, y1, 0], 'liso', OSC);
  }
  // cladding joints
  const paso = ALTO / 4;
  for (let y = 0.575; y < topR - 0.2; y += paso) {
    const w = ancho(y);
    if (y < topL - 0.2) {
      pano('frente', 0, w, y, y + 0.035, -0.012, 'liso', JUNTA);
      pano('izq', 0, ZP, y, y + 0.035, -0.0, 'liso', JUNTA);
    }
    pano('frente', 9.5 - w, 9.5, y, y + 0.035, -0.012, 'liso', JUNTA);
    pano('der', 0, ZP, y, y + 0.035, 9.5, 'liso', JUNTA);
  }
  // small number plate by the entrance
  pano('frente', 0.25, 0.65, 2.2, 2.35, -0.015, 'metal', 0xd8d8d2);

  // ---------- recessed ground floor ----------
  pano('frente', 1.2, 8.3, 0, 0.9, 1.33, 'liso', OSC);
  ventana('frente', 2.3, 4.6, 1.0, 2.15, 1.35, {vidrio: 0x34414a, marco: 0x55585c, nx: 3});
  ventana('frente', 5.4, 7.2, 1.0, 2.15, 1.35, {vidrio: 0x34414a, marco: 0x55585c, nx: 2});

  // ---------- central glazed strip and curved balconies ----------
  const BX0 = 3.0, BX1 = 6.4, SEG = 12, ZB = 0.3;
  const curva = (k, r) => {
    const t = -1 + 2 * k / SEG;
    const cx = (BX0 + BX1) / 2, h = (BX1 - BX0) / 2 - r;
    return [cx + h * t, ZB - (1.2 - r) * Math.pow(Math.max(0, 1 - t * t), 0.62)];
  };
  const tono = [0x59686c, 0xb4b6b0, 0x8c8468, 0x716e55, 0x6c7d86, 0x7890a2, 0x7f98ac, 0x86a0b5, 0x8ca7bc];
  for (let i = 0; i <= N; i++) {
    caja(2, 7.5, F(i) - 0.35, F(i), 0.1, 1.4, 'liso', BLANCO);
    pano('frente', 2, 7.5, F(i) - 0.2, F(i) - 0.17, 0.09, 'liso', 0x8f9396);
  }
  for (let i = 0; i < N; i++) {
    const y = F(i), yt = y + ALTO - 0.35, v = tono[i];
    // side glass bays
    caja(2, 3.1, y, yt, 0.34, 1.36, 'vidrio', v);
    caja(6.3, 7.5, y, yt, 0.34, 1.36, 'vidrio', v);
    ventana('frente', 2, 3.1, y, yt, 0.34, {vidrio: v, marco: MARCO, grosor: 0.05});
    ventana('frente', 6.3, 7.5, y, yt, 0.34, {vidrio: v, marco: MARCO, grosor: 0.05});
    baranda('frente', 2.02, 3.05, y, 0.2, {alto: 0.9, color: 0xa9adb0, cada: 0.25});
    baranda('frente', 6.35, 7.48, y, 0.2, {alto: 0.9, color: 0xa9adb0, cada: 0.25});
    // recessed sliding doors behind the balcony
    ventana('frente', 3.1, 6.3, y, yt, 1.35, {vidrio: i === 1 ? 0xa5a69f : 0x4d5c65, marco: 0x8b8f92, nx: 3});

    // balcony
    const bandas = [[-0.28, 0.2], [0.27, 0.6], [0.67, 1.0]];
    for (let k = 0; k < SEG; k++) {
      const a = curva(k, 0), b = curva(k + 1, 0);
      const c = curva(k, 0.05), d = curva(k + 1, 0.05);
      for (const [h0, h1] of bandas)
        cuad([a[0], y + h0, a[1]], [b[0], y + h0, b[1]], [b[0], y + h1, b[1]], [a[0], y + h1, a[1]], 'metal', BALCON);
      cuad([c[0], y - 0.2, c[1]], [d[0], y - 0.2, d[1]], [d[0], y + 0.95, d[1]], [c[0], y + 0.95, c[1]], 'liso', 0x3b3e42);
      // handrail cap
      cuad([a[0], y + 1.0, a[1]], [b[0], y + 1.0, b[1]], [d[0], y + 1.0, d[1]], [c[0], y + 1.0, c[1]], 'metal', 0xb4b8ba);
      // floor and white soffit
      cuad([a[0], y + 0.01, a[1]], [b[0], y + 0.01, b[1]], [b[0], y + 0.01, ZB], [a[0], y + 0.01, ZB], 'concreto', 0x9a9a96);
      cuad([a[0], y - 0.28, a[1]], [b[0], y - 0.28, b[1]], [b[0], y - 0.28, ZB], [a[0], y - 0.28, ZB], 'liso', 0xdcdcd6);
    }
  }

  // ---------- curved bays on the sides ----------
  // lado: +1 right, -1 left
  const bahia = (lado, z0, z1, bulto, metalico) => {
    const S = 12, base = lado > 0 ? 8.5 : 0.9;
    const P = (k, e) => {
      const t = -1 + 2 * k / S;
      return [base + lado * (bulto * Math.sqrt(Math.max(0, 1 - t * t)) + e), z0 + (z1 - z0) * k / S];
    };
    const tira = (y0, y1, e, mat, col) => {
      for (let k = 0; k < S; k++) {
        const a = P(k, e), b = P(k + 1, e);
        cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
      }
    };
    const mat = metalico ? 'metal' : 'ladrillo', col = metalico ? 0x9da3a8 : LAD;
    let y = 0;
    for (let i = 0; i < N; i++) {
      const v0 = F(i) + (metalico ? 0.45 : 0.9), v1 = F(i) + (metalico ? 2.35 : 2.1);
      tira(y, v0, 0, mat, col);
      tira(v0, v1, 0, 'vidrio', i > 4 ? 0x8fa5b3 : 0x596c78);
      tira(v0 - 0.08, v0 + 0.04, 0.03, 'metal', 0xc9cccd);
      tira(v1 - 0.03, v1 + 0.05, 0.03, 'metal', 0xc9cccd);
      y = v1;
    }
    tira(y, TOP + 0.4, 0, mat, col);
    for (let k = 0; k < S; k++) {
      const a = P(k, 0), b = P(k + 1, 0);
      cuad([a[0], TOP + 0.4, a[1]], [b[0], TOP + 0.4, b[1]], [base, TOP + 0.4, b[1]], [base, TOP + 0.4, a[1]], 'concreto', 0x85868a);
    }
  };
  bahia(1, 3.2, 10, 0.85, false);
  bahia(-1, 9, 12, 0.75, true);

  // ---------- dark side towers ----------
  const torre = (x0, x1, z0, z1, alto, cara, p) => {
    caja(x0, x1, 0, alto, z0, z1, 'liso', GRIS);
    for (let y = 0.575; y < alto - 0.2; y += paso)
      pano(cara, z0, z1, y, y + 0.035, p, 'liso', JUNTA);
  };
  torre(8.4, 9.4, 10, 13.2, 28.1, 'der', 9.412);
  torre(8.4, 9.4, 23, 25.9, 27.7, 'der', 9.412);
  torre(0.1, 1.0, 12, 15, 28.1, 'izq', 0.088);
  torre(0.1, 1.0, 23, 25.9, 27.7, 'izq', 0.088);

  // ---------- fins and flat side windows ----------
  const aleta = (lado, z0, z1, y, haciaAtras) => {
    // wedge-shaped plate: full projection at the tower, thinner at its tip
    const xi = lado > 0 ? 8.45 : 0.95, xo = lado > 0 ? 9.48 : 0.02;
    const zm = haciaAtras ? z0 + (z1 - z0) * 0.6 : z0 + (z1 - z0) * 0.4;
    const a = Math.min(xi, xo), b = Math.max(xi, xo);
    if (haciaAtras) {
      caja(a, b, y, y + 0.42, z0, zm, 'liso', FIN);
      caja(a, b, y + 0.12, y + 0.42, zm, z1, 'liso', FIN);
    } else {
      caja(a, b, y + 0.12, y + 0.42, z0, zm, 'liso', FIN);
      caja(a, b, y, y + 0.42, zm, z1, 'liso', FIN);
    }
  };
  for (let i = 0; i < N; i++) {
    const y = F(i), g = i > 4 ? 0x8299a8 : 0x566873;
    const o = {vidrio: g, marco: 0xb4b8ba, nx: 3};
    // right side
    aleta(1, 3.15, 5.1, y + 2.17, true);
    aleta(1, 8.3, 10.05, y + 2.17, false);
    aleta(1, 13.15, 14.9, y + 2.17, true);
    ventana('der', 13.9, 17.2, y + 0.9, y + 2.1, 8.5, o);
    ventana('der', 18.6, 21.9, y + 0.9, y + 2.1, 8.5, o);
    // left side
    aleta(-1, 3.15, 4.9, y + 2.17, true);
    aleta(-1, 7.5, 9.1, y + 2.17, false);
    aleta(-1, 14.95, 16.6, y + 2.17, true);
    ventana('izq', 4.0, 8.2, y + 0.9, y + 2.1, 0.9, o);
    ventana('izq', 15.8, 18.6, y + 0.9, y + 2.1, 0.9, o);
    ventana('izq', 19.6, 22.4, y + 0.9, y + 2.1, 0.9, o);
    // back
    pano('fondo', 1.0, 8.4, y - 0.25, y, 25.915, 'liso', 0xb9bbb9);
    ventana('fondo', 1.5, 3.7, y + 0.8, y + 2.2, 25.9, {vidrio: g, marco: 0xb4b8ba, nx: 2});
    ventana('fondo', 4.2, 5.3, y + 1.1, y + 2.1, 25.9, {vidrio: g, marco: 0xb4b8ba});
    ventana('fondo', 5.8, 8.0, y + 0.8, y + 2.2, 25.9, {vidrio: g, marco: 0xb4b8ba, nx: 2});
  }

  // ---------- side entrance and canopy (driveway side) ----------
  ventana('izq', 3.9, 6.2, 0, 2.2, 0.9, {vidrio: 0x33424b, marco: 0x6a6e72, nx: 3});
  caja(0.05, 0.95, 2.3, 2.48, 3.15, 6.6, 'metal', 0x5a5d62);
  ventana('fondo', 3.4, 6.1, 0, 2.15, 25.9, {vidrio: 0x3a464d, marco: 0x6a6e72, nx: 3});

  // ---------- roof ----------
  caja(0.9, 1.1, TOP, TOP + 0.4, 3.2, 25.9, 'liso', GRIS);
  caja(8.3, 8.5, TOP, TOP + 0.4, 3.2, 25.9, 'liso', GRIS);
  caja(1.1, 8.3, TOP, TOP + 0.4, 25.7, 25.9, 'liso', GRIS);
  baranda('frente', 2, 7.5, TOP, 0.2, {alto: 0.95, color: 0xa9adb0, cada: 0.3});
  baranda('frente', 0.1, 1.95, topL, 0.12, {alto: 0.6, color: 0x8d9194, cada: 0.35});
  baranda('izq', 0.1, 3.1, topL, 0.1, {alto: 0.6, color: 0x8d9194, cada: 0.35});
  // lift and stair housing
  caja(3, 6.6, TOP, 29.2, 9.5, 14.5, 'liso', 0x5a5d63);
  caja(2.9, 6.7, 29.2, 29.35, 9.4, 14.6, 'concreto', 0x77797d);
  ventana('frente', 3.8, 5.8, TOP + 0.8, TOP + 1.8, 9.5, {vidrio: VID, marco: MARCO, nx: 2});
  caja(3.4, 5.4, TOP, TOP + 1.3, 18.5, 20.5, 'concreto', 0x8b8c8e);
}
