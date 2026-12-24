export const medidas = { ancho: 12.2, fondo: 141.1, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x4b4e58, GRIS_L = 0x555862, JUNTA = 0x34363e, NEGRO = 0x1c1d21;
  const AMAR = 0xd9a514, ROJO = 0xa82622, VID = 0x20262c, CUB = 0x74767a, VERDE = 0x5f8a35;

  // Solid volume with a parapet around a slightly sunken roof
  function volumen(x0, x1, z0, z1, y0, h, color){
    const t = 0.18, r = h - 0.4;
    caja(x0, x1, y0, r, z0, z1, 'liso', color);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', CUB);
    caja(x0, x1, r, h, z0, z0 + t, 'liso', color);
    caja(x0, x1, r, h, z1 - t, z1, 'liso', color);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, 'liso', color);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, 'liso', color);
  }
  // Cladding joints
  function juntas(cara, a0, a1, y0, y1, p, nx, ny){
    const g = 0.018;
    for (let i = 1; i < nx; i++){
      const a = a0 + (a1 - a0) * i / nx;
      pano(cara, a - g, a + g, y0, y1, p, 'liso', JUNTA);
    }
    for (let j = 1; j < ny; j++){
      const y = y0 + (y1 - y0) * j / ny;
      pano(cara, a0, a1, y - g, y + g, p, 'liso', JUNTA);
    }
  }

  // ---------- 1. FRONT PAVILION (right half of the lot, on the street) ----------
  const fx0 = 6.2, fx1 = 11.95, fz = 0.25, fz1 = 8.3, yb = 2.65, hF = 6.2;
  // recessed ground floor
  caja(fx0 + 0.2, fx1 - 0.1, 0, yb, fz + 0.35, fz1, 'liso', NEGRO);
  // grey clad upper box, overhanging
  volumen(fx0, fx1, fz, fz1, yb, hF, GRIS);
  caja(fx0 - 0.03, fx1 + 0.03, hF, hF + 0.06, fz - 0.03, fz + 0.2, 'metal', JUNTA);
  caja(fx0 - 0.03, fx0 + 0.2, hF, hF + 0.06, fz + 0.2, fz1, 'metal', JUNTA);
  caja(fx1 - 0.2, fx1 + 0.03, hF, hF + 0.06, fz + 0.2, fz1, 'metal', JUNTA);
  juntas('frente', fx0, fx1, yb, hF, fz - 0.015, 3, 3);
  juntas('izq', fz, 7.95, yb, hF, fx0 - 0.015, 4, 3);
  juntas('der', fz, fz1, yb, hF, fx1 + 0.015, 4, 3);
  // small spotlights on the cladding
  for (let i = 0; i < 4; i++){
    const x = fx0 + 0.75 + i * 1.42;
    caja(x - 0.07, x + 0.07, 5.05, 5.17, fz - 0.14, fz, 'metal', 0x9a9ca0);
  }
  // street front: corner post, yellow panel, dark glazing
  const gp = fz + 0.35;
  caja(fx0 + 0.05, fx0 + 0.4, 0, yb, fz + 0.05, gp + 0.05, 'liso', NEGRO);
  caja(fx0 + 0.45, 9.0, 0.2, yb - 0.08, gp - 0.12, gp, 'liso', AMAR);
  pano('frente', 7.8, 7.83, 0.2, yb - 0.08, gp - 0.135, 'liso', 0xa87d10);
  caja(9.0, 9.14, 0, yb, gp - 0.16, gp, 'metal', NEGRO);
  ventana('frente', 9.16, 10.45, 0.12, yb - 0.08, gp - 0.02, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 10.5, 11.75, 0.12, yb - 0.08, gp - 0.02, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(11.76, 11.9, 0, yb, gp - 0.16, gp, 'metal', NEGRO);
  // left flank of the pavilion: yellow panels and dark entrance
  const sx = fx0 + 0.2;
  caja(sx - 0.1, sx, 0.15, yb - 0.08, 0.95, 3.3, 'liso', AMAR);
  ventana('izq', 3.45, 5.35, 0.05, yb - 0.1, sx - 0.02, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(sx - 0.1, sx, 0.15, yb - 0.08, 5.5, 7.1, 'liso', AMAR);
  caja(sx - 0.12, sx, 0, yb, 7.15, 7.35, 'liso', NEGRO);
  // right flank: red service door
  caja(fx1 - 0.1, fx1 + 0.03, 0, 2.45, 0.9, 3.1, 'metal', ROJO);
  for (let i = 1; i < 8; i++){
    const z = 0.9 + i * 0.275;
    pano('der', z - 0.02, z + 0.02, 0.08, 2.38, fx1 + 0.045, 'metal', 0x7c1a18);
  }

  // ---------- 2. MAIN BODY, set back on the left ----------
  const bx0 = 0.4, bx1 = 11.95, bz = 8.2, bz1 = 48, hB = 5.75;
  volumen(bx0, bx1, bz, bz1, 0, hB, GRIS_L);
  caja(bx0 - 0.04, fx0, hB, hB + 0.05, bz - 0.04, bz + 0.18, 'metal', JUNTA);
  juntas('frente', bx0, fx0, 2.65, hB, bz - 0.015, 3, 3);
  pano('frente', bx0, fx0, 2.62, 2.67, bz - 0.02, 'liso', JUNTA);
  // yellow panel in a dark frame, and glazed door beside it
  caja(bx0 + 0.15, 3.65, 0, 2.5, bz - 0.06, bz, 'liso', NEGRO);
  caja(bx0 + 0.3, 3.5, 0.35, 2.35, bz - 0.12, bz - 0.05, 'liso', AMAR);
  ventana('frente', 4.0, 5.9, 0.05, 2.45, bz - 0.01, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});

  // left flank along the alley: small shopfronts, grey / red bays
  juntas('izq', bz, bz1, 3.1, hB, bx0 - 0.015, 16, 2);
  for (let i = 0; i < 8; i++){
    const a = bz + 0.5 + i * 4.92, b = a + 4.4;
    const rojo = i > 1;
    pano('izq', a, b, 0, 3.0, bx0 - 0.02, 'liso', rojo ? ROJO : NEGRO);
    ventana('izq', a + 0.3, a + 2.7, 0.5, 2.4, bx0 - 0.03, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('izq', a + 3.0, a + 4.1, 0.05, 2.4, bx0 - 0.03, {vidrio: VID, marco: NEGRO});
    caja(bx0 - 0.18, bx0, 2.6, 3.0, a, b, 'liso', i === 0 ? AMAR : (i % 3 === 0 ? VERDE : ROJO));
  }
  // right flank: long blank panelled wall
  juntas('der', fz1, bz1, 0.3, hB, bx1 + 0.015, 16, 3);
  pano('der', fz1, bz1, 0, 0.3, bx1 + 0.02, 'concreto', 0x55565a);

  // ---------- 3. LOWER REAR BODIES ----------
  const partes = [[48, 80, 4.9, 0x4f525b], [80, 111, 4.5, 0x575a62], [111, 140.9, 4.2, 0x4f525b]];
  for (let k = 0; k < partes.length; k++){
    const z0 = partes[k][0], z1 = partes[k][1], h = partes[k][2];
    volumen(bx0, bx1, z0, z1, 0, h, partes[k][3]);
    juntas('der', z0, z1, 0.3, h, bx1 + 0.015, 10, 2);
    juntas('izq', z0, z1, 3.1, h, bx0 - 0.015, 10, 1);
    const n = 5, paso = (z1 - z0) / n;
    for (let i = 0; i < n; i++){
      const a = z0 + i * paso + 0.5, b = a + paso - 1.0;
      ventana('izq', a, a + 3.0, 0.7, 2.4, bx0 - 0.01, {vidrio: VID, marco: NEGRO, nx: 3});
      caja(bx0 - 0.05, bx0, 0, 2.4, b - 1.4, b, 'metal', i % 2 ? ROJO : NEGRO);
      caja(bx0 - 0.15, bx0, 2.6, 2.95, a, b, 'liso', ROJO);
    }
  }

  // ---------- 4. BACK WALL ----------
  juntas('fondo', bx0, bx1, 0.3, 4.2, 140.915, 4, 2);
  ventana('fondo', 1.6, 4.2, 1.2, 2.5, 140.91, {vidrio: VID, marco: NEGRO, nx: 2});
  pano('fondo', 7.2, 10.2, 0, 2.8, 140.93, 'metal', 0x6c6f75);

  // ---------- 5. ROOF ELEMENTS ----------
  for (let i = 0; i < 6; i++){
    const z = 14 + i * 6;
    caja(3.2, 5.2, hB - 0.4, hB - 0.1, z, z + 1.6, 'vidrio', 0x8fa3ad);
  }
  caja(8.2, 9.8, hB - 0.4, hB + 0.3, 20, 21.4, 'metal', 0x9b9ea2);
  caja(8.2, 9.8, hB - 0.4, hB + 0.3, 33, 34.4, 'metal', 0x9b9ea2);
  for (let k = 0; k < partes.length; k++){
    const h = partes[k][2] - 0.4;
    for (let i = 0; i < 3; i++){
      const z = partes[k][0] + 5 + i * 9;
      caja(5, 7.2, h, h + 0.3, z, z + 1.8, 'vidrio', 0x8fa3ad);
    }
  }
}
