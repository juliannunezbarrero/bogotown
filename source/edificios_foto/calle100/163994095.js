export const medidas = { ancho: 37.9, fondo: 29.4, alto: 28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xa39c94, PIEDRA2 = 0x968f88, JUNTA = 0x6b6661, LOSA = 0xb0aaa2, SOFITO = 0x6f6861;
  const METAL = 0xaebbbd, OSCURO = 0x2a2624, ANTEP = 0x3f5f64, ALUM = 0xc4cbce;
  const VID = { D: 0x263840, M: 0x56706f, L: 0x9db8b5 };

  // Horizontal or vertical bar standing out of a wall plane by d
  function barra(cara, a0, a1, y0, y1, p, d, mat, color){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, color);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, color);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, color);
    else caja(p, p + d, y0, y1, a0, a1, mat, color);
  }
  function fuera(cara, p, d){ return (cara === 'frente' || cara === 'izq') ? p - d : p + d; }
  // Curtain wall: glass cells, vertical mullions and transoms
  function cortina(cara, a0, a1, p, ys, n, colores){
    const w = (a1 - a0) / n;
    const q = fuera(cara, p, 0.03);
    for (let j = 0; j < ys.length - 1; j++)
      for (let i = 0; i < n; i++)
        pano(cara, a0 + i * w, a0 + (i + 1) * w, ys[j], ys[j + 1], q, 'vidrio', colores[(i * 2 + j * 3) % colores.length]);
    for (let i = 0; i <= n; i++) {
      const c = Math.min(a1 - 0.04, Math.max(a0 + 0.04, a0 + i * w));
      barra(cara, c - 0.04, c + 0.04, ys[0], ys[ys.length - 1], p, 0.11, 'metal', 0x8fb0b5);
    }
    for (const y of ys) barra(cara, a0, a1, y - 0.04, y + 0.04, p, 0.16, 'metal', METAL);
  }
  function juntasH(cara, a0, a1, y0, y1, p, paso){
    const q = fuera(cara, p, 0.012);
    for (let y = y0 + paso; y < y1 - 0.1; y += paso)
      pano(cara, a0, a1, y - 0.018, y + 0.018, q, 'liso', JUNTA);
  }

  // ---------- Main volumes ----------
  caja(16.6, 37.2, 0, 25.4, 2.0, 28.3, 'concreto', PIEDRA);
  caja(16.6, 37.6, 0, 3.7, 1.4, 3.4, 'liso', 0x4a4a4a);
  caja(1.6, 16.6, 0, 14.9, 3.2, 21.3, 'liso', 0x34464a);
  caja(6.0, 16.6, 0, 14.9, 21.3, 26.5, 'concreto', PIEDRA);
  caja(0.15, 1.6, 0, 14.9, 8.6, 21.3, 'concreto', PIEDRA);
  caja(1.6, 16.6, 15.9, 23.2, 5.5, 21.3, 'liso', 0x3d5256);
  caja(6.0, 16.6, 15.9, 23.2, 21.3, 26.5, 'concreto', PIEDRA);

  // ---------- Stone portal of the right block ----------
  caja(16.6, 18.2, 6.2, 24.7, 1.0, 2.0, 'concreto', PIEDRA);
  caja(36.3, 37.9, 6.2, 24.7, 1.0, 3.4, 'concreto', PIEDRA);
  caja(16.6, 37.9, 3.7, 6.2, 1.0, 3.4, 'concreto', PIEDRA);
  caja(16.6, 37.9, 24.7, 26.2, 1.0, 3.4, 'concreto', PIEDRA);
  // parapets
  caja(37.2, 37.9, 24.7, 26.2, 3.4, 28.3, 'concreto', PIEDRA);
  caja(16.6, 16.95, 25.4, 26.2, 3.4, 28.3, 'concreto', PIEDRA);
  caja(16.95, 37.2, 25.4, 26.2, 27.95, 28.3, 'concreto', PIEDRA);

  // stone joints
  juntasH('frente', 16.6, 18.2, 6.2, 24.7, 1.0, 0.62);
  juntasH('frente', 36.3, 37.9, 6.2, 24.7, 1.0, 0.62);
  juntasH('der', 1.0, 1.95, 6.2, 24.7, 18.2, 0.62);
  juntasH('izq', 1.0, 1.95, 6.2, 24.7, 36.3, 0.62);
  juntasH('der', 1.0, 3.4, 3.7, 26.2, 37.9, 0.62);
  juntasH('izq', 1.0, 3.2, 3.7, 14.9, 16.6, 0.62);
  juntasH('izq', 1.0, 5.5, 15.9, 26.2, 16.6, 0.62);
  juntasH('frente', 16.6, 37.9, 3.7, 6.2, 1.0, 0.83);
  juntasH('frente', 16.6, 37.9, 24.7, 26.2, 1.0, 0.5);
  for (let i = 1; i < 15; i++) {
    const x = 16.6 + i * 1.42;
    pano('frente', x - 0.015, x + 0.015, 3.7, 6.2, 0.988, 'liso', JUNTA);
    pano('frente', x - 0.015, x + 0.015, 24.7, 26.2, 0.988, 'liso', JUNTA);
  }

  // ---------- Recessed glazing of the right block: six storeys, 13 bays ----------
  const pisos = [[6.2, 8.1], [8.75, 11.55], [12.2, 15.0], [15.65, 18.45], [19.1, 21.9], [22.55, 24.7]];
  const patron = [
    'DDDLLMMLMLLDL',
    'DMDLLLLLLLLDD',
    'DDLDDDLDLLLDD',
    'DDMDDDMDDLLDD',
    'DDDDMLMDDDDDM',
    'DDLLLLLMLDDDL'
  ];
  const gx0 = 18.2, gx1 = 36.3, nb = 13, bw = (gx1 - gx0) / nb, gz = 2.0;
  pisos.forEach(([y0, y1], k) => {
    const h = y1 - y0;
    const f = k === 0 ? [0, 0.32, 0.66, 1] : [0, 0.4, 0.64, 0.84, 1];
    for (let i = 0; i < nb; i++) {
      const t = patron[k][i];
      for (let r = 0; r < f.length - 1; r++) {
        let c = VID[t];
        if (t === 'D' && r === f.length - 2) c = VID.M;
        if (t === 'L' && (i + r + k) % 4 === 0) c = 0x88a5a3;
        pano('frente', gx0 + i * bw, gx0 + (i + 1) * bw, y0 + f[r] * h, y0 + f[r + 1] * h, gz - 0.03, 'vidrio', c);
      }
    }
    for (const q of f)
      barra('frente', gx0, gx1, Math.min(y1 - 0.06, y0 + q * h), Math.min(y1, y0 + q * h + 0.06), gz, 0.24, 'metal', METAL);
    if (k < 5) {
      const s1 = pisos[k + 1][0];
      for (let i = 0; i < nb; i++)
        pano('frente', gx0 + i * bw, gx0 + (i + 1) * bw, y1, s1, gz - 0.03, 'vidrio', i % 3 === 1 ? 0x456a6d : ANTEP);
    }
  });
  for (let i = 1; i < nb; i++)
    barra('frente', gx0 + i * bw - 0.025, gx0 + i * bw + 0.025, 6.2, 24.7, gz, 0.08, 'metal', 0x6d8486);
  // top-hung opening windows
  [[1, 1], [3, 1], [6, 1], [1, 0], [5, 0], [8, 0], [11, 0], [3, 2], [9, 5], [6, 4], [9, 4]].forEach(([i, k]) => {
    const [y0, y1] = pisos[k], h = y1 - y0;
    const a = k === 0 ? 0.32 : 0.4, b = k === 0 ? 0.66 : 0.64;
    ventana('frente', gx0 + i * bw + 0.04, gx0 + (i + 1) * bw - 0.04, y0 + a * h + 0.07, y0 + b * h - 0.01, gz - 0.06,
      { vidrio: 0x5d7779, marco: 0x4b5a5c, grosor: 0.05, saliente: 0.12 });
  });

  // ---------- Right block ground floor: pharmacy and louvres ----------
  caja(16.6, 17.0, 0, 3.7, 1.15, 1.4, 'concreto', PIEDRA2);
  pano('frente', 18.15, 19.7, 0.15, 3.5, 1.37, 'vidrio', 0x1d2224);
  ventana('frente', 18.2, 19.65, 2.7, 3.5, 1.36, { vidrio: 0x2a3335, marco: 0x777777 });
  ventana('frente', 17.05, 18.15, 0.15, 3.55, 1.38, { vidrio: 0xa9b9b8, marco: 0xd9dbd8, grosor: 0.12, saliente: 0.14, nx: 2, ny: 3 });
  ventana('frente', 19.7, 20.9, 0.15, 3.55, 1.38, { vidrio: 0xa9b9b8, marco: 0xd9dbd8, grosor: 0.12, saliente: 0.14, nx: 2, ny: 3 });
  aviso('frente', 18.25, 18.7, 0.9, 2.6, 1.33, '10%', { fondo: 0x4b3f7a, tinta: 0xffffff });
  aviso('frente', 17.6, 20.0, 3.95, 4.4, 0.97, 'droguería Colsubsidio', { fondo: PIEDRA, tinta: 0x4f4a45 });
  pano('frente', 21.0, 37.6, 0.5, 3.7, 1.385, 'liso', 0x25272a);
  for (let y = 0.6; y < 3.6; y += 0.235)
    caja(21.0, 37.6, y, y + 0.11, 1.17, 1.4, 'metal', ALUM);
  for (let x = 21.0; x < 37.6; x += 2.75)
    caja(x, x + 0.07, 0.5, 3.7, 1.24, 1.4, 'metal', 0x7f8587);
  caja(20.95, 37.6, 0, 0.5, 1.12, 1.4, 'concreto', 0x9b8d78);

  // ---------- Glass atrium on the left ----------
  const ya = [0.15, 3.3, 5.8, 8.2, 10.6, 12.9, 14.45, 14.9];
  cortina('frente', 1.6, 16.6, 3.2, ya, 9, [0x35525e, 0x2c4650, 0x3b5a66, 0x2f4a50, 0x294047]);
  cortina('izq', 3.2, 8.6, 1.6, ya, 3, [0x35525e, 0x2c4650, 0x3b5a66]);
  caja(1.5, 1.75, 0, 14.9, 3.0, 3.25, 'metal', 0x39403f);
  // frosted strip and side door
  pano('frente', 1.75, 4.6, 0.75, 1.35, 3.08, 'vidrio', 0x7c9a9d);
  pano('frente', 10.2, 14.8, 0.75, 1.35, 3.08, 'vidrio', 0x7c9a9d);
  ventana('frente', 15.0, 16.4, 0.15, 3.2, 3.08, { vidrio: 0x22302f, marco: 0x4c5657, nx: 2 });

  // dark entrance portal
  caja(4.7, 5.0, 0, 5.8, 2.62, 3.2, 'metal', OSCURO);
  caja(9.8, 10.1, 0, 5.8, 2.62, 3.2, 'metal', OSCURO);
  caja(5.0, 9.8, 5.45, 5.8, 2.62, 3.2, 'metal', OSCURO);
  caja(5.0, 9.8, 3.25, 3.95, 2.8, 3.2, 'metal', 0xa9b4b8);
  ventana('frente', 5.1, 9.7, 3.4, 3.8, 2.8, { vidrio: 0x42565b, marco: 0xc3cccf, nx: 3 });
  aviso('frente', 5.0, 9.8, 3.95, 5.45, 2.95, 'Salud | sura', { fondo: 0x3b4d49, tinta: 0xdfe6e6 });
  ventana('frente', 5.05, 6.3, 0.15, 3.2, 3.05, { vidrio: 0x3c5358, marco: METAL });
  ventana('frente', 8.6, 9.75, 0.15, 3.2, 3.05, { vidrio: 0x3c5358, marco: METAL });
  // revolving door: faceted half drum
  const cx = 7.45, cz = 3.05, R = 1.1, nd = 6;
  for (let i = 0; i < nd; i++) {
    const t0 = Math.PI * i / nd, t1 = Math.PI * (i + 1) / nd;
    const xa = cx - R * Math.cos(t0), za = cz - 0.95 * Math.sin(t0);
    const xb = cx - R * Math.cos(t1), zb = cz - 0.95 * Math.sin(t1);
    cuad([xa, 0, za], [xb, 0, zb], [xb, 2.9, zb], [xa, 2.9, za], 'vidrio', i === 2 || i === 3 ? 0x1f2a2d : 0x58757a);
    cuad([xa, 2.85, za], [xb, 2.85, zb], [xb, 3.25, zb], [xa, 3.25, za], 'metal', 0xb9c2c5);
    cuad([xa, 3.25, za], [xb, 3.25, zb], [cx, 3.25, cz], [cx, 3.25, cz + 0.05], 'metal', 0x9aa3a6);
    caja(xa - 0.035, xa + 0.035, 0, 2.9, za - 0.03, za + 0.04, 'metal', ALUM);
  }

  // ---------- Long cantilevered balcony slab ----------
  caja(0.2, 16.6, 14.9, 15.9, -1.4, 21.3, 'concreto', LOSA);
  caja(6.0, 16.6, 14.9, 15.9, 21.3, 26.5, 'concreto', LOSA);
  caja(16.6, 31.0, 14.9, 15.9, -1.4, 1.95, 'concreto', LOSA);
  // darker soffit
  caja(0.3, 30.9, 14.86, 14.9, -1.3, 0.98, 'liso', SOFITO);
  caja(0.3, 16.58, 14.86, 14.9, 0.98, 3.0, 'liso', SOFITO);
  baranda('frente', 0.25, 30.95, 15.9, -1.32, { alto: 0.95, vidrio: 0x9fc0c2, color: METAL });
  baranda('der', -1.32, 0.95, 15.9, 30.92, { alto: 0.95, vidrio: 0x9fc0c2, color: METAL });
  baranda('izq', -1.32, 8.5, 15.9, 0.28, { alto: 0.95, vidrio: 0x9fc0c2, color: METAL });
  // planters with shrubs
  for (let i = 0; i < 16; i++) {
    const x = 1.2 + i * 1.86;
    caja(x, x + 1.15, 15.9, 16.2, -1.05, -0.5, 'liso', 0x5d574f);
    caja(x + 0.03, x + 1.12, 16.2, 16.55, -1.12, -0.42, 'liso', i % 2 ? 0x4c6236 : 0x40562f);
    caja(x + 0.2, x + 0.92, 16.55, 16.75, -1.0, -0.55, 'liso', 0x597041);
  }

  // ---------- Set-back upper glass volume (left) ----------
  const yu = [15.9, 17.2, 18.45, 19.1, 20.5, 21.9, 22.9];
  const tonos = [0x5b7a80, 0x486870, 0x66868a, 0x50717a];
  cortina('frente', 1.6, 16.6, 5.5, yu, 9, tonos);
  cortina('izq', 5.5, 21.3, 1.6, yu, 9, tonos);
  caja(1.45, 16.6, 22.9, 23.4, 5.3, 5.6, 'metal', 0x9aa5a7);
  caja(1.45, 1.75, 22.9, 23.4, 5.6, 21.3, 'metal', 0x9aa5a7);
  caja(1.6, 6.0, 23.2, 23.4, 21.0, 21.3, 'metal', 0x9aa5a7);
  caja(6.0, 16.6, 23.2, 23.4, 26.2, 26.5, 'metal', 0x9aa5a7);

  // ---------- Left side stone wall ----------
  juntasH('izq', 8.6, 21.3, 0, 14.9, 0.15, 0.62);
  for (const y of [4.6, 8.05, 11.5])
    rejilla(10.0, 20.0, y, y + 1.7, 4, 1, (a0, a1, b0, b1) =>
      ventana('izq', a0, a1, b0, b1, 0.14, { vidrio: 0x33494f, marco: 0x59666a, saliente: 0.05, nx: 2 }), { margenX: 0.2, margenY: 0 });

  // ---------- Right side: louvred wall with two projecting window boxes ----------
  caja(37.2, 37.7, 0, 3.7, 3.4, 28.3, 'concreto', 0x8f8a80);
  caja(37.2, 37.7, 3.7, 6.2, 3.4, 28.3, 'concreto', 0x8f8a80);
  pano('der', 3.4, 27.3, 6.2, 24.7, 37.22, 'liso', 0x2b2d2f);
  for (let y = 6.35; y < 24.6; y += 0.34)
    caja(37.2, 37.42, y, y + 0.14, 3.4, 27.3, 'metal', 0xa5a5a1);
  caja(37.2, 37.9, 6.2, 24.7, 27.3, 28.3, 'concreto', PIEDRA);
  for (const y of [15.5, 19.0]) {
    caja(37.2, 37.75, y, y + 2.9, 5.6, 15.6, 'concreto', LOSA);
    ventana('der', 5.95, 15.25, y + 0.4, y + 2.5, 37.76, { vidrio: 0x6f8a90, marco: 0x5f6a6c, nx: 5, saliente: 0.05 });
  }

  // ---------- Back ----------
  for (let k = 0; k < 7; k++) {
    const y = k === 0 ? 1.2 : 5.3 + (k - 1) * 3.45;
    rejilla(18.0, 36.0, y, y + 1.75, 7, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 28.31, { vidrio: 0x3c5359, marco: 0x6b7678, nx: 2 }), { margenX: 0.25, margenY: 0 });
  }
  for (const y of [1.2, 5.0, 8.5, 12.0, 16.8, 20.3])
    rejilla(6.6, 16.0, y, y + 1.75, 4, 1, (a0, a1, b0, b1) =>
      ventana('fondo', a0, a1, b0, b1, 26.51, { vidrio: 0x3c5359, marco: 0x6b7678, nx: 2 }), { margenX: 0.25, margenY: 0 });
  juntasH('fondo', 16.6, 37.2, 0, 25.4, 28.3, 3.45);

  // ---------- Roof ----------
  techo(16.95, 37.2, 3.4, 27.95, 25.43, 'concreto', 0x85827c);
  techo(1.75, 16.6, 5.6, 21.0, 23.23, 'concreto', 0x85827c);
  techo(6.0, 16.6, 21.0, 26.2, 23.23, 'concreto', 0x85827c);
  caja(27.5, 35.5, 25.4, 27.4, 14.0, 23.0, 'concreto', 0x9a958c);
  baranda('frente', 27.6, 35.4, 27.4, 14.1, { alto: 0.55, color: 0x777c7e, cada: 1.2 });
  baranda('der', 14.1, 22.9, 27.4, 35.4, { alto: 0.55, color: 0x777c7e, cada: 1.2 });
  caja(19.5, 22.5, 25.4, 26.9, 12.0, 15.0, 'metal', 0xa3a8a8);
  caja(19.5, 22.5, 25.4, 26.7, 17.0, 20.0, 'metal', 0x979d9d);
  caja(8.0, 11.0, 23.2, 24.5, 14.0, 17.0, 'metal', 0xa3a8a8);

  // ---------- Rooftop sign and emblem ----------
  aviso('frente', 22.3, 30.4, 24.88, 26.02, 0.96, 'Salud | sura', { fondo: PIEDRA, tinta: 0x4d5863 });
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const xe = 31.9 - 0.45 * Math.abs(t - 0.35) - 0.35 * t;
    const ye = 26.0 - t * 1.0;
    cuad([30.65 + 0.1 * t, 25.88 - t * 0.85, 0.93], [xe, ye - 0.04, 0.93], [xe - 0.06, ye - 0.15, 0.93], [30.68 + 0.1 * t, 25.83 - t * 0.85, 0.93], 'metal', 0x4d5863);
  }
}
