export const medidas = { ancho: 15, fondo: 54.6, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5623f, LAD2 = 0x97573a, GRIS = 0x3d3f45, BLANCO = 0xc6c9cf;
  const NEGRO = 0x1b1b1e, MARCO = 0x26272b, CORT = 0xb4bac4, OSC = 0x4a525c, LOSA = 0x85827c;

  // Volume with flat roof and parapet
  function bloque(x0, x1, z0, z1, h, col){
    const t = 0.2, b = h - 0.4;
    caja(x0, x1, 0, b, z0, z1, 'ladrillo', col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, b + 0.02, 'concreto', LOSA);
    caja(x0, x1, b, h, z0, z0 + t, 'ladrillo', col);
    caja(x0, x1, b, h, z1 - t, z1, 'ladrillo', col);
    caja(x0, x0 + t, b, h, z0 + t, z1 - t, 'ladrillo', col);
    caja(x1 - t, x1, b, h, z0 + t, z1 - t, 'ladrillo', col);
  }

  // Projecting bay: dark bands alternating with corner glazing
  function mirador(cara, a0, a1, p, s, bandas, vidrios, nx){
    const fr = cara === 'frente';
    const vol = (d, y0, y1, mat, col) => {
      if (fr) caja(a0 + d, a1 - d, y0, y1, p - s + d, p, mat, col);
      else caja(p, p + s - d, y0, y1, a0 + d, a1 - d, mat, col);
    };
    bandas.forEach(b => vol(0, b[0], b[1], 'liso', GRIS));
    vidrios.forEach(v => {
      const y0 = v[0], y1 = v[1], persiana = v[2], d = 0.08;
      vol(d, y0, y1, 'liso', MARCO);
      const q = fr ? p - s + d : p + s - d;
      const op = {vidrio: CORT, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1};
      ventana(cara, a0 + d, a1 - d, y0, y1, q, op);
      const lat = {vidrio: CORT, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1};
      if (fr) {
        ventana('izq', p - s + d, p, y0, y1, a0 + d, lat);
        ventana('der', p - s + d, p, y0, y1, a1 - d, lat);
      } else {
        ventana('frente', p, p + s - d, y0, y1, a0 + d, lat);
        ventana('fondo', p, p + s - d, y0, y1, a1 - d, lat);
      }
      if (persiana) {
        const n = 9, dy = (y1 - y0 - 0.12) / n;
        for (let i = 0; i < n; i++) {
          const yy = y0 + 0.08 + i * dy;
          pano(cara, a0 + d + 0.08, a1 - d - 0.08, yy, yy + dy * 0.62,
            fr ? q - 0.045 : q + 0.045, 'liso', 0xd2d0c8);
        }
      }
    });
  }

  // ---------- A: street block, 3 storeys ----------
  const HA = 9.3;
  bloque(0, 10, 0.5, 7.2, HA, LAD);
  caja(0, 10, 2.65, HA, 0, 0.5, 'ladrillo', LAD);
  caja(0, 1.3, 0, 2.65, 0, 0.5, 'ladrillo', LAD);
  caja(3.5, 5.9, 0, 2.65, 0, 0.5, 'ladrillo', LAD);
  caja(8.9, 10, 0, 2.65, 0, 0.5, 'ladrillo', LAD);

  // Light vertical strip with small windows
  caja(5.1, 5.6, 0, HA, -0.04, 0, 'liso', BLANCO);
  ventana('frente', 5.16, 5.6, 7.5, 8.15, -0.04, {vidrio: 0x2c3036, marco: MARCO, grosor: 0.05});
  ventana('frente', 5.16, 5.6, 4.9, 5.55, -0.04, {vidrio: 0x2c3036, marco: MARCO, grosor: 0.05});
  caja(5.17, 5.53, 0.3, 0.95, -0.09, -0.04, 'metal', 0xd4d5d6);
  pano('frente', 5.24, 5.46, 0.5, 0.75, -0.1, 'liso', 0x70757a);

  // Louvre
  caja(4.5, 4.98, 2.0, 2.6, -0.03, 0, 'metal', 0x33261f);
  for (let i = 0; i < 5; i++) caja(4.52, 4.96, 2.05 + i * 0.11, 2.1 + i * 0.11, -0.06, -0.03, 'metal', 0x54443a);

  // Left shop
  pano('frente', 1.3, 3.5, 0, 2.65, 0.49, 'liso', NEGRO);
  caja(1.3, 3.5, 0, 0.15, 0, 0.5, 'concreto', 0x8d8378);
  ventana('frente', 2.3, 3.45, 0.15, 2.6, 0.46, {vidrio: 0x30343a, marco: MARCO, nx: 2});
  for (let i = 0; i < 8; i++) caja(1.33 + i * 0.12, 1.36 + i * 0.12, 0.15, 2.65, 0.08, 0.11, 'metal', 0x18181a);
  for (let i = 0; i < 4; i++) caja(1.33, 2.2, 0.3 + i * 0.7, 0.34 + i * 0.7, 0.07, 0.12, 'metal', 0x18181a);
  caja(0.7, 4.3, 2.9, 3.85, -0.14, 0, 'liso', 0x3a332f);
  pano('frente', 0.78, 4.22, 2.97, 3.78, -0.15, 'liso', 0x574d46);
  // round emblem
  const cx = 2.45, cy = 3.375, r = 0.34;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, b = a + Math.PI / 6;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), -0.165],
      [cx + r * Math.cos(b), cy + r * Math.sin(b), -0.165],
      [cx - r * Math.cos(a), cy - r * Math.sin(a), -0.165],
      [cx - r * Math.cos(b), cy - r * Math.sin(b), -0.165], 'liso', 0xd8d2c6);
  }

  // San Pernil shop
  pano('frente', 5.9, 8.9, 0, 2.65, 0.49, 'liso', NEGRO);
  ventana('frente', 5.95, 7.45, 0.05, 2.6, 0.2, {vidrio: 0x2b2e33, marco: 0x161618, nx: 3, ny: 2});
  caja(5.9, 7.5, 0, 2.65, 0.21, 0.5, 'liso', NEGRO);
  ventana('frente', 8.2, 8.88, 0.05, 2.6, 0.44, {vidrio: 0x30343a, marco: 0x161618});
  caja(6.15, 7.3, 0.55, 2.4, 0.08, 0.2, 'liso', 0xb8322b);
  aviso('frente', 6.2, 7.25, 2.05, 2.35, 0.07, 'San Pernil', {fondo: 0xb8322b, tinta: 0x2a1512});
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++)
    pano('frente', 6.25 + i * 0.5, 6.67 + i * 0.5, 0.65 + j * 0.46, 1.0 + j * 0.46, 0.07, 'liso', (i + j) % 2 ? 0xd9a05a : 0xcf5a45);

  // Front bay
  mirador('frente', 5.9, 8.75, 0, 0.65,
    [[2.65, 3.9], [5.65, 6.85], [8.4, 9.2]],
    [[3.9, 5.65, false], [6.85, 8.4, true]], 1);
  caja(5.9, 8.75, 6.2, 6.23, -0.665, -0.65, 'liso', 0x5a5d63);

  // San Pernil sign
  caja(6.55, 8.35, 2.85, 3.75, -0.75, -0.65, 'liso', 0x17171a);
  aviso('frente', 7.02, 8.3, 3.15, 3.55, -0.77, 'SAN PERNIL', {fondo: 0xc23a35, tinta: 0xffffff});
  pano('frente', 6.62, 7.0, 3.14, 3.6, -0.77, 'liso', 0xe9c884);
  pano('frente', 6.7, 6.92, 3.22, 3.5, -0.78, 'liso', 0xc23a35);
  pano('frente', 7.1, 8.1, 3.59, 3.65, -0.77, 'liso', 0xe0b96a);
  pano('frente', 6.95, 7.95, 2.95, 3.02, -0.77, 'liso', 0xd98a2e);

  // Posters by the corner
  caja(9.05, 9.68, 1.65, 2.75, -0.05, 0, 'liso', 0x17171a);
  aviso('frente', 9.08, 9.65, 2.38, 2.68, -0.06, 'COMBO', {fondo: 0x17171a, tinta: 0xffffff});
  aviso('frente', 9.2, 9.65, 2.1, 2.32, -0.06, '$7.000', {fondo: 0xe8dcc0, tinta: 0x17171a});
  pano('frente', 9.15, 9.55, 1.75, 2.03, -0.06, 'liso', 0xd09a55);
  caja(9.05, 9.62, 0, 0.98, -0.07, 0, 'liso', 0x17171a);
  aviso('frente', 9.1, 9.57, 0.7, 0.92, -0.08, 'BOWL', {fondo: 0x17171a, tinta: 0xe3c840});
  pano('frente', 9.18, 9.5, 0.28, 0.62, -0.08, 'liso', 0xd9c878);

  // Right side of A
  mirador('der', 3.3, 6.5, 10, 0.8,
    [[2.9, 3.9], [5.65, 6.85], [8.4, 9.2]],
    [[3.9, 5.65, false], [6.85, 8.4, true]], 2);
  caja(10, 10.08, 0, 9.1, 2.75, 2.83, 'metal', 0x8a4a30);

  // Antenna
  caja(8.6, 8.64, 8.9, 10.35, 0.8, 0.84, 'metal', 0x55585c);
  caja(7.3, 8.75, 10.2, 10.23, 0.8, 0.83, 'metal', 0x55585c);
  for (let i = 0; i < 7; i++) caja(7.35 + i * 0.2, 7.37 + i * 0.2, 10.08, 10.34, 0.8, 0.83, 'metal', 0x55585c);

  // ---------- B: second block, light side wall ----------
  bloque(0, 11.5, 7.2, 12.4, HA, LAD2);
  caja(11.5, 11.56, 0, HA - 0.1, 7.4, 12.4, 'liso', BLANCO);
  [[3.9, 5.35], [6.75, 8.2], [1.0, 2.4]].forEach(f => {
    [[7.75, 8.55], [9.25, 10.25], [10.8, 11.8]].forEach(c =>
      ventana('der', c[0], c[1], f[0], f[1], 11.56, {vidrio: OSC, marco: MARCO, nx: 2}));
  });

  // ---------- Boundary wall and gatehouse ----------
  caja(10, 12.9, 0, 3.4, 0.9, 1.15, 'ladrillo', LAD2);
  caja(10, 12.9, 3.4, 3.48, 0.86, 1.19, 'ladrillo', LAD);
  caja(10.02, 10.55, 0, 3.4, 0.84, 0.9, 'liso', BLANCO);
  caja(12.9, 15, 0, 1.0, 0.1, 2.0, 'liso', GRIS);
  caja(13.0, 14.9, 1.0, 2.85, 0.2, 1.9, 'liso', MARCO);
  caja(12.8, 15, 2.85, 3.55, 0, 2.1, 'liso', GRIS);
  ventana('frente', 13.0, 14.9, 1.0, 2.85, 0.2, {vidrio: 0x75695a, marco: MARCO});
  ventana('der', 0.2, 1.9, 1.0, 2.85, 14.9, {vidrio: 0x75695a, marco: MARCO, nx: 2});
  ventana('fondo', 13.0, 14.9, 1.0, 2.85, 1.9, {vidrio: 0x75695a, marco: MARCO, nx: 2});
  caja(13.3, 14.6, 2.93, 3.48, -0.05, 0, 'liso', 0xc9cac6);
  aviso('frente', 13.33, 14.57, 3.2, 3.46, -0.06, 'KALATEA', {fondo: 0xc9cac6, tinta: 0x222222});
  aviso('frente', 13.33, 14.57, 2.95, 3.2, -0.06, 'AK 9 N° 146-70', {fondo: 0xc9cac6, tinta: 0x222222});

  // ---------- C: taller block, 4 levels ----------
  const HC = 11.2;
  const bandasC = [[0.5, 1.6], [3.0, 4.1], [5.5, 6.55], [7.95, 9.0], [10.4, 11.1]];
  const vidriosC = [[1.6, 3.0, false], [4.1, 5.5, false], [6.55, 7.95, false], [9.0, 10.4, false]];
  bloque(4, 14.4, 12.4, 18.5, HC, LAD);
  caja(11.56, 12.0, 0, HC, 12.34, 12.4, 'liso', GRIS);
  [2.2, 4.7, 7.15, 9.6].forEach(y =>
    ventana('frente', 11.6, 11.96, y, y + 0.5, 12.34, {vidrio: 0x2c3036, marco: MARCO, grosor: 0.04}));
  mirador('frente', 12.4, 14.0, 12.4, 0.5, bandasC, vidriosC, 2);
  mirador('der', 14, 17.6, 14.4, 0.5, bandasC, vidriosC, 3);

  // ---------- D: stepped rear blocks ----------
  [[18.5, 30.5, 10.7, LAD2], [30.5, 42.5, 10.2, LAD], [42.5, 54.5, 10.7, LAD2]].forEach((m, k) => {
    const z0 = m[0], z1 = m[1], h = m[2], dy = h - HC;
    bloque(6.5, 14.4, z0, z1, h, m[3]);
    // brick piers projecting between bays
    caja(14.4, 15, 0, h, z0, z0 + 1.3, 'ladrillo', m[3]);
    caja(14.4, 14.9, 0, h, z0 + 5.6, z0 + 6.4, 'ladrillo', m[3]);
    const bs = bandasC.map(b => [b[0] + dy, b[1] + dy]);
    bs[0][0] = 0;
    const vs = vidriosC.map(v => [v[0] + dy, v[1] + dy, false]);
    mirador('der', z0 + 1.9, z0 + 5.1, 14.4, 0.5, bs, vs, 3);
    mirador('der', z0 + 7.0, z0 + 10.2, 14.4, 0.5, bs, vs, 3);
    // small service windows on the strip
    caja(14.4, 14.45, 0, h, z0 + 10.7, z0 + 11.4, 'liso', BLANCO);
    vs.forEach(v => {
      ventana('der', z0 + 10.8, z0 + 11.3, v[0] + 0.5, v[1] - 0.2, 14.45, {vidrio: 0x2c3036, marco: MARCO, grosor: 0.05});
      for (let i = 0; i < 4; i++)
        ventana('izq', z0 + 1.2 + i * 2.7, z0 + 2.7 + i * 2.7, v[0], v[1], 6.5, {vidrio: OSC, marco: MARCO, nx: 2});
    });
    // stair housing on the roof
    caja(8.5, 11, h - 0.4, h + 1.4, z0 + 5, z0 + 8, 'liso', BLANCO);
    techo(8.5, 11, z0 + 5, z0 + 8, h + 1.41, 'concreto', LOSA);
  });

  // Rear elevation
  [1.3, 3.6, 6.05, 8.5].forEach(y => {
    ventana('fondo', 7.3, 9.5, y, y + 1.4, 54.5, {vidrio: OSC, marco: MARCO, nx: 2});
    ventana('fondo', 11.3, 13.5, y, y + 1.4, 54.5, {vidrio: OSC, marco: MARCO, nx: 2});
  });
  // Rear windows of the front blocks and left face of C
  [1.3, 3.9, 6.75].forEach(y => {
    ventana('fondo', 1.0, 3.0, y, y + 1.4, 12.4, {vidrio: OSC, marco: MARCO, nx: 2});
    ventana('izq', 14.4, 16.4, y, y + 1.4, 4, {vidrio: OSC, marco: MARCO, nx: 2});
  });
}
