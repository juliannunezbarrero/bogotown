export const medidas = { ancho: 31.7, fondo: 18.5, alto: 4.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x2f5a38, VERDE2 = 0x274d30, VERDE3 = 0x376641;
  const POSTE = 0x5d6a5c, MADERA = 0x5a4d40, LONA = 0xcfcdc4, MURO = 0xb9b4a6;

  // ground slab following the lot, ties every part together
  caja(4.5, 31.2, 0, 0.1, 0.5, 4.7, 'concreto', 0x8a8478);
  caja(1.2, 31.2, 0, 0.1, 4.7, 6.9, 'concreto', 0x8a8478);
  caja(0.2, 31.2, 0, 0.1, 6.9, 16.9, 'concreto', 0x8a8478);
  caja(1.7, 31.2, 0, 0.1, 16.9, 18.5, 'concreto', 0x8a8478);

  // street enclosure: green corrugated sheets, higher on the right
  const X0 = 4.5, X1 = 31.6, CORTE = 19.2;
  const n = 23, w = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * w, b = a + w;
    const alta = (a + b) / 2 > CORTE;
    const h = (alta ? 3.05 : 2.6) + [0, 0.05, -0.04, 0.03][i % 4];
    const c = [VERDE, VERDE2, VERDE, VERDE3, VERDE2][i % 5];
    caja(a, b, 0, h, 0.5, 0.56, 'metal', c);
    for (let k = 0; k < 4; k++) {
      const x = a + (k + 0.5) * w / 4;
      caja(x - 0.05, x + 0.05, 0.05, h, 0.45, 0.5, 'metal', c);
    }
  }
  // overlap seam between the lower sheets and the raised upper strip
  caja(CORTE, X1, 2.42, 2.48, 0.42, 0.5, 'metal', VERDE2);

  // pipe posts, rails and taller timber poles in front of the sheets
  for (let i = 0; i <= 11; i++) {
    const x = X0 + 0.1 + i * (X1 - X0 - 0.2) / 11;
    caja(x - 0.035, x + 0.035, 0, 2.5, 0.36, 0.45, 'metal', POSTE);
  }
  caja(X0, X1, 2.36, 2.41, 0.38, 0.45, 'metal', POSTE);
  caja(X0, X1, 0.42, 0.45, 0.38, 0.45, 'metal', 0x8b8a80);
  for (const x of [4.7, 8.3, 12.6]) {
    caja(x - 0.08, x + 0.08, 0, 3.2, 0.3, 0.45, 'liso', MADERA);
  }

  // remaining sides of the enclosure, following the irregular lot
  const borde = [[4.5, 0.55], [1.25, 4.7], [1.25, 6.9], [0.22, 6.82], [0.03, 16.88],
    [1.62, 17.0], [1.72, 18.48], [31.18, 18.48], [31.66, 0.55]];
  for (let i = 0; i < borde.length - 1; i++) {
    const p = borde[i], q = borde[i + 1];
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const m = Math.max(1, Math.round(L / 1.2));
    for (let k = 0; k < m; k++) {
      const s = k / m, t = (k + 1) / m;
      const ax = p[0] + (q[0] - p[0]) * s, az = p[1] + (q[1] - p[1]) * s;
      const bx = p[0] + (q[0] - p[0]) * t, bz = p[1] + (q[1] - p[1]) * t;
      const h = 2.6 + (k % 2) * 0.05;
      cuad([ax, 0, az], [bx, 0, bz], [bx, h, bz], [ax, h, az], 'metal', k % 2 ? VERDE : VERDE2);
    }
  }

  // low sheds behind the enclosure
  const sx0 = 5, sx1 = 30.6, alero = 3.1;
  caja(sx0, sx1, 0, alero, 3, 17.6, 'liso', MURO);

  // two shallow pale roofs parallel to the street
  const naves = [[2.7, 10.3], [10.3, 17.9]];
  for (let j = 0; j < 2; j++) {
    const z0 = naves[j][0], z1 = naves[j][1], zm = (z0 + z1) / 2;
    const yc = j ? 3.95 : 3.8;
    const tramos = 8, tw = (sx1 - sx0 + 0.4) / tramos;
    for (let i = 0; i < tramos; i++) {
      const a = sx0 - 0.2 + i * tw, b = a + tw;
      const c = [LONA, 0xbdbcb4, 0xd8d6ce, 0xaeb0aa][(i + j) % 4];
      inclinado(a, b, alero, z0, yc, zm - 0.15, 'metal', c);
      inclinado(a, b, yc, zm + 0.15, alero, z1, 'metal', c);
    }
    caja(sx0 - 0.2, sx1 + 0.2, yc - 0.05, yc + 0.03, zm - 0.18, zm + 0.18, 'metal', 0x9c9e98);
    // gable ends
    for (const x of [sx0, sx1]) {
      cuad([x, alero, z0], [x, alero, z1], [x, yc, zm + 0.15], [x, yc, zm - 0.15], 'liso', MURO);
    }
  }
  // eaves
  caja(sx0 - 0.2, sx1 + 0.2, alero - 0.1, alero + 0.02, 2.68, 3, 'metal', 0x9c9e98);
  caja(sx0 - 0.2, sx1 + 0.2, alero - 0.1, alero + 0.02, 17.6, 17.92, 'metal', 0x9c9e98);
  // timber props under the front eave
  for (let i = 0; i <= 8; i++) {
    const x = sx0 + 0.1 + i * (sx1 - sx0 - 0.2) / 8;
    caja(x - 0.06, x + 0.06, 0, alero - 0.1, 2.72, 2.84, 'liso', MADERA);
  }

  // shed glazing, mostly screened by the enclosure
  const op = { vidrio: 0x74868a, marco: 0x8b8d88, nx: 3, ny: 2 };
  rejilla(sx0, sx1, 0.8, 2.9, 8, 1, (a0, a1, y0, y1, i) => {
    if (i === 4) {
      pano('frente', a0 + 0.8, a1 - 0.8, 0.1, 2.4, 2.98, 'metal', 0x59645c);
    } else {
      ventana('frente', a0, a1, y0, y1, 3, op);
    }
  }, { margenX: 0.3, margenY: 0.05 });
  rejilla(sx0, sx1, 1.6, 2.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17.6, op);
  }, { margenX: 0.8, margenY: 0.05 });
  rejilla(3.4, 17.2, 1.6, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, sx0, op);
  }, { margenX: 0.7, margenY: 0.05 });
}
