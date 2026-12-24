export const medidas = { ancho: 11.5, fondo: 32, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xd2282e, AZUL = 0x27346b, AMAR = 0xe0ab3c, BLANCO = 0xe4e6e8, GRIS = 0x7d8087;
  const NEGRO = 0x1d1d21, NARANJA = 0xd9622b, MARRON = 0x4a2a22, ROSA = 0xc65a9c;

  // vertical disc: (dx,dz) is the horizontal direction of its plane
  const disco = (cx, cy, cz, rx, ry, dx, dz, color) => {
    const n = 16, P = [];
    for (let i = 0; i <= n; i++) {
      const t = i * 2 * Math.PI / n;
      P.push([cx + Math.cos(t) * rx * dx, cy + Math.sin(t) * ry, cz + Math.cos(t) * rx * dz]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, cz], P[i], P[i + 1], P[i + 2], 'liso', color);
  };
  const estrella = (cx, cy, cz, r, color) => {
    const pt = (k, q) => {
      const t = Math.PI / 2 + k * Math.PI / 5;
      return [cx + Math.cos(t) * q, cy + Math.sin(t) * q, cz];
    };
    for (let i = 0; i < 5; i++)
      cuad([cx, cy, cz], pt(2 * i - 1, r * 0.42), pt(2 * i, r), pt(2 * i + 1, r * 0.42), 'liso', color);
  };

  // ---------- forecourt slab ----------
  caja(0, 11.5, 0, 0.06, 0, 32, 'concreto', 0x85847f);

  // ---------- pizza restaurant at the back ----------
  const F = 23;
  caja(0, 11.5, 0, 4.2, F, 32, 'concreto', 0xb9b6ae);
  caja(0, 11.5, 4.2, 4.5, F, F + 0.3, 'liso', MARRON);
  caja(0, 11.5, 4.2, 4.5, 31.75, 32, 'concreto', 0xa9a69e);
  caja(0, 0.25, 4.2, 4.5, F + 0.3, 31.75, 'concreto', 0xa9a69e);
  caja(11.25, 11.5, 4.2, 4.5, F + 0.3, 31.75, 'concreto', 0xa9a69e);
  techo(0.25, 11.25, F + 0.3, 31.75, 4.22, 'metal', 0x9b9c9b);
  // striped parapet
  caja(0, 11.5, 2.85, 4.5, F - 0.25, F, 'liso', MARRON);
  cuad([0, 2.85, F - 0.25], [11.5, 2.85, F - 0.25], [11.5, 2.85, F], [0, 2.85, F], 'liso', 0x2a1b18);
  for (let i = 0; i < 6; i++) {
    const y = 2.92 + i * 0.27;
    caja(0, 11.5, y, y + 0.09, F - 0.32, F - 0.25, 'metal', i % 2 ? 0xb9a79a : 0xb5523a);
  }
  aviso('frente', 2.5, 8.6, 3.3, 4.15, F - 0.36, 'Little Caesars Pizza', {fondo: MARRON, tinta: 0xf0682c});
  caja(2.5, 8.6, 3.3, 4.15, F - 0.35, F - 0.25, 'liso', MARRON);
  caja(1.55, 2.4, 3.25, 4.2, F - 0.36, F - 0.25, 'liso', NARANJA);
  disco(1.97, 3.72, F - 0.38, 0.3, 0.36, 1, 0, 0xf3e6d8);
  disco(1.97, 3.8, F - 0.4, 0.14, 0.15, 1, 0, MARRON);
  // dark awning
  inclinado(0.2, 11.3, 2.5, F - 1.1, 2.85, F - 0.02, 'liso', 0x35302f);
  caja(0.2, 11.3, 2.38, 2.5, F - 1.12, F - 1.06, 'liso', 0x292524);
  for (const x of [0.25, 5.7, 11.2]) caja(x, x + 0.06, 2.42, 2.5, F - 1.1, F, 'metal', NEGRO);
  // shopfront
  pano('frente', 0, 11.5, 0.06, 2.85, F - 0.02, 'liso', 0x3a2c28);
  caja(0, 4.3, 0.06, 0.6, F - 0.12, F, 'ladrillo', 0x6b4a3d);
  caja(6.6, 11.5, 0.06, 0.6, F - 0.12, F, 'ladrillo', 0x6b4a3d);
  rejilla(0.2, 4.3, 0.65, 2.7, 3, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, F - 0.04, {vidrio: 0x2b3236, marco: NEGRO, nx: 2}), {margenX: 0.06, margenY: 0});
  ventana('frente', 4.45, 6.45, 0.08, 2.7, F - 0.04, {vidrio: 0x323a3e, marco: 0x8b8b8b, nx: 2});
  rejilla(6.6, 11.3, 0.65, 2.7, 3, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, F - 0.04, {vidrio: 0x2b3236, marco: NEGRO, nx: 2}), {margenX: 0.06, margenY: 0});
  // planters
  caja(0.4, 3.6, 0.06, 0.45, F - 0.85, F - 0.4, 'liso', 0x2c2b2b);
  caja(0.5, 3.5, 0.45, 0.8, F - 0.8, F - 0.45, 'liso', 0x3c5a31);
  // plain sides and back
  for (let z = 25; z < 32; z += 2.3) {
    pano('izq', z, z + 0.05, 0.06, 4.2, -0 + 0.0, 'concreto', 0x99968e);
    pano('der', z, z + 0.05, 0.06, 4.2, 11.5, 'concreto', 0x99968e);
  }
  caja(1.2, 2.2, 0.06, 2.2, 31.95, 32, 'metal', 0x5d6266);
  for (const x of [4, 6.4, 8.8]) ventana('fondo', x, x + 1.3, 2.2, 3.1, 31.93, {vidrio: 0x4c5a62, marco: 0x70757a, nx: 2});
  // rooftop equipment
  caja(7.6, 9.4, 4.2, 5.1, 27, 28.6, 'metal', 0xa7abad);
  caja(4.2, 5, 4.2, 5.3, 28.6, 29.4, 'metal', 0x8f9496);
  // oval sign above the roof edge, seen obliquely
  caja(1.88, 2.02, 4.2, 5.2, F + 0.32, F + 0.46, 'metal', 0x6f7276);
  disco(1.95, 5.7, F + 0.39, 0.95, 1.05, 0.6, -0.8, 0xc9ccce);
  disco(1.93, 5.7, F + 0.36, 0.78, 0.88, 0.6, -0.8, 0xe7e7e4);

  // ---------- small grey-block office under the canopy ----------
  caja(9.1, 11.4, 0, 3, 18.4, F - 1.2, 'concreto', 0x8d8c88);
  caja(9, 11.45, 2.65, 3.05, 18.25, F - 1.15, 'liso', ROJO);
  ventana('frente', 9.4, 11.1, 1.1, 2.45, 18.38, {vidrio: 0x3b464c, marco: BLANCO, nx: 2});
  ventana('izq', 18.8, 20.2, 1.1, 2.45, 9.08, {vidrio: 0x3b464c, marco: BLANCO, nx: 2});
  ventana('izq', 20.5, 21.4, 0.08, 2.4, 9.08, {vidrio: 0x3b464c, marco: 0xb8babb});

  // ---------- canopy ----------
  const X0 = 4.2, X1 = 11.4, Z0 = 4.5, Z1 = 21.6, Y0 = 4.5, Y1 = 5.4;
  const tramosI = [[Z0, 14.6, ROJO], [14.6, 17.6, AMAR], [17.6, Z1, AZUL]];
  const tramosD = [[Z0, 14.6, ROJO], [14.6, 19.2, AZUL], [19.2, Z1, AMAR]];
  caja(X0 + 0.1, X1 - 0.1, Y0 + 0.08, Y1 - 0.08, Z0 + 0.1, Z1 - 0.1, 'metal', 0xb4b7ba);
  for (const [a, b, c] of tramosI) caja(X0, X0 + 0.15, Y0, Y1, a, b, 'liso', c);
  for (const [a, b, c] of tramosD) caja(X1 - 0.15, X1, Y0, Y1, a, b, 'liso', c);
  caja(X0, X1, Y0, Y1, Z0, Z0 + 0.15, 'liso', ROJO);
  caja(X0, X1, Y0, Y1, Z1 - 0.15, Z1, 'liso', AZUL);
  // slatted soffit
  const sof = (xa, xb, za, zb, y, m, c) =>
    cuad([xa, y, za], [xb, y, za], [xb, y, zb], [xa, y, zb], m, c);
  sof(X0 + 0.1, X1 - 0.1, Z0 + 0.1, Z1 - 0.1, Y0 + 0.06, 'metal', 0xb9bcbe);
  for (let z = Z0 + 0.6; z < Z1 - 0.3; z += 0.5) sof(X0 + 0.15, X1 - 0.15, z, z + 0.05, Y0 + 0.045, 'liso', 0x85888b);
  for (const x of [6.7, 8.7]) for (let z = 6.5; z < 21; z += 3.5)
    sof(x - 0.25, x + 0.25, z, z + 0.5, Y0 + 0.03, 'liso', 0xf6f6ee);
  // raised front crown with white tapering wedges and black edge
  const YC = 6.3, ZC = 14;
  cuad([X0, Y1, Z0], [X1, Y1, Z0], [X1, YC, Z0], [X0, YC, Z0], 'liso', ROJO);
  inclinado(X0, X1, YC, Z0, Y1, ZC, 'metal', 0xc9ccce);
  techo(X0, X1, ZC, Z1, Y1 + 0.005, 'metal', 0xb2b5b7);
  for (const x of [X0 - 0.02, X1 + 0.02]) {
    cuad([x, 5.15, Z0 + 0.12], [x, YC, Z0], [x, Y1 + 0.02, ZC], [x, Y1 - 0.08, ZC - 0.6], 'metal', 0xd9dcdf);
    cuad([x, 5.08, Z0 + 0.12], [x, 5.15, Z0 + 0.12], [x, Y1 - 0.08, ZC - 0.6], [x, Y1 - 0.13, ZC - 0.6], 'liso', NEGRO);
  }
  caja(X0, X1, YC - 0.03, YC + 0.07, Z0 - 0.04, Z0 + 0.08, 'liso', NEGRO);
  caja(X0 - 0.03, X0 + 0.06, 5.1, YC + 0.07, Z0 - 0.04, Z0 + 0.12, 'liso', NEGRO);
  aviso('frente', 5.1, 8.7, 4.85, 5.95, Z0 - 0.03, 'TEXACO', {fondo: ROJO, tinta: 0xffffff});
  disco(10, 5.4, Z0 - 0.03, 0.62, 0.62, 1, 0, 0xffffff);
  disco(10, 5.4, Z0 - 0.045, 0.55, 0.55, 1, 0, ROJO);
  estrella(10, 5.4, Z0 - 0.06, 0.52, 0xffffff);
  aviso('izq', 9.5, 12.5, 4.62, 4.88, X0 - 0.03, 'Altura Máxima 4.50 Mts', {fondo: ROJO, tinta: 0xffffff});

  // columns
  const col = (x, z, c) => {
    caja(x - 0.16, x + 0.16, 0, Y0 + 0.1, z - 0.16, z + 0.16, 'metal', c);
    caja(x - 0.24, x + 0.24, 0, 0.3, z - 0.24, z + 0.24, 'concreto', 0x8f8f8c);
  };
  const filas = [[7, GRIS, GRIS], [12.4, GRIS, GRIS], [17.2, AZUL, AMAR], [20.8, AMAR, null]];
  for (const [z, a, b] of filas) {
    col(5.9, z, a);
    if (b !== null) col(10.1, z, b);
  }

  // pump islands, dispensers and header signs
  let num = 1;
  for (const x of [5.9, 10.1]) for (const z of [7, 12.4]) {
    caja(x - 0.5, x + 0.5, 0, 0.2, z - 0.7, z + 2.9, 'concreto', 0xa3a29d);
    const a = z + 0.7, b = z + 1.7;
    caja(x - 0.32, x + 0.32, 0.2, 1.95, a, b, 'metal', 0x3a3c40);
    caja(x - 0.34, x + 0.34, 0.25, 0.95, a - 0.02, b + 0.02, 'liso', ROJO);
    disco(x, 0.6, a - 0.04, 0.24, 0.24, 1, 0, 0xffffff);
    estrella(x, 0.6, a - 0.05, 0.23, ROJO);
    pano('frente', x - 0.22, x + 0.22, 1.35, 1.75, a - 0.02, 'vidrio', 0x4d5b60);
    for (const [c, p] of [['izq', x - 0.35], ['der', x + 0.35]]) {
      pano(c, a + 0.15, b - 0.15, 1.3, 1.75, p, 'vidrio', 0x55656a);
      for (let k = 0; k < 3; k++)
        pano(c, a + 0.18 + k * 0.23, a + 0.33 + k * 0.23, 1.03, 1.22, p, 'liso', [0x2f7a46, 0xd9d9d9, 0xc8282d][k]);
    }
    for (const q of [z + 0.4, z + 2]) caja(x - 0.08, x + 0.08, 0.2, 2.5, q, q + 0.16, 'metal', 0xa9acaf);
    caja(x - 0.75, x + 0.75, 2.45, 2.85, z + 0.35, z + 2.2, 'liso', ROJO);
    cuad([x - 0.75, 2.85, z + 0.35], [x + 0.75, 2.85, z + 0.35], [x + 0.75, 3.05, z + 0.35], [x + 0.4, 3.05, z + 0.35], 'liso', BLANCO);
    aviso('frente', x - 0.7, x + 0.7, 2.5, 2.8, z + 0.33, num + '  Texaco', {fondo: ROJO, tinta: 0xffffff});
    aviso('izq', z + 0.45, z + 2.1, 2.5, 2.8, x - 0.77, 'con Techron', {fondo: ROJO, tinta: 0xffffff});
    // safety posts
    for (const s of [-0.38, 0.38]) {
      caja(x + s - 0.08, x + s + 0.08, 0, 1.15, z - 0.62, z - 0.46, 'liso', 0xd9453a);
      caja(x + s - 0.09, x + s + 0.09, 0.8, 0.95, z - 0.63, z - 0.45, 'liso', 0xf0f0ee);
    }
    // notice on column
    caja(x - 0.3, x + 0.3, 1.45, 2.2, z - 0.2, z - 0.16, 'liso', 0xeeeeec);
    pano('frente', x - 0.25, x + 0.25, 1.95, 2.15, z - 0.215, 'liso', ROJO);
    pano('frente', x - 0.2, x + 0.2, 1.52, 1.85, z - 0.215, 'liso', 0xc9b5ae);
    num++;
  }

  // ---------- donut kiosk ----------
  const kx0 = 0.35, kx1 = 3.95, kz0 = 1.2, kz1 = 3.4;
  caja(kx0, kx1, 0, 2.5, kz0, kz1, 'liso', 0x4aa3d6);
  for (const x of [kx0 - 0.04, kx1 - 0.08]) for (const z of [kz0 - 0.04, kz1 - 0.08])
    caja(x, x + 0.12, 0, 2.5, z, z + 0.12, 'liso', 0xb03a78);
  caja(kx0 - 0.15, kx1 + 0.6, 2.4, 3, kz0 - 0.25, kz1 + 0.15, 'liso', ROSA);
  caja(kx0 - 0.17, kx1 + 0.62, 2.98, 3.06, kz0 - 0.27, kz1 + 0.17, 'metal', 0x8f5a6d);
  sof(kx0 - 0.15, kx1 + 0.6, kz0 - 0.25, kz1 + 0.15, 2.39, 'liso', 0x7c3b62);
  aviso('frente', kx0 + 0.15, kx1 + 0.3, 2.47, 2.92, kz0 - 0.27, 'Donas para alegrar el día', {fondo: ROSA, tinta: 0xffffff});
  aviso('der', kz0, kz1, 2.47, 2.92, kx1 + 0.63, 'Donas', {fondo: ROSA, tinta: 0xffffff});
  // mural: clouds and smiling donut
  const kp = kz0 - 0.015;
  disco(0.92, 0.38, kp, 0.42, 0.3, 1, 0, 0x2465b0);
  disco(1.35, 0.3, kp - 0.004, 0.3, 0.2, 1, 0, 0xe9eef4);
  disco(2.6, 0.72, kp - 0.008, 0.85, 0.62, 1, 0, 0x5b2f22);
  disco(2.6, 2.2, kp - 0.008, 0.75, 0.17, 1, 0, 0x5b2f22);
  disco(2.4, 1.0, kp - 0.014, 0.15, 0.13, 1, 0, 0xffffff);
  disco(2.8, 1.0, kp - 0.014, 0.15, 0.13, 1, 0, 0xffffff);
  disco(2.43, 0.98, kp - 0.02, 0.06, 0.07, 1, 0, NEGRO);
  disco(2.77, 0.98, kp - 0.02, 0.06, 0.07, 1, 0, NEGRO);
  disco(2.6, 0.55, kp - 0.014, 0.3, 0.12, 1, 0, 0xc23a44);
  const chispas = [0xf2c53d, 0xe86aa6, 0x59b7e0, 0xf08a3c];
  for (let i = 0; i < 14; i++) {
    const t = i * 2 * Math.PI / 14, x = 2.6 + Math.cos(t) * 0.68, y = 0.72 + Math.sin(t) * 0.46;
    pano('frente', x - 0.05, x + 0.05, y - 0.015, y + 0.02, kp - 0.016, 'liso', chispas[i % 4]);
  }
  ventana('frente', 0.5, 2.1, 1.25, 2.1, kz0 - 0.03, {vidrio: 0xb79a45, marco: 0xd5d5d2});
  ventana('frente', 2.1, 3.75, 1.25, 2.1, kz0 - 0.03, {vidrio: 0x5a4036, marco: 0xd5d5d2});
  ventana('der', 1.55, 3.05, 1.25, 2.1, kx1 + 0.02, {vidrio: 0x6b5a4a, marco: 0xd5d5d2, nx: 2});
  caja(1.7, 2.6, 0.06, 2.1, kz1, kz1 + 0.04, 'metal', 0xb03a78);

  // ---------- price totem ----------
  const tz0 = 0.5, tz1 = 0.9, ta = 9.0, tb = 11.05;
  for (const x of [ta - 0.3, tb]) {
    caja(x, x + 0.3, 0, 10.95, tz0 - 0.05, tz1 + 0.05, 'metal', ROJO);
    caja(x - 0.1, x + 0.4, 0, 0.18, tz0 - 0.18, tz1 + 0.18, 'metal', 0xa82226);
  }
  caja(ta, tb, 5.3, 11, tz0, tz1, 'liso', ROJO);
  sof(ta, tb, tz0, tz1, 5.3, 'liso', NEGRO);
  for (const [cara, p, s] of [['frente', tz0, -1], ['fondo', tz1, 1]]) {
    const q = p + s * 0.015, r = p + s * 0.03;
    aviso(cara, ta, tb, 5.32, 6.2, q, 'vanti Gas Natural', {fondo: 0x26272c, tinta: 0xffffff});
    aviso(cara, ta + 0.2, tb - 0.2, 6.3, 6.7, q, 'EDS TX 34', {fondo: ROJO, tinta: 0xffffff});
    pano(cara, ta, tb, 6.8, 8.95, q, 'liso', 0x3a4145);
    const precios = ['Gas Natural 2.519', 'Premium 21.310', 'Plus 16.250', 'Diesel 10.990'];
    for (let i = 0; i < 4; i++)
      aviso(cara, ta + 0.08, tb - 0.08, 6.88 + i * 0.51, 7.32 + i * 0.51, r, precios[i],
        {fondo: i === 3 ? 0x2c5a3c : 0x3a4145, tinta: 0xf4f6f6});
    aviso(cara, ta + 0.1, tb - 0.2, 9.02, 9.35, q, 'con TECHRON', {fondo: BLANCO, tinta: ROJO});
    pano(cara, ta, tb, 9.45, 10.92, q, 'liso', 0xd3d6d9);
    const cx = (ta + tb) / 2;
    disco(cx, 10.18, r, 0.66, 0.66, 1, 0, ROJO);
    estrella(cx, 10.18, p + s * 0.045, 0.64, 0xf2f2f2);
    pano(cara, cx - 0.17, cx + 0.17, 10.24, 10.32, p + s * 0.06, 'liso', ROJO);
    pano(cara, cx - 0.045, cx + 0.045, 9.98, 10.24, p + s * 0.06, 'liso', ROJO);
  }
  // planter at the foot of the totem
  caja(9.15, 10.85, 0, 0.42, 0.4, 1, 'liso', 0x2b2c2e);
  caja(9.25, 10.75, 0.42, 0.8, 0.48, 0.92, 'liso', 0x44663a);
}
