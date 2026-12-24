export const medidas = { ancho: 12.5, fondo: 18.3, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e3, BL2 = 0xdcdbd6, BL3 = 0xf3f2ee, TEJA = 0xa9694a, TEJ2 = 0xb97a58, TEJ3 = 0x8d5a44;
  const VERDE = 0x3d5646, NEGRO = 0x24262a, ROJO = 0x9c3f35, LAD = 0xa5614a, VID = 0x6d7f7c;
  const tonos = [TEJA, TEJ2, TEJ3, TEJ2, TEJA, 0xa06a50, TEJ3];

  // clay tile slope: eave (y0,z0) up to (y1,z1)
  function tejado(x0, x1, y0, z0, y1, z1, tapas) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJ3);
    const n = Math.max(1, Math.round((x1 - x0) / 0.25)), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.02, b = x0 + (i + 1) * w - 0.02, m = (a + b) / 2;
      const c = tonos[(i * 3 + (i % 4)) % 7];
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
      if (tapas) caja(a + 0.02, b - 0.02, y0 - 0.04, y0 + 0.05, Math.min(z0, z0 + 0.12), z0 + 0.12, 'liso', c);
    }
  }
  // box in wall coordinates
  function B(cara, a0, a1, y0, y1, t0, t1, mat, col) {
    if (cara === 'frente') caja(a0, a1, y0, y1, t0, t1, mat, col);
    else caja(t0, t1, y0, y1, a0, a1, mat, col);
  }
  // rough scalloped plaster
  function relieve(cara, a0, a1, y0, y1, p, salta) {
    const nx = Math.max(1, Math.round((a1 - a0) / 0.31)), ny = Math.max(1, Math.round((y1 - y0) / 0.23));
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny, s = cara === 'der' ? 1 : -1;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const d = (j % 2) * 0.35 * w;
      const a = Math.min(a1, a0 + i * w + d), b = Math.min(a1, a + w * 0.92);
      if (b - a < 0.06) continue;
      const yb = y0 + j * h, yt = yb + h * 0.95;
      if (salta && salta(a, b, yb, yt)) continue;
      const k = (i * 5 + j * 3) % 4, o = 0.02 + 0.006 * k, q = 0.05 * (k - 1.5);
      const col = [BL, BL3, BL2, BL3][k];
      const P = (u, y, e) => cara === 'frente' ? [u, y, p + s * e] : [p + s * e, y, u];
      cuad(P(a, yb + 0.02 + Math.max(0, q), o), P(b, yb + 0.02 + Math.max(0, -q), o), P(b, yt, 0.002), P(a, yt, 0.002), 'liso', col);
    }
  }
  // wall piece containing an arched opening
  function arco(cara, a0, a1, o0, o1, ysill, ys, r, top, t0, t1, pReja) {
    B(cara, a0, o0, 0, top, t0, t1, 'liso', BL);
    B(cara, o1, a1, 0, top, t0, t1, 'liso', BL);
    B(cara, o0, o1, 0, ysill, t0, t1, 'liso', BL);
    const n = 10, w = (o1 - o0) / n;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n * 2 - 1;
      B(cara, o0 + i * w, o0 + (i + 1) * w, ys + r * Math.sqrt(1 - u * u), top, t0, t1, 'liso', BL);
    }
    baranda(cara, o0, o1, ysill, pReja, { alto: ys - ysill + r * 0.45, color: NEGRO, cada: 0.14 });
    const m = (o0 + o1) / 2;
    B(cara, m - 0.02, m + 0.02, ysill, ys + r, pReja - 0.02, pReja + 0.02, 'metal', NEGRO);
    for (const f of [0.33, 0.66]) {
      const y = ysill + (ys - ysill) * f;
      B(cara, o0, o1, y, y + 0.03, pReja - 0.015, pReja + 0.015, 'metal', NEGRO);
    }
  }
  // window with projecting security grille
  function ventanaReja(a0, a1, y0, y1, p, nx) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: VERDE, grosor: 0.09, nx: nx, ny: 1 });
    const q = p - 0.17;
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.08, y0 - 0.05, q - 0.02, p, 'metal', NEGRO);
    caja(a0 - 0.08, a1 + 0.08, y1 + 0.05, y1 + 0.08, q - 0.02, p, 'metal', NEGRO);
    baranda('frente', a0 - 0.08, a1 + 0.08, y0 - 0.06, q, { alto: y1 - y0 + 0.12, color: NEGRO, cada: 0.17 });
    caja(a0 - 0.08, a1 + 0.08, (y0 + y1) / 2, (y0 + y1) / 2 + 0.02, q - 0.01, q + 0.01, 'metal', NEGRO);
  }

  // ---------- MAIN VOLUMES ----------
  caja(0.1, 6.3, 0, 5.25, 6.3, 15, 'liso', BL);
  caja(6.3, 12.4, 0, 3.2, 7.3, 15, 'liso', BL);
  caja(6.3, 10.2, 3.2, 5.25, 7.3, 15, 'liso', BL);
  caja(10.2, 12.4, 3.2, 5.25, 8.5, 15, 'liso', BL);
  caja(12.25, 12.4, 3.2, 5.25, 7.3, 8.5, 'liso', BL);
  // single-storey rear part
  caja(0.1, 12.4, 0, 2.9, 15, 17.1, 'liso', BL2);
  caja(2.6, 12.4, 0, 2.9, 17.1, 18.1, 'liso', BL2);
  techo(0.1, 12.4, 15, 17.1, 2.92, 'concreto', 0x99958c);
  techo(2.6, 12.4, 17.1, 18.1, 2.92, 'concreto', 0x99958c);

  // ---------- UPPER ROOF ----------
  caja(0.03, 6.5, 5.18, 5.3, 5.95, 15.25, 'liso', BL3);
  caja(6.5, 12.47, 5.18, 5.3, 6.9, 15.25, 'liso', BL3);
  tejado(0.03, 6.5, 5.32, 5.88, 6.4, 10.8, true);
  tejado(6.5, 12.47, 5.32, 6.83, 6.2, 10.8, true);
  tejado(0.03, 6.5, 5.32, 15.3, 6.4, 10.8, false);
  tejado(6.5, 12.47, 5.32, 15.3, 6.2, 10.8, false);
  caja(0.03, 6.5, 6.36, 6.49, 10.7, 10.9, 'liso', TEJA);
  caja(6.5, 12.47, 6.16, 6.29, 10.7, 10.9, 'liso', TEJA);
  cuad([0.1, 5.25, 5.95], [0.1, 6.38, 10.8], [0.1, 5.25, 15.25], [0.1, 5.25, 10.8], 'liso', BL);
  cuad([12.4, 5.25, 6.9], [12.4, 6.18, 10.8], [12.4, 5.25, 15.25], [12.4, 5.25, 10.8], 'liso', BL);
  cuad([6.5, 5.3, 5.9], [6.5, 6.4, 10.8], [6.5, 6.2, 10.8], [6.5, 5.3, 6.85], 'liso', BL);
  cuad([6.5, 6.4, 10.8], [6.5, 5.3, 15.3], [6.5, 5.28, 15.25], [6.5, 6.18, 10.8], 'liso', BL);
  // raised little roof over the balcony
  caja(10.1, 12.45, 5.2, 5.43, 6.6, 7.3, 'liso', BL3);
  tejado(10.05, 12.47, 5.46, 6.52, 5.95, 8.9, true);
  cuad([10.1, 5.3, 6.6], [10.1, 5.46, 6.6], [10.1, 5.94, 8.9], [10.1, 5.7, 8.9], 'liso', TEJ3);

  // ---------- UPPER FLOOR ----------
  ventanaReja(1.15, 4.75, 3.68, 4.78, 6.3, 4);
  ventanaReja(7.1, 9.1, 3.68, 4.75, 7.3, 3);
  ventana('der', 6.55, 7.05, 3.8, 4.7, 6.3, { vidrio: VID, marco: VERDE, nx: 1, ny: 2 });
  // balcony
  caja(10.2, 12.4, 2.98, 3.2, 6.7, 7.3, 'liso', BL3);
  ventana('frente', 10.5, 12.0, 3.22, 4.85, 8.5, { vidrio: VID, marco: VERDE, grosor: 0.1, nx: 3, ny: 1 });
  baranda('frente', 10.25, 12.38, 3.2, 6.76, { alto: 0.9, color: VERDE, cada: 0.13 });
  baranda('der', 6.76, 7.3, 3.2, 12.36, { alto: 0.9, color: VERDE, cada: 0.13 });
  baranda('izq', 6.76, 7.3, 3.2, 10.27, { alto: 0.9, color: VERDE, cada: 0.13 });
  caja(10.2, 10.3, 3.2, 5.2, 6.72, 6.82, 'liso', VERDE);
  caja(11.2, 11.34, 4.95, 5.2, 7.5, 7.64, 'metal', NEGRO);

  // ---------- LOWER TILED LEAN-TO ----------
  tejado(0.1, 6.3, 2.77, 4.95, 3.17, 6.3, true);
  tejado(6.3, 10.2, 2.77, 4.95, 3.47, 7.3, true);
  cuad([6.3, 3.17, 6.3], [6.3, 2.77, 4.95], [6.3, 3.17, 6.3], [6.3, 3.47, 7.3], 'liso', TEJ3);
  caja(0.1, 10.2, 2.42, 2.75, 5.1, 5.35, 'liso', BL3);
  cuad([0.12, 2.42, 5.1], [0.12, 2.42, 6.3], [0.12, 3.15, 6.3], [0.12, 2.75, 5.1], 'liso', BL);
  cuad([10.18, 2.42, 5.1], [10.18, 2.42, 7.3], [10.18, 3.45, 7.3], [10.18, 2.75, 5.1], 'liso', BL);
  for (const x of [0.35, 3.55, 6.65, 9.85]) caja(x, x + 0.35, 0, 2.45, 5.05, 5.4, 'liso', x === 6.65 ? 0xcdb68c : BL);

  // ---------- GROUND FLOOR ----------
  caja(0.6, 6.4, 0, 0.05, 0.3, 6.3, 'ladrillo', LAD);
  caja(6.4, 12.2, 0, 0.05, 3.9, 7.3, 'ladrillo', LAD);
  ventana('frente', 0.9, 3.2, 0.08, 2.25, 6.3, { vidrio: VID, marco: VERDE, grosor: 0.1, nx: 3, ny: 1 });
  ventana('frente', 4.0, 6.0, 0.9, 2.2, 6.3, { vidrio: VID, marco: VERDE, nx: 4, ny: 1 });
  caja(6.75, 7.75, 0.05, 2.2, 7.22, 7.3, 'liso', 0x5b3c2a);
  caja(6.85, 7.65, 0.2, 2.1, 7.19, 7.23, 'liso', 0x6e4a33);
  ventana('frente', 8.3, 9.8, 0.9, 2.2, 7.3, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  ventana('frente', 10.6, 11.9, 0.9, 2.2, 7.3, { vidrio: VID, marco: VERDE, nx: 2, ny: 1 });

  // ---------- FRONT GATES (x 0.35 .. 6.6) ----------
  const pil = [[0.35, 0.98], [3.3, 3.75], [6.1, 6.6]];
  for (const [a, b] of pil) {
    caja(a, b, 0, 2.85, 0.15, 0.65, 'liso', BL);
    relieve('frente', a, b, 0.32, 2.7, 0.15);
    caja(a - 0.02, b + 0.02, 0, 0.3, 0.11, 0.67, 'liso', ROJO);
  }
  caja(0.35, 6.6, 2.62, 2.87, 0.2, 0.6, 'liso', BL);
  tejado(0.25, 6.68, 2.86, 0.02, 3.05, 0.4, true);
  tejado(0.25, 6.68, 2.86, 0.78, 3.05, 0.4, false);
  for (const [a, b] of [[0.98, 3.3], [3.75, 6.1]]) {
    const m = (a + b) / 2;
    baranda('frente', a, b, 0.06, 0.38, { alto: 2.4, color: NEGRO, cada: 0.13 });
    for (const x of [a + 0.03, m, b - 0.03]) caja(x - 0.03, x + 0.03, 0, 2.63, 0.35, 0.41, 'metal', NEGRO);
    for (const y of [0.12, 0.75, 1.3, 1.95, 2.3]) caja(a, b, y, y + 0.035, 0.36, 0.4, 'metal', NEGRO);
    caja(m - 0.2, m + 0.2, 1.2, 1.55, 0.33, 0.43, 'metal', 0x1b1c1f);
    // scroll-work suggested by diamonds
    const n = 8, w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + (i + 0.5) * w;
      for (const y of [1.02, 2.14]) {
        const r = 0.11;
        cuad([c - r, y, 0.37], [c, y + r * 1.4, 0.37], [c, y + r * 1.1, 0.37], [c - r * 0.75, y, 0.37], 'metal', NEGRO);
        cuad([c + r, y, 0.37], [c, y + r * 1.4, 0.37], [c, y + r * 1.1, 0.37], [c + r * 0.75, y, 0.37], 'metal', NEGRO);
        cuad([c - r, y, 0.37], [c, y - r * 1.4, 0.37], [c, y - r * 1.1, 0.37], [c - r * 0.75, y, 0.37], 'metal', NEGRO);
        cuad([c + r, y, 0.37], [c, y - r * 1.4, 0.37], [c, y - r * 1.1, 0.37], [c + r * 0.75, y, 0.37], 'metal', NEGRO);
      }
    }
  }

  // ---------- LEFT ENCLOSURE WALL with two arched windows ----------
  arco('izq', 0.65, 2.75, 1.35, 2.3, 0.95, 1.85, 0.42, 2.75, 0.4, 0.65, 0.46);
  arco('izq', 2.75, 5.1, 3.25, 4.15, 0.95, 1.85, 0.42, 2.75, 0.4, 0.65, 0.46);
  caja(0.1, 0.65, 0, 2.75, 5.1, 6.3, 'liso', BL);
  relieve('izq', 0.15, 5.1, 0.62, 2.72, 0.4, (a, b, y0, y1) =>
    a < 0.65 && b > 0.65 ? false :
    ((b > 1.33 && a < 2.32) || (b > 3.23 && a < 4.17)) && y1 > 0.93 && y0 < 2.3);
  caja(0.05, 0.4, 0, 0.6, 0.35, 5.1, 'ladrillo', LAD);
  caja(0.03, 0.4, 0.6, 0.66, 0.33, 5.1, 'ladrillo', 0x8f513e);
  for (let i = 0; i < 18; i++) {
    const z = 0.7 + i * 0.244;
    caja(0.34, 0.71, 2.73, 2.81 + (i % 2) * 0.03, z, z + 0.2, 'liso', tonos[i % 7]);
  }

  // ---------- RETURN WALL at the step of the lot ----------
  caja(6.35, 6.6, 0, 2.75, 0.65, 4.05, 'liso', BL);
  relieve('der', 0.7, 3.7, 0.32, 2.7, 6.6);
  caja(6.35, 6.63, 0, 0.3, 0.65, 3.75, 'liso', ROJO);
  for (let i = 0; i < 12; i++) {
    const z = 0.78 + i * 0.25;
    caja(6.29, 6.67, 2.73, 2.83 + (i % 2) * 0.03, z, z + 0.21, 'liso', tonos[(i * 2) % 7]);
  }

  // ---------- STREET WALL with the wide arched window ----------
  arco('frente', 6.6, 12.42, 8.55, 10.45, 0.95, 1.9, 0.5, 2.85, 3.8, 4.1, 3.92);
  relieve('frente', 6.65, 12.42, 0.32, 2.8, 3.8, (a, b, y0, y1) => b > 8.53 && a < 10.47 && y1 > 0.93 && y0 < 2.42);
  caja(6.6, 12.44, 0, 0.3, 3.76, 4.1, 'liso', ROJO);
  tejado(6.55, 12.46, 2.86, 3.65, 3.05, 3.95, true);
  tejado(6.55, 12.46, 2.86, 4.25, 3.05, 3.95, false);

  // ---------- RIGHT ENCLOSURE WALL with two grilled openings ----------
  caja(12.17, 12.42, 0, 0.75, 4.1, 7.3, 'liso', BL);
  caja(12.17, 12.42, 2.4, 2.8, 4.1, 7.3, 'liso', BL);
  for (const [a, b] of [[4.1, 4.6], [5.4, 6.0], [6.8, 7.3]]) caja(12.17, 12.42, 0.75, 2.4, a, b, 'liso', BL);
  for (const [a, b] of [[4.6, 5.4], [6.0, 6.8]]) {
    baranda('der', a, b, 0.75, 12.34, { alto: 1.63, color: NEGRO, cada: 0.13 });
    caja(12.32, 12.36, 1.55, 1.59, a, b, 'metal', NEGRO);
  }
  for (let i = 0; i < 12; i++) {
    const z = 4.28 + i * 0.25;
    caja(12.12, 12.46, 2.78, 2.86 + (i % 2) * 0.03, z, z + 0.21, 'liso', tonos[(i * 3) % 7]);
  }

  // ---------- ELECTRIC FENCE POSTS ----------
  for (const [x, z] of [[0.6, 0.5], [12.2, 4.0]]) {
    caja(x - 0.025, x + 0.025, 2.8, 4.2, z - 0.025, z + 0.025, 'metal', NEGRO);
    for (const y of [3.3, 3.6, 3.9, 4.12]) caja(x - 0.15, x + 0.15, y, y + 0.03, z - 0.015, z + 0.015, 'metal', NEGRO);
    cuad([x, 3.7, z], [x, 3.65, z], [x, 2.8, z + 0.6], [x, 2.85, z + 0.6], 'metal', NEGRO);
  }

  // ---------- SIDES AND BACK ----------
  ventana('fondo', 1.2, 3.0, 3.7, 4.75, 15, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  ventana('fondo', 4.6, 5.4, 3.9, 4.7, 15, { vidrio: VID, marco: VERDE, nx: 1, ny: 1 });
  ventana('fondo', 7.2, 9.0, 3.7, 4.75, 15, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  ventana('fondo', 10.2, 11.6, 3.7, 4.75, 15, { vidrio: VID, marco: VERDE, nx: 2, ny: 1 });
  ventana('fondo', 3.6, 5.6, 0.9, 2.2, 18.1, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  ventana('fondo', 9.0, 11.0, 0.9, 2.2, 18.1, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  caja(6.8, 7.7, 0, 2.1, 18.1, 18.15, 'liso', VERDE);
}
