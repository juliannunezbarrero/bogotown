export const medidas = { ancho: 10, fondo: 14.6, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, B = 14.45, G = 3.0, P = 2.65, BH = 1.2, R = G + 4 * P, T = 14.7;
  const blanco = 0xdedcd7, gris = 0xc4c2bd, bronce = 0x5a4c40, madera = 0x3d251c;
  const ladr = [0xb0705a, 0xa56e5a, 0x9c6e5e, 0x94705f, 0x8f7060];
  const sold = 0x86503f, vid = 0x9fb0b2, reja = 0xe6e7e8;
  const hz = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- Main upper volume ----------
  caja(0, W, G, R, 0.6, B, 'liso', blanco);
  techo(0, W, 0.2, B, R + 0.01, 'concreto', 0x8d8a84);
  hz(0, W, 0, 3.0, G - 0.005, 'liso', 0xe3e1dc); // soffit over the entrance

  // ---------- Brick bands and window strips ----------
  for (let i = 0; i < 4; i++) {
    const y = G + P * i, w0 = y + BH, w1 = y + P;
    caja(0, W, y, w0 - 0.13, 0, 0.6, 'ladrillo', ladr[i]);
    caja(0, W, w0 - 0.13, w0, -0.07, 0.6, 'ladrillo', sold);
    hz(0, W, -0.07, 0, w0 - 0.13, 'ladrillo', sold);
    caja(0, W, y, y + 0.06, -0.02, 0.05, 'metal', bronce);
    hz(0, W, 0, 0.6, w1 - 0.005, 'liso', gris);
    // left strip sits forward of the right bay
    caja(0, 6.7, w0, w1, 0.3, 0.6, 'liso', blanco);
    for (let b = 0; b < 2; b++) {
      const a = 0.16 + b * 3.27, e = a + 3.22;
      const c1 = a + 0.6, c2 = e - 0.6;
      const g = i === 0 ? 0x68747a : (i === 3 ? 0x73838f : 0xb2c2c1);
      const g2 = i === 0 ? 0x929a9b : (i === 3 ? 0x73838f : 0xb8c7c5);
      const o = { vidrio: g2, marco: bronce, grosor: 0.06, saliente: 0.06 };
      ventana('frente', a, c1, w0 + 0.02, w1 - 0.03, 0.3, o);
      ventana('frente', c1, c2, w0 + 0.02, w1 - 0.03, 0.3,
        { vidrio: g, marco: bronce, grosor: 0.06, saliente: 0.06 });
      ventana('frente', c2, e, w0 + 0.02, w1 - 0.03, 0.3, o);
    }
    // right bay, slightly recessed
    const gr = i === 3 ? 0x73838f : 0xb4bfbf;
    const op = { vidrio: gr, marco: bronce, grosor: 0.06, saliente: 0.06 };
    ventana('frente', 6.76, 7.4, w0 + 0.02, w1 - 0.03, 0.6, op);
    ventana('frente', 7.4, 8.65, w0 + 0.02, w1 - 0.03, 0.6, op);
    ventana('frente', 8.65, 9.86, w0 + 0.02, w1 - 0.03, 0.6, op);
    if (i < 2) {
      for (let k = 0; k < 9; k++) {
        const yy = w0 + 0.12 + k * 0.14;
        pano('frente', 7.47, 8.58, yy, yy + 0.085, 0.575, 'liso', 0xdfe1df);
        pano('frente', 8.72, 9.79, yy, yy + 0.085, 0.575, 'liso', 0xdfe1df);
      }
    }
    // end pier on the right
    caja(9.88, W, w0, w1, 0.2, 0.6, 'liso', blanco);
  }

  // ---------- Parapet and roof ----------
  caja(0, W, R, T - 0.12, 0, 0.22, 'ladrillo', ladr[4]);
  caja(0, W, T - 0.12, T, -0.06, 0.26, 'ladrillo', 0x74584c);
  hz(0, W, -0.06, 0, T - 0.12, 'ladrillo', 0x74584c);
  caja(0, W, R, R + 0.06, -0.02, 0.05, 'metal', bronce);
  caja(0, 0.16, R, T - 0.1, 0.22, B, 'liso', blanco);
  caja(W - 0.16, W, R, T - 0.1, 0.22, B, 'liso', blanco);
  caja(0.16, W - 0.16, R, T - 0.1, B - 0.16, B, 'liso', blanco);
  // roof planter with small plants
  caja(0.8, 6.6, R, T - 0.15, 0.26, 0.7, 'concreto', 0x8a7d70);
  for (let k = 0; k < 14; k++) {
    const x = 0.95 + k * 0.4, h = 0.2 + ((k * 7) % 5) * 0.07;
    caja(x, x + 0.2, T - 0.16, T + h, 0.36, 0.56, 'liso', k % 2 ? 0x5d7444 : 0x6f8450);
  }
  // stair bulkhead
  caja(6.4, 9.5, R, 16.15, 5.5, 9.8, 'liso', gris);
  caja(6.3, 9.6, 16.15, 16.3, 5.4, 9.9, 'concreto', 0xaaa7a0);
  ventana('frente', 7.9, 9.1, 14.9, 15.8, 5.5, { vidrio: vid, marco: bronce, nx: 2 });
  caja(2, 3.6, R, 14.6, 10, 11.4, 'concreto', 0x9b9993);

  // ---------- Ground floor, recessed ----------
  caja(0, W, 0, G, 3.0, B, 'liso', blanco);
  caja(0, W, 0, 0.05, -1.45, 3.0, 'concreto', 0xb5aea5); // paved forecourt

  // left room: white wall, barred window, brick sill wall
  caja(0, 2.9, 0, G, 1.6, 3.0, 'liso', blanco);
  caja(0, 0.2, 0, G, 0.2, 1.6, 'liso', blanco);
  cuad([0.2, 0, 0.5], [0.95, 0, 1.6], [0.95, G, 1.6], [0.2, G, 0.5], 'liso', 0xd6d4d0);
  caja(0.95, 2.9, 0, 1.3, 1.5, 1.6, 'ladrillo', 0x8f5140);
  ventana('frente', 1.0, 2.85, 1.35, 2.85, 1.6, { vidrio: 0x73877f, marco: 0x6a766f, nx: 3 });
  for (let k = 0; k < 6; k++) {
    const y = 1.52 + k * 0.22;
    caja(1.0, 2.85, y, y + 0.025, 1.52, 1.6, 'metal', 0x9aa8a0);
  }

  // white fin, niche and flower box
  caja(2.9, 3.2, 0, G, 0.2, 3.0, 'liso', blanco);
  caja(3.2, 4.1, 0, G, 1.2, 3.0, 'liso', 0xd3d1cc);
  caja(3.2, 4.1, 0, 0.95, 0.35, 1.2, 'liso', blanco);
  ventana('frente', 3.55, 4.05, 1.35, 2.85, 1.2, { vidrio: 0x5d6769, marco: bronce });
  caja(3.23, 4.07, 0.95, 1.13, 0.38, 0.65, 'ladrillo', 0xa8644c);
  for (let k = 0; k < 7; k++) {
    const x = 3.27 + k * 0.11;
    caja(x, x + 0.09, 1.12, 1.22 + (k % 3) * 0.04, 0.44, 0.58, 'liso', k % 2 ? 0x7b4a78 : 0x54683f);
  }
  caja(4.1, 4.3, 0, G, 0.25, 3.0, 'liso', blanco);

  // stairs to the entrance
  for (let s = 0; s < 5; s++) {
    caja(4.3, 6.5, 0, 0.17 * (s + 1), 0.5 + s * 0.34, 3.0, 'concreto', s % 2 ? 0xa39a8d : 0xada497);
  }
  // sloped handrail
  cuad([4.37, 0.95, 0.45], [4.37, 1.8, 2.2], [4.37, 1.87, 2.2], [4.37, 1.02, 0.45], 'metal', 0x30231f);
  cuad([4.3, 1.02, 0.45], [4.3, 1.87, 2.2], [4.38, 1.87, 2.2], [4.38, 1.02, 0.45], 'metal', 0x30231f);

  // entrance door with glazed leaves
  caja(4.65, 6.4, 0.85, 2.95, 2.9, 3.0, 'liso', madera);
  ventana('frente', 4.75, 5.2, 0.98, 2.85, 2.9, { vidrio: 0x8d9692, marco: madera, saliente: 0.04 });
  ventana('frente', 5.3, 5.8, 1.55, 2.85, 2.9, { vidrio: 0x8d9692, marco: madera, saliente: 0.04 });
  ventana('frente', 5.88, 6.33, 0.98, 2.85, 2.9, { vidrio: 0x8d9692, marco: madera, saliente: 0.04 });
  caja(5.35, 5.75, 0.98, 1.45, 2.86, 2.9, 'liso', 0x53352a);
  pano('frente', 5.93, 6.15, 2.5, 2.72, 2.84, 'liso', 0xd8b53a);

  // pier with number plate and intercom
  caja(6.5, 7.0, 0, G, 0.4, 3.0, 'liso', blanco);
  caja(6.6, 6.86, 1.82, 2.02, 0.37, 0.4, 'liso', 0x2c2c2c);
  caja(6.65, 6.82, 1.4, 1.7, 0.36, 0.4, 'metal', 0x8e9294);
  pano('frente', 6.63, 6.85, 2.1, 2.22, 0.385, 'liso', 0x3f6b50);

  // garage with diagonal timber slats
  caja(7.0, W, 0, G, 0.8, 3.0, 'liso', blanco);
  caja(9.8, W, 0, G, 0.4, 0.8, 'liso', blanco);
  caja(7.0, 9.8, 2.5, G, 0.4, 0.8, 'liso', blanco);
  hz(7.0, 9.8, 0.4, 0.8, 2.5, 'liso', blanco);
  caja(7.03, 9.77, 0.05, 2.48, 0.72, 0.8, 'liso', 0x24140f);
  for (let d = 0; d < 2; d++) {
    const a = 7.05 + d * 1.36, e = a + 1.33, y0 = 0.1, y1 = 2.44, h = 0.15;
    caja(a, a + 0.08, y0, y1, 0.67, 0.72, 'liso', 0x4b2c21);
    caja(e - 0.08, e, y0, y1, 0.67, 0.72, 'liso', 0x4b2c21);
    caja(a, e, y0, y0 + 0.08, 0.67, 0.72, 'liso', 0x4b2c21);
    caja(a, e, y1 - 0.08, y1, 0.67, 0.72, 'liso', 0x4b2c21);
    for (let c = y0 + 0.2; c < y1 + 1.3; c += 0.22) {
      // slat centre line: y = c - (x - a)
      const xa = Math.max(a, a + c - (y1 - h)), xb = Math.min(e, a + c - y0);
      if (xb - xa < 0.05) continue;
      const ya = c - (xa - a), yb = c - (xb - a);
      cuad([xa, ya, 0.7], [xb, yb, 0.7], [xb, yb + h, 0.7], [xa, ya + h, 0.7], 'liso', 0x50301f);
    }
  }

  // ---------- White front fence ----------
  const fz = -1.35;
  caja(0.02, 9.98, 0.2, 0.26, fz, fz + 0.04, 'metal', reja);
  caja(0.02, 9.98, 1.42, 1.48, fz, fz + 0.04, 'metal', reja);
  for (let k = 0; k <= 49; k++) {
    const x = 0.06 + k * 0.2;
    caja(x, x + 0.045, 0.04, 1.58, fz - 0.02, fz + 0.025, 'metal', reja);
    caja(x + 0.012, x + 0.033, 1.58, 1.68, fz - 0.008, fz + 0.013, 'metal', reja);
  }
  [0.02, 2.6, 6.35, 9.86].forEach((x) => {
    caja(x, x + 0.12, 0.04, 1.85, fz - 0.04, fz + 0.08, 'metal', reja);
    caja(x + 0.035, x + 0.085, 1.85, 2.0, fz - 0.005, fz + 0.045, 'metal', reja);
  });
  // no-parking sign
  caja(6.75, 7.35, 0.75, 1.42, fz - 0.05, fz - 0.015, 'liso', 0xe9e6e6);
  aviso('frente', 6.77, 7.33, 1.12, 1.4, fz - 0.06, 'P', { fondo: 0xe9e6e6, tinta: 0x222222 });
  aviso('frente', 6.77, 7.33, 0.94, 1.12, fz - 0.06, 'PROHIBIDO PARQUEAR', { fondo: 0xe9e6e6, tinta: 0xb03048 });
  aviso('frente', 6.77, 7.33, 0.77, 0.94, fz - 0.06, 'ENTRADA Y SALIDA DE VEHICULOS', { fondo: 0xe9e6e6, tinta: 0x222222 });

  // ---------- Side party walls: slab lines ----------
  for (let i = 0; i < 5; i++) {
    const y = G + P * i;
    pano('izq', 0.6, B, y - 0.12, y + 0.08, 0.0, 'concreto', 0xb5b2ac);
    pano('der', 0.6, B, y - 0.12, y + 0.08, W, 'concreto', 0xb5b2ac);
  }

  // ---------- Rear facade ----------
  for (let i = 0; i < 4; i++) {
    const y = G + P * i;
    caja(0, W, y - 0.1, y + 0.1, B, B + 0.06, 'concreto', 0xaaa79f);
    ventana('fondo', 0.7, 3.5, y + 1.0, y + 2.4, B, { vidrio: vid, marco: bronce, nx: 3 });
    ventana('fondo', 4.4, 5.4, y + 1.4, y + 2.4, B, { vidrio: vid, marco: bronce });
    ventana('fondo', 6.4, 9.3, y + 1.0, y + 2.4, B, { vidrio: vid, marco: bronce, nx: 3 });
  }
  ventana('fondo', 0.7, 3.5, 0.9, 2.5, B, { vidrio: vid, marco: bronce, nx: 3 });
  caja(4.4, 5.4, 0, 2.2, B, B + 0.05, 'metal', 0x5b5148);
  ventana('fondo', 6.4, 9.3, 0.9, 2.5, B, { vidrio: vid, marco: bronce, nx: 3 });
}
