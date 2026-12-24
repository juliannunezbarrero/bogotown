export const medidas = { ancho: 10.1, fondo: 24.2, alto: 10.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, C = 3.05, XT = 7.15, ZF = 0.6, ZB = 24.1;
  const TERRA = 0xa04e38, TRIM = 0xb9a68c, NEGRO = 0x1d1e20, MADERA = 0x75604a, OSCURA = 0x4a3a2c;
  const BRONCE = 0x3b302b, VID = 0x35424a, ESMER = 0x8fa3a3, BARRO = 0xb0683f, GRIS = 0x55565a;
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));

  // ---------- main volumes ----------
  caja(1.25, W, 0, 3.0, 0.2, ZB, 'liso', 0x26272a);
  caja(0, 1.25, 0, 3.0, 1.6, ZB, 'liso', 0x2b2826);
  caja(0, XT, 3.0, 8.35, ZF, 0.95, 'concreto', TERRA);
  caja(0, XT, 3.0, 7.2, 0.95, ZB, 'concreto', 0x9a5946);
  caja(XT, W, 3.0, 9.2, ZF, 4.5, 'concreto', TERRA);
  caja(XT, W, 3.0, 7.0, 4.5, ZB, 'concreto', 0x9a5946);
  // ledge above the shops
  caja(0, W, 2.88, 3.03, 0, 1.7, 'liso', 0x2a2a2c);
  caja(0, W, 3.03, 3.12, -0.04, 0.62, 'ladrillo', 0x9a6a50);

  // ---------- roofs ----------
  const xr = XT / 2;
  cuad([0, 7.2, 0.95], [xr, 8.2, 0.95], [xr, 8.2, ZB], [0, 7.2, ZB], 'metal', 0x77716b);
  cuad([XT, 7.2, 0.95], [xr, 8.2, 0.95], [xr, 8.2, ZB], [XT, 7.2, ZB], 'metal', 0x6e6963);
  cuad([0, 7.2, ZB], [XT, 7.2, ZB], [xr, 8.2, ZB], [xr, 8.2, ZB], 'concreto', 0x9a5946);
  caja(xr - 0.12, xr + 0.12, 8.12, 8.25, 0.95, ZB, 'metal', 0x5f5a55);
  for (let k = 0; k < 4; k++) {
    const z = 4 + k * 5;
    cuad([1.0, 7.52, z], [2.4, 7.91, z], [2.4, 7.91, z + 1.6], [1.0, 7.52, z + 1.6], 'vidrio', 0x9fb0b5);
    cuad([XT - 1.0, 7.52, z], [XT - 2.4, 7.91, z], [XT - 2.4, 7.91, z + 1.6], [XT - 1.0, 7.52, z + 1.6], 'vidrio', 0x9fb0b5);
  }
  techo(XT, W, 4.5, ZB, 7.02, 'concreto', 0x77756f);
  caja(W - 0.2, W, 7.0, 7.35, 4.5, ZB, 'concreto', 0x8c5444);
  caja(XT, W, 7.0, 7.35, ZB - 0.2, ZB, 'concreto', 0x8c5444);
  caja(8.0, 9.1, 7.0, 7.9, 11, 12.3, 'metal', 0x8d9092);

  // ---------- curved gable ----------
  const R = 2.25, H = 1.25, Y0 = 8.75, N = 28;
  const perfil = (t, s) => {
    const c = Math.cos(t), q = Math.sin(t), e = 0.87;
    return [C + (R - s) * Math.sign(c) * Math.pow(Math.abs(c), e), Y0 + (H - s) * Math.pow(Math.max(0, q), e)];
  };
  caja(C - R, C + R, 8.35, Y0, ZF, 0.95, 'concreto', TERRA);
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const a = perfil(t0, 0), b = perfil(t1, 0), ai = perfil(t0, 0.17), bi = perfil(t1, 0.17);
    cuad([a[0], Y0, ZF], [b[0], Y0, ZF], [b[0], b[1], ZF], [a[0], a[1], ZF], 'concreto', TERRA);
    cuad([a[0], Y0, 0.95], [b[0], Y0, 0.95], [b[0], b[1], 0.95], [a[0], a[1], 0.95], 'concreto', 0x8f4f3e);
    cuad([ai[0], ai[1], 0.52], [bi[0], bi[1], 0.52], [b[0], b[1], 0.52], [a[0], a[1], 0.52], 'ladrillo', TRIM);
    cuad([a[0], a[1], 0.52], [b[0], b[1], 0.52], [b[0], b[1], 0.98], [a[0], a[1], 0.98], 'ladrillo', TRIM);
    cuad([ai[0], ai[1], 0.52], [bi[0], bi[1], 0.52], [bi[0], bi[1], ZF], [ai[0], ai[1], ZF], 'ladrillo', 0x8d7b66);
  }
  // stepped shoulders
  const xi = C - 2.85, xd = C + 2.85;
  caja(xi, C - R, 8.35, 8.62, ZF, 0.95, 'concreto', TERRA);
  caja(C + R, xd, 8.35, 8.62, ZF, 0.95, 'concreto', TERRA);
  caja(xi, C - R + 0.17, 8.6, 8.76, 0.52, 0.98, 'ladrillo', TRIM);
  caja(C + R - 0.17, xd, 8.6, 8.76, 0.52, 0.98, 'ladrillo', TRIM);
  caja(0, xi + 0.05, 8.33, 8.5, 0.52, 0.98, 'ladrillo', TRIM);
  caja(xd - 0.05, XT, 8.33, 8.5, 0.52, 0.98, 'ladrillo', TRIM);
  // floodlights on the parapet
  caja(C + 0.6, C + 0.85, 9.9, 10.05, 0.5, 0.75, 'metal', NEGRO);
  caja(C + 2.45, C + 2.65, 8.74, 8.88, 0.5, 0.7, 'metal', NEGRO);

  // ---------- right tower trim ----------
  caja(XT, XT + 0.28, 3.12, 9.2, 0.48, ZF, 'ladrillo', TRIM);
  caja(W - 0.26, W, 3.12, 9.2, 0.48, ZF, 'ladrillo', TRIM);
  caja(XT, W, 9.02, 9.2, 0.48, ZF, 'ladrillo', TRIM);
  caja(XT - 0.05, W, 9.2, 9.33, 0.42, 1.0, 'ladrillo', 0xa3937e);
  caja(XT, XT + 0.25, 9.2, 9.33, 1.0, 4.5, 'ladrillo', 0xa3937e);
  caja(W - 0.25, W, 9.2, 9.33, 1.0, 4.5, 'ladrillo', 0xa3937e);
  caja(XT, W, 9.2, 9.33, 4.25, 4.5, 'ladrillo', 0xa3937e);
  techo(XT + 0.2, W - 0.2, 0.95, 4.3, 9.22, 'concreto', 0x77756f);
  // small chimney turret
  const tx = 8.75, tz = 1.35;
  caja(tx - 0.38, tx + 0.38, 9.2, 9.42, tz - 0.38, tz + 0.38, 'ladrillo', 0x9b6a50);
  caja(tx - 0.29, tx + 0.29, 9.42, 9.84, tz - 0.29, tz + 0.29, 'concreto', 0xa75f45);
  for (const s of [-0.14, 0.14]) {
    pano('frente', tx + s - 0.08, tx + s + 0.08, 9.48, 9.76, tz - 0.3, 'liso', 0x2b211d);
    pano('izq', tz + s - 0.08, tz + s + 0.08, 9.48, 9.76, tx - 0.3, 'liso', 0x2b211d);
    pano('der', tz + s - 0.08, tz + s + 0.08, 9.48, 9.76, tx + 0.3, 'liso', 0x2b211d);
  }
  caja(tx - 0.4, tx + 0.4, 9.84, 9.92, tz - 0.4, tz + 0.4, 'ladrillo', 0x9b6a50);
  const q = [[tx - 0.38, 9.92, tz - 0.38], [tx + 0.38, 9.92, tz - 0.38], [tx + 0.38, 9.92, tz + 0.38], [tx - 0.38, 9.92, tz + 0.38]];
  for (let i = 0; i < 4; i++) cuad(q[i], q[(i + 1) % 4], [tx, 10.12, tz], [tx, 10.12, tz], 'ladrillo', 0x8d5c46);

  // ---------- tower window and balcony ----------
  caja(7.9, 8.13, 5.75, 7.45, 0.5, ZF, 'ladrillo', 0xc6b79f);
  caja(9.12, 9.35, 5.75, 7.45, 0.5, ZF, 'ladrillo', 0xc6b79f);
  caja(8.13, 9.12, 7.24, 7.45, 0.5, ZF, 'ladrillo', 0xc6b79f);
  ventana('frente', 8.13, 9.12, 5.72, 7.24, 0.59, {vidrio: 0x6d7c84, marco: MADERA, grosor: 0.08, saliente: 0.05, nx: 2, ny: 3});
  caja(8.58, 8.67, 5.72, 7.24, 0.52, ZF, 'liso', MADERA);
  caja(7.72, 9.53, 5.42, 5.53, 0.1, ZF, 'liso', OSCURA);
  for (let i = 0; i < 5; i++) caja(7.8 + i * 0.4, 7.87 + i * 0.4, 5.33, 5.42, 0.15, ZF, 'liso', OSCURA);
  baranda('frente', 7.74, 9.51, 5.53, 0.13, {alto: 0.42, color: OSCURA, cada: 0.11});
  baranda('izq', 0.13, ZF, 5.53, 7.75, {alto: 0.42, color: OSCURA, cada: 0.11});
  baranda('der', 0.13, ZF, 5.53, 9.5, {alto: 0.42, color: OSCURA, cada: 0.11});
  caja(7.78, 8.3, 5.78, 5.94, 0.1, 0.24, 'liso', 0x5a3329);
  caja(8.95, 9.47, 5.78, 5.94, 0.1, 0.24, 'liso', 0x5a3329);

  // ---------- arched wooden door with brick surround ----------
  const ri = 1.0, ro = 1.4, yc = 4.95, zr = 0.44, zp = 0.57, M = 20;
  caja(C - ro, C - ri, 3.12, yc, zr, ZF, 'ladrillo', TRIM);
  caja(C + ri, C + ro, 3.12, yc, zr, ZF, 'ladrillo', TRIM);
  caja(C - ri, C + ri, 3.12, yc, zp, ZF, 'liso', MADERA);
  const pt = (r, t, z) => [C + r * Math.cos(t), yc + r * Math.sin(t), z];
  for (let i = 0; i < M; i++) {
    const a = Math.PI * i / M, b = Math.PI * (i + 1) / M;
    const col = i % 2 ? TRIM : 0xae9a80;
    cuad(pt(ri, a, zr), pt(ro, a, zr), pt(ro, b, zr), pt(ri, b, zr), 'ladrillo', col);
    cuad(pt(ro, a, zr), pt(ro, b, zr), pt(ro, b, ZF), pt(ro, a, ZF), 'ladrillo', col);
    cuad(pt(ri, a, zr), pt(ri, b, zr), pt(ri, b, ZF), pt(ri, a, ZF), 'ladrillo', 0x8d7b66);
    cuad([C, yc, zp], pt(ri, a, zp), pt(ri, b, zp), [C, yc, zp], 'liso', i % 2 ? MADERA : 0x7d6850);
  }
  caja(C - 0.05, C + 0.05, 3.12, 5.93, 0.51, zp, 'liso', 0x5d4a38);
  caja(C - ri, C + ri, 4.86, 4.98, 0.52, zp, 'liso', 0x5d4a38);
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) for (let k = 0; k < 2; k++) {
      const cx = C + s * (0.28 + k * 0.42);
      caja(cx - 0.16, cx + 0.16, 3.25 + j * 0.54, 3.68 + j * 0.54, 0.54, zp, 'liso', 0x897258);
    }
    caja(C + s * 0.3 - 0.16, C + s * 0.3 + 0.16, 5.08, 5.65, 0.54, zp, 'liso', 0x897258);
    caja(C + s * 0.69 - 0.12, C + s * 0.69 + 0.12, 5.08, 5.42, 0.54, zp, 'liso', 0x897258);
  }

  // ---------- strokes (logo letters and ornaments) ----------
  const trazo = (xa, ya, xb, yb, w, col, z0 = 0.4) => {
    const L = Math.hypot(xb - xa, yb - ya) || 1;
    const nx = -(yb - ya) / L * w / 2, ny = (xb - xa) / L * w / 2;
    const p = [[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]];
    cuad([...p[0], z0], [...p[1], z0], [...p[2], z0], [...p[3], z0], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const u = p[i], v = p[(i + 1) % 4];
      cuad([...u, z0], [...v, z0], [...v, ZF], [...u, ZF], 'liso', 0x8b8a86);
    }
  };
  const LET = {
    P: [[0.1, 0, 0.1, 1], [0, 0.93, 0.8, 0.93], [0.8, 1, 0.8, 0.42], [0.1, 0.48, 0.85, 0.48]],
    L: [[0.15, 0, 0.15, 1], [0.1, 0.07, 0.9, 0.07]],
    A: [[0.05, 0, 0.45, 1], [0.95, 0, 0.55, 1], [0.25, 0.3, 0.75, 0.3]],
    Z: [[0.05, 0.93, 0.95, 0.93], [0.85, 0.93, 0.15, 0.07], [0.05, 0.07, 0.95, 0.07]],
    M: [[0.08, 0, 0.12, 1], [0.92, 0, 0.88, 1], [0.12, 0.95, 0.5, 0.3], [0.88, 0.95, 0.5, 0.3]],
    X: [[0.08, 0, 0.92, 1], [0.92, 0, 0.08, 1]]
  };
  const letra = (ch, x, y, w, h, g) => {
    for (const s of LET[ch]) trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, g, 0xe9e8e3);
  };
  // supporting frame
  for (const y of [7.62, 8.2, 8.62]) caja(C - 1.25, C + 1.25, y, y + 0.03, 0.55, ZF, 'metal', 0x9a7b3a);
  for (const x of [-1.2, -0.62, 0.62, 1.2]) caja(C + x, C + x + 0.03, 7.35, 9.0, 0.55, ZF, 'metal', 0x9a7b3a);
  [['P', 0], ['L', 0.05], ['A', 0.1], ['Z', 0.05], ['A', 0]].forEach((l, i) =>
    letra(l[0], C - 1.36 + i * 0.555, 8.4 + l[1], 0.47, 0.8, 0.12));
  letra('M', C - 0.6, 7.53, 0.6, 0.76, 0.13);
  letra('X', C + 0.08, 7.53, 0.52, 0.76, 0.14);
  for (const s of [-1, 1]) {
    trazo(C + s * 0.72, 7.62, C + s * 1.28, 7.7, 0.14, 0xe0b23c);
    trazo(C + s * 0.72, 7.72, C + s * 1.22, 7.92, 0.14, 0xe9e8e3, 0.41);
    trazo(C + s * 0.7, 7.8, C + s * 0.95, 8.14, 0.12, 0xa93a5c, 0.42);
    caja(C + s * 1.36 - 0.06, C + s * 1.36 + 0.06, 7.95, 8.07, 0.42, ZF, 'liso', 0x3f7a45);
    caja(C + s * 0.9 - 0.06, C + s * 0.9 + 0.06, 7.43, 7.55, 0.42, ZF, 'liso', 0x3f7a45);
    caja(C + s * 1.45 - 0.17, C + s * 1.45 + 0.17, 6.78, 7.3, 0.44, ZF, 'liso', 0x285a80);
  }
  caja(C - 1.36, C + 1.36, 6.86, 7.42, 0.34, ZF, 'liso', 0x34719c);
  aviso('frente', C - 1.28, C + 1.28, 6.9, 7.38, 0.32, 'MARIACHIS', {fondo: 0x34719c, tinta: 0xf0d264});

  // ---------- lanterns ----------
  const farol = (x, y) => {
    caja(x - 0.03, x + 0.03, y + 0.58, y + 0.63, 0.2, ZF, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, y + 0.4, y + 0.68, 0.56, ZF, 'metal', NEGRO);
    caja(x - 0.24, x + 0.24, y + 0.5, y + 0.55, 0.0, 0.48, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, y + 0.55, y + 0.62, 0.12, 0.36, 'metal', NEGRO);
    caja(x - 0.14, x + 0.14, y, y + 0.05, 0.1, 0.38, 'metal', NEGRO);
    const t = 0.21, b = 0.13, z = 0.24;
    const e = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
      const m = e[i], n = e[(i + 1) % 4];
      cuad([x + m[0] * b, y + 0.05, z + m[1] * b], [x + n[0] * b, y + 0.05, z + n[1] * b],
        [x + n[0] * t, y + 0.5, z + n[1] * t], [x + m[0] * t, y + 0.5, z + m[1] * t], 'liso', 0xe6e8ea);
      const px = x + m[0] * b, pz = z + m[1] * b, qx = x + m[0] * t, qz = z + m[1] * t;
      cuad([px - 0.018, y + 0.05, pz + m[1] * 0.008], [px + 0.018, y + 0.05, pz + m[1] * 0.008],
        [qx + 0.018, y + 0.5, qz + m[1] * 0.008], [qx - 0.018, y + 0.5, qz + m[1] * 0.008], 'metal', NEGRO);
    }
    cuad([x - 0.012, y + 0.05, z - b - 0.01], [x + 0.012, y + 0.05, z - b - 0.01],
      [x + 0.012, y + 0.5, z - t - 0.01], [x - 0.012, y + 0.5, z - t - 0.01], 'metal', NEGRO);
  };
  farol(0.55, 5.85);
  farol(5.5, 5.95);

  // ---------- banners ----------
  caja(4.55, 6.95, 3.58, 5.5, 0.5, ZF, 'liso', 0x8a4a2c);
  const TB = {fondo: 0x8a4a2c, tinta: 0xf5efe4};
  aviso('frente', 4.75, 6.75, 5.24, 5.42, 0.485, 'LA CASA DE MÉXICO EN COLOMBIA', TB);
  aviso('frente', 4.65, 6.05, 4.88, 5.08, 0.485, 'REALIZA TUS EVENTOS', TB);
  aviso('frente', 4.62, 6.08, 4.6, 4.88, 0.485, 'CORPORATIVOS', TB);
  aviso('frente', 4.8, 5.9, 4.42, 4.6, 0.485, 'CON GRUPO MX', TB);
  aviso('frente', 4.65, 6.05, 4.1, 4.32, 0.485, 'RESERVAS: 310 5503274', TB);
  for (let i = 0; i < 5; i++) aviso('frente', 4.72 + i * 0.27, 4.94 + i * 0.27, 3.68, 3.9, 0.485, 'PLAZA MX', TB);
  const zb = 0.48;
  cuad([6.2, 3.6, zb], [6.93, 3.6, zb], [6.93, 4.5, zb], [6.4, 4.65, zb], 'liso', 0x1f2430);
  cuad([6.1, 4.05, zb], [6.3, 3.85, zb], [6.5, 4.4, zb], [6.35, 4.6, zb], 'liso', 0x2c3140);
  cuad([6.45, 4.55, zb - 0.01], [6.72, 4.55, zb - 0.01], [6.78, 4.98, zb - 0.01], [6.42, 4.92, zb - 0.01], 'liso', 0xb87d5c);
  cuad([6.08, 4.76, zb - 0.02], [6.93, 5.0, zb - 0.02], [6.93, 5.14, zb - 0.02], [6.15, 4.9, zb - 0.02], 'liso', 0x3a2a22);
  cuad([6.42, 4.95, zb - 0.02], [6.85, 5.08, zb - 0.02], [6.8, 5.3, zb - 0.02], [6.55, 5.28, zb - 0.02], 'liso', 0x4a362b);
  for (let i = 0; i < 4; i++) cuad([6.42 + i * 0.12, 3.8 + i * 0.13, zb - 0.01], [6.5 + i * 0.12, 3.75 + i * 0.13, zb - 0.01],
    [6.55 + i * 0.1, 3.9 + i * 0.13, zb - 0.01], [6.46 + i * 0.1, 3.95 + i * 0.13, zb - 0.01], 'liso', 0xc98d3e);

  caja(0.06, 1.6, 3.55, 5.35, 0.5, ZF, 'liso', 0x1c2448);
  const TA = {fondo: 0x1c2448, tinta: 0xf0f0f2};
  aviso('frente', 0.12, 1.54, 5.08, 5.27, 0.485, 'VOCES DE NUESTRA TIERRA', TA);
  aviso('frente', 0.12, 1.54, 4.86, 5.07, 0.485, 'TALENTO DE NUESTRA CASA', TA);
  aviso('frente', 0.12, 1.54, 3.62, 3.84, 0.485, 'RESERVA 310 5503274', TA);
  for (let i = 0; i < 3; i++) {
    const x = 0.4 + i * 0.36, y = 4.55 - (i % 2) * 0.06;
    pano('frente', x - 0.17, x + 0.17, 3.9, y - 0.12, zb, 'liso', [0xb8b2a8, 0x5e2430, 0x33363f][i]);
    pano('frente', x - 0.07, x + 0.07, y - 0.12, y + 0.06, zb, 'liso', 0xb98263);
    pano('frente', x - 0.18, x + 0.18, y + 0.06, y + 0.11, zb, 'liso', 0xd6cbb8);
    pano('frente', x - 0.07, x + 0.07, y + 0.11, y + 0.2, zb, 'liso', 0xd6cbb8);
  }

  // ---------- bronze mariachis on the ledge ----------
  const disco = (x, y, z, r, h) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      const A = [x + r * Math.cos(a), y, z + r * 0.75 * Math.sin(a)], B = [x + r * Math.cos(b), y, z + r * 0.75 * Math.sin(b)];
      cuad([x, y - 0.03, z], A, B, [x, y - 0.03, z], 'metal', BRONCE);
      cuad(A, B, [B[0], y + h, B[2]], [A[0], y + h, A[2]], 'metal', 0x4a3d35);
    }
    caja(x - 0.09, x + 0.09, y - 0.04, y + 0.17, z - 0.09, z + 0.09, 'metal', BRONCE);
  };
  const mariachi = (x, tipo) => {
    const z = 0.27, y = 3.12, B = BRONCE;
    caja(x - 0.2, x + 0.2, y, y + 0.05, z - 0.14, z + 0.14, 'metal', B);
    caja(x - 0.15, x - 0.02, y + 0.05, y + 0.78, z - 0.08, z + 0.08, 'metal', B);
    caja(x + 0.02, x + 0.15, y + 0.05, y + 0.78, z - 0.08, z + 0.08, 'metal', B);
    caja(x - 0.18, x + 0.18, y + 0.75, y + 1.28, z - 0.1, z + 0.1, 'metal', 0x443730);
    caja(x - 0.05, x + 0.05, y + 1.26, y + 1.36, z - 0.05, z + 0.05, 'metal', B);
    caja(x - 0.09, x + 0.09, y + 1.34, y + 1.58, z - 0.09, z + 0.09, 'metal', 0x4d4037);
    if (tipo === 1) {
      caja(x - 0.42, x - 0.05, y + 1.38, y + 1.43, z - 0.17, z - 0.12, 'metal', 0x5c4c3e);
      caja(x - 0.48, x - 0.4, y + 1.33, y + 1.48, z - 0.2, z - 0.09, 'metal', 0x5c4c3e);
      caja(x - 0.3, x - 0.14, y + 1.12, y + 1.4, z - 0.17, z + 0.02, 'metal', B);
      caja(x + 0.14, x + 0.27, y + 0.9, y + 1.24, z - 0.12, z + 0.04, 'metal', B);
      caja(x - 0.1, x + 0.1, y + 1.56, y + 1.62, z - 0.1, z + 0.1, 'metal', B);
    } else {
      caja(x - 0.36, x + 0.02, y + 1.08, y + 1.17, z - 0.2, z - 0.09, 'metal', B);
      caja(x - 0.27, x + 0.2, y + 0.84, y + 1.0, z - 0.2, z - 0.09, 'metal', 0x5c4c3e);
      caja(x + 0.15, x + 0.27, y + 0.85, y + 1.24, z - 0.12, z + 0.05, 'metal', B);
      caja(x - 0.52, x - 0.2, y + 1.08, y + 1.14, z - 0.18, z - 0.12, 'metal', 0x5c4c3e);
      disco(x, y + 1.6, z, 0.33, 0.06);
    }
  };
  mariachi(2.12, 0);
  mariachi(2.98, 1);
  mariachi(3.82, 2);

  // ---------- plants ----------
  const hojas = (x, y, z, n, r, h, col, zmax) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2.399, k = 0.55 + 0.45 * Math.abs(Math.sin(i * 1.7));
      const dx = Math.cos(a) * r * k, dz = Math.sin(a) * r * k * 0.8, dy = h * (0.45 + 0.55 * Math.abs(Math.cos(i * 1.3)));
      const wx = -Math.sin(a) * r * 0.24, wz = Math.cos(a) * r * 0.24;
      const P = (f, g, s) => [lim(x + dx * f + wx * s, 0.01, W - 0.01), y + dy * g, lim(z + dz * f + wz * s, -1.2, zmax)];
      cuad([x, y - 0.02, z], P(0.65, 0.8, 1), P(1, 1, 0), P(0.65, 0.8, -1), 'liso', col[i % col.length]);
    }
  };
  const VERDE = [0x3f6b35, 0x567f3f, 0x2f5429, 0x6d9148];
  const matera = (x, r, h) => {
    caja(x - r, x + r, 3.12, 3.12 + h, 0.3 - r, 0.3 + r, 'liso', BARRO);
    caja(x - r - 0.02, x + r + 0.02, 3.07 + h, 3.13 + h, 0.28 - r, 0.32 + r, 'liso', 0xbd7449);
  };
  const cactus = (x, y) => {
    caja(x - 0.05, x + 0.05, y, y + 0.32, 0.25, 0.35, 'liso', 0x52733f);
    caja(x - 0.14, x - 0.07, y, y + 0.22, 0.24, 0.31, 'liso', 0x5f8148);
    caja(x + 0.07, x + 0.14, y, y + 0.26, 0.28, 0.35, 'liso', 0x486a38);
  };
  matera(0.5, 0.17, 0.2); hojas(0.5, 3.32, 0.3, 14, 0.36, 0.3, VERDE, 0.58);
  matera(4.85, 0.18, 0.28); hojas(4.85, 3.4, 0.3, 14, 0.36, 0.38, VERDE, 0.58);
  matera(6.75, 0.17, 0.32); cactus(6.75, 3.44);
  matera(8.5, 0.18, 0.28); hojas(8.5, 3.4, 0.3, 12, 0.25, 0.26, VERDE, 0.58);
  matera(8.95, 0.2, 0.52); cactus(8.95, 3.64);
  caja(1.4, 1.52, 3.12, 4.0, 0.22, 0.34, 'liso', 0x4d7040);
  // ledge floodlights and railing
  for (const x of [1.3, 4.3, 6.35, 8.3]) caja(x - 0.13, x + 0.13, 3.1, 3.27, 0.0, 0.14, 'metal', x > 8 ? 0xb9bcbc : NEGRO);
  baranda('frente', 0.02, 7.2, 3.12, 0.03, {alto: 0.42, color: NEGRO, cada: 0.13});
  baranda('der', 0.03, 0.6, 3.12, 7.2, {alto: 0.42, color: NEGRO, cada: 0.13});

  // ---------- ground floor: Envía entrance ----------
  caja(0, 1.25, 0, 0.1, 0, 1.6, 'ladrillo', 0x8b5140);
  caja(0, 0.08, 0.1, 2.9, 0, 1.6, 'liso', NEGRO);
  caja(1.17, 1.25, 0, 2.9, 0, 1.6, 'liso', NEGRO);
  for (let i = 0; i < 9; i++) caja(0.14 + i * 0.115, 0.17 + i * 0.115, 0.1, 2.88, 1.52, 1.6, 'metal', 0x111214);
  caja(0.08, 1.17, 1.2, 1.26, 1.51, 1.6, 'metal', 0x111214);
  caja(0, 1.32, 2.42, 2.9, -0.1, 0.1, 'liso', 0xd3252b);
  aviso('frente', 0.03, 1.29, 2.53, 2.87, -0.12, 'envía', {fondo: 0xd3252b, tinta: 0xffffff});
  aviso('frente', 0.35, 1.25, 2.43, 2.53, -0.12, 'pasión por lo que hacemos', {fondo: 0xd3252b, tinta: 0xffffff});

  // ---------- ground floor: Rikísimo shopfront ----------
  caja(1.25, 5.65, 0, 0.32, 0, 0.2, 'liso', NEGRO);
  caja(1.25, 5.65, 2.68, 2.9, 0, 0.2, 'liso', NEGRO);
  for (const x of [1.25, 2.25, 3.42, 4.98, 5.55]) caja(x, x + 0.1, 0.3, 2.7, 0, 0.2, 'metal', NEGRO);
  const VO = {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.05};
  ventana('frente', 1.35, 2.25, 0.32, 1.85, 0.18, VO);
  ventana('frente', 1.35, 2.25, 1.88, 2.68, 0.18, VO);
  ventana('frente', 2.35, 3.42, 0.14, 2.3, 0.1, {vidrio: VID, marco: NEGRO, grosor: 0.09, saliente: 0.05});
  caja(2.35, 3.42, 0.05, 2.7, 0.1, 0.2, 'liso', NEGRO);
  caja(3.2, 3.24, 0.95, 1.4, 0.0, 0.1, 'metal', 0xb8bbbd);
  rejilla(3.52, 4.98, 0.32, 1.85, 2, 1, (a, b, c, d) => ventana('frente', a, b, c, d, 0.18, VO), {margenX: 0.02, margenY: 0});
  rejilla(3.52, 4.98, 1.88, 2.68, 2, 1, (a, b, c, d) => ventana('frente', a, b, c, d, 0.18, VO), {margenX: 0.02, margenY: 0});
  ventana('frente', 5.08, 5.55, 0.32, 1.85, 0.18, VO);
  ventana('frente', 5.08, 5.55, 1.88, 2.68, 0.18, VO);
  cuad([1.5, 0.45, 0.16], [1.72, 0.45, 0.16], [1.95, 1.78, 0.16], [1.55, 1.78, 0.16], 'liso', 0xaab0b0);
  caja(2.4, 3.36, 2.34, 2.7, -0.06, 0.1, 'liso', 0xb9a468);
  aviso('frente', 2.44, 3.32, 2.38, 2.67, -0.08, 'Rikísimo', {fondo: 0xb9a468, tinta: 0x6b2420});
  aviso('frente', 1.95, 2.2, 2.08, 2.32, 0.1, 'bold', {fondo: 0x2a3b78, tinta: 0xf2f2f2});

  // ---------- ground floor: right-hand premises ----------
  caja(5.65, W, 0, 0.18, -0.05, 0.2, 'liso', 0x232426);
  caja(5.65, W, 2.55, 2.9, 0, 0.2, 'liso', NEGRO);
  for (const x of [5.65, 7.2, 8.2, 9.55, 9.98]) caja(x, x + 0.12, 0.18, 2.6, 0, 0.2, 'metal', NEGRO);
  ventana('frente', 5.77, 7.2, 0.4, 2.55, 0.18, {vidrio: 0x87979a, marco: NEGRO, grosor: 0.05, saliente: 0.05});
  caja(5.77, 7.2, 0.18, 0.4, 0.05, 0.2, 'liso', NEGRO);
  cuad([5.9, 1.2, 0.16], [6.35, 1.15, 0.16], [6.55, 1.55, 0.16], [6.1, 1.75, 0.16], 'liso', 0xb9a68d);
  cuad([6.35, 1.1, 0.16], [6.8, 1.2, 0.16], [6.7, 1.5, 0.16], [6.45, 1.6, 0.16], 'liso', 0xa86a60);
  ventana('frente', 7.32, 8.2, 0.18, 2.25, 0.18, {vidrio: ESMER, marco: NEGRO, grosor: 0.05, saliente: 0.05});
  caja(8.04, 8.08, 0.95, 1.35, 0.06, 0.2, 'metal', 0x9da0a2);
  caja(8.32, 9.55, 0.18, 2.55, 0.1, 0.2, 'liso', 0x2b2c30);
  for (let i = 0; i < 6; i++) caja(8.42, 9.45, 2.08 + i * 0.075, 2.12 + i * 0.075, 0.04, 0.1, 'metal', 0x3c3d42);
  caja(8.92, 8.95, 0.18, 2.03, 0.07, 0.1, 'metal', NEGRO);
  ventana('frente', 9.67, 9.98, 0.4, 2.55, 0.18, {vidrio: VID, marco: NEGRO, grosor: 0.04, saliente: 0.05});

  // awnings
  const toldo = (a, b, z, y) => {
    cuad([a, 2.98, 0], [b, 2.98, 0], [b, y, z], [a, y, z], 'metal', GRIS);
    caja(a, b, y - 0.07, y + 0.01, z - 0.02, z + 0.03, 'metal', 0x3a3b3e);
    const n = Math.round((b - a) / 1.1);
    for (let i = 0; i <= n; i++) {
      const x = lim(a + (b - a) * i / n, a + 0.02, b - 0.02);
      cuad([x, 2.95, 0.02], [x, 2.7, 0.02], [x, y - 0.05, z], [x, y, z], 'metal', NEGRO);
    }
  };
  toldo(1.34, 5.6, -0.75, 2.8);
  toldo(5.6, W, -0.65, 2.84);

  // concrete planters
  for (const a of [5.5, 6.42, 8.22, 9.14]) {
    const b = a + 0.9;
    caja(a, b, 0, 0.55, -0.6, 0.02, 'concreto', 0xa39a8b);
    caja(a + 0.06, b - 0.06, 0.55, 0.57, -0.54, -0.05, 'liso', 0x3a2e25);
    for (let k = 0; k < 3; k++) hojas(a + 0.18 + k * 0.27, 0.57, -0.3, 22, 0.36, 0.62 - (k % 2) * 0.12, VERDE, -0.01);
  }
  caja(9.42, 9.48, 0.55, 1.95, -0.33, -0.27, 'liso', 0x4c4030);
  for (let k = 0; k < 5; k++) hojas(9.45, 0.95 + k * 0.24, -0.3, 22, 0.52 - k * 0.05, 0.3, k > 2 ? [0x6d9148, 0x8aa458, 0x567f3f] : VERDE, -0.01);

  // downpipe on the right edge
  caja(W - 0.09, W - 0.01, 3.12, 9.1, 0.4, 0.48, 'metal', 0x4b4d50);

  // ---------- rear facade (inferred) ----------
  rejilla(0.5, 9.6, 3.9, 6.2, 5, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c + 0.4, d - 0.2, ZB, {vidrio: 0x55646b, marco: 0x4a4a4a, nx: 2, ny: 2, saliente: 0.05}), {margenX: 0.35, margenY: 0});
  caja(1.0, 2.1, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x55585a);
  ventana('fondo', 3.4, 5.4, 1.1, 2.3, ZB, {vidrio: 0x55646b, marco: 0x4a4a4a, nx: 3, saliente: 0.05});
  ventana('fondo', 6.4, 8.4, 1.1, 2.3, ZB, {vidrio: 0x55646b, marco: 0x4a4a4a, nx: 3, saliente: 0.05});
}
