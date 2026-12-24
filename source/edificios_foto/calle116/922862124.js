export const medidas = { ancho: 10.1, fondo: 26.8, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 26.8;
  const AZUL = 0x1f4f9e, AZUL2 = 0x173c7c, BLANCO = 0xd9dad6, GRIS = 0x9b9890;
  const NEGRO = 0x17191c, AMAR = 0xe3c63a, CREMA = 0xe6e0b4, MARINO = 0x25345c;
  const H = 7.7, HB = 6.4, HO = 3.3, R = 7;

  // ---- Main volumes: open workshop in front, closed body behind ----
  caja(0, W, 0, HB, R, D, 'concreto', GRIS);
  caja(0, W, HO, HB, 0.35, R, 'liso', AZUL2);
  caja(0, W, HO, H, 0, 0.35, 'liso', AZUL);
  caja(0, 0.4, 0, HO, 0, R, 'liso', AZUL);
  caja(W - 0.4, W, 0, HO, 0, R, 'liso', AZUL);
  // parapet coping
  caja(0, W, H, H + 0.06, 0, 0.35, 'metal', 0x2a5cad);
  // parapet returns along the sides
  caja(0, 0.2, HB, 7.3, 0.35, 3, 'liso', AZUL);
  caja(W - 0.2, W, HB, 7.3, 0.35, 3, 'liso', AZUL);

  // ---- Low metal roof with ridge, gable ends and skylights ----
  const zr = 13.6, yr = 7.25, z0 = 0.35;
  cuad([0, HB, z0], [W, HB, z0], [W, yr, zr], [0, yr, zr], 'metal', 0x8d9190);
  cuad([0, yr, zr], [W, yr, zr], [W, HB, D], [0, HB, D], 'metal', 0x878b8a);
  for (const x of [0, W]) {
    cuad([x, HB, z0], [x, yr, zr], [x, HB, D], [x, HB, zr], 'concreto', GRIS);
  }
  const yRoof = z => z < zr ? HB + (yr - HB) * (z - z0) / (zr - z0) : yr - (yr - HB) * (z - zr) / (D - zr);
  for (const [za, zb] of [[4, 11], [16, 23]]) {
    for (const x of [2, 4.6, 7.2]) {
      const a = yRoof(za) + 0.03, b = yRoof(zb) + 0.03;
      cuad([x, a, za], [x + 0.9, a, za], [x + 0.9, b, zb], [x, b, zb], 'liso', 0xc3cac6);
    }
  }
  for (let i = 1; i < 20; i++) {
    const x = i * W / 20;
    cuad([x, HB, z0], [x, yr, zr], [x, yr + 0.05, zr], [x, HB + 0.05, z0], 'metal', 0x747877);
    cuad([x, yr, zr], [x, HB, D], [x, HB + 0.05, D], [x, yr + 0.05, zr], 'metal', 0x747877);
  }
  caja(0, W, yr - 0.05, yr + 0.08, zr - 0.15, zr + 0.15, 'metal', 0x7b7f7e);

  // ---- Open ground floor ----
  techo(0.4, W - 0.4, 0, R, 0.04, 'liso', 0xa9a49b);
  techo(0.4, W - 0.4, 0, 2.2, 0.06, 'ladrillo', 0x9a5f4a);
  cuad([0.4, HO - 0.01, 0], [W - 0.4, HO - 0.01, 0], [W - 0.4, HO - 0.01, R], [0.4, HO - 0.01, R], 'liso', 0x3a3d42);
  // inner side walls: pale paint with yellow stripe
  pano('der', 0.36, R, 0.04, HO, 0.41, 'liso', BLANCO);
  pano('izq', 0.36, R, 0.04, HO, W - 0.41, 'liso', BLANCO);
  pano('der', 0.36, R, 1.0, 1.2, 0.42, 'liso', AMAR);
  pano('izq', 0.36, R, 1.0, 1.2, W - 0.42, 'liso', AMAR);
  // back wall of the workshop
  pano('frente', 0.4, W - 0.4, 0.04, HO, R - 0.02, 'liso', 0xc9cac7);
  pano('frente', 0.9, 3.9, 0.04, 2.7, R - 0.04, 'liso', 0x24272b);
  ventana('frente', 5.2, 7.2, 1.2, 2.6, R - 0.03, { vidrio: 0x33424d, marco: 0x202326, nx: 2 });
  pano('frente', 7.8, 9.2, 0.04, 2.5, R - 0.04, 'liso', AZUL2);
  // rolled shutter box and ceiling beams
  caja(0.4, W - 0.4, 2.95, HO, 0.4, 0.8, 'metal', 0x2b2e33);
  pano('frente', 0.4, W - 0.4, 2.95, 3.0, 0.38, 'metal', 0x6d7278);
  for (const z of [2.4, 4.2, 5.9]) {
    caja(0.4, W - 0.4, 3.08, HO, z, z + 0.15, 'metal', 0x55595e);
    for (const x of [2.2, 5, 7.8]) {
      pano('frente', x - 0.5, x + 0.5, 3.12, 3.2, z - 0.02, 'liso', 0xfff8e0);
    }
  }
  // shutter guides
  caja(0.4, 0.5, 0, 2.95, 0.4, 0.55, 'metal', 0x4a4e54);
  caja(W - 0.5, W - 0.4, 0, 2.95, 0.4, 0.55, 'metal', 0x4a4e54);
  // reception desk
  caja(5.2, 8.2, 0, 1.1, 3.4, 4.1, 'liso', 0xe4e5e3);
  caja(5.1, 8.3, 1.1, 1.17, 3.35, 4.15, 'liso', 0x55595e);
  aviso('frente', 5.5, 7.9, 0.35, 0.88, 3.38, 'AUTOGLASS', { fondo: 0xdfe1e2, tinta: 0x26385f });

  // ---- Four printed glass panels ----
  const py0 = 3.62, py1 = 5.82;
  caja(0.3, W - 0.3, py0 - 0.12, py0, -0.1, 0, 'metal', 0x2d62b5);
  caja(0.3, W - 0.3, py1, py1 + 0.08, -0.1, 0, 'metal', 0x2d62b5);
  const textos = [
    ['REPARACIÓN', 'DE PARABRISAS'],
    ['GARANTÍA', 'DE POR VIDA'],
    ['ASEGURA TU', 'PANORÁMICO'],
    ['EXPERTOS EN', 'POLARIZADOS']
  ];
  const q = (pts, c) => cuad(...pts.map(p => [p[0], p[1], -0.045]), 'liso', c);
  rejilla(0.4, W - 0.4, py0, py1, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: 0x1d2227, marco: AZUL, grosor: 0.06, saliente: 0.07 });
    const X = u => a0 + 0.08 + u * (a1 - a0 - 0.16);
    const Y = v => y0 + 0.08 + v * (y1 - y0 - 0.16);
    const s = (c, ...uv) => q(uv.map(p => [X(p[0]), Y(p[1])]), c);
    if (i === 0) {
      s(0x7c2a24, [0, 0.62], [0.42, 0.42], [0.55, 0.62], [0.1, 0.92]);
      s(0x8f8d88, [0.55, 0.5], [0.92, 0.42], [0.98, 0.7], [0.65, 0.82]);
      s(0xb98468, [0.42, 0.58], [0.62, 0.52], [0.68, 0.68], [0.5, 0.76]);
    } else if (i === 1) {
      s(0x8e2222, [0.05, 0.4], [0.97, 0.4], [0.97, 0.68], [0.2, 0.72]);
      s(0x5d1719, [0.3, 0.72], [0.97, 0.68], [0.82, 0.92], [0.45, 0.92]);
    } else if (i === 2) {
      s(0x59646a, [0.2, 0.5], [0.85, 0.42], [0.95, 0.85], [0.35, 0.95]);
      s(0x9ba6a9, [0.4, 0.6], [0.7, 0.55], [0.76, 0.76], [0.48, 0.83]);
      for (let k = 0; k < 8; k++) {
        const t = k * Math.PI / 4 + 0.2, c = Math.cos(t), n = Math.sin(t);
        cuad([X(0.58 + 0.03 * n), Y(0.69 - 0.03 * c), -0.055],
          [X(0.58 + 0.34 * c), Y(0.69 + 0.25 * n), -0.055],
          [X(0.58 + 0.35 * c), Y(0.70 + 0.25 * n), -0.055],
          [X(0.58 - 0.03 * n), Y(0.69 + 0.03 * c), -0.055], 'liso', 0xc4cccd);
      }
    } else {
      s(0xa87e69, [0.5, 0.5], [0.98, 0.62], [0.98, 0.85], [0.6, 0.68]);
      s(0xb58b74, [0.12, 0.5], [0.52, 0.52], [0.6, 0.66], [0.3, 0.6]);
      s(0x9b715d, [0.25, 0.42], [0.55, 0.5], [0.58, 0.58], [0.3, 0.48]);
    }
    aviso('frente', X(0.06), X(0.72), Y(0.2), Y(0.32), -0.05, textos[i][0], { fondo: 0x1b1e22, tinta: 0xf2f2ee });
    aviso('frente', X(0.06), X(0.86), Y(0.07), Y(0.2), -0.05, textos[i][1], { fondo: 0x1b1e22, tinta: 0xe8cf35 });
  });

  // ---- Main sign, with chamfered silhouette ----
  const placa = (x0, x1, y0, y1, z, c, col) => {
    caja(x0 + c, x1 - c, y0, y1, z, 0, 'liso', col);
    caja(x0, x1, y0 + c, y1 - c, z, 0, 'liso', col);
    cuad([x0, y0 + c, z], [x0 + c, y0, z], [x0 + c, y0 + c, z], [x0 + c / 2, y0 + c, z], 'liso', col);
    cuad([x1, y0 + c, z], [x1 - c, y0, z], [x1 - c, y0 + c, z], [x1 - c / 2, y0 + c, z], 'liso', col);
    cuad([x0, y1 - c, z], [x0 + c, y1, z], [x0 + c, y1 - c, z], [x0 + c / 2, y1 - c, z], 'liso', col);
    cuad([x1, y1 - c, z], [x1 - c, y1, z], [x1 - c, y1 - c, z], [x1 - c / 2, y1 - c, z], 'liso', col);
  };
  placa(3.2, 8.75, 6.1, 7.42, -0.2, 0.16, CREMA);
  placa(3.28, 8.67, 6.18, 7.34, -0.24, 0.14, 0x35507f);
  aviso('frente', 4.0, 8.5, 6.5, 7.25, -0.26, 'AUTOGLASS', { fondo: 0x35507f, tinta: 0xf1f3f5 });
  pano('frente', 3.6, 8.5, 6.26, 6.42, -0.26, 'liso', AMAR);

  // ---- Mascot carrying a windscreen ----
  const PIEL = 0xc99473;
  caja(2.85, 3.4, 6.65, 7.35, -0.46, 0, 'liso', MARINO);
  caja(2.95, 3.32, 7.35, 7.7, -0.48, -0.1, 'liso', PIEL);
  caja(2.9, 3.36, 7.68, 7.88, -0.5, -0.08, 'liso', 0x8b3f32);
  caja(3.3, 3.52, 7.66, 7.72, -0.5, -0.1, 'liso', 0x8b3f32);
  caja(3.38, 3.9, 7.1, 7.27, -0.46, -0.2, 'liso', MARINO);
  caja(3.9, 4.12, 7.1, 7.32, -0.46, -0.2, 'liso', PIEL);
  caja(2.45, 2.87, 6.6, 7.25, -0.38, 0, 'liso', 0xd5d8d4);
  caja(2.6, 2.95, 6.85, 7.0, -0.5, -0.3, 'liso', PIEL);
  caja(2.85, 3.4, 6.58, 6.66, -0.48, 0, 'liso', 0xc99a35);
  const pierna = (a, b, c, d) => {
    cuad([a, 6.6, -0.46], [b, 6.6, -0.46], [d, 6.05, -0.46], [c, 6.05, -0.46], 'liso', MARINO);
    cuad([a, 6.6, -0.46], [a, 6.6, 0], [c, 6.05, 0], [c, 6.05, -0.46], 'liso', MARINO);
    cuad([b, 6.6, -0.46], [b, 6.6, 0], [d, 6.05, 0], [d, 6.05, -0.46], 'liso', MARINO);
    caja(c, d + 0.12, 5.94, 6.06, -0.5, 0, 'liso', NEGRO);
  };
  pierna(2.86, 3.1, 2.6, 2.82);
  pierna(3.14, 3.4, 3.35, 3.58);

  // ---- Floodlights on slanted arms above the parapet ----
  for (const x of [2.3, 7.3]) {
    caja(x - 0.08, x + 0.08, H, H + 0.14, 0.05, 0.25, 'metal', 0x3a3d40);
    cuad([x - 0.025, 7.76, 0.15], [x + 0.025, 7.76, 0.15], [x + 0.025, 8.5, -0.85], [x - 0.025, 8.5, -0.85], 'metal', 0x3a3d40);
    cuad([x, 7.73, 0.15], [x, 7.79, 0.15], [x, 8.53, -0.85], [x, 8.47, -0.85], 'metal', 0x3a3d40);
    caja(x - 0.17, x + 0.17, 8.42, 8.56, -1.05, -0.8, 'metal', 0x2d3033);
  }

  // ---- Inferred rear facade ----
  pano('fondo', 0, W, 0, 0.5, D - 0.001, 'liso', 0x77756f);
  for (const x of [1, 4.1, 7.2]) {
    ventana('fondo', x, x + 1.9, 4.1, 5.4, D - 0.06, { vidrio: 0x3b4a53, marco: 0x5b5f62, nx: 3 });
  }
  pano('fondo', 4.4, 5.6, 0, 2.3, D, 'metal', 0x4d5257);
}
