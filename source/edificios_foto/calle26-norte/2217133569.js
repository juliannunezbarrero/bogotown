export const medidas = { ancho: 14.1, fondo: 25.5, alto: 3.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd5, CREMA = 0xc4c0b2, OSCURO = 0x34363a, NAVY = 0x25235a;
  const VID = 0x46525a, MARCO = 0xb9b8b0;
  const XI = 0.9, XD = 11.7, ZF = 0.3, ZB = 25.0;
  const H1 = 2.42, H2 = 2.97, H3 = 3.55;

  // ---------- Massing ----------
  caja(XI, XD, 0, H2, ZF, 23.1, 'liso', CREMA);
  caja(1.2, XD, 0, H2, 23.1, ZB, 'liso', CREMA);
  // front mural wall, reaching the left corner
  caja(0.45, XD, 0, H1, ZF - 0.05, ZF + 0.25, 'liso', 0x4f8a55);
  // white perimeter walls on the right and back
  caja(XD, XD + 0.08, 0, H1, ZF, ZB, 'liso', BLANCO);
  caja(1.2, XD, 0, H1, ZB, ZB + 0.08, 'liso', BLANCO);

  // ---------- Roof slab with deep fascia ----------
  caja(0.03, 12.45, H2, H3, 0.03, 23.35, 'liso', 0xe4e2db);
  caja(0.85, 12.45, H2, H3, 23.35, 25.35, 'liso', 0xe4e2db);
  caja(0.01, 12.48, H3, H3 + 0.06, 0.01, 23.38, 'metal', 0x96968f);
  caja(0.83, 12.48, H3, H3 + 0.06, 23.38, 25.37, 'metal', 0x96968f);
  for (let i = 0; i < 40; i++) {
    const z = 0.35 + i * 0.63;
    caja(z > 23.2 ? 0.9 : 0.06, 12.42, H3 + 0.06, H3 + 0.1, z, z + 0.08, 'metal', 0xa7a7a0);
  }

  // ---------- Painted fascia: slanted colour bands ----------
  const bandas = [
    [0.03, 0x4c7a40], [1.2, 0x7fa056], [2.2, 0x55823f], [3.3, 0x8fae62],
    [4.2, 0xc9a873], [5.0, 0x5d8d48], [5.7, 0x2f57a8], [6.4, 0xcdb894],
    [7.2, 0xb8574c], [7.9, 0x6f9a58], [8.6, 0xc06a58], [9.3, 0x3560b0],
    [10.2, 0x6d9ac6], [11.0, 0x35509a], [11.6, 0xb6b44a], [12.45, 0]
  ];
  for (let i = 0; i < bandas.length - 1; i++) {
    const a = bandas[i][0], b = bandas[i + 1][0];
    const da = i === 0 ? 0 : 0.55, db = i === bandas.length - 2 ? 0 : 0.55;
    cuad([a, H2, 0.015], [b, H2, 0.015], [b - db, H3, 0.015], [a - da, H3, 0.015], 'liso', bandas[i][1]);
  }

  // ---------- Mural helpers ----------
  const P = (cara, a, y, d) => cara === 'frente' ? [a, y, ZF - 0.05 - d] : [XD + 0.08 + d, y, a];
  const q = (cara, d, c, a, b, e, f) =>
    cuad(P(cara, a[0], a[1], d), P(cara, b[0], b[1], d), P(cara, e[0], e[1], d), P(cara, f[0], f[1], d), 'liso', c);
  const disco = (cara, a, y, r, d, c) => {
    const k = r * 0.414;
    q(cara, d, c, [a - k, y - r], [a + k, y - r], [a + r, y - k], [a - r, y - k]);
    q(cara, d, c, [a - r, y - k], [a + r, y - k], [a + r, y + k], [a - r, y + k]);
    q(cara, d, c, [a - r, y + k], [a + r, y + k], [a + k, y + r], [a - k, y + r]);
  };

  // ---------- Front mural ----------
  const F = 'frente';
  const fondoM = [
    [0.45, 1.7, 0x4d8b4a], [1.7, 3.2, 0x3f7f6c], [3.2, 4.6, 0x4f97a8], [4.6, 6.0, 0x5d9a63],
    [6.0, 7.4, 0x4a86a5], [7.4, 8.8, 0x739f55], [8.8, 10.2, 0xc98a45], [10.2, 11.7, 0x4b8d56]
  ];
  for (const m of fondoM) pano(F, m[0], m[1], 0, H1, ZF - 0.06, 'liso', m[2]);
  // rays in the upper part
  const rayos = [0xd8a23f, 0xc65a48, 0xdcc9a0, 0x7e5a9c, 0xd9824a, 0x4d77bd, 0xc94f55, 0xe0b750, 0x5a9fc4, 0xd77a3f];
  for (let i = 0; i < 10; i++) {
    const a = 2.9 + i * 0.84;
    q(F, 0.02, rayos[i], [a + 0.15, 1.45], [a + 0.5, 1.35], [a + 0.95, 2.4], [a + 0.1, 2.4]);
  }
  // foliage along the base
  for (let i = 0; i < 18; i++) {
    const a = 0.6 + i * 0.6, h = 0.45 + (i * 7 % 5) * 0.09;
    q(F, 0.022, [0x2f6b3b, 0x83ad4c, 0x2c7068][i % 3], [a, 0.02], [a + 0.5, 0.02], [a + 0.38, h], [a + 0.12, h + 0.1]);
  }
  // flowers and circles
  const flores = [
    [2.0, 2.0, 0.27, 0xd6647a], [3.6, 0.6, 0.33, 0x6db4c9], [4.0, 2.08, 0.26, 0xe3bd4b],
    [5.8, 2.05, 0.3, 0xd34f45], [6.0, 0.55, 0.3, 0x8c67a8], [7.8, 1.95, 0.27, 0xe6d9ae],
    [9.75, 1.6, 0.4, 0xdf8b35], [10.6, 0.85, 0.4, 0x3f6fb5], [11.15, 1.8, 0.32, 0xe0bd48], [9.8, 0.5, 0.28, 0xc95b50]
  ];
  for (const f of flores) {
    disco(F, f[0], f[1], f[2], 0.028, f[3]);
    disco(F, f[0], f[1], f[2] * 0.45, 0.034, 0xeee3b8);
  }
  // girl with long hair at the left corner
  disco(F, 1.12, 1.55, 0.44, 0.03, 0x6b2f35);
  q(F, 0.03, 0x6b2f35, [0.6, 0.45], [1.3, 0.55], [1.52, 1.5], [0.7, 1.5]);
  disco(F, 1.2, 1.5, 0.25, 0.036, 0xd9a585);
  q(F, 0.036, 0x8a5aa0, [0.85, 0.05], [1.65, 0.05], [1.45, 0.95], [1.0, 0.95]);
  // painted board
  pano(F, 6.35, 7.65, 0.08, 0.55, ZF - 0.085, 'liso', 0xe0c559);
  pano(F, 6.45, 7.55, 0.15, 0.48, ZF - 0.09, 'liso', 0x6fa6b6);

  // U N A L letters, pale outline behind navy strokes
  const trazo = (pts, desp, d, c) => q(F, d, c,
    [pts[0] - desp, pts[1] - desp], [pts[2] + desp, pts[3] - desp],
    [pts[4] + desp, pts[5] + desp], [pts[6] - desp, pts[7] + desp]);
  const L0 = 0.72, L1 = 1.98;
  const trazos = [
    // U
    [2.0, L0 + 0.15, 2.28, L0 + 0.15, 2.28, L1, 2.0, L1],
    [2.85, L0 + 0.15, 3.13, L0 + 0.15, 3.13, L1, 2.85, L1],
    [2.15, L0, 2.98, L0, 3.13, L0 + 0.28, 2.0, L0 + 0.28],
    // N
    [4.15, L0, 4.43, L0, 4.43, L1, 4.15, L1],
    [5.1, L0, 5.38, L0, 5.38, L1, 5.1, L1],
    [5.05, L0, 5.38, L0, 4.48, L1, 4.15, L1],
    // A
    [6.25, L0, 6.55, L0, 7.02, L1, 6.72, L1],
    [7.2, L0, 7.5, L0, 7.02, L1, 6.72, L1],
    [6.5, L0 + 0.32, 7.25, L0 + 0.32, 7.2, L0 + 0.54, 6.55, L0 + 0.54],
    // L
    [8.3, L0, 8.58, L0, 8.58, L1, 8.3, L1],
    [8.3, L0, 9.2, L0, 9.2, L0 + 0.27, 8.3, L0 + 0.27]
  ];
  for (const t of trazos) trazo(t, 0.05, 0.042, 0x8fb7cf);
  for (const t of trazos) trazo(t, 0, 0.05, NAVY);

  // ---------- Front clerestory ----------
  caja(0.45, XD, H1, H1 + 0.05, ZF - 0.07, ZF + 0.25, 'liso', 0xb5b1a3);
  caja(0.45, XI, H1, H2, ZF, ZF + 0.25, 'liso', CREMA);
  rejilla(0.6, 11.6, H1 + 0.07, H2 - 0.03, 9, 1, (a0, a1, y0, y1, i) => {
    if (i === 6) pano(F, a0, a1, y0, y1, ZF - 0.01, 'liso', 0xcac5b4);
    else ventana(F, a0, a1, y0, y1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.04, nx: 2});
  }, {margenX: 0.05, margenY: 0});

  // ---------- Left side: staggered white walls and recesses ----------
  const muros = [[ZF + 0.25, 5.4], [6.4, 10.4], [11.6, 14.6], [18.0, 20.8]];
  for (const m of muros) {
    caja(0.45, XI, 0, H1, m[0], m[1], 'liso', BLANCO);
  }
  pano('izq', 20.8, 23.1, 0, H1, XI - 0.01, 'liso', 0xd2d0c8);
  // dark doors in the narrow recesses
  pano('izq', 5.4, 6.4, 0, H1, XI - 0.01, 'liso', 0x8a8983);
  caja(XI - 0.06, XI, 0, 2.15, 5.5, 6.3, 'metal', OSCURO);
  pano('izq', 10.4, 11.6, 0, H1, XI - 0.01, 'liso', 0xa8a69e);
  caja(XI - 0.06, XI, 0, 2.15, 10.6, 11.4, 'metal', 0x55575a);
  // main entrance: glazed doors with white grilles
  pano('izq', 14.6, 18.0, 0, H1, XI - 0.01, 'liso', 0xcfcdc5);
  ventana('izq', 14.75, 16.1, 0.06, 2.25, XI - 0.01, {vidrio: 0x3c4448, marco: 0xe8e7e2, grosor: 0.08, nx: 5, ny: 8});
  ventana('izq', 16.4, 17.75, 0.06, 2.25, XI - 0.01, {vidrio: 0x3c4448, marco: 0xe8e7e2, grosor: 0.08, nx: 5, ny: 8});
  // side clerestory
  rejilla(0.7, 23.0, H1 + 0.05, H2 - 0.03, 18, 1, (a0, a1, y0, y1, i) => {
    if (i === 3 || i === 6) {
      pano('izq', a0, a1, y0, y1, XI - 0.01, 'liso', 0x9d9b91);
      for (let k = 1; k < 5; k++) {
        const y = y0 + (y1 - y0) * k / 5;
        caja(XI - 0.05, XI, y, y + 0.025, a0, a1, 'metal', 0xc3c1b8);
      }
    } else ventana('izq', a0, a1, y0, y1, XI, {vidrio: VID, marco: 0xcfcdc5, grosor: 0.045, saliente: 0.04, nx: 2});
  }, {margenX: 0.04, margenY: 0});

  // black line graffiti on the white walls
  const linea = (z0, y0, z1, y1, g) => {
    const dz = z1 - z0, dy = y1 - y0, l = Math.sqrt(dz * dz + dy * dy);
    const nz = -dy / l * g, ny = dz / l * g;
    cuad([0.435, y0 - ny, z0 - nz], [0.435, y1 - ny, z1 - nz], [0.435, y1 + ny, z1 + nz], [0.435, y0 + ny, z0 + nz], 'liso', 0x25252a);
  };
  const garabato = (z, y, r, n, s) => {
    for (let i = 0; i < n; i++) {
      const t0 = i * 2.4 + s, t1 = (i + 1) * 2.4 + s;
      const r0 = r * (0.55 + 0.45 * ((i * 3 + 1) % 4) / 3), r1 = r * (0.55 + 0.45 * ((i * 3 + 4) % 4) / 3);
      linea(z + Math.cos(t0) * r0, y + Math.sin(t0) * r0, z + Math.cos(t1) * r1, y + Math.sin(t1) * r1, 0.02);
    }
  };
  garabato(1.6, 1.5, 0.42, 9, 0.3);
  garabato(3.5, 0.62, 0.5, 12, 1.1);
  garabato(4.5, 1.75, 0.35, 8, 2.0);
  garabato(7.5, 1.7, 0.36, 9, 0.8);
  garabato(9.4, 0.7, 0.42, 9, 1.7);
  garabato(9.2, 1.7, 0.3, 7, 0.1);
  garabato(13.0, 1.65, 0.6, 14, 0.5);

  // ---------- Right side: pastel mural and clerestory ----------
  const D = 'der';
  const pastel = [0x5f9a58, 0xd9b84e, 0x6fa9c8, 0xd9d6ca, 0xc97a68, 0x7fb6cf, 0xe0d8c0, 0x5b84bb, 0xd99a5b, 0xa9c4a0, 0xcf6f78, 0x86bdd0];
  const n = 20, paso = (ZB - 0.4) / n;
  for (let i = 0; i < n; i++) {
    const a = 0.35 + i * paso, b = a + paso;
    const s0 = i === 0 ? 0 : 0.3, s1 = i === n - 1 ? 0 : 0.3;
    q(D, 0.012, pastel[i % 12], [a, 0.02], [b, 0.02], [b - s1, H1 - 0.02], [a - s0, H1 - 0.02]);
    const c = Math.min(b, 24.3);
    disco(D, c, 0.75 + (i * 5 % 4) * 0.3, 0.3 + (i % 3) * 0.1, 0.022, pastel[(i * 5 + 4) % 12]);
    if (i % 2 === 0) disco(D, c, 0.75 + (i * 5 % 4) * 0.3, 0.17, 0.03, pastel[(i * 7 + 3) % 12]);
  }
  rejilla(0.6, 24.8, H1 + 0.05, H2 - 0.03, 18, 1, (a0, a1, y0, y1) => {
    ventana(D, a0, a1, y0, y1, XD, {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.04, nx: 2});
  }, {margenX: 0.05, margenY: 0});

  // ---------- Back ----------
  rejilla(1.5, 11.4, H1 + 0.05, H2 - 0.03, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.04, nx: 2});
  }, {margenX: 0.05, margenY: 0});
  caja(5.6, 6.6, 0, 2.15, ZB + 0.08, ZB + 0.13, 'metal', 0x6c6e70);
}
