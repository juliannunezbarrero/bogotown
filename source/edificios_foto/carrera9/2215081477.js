export const medidas = { ancho: 16.3, fondo: 7.4, alto: 6.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.3, D = 7.4;
  const ZF = 1.2, ZB = 7.2, X0 = 0.2, X1 = 16.1;
  const EAVE = 4.6, PEAK = 6.05, XP = 6.9;
  const gris = 0x77736b, grisOsc = 0x5f5c56, teja = 0x935641, tejaOsc = 0x78452f, ladr = 0x9a604b;

  // Main volume: weathered masonry, single tall storey
  caja(X0, X1, 0, EAVE, ZF, ZB, 'concreto', gris);
  // Darker damp band and coping
  pano('frente', X0, X1, 2.5, 3.0, ZF - 0.012, 'concreto', grisOsc);
  caja(X0, X1, 4.42, EAVE, ZF - 0.08, ZF + 0.02, 'concreto', 0x8b8479);
  // Lighter brick section at the right end
  caja(14.3, X1, 2.5, 4.42, ZF - 0.05, ZF + 0.02, 'ladrillo', 0xa97a5e);
  // Masonry piers
  for (const x of [X0, 4.1, 8.0, 11.9]) {
    caja(x, x + 0.25, 0, 4.42, ZF - 0.05, ZF + 0.02, 'concreto', 0x827c72);
  }

  // Brick gables, front and back
  for (const z of [ZF, ZB]) {
    cuad([X0, EAVE, z], [XP, EAVE, z], [X1, EAVE, z], [XP, PEAK, z], 'ladrillo', ladr);
  }

  // Low-pitched clay roof, ridge running front to back
  const R0 = 0.02, R1 = W - 0.02, ZR0 = ZF - 0.25, ZR1 = D - 0.02;
  const yE = EAVE + 0.03, yP = PEAK + 0.05;
  cuad([R0, yE, ZR0], [XP, yP, ZR0], [XP, yP, ZR1], [R0, yE, ZR1], 'liso', teja);
  cuad([XP, yP, ZR0], [R1, yE, ZR0], [R1, yE, ZR1], [XP, yP, ZR1], 'liso', teja);
  // Roof edges
  for (const z of [ZR0, ZR1]) {
    cuad([R0, yE - 0.13, z], [XP, yP - 0.13, z], [XP, yP, z], [R0, yE, z], 'liso', tejaOsc);
    cuad([XP, yP - 0.13, z], [R1, yE - 0.13, z], [R1, yE, z], [XP, yP, z], 'liso', tejaOsc);
  }
  caja(R0, X0 + 0.02, yE - 0.13, yE, ZR0, ZR1, 'liso', tejaOsc);
  caja(X1 - 0.02, R1, yE - 0.13, yE, ZR0, ZR1, 'liso', tejaOsc);
  caja(XP - 0.12, XP + 0.12, yP - 0.08, yP + 0.08, ZR0, ZR1, 'liso', tejaOsc);
  // Tile courses
  for (let i = 1; i < 18; i++) {
    const z = ZR0 + (ZR1 - ZR0) * i / 18, h = 0.015;
    cuad([R0, yE + h, z], [XP, yP + h, z], [XP, yP + h, z + 0.08], [R0, yE + h, z + 0.08], 'liso', tejaOsc);
    cuad([XP, yP + h, z], [R1, yE + h, z], [R1, yE + h, z + 0.08], [XP, yP + h, z + 0.08], 'liso', tejaOsc);
  }

  // High windows above the sheet-metal front
  const op = { vidrio: 0x39434a, marco: 0x6d6a64, nx: 3, ny: 1 };
  ventana('frente', 1.5, 3.3, 3.2, 4.1, ZF, op);
  ventana('frente', 5.2, 7.0, 3.2, 4.1, ZF, op);
  ventana('frente', 9.1, 10.9, 3.2, 4.1, ZF, op);
  ventana('frente', 14.7, 15.7, 3.1, 4.15, ZF - 0.05, { vidrio: 0x39434a, marco: 0xd0c8b8, nx: 2, ny: 1 });

  // Back facade
  for (const x of [2.2, 7.2, 12.2]) {
    ventana('fondo', x, x + 1.7, 1.5, 2.7, ZB, { vidrio: 0x39434a, marco: 0x6d6a64, nx: 2 });
  }
  caja(5.0, 5.95, 0, 2.15, ZB - 0.02, ZB + 0.05, 'metal', 0x5b5f61);

  // Side walls joining the front enclosure to the building
  caja(0, 0.2, 0, 2.65, 0.04, ZF + 0.1, 'concreto', grisOsc);
  caja(W - 0.2, W, 0, 2.65, 0.04, ZF + 0.1, 'concreto', grisOsc);

  // Corrugated sheet-metal front with rust and ragged white paint
  const n = 18, pw = W / n;
  const metal = [0x8b9499, 0x929b9f, 0x89877f, 0x6b4330, 0x858d91, 0x70452f, 0x81695a, 0x9ba2a4, 0x899297,
                 0x97948a, 0x8c969c, 0x9da4a6, 0x858f95, 0x969d9f, 0x8b9499, 0x9aa1a4, 0x858e92, 0x939b9e];
  const pint = [1.5, 1.7, 1.9, 1.5, 2.0, 1.7, 1.25, 2.15, 2.1, 1.9, 2.0, 2.1, 1.95, 2.15, 2.05, 1.9, 2.1, 1.95];
  const blanco = 0xc6c6c2, blancoR = 0xd2d2ce;
  for (let i = 0; i < n; i++) {
    const a = i * pw, b = a + pw, top = 2.65 + 0.05 * ((i * 7) % 4);
    caja(a, b, 0, top, 0, 0.07, 'metal', metal[i]);
    for (let k = 0; k < 5; k++) {
      const c0 = a + pw * k / 5, c1 = a + pw * (k + 1) / 5;
      const h = pint[i] + 0.13 * Math.sin(i * 2.3 + k * 1.7);
      const low = 0.3 + 0.14 * Math.sin(i * 1.9 + k * 2.1);
      pano('frente', c0, c1, low, h, -0.008, 'liso', blanco);
      const m = (c0 + c1) / 2;
      caja(m - 0.035, m + 0.035, 0, low, -0.03, 0.01, 'metal', metal[i]);
      caja(m - 0.035, m + 0.035, low, h, -0.03, 0.01, 'liso', blancoR);
      caja(m - 0.035, m + 0.035, h, top, -0.03, 0.01, 'metal', metal[i]);
    }
    // Overlap seam between sheets
    if (i > 0) caja(a - 0.02, a + 0.02, 0, 2.62, -0.035, 0.01, 'metal', 0x6f777b);
  }
  // Rust showing through the paint
  const rust = [[2.95, 3.3, 0.35, 1.2], [3.4, 3.62, 1.0, 1.75], [4.75, 5.1, 0.3, 0.95],
                [5.55, 5.8, 0.4, 1.5], [6.0, 6.3, 0.2, 0.7], [8.4, 8.6, 0.3, 0.75]];
  for (const r of rust) pano('frente', r[0], r[1], r[2], r[3], -0.034, 'metal', 0x7b4a33);

  // Graffiti outlines
  const trazo = (pts, g) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g, ny = dx / l * g;
      cuad([xa - nx, ya - ny, -0.038], [xb - nx, yb - ny, -0.038],
           [xb + nx, yb + ny, -0.038], [xa + nx, ya + ny, -0.038], 'liso', 0x44474c);
    }
  };
  trazo([[10.5, 1.75], [9.8, 1.9], [9.2, 1.65], [9.25, 1.3], [9.9, 1.15], [9.8, 0.85], [9.1, 0.9]], 0.025);
  trazo([[10.5, 1.55], [9.9, 1.65], [9.5, 1.5], [10.2, 1.3], [10.3, 0.85], [9.8, 0.62], [9.05, 0.7], [9.1, 0.9]], 0.025);
  trazo([[10.8, 0.65], [11.0, 1.35], [11.4, 1.9], [11.8, 1.75], [11.9, 0.7], [11.55, 0.7], [11.5, 1.1], [11.2, 1.05], [11.1, 0.65], [10.8, 0.65]], 0.025);
  trazo([[12.3, 0.65], [12.4, 1.85], [12.75, 1.85], [12.75, 1.4], [13.4, 1.9], [13.8, 1.7], [13.1, 1.25], [14.0, 0.7], [13.5, 0.55], [12.75, 1.05], [12.7, 0.6], [12.3, 0.65]], 0.025);
  trazo([[8.3, 1.3], [8.7, 1.65], [8.9, 1.2], [8.6, 0.95]], 0.018);
}
