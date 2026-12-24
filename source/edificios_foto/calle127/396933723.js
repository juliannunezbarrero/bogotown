export const medidas = { ancho: 14.9, fondo: 7.4, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4de, GRIS = 0xbfc0bd, AMAR = 0xf2b01e, ROJO = 0xd3222a,
        NEGRO = 0x1d1d20, OSC = 0x2b2d2f, VID = 0x24443f, MET = 0x8d9194;

  // horizontal quad (canopy soffits, ceilings, lamps)
  const plano = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // Shell emblem on a front-facing plane
  const concha = (cx, cy, r, z) => {
    const fan = (rad, zz, col) => {
      const n = 8, base = cy - rad * 0.75;
      for (let i = 0; i < n; i++) {
        const a = Math.PI * (0.06 + 0.88 * i / n), b = Math.PI * (0.06 + 0.88 * (i + 1) / n);
        cuad([cx - rad * 0.22 + rad * 0.44 * i / n, base, zz],
             [cx - rad * 0.22 + rad * 0.44 * (i + 1) / n, base, zz],
             [cx - Math.cos(b) * rad, cy + Math.sin(b) * rad * 0.8, zz],
             [cx - Math.cos(a) * rad, cy + Math.sin(a) * rad * 0.8, zz], 'liso', col);
      }
    };
    fan(r, z, ROJO);
    fan(r * 0.8, z - 0.012, 0xffd21f);
  };

  // ---------- REAR BUILDING: lube bay + serviteca ----------
  const F = 4.5, B = 7.4;
  caja(0.1, 14.8, 0, 0.08, F, B, 'concreto', 0x85847f);
  caja(0.1, 14.8, 0.08, 4.1, 7.1, B, 'concreto', BLANCO);
  caja(0.1, 0.4, 0.08, 4.1, F, 7.1, 'concreto', BLANCO);
  caja(14.5, 14.8, 0.08, 4.1, F, 7.1, 'concreto', BLANCO);
  caja(7.95, 8.75, 0.08, 4.1, F, 7.1, 'concreto', BLANCO);
  caja(0.1, 14.8, 4.1, 4.25, F, B, 'concreto', GRIS);
  caja(0.1, 14.8, 4.25, 4.4, 7.25, B, 'concreto', BLANCO);
  caja(0.1, 0.25, 4.25, 4.4, F, 7.25, 'concreto', BLANCO);
  caja(14.65, 14.8, 4.25, 4.4, F, 7.25, 'concreto', BLANCO);
  plano(0.4, 14.5, F, 7.1, 4.09, 'liso', 0x9a9a96);
  caja(3.0, 4.2, 4.25, 4.7, 5.6, 6.6, 'metal', MET);
  caja(11, 12, 4.25, 4.65, 5.8, 6.7, 'metal', MET);

  // --- Lube bay (left) ---
  caja(0.4, 7.95, 3.15, 4.1, F, F + 0.25, 'liso', BLANCO);
  aviso('frente', 0.4, 4.0, 3.2, 4.08, F - 0.03, 'Shell HELIX', {fondo: AMAR, tinta: ROJO});
  aviso('frente', 4.0, 4.55, 3.2, 4.08, F - 0.03, 'Club', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 4.55, 7.95, 3.2, 4.08, F - 0.03, 'Lubriquemos', {fondo: 0xf5f5f2, tinta: 0x17171a});
  // steel truss below the sign
  caja(0.4, 7.95, 3.08, 3.15, F, F + 0.1, 'metal', 0xd9d9d4);
  caja(0.4, 7.95, 2.74, 2.8, F, F + 0.1, 'metal', 0xd9d9d4);
  for (let i = 0; i < 18; i++) {
    const w = 7.55 / 18, x = 0.4 + i * w, a = i % 2 ? 3.08 : 2.8, b = i % 2 ? 2.8 : 3.08;
    cuad([x, a, F + 0.04], [x + 0.05, a, F + 0.04], [x + w, b, F + 0.04], [x + w - 0.05, b, F + 0.04], 'metal', 0xd9d9d4);
  }
  caja(0.4, 0.75, 0.08, 2.74, F, F + 0.3, 'liso', 0xd8d6cf);
  caja(3.55, 3.95, 0.08, 2.74, F, F + 0.35, 'liso', BLANCO);
  // recessed back of the bay
  pano('frente', 0.4, 7.95, 0.08, 4.08, 7.07, 'liso', 0x5a5c5b);
  ventana('frente', 0.9, 3.4, 0.15, 2.5, 6.98, {vidrio: 0x26332f, marco: 0x1f2224, nx: 4, ny: 2});
  caja(0.85, 3.45, 0.08, 2.55, 7.0, 7.1, 'liso', OSC);
  aviso('frente', 1.4, 2.6, 2.6, 3.0, 7.03, 'CAMBIO DE ACEITE', {fondo: 0x1f8a4c, tinta: 0xffffff});
  // oil shelves
  caja(2.85, 3.5, 0.08, 1.7, 5.0, 5.4, 'liso', OSC);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++)
    pano('frente', 2.9 + i * 0.15, 3.01 + i * 0.15, 0.25 + j * 0.36, 0.5 + j * 0.36, 4.985, 'liso', (i + j) % 3 ? ROJO : AMAR);
  // office glazing between bay and Resti panel
  caja(3.95, 5.9, 0.08, 2.74, 5.5, 5.65, 'liso', 0xd8d6cf);
  ventana('frente', 4.1, 5.75, 0.2, 2.5, 5.49, {vidrio: 0x2a3a3c, marco: 0x33373a, nx: 3, ny: 1});
  // Resti wall
  caja(5.9, 7.95, 0.08, 2.74, F + 0.05, F + 0.3, 'liso', 0xeceae4);
  aviso('frente', 5.95, 7.9, 2.25, 2.7, F + 0.02, '¡VISÍTANOS!', {fondo: 0xf4d51f, tinta: 0x17171a});
  aviso('frente', 5.95, 7.9, 1.2, 2.25, F + 0.02, 'Resti', {fondo: NEGRO, tinta: 0xffffff});
  ventana('frente', 6.1, 7.7, 0.2, 1.1, F + 0.04, {vidrio: 0x2a3a3c, marco: 0x33373a, nx: 2});

  // --- Serviteca (right) ---
  pano('frente', 7.95, 8.75, 0.08, 3.1, F - 0.01, 'liso', 0xdad8d1);
  caja(8.75, 14.8, 2.75, 4.2, F - 0.08, F + 0.3, 'liso', NEGRO);
  aviso('frente', 10.05, 11.15, 3.42, 4.0, F - 0.12, 'CR', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 11.3, 14.1, 3.42, 4.0, F - 0.12, 'SERVITECA', {fondo: NEGRO, tinta: 0xffffff});
  caja(8.75, 14.8, 3.24, 3.31, F - 0.13, F - 0.08, 'liso', ROJO);
  aviso('frente', 8.85, 14.7, 2.82, 3.16, F - 0.11, 'ALINEACIÓN   BALANCEO   MONTALLANTAS   FRENOS', {fondo: NEGRO, tinta: 0xe8e8e8});
  // Shell Super banner over the fascia
  caja(9.9, 14.3, 4.2, 5.0, F + 0.05, F + 0.15, 'liso', NEGRO);
  aviso('frente', 9.95, 11.0, 4.25, 4.95, F + 0.02, 'Shell Super', {fondo: 0x26262a, tinta: 0xf4c51f});
  aviso('frente', 11.0, 14.25, 4.25, 4.95, F + 0.02, 'Gasolina corriente diseñada para durar más', {fondo: NEGRO, tinta: 0xe9e4d6});
  // posts and recessed glazing
  caja(8.75, 9.1, 0.08, 2.75, F, F + 0.35, 'liso', OSC);
  caja(11.55, 11.8, 0.08, 2.75, F, F + 0.35, 'liso', OSC);
  caja(14.2, 14.8, 0.08, 2.75, F - 0.02, F + 0.35, 'liso', 0xe2dfd6);
  caja(8.75, 14.5, 0.08, 2.75, 5.35, 5.5, 'liso', OSC);
  ventana('frente', 9.15, 11.5, 0.12, 2.1, 5.34, {vidrio: VID, marco: 0x17191a, nx: 3});
  ventana('frente', 11.85, 14.15, 0.12, 2.1, 5.34, {vidrio: VID, marco: 0x17191a, nx: 3});
  ventana('frente', 9.15, 11.5, 2.15, 2.7, 5.34, {vidrio: 0x2f7a5a, marco: 0x17191a, nx: 4});
  ventana('frente', 11.85, 14.15, 2.15, 2.7, 5.34, {vidrio: 0x2f7a5a, marco: 0x17191a, nx: 4});
  caja(13.75, 14.15, 0.08, 1.0, 4.75, 5.1, 'liso', ROJO);

  // yellow kerb line
  caja(0.1, 14.8, 0, 0.1, F - 0.12, F, 'liso', 0xe0a526);

  // side and back walls: plain party walls with plinth and high windows
  pano('izq', F, B, 0, 0.5, 0.08, 'liso', 0x8f8f8b);
  pano('der', F, B, 0, 0.5, 14.82, 'liso', 0x8f8f8b);
  pano('fondo', 0.1, 14.8, 0, 0.35, 7.4, 'liso', 0x8f8f8b);
  rejilla(0.6, 14.3, 2.7, 3.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 7.33, {vidrio: 0x3a474c, marco: 0x6d7173, nx: 2, saliente: 0.05});
    pano('fondo', a0, a1, y0, y1, 7.4, 'vidrio', 0x3a474c);
  }, {margenX: 0.8, margenY: 0.02});

  // ---------- CANOPY ----------
  const X0 = 0.05, X1 = 14.85, Z0 = 0, Z1 = 4.4, Y0 = 4.75, YT = 5.85;
  caja(X0, X1, Y0, YT, Z0, Z1, 'liso', GRIS);
  caja(X0, X1, YT, 6.0, Z0, 0.12, 'metal', 0xd2d3d0);
  caja(X0, X1, YT, 6.0, Z1 - 0.12, Z1, 'metal', 0xd2d3d0);
  caja(X0, X0 + 0.12, YT, 6.0, 0.12, Z1 - 0.12, 'metal', 0xd2d3d0);
  caja(X1 - 0.12, X1, YT, 6.0, 0.12, Z1 - 0.12, 'metal', 0xd2d3d0);
  techo(X0 + 0.12, X1 - 0.12, 0.12, Z1 - 0.12, YT + 0.01, 'concreto', 0xa3a4a1);
  plano(X0, X1, Z0, Z1, Y0 - 0.005, 'liso', 0xd3d2cc);
  // coloured fascia bands on all four sides
  const bandas = [[4.75, 4.93, ROJO], [4.93, 5.12, 0xe8901c], [5.12, 5.56, AMAR], [5.56, 5.85, 0xd9dad6]];
  for (const [a, b, c] of bandas) {
    pano('frente', X0, X1, a, b, Z0 - 0.015, 'liso', c);
    pano('fondo', X0, X1, a, b, Z1 + 0.015, 'liso', c);
    pano('izq', Z0, Z1, a, b, X0 - 0.015, 'liso', c);
    pano('der', Z0, Z1, a, b, X1 + 0.015, 'liso', c);
  }
  // panel joints on the upper trim
  for (let i = 1; i < 8; i++)
    pano('frente', i * 1.86 - 0.01, i * 1.86 + 0.01, 5.56, 6.0, -0.025, 'liso', 0x9b9c99);
  // Shell emblem at the right end
  caja(13.75, 14.65, 4.9, 5.75, -0.07, 0, 'liso', 0xf3f1ea);
  concha(14.2, 5.32, 0.36, -0.085);

  // soffit seams and lamps
  for (let i = 1; i < 20; i++)
    plano(i * 0.74, i * 0.74 + 0.02, 0.05, Z1 - 0.05, Y0 - 0.012, 'liso', 0xb0afa9);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) {
    const x = 1.5 + i * 2.85, z = 0.9 + j * 2.2;
    plano(x, x + 0.6, z, z + 0.45, Y0 - 0.02, 'liso', 0xfbfaf2);
  }

  // pennants along the front, rear and side edges
  const cols = [0xf3d94a, ROJO, 0xf0ead0];
  for (let i = 0; i < 44; i++) {
    const x = 0.12 + i * 0.333, c = cols[i % 3];
    cuad([x, Y0 + 0.02, -0.03], [x + 0.24, Y0 + 0.02, -0.03], [x + 0.13, Y0 - 0.24, -0.03], [x + 0.11, Y0 - 0.24, -0.03], 'liso', c);
    cuad([x, Y0, Z1 - 0.04], [x + 0.24, Y0, Z1 - 0.04], [x + 0.13, Y0 - 0.22, Z1 - 0.04], [x + 0.11, Y0 - 0.22, Z1 - 0.04], 'liso', c);
  }
  for (let i = 0; i < 12; i++) {
    const z = 0.12 + i * 0.35, c = cols[i % 3];
    for (const x of [X0 + 0.01, X1 - 0.01])
      cuad([x, Y0, z], [x, Y0, z + 0.24], [x, Y0 - 0.22, z + 0.13], [x, Y0 - 0.22, z + 0.11], 'liso', c);
  }

  // columns
  for (const x of [0.5, 8.35, 14.4]) {
    const h = x === 8.35 ? 0.36 : 0.27;
    caja(x - h, x + h, 0, Y0, 1.95, 2.5, 'liso', 0xdedcd5);
    caja(x - h - 0.03, x + h + 0.03, 0, 0.55, 1.92, 2.53, 'liso', 0x8a8c8c);
  }

  // ---------- PUMP ISLAND ----------
  caja(6.7, 10.0, 0, 0.16, 1.65, 2.8, 'concreto', 0xb5b3ab);
  caja(6.7, 10.0, 0.02, 0.13, 1.62, 1.65, 'liso', AMAR);
  for (const x of [7.05, 8.95]) {
    caja(x, x + 0.75, 0.16, 0.85, 1.9, 2.5, 'liso', 0xe88a1c);
    caja(x, x + 0.75, 0.85, 2.15, 1.9, 2.5, 'liso', 0xd9dad8);
    caja(x - 0.05, x + 0.8, 2.15, 2.3, 1.86, 2.54, 'liso', ROJO);
    for (const c of ['frente', 'fondo']) {
      const s = c === 'frente' ? -1 : 1, p = c === 'frente' ? 1.9 : 2.5;
      pano(c, x + 0.1, x + 0.65, 1.6, 2.02, p + s * 0.012, 'vidrio', 0x20282b);
      for (let k = 0; k < 3; k++)
        pano(c, x + 0.12 + k * 0.19, x + 0.24 + k * 0.19, 0.95, 1.45, p + s * 0.012, 'liso', [NEGRO, ROJO, 0x2a4f9c][k]);
    }
    // V-Power topper
    caja(x + 0.32, x + 0.42, 2.3, 2.75, 2.15, 2.25, 'metal', MET);
    caja(x - 0.08, x + 0.83, 2.75, 3.3, 2.1, 2.3, 'liso', ROJO);
    aviso('frente', x - 0.05, x + 0.8, 2.78, 3.27, 2.08, 'V-Power', {fondo: ROJO, tinta: 0xffffff});
    aviso('fondo', x - 0.05, x + 0.8, 2.78, 3.27, 2.32, 'V-Power', {fondo: ROJO, tinta: 0xffffff});
  }
  // small yellow price board on the island
  caja(9.8, 9.86, 0.16, 1.1, 2.0, 2.06, 'metal', MET);
  caja(9.72, 9.98, 1.1, 2.0, 1.98, 2.08, 'liso', AMAR);
}
