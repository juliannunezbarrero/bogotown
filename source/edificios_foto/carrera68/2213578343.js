export const medidas = { ancho: 22.3, fondo: 14.8, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 22.3;
  const BLANCO = 0xe4e5e6, BLANCO2 = 0xd3d5d6, SOFITO = 0xa9abac;
  const ALU = 0x9b9fa1, OSCURO = 0x3f4241, ROJO = 0xc4473f, CUB = 0x8d8e8c;
  const GX0 = 0.8, GX1 = 21.5, GZ = 1.5;      // glazed box
  const FZ = 0.6;                             // fascia front plane
  const BZ = 10.5, BACK = 14.65;              // rear block
  const Y0 = 0.15, Y1 = 2.75, Y2 = 3.4, Y3 = 5.85, YT = 7.7;

  // ---------- Massing ----------
  caja(0.3, W - 0.3, 0, Y0, 0.7, BZ, 'ladrillo', 0x8a5a4a);
  caja(GX0, GX1, 0, Y3 + 0.1, GZ, BZ + 0.1, 'liso', OSCURO);
  // white blank side wall on the left, behind the glazed corner
  caja(0.1, 1.2, 0, Y3 + 0.05, 5.6, BZ + 0.1, 'liso', BLANCO);
  // rear block
  caja(0.1, W - 0.1, 0, YT - 0.02, BZ, BACK, 'liso', BLANCO);
  // raised roof volume, set back from the street
  caja(5.2, W - 0.15, YT - 0.1, 8.5, 9.6, BACK - 0.05, 'liso', BLANCO2);
  caja(5.12, W - 0.07, 8.5, 8.6, 9.52, BACK, 'liso', BLANCO);

  // ---------- Overhanging white fascia, parapet and roof ----------
  caja(0.05, W - 0.05, Y3, YT, FZ, FZ + 0.25, 'liso', BLANCO);
  caja(0.05, 0.3, Y3, YT, FZ + 0.25, BZ + 0.05, 'liso', BLANCO);
  caja(W - 0.3, W - 0.05, Y3, YT, FZ + 0.25, BZ + 0.05, 'liso', BLANCO);
  caja(0.3, W - 0.3, Y3, 7.3, FZ + 0.25, BZ, 'concreto', CUB);
  cuad([0.05, Y3 - 0.01, FZ], [W - 0.05, Y3 - 0.01, FZ], [W - 0.05, Y3 - 0.01, BZ], [0.05, Y3 - 0.01, BZ], 'liso', SOFITO);
  // metal coping
  caja(0.03, W - 0.03, YT, YT + 0.04, FZ - 0.02, FZ + 0.27, 'metal', 0xc3c6c8);
  caja(0.03, 0.32, YT, YT + 0.04, FZ + 0.27, BZ, 'metal', 0xc3c6c8);
  caja(W - 0.32, W - 0.03, YT, YT + 0.04, FZ + 0.27, BZ, 'metal', 0xc3c6c8);

  // ---------- Main facade: 14 bay curtain wall ----------
  const N = 14, B = (GX1 - GX0) / N;
  const alto = [0x85888a, 0x888b8b, 0x77776f, 0x74746c, 0x6c706f, 0x70736f, 0x666a69,
                0x62615b, 0x696861, 0x6b685f, 0x72716a, 0x6d6c66, 0x777872, 0x7b7d78];
  const bajo = [0x938b75, 0x918973, 0x8c989f, 0x5a4034, 0x4b5152, 0x525859, 0x596061,
                0x4c5253, 0x626766, 0x8b7d65, 0x66523f, 0x77705f, 0x695848, 0x5c4d42];
  for (let i = 0; i < N; i++) {
    const a = GX0 + i * B, b = a + B;
    ventana('frente', a + 0.04, b - 0.04, Y2, Y3 - 0.05, GZ, { vidrio: alto[i], marco: ALU, grosor: 0.05, saliente: 0.05 });
    // spandrel with horizontal slats
    pano('frente', a, b, Y1, Y2, GZ - 0.02, 'liso', i < 4 ? 0xd2d4d4 : 0xb6b9ba);
    // doors under the canopy
    if (i === 5 || i === 6) {
      ventana('frente', a + 0.04, b - 0.04, Y0, Y1, GZ, { vidrio: bajo[i], marco: 0xc0c4c5, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1 });
      caja(a + B / 2 - 0.12, a + B / 2 - 0.08, 1.0, 1.5, GZ - 0.12, GZ, 'metal', 0xd5d8d9);
      caja(a + B / 2 + 0.08, a + B / 2 + 0.12, 1.0, 1.5, GZ - 0.12, GZ, 'metal', 0xd5d8d9);
    } else {
      ventana('frente', a + 0.04, b - 0.04, Y0 + 0.12, Y1, GZ, { vidrio: bajo[i], marco: ALU, grosor: 0.05, saliente: 0.05 });
    }
  }
  for (let k = 1; k < 4; k++) {
    const y = Y1 + k * (Y2 - Y1) / 4;
    caja(GX0, GX1, y - 0.012, y + 0.012, GZ - 0.045, GZ, 'metal', 0x989c9e);
  }
  caja(GX0, GX1, Y1 - 0.04, Y1 + 0.04, GZ - 0.09, GZ, 'metal', ALU);
  caja(GX0, GX1, Y2 - 0.04, Y2 + 0.04, GZ - 0.09, GZ, 'metal', 0xb9bdbf);
  for (let i = 0; i <= N; i++) {
    const x = GX0 + i * B;
    caja(x - 0.04, x + 0.04, Y0, Y3, GZ - 0.14, GZ + 0.02, 'metal', 0xa6aaac);
  }
  // roller shutter housing, third bay
  caja(GX0 + 2 * B + 0.05, GX0 + 3 * B - 0.05, Y1 - 0.24, Y1 - 0.04, GZ - 0.18, GZ, 'metal', 0x65696a);

  // ---------- Side glazing ----------
  const lado = (cara, p, z0, z1, n, s) => {
    const d = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * d, b = a + d;
      ventana(cara, a + 0.04, b - 0.04, Y2, Y3 - 0.05, p, { vidrio: i % 2 ? 0x5d6261 : 0x686d6c, marco: ALU, grosor: 0.05, saliente: 0.05 });
      ventana(cara, a + 0.04, b - 0.04, Y0 + 0.12, Y1, p, { vidrio: i % 2 ? 0x555a59 : 0x68665c, marco: ALU, grosor: 0.05, saliente: 0.05 });
      pano(cara, a, b, Y1, Y2, p + s * 0.02, 'liso', s < 0 ? 0x777c7d : 0xb6b9ba);
    }
    for (let i = 0; i <= n; i++) {
      const z = z0 + i * d;
      caja(Math.min(p, p + s * 0.14), Math.max(p, p + s * 0.14), Y0, Y3, z - 0.04, z + 0.04, 'metal', 0xa6aaac);
    }
    for (const y of [Y1, Y2]) {
      caja(Math.min(p, p + s * 0.09), Math.max(p, p + s * 0.09), y - 0.04, y + 0.04, z0, z1, 'metal', ALU);
    }
  };
  lado('izq', GX0, GZ, 5.55, 3, -1);
  lado('der', GX1, GZ, 10.4, 6, 1);

  // ---------- Red cross on the left side wall ----------
  caja(0.04, 0.12, 2.1, 4.7, 7.75, 8.45, 'liso', ROJO);
  caja(0.04, 0.12, 3.05, 3.75, 6.9, 7.75, 'liso', ROJO);
  caja(0.04, 0.12, 3.05, 3.75, 8.45, 9.3, 'liso', ROJO);

  // ---------- Entrance canopy with the S.A.M.U. sign ----------
  const CX0 = 5.5, CX1 = 12.0, CZ = -1.42, CY0 = 2.72, CY1 = 3.5;
  caja(CX0, CX1, CY0, CY1, CZ, GZ + 0.05, 'liso', BLANCO);
  cuad([CX0, CY0 - 0.01, CZ], [CX1, CY0 - 0.01, CZ], [CX1, CY0 - 0.01, GZ], [CX0, CY0 - 0.01, GZ], 'liso', 0xb9bbbc);
  techo(CX0 + 0.12, CX1 - 0.12, CZ + 0.12, GZ - 0.15, CY1 + 0.01, 'concreto', 0xa2a3a1);
  for (const x of [CX0 + 0.35, CX0 + 0.75, CX1 - 0.75, CX1 - 0.35]) {
    caja(x - 0.05, x + 0.05, 0, CY0 + 0.02, CZ + 0.25, CZ + 0.35, 'metal', 0xd9dcdd);
  }
  caja(7.9, 11.95, CY0 + 0.05, CY1 - 0.04, CZ - 0.03, CZ, 'metal', 0x9da1a3);
  pano('frente', 7.94, 9.0, CY0 + 0.08, CY1 - 0.07, CZ - 0.04, 'liso', 0xdfe1e1);
  aviso('frente', 9.0, 11.91, CY0 + 0.08, CY1 - 0.07, CZ - 0.04, 'S.A.M.U.', { fondo: 0xdfe1e1, tinta: 0x35383b });
  pano('frente', 8.41, 8.53, 3.07, 3.37, CZ - 0.05, 'liso', 0xd0302c);
  pano('frente', 8.32, 8.62, 3.16, 3.28, CZ - 0.055, 'liso', 0xd0302c);
  pano('frente', 8.12, 8.82, 2.92, 2.96, CZ - 0.05, 'liso', 0x7b7f82);
  pano('frente', 8.98, 9.0, CY0 + 0.14, CY1 - 0.13, CZ - 0.05, 'liso', 0x8b8f91);

  // ---------- Floodlights on the fascia ----------
  for (const x of [0.9, 4.6, 9.2, 13.2, 16.8, 20.2]) {
    caja(x - 0.03, x + 0.03, 7.2, 7.28, FZ - 0.2, FZ, 'metal', 0x55595b);
    caja(x - 0.16, x + 0.16, 7.12, 7.34, FZ - 0.32, FZ - 0.18, 'metal', 0x6d7173);
    pano('frente', x - 0.12, x + 0.12, 7.15, 7.31, FZ - 0.33, 'vidrio', 0xc9ced0);
  }
  // corner camera bracket
  caja(21.3, 22.1, YT + 0.04, YT + 0.1, FZ + 0.05, FZ + 0.11, 'metal', 0x4c5052);
  caja(21.35, 21.55, YT + 0.1, YT + 0.22, FZ, FZ + 0.2, 'metal', 0x7c8082);
  caja(21.85, 22.05, YT + 0.1, YT + 0.22, FZ, FZ + 0.2, 'metal', 0x7c8082);

  // ---------- Right side of the rear block ----------
  ventana('der', 11.6, 13.4, 1.0, 2.4, W - 0.1, { vidrio: 0x59605f, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 2 });

  // ---------- Back facade (inferred) ----------
  rejilla(1.2, W - 1.2, 3.9, 5.4, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, BACK, { vidrio: 0x626968, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 2 });
  }, { margenX: 0.4, margenY: 0.05 });
  rejilla(1.2, W - 1.2, 1.0, 2.4, 7, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      pano('fondo', a0 + 0.3, a1 - 0.3, 0, 2.35, BACK + 0.03, 'metal', 0x82888a);
    } else {
      ventana('fondo', a0, a1, y0, y1, BACK, { vidrio: 0x5b6261, marco: ALU, grosor: 0.06, saliente: 0.05, nx: 2 });
    }
  }, { margenX: 0.4, margenY: 0.05 });

  // ---------- Roof equipment ----------
  caja(3.0, 4.4, 7.28, 7.95, 6.2, 7.4, 'metal', 0xa7abac);
  caja(15.5, 16.7, 7.28, 7.9, 6.4, 7.5, 'metal', 0xa7abac);
  techo(0.4, 5.1, BZ + 0.1, BACK - 0.15, YT, 'concreto', CUB);
  techo(5.4, W - 0.35, 9.8, BACK - 0.25, 8.6, 'concreto', CUB);
}
