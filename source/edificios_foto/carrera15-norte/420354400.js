export const medidas = { ancho: 23.9, fondo: 20, alto: 21.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c4d38, BR2 = 0x874030, DARK = 0x20242e, ALU = 0xc4c8ca, GL = 0x8fa3ad;
  const CON = 0x8b8a86, WOOD = 0xb5793f, BLACK = 0x1c1816;
  const H = 2.75, N = 6, S0 = 4.1, TOP = 20.3, R = 1.5;

  // ---------- Main volumes ----------
  caja(3.0, 18.9, 2.75, 20.0, R, 15, 'ladrillo', BR);
  caja(3.0, 18.9, 0, 2.75, 1.0, 15, 'ladrillo', BR);
  caja(3.0, 18.9, 0, 3.2, 15, 20, 'ladrillo', BR);
  techo(3.0, 18.9, 15, 20, 3.22, 'concreto', CON);

  // Low side walls / wings
  caja(0, 3.0, 0, 3.8, 0.3, 4.2, 'ladrillo', BR);
  caja(18.9, 23.9, 0, 3.95, 0.3, 4.2, 'ladrillo', BR);
  caja(0, 3.0, 3.8, 3.88, 0.27, 4.2, 'ladrillo', BR2);
  caja(18.9, 23.9, 3.95, 4.03, 0.27, 4.2, 'ladrillo', BR2);
  techo(0, 3.0, 0.5, 4.1, 3.9, 'concreto', CON);
  techo(18.9, 23.9, 0.5, 4.1, 4.05, 'concreto', CON);
  // Meter pedestal
  caja(2.1, 2.8, 0, 0.95, -0.1, 0.3, 'ladrillo', BR2);
  pano('frente', 2.22, 2.62, 0.5, 0.78, -0.11, 'metal', 0x3a3a3a);

  // ---------- Front brick masses ----------
  caja(4.8, 9.1, 2.75, TOP, 0, R, 'ladrillo', BR);
  caja(11.8, 12.5, 2.75, TOP, 0, R, 'ladrillo', BR);
  caja(15.2, 16.5, 2.75, TOP, 0, R, 'ladrillo', BR);
  for (const [a, b] of [[9.1, 11.8], [12.5, 15.2]]) {
    caja(a, b, 2.75, 3.5, 0, R, 'ladrillo', BR);
    caja(a, b, 3.5, 4.12, 0, 0.25, 'ladrillo', BR);
    caja(a, b, 19.6, TOP, 0, R, 'ladrillo', BR);
  }
  // Soldier course at the overhang edge
  caja(2.98, 18.45, 2.72, 2.98, -0.04, 0.3, 'ladrillo', BR2);
  for (let i = 0; i < 77; i++) {
    const x = 3.1 + i * 0.2;
    pano('frente', x, x + 0.025, 2.74, 2.97, -0.05, 'liso', 0x5f3027);
  }
  // Small bracket at the base of the central pier
  caja(11.95, 12.35, 2.98, 3.4, -0.07, 0, 'ladrillo', BR2);

  // ---------- Glazed corner bays ----------
  const bays = [
    { a: 3.0, b: 4.8, cara: 'izq', p: 3.05, xa: 3.05, xb: 4.8, sa: 2.9, sb: 4.8 },
    { a: 16.5, b: 18.4, cara: 'der', p: 18.35, xa: 16.5, xb: 18.35, sa: 16.5, sb: 18.5 }
  ];
  for (const c of bays) {
    caja(c.a, c.b, 2.75, S0, 0, R, 'ladrillo', BR);
    caja(c.xa, c.xb, S0, 19.6, 0.08, R, 'liso', 0x59646a);
    for (let i = 0; i < N; i++) {
      const y = S0 + i * H;
      const y1 = y + 1.75;
      if (c.cara === 'izq') {
        ventana('frente', c.xa, c.xb - 0.3, y, y1, 0.08, { vidrio: 0xa9b8bd, marco: ALU, grosor: 0.05 });
        ventana('frente', c.xb - 0.3, c.xb, y, y1, 0.08, { vidrio: 0xa9b8bd, marco: ALU, grosor: 0.05 });
      } else {
        ventana('frente', c.xa, c.xb, y, y1, 0.08, { vidrio: 0xa9b8bd, marco: ALU, grosor: 0.05 });
      }
      ventana(c.cara, 0.1, R, y, y1, c.p, { vidrio: 0xa9b8bd, marco: ALU, grosor: 0.05 });
      if (i > 0) caja(c.xa, c.xb, y + 0.22, y + 0.26, 0.0, 0.08, 'metal', ALU);
      caja(c.sa, c.sb, y1, i === N - 1 ? 20.08 : y + H, -0.08, R, 'liso', DARK);
    }
  }

  // ---------- Brick-wall window column ----------
  for (let i = 0; i < N; i++) {
    const y = S0 + i * H;
    ventana('frente', 6.35, 7.8, y, y + 1.7, 0, { vidrio: GL, marco: ALU, grosor: 0.06 });
    ventana('frente', 7.8, 8.2, y, y + 1.7, 0, { vidrio: GL, marco: 0xd8dada, grosor: 0.06, saliente: 0.09 });
    caja(6.25, 8.3, y + 1.7, y + 1.92, -0.025, 0, 'ladrillo', BR2);
    caja(6.3, 8.25, y - 0.07, y, -0.06, 0, 'ladrillo', BR2);
  }

  // ---------- Recessed balconies ----------
  for (const [a, b] of [[9.1, 11.8], [12.5, 15.2]]) {
    for (let i = 0; i < N; i++) {
      const f = 3.5 + i * H;
      if (i > 0) {
        caja(a, b, f - 0.2, f, 0.08, R, 'concreto', 0x85847f);
        caja(a, b, f - 0.22, f + 0.04, 0.02, 0.1, 'metal', DARK);
        baranda('frente', a + 0.02, b - 0.02, f + 0.02, 0.1, { alto: 0.95, color: 0xa9adb0, cada: 0.9 });
        for (let k = 1; k < 5; k++) {
          const yy = f + 0.04 + k * 0.17;
          caja(a, b, yy, yy + 0.025, 0.09, 0.115, 'metal', 0xa9adb0);
        }
      } else {
        caja(a, b, 4.28, 4.33, 0.08, 0.13, 'metal', ALU);
        for (let k = 0; k < 4; k++) {
          const x = a + 0.15 + k * (b - a - 0.34) / 3;
          caja(x, x + 0.04, 4.12, 4.28, 0.08, 0.12, 'metal', ALU);
        }
      }
      ventana('frente', a + 0.05, a + 0.85, f + 0.03, f + 2.08, R, { vidrio: 0x74858d, marco: 0xe0e2e2, grosor: 0.07 });
      ventana('frente', a + 0.85, b - 0.05, f + 0.03, f + 2.08, R, { vidrio: 0x9aabb2, marco: 0xe0e2e2, grosor: 0.06 });
      // dark lintel band above the doors
      caja(a, b, f + 2.1, i === N - 1 ? 19.6 : f + H - 0.2, R - 0.12, R, 'liso', DARK);
    }
  }
  // Yellow planters
  caja(13.4, 13.8, 14.53, 14.78, 0.25, 0.55, 'liso', 0xc5cf3a);
  caja(14.1, 14.5, 14.53, 14.78, 0.25, 0.55, 'liso', 0xc5cf3a);
  // Rental signs hung on the glass
  aviso('frente', 9.75, 10.6, 9.45, 9.95, 0.06, '3125865328', { fondo: 0xe6e6e2, tinta: 0x9a3a35 });
  aviso('frente', 17.0, 17.8, 10.6, 11.3, 0.0, 'ARRENDAMOS', { fondo: 0xe8e8ea, tinta: 0xb23a3a });

  // ---------- Ground floor ----------
  const G = 0.6;
  caja(3.0, 4.1, 0, 2.75, G, 1.0, 'ladrillo', BR);
  caja(8.6, 9.3, 0, 2.75, G, 1.0, 'ladrillo', BR);
  caja(12.1, 13.3, 0, 2.75, G, 1.0, 'ladrillo', BR);
  caja(12.75, 13.05, 0, 2.75, G - 0.15, G, 'ladrillo', BR);
  caja(17.9, 18.9, 0, 2.75, G, 1.0, 'ladrillo', BR);

  // Garage doors: diagonal timber slats on a black steel frame
  const garage = (x0, x1, dir) => {
    const y0 = 0.08, y1 = 2.6, w = x1 - x0, h = y1 - y0;
    pano('frente', x0, x1, 0, 2.75, 0.95, 'liso', BLACK);
    const step = 0.27, t = 0.2;
    const X = u => dir > 0 ? x0 + u : x1 - u;
    for (let c = -h + 0.04; c < w - t; c += step) {
      const seg = d => [Math.max(0, -d), Math.min(h, w - d)];
      const s1 = seg(c), s2 = seg(c + t);
      if (s1[1] <= s1[0] || s2[1] <= s2[0]) continue;
      const z = 0.88;
      cuad(
        [X(c + s1[0]), y0 + s1[0], z], [X(c + s1[1]), y0 + s1[1], z],
        [X(c + t + s2[1]), y0 + s2[1], z], [X(c + t + s2[0]), y0 + s2[0], z],
        'liso', WOOD
      );
    }
    caja(x0, x1, 2.6, 2.7, 0.8, 1.0, 'metal', BLACK);
    caja(x0, x1, 0.02, 0.1, 0.8, 1.0, 'metal', BLACK);
    caja(x0, x0 + 0.08, 0, 2.7, 0.8, 1.0, 'metal', BLACK);
    caja(x1 - 0.08, x1, 0, 2.7, 0.8, 1.0, 'metal', BLACK);
  };
  garage(4.1, 8.6, -1);
  garage(13.3, 17.9, 1);

  // Entrance: glazed steel screen with bars
  caja(9.1, 12.5, 0, 0.13, 0.15, 1.0, 'concreto', 0x55534f);
  const eg = { vidrio: 0x3c4a4e, marco: ALU, grosor: 0.07 };
  for (const [a, b] of [[9.3, 10.25], [10.25, 11.2], [11.2, 12.1]]) {
    ventana('frente', a, b, 0.13, 1.15, 0.8, eg);
    ventana('frente', a, b, 1.3, 2.7, 0.8, eg);
  }
  caja(9.3, 12.1, 1.13, 1.32, 0.7, 1.0, 'metal', ALU);
  caja(9.3, 9.38, 0.13, 2.75, 0.7, 1.0, 'metal', ALU);
  caja(12.02, 12.1, 0.13, 2.75, 0.7, 1.0, 'metal', ALU);
  for (let k = 0; k < 7; k++) {
    const y = 1.47 + k * 0.17;
    caja(9.38, 12.02, y, y + 0.02, 0.72, 0.75, 'metal', 0xa5a9aa);
  }
  for (let k = 0; k < 4; k++) {
    const y = 0.32 + k * 0.2;
    caja(9.38, 12.02, y, y + 0.02, 0.72, 0.75, 'metal', 0xa5a9aa);
  }
  caja(11.17, 11.23, 0.13, 2.7, 0.7, 0.8, 'metal', ALU);
  // Address lettering on the brick
  aviso('frente', 12.15, 12.7, 2.2, 2.48, G - 0.02, 'Av. 15', { fondo: BR, tinta: 0x1a1412 });
  aviso('frente', 12.15, 12.7, 1.85, 2.13, G - 0.02, '110-18', { fondo: BR, tinta: 0x1a1412 });

  // ---------- Side facades: mostly blank party walls ----------
  for (let i = 0; i < N; i++) {
    const y = S0 + i * H;
    for (const [cara, p] of [['izq', 3.0], ['der', 18.9]]) {
      ventana(cara, 6.2, 7.4, y + 0.3, y + 1.6, p, { vidrio: GL, marco: ALU });
      ventana(cara, 10.6, 11.4, y + 0.6, y + 1.6, p, { vidrio: GL, marco: ALU });
    }
  }

  // ---------- Back facade ----------
  rejilla(3.6, 18.3, 3.6, 3.6 + N * H, 5, N, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.5, y0 + 2.2, 15, { vidrio: GL, marco: ALU, nx: 2 });
  });
  for (let i = 1; i < N; i++) {
    const y = 3.5 + i * H;
    caja(3.0, 18.9, y - 0.12, y + 0.08, 15, 15.04, 'ladrillo', BR2);
  }
  ventana('fondo', 5, 8, 0.9, 2.3, 20, { vidrio: GL, marco: ALU, nx: 3 });
  ventana('fondo', 13.5, 16.5, 0.9, 2.3, 20, { vidrio: GL, marco: ALU, nx: 3 });
  pano('fondo', 10.3, 11.3, 0, 2.2, 20.0, 'metal', 0x3a3d40);

  // ---------- Roof ----------
  techo(3.2, 18.7, 1.7, 14.8, 20.02, 'concreto', CON);
  caja(3.0, 3.2, 20.0, TOP, R, 15, 'ladrillo', BR);
  caja(18.7, 18.9, 20.0, TOP, R, 15, 'ladrillo', BR);
  caja(3.2, 18.7, 20.0, TOP, 14.8, 15, 'ladrillo', BR);
  caja(4.8, 16.5, TOP, TOP + 0.06, -0.02, 0.3, 'ladrillo', BR2);
  // Central pier rising above the parapet, with chimneys
  caja(11.8, 12.5, TOP, 21.45, 0.3, 1.5, 'ladrillo', BR);
  caja(12.5, 13.0, 20.0, 21.2, 1.5, 2.6, 'ladrillo', BR2);
  caja(9.0, 9.9, 20.0, 21.1, 1.3, 2.4, 'ladrillo', BR);
  caja(9.1, 9.8, 21.1, 21.2, 1.4, 2.3, 'liso', DARK);
  // Stair / lift housing
  caja(8.6, 12.8, 20.0, 21.4, 7, 11, 'ladrillo', BR);
  techo(8.6, 12.8, 7, 11, 21.42, 'concreto', CON);
  pano('frente', 9.2, 10.0, 20.02, 21.3, 6.98, 'metal', 0x4a4d50);
}
