export const medidas = { ancho: 39.9, fondo: 18.2, alto: 38.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc47850, BR2 = 0xcb8059, BRD = 0xa9623f, GRIS = 0x9b9fa6, GRISC = 0xb4b8be;
  const MARCO = 0xd9d9d4, OSC = 0x33383c, TECHO = 0x8b8681, BARRA = 0x8f8a84;
  const GL = [0x4a5863, 0x8d979c, 0x3d4a55, 0xb4b8b5, 0x5d6b75, 0xa2a9aa, 0x46525c];
  const H = 2.65;
  const f = n => 3.5 + (n - 2) * H;
  const vid = k => GL[((k % 7) + 7) % 7];

  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  const parapeto = (x0, x1, z0, z1, y, h, c) => {
    const t = 0.25;
    techo(x0, x1, z0, z1, y + 0.03, 'concreto', TECHO);
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', c);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', c);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', c);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', c);
  };

  // cheap window for hidden faces and balcony doors
  const vsimple = (cara, a0, a1, y0, y1, p, k) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.03, 'metal', MARCO);
    const m = (a0 + a1) / 2;
    pano(cara, a0 + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, p + s * 0.05, 'vidrio', vid(k));
    pano(cara, m + 0.03, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.05, 'vidrio', vid(k + 2));
  };

  // window with a fixed lower light, as in the photos
  const vent = (a0, a1, y0, y1, p, k) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: vid(k), marco: MARCO, nx: 2 });
    pano('frente', a0 + 0.06, a1 - 0.06, y0 + 0.36, y0 + 0.41, p - 0.05, 'metal', MARCO);
  };

  // polygonal / curved balcony: pts runs from wall to wall
  const balcon = (pts, zw, y) => {
    const yb = y - 0.35, yt = y + 0.2, yr = y + 1.05;
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, za] = pts[i], [xb, zb] = pts[i + 1];
      cuad([xa, yb, za], [xb, yb, zb], [xb, yt, zb], [xa, yt, za], 'concreto', GRIS);
      if (Math.abs(xb - xa) > 0.02) {
        cuad([xa, yb, zw], [xb, yb, zw], [xb, yb, zb], [xa, yb, za], 'concreto', GRISC);
        cuad([xa, y, zw], [xb, y, zw], [xb, y, zb], [xa, y, za], 'concreto', GRIS);
      }
      cuad([xa, yr - 0.06, za], [xb, yr - 0.06, zb], [xb, yr, zb], [xa, yr, za], 'metal', BARRA);
      const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
      const n = Math.max(1, Math.round(L / 0.32));
      const ux = dx / L * 0.02, uz = dz / L * 0.02;
      for (let j = 0; j < n; j++) {
        const t = (j + 0.5) / n, x = xa + dx * t, z = za + dz * t;
        cuad([x - ux, yt, z - uz], [x + ux, yt, z + uz], [x + ux, yr - 0.05, z + uz], [x - ux, yr - 0.05, z - uz], 'metal', BARRA);
      }
    }
  };

  // ---------- LEFT RECESSED LINK ----------
  caja(0, 2.5, 0, 30.6, 3, 14, 'ladrillo', BR);
  parapeto(0, 2.5, 3, 14, 30.6, 0.5, BR);
  caja(0, 2.5, 28.6, 30.9, 1.2, 3, 'ladrillo', BR);
  sofito(0, 2.5, 1.2, 3, 28.6, BRD);
  baranda('frente', 0, 2.5, 30.9, 1.3, { alto: 0.9, color: OSC, cada: 0.4 });
  caja(0.45, 0.57, 0, 28.6, 2.88, 3, 'metal', BRD);
  for (let n = 2; n <= 10; n++) vent(0.95, 2.25, f(n) + 0.85, f(n) + 2.2, 3, n * 3);
  ventana('frente', 0.3, 2.3, 0.2, 2.7, 3, { vidrio: 0x55636b, marco: 0xf0f0ec, nx: 3, ny: 2 });
  for (let n = 2; n <= 11; n++) {
    vsimple('izq', 5, 6.8, f(n) + 0.85, f(n) + 2.2, 0, n);
    vsimple('izq', 9.5, 11.3, f(n) + 0.85, f(n) + 2.2, 0, n + 3);
    vsimple('fondo', 0.5, 2, f(n) + 0.85, f(n) + 2.2, 14, n + 1);
  }

  // ---------- MAIN BLOCK ----------
  const TOP = 33.4;
  caja(2.5, 21.2, 0, TOP, 1.6, 18.2, 'ladrillo', BR);
  caja(2.5, 6.5, 3, TOP, 0, 1.6, 'ladrillo', BR);
  caja(17.3, 21.2, 5.9, TOP, 0, 1.6, 'ladrillo', BR);
  caja(6.5, 17.3, 29.9, TOP, 0, 1.6, 'ladrillo', BR);
  sofito(6.5, 17.3, 0, 1.6, 29.9, BRD);
  caja(15.5, 17.3, 6.8, 29.9, 0.8, 1.6, 'ladrillo', BR);
  // bands and loggias of floors 2 and 3
  caja(6.5, 17.3, 5.9, 6.8, 0, 1.6, 'ladrillo', BR2);
  sofito(6.5, 21.2, 0, 1.6, 5.9, BRD);
  caja(6.5, 21.2, 3, 3.9, 0, 1.6, 'ladrillo', BR2);
  sofito(2.5, 21.2, 0, 1.6, 3, BRD);
  for (const [a, b] of [[6.5, 6.8], [10.9, 11.4], [16.6, 17.2], [20.8, 21.2]])
    caja(a, b, 3.9, 5.9, 0, 1.6, 'ladrillo', BR);
  baranda('frente', 6.8, 10.9, 3.9, 0.12, { alto: 0.45, color: BARRA, cada: 0.3 });
  baranda('frente', 11.4, 16.6, 3.9, 0.12, { alto: 0.45, color: BARRA, cada: 0.3 });
  baranda('frente', 17.2, 20.8, 3.9, 0.12, { alto: 0.45, color: BARRA, cada: 0.3 });
  baranda('frente', 6.5, 17.3, 6.8, 0.12, { alto: 0.5, color: BARRA, cada: 0.3 });
  vent(7.1, 8.6, 3.95, 5.7, 1.6, 1);
  vent(9.1, 10.6, 3.95, 5.7, 1.6, 2);
  vent(11.8, 13.8, 3.95, 5.7, 1.6, 3);
  vent(14.6, 16.2, 3.95, 5.7, 1.6, 5);
  vent(17.9, 20.2, 3.95, 5.7, 1.6, 0);

  // glazed ground floor behind piers
  caja(2.5, 21.2, 0, 3, 0.5, 1.6, 'ladrillo', BR);
  const pil = [2.5, 6.4, 11.0, 16.6, 20.8];
  for (const x of pil) caja(x, x + 0.4, 0, 3, 0, 0.5, 'ladrillo', BR);
  for (let i = 0; i < 4; i++)
    ventana('frente', pil[i] + 0.5, pil[i + 1] - 0.1, 0.55, 2.8, 0.5,
      { vidrio: 0x5f6d74, marco: 0xeeeeea, nx: i === 2 ? 6 : 4, ny: 2 });

  // window columns of both piers and the small recessed column
  for (let n = 2; n <= 11; n++) {
    vent(3.4, 5.6, f(n) + 0.8, f(n) + 2.2, 0, n * 2 + 1);
    if (n > 2) {
      vent(18.3, 20.4, f(n) + 0.8, f(n) + 2.2, 0, n * 3 + 1);
      vent(15.75, 17.1, f(n) + 0.8, f(n) + 2.2, 0.8, n * 5);
      vsimple('frente', 7.1, 8.6, f(n) + 0.66, f(n) + 2.25, 1.6, n);
      vsimple('frente', 8.9, 10.5, f(n) + 0.02 + (n === 3 ? 0.64 : 0), f(n) + 2.25, 1.6, n + 2);
      vsimple('frente', 11.8, 14.8, f(n) + 0.02 + (n === 3 ? 0.64 : 0), f(n) + 2.25, 1.6, n + 4);
    }
  }
  baranda('frente', 3.2, 5.8, 3.9, -0.1, { alto: 0.4, color: BARRA, cada: 0.3 });
  caja(3.2, 5.8, 3.8, 3.9, -0.15, 0, 'concreto', GRIS);

  // top-storey glazed galleries
  ventana('frente', 3.4, 5.6, 30.5, 32.8, 0, { vidrio: 0x7d8a90, marco: MARCO, nx: 3, ny: 2 });
  ventana('frente', 6.8, 10.8, 30.5, 32.8, 0, { vidrio: 0x7d8a90, marco: MARCO, nx: 6, ny: 2 });
  ventana('frente', 11.4, 17.0, 30.5, 32.8, 0, { vidrio: 0x7d8a90, marco: MARCO, nx: 8, ny: 2 });
  ventana('frente', 18.3, 20.4, 30.5, 32.8, 0, { vidrio: 0x7d8a90, marco: MARCO, nx: 3, ny: 2 });

  // paired balconies, floors 4 to 11
  caja(10.9, 11.3, 6.8, 29.9, 0, 1.6, 'ladrillo', BR);
  caja(11.0, 11.2, 5.9, 33.7, -1.3, 0, 'metal', 0xb9bbbd);
  for (let n = 4; n <= 11; n++) {
    balcon([[6.55, 1.6], [6.55, -0.1], [7.1, -0.65], [8.0, -1.0], [9.2, -1.2], [11.0, -1.2]], 1.6, f(n));
    balcon([[11.2, -1.2], [13.4, -1.2], [14.6, -0.85], [15.45, -0.05], [15.45, 1.6]], 1.6, f(n));
  }

  // roof
  parapeto(2.5, 21.2, 0, 18.2, TOP, 0.6, BR);
  baranda('frente', 2.7, 21.0, 34.0, 0.15, { alto: 0.8, color: 0x5b4a42, cada: 0.5 });
  for (const x of [7, 14.1, 16.8]) {
    caja(x, x + 0.9, TOP, 36.6, 3, 4.1, 'ladrillo', BR);
    caja(x - 0.08, x + 0.98, 36.6, 36.8, 2.92, 4.18, 'concreto', BRD);
    pano('frente', x + 0.2, x + 0.7, 35.9, 36.35, 2.97, 'liso', OSC);
  }
  caja(8, 15, TOP, 35.8, 9, 14, 'ladrillo', BR);
  techo(8, 15, 9, 14, 35.83, 'concreto', TECHO);

  // rear facade
  for (let n = 1; n <= 12; n++) {
    const y = n === 1 ? 0.2 : f(n);
    for (let i = 0; i < 5; i++)
      vsimple('fondo', 3.5 + i * 3.6, 5.6 + i * 3.6, y + 0.8, y + 2.2, 18.2, n + i * 2);
  }

  // ---------- RIGHT RECESSED STRIP ----------
  caja(21.2, 23.2, 0, TOP, 2, 15, 'ladrillo', BRD);
  parapeto(21.2, 23.2, 2, 15, TOP, 0.5, BR);
  for (let n = 2; n <= 12; n++) vent(21.45, 22.9, f(n) + 0.8, f(n) + 2.2, 2, n * 4 + 2);
  ventana('frente', 21.35, 23.05, 0.05, 2.8, 2, { vidrio: 0x65737a, marco: 0xf2f2ee, nx: 3, ny: 2 });

  // ---------- TALL BRICK TOWER ----------
  caja(23.2, 31, 0, 38.0, -0.4, 13, 'ladrillo', BR2);
  parapeto(23.2, 31, -0.4, 13, 38.0, 0.6, BR2);
  caja(23.2, 24.4, 0, 35, -0.5, -0.4, 'liso', 0xa9afb8);
  pano('frente', 23.78, 23.82, 0, 35, -0.52, 'metal', 0x858b93);
  // continuous stair glazing
  caja(29.6, 30.8, 0.3, 37.2, -0.46, -0.4, 'metal', 0xc3c6c4);
  ventana('frente', 29.65, 30.75, 0.4, 5.7, -0.46, { vidrio: 0x3f4a50, marco: MARCO, ny: 3 });
  for (let n = 3; n <= 14; n++) {
    const y = f(n) - 0.3;
    if (y + 1.7 > 37.2) continue;
    pano('frente', 29.68, 30.72, y, y + 1.6, -0.49, 'vidrio', n % 3 ? 0x3f4b54 : 0x56646d);
    if (y + 2.58 < 37.2) pano('frente', 29.68, 30.72, y + 1.68, y + 2.58, -0.49, 'vidrio', 0xa9b5b4);
  }
  for (let n = 2; n <= 12; n++)
    vsimple('fondo', 26, 28.4, f(n) + 0.8, f(n) + 2.2, 13, n + 2);

  // ---------- ENTRANCE WING ----------
  const WT = 30.6;
  caja(31, 39.9, 0, WT, 2, 14, 'ladrillo', BR);
  parapeto(31, 39.9, 2, 14, WT, 0.6, BR);
  caja(32, 37.2, WT, 34.6, 6, 12, 'ladrillo', BR);
  techo(32, 37.2, 6, 12, 34.63, 'concreto', TECHO);
  ventana('frente', 33.8, 34.8, 33.2, 33.8, 6, { vidrio: OSC, marco: BRD });
  // pier edges frame the balcony column
  caja(39.55, 39.9, 7.6, WT + 0.6, 1.6, 2, 'ladrillo', BRD);
  for (let n = 3; n <= 11; n++) {
    vent(31.5, 33.9, f(n) + 0.8, f(n) + 2.2, 2, n * 3 + 2);
    vent(37.6, 39.4, f(n) + 0.8, f(n) + 2.2, 2, n * 2);
    pano('frente', 36.95, 37.3, f(n), f(n) + 1.7, 1.96, 'vidrio', 0x46545e);
    pano('frente', 36.95, 37.3, f(n) + 1.75, f(n) + 2.6, 1.96, 'vidrio', 0xa4b0b0);
    if (n > 3) {
      vsimple('frente', 34.7, 36.5, f(n) + 0.02, f(n) + 2.25, 2, n + 1);
      balcon([[34.35, 2], [34.35, 1.35], [34.7, 0.75], [35.25, 0.45], [35.95, 0.45], [36.5, 0.75], [36.85, 1.35], [36.85, 2]], 2, f(n));
    } else {
      vent(34.7, 36.5, f(n) + 1.5, f(n) + 2.25, 2, 2);
    }
  }
  // rounded brick crown over the balconies
  const cr = [[34.35, 2], [34.35, 1.35], [34.7, 0.75], [35.25, 0.45], [35.95, 0.45], [36.5, 0.75], [36.85, 1.35], [36.85, 2]];
  for (let i = 0; i < cr.length - 1; i++) {
    const [xa, za] = cr[i], [xb, zb] = cr[i + 1];
    cuad([xa, 29.9, za], [xb, 29.9, zb], [xb, 31.2, zb], [xa, 31.2, za], 'ladrillo', BR);
    if (xb - xa > 0.02) {
      cuad([xa, 29.9, 2], [xb, 29.9, 2], [xb, 29.9, zb], [xa, 29.9, za], 'liso', BRD);
      cuad([xa, 31.2, 2], [xb, 31.2, 2], [xb, 31.2, zb], [xa, 31.2, za], 'concreto', TECHO);
    }
  }
  // stepped brick volume above the entrance
  caja(33.9, 39.9, 6.0, 7.6, 0.2, 2, 'ladrillo', BR2);
  sofito(33.9, 39.9, 0.2, 2, 6.0, BRD);
  ventana('frente', 31.4, 34.2, 5.3, 5.95, 2, { vidrio: 0xa9b0b0, marco: MARCO, nx: 4 });
  ventana('frente', 34.6, 39.3, 5.3, 5.95, 2, { vidrio: 0x46525c, marco: MARCO, nx: 5 });

  // entrance portico
  caja(31, 39.9, 3.0, 5.2, -1.42, 2, 'ladrillo', BR2);
  sofito(31, 39.9, -1.42, 2, 3.0, 0xcfc4b6);
  techo(31.1, 39.8, -1.32, 1.9, 5.23, 'concreto', TECHO);
  for (const [a, b] of [[31.0, 31.7], [34.5, 35.2], [39.2, 39.9]])
    caja(a, b, 0, 3.0, -1.4, -0.7, 'ladrillo', BR);
  ventana('frente', 31.8, 34.6, 0.7, 2.85, 2, { vidrio: 0x3d484c, marco: MARCO, nx: 3 });
  ventana('frente', 35.2, 39.5, 0.05, 2.85, 2, { vidrio: 0x55636a, marco: 0xe6e6e2, nx: 5, ny: 2 });
  caja(31.8, 34.5, 0, 0.6, 1.3, 2, 'ladrillo', BRD);
  techo(31.9, 34.4, 1.4, 1.95, 0.63, 'liso', 0x5f7a35);

  // logo and lettering
  const zs = -1.46;
  pano('frente', 34.1, 35.1, 3.75, 4.9, zs, 'liso', 0x25282a);
  cuad([34.3, 3.85, -1.48], [34.55, 3.85, -1.48], [34.95, 4.5, -1.48], [34.7, 4.35, -1.48], 'liso', 0x7fa045);
  cuad([34.35, 4.2, -1.48], [34.5, 4.0, -1.48], [34.65, 4.45, -1.48], [34.5, 4.8, -1.48], 'liso', 0xe3c54a);
  aviso('frente', 35.5, 38.9, 4.4, 5.05, zs, 'Bora • Bora', { fondo: BR2, tinta: 0x3a2a22 });
  aviso('frente', 35.9, 38.5, 4.12, 4.38, zs, 'CONJUNTO RESIDENCIAL', { fondo: BR2, tinta: 0x3a2a22 });
  aviso('frente', 35.2, 39.5, 3.5, 4.1, zs, 'Av. Calle 116 No. 55C-40', { fondo: BR2, tinta: 0x3a2a22 });

  // right side and rear of the wing
  for (let n = 2; n <= 11; n++) {
    vsimple('der', 4, 6, f(n) + 0.8, f(n) + 2.2, 39.9, n);
    vsimple('der', 9.5, 11.5, f(n) + 0.8, f(n) + 2.2, 39.9, n + 3);
    vsimple('fondo', 32, 34.2, f(n) + 0.8, f(n) + 2.2, 14, n + 1);
    vsimple('fondo', 36.4, 38.6, f(n) + 0.8, f(n) + 2.2, 14, n + 4);
  }
}
