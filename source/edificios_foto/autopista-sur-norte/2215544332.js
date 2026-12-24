export const medidas = { ancho: 16.5, fondo: 23.5, alto: 9.06 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.5, ZB = 22;
  const ROJO = 0xc9302c, ROJO_OSC = 0x7d1c1e, BLANCO = 0xe6e6e4, GRIS = 0xb9b8b3;
  const NEGRO = 0x1d1e21, TECHO = 0x55574f, VID = 0x2c363d, PISO = 1.3;
  const yb = z => 8.75 - 0.09 * (z - 0.1); // underside of the sloped roof
  const ZF = 3.5;

  // ---------- Main massing ----------
  caja(0, W, 0, 6.5, ZF, ZB - 0.2, 'liso', 0xd6d5d0);
  const zb = ZB - 0.2;
  pano('frente', 0, W, 6.5, yb(ZF), ZF, 'liso', 0x3a3d40);
  cuad([0, 6.5, ZF], [0, 6.5, zb], [0, yb(zb), zb], [0, yb(ZF), ZF], 'liso', 0xd6d5d0);
  cuad([W, 6.5, ZF], [W, 6.5, zb], [W, yb(zb), zb], [W, yb(ZF), ZF], 'liso', 0xd6d5d0);
  pano('fondo', 0, W, 6.5, yb(zb), zb, 'liso', 0xd6d5d0);

  // ---------- Single-pitch roof, high at the street ----------
  const t = 0.25, z0 = 0.1;
  inclinado(0, W, yb(z0) + t, z0, yb(ZB) + t, ZB, 'metal', TECHO);
  cuad([0, yb(z0), z0], [W, yb(z0), z0], [W, yb(ZB), ZB], [0, yb(ZB), ZB], 'liso', 0x45474a);
  cuad([0, yb(z0), z0], [W, yb(z0), z0], [W, yb(z0) + t, z0], [0, yb(z0) + t, z0], 'metal', 0x5e6058);
  cuad([0, yb(ZB), ZB], [W, yb(ZB), ZB], [W, yb(ZB) + t, ZB], [0, yb(ZB) + t, ZB], 'metal', TECHO);
  for (const x of [0, W])
    cuad([x, yb(z0), z0], [x, yb(ZB), ZB], [x, yb(ZB) + t, ZB], [x, yb(z0) + t, z0], 'metal', 0x5e6058);
  // corrugation
  for (let i = 0; i < 33; i++) {
    const a = i * 0.5 + 0.05, b = a + 0.12, c = a + 0.24;
    const f = yb(z0) + t, g = yb(ZB) + t;
    cuad([a, f, z0], [b, f + 0.05, z0], [b, g + 0.05, ZB], [a, g, ZB], 'metal', 0x62645c);
    cuad([b, f + 0.05, z0], [c, f, z0], [c, g, ZB], [b, g + 0.05, ZB], 'metal', 0x4b4d47);
  }
  // beams under the eave
  for (let i = 0; i <= 6; i++) {
    const x = 0.35 + i * (15.35 / 6);
    for (const d of [-0.05, 0.05])
      cuad([x + d, yb(z0), z0], [x + d, yb(ZF), ZF], [x + d, yb(ZF) - 0.28, ZF], [x + d, yb(z0) - 0.1, z0], 'metal', 0x303236);
    cuad([x - 0.05, yb(z0) - 0.1, z0], [x + 0.05, yb(z0) - 0.1, z0], [x + 0.05, yb(ZF) - 0.28, ZF], [x - 0.05, yb(ZF) - 0.28, ZF], 'metal', 0x303236);
  }

  // ---------- White end walls carrying the roof ----------
  caja(0, 0.35, 0, 8.66, 1.2, ZF, 'liso', BLANCO);
  caja(15.7, W, 0, 8.66, 1.2, ZF, 'liso', BLANCO);

  // ---------- Set-back glazed upper storey ----------
  rejilla(0.35, 15.7, 6.5, 8.36, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, ZF - 0.02, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.06 });
  }, { margenX: 0.03, margenY: 0 });

  // ---------- Entrance platform, stairs, planter ----------
  caja(0.35, 10.2, 0, PISO, 1.2, ZF, 'concreto', GRIS);
  const n = 7, dz = 2.7 / n, dh = PISO / n;
  for (let i = 0; i < n; i++) {
    const z = -1.5 + i * dz;
    caja(4, 10.2, 0, dh * (i + 1), z, 1.2, 'concreto', i % 2 ? 0xc3c2bd : 0xbab9b4);
    caja(10.2, 10.35, 0, dh * (i + 1) + 0.1, z, 1.2, 'concreto', 0x8f9498);
  }
  caja(0, 4, 0, 0.45, -1.5, 1.2, 'concreto', 0xc4c3be);
  caja(0, 4, 0.45, 1.2, -0.9, 1.2, 'ladrillo', 0x76564a);
  techo(0.12, 3.88, -0.78, 1.15, 1.22, 'concreto', 0x5d6267);
  baranda('frente', 0.05, 3.95, 0.45, -1.42, { alto: 0.95, color: NEGRO, cada: 1.2 });
  for (let k = 1; k <= 3; k++) caja(0.05, 3.95, 0.45 + k * 0.23, 0.48 + k * 0.23, -1.43, -1.4, 'metal', NEGRO);

  // sloped black stair railings
  for (const x of [4.08, 10.27]) {
    for (let k = 1; k <= 4; k++) {
      const h = k * 0.24;
      cuad([x, 0.18 + h, -1.45], [x, PISO + h, 1.0], [x, PISO + h + 0.05, 1.0], [x, 0.23 + h, -1.45], 'metal', NEGRO);
    }
    for (let i = 0; i < 4; i++) {
      const z = -1.45 + i * 0.8, y = 0.18 + (z + 1.45) * (PISO - 0.18) / 2.45;
      caja(x - 0.025, x + 0.025, Math.max(0, y - 0.2), y + 1.0, z, z + 0.05, 'metal', NEGRO);
    }
  }

  // ---------- Left bay: glass behind a black grille ----------
  ventana('frente', 0.4, 2.5, PISO, 6.3, ZF - 0.02, { vidrio: VID, marco: NEGRO, nx: 2, ny: 3 });
  const reja = (a, b, y0, y1, z, paso) => {
    const m = Math.round((b - a) / paso);
    for (let i = 0; i <= m; i++) {
      const x = a + (b - a - 0.03) * i / m;
      caja(x, x + 0.03, y0, y1, z, z + 0.03, 'metal', NEGRO);
    }
    for (const y of [y0 + 0.08, (y0 + y1) / 2, y1 - 0.06])
      caja(a, b, y, y + 0.06, z - 0.01, z + 0.04, 'metal', NEGRO);
  };
  reja(0.35, 2.75, PISO, 4.4, 1.5, 0.16);

  // ---------- Slanted red portal ----------
  const zp = 1.0, y1 = 6.5;
  const oB = 2.85, iB = 3.35, oT = 2.3, iT = 3.0;
  cuad([oB, PISO, zp], [iB, PISO, zp], [iT, y1, zp], [oT, y1, zp], 'liso', ROJO);
  cuad([oB, PISO, zp], [oB, PISO, ZF], [oT, y1, ZF], [oT, y1, zp], 'liso', 0xb52a28);
  cuad([iB, PISO, zp], [iB, PISO, ZF], [iT, y1, ZF], [iT, y1, zp], 'liso', 0xa42526);
  techo(oT, iT, zp, ZF, y1, 'liso', ROJO);
  // block above the entrance, red top band, white sign panel
  caja(3.0, 10.2, 4.2, 6.48, 1.25, ZF, 'liso', 0xb52a28);
  caja(2.95, 10.2, 5.85, 6.5, zp, 1.3, 'liso', ROJO);
  caja(3.05, 10.2, 4.2, 5.85, 1.13, 1.3, 'liso', 0xededeb);

  // signs
  aviso('frente', 4.7, 7.9, 5.95, 6.4, zp - 0.02, 'Punto de Fábrica', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 6.0, 8.2, 5.4, 5.78, 1.11, 'cerámica', { fondo: 0xededeb, tinta: 0xc9302c });
  aviso('frente', 5.9, 9.3, 4.58, 5.42, 1.1, 'italia', { fondo: 0xededeb, tinta: 0x35373b });
  aviso('frente', 5.9, 9.3, 4.28, 4.55, 1.11, 'Un paso adelante en decoración', { fondo: 0xededeb, tinta: 0xc9302c });
  // diamond logo
  const rombo = (cx, cy, rx, ry, z, col) =>
    cuad([cx - rx, cy, z], [cx, cy - ry, z], [cx + rx, cy, z], [cx, cy + ry, z], 'liso', col);
  rombo(5.1, 5.02, 0.72, 0.68, 1.11, ROJO);
  rombo(5.1, 5.02, 0.6, 0.56, 1.10, 0xededeb);
  rombo(5.1, 5.02, 0.54, 0.5, 1.09, ROJO);
  rombo(5.1, 5.24, 0.2, 0.15, 1.08, 0xededeb);
  rombo(4.88, 4.98, 0.12, 0.17, 1.08, 0xe88a84);
  rombo(5.32, 4.98, 0.12, 0.17, 1.08, 0xe88a84);

  // recessed entrance behind the grille
  pano('frente', 3.35, 5.3, PISO, 4.2, ZF - 0.03, 'liso', ROJO_OSC);
  for (let i = 1; i < 8; i++)
    caja(3.35 + i * 0.244, 3.38 + i * 0.244, PISO, 4.2, ZF - 0.07, ZF, 'liso', 0x611518);
  ventana('frente', 5.3, 7.0, PISO, 4.15, ZF - 0.02, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  ventana('frente', 7.0, 8.6, PISO, 4.15, ZF - 0.02, { vidrio: 0x36434a, marco: NEGRO, nx: 2, ny: 1 });
  ventana('frente', 8.6, 10.15, PISO, 4.15, ZF - 0.02, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  reja(3.3, 10.2, PISO, 4.2, 1.35, 0.15);
  for (const x of [5.0, 6.7, 8.4, 10.1])
    caja(x, x + 0.08, PISO, 4.2, 1.32, 1.42, 'metal', NEGRO);

  // ---------- Projecting red box ----------
  caja(10.2, 15.2, 3.1, 6.5, zp, ZF, 'liso', ROJO);
  pano('frente', 10.2, 15.2, 3.1, 3.14, zp - 0.01, 'liso', 0x9e2524);

  // ---------- White base with roller shutter ----------
  caja(10.2, 10.95, 0, 3.1, 1.2, ZF, 'liso', BLANCO);
  caja(15.1, 15.7, 0, 3.6, 1.2, ZF, 'liso', BLANCO);
  caja(10.95, 15.1, 2.85, 3.1, 1.2, ZF, 'liso', BLANCO);
  caja(10.95, 15.1, 0, 2.85, 1.7, ZF, 'metal', 0xa6abad);
  for (let i = 0; i < 19; i++)
    caja(11.0, 15.05, 0.05 + i * 0.147, 0.13 + i * 0.147, 1.66, 1.7, 'metal', 0xb9bebf);
  caja(10.95, 11.03, 0, 2.85, 1.6, 1.7, 'metal', 0x8b9092);
  caja(15.02, 15.1, 0, 2.85, 1.6, 1.7, 'metal', 0x8b9092);

  // dark vertical slot between the red box and the white column
  caja(15.2, 15.7, 3.6, 6.4, 2.0, ZF, 'liso', 0x2a2024);
  ventana('frente', 15.22, 15.68, 3.65, 6.35, 1.99, { vidrio: 0x231f26, marco: NEGRO, nx: 1, ny: 3, grosor: 0.05 });

  // ---------- Sides (party walls) and back ----------
  for (let i = 1; i < 5; i++) {
    const z = ZF + i * 3.65;
    pano('izq', z - 0.12, z + 0.12, 0, 6.5, 0, 'concreto', 0xb5b4ae);
    pano('der', z - 0.12, z + 0.12, 0, 6.5, W, 'concreto', 0xb5b4ae);
  }
  rejilla(0.8, 15.7, 4.1, 5.7, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, zb, { vidrio: VID, marco: 0x4a4d50, nx: 3, ny: 1 });
  }, { margenX: 0.35, margenY: 0 });
  rejilla(6.8, 15.7, 1.2, 2.7, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, zb, { vidrio: VID, marco: 0x4a4d50, nx: 3, ny: 1 });
  }, { margenX: 0.35, margenY: 0 });
  caja(1.5, 5, 0, 3, zb, zb + 0.06, 'metal', 0x8f9496);
  for (let i = 1; i < 10; i++)
    caja(1.5, 5, i * 0.3, i * 0.3 + 0.04, zb + 0.06, zb + 0.09, 'metal', 0x777c7e);
}
