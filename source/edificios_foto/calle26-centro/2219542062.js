export const medidas = { ancho: 12, fondo: 135.7, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeece6, CREMA = 0xd9d3c4, PIEDRA = 0xcfc8b8, OSCURO = 0x2b2a28;
  const ACERO = 0x45423e, TEJA = 0xa8694c, LONA = 0xaaa69b, LONAINT = 0xb5a88f;
  // pavilion front, pavilion back (full depth of the lot), canopy back (front part only)
  const zF = 1.2, zB = 135.5, zC = 34;

  // ---------- Pavilion: plinth, niche core, entablature ----------
  caja(1.1, 10.9, 0, 0.2, zF - 0.2, zB + 0.2, 'concreto', 0xa39c8e);
  caja(2.9, 9.1, 0.2, 3.15, 3.2, zB - 2, 'liso', CREMA);
  caja(1.3, 10.7, 3.15, 3.65, zF, zB, 'liso', BLANCO);
  caja(1.0, 11.0, 3.65, 3.8, zF - 0.2, zB + 0.2, 'liso', 0xf4f2ec);

  // Columns with base and capital
  function columna(x0, x1, z0, z1) {
    caja(x0, x1, 0.2, 3.15, z0, z1, 'liso', BLANCO);
    caja(x0 - 0.06, x1 + 0.06, 0.2, 0.45, z0 - 0.06, z1 + 0.06, 'liso', PIEDRA);
    caja(x0 - 0.06, x1 + 0.06, 2.95, 3.15, z0 - 0.06, z1 + 0.06, 'liso', 0xf4f2ec);
  }
  const frentes = [[1.4, 2.1], [3.9, 4.6], [7.4, 8.1], [9.9, 10.6]];
  for (const [a, b] of frentes) {
    columna(a, b, zF + 0.05, zF + 0.6);
    columna(a, b, zB - 0.6, zB - 0.05);
    pano('frente', (a + b) / 2 - 0.03, (a + b) / 2 + 0.03, 0.45, 2.95, zF + 0.04, 'liso', 0xb9b4a9);
  }
  const nCol = 47, paso = (zB - zF - 0.65) / nCol;
  for (let i = 1; i < nCol; i++) {
    const z = zF + 0.05 + i * paso;
    columna(1.4, 1.95, z, z + 0.55);
    columna(10.05, 10.6, z, z + 0.55);
  }

  // Recessed front: dark bays and the central wall of burial niches
  ventana('frente', 2.95, 4.5, 0.25, 3.1, 3.18, {vidrio: 0x34332f, marco: PIEDRA, nx: 2, ny: 1});
  ventana('frente', 7.5, 9.05, 0.25, 3.1, 3.18, {vidrio: 0x34332f, marco: PIEDRA, nx: 2, ny: 1});
  pano('frente', 4.5, 7.5, 0.2, 3.15, 3.17, 'vidrio', 0x3a3732);
  rejilla(4.55, 7.45, 0.25, 3.1, 9, 7, (a0, a1, y0, y1, i, j) => {
    caja(a0, a1, y0, y1, 3.06, 3.2, 'liso', (i * 3 + j * 5) % 4 === 0 ? 0xc3b99f : 0xe0d8c3);
  }, {margenX: 0.035, margenY: 0.045});

  // Niches along both sides (finer near the street, coarser further back) and the back
  for (const lado of ['izq', 'der']) {
    const p = lado === 'izq' ? 2.88 : 9.12;
    const nicho = (a0, a1, y0, y1, i, j) => {
      pano(lado, a0, a1, y0, y1, p, 'liso', (i * 5 + j * 3) % 7 === 0 ? 0xb3a88f : 0x5d574d);
    };
    rejilla(3.4, 30.8, 0.35, 3.05, 44, 5, nicho, {margenX: 0.07, margenY: 0.06});
    rejilla(30.8, zB - 2.2, 0.35, 3.05, 82, 5, nicho, {margenX: 0.09, margenY: 0.06});
  }
  rejilla(3.1, 8.9, 0.35, 3.05, 10, 5, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, zB - 1.98, 'liso', 0x5d574d);
  }, {margenX: 0.06, margenY: 0.06});

  // ---------- Pediments and tiled gable roof ----------
  const yE = 3.8, yA = 6.0;
  function fronton(z, zc) {
    const yM = (yE + yA) / 2;
    for (const s of [-1, 1]) {
      const xe = 6 + s * 5, xm = 6 + s * 2.5;
      cuad([xe, yE, z], [6, yE, z], [6, yA, z], [xm, yM, z], 'liso', BLANCO);
      // raking cornice: face and soffit
      cuad([xe, yE, zc], [6, yA - 0.2, zc], [6, yA + 0.02, zc], [xe, yE + 0.02, zc], 'liso', 0xf6f4ef);
      cuad([xe, yE, zc], [6, yA - 0.2, zc], [6, yA - 0.2, z], [xe, yE, z], 'liso', 0xd2cdc2);
    }
  }
  fronton(zF, zF - 0.2);
  fronton(zB, zB + 0.2);
  for (const s of [-1, 1]) {
    cuad([6 + s * 5, yE + 0.02, zF - 0.2], [6, yA + 0.02, zF - 0.2],
         [6, yA + 0.02, zB + 0.2], [6 + s * 5, yE + 0.02, zB + 0.2], 'ladrillo', TEJA);
  }
  caja(5.88, 6.12, yA - 0.08, yA + 0.08, zF - 0.1, zB + 0.1, 'liso', 0x96593f);

  // Oculus
  function oculo(z, dir) {
    const cy = 4.86, n = 16, r = 0.42, R = 0.54;
    const pt = (i, q, zz) => {
      const t = i * 2 * Math.PI / n;
      return [6 + q * Math.cos(t), cy + q * Math.sin(t), zz];
    };
    for (let i = 0; i < n; i++) {
      cuad(pt(i, r, z + dir * 0.06), pt(i + 1, r, z + dir * 0.06),
           pt(i + 1, R, z + dir * 0.06), pt(i, R, z + dir * 0.06), 'liso', 0xc9c5bb);
      cuad(pt(i, R, z), pt(i + 1, R, z), pt(i + 1, R, z + dir * 0.06), pt(i, R, z + dir * 0.06), 'liso', 0xb5b1a7);
    }
    for (let i = 0; i < n; i += 2) {
      cuad([6, cy, z + dir * 0.03], pt(i, r, z + dir * 0.03), pt(i + 1, r, z + dir * 0.03),
           pt(i + 2, r, z + dir * 0.03), 'vidrio', 0x25272a);
    }
    const za = z + dir * 0.05;
    caja(5.97, 6.03, cy - 0.41, cy + 0.41, Math.min(z, za), Math.max(z, za), 'metal', 0x6b5548);
    // triangular vents
    for (const s of [-1, 1]) {
      const v = z + dir * 0.02;
      cuad([6 + s * 2.1, 4.38, v], [6 + s * 1.3, 4.38, v], [6 + s * 1.3, 4.7, v],
           [6 + s * 1.7, 4.54, v], 'liso', OSCURO);
    }
  }
  oculo(zF, -1);
  oculo(zB, 1);
  aviso('frente', 3.3, 8.7, 3.88, 4.27, zF - 0.02, 'LA VIDA ES SAGRADA', {fondo: BLANCO, tinta: 0x3d3b3a});

  // ---------- Large faceted canopy over the front part of the pavilion ----------
  const arco = [[0, 3.8], [1.7, 5.9], [3.6, 7.3], [6, 8.2], [8.4, 7.3], [10.3, 5.9], [12, 3.8]];
  const interior = [[0.16, 3.72], [1.8, 5.76], [3.66, 7.14], [6, 8.02], [8.34, 7.14], [10.2, 5.76], [11.84, 3.72]];
  const cuerda = [[0.3, 3.6], [2.0, 5.42], [3.78, 6.76], [6, 7.58], [8.22, 6.76], [10.0, 5.42], [11.7, 3.6]];
  const P = (q, z) => [q[0], q[1], z];
  for (let i = 0; i < 6; i++) {
    const a = arco[i], b = arco[i + 1], c = interior[i], d = interior[i + 1];
    cuad(P(a, 0.45), P(b, 0.45), P(b, zC), P(a, zC), 'liso', LONA);
    cuad(P(a, 0), P(b, 0), P(b, 0.45), P(a, 0.45), 'liso', 0xf0efeb);
    cuad(P(c, 0), P(d, 0), P(d, zC), P(c, zC), 'liso', LONAINT);
    cuad(P(a, 0), P(b, 0), P(d, 0), P(c, 0), 'liso', 0xf5f4f0);
    cuad(P(a, zC), P(b, zC), P(d, zC), P(c, zC), 'liso', 0xe4e2dc);
  }
  // lower edges of the membrane
  caja(0, 0.2, 3.66, 3.82, 0, zC, 'metal', 0x8b877e);
  caja(11.8, 12, 3.66, 3.82, 0, zC, 'metal', 0x8b877e);

  // Steel trusses
  function barra(p, q, z, g) {
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    cuad([p[0] - nx, p[1] - ny, z], [q[0] - nx, q[1] - ny, z],
         [q[0] + nx, q[1] + ny, z], [p[0] + nx, p[1] + ny, z], 'metal', ACERO);
    cuad([p[0] - nx, p[1] - ny, z], [q[0] - nx, q[1] - ny, z],
         [q[0] - nx, q[1] - ny, z + g], [p[0] - nx, p[1] - ny, z + g], 'metal', ACERO);
  }
  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const nT = 7;
  for (let k = 0; k < nT; k++) {
    const z = 0.6 + k * (zC - 1.0) / (nT - 1);
    for (let i = 0; i < 6; i++) {
      const a = interior[i], b = interior[i + 1], c = cuerda[i], d = cuerda[i + 1];
      barra(a, b, z, 0.09);
      barra(c, d, z, 0.09);
      barra(a, c, z, 0.06);
      const n = 4;
      for (let j = 0; j < n; j++) {
        const t0 = j / n, t1 = (j + 1) / n;
        if (j % 2 === 0) barra(mezcla(a, b, t0), mezcla(c, d, t1), z, 0.05);
        else barra(mezcla(c, d, t0), mezcla(a, b, t1), z, 0.05);
      }
    }
    // posts carrying the canopy
    caja(0.12, 0.28, 0, 3.7, z, z + 0.16, 'metal', ACERO);
    caja(11.72, 11.88, 0, 3.7, z, z + 0.16, 'metal', ACERO);
  }
  // Longitudinal purlins
  for (let i = 1; i < 6; i++) {
    const q = interior[i];
    caja(q[0] - 0.05, q[0] + 0.05, q[1] - 0.16, q[1] + 0.01, 0.1, zC - 0.1, 'metal', ACERO);
  }

  // ---------- Front enclosure: stone pillars and iron railing ----------
  caja(0, 12, 0, 0.35, 0, 0.35, 'concreto', 0xa9a08d);
  for (const [a, b] of [[0.02, 0.58], [11.42, 11.98]]) {
    caja(a, b, 0.35, 3.5, 0.0, 0.5, 'concreto', 0xd8d1c1);
    caja(a - 0.02, b + 0.02, 3.5, 3.66, 0, 0.54, 'concreto', 0xe4dfd2);
    for (let j = 1; j < 7; j++) {
      pano('frente', a, b, 0.35 + j * 0.45, 0.37 + j * 0.45, -0.01, 'liso', 0xa39b8b);
    }
  }
  baranda('frente', 0.58, 11.42, 0.35, 0.15, {alto: 2.8, color: 0x5b5851, cada: 0.17});
  caja(0.58, 11.42, 0.5, 0.55, 0.12, 0.18, 'metal', 0x5b5851);
  caja(0.58, 11.42, 0.95, 1.0, 0.12, 0.18, 'metal', 0x5b5851);
  caja(0.58, 11.42, 2.75, 2.8, 0.12, 0.18, 'metal', 0x5b5851);
  // ornamental lower band
  const nO = 24, wO = (11.42 - 0.58) / nO;
  for (let i = 0; i < nO; i++) {
    const x = 0.58 + i * wO;
    cuad([x, 0.54, 0.13], [x + 0.04, 0.54, 0.13], [x + wO, 0.96, 0.13], [x + wO - 0.04, 0.96, 0.13], 'metal', 0x5b5851);
    cuad([x + wO - 0.04, 0.54, 0.13], [x + wO, 0.54, 0.13], [x + 0.04, 0.96, 0.13], [x, 0.96, 0.13], 'metal', 0x5b5851);
  }
  // paired dark gate posts
  for (const x of [4.15, 4.42]) {
    caja(x, x + 0.12, 0.35, 3.45, 0.1, 0.22, 'metal', 0x4b4b4a);
  }
}
