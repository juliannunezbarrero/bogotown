export const medidas = { ancho: 11.5, fondo: 19.0, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbab5a7, MURO2 = 0xb0ab9d, OCRE = 0xa58d66, LOSA = 0x4f4538;
  const GRIS1 = 0x4b4c48, GRIS2 = 0x41423f, VERDE1 = 0x46605a, VERDE2 = 0x3c544e;
  const VID = 0x30383c, OSC = 0x34342f, CLARO = 0xd6d3c8;
  const H = 2.6, EAVE = 10.4;

  // ---------- massing ----------
  caja(0.3, 10.4, 0, EAVE, 0, 7.7, 'ladrillo', MURO);
  caja(1.2, 10.4, 0, EAVE, 7.6, 10.5, 'ladrillo', MURO2);
  caja(0.1, 10.3, 0, EAVE, 10.4, 18.9, 'ladrillo', MURO);
  caja(10.2, 11.4, 0, EAVE, 5.3, 8.1, 'ladrillo', MURO);
  caja(10.2, 10.9, 0, EAVE, 8.0, 14.2, 'ladrillo', MURO);
  // oblique walls on the right side
  cuad([10.4, 0, 4.3], [11.4, 0, 5.3], [11.4, EAVE, 5.3], [10.4, EAVE, 4.3], 'ladrillo', MURO);
  cuad([10.9, 0, 14.2], [10.3, 0, 15.1], [10.3, EAVE, 15.1], [10.9, EAVE, 14.2], 'ladrillo', MURO);

  // ---------- projecting ochre bay on the main facade ----------
  const B0 = 3.95, B1 = 8.0, BZ = -0.9;
  caja(B0, B1, 2.4, EAVE, BZ, 0.05, 'ladrillo', OCRE);
  caja(B0 - 0.1, B1 + 0.1, 2.25, 2.45, BZ - 0.1, 0.05, 'concreto', LOSA);
  caja(B0 + 0.1, B1 - 0.1, 2.08, 2.25, BZ + 0.15, 0.05, 'concreto', LOSA);

  // ---------- mansard roofs ----------
  function mansarda(x0, x1, z0, z1, top, il, ir, iF, ib, c1, c2, dy) {
    const yb = EAVE + 0.02, n = 9;
    caja(x0, x1, EAVE - 0.14 - dy, yb, z0, z1, 'liso', c2);
    for (let i = 0; i < n; i++) {
      const t = i / n, u = (i + 1) / n, c = i % 2 ? c1 : c2;
      const ya = yb + (top - yb) * t, yc = yb + (top - yb) * u;
      const a0 = x0 + il * t, a1 = x1 - ir * t, b0 = z0 + iF * t, b1 = z1 - ib * t;
      const c0 = x0 + il * u, d1 = x1 - ir * u, e0 = z0 + iF * u, e1 = z1 - ib * u;
      cuad([a0, ya, b0], [a1, ya, b0], [d1, yc, e0], [c0, yc, e0], 'concreto', c);
      cuad([a1, ya, b1], [a0, ya, b1], [c0, yc, e1], [d1, yc, e1], 'concreto', c);
      cuad([a0, ya, b1], [a0, ya, b0], [c0, yc, e0], [c0, yc, e1], 'concreto', c);
      cuad([a1, ya, b0], [a1, ya, b1], [d1, yc, e1], [d1, yc, e0], 'concreto', c);
    }
    techo(x0 + il, x1 - ir, z0 + iF, z1 - ib, top, 'concreto', 0x5a5b57);
  }
  mansarda(0, 5, -0.4, 8.1, 12.9, 0.8, 0.8, 0.8, 0.8, VERDE1, VERDE2, 0);
  mansarda(3.5, 8.4, -1.3, 7.9, 13.1, 0.8, 0.5, 0.8, 0.8, GRIS1, GRIS2, 0.02);
  mansarda(7.4, 10.9, -0.4, 6.5, 13.04, 0.5, 0.8, 0.8, 0.5, GRIS1, GRIS2, 0.04);
  mansarda(6.5, 11.5, 4.5, 14.5, 12.98, 0.5, 0.8, 0.8, 0.8, GRIS1, GRIS2, 0.06);
  mansarda(0.9, 8, 7.0, 11.5, 12.8, 0.8, 0.5, 0.3, 0.3, VERDE1, VERDE2, 0.08);
  mansarda(0, 10.75, 10.0, 19.0, 12.94, 0.8, 0.8, 0.8, 0.8, VERDE1, VERDE2, 0.1);

  // Dormer: p is the eave plane of the roof face
  function buhardilla(cara, c, w, p, col, marco) {
    const a0 = c - w / 2, a1 = c + w / 2, y0 = 10.88, y1 = 12.4, d = 0.75;
    const s = (cara === 'frente' || cara === 'izq') ? 1 : -1;
    const q = p + s * 0.2, r = q + s * d, lo = Math.min(q, r), hi = Math.max(q, r);
    const v = p + s * 0.1, l2 = Math.min(v, r), h2 = Math.max(v, r);
    if (cara === 'frente' || cara === 'fondo') {
      caja(a0, a1, y0, y1, lo, hi, 'liso', col);
      caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.09, l2, h2, 'liso', col);
    } else {
      caja(lo, hi, y0, y1, a0, a1, 'liso', col);
      caja(l2, h2, y1, y1 + 0.09, a0 - 0.1, a1 + 0.1, 'liso', col);
    }
    ventana(cara, a0 + 0.06, a1 - 0.06, y0 + 0.08, y1 - 0.06, q,
      { vidrio: VID, marco: marco, grosor: 0.06, saliente: 0.04, nx: w > 1 ? 2 : 1 });
  }
  buhardilla('frente', 1.9, 0.75, -0.4, VERDE2, OSC);
  buhardilla('frente', 5.0, 0.75, -1.3, GRIS2, OSC);
  buhardilla('frente', 6.95, 0.75, -1.3, GRIS2, OSC);
  buhardilla('frente', 9.25, 0.75, -0.4, GRIS2, OSC);
  for (const z of [1.5, 3.9, 6.2]) buhardilla('izq', z, 0.8, 0, VERDE2, OSC);
  for (const z of [12.0, 13.9, 15.8, 17.5]) buhardilla('izq', z, 0.8, 0, VERDE2, OSC);
  buhardilla('der', 1.1, 0.55, 10.9, GRIS2, OSC);
  buhardilla('der', 3.0, 1.2, 10.9, GRIS2, OSC);
  buhardilla('der', 6.8, 1.6, 11.5, GRIS2, CLARO);
  buhardilla('der', 10.8, 1.5, 11.5, GRIS2, CLARO);
  buhardilla('der', 16.6, 0.9, 10.75, VERDE2, OSC);
  for (const x of [2.2, 5.3, 8.4]) buhardilla('fondo', x, 1.1, 19.0, VERDE2, OSC);

  // ---------- windows, four masonry storeys ----------
  const chica = { vidrio: VID, marco: OSC, grosor: 0.05, nx: 2, ny: 3 };
  const angosta = { vidrio: VID, marco: OSC, grosor: 0.05, ny: 2 };
  const lateral = { vidrio: VID, marco: OSC, grosor: 0.06, nx: 4 };
  const blanca = { vidrio: 0x59656a, marco: CLARO, grosor: 0.07, nx: 3 };
  for (let k = 0; k < 4; k++) {
    const y = k * H;
    // main facade: a small barred window on each side of the bay
    ventana('frente', 3.15, 3.65, y + 1.15, y + 2.2, 0, chica);
    ventana('frente', 8.85, 9.35, y + 1.15, y + 2.2, 0, chica);
    caja(3.1, 3.7, y + 1.07, y + 1.15, -0.07, 0.05, 'concreto', MURO2);
    caja(8.8, 9.4, y + 1.07, y + 1.15, -0.07, 0.05, 'concreto', MURO2);
    if (k > 0) {
      ventana('frente', 4.4, 5.65, y + 0.75, y + 2.2, BZ, { vidrio: VID, marco: CLARO, nx: 2 });
      ventana('frente', 6.3, 7.55, y + 0.75, y + 2.2, BZ, { vidrio: VID, marco: CLARO, nx: 2 });
    }
    // left side, front block: two wide columns
    ventana('izq', 0.75, 2.05, y + 0.6, y + 2.15, 0.3, lateral);
    ventana('izq', 3.2, 4.5, y + 0.6, y + 2.15, 0.3, lateral);
    // recess and rear block
    ventana('frente', 0.45, 0.9, y + 1.1, y + 2.1, 10.4, angosta);
    ventana('izq', 8.6, 9.4, y + 1.1, y + 2.1, 1.2, angosta);
    for (const z of [11.5, 13.4, 15.3])
      ventana('izq', z, z + 1.05, y + 0.6, y + 2.15, 0.1, { vidrio: VID, marco: OSC, grosor: 0.06, nx: 3 });
    ventana('izq', 17.3, 18.0, y + 1.1, y + 2.1, 0.1, angosta);
    // right side
    ventana('der', 0.85, 1.2, y + 0.95, y + 2.15, 10.4, angosta);
    ventana('der', 2.3, 3.8, y + 1.05, y + 2.15, 10.4, { vidrio: 0x4b565a, marco: 0x8b8a83, grosor: 0.06, nx: 3 });
    ventana('der', 5.6, 7.8, y + 0.45, y + 2.2, 11.4, blanca);
    ventana('der', 8.9, 10.7, y + 0.7, y + 2.2, 10.9, blanca);
    ventana('der', 11.7, 13.5, y + 0.7, y + 2.2, 10.9, blanca);
    ventana('der', 16.0, 17.3, y + 0.9, y + 2.15, 10.3, { vidrio: VID, marco: 0x8b8a83, nx: 2 });
    // back
    for (const x of [1.4, 4.5, 7.6])
      ventana('fondo', x, x + 1.6, y + 0.8, y + 2.15, 18.9, { vidrio: VID, marco: 0x8b8a83, nx: 2 });
  }

  // ---------- small facade elements ----------
  caja(0.36, 0.44, 0, 4.9, -0.08, 0.02, 'metal', 0xc9c7bf);     // corner pipe
  caja(8.32, 8.36, 2.7, 10.3, -0.04, 0.02, 'metal', 0x8d8c85);  // hanging cable
  caja(8.1, 10.42, 2.78, 2.82, -0.04, 0.02, 'liso', 0x4d7468);  // green cable
  caja(4.75, 5.05, 0.95, 1.3, -0.14, 0.02, 'metal', 0xa3a196);  // meter box

  // ---------- graffiti ----------
  const G = -0.02, G2 = -0.035;
  function trazo(x0, y0, x1, y1, w, c, z) {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', c);
  }
  // pink figure
  cuad([0.65, 1.0, G], [1.35, 1.0, G], [1.3, 2.1, G], [0.75, 2.1, G], 'liso', 0x9a6785);
  cuad([0.5, 0.25, G], [1.0, 0.25, G], [1.2, 1.0, G], [0.7, 1.0, G], 'liso', 0x8c5c7b);
  trazo(0.8, 1.35, 1.2, 1.35, 0.07, 0x4f3850, G2);
  trazo(0.88, 1.65, 0.88, 1.8, 0.08, 0x4f3850, G2);
  trazo(1.1, 1.65, 1.1, 1.8, 0.08, 0x4f3850, G2);
  // pale letters with dark green outline
  const letras = [
    [1.5, 0.5, 1.6, 1.9], [1.6, 1.9, 1.85, 1.1], [1.85, 1.1, 2.1, 1.9], [2.1, 1.9, 2.15, 0.5],
    [2.45, 0.5, 2.45, 1.9], [2.45, 1.15, 2.95, 1.9], [2.5, 1.2, 3.0, 0.55]
  ];
  for (const l of letras) trazo(l[0], l[1], l[2], l[3], 0.34, 0x2f4d45, G);
  for (const l of letras) trazo(l[0], l[1], l[2], l[3], 0.2, 0xb9c2bb, G2);
  // dark tag below the bay
  const tag = [
    [5.5, 0.5, 5.5, 1.7], [5.3, 1.65, 6.0, 1.65], [6.15, 0.5, 6.4, 1.6], [6.4, 1.6, 6.7, 0.5],
    [6.95, 0.5, 6.95, 1.6], [6.95, 1.5, 7.4, 1.1], [7.4, 1.1, 7.0, 0.8], [7.6, 0.5, 7.8, 1.5]
  ];
  for (const l of tag) trazo(l[0], l[1], l[2], l[3], 0.32, 0x2b2c33, G);
  for (const l of tag) trazo(l[0], l[1], l[2], l[3], 0.08, 0x8f929b, G2);

  // ---------- rooftop vents ----------
  caja(6.6, 6.75, 13.0, 13.55, 1.2, 1.35, 'metal', 0x8b8b86);
  caja(2.4, 3.0, 12.8, 13.4, 4.2, 4.8, 'concreto', 0x8d8a80);
  caja(5.0, 5.8, 12.85, 13.5, 14.0, 14.8, 'concreto', 0x8d8a80);
}
