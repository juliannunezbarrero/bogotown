export const medidas = { ancho: 79.4, fondo: 36.2, alto: 66.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0x605e57, STONE2 = 0x6d6a61, STONE3 = 0x54534e, LINE = 0x96948c;
  const PANEL = 0xb6b5c0, DARK = 0x3b3f47, COL = 0x8f8c86, SOFFIT = 0x85847f;
  const GLASS = [0x6c8796, 0x5f7b8c, 0x7893a0, 0x587284];
  const BLIND = [0x9db0b3, 0x8ea5ab, 0xa9b8b8];
  const NF = 14, FH = 3.9, WH = 2.4, Y0 = 6.2, Y1 = 8.4, ROOF = 63, TOP = 64.4;
  const curva = x => 0.3 + (x - 28) * (x - 28) * 0.00482;

  // ---- plan outline: convex curved front, then the oblique right flank
  const P = [], NS = 22, XA = 9, XB = 74;
  for (let i = 0; i <= NS; i++) {
    const x = XA + (XB - XA) * i / NS;
    P.push([x, curva(x)]);
  }
  const zc = curva(XB);
  for (let i = 1; i <= 3; i++) P.push([XB + 5 * i / 3, zc + (17 - zc) * i / 3]);
  const n = P.length - 1;
  const segN = [];
  for (let i = 0; i < n; i++) {
    const dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1];
    const l = Math.sqrt(dx * dx + dz * dz);
    segN.push([dz / l, -dx / l]);
  }
  const V = [];
  for (let i = 0; i <= n; i++) {
    const a = segN[Math.max(0, i - 1)], b = segN[Math.min(n - 1, i)];
    const sx = a[0] + b[0], sz = a[1] + b[1], m = 2 / (sx * sx + sz * sz);
    V.push([sx * m, sz * m]);
  }
  const off = (i, d) => [P[i][0] + V[i][0] * d, P[i][1] + V[i][1] * d];
  const q = (i, t, d) => {
    const a = off(i, d), b = off(i + 1, d);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  // vertical panel following the outline
  const muro = (i, t0, t1, d, ya, yb, mat, c) => {
    const a = q(i, t0, d), b = q(i, t1, d);
    cuad([a[0], ya, a[1]], [b[0], ya, b[1]], [b[0], yb, b[1]], [a[0], yb, a[1]], mat, c);
  };
  // horizontal strip between two offsets
  const losa = (i, d0, d1, y, mat, c) => {
    const a = off(i, d0), b = off(i + 1, d0), e = off(i + 1, d1), f = off(i, d1);
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [e[0], y, e[1]], [f[0], y, f[1]], mat, c);
  };

  // ---- solid volumes
  caja(9, 71.5, 0, ROOF, 17, 29.5, 'liso', 0x9a9aa0);          // main body
  caja(0, 9, 0, 66.5, 0.8, 9, 'concreto', STONE);              // tall stone slab, front left
  caja(2.2, 9, 0, 61.5, 9, 12.5, 'liso', 0x45474a);            // recessed balcony stack
  caja(0, 9, 0, 62, 12.5, 25, 'concreto', STONE);              // lower stone volume behind
  caja(71.5, 79.2, 0, 65.5, 17, 29.5, 'concreto', STONE);      // stone wall, right side

  // ---- curved curtain wall
  for (let i = 0; i < n; i++) {
    muro(i, 0, 1, 0, Y0, Y1, 'liso', PANEL);
    muro(i, 0, 1, 0.02, 7.28, 7.32, 'liso', 0x777a84);
    for (let f = 0; f < NF; f++) {
      const y = Y1 + f * FH, h = (i * 7 + f * 5 + ((i * f) % 3)) % 11;
      muro(i, 0, 1, -0.1, y, y + WH, 'vidrio', GLASS[(i * 3 + f * 5 + ((i * f) % 4)) % 4]);
      if (h < 4) {
        const t = h % 2 ? 0.5 : 0;
        muro(i, t, t + 0.5, -0.07, y + (h === 2 ? 0.1 : 1.0), y + WH, 'vidrio', BLIND[h % 3]);
      }
      muro(i, 0, 1, 0, y + WH, f === NF - 1 ? TOP : y + FH, 'liso', PANEL);
      muro(i, 0, 1, 0.3, y - 0.12, y + 0.08, 'metal', DARK);
      losa(i, -0.1, 0.3, y - 0.12, 'metal', DARK);
      muro(i, 0, 1, 0.22, y + WH - 0.06, y + WH + 0.1, 'metal', 0x50545d);
      losa(i, -0.1, 0.22, y + WH - 0.06, 'metal', DARK);
    }
    // continuous vertical joints / mullions
    muro(i, 0, 0.024, 0.02, Y0, TOP, 'metal', 0x858b95);
    muro(i, 0.488, 0.512, 0.02, Y0, TOP, 'metal', 0x858b95);
    // soffit and roof out to the curve
    const a = P[i], b = P[i + 1];
    cuad([a[0], Y0, a[1]], [b[0], Y0, b[1]], [b[0], Y0, 17.5], [a[0], Y0, 17.5], 'liso', SOFFIT);
    cuad([a[0], ROOF + 0.03, a[1]], [b[0], ROOF + 0.03, b[1]], [b[0], ROOF + 0.03, 17.5], [a[0], ROOF + 0.03, 17.5], 'concreto', 0x8b8b88);
    // recessed ground floor glazing
    muro(i, 0, 1, -5, 0, Y0, 'vidrio', i % 3 ? 0x2c3439 : 0x353f45);
    muro(i, 0, 0.04, -4.95, 0, Y0, 'metal', 0x4b4f52);
    muro(i, 0, 1, -4.94, 3.1, 3.3, 'metal', 0x565a5c);
  }

  // ---- ground floor columns
  for (const x of [14, 23.5, 33, 42.5, 52, 61.5]) {
    const z = curva(x) + 1;
    caja(x - 0.85, x + 0.85, 0, Y0, z, z + 1.5, 'concreto', COL);
    for (const y of [1.5, 3, 4.5]) pano('frente', x - 0.85, x + 0.85, y, y + 0.04, z - 0.02, 'liso', 0x66645f);
  }
  const cx = 71, cz = curva(71) + 1.9, R = 0.95;
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6, b = (k + 1) * Math.PI / 6;
    const ax = cx + R * Math.cos(a), az = cz + R * Math.sin(a);
    const bx = cx + R * Math.cos(b), bz = cz + R * Math.sin(b);
    cuad([ax, 0, az], [bx, 0, bz], [bx, Y0, bz], [ax, Y0, az], 'concreto', COL);
  }

  // ---- white entrance canopies
  for (const [a, b] of [[12, 22.4], [22.9, 32.4], [32.9, 42.2], [42.7, 51.7]]) {
    const z = curva((a + b) / 2);
    caja(a, b, 5.15, 5.4, z - 1.1, z + 5.6, 'liso', 0xd3d5d4);
    caja(a + 0.3, b - 0.3, 5.02, 5.15, z - 0.7, z + 5.4, 'metal', 0x8d9294);
  }
  // main entrance vestibule
  caja(15.5, 21.5, 0, 3.4, 4.4, 8, 'metal', 0x4a4e50);
  ventana('frente', 15.7, 21.3, 0.05, 3.2, 4.38, {vidrio: 0x3c4a50, marco: 0x8b9092, nx: 4, ny: 1});

  // restaurant front and dark terrace beam
  caja(53.6, 60, 3.2, 5, 8.2, 11, 'liso', 0x23211f);
  aviso('frente', 55.2, 59.8, 3.5, 4.6, 8.17, 'EL CORRAL', {fondo: 0x23211f, tinta: 0xc0392b});
  pano('frente', 53.8, 55, 3.4, 4.8, 8.17, 'liso', 0xb98232);
  caja(62.5, 70, 4.5, 4.8, 8.4, 16, 'metal', 0x35302c);

  // ---- stone cladding: pale courses and varied slabs
  for (let f = 0; f < 15; f++) {
    const y = Y1 + f * FH - 0.4;
    pano('frente', 0, 9, y, y + 0.16, 0.78, 'liso', LINE);
    pano('izq', 0.8, 9, y, y + 0.16, -0.02 + 0.01, 'liso', LINE);
    if (y < 61.5) pano('izq', 12.5, 25, y, y + 0.16, -0.01, 'liso', LINE);
    pano('der', 17, 29.5, y, y + 0.16, 79.22, 'liso', LINE);
  }
  rejilla(0, 9, 0.5, 65.5, 6, 50, (a0, a1, y0, y1, i, j) => {
    const h = (i * 7 + j * 5 + ((i * j) % 4)) % 13;
    if (h < 3) pano('frente', a0, a1, y0, y1, 0.79, 'concreto', h === 1 ? STONE3 : STONE2);
  }, {margenX: 0.03, margenY: 0.03});
  aviso('frente', 6.6, 8.5, 3.6, 4.4, 0.76, '7-15', {fondo: 0x605e57, tinta: 0xc9c7bf});
  // dark shadow joint between the slab and the curtain wall
  pano('der', 0.8, 2.1, Y0, 66, 9.02, 'liso', 0x3d3d3b);

  // ---- balconies in the left side slot
  for (let f = 0; f < NF; f++) {
    const y = Y1 + f * FH - 0.4;
    if (y + 1.5 > 61.5) continue;
    caja(0.4, 2.2, y - 0.3, y, 9, 12.5, 'concreto', 0x9a9a96);
    pano('izq', 9.2, 12.3, y, y + 2.5, 2.17, 'vidrio', 0x4d626e);
    baranda('izq', 9.05, 12.45, y, 0.5, {alto: 1.05, color: 0xa5abad, vidrio: 0x9fb4ba});
  }

  // ---- back facade: the same horizontal bands
  for (let f = 0; f < NF; f++) {
    const y = Y1 + f * FH;
    pano('fondo', 9.5, 71, y, y + WH, 29.53, 'vidrio', GLASS[f % 4]);
    caja(9, 71.5, y - 0.12, y + 0.08, 29.5, 29.75, 'metal', DARK);
    if (y + WH < 61.5) pano('fondo', 1.2, 7.8, y, y + WH, 25.03, 'vidrio', GLASS[(f + 1) % 4]);
  }
  for (let i = 1; i < 40; i++) {
    const x = 9.5 + 61.5 * i / 40;
    pano('fondo', x - 0.04, x + 0.04, Y0, ROOF, 29.56, 'metal', 0x858b95);
  }
  rejilla(12, 70, 0.2, 4.6, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29.5, {vidrio: 0x3a474e, marco: 0x6d7275, nx: 3});
  }, {margenX: 0.6, margenY: 0});

  // ---- roof: parapets, plant room and equipment
  caja(9, 71.5, ROOF, TOP, 29.2, 29.5, 'liso', PANEL);
  caja(9, 9.3, ROOF, TOP, 9, 29.5, 'liso', PANEL);
  caja(26, 58, ROOF, 65.8, 18.5, 26.5, 'liso', 0x8f9196);
  for (let i = 0; i < 5; i++) {
    caja(28 + i * 6, 31.5 + i * 6, 65.8, 66.4, 20.5, 24.5, 'metal', 0x7b7f82);
  }
  caja(14, 20, ROOF, 65.2, 19, 25, 'concreto', 0x86857f);
  caja(62, 67, ROOF, 64.8, 20, 25, 'metal', 0x7b7f82);
}
