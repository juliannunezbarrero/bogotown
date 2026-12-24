export const medidas = { ancho: 19.3, fondo: 20.6, alto: 17.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a59, BR2 = 0xa87252, DK = 0x24262a, GL = 0x4a545b, GR = 0x85837d;
  const F = 2.65;

  // hollow parapet rim around a flat roof
  function pretil(x0, x1, z0, z1, y0, y1, c) {
    const t = 0.2;
    caja(x0, x1, y0, y1, z0, z0 + t, 'ladrillo', c);
    caja(x0, x1, y0, y1, z1 - t, z1, 'ladrillo', c);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'ladrillo', c);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'ladrillo', c);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y0 + 0.02, 'concreto', GR);
  }

  // ---------- LEFT BLOCK (projects towards the street) ----------
  const LX = 7.6, LH = 13.5, RZ = 6.2;
  caja(0.1, LX, 0, LH - 0.4, 0, 20.5, 'ladrillo', BR);
  pretil(0.1, LX, 0, 20.5, LH - 0.4, LH, BR);
  // narrow stepped strip at the inner corner
  caja(LX, 8.05, 0, LH - 0.15, 4.7, RZ + 0.1, 'ladrillo', BR2);

  for (let k = 0; k < 5; k++) {
    const y = 1.6 + 2.4 * k;
    // tall slim window of the street face
    ventana('frente', 3.7, 4.35, y, y + 1.4, 0, {vidrio: k === 1 ? 0xb9bfbd : GL, marco: DK, grosor: 0.06});
    // return wall, two columns plus the slim corner one
    ventana('der', 1.0, 1.75, y + 0.45, y + 1.35, LX, {vidrio: 0x59636a, marco: DK, grosor: 0.06});
    ventana('der', 3.2, 3.95, y + 0.45, y + 1.3, LX, {vidrio: 0x3b4247, marco: DK, grosor: 0.06, nx: k === 0 ? 4 : 1});
    ventana('der', 5.1, 5.65, y + 0.1, y + 1.4, 8.05, {vidrio: GL, marco: DK, grosor: 0.06});
    // left side (inferred)
    ventana('izq', 4.2, 5.0, y + 0.4, y + 1.35, 0.1, {vidrio: GL, marco: DK});
    ventana('izq', 9.4, 10.8, y + 0.2, y + 1.35, 0.1, {vidrio: GL, marco: DK, nx: 2});
    ventana('izq', 15.2, 16.6, y + 0.2, y + 1.35, 0.1, {vidrio: GL, marco: DK, nx: 2});
    // back
    ventana('fondo', 2.6, 4.8, y + 0.1, y + 1.4, 20.5, {vidrio: GL, marco: DK, nx: 3});
  }

  // ---------- RIGHT BLOCK ----------
  const RH = 14.2, SX = 17.6, EX = 19.2, CZ = 6.6;
  const GX = 19.03, GZ = 6.77;       // recessed glazing planes
  caja(LX, SX, 0, RH - 0.4, RZ, 20.5, 'ladrillo', BR);
  caja(SX, GX, 0, RH - 0.4, GZ, 20.35, 'liso', 0x35363a);
  // brick bands wrapping round the corner
  caja(SX, EX, 0, 1.15, CZ, 20.5, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    const b0 = 2.65 + F * k;
    const b1 = k === 4 ? RH - 0.4 : b0 + 1.15;
    caja(SX, EX, b0, b1, CZ, 20.5, 'ladrillo', BR);
  }
  // terrace parapet, following the corner step
  caja(LX, SX, RH - 0.4, RH, RZ, RZ + 0.2, 'ladrillo', BR);
  caja(SX, EX, RH - 0.4, RH, CZ, CZ + 0.2, 'ladrillo', BR);
  caja(SX - 0.2, SX, RH - 0.4, RH, RZ + 0.2, CZ + 0.2, 'ladrillo', BR);
  caja(EX - 0.2, EX, RH - 0.4, RH, CZ + 0.2, 20.5, 'ladrillo', BR);
  caja(LX, LX + 0.2, RH - 0.8, RH, RZ + 0.2, 20.5, 'ladrillo', BR);
  caja(LX + 0.2, EX - 0.2, RH - 0.4, RH, 20.3, 20.5, 'ladrillo', BR);
  techo(LX + 0.2, SX, RZ + 0.2, 20.3, RH - 0.38, 'concreto', GR);
  techo(SX, EX - 0.2, CZ + 0.2, 20.3, RH - 0.38, 'concreto', GR);

  // ribbon glazing, colours by storey (blinds and curtains)
  const c1 = [0xb9c2bd, 0xa3aaa2, 0x33373b, 0xb4bbc0, 0x5d676c];
  const c2 = [0x7a6247, 0xc3c8c8, 0x454b50, 0xc4c9c6, 0x7f898c];
  const n1 = [4, 5, 5, 8, 5];
  const PZ = 13.3;                   // dark pier between the two bays
  for (let k = 0; k < 5; k++) {
    const y0 = 1.15 + F * k, y1 = y0 + 1.5;
    // corner bay on the street face
    ventana('frente', SX + 0.03, GX, y0, y1, GZ,
      {vidrio: [0x9aa5a6, 0x7d888c, 0x3a3f44, 0x9ba4a8, 0x707b81][k], marco: DK, nx: 2, grosor: 0.06});
    // long side facade
    if (k === 4) {
      ventana('der', GZ, 10.3, y0, y1, GX, {vidrio: c1[k], marco: DK, nx: 3, grosor: 0.05});
      ventana('der', 10.3, PZ - 0.25, y0, y1, GX, {vidrio: 0xc9cdca, marco: DK, nx: 1, ny: 5, grosor: 0.05});
    } else {
      ventana('der', GZ, PZ - 0.25, y0, y1, GX, {vidrio: c1[k], marco: DK, nx: n1[k], grosor: 0.05});
    }
    caja(GX, GX + 0.1, y0, y1, PZ - 0.22, PZ + 0.02, 'metal', 0x1e2023);
    caja(GX, GX + 0.1, y0, y1, PZ + 0.14, PZ + 0.35, 'metal', 0x2b2e32);
    if (k === 0) {
      ventana('der', PZ + 0.38, 20.3, y0, y1, GX, {vidrio: c2[k], marco: 0x4b3a2a, nx: 4, ny: 6, grosor: 0.05});
    } else if (k === 1) {
      ventana('der', PZ + 0.38, 18.2, y0, y1, GX, {vidrio: c2[k], marco: DK, nx: 3, grosor: 0.05});
      ventana('der', 18.2, 20.3, y0, y1, GX, {vidrio: 0x30363a, marco: 0xd0d0cc, nx: 2, grosor: 0.06});
    } else {
      ventana('der', PZ + 0.38, 20.3, y0, y1, GX, {vidrio: c2[k], marco: DK, nx: 4, grosor: 0.05});
    }
    // single window column on the big blank brick wall
    const w0 = y0 + 0.25;
    ventana('frente', 12.5, 13.8, w0, w0 + 1.02, RZ,
      {vidrio: k === 3 ? 0x9aa4a8 : 0x414a50, marco: DK, nx: k === 1 ? 5 : 2, grosor: 0.06});
    caja(12.42, 13.88, w0 - 0.08, w0, RZ - 0.06, RZ, 'ladrillo', 0x8d5f46);
    // little terracotta vents
    caja(14.55, 14.72, w0 + 1.1, w0 + 1.27, RZ - 0.03, RZ, 'liso', 0x6e3f2c);
    if (k === 1 || k === 2) caja(8.9, 9.1, w0 + 0.6, w0 + 0.8, RZ - 0.03, RZ, 'liso', 0x6e3f2c);
    if (k === 4) caja(11.75, 11.92, w0 + 1.1, w0 + 1.27, RZ - 0.03, RZ, 'liso', 0x6e3f2c);
    // back (inferred)
    ventana('fondo', 9.4, 11.8, y0 + 0.1, y1, 20.5, {vidrio: GL, marco: DK, nx: 3});
    ventana('fondo', 14.4, 16.8, y0 + 0.1, y1, 20.5, {vidrio: GL, marco: DK, nx: 3});
  }
  // rear door
  caja(6.2, 7.3, 0, 2.2, 20.5, 20.55, 'metal', 0x33302d);

  // ---------- PENTHOUSE ----------
  const T = RH - 0.4, PH = 16.75, P0 = 10.6, P1 = 17;
  caja(9.6, 18.95, T, PH - 0.3, P0, P1, 'ladrillo', BR);
  caja(9.5, 19.1, PH - 0.55, PH, P0 - 0.05, P1 + 0.1, 'ladrillo', BR);
  techo(9.7, 18.9, P0 + 0.15, P1 - 0.1, PH + 0.01, 'concreto', GR);
  ventana('der', P0 + 0.1, 13.5, RH, PH - 0.57, 18.95, {vidrio: 0xaeb6b6, marco: DK, nx: 2, grosor: 0.05});
  caja(18.95, 19.05, RH, PH - 0.55, 13.5, 14.0, 'metal', 0x1e2023);
  ventana('der', 14.0, P1 - 0.1, RH, PH - 0.57, 18.95, {vidrio: 0x929c9f, marco: 0x55595c, nx: 7, grosor: 0.05});
  ventana('frente', 10.2, 14.0, T + 0.05, PH - 0.6, P0, {vidrio: 0x4d575d, marco: DK, nx: 4});
  ventana('frente', 14.5, 18.6, T + 0.05, PH - 0.6, P0, {vidrio: 0x4d575d, marco: DK, nx: 4});
  ventana('fondo', 11, 17.5, T + 0.05, PH - 0.6, P1, {vidrio: GL, marco: DK, nx: 6});
  ventana('izq', 12.4, 14.6, T + 0.7, PH - 0.6, 9.6, {vidrio: GL, marco: DK, nx: 2});
  // stair / tank core
  caja(10.2, 13.2, T, 17.25, 15.2, 18.6, 'ladrillo', BR2);
  techo(10.3, 13.1, 15.3, 18.5, 17.27, 'concreto', GR);

  // ---------- BLACK PERGOLA over the front terrace ----------
  const Y = 16.5;
  const zf = RZ + 0.05;
  caja(7.7, 19.2, Y, Y + 0.2, zf, zf + 0.12, 'metal', DK);
  caja(7.7, 19.2, Y, Y + 0.2, P0 - 0.17, P0 - 0.05, 'metal', DK);
  caja(7.7, 7.82, Y, Y + 0.2, zf + 0.12, P0 - 0.17, 'metal', DK);
  caja(19.08, 19.2, Y, Y + 0.2, zf + 0.12, P0 - 0.17, 'metal', DK);
  caja(7.82, 19.08, Y + 0.02, Y + 0.14, 8.3, 8.4, 'metal', DK);
  for (let i = 0; i < 4; i++) {
    const x = 10.55 + i * 2.8;
    if (x < 19) caja(x, x + 0.1, Y, Y + 0.18, zf + 0.12, P0 - 0.17, 'metal', DK);
  }
  // timber slats
  for (let i = 0; i < 26; i++) {
    const z = zf + 0.16 + i * 0.155;
    caja(7.82, 19.08, Y + 0.12, Y + 0.16, z, z + 0.085, 'liso', 0x3d3732);
  }
  // posts, standing on parapet and terrace
  for (const x of [7.7, 12.9]) caja(x, x + 0.12, RH - 0.1, Y, zf, zf + 0.12, 'metal', DK);
  caja(17.45, 17.57, RH - 0.1, Y, zf, zf + 0.12, 'metal', DK);
  caja(19.06, 19.18, RH - 0.1, Y, CZ + 0.02, CZ + 0.14, 'metal', DK);
  caja(7.7, 7.82, T - 0.3, Y, P0 - 0.17, P0 - 0.05, 'metal', DK);
  // glass balustrade on the street side
  baranda('frente', 7.85, 17.5, RH, RZ + 0.1, {alto: 1.0, color: 0xb9bec0, vidrio: 0xb4c2c8});
  baranda('frente', 17.6, 19.0, RH, CZ + 0.1, {alto: 1.0, color: 0xb9bec0, vidrio: 0xb4c2c8});
  baranda('izq', 6.4, P0 - 0.2, RH, 7.7, {alto: 1.0, color: 0xb9bec0, vidrio: 0xb4c2c8});
  // dark glazed screen on the right-hand side
  ventana('der', CZ + 0.14, P0, RH, Y, 19.08, {vidrio: 0x596268, marco: DK, nx: 4, ny: 2, grosor: 0.07});
  pano('izq', CZ + 0.14, P0, RH, Y, 19.06, 'vidrio', 0x596268);

  // rear open terrace
  baranda('der', P1 + 0.1, 20.4, RH, 19.1, {alto: 0.6, color: DK, cada: 0.6});
  baranda('fondo', 13.4, 19.1, RH, 20.4, {alto: 0.6, color: DK, cada: 0.6});
}
