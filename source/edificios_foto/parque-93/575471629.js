export const medidas = { ancho: 29.5, fondo: 18.8, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8664a, BRICK2 = 0x96583f, STONE = 0xc9b393, STONE2 = 0xb7a183;
  const DARK = 0x3a3532, FRAME = 0x4a4c4e, BLUE = 0x44659c, PALE = 0xb4bfc0, ROOF = 0x8d8a84;
  const XR = 29.35, ZB = 18.8, ZF = 2.3, P = 2.8, Y1 = 2.9, YT = 15.1;

  // ---- Main massing ----
  caja(9.0, XR, Y1, YT, ZF, ZB, 'ladrillo', BRICK);
  caja(9.0, 19.4, 0, Y1, 5.2, ZB, 'ladrillo', BRICK2);
  caja(19.4, XR, 0, Y1, ZF, ZB, 'ladrillo', BRICK);
  // tall brick side wall
  caja(8.3, 9.0, 0, 17.9, ZF, ZB, 'ladrillo', BRICK);
  caja(8.3, 9.05, 17.9, 18.0, ZF, ZB, 'concreto', STONE2);
  // low rear-left wing
  caja(0, 8.3, 0, 5.7, 5.7, ZB, 'ladrillo', BRICK);
  caja(0, 8.3, 5.7, 5.9, 5.7, ZB, 'concreto', STONE2);
  techo(0.2, 8.2, 5.9, 18.6, 5.92, 'concreto', ROOF);

  // ---- Projecting bay: stone bands and ribbon glazing ----
  const bx0 = 9.4, bx1 = 18.8, bz = 1.1;
  for (let i = 0; i < 5; i++) {
    const y = Y1 + i * P;
    caja(bx0, bx1, y, y + 1.0, bz, ZF + 0.05, 'concreto', STONE);
    caja(bx0 + 0.02, bx1 - 0.02, y + 0.94, y + 1.02, bz + 0.02, ZF + 0.05, 'concreto', STONE2);
    if (i < 4) {
      const g0 = y + 1.0, g1 = y + P, col = i === 0 ? PALE : BLUE;
      caja(bx0 + 0.2, bx1 - 0.2, g0, g1, bz + 0.2, ZF + 0.05, 'liso', DARK);
      ventana('frente', bx0 + 0.22, bx1 - 0.22, g0 + 0.02, g1, bz + 0.2,
        {vidrio: col, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: i === 0 ? 6 : 4, ny: 1});
      ventana('izq', bz + 0.22, ZF, g0 + 0.02, g1, bx0 + 0.2,
        {vidrio: col, marco: FRAME, grosor: 0.05, saliente: 0.05});
      ventana('der', bz + 0.22, ZF, g0 + 0.02, g1, bx1 - 0.2,
        {vidrio: col, marco: FRAME, grosor: 0.05, saliente: 0.05});
    }
  }

  // ---- Right-hand brick section, set back ----
  for (let i = 0; i < 5; i++) {
    const y = Y1 + i * P;
    caja(19.4, XR, y + 0.35, y + 0.95, ZF - 0.15, ZF + 0.05, 'concreto', STONE);
    if (i < 4) {
      const col = i === 0 ? PALE : BLUE;
      ventana('frente', 20.2, 23.8, y + 1.0, y + 2.7, ZF, {vidrio: col, marco: FRAME, nx: 3});
      ventana('frente', 24.9, 28.5, y + 1.0, y + 2.7, ZF, {vidrio: col, marco: FRAME, nx: 3});
    }
  }

  // ---- Ground floor: recessed entrance and garages ----
  caja(18.4, 18.8, 0, Y1, 1.3, 1.7, 'concreto', STONE);
  caja(18.8, 19.4, 0, Y1, ZF, 5.2, 'ladrillo', BRICK);
  caja(8.4, 13.4, 0, 0.75, 1.2, ZF + 0.1, 'concreto', STONE);
  techo(8.55, 13.25, 1.35, 2.25, 0.77, 'liso', 0x4c5b32);
  // glazed entrance
  ventana('frente', 9.6, 12.2, 0.9, 2.6, 5.2, {vidrio: 0x3c474d, marco: FRAME, nx: 3});
  ventana('frente', 13.2, 15.4, 0.05, 2.5, 5.2, {vidrio: 0x34404a, marco: 0x2b2b2b, nx: 2});
  caja(13.0, 15.6, 2.55, 2.7, 4.5, 5.25, 'concreto', STONE);
  pano('frente', 16.0, 18.5, 0, 2.5, 5.17, 'metal', 0x4a4d50);
  // garage doors on the right
  for (const g of [20.2, 24.9]) {
    caja(g - 0.1, g + 3.7, 2.45, 2.65, ZF - 0.12, ZF + 0.05, 'concreto', STONE);
    pano('frente', g, g + 3.6, 0, 2.45, ZF - 0.03, 'metal', 0x54575a);
    for (let k = 1; k < 9; k++) {
      caja(g + k * 0.4 - 0.02, g + k * 0.4 + 0.02, 0, 2.45, ZF - 0.07, ZF + 0.02, 'metal', 0x3d4043);
    }
  }

  // ---- Terrace and penthouse ----
  techo(9.45, XR - 0.05, ZF, ZB - 0.05, YT + 0.02, 'concreto', ROOF);
  baranda('frente', bx0 + 0.1, bx1 - 0.1, YT + 0.02, bz + 0.12, {alto: 0.95, color: 0x3c4245, cada: 0.35});
  baranda('izq', bz + 0.12, ZF, YT + 0.02, bx0 + 0.12, {alto: 0.95, color: 0x3c4245, cada: 0.35});
  baranda('der', bz + 0.12, ZF + 0.1, YT + 0.02, bx1 - 0.12, {alto: 0.95, color: 0x3c4245, cada: 0.35});
  baranda('frente', bx1 - 0.1, XR - 0.1, YT + 0.02, ZF + 0.1, {alto: 0.95, color: 0x3c4245, cada: 0.35});
  baranda('der', ZF + 0.1, 5.0, YT + 0.02, XR - 0.1, {alto: 0.95, color: 0x3c4245, cada: 0.35});

  caja(9.0, 18.8, YT, 17.5, 3.0, ZB, 'ladrillo', BRICK);
  ventana('frente', 9.2, 18.6, YT + 0.1, 17.4, 3.0, {vidrio: 0x7d92a6, marco: FRAME, nx: 6});
  caja(9.0, 19.1, 17.5, 17.75, 2.3, ZB, 'concreto', STONE);
  techo(9.1, 19.0, 2.4, 18.7, 17.77, 'concreto', ROOF);

  caja(18.8, XR, YT, 17.3, 5.0, ZB, 'ladrillo', BRICK);
  ventana('frente', 19.6, 28.8, YT + 0.1, 17.1, 5.0, {vidrio: 0x7d92a6, marco: FRAME, nx: 6});
  caja(18.8, XR, 17.3, 17.5, 4.5, ZB, 'concreto', STONE);
  techo(19.15, XR - 0.1, 4.6, 18.7, 17.52, 'concreto', ROOF);

  // lift and stair housing
  caja(16.0, 21.0, 17.4, 18.5, 10.0, 14.0, 'ladrillo', BRICK2);
  caja(15.9, 21.1, 18.5, 18.6, 9.9, 14.1, 'concreto', STONE2);

  // ---- Left side: mostly blank brick, small windows toward the rear ----
  for (let i = 1; i < 5; i++) {
    const y = Y1 + i * P;
    for (const z of [10.2, 14.6]) {
      ventana('izq', z, z + 1.4, y + 1.05, y + 2.35, 8.3, {vidrio: 0x53687c, marco: FRAME, nx: 2});
    }
  }

  // ---- Low wing openings ----
  ventana('frente', 1.0, 3.4, 3.6, 5.1, 5.7, {vidrio: 0x53687c, marco: FRAME, nx: 2});
  ventana('frente', 4.8, 7.2, 3.6, 5.1, 5.7, {vidrio: 0x53687c, marco: FRAME, nx: 2});
  ventana('frente', 1.0, 3.4, 0.9, 2.4, 5.7, {vidrio: 0x53687c, marco: FRAME, nx: 2});
  pano('frente', 5.4, 6.5, 0, 2.3, 5.67, 'metal', 0x34373a);
  caja(0, 8.3, 2.85, 3.1, 5.62, 5.75, 'concreto', STONE);

  // ---- Right side ----
  for (let i = 0; i < 5; i++) {
    const y = Y1 + i * P;
    caja(XR - 0.05, XR + 0.03, y + 0.35, y + 0.6, ZF, ZB - 0.2, 'concreto', STONE);
    if (i < 4) {
      for (const z of [6.0, 10.4, 14.8]) {
        ventana('der', z, z + 1.5, y + 1.05, y + 2.45, XR, {vidrio: 0x53687c, marco: FRAME, nx: 2, saliente: 0.04});
      }
    }
  }

  // ---- Back: regular windows, kept inside the lot line ----
  rejilla(9.4, 29.0, Y1 + 0.5, Y1 + 0.5 + 4 * P, 5, 4, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, ZB - 0.005 + 0.005, 'vidrio', 0x53687c);
  }, {margenX: 0.8, margenY: 0.65});
  rejilla(0.4, 8.0, 0.3, 5.6, 2, 2, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, ZB, 'vidrio', 0x53687c);
  }, {margenX: 0.8, margenY: 0.6});
}
