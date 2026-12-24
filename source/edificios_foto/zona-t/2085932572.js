export const medidas = { ancho: 10.0, fondo: 15.3, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1c1e20, ACERO = 0x2b2e31, VERDE = 0x3f8f3c, VERDE2 = 0x347a34;
  const NARANJA = 0xc4492a, NARANJA2 = 0xa83c22, BLANCO = 0xd2d2cc, GRIS = 0x9b9c98;
  const VID = 0x64757d, PANEL = 0xb9c2c0, TOLDO = 0x2f7560;
  const X0 = 0.12, X1 = 9.95, ZR = 1.9, ZB = 10.65, ZB2 = 15.1;
  const N2 = 3.0, N3 = 5.9, N4 = 8.8, N5 = 11.5;

  // ---------- helpers ----------
  // corrugated container door leaf between two plan points
  const hoja = (xa, za, xb, zb, y0, y1, c, c2) => {
    const n = 14, dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / L * 0.05, nz = dx / L * 0.05;
    const pt = (i) => {
      const t = i / n, s = (i % 4 === 1 || i % 4 === 2) ? 1 : 0;
      return [xa + dx * t + nx * s, za + dz * t + nz * s];
    };
    for (let i = 0; i < n; i++) {
      const a = pt(i), b = pt(i + 1);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', i % 2 ? c2 : c);
    }
    // frame rails and locking bars on both faces
    for (const s of [-0.6, 1.6]) {
      const ox = nx * s, oz = nz * s;
      for (const y of [y0, y1 - 0.12]) {
        cuad([xa + ox, y, za + oz], [xb + ox, y, zb + oz], [xb + ox, y + 0.12, zb + oz], [xa + ox, y + 0.12, za + oz], 'liso', c2);
      }
      for (const t of [0.0, 0.32, 0.66, 0.96]) {
        const u = t + 0.04;
        cuad([xa + dx * t + ox, y0, za + dz * t + oz], [xa + dx * u + ox, y0, za + dz * u + oz],
             [xa + dx * u + ox, y1, za + dz * u + oz], [xa + dx * t + ox, y1, za + dz * t + oz], 'metal', c2);
      }
    }
  };
  // corrugated ribs on a front wall
  const nervios = (a0, a1, y0, y1, p, c) => {
    const n = Math.round((a1 - a0) / 0.28), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) caja(a0 + i * w + 0.05, a0 + i * w + w * 0.6, y0, y1, p - 0.04, p + 0.02, 'liso', c);
  };
  // corrugated ribs on side walls
  const nerviosLado = (z0, z1, y0, y1, c) => {
    const n = Math.round((z1 - z0) / 0.5), w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) pano('der', z0 + i * w + 0.06, z0 + i * w + w * 0.55, y0, y1, X1 + 0.02, 'liso', c);
  };
  // steel railing with horizontal rods
  const reja = (a0, a1, y, z) => {
    baranda('frente', a0, a1, y, z, { alto: 1.05, color: ACERO, cada: 0.9 });
    for (let k = 1; k < 5; k++) caja(a0, a1, y + k * 0.2, y + k * 0.2 + 0.022, z - 0.012, z + 0.012, 'metal', ACERO);
  };
  // translucent pergola with a steel grid
  const pergola = (x0, x1, zf, yf, zb, yb, nx, nz) => {
    cuad([x0, yf, zf], [x1, yf, zf], [x1, yb, zb], [x0, yb, zb], 'liso', PANEL);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + 0.03 + (x1 - x0 - 0.06) * i / nx;
      for (const d of [-0.03, 0.03]) cuad([x + d, yf - 0.13, zf], [x + d, yf + 0.02, zf], [x + d, yb + 0.02, zb], [x + d, yb - 0.13, zb], 'metal', NEGRO);
      cuad([x - 0.03, yf - 0.13, zf], [x + 0.03, yf - 0.13, zf], [x + 0.03, yb - 0.13, zb], [x - 0.03, yb - 0.13, zb], 'metal', NEGRO);
    }
    for (let j = 0; j <= nz; j++) {
      const t = j / nz, z = zf + 0.03 + (zb - zf - 0.06) * t, y = yf + (yb - yf) * t;
      caja(x0, x1, y - 0.12, y + 0.03, z - 0.03, z + 0.03, 'metal', NEGRO);
    }
  };

  // ---------- main volumes ----------
  caja(X0, X1, 0, N2, 0.5, ZB, 'liso', NEGRO);
  caja(X0, X1, N2, N3, ZR, ZB, 'liso', NEGRO);
  caja(X0, X1, N3, N4, ZR, ZB, 'liso', NEGRO);
  caja(4.9, X1, 0, N4, ZB, ZB2, 'concreto', GRIS);
  caja(X0, 5.4, N4, N5, ZR, ZB, 'liso', NEGRO);
  caja(5.4, X1, N4, N5 - 0.1, 4.5, 12.0, 'liso', BLANCO);
  caja(X0, 5.4, N5, 13.6, 5.0, ZB, 'concreto', GRIS);

  // ---------- ground floor: black roller shutters ----------
  for (const [a, b] of [[0.35, 3.75], [4.0, 6.9], [7.95, 9.75]]) {
    for (let y = 0.1; y < 2.5; y += 0.16) caja(a, b, y, y + 0.1, 0.45, 0.52, 'metal', 0x25282a);
    caja(a, b, 2.55, 2.8, 0.38, 0.52, 'metal', ACERO);
  }
  for (const x of [0.14, 3.79, 6.95, 7.77, 9.79]) caja(x, x + 0.15, 0, N2, 0.36, 0.52, 'metal', NEGRO);
  ventana('frente', 7.14, 7.73, 0.08, 2.5, 0.5, { vidrio: 0x3c474c, marco: ACERO, ny: 2 });
  caja(1.55, 2.85, 1.65, 2.5, 0.38, 0.47, 'liso', 0xe6e4e0);
  aviso('frente', 1.58, 2.82, 1.68, 2.47, 0.365, 'ARRIENDO 322 311 0280', { fondo: 0xe9e7e4, tinta: 0xb5423c });
  caja(0.7, 1.05, 1.15, 1.4, 0.42, 0.47, 'liso', 0xd8d8d4);

  // round sign beside the awning
  caja(5.27, 5.33, 2.2, 3.05, 0.02, 0.1, 'metal', ACERO);
  for (const [r, z, c] of [[0.45, 0.0, 0xb8463a], [0.38, -0.02, 0xe9e2da]]) {
    for (let i = 0; i < 6; i++) {
      const p = (k) => [5.3 + r * Math.cos(k * Math.PI / 6), 2.25 + r * Math.sin(k * Math.PI / 6), z];
      cuad([5.3, 2.25, z], p(i * 2), p(i * 2 + 1), p(i * 2 + 2), 'liso', c);
    }
  }
  caja(5.24, 5.36, 2.15, 2.35, -0.015, 0.06, 'metal', ACERO);

  // ---------- floor slabs and balconies ----------
  caja(X0, X1, N2 - 0.02, N2 + 0.2, 0.05, ZR + 0.05, 'metal', ACERO);
  caja(X0, X1, N3 - 0.12, N3 + 0.14, 0.2, ZR + 0.05, 'metal', NEGRO);
  caja(X0, X1, N4 - 0.2, N4 + 0.14, 0.1, 4.55, 'metal', NEGRO);
  caja(X0, 5.45, N5 - 0.12, N5 + 0.12, 1.1, 5.05, 'metal', NEGRO);

  // green awning
  inclinado(X0, 5.0, 2.72, -0.65, 3.08, 0.05, 'liso', TOLDO);
  cuad([X0, 2.7, -0.64], [5.0, 2.7, -0.64], [5.0, 3.05, 0.06], [X0, 3.05, 0.06], 'liso', TOLDO);
  cuad([X0, 2.52, -0.65], [5.0, 2.52, -0.65], [5.0, 2.72, -0.65], [X0, 2.72, -0.65], 'liso', 0x3a8a70);

  // ---------- level 2 ----------
  caja(X0, X0 + 0.1, N2 + 0.2, N3 - 0.12, 0.25, ZR, 'liso', VERDE2);
  ventana('frente', 0.4, 4.8, N2 + 0.25, N3 - 0.3, ZR, { vidrio: VID, marco: NEGRO, nx: 5 });
  reja(X0 + 0.1, 5.0, N2 + 0.2, 0.18);
  hoja(0.2, 0.35, 0.3, -0.75, N2 + 0.22, N3 - 0.14, VERDE, VERDE2);
  caja(5.0, X1, N2 + 0.2, N3 - 0.12, 0.42, ZR, 'liso', VERDE2);
  nervios(5.05, 7.2, N2 + 0.3, N3 - 0.22, 0.42, VERDE);
  ventana('frente', 7.4, 9.75, N2 + 0.35, N3 - 0.3, 0.42, { vidrio: VID, marco: VERDE2, nx: 3 });
  hoja(5.06, 0.44, 6.95, -0.45, N2 + 0.22, N3 - 0.14, VERDE, VERDE2);
  hoja(7.3, 0.44, 9.1, -0.65, N2 + 0.22, N3 - 0.14, VERDE, VERDE2);

  // ---------- level 3 ----------
  // projecting orange container with its doors open
  caja(X0, 3.9, N3 + 0.02, N4 - 0.1, -0.3, ZR, 'liso', NARANJA);
  ventana('frente', 0.35, 3.67, N3 + 0.2, N4 - 0.3, -0.3, { vidrio: VID, marco: BLANCO, nx: 4 });
  for (const [a, b] of [[X0, 0.27], [3.75, 3.9]]) caja(a, b, N3 + 0.02, N4 - 0.1, -0.36, -0.28, 'liso', NARANJA2);
  caja(X0, 3.9, N4 - 0.25, N4 - 0.1, -0.36, -0.28, 'liso', NARANJA2);
  caja(X0, 3.9, N3 + 0.02, N3 + 0.15, -0.36, -0.28, 'liso', NARANJA2);
  hoja(0.2, -0.28, 0.75, -1.4, N3 + 0.05, N4 - 0.12, NARANJA, NARANJA2);
  hoja(3.8, -0.28, 4.8, -1.38, N3 + 0.05, N4 - 0.12, NARANJA, NARANJA2);
  // recessed black front with glazed doors
  nervios(4.0, 4.6, N3 + 0.2, N4 - 0.25, ZR, ACERO);
  ventana('frente', 4.7, 6.2, N3 + 0.18, N4 - 0.35, ZR, { vidrio: VID, marco: NEGRO, nx: 2, ny: 3 });
  ventana('frente', 6.3, 8.0, N3 + 0.18, N4 - 0.35, ZR, { vidrio: 0x4d5a60, marco: ACERO, nx: 3, ny: 3 });
  caja(8.15, 9.8, N3 + 0.14, N4 - 0.2, 1.5, ZR, 'liso', VERDE2);
  nervios(8.2, 9.75, N3 + 0.2, N4 - 0.25, 1.5, VERDE);
  caja(9.8, X1, N3 + 0.14, N4 - 0.2, 0.25, ZR, 'liso', BLANCO);
  reja(3.9, 9.8, N3 + 0.14, 0.32);

  // ---------- level 4 ----------
  ventana('frente', 0.4, 2.7, N4 + 0.2, N5 - 0.3, ZR, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('frente', 2.9, 5.2, N4 + 0.2, N5 - 0.3, ZR, { vidrio: VID, marco: ACERO, nx: 3 });
  hoja(5.36, 1.95, 5.55, 0.7, N4 + 0.16, N5 - 0.14, VERDE, VERDE2);
  ventana('frente', 5.7, 9.7, N4 + 0.18, N5 - 0.45, 4.5, { vidrio: VID, marco: NEGRO, nx: 4 });
  reja(X0, X1, N4 + 0.14, 0.24);
  baranda('der', 0.24, 4.5, N4 + 0.14, X1 - 0.04, { alto: 1.05, color: ACERO, cada: 0.45 });
  // right terrace pergola
  pergola(5.5, X1, 0.3, 11.3, 4.6, 11.62, 4, 3);
  for (const x of [5.52, X1 - 0.1]) caja(x, x + 0.09, N4 + 0.1, 11.25, 0.3, 0.39, 'metal', NEGRO);
  caja(X1 - 0.1, X1 - 0.01, N4 + 0.1, 11.4, 2.4, 2.49, 'metal', NEGRO);
  // table on the terrace
  caja(7.2, 8.8, N4 + 0.75, N4 + 0.83, 1.6, 2.3, 'liso', 0x6b4a35);
  for (const x of [7.3, 8.6]) caja(x, x + 0.1, N4 + 0.1, N4 + 0.78, 1.9, 2.0, 'liso', 0x55392a);

  // ---------- level 5: covered roof terrace ----------
  ventana('frente', 0.6, 4.9, N5 + 0.2, 13.3, 5.0, { vidrio: VID, marco: NEGRO, nx: 5 });
  reja(X0, 5.4, N5 + 0.12, 1.2);
  baranda('der', 1.2, 5.0, N5 + 0.12, 5.38, { alto: 1.05, color: ACERO, cada: 0.5 });
  caja(0.5, 5.0, N5 + 0.1, N5 + 0.38, 1.3, 1.6, 'liso', 0x2c3b2a);
  pergola(X0, 5.4, 1.2, 14.1, 5.1, 13.62, 5, 4);
  for (const x of [X0, 5.3]) caja(x, x + 0.1, N5 + 0.1, 14.0, 1.22, 1.32, 'metal', NEGRO);
  // sloping grey side closure
  cuad([5.39, N5 + 0.1, 3.2], [5.39, N5 + 0.1, 5.05], [5.39, 13.6, 5.05], [5.39, 13.8, 3.2], 'liso', GRIS);

  // ---------- sides ----------
  pano('izq', 0.5, ZB, 0, N2, X0 - 0.02, 'concreto', GRIS);
  pano('izq', ZR, ZB, N2, N5, X0 - 0.02, 'concreto', 0xb4b4ae);
  pano('der', 0.5, ZB, 0, N2, X1 + 0.02, 'concreto', GRIS);
  pano('der', ZR, ZB, N2, N3, X1 + 0.01, 'liso', VERDE2);
  nerviosLado(0.5, ZB, N2 + 0.25, N3 - 0.15, VERDE);
  pano('der', ZR, ZB, N3 + 0.14, N4 - 0.2, X1 + 0.02, 'liso', BLANCO);

  // ---------- back ----------
  rejilla(5.1, 9.8, 0.2, N4 - 0.1, 2, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.7, y1 - 0.4, ZB2, { vidrio: VID, marco: ACERO, nx: 2 });
  }, { margenX: 0.35, margenY: 0.1 });
  pano('fondo', X0, 4.88, 0, N5, ZB + 0.02, 'concreto', GRIS);
  for (const y of [0.9, 3.9, 6.8, 9.7]) ventana('fondo', 1.3, 3.6, y, y + 1.4, ZB + 0.02, { vidrio: VID, marco: ACERO, nx: 3 });
  ventana('fondo', 6.2, 9.2, N4 + 0.7, N5 - 0.5, 12.0, { vidrio: VID, marco: ACERO, nx: 3 });
  ventana('fondo', 1.3, 3.6, N5 + 0.6, 13.2, ZB, { vidrio: VID, marco: ACERO, nx: 3 });

  // ---------- roofs ----------
  caja(X0, 5.42, 13.58, 13.7, 5.0, ZB, 'metal', ACERO);
  caja(5.42, X1, N5 - 0.12, N5 + 0.02, 4.62, 12.05, 'metal', 0x6f7372);
  techo(4.95, X1 - 0.05, 12.06, ZB2 - 0.05, N4 + 0.02, 'concreto', 0x85867f);
  caja(4.9, X1, N4, N4 + 0.5, ZB2 - 0.12, ZB2, 'concreto', GRIS);
  caja(4.9, 5.02, N4, N4 + 0.5, ZB, ZB2 - 0.12, 'concreto', GRIS);
  caja(X1 - 0.12, X1, N4, N4 + 0.5, 12.0, ZB2 - 0.12, 'concreto', GRIS);
}
