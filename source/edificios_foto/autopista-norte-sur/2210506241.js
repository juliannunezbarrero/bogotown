export const medidas = { ancho: 9.0, fondo: 11.6, alto: 4.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x4f86c6, AZUL_OSC = 0x3b6aa6, LONA = 0x2b426f;
  const OSCURO = 0x34363a, OSCURO2 = 0x3f4246, POSTE = 0x8b8172;
  const MURO = 0x77705f, CREMA = 0xb9b09c, BLANCO = 0xe4e4e0, VIDRIO = 0x4a5a5e;
  const W = 9.0, D = 11.6;
  const yr = z => 3.02 + 1.2 * z / D; // roof slope, rising to the back

  // ---- main single-storey volume, set back under the roof ----
  const bx0 = 0.3, bx1 = 8.7, bz0 = 1.2, bz1 = 11.2;
  caja(bx0, bx1, 0, 3.1, bz0, bz1, 'liso', MURO);
  // side wedges and raised back wall up to the sloped roof
  for (const x of [bx0, bx1]) {
    cuad([x, 3.1, bz0], [x, 3.1, bz1], [x, yr(bz1), bz1], [x, yr(bz0), bz0], 'liso', MURO);
  }
  caja(bx0, bx1, 3.1, yr(bz1 - 0.15), bz1 - 0.15, bz1, 'liso', MURO);
  // plinth
  caja(bx0 - 0.04, bx1 + 0.04, 0, 0.35, bz0 - 0.04, bz1 + 0.04, 'concreto', 0x6d6a63);

  // ---- blue corrugated single-pitch roof ----
  inclinado(0, W, yr(0) + 0.06, 0, yr(D) + 0.06, D, 'metal', AZUL);
  cuad([0, yr(0), 0], [W, yr(0), 0], [W, yr(D), D], [0, yr(D), D], 'metal', 0x5b6570);
  cuad([0, yr(0), 0], [W, yr(0), 0], [W, yr(0) + 0.06, 0], [0, yr(0) + 0.06, 0], 'metal', AZUL_OSC);
  cuad([0, yr(D), D], [W, yr(D), D], [W, yr(D) + 0.06, D], [0, yr(D) + 0.06, D], 'metal', AZUL_OSC);
  for (const x of [0, W]) {
    cuad([x, yr(0), 0], [x, yr(D), D], [x, yr(D) + 0.06, D], [x, yr(0) + 0.06, 0], 'metal', AZUL_OSC);
  }
  const nr = 30;
  for (let i = 0; i < nr; i++) {
    const c = (i + 0.5) * W / nr, h = 0.05;
    const a = yr(0) + 0.06, b = yr(D) + 0.06;
    cuad([c - h, a, 0], [c, a + 0.04, 0], [c, b + 0.02, D], [c - h, b, D], 'metal', 0x6a9cd6);
    cuad([c, a + 0.04, 0], [c + h, a, 0], [c + h, b, D], [c, b + 0.02, D], 'metal', AZUL_OSC);
  }

  // ---- front porch: posts, beam, rafters ----
  const n = 6, px0 = 0.15, px1 = 8.85, paso = (px1 - px0) / n;
  for (let i = 0; i <= n; i++) {
    const x = px0 + i * paso;
    caja(x - 0.07, x + 0.07, 0, 3.02, 0.08, 0.22, 'liso', POSTE);
    caja(x - 0.04, x + 0.04, 2.88, 3.02, 0.2, 1.25, 'liso', POSTE);
  }
  caja(0.08, 8.92, 2.8, 3.0, 0.06, 0.24, 'liso', 0x6b5f50);

  // ---- dark enclosure panels between the posts ----
  for (let i = 0; i < n; i++) {
    const a = px0 + i * paso + 0.06, b = px0 + (i + 1) * paso - 0.06;
    if (i === 3) {
      // entrance gate, slightly recessed
      caja(a, b, 0, 1.9, 0.15, 0.2, 'metal', 0x4b4e52);
      caja((a + b) / 2 - 0.02, (a + b) / 2 + 0.02, 0, 1.9, 0.12, 0.16, 'metal', 0x222427);
      caja((a + b) / 2 + 0.06, (a + b) / 2 + 0.1, 0.9, 1.15, 0.1, 0.16, 'metal', 0xa0a0a0);
    } else {
      caja(a, b, 0, 1.9, 0.1, 0.18, 'liso', i % 2 ? OSCURO2 : OSCURO);
    }
    caja(a, b, 1.88, 1.95, 0.08, 0.2, 'metal', 0x55585c);
  }
  // porch side enclosures
  caja(0.1, 0.18, 0, 1.9, 0.2, 1.2, 'liso', OSCURO);
  caja(8.82, 8.9, 0, 1.9, 0.2, 1.2, 'liso', OSCURO);
  caja(0.1, 0.34, 0, 1.9, 1.2, 1.28, 'liso', OSCURO);
  caja(8.66, 8.9, 0, 1.9, 1.2, 1.28, 'liso', OSCURO);

  // ---- glazed front wall seen above the enclosure ----
  rejilla(bx0, bx1, 0.95, 2.85, n, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) ventana('frente', a0, a1, 0.36, y1, bz0, { vidrio: VIDRIO, marco: CREMA, nx: 2, ny: 3 });
    else ventana('frente', a0, a1, y0, y1, bz0, { vidrio: VIDRIO, marco: CREMA, nx: 2, ny: 2 });
  }, { margenX: 0.1, margenY: 0 });

  // ---- low blue canvas awning at the left end ----
  const t0 = 0.05, t1 = 1.75, zf = -1.3, zb = 0.1, tm = (t0 + t1) / 2;
  for (const x of [t0, t1 - 0.06]) {
    caja(x, x + 0.06, 0, 1.75, zf, zf + 0.06, 'metal', 0x9a9da0);
    caja(x, x + 0.06, 1.69, 1.75, zf, zb, 'metal', 0x9a9da0);
  }
  caja(t0, t1, 1.69, 1.75, zf, zf + 0.06, 'metal', 0x9a9da0);
  cuad([t0, 1.75, zf], [tm, 2.25, zf], [tm, 2.25, zb], [t0, 1.75, zb], 'liso', LONA);
  cuad([tm, 2.25, zf], [t1, 1.75, zf], [t1, 1.75, zb], [tm, 2.25, zb], 'liso', LONA);
  cuad([t0, 1.75, zf], [t1, 1.75, zf], [tm, 2.25, zf], [tm, 2.25, zf], 'liso', LONA);
  cuad([t0, 1.75, zb], [t1, 1.75, zb], [tm, 2.25, zb], [tm, 2.25, zb], 'liso', LONA);
  cuad([t0, 1.45, zf], [t0, 1.45, zb], [t0, 1.75, zb], [t0, 1.75, zf], 'liso', LONA);
  cuad([t1, 1.45, zf], [t1, 1.45, zb], [t1, 1.75, zb], [t1, 1.75, zf], 'liso', LONA);

  // ---- side facades: dark cladding, pilasters and high windows ----
  const m = 4, pz = (bz1 - bz0) / m;
  for (const cara of ['izq', 'der']) {
    const izq = cara === 'izq', p = izq ? bx0 : bx1;
    for (let i = 0; i <= m; i++) {
      const z = Math.min(bz1 - 0.14, bz0 + i * pz);
      caja(izq ? p - 0.06 : p - 0.02, izq ? p + 0.02 : p + 0.06, 0, 3.1, z, z + 0.14, 'liso', POSTE);
    }
    for (let i = 0; i < m; i++) {
      const a = bz0 + i * pz + 0.14, b = bz0 + (i + 1) * pz;
      if (!izq && i === 0) {
        // white framed double door on the right side
        caja(p - 0.02, p + 0.07, 0, 2.5, a + 0.3, b - 0.3, 'liso', BLANCO);
        const c = (a + b) / 2;
        pano('der', a + 0.42, c - 0.05, 0.12, 2.38, p + 0.08, 'metal', 0xb9bcbd);
        pano('der', c + 0.05, b - 0.42, 0.12, 2.38, p + 0.08, 'metal', 0xb9bcbd);
      } else {
        caja(izq ? p - 0.03 : p - 0.02, izq ? p + 0.02 : p + 0.03, 0.35, 1.9, a, b, 'liso', OSCURO);
        ventana(cara, a + 0.3, b - 0.3, 2.05, 2.85, p, { vidrio: VIDRIO, marco: CREMA, nx: 3 });
      }
    }
  }

  // ---- back facade ----
  rejilla(bx0, bx1, 1.6, 2.7, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) {
      caja(a0 + 0.3, a1 - 0.3, 0, 2.2, bz1 - 0.02, bz1 + 0.06, 'metal', 0x55585c);
    } else {
      ventana('fondo', a0, a1, y0, y1, bz1, { vidrio: VIDRIO, marco: CREMA, nx: 2 });
    }
  }, { margenX: 0.3, margenY: 0 });
}
