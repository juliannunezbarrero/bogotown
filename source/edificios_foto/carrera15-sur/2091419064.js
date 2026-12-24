export const medidas = { ancho: 67.2, fondo: 45.3, alto: 68.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x965a40, BR3 = 0xb67757, ST = 0xc9c5ba, ST2 = 0xaaa69b, MA = 0xe2e2dc;
  const G = [0x59656b, 0xb9c0bf, 0x75828a, 0x9aa4a6, 0x47535a, 0xc8ccc8];
  const vid = (i, j) => G[(i * 5 + j * 7 + ((i * j) % 4)) % 6];

  const H0 = 8.2, F = 2.7, NW = 16, NT = 21;
  const yW = H0 + NW * F, yT = H0 + NT * F;
  const WX0 = 18, TX0 = 27.5, TX1 = 47;
  const ZW = 1.5, ZT = 0.5, ZB = 0, BW = 17, BT = 19;
  const PX0 = 14, PX1 = 51, PZ = 0.3, PB = 28;
  // full lot extents: low side wings and rear annex
  const LX = 67.2, WZ = 8, AX0 = 24.5, AX1 = 39.5, AZ = 45.2, AH = 4.6;

  // ---------- Podium ----------
  caja(PX0, PX1, 0, 3.7, 2.3, PB, 'concreto', ST2);
  caja(PX0, PX1, 3.7, H0, PZ, PB, 'concreto', ST);
  // side wings of the podium, behind the neighbouring buildings
  caja(0, PX0, 0, H0, PZ, WZ, 'concreto', ST);
  caja(PX1, LX, 0, H0, PZ, WZ, 'concreto', ST);
  // low rear annex
  caja(AX0, AX1, 0, AH, PB, AZ, 'concreto', ST2);
  // terrace slab over the ground floor
  caja(0, LX, 3.45, 3.8, -1.3, 2.4, 'concreto', 0xb8b4a9);
  baranda('frente', 0.1, LX - 0.1, 3.8, -1.2, {alto: 1.05, color: 0xc4c5c0, cada: 1.5});
  baranda('izq', -1.2, PZ, 3.8, 0.1, {alto: 1.05, color: 0xc4c5c0, cada: 0.7});
  baranda('der', -1.2, PZ, 3.8, LX - 0.1, {alto: 1.05, color: 0xc4c5c0, cada: 0.7});
  // stone cladding joints
  for (let k = 1; k < 5; k++) {
    const y = 3.8 + k * 0.88;
    pano('frente', 0, LX, y, y + 0.03, PZ - 0.015, 'liso', 0xa5a197);
  }
  for (let x = 1.85; x < LX - 0.5; x += 1.85) {
    pano('frente', x, x + 0.03, 3.8, H0, PZ - 0.015, 'liso', 0xaba79d);
  }
  // podium coping, visible where it is wider than the tower
  caja(0, WX0, H0, H0 + 0.25, PZ, 0.7, 'concreto', ST2);
  caja(TX1, LX, H0, H0 + 0.25, PZ, 0.7, 'concreto', ST2);
  caja(WX0, TX0, H0, H0 + 0.25, PZ, ZW, 'concreto', ST2);

  // ground floor: end walls, columns, recessed glazing
  caja(PX0, 19.5, 0, 3.45, PZ, 2.4, 'concreto', ST);
  caja(47.5, PX1, 0, 3.45, PZ, 2.4, 'concreto', ST);
  for (const x of [26.3, 33.3, 40.3]) caja(x, x + 0.5, 0, 3.45, PZ, 0.8, 'concreto', 0xb5b1a7);
  for (let i = 0; i < 7; i++) {
    const a = 19.7 + i * 3.95;
    if (i === 4) {
      // main entrance
      ventana('frente', a, a + 3.75, 2.5, 3.35, 2.3, {vidrio: 0x46545a, marco: 0x33383b, nx: 2});
      ventana('frente', a, a + 1.85, 0.05, 2.45, 2.3, {vidrio: 0x39464c, marco: 0x2c3032});
      ventana('frente', a + 1.9, a + 3.75, 0.05, 2.45, 2.3, {vidrio: 0x39464c, marco: 0x2c3032});
      pano('frente', a + 0.35, a + 1.45, 0.9, 2.1, 2.2, 'liso', 0x2456b4);
      pano('frente', a + 0.55, a + 1.25, 1.4, 1.75, 2.18, 'liso', 0xe8edf2);
    } else {
      ventana('frente', a, a + 3.75, 0.25, 3.35, 2.3, {vidrio: 0x4d5f66, marco: 0x596164, nx: 3});
    }
  }
  pano('frente', 32, 35, 2.65, 3.3, 2.2, 'liso', 0xd6dfe2);
  // ground floor glazing of the side wings
  for (const x of [1, 5.3, 9.6, 52.2, 57.2, 62.2]) {
    ventana('frente', x, x + 3.5, 0.3, 3.2, PZ, {vidrio: 0x4d5f66, marco: 0x596164, nx: 2});
  }

  // banners hung on the stone wall
  pano('frente', 28.2, 32.2, 5.75, 7.75, 0.25, 'liso', 0xdde4e6);
  pano('frente', 28.5, 30.0, 6.7, 7.45, 0.23, 'liso', 0x3c6f9e);
  pano('frente', 28.5, 31.8, 6.0, 6.3, 0.23, 'liso', 0x5f7e94);
  pano('frente', 30.3, 31.8, 6.8, 7.1, 0.23, 'liso', 0x7f98a8);
  pano('frente', 32.5, 37.0, 5.75, 7.75, 0.25, 'liso', 0x24304a);
  cuad([32.9, 5.8, 0.23], [36.5, 5.8, 0.23], [36.1, 7.7, 0.23], [33.3, 7.7, 0.23], 'liso', 0x2453b8);
  pano('frente', 33.6, 35.8, 6.95, 7.25, 0.21, 'liso', 0xe6ebf2);
  pano('frente', 33.6, 35.2, 6.3, 6.5, 0.21, 'liso', 0xd9c04a);

  // light window for the hidden sides: flat frame plus glass
  const luz = (cara, a, b, s, t, p, c) => {
    pano(cara, a - 0.08, b + 0.08, s - 0.08, t + 0.08, p + 0.02, 'liso', MA);
    pano(cara, a, b, s, t, p + 0.04, 'vidrio', c);
  };

  // podium sides and back
  for (let i = 0; i < 4; i++) {
    const z = 8.8 + i * 4.6;
    ventana('izq', z, z + 2.4, 5.2, 6.9, PX0, {vidrio: 0x5d696e, marco: MA, nx: 2});
    ventana('der', z, z + 2.4, 5.2, 6.9, PX1, {vidrio: 0x5d696e, marco: MA, nx: 2});
  }
  for (let i = 0; i < 7; i++) {
    if (i > 1 && i < 5) continue; // rear annex stands here
    const x = 15.5 + i * 5;
    ventana('fondo', x, x + 3, 5.2, 6.9, PB, {vidrio: 0x5d696e, marco: MA, nx: 2});
  }
  // annex door and windows
  caja(30.5, 33.5, 0, 2.6, AZ, AZ + 0.08, 'metal', 0x6d7274);
  luz('fondo', 26, 29, 1.4, 3.2, AZ, 0x5d696e);
  luz('fondo', 35, 38, 1.4, 3.2, AZ, 0x5d696e);
  for (let i = 0; i < 3; i++) {
    const z = 30 + i * 5;
    pano('izq', z - 0.08, z + 2.68, 1.32, 3.28, AX0 - 0.02, 'liso', MA);
    pano('izq', z, z + 2.6, 1.4, 3.2, AX0 - 0.04, 'vidrio', 0x5d696e);
    luz('der', z, z + 2.6, 1.4, 3.2, AX1, 0x5d696e);
  }

  // ---------- Brick tower: lower left wing and taller right body ----------
  caja(WX0, TX0, H0, yW, ZW, BW, 'ladrillo', BR);
  caja(TX0, TX1, H0, yT, ZT, BT, 'ladrillo', BR);
  // projecting living-room bay
  const BX0 = TX0 + 8.6, BX1 = TX0 + 15;
  caja(BX0, BX1, H0, yT, ZB, ZT, 'ladrillo', BR);

  // ---------- Front windows ----------
  for (let j = 0; j < NT; j++) {
    const y = H0 + j * F, s = y + 0.85, t = y + 2.35;
    if (j < NW) {
      ventana('frente', WX0 + 0.7, WX0 + 1.7, s, t, ZW, {vidrio: vid(0, j), marco: MA});
      ventana('frente', WX0 + 2.3, WX0 + 3.4, s, t, ZW, {vidrio: vid(1, j), marco: MA});
      ventana('frente', WX0 + 4, WX0 + 8.8, s - 0.1, t, ZW, {vidrio: vid(2, j), marco: MA, nx: 3});
      caja(WX0 + 3.8, WX0 + 9, y + 0.45, y + 0.65, ZW - 0.12, ZW, 'ladrillo', BR3);
    }
    const sm = [[1.5, 3.1], [4.7, 6.3], [7.3, 8.2], [15.7, 17.0], [17.6, 18.9]];
    for (let i = 0; i < sm.length; i++) {
      const a = TX0 + sm[i][0], b = TX0 + sm[i][1];
      ventana('frente', a, b, s, t, ZT, {vidrio: vid(i + 3, j), marco: MA, nx: i < 2 ? 2 : 1});
      pano('frente', a - 0.1, b + 0.1, s - 0.16, s, ZT - 0.02, 'ladrillo', BR2);
    }
    ventana('frente', BX0 + 0.35, BX1 - 0.35, s - 0.15, t, ZB, {vidrio: vid(8, j), marco: MA, nx: 3});
    caja(BX0, BX1, y + 0.3, y + 0.5, ZB - 0.12, ZB, 'ladrillo', BR3);
  }

  // ---------- Side windows ----------
  for (let j = 0; j < NT; j++) {
    const s = H0 + j * F + 0.85, t = s + 1.5;
    if (j < NW) {
      for (let i = 0; i < 3; i++) {
        const z = 3.4 + i * 4.6;
        ventana('izq', z, z + 1.6, s, t, WX0, {vidrio: vid(i + 1, j), marco: MA});
      }
    } else if (j > NW) {
      for (let i = 0; i < 3; i++) {
        const z = 3.4 + i * 4.9;
        ventana('izq', z, z + 1.6, s, t, TX0, {vidrio: vid(i + 1, j), marco: MA});
      }
    }
    for (let i = 0; i < 3; i++) {
      const z = 3.2 + i * 5.2;
      luz('der', z, z + 1.7, s, t, TX1, vid(i + 2, j));
    }
  }

  // ---------- Back windows (light version) ----------
  for (let j = 0; j < NT; j++) {
    const s = H0 + j * F + 0.85, t = s + 1.5;
    if (j < NW) {
      luz('fondo', WX0 + 1, WX0 + 2.4, s, t, BW, vid(1, j));
      luz('fondo', WX0 + 4, WX0 + 8, s, t, BW, vid(2, j));
    }
    luz('fondo', TX0 + 1.2, TX0 + 2.8, s, t, BT, vid(3, j));
    luz('fondo', TX0 + 4.2, TX0 + 8.4, s, t, BT, vid(4, j));
    luz('fondo', TX0 + 9.4, TX0 + 10.4, s, t, BT, vid(5, j));
    luz('fondo', TX0 + 11.4, TX0 + 15.6, s, t, BT, vid(6, j));
    luz('fondo', TX0 + 16.8, TX0 + 18.4, s, t, BT, vid(7, j));
  }

  // ---------- Roofs and parapets ----------
  const pretil = (x0, x1, z0, z1, y, h) => {
    const g = 0.25;
    caja(x0, x1, y, y + h, z0, z0 + g, 'ladrillo', BR);
    caja(x0, x1, y, y + h, z1 - g, z1, 'ladrillo', BR);
    caja(x0, x0 + g, y, y + h, z0 + g, z1 - g, 'ladrillo', BR);
    caja(x1 - g, x1, y, y + h, z0 + g, z1 - g, 'ladrillo', BR);
    caja(x0, x1, y + h, y + h + 0.1, z0 - 0.06, z0 + g, 'concreto', 0xb39583);
    caja(x0, x1, y + h, y + h + 0.1, z1 - g, z1 + 0.06, 'concreto', 0xb39583);
    caja(x0, x0 + g, y + h, y + h + 0.1, z0 + g, z1 - g, 'concreto', 0xb39583);
    caja(x1 - g, x1, y + h, y + h + 0.1, z0 + g, z1 - g, 'concreto', 0xb39583);
  };
  techo(WX0, TX0, ZW, BW, yW + 0.02, 'concreto', 0x8d8a83);
  pretil(WX0, TX0, ZW, BW, yW, 0.9);
  techo(TX0, TX1, ZT, BT, yT + 0.02, 'concreto', 0x8d8a83);
  pretil(TX0, TX1, ZT, BT, yT, 0.9);
  caja(BX0, BX1, yT, yT + 0.9, ZB, ZT, 'ladrillo', BR);
  caja(BX0, BX1, yT + 0.9, yT + 1, ZB - 0.06, ZT - 0.06, 'concreto', 0xb39583);

  // lift machine room and water tank, set back from the street
  caja(33, 41, yT, yT + 3.4, 8, 14.5, 'ladrillo', BR2);
  caja(32.8, 41.2, yT + 3.4, yT + 3.6, 7.8, 14.7, 'concreto', 0xa39e94);
  ventana('frente', 34, 36, yT + 1.6, yT + 2.6, 8, {vidrio: 0x4d585d, marco: MA, nx: 2});
  caja(38.5, 39.5, yT, yT + 2.1, 7.94, 8, 'metal', 0x73787a);
  caja(21, 24, yW, yW + 1.5, 8, 11, 'concreto', 0xa39e94);

  // podium terrace behind the tower
  techo(PX0, PX1, BT, PB, H0 + 0.02, 'concreto', 0x94918a);
  caja(PX0, PX1, H0, H0 + 0.9, PB - 0.25, PB, 'concreto', ST);
  caja(PX0, PX0 + 0.25, H0, H0 + 0.9, WZ, PB - 0.25, 'concreto', ST);
  caja(PX1 - 0.25, PX1, H0, H0 + 0.9, WZ, PB - 0.25, 'concreto', ST);

  // side wing roofs and parapets
  techo(0, PX0, 0.7, WZ, H0 + 0.02, 'concreto', 0x94918a);
  techo(PX1, LX, 0.7, WZ, H0 + 0.02, 'concreto', 0x94918a);
  caja(0, PX0, H0, H0 + 0.9, WZ - 0.25, WZ, 'concreto', ST);
  caja(PX1, LX, H0, H0 + 0.9, WZ - 0.25, WZ, 'concreto', ST);
  caja(0, 0.25, H0, H0 + 0.9, 0.7, WZ - 0.25, 'concreto', ST);
  caja(LX - 0.25, LX, H0, H0 + 0.9, 0.7, WZ - 0.25, 'concreto', ST);

  // rear annex roof and parapet
  techo(AX0, AX1, PB, AZ, AH + 0.02, 'concreto', 0x94918a);
  caja(AX0, AX1, AH, AH + 0.5, AZ - 0.25, AZ, 'concreto', ST);
  caja(AX0, AX0 + 0.25, AH, AH + 0.5, PB, AZ - 0.25, 'concreto', ST);
  caja(AX1 - 0.25, AX1, AH, AH + 0.5, PB, AZ - 0.25, 'concreto', ST);
}
