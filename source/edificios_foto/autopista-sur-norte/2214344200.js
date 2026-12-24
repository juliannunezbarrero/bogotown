export const medidas = { ancho: 8, fondo: 14.6, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.06, X1 = 7.94, Z0 = 0.06, Z1 = 14.54;
  const R = 0.5, B = 4.7, T = 5.9, S = 4.76, D = 5.6;
  const GRIS = 0x92928f, CLARO = 0xb9bab7, COL = 0xa3a4a1, BLANCO = 0xe9e9e2;
  const VERDE = 0x2f7a55, AMAR = 0xe3b93a, SOFITO = 0xcbc6b8, AZUL = 0x2c4678;

  // ---------- Canopy fascia: grey ends, corporate colours on the long sides ----------
  cuad([X0 + R, B, Z0], [X1 - R, B, Z0], [X1 - R, T, Z0], [X0 + R, T, Z0], 'liso', GRIS);
  cuad([X0 + R, B, Z1], [X1 - R, B, Z1], [X1 - R, T, Z1], [X0 + R, T, Z1], 'liso', GRIS);
  cuad([X0, B, Z0 + R], [X0, B, Z1 - R], [X0, T, Z1 - R], [X0, T, Z0 + R], 'liso', AMAR);
  cuad([X1, B, Z0 + R], [X1, B, Z1 - R], [X1, T, Z1 - R], [X1, T, Z0 + R], 'liso', AMAR);

  // Rounded corners, with matching soffit and roof infill
  const esquinas = [
    [X0 + R, Z0 + R, Math.PI],
    [X1 - R, Z0 + R, Math.PI * 1.5],
    [X1 - R, Z1 - R, 0],
    [X0 + R, Z1 - R, Math.PI * 0.5]
  ];
  for (const [cx, cz, a] of esquinas) {
    const pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = a + (Math.PI / 2) * i / 6;
      pts.push([cx + R * Math.cos(t), cz + R * Math.sin(t)]);
    }
    for (let i = 0; i < 6; i++) {
      const p = pts[i], q = pts[i + 1];
      cuad([p[0], B, p[1]], [q[0], B, q[1]], [q[0], T, q[1]], [p[0], T, p[1]], 'liso', CLARO);
    }
    for (let i = 0; i < 6; i += 2) {
      const p = pts[i], q = pts[i + 1], r = pts[i + 2];
      cuad([cx, S, cz], [p[0], S, p[1]], [q[0], S, q[1]], [r[0], S, r[1]], 'metal', SOFITO);
      cuad([cx, D, cz], [p[0], D, p[1]], [q[0], D, q[1]], [r[0], D, r[1]], 'metal', 0x8d8f8e);
    }
  }

  // Soffit and roof deck
  const plano = (y, c) => {
    cuad([X0 + R, y, Z0], [X1 - R, y, Z0], [X1 - R, y, Z1], [X0 + R, y, Z1], 'metal', c);
    cuad([X0, y, Z0 + R], [X0 + R, y, Z0 + R], [X0 + R, y, Z1 - R], [X0, y, Z1 - R], 'metal', c);
    cuad([X1 - R, y, Z0 + R], [X1, y, Z0 + R], [X1, y, Z1 - R], [X1 - R, y, Z1 - R], 'metal', c);
  };
  plano(S, SOFITO);
  plano(D, 0x8d8f8e);

  // Soffit panel joints
  for (let i = 0; i < 26; i++) {
    const z = Z0 + R + 0.2 + i * 0.52;
    cuad([X0 + 0.02, S - 0.015, z], [X1 - 0.02, S - 0.015, z], [X1 - 0.02, S - 0.015, z + 0.05], [X0 + 0.02, S - 0.015, z + 0.05], 'liso', 0x9c978a);
  }
  // Recessed lights
  for (const x of [1.7, 6.3]) for (const z of [1.9, 5.4, 9.2, 12.7]) {
    cuad([x - 0.3, S - 0.03, z - 0.3], [x + 0.3, S - 0.03, z - 0.3], [x + 0.3, S - 0.03, z + 0.3], [x - 0.3, S - 0.03, z + 0.3], 'liso', 0xf4f2e6);
  }
  // Roof ribs
  for (let i = 0; i < 13; i++) {
    const x = 0.75 + i * 0.54;
    caja(x - 0.03, x + 0.03, D - 0.01, D + 0.05, Z0 + 0.1, Z1 - 0.1, 'metal', 0x7f8281);
  }
  // Parapet coping
  caja(X0 + R, X1 - R, T - 0.04, T + 0.03, Z0, Z0 + 0.12, 'metal', 0x858684);
  caja(X0 + R, X1 - R, T - 0.04, T + 0.03, Z1 - 0.12, Z1, 'metal', 0x858684);
  caja(X0, X0 + 0.12, T - 0.04, T + 0.03, Z0 + R, Z1 - R, 'metal', 0xb5a36a);
  caja(X1 - 0.12, X1, T - 0.04, T + 0.03, Z0 + R, Z1 - R, 'metal', 0xb5a36a);

  // Panel joints on the grey ends
  for (let i = 1; i < 6; i++) {
    const x = X0 + R + (X1 - X0 - 2 * R) * i / 6;
    pano('frente', x - 0.01, x + 0.01, B, T - 0.05, Z0 - 0.012, 'liso', 0x7d7d7a);
    pano('fondo', x - 0.01, x + 0.01, B, T - 0.05, Z1 + 0.012, 'liso', 0x7d7d7a);
  }

  // Colour band following a height profile along z
  const banda = (x, perfil, extra, color) => {
    for (let i = 0; i < perfil.length - 1; i++) {
      const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
      cuad([x, B, za], [x, B, zb], [x, Math.min(T - 0.05, yb + extra), zb], [x, Math.min(T - 0.05, ya + extra), za], 'liso', color);
    }
  };
  // Left side: yellow with PETROBRAS by the front, green sweeping to the back
  const izqB = [[5.0, B + 0.01], [5.35, 4.98], [5.7, 5.24], [6.1, 5.42], [6.6, 5.52], [7.4, 5.56], [Z1 - R, 5.56]];
  const izqV = [[5.3, B + 0.01], [5.6, 4.92], [5.95, 5.16], [6.35, 5.33], [6.85, 5.42], [7.5, 5.45], [Z1 - R, 5.45]];
  banda(X0 - 0.015, izqB, 0, BLANCO);
  banda(X0 - 0.03, izqV, 0, VERDE);
  aviso('izq', 0.8, 4.75, 4.93, 5.7, X0 - 0.02, 'PETROBRAS', { fondo: AMAR, tinta: AZUL });

  // Right side: continuous yellow, white and green stripes
  const derV = [[0.72, 5.12], [0.85, 5.28], [1.05, 5.38], [1.4, 5.43], [Z1 - R - 0.15, 5.43]];
  const derB = [[Z0 + R, 5.3], [0.85, 5.44], [1.1, 5.51], [1.4, 5.54], [Z1 - R, 5.54]];
  banda(X1 + 0.015, derB, 0, BLANCO);
  banda(X1 + 0.03, derV, 0, VERDE);

  // ---------- Two pump islands, each with a pair of columns ----------
  const surtidor = (xa, xb, zc) => {
    const za = zc - 0.3, zb = zc + 0.3;
    caja(xa + 0.1, xb - 0.1, 0.15, 1.35, za, zb, 'liso', 0xd9dbd6);
    caja(xa + 0.1, xb - 0.1, 1.35, 2.05, za + 0.04, zb - 0.04, 'liso', 0x55595a);
    caja(xa, xb, 2.05, 2.35, za - 0.04, zb + 0.04, 'metal', 0xaeb0ad);
    caja(xa, xa + 0.14, 0.15, 2.05, za - 0.04, zb + 0.04, 'metal', 0xaeb0ad);
    caja(xb - 0.14, xb, 0.15, 2.05, za - 0.04, zb + 0.04, 'metal', 0xaeb0ad);
    const xm = (xa + xb) / 2;
    for (const [cara, p, s] of [['frente', za, -1], ['fondo', zb, 1]]) {
      ventana(cara, xa + 0.16, xb - 0.16, 1.4, 2.02, p - s * 0.04, { vidrio: 0x39474c, marco: 0x2f3435, grosor: 0.05, saliente: 0.05, nx: 2 });
      pano(cara, xa + 0.16, xb - 0.16, 0.95, 1.3, p + s * 0.012, 'liso', VERDE);
      pano(cara, xa + 0.16, xb - 0.16, 0.89, 0.95, p + s * 0.012, 'liso', AMAR);
      pano(cara, xa + 0.02, xb - 0.02, 2.12, 2.28, p + s * 0.052, 'liso', VERDE);
      // Nozzles and hoses
      for (const x of [xm - 0.24, xm + 0.24]) {
        const h0 = s < 0 ? p - 0.1 : p, h1 = s < 0 ? p : p + 0.1;
        caja(x - 0.05, x + 0.05, 0.98, 1.24, h0, h1, 'liso', 0x202322);
        caja(x + 0.06, x + 0.095, 0.4, 1.2, h0 + 0.03, h1 - 0.03, 'liso', 0x161817);
        caja(x - 0.05, x + 0.095, 0.37, 0.41, h0 + 0.03, h1 - 0.03, 'liso', 0x161817);
      }
    }
  };

  let numero = 1;
  for (const zc of [3.7, 10.9]) {
    // Raised island
    caja(0.8, 7.2, 0, 0.15, zc - 0.6, zc + 0.6, 'concreto', 0xa7a49b);
    pano('frente', 0.8, 7.2, 0.02, 0.13, zc - 0.612, 'liso', AMAR);
    pano('fondo', 0.8, 7.2, 0.02, 0.13, zc + 0.612, 'liso', AMAR);

    // Columns up to the soffit
    for (const xc of [3.05, 4.95]) {
      caja(xc - 0.3, xc + 0.3, 0, S, zc - 0.3, zc + 0.3, 'liso', COL);
      caja(xc - 0.33, xc + 0.33, 0.15, 0.4, zc - 0.33, zc + 0.33, 'liso', 0x6f716f);
      for (const [cara, p] of [['frente', zc - 0.315], ['fondo', zc + 0.315]]) {
        pano(cara, xc - 0.2, xc + 0.2, 1.4, 2.25, p, 'liso', 0xe2b83c);
        pano(cara, xc - 0.15, xc + 0.15, 1.95, 2.17, p + (cara === 'frente' ? -0.01 : 0.01), 'liso', 0xb5412f);
      }
      pano('izq', zc - 0.2, zc + 0.2, 1.4, 2.25, xc - 0.315, 'liso', 0xe2b83c);
      pano('der', zc - 0.2, zc + 0.2, 1.4, 2.25, xc + 0.315, 'liso', 0xe2b83c);
    }

    // Pumps either side of the columns
    surtidor(1.05, 2.4, zc);
    surtidor(5.6, 6.95, zc);

    // Grey arms with green illuminated boxes at the ends
    for (const lado of [0, 1]) {
      const g0 = lado ? 5.24 : 1.85, g1 = lado ? 6.15 : 2.76;
      const v0 = lado ? 6.13 : 1.15, v1 = lado ? 6.85 : 1.87;
      caja(g0, g1, 3.0, 3.6, zc - 0.1, zc + 0.1, 'metal', 0x969995);
      cuad([g0, 3.0, zc - 0.1], [g1, 3.0, zc - 0.1], [g1, 3.0, zc + 0.1], [g0, 3.0, zc + 0.1], 'metal', 0x858884);
      caja(v0, v1, 2.95, 3.65, zc - 0.22, zc + 0.22, 'liso', 0x245f43);
      cuad([v0, 2.95, zc - 0.22], [v1, 2.95, zc - 0.22], [v1, 2.95, zc + 0.22], [v0, 2.95, zc + 0.22], 'liso', 0x1d4c36);
      pano('frente', v0 + 0.04, v1 - 0.04, 2.99, 3.61, zc - 0.235, 'vidrio', 0x2d7552);
      pano('fondo', v0 + 0.04, v1 - 0.04, 2.99, 3.61, zc + 0.235, 'vidrio', 0x2d7552);
      aviso('frente', v0 + 0.18, v1 - 0.18, 3.12, 3.48, zc - 0.25, String(numero), { fondo: 0x2d7552, tinta: 0xffffff });
      aviso('fondo', v0 + 0.18, v1 - 0.18, 3.12, 3.48, zc + 0.25, String(numero), { fondo: 0x2d7552, tinta: 0xffffff });
      numero++;
    }
  }
}
