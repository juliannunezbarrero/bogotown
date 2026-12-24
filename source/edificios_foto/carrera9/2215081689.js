export const medidas = { ancho: 38.7, fondo: 11.8, alto: 35.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 12, h = 2.7, H = N * h, P = H + 0.9;
  const W = 0xa39e93, W2 = 0x969187, SL = 0xb0aba0, RED = 0x7b3b34, FR = 0xd2d1cb;
  const DARK = 0x3a4248, ROOF = 0x7d7a74;
  const glass = [0x56626b, 0xaeb3b1, 0x6d7880, 0x47525a, 0x959c9d, 0x606b72];
  const g = (i, j) => glass[(i * 5 + j * 7 + ((i * j) % 4)) % 6];

  // light flat window: frame, glass and central mullion
  const pan = (cara, a0, a1, y0, y1, p, col) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const m = (a0 + a1) / 2;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', FR);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.04, 'vidrio', col);
    pano(cara, m - 0.03, m + 0.03, y0 + 0.07, y1 - 0.07, p + s * 0.055, 'metal', FR);
  };

  // ---------- massing ----------
  caja(0, 17.2, 0, H, 2.2, 9.6, 'concreto', W);
  caja(17.2, 21.5, 0, H, 2.2, 8.6, 'concreto', W2);
  caja(21.5, 38.6, 0, H, 2.2, 9.6, 'concreto', W);
  caja(1.0, 17.2, 0, H, 9.6, 11.8, 'concreto', W);
  caja(21.5, 37.6, 0, H, 9.6, 11.8, 'concreto', W);
  // front bodies
  caja(1.1, 10.4, 0, H, 0, 2.2, 'concreto', W);
  caja(13.8, 17.5, 0, H, 0, 2.2, 'concreto', W);
  caja(27.5, 30.6, 0, H, 0, 2.2, 'concreto', W);
  caja(35.4, 37.6, 0, H, 0, 2.2, 'concreto', W);
  // back walls of the recesses
  caja(10.4, 13.8, 0, H, 1.4, 2.2, 'concreto', W2);
  caja(17.5, 27.5, 0, H, 1.2, 2.2, 'concreto', W2);
  caja(30.6, 35.4, 0, H, 1.5, 2.2, 'concreto', W2);

  // oblique corners with their roof triangles
  const corner = (xa, za, xb, zb, xc, zc) => {
    cuad([xa, 0, za], [xb, 0, zb], [xb, P, zb], [xa, P, za], 'concreto', W);
    cuad([xa, H, za], [xb, H, zb], [xc, H, zc], [(xa + xc) / 2, H, (za + zc) / 2], 'concreto', ROOF);
  };
  corner(0, 2.2, 1.1, 0, 1.1, 2.2);
  corner(37.6, 0, 38.6, 2.2, 37.6, 2.2);
  corner(0, 9.6, 1.0, 11.8, 1.0, 9.6);
  corner(37.6, 11.8, 38.6, 9.6, 37.6, 9.6);

  // ---------- red accents ----------
  const r0 = 4 * h, r1 = 8 * h;
  caja(1.1, 4.3, r0, r1, -0.08, 0, 'liso', RED);
  caja(30.2, 30.6, r0, r1 + 0.3, -0.18, 0.1, 'liso', RED);
  caja(35.4, 35.75, r0, r1 + 0.3, -0.18, 0.1, 'liso', RED);
  caja(30.6, 35.4, r1, r1 + 0.3, -0.18, 0.2, 'liso', RED);
  caja(30.6, 35.4, r0 - 0.1, r0 + 0.2, -0.18, 0.2, 'liso', RED);

  // ---------- vertical dividers ----------
  caja(32.9, 33.1, 0, H, 0.05, 1.5, 'concreto', W);
  caja(32.88, 33.12, r0, r1, -0.05, 0.05, 'liso', RED);
  caja(11.65, 11.85, 0, H, 0.1, 1.4, 'concreto', W);
  caja(22.4, 22.6, h, H, -0.3, 1.2, 'concreto', W);

  // ---------- main facade, floor by floor ----------
  for (let i = 0; i < N; i++) {
    const y = i * h, a = y + 0.95, b = y + 2.3;
    const red = i >= 4 && i < 8;
    ventana('frente', 1.95, 3.45, a, b, red ? -0.08 : 0, { vidrio: g(i, 0), marco: FR, nx: 2, ny: 1 });
    ventana('frente', 4.9, 6.4, a, b, 0, { vidrio: g(i, 1), marco: FR, nx: 2, ny: 1 });
    ventana('frente', 7.0, 9.9, y + 0.65, b, 0, { vidrio: g(i, 2), marco: FR, nx: 3, ny: 1 });
    ventana('frente', 15.5, 17.0, a, b, 0, { vidrio: g(i, 3), marco: FR, nx: 2, ny: 1 });
    ventana('frente', 28.0, 29.5, a, b, 0, { vidrio: g(i, 4), marco: FR, nx: 2, ny: 1 });
    ventana('frente', 35.95, 37.35, a, b, 0, { vidrio: g(i, 5), marco: FR, nx: 2, ny: 1 });

    // narrow recessed column
    pan('frente', 10.6, 11.5, a, b, 1.4, g(i, 6));
    pan('frente', 12.0, 13.6, y + 0.15, b, 1.4, DARK);
    // recessed double column with the red frame
    pan('frente', 30.9, 32.7, y + 0.15, b, 1.5, g(i, 7));
    pan('frente', 33.3, 35.1, y + 0.15, b, 1.5, DARK);

    if (i > 0) {
      caja(10.4, 13.8, y - 0.12, y + 0.08, 0, 1.4, 'concreto', SL);
      baranda('frente', 11.85, 13.75, y + 0.08, 0.08, { alto: 0.95, color: 0x55585a, cada: 0.5 });
      caja(30.6, 35.4, y - 0.12, y + 0.08, 0, 1.5, 'concreto', SL);
      baranda('frente', 30.65, 32.85, y + 0.08, 0.08, { alto: 0.95, color: 0x55585a, cada: 0.5 });
      baranda('frente', 33.15, 35.35, y + 0.08, 0.08, { alto: 0.95, color: 0x55585a, cada: 0.5 });

      // wide projecting central balconies
      caja(17.5, 27.5, y - 0.17, y + 0.08, -0.95, 1.2, 'concreto', SL);
      baranda('frente', 17.55, 27.45, y + 0.08, -0.88, { alto: 0.95, color: 0x55585a, cada: 0.5 });
      baranda('izq', -0.88, 0, y + 0.08, 17.56, { alto: 0.95, color: 0x55585a, cada: 0.45 });
      baranda('der', -0.88, 0, y + 0.08, 27.44, { alto: 0.95, color: 0x55585a, cada: 0.45 });
      ventana('frente', 17.8, 20.9, y + 0.12, y + 2.35, 1.2, { vidrio: g(i, 1), marco: FR, nx: 3, ny: 1 });
      pan('frente', 21.15, 22.35, y + 0.12, y + 2.35, 1.2, DARK);
      pan('frente', 22.65, 23.85, y + 0.12, y + 2.35, 1.2, DARK);
      ventana('frente', 24.1, 27.2, y + 0.12, y + 2.35, 1.2, { vidrio: g(i, 4), marco: FR, nx: 3, ny: 1 });
    }
  }

  // ground floor entrance (hidden in photos, inferred)
  ventana('frente', 17.8, 20.9, 0.7, 2.3, 1.2, { vidrio: 0x56626b, marco: FR, nx: 3, ny: 1 });
  ventana('frente', 21.3, 23.7, 0.05, 2.35, 1.2, { vidrio: DARK, marco: 0x4a4d4f, nx: 2, ny: 1 });
  ventana('frente', 24.1, 27.2, 0.7, 2.3, 1.2, { vidrio: 0x56626b, marco: FR, nx: 3, ny: 1 });

  // ---------- back and side facades ----------
  const bx = [2.2, 5.6, 9.0, 13.2, 23.6, 27.6, 31.0, 34.6];
  for (let i = 0; i < N; i++) {
    const y = i * h;
    for (let j = 0; j < bx.length; j++) {
      const w = (j === 1 || j === 6) ? 2.4 : 1.6;
      pan('fondo', bx[j], bx[j] + w, y + 0.95, y + 2.3, 11.8, g(i, j + 2));
    }
    pan('fondo', 18.6, 20.1, y + 0.95, y + 2.3, 8.6, g(i, 3));
    for (let k = 0; k < 2; k++) {
      const z = 3.4 + k * 3.4;
      pan('izq', z, z + 1.4, y + 0.95, y + 2.3, 0, g(i, k + 4));
      pan('der', z, z + 1.4, y + 0.95, y + 2.3, 38.6, g(i, k + 1));
    }
  }

  // ---------- roof ----------
  // slabs closing the recesses
  caja(10.4, 13.8, H - 0.2, H, 0, 1.4, 'concreto', SL);
  caja(30.6, 35.4, H - 0.2, H, 0, 1.5, 'concreto', SL);
  caja(17.5, 27.5, H - 0.2, H, -0.95, 1.2, 'concreto', SL);
  // roof surface
  techo(0.2, 38.4, 2.2, 8.6, H + 0.03, 'concreto', ROOF);
  // parapets
  caja(1.1, 17.3, H, P, 0, 0.2, 'concreto', W);
  caja(27.7, 37.6, H, P, 0, 0.2, 'concreto', W);
  caja(0, 0.2, H, P, 2.2, 9.6, 'concreto', W);
  caja(38.4, 38.6, H, P, 2.2, 9.6, 'concreto', W);
  caja(1.0, 17.2, H, P, 11.6, 11.8, 'concreto', W);
  caja(21.5, 37.6, H, P, 11.6, 11.8, 'concreto', W);
  caja(17.0, 17.2, H, P, 8.6, 11.6, 'concreto', W);
  caja(21.5, 21.7, H, P, 8.6, 11.6, 'concreto', W);
  caja(17.2, 21.5, H, P, 8.4, 8.6, 'concreto', W);
  // raised crown above the central balconies
  caja(17.3, 27.7, H, H + 1.35, -0.95, 1.4, 'concreto', W);
  caja(17.25, 27.75, H + 1.35, H + 1.45, -1.0, 1.45, 'concreto', SL);
  // coping on the front parapet
  caja(1.1, 17.25, P, P + 0.08, -0.05, 0.25, 'concreto', SL);
  caja(27.75, 37.6, P, P + 0.08, -0.05, 0.25, 'concreto', SL);
  // rooftop volumes
  caja(5.2, 9.0, H, H + 2.2, 1.6, 5.2, 'concreto', W2);
  caja(5.0, 9.2, H + 2.2, H + 2.4, 1.4, 5.4, 'concreto', SL);
  caja(18.0, 23.0, H, H + 2.4, 4.2, 8.0, 'concreto', W2);
  caja(17.8, 23.2, H + 2.4, H + 2.6, 4.0, 8.2, 'concreto', SL);
  caja(30.8, 34.4, H, H + 1.9, 4.0, 7.6, 'concreto', W2);
  caja(30.6, 34.6, H + 1.9, H + 2.05, 3.8, 7.8, 'concreto', SL);
}
