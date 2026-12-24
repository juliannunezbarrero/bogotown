export const medidas = { ancho: 13.9, fondo: 14.0, alto: 8.95 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0x8f887b, CONC_OSC = 0x5f5a52, LADR = 0xa9674a, AZUL = 0x27356f;
  const LATERAL = 0x9c8e70, NEGRO = 0x17161a, PLATA = 0xc3c3c8;

  // ---------- massing (follows the two side patios of the lot) ----------
  const H = 7.0;
  caja(0.15, 13.65, 0, H, 0.45, 3.3, 'concreto', LATERAL);
  caja(3.65, 13.65, 0, H, 3.3, 3.8, 'concreto', LATERAL);
  caja(3.65, 9.55, 0, H, 3.8, 5.9, 'concreto', LATERAL);
  caja(0.2, 9.55, 0, H, 5.9, 6.8, 'concreto', LATERAL);
  caja(0.2, 13.15, 0, H, 6.8, 13.95, 'concreto', LATERAL);

  // ---------- roofs ----------
  techo(0.35, 13.45, 0.65, 3.3, H + 0.02, 'concreto', 0x77736b);
  techo(3.65, 9.55, 3.8, 5.9, H + 0.02, 'concreto', 0x77736b);
  inclinado(0.2, 13.15, H, 6.8, 7.8, 10.4, 'metal', 0x858683);
  inclinado(0.2, 13.15, 7.8, 10.4, H, 13.95, 'metal', 0x7c7d7a);
  for (const x of [0.2, 13.15]) {
    cuad([x, H, 6.8], [x, H, 13.95], [x, 7.8, 10.4], [x, 7.4, 8.6], 'concreto', LATERAL);
  }
  // side and rear parapets of the front body
  caja(0.15, 0.35, H, 8.25, 0.6, 3.3, 'concreto', CONC_OSC);
  caja(13.45, 13.65, H, 8.25, 0.6, 3.8, 'concreto', LATERAL);
  caja(0.35, 3.65, H, 7.4, 3.1, 3.3, 'concreto', CONC);
  caja(9.55, 13.45, H, 7.4, 3.6, 3.8, 'concreto', CONC);

  // ---------- upper painted wall ----------
  caja(0.1, 13.72, 4.65, 8.32, 0.25, 0.6, 'liso', AZUL);
  caja(0.1, 13.72, 8.32, 8.4, 0.22, 0.63, 'concreto', 0x4a4a4c);
  for (const y of [5.55, 6.45, 7.35]) pano('frente', 0.1, 13.72, y, y + 0.018, 0.245, 'liso', 0x1f2a5a);
  pano('frente', 0.1, 13.72, 4.65, 4.95, 0.246, 'liso', 0x3b3d62);

  // ---------- concrete frame ----------
  const ejes = [0.32, 4.72, 9.12, 13.48];
  caja(0.1, 13.72, 4.15, 4.65, 0.08, 0.45, 'concreto', CONC);
  caja(0.1, 13.72, 4.58, 4.68, 0.04, 0.45, 'concreto', 0x6d685f);
  for (const c of ejes) {
    caja(c - 0.2, c + 0.2, 0, 4.7, 0.02, 0.45, 'concreto', 0x989083);
    caja(c - 0.23, c + 0.23, 4.7, 5.1, 0.0, 0.3, 'concreto', CONC_OSC);
  }

  // ---------- strokes for the murals ----------
  const Z = (p) => p;
  function trazo(pts, w, color, z) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const L = Math.sqrt(dx * dx + dy * dy);
      if (L < 0.001) continue;
      const ux = dx / L, uy = dy / L, e = w * 0.36, h = w / 2;
      const ax = a[0] - ux * e, ay = a[1] - uy * e, bx = b[0] + ux * e, by = b[1] + uy * e;
      cuad([ax - uy * h, ay + ux * h, Z(z)], [bx - uy * h, by + ux * h, z],
           [bx + uy * h, by - ux * h, z], [ax + uy * h, ay - ux * h, z], 'liso', color);
    }
  }
  const F = {
    A: [[[0, 0], [0.2, 0.95], [0.8, 1], [1, 0]], [[0.12, 0.42], [0.9, 0.42]]],
    N: [[[0, 0], [0.05, 0.95], [0.85, 0.9], [1, 0]]],
    I: [[[0.5, 0], [0.5, 0.72]], [[0.42, 1], [0.58, 1]]],
    O: [[[0.15, 0], [0, 0.45], [0.2, 0.95], [0.8, 0.95], [1, 0.45], [0.85, 0], [0.15, 0]]],
    R: [[[0, 0], [0.05, 1], [0.8, 0.95], [0.9, 0.6], [0.1, 0.45], [1, 0]]],
    M: [[[0, 0], [0.12, 1], [0.5, 0.35], [0.88, 1], [1, 0]]],
    E: [[[1, 0.95], [0.1, 1], [0, 0.5], [0.1, 0], [1, 0.05]], [[0, 0.5], [0.8, 0.5]]],
    Z: [[[0, 0.95], [1, 1], [0, 0.05], [1, 0]]],
    F: [[[0, 0], [0.05, 1], [1, 0.95]], [[0.05, 0.5], [0.8, 0.5]]],
    S: [[[1, 0.9], [0.2, 1], [0, 0.65], [0.95, 0.4], [0.85, 0], [0, 0.08]]],
    J: [[[0.3, 1], [1, 1], [0.8, 0.1], [0.3, 0], [0, 0.3]]],
    2: [[[0, 0.75], [0.4, 1], [0.95, 0.75], [0, 0], [1, 0.02]]]
  };
  function palabra(txt, x0, x1, y0, y1, w, color, z) {
    const n = txt.length, paso = (x1 - x0) / n, an = paso * 0.72;
    for (let i = 0; i < n; i++) {
      const ox = x0 + i * paso + paso * 0.14;
      const oy = (i % 2) * 0.1;
      for (const l of F[txt[i]]) {
        trazo(l.map(q => [ox + q[0] * an, y0 + oy + q[1] * (y1 - y0 - 0.1)]), w, color, z);
      }
    }
  }

  // old olive-green background strokes
  const OLIVA = 0x7f8a62;
  trazo([[0.4, 7.0], [0.75, 7.5], [1.2, 7.35]], 0.22, OLIVA, 0.24);
  trazo([[1.7, 6.7], [2.1, 7.4], [2.2, 8.1]], 0.24, OLIVA, 0.24);
  trazo([[3.4, 6.4], [3.85, 7.2], [3.95, 8.1]], 0.24, OLIVA, 0.24);
  // faded pale block letters above the purple piece
  trazo([[8.0, 6.9], [8.0, 8.0]], 0.38, 0x7f8c98, 0.24);
  trazo([[8.0, 7.4], [8.8, 7.4]], 0.3, 0x7f8c98, 0.24);
  trazo([[8.8, 6.9], [8.8, 8.0]], 0.38, 0x7f8c98, 0.24);
  trazo([[10.2, 7.9], [9.5, 7.9], [9.5, 7.0], [10.2, 7.0]], 0.28, 0x74829a, 0.24);
  trazo([[10.8, 6.9], [10.8, 7.9], [11.5, 7.0], [11.5, 7.9]], 0.26, 0x74829a, 0.24);

  // silver pieces
  palabra('ANIO', 0.4, 3.4, 5.5, 6.95, 0.66, NEGRO, 0.225);
  palabra('ARMO', 3.45, 7.0, 5.5, 6.95, 0.62, NEGRO, 0.225);
  trazo([[3.7, 6.8], [3.5, 7.2]], 0.2, NEGRO, 0.225);
  trazo([[6.6, 6.9], [7.1, 7.25]], 0.2, NEGRO, 0.225);
  trazo([[6.6, 5.5], [6.95, 5.2]], 0.2, NEGRO, 0.225);
  palabra('ANIO', 0.4, 3.4, 5.5, 6.95, 0.42, PLATA, 0.21);
  palabra('ARMO', 3.45, 7.0, 5.5, 6.95, 0.38, PLATA, 0.21);
  // little skull character
  caja(5.35, 5.75, 5.3, 5.65, 0.195, 0.26, 'liso', 0xd8d6cf);
  caja(5.44, 5.66, 5.12, 5.3, 0.195, 0.26, 'liso', 0xd8d6cf);
  pano('frente', 5.41, 5.51, 5.42, 5.53, 0.185, 'liso', NEGRO);
  pano('frente', 5.59, 5.69, 5.42, 5.53, 0.185, 'liso', NEGRO);

  // purple piece
  trazo([[7.7, 5.5], [9.6, 6.1], [12.9, 5.7]], 0.75, 0xc09a86, 0.235);
  palabra('MERAZ', 7.4, 13.2, 5.3, 6.95, 0.6, 0x35285f, 0.225);
  palabra('MERAZ', 7.4, 13.2, 5.3, 6.95, 0.4, 0xa58fc9, 0.21);
  trazo([[13.1, 7.3], [13.45, 7.4]], 0.05, 0xc9d0e6, 0.24);
  trazo([[13.05, 7.15], [13.4, 7.25]], 0.05, 0xc9d0e6, 0.24);

  // ---------- three brick bays with perforated brick screens ----------
  // The facade has no ordinary windows: dark glazing sits behind the open brickwork.
  const pintura = [0xaaa7a3, 0x8e4a45, 0xb4b3b2];
  const textos = ['AFES', 'AMR', '2JS'];
  for (let b = 0; b < 3; b++) {
    const x0 = ejes[b] + 0.2, x1 = ejes[b + 1] - 0.2;
    const a0 = x0 + 0.55, a1 = x1 - 0.55, y0 = 1.05, y1 = 3.7;
    caja(x0, x1, 0, y0, 0.2, 0.45, 'ladrillo', LADR);
    caja(x0, x1, y1, 4.15, 0.2, 0.45, 'ladrillo', LADR);
    caja(x0, a0, y0, y1, 0.2, 0.45, 'ladrillo', LADR);
    caja(a1, x1, y0, y1, 0.2, 0.45, 'ladrillo', LADR);
    pano('frente', a0, a1, y0, y1, 0.43, 'vidrio', 0x201c1b);
    const cx = (a0 + a1) / 2;
    rejilla(a0, a1, y0, y1, 18, 20, (u0, u1, v0, v1, i, j) => {
      if ((i + j) % 2) return;
      const u = ((u0 + u1) / 2 - cx) / 1.75, v = ((v0 + v1) / 2 - 1.55) / 0.95;
      const pintado = u * u * u * u + v * v < 1;
      caja(u0, u1, v0, v1, 0.2, 0.45, pintado ? 'liso' : 'ladrillo', pintado ? pintura[b] : 0x9a5c43);
    }, { margenX: 0, margenY: 0 });

    // whitewashed, stained base
    pano('frente', x0, x1, 0, 0.62, 0.19, 'liso', 0x9b9088);
    pano('frente', x0, x1, 0, 0.16, 0.183, 'liso', 0x6c645b);
    // paint continuing on the solid brick
    pano('frente', x0 + 0.2, a0, 0.8, 2.2, 0.19, 'liso', pintura[b]);
    pano('frente', a1, x1 - 0.2, 0.8, 2.2, 0.19, 'liso', pintura[b]);
    pano('frente', a0, a1, 0.75, y0, 0.19, 'liso', pintura[b]);
    // black lettering and outline
    palabra(textos[b], x0 + 0.35, x1 - 0.35, 0.95, 2.2, 0.17, NEGRO, 0.17);
    trazo([[x0 + 0.2, 0.9], [x0 + 0.15, 1.7], [x0 + 0.5, 2.35], [cx, 2.5],
           [x1 - 0.5, 2.35], [x1 - 0.15, 1.6], [x1 - 0.25, 0.8], [cx, 0.68], [x0 + 0.2, 0.9]],
          0.11, NEGRO, 0.17);
    // small tags
    trazo([[cx - 0.8, 3.84], [cx - 0.5, 4.0], [cx - 0.2, 3.84], [cx + 0.2, 4.0], [cx + 0.6, 3.86]],
          0.045, b === 2 ? NEGRO : 0xc4a497, 0.185);
    trazo([[x0 + 0.3, 0.2], [x0 + 0.5, 0.5], [x0 + 0.7, 0.25], [x0 + 0.95, 0.5]], 0.05, NEGRO, 0.175);
    trazo([[cx - 0.3, 0.25], [cx, 0.48], [cx + 0.3, 0.25], [cx + 0.7, 0.48]], 0.06, 0xb0647c, 0.175);
  }
  // dark sprayed arch on the middle bay
  trazo([[5.2, 3.2], [5.6, 3.75], [6.6, 3.5], [7.6, 3.8], [8.6, 3.55]], 0.09, 0x39302d, 0.18);
  // tags on the pillars
  for (let k = 0; k < 4; k++) {
    const c = ejes[k];
    trazo([[c - 0.1, 1.0], [c + 0.1, 1.25], [c - 0.1, 1.45], [c + 0.1, 1.7], [c - 0.08, 1.95]],
          0.04, 0x2a2828, 0.005);
  }

  // ---------- razor wire on the parapet ----------
  for (let i = 0; i <= 6; i++) {
    const x = 0.35 + i * 2.18;
    caja(x - 0.02, x + 0.02, 8.4, 8.95, 0.39, 0.43, 'metal', 0x5d5d5d);
  }
  caja(0.33, 13.45, 8.64, 8.655, 0.4, 0.415, 'metal', 0x85878a);
  const vueltas = 42, seg = 6, r = 0.22, paso = 12.55 / vueltas;
  const punto = (k) => {
    const t = k / seg, a = t * Math.PI * 2;
    return [0.6 + t * paso + r * Math.cos(a), 8.63 + r * Math.sin(a)];
  };
  for (let k = 0; k < vueltas * seg; k++) trazo([punto(k), punto(k + 1)], 0.018, 0x9a9da0, 0.4);

  // ---------- right side: stained blank concrete ----------
  caja(13.62, 13.7, 0, 8.25, 0.6, 0.95, 'concreto', 0x857a65);
  pano('der', 0.95, 3.8, 0, 0.7, 13.665, 'concreto', 0x6f6758);
  pano('der', 0.95, 3.8, 7.75, 8.25, 13.665, 'concreto', 0x6e6553);
  for (let i = 0; i < 4; i++) {
    const z = 1.2 + i * 0.65;
    pano('der', z, z + 0.16, 6.5 - (i % 2) * 0.6, 7.75, 13.665, 'concreto', 0x7d725d);
  }
  caja(13.65, 13.7, 0.9, 1.7, 1.5, 1.95, 'metal', 0x77736a);

  // ---------- inferred patio and rear openings ----------
  for (const y of [1.2, 4.4]) {
    ventana('izq', 4.0, 5.4, y, y + 1.3, 3.65, { vidrio: 0x46525a, marco: 0x77746d, nx: 2 });
    ventana('der', 4.4, 6.0, y, y + 1.3, 9.55, { vidrio: 0x46525a, marco: 0x77746d, nx: 2 });
  }
  // the rear wall is a blank party wall with simple concrete ribs
  for (let i = 0; i < 4; i++) {
    const x = 0.2 + i * 4.18;
    caja(x, x + 0.35, 0, H, 13.9, 14.0, 'concreto', CONC);
  }
}
