export const medidas = { ancho: 18.0, fondo: 23.2, alto: 4.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, REJA = 0xdcdde0, LAMINA = 0xcfd0d3, SOMBRA = 0xb4b6bb;
  const MORADO = 0x3d3189, LILA = 0x7560b5, TEJA = [0xb0765a, 0x9c634b, 0xbd8a6c, 0x8a5a48, 0xa87358];
  const GRISTEJA = 0x85837f, ZOCALO = 0x7d3325;
  const W = 2.1, WB = 2.35; // street wall: front and back planes
  const XS = 9.6;           // step between low wall and gate section
  const HL = 2.75, HH = 3.2;

  // ---------- LOW STREET WALL with two recessed rounded windows ----------
  const vy0 = 0.95, vy1 = 2.3;
  const vanos = [[5.3, 6.8], [7.5, 9.0]];
  caja(0.1, XS, 0, HL, 2.25, WB, 'concreto', BLANCO);
  caja(0.1, XS, 0, vy0, W, 2.25, 'concreto', BLANCO);
  caja(0.1, XS, vy1, HL, W, 2.25, 'concreto', BLANCO);
  caja(0.1, 5.3, vy0, vy1, W, 2.25, 'concreto', BLANCO);
  caja(6.8, 7.5, vy0, vy1, W, 2.25, 'concreto', BLANCO);
  caja(9.0, XS, vy0, vy1, W, 2.25, 'concreto', BLANCO);
  caja(0.1, 9.84, 0, 0.35, W - 0.03, W, 'ladrillo', ZOCALO);

  function esquina(xc, sx, yc, sy) {
    const r = 0.27, n = 5, z = W - 0.004;
    for (let i = 0; i < n; i++) {
      const t0 = i / n * Math.PI / 2, t1 = (i + 1) / n * Math.PI / 2;
      const xa = xc + sx * r * (1 - Math.cos(t0)), xb = xc + sx * r * (1 - Math.cos(t1));
      const ya = yc + sy * r * (1 - Math.sin(t0)), yb = yc + sy * r * (1 - Math.sin(t1));
      const ye = yc - sy * 0.01;
      cuad([xa, ya, z], [xb, yb, z], [xb, ye, z], [xa, ye, z], 'concreto', BLANCO);
    }
  }

  // ornamental scroll band
  function cenefa(x0, x1, y, z, paso) {
    caja(x0, x1, y - 0.055, y - 0.035, z, z + 0.03, 'metal', REJA);
    caja(x0, x1, y + 0.035, y + 0.055, z, z + 0.03, 'metal', REJA);
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const c = x0 + (i + 0.5) * d;
      cuad([c - 0.045, y, z - 0.004], [c, y - 0.075, z - 0.004], [c + 0.045, y, z - 0.004], [c, y + 0.075, z - 0.004], 'metal', SOMBRA);
    }
  }

  for (const [a, b] of vanos) {
    pano('frente', a, b, vy0, 1.95, 2.24, 'liso', LAMINA);
    ventana('frente', a + 0.03, b - 0.03, 1.93, vy1 - 0.02, 2.245, {vidrio: 0x59646c, marco: REJA, grosor: 0.04, saliente: 0.03, nx: 3});
    esquina(a, 1, vy0, 1);
    esquina(b, -1, vy0, 1);
    esquina(a, 1, vy1, -1);
    esquina(b, -1, vy1, -1);
    const n = 10;
    for (let i = 0; i < n; i++) {
      const c = a + 0.1 + (b - a - 0.2) * i / (n - 1);
      caja(c - 0.014, c + 0.014, vy0 + 0.07, vy1 - 0.07, 2.14, 2.168, 'metal', REJA);
    }
    cenefa(a, b, vy0 + 0.27, 2.125, 0.15);
    cenefa(a, b, vy1 - 0.36, 2.125, 0.15);
  }
  // letter box on the window next to the entrance
  caja(8.68, 9.0, 1.3, 1.78, 2.11, 2.25, 'metal', LAMINA);
  caja(8.68, 9.0, 1.78, 1.8, 2.09, 2.25, 'metal', 0x7f8186);

  // ---------- GATE SECTION (taller) ----------
  const yp = 2.75;
  caja(XS, 18, yp, HH, W, WB, 'concreto', BLANCO);
  caja(XS, 9.85, 0, yp, W, WB, 'concreto', BLANCO);
  caja(10.95, 11.3, 0, yp, W, WB, 'concreto', BLANCO);
  caja(17.65, 18, 0, yp, W, WB, 'concreto', BLANCO);
  caja(15.1, 15.2, 0, yp, W + 0.03, WB, 'metal', REJA);

  function porton(a, b) {
    const ys = 2.2, z = 2.24;
    caja(a, b, 0, ys, z, 2.3, 'metal', LAMINA);
    pano('frente', a, b, ys, yp, 2.28, 'vidrio', 0xa9aecb);
    pano('fondo', a, b, ys, yp, 2.3, 'vidrio', 0xa9aecb);
    // frame
    caja(a, a + 0.06, 0, yp, 2.16, 2.3, 'metal', REJA);
    caja(b - 0.06, b, 0, yp, 2.16, 2.3, 'metal', REJA);
    caja(a, b, yp - 0.06, yp, 2.16, 2.3, 'metal', SOMBRA);
    caja(a, b, 0, 0.07, 2.18, 2.3, 'metal', SOMBRA);
    const n = Math.round((b - a) / 0.145);
    const d = (b - a - 0.12) / n;
    for (let i = 0; i < n; i++) {
      const c = a + 0.06 + (i + 0.5) * d;
      caja(c - 0.015, c + 0.015, 0.05, 2.5, 2.205, 2.242, 'metal', REJA);
      // spear head
      cuad([c - 0.036, 2.49, 2.2], [c, 2.46, 2.2], [c + 0.036, 2.49, 2.2], [c, 2.64, 2.2], 'metal', 0xf0f0f2);
      // sheet fold shadow
      pano('frente', c + d * 0.42, c + d * 0.55, 0.07, ys, z - 0.003, 'metal', SOMBRA);
    }
    cenefa(a + 0.06, b - 0.06, 2.2, 2.18, 0.145);
    cenefa(a + 0.06, b - 0.06, 0.45, 2.18, 0.145);
  }
  porton(9.85, 10.95);
  porton(11.3, 15.1);
  porton(15.2, 17.65);
  // lock boxes
  caja(10.77, 10.91, 1.15, 1.5, 2.13, 2.24, 'metal', REJA);
  caja(10.82, 10.86, 1.3, 1.34, 2.11, 2.13, 'metal', 0x55575c);
  caja(11.33, 11.47, 1.15, 1.5, 2.13, 2.24, 'metal', REJA);
  caja(11.38, 11.42, 1.3, 1.34, 2.11, 2.13, 'metal', 0x55575c);
  caja(9.76, 9.82, 1.55, 1.7, 2.07, W, 'metal', 0x44464a);

  // floodlight, number plate and small sign
  caja(10.12, 10.42, 2.9, 3.06, 1.98, W, 'metal', 0x2d2e31);
  pano('frente', 10.15, 10.39, 2.92, 3.04, 1.975, 'vidrio', 0xb9bcb8);
  caja(10.48, 10.76, 2.95, 3.07, 2.08, W, 'metal', 0x2f5d4c);
  aviso('frente', 10.48, 10.76, 2.95, 3.07, 2.074, '106 - 09', {fondo: 0x2f5d4c, tinta: 0xe8efe9});
  caja(11.0, 11.27, 2.88, 3.1, 2.08, W, 'liso', 0xb9cbe2);
  aviso('frente', 11.0, 11.27, 2.88, 3.1, 2.074, 'CLAM', {fondo: 0xb9cbe2, tinta: 0x2c2f55});

  // ---------- CLAY TILE COPINGS ----------
  function tejas(x0, x1, yw) {
    const zf = 1.93, zr = 2.33, zb = 2.48, h = 0.2;
    caja(x0, x1, yw - 0.05, yw, zf + 0.04, zb, 'concreto', 0xc9c6c2);
    cuad([x0, yw, zf + 0.02], [x1, yw, zf + 0.02], [x1, yw + h, zr], [x0, yw + h, zr], 'liso', 0x6d4436);
    cuad([x0, yw + h, zr], [x1, yw + h, zr], [x1, yw, zb], [x0, yw, zb], 'liso', 0x9c634b);
    for (const x of [x0, x1]) {
      cuad([x, yw, zf + 0.02], [x, yw, zb], [x, yw + h, zr + 0.02], [x, yw + h, zr], 'liso', 0x9c634b);
    }
    const n = Math.round((x1 - x0) / 0.2), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d + 0.012, b = x0 + (i + 1) * d - 0.012, q = (b - a) * 0.27;
      for (let f = 0; f < 2; f++) {
        const za = f ? 2.12 : zf, zc = f ? 2.36 : 2.16;
        const ya = yw + (f ? 0.115 : 0), yc = yw + (f ? 0.215 : 0.12);
        const e = 0.075, col = TEJA[(i * 7 + f * 3 + (i % 3)) % 5];
        cuad([a, ya, za], [a + q, ya + e, za], [a + q, yc + e, zc], [a, yc, zc], 'liso', col);
        cuad([a + q, ya + e, za], [b - q, ya + e, za], [b - q, yc + e, zc], [a + q, yc + e, zc], 'liso', col);
        cuad([b - q, ya + e, za], [b, ya, za], [b, yc, zc], [b - q, yc + e, zc], 'liso', col);
        cuad([a, ya, za + 0.015], [b, ya, za + 0.015], [b - q, ya + e, za + 0.015], [a + q, ya + e, za + 0.015], 'liso', 0x573930);
      }
    }
  }
  tejas(0.1, XS, HL);
  tejas(XS, 18, HH);

  // ---------- PURPLE CLAM SIGN above the entrance ----------
  caja(9.72, 11.75, 3.1, 4.1, 2.42, 2.5, 'liso', MORADO);
  aviso('frente', 9.95, 11.6, 3.46, 4.06, 2.412, 'CLAM', {fondo: MORADO, tinta: 0xffffff});
  for (const y of [3.6, 3.95]) caja(9.77, 9.81, y, y + 0.04, 2.405, 2.42, 'metal', 0x1d1a35);

  // ---------- ELECTRIC FENCE ----------
  function poste(x, y0, y1) {
    caja(x - 0.025, x + 0.025, y0, y1, 2.46, 2.52, 'metal', 0xd2d3d5);
  }
  poste(9.66, 2.6, 4.6);
  poste(17.9, 3.05, 4.6);
  poste(14.2, 3.05, 4.6);
  for (const x of [0.35, 3.5, 6.6]) poste(x, 2.6, 3.65);
  cuad([9.66, 4.3, 2.405], [9.66, 4.24, 2.405], [10.2, 3.6, 2.405], [10.2, 3.66, 2.405], 'metal', 0xdadbdd);
  for (let i = 0; i < 5; i++) {
    const y = 3.72 + i * 0.19;
    caja(9.66, 17.9, y, y + 0.01, 2.505, 2.515, 'metal', 0x77797d);
  }
  for (let i = 0; i < 4; i++) {
    const y = 3.08 + i * 0.17;
    caja(0.35, 9.66, y, y + 0.01, 2.505, 2.515, 'metal', 0x77797d);
  }

  // ---------- FORECOURT ----------
  caja(0.3, 18, 0, 0.06, WB, 9.2, 'concreto', 0x96938e);
  caja(0.3, 0.48, 0, 2.7, WB, 4.4, 'concreto', BLANCO);
  caja(17.82, 18, 0, 2.9, WB, 9.2, 'concreto', BLANCO);

  // ---------- SINGLE-STOREY HOUSE (L-shaped) ----------
  const F1 = 23.0, E = 2.9, T = 3.2;
  caja(0.42, 9.5, 0, E, 4.4, F1 - 0.12, 'concreto', BLANCO);
  caja(9.5, 17.88, 0, E, 9.2, F1 - 0.12, 'concreto', BLANCO);
  // purple fascia / eaves
  caja(0.3, 9.62, E, T, 4.15, F1, 'liso', LILA);
  caja(9.62, 18, E, T, 8.95, F1, 'liso', LILA);
  // grey tiled hipped roofs
  function cubierta(x0, x1, z0, z1, y, h, m) {
    const a = x0 + m, b = x1 - m, c = z0 + m, d = z1 - m, t = y + h;
    const cara = (p, q, r, s) => cuad(p, q, r, s, 'liso', GRISTEJA);
    cara([x0, y, z0], [x1, y, z0], [b, t, c], [a, t, c]);
    cara([x1, y, z1], [x0, y, z1], [a, t, d], [b, t, d]);
    cara([x0, y, z1], [x0, y, z0], [a, t, c], [a, t, d]);
    cara([x1, y, z0], [x1, y, z1], [b, t, d], [b, t, c]);
    techo(a, b, c, d, t, 'liso', 0x76746f);
    // tile courses on the street slope
    for (let i = 1; i < 12; i++) {
      const k = i / 12, k2 = k + 0.014, o = 0.012;
      cuad([x0 + m * k, y + h * k + o, z0 + m * k], [x1 - m * k, y + h * k + o, z0 + m * k],
           [x1 - m * k2, y + h * k2 + o, z0 + m * k2], [x0 + m * k2, y + h * k2 + o, z0 + m * k2], 'liso', 0x64635f);
    }
  }
  cubierta(0.34, 9.6, 4.2, F1 - 0.04, T, 1.45, 4.45);
  cubierta(9.64, 17.96, 9.0, F1 - 0.04, T, 1.3, 4.0);

  // house openings facing the forecourt
  const op = {vidrio: 0x55636d, marco: 0xf0f0f2, nx: 3, ny: 1};
  ventana('frente', 1.2, 3.2, 0.9, 2.4, 4.4, op);
  ventana('frente', 4.0, 6.0, 0.9, 2.4, 4.4, op);
  ventana('frente', 6.8, 8.8, 0.9, 2.4, 4.4, op);
  ventana('frente', 10.2, 12.2, 0.9, 2.4, 9.2, op);
  caja(12.8, 13.9, 0.06, 2.35, 9.14, 9.2, 'liso', MORADO);
  ventana('frente', 14.5, 17.1, 0.9, 2.4, 9.2, op);
  ventana('der', 5.2, 7.8, 0.9, 2.4, 9.5, op);
  // rear openings; the lateral faces are blank party walls
  rejilla(1.0, 17.2, 0.95, 2.35, 5, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, F1 - 0.12, {vidrio: 0x55636d, marco: 0xf0f0f2, nx: 2});
  }, {margenX: 0.6, margenY: 0});
  pano('izq', 4.4, F1 - 0.12, 0, 0.35, 0.41, 'ladrillo', ZOCALO);
  pano('fondo', 0.42, 17.88, 0, 0.35, F1 - 0.11, 'ladrillo', ZOCALO);
}
