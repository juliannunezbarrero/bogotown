export const medidas = { ancho: 12.2, fondo: 27.9, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e6e0, MORADO = 0x43286f, LILA = 0x694497, GRIS = 0x737b80, BEIGE = 0xd8c9b0;
  const ROJO = 0xe2573f, ROSA = 0xc85a98, VERDE = 0x3f9168, VERDE2 = 0x7db27c, NAVY = 0x1f3f70;
  const VID = 0x35434a, MARCO = 0x8d9497, MURO = 0xcdc9c0, NARANJA = 0xe58545, AZUL = 0x2f59b5;
  const X0 = 0.1, X1 = 12.0, XA = 1.7, XB = 10.0;

  // ---------- mural helpers (thin painted shapes on front planes) ----------
  function hoja(cx, cy, L, W, ang, color, z, redondo){
    const n = redondo ? 10 : 6, c = Math.cos(ang), s = Math.sin(ang);
    const pt = (u, v) => [cx + u * c - v * s, cy + u * s + v * c, z];
    const an = (t) => 0.008 + W / 2 * (redondo ? Math.sqrt(Math.max(0, 1 - (2 * t - 1) * (2 * t - 1))) : Math.sin(Math.PI * t));
    for (let i = 0; i < n; i++){
      const t0 = i / n, t1 = (i + 1) / n;
      const u0 = (t0 - 0.5) * L, u1 = (t1 - 0.5) * L;
      cuad(pt(u0, -an(t0)), pt(u1, -an(t1)), pt(u1, an(t1)), pt(u0, an(t0)), 'liso', color);
    }
  }
  function linea(xa, ya, xb, yb, w, color, z){
    const dx = xb - xa, dy = yb - ya, d = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / d * w / 2, ny = dx / d * w / 2;
    cuad([xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], [xa + nx, ya + ny, z], 'liso', color);
  }
  function hojaNervio(cx, cy, L, W, ang, color, nervio, z){
    hoja(cx, cy, L, W, ang, color, z);
    const c = Math.cos(ang), s = Math.sin(ang), z2 = z - 0.01;
    linea(cx - c * L * 0.5, cy - s * L * 0.5, cx + c * L * 0.4, cy + s * L * 0.4, 0.025, nervio, z2);
    for (let k = -1; k <= 1; k++){
      const bx = cx + c * L * 0.18 * k, by = cy + s * L * 0.18 * k;
      for (const q of [-1, 1]){
        const a = ang + q * 0.8;
        linea(bx, by, bx + Math.cos(a) * W * 0.36, by + Math.sin(a) * W * 0.36, 0.016, nervio, z2);
      }
    }
  }
  function flor(cx, cy, r, color, centro, z){
    for (let k = 0; k < 5; k++){
      const a = Math.PI / 2 + k * Math.PI * 2 / 5;
      hoja(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55, r, r * 0.6, a, color, z);
    }
    hoja(cx, cy, r * 0.4, r * 0.4, 0, centro, z - 0.012, true);
  }
  function helecho(x, y, L, ang, color, z){
    const c = Math.cos(ang), s = Math.sin(ang);
    linea(x, y, x + c * L, y + s * L, 0.025, color, z);
    for (let k = 1; k <= 5; k++){
      const t = k / 5.5, l = L * (0.52 - 0.28 * t);
      for (const q of [-1, 1]){
        const a = ang + q * 0.9;
        hoja(x + c * L * t + Math.cos(a) * l / 2, y + s * L * t + Math.sin(a) * l / 2, l, L * 0.12, a, color, z);
      }
    }
  }

  // ---------- volumes ----------
  caja(X0, X1, 0, 3.15, 0.9, 11.75, 'liso', BEIGE);
  caja(X0, X1, 3.1, 12.0, 0.4, 11.75, 'concreto', MURO);
  caja(2.6, 6.1, 0, 12.0, 11.7, 17.95, 'concreto', MURO);
  caja(0.15, 12.05, 0, 12.0, 17.9, 27.7, 'concreto', MURO);

  // ---------- main facade: side mural panels ----------
  caja(X0, XA, 3.1, 11.5, 0, 0.45, 'liso', BLANCO);
  caja(XB, X1, 3.1, 11.5, 0, 0.45, 'liso', BLANCO);

  // purple slabs, including their visible undersides
  const losas = [[3.1, 3.48], [6.1, 6.48], [9.0, 9.38]];
  losas.forEach(([a, b], i) => {
    caja(X0, X1, a, b, -0.3, 0.45, 'liso', MORADO);
    const zf = i === 0 ? 0.95 : 0.42;
    cuad([X0, a - 0.005, -0.3], [X1, a - 0.005, -0.3], [X1, a - 0.005, zf], [X0, a - 0.005, zf], 'liso', MORADO);
  });

  // projecting parapets, ribbon windows and guard rails
  const pisos = [
    { y: 3.48, p: 4.22, t: 6.1, c: BLANCO },
    { y: 6.48, p: 7.32, t: 9.0, c: BLANCO },
    { y: 9.38, p: 10.18, t: 11.5, c: LILA }
  ];
  for (const f of pisos){
    caja(XA - 0.1, XB + 0.05, f.y, f.p, -0.25, 0.45, 'liso', f.c);
    caja(XB - 0.03, XB + 0.07, f.y, f.p + 0.01, -0.26, 0.4, 'liso', BLANCO);
    caja(XA - 0.1, XB + 0.07, f.p, f.p + 0.04, -0.27, 0.42, 'liso', BLANCO);
    const tr = f.t - 0.45;
    ventana('frente', XA, XB, f.p + 0.04, tr, 0.4, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 4, ny: 1 });
    ventana('frente', XA, XB, tr, f.t, 0.4, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 1 });
    caja(XA, XB, f.p + 0.24, f.p + 0.28, 0.02, 0.06, 'metal', 0xb9bdbf);
    for (let k = 0; k <= 4; k++){
      const x = XA + 0.05 + k * (XB - XA - 0.14) / 4;
      caja(x, x + 0.04, f.p + 0.03, f.p + 0.26, 0.02, 0.06, 'metal', 0xb9bdbf);
    }
  }

  // top white band / terrace parapet
  caja(X0, X1, 11.5, 12.4, -0.06, 0.45, 'liso', BLANCO);
  cuad([X0, 11.495, -0.06], [X1, 11.495, -0.06], [X1, 11.495, 0.42], [X0, 11.495, 0.42], 'liso', 0xcfcac4);
  for (let k = 0; k < 3; k++){
    caja(X0, X1, 12.62 + k * 0.23, 12.655 + k * 0.23, 0.1, 0.135, 'metal', 0xb5babd);
  }
  for (let k = 0; k <= 8; k++){
    const x = X0 + k * (X1 - X0 - 0.05) / 8;
    caja(x, x + 0.05, 12.38, 13.13, 0.09, 0.14, 'metal', 0xb5babd);
  }

  // ---------- set-back top storey ----------
  caja(X0, X1, 11.95, 14.55, 1.8, 9.5, 'liso', 0xd2d3d1);
  caja(X0, X1, 14.52, 14.7, 1.45, 9.6, 'liso', 0xc4c7c7);
  cuad([X0, 14.515, 1.45], [X1, 14.515, 1.45], [X1, 14.515, 1.82], [X0, 14.515, 1.82], 'liso', 0xdedfdd);
  ventana('frente', 1.5, 4.3, 12.3, 14.1, 1.8, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 5.0, 7.8, 12.3, 14.1, 1.8, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 8.5, 11.2, 12.3, 14.1, 1.8, { vidrio: 0x2448a0, marco: 0x3c5ca8, nx: 3 });
  for (const x of [4.6, 8.1]) caja(x, x + 0.16, 14.32, 14.52, 1.6, 1.82, 'metal', 0xf1ead2);
  ventana('fondo', 1.5, 5.0, 12.8, 14.0, 9.5, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 7.0, 10.5, 12.8, 14.0, 9.5, { vidrio: VID, marco: MARCO, nx: 3 });
  techo(X0 + 0.15, X1 - 0.15, 1.65, 9.4, 14.71, 'concreto', 0x91928f);
  caja(4.8, 7.2, 14.68, 14.79, 4.5, 7.0, 'metal', 0x9ba3a6);

  // ---------- roofs and rear parapets ----------
  techo(X0 + 0.1, X1 - 0.1, 0.45, 1.8, 12.01, 'concreto', 0xa39f98);
  techo(X0 + 0.1, X1 - 0.1, 9.6, 11.7, 12.01, 'concreto', 0x918f8a);
  caja(X0, X0 + 0.15, 11.95, 12.4, 0.4, 11.75, 'concreto', MURO);
  caja(X1 - 0.15, X1, 11.95, 12.4, 0.4, 11.75, 'concreto', MURO);
  caja(6.1, X1, 11.95, 12.4, 11.6, 11.75, 'concreto', MURO);
  caja(X0, 2.6, 11.95, 12.4, 11.6, 11.75, 'concreto', MURO);
  caja(2.6, 2.75, 11.95, 12.4, 11.6, 18.0, 'concreto', MURO);
  caja(5.95, 6.1, 11.95, 12.4, 11.6, 18.0, 'concreto', MURO);
  techo(0.3, 11.9, 18.0, 27.6, 12.01, 'concreto', 0x918f8a);
  caja(0.15, 0.3, 11.95, 12.4, 17.9, 27.7, 'concreto', MURO);
  caja(11.9, 12.05, 11.95, 12.4, 17.9, 27.7, 'concreto', MURO);
  caja(0.15, 12.05, 11.95, 12.4, 27.55, 27.7, 'concreto', MURO);
  caja(6.1, 12.05, 11.95, 12.4, 17.9, 18.05, 'concreto', MURO);
  caja(0.15, 2.6, 11.95, 12.4, 17.9, 18.05, 'concreto', MURO);
  caja(7.5, 10.0, 11.95, 13.6, 21.5, 24.0, 'concreto', 0xb9b5ad);

  // ---------- rear facade and light wells ----------
  for (const y of [0.9, 4.2, 7.3, 10.1]){
    const h = 1.5;
    rejilla(0.7, 11.5, y, y + h, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 27.7, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.25, margenY: 0 });
    ventana('fondo', 6.8, 11.3, y, y + h, 11.75, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('frente', 6.8, 11.3, y, y + h, 17.9, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('der', 12.6, 17.0, y, y + h, 6.1, { vidrio: VID, marco: MARCO, nx: 4 });
    ventana('izq', 13.2, 16.4, y, y + h, 2.6, { vidrio: VID, marco: MARCO, nx: 3 });
  }
  for (const y of [3.1, 6.1, 9.0]) caja(0.15, 12.05, y, y + 0.25, 27.65, 27.76, 'liso', 0xaaa59c);

  // ---------- ground floor, recessed under the overhang ----------
  const G = 0.9;
  // glazed entrance with grilles
  caja(0.95, 4.15, 0, 0.12, G - 0.08, G + 0.05, 'metal', GRIS);
  ventana('frente', 0.95, 1.65, 0.12, 2.98, G, { vidrio: VID, marco: GRIS, nx: 1, ny: 1 });
  ventana('frente', 1.65, 3.4, 0.12, 2.98, G, { vidrio: VID, marco: GRIS, nx: 2, ny: 1 });
  ventana('frente', 3.4, 4.15, 0.12, 2.98, G, { vidrio: VID, marco: GRIS, nx: 1, ny: 1 });
  for (const [a, b] of [[0.95, 1.65], [3.4, 4.15]]){
    for (let k = 1; k < 13; k++){
      const y = 0.12 + k * 0.22;
      caja(a, b, y, y + 0.03, G - 0.09, G - 0.03, 'metal', GRIS);
    }
    for (let k = 1; k < 3; k++){
      const x = a + (b - a) * k / 3;
      caja(x, x + 0.03, 0.12, 2.98, G - 0.09, G - 0.03, 'metal', GRIS);
    }
  }
  caja(1.65, 3.4, 2.35, 2.42, G - 0.08, G, 'metal', GRIS);
  aviso('frente', 1.8, 2.45, 1.45, 2.25, G - 0.075, 'Cursos para público en general', { fondo: 0x26315e, tinta: 0xffffff });
  pano('frente', 1.8, 2.45, 0.7, 1.45, G - 0.075, 'liso', 0x354f83);
  hoja(2.12, 1.23, 0.27, 0.24, 1.57, 0xc58e70, G - 0.09, true);
  hoja(2.12, 0.91, 0.42, 0.34, 0, 0xd76b8c, G - 0.09, true);
  for (let k = 0; k < 3; k++){
    pano('frente', 1.05, 1.28, 1.35 + k * 0.42, 1.65 + k * 0.42, G - 0.1, 'liso', 0xe5e8e8);
    pano('frente', 1.35, 1.58, 1.35 + k * 0.42, 1.65 + k * 0.42, G - 0.1, 'liso', 0xd8e0e5);
  }
  pano('frente', 3.6, 3.95, 1.45, 1.95, G - 0.1, 'liso', 0xe6e6e1);

  // grey middle door
  caja(5.15, 6.45, 0, 2.98, G - 0.05, G + 0.05, 'metal', GRIS);
  for (let k = 0; k < 15; k++){
    const y = 0.15 + k * 0.185;
    caja(5.22, 6.38, y, y + 0.035, G - 0.08, G - 0.03, 'metal', 0x596368);
  }
  caja(5.78, 5.82, 0.05, 2.95, G - 0.09, G - 0.03, 'metal', 0x4e585d);

  // garage gate: four panels wide with dark ventilation slots
  caja(6.85, 11.6, 0, 2.98, G - 0.06, G + 0.05, 'metal', GRIS);
  rejilla(6.92, 11.53, 0.08, 2.9, 4, 5, (a, b, c, d) => {
    caja(a, b, c, d, G - 0.09, G - 0.04, 'metal', 0x7d868a);
    pano('frente', a + 0.13, b - 0.13, d - 0.13, d - 0.05, G - 0.096, 'liso', 0x23292c);
  }, { margenX: 0.02, margenY: 0.015 });
  caja(9.205, 9.245, 0.03, 2.95, G - 0.1, G - 0.04, 'metal', 0x4e585d);

  // painted ground-floor piers
  const zg = G - 0.015;
  hojaNervio(0.52, 0.95, 1.15, 0.55, 1.25, MORADO, BEIGE, zg);
  hojaNervio(0.65, 1.95, 0.6, 0.28, 2.45, MORADO, BEIGE, zg);
  linea(0.38, 0.1, 0.45, 0.6, 0.03, MORADO, zg);
  hojaNervio(4.7, 0.62, 1.05, 0.55, 1.95, MORADO, BEIGE, zg);
  hojaNervio(4.55, 1.7, 0.6, 0.3, 0.8, MORADO, BEIGE, zg);
  linea(4.88, 0.03, 4.8, 0.3, 0.03, MORADO, zg);
  aviso('frente', 4.35, 4.95, 2.2, 2.5, zg, '80-52', { fondo: BEIGE, tinta: 0x4a4540 });
  hojaNervio(6.65, 1.8, 0.65, 0.23, 1.9, MORADO, BEIGE, zg);
  hojaNervio(6.65, 1.05, 0.55, 0.22, 1.2, MORADO, BEIGE, zg);
  linea(6.65, 0.05, 6.65, 1.6, 0.025, MORADO, zg);

  // ---------- Centro de Lenguas sign ----------
  const zs = -0.46;
  caja(3.45, 7.75, 3.05, 4.25, -0.45, -0.24, 'liso', 0x65b5df);
  caja(3.6, 4.68, 3.25, 4.17, -0.49, -0.44, 'liso', 0xf1f1ef);
  caja(3.66, 4.62, 3.31, 4.11, -0.52, -0.48, 'liso', 0xdf4e43);
  aviso('frente', 3.76, 4.55, 3.4, 3.94, -0.53, 'CLe', { fondo: 0x26334c, tinta: 0xffffff });
  aviso('frente', 4.78, 6.2, 3.67, 4.08, zs, 'Centro de', { fondo: 0x65b5df, tinta: 0x174b7c });
  aviso('frente', 4.78, 6.2, 3.25, 3.67, zs, 'Lenguas', { fondo: 0x65b5df, tinta: 0x174b7c });
  hoja(6.95, 3.86, 0.43, 0.43, 0, NAVY, zs, true);
  for (let k = 0; k < 3; k++) linea(6.8, 3.77 + k * 0.09, 7.1, 3.8 + k * 0.09, 0.025, 0x65b5df, zs - 0.012);
  aviso('frente', 6.4, 7.5, 3.42, 3.62, zs, 'UNIVERSIDAD', { fondo: 0x65b5df, tinta: NAVY });
  aviso('frente', 6.4, 7.5, 3.24, 3.42, zs, 'PEDAGÓGICA NACIONAL', { fondo: 0x65b5df, tinta: NAVY });
  for (let k = 0; k < 3; k++) hoja(7.28 + k * 0.14, 4.12, 0.11, 0.11, 0, NAVY, zs, true);

  // ---------- parapet murals ----------
  const zp = -0.265;
  // first upper floor: purple paint patches with ragged leaf edges
  pano('frente', 1.75, 3.0, 3.49, 4.21, zp, 'liso', LILA);
  pano('frente', 8.45, 9.65, 3.49, 4.21, zp, 'liso', LILA);
  for (let k = 0; k < 4; k++){
    const y = 3.6 + k * 0.165;
    hoja(3.02, y, 0.55, 0.15, 0.2, LILA, zp - 0.006);
    hoja(8.4, y, 0.55, 0.15, -0.25, LILA, zp - 0.006);
    hoja(9.62, y, 0.45, 0.14, 0.3, ROSA, zp - 0.012);
  }
  // second upper floor: flowers and leaves on white
  flor(2.15, 6.92, 0.32, ROSA, MORADO, zp);
  helecho(2.75, 6.65, 0.62, 0.65, 0xa79fae, zp);
  helecho(3.7, 6.62, 0.65, 1.1, ROJO, zp);
  hojaNervio(4.6, 6.9, 0.5, 0.22, 0.6, 0xb6afba, BLANCO, zp);
  hoja(5.35, 6.93, 0.55, 0.13, 0.35, LILA, zp);
  hoja(5.3, 7.05, 0.38, 0.13, 2.1, ROSA, zp - 0.006);
  linea(5.58, 7.02, 5.85, 7.12, 0.02, MORADO, zp);
  flor(6.4, 6.91, 0.26, ROJO, 0xf0b05b, zp);
  hojaNervio(7.05, 6.85, 0.48, 0.18, 0.4, LILA, BLANCO, zp);
  hojaNervio(7.55, 6.98, 0.5, 0.2, 1.3, MORADO, BLANCO, zp);
  flor(8.55, 6.9, 0.39, 0x8870b5, MORADO, zp);
  hoja(8.12, 6.76, 0.5, 0.15, 0.3, 0xa28cc5, zp);
  hoja(9.0, 6.76, 0.5, 0.15, -0.3, 0xa28cc5, zp);
  helecho(9.35, 6.62, 0.5, 0.9, 0xaaa3b0, zp);
  // third upper floor: red foliage on violet
  for (let k = 0; k < 6; k++)
    hojaNervio(2.1 + k * 1.3, 9.75, 0.6, 0.24, k % 2 ? 0.7 : 2.2, k % 2 ? 0x9270bd : MORADO, 0xb39acf, zp);
  helecho(3.35, 9.48, 0.65, 1.05, ROJO, zp - 0.014);
  helecho(5.3, 9.48, 0.55, 0.5, ROSA, zp - 0.014);
  helecho(6.8, 9.48, 0.62, 1.2, ROJO, zp - 0.014);
  flor(8.55, 9.8, 0.36, 0xef7465, 0xf5bd70, zp - 0.014);
  hojaNervio(9.4, 9.76, 0.56, 0.27, 1.8, MORADO, LILA, zp - 0.014);

  // top band foliage and small red bird
  const zt = -0.075;
  for (let k = 0; k < 5; k++)
    hojaNervio(2.0 + k * 0.72, 11.94, 0.52, 0.22, k % 2 ? 1.1 : 2.1, k % 2 ? 0x9a86b7 : LILA, BLANCO, zt);
  hoja(6.0, 11.98, 0.62, 0.17, 0.15, ROJO, zt);
  hoja(5.9, 12.13, 0.45, 0.14, 2.45, 0xc64545, zt - 0.006);
  linea(6.28, 12.02, 6.55, 12.13, 0.02, MORADO, zt);
  for (let k = 0; k < 4; k++)
    hojaNervio(7.0 + k * 0.58, 11.93 + (k % 2) * 0.08, 0.6, 0.25, 0.65 + (k % 2) * 0.8, LILA, BLANCO, zt);
  helecho(9.45, 11.65, 0.7, 0.45, 0xe59a80, zt);
  hojaNervio(11.45, 12.0, 0.7, 0.42, 2.0, MORADO, BLANCO, zt);

  // ---------- right mural: large hummingbird ----------
  const zm = -0.015;
  hojaNervio(11.5, 11.24, 0.75, 0.36, 2.8, MORADO, 0x9d86bd, zm);
  // head, throat and beak
  hoja(11.2, 10.42, 1.12, 0.98, 0.15, VERDE, zm, true);
  hoja(11.4, 9.86, 1.25, 0.95, 1.7, VERDE2, zm - 0.004, true);
  hoja(11.05, 10.3, 0.8, 0.46, -0.45, NARANJA, zm - 0.014, true);
  hoja(11.12, 9.8, 0.95, 0.5, 1.9, ROJO, zm - 0.018, true);
  hoja(11.22, 10.72, 0.8, 0.2, -0.05, 0x9db94f, zm - 0.022);
  cuad([10.12, 11.05, zm - 0.02], [10.77, 10.45, zm - 0.02], [10.85, 10.67, zm - 0.02], [10.14, 11.08, zm - 0.02], 'liso', 0x35313a);
  hoja(11.02, 10.55, 0.17, 0.17, 0, 0x17191d, zm - 0.03, true);
  hoja(11.0, 10.58, 0.05, 0.05, 0, 0xffffff, zm - 0.036, true);
  // body, red breast and layered wing
  hoja(11.18, 7.9, 2.35, 1.35, 1.85, VERDE2, zm, true);
  hoja(10.72, 8.4, 1.1, 0.95, 0.65, ROJO, zm - 0.008, true);
  for (let k = 0; k < 5; k++)
    hoja(10.4 + k * 0.17, 8.05 + (k % 2) * 0.12, 0.5, 0.18, 1.35, k % 2 ? NARANJA : ROJO, zm - 0.014);
  for (let k = 0; k < 6; k++)
    hoja(11.18 + k * 0.095, 8.25 - k * 0.24, 1.15, 0.25, 2.0, k % 2 ? 0x2c7360 : VERDE, zm - 0.018 - k * 0.002);
  for (let k = 0; k < 5; k++)
    hoja(11.05 + k * 0.14, 8.55 - k * 0.12, 0.45, 0.17, 2.1, 0x8dc5a0, zm - 0.034);
  for (let k = 0; k < 3; k++)
    linea(10.65 + k * 0.12, 7.25, 10.52 + k * 0.12, 6.92, 0.06, 0x282632, zm - 0.012);
  hojaNervio(10.3, 7.2, 0.5, 0.23, 2.3, LILA, BLANCO, zm);
  // tail
  hoja(11.4, 5.76, 1.35, 0.27, 2.05, NARANJA, zm);
  hoja(11.6, 5.66, 1.45, 0.25, 1.95, VERDE, zm - 0.006);
  hoja(11.76, 5.72, 1.15, 0.2, 1.85, ROJO, zm - 0.012);
  // 70th anniversary logo
  aviso('frente', 10.48, 11.32, 4.42, 5.02, zm, '70', { fondo: BLANCO, tinta: NAVY });
  aviso('frente', 10.6, 11.35, 4.18, 4.42, zm, 'AÑOS', { fondo: BLANCO, tinta: NAVY });
  aviso('frente', 10.6, 11.35, 4.05, 4.17, zm, '1955 / 2025', { fondo: BLANCO, tinta: NAVY });
  hoja(10.42, 4.9, 0.48, 0.1, 0.15, NAVY, zm - 0.008);
  hoja(10.62, 5.1, 0.42, 0.11, 0.65, NAVY, zm - 0.008);
  helecho(11.4, 3.62, 0.5, 0.65, 0x8c8791, zm);

  // ---------- left mural: flowers and blue hummingbird ----------
  flor(0.8, 10.85, 0.55, ROJO, 0x9d2f39, zm);
  helecho(0.45, 9.55, 0.8, 1.2, ROJO, zm);
  hojaNervio(1.25, 9.9, 0.7, 0.28, 1.0, 0xb7b1b9, BLANCO, zm);
  flor(0.8, 8.25, 0.55, 0xaaa4ad, 0x55505b, zm);
  hojaNervio(1.15, 7.45, 0.6, 0.23, 0.8, LILA, BLANCO, zm);
  hojaNervio(0.55, 7.05, 0.75, 0.28, 2.2, 0xaaa4ad, BLANCO, zm);
  hojaNervio(1.25, 6.85, 0.5, 0.2, 1.1, LILA, BLANCO, zm);
  hoja(0.75, 4.75, 0.95, 0.42, 1.0, AZUL, zm, true);
  hoja(1.0, 5.22, 0.36, 0.33, 0, 0x4e83cf, zm - 0.008, true);
  linea(1.13, 5.27, 1.53, 5.52, 0.03, 0x2b2b3d, zm - 0.006);
  hoja(1.05, 5.25, 0.06, 0.06, 0, 0x111318, zm - 0.02, true);
  for (let k = 0; k < 4; k++)
    hoja(0.48 + k * 0.08, 4.96 - k * 0.08, 0.72, 0.16, 2.0 + k * 0.12, k % 2 ? 0x7aa7da : 0x274491, zm - 0.012 - k * 0.003);
  hoja(0.4, 4.2, 0.7, 0.16, 1.1, 0x274491, zm - 0.006);
  hoja(0.8, 4.62, 0.35, 0.15, 1.0, 0xd785a5, zm - 0.026);
  helecho(1.18, 3.55, 0.7, 1.45, ROSA, zm);
  hoja(0.7, 5.76, 0.65, 0.16, 0.4, 0xaaa4ad, zm);
}
