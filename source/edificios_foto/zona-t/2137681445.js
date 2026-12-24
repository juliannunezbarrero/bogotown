export const medidas = { ancho: 16.0, fondo: 27.6, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3613f, BR2 = 0x96543a, AZ = 0x717c93, AZ2 = 0x828da3, MA = 0xb4b7ba;
  const VI = 0x8fa6b0, NE = 0x17181a, CR = 0xc9bd9c, GR = 0x77756a, BL = 0xd8d6cf;
  const TE = 0x77777a, COR = 0xcdb887;
  const ZR = 3.0, ZM = 4.3, ZL = 5.6, ZB = 22;

  // ---------- base and ground floor volumes ----------
  caja(0, 8.45, 0, 1.5, 0, 3.6, 'ladrillo', BR2);
  caja(0, 15.1, 0, 1.5, 3.6, ZB, 'ladrillo', BR2);
  caja(0, 16, 0, 4, ZB, 27.4, 'ladrillo', BR);
  techo(0, 16, ZB, 27.4, 4.02, 'concreto', TE);
  caja(0.2, 8.2, 1.5, 4.95, ZR, ZL, 'liso', 0x25221f);
  caja(5.6, 8.2, 1.5, 4, ZL, ZB, 'ladrillo', BR);
  caja(8.2, 11.9, 1.5, 4, 3.6, ZB, 'ladrillo', BR);
  caja(11.9, 15.1, 1.5, 4, 6, ZB, 'liso', BL);
  caja(15.1, 16, 0, 4, ZR, ZB, 'ladrillo', BR);

  // ---------- upper volumes, stepped in plan and height ----------
  caja(0, 5.6, 1.5, 17.7, ZL, ZB, 'ladrillo', BR);
  caja(5.6, 8, 4, 16, ZM, ZB, 'liso', AZ);
  caja(8, 16, 4, 13.3, ZR, ZB, 'ladrillo', BR);
  caja(8.2, 15.1, 3.93, 4.02, ZR + 0.02, 6, 'liso', BL);
  techo(0, 5.6, ZL, ZB, 17.72, 'concreto', TE);
  techo(5.6, 8, ZM, ZB, 16.02, 'concreto', TE);
  techo(8, 16, ZR, 5, 13.32, 'concreto', TE);

  // brick prism with raised, pointed top
  const L = [2.5, 17.7, ZL], A = [4.4, 19.2, 3.1], B = [5.6, 18.2, ZM], C = [5.6, 17.7, ZL];
  cuad([2.5, 4.9, ZL], [4.4, 4.9, 3.1], A, L, 'ladrillo', 0xb27652);
  cuad([4.4, 4.9, 3.1], [5.6, 4.9, ZM], B, A, 'ladrillo', BR);
  cuad([5.6, 15.9, ZM], [5.6, 15.9, ZL], C, B, 'ladrillo', BR);
  cuad(L, A, B, C, 'concreto', 0x6b6460);

  // painted bays
  caja(0.9, 2.5, 4.95, 17.5, ZL - 0.05, ZL + 0.1, 'liso', AZ);
  caja(10.2, 13.7, 4, 13.12, ZR - 0.05, ZR + 0.1, 'liso', AZ);

  // ---------- windows of the three bays ----------
  const op = (nx) => ({ vidrio: VI, marco: MA, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });
  const H = 1.45, P = 2.7, S = 5.2;
  for (let i = 0; i < 5; i++) {
    const y = S + i * P, z = ZL - 0.05;
    ventana('frente', 0.93, 1.25, y, y + H, z, op(1));
    ventana('frente', 1.25, 2.46, y, y + H, z, op(1));
    caja(0.9, 2.5, y - 0.09, y, z - 0.08, z + 0.02, 'liso', AZ2);
  }
  for (let i = 0; i < 4; i++) {
    const y = S + i * P;
    ventana('frente', 5.64, 5.98, y, y + H, ZM, op(1));
    ventana('frente', 5.98, 7.68, y, y + H, ZM, op(1));
    ventana('frente', 7.68, 7.97, y, y + H, ZM, op(1));
    caja(5.62, 8, y - 0.09, y, ZM - 0.08, ZM + 0.02, 'liso', AZ2);
  }
  for (let i = 0; i < 3; i++) {
    const y = S + i * P, z = ZR - 0.05;
    ventana('frente', 10.23, 10.6, y, y + H, z, op(1));
    ventana('frente', 10.6, 13.3, y, y + H, z, op(2));
    ventana('frente', 13.3, 13.67, y, y + H, z, op(1));
    caja(10.2, 13.7, y - 0.09, y, z - 0.08, z + 0.02, 'liso', AZ2);
  }
  // open casements
  cuad([0.94, 10.65, ZL - 0.05], [0.72, 10.65, ZL - 0.4], [0.72, 12.0, ZL - 0.4], [0.94, 12.0, ZL - 0.05], 'vidrio', 0x4b565c);
  cuad([5.66, 10.65, ZM], [5.56, 10.65, ZM - 0.38], [5.56, 12.0, ZM - 0.38], [5.66, 12.0, ZM], 'vidrio', 0x4b565c);

  // ---------- top floor on the right: recessed glass and pergola ----------
  caja(8, 16, 13.3, 15.5, 5, ZB, 'liso', AZ);
  techo(8, 16, 5, ZB, 15.52, 'concreto', TE);
  rejilla(8.15, 15.85, 13.4, 15.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5, { vidrio: 0x5d7787, marco: 0x3a3f46, nx: 1, ny: 1 });
  }, { margenX: 0.04, margenY: 0 });
  caja(8, 15.9, 15.2, 15.55, 3.1, 3.35, 'liso', AZ2);
  caja(8, 8.2, 13.3, 15.2, 3.1, 3.35, 'liso', AZ);
  caja(15.7, 15.9, 13.3, 15.2, 3.1, 3.35, 'liso', AZ);
  for (let i = 0; i <= 6; i++) {
    const x = 8 + i * 1.29;
    caja(x, x + 0.15, 15.22, 15.5, 3.35, 5, 'metal', 0x34383f);
  }
  cuad([8, 15.52, 3.3], [15.9, 15.52, 3.3], [15.9, 15.52, 5], [8, 15.52, 5], 'vidrio', 0x7893a3);
  baranda('frente', 8, 15.9, 15.55, 3.2, { alto: 0.85, color: MA, vidrio: 0xb4c6cc, cada: 1.3 });
  baranda('der', 5, 12, 15.5, 15.9, { alto: 0.85, color: MA, vidrio: 0xb4c6cc, cada: 1.4 });
  caja(13.7, 16, 13.3, 13.5, ZR, ZR + 0.25, 'ladrillo', BR);
  // rooftop glazing over the central bay
  baranda('frente', 5.65, 7.95, 16, ZM + 0.08, { alto: 1.5, color: 0xd5d8da, vidrio: 0xc0cdd1, cada: 0.6 });
  baranda('der', ZM + 0.1, 10, 16, 7.92, { alto: 1.5, color: 0xd5d8da, vidrio: 0xc0cdd1, cada: 1 });
  // rooftop service volume
  caja(2, 5.4, 17.7, 18.9, 13, 17.5, 'liso', 0x9a9a98);
  techo(2, 5.4, 13, 17.5, 18.92, 'concreto', TE);

  // ---------- NAPOLEON terrace ----------
  rejilla(0.35, 8.1, 1.6, 4.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZR, { vidrio: 0x2c3436, marco: NE, nx: 1, ny: 1 });
  }, { margenX: 0.05, margenY: 0 });
  caja(0.4, 11, 4.7, 4.95, 0.3, 3.05, 'metal', NE);
  for (const x of [0.55, 3.25, 5.85, 8.25]) caja(x, x + 0.08, 1.5, 4.7, 0.62, 0.7, 'metal', NE);
  for (let i = 0; i < 8; i++) caja(0.8 + i * 1.35, 0.88 + i * 1.35, 4.6, 4.72, 0.4, 3, 'metal', 0x2a2b2d);
  // tied curtains
  for (const [a, b] of [[2.2, 3.2], [3.35, 4.25], [4.75, 5.75], [6.05, 7.1], [7.6, 8.1]]) {
    const n = 5, m = (a + b) / 2, k = 0.22;
    for (let i = 0; i < n; i++) {
      const u = a + (b - a) * i / n, v = a + (b - a) * (i + 1) / n;
      const u2 = m + (u - m) * k, v2 = m + (v - m) * k;
      const u3 = m + (u - m) * 0.5, v3 = m + (v - m) * 0.5;
      const z1 = i % 2 ? 0.72 : 0.8, z2 = i % 2 ? 0.8 : 0.72, c = i % 2 ? COR : 0xb7a272;
      cuad([u2, 2.75, z1], [v2, 2.75, z2], [v, 4.72, z2], [u, 4.72, z1], 'liso', c);
      cuad([u3, 1.5, z1], [v3, 1.5, z2], [v2, 2.75, z2], [u2, 2.75, z1], 'liso', c);
    }
  }
  aviso('frente', 3.1, 6.1, 4.2, 4.74, 0.29, 'NAPOLEON', { fondo: 0xb3a077, tinta: 0x121212 });
  caja(3.1, 6.1, 4.2, 4.74, 0.3, 0.34, 'liso', 0x2a2724);

  // planters and hedge on the brick wall
  caja(0.2, 8.4, 1.5, 1.62, 0.12, 0.52, 'metal', NE);
  for (let i = 0; i < 5; i++) {
    const x = 0.15 + i * 1.65;
    caja(x, x + 1.6, 1.6, 2.28, 0.04, 0.58, 'liso', GR);
    caja(x + 1.6, x + 1.65, 1.5, 2.3, 0.06, 0.56, 'metal', NE);
  }
  for (let i = 0; i < 27; i++) {
    const x = 0.2 + i * 0.3, h = 0.4 + ((i * 7) % 5) * 0.12;
    caja(x, x + 0.33, 2.25, 2.28 + h, 0.1 + (i % 3) * 0.05, 0.55, 'liso', [0x34472a, 0x42572f, 0x2b3c25][i % 3]);
  }
  // black hatch on the wall
  caja(1.9, 2.65, 0.35, 1.38, 0, 0.05, 'metal', NE);
  ventana('frente', 1.9, 2.65, 0.35, 1.38, 0.05, { vidrio: 0x1c1f21, marco: NE, saliente: 0.04 });

  // ---------- restaurant stairs with patterned tiles ----------
  for (let i = 0; i < 8; i++) {
    const z = 0.1 + i * 0.36, y = (i + 1) * 0.1875;
    caja(8.45, 10.4, 0, y, z, 3.6, 'liso', i % 2 ? 0x8b8d8b : 0x9a9c99);
    for (let j = 0; j < 8; j++) {
      const x = 8.5 + j * 0.235;
      pano('frente', x, x + 0.12, y - 0.15, y - 0.04, z - 0.006, 'liso', 0x2b2d2e);
    }
  }
  caja(8.4, 9.85, 1.5, 3.93, 3.52, 3.6, 'liso', BL);
  caja(8.6, 9.65, 1.5, 3.75, 3.47, 3.55, 'liso', 0x1d1a19);
  caja(9.48, 9.53, 2.3, 2.9, 3.42, 3.48, 'metal', 0x8b7a55);

  // sloped brick planter between both stairs
  pano('frente', 10.4, 11.3, 0, 0.9, 0.02, 'ladrillo', BR);
  for (const x of [10.4, 11.3]) {
    cuad([x, 0, 0.02], [x, 0, 3.6], [x, 2.1, 3.6], [x, 0.9, 0.02], 'ladrillo', BR);
  }
  inclinado(10.4, 11.3, 0.9, 0.02, 2.1, 3.6, 'ladrillo', 0xb0694a);
  for (let i = 0; i < 6; i++) {
    const z = 0.4 + i * 0.5, y = 0.9 + z * 0.33;
    caja(10.62, 11.1, y - 0.1, y + 0.4 + (i % 3) * 0.16, z, z + 0.42, 'liso', i % 2 ? 0x42572f : 0x34472a);
  }

  // ---------- Lawyers Center entrance ----------
  for (let i = 0; i < 8; i++) {
    const z = 0.5 + i * 0.36, y = (i + 1) * 0.1875;
    caja(11.3, 15.4, 0, y, z, 3.6, 'concreto', i % 2 ? CR : 0xbdb08e);
  }
  techo(11.9, 15.1, 3.6, 6, 1.515, 'concreto', CR);
  caja(15.4, 16, 0, 1.15, 0.6, 1.8, 'ladrillo', BR);
  caja(15.4, 16, 0, 1.9, 1.8, ZR, 'ladrillo', BR);
  ventana('frente', 12.0, 15.0, 1.52, 3.7, 6, { vidrio: 0xa3b5b3, marco: 0xc3c7c6, nx: 4, ny: 1 });
  for (let i = 0; i < 3; i++) {
    pano('frente', 12.15, 14.85, 2.75 + i * 0.2, 2.83 + i * 0.2, 5.93, 'liso', 0xd9dedc);
  }
  caja(10.35, 11.75, 2.8, 3.5, 3.52, 3.6, 'liso', NE);
  aviso('frente', 10.35, 11.75, 2.8, 3.5, 3.51, 'Lawyers|Center', { fondo: 0x191817, tinta: 0xdedbd2 });
  aviso('frente', 14.75, 15.15, 4.1, 4.28, ZR - 0.01, '83-29', { fondo: 0x2f6b55, tinta: 0xffffff });

  // wall lamps
  caja(5.3, 5.45, 5.45, 5.7, 3.85, 4.12, 'metal', NE);
  caja(9.95, 10.1, 5.5, 5.75, ZR - 0.14, ZR, 'metal', NE);
  // downpipes
  caja(15.88, 15.98, 4, 13.3, ZR - 0.1, ZR, 'metal', 0x6d706f);
  caja(0.02, 0.12, 4.9, 17.6, ZL - 0.1, ZL, 'metal', 0x34373b);

  // ---------- rear facade (inferred) ----------
  const atras = { vidrio: 0x7f949c, marco: MA, nx: 2, ny: 1 };
  for (let i = 0; i < 5; i++) {
    const y = S + i * P;
    ventana('fondo', 1.2, 4.4, y, y + H, ZB, atras);
    if (i < 4) ventana('fondo', 5.9, 7.7, y, y + H, ZB, atras);
    if (i < 4) {
      ventana('fondo', 8.8, 11.4, y, y + H, ZB, atras);
      ventana('fondo', 12.6, 15.2, y, y + H, ZB, atras);
    }
  }
  rejilla(1, 15, 1.7, 3.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.4, atras);
  }, { margenX: 0.5, margenY: 0 });
}
