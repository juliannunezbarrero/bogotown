export const medidas = { ancho: 13.9, fondo: 15.7, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1f2022, GRISM = 0xc3c8cb, GRISM2 = 0xaeb4b8, MARRON = 0x5b4344;
  const TOLDO = 0xb9b1a2, LILA = 0xb58cc0, CREMA = 0xc9c3b4, VID = 0x2c3538;
  const GRISF = 0x9a9b9a, VERDE = 0x4c6b35, VERDE2 = 0x6a8a45;

  // ---------- MAIN VOLUMES ----------
  caja(0, 6.2, 0, 6.9, 2.7, 15.4, 'concreto', GRISF);
  caja(6.2, 11.2, 0, 7.2, 2.5, 15.1, 'metal', GRISM);
  caja(11.2, 13.8, 0, 7.2, 2.5, 15.1, 'liso', MARRON);

  // party walls and back
  pano('der', 2.55, 15.05, 0, 7.15, 13.82, 'concreto', 0xb5b1a8);
  pano('fondo', 6.25, 13.75, 0, 7.15, 15.12, 'concreto', 0xaaa69c);

  // ---------- ROOF ----------
  techo(0.15, 6.05, 2.85, 15.25, 6.92, 'concreto', 0x7d7c78);
  techo(6.35, 13.65, 2.65, 14.95, 7.22, 'metal', 0x8b8f91);
  caja(0, 6.2, 6.9, 7.1, 2.7, 2.86, 'liso', 0x6d6e6f);
  caja(0, 0.15, 6.9, 7.1, 2.86, 15.25, 'concreto', 0x8b8a86);
  caja(0, 6.2, 6.9, 7.1, 15.25, 15.4, 'concreto', 0x8b8a86);
  caja(6.2, 11.2, 7.2, 7.3, 2.44, 2.64, 'metal', 0xd6dadc);
  caja(11.2, 13.8, 7.2, 7.3, 2.44, 2.64, 'liso', 0x443233);
  caja(6.2, 6.35, 6.9, 7.3, 2.64, 14.95, 'metal', GRISM2);
  caja(13.65, 13.8, 7.2, 7.3, 2.64, 14.95, 'liso', 0x443233);
  caja(6.2, 13.8, 7.2, 7.3, 14.95, 15.1, 'concreto', 0x8b8a86);
  for (let i = 0; i < 12; i++) {
    const x = 6.8 + i * 0.58;
    caja(x, x + 0.05, 7.2, 7.26, 2.7, 14.9, 'metal', 0x7f8385);
  }
  caja(2.0, 3.4, 6.9, 7.4, 9, 10.4, 'metal', 0x9ea2a3);
  caja(9.0, 10.0, 7.2, 7.5, 10, 11, 'metal', 0xa5a9aa);

  // ---------- LEFT PREMISES: UPPER FLOOR ----------
  caja(0.3, 2.7, 4.95, 6.05, 2.64, 2.7, 'liso', 0x55585a);
  rejilla(0.35, 2.65, 5.0, 6.0, 8, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 2.62, 'liso', 0xd5d6d3);
  }, { margenX: 0.03, margenY: 0.04 });
  aviso('frente', 0.4, 3.4, 6.2, 6.7, 2.66, 'BICONO', { fondo: 0x9a9b9a, tinta: 0xc8252b });
  for (let i = 0; i < 9; i++) {
    const y = 4.95 + i * 0.13;
    caja(3.3, 5.8, y, y + 0.06, 2.62, 2.7, 'metal', 0x6e7274);
  }

  // ---------- LEFT PREMISES: GROUND FLOOR ----------
  caja(0, 6.4, 0, 0.15, 0.35, 2.7, 'liso', 0x4a4b4e);
  caja(0, 6.4, 0.15, 3.4, 1.8, 2.7, 'liso', NEGRO);
  caja(0, 0.18, 0.15, 3.4, 0.4, 1.8, 'liso', NEGRO);
  caja(6.2, 6.42, 0.15, 3.4, 0.4, 1.8, 'liso', NEGRO);
  caja(0, 6.42, 3.35, 3.85, 0.35, 2.7, 'liso', 0x28292b);
  // sloped metal canopy
  inclinado(0, 6.42, 3.85, 0.3, 4.65, 2.7, 'metal', 0x85898d);
  cuad([0, 3.85, 0.35], [0, 3.85, 2.7], [0, 4.65, 2.7], [0, 3.87, 0.36], 'metal', 0x75797c);
  cuad([6.42, 3.85, 0.35], [6.42, 3.85, 2.7], [6.42, 4.65, 2.7], [6.42, 3.87, 0.36], 'metal', 0x75797c);
  for (let i = 0; i <= 8; i++) {
    const x = 0.02 + i * 0.79;
    cuad([x, 3.88, 0.3], [x + 0.05, 3.88, 0.3], [x + 0.05, 4.68, 2.7], [x, 4.68, 2.7], 'metal', 0x6d7174);
  }
  // glazing and entrance
  ventana('frente', 0.2, 1.1, 0.25, 3.2, 1.8, { vidrio: VID, marco: 0x121314, ny: 2 });
  ventana('frente', 1.15, 2.85, 0.15, 3.2, 1.8, { vidrio: 0x1b2022, marco: 0x121314, nx: 2 });
  ventana('frente', 2.9, 6.15, 0.25, 3.2, 1.8, { vidrio: VID, marco: 0x121314, nx: 3 });
  caja(1.95, 1.99, 1.0, 1.6, 1.68, 1.8, 'metal', 0xb0b0b0);
  // wall light
  caja(4.62, 4.8, 2.75, 3.35, 0.5, 0.68, 'liso', 0xf0e2c4);

  // spiky plants
  const planta = (x, y, z, r, h, n) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = 0.6 + 0.4 * ((i * 7) % 5) / 4;
      const dx = Math.cos(a) * r * k, dz = Math.sin(a) * r * k;
      const hh = h * (1.25 - 0.5 * k), w = 0.06;
      const px = -Math.sin(a) * w, pz = Math.cos(a) * w;
      cuad([x - px, y, z - pz], [x + px, y, z + pz],
        [x + dx + px, y + hh, z + dz + pz], [x + dx - px * 0.3, y + hh * 1.05, z + dz - pz * 0.3],
        'liso', i % 2 ? VERDE : VERDE2);
    }
  };
  // tapered round pots
  const maceta = (x, z, h, r) => {
    const N = 10, rb = r * 0.78, y0 = 0.15;
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad([x + rb * Math.cos(a), y0, z + rb * Math.sin(a)], [x + rb * Math.cos(b), y0, z + rb * Math.sin(b)],
        [x + r * Math.cos(b), y0 + h, z + r * Math.sin(b)], [x + r * Math.cos(a), y0 + h, z + r * Math.sin(a)],
        'concreto', CREMA);
    }
    const q = r * 0.7;
    techo(x - q, x + q, z - q, z + q, y0 + h - 0.03, 'liso', 0x3b3026);
  };
  [[3.25, 0.95, 0.5], [4.1, 0.95, 0.5], [4.98, 1.25, 1.3], [5.78, 1.25, 1.2]].forEach(m => {
    maceta(m[0], 0.95, m[1], 0.36);
    planta(m[0], 0.1 + m[1], 0.95, 0.38, m[2], 16);
  });

  // ---------- CHORREO: GROUND FLOOR ----------
  caja(6.42, 13.8, 0, 0.08, 1.15, 2.5, 'concreto', 0x8a8782);
  caja(6.42, 12.4, 0, 0.08, 0.4, 1.15, 'concreto', 0x8a8782);
  caja(6.42, 10.2, 0.08, 3.45, 0.45, 2.5, 'liso', NEGRO);
  caja(12.3, 13.8, 0.08, 3.45, 1.15, 2.5, 'liso', NEGRO);
  caja(12.28, 12.4, 0.08, 3.45, 0.45, 1.15, 'liso', NEGRO);
  caja(10.2, 12.3, 3.15, 3.45, 0.45, 2.5, 'liso', NEGRO);
  // glass and posters
  ventana('frente', 6.6, 8.5, 0.2, 3.3, 0.45, { vidrio: 0x3a4446, marco: 0x151617, nx: 2 });
  ventana('frente', 8.5, 10.18, 0.2, 3.3, 0.45, { vidrio: 0x3a4446, marco: 0x151617 });
  ventana('frente', 12.42, 13.76, 0.2, 3.3, 1.15, { vidrio: 0x3a4446, marco: 0x151617 });
  // left poster: churros
  pano('frente', 8.62, 10.06, 1.65, 3.22, 0.37, 'liso', 0xe9d3cb);
  const churro = (x, y, dx, dy, z, c) =>
    cuad([x, y, z], [x + 0.08, y - 0.13, z], [x + dx + 0.08, y + dy - 0.13, z], [x + dx, y + dy, z], 'liso', c);
  churro(8.85, 2.45, 0.85, 0.4, 0.355, 0xc9772f);
  churro(8.85, 2.15, 0.85, 0.4, 0.355, 0xa9472f);
  churro(8.8, 1.88, 0.75, 0.3, 0.355, 0xd08a3a);
  pano('frente', 8.85, 9.2, 2.85, 3.02, 0.355, 'liso', 0xd9822f);
  // right poster
  pano('frente', 12.5, 13.68, 1.65, 3.22, 1.07, 'liso', 0xc3b8dc);
  aviso('frente', 12.6, 13.58, 2.75, 3.12, 1.055, 'gratis', { fondo: 0xc3b8dc, tinta: 0x4a3f8f });
  pano('frente', 12.7, 13.5, 1.88, 2.08, 1.055, 'liso', 0xe0a92c);
  pano('frente', 12.6, 13.6, 1.8, 1.88, 1.055, 'liso', 0x3f5fa8);
  pano('frente', 13.05, 13.25, 2.08, 2.6, 1.055, 'liso', 0x4a3524);
  // recessed entrance
  pano('frente', 10.2, 12.28, 0.08, 3.15, 2.48, 'liso', 0x4a2a33);
  ventana('frente', 10.4, 12.1, 0.08, 2.8, 2.47, { vidrio: 0x2b2528, marco: 0x151617, nx: 2 });
  caja(10.2, 10.27, 0.08, 3.15, 0.4, 0.5, 'liso', 0xb5303c);

  // lilac planters with foliage
  const jardinera = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, 0.88, z0, z1, 'liso', LILA);
    techo(x0 + 0.05, x1 - 0.05, z0 + 0.05, z1 - 0.05, 0.89, 'liso', 0x3b3026);
  };
  jardinera(6.95, 8.72, -0.15, 0.45);
  jardinera(8.76, 10.5, -0.15, 0.45);
  jardinera(12.45, 13.12, 0.55, 1.15);
  jardinera(13.15, 13.8, 0.55, 1.15);
  planta(7.4, 0.85, 0.1, 0.4, 1.05, 14);
  planta(8.2, 0.85, 0.1, 0.35, 0.5, 10);
  for (let i = 0; i < 3; i++) planta(9.05 + i * 0.5, 0.85, 0.1, 0.38, 0.85, 14);
  planta(12.85, 0.85, 0.8, 0.3, 0.65, 10);
  planta(13.42, 0.85, 0.8, 0.3, 0.55, 10);

  // beige sloped awning
  caja(6.42, 13.8, 3.45, 3.52, 0.2, 2.5, 'liso', 0x8d877b);
  inclinado(6.42, 13.8, 3.54, 0.1, 4.1, 2.5, 'liso', TOLDO);
  caja(6.42, 13.8, 3.36, 3.56, 0.1, 0.2, 'liso', 0xcfc8b9);
  cuad([13.8, 3.5, 0.15], [13.8, 3.5, 2.5], [13.8, 4.1, 2.5], [13.8, 3.55, 0.12], 'liso', TOLDO);
  cuad([6.43, 3.5, 0.15], [6.43, 3.5, 2.5], [6.43, 4.1, 2.5], [6.43, 3.55, 0.12], 'liso', TOLDO);

  // black beam and sign
  caja(6.3, 13.8, 4.0, 4.32, 2.1, 2.5, 'liso', NEGRO);
  caja(8.6, 12.1, 4.32, 4.8, 2.16, 2.24, 'liso', 0x3a3c3f);
  aviso('frente', 8.62, 12.08, 4.33, 4.79, 2.14, 'CHORREO', { fondo: 0x3a3c3f, tinta: 0xf4f4f2 });
  caja(6.42, 6.65, 3.5, 4.1, 0.3, 0.55, 'liso', NEGRO);

  // ---------- CHORREO: CORRUGATED UPPER FLOOR ----------
  const vx0 = 7.5, vx1 = 10.0, vy0 = 4.4, vy1 = 6.05;
  for (let i = 0; i < 31; i++) {
    const x = 6.24 + i * 0.16;
    if (x + 0.07 > vx0 - 0.08 && x < vx1 + 0.08) {
      caja(x, x + 0.07, vy1 + 0.08, 7.2, 2.46, 2.5, 'metal', GRISM2);
    } else {
      caja(x, x + 0.07, 4.32, 7.2, 2.46, 2.5, 'metal', GRISM2);
    }
  }
  ventana('frente', vx0, vx1, vy0, vy1, 2.5, { vidrio: 0x7a3a3c, marco: 0x1a1a1c, grosor: 0.09, saliente: 0.08, nx: 2, ny: 2 });
  // rounded upper right corner
  cuad([vx1 + 0.02, vy1 + 0.02, 2.4], [vx1 - 0.42, vy1 + 0.02, 2.4], [vx1 - 0.14, vy1 - 0.12, 2.4], [vx1 + 0.02, vy1 - 0.42, 2.4], 'metal', GRISM);
  cuad([vx1 - 0.42, vy1 + 0.02, 2.39], [vx1 - 0.42, vy1 - 0.07, 2.39], [vx1 - 0.2, vy1 - 0.18, 2.39], [vx1 - 0.14, vy1 - 0.12, 2.39], 'liso', 0x1a1a1c);
  cuad([vx1 - 0.14, vy1 - 0.12, 2.39], [vx1 - 0.2, vy1 - 0.18, 2.39], [vx1 - 0.07, vy1 - 0.42, 2.39], [vx1 + 0.02, vy1 - 0.42, 2.39], 'liso', 0x1a1a1c);
  // painted palm tree
  const pcx = 10.45, pcy = 6.65, pz = 2.445, PG = 0x858b8e;
  [[-0.5, 0.02], [-0.42, -0.24], [-0.3, 0.2], [0.05, 0.27], [0.36, 0.18], [0.5, 0], [0.4, -0.25]].forEach(d => {
    cuad([pcx, pcy - 0.03, pz], [pcx + d[0] * 0.5, pcy + d[1] * 0.5 + 0.02, pz],
      [pcx + d[0], pcy + d[1], pz], [pcx + d[0] * 0.5, pcy + d[1] * 0.5 + 0.12, pz], 'liso', PG);
  });
  cuad([pcx - 0.03, pcy, pz], [pcx + 0.03, pcy, pz], [pcx + 0.12, 6.15, pz], [pcx + 0.05, 6.15, pz], 'liso', PG);

  // ---------- BROWN UPPER SECTION ----------
  const MAD = 0x8f7b5c, MAD2 = 0x716047;
  caja(11.8, 13.2, 4.7, 6.1, 2.42, 2.5, 'liso', MAD2);
  [[11.85, 12.48], [12.52, 13.15]].forEach(h => {
    caja(h[0], h[1], 4.75, 6.05, 2.38, 2.42, 'liso', MAD);
    for (let j = 0; j < 2; j++) {
      const y0 = 4.85 + j * 0.62;
      pano('frente', h[0] + 0.09, h[1] - 0.09, y0, y0 + 0.5, 2.37, 'liso', MAD2);
      for (let k = 0; k < 6; k++) {
        pano('frente', h[0] + 0.1, h[1] - 0.1, y0 + 0.03 + k * 0.08, y0 + 0.07 + k * 0.08, 2.36, 'liso', 0x9d8968);
      }
    }
  });
  // gooseneck lamp
  caja(12.47, 12.53, 6.5, 6.56, 2.0, 2.5, 'metal', NEGRO);
  caja(12.42, 12.58, 6.38, 6.56, 1.92, 2.08, 'metal', NEGRO);
  caja(12.3, 12.7, 6.28, 6.38, 1.8, 2.2, 'metal', NEGRO);

  // ---------- BACK FACADE (inferred) ----------
  ventana('fondo', 0.8, 2.4, 4.4, 5.8, 15.4, { vidrio: VID, marco: 0x55585a, nx: 2 });
  ventana('fondo', 3.6, 5.2, 4.4, 5.8, 15.4, { vidrio: VID, marco: 0x55585a, nx: 2 });
  ventana('fondo', 7.2, 9.0, 4.4, 5.8, 15.12, { vidrio: VID, marco: 0x55585a, nx: 2 });
  ventana('fondo', 11.0, 12.8, 4.4, 5.8, 15.12, { vidrio: VID, marco: 0x55585a, nx: 2 });
  pano('fondo', 2.6, 3.5, 0, 2.2, 15.42, 'metal', 0x5a5d5f);
  pano('fondo', 9.6, 10.5, 0, 2.2, 15.14, 'metal', 0x5a5d5f);
}
