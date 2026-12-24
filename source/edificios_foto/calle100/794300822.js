export const medidas = { ancho: 17.6, fondo: 16.2, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4df, NARANJA = 0xd9592b, AMBAR = 0xd88a22, AZUL = 0x1f3f78;
  const GRIS = 0x8f8f8b, NEGRO = 0x24262a, VID = 0x33424c;
  const X0 = 0.1, X1 = 17.5, Z0 = 0.1, Z1 = 16.1;
  const YB = 4.75, YT = 5.95, YN = 5.07, YO = 5.88;

  // ---------- Canopy: slab, soffit, perimeter fascia, sunken roof ----------
  caja(X0 + 0.1, X1 - 0.1, YB + 0.01, 5.35, Z0 + 0.1, Z1 - 0.1, 'metal', 0xb9b9b5);
  cuad([X0, YB, Z0], [X1, YB, Z0], [X1, YB, Z1], [X0, YB, Z1], 'liso', 0xd6d5d0);
  caja(X0, X1, YB, YT, Z0, Z0 + 0.18, 'liso', BLANCO);
  caja(X0, X1, YB, YT, Z1 - 0.18, Z1, 'liso', BLANCO);
  caja(X0, X0 + 0.18, YB, YT, Z0 + 0.18, Z1 - 0.18, 'liso', BLANCO);
  caja(X1 - 0.18, X1, YB, YT, Z0 + 0.18, Z1 - 0.18, 'liso', BLANCO);
  techo(X0 + 0.18, X1 - 0.18, Z0 + 0.18, Z1 - 0.18, 5.37, 'metal', 0xa3a5a4);
  for (let i = 1; i < 12; i++) {
    const x = X0 + i * (X1 - X0) / 12;
    caja(x - 0.03, x + 0.03, 5.35, 5.43, Z0 + 0.18, Z1 - 0.18, 'metal', 0x969896);
  }

  // Orange bands
  const pf = 0.07, pl = 0.07;
  pano('fondo', X0, X1, YN, YO, Z1 + 0.03, 'liso', NARANJA);
  pano('der', Z0, Z1, YN, YO, X1 + 0.03, 'liso', NARANJA);
  // Front: orange starts after the white swoosh
  const n = 8;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const y0 = YN + (YO - YN) * t0, y1 = YN + (YO - YN) * t1;
    const a0 = 1.75 + 1.15 * t0 * t0, a1 = 1.75 + 1.15 * t1 * t1;
    cuad([a0, y0, pf], [3.0, y0, pf], [3.0, y1, pf], [a1, y1, pf], 'liso', NARANJA);
  }
  pano('frente', 3.0, X1, YN, YO, pf, 'liso', NARANJA);
  // Left side: the orange tapers upwards near the front corner
  pano('izq', 5.0, Z1, YN, YO, pl, 'liso', NARANJA);
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const z0 = 5.0 - 3.9 * t0, z1 = 5.0 - 3.9 * t1;
    const y0 = YN + (YO - YN) * t0 * t0, y1 = YN + (YO - YN) * t1 * t1;
    cuad([pl, y0, z0], [pl, y1, z1], [pl, YO, z1], [pl, YO, z0], 'liso', NARANJA);
  }
  // Flame logo on the white corner
  cuad([0.75, 5.22, 0.06], [1.2, 5.12, 0.06], [1.45, 5.5, 0.06], [1.0, 5.48, 0.06], 'liso', 0xe07a2c);
  cuad([1.0, 5.48, 0.06], [1.45, 5.5, 0.06], [2.15, 5.84, 0.06], [1.55, 5.76, 0.06], 'liso', NARANJA);
  cuad([0.45, 5.42, 0.06], [0.75, 5.22, 0.06], [1.0, 5.48, 0.06], [0.85, 5.62, 0.06], 'liso', 0xc9452a);
  aviso('frente', 3.3, 7.4, 5.12, 5.84, 0.04, 'PRIMAX', {fondo: NARANJA, tinta: 0xffffff});

  // Soffit lights
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) {
    const x = 1.9 + i * 3.45, z = 2 + j * 4.05;
    caja(x - 0.3, x + 0.3, 4.69, 4.77, z - 0.3, z + 0.3, 'liso', 0xf6f4e8);
    cuad([x - 0.3, 4.69, z - 0.3], [x + 0.3, 4.69, z - 0.3], [x + 0.3, 4.69, z + 0.3], [x - 0.3, 4.69, z + 0.3], 'liso', 0xfffdf0);
  }

  // Hanging pennants
  const col = [0xb52a30, 0xe8e6e0, 0x22252b, 0x2f6b46, 0xb52a30, 0x27457f, 0xd9a530];
  for (let i = 0; i < 28; i++) {
    const x = 1.1 + i * 0.57, h = 0.42 + 0.08 * (i % 3);
    [1.3, 8.1].forEach((z, k) => {
      cuad([x, YB, z], [x + 0.36, YB, z], [x + 0.34, YB - h, z + 0.05], [x + 0.03, YB - h, z + 0.05], 'liso', col[(i + k * 3) % 7]);
    });
  }
  for (let i = 0; i < 24; i++) {
    const z = 1.6 + i * 0.57, h = 0.42 + 0.08 * (i % 3);
    [1.3, 16.3].forEach((x, k) => {
      cuad([x, YB, z], [x, YB, z + 0.36], [x + 0.05, YB - h, z + 0.34], [x + 0.05, YB - h, z + 0.03], 'liso', col[(i + k * 2) % 7]);
    });
  }

  // ---------- Two pump islands with columns ----------
  [4.0, 13.6].forEach((cx) => {
    caja(cx - 0.75, cx + 0.75, 0, 0.18, 2.4, 13.4, 'concreto', 0xb5b1a6);
    caja(cx - 0.78, cx + 0.78, 0, 0.14, 2.3, 2.4, 'liso', 0xe0b52c);
    caja(cx - 0.78, cx + 0.78, 0, 0.14, 13.4, 13.5, 'liso', 0xe0b52c);

    [3.4, 11.9].forEach((z) => {
      caja(cx - 0.45, cx + 0.45, 0.18, YB + 0.02, z, z + 0.6, 'liso', AMBAR);
      caja(cx - 0.5, cx + 0.5, 0.18, 0.5, z - 0.05, z + 0.65, 'liso', 0xb96f1c);
      caja(cx - 0.52, cx + 0.52, 4.45, YB + 0.01, z - 0.07, z + 0.67, 'liso', BLANCO);
      // Information plates on the column
      pano('frente', cx - 0.33, cx + 0.33, 2.2, 3.0, z - 0.02, 'liso', AZUL);
      pano('frente', cx - 0.25, cx + 0.25, 2.45, 2.85, z - 0.03, 'liso', 0xe9e7df);
      pano('fondo', cx - 0.33, cx + 0.33, 2.2, 3.0, z + 0.62, 'liso', AZUL);
      // Extinguisher
      caja(cx - 0.1, cx + 0.1, 0.8, 1.35, z - 0.15, z, 'liso', 0xb8232a);
    });
    // Octagonal emblem on the front column
    const r = 0.42, k = r * 0.414, zc = 3.35, yc = 3.7;
    caja(cx - 0.2, cx + 0.2, yc - 0.2, yc + 0.2, zc, 3.41, 'metal', GRIS);
    cuad([cx - k, yc - r, zc], [cx + k, yc - r, zc], [cx + k, yc + r, zc], [cx - k, yc + r, zc], 'liso', 0x24583f);
    cuad([cx - r, yc - k, zc], [cx - k, yc - r, zc], [cx - k, yc + r, zc], [cx - r, yc + k, zc], 'liso', 0x24583f);
    cuad([cx + k, yc - r, zc], [cx + r, yc - k, zc], [cx + r, yc + k, zc], [cx + k, yc + r, zc], 'liso', 0x24583f);
    pano('frente', cx - 0.23, cx + 0.23, yc - 0.13, yc + 0.13, zc - 0.02, 'liso', 0xe5e3d8);

    // Blue and orange header between the columns
    caja(cx - 0.18, cx + 0.18, 3.3, 4.1, 4.0, 11.9, 'liso', AZUL);
    [['izq', cx - 0.2], ['der', cx + 0.2]].forEach(([c, p]) => {
      const x = p;
      for (let i = 0; i < 3; i++) {
        const z = 4.3 + i * 2.6;
        cuad([x, 3.3, z], [x, 3.3, z + 0.9], [x, 4.1, z + 1.7], [x, 4.1, z + 0.8], 'liso', 0xe0782a);
      }
      pano(c, 4.0, 11.9, 3.3, 3.38, p, 'liso', BLANCO);
    });

    // Dispensers
    [5.4, 9.1].forEach((z) => {
      caja(cx - 0.4, cx + 0.4, 0.18, 1.25, z, z + 1.3, 'liso', 0xe2dfd8);
      caja(cx - 0.36, cx + 0.36, 1.25, 2.15, z + 0.05, z + 1.25, 'liso', NEGRO);
      caja(cx - 0.42, cx + 0.42, 2.15, 2.5, z - 0.03, z + 1.33, 'liso', NARANJA);
      caja(cx - 0.08, cx + 0.08, 2.5, 3.32, z + 0.55, z + 0.75, 'metal', GRIS);
      pano('frente', cx - 0.32, cx + 0.32, 0.35, 1.1, z - 0.02, 'liso', AZUL);
      [['izq', cx - 0.36], ['der', cx + 0.36]].forEach(([c, p]) => {
        ventana(c, z + 0.3, z + 1.0, 1.5, 2.0, p, {vidrio: 0x55707a, marco: 0xc9c9c5, grosor: 0.05, saliente: 0.03});
      });
      [['izq', cx - 0.42], ['der', cx + 0.42]].forEach(([c, p]) => {
        pano(c, z + 0.12, z + 1.18, 0.35, 0.8, p, 'liso', NARANJA);
      });
      // Nozzles and hoses
      [-1, 1].forEach((s) => {
        for (let q = 0; q < 3; q++) {
          const zz = z + 0.2 + q * 0.4;
          const xa = cx + s * 0.4, xb = cx + s * 0.52;
          caja(Math.min(xa, xb), Math.max(xa, xb), 0.85, 1.25, zz, zz + 0.12, 'liso', [0x2f7a45, 0xb8292c, 0x22252a][q]);
          caja(Math.min(xa, xb), Math.max(xa, xb), 0.4, 0.85, zz + 0.03, zz + 0.08, 'liso', NEGRO);
        }
      });
    });

    // Guard bars at both island ends
    [2.55, 13.1].forEach((z) => {
      caja(cx - 0.6, cx - 0.48, 0.18, 1.05, z, z + 0.12, 'metal', 0xe0b52c);
      caja(cx + 0.48, cx + 0.6, 0.18, 1.05, z, z + 0.12, 'metal', 0xe0b52c);
      caja(cx - 0.6, cx + 0.6, 0.95, 1.07, z, z + 0.12, 'metal', 0xe0b52c);
    });
  });

  // ---------- Glazed attendant booth at the back, under the canopy ----------
  const kx0 = 6.2, kx1 = 11.4, kz0 = 12.6, kz1 = 15.7;
  caja(kx0 - 0.1, kx1 + 0.1, 0, 0.15, kz0 - 0.1, kz1 + 0.1, 'concreto', 0xaaa69c);
  caja(kx0, kx1, 0.15, 2.9, kz0, kz1, 'liso', BLANCO);
  caja(kx0 - 0.12, kx1 + 0.12, 2.75, 3.25, kz0 - 0.12, kz1 + 0.12, 'liso', NARANJA);
  techo(kx0 - 0.12, kx1 + 0.12, kz0 - 0.12, kz1 + 0.12, 3.26, 'metal', 0xb4b5b2);
  // Steel posts tying the booth roof to the canopy slab
  [kx0 + 0.15, kx1 - 0.35].forEach((x) => {
    [kz0 + 0.15, kz1 - 0.35].forEach((z) => {
      caja(x, x + 0.2, 3.0, YB + 0.03, z, z + 0.2, 'metal', BLANCO);
    });
  });
  pano('frente', kx0 - 0.12, kx1 + 0.12, 2.75, 2.85, kz0 - 0.14, 'liso', BLANCO);
  ventana('frente', kx0 + 0.2, 9.7, 0.75, 2.6, kz0, {vidrio: VID, marco: 0xd2d2ce, nx: 3});
  ventana('frente', 9.95, kx1 - 0.2, 0.2, 2.6, kz0, {vidrio: VID, marco: 0xd2d2ce, nx: 2});
  pano('frente', kx0 + 0.2, 9.7, 0.2, 0.68, kz0 - 0.02, 'liso', AZUL);
  ventana('izq', kz0 + 0.3, kz1 - 0.5, 0.9, 2.5, kx0, {vidrio: VID, marco: 0xd2d2ce, nx: 2});
  ventana('der', kz0 + 0.3, kz1 - 0.5, 0.9, 2.5, kx1, {vidrio: VID, marco: 0xd2d2ce, nx: 2});
  pano('fondo', 7.0, 7.95, 0.16, 2.25, kz1 + 0.02, 'metal', 0x858985);
  ventana('fondo', 9.2, 10.8, 1.6, 2.4, kz1, {vidrio: VID, marco: 0xd2d2ce, nx: 2});
}
