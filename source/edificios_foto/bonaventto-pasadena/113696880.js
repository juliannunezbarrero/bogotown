export const medidas = { ancho: 12.2, fondo: 23.1, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e4, BL2 = 0xdddbd5, TEJ = 0xa9654a, TEJOS = 0x7d4a38;
  const TS = [0xb87355, 0xa7634a, 0xc08463, 0x94594a, 0xb06a4c];
  const MAD = 0xb8702f, MADOS = 0x8f5222, MARR = 0x4a2a20, NEG = 0x1d1d20, VERDE = 0x1f4a38;
  const VID = 0x59646a, CORT = 0xa9adab;

  // ---- clay tile slope with raised rounded rows ----
  function teja(x0, x1, y0, z0, y1, z1, ribs) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', ribs ? TEJOS : TEJ);
    if (!ribs) return;
    const n = Math.max(1, Math.round((x1 - x0) / 0.27)), w = (x1 - x0) / n, h = 0.09;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.1, b = a + w * 0.8, c = a + w * 0.22, d = b - w * 0.22;
      const col = TS[(i * 7 + (i % 3)) % 5];
      cuad([a, y0, z0], [c, y0 + h, z0], [c, y1 + h, z1], [a, y1, z1], 'liso', col);
      cuad([c, y0 + h, z0], [d, y0 + h, z0], [d, y1 + h, z1], [c, y1 + h, z1], 'liso', col);
      cuad([d, y0 + h, z0], [b, y0, z0], [b, y1, z1], [d, y1 + h, z1], 'liso', col);
      cuad([a, y0, z0], [b, y0, z0], [d, y0 + h, z0], [c, y0 + h, z0], 'liso', TEJOS);
    }
  }
  // gable roof with ridge parallel to the street
  function dosAguas(x0, x1, y, zf, zr, zb, yr) {
    teja(x0, x1, y, zf, yr, zr, true);
    teja(x0, x1, y, zb, yr, zr, false);
    caja(x0, x1, yr - 0.05, yr + 0.12, zr - 0.12, zr + 0.12, 'liso', TEJ);
    for (const x of [x0 + 0.02, x1 - 0.02]) {
      cuad([x, y - 0.1, zf], [x, y, zf], [x, yr, zr], [x, y - 0.1, zr], 'liso', BL);
      cuad([x, y - 0.1, zb], [x, y, zb], [x, yr, zr], [x, y - 0.1, zr], 'liso', BL);
    }
  }
  function canes(x0, x1, y, z0, z1) {
    const n = Math.round((x1 - x0) / 0.5);
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.05 + (x1 - x0 - 0.15) * i / n;
      caja(x, x + 0.08, y - 0.11, y, z0, z1, 'liso', MARR);
    }
  }
  // wide window: gridded casements at both sides, plain centre
  function ventanal(a0, a1, y0, y1, p) {
    const w = (a1 - a0) * 0.25;
    ventana('frente', a0, a0 + w, y0, y1, p, { vidrio: VID, marco: MARR, nx: 2, ny: 4 });
    ventana('frente', a0 + w, a1 - w, y0, y1, p, { vidrio: CORT, marco: MARR, nx: 2, ny: 1 });
    ventana('frente', a1 - w, a1, y0, y1, p, { vidrio: VID, marco: MARR, nx: 2, ny: 4 });
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.08, y0, p - 0.1, p + 0.02, 'liso', MARR);
  }

  // ================= HOUSE VOLUMES =================
  caja(0.02, 12.15, 0, 0.08, 0.3, 5.6, 'concreto', 0x9a5f50);
  // left block
  caja(0.02, 2.95, 0, 4.3, 4.2, 15.8, 'concreto', BL);
  caja(2.95, 5.3, 0, 4.3, 4.7, 15.8, 'concreto', BL);
  caja(0.02, 2.95, 4.3, 7.15, 3.5, 15.8, 'concreto', BL);
  caja(2.95, 5.3, 4.3, 7.15, 4.7, 15.8, 'concreto', BL);
  // right block
  caja(5.3, 10, 0, 6.85, 5.5, 15.8, 'concreto', BL);
  // right wing
  caja(10, 12.15, 0, 4.1, 5.5, 8, 'concreto', BL);
  caja(10, 12.15, 0, 5.95, 8, 15.8, 'concreto', BL);
  // rear volumes around the light well
  caja(7.4, 12.15, 0, 5.2, 15.8, 22.8, 'concreto', BL2);
  caja(4.3, 7.4, 0, 5.2, 18.3, 22.8, 'concreto', BL2);

  // ================= LEFT BLOCK FRONT =================
  ventanal(0.6, 2.5, 5.45, 6.8, 3.5);
  ventanal(0.6, 2.5, 2.2, 3.85, 4.2);
  for (let i = 0; i <= 12; i++) {
    const x = 0.6 + i * 0.155;
    caja(x, x + 0.025, 2.15, 3.9, 4.04, 4.07, 'metal', NEG);
  }
  caja(0.55, 2.55, 2.15, 2.19, 4.04, 4.21, 'metal', NEG);
  caja(0.55, 2.55, 3.86, 3.9, 4.04, 4.21, 'metal', NEG);
  // balcony
  caja(2.85, 5.3, 4.2, 4.4, 3.35, 4.75, 'liso', MADOS);
  caja(2.85, 5.3, 4.4, 4.72, 3.35, 3.43, 'liso', 0xa8583a);
  for (let i = 0; i < 9; i++) {
    const x = 2.9 + i * 0.265;
    pano('frente', x, x + 0.22, 4.45, 4.68, 3.34, 'liso', 0xb9674a);
  }
  baranda('frente', 2.85, 5.3, 4.7, 3.39, { alto: 0.55, color: 0x9c5238, cada: 0.13 });
  caja(2.85, 5.3, 5.2, 5.27, 3.34, 3.45, 'liso', 0xa8583a);
  caja(5.2, 5.3, 4.4, 7.1, 3.36, 3.46, 'liso', 0x9c5238);
  caja(5.22, 5.3, 4.4, 5.25, 3.45, 4.72, 'liso', 0xa8583a);
  // balcony door and window
  caja(3.08, 3.72, 4.4, 6.75, 4.64, 4.72, 'liso', MARR);
  pano('frente', 3.16, 3.64, 4.5, 6.65, 4.63, 'liso', 0x5d382b);
  ventana('frente', 3.9, 4.4, 5.35, 6.75, 4.7, { vidrio: VID, marco: MARR, nx: 2, ny: 4 });
  ventana('frente', 4.4, 5.05, 5.35, 6.75, 4.7, { vidrio: CORT, marco: MARR });
  // entrance with steps
  for (let i = 0; i < 4; i++) {
    caja(3.0, 5.1, 0.05, 0.25 + i * 0.2, 3.1 + i * 0.35, 4.72, 'ladrillo', 0x9a5647);
  }
  caja(3.2, 5.0, 0.8, 3.85, 4.62, 4.72, 'liso', MADOS);
  rejilla(3.27, 4.93, 0.87, 3.78, 4, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 4.58, 4.63, 'liso', 0xb5652f);
  }, { margenX: 0.04, margenY: 0.04 });
  caja(4.6, 4.78, 4.08, 4.2, 4.0, 4.2, 'metal', 0x333333);

  // ================= RIGHT BLOCK FRONT =================
  ventana('frente', 5.95, 6.8, 5.75, 6.5, 5.5, { vidrio: 0x3f4a50, marco: MARR, grosor: 0.09 });
  ventanal(7.4, 9.6, 5.2, 6.5, 5.5);
  // carved timber garage doors
  function porton(a0, a1, nx) {
    caja(a0, a1, 0.05, 3.5, 5.42, 5.52, 'liso', MADOS);
    rejilla(a0 + 0.04, a1 - 0.04, 0.12, 3.45, nx, 9, (b0, b1, y0, y1, i, j) => {
      caja(b0, b1, y0, y1, 5.38, 5.43, 'liso', (i + j) % 2 ? MAD : 0xc27b38);
    }, { margenX: 0.035, margenY: 0.035 });
  }
  porton(5.4, 8.95, 8);
  porton(9.15, 10.35, 3);
  // porch roof above garage
  caja(5.3, 12.15, 3.95, 4.08, 4.25, 5.55, 'liso', BL2);
  teja(5.3, 10, 4.08, 4.15, 4.75, 5.52, true);
  cuad([5.31, 4.0, 4.2], [5.31, 4.1, 4.2], [5.31, 4.75, 5.5], [5.31, 4.0, 5.5], 'liso', BL);
  cuad([10, 4.0, 4.2], [10, 4.1, 4.2], [10, 4.75, 5.5], [10, 4.0, 5.5], 'liso', BL);
  teja(10, 12.15, 4.08, 4.15, 5.05, 8.02, true);
  cuad([12.14, 4.0, 4.2], [12.14, 4.1, 4.2], [12.14, 5.05, 8.0], [12.14, 4.0, 8.0], 'liso', BL);
  // right wing window
  ventana('frente', 10.65, 12.0, 5.1, 5.85, 8, { vidrio: 0x38464a, marco: VERDE, nx: 3, ny: 1, grosor: 0.09 });

  // patio side wall with arched green windows
  caja(11.95, 12.15, 0, 3.3, 0.4, 5.5, 'concreto', BL);
  caja(11.8, 12.15, 3.3, 3.42, 0.6, 5.5, 'liso', TEJ);
  for (let k = 0; k < 3; k++) {
    const z = 1.1 + k * 1.4;
    ventana('izq', z, z + 0.85, 1.3, 2.6, 11.95, { vidrio: 0x3c5a4c, marco: VERDE, nx: 3, ny: 4 });
    for (let s = 0; s < 4; s++) {
      const y0 = 2.6 + s * 0.08, m = 0.425 * Math.sqrt(1 - Math.pow((s + 0.5) / 4, 2));
      pano('izq', z + 0.425 - m, z + 0.425 + m, y0, y0 + 0.08, 11.93, 'liso', VERDE);
    }
  }

  // ================= ROOFS =================
  caja(0.02, 5.4, 7.1, 7.2, 3.1, 15.85, 'liso', BL2);
  canes(0.05, 5.35, 7.1, 3.12, 3.5);
  dosAguas(0.02, 5.4, 7.2, 3.05, 9, 15.85, 8.2);
  caja(5.4, 10.12, 6.8, 6.88, 5.1, 15.85, 'liso', BL2);
  canes(5.45, 10.1, 6.8, 5.12, 5.5);
  dosAguas(5.4, 10.12, 6.88, 5.05, 10, 15.85, 7.7);
  caja(10, 12.15, 5.9, 5.98, 7.65, 15.8, 'liso', BL2);
  dosAguas(10.12, 12.15, 5.98, 7.6, 11, 15.8, 6.6);
  // attic
  caja(5.6, 9.4, 6.8, 8.35, 8, 12.5, 'concreto', BL);
  ventana('frente', 8.0, 8.9, 7.65, 8.2, 8, { vidrio: VID, marco: MARR, nx: 2 });
  ventana('frente', 6.1, 6.7, 7.7, 8.2, 8, { vidrio: VID, marco: MARR });
  ventana('fondo', 6.6, 8.4, 7.65, 8.2, 12.5, { vidrio: VID, marco: MARR, nx: 3 });
  caja(5.5, 9.5, 8.3, 8.38, 7.75, 12.65, 'liso', BL2);
  dosAguas(5.5, 9.5, 8.38, 7.7, 10.2, 12.65, 8.75);
  caja(7.6, 8.6, 8.3, 9.25, 9.2, 10.4, 'concreto', BL);
  caja(7.5, 8.7, 9.25, 9.36, 9.1, 10.5, 'liso', TEJ);
  // rear roofs
  dosAguas(7.4, 12.15, 5.25, 15.8, 19.3, 22.95, 5.9);
  dosAguas(4.3, 7.4, 5.25, 18.25, 20.5, 22.95, 5.75);

  // ================= BACK AND SIDE OPENINGS =================
  ventana('fondo', 0.7, 2.2, 5.3, 6.6, 15.8, { vidrio: VID, marco: MARR, nx: 3, ny: 2 });
  ventana('fondo', 2.9, 3.9, 5.3, 6.6, 15.8, { vidrio: VID, marco: MARR, nx: 2, ny: 2 });
  ventana('fondo', 0.7, 2.8, 0.3, 2.6, 15.8, { vidrio: VID, marco: MARR, nx: 3, ny: 1 });
  ventana('fondo', 5.6, 6.9, 5.3, 6.4, 15.8, { vidrio: VID, marco: MARR, nx: 2, ny: 2 });
  for (const x of [4.9, 7.8, 10.1]) {
    ventana('fondo', x, x + 1.5, 3.4, 4.6, 22.8, { vidrio: VID, marco: MARR, nx: 3, ny: 2 });
    ventana('fondo', x, x + 1.5, 0.9, 2.2, 22.8, { vidrio: VID, marco: MARR, nx: 3, ny: 2 });
  }
  ventana('izq', 19.5, 21.2, 3.4, 4.6, 4.3, { vidrio: VID, marco: MARR, nx: 3, ny: 2 });

  // ================= STREET WALL WITH ARCHES =================
  const F0 = 0.12, F1 = 0.42;
  function arco(a0, a1, ys, yc, top) {
    const n = 14, f = t => ys + (yc - ys) * (1 - Math.pow(Math.abs(2 * t - 1), 2.4));
    for (let i = 0; i < n; i++) {
      const xa = a0 + (a1 - a0) * i / n, xb = a0 + (a1 - a0) * (i + 1) / n;
      const ya = f(i / n), yb = f((i + 1) / n);
      cuad([xa, ya, F0], [xb, yb, F0], [xb, top, F0], [xa, top, F0], 'concreto', BL);
      cuad([xa, ya, F1], [xb, yb, F1], [xb, top, F1], [xa, top, F1], 'concreto', BL);
      cuad([xa, ya, F0], [xb, yb, F0], [xb, yb, F1], [xa, ya, F1], 'liso', BL2);
    }
  }
  const T1 = 3.42, T2 = 3.82;
  caja(0.02, 0.3, 0, T1, F0, F1, 'concreto', BL);
  caja(1.6, 2.15, 0, T1, F0, F1, 'concreto', BL);
  caja(4.1, 4.6, 0, T2, F0, F1, 'concreto', BL);
  caja(8.45, 8.8, 0, T2, F0, F1, 'concreto', BL);
  caja(11.85, 12.15, 0, T2, F0, F1, 'concreto', BL);
  arco(0.3, 1.6, 2.9, 3.2, T1);
  arco(2.15, 4.1, 2.85, 3.2, T1);
  arco(4.6, 8.45, 3.15, 3.65, T2);
  arco(8.8, 11.85, 3.15, 3.65, T2);
  // tiled coping
  function copete(x0, x1, y) {
    caja(x0, x1, y - 0.02, y + 0.05, -0.12, 0.66, 'liso', BL2);
    teja(x0, x1, y + 0.05, -0.2, y + 0.3, 0.27, true);
    teja(x0, x1, y + 0.05, 0.74, y + 0.3, 0.27, true);
    caja(x0, x1, y + 0.25, y + 0.42, 0.18, 0.36, 'liso', TEJ);
  }
  copete(0.02, 4.1, T1);
  copete(4.1, 12.15, T2);

  // stone-clad plinth
  caja(1.55, 4.55, 0, 1.2, 0.05, 0.46, 'concreto', 0x8d8168);
  caja(1.55, 4.55, 1.2, 1.26, 0.03, 0.48, 'liso', 0xd2cdbf);
  caja(0.02, 0.32, 0, 1.2, 0.1, 0.46, 'concreto', 0xa89a7c);
  const PI = [0xb3a586, 0xa39679, 0xbcae92, 0x9b9079, 0xb09c78];
  const nx = 7, ny = 3;
  const px = (i, j) => 1.57 + 2.96 * i / nx + (i > 0 && i < nx ? 0.11 * Math.sin(i * 5.1 + j * 2.7) : 0);
  const py = (i, j) => 0.02 + 1.16 * j / ny + (j > 0 && j < ny ? 0.09 * Math.sin(i * 3.3 + j * 4.9) : 0);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const g = 0.012;
    cuad([px(i, j) + g, py(i, j) + g, 0.04], [px(i + 1, j) - g, py(i + 1, j) + g, 0.04],
      [px(i + 1, j + 1) - g, py(i + 1, j + 1) - g, 0.04], [px(i, j + 1) + g, py(i, j + 1) - g, 0.04],
      'concreto', PI[(i * 3 + j * 2) % 5]);
  }
  // gas meter box
  caja(3.3, 3.9, 0.22, 0.88, 0.0, 0.08, 'metal', 0xe4e4e0);
  rejilla(3.36, 3.84, 0.42, 0.82, 4, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.01, 'liso', 0x77777a);
  }, { margenX: 0.02, margenY: 0.02 });
  // house number plate
  caja(0.85, 1.15, 3.24, 3.38, 0.09, 0.13, 'metal', 0x2f5b4c);

  // ================= WROUGHT IRON =================
  const ZG = 0.25;
  function aro(cx, cy, r) {
    const n = 6, q = r * 0.7;
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n, b = (i + 1) * Math.PI * 2 / n;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), ZG], [cx + r * Math.cos(b), cy + r * Math.sin(b), ZG],
        [cx + q * Math.cos(b), cy + q * Math.sin(b), ZG], [cx + q * Math.cos(a), cy + q * Math.sin(a), ZG], 'metal', NEG);
    }
  }
  function reja(a0, a1, y0, y1, filas, hojas) {
    const n = Math.round((a1 - a0) / 0.15), w = (a1 - a0) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(a1 - 0.025, a0 + i * w);
      caja(x, x + 0.025, y0, y1 - (i % 2 ? 0.12 : 0), ZG - 0.012, ZG + 0.012, 'metal', NEG);
    }
    for (const y of [y0 + 0.02, y1 - 0.3]) caja(a0, a1, y, y + 0.04, ZG - 0.02, ZG + 0.02, 'metal', NEG);
    for (const y of filas) {
      caja(a0, a1, y - 0.14, y - 0.11, ZG - 0.02, ZG + 0.02, 'metal', NEG);
      caja(a0, a1, y + 0.11, y + 0.14, ZG - 0.02, ZG + 0.02, 'metal', NEG);
      const m = Math.max(2, Math.floor(n / 2));
      for (let i = 0; i < m; i++) aro(a0 + (a1 - a0) * (i + 0.5) / m, y, 0.11);
    }
    if (hojas === 2) {
      const c = (a0 + a1) / 2;
      caja(c - 0.04, c + 0.04, y0, y1, ZG - 0.03, ZG + 0.03, 'metal', NEG);
    }
  }
  reja(0.3, 1.6, 0.06, 2.95, [0.75, 2.3], 1);
  reja(2.15, 4.1, 1.24, 2.9, [1.5], 1);
  reja(4.6, 8.45, 0.06, 3.2, [0.8, 2.35], 2);
  reja(8.8, 11.85, 0.06, 3.2, [0.8, 2.35], 2);
  // lock plates
  caja(0.45, 1.0, 1.45, 1.85, 0.2, 0.29, 'metal', 0x18181a);
  caja(5.93, 7.12, 1.4, 2.02, 0.19, 0.3, 'metal', 0x18181a);
  caja(9.73, 10.92, 1.4, 2.02, 0.19, 0.3, 'metal', 0x18181a);
}
