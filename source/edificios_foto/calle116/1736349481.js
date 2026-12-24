export const medidas = { ancho: 10.7, fondo: 22.7, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x59534f, OSC = 0x2b2c2e, GRISC = 0x77726d, BLANCO = 0xd3d6d6;
  const VID = 0x3c4c50, VOSC = 0x26333a, LETRA = 0xc9cecb, MARCO = 0xaeb4b5;
  const L = 0, R = 10.45, F = 1.25, H = 7.3;

  // ---------- Main volumes ----------
  caja(0.05, 10.3, 0, 5.8, F, 12, 'liso', OSC);            // showroom
  caja(L, R, 5.75, H, 0.95, 12, 'metal', GRIS);            // deep fascia band
  caja(L, 10.4, 0, 6.5, 12, 22.05, 'concreto', 0x8a8580);  // rear workshop
  caja(L, 0.12, 0, 5.8, 1.0, 12, 'liso', GRIS);            // left party wall
  caja(0.05, 10.38, 0, 0.18, 1.08, 12, 'concreto', 0x77736e);

  // fascia panel joints and edge trims
  for (let i = 1; i < 7; i++) {
    const x = i * R / 7;
    pano('frente', x - 0.012, x + 0.012, 5.8, 7.24, 0.94, 'liso', 0x443f3c);
  }
  for (let i = 1; i < 7; i++) {
    const z = 0.95 + i * 11.05 / 7;
    pano('der', z - 0.012, z + 0.012, 5.8, 7.24, R + 0.01, 'liso', 0x443f3c);
  }
  caja(L, R, H, H + 0.06, 0.95, 1.15, 'metal', GRISC);
  caja(R - 0.2, R, H, H + 0.06, 1.15, 12, 'metal', GRISC);
  caja(L, 0.2, H, H + 0.06, 1.15, 12, 'metal', GRISC);
  techo(0.2, R - 0.2, 1.15, 12, H + 0.02, 'concreto', 0x85827d);

  // ---------- Front curtain wall ----------
  pano('frente', 0.12, 10.3, 0.18, 5.75, F - 0.02, 'vidrio', VID);
  const filas = [2.45, 3.5, 4.6];
  for (const y of filas) caja(0.12, 10.36, y - 0.045, y + 0.045, F - 0.09, F + 0.02, 'metal', BLANCO);
  caja(0.12, 10.36, 0.18, 0.28, F - 0.09, F + 0.02, 'metal', MARCO);
  caja(0.12, 10.36, 5.66, 5.75, F - 0.09, F + 0.02, 'metal', OSC);
  for (let i = 0; i <= 8; i++) {
    const x = 0.16 + i * 10.1 / 8;
    caja(x - 0.025, x + 0.025, 2.45, 5.75, F - 0.06, F + 0.02, 'metal', 0x555c5f);
    caja(x - 0.04, x + 0.04, 0.18, 2.45, F - 0.08, F + 0.02, 'metal', MARCO);
  }
  // glazed double entrance
  ventana('frente', 5.25, 6.4, 0.2, 2.4, F - 0.06, {vidrio: VOSC, marco: BLANCO, grosor: 0.09, saliente: 0.06});
  ventana('frente', 6.4, 7.55, 0.2, 2.4, F - 0.06, {vidrio: VOSC, marco: BLANCO, grosor: 0.09, saliente: 0.06});
  caja(6.22, 6.26, 0.9, 1.6, F - 0.17, F - 0.04, 'metal', BLANCO);
  caja(6.54, 6.58, 0.9, 1.6, F - 0.17, F - 0.04, 'metal', BLANCO);

  // ---------- Giant FIAT letters on the glazing ----------
  const y0 = 2.6, y1 = 5.62, za = F - 0.13, zb = F + 0.01;
  const barra = (a, b, c, d) => caja(a, b, c, d, za, zb, 'liso', LETRA);
  barra(2.0, 2.45, y0, y1);
  barra(2.45, 3.3, y1 - 0.5, y1);
  barra(2.45, 3.1, 3.95, 4.4);
  barra(3.65, 4.1, y0, y1);
  cuad([4.4, y0, za], [4.85, y0, za], [5.35, y1, za], [4.95, y1, za], 'liso', LETRA);
  cuad([5.55, y0, za], [6.0, y0, za], [5.45, y1, za], [5.05, y1, za], 'liso', LETRA);
  barra(4.78, 5.62, 3.2, 3.6);
  barra(4.97, 5.43, y1 - 0.35, y1);
  barra(6.1, 7.6, y1 - 0.5, y1);
  barra(6.62, 7.08, y0, y1 - 0.5);

  // ---------- Right side: glazed return, then service wall ----------
  pano('der', F, 8.6, 0.18, 5.75, 10.32, 'vidrio', VOSC);
  for (const y of filas) caja(10.28, 10.38, y - 0.045, y + 0.045, F - 0.09, 8.6, 'metal', BLANCO);
  for (let i = 0; i <= 5; i++) {
    const z = F + i * 7.3 / 5;
    caja(10.28, 10.38, 0.18, 5.75, z - 0.04, z + 0.04, 'metal', i % 5 === 0 ? BLANCO : MARCO);
  }
  ventana('der', 9.1, 11.6, 3.5, 5.3, 10.3, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  pano('der', 9.2, 11.5, 0.05, 2.7, 10.32, 'metal', 0x4a4d50);

  // rear workshop, right side
  for (let i = 0; i < 3; i++) {
    const z = 12.8 + i * 3.05;
    ventana('der', z, z + 2.3, 4.2, 5.5, 10.4, {vidrio: VOSC, marco: 0x55595b, saliente: 0.04, nx: 3, ny: 1});
  }
  pano('der', 13, 16.2, 0.03, 3.4, 10.42, 'metal', 0x6c7073);
  for (let i = 1; i < 8; i++) pano('der', 13, 16.2, i * 0.42, i * 0.42 + 0.03, 10.43, 'metal', 0x45494c);

  // back
  rejilla(0.8, 9.6, 4.1, 5.5, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 22.05, {vidrio: VOSC, marco: 0x55595b, saliente: 0.03, nx: 3, ny: 1});
  }, {margenX: 0.3, margenY: 0.05});
  pano('fondo', 3.4, 7, 0.03, 3.4, 22.07, 'metal', 0x6c7073);
  for (let i = 1; i < 8; i++) pano('fondo', 3.4, 7, i * 0.42, i * 0.42 + 0.03, 22.08, 'metal', 0x45494c);

  // rear roof: parapet, metal deck and skylights
  caja(0, 10.4, 6.5, 6.8, 21.87, 22.05, 'concreto', GRISC);
  caja(0, 0.18, 6.5, 6.8, 12, 21.87, 'concreto', GRISC);
  caja(10.22, 10.4, 6.5, 6.8, 12, 21.87, 'concreto', GRISC);
  techo(0.18, 10.22, 12, 21.87, 6.52, 'metal', 0x8d9192);
  for (let i = 0; i < 3; i++) {
    const z = 13.6 + i * 2.7;
    caja(1.6, 8.8, 6.5, 6.68, z, z + 1, 'metal', 0xa5a8a8);
    techo(1.7, 8.7, z + 0.1, z + 0.9, 6.7, 'vidrio', 0x71858c);
  }

  // ---------- Raised RAM box on exposed dark steelwork ----------
  const bx0 = 0.9, bz0 = 3.2, bz1 = 11.6, by0 = 8.0, by1 = 9.65;
  caja(2.0, 9.8, H, by0, 4.4, 11, 'liso', 0x242527);
  for (let i = 0; i <= 6; i++) {
    const x = 1.2 + i * 1.48;
    caja(x, x + 0.1, H, by0, 3.6, 3.7, 'metal', 0x3b3c3e);
    if (i < 6) {
      const a = i % 2 ? H : by0, b = i % 2 ? by0 : H;
      cuad([x + 0.05, a, 3.65], [x + 0.15, a, 3.65], [x + 1.58, b, 3.65], [x + 1.48, b, 3.65], 'metal', 0x4a4b4d);
    }
  }
  for (let i = 0; i <= 4; i++) {
    const z = 3.6 + i * 1.85;
    caja(10.08, 10.18, H, by0, z, z + 0.1, 'metal', 0x3b3c3e);
    caja(1.2, 1.3, H, by0, z, z + 0.1, 'metal', 0x3b3c3e);
  }
  caja(bx0, R, by0, by1, bz0, bz1, 'metal', GRIS);
  caja(bx0, R, by1, by1 + 0.06, bz0, bz0 + 0.18, 'metal', GRISC);
  caja(bx0, R, by1, by1 + 0.06, bz1 - 0.18, bz1, 'metal', GRISC);
  caja(bx0, bx0 + 0.18, by1, by1 + 0.06, bz0 + 0.18, bz1 - 0.18, 'metal', GRISC);
  caja(R - 0.18, R, by1, by1 + 0.06, bz0 + 0.18, bz1 - 0.18, 'metal', GRISC);
  techo(bx0 + 0.18, R - 0.18, bz0 + 0.18, bz1 - 0.18, by1 + 0.02, 'concreto', 0x7d7a76);
  for (let i = 1; i < 5; i++) {
    const z = bz0 + i * 1.68;
    pano('izq', z - 0.012, z + 0.012, by0, by1, bx0 - 0.01, 'liso', 0x443f3c);
    pano('der', z - 0.012, z + 0.012, by0, by1, R + 0.01, 'liso', 0x443f3c);
  }

  // RAM lettering and shield emblem
  aviso('frente', 4.35, 8.6, 8.3, 9.35, bz0 - 0.03, 'RAM', {fondo: GRIS, tinta: 0xe4e5e4});
  const escudo = (cx, cy, s, z, col) => {
    cuad([cx - 0.52 * s, cy + 0.55 * s, z], [cx + 0.52 * s, cy + 0.55 * s, z],
         [cx + 0.48 * s, cy - 0.2 * s, z], [cx - 0.48 * s, cy - 0.2 * s, z], 'liso', col);
    cuad([cx - 0.48 * s, cy - 0.2 * s, z], [cx + 0.48 * s, cy - 0.2 * s, z],
         [cx + 0.08 * s, cy - 0.62 * s, z], [cx - 0.08 * s, cy - 0.62 * s, z], 'liso', col);
  };
  const ex = 3.55, ey = 8.86;
  escudo(ex, ey, 1.08, bz0 - 0.02, 0xdadcdb);
  escudo(ex, ey, 0.94, bz0 - 0.035, 0x3a3736);
  const ze = bz0 - 0.05;
  cuad([ex - 0.13, ey + 0.32, ze], [ex + 0.13, ey + 0.32, ze], [ex + 0.08, ey - 0.42, ze], [ex - 0.08, ey - 0.42, ze], 'liso', 0xdadcdb);
  for (const s of [-1, 1]) {
    cuad([ex + s * 0.1, ey + 0.4, ze], [ex + s * 0.36, ey + 0.32, ze], [ex + s * 0.34, ey + 0.18, ze], [ex + s * 0.1, ey + 0.26, ze], 'liso', 0xdadcdb);
    cuad([ex + s * 0.28, ey + 0.3, ze], [ex + s * 0.41, ey + 0.26, ze], [ex + s * 0.36, ey - 0.1, ze], [ex + s * 0.25, ey - 0.06, ze], 'liso', 0xdadcdb);
    cuad([ex + s * 0.36, ey - 0.1, ze], [ex + s * 0.28, ey + 0.02, ze], [ex + s * 0.15, ey - 0.06, ze], [ex + s * 0.18, ey - 0.2, ze], 'liso', 0xdadcdb);
  }

  // slim rooftop masts
  caja(1.0, 1.04, by1, 10.8, 3.3, 3.34, 'metal', 0x8b8e90);
  caja(1.0, 1.04, by1, 10.6, 7.2, 7.24, 'metal', 0x8b8e90);
  caja(1.0, 1.04, by1, 10.6, 11.4, 11.44, 'metal', 0x8b8e90);
}
