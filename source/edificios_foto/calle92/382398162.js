export const medidas = { ancho: 15.5, fondo: 31.9, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x98624e, LAD2 = 0x8a5745, CON = 0xa59e88, CON2 = 0x8b8674, ALERO = 0x6f6e60;
  const VID = 0x9db2b6, VOSC = 0x5d6b70, MARCO = 0xd3d1c6, NEGRO = 0x2b2d30, TUBO = 0xc3c2ba;
  const L = 0.7, R = 11.8;
  const bandas = [[2.7, 3.0], [5.3, 5.65], [8.0, 8.3]];

  // ---------- Front block: three full storeys ----------
  caja(L, R, 0, 2.7, 0.12, 8.5, 'ladrillo', LAD);
  caja(L, R, 3.0, 5.3, 0, 8.5, 'ladrillo', LAD);
  caja(L, R, 5.65, 8.0, 0, 8.5, 'ladrillo', LAD);
  for (const [a, b] of bandas) caja(L - 0.04, R + 0.04, a, b, -0.05, 8.5, 'concreto', CON);
  caja(L - 0.03, R + 0.03, 0, 0.25, 0.07, 8.5, 'concreto', CON2);

  // Main facade: narrow window + pair of wide windows on each storey
  const pisos = [
    [0.95, 2.5, 0.95, 2.5, 0.12],
    [3.65, 5.1, 3.4, 5.25, 0],
    [6.35, 7.8, 6.1, 7.95, 0]
  ];
  pisos.forEach(([n0, n1, w0, w1, p], i) => {
    ventana('frente', 2.8, 3.55, n0, n1, p, {vidrio: VID, marco: MARCO});
    caja(2.7, 3.65, n0 - 0.12, n0, p - 0.13, p + 0.05, 'concreto', CON);
    ventana('frente', 5.15, 6.75, w0, w1, p, {vidrio: VID, marco: MARCO, nx: i === 0 ? 1 : 2});
    ventana('frente', 7.0, 9.0, w0, w1, p, {vidrio: VID, marco: MARCO, nx: 2});
    if (i === 0) {
      caja(5.05, 9.1, w0 - 0.13, w0, p - 0.15, p + 0.05, 'concreto', CON);
    } else {
      // projecting concrete planter
      const b = i === 1 ? 2.8 : 5.45;
      caja(5.1, 9.45, b, b + 0.62, -0.75, 0.02, 'concreto', CON);
      caja(5.22, 9.33, b + 0.62, b + 0.65, -0.63, -0.08, 'liso', 0x4a3c2e);
      for (let k = 0; k < 9; k++) {
        const x = 5.35 + k * 0.44;
        const h = (i === 2 ? 0.2 : 0.08) + (k % 3) * 0.05;
        caja(x, x + 0.26, b + 0.64, b + 0.64 + h, -0.5, -0.22, 'liso', k % 2 ? 0x4f6a38 : 0x5f7a44);
      }
    }
  });

  // ---------- Terrace parapet, slightly projecting ----------
  caja(1.25, R + 0.06, 8.3, 9.15, -0.22, 0.05, 'ladrillo', LAD);
  caja(1.23, R + 0.07, 9.15, 9.22, -0.24, 0.07, 'concreto', CON2);
  caja(1.25, R + 0.06, 8.22, 8.3, -0.22, 0.05, 'concreto', CON);
  caja(R - 0.22, R, 8.3, 9.15, 0.05, 8.5, 'ladrillo', LAD);
  caja(R - 0.24, R + 0.02, 9.15, 9.22, 0.07, 8.5, 'concreto', CON2);
  techo(L, R - 0.22, 0.05, 8.5, 8.32, 'concreto', 0x8f7a6b);
  for (let k = 0; k < 13; k++) {
    const x = 1.6 + k * 0.5;
    caja(x, x + 0.22, 9.22, 9.4, -0.18, 0.02, 'liso', k % 3 === 1 ? 0x4a6058 : 0x99583f);
    caja(x + 0.03, x + 0.19, 9.4, 9.5 + (k % 2) * 0.06, -0.15, -0.01, 'liso', 0x55703f);
  }

  // ---------- Set-back top storey ----------
  caja(L, 9.2, 8.3, 10.5, 1.5, 8.5, 'ladrillo', LAD);
  caja(L, 1.0, 8.3, 10.5, 0.05, 1.5, 'ladrillo', LAD);
  caja(0.35, 9.65, 10.5, 10.78, -0.05, 8.5, 'concreto', ALERO);
  techo(0.5, 9.5, 0.1, 8.4, 10.8, 'concreto', 0x77756a);
  ventana('frente', 1.4, 4.3, 8.45, 10.3, 1.5, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('frente', 5.4, 7.1, 8.45, 10.3, 1.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 7.45, 8.95, 8.45, 10.3, 1.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 2.4, 4.6, 8.45, 10.3, 9.2, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Left side of the front block ----------
  ventana('izq', 1.35, 2.85, 8.9, 10.2, L, {vidrio: VID, marco: MARCO, nx: 2});
  caja(L - 0.12, L + 0.05, 8.78, 8.9, 1.25, 2.95, 'concreto', CON);
  for (const b of [2.8, 5.45]) {
    ventana('izq', 1.35, 2.85, b + 0.6, b + 2.4, L, {vidrio: VID, marco: MARCO, nx: 2});
    caja(0.08, L + 0.02, b, b + 0.6, 1.1, 3.1, 'concreto', CON);
    caja(0.18, L, b + 0.6, b + 0.63, 1.2, 3.0, 'liso', 0x4a3c2e);
    for (let k = 0; k < 4; k++) {
      caja(0.25, 0.5, b + 0.62, b + 0.76 + (k % 2) * 0.07, 1.3 + k * 0.43, 1.58 + k * 0.43, 'liso', 0x56703e);
    }
  }
  ventana('izq', 1.35, 2.5, 0.95, 2.5, L, {vidrio: VOSC, marco: MARCO, nx: 2});
  ventana('izq', 3.1, 4.2, 0.05, 2.45, L, {vidrio: VOSC, marco: NEGRO, nx: 2});
  // downpipes
  caja(L - 0.12, L + 0.02, 0, 10.55, 0.3, 0.42, 'metal', TUBO);
  caja(L - 0.12, L + 0.02, 0, 10.55, 4.28, 4.38, 'metal', 0x8b8780);

  // ---------- Stair tower with rounded corners ----------
  const T = 0.35, r = 0.8, z0 = 4.5, z1 = 8.5, H = 11.8;
  caja(T + r, 4.6, 0, H, z0, z1, 'ladrillo', LAD2);
  caja(T, T + r, 0, H, z0 + r, z1 - r, 'ladrillo', LAD2);
  for (const s of [-1, 1]) {
    const cx = T + r, cz = s < 0 ? z0 + r : z1 - r;
    const pt = (i, y) => {
      const a = (i / 4) * Math.PI / 2;
      return [cx - r * Math.cos(a), y, cz + s * r * Math.sin(a)];
    };
    for (let i = 0; i < 4; i++) {
      cuad(pt(i, 0), pt(i + 1, 0), pt(i + 1, H), pt(i, H), 'ladrillo', LAD2);
    }
    for (let i = 0; i < 4; i += 2) {
      cuad([cx, H, cz], pt(i, H), pt(i + 1, H), pt(i + 2, H), 'concreto', CON2);
    }
  }
  techo(T + r, 4.55, z0 + 0.05, z1 - 0.05, H - 0.001 + 0.001, 'concreto', CON2);
  ventana('izq', 5.45, 5.95, 3.3, 10.6, T, {vidrio: VID, marco: 0xa9aaa5, ny: 9});
  ventana('izq', 6.95, 7.3, 3.3, 10.6, T, {vidrio: VID, marco: 0xa9aaa5, ny: 9});

  // ---------- Rear wing ----------
  const N = 1.0, W = 0.6, HW = 10.4;
  caja(N, R, 0, HW, 8.5, 16.4, 'ladrillo', LAD);
  caja(N, 8.9, 0, HW, 16.4, 22.65, 'ladrillo', LAD);
  caja(N, 6.3, 0, HW, 22.65, 23.7, 'ladrillo', LAD);
  caja(8.9, 15.3, 0, HW, 16.4, 31.65, 'ladrillo', LAD);

  // left face: deep-set windows between brick piers
  const antep = [[0, 3.4], [5.15, 6.05], [7.85, 9.0], [10.15, HW]];
  for (const [a, b] of antep) caja(W, N, a, b, 8.5, 23.7, 'ladrillo', LAD);
  const vanos = [[3.4, 5.15], [6.05, 7.85], [9.0, 10.15]];
  const nb = 5, paso = 15.2 / nb, hueco = 1.6;
  for (const [a, b] of vanos) {
    for (let i = 0; i <= nb; i++) {
      const p0 = i === 0 ? 8.5 : 8.5 + (i - 0.5) * paso + hueco / 2;
      const p1 = i === nb ? 23.7 : 8.5 + (i + 0.5) * paso - hueco / 2;
      caja(W, N, a, b, p0, p1, 'ladrillo', LAD);
    }
    for (let i = 0; i < nb; i++) {
      const c = 8.5 + (i + 0.5) * paso;
      ventana('izq', c - hueco / 2 + 0.02, c + hueco / 2 - 0.02, a + 0.02, b - 0.02, N,
        {vidrio: VOSC, marco: 0x8f8d86, nx: 2});
    }
  }
  for (const [a, b] of bandas) {
    caja(W - 0.04, W + 0.1, a, b, 8.5, 23.7, 'concreto', CON);
    caja(W, 6.3, a, b, 23.6, 23.74, 'concreto', CON);
    caja(R - 0.1, R + 0.04, a, b, 8.5, 16.4, 'concreto', CON);
    caja(15.2, 15.34, a, b, 16.4, 31.65, 'concreto', CON);
    caja(8.95, 15.3, a, b, 31.55, 31.69, 'concreto', CON);
  }

  // entrance on the side passage and its dark curved canopy
  ventana('izq', 9.4, 11.4, 0.05, 2.4, W, {vidrio: VOSC, marco: NEGRO, nx: 3});
  ventana('izq', 13.0, 15.0, 0.9, 2.4, W, {vidrio: VOSC, marco: NEGRO, nx: 3});
  ventana('izq', 17.0, 19.0, 0.9, 2.4, W, {vidrio: VOSC, marco: NEGRO, nx: 3});
  const cur = [[0.03, 2.5], [0.09, 2.75], [0.27, 2.94], [0.62, 3.03]];
  for (let i = 0; i < 3; i++) {
    const [xa, ya] = cur[i], [xb, yb] = cur[i + 1];
    cuad([xa, ya, 5.3], [xa, ya, 18], [xb, yb, 18], [xb, yb, 5.3], 'metal', 0x4a4d50);
  }
  caja(0.03, 0.62, 2.46, 2.52, 5.3, 18, 'metal', 0x3a3c3f);
  for (const z of [5.3, 18]) {
    cuad([0.03, 2.5, z], [0.62, 2.5, z], [0.62, 3.03, z], [0.18, 2.85, z], 'metal', 0x3a3c3f);
  }

  // rear roofs with thin concrete eaves
  caja(0.2, R + 0.08, HW, HW + 0.25, 8.5, 16.4, 'concreto', ALERO);
  caja(0.2, 8.95, HW, HW + 0.25, 16.4, 22.7, 'concreto', ALERO);
  caja(0.2, 6.35, HW, HW + 0.25, 22.7, 23.8, 'concreto', ALERO);
  caja(8.95, 15.38, HW, HW + 0.25, 16.4, 31.75, 'concreto', ALERO);
  caja(10.8, 12.2, HW + 0.25, HW + 1.0, 22, 23.6, 'ladrillo', LAD2);
  caja(10.7, 12.3, HW + 1.0, HW + 1.1, 21.9, 23.7, 'concreto', CON2);

  // ---------- Right side and back (inferred, same rhythm) ----------
  const alturas = [[0.95, 2.5], [3.65, 5.1], [6.35, 7.8], [8.95, 10.15]];
  alturas.forEach(([a, b], i) => {
    if (i < 3) {
      ventana('der', 2.6, 4.2, a, b, R, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('der', 6.0, 7.6, a, b, R, {vidrio: VID, marco: MARCO, nx: 2});
    }
    ventana('der', 9.6, 11.2, a, b, R, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 13.0, 14.6, a, b, R, {vidrio: VID, marco: MARCO, nx: 2});
    for (let k = 0; k < 4; k++) {
      const z = 17.7 + k * 3.6;
      ventana('der', z, z + 1.7, a, b, 15.3, {vidrio: VID, marco: MARCO, nx: 2});
    }
    ventana('frente', 13.0, 14.3, a, b, 16.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 9.8, 11.5, a, b, 31.65, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 12.7, 14.4, a, b, 31.65, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 1.5, 3.1, a, b, 23.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 4.0, 5.6, a, b, 23.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 25.4, 27.0, a, b, 8.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 28.6, 30.2, a, b, 8.9, {vidrio: VID, marco: MARCO, nx: 2});
  });
}
