export const medidas = { ancho: 10.2, fondo: 25.8, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x6e2322, ROJO2 = 0x641f1f, BLANCO = 0xe6e4e0, LAD = 0x96664c, GRIS = 0x8b8780;
  const F = 4.25, G = 4.45, H = 10.4;

  // ---------- volumes ----------
  caja(0, 10.0, 0, 2.75, G, 11.1, 'liso', ROJO2);
  caja(0, 10.0, 2.75, H, F, 11.1, 'liso', ROJO);
  caja(10.0, 10.14, 0, 11.0, F, 11.05, 'ladrillo', LAD);
  caja(0, 7.65, 0, H, 11.1, 13.75, 'ladrillo', LAD);
  caja(0, 10.05, 0, H, 13.75, 16.5, 'ladrillo', LAD);
  caja(6.05, 10.05, 0, H, 16.5, 19.65, 'ladrillo', LAD);
  caja(0, 10.05, 0, H, 19.65, 25.5, 'ladrillo', LAD);

  // ---------- roof ----------
  techo(0.15, 10.0, F + 0.18, 11.1, H + 0.02, 'concreto', GRIS);
  techo(0.15, 7.6, 11.1, 13.75, H + 0.02, 'concreto', GRIS);
  techo(0.15, 9.9, 13.75, 16.4, H + 0.02, 'concreto', GRIS);
  techo(6.15, 9.9, 16.4, 19.7, H + 0.02, 'concreto', GRIS);
  techo(0.15, 9.9, 19.7, 25.4, H + 0.02, 'concreto', GRIS);

  // front parapet, rising gently to the right
  const perfil = [[0, 10.62], [2.0, 10.56], [10.0, 10.92]];
  for (let i = 0; i < 2; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1], b = F + 0.18;
    cuad([xa, H, F], [xb, H, F], [xb, yb, F], [xa, ya, F], 'liso', ROJO);
    cuad([xa, H, b], [xb, H, b], [xb, yb, b], [xa, ya, b], 'liso', ROJO2);
    cuad([xa, ya, F - 0.04], [xb, yb, F - 0.04], [xb, yb, b], [xa, ya, b], 'concreto', 0x7d5a52);
    cuad([xa, ya - 0.07, F - 0.04], [xb, yb - 0.07, F - 0.04], [xb, yb, F - 0.04], [xa, ya, F - 0.04], 'liso', 0x54201f);
  }
  cuad([0, H, F], [0, H, F + 0.18], [0, 10.62, F + 0.18], [0, 10.62, F], 'liso', ROJO);
  // party-wall and rear parapets
  caja(0, 0.15, H, 10.6, F + 0.18, 16.5, 'ladrillo', LAD);
  caja(0, 0.15, H, 10.6, 19.65, 25.5, 'ladrillo', LAD);
  caja(9.9, 10.05, H, 10.7, 13.75, 25.5, 'ladrillo', LAD);
  caja(0.15, 9.9, H, 10.6, 25.35, 25.5, 'ladrillo', LAD);
  caja(0.15, 6.05, H, 10.6, 16.38, 16.5, 'ladrillo', LAD);
  caja(0.15, 6.05, H, 10.6, 19.65, 19.77, 'ladrillo', LAD);

  // ---------- white ledges ----------
  caja(0, 9.98, 2.68, 2.86, F - 0.14, G, 'liso', BLANCO);
  caja(0, 9.98, 5.46, 5.62, F - 0.12, F, 'liso', BLANCO);
  caja(0, 9.98, 7.93, 8.08, F - 0.12, F, 'liso', BLANCO);
  caja(0, 9.98, 5.62, 5.65, F - 0.08, F, 'liso', 0x3d1a1a);
  caja(0, 9.98, 8.08, 8.11, F - 0.08, F, 'liso', 0x3d1a1a);

  // ---------- front windows ----------
  function vent(a0, a1, y0, y1, vidrio, cortes, cortina) {
    ventana('frente', a0, a1, y0, y1, F, { vidrio, marco: BLANCO, grosor: 0.12, saliente: 0.09 });
    const w = a1 - a0;
    for (const c of cortes) {
      const x = a0 + w * c;
      caja(x - 0.025, x + 0.025, y0 + 0.1, y1 - 0.1, F - 0.06, F, 'metal', 0xb9bab8);
    }
    // curtain folds seen as pale stripes
    if (cortina) {
      const c0 = a0 + w * cortina[0], c1 = a0 + w * cortina[1], n = cortina[2];
      for (let i = 0; i < n; i++) {
        const x = c0 + (c1 - c0) * (i + 0.5) / n;
        pano('frente', x - 0.022, x + 0.022, y0 + 0.13, y1 - 0.13, F - 0.045, 'liso', 0xc6c6c4);
      }
    }
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.06, y0, F - 0.13, F, 'liso', BLANCO);
  }
  // 4th storey: three windows
  vent(0.35, 2.3, 8.7, 10.02, 0x7c7e84, [0.36, 0.72], [0.08, 0.34, 4]);
  vent(3.45, 6.2, 8.75, 10.1, 0x9a9da0, [0.5, 0.54], [0.06, 0.94, 17]);
  vent(6.9, 9.75, 8.8, 10.2, 0x8c9496, [0.13, 0.27, 0.8], null);
  pano('frente', 7.3, 7.62, 8.93, 10.07, F - 0.05, 'vidrio', 0x15171a);
  // 3rd storey: two windows
  vent(1.13, 3.55, 6.35, 7.72, 0x9fa2a4, [0.18, 0.8], [0.2, 0.78, 12]);
  vent(5.95, 8.7, 6.35, 7.76, 0xa9acae, [0.22, 0.76], [0.24, 0.74, 11]);
  // 2nd storey: two barred windows
  function rejas(a0, a1, y0, y1) {
    const n = 11, m = 5, z0 = F - 0.12, z1 = F - 0.09;
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.08 + (a1 - a0 - 0.16) * i / n;
      caja(x - 0.012, x + 0.012, y0 + 0.04, y1 - 0.04, z0, z1, 'metal', 0xdcdcd8);
    }
    for (let j = 0; j <= m; j++) {
      const y = y0 + 0.08 + (y1 - y0 - 0.16) * j / m;
      caja(a0 + 0.04, a1 - 0.04, y - 0.012, y + 0.012, z0, z1, 'metal', 0xdcdcd8);
    }
  }
  vent(1.2, 3.7, 3.88, 5.28, 0x6f7678, [0.38, 0.62], [0.08, 0.36, 4]);
  rejas(1.2, 3.7, 3.88, 5.28);
  vent(5.95, 8.76, 3.92, 5.32, 0x565e62, [0.36, 0.7], null);
  rejas(5.95, 8.76, 3.92, 5.32);
  aviso('frente', 7.3, 8.05, 4.38, 4.85, F - 0.135, 'ARRIENDA 312 378 00 91', { fondo: 0xf0efec, tinta: 0x9b3030 });

  // ---------- flat strokes, for ironwork and graffiti ----------
  function trazo(xa, ya, xb, yb, w, z, color) {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', color);
  }
  function rombo(cx, cy, rx, ry, z) {
    const c = 0xaaa9a6;
    trazo(cx - rx, cy, cx, cy + ry, 0.022, z, c);
    trazo(cx, cy + ry, cx + rx, cy, 0.022, z, c);
    trazo(cx + rx, cy, cx, cy - ry, 0.022, z, c);
    trazo(cx, cy - ry, cx - rx, cy, 0.022, z, c);
  }

  // ---------- ground floor ----------
  const D = G - 0.06, DZ = D - 0.012;
  // left garage door
  caja(1.2, 3.86, 0, 2.6, D, G, 'liso', 0xe3e2e0);
  for (let i = 0; i <= 16; i++) {
    const x = 1.24 + 2.58 * i / 16;
    pano('frente', x - 0.008, x + 0.008, 0.05, 2.55, D - 0.006, 'liso', 0xbdbcba);
  }
  pano('frente', 2.515, 2.545, 0.02, 2.58, DZ, 'liso', 0x7d7c7a);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
    rombo(1.42 + k * 1.33 + i * 0.29, 1.3 + j * 0.44, 0.145, 0.22, DZ);
  aviso('frente', 2.75, 3.55, 1.95, 2.42, D - 0.025, 'ARRIENDA LOCAL 312 378 00 91', { fondo: 0xf0efec, tinta: 0xa02c2c });
  // meter boxes
  caja(3.9, 4.1, 2.12, 2.55, G - 0.09, G, 'liso', 0xd8d7d2);
  pano('frente', 3.94, 4.06, 2.25, 2.42, G - 0.095, 'liso', 0x55585a);
  caja(3.92, 4.1, 0.02, 0.32, G - 0.06, G, 'liso', 0xd8d7d2);
  pano('frente', 3.96, 4.06, 0.07, 0.27, G - 0.065, 'liso', 0x77787a);
  // pedestrian door with barred transom
  caja(4.16, 5.2, 0, 2.6, G - 0.05, G, 'liso', BLANCO);
  pano('frente', 4.22, 5.14, 2.3, 2.54, G - 0.056, 'vidrio', 0x22262a);
  for (let i = 0; i <= 8; i++) {
    const x = 4.24 + 0.88 * i / 8;
    caja(x - 0.01, x + 0.01, 2.3, 2.54, G - 0.08, G - 0.05, 'metal', 0xdddddd);
  }
  caja(4.24, 5.12, 0.04, 2.24, G - 0.075, G - 0.05, 'liso', 0xdedddb);
  pano('frente', 4.4, 4.96, 1.15, 2.08, G - 0.08, 'liso', 0xd2d1cf);
  pano('frente', 4.4, 4.96, 0.2, 0.98, G - 0.08, 'liso', 0xd2d1cf);
  caja(4.29, 4.34, 0.95, 1.25, G - 0.11, G - 0.07, 'metal', 0x55534f);
  // mailbox with pitched lid
  caja(5.26, 5.5, 1.25, 1.7, G - 0.15, G, 'liso', 0xe8e7e3);
  cuad([5.24, 1.7, G - 0.15], [5.52, 1.7, G - 0.15], [5.4, 1.86, G - 0.15], [5.36, 1.86, G - 0.15], 'liso', 0xe8e7e3);
  cuad([5.24, 1.7, G - 0.15], [5.38, 1.86, G - 0.15], [5.38, 1.86, G], [5.24, 1.7, G], 'liso', 0xd6d5d1);
  cuad([5.52, 1.7, G - 0.15], [5.38, 1.86, G - 0.15], [5.38, 1.86, G], [5.52, 1.7, G], 'liso', 0xd6d5d1);
  // right garage door, four leaves
  caja(5.65, 9.42, 0, 2.62, D, G, 'liso', 0xe6e5e3);
  for (let i = 0; i <= 24; i++) {
    const x = 5.7 + 3.67 * i / 24;
    pano('frente', x - 0.007, x + 0.007, 0.05, 2.57, D - 0.006, 'liso', 0xc6c5c3);
  }
  for (let k = 1; k < 4; k++) {
    const x = 5.65 + 3.77 * k / 4;
    pano('frente', x - 0.014, x + 0.014, 0.02, 2.6, DZ, 'liso', 0x7f7e7c);
  }
  for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++)
    rombo(5.65 + 3.77 * (k + 0.5) / 4, 1.2 + j * 0.42, 0.15, 0.21, DZ - 0.002);
  caja(7.42, 7.5, 1.0, 1.14, D - 0.04, D, 'metal', 0x6a6865);
  // projecting barred window on the right
  pano('frente', 9.52, 9.84, 1.3, 2.35, G - 0.01, 'vidrio', 0x24282b);
  caja(9.49, 9.87, 1.26, 1.31, G - 0.24, G, 'metal', BLANCO);
  caja(9.49, 9.87, 2.34, 2.39, G - 0.24, G, 'metal', BLANCO);
  for (let i = 0; i <= 5; i++) {
    const x = 9.505 + 0.35 * i / 5;
    caja(x - 0.011, x + 0.011, 1.31, 2.34, G - 0.24, G - 0.215, 'metal', BLANCO);
  }
  for (let j = 1; j < 4; j++) caja(9.49, 9.87, 1.3 + j * 0.26, 1.32 + j * 0.26, G - 0.24, G - 0.215, 'metal', BLANCO);
  // green address plates
  aviso('frente', 2.45, 2.8, 2.7, 2.83, F - 0.15, '163A-22', { fondo: 0x2f6b48, tinta: 0xffffff });
  aviso('frente', 4.5, 4.85, 2.7, 2.83, F - 0.15, '163A-26', { fondo: 0x2f6b48, tinta: 0xffffff });
  aviso('frente', 7.3, 7.65, 2.69, 2.8, F - 0.15, '163A-30', { fondo: 0x2f6b48, tinta: 0xffffff });

  // ---------- INDUMETALICAS MACIAS sign ----------
  const S = F - 0.18, T = S - 0.01, N = 0x121a2a;
  caja(5.95, 9.05, 2.8, 3.84, S, F, 'liso', N);
  aviso('frente', 6.6, 8.35, 3.6, 3.81, T, 'INDUMETALICAS', { fondo: N, tinta: 0xf2f2f2 });
  aviso('frente', 6.85, 8.1, 3.34, 3.6, T, 'MACIAS', { fondo: N, tinta: 0xf2f2f2 });
  trazo(6.06, 3.55, 6.16, 3.77, 0.05, T, 0xd99a2b);
  trazo(6.16, 3.77, 6.27, 3.6, 0.05, T, 0xd99a2b);
  trazo(6.27, 3.6, 6.38, 3.77, 0.05, T, 0xd99a2b);
  trazo(6.38, 3.77, 6.48, 3.55, 0.05, T, 0xd99a2b);
  const oficios = ['- REJAS', '- PUERTAS', '- VENTANAS', '- ESTRUCTURAS', '- CANALES'];
  for (let i = 0; i < 5; i++)
    aviso('frente', 6.02, 6.72, 3.42 - i * 0.082, 3.5 - i * 0.082, T, oficios[i], { fondo: N, tinta: 0xffffff });
  aviso('frente', 6.95, 7.9, 3.16, 3.3, T, 'SERVICIO DENTRO Y FUERA DE LA CIUDAD', { fondo: 0xd9a63a, tinta: 0x1a1a1a });
  aviso('frente', 8.0, 8.98, 3.1, 3.24, T, 'SOLDADURAS', { fondo: N, tinta: 0xffffff });
  aviso('frente', 6.02, 7.45, 2.93, 3.08, T, '3108548735', { fondo: N, tinta: 0xffffff });
  aviso('frente', 6.02, 7.4, 2.82, 2.92, T, 'INDUMACIAS@HOTMAIL.COM', { fondo: N, tinta: 0xffffff });
  aviso('frente', 7.55, 8.98, 2.82, 2.93, T, 'AUTOPISTA NORTE 163 A - 30', { fondo: N, tinta: 0xffffff });
  pano('frente', 8.35, 9.05, 2.8, 2.815, T, 'liso', 0xb0392e);

  // ---------- white graffiti ----------
  const g = [
    [8.95, 4.75, 9.06, 4.2], [9.06, 4.2, 9.28, 4.62], [9.2, 4.45, 9.24, 3.95], [9.24, 3.95, 9.42, 4.3],
    [9.42, 4.45, 9.36, 3.75], [9.36, 4.05, 9.66, 4.35], [9.4, 4.05, 9.72, 3.7],
    [9.5, 3.75, 9.56, 3.15], [9.56, 3.15, 9.76, 3.3], [9.3, 3.7, 9.5, 3.5]
  ];
  for (const t of g) trazo(t[0], t[1], t[2], t[3], 0.05, F - 0.015, 0xd8cfcc);
  // peeled paint below the top windows
  const p = [[5.6, 8.42, 0.3], [6.2, 8.5, 0.18], [6.75, 8.38, 0.26], [7.2, 8.47, 0.14], [5.1, 8.36, 0.16]];
  for (const q of p) pano('frente', q[0], q[0] + q[2], q[1], q[1] + 0.035, F - 0.012, 'liso', 0xc3aaa5);

  // ---------- downpipe and little drains ----------
  caja(9.88, 9.97, 0, 10.5, F - 0.1, F, 'liso', 0x7a2a27);
  caja(9.9, 9.96, 0, 2.7, F, G, 'liso', 0x7a2a27);
  for (const y of [2.6, 5.3, 7.78]) caja(9.85, 10.0, y, y + 0.1, F - 0.13, F, 'liso', 0x8c3a35);
  for (const x of [0.9, 2.9, 6.5]) caja(x, x + 0.07, 8.22, 8.29, F - 0.1, F, 'liso', 0x3a2422);

  // ---------- rear, patio and light-well openings ----------
  const op = { vidrio: 0x6d777b, marco: 0xd5d3ce, nx: 2 };
  const pisos = [[0.95, 2.2], [3.85, 5.2], [6.35, 7.7], [8.75, 10.0]];
  for (let k = 0; k < 4; k++) {
    const [y0, y1] = pisos[k];
    if (k > 0) {
      ventana('fondo', 1.0, 3.2, y0, y1, 25.5, op);
      ventana('fondo', 4.1, 5.9, y0, y1, 25.5, op);
      ventana('fondo', 6.8, 9.0, y0, y1, 25.5, op);
    }
    ventana('fondo', 1.0, 2.6, y0, y1, 16.5, op);
    ventana('fondo', 3.5, 5.1, y0, y1, 16.5, op);
    ventana('frente', 1.0, 2.6, y0, y1, 19.65, op);
    ventana('frente', 3.5, 5.1, y0, y1, 19.65, op);
    ventana('izq', 17.3, 18.8, y0, y1, 6.05, op);
    ventana('der', 11.8, 13.0, y0, y1, 7.65, op);
  }
  // rear ground floor: service door and windows
  ventana('fondo', 1.0, 3.2, 1.0, 2.2, 25.5, op);
  caja(4.4, 5.4, 0, 2.15, 25.5, 25.55, 'metal', 0xb8b6b0);
  ventana('fondo', 6.8, 9.0, 1.0, 2.2, 25.5, op);
  // rear slab lines
  for (const y of [2.72, 5.48, 7.95]) caja(0, 10.05, y, y + 0.14, 25.5, 25.55, 'concreto', 0x9a958c);
}
