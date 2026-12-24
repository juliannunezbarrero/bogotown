export const medidas = { ancho: 30, fondo: 66, alto: 25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', B = 0xb07a5c, B2 = 0xa26c50, B3 = 0xba866a;
  const G = 0x6f8290, GD = 0x3f4c55, GC = 0xb9c2c4, M = 0xd6d4cd, MD = 0x3a3c3e, R = 0xb4c4ca;
  const F = k => 1.2 + 3 * k;
  const T = 19.2, P = 19.9;
  const op = (v) => ({ vidrio: v, marco: M });

  // ---------- Main massing ----------
  caja(0.5, 28, 0, 16.2, 4, 46, L, B);
  caja(0.5, 25, 16.2, T, 4, 10, L, B);
  caja(0.5, 28, 16.2, T, 10, 46, L, B);
  // front right projecting volume, with its splayed left side
  caja(16, 25, 0, 20.1, 1.6, 4, L, B);
  cuad([14.5, 0, 4], [16, 0, 1.6], [16, 20.1, 1.6], [14.5, 20.1, 4], L, B2);
  cuad([14.5, 20.1, 4], [16, 20.1, 1.6], [16, 20.1, 4], [15.2, 20.1, 4], 'concreto', 0x9a938a);
  // lower street corner volume with terrace
  caja(25, 29.4, 0, 16.2, 3.2, 10, L, B3);
  caja(25, 29.4, 16.2, 16.9, 3.2, 3.45, L, B3);
  caja(29.15, 29.4, 16.2, 16.9, 3.45, 10, L, B3);
  baranda('frente', 25.1, 29.3, 16.9, 3.3, { alto: 0.45, color: M, vidrio: R });
  baranda('der', 3.4, 9.9, 16.9, 29.3, { alto: 0.45, color: M, vidrio: R });
  techo(25, 29.15, 3.45, 10, 16.22, 'concreto', 0x9b8878);
  ventana('der', 4.6, 9.3, 16.4, 18.7, 25, { vidrio: G, marco: M, nx: 3 });
  // rear, lower volume
  caja(1, 28.6, 0, 16.2, 46, 65.3, L, B3);
  caja(1, 28.6, 16.2, 16.9, 65.05, 65.3, L, B3);
  caja(28.35, 28.6, 16.2, 16.9, 46, 65.05, L, B3);
  caja(1, 1.25, 16.2, 16.9, 46, 65.05, L, B3);
  techo(1.25, 28.35, 46, 65.05, 16.23, 'concreto', 0x8f8981);

  // ---------- Front: left balcony bay ----------
  for (let k = 0; k < 6; k++) {
    const f = F(k);
    const xe = k === 5 ? 9.8 : 14.4;
    caja(0.8, xe, k === 0 ? 0 : f - 0.75, f + 0.35, 2.4, 4, L, k % 2 ? B : B3);
    if (k >= 4) {
      // enclosed glazed bay, flush with the balcony edge
      caja(5.2, 9.8, f + 0.35, f + 2.25, 2.6, 4, L, B);
      ventana('frente', 5.3, 9.7, f + 0.4, f + 2.2, 2.6, { vidrio: k === 5 ? GC : G, marco: M, nx: 3 });
      ventana('izq', 2.75, 3.9, f + 0.4, f + 2.2, 5.2, op(G));
      ventana('frente', 1.2, 4.8, f + 0.36, f + 2.2, 4, { vidrio: GD, marco: M, nx: 2 });
      baranda('frente', 0.9, 5.2, f + 0.35, 2.5, { alto: 0.7, color: M, vidrio: R });
    } else {
      ventana('frente', 1.3, 5.2, f + 0.36, f + 2.2, 4, { vidrio: GD, marco: M, nx: 2 });
      ventana('frente', 5.8, 9.6, f + 0.36, f + 2.2, 4, { vidrio: G, marco: M, nx: 3 });
      baranda('frente', 0.9, 14.3, f + 0.35, 2.5, { alto: 0.7, color: M, vidrio: R });
    }
    baranda('izq', 2.5, 3.95, f + 0.35, 0.9, { alto: 0.7, color: M, vidrio: R });
    if (k === 5) {
      ventana('frente', 11, 12.5, f + 0.9, f + 2.1, 4, op(GD));
    } else {
      ventana('frente', 10.2, 12.7, f + 0.36, f + 2.2, 4, { vidrio: GC, marco: M, nx: 2 });
      ventana('frente', 13.2, 14.2, f + 0.9, f + 2.1, 4, op(GD));
      if (k === 4) baranda('frente', 9.8, 14.3, f + 0.35, 2.5, { alto: 0.7, color: M, vidrio: R });
    }
  }
  caja(0.8, 9.8, 18.45, P, 2.4, 4, L, B3);
  caja(9.8, 14.5, T, P, 4, 4.25, L, B);
  baranda('frente', 0.9, 9.7, P, 2.5, { alto: 0.6, color: M, vidrio: R });
  baranda('frente', 9.8, 14.5, P, 4.1, { alto: 0.6, color: M, vidrio: R });

  // ---------- Front: right volume and corner ----------
  for (let k = 0; k < 6; k++) {
    const f = F(k);
    if (k === 5) {
      ventana('frente', 16.05, 24.4, f + 0.5, f + 2.3, 1.6, { vidrio: GC, marco: M, nx: 5 });
      const ox = -0.05, oz = -0.032;
      cuad([14.75 + ox, f + 0.5, 3.6 + oz], [15.98 + ox, f + 0.5, 1.632 + oz],
           [15.98 + ox, f + 2.3, 1.632 + oz], [14.75 + ox, f + 2.3, 3.6 + oz], 'vidrio', G);
    } else {
      ventana('frente', 16.6, 19.7, f + 0.6, f + 2.25, 1.6, { vidrio: k % 2 ? GC : G, marco: M, nx: 2 });
      ventana('frente', 20.4, 24.4, f + 0.6, f + 2.25, 1.6, { vidrio: k > 2 ? GC : GD, marco: M, nx: 2 });
      ventana('frente', 25.8, 28.9, f + 0.6, f + 2.25, 3.2, { vidrio: GD, marco: M, nx: 2 });
      ventana('der', 3.9, 9.3, f + 0.6, f + 2.25, 29.4, { vidrio: G, marco: M, nx: 4 });
    }
  }

  // ---------- Right side: solid bays and recessed balconies ----------
  const macizo = (z0, z1) => caja(28, 29.4, 0, P, z0, z1, L, B);
  macizo(10, 13.8); macizo(17.4, 22);
  macizo(25.5, 26.1); macizo(29.3, 39.6); macizo(43.2, 46);
  const huecos = [[13.8, 17.4], [22, 25.5], [26.1, 29.3], [39.6, 43.2]];
  huecos.forEach((h, n) => {
    const a = h[0], b = h[1];
    for (let k = 0; k < 6; k++) {
      const f = F(k);
      if (n === 0 && k === 0) continue; // entrance
      caja(28, 29.4, k === 0 ? 0 : f - 0.5, f + 0.3, a, b, L, B3);
      if (n === 0 && k === 3) {
        caja(28, 29.4, f + 0.3, f + 2.5, a, b, L, B);
        continue;
      }
      ventana('der', a + 0.2, b - 0.2, f + 0.32, f + 2.3, 28, { vidrio: GD, marco: M, nx: 2 });
      baranda('der', a, b, f + 0.3, 29.3, { alto: 0.75, color: M, cada: 0.45 });
    }
    caja(28, 29.4, 18.7, P, a, b, L, B);
  });
  for (let k = 0; k < 6; k++) {
    const f = F(k), y0 = f + 0.6, y1 = f + 2.25;
    if (k === 3) {
      ventana('der', 10.7, 20.8, y0, y1, 29.4, { vidrio: GC, marco: M, nx: 7 });
    } else {
      ventana('der', 10.7, 13.2, y0, y1, 29.4, { vidrio: GC, marco: M, nx: 2 });
      ventana('der', 18, 20.8, y0, y1, 29.4, { vidrio: k % 2 ? G : GC, marco: M, nx: 2 });
    }
    // projecting wide-window bay
    ventana('der', 30.7, 37.7, y0, y1, 29.4, { vidrio: k % 2 ? GC : G, marco: M, nx: 5 });
    ventana('der', 43.7, 45.6, y0, y1, 29.4, op(G));
  }
  // side entrance
  caja(28, 29.55, 3.3, 3.8, 13.6, 17.6, 'concreto', 0xc3bdb0);
  caja(28, 29.55, 0, 3.3, 13.6, 14, 'concreto', 0xc3bdb0);
  caja(28, 29.55, 0, 3.3, 17.2, 17.6, 'concreto', 0xc3bdb0);
  caja(28, 29.4, 0, 0.15, 14, 17.2, 'concreto', 0x9c978e);
  ventana('der', 14.1, 17.1, 0.15, 3.1, 28, { vidrio: GD, marco: MD, nx: 3 });

  // ---------- Rear volume, right side ----------
  for (let k = 0; k < 5; k++) {
    const f = F(k);
    for (let i = 0; i < 3; i++) {
      const z = 46.8 + i * 6.2;
      if (k === 0 && i === 0) continue;
      ventana('der', z, z + 2.2, f + 0.6, f + 2.25, 28.6, { vidrio: GC, marco: M, nx: 2 });
      ventana('der', z + 2.9, z + 5.2, f + 0.36, f + 2.25, 28.6, { vidrio: GD, marco: M, nx: 2 });
      caja(28.6, 29.4, f - 0.35, f + 0.3, z + 2.7, z + 5.4, L, B);
      baranda('der', z + 2.7, z + 5.4, f + 0.3, 29.3, { alto: 0.75, color: M, cada: 0.45 });
    }
  }
  // garage door
  caja(28.6, 28.72, 0, 2.8, 46.8, 51.8, 'metal', 0x55585a);
  for (let i = 1; i < 6; i++) pano('der', 46.9, 51.7, i * 0.45, i * 0.45 + 0.05, 28.73, 'metal', 0x35383a);

  // ---------- Left side ----------
  for (let k = 0; k < 6; k++) {
    const f = F(k);
    [6, 10, 17, 21, 28, 32, 39, 42.5].forEach((z, i) =>
      ventana('izq', z, z + (i % 2 ? 1.4 : 2.4), f + 0.7, f + 2.2, 0.5, op(i % 2 ? GD : G)));
    if (k < 5) [49, 53, 58, 62].forEach((z, i) =>
      ventana('izq', z, z + (i % 2 ? 1.4 : 2.2), f + 0.7, f + 2.2, 1, op(i % 2 ? GD : G)));
  }

  // ---------- Back ----------
  rejilla(2, 27.6, 1.2, 16.2, 6, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0 + 0.6, y0 + 2.25, 65.3, { vidrio: (i + j) % 3 ? G : GC, marco: M, nx: 2 });
  }, { margenX: 0.7, margenY: 0 });
  ventana('fondo', 4, 10, 17.2, 18.8, 46, { vidrio: G, marco: M, nx: 4 });
  ventana('fondo', 17, 24, 17.2, 18.8, 46, { vidrio: G, marco: M, nx: 4 });

  // ---------- Roof terraces, parapets and penthouse ----------
  techo(0.5, 25, 4, 10, T + 0.02, 'concreto', 0x9b8878);
  techo(0.5, 28, 10, 46, T + 0.02, 'concreto', 0x9b8878);
  caja(0.5, 0.75, T, P, 4, 46, L, B);
  caja(0.75, 28, T, P, 45.75, 46, L, B);
  caja(24.75, 25, T, P, 4, 10, L, B);
  baranda('der', 10, 21.3, P, 29.3, { alto: 0.5, color: M, vidrio: R });
  baranda('der', 31.4, 45.9, P, 29.3, { alto: 0.5, color: M, vidrio: R });

  caja(3, 24.7, T, 22.2, 6.5, 44, L, B2);
  caja(24.7, 26.4, T, 22.2, 11, 44, L, B2);
  // brick upper block behind the right front volume
  caja(17, 24.7, T, 22.5, 3.4, 6.5, L, B);
  ventana('frente', 18, 23.7, 20.2, 21.9, 3.4, { vidrio: G, marco: M, nx: 4 });
  // dark roof edge
  caja(2.7, 24.8, 22.2, 22.5, 6.1, 44.3, 'metal', 0x50534f);
  caja(24.8, 26.7, 22.2, 22.5, 10.7, 44.3, 'metal', 0x50534f);
  techo(3, 24.6, 6.6, 44, 22.52, 'concreto', 0x77766f);
  ventana('frente', 3.6, 9.4, T + 0.1, 21.9, 6.5, { vidrio: G, marco: M, nx: 4 });
  ventana('frente', 10, 16.5, T + 0.1, 21.9, 6.5, { vidrio: G, marco: M, nx: 5 });
  for (let i = 0; i < 5; i++) {
    ventana('izq', 9 + i * 7, 12.5 + i * 7, T + 0.6, 21.7, 3, { vidrio: G, marco: M, nx: 2 });
  }
  ventana('der', 11.6, 20.8, T + 0.1, 21.9, 26.4, { vidrio: G, marco: M, nx: 6 });
  // slanted bluish glazing on the side street
  [[23, 29.8], [31.6, 43.8]].forEach(s => {
    const a = s[0], b = s[1], n = Math.round((b - a) / 1.6);
    cuad([28.4, P, a], [28.4, P, b], [26.4, 22.2, b], [26.4, 22.2, a], 'vidrio', 0x5f7f9c);
    cuad([28.4, T, a], [28.4, T, b], [28.4, P, b], [28.4, P, a], L, B);
    [a, b].forEach(z => cuad([26.4, T, z], [28.4, T, z], [28.4, P, z], [26.4, 22.2, z], L, B));
    for (let i = 0; i <= n; i++) {
      const z = a + (b - a - 0.08) * i / n;
      cuad([28.42, P + 0.03, z], [28.42, P + 0.03, z + 0.08], [26.42, 22.23, z + 0.08], [26.42, 22.23, z], 'metal', M);
    }
  });

  // ---------- Chimneys ----------
  const chimenea = (x0, x1, z0, z1, h) => {
    caja(x0, x1, T, h, z0, z1, L, B2);
    caja(x0 + 0.15, x1 - 0.15, h, h + 0.12, z0 + 0.15, z1 - 0.15, 'concreto', 0x5c5049);
  };
  chimenea(3.4, 4.5, 3.9, 5.5, 24);
  chimenea(7.6, 8.9, 3.9, 5.7, 24.8);
  chimenea(26, 28.8, 21.4, 22.9, 24.2);
  chimenea(26, 28.8, 29.9, 31.4, 24.2);
  chimenea(26, 28.4, 44, 45.3, 23.8);
  caja(11, 16, 22.5, 24, 22, 28, L, B2); // lift housing
  techo(11, 16, 22, 28, 24.02, 'concreto', 0x77766f);

  // ---------- Front garden, low brick wall and railings ----------
  caja(0.6, 28.4, 0, 0.12, 0.4, 4, 'concreto', 0x6d7355);
  caja(0.6, 28.4, 0, 0.85, 0.4, 0.65, L, B2);
  baranda('frente', 0.9, 13.8, 0.85, 0.52, { alto: 1.5, color: MD, cada: 0.3 });
  baranda('frente', 14.6, 28.1, 0.85, 0.52, { alto: 1.5, color: MD, cada: 0.3 });
  [0.6, 13.8, 27.9].forEach(x => caja(x, x + (x === 13.8 ? 0.8 : 0.5), 0, 2.5, 0.35, 0.85, L, B));
  for (let i = 1; i < 4; i++) {
    pano('frente', 1.1, 13.8, 0.85 + i * 0.36, 0.9 + i * 0.36, 0.48, 'metal', MD);
    pano('frente', 14.6, 27.9, 0.85 + i * 0.36, 0.9 + i * 0.36, 0.48, 'metal', MD);
  }
}
