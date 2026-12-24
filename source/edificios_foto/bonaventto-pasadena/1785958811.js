export const medidas = { ancho: 9.2, fondo: 19.2, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb7bca8, MURO2 = 0xc2c8b2, VERDE = 0x747f56, VERDE2 = 0x59633f;
  const TOLDO = 0xf1ece4, CAFE = 0x5b3b2a, ORO = 0xcdb276, VID = 0x39444a, CREMA = 0xcfc9b8;
  const Z = 1.9; // main facade plane, behind the terrace

  // ---- main volumes ----
  caja(1.15, 7.65, 0, 3.3, 2.1, 15, 'concreto', MURO);
  caja(0.6, 6.65, 3.2, 5.8, Z, 15, 'concreto', MURO);
  pano('frente', 0.6, 6.65, 3.2, 5.7, Z - 0.01, 'liso', MURO);
  // ground floor piers and lintel around the recessed shopfront
  caja(1.15, 1.47, 0, 3.2, Z, 2.1, 'concreto', MURO2);
  caja(6.7, 7.65, 0, 3.3, Z, 2.1, 'concreto', MURO2);
  caja(1.47, 6.7, 3.02, 3.2, Z, 2.1, 'concreto', MURO);
  // right wing, set back
  caja(6.65, 9.2, 0, 5.1, 2.9, 15, 'concreto', MURO2);
  caja(7.65, 9.2, 0, 2.85, 2.25, 2.9, 'concreto', MURO2);
  // single-storey rear part
  caja(1.15, 9.2, 0, 3, 15, 18.9, 'concreto', MURO2);
  caja(1.0, 9.2, 3, 3.15, 15, 19.05, 'liso', VERDE);
  techo(1.1, 9.15, 15, 19, 3.16, 'concreto', 0x8f8d86);

  // ---- main roof: deep olive eave ----
  caja(0.4, 7.05, 5.62, 5.76, 1.55, 15.1, 'liso', VERDE2);
  caja(0.2, 7.3, 5.76, 6.18, 1.3, 15.3, 'liso', VERDE);
  caja(0.2, 7.3, 6.18, 6.25, 1.27, 15.3, 'liso', VERDE2);
  techo(0.35, 7.15, 1.45, 15.15, 6.26, 'concreto', 0x8f8d86);
  // wing eave
  caja(6.65, 9.2, 4.98, 5.1, 2.55, 15.1, 'liso', VERDE2);
  caja(6.65, 9.2, 5.1, 5.42, 2.35, 15.25, 'liso', VERDE);
  techo(7.3, 9.15, 2.45, 15.15, 5.43, 'concreto', 0x8f8d86);
  // green trim and downpipe on the wing's ground floor
  caja(7.65, 9.2, 2.85, 2.99, 2.05, 2.95, 'liso', VERDE2);
  caja(7.67, 7.79, 0, 2.87, 2.13, 2.26, 'metal', VERDE2);

  // ---- terrace and planter ----
  caja(0.9, 7.65, 0, 0.5, 0.85, 2.1, 'concreto', 0xa89c90);
  caja(0.9, 6.6, 0, 0.58, 0.6, 0.72, 'concreto', CREMA);
  caja(0.9, 6.6, 0, 0.48, 0.72, 0.85, 'liso', 0x5a4a36);
  for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) {
    if ((i + j) % 2 === 0) {
      const x = 0.95 + i * 0.475;
      techo(x, x + 0.475, 0.88 + j * 0.5, 1.38 + j * 0.5, 0.506, 'liso', 0x7d6f66);
    }
  }
  baranda('der', 0.9, 1.88, 0.5, 7.6, { alto: 0.9, color: 0x2b2b2b, cada: 0.45 });

  // ---- shopfront: brown ironwork grid ----
  const cortes = [1.47, 2.75, 3.93, 5.2, 6.7];
  for (let i = 0; i < 4; i++) {
    ventana('frente', cortes[i], cortes[i + 1], 0.52, 3.02, 2.09,
      { vidrio: VID, marco: CAFE, grosor: 0.06, saliente: 0.07, nx: 3, ny: 5 });
  }
  // curved bars in the upper corners of the end panels
  const barra = (xa, ya, xb, yb, z, g, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', col);
  };
  const arco = (cx, r, h, signo) => {
    for (let k = 0; k < 7; k++) {
      const a = k / 7 * Math.PI / 2, b = (k + 1) / 7 * Math.PI / 2;
      barra(cx + signo * r * Math.cos(a), 2.3 + h * Math.sin(a),
        cx + signo * r * Math.cos(b), 2.3 + h * Math.sin(b), 2.01, 0.05, CAFE);
    }
  };
  arco(2.7, 1.17, 0.66, -1);
  arco(5.25, 1.39, 0.66, 1);

  // small wrought-iron ornament on the right pier
  caja(6.92, 6.95, 1.5, 2.25, Z - 0.05, Z, 'metal', 0x3b2a22);
  caja(7.21, 7.24, 1.5, 2.25, Z - 0.05, Z, 'metal', 0x3b2a22);
  caja(7.065, 7.095, 1.5, 2.4, Z - 0.05, Z, 'metal', 0x3b2a22);
  for (let k = 0; k < 4; k++) {
    caja(6.92, 7.24, 1.5 + k * 0.24, 1.53 + k * 0.24, Z - 0.05, Z, 'metal', 0x3b2a22);
  }
  barra(6.93, 2.24, 7.08, 2.4, Z - 0.04, 0.03, 0x3b2a22);
  barra(7.08, 2.4, 7.23, 2.24, Z - 0.04, 0.03, 0x3b2a22);

  // ---- awning with scalloped valance ----
  const tx0 = 0.33, tx1 = 7.78, tz = 0.86, yb = 3.02;
  inclinado(tx0, tx1, yb, tz, 3.85, Z, 'liso', TOLDO);
  cuad([tx0, yb - 0.02, tz], [tx1, yb - 0.02, tz], [tx1, 3.83, Z], [tx0, 3.83, Z], 'liso', 0xd8cfc2);
  for (const x of [tx0, tx1]) {
    cuad([x, 3.85, Z], [x, yb, tz], [x, yb - 0.08, tz], [x, yb - 0.08, Z], 'liso', 0xe4ddd2);
  }
  pano('frente', tx0, tx1, yb - 0.1, yb, tz, 'liso', TOLDO);
  const n = 30, w = (tx1 - tx0) / n;
  for (let i = 0; i < n; i++) {
    const x = tx0 + i * w;
    cuad([x, yb - 0.1, tz], [x + w, yb - 0.1, tz], [x + w * 0.75, yb - 0.18, tz], [x + w * 0.25, yb - 0.18, tz], 'liso', TOLDO);
  }
  pano('frente', tx0, tx1, yb - 0.105, yb - 0.085, tz - 0.006, 'liso', 0xc09a78);

  // ---- sign: RAIZ (emblem) NATIVA ----
  const zs = Z - 0.03;
  aviso('frente', 1.55, 2.95, 4.68, 5.32, zs, 'RAÍZ', { fondo: MURO, tinta: 0xfff6df });
  aviso('frente', 3.6, 5.8, 4.68, 5.22, zs, 'NATIVA', { fondo: MURO, tinta: 0xfff6df });
  caja(1.6, 2.92, 4.4, 4.64, Z - 0.04, Z, 'liso', ORO);
  aviso('frente', 1.62, 2.9, 4.41, 4.63, Z - 0.05, 'Tienda Natural', { fondo: ORO, tinta: 0xf7ecd0 });
  const petalo = (x, y, ang, l, g) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    const forma = (f, z, col) => {
      const m = l / 2, a = m * f, b = g / 2 * f;
      const mx = x + c * m, my = y + s * m;
      cuad([mx - c * a, my - s * a, z], [mx - s * b, my + c * b, z],
        [mx + c * a, my + s * a, z], [mx + s * b, my - c * b, z], 'liso', col);
    };
    forma(1, zs, 0xb08d4c);
    forma(0.55, zs - 0.01, MURO);
  };
  const ex = 3.28, ey = 4.9;
  petalo(ex, ey + 0.14, Math.PI / 2, 0.42, 0.2);
  petalo(ex, ey + 0.05, 0.75, 0.36, 0.15);
  petalo(ex, ey + 0.05, Math.PI - 0.75, 0.36, 0.15);
  petalo(ex, ey, -0.35, 0.33, 0.14);
  petalo(ex, ey, Math.PI + 0.35, 0.33, 0.14);
  petalo(ex, ey - 0.03, -1.05, 0.38, 0.15);
  petalo(ex, ey - 0.03, Math.PI + 1.05, 0.38, 0.15);
  caja(ex - 0.015, ex + 0.015, 4.35, 5.1, Z - 0.03, Z, 'liso', 0xb08d4c);

  // ---- wing: barred first-floor window ----
  ventana('frente', 6.95, 8.15, 3.55, 4.7, 2.9,
    { vidrio: 0x4a555b, marco: 0x4b5140, grosor: 0.07, saliente: 0.06 });
  for (let i = 1; i < 10; i++) {
    const x = 6.98 + i * 0.114;
    caja(x - 0.01, x + 0.01, 3.58, 4.67, 2.82, 2.9, 'metal', 0xe3e3dc);
  }
  for (const y of [3.85, 4.38]) caja(6.98, 8.12, y, y + 0.02, 2.82, 2.9, 'metal', 0xe3e3dc);
  caja(6.88, 8.22, 3.45, 3.54, 2.78, 2.9, 'liso', VERDE);

  // ---- left side, inferred ----
  for (const z of [4, 7, 10, 12.8]) {
    ventana('izq', z, z + 1.3, 4, 5.1, 0.6, { vidrio: VID, marco: CAFE, nx: 2 });
  }
  for (const z of [5, 9]) {
    ventana('izq', z, z + 1.3, 1.3, 2.4, 1.15, { vidrio: VID, marco: CAFE, nx: 3, ny: 2 });
  }
  caja(1.09, 1.15, 0, 2.2, 12.5, 13.4, 'liso', CAFE);

  // ---- back, inferred ----
  for (const x of [1.4, 4.2, 7.2]) {
    ventana('fondo', x, x + 1.4, 3.7, 4.75, 15, { vidrio: VID, marco: CAFE, nx: 2 });
  }
  ventana('fondo', 2, 4.2, 0.9, 2.3, 18.9, { vidrio: VID, marco: CAFE, nx: 3 });
  ventana('fondo', 6.6, 8.2, 1, 2.3, 18.9, { vidrio: VID, marco: CAFE, nx: 2 });
  caja(5, 5.9, 0, 2.15, 18.9, 18.96, 'liso', CAFE);
}
