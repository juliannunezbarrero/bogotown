export const medidas = { ancho: 10, fondo: 15.4, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, ZF = 1.2, ZB = 10.8, ZB2 = 15.15;
  const blanco = 0xd9d8d3, blanco2 = 0xc9c8c2, madera = 0x7f6854, maderaOsc = 0x64503f;
  const negro = 0x1d1f21, oscuro = 0x2b3135, persiana = 0xa9b1b4, gris = 0x8f8d87;
  const oro = 0xd2a52c, verde = 0x3f6130, verde2 = 0x6f9440, verde3 = 0x2f4b27;

  // ---------- Front patio plinth ----------
  caja(0.02, 9.98, 0, 0.1, -1.45, ZF, 'concreto', 0x9b968c);
  for (let i = 0; i < 3; i++) {
    caja(3.0, 4.8, 0.1, 0.13, -1.1 + i * 0.75, -0.6 + i * 0.75, 'concreto', 0xb9ae98);
  }

  // ---------- Main volumes ----------
  caja(0, 3.8, 0, 3.2, ZF, ZB, 'liso', blanco);
  caja(4.7, W, 0, 3.2, ZF, ZB, 'liso', blanco);
  caja(3.8, 4.7, 0, 3.2, 3.2, ZB, 'liso', blanco);
  caja(3.8, 4.7, 0, 0.12, ZF, 3.2, 'concreto', 0xc4c0b6);
  caja(0, W, 3.2, 5.95, ZF, ZB, 'liso', blanco);
  // rear wing on the right side of the lot
  caja(6.82, W, 0, 5.95, ZB, ZB2, 'liso', blanco2);

  // ---------- Roof and wood fascia ----------
  caja(0, W, 5.9, 6.4, 0.7, 1.4, 'liso', madera);
  caja(0, W, 6.36, 6.44, 0.66, 1.42, 'liso', maderaOsc);
  techo(0, W, 1.4, ZB, 5.97, 'concreto', gris);
  techo(6.82, W, ZB, ZB2, 5.97, 'concreto', gris);
  caja(0, 0.15, 5.9, 6.3, 1.4, ZB, 'liso', blanco2);
  caja(9.85, W, 5.9, 6.3, 1.4, ZB2, 'liso', blanco2);
  caja(0, 6.97, 5.9, 6.3, ZB - 0.15, ZB, 'liso', blanco2);
  caja(6.82, 6.97, 5.9, 6.3, ZB, ZB2, 'liso', blanco2);
  caja(6.82, W, 5.9, 6.3, ZB2 - 0.15, ZB2, 'liso', blanco2);

  // water tanks on a masonry base
  caja(5.6, 7.5, 5.95, 6.95, 6.2, 7.6, 'concreto', 0xb5b1a8);
  const tanque = (cx, cz, r, y0, y1) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const r0 = r * 0.88;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)],
           [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r * Math.cos(b), y1, cz + r * Math.sin(b)],
           [cx + r * Math.cos(a), y1, cz + r * Math.sin(a)], 'liso', 0x202224);
      cuad([cx + r * Math.cos(a), y1, cz + r * Math.sin(a)],
           [cx + r * Math.cos(b), y1, cz + r * Math.sin(b)],
           [cx, y1 + 0.1, cz], [cx, y1 + 0.1, cz], 'liso', 0x2b2d2f);
    }
  };
  tanque(6.12, 6.9, 0.48, 6.95, 7.95);
  tanque(7.03, 7.0, 0.42, 6.95, 7.75);
  caja(4.7, 5.15, 5.95, 6.75, 4.2, 4.65, 'concreto', 0x8b8178);

  // floodlights on the fascia
  for (const x of [2.55, 7.3]) {
    caja(x - 0.03, x + 0.03, 6.4, 6.52, 0.85, 0.91, 'metal', negro);
    caja(x - 0.24, x + 0.24, 6.5, 6.76, 0.8, 0.92, 'metal', negro);
    pano('frente', x - 0.19, x + 0.19, 6.54, 6.72, 0.79, 'liso', 0xb9bdba);
  }

  // ---------- Upper floor windows ----------
  const Y0 = 4.2, Y1 = 5.65;
  const vent = (a, b, y0, y1, vidrio, extra) =>
    ventana('frente', a, b, y0, y1, ZF, Object.assign({ vidrio, marco: negro, grosor: 0.06 }, extra || {}));
  // left group: narrow, wide, narrow
  vent(0.35, 1.05, Y0, Y1, persiana, { ny: 2 });
  vent(1.05, 3.1, Y0, Y1, persiana);
  vent(3.1, 3.85, Y0, Y1, 0x868f93, { ny: 2 });
  // middle group
  vent(4.2, 5.25, Y0, Y1, persiana, { ny: 2 });
  vent(5.25, 6.7, Y0, Y1, persiana);
  // right group, dark
  vent(7.1, 7.9, Y0, Y1, oscuro, { ny: 2 });
  vent(7.9, 9.45, Y0, Y1, oscuro);
  // security bars
  const barras = (a, b, n, c) => {
    for (let i = 1; i <= n; i++) {
      const y = Y0 + (Y1 - Y0) * i / (n + 1);
      caja(a + 0.05, b - 0.05, y - 0.01, y + 0.01, ZF - 0.05, ZF, 'metal', c);
    }
  };
  barras(7.1, 9.45, 8, 0xb9bcbc);
  barras(4.2, 5.25, 8, 0xd2d4d3);
  barras(0.35, 1.05, 8, 0xd2d4d3);
  // sills
  for (const s of [[0.3, 3.9], [4.15, 6.75], [7.05, 9.5]]) {
    caja(s[0], s[1], Y0 - 0.08, Y0, ZF - 0.1, ZF, 'liso', 0xe4e3de);
  }
  // gold lettering on the glass
  const letrero = (a, b, fondo) => {
    const p = ZF - 0.065, w = b - a;
    aviso('frente', a, b, 4.95, 5.24, p, 'FRANKLIN', { fondo, tinta: oro });
    aviso('frente', a + w * 0.06, b - w * 0.06, 4.68, 4.94, p, 'RAMOS', { fondo, tinta: oro });
    aviso('frente', a + w * 0.6, b, 4.48, 4.67, p, 'Salón', { fondo, tinta: oro });
  };
  letrero(1.4, 2.8, persiana);
  letrero(5.38, 6.58, persiana);
  letrero(8.05, 9.32, oscuro);

  // ---------- Ground floor ----------
  ventana('frente', 0.3, 2.2, 0.45, 2.75, ZF, { vidrio: oscuro, marco: negro, nx: 3, ny: 2 });
  // vertical garden beside the entrance
  caja(2.4, 3.75, 0.1, 2.85, 0.75, ZF, 'liso', verde3);
  rejilla(2.4, 3.75, 0.15, 2.82, 7, 12, (a0, a1, y0, y1, i, j) => {
    const k = (i * 5 + j * 3) % 4, c = [verde, 0x4b7036, 0x385729, 0x5a7f3d][k];
    const cx = (a0 + a1) / 2;
    cuad([a0, y1, 0.75], [a1, y1, 0.75], [cx + 0.05, y0, 0.62 - k * 0.02], [cx - 0.05, y0, 0.62 - k * 0.02], 'liso', c);
  });
  // recessed entrance with glass door
  ventana('frente', 3.86, 4.64, 0.12, 2.6, 3.2, { vidrio: 0x7f8b8e, marco: negro, grosor: 0.06 });
  caja(4.5, 4.54, 0.9, 1.7, 3.08, 3.2, 'metal', 0xc8c8c8);
  // white columns
  caja(4.7, 5.05, 0, 2.85, ZF - 0.2, ZF, 'liso', 0xe2e1dc);
  caja(6.4, 6.75, 0, 2.85, ZF - 0.2, ZF, 'liso', 0xe2e1dc);
  // dark shopfront glazing
  ventana('frente', 5.05, 6.4, 0.15, 2.8, ZF, { vidrio: oscuro, marco: negro, nx: 2 });
  ventana('frente', 6.75, 9.55, 0.15, 2.8, ZF, { vidrio: oscuro, marco: negro, nx: 3 });

  // ---------- Wood-clad entrance canopy / planter ----------
  caja(1.9, W, 2.85, 3.4, -1.2, ZF, 'liso', madera);
  caja(1.9, W, 3.36, 3.43, -1.24, -1.1, 'liso', maderaOsc);
  caja(1.9, 2.25, 0, 2.85, -1.2, -0.75, 'liso', madera);
  caja(9.7, W, 0, 2.85, -1.2, -0.75, 'liso', madera);
  for (let i = 1; i < 5; i++) {
    const x = 1.9 + i * 1.62;
    caja(x - 0.008, x + 0.008, 2.86, 3.36, -1.21, -1.19, 'liso', maderaOsc);
  }
  aviso('frente', 5.0, 5.55, 2.98, 3.28, -1.22, '78-48', { fondo: 0x2a1f1a, tinta: 0xe0b060 });
  // planting that spills over the canopy
  techo(2.1, 9.8, -1.05, 0.9, 3.42, 'liso', 0x4a4030);
  for (let i = 0; i < 26; i++) {
    const x = 2.45 + i * 0.28, z = -0.95 + (i * 7 % 5) * 0.12;
    const h = 0.32 + (i * 5 % 4) * 0.1;
    for (let k = -1; k <= 1; k++) {
      const dx = k * 0.24, c = (i + k) % 2 ? verde : verde2;
      cuad([x, 3.4, z], [x + dx - 0.1, 3.4 + h * 0.65, z - 0.08],
           [x + dx * 1.3, 3.4 + h, z - 0.18], [x + dx + 0.1, 3.4 + h * 0.65, z - 0.08], 'liso', c);
    }
  }

  // trellis at the right end, above the canopy
  caja(9.88, 9.94, 3.4, 5.3, -0.75, -0.69, 'metal', maderaOsc);
  for (let i = 0; i < 8; i++) {
    const y = 3.6 + i * 0.23;
    caja(9.89, 9.93, y, y + 0.05, -0.75, ZF, 'metal', 0x6d4433);
  }
  // rainwater pipe
  caja(9.8, 9.88, 3.4, 5.9, ZF - 0.09, ZF, 'metal', negro);

  // ---------- Front fence ----------
  const zf0 = -1.42, zf1 = -1.37;
  caja(0.02, 2.75, 0, 0.65, -1.45, -1.3, 'liso', 0xd6d3cb);
  for (let i = 0; i <= 18; i++) {
    const x = 0.05 + i * 0.147;
    caja(x, x + 0.022, 0.65, 2.15, zf0 + 0.01, zf0 + 0.032, 'metal', negro);
  }
  caja(0.02, 2.75, 2.1, 2.15, zf0, zf1, 'metal', negro);
  caja(0.02, 2.75, 0.8, 0.84, zf0, zf1, 'metal', negro);
  // gate frame
  for (const x of [2.75, 4.85, 6.15, 7.4, 8.65, 9.9]) {
    caja(x, x + 0.07, 0, 2.55, zf0, zf1, 'metal', negro);
  }
  caja(2.75, 4.92, 2.48, 2.55, zf0, zf1, 'metal', negro);
  // mesh panels
  const xs = [4.92, 6.15, 7.4, 8.65, 9.9];
  for (let q = 0; q < 4; q++) {
    const a = xs[q] + (q ? 0.07 : 0), b = xs[q + 1];
    for (const y of [0.14, 1.25, 2.3]) caja(a, b, y, y + 0.045, zf0, zf1, 'metal', negro);
    for (let i = 1; i < 10; i++) {
      const x = a + (b - a) * i / 10;
      pano('frente', x - 0.005, x + 0.005, 0.15, 2.32, zf0 + 0.02, 'metal', 0x33363a);
    }
    for (let j = 1; j < 18; j++) {
      const y = 0.15 + j * 0.12;
      pano('frente', a, b, y - 0.004, y + 0.004, zf0 + 0.02, 'metal', 0x33363a);
    }
    // diagonal brace
    const s = q % 2 ? [b, a] : [a, b];
    cuad([s[0], 0.16, zf1], [s[0], 0.22, zf1], [s[1], 2.33, zf1], [s[1], 2.27, zf1], 'metal', negro);
  }
  // concrete planters behind the fence, with grasses
  for (let q = 0; q < 4; q++) {
    const a = 5.05 + q * 1.16;
    caja(a, a + 1.05, 0.1, 0.55, -1.15, -0.72, 'concreto', 0xaaa59b);
    for (let i = 0; i < 12; i++) {
      const x = a + 0.08 + i * 0.08, h = 0.8 + (i * 7 % 5) * 0.12;
      const d = ((i * 3 % 7) - 3) * 0.05;
      cuad([x - 0.03, 0.54, -0.93], [x + 0.03, 0.54, -0.93],
           [x + d + 0.012, 0.54 + h, -1.05 + (i % 3) * 0.1], [x + d - 0.012, 0.54 + h, -1.05 + (i % 3) * 0.1],
           'liso', i % 2 ? 0x7c9648 : 0x587538);
    }
  }

  // ---------- Rear facades (inferred) ----------
  for (const y of [0.95, 4.1]) {
    ventana('fondo', 0.8, 2.6, y, y + 1.4, ZB, { vidrio: 0x59646a, marco: negro, nx: 2 });
    ventana('fondo', 3.9, 5.7, y, y + 1.4, ZB, { vidrio: 0x59646a, marco: negro, nx: 2 });
    ventana('fondo', 7.5, 9.3, y, y + 1.4, ZB2, { vidrio: 0x59646a, marco: negro, nx: 2 });
    ventana('izq', 12.1, 13.9, y, y + 1.4, 6.82, { vidrio: 0x59646a, marco: negro, nx: 2 });
  }
  // blank party walls with a floor-slab line
  pano('izq', ZF, ZB, 3.1, 3.25, -0.0, 'concreto', 0xb8b5ad);
  pano('der', ZF, ZB2, 3.1, 3.25, W, 'concreto', 0xb8b5ad);
}
