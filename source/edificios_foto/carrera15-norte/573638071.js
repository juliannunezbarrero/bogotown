export const medidas = { ancho: 17.1, fondo: 26.4, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e3e5, W2 = 0xd2d2d3, NEG = 0x1d1c1d, MARCO = 0x2a2523;
  const VID = 0x5f564d, OSC = 0x25282b, PIEDRA = 0xb39d80, GRIS = 0x8d8c88;
  const LECHE = 0xc6c5ba;
  const H = 14.05, B = 4.9;

  // ---------- MASSING ----------
  caja(0.1, 17.0, B, H, 0, 12.3, 'liso', W);
  caja(0.1, 4.0, 0, B, 1.6, 12.3, 'liso', W);
  caja(4.0, 6.2, 0, B, 3.0, 12.3, 'liso', W);
  caja(6.2, 17.0, 0, B, 1.6, 12.3, 'liso', W);
  caja(2.7, 14.7, 0, H, 12.3, 17.3, 'liso', W2);
  caja(0.1, 17.0, 0, H, 17.3, 26.2, 'liso', W2);

  // ---------- UPPER FLOORS, MAIN FACADE ----------
  const mull = (x, y0, y1) => caja(x - 0.03, x + 0.03, y0, y1, -0.05, 0.01, 'metal', MARCO);
  const op = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05 };
  for (let i = 0; i < 3; i++) {
    const s = 5.7 + i * 2.7;
    const c0 = s + 0.33, c1 = s + 1.76, g1 = s + 1.85;
    ventana('frente', 0.83, 3.23, c0, c1, 0, op);
    mull(2.75, c0, c1);
    ventana('frente', 4.76, 8.0, s, g1, 0, op);
    mull(5.1, s, g1);
    mull(7.65, s, g1);
    ventana('frente', 8.35, 11.72, s, g1, 0, op);
    mull(8.78, s, g1);
    if (i < 2) mull(11.35, s, g1);
    ventana('frente', 13.3, 16.0, c0, c1 + 0.04, 0, op);
    mull(13.7, c0, c1);
    // sills
    caja(0.8, 3.26, c0 - 0.05, c0, -0.07, 0, 'liso', W2);
    caja(4.73, 8.03, s - 0.05, s, -0.07, 0, 'liso', W2);
    caja(8.32, 11.75, s - 0.05, s, -0.07, 0, 'liso', W2);
    caja(13.27, 16.03, c0 - 0.05, c0, -0.07, 0, 'liso', W2);
  }
  // building name
  aviso('frente', 3.8, 5.95, 5.17, 5.52, -0.02, 'EDIFICIO ALPA 2', { fondo: W, tinta: 0x222222 });
  aviso('frente', 4.4, 5.2, 4.96, 5.15, -0.02, '119 - 66', { fondo: W, tinta: 0x222222 });

  // ---------- GROUND LEVELS ----------
  // piers
  const pil = [[0.1, 0.45], [3.5, 4.0], [6.2, 6.45], [8.1, 8.6], [12.6, 13.1], [16.4, 17.0]];
  for (const [a, b] of pil) caja(a, b, 0, B, 0, 1.6, 'liso', W);

  // left shop: display window over the garage
  caja(0.45, 3.5, 2.2, B, 0, 1.6, 'liso', W);
  ventana('frente', 0.5, 3.45, 2.72, 4.5, 0, { vidrio: 0x4a4644, marco: NEG, saliente: 0.05, nx: 3 });
  caja(0.1, 3.6, 4.5, 4.95, -0.12, 0, 'liso', NEG);
  aviso('frente', 0.12, 3.58, 4.53, 4.93, -0.13, 'Rodrigo Zaac  Casa Magaly', { fondo: 0x141416, tinta: 0xf2f2f2 });
  aviso('frente', 0.5, 3.45, 2.56, 2.71, -0.03, 'Novias & Smoking      Alta Costura', { fondo: 0x18181a, tinta: 0xdddddd });
  // garage gate
  pano('frente', 0.45, 3.5, 0, 2.2, 0.45, 'metal', 0x202123);
  for (let x = 0.55; x < 3.5; x += 0.2) caja(x, x + 0.04, 0, 2.2, 0.38, 0.45, 'metal', 0x3a3b3d);
  caja(0.45, 3.5, 1.05, 1.12, 0.36, 0.45, 'metal', 0x3a3b3d);

  // entrance stair
  const N = 12, y2 = 2.28, zs = -1.45, paso = 0.23;
  for (let k = 0; k < N; k++) {
    const z = zs + k * paso;
    const zf = k === N - 1 ? 3.0 : z + paso;
    const fuera = z < -0.001;
    if (fuera) caja(3.3, 6.2, 0, (k + 1) * y2 / N, z, Math.min(zf, 0), 'concreto', PIEDRA);
    if (zf > 0) caja(4.0, 6.2, 0, (k + 1) * y2 / N, Math.max(z, 0), zf, 'concreto', PIEDRA);
    // nosing line
    const yn = (k + 1) * y2 / N;
    pano('frente', fuera ? 3.3 : 4.0, 6.2, yn - 0.035, yn, z - 0.005, 'liso', 0x8d7a62);
  }
  // sloping cheek walls and black handrails
  for (const x of [3.16, 6.2]) {
    const a = x, b = x + 0.14, ya = 0.3, yb = 1.5;
    cuad([a, 0, -1.48], [a, ya, -1.48], [a, yb, 0], [a, 0, 0], 'concreto', 0xc4b59d);
    cuad([b, 0, -1.48], [b, ya, -1.48], [b, yb, 0], [b, 0, 0], 'concreto', 0xc4b59d);
    cuad([a, 0, -1.48], [b, 0, -1.48], [b, ya, -1.48], [a, ya, -1.48], 'concreto', 0xc4b59d);
    cuad([a, ya, -1.48], [b, ya, -1.48], [b, yb, 0], [a, yb, 0], 'concreto', 0xd0c2ab);
    const c = x + 0.05, d = x + 0.1;
    for (let k = 0; k < 4; k++) {
      const t = 0.03 + k * 0.31, z = -1.48 + t * 1.48, y = ya + t * (yb - ya);
      caja(c, d, y - 0.05, y + 0.88, z, z + 0.04, 'metal', NEG);
    }
    for (const h of [0.45, 0.85]) {
      cuad([c, ya + h, -1.46], [d, ya + h, -1.46], [d, yb + h, 0], [c, yb + h, 0], 'metal', NEG);
      cuad([c, ya + h - 0.05, -1.46], [c, ya + h, -1.46], [c, yb + h, 0], [c, yb + h - 0.05, 0], 'metal', NEG);
      cuad([d, ya + h - 0.05, -1.46], [d, ya + h, -1.46], [d, yb + h, 0], [d, yb + h - 0.05, 0], 'metal', NEG);
    }
  }
  // recessed lobby
  ventana('frente', 4.02, 6.18, y2, 4.85, 3.0, { vidrio: OSC, marco: NEG, nx: 3 });

  // intermediate slab, right of the stair
  caja(6.45, 8.1, 1.9, 2.4, 0, 1.6, 'liso', W);
  caja(8.6, 12.6, 1.9, 2.4, 0, 1.6, 'liso', W);
  caja(13.1, 16.4, 1.9, 2.4, 0, 1.6, 'liso', W);

  // Exito bay
  ventana('frente', 6.45, 8.1, 2.4, 4.88, 0.9, { vidrio: 0x4b5054, marco: NEG });
  caja(6.45, 8.1, 4.8, B, 0.85, 1.6, 'liso', W);
  baranda('frente', 6.45, 8.1, 2.4, 0.08, { alto: 0.9, color: NEG, cada: 0.5 });
  caja(6.4, 8.45, 1.9, 2.4, -0.08, 0, 'liso', 0xc99b3c);
  aviso('frente', 6.42, 8.43, 1.92, 2.38, -0.09, 'PELUQUERIA Exito', { fondo: 0xd3a748, tinta: 0x2c2013 });
  ventana('frente', 6.45, 8.1, 0, 1.9, 0.7, { vidrio: OSC, marco: NEG, nx: 2 });
  // side returns of the recessed glazing
  caja(6.45, 8.1, 0, 1.9, 0.72, 1.6, 'liso', NEG);
  caja(6.45, 8.1, 2.4, 4.8, 0.92, 1.6, 'liso', NEG);

  // Figaro bay
  caja(8.6, 12.6, 2.4, B, 0.62, 1.6, 'liso', NEG);
  ventana('frente', 8.6, 12.6, 2.4, 4.88, 0.6, { vidrio: 0x484d50, marco: NEG, nx: 3 });
  caja(8.6, 12.6, 3.28, 3.33, 0.5, 0.6, 'metal', NEG);
  aviso('frente', 9.95, 10.75, 3.95, 4.4, 0.52, 'SE ARRIENDA', { fondo: 0xcfc6b4, tinta: 0xb23a30 });
  caja(8.6, 12.85, 1.85, 2.42, -0.1, 0, 'liso', 0x141415);
  aviso('frente', 9.9, 12.4, 1.95, 2.4, -0.11, 'FIGARO', { fondo: 0x141415, tinta: 0xffffff });
  aviso('frente', 10.3, 12.0, 1.86, 1.96, -0.115, 'BARBERSHOP', { fondo: 0x141415, tinta: 0xe0e0e0 });
  // round logo
  {
    const cx = 9.4, cy = 2.13, r = 0.24, z = -0.115, n = 12;
    for (let k = 0; k < n; k += 2) {
      const p = (q) => [cx + r * Math.cos(q * 2 * Math.PI / n), cy + r * Math.sin(q * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', 0xe8e8e8);
    }
    aviso('frente', cx - 0.11, cx + 0.11, cy - 0.15, cy + 0.15, -0.125, 'F', { fondo: 0xe8e8e8, tinta: 0x141415 });
  }
  caja(8.6, 12.6, 0, 1.9, 0.42, 1.6, 'liso', NEG);
  ventana('frente', 8.6, 12.6, 0, 1.88, 0.4, { vidrio: 0x1b1c1f, marco: 0x111112, nx: 4 });
  // barber pole on the pier
  caja(12.78, 12.92, 0.75, 1.5, -0.14, 0, 'liso', 0xe9e9ea);
  for (let k = 0; k < 3; k++) caja(12.775, 12.925, 0.85 + k * 0.2, 0.92 + k * 0.2, -0.145, 0, 'liso', k % 2 ? 0x2c4f94 : 0xb8303a);
  caja(12.75, 12.95, 1.5, 1.57, -0.16, 0, 'metal', GRIS);

  // Tu Deseo / Senthia bay
  caja(13.1, 16.4, 2.4, B, 0.12, 1.6, 'liso', NEG);
  ventana('frente', 13.1, 16.4, 2.45, 4.5, 0.1, { vidrio: 0x625457, marco: NEG, nx: 3 });
  aviso('frente', 13.2, 13.6, 2.6, 3.7, 0.02, 'XXX', { fondo: 0xc22c6b, tinta: 0xffffff });
  aviso('frente', 14.5, 15.3, 2.75, 3.3, 0.02, 'SEX SHOP', { fondo: 0xc4283a, tinta: 0xffffff });
  caja(13.1, 16.4, 4.48, 4.9, -0.06, 0.12, 'liso', 0x7d1c2b);
  aviso('frente', 13.12, 16.38, 4.49, 4.89, -0.07, 'TU DESEO', { fondo: 0x7d1c2b, tinta: 0xf5eef0 });
  caja(13.1, 16.42, 1.88, 2.38, -0.1, 0, 'liso', 0x1c8453);
  aviso('frente', 13.12, 16.4, 1.89, 2.37, -0.11, 'senthia', { fondo: 0x1c8453, tinta: 0xffffff });
  caja(13.1, 16.4, 0, 1.9, 0.32, 1.6, 'liso', NEG);
  ventana('frente', 13.1, 16.4, 0, 1.88, 0.3, { vidrio: 0x2b2e30, marco: 0x55575a, nx: 3 });
  // white diagonal security lattice
  {
    const a0 = 13.15, a1 = 16.35, b0 = 0.05, b1 = 1.85, h = b1 - b0, z = 0.2, g = 0.03;
    const corr = h * 0.65;
    for (let k = -4; k < 11; k++) {
      const s = a0 + k * 0.3;
      const t0 = Math.max(0, (a0 - s) / corr), t1 = Math.min(1, (a1 - g - s) / corr);
      if (t1 - t0 < 0.05) continue;
      const xa = s + corr * t0, xb = s + corr * t1, ya = b0 + h * t0, yb = b0 + h * t1;
      cuad([xa, ya, z], [xa + g, ya, z], [xb + g, yb, z], [xb, yb, z], 'liso', 0xd9d9d6);
      const m = a0 + a1;
      cuad([m - xa, ya, z], [m - xa - g, ya, z], [m - xb - g, yb, z], [m - xb, yb, z], 'liso', 0xd9d9d6);
    }
    caja(a0 - 0.05, a1 + 0.05, b0 - 0.05, b0, 0.17, 0.32, 'metal', 0xcfcfcc);
    caja(a0 - 0.05, a1 + 0.05, b1, b1 + 0.05, 0.17, 0.32, 'metal', 0xcfcfcc);
    aviso('frente', 14.3, 16.3, 0.42, 0.62, 0.16, 'SENTHIA  SENTHIA', { fondo: 0xe2e2df, tinta: 0x333333 });
  }

  // ---------- TOP: PARAPET AND GLAZED TERRACE ----------
  caja(0.1, 17.0, H, H + 0.08, -0.05, 0.2, 'liso', 0xbfc0c1);
  const T0 = H + 0.08, T1 = 15.35, ZP = 3.2, YP = 16.2;
  pano('frente', 0.15, 16.95, T0, T1, 0.12, 'vidrio', LECHE);
  caja(0.12, 16.98, T1 - 0.06, T1 + 0.02, 0.04, 0.14, 'metal', MARCO);
  caja(0.12, 16.98, T0, T0 + 0.06, 0.04, 0.14, 'metal', MARCO);
  const NP = 16, dx = 16.76 / NP;
  for (let k = 0; k <= NP; k++) {
    const x = 0.14 + k * dx, w = k % 4 === 0 ? 0.1 : 0.05;
    const xa = Math.min(x, 16.96 - w);
    caja(xa, xa + w, T0, T1, 0.04, 0.14, 'metal', MARCO);
    // rafters of the sloping glass roof
    inclinado(xa, xa + w, T1 + 0.03, 0.1, YP + 0.03, ZP, 'metal', MARCO);
    // rafters seen through the panes
    if (k < NP && k % 2 === 1) {
      cuad([x + 0.1, T0 + 0.05, 0.08], [x + 0.14, T0 + 0.05, 0.08], [x + dx * 0.75, T1 - 0.05, 0.08], [x + dx * 0.75 - 0.04, T1 - 0.05, 0.08], 'metal', 0x4a4643);
    }
  }
  inclinado(0.15, 16.95, T1, 0.12, YP, ZP, 'vidrio', LECHE);
  for (const x of [0.15, 16.95])
    cuad([x, H, 0.12], [x, T1, 0.12], [x, YP, ZP], [x, H, ZP], 'vidrio', LECHE);

  // set-back rooftop volume
  caja(0.15, 16.95, H, 16.3, ZP, 11.0, 'liso', W2);
  techo(0.15, 16.95, ZP, 11.0, 16.32, 'concreto', 0x8f8c86);
  for (const a of [1.2, 5.2, 9.2, 13.2])
    ventana('fondo', a, a + 2.4, 14.5, 15.9, 11.0, { vidrio: VID, marco: MARCO, nx: 2 });
  // chimneys / party fins
  for (const x of [4.3, 11.95]) {
    caja(x, x + 0.35, H, 16.8, 1.3, 2.5, 'liso', W);
    caja(x - 0.05, x + 0.4, 16.8, 16.9, 1.25, 2.55, 'metal', 0x77797b);
  }

  // rear roofs and parapets
  techo(0.1, 17.0, 11.0, 12.3, H + 0.02, 'concreto', GRIS);
  techo(2.7, 14.7, 12.3, 17.3, H + 0.02, 'concreto', GRIS);
  techo(0.1, 17.0, 17.3, 26.2, H + 0.02, 'concreto', GRIS);
  caja(0.1, 17.0, H, H + 0.6, 26.0, 26.2, 'liso', W2);
  caja(0.1, 0.3, H, H + 0.6, 17.3, 26.0, 'liso', W2);
  caja(16.8, 17.0, H, H + 0.6, 17.3, 26.0, 'liso', W2);
  caja(7.0, 10.0, H, 16.2, 13.2, 16.6, 'liso', W2);
  techo(7.0, 10.0, 13.2, 16.6, 16.22, 'concreto', GRIS);

  // ---------- REAR FACADE AND LIGHT WELLS ----------
  for (let i = 0; i < 3; i++) {
    const s = 5.8 + i * 2.7;
    for (const [a, b] of [[0.9, 3.3], [4.8, 8.0], [8.4, 11.7], [13.3, 16.0]])
      ventana('fondo', a, b, s, s + 1.6, 26.2, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 0.6, 2.2, s, s + 1.4, 12.3, { vidrio: VID, marco: MARCO });
    ventana('fondo', 15.1, 16.6, s, s + 1.4, 12.3, { vidrio: VID, marco: MARCO });
    ventana('frente', 0.6, 2.2, s, s + 1.4, 17.3, { vidrio: VID, marco: MARCO });
    ventana('frente', 15.1, 16.6, s, s + 1.4, 17.3, { vidrio: VID, marco: MARCO });
    ventana('izq', 13.6, 16.0, s, s + 1.4, 2.7, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 13.6, 16.0, s, s + 1.4, 14.7, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  for (const [a, b] of [[0.9, 3.3], [4.8, 8.0], [8.4, 11.7], [13.3, 16.0]])
    ventana('fondo', a, b, 2.7, 4.2, 26.2, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 7.8, 9.0, 0, 2.2, 26.2, { vidrio: OSC, marco: MARCO });

  // downpipe and cable run at the right joint
  caja(16.86, 16.92, B, H, -0.05, 0, 'metal', 0xb9babc);
}
