export const medidas = { ancho: 6.0, fondo: 12.1, alto: 5.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.0, D = 12.1, ALTO = 5.45;
  const ROJO = 0xd3222a, NEGRO = 0x25252a, BLANCO = 0xf0f0ee, GRIS = 0x92958f;
  const SOFITO = 0xd4d7d6, KERB = 0xaaa79e, OSCURO = 0x2f3236, VID = 0x2b3a44;
  const Y0 = 4.5, YM = 4.93;

  // ---------- Canopy: deck, red lower band, black upper band ----------
  caja(0.12, W - 0.12, Y0 + 0.04, 5.15, 0.12, D - 0.12, 'metal', SOFITO);
  const anillo = (m, g, y0, y1, col) => {
    caja(m, W - m, y0, y1, m, m + g, 'liso', col);
    caja(m, W - m, y0, y1, D - m - g, D - m, 'liso', col);
    caja(m, m + g, y0, y1, m + g, D - m - g, 'liso', col);
    caja(W - m - g, W - m, y0, y1, m + g, D - m - g, 'liso', col);
  };
  anillo(0.02, 0.16, Y0, YM, ROJO);
  anillo(0.07, 0.13, YM, ALTO, NEGRO);

  // Fascia panel joints
  for (let i = 1; i < 4; i++) {
    const x = i * W / 4;
    caja(x - 0.01, x + 0.01, YM, ALTO - 0.02, 0.055, 0.08, 'liso', 0x3a3a40);
    caja(x - 0.01, x + 0.01, YM, ALTO - 0.02, D - 0.08, D - 0.055, 'liso', 0x3a3a40);
  }
  for (let i = 1; i < 8; i++) {
    const z = i * D / 8;
    caja(0.055, 0.08, YM, ALTO - 0.02, z - 0.01, z + 0.01, 'liso', 0x3a3a40);
  }

  // Roof deck: sheet ribs and drain box
  techo(0.2, W - 0.2, 0.2, D - 0.2, 5.16, 'metal', 0x9a9d9e);
  for (let i = 1; i < 16; i++) {
    const z = 0.2 + i * (D - 0.4) / 16;
    caja(0.2, W - 0.2, 5.14, 5.2, z - 0.03, z + 0.03, 'metal', 0x8b8e90);
  }
  caja(2.8, 3.2, 5.14, 5.3, 5.85, 6.25, 'metal', 0x7d8082);

  // Soffit: panel joints and recessed-looking lights
  for (let i = 1; i < 12; i++) {
    const x = 0.18 + i * (W - 0.36) / 12;
    caja(x - 0.012, x + 0.012, Y0 + 0.02, Y0 + 0.06, 0.18, D - 0.18, 'metal', 0xb4b8b8);
  }
  for (const x of [1.2, 4.5]) for (const z of [1.5, 4.5, 7.6, 10.6]) {
    caja(x - 0.25, x + 0.25, Y0, Y0 + 0.06, z - 0.25, z + 0.25, 'liso', 0xfbfbf4);
  }

  // TEXACO lettering on the right side, beside the front corner
  aviso('der', 0.7, 4.7, YM + 0.02, ALTO - 0.03, W - 0.06, 'TEXACO', { fondo: NEGRO, tinta: 0xffffff });

  // ---------- Star emblem at the right end of the front ----------
  const disco = (cx, cy, r, z, col) => {
    const n = 24, q = (k) => {
      const a = k * 2 * Math.PI / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    };
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], q(k), q(k + 1), q(k + 2), 'liso', col);
  };
  const logo = (cx, cy, r, z) => {
    caja(cx - r * 0.6, cx + r * 0.6, cy - r * 0.6, cy + r * 0.6, z + 0.003, 0.1, 'liso', NEGRO);
    disco(cx, cy, r, z, BLANCO);
    disco(cx, cy, r * 0.94, z - 0.008, ROJO);
    const p = (k, rr) => {
      const a = Math.PI / 2 + k * Math.PI / 5;
      return [cx + rr * Math.cos(a), cy + rr * Math.sin(a), z - 0.016];
    };
    for (let k = 0; k < 10; k += 2) {
      cuad([cx, cy, z - 0.016], p(k - 1, r * 0.36), p(k, r * 0.9), p(k + 1, r * 0.36), 'liso', 0xffffff);
    }
    pano('frente', cx - r * 0.25, cx + r * 0.25, cy + r * 0.08, cy + r * 0.22, z - 0.024, 'liso', ROJO);
    pano('frente', cx - r * 0.07, cx + r * 0.07, cy - r * 0.32, cy + r * 0.08, z - 0.024, 'liso', ROJO);
  };
  logo(5.35, 4.99, 0.43, -0.02);

  // ---------- Two pump islands, one per column ----------
  const isla = (zc, num) => {
    const K = 0.15;
    caja(0.5, 5.5, 0, K, zc - 0.6, zc + 0.6, 'concreto', KERB);
    caja(0.48, 0.56, 0, K + 0.01, zc - 0.61, zc + 0.61, 'liso', 0xd9b52e);
    caja(5.44, 5.52, 0, K + 0.01, zc - 0.61, zc + 0.61, 'liso', 0xd9b52e);

    // Column with capital, red base and posters
    caja(2.05, 2.6, 0, Y0 + 0.1, zc - 0.22, zc + 0.22, 'liso', GRIS);
    caja(1.98, 2.67, Y0 - 0.1, Y0 + 0.06, zc - 0.29, zc + 0.29, 'metal', 0xa5a8a4);
    caja(1.95, 2.7, K, 0.72, zc - 0.32, zc + 0.32, 'liso', ROJO);
    caja(1.98, 2.67, 0.72, 1.45, zc - 0.27, zc + 0.27, 'liso', BLANCO);
    for (const c of ['frente', 'fondo']) {
      const s = c === 'frente' ? -1 : 1;
      aviso(c, 2.03, 2.62, 1.12, 1.4, zc + s * 0.28, 'TEXACO', { fondo: BLANCO, tinta: ROJO });
      pano(c, 2.06, 2.34, 0.8, 1.06, zc + s * 0.28, 'liso', 0xd9777a);
      pano(c, 2.4, 2.59, 0.8, 1.06, zc + s * 0.28, 'liso', 0x9aa0a4);
      // Small red plate high on the column
      pano(c, 2.2, 2.45, 2.3, 2.62, zc + s * 0.23, 'liso', ROJO);
    }

    // Dispenser
    const a = 2.85, b = 4.4, h = 0.3;
    caja(a, b, K, 0.88, zc - h, zc + h, 'liso', ROJO);
    caja(a + 0.04, b - 0.04, 0.88, 1.68, zc - h + 0.04, zc + h - 0.04, 'metal', 0xb9bcbd);
    caja(a, a + 0.1, 0.88, 2.42, zc - 0.14, zc + 0.14, 'metal', 0xc6c8c8);
    caja(b - 0.1, b, 0.88, 2.42, zc - 0.14, zc + 0.14, 'metal', 0xc6c8c8);
    caja(a - 0.05, b + 0.05, 1.86, 2.42, zc - 0.2, zc + 0.2, 'liso', ROJO);
    caja(b - 0.47, b + 0.06, 1.85, 2.43, zc - 0.21, zc + 0.21, 'liso', BLANCO);
    for (const c of ['frente', 'fondo']) {
      const s = c === 'frente' ? -1 : 1;
      const p = zc + s * (h - 0.04);
      ventana(c, a + 0.1, a + 0.74, 0.95, 1.62, p, { vidrio: VID, marco: OSCURO, grosor: 0.05, saliente: 0.04, ny: 2 });
      ventana(c, b - 0.74, b - 0.1, 0.95, 1.62, p, { vidrio: VID, marco: OSCURO, grosor: 0.05, saliente: 0.04, ny: 2 });
      aviso(c, a + 0.02, b - 0.52, 1.95, 2.33, zc + s * 0.21, 'TEXACO', { fondo: ROJO, tinta: 0xffffff });
      aviso(c, b - 0.42, b + 0.01, 1.92, 2.36, zc + s * 0.22, num, { fondo: BLANCO, tinta: 0x333333 });
      // Lower door trim
      pano(c, a + 0.08, b - 0.08, 0.76, 0.82, zc + s * (h + 0.01), 'liso', BLANCO);
      pano(c, a + 0.765, a + 0.785, K, 0.74, zc + s * (h + 0.01), 'liso', 0x8f1820);

      // Nozzles and hanging hoses at the right end
      for (let i = 0; i < 3; i++) {
        const z = zc + s * (0.06 + i * 0.08);
        const x = b + 0.1 + i * 0.07;
        caja(b - 0.06, x + 0.03, 1.5, 1.54, z - 0.02, z + 0.02, 'liso', 0x1b1b1d);
        caja(x, x + 0.035, 0.42, 1.54, z - 0.02, z + 0.02, 'liso', 0x1b1b1d);
        caja(b - 0.06, x + 0.03, 0.4, 0.44, z - 0.02, z + 0.02, 'liso', 0x1b1b1d);
        caja(b - 0.05, b + 0.09, 1.08, 1.26, z - 0.025, z + 0.025, 'liso', [0x2a7d3f, 0x222222, ROJO][i]);
      }
    }

    // Lubricants display cabinet at the left end
    caja(1.0, 1.65, K, 1.6, zc - 0.28, zc + 0.28, 'liso', NEGRO);
    for (const c of ['frente', 'fondo']) {
      const s = c === 'frente' ? -1 : 1;
      const p = zc + s * 0.28;
      ventana(c, 1.05, 1.6, 0.62, 1.32, p, { vidrio: 0x34434c, marco: OSCURO, grosor: 0.04, saliente: 0.03, ny: 3 });
      aviso(c, 1.03, 1.62, 1.36, 1.57, p + s * 0.01, 'Havoline', { fondo: 0x1c1c20, tinta: 0xf4d21f });
      pano(c, 1.05, 1.6, 0.4, 0.58, p + s * 0.01, 'liso', ROJO);
      pano(c, 1.05, 1.6, 0.2, 0.38, p + s * 0.01, 'liso', 0x2465b4);
    }

    // Protective bollards, white with red bands
    for (const x of [0.78, 5.15]) for (const dz of [-0.4, 0.4]) {
      const z = zc + dz;
      caja(x - 0.08, x + 0.08, K, 1.15, z - 0.08, z + 0.08, 'liso', BLANCO);
      caja(x - 0.085, x + 0.085, 0.85, 1.0, z - 0.085, z + 0.085, 'liso', ROJO);
    }

    // Fire extinguisher and bin
    caja(1.76, 1.9, K, 0.68, zc - 0.07, zc + 0.07, 'liso', 0xc4161c);
    caja(1.8, 1.86, 0.68, 0.77, zc - 0.03, zc + 0.03, 'liso', 0x1b1b1d);
    caja(4.72, 4.98, K, 0.8, zc - 0.14, zc + 0.14, 'liso', 0x4a4e50);
  };
  isla(3.1, '1');
  isla(9.0, '2');
}
