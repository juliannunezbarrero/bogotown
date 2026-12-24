export const medidas = { ancho: 10.4, fondo: 23.9, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3de, TEJA = 0xa9694c, TEJA2 = 0x81482f, OSC = 0x2b2d30;
  const VID = 0x39434a, PALIDO = 0x9aa3a3, ACERO = 0x55585a;

  const tri = (a, b, c, m, col) => {
    const h = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2];
    cuad(a, b, h, c, m, col);
  };
  // ellipse on a front-facing plane
  const elipse = (cx, cy, rx, ry, p, col, mat) => {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * (i + 0.04) / n, t1 = Math.PI * (i + 0.96 + 0.04) / n;
      const xa = cx - rx * Math.cos(t0), xb = cx - rx * Math.cos(t1);
      const ya = Math.max(0.02, ry * Math.sin(t0)), yb = Math.max(0.02, ry * Math.abs(Math.sin(t1)));
      cuad([xa, cy - ya, p], [xb, cy - yb, p], [xb, cy + yb, p], [xa, cy + ya, p], mat || 'liso', col);
    }
  };

  // ---------- Main volumes ----------
  caja(0, 6.8, 0, 3.0, 0.12, 2.4, 'ladrillo', 0x3f78b5);
  caja(6.8, 10.35, 0, 3.0, 1.22, 2.6, 'ladrillo', 0xd0b33f);
  caja(0.1, 9.1, 0, 5.62, 2.2, 23.4, 'liso', BLANCO);
  // wall copings
  caja(0, 6.8, 3.0, 3.1, 0.1, 2.3, 'concreto', 0xb9a596);
  caja(6.8, 10.38, 3.0, 3.12, 1.15, 2.7, 'concreto', 0xd9d8d2);
  // white fascia carrying the sign
  caja(6.0, 10.3, 3.1, 3.55, 1.5, 2.3, 'liso', 0xe9e8e4);
  aviso('frente', 6.6, 9.9, 3.13, 3.52, 1.47, 'ODERON', {fondo: 0xe9e8e4, tinta: 0x2f62a8});

  // ---------- Mural ----------
  const cols = [0x3468b0, 0xe0b52f, 0x3f8b4d, 0xd8702b, 0x7a4b92, 0x4a9ec4, 0xb93a35, 0x8fae3c];
  rejilla(0, 6.8, 0, 3.0, 7, 3, (a0, a1, y0, y1, i, j) => {
    const c = cols[(i * 3 + j * 5) % 8];
    pano('frente', a0, a1, y0, y1, 0.105, 'ladrillo', c);
    if (i < 6) elipse(a1, (y0 + y1) / 2, 0.17, 0.17, 0.09, c);
  }, {margenX: 0, margenY: 0});
  rejilla(6.8, 10.35, 0, 3.0, 4, 3, (a0, a1, y0, y1, i, j) => {
    const c = cols[(i * 3 + j * 5 + 1) % 8];
    pano('frente', a0, a1, y0, y1, 1.205, 'ladrillo', c);
    if (i < 3) elipse(a1, (y0 + y1) / 2, 0.17, 0.17, 1.19, c);
  }, {margenX: 0, margenY: 0});

  // Duck character
  elipse(1.25, 0.62, 0.8, 0.55, 0.075, 0x3c86c8);
  elipse(1.3, 1.0, 0.36, 0.42, 0.065, 0xf1f1ec);
  elipse(1.2, 2.0, 0.6, 0.66, 0.055, 0xf4f4f0);
  elipse(0.95, 2.62, 0.58, 0.25, 0.045, 0x2f6fb8);
  elipse(1.25, 2.47, 0.5, 0.1, 0.035, 0x1b1c20);
  elipse(1.08, 2.08, 0.15, 0.27, 0.035, 0x17181a);
  elipse(1.5, 2.08, 0.15, 0.27, 0.035, 0x17181a);
  elipse(1.12, 2.13, 0.06, 0.12, 0.025, 0xffffff);
  elipse(1.54, 2.13, 0.06, 0.12, 0.025, 0xffffff);
  elipse(1.38, 1.62, 0.68, 0.2, 0.025, 0xe9a92c);
  elipse(1.35, 1.42, 0.4, 0.16, 0.015, 0xc23a30);
  elipse(1.7, 0.68, 0.3, 0.14, 0.055, 0xc23a30);

  // Mouse character
  const q = 1.2;
  elipse(7.7, 0.95, 0.42, 0.5, q - 0.03, 0x1b1b1d);
  elipse(7.7, 0.68, 0.45, 0.33, q - 0.04, 0xc5322d);
  elipse(7.55, 0.7, 0.06, 0.09, q - 0.05, 0xf4f4f0);
  elipse(7.85, 0.7, 0.06, 0.09, q - 0.05, 0xf4f4f0);
  elipse(7.45, 0.2, 0.25, 0.14, q - 0.05, 0xe5b52e);
  elipse(7.95, 0.2, 0.25, 0.14, q - 0.05, 0xe5b52e);
  elipse(7.25, 2.55, 0.3, 0.32, q - 0.03, 0x1b1b1d);
  elipse(8.15, 2.55, 0.3, 0.32, q - 0.03, 0x1b1b1d);
  elipse(7.7, 2.0, 0.55, 0.55, q - 0.04, 0x1b1b1d);
  elipse(7.7, 1.9, 0.45, 0.42, q - 0.05, 0xeccaa8);
  elipse(7.56, 2.1, 0.1, 0.19, q - 0.06, 0xffffff);
  elipse(7.84, 2.1, 0.1, 0.19, q - 0.06, 0xffffff);
  elipse(7.58, 2.06, 0.04, 0.09, q - 0.07, 0x111111);
  elipse(7.82, 2.06, 0.04, 0.09, q - 0.07, 0x111111);
  elipse(7.7, 1.86, 0.12, 0.08, q - 0.07, 0x111111);
  elipse(7.7, 1.66, 0.24, 0.09, q - 0.07, 0xa92c2a);

  // Arched windows with grilles
  const arco = (a0, a1, y0, ys, p, marco, reja) => {
    const c = (a0 + a1) / 2, r = (a1 - a0) / 2, h = r * 0.85;
    pano('frente', a0 - 0.07, a1 + 0.07, y0 - 0.07, ys, p - 0.02, 'liso', marco);
    elipse(c, ys, r + 0.07, h + 0.07, p - 0.02, marco);
    pano('frente', a0, a1, y0, ys, p - 0.035, 'vidrio', 0x2c3338);
    elipse(c, ys, r, h, p - 0.035, 0x2c3338, 'vidrio');
    const n = 8;
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n, d = (x - c) / r;
      const top = ys + h * Math.sqrt(Math.max(0, 1 - d * d));
      caja(x - 0.018, x + 0.018, y0 - 0.03, top, p - 0.07, p, 'metal', reja);
    }
    caja(a0 - 0.04, a1 + 0.04, ys - 0.03, ys + 0.02, p - 0.08, p, 'metal', reja);
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.05, y0, p - 0.08, p, 'metal', reja);
  };
  arco(2.75, 4.15, 0.95, 1.5, 0.1, 0xe8e6dd, 0xf0eee6);
  arco(5.1, 6.4, 0.95, 1.5, 0.1, 0x8e3630, 0x6d3a34);
  arco(8.8, 9.95, 0.95, 1.5, q, 0xd8bd55, 0xe6dfc8);
  aviso('frente', 2.5, 4.6, 2.32, 2.92, 0.05, '300 781 4151', {fondo: 0xe4eadb, tinta: 0x25342b});
  // small meter hatch
  caja(4.4, 4.8, 0.25, 0.75, 0.07, 0.15, 'metal', 0x3a3d40);

  // ---------- Upper floor, main facade ----------
  ventana('frente', 0.55, 4.45, 3.7, 5.2, 2.2, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 4.85, 8.85, 3.7, 5.2, 2.2, {vidrio: PALIDO, marco: OSC, nx: 4, ny: 2});
  caja(0.4, 9.1, 3.55, 3.65, 2.08, 2.25, 'liso', 0xd3d1ca);
  baranda('frente', 6.9, 10.25, 3.12, 2.65, {alto: 0.4, color: ACERO, cada: 0.3});

  // ---------- Right side ----------
  ventana('der', 2.5, 4.4, 3.7, 5.2, 9.1, {vidrio: PALIDO, marco: OSC, nx: 2, ny: 2});
  ventana('der', 6.2, 10.0, 3.7, 5.15, 9.1, {vidrio: VID, marco: OSC, nx: 4, ny: 1});
  ventana('der', 11.4, 12.2, 4.0, 5.1, 9.1, {vidrio: VID, marco: OSC});
  ventana('der', 14.2, 16.4, 3.8, 5.1, 9.1, {vidrio: VID, marco: OSC, nx: 3});
  ventana('der', 18.6, 20.8, 3.8, 5.1, 9.1, {vidrio: VID, marco: OSC, nx: 3});
  ventana('der', 3.6, 5.6, 0.9, 2.5, 9.1, {vidrio: VID, marco: OSC, nx: 3});
  ventana('der', 6.4, 7.5, 0.05, 2.5, 9.1, {vidrio: VID, marco: OSC, nx: 2});
  ventana('der', 8.3, 10.3, 0.9, 2.5, 9.1, {vidrio: VID, marco: OSC, nx: 3});
  ventana('der', 11.2, 12.2, 0.05, 2.5, 9.1, {vidrio: VID, marco: OSC});
  ventana('der', 14.2, 16.4, 0.9, 2.5, 9.1, {vidrio: VID, marco: OSC, nx: 3});
  ventana('der', 18.6, 20.8, 0.9, 2.5, 9.1, {vidrio: VID, marco: OSC, nx: 3});
  caja(9.05, 9.2, 2.95, 3.1, 2.6, 23.4, 'liso', 0xd0cec7);

  // ---------- Back ----------
  for (let k = 0; k < 3; k++) {
    const a = 0.9 + k * 2.8;
    ventana('fondo', a, a + 1.8, 3.8, 5.1, 23.4, {vidrio: VID, marco: OSC, nx: 2});
    if (k !== 1) ventana('fondo', a, a + 1.8, 0.9, 2.4, 23.4, {vidrio: VID, marco: OSC, nx: 2});
  }
  caja(4.0, 5.0, 0, 2.2, 23.35, 23.46, 'metal', 0x5b4638);

  // ---------- Main tiled roof: gable on the left, hipped on the right ----------
  const e = 5.62, r = 7.4, X = 9.45, Xr = 4.7, z0 = 1.7, zr = 6.7, zv = 11.4, zb = 23.8, zh = 19.6;
  caja(0, X, 5.5, 5.6, z0, zb, 'liso', 0x8a5a43);
  cuad([0, e, z0], [X, e, z0], [Xr, r, zr], [0, r, zr], 'liso', TEJA);
  cuad([X, e, z0], [X, e, zb], [Xr, r, zh], [Xr, r, zr], 'liso', TEJA);
  tri([Xr, r, zh], [0, e, zb], [X, e, zb], 'liso', TEJA);
  tri([0, e, zv], [0, r, zr], [Xr, r, zr], 'liso', TEJA);
  cuad([Xr, r, zr], [0, e, zv], [0, e, zb], [Xr, r, zh], 'liso', TEJA);
  // white gable wall on the left
  tri([0.03, r - 0.03, zr], [0.03, 5.55, z0 + 0.1], [0.03, 5.55, zv - 0.1], 'liso', BLANCO);

  // tile channels
  const w = 0.045, u = 0.025;
  for (let x = 0.2; x < X - 0.2; x += 0.3) {
    const t = x <= Xr ? 1 : (X - x) / (X - Xr);
    const y1 = e + (r - e) * t, z1 = z0 + (zr - z0) * t;
    cuad([x - w, e + u, z0], [x + w, e + u, z0], [x + w, y1 + u, z1], [x - w, y1 + u, z1], 'liso', TEJA2);
  }
  for (let z = z0 + 0.3; z < zb - 0.2; z += 0.32) {
    let t = 1;
    if (z < zr) t = (z - z0) / (zr - z0);
    if (z > zh) t = (zb - z) / (zb - zh);
    const y1 = e + (r - e) * t, x1 = X - (X - Xr) * t;
    cuad([X, e + u, z - w], [X, e + u, z + w], [x1, y1 + u, z + w], [x1, y1 + u, z - w], 'liso', TEJA2);
  }
  caja(0, Xr, r - 0.06, r + 0.07, zr - 0.1, zr + 0.1, 'liso', 0xb87a5b);
  caja(Xr - 0.1, Xr + 0.1, r - 0.06, r + 0.07, zr, zh, 'liso', 0xb87a5b);

  // ---------- Raised central volume ----------
  const tx0 = 1.4, tx1 = 7.4, tz0 = 9.6, tz1 = 16.6, te = 7.75, tr = 8.95;
  caja(tx0, tx1, 5.5, te, tz0, tz1, 'liso', 0xdddcd6);
  ventana('frente', 1.8, 3.6, 6.75, 7.55, tz0, {vidrio: VID, marco: OSC, nx: 3});
  ventana('der', 10.6, 12.4, 6.9, 7.55, tx1, {vidrio: VID, marco: OSC, nx: 3});
  ventana('izq', 11.6, 13.6, 6.4, 7.5, tx0, {vidrio: VID, marco: OSC, nx: 3});
  const ax = tx0 - 0.4, bx = tx1 + 0.4, az = tz0 - 0.4, bz = tz1 + 0.4;
  const cx = (ax + bx) / 2, c0 = az + 3.1, c1 = bz - 3.1;
  caja(ax, bx, te - 0.08, te + 0.02, az, bz, 'liso', 0x8a5a43);
  const te2 = te + 0.03;
  tri([cx, tr, c0], [ax, te2, az], [bx, te2, az], 'liso', TEJA);
  tri([cx, tr, c1], [ax, te2, bz], [bx, te2, bz], 'liso', TEJA);
  cuad([bx, te2, az], [bx, te2, bz], [cx, tr, c1], [cx, tr, c0], 'liso', TEJA);
  cuad([ax, te2, az], [ax, te2, bz], [cx, tr, c1], [cx, tr, c0], 'liso', TEJA);
  for (let x = ax + 0.25; x < bx - 0.1; x += 0.32) {
    const t = 1 - Math.abs(x - cx) / (cx - ax);
    const y1 = te2 + (tr - te2) * t, z1 = az + (c0 - az) * t;
    cuad([x - w, te2 + u, az], [x + w, te2 + u, az], [x + w, y1 + u, z1], [x - w, y1 + u, z1], 'liso', TEJA2);
  }
  for (let z = az + 0.3; z < bz - 0.1; z += 0.32) {
    let t = 1;
    if (z < c0) t = (z - az) / (c0 - az);
    if (z > c1) t = (bz - z) / (bz - c1);
    const y1 = te2 + (tr - te2) * t;
    for (const s of [-1, 1]) {
      const xe = s < 0 ? ax : bx, x1 = xe + (cx - xe) * t;
      cuad([xe, te2 + u, z - w], [xe, te2 + u, z + w], [x1, y1 + u, z + w], [x1, y1 + u, z - w], 'liso', TEJA2);
    }
  }

  // ---------- Water tank platform and its tilted canopy ----------
  const px0 = 3.1, px1 = 6.1, pz0 = 11.4, pz1 = 14.6;
  const yc = x => 10.12 + 0.07 * (x - 2.0);
  for (const x of [px0, px1]) for (const z of [pz0, pz1]) {
    caja(x - 0.05, x + 0.05, 7.7, yc(x), z - 0.05, z + 0.05, 'metal', ACERO);
  }
  caja(px0 - 0.1, px1 + 0.1, 8.95, 9.07, pz0 - 0.1, pz1 + 0.1, 'metal', 0x4a4c4e);
  caja(3.7, 5.5, 9.07, 9.95, 12.1, 13.9, 'liso', 0x25272a);
  caja(3.9, 5.3, 9.95, 10.05, 12.3, 13.7, 'liso', 0x1d1f21);
  baranda('frente', px0, px1, 9.07, pz0, {alto: 0.55, color: ACERO, cada: 0.5});
  baranda('der', pz0, pz1, 9.07, px1, {alto: 0.55, color: ACERO, cada: 0.5});
  const k0 = 2.0, k1 = 7.2, m0 = 10.4, m1 = 15.6;
  cuad([k0, yc(k0), m0], [k1, yc(k1), m0], [k1, yc(k1), m1], [k0, yc(k0), m1], 'metal', 0x77756f);
  cuad([k0, yc(k0) - 0.1, m0], [k1, yc(k1) - 0.1, m0], [k1, yc(k1), m0], [k0, yc(k0), m0], 'metal', ACERO);
  cuad([k0, yc(k0) - 0.1, m1], [k1, yc(k1) - 0.1, m1], [k1, yc(k1), m1], [k0, yc(k0), m1], 'metal', ACERO);
  cuad([k0, yc(k0) - 0.1, m0], [k0, yc(k0) - 0.1, m1], [k0, yc(k0), m1], [k0, yc(k0), m0], 'metal', ACERO);
  cuad([k1, yc(k1) - 0.1, m0], [k1, yc(k1) - 0.1, m1], [k1, yc(k1), m1], [k1, yc(k1), m0], 'metal', ACERO);
  // diagonal struts from the posts to the canopy edges
  for (const z of [pz0, pz1]) {
    cuad([px0, 9.3, z], [px0, 9.38, z], [k0 + 0.2, yc(k0 + 0.2), z], [k0 + 0.2, yc(k0 + 0.2) - 0.08, z], 'metal', ACERO);
    cuad([px1, 9.3, z], [px1, 9.38, z], [k1 - 0.2, yc(k1 - 0.2), z], [k1 - 0.2, yc(k1 - 0.2) - 0.08, z], 'metal', ACERO);
  }
}
