export const medidas = { ancho: 31.6, fondo: 31.5, alto: 3.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2da, COSTILLA = 0xf0eee7, SOMBRA = 0xb9b7ae;
  const NEGRO = 0x2e3133, ALAMBRE = 0x9a9fa2, POSTE = 0xd6d6d0;
  const H = 2.5;

  // paved yard, following the stepped rear outline
  caja(0.1, 31.35, 0, 0.06, 0.2, 29.85, 'concreto', 0x77766f);
  caja(21.15, 31.35, 0, 0.06, 29.85, 31.3, 'concreto', 0x77766f);

  // One run of corrugated hoarding with razor wire on top.
  // eje 'x': runs along x at depth p; eje 'z': runs along z at x = p.
  // s = outward direction (-1 or 1)
  function cerca(eje, a0, a1, p, s, costillas) {
    const box = (b0, b1, y0, y1, q0, q1, mat, col) => {
      const lo = Math.min(q0, q1), hi = Math.max(q0, q1);
      if (eje === 'x') caja(b0, b1, y0, y1, lo, hi, mat, col);
      else caja(lo, hi, y0, y1, b0, b1, mat, col);
    };
    const pt = (a, y) => eje === 'x' ? [a, y, p] : [p, y, a];

    box(a0, a1, 0, H, p - 0.04, p + 0.04, 'liso', SOMBRA);
    const paso = (H - 0.12) / costillas;
    for (let i = 0; i < costillas; i++) {
      const y = 0.08 + i * paso;
      box(a0, a1, y, y + paso * 0.68, p + s * 0.035, p + s * 0.08, 'liso', i % 2 ? BLANCO : COSTILLA);
    }
    box(a0, a1, H - 0.05, H + 0.02, p - 0.05, p + 0.05, 'metal', COSTILLA);

    // posts carrying the wire: white ones and pairs of dark ones
    const largo = a1 - a0;
    const n = Math.max(1, Math.round(largo / 2.6));
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.06 + (largo - 0.12) * i / n;
      if (i % 2 === 0) {
        box(c - 0.05, c + 0.05, H - 0.1, 3.15, p - 0.04, p + 0.04, 'metal', POSTE);
      } else {
        box(c - 0.03, c + 0.03, H - 0.1, 3.2, p - 0.03, p + 0.03, 'metal', NEGRO);
        if (c + 0.3 < a1) box(c + 0.2, c + 0.25, H - 0.1, 3.2, p - 0.03, p + 0.03, 'metal', NEGRO);
      }
    }

    // straight strands
    for (const y of [2.68, 2.92]) {
      box(a0 + 0.02, a1 - 0.02, y, y + 0.015, p - 0.008, p + 0.008, 'metal', ALAMBRE);
    }

    // razor wire coils, drawn as overlapping arches
    const m = Math.max(1, Math.round(largo / 0.62));
    const w = largo / m, seg = 5, g = 0.022;
    for (let i = 0; i < m; i++) {
      const c = a0 + w * (i + 0.5), r = w * 0.49;
      for (let k = 0; k < seg; k++) {
        const t0 = Math.PI * k / seg, t1 = Math.PI * (k + 1) / seg;
        const x0 = Math.cos(t0), y0 = Math.sin(t0), x1 = Math.cos(t1), y1 = Math.sin(t1);
        cuad(
          pt(c + r * x0, H + 0.56 * y0),
          pt(c + r * x1, H + 0.56 * y1),
          pt(c + (r - g) * x1, H + (0.56 - g) * y1),
          pt(c + (r - g) * x0, H + (0.56 - g) * y0),
          'metal', ALAMBRE
        );
      }
    }
  }

  // perimeter
  cerca('x', 0.1, 31.4, 0.22, -1, 18);
  cerca('z', 0.22, 29.85, 0.12, -1, 18);
  cerca('z', 0.22, 31.35, 31.38, 1, 18);
  cerca('x', 0.12, 21.12, 29.85, 1, 14);
  cerca('z', 29.85, 31.35, 21.12, -1, 14);
  cerca('x', 21.12, 31.4, 31.35, 1, 14);

  // vertical sheet joints and dirty base on the main front
  for (let i = 1; i < 6; i++) {
    const x = 0.1 + 31.3 * i / 6;
    caja(x - 0.02, x + 0.02, 0.05, H - 0.03, 0.125, 0.19, 'liso', 0xd2d0c7);
  }
  caja(0.1, 31.4, 0, 0.08, 0.13, 0.2, 'concreto', 0x6f6d66);

  // low site offices behind the hoarding, not rising above it
  const cx0 = 3, cx1 = 21, cz0 = 9, cz1 = 12, ch = 2.42;
  caja(cx0, cx1, 0.05, ch, cz0, cz1, 'liso', 0xe6e5df);
  caja(cx0 - 0.08, cx1 + 0.08, ch - 0.1, ch + 0.05, cz0 - 0.1, cz1 + 0.1, 'metal', 0xcfcfc9);
  rejilla(cx0, cx1, 0.9, 2.15, 8, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      caja(a0 + 0.55, a1 - 0.55, 0.05, 2.15, cz0 - 0.05, cz0 + 0.02, 'metal', 0x8b9092);
      ventana('frente', a0 + 0.75, a1 - 0.75, 1.2, 1.95, cz0 - 0.05, { vidrio: 0x5d7078, marco: 0xd8d8d2 });
    } else {
      ventana('frente', a0, a1, y0, y1, cz0, { vidrio: 0x5d7078, marco: 0xf2f2ee, nx: 2 });
    }
  }, { margenX: 0.2, margenY: 0 });
  rejilla(cx0, cx1, 1.1, 2.1, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, cz1, { vidrio: 0x5d7078, marco: 0xf2f2ee, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });

  // white shipping containers
  function contenedor(x, z, col) {
    const L = 6.05, W = 2.44, y0 = 0.05, y1 = 2.46;
    caja(x, x + W, y0, y1, z, z + L, 'metal', col);
    // door end facing the street
    for (const a of [x, x + W / 2 - 0.03, x + W - 0.08]) {
      caja(a, a + 0.08, y0, y1, z - 0.05, z + 0.01, 'metal', 0xc9c9c3);
    }
    for (const a of [0.35, 0.85, 1.55, 2.05]) {
      caja(x + a, x + a + 0.04, 0.15, 2.36, z - 0.06, z + 0.01, 'metal', 0xa9acab);
    }
    caja(x, x + W, y1 - 0.12, y1, z - 0.05, z + 0.01, 'metal', 0xc9c9c3);
    caja(x, x + W, y0, y0 + 0.14, z - 0.05, z + 0.01, 'metal', 0xc9c9c3);
    // side corrugation
    for (let i = 0; i < 14; i++) {
      const q = z + 0.2 + i * 0.41;
      caja(x - 0.03, x + 0.01, 0.2, 2.34, q, q + 0.2, 'metal', COSTILLA);
      caja(x + W - 0.01, x + W + 0.03, 0.2, 2.34, q, q + 0.2, 'metal', COSTILLA);
    }
  }
  contenedor(23, 8, 0xe3e3de);
  contenedor(25.7, 8, 0xdcdcd6);
  contenedor(28.4, 8, 0xe6e6e1);
  contenedor(4, 20, 0xdededa);
  contenedor(6.7, 20, 0xe4e4df);
}
