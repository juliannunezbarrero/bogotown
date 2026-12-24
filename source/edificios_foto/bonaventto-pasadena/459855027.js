export const medidas = { ancho: 8.9, fondo: 23.7, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, LADR = 0xa8603f, REJA = 0x3b464c, HIERRO = 0xf0efeb;
  const XI = 0.12, XM = 4.69, XD = 8.88;
  const ZC = 9.0, YC = 5.795;
  // roof height at a given depth (front slope / back slope)
  const yr = z => z <= ZC ? 2.6 + 0.45 * (z - 1.9) : YC - 0.391 * (z - ZC);

  // ---------- MASSING ----------
  // left wing, single storey front with long roof
  caja(XI, XM, 0, 2.6, 2.2, 16.35, 'liso', BLANCO);
  // right wing, two storeys, set back
  caja(XM, XD, 0, 4.95, 7.2, 10.8, 'liso', BLANCO);
  caja(XM, XD, 0, 2.6, 10.8, 23.55, 'liso', 0xdedcd6);
  // slightly projecting bay with the large window
  caja(6.2, XD, 0, 4.83, 6.95, 7.25, 'liso', BLANCO);

  // gable walls below the roof
  const hastial = (x, z0) => {
    cuad([x, 2.58, z0], [x, 2.58, ZC], [x, YC, ZC], [x, yr(z0), z0], 'liso', BLANCO);
    cuad([x, 2.58, ZC], [x, 2.58, 16.35], [x, yr(16.35), 16.35], [x, YC, ZC], 'liso', BLANCO);
  };
  hastial(XI, 2.2);
  hastial(XM, 2.2);
  hastial(XD, 6.95);
  pano('frente', XI, XM, 2.55, yr(2.2), 2.2, 'liso', BLANCO);
  pano('frente', XM, 6.2, 4.9, yr(7.2), 7.2, 'liso', BLANCO);
  pano('fondo', XI, XM, 2.55, yr(16.35), 16.35, 'liso', BLANCO);

  // ---------- CORRUGATED ROOF ----------
  const onda = (x0, x1, za, zb, paso, filas, color) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let f = 0; f < filas; f++) {
      const z0 = za + (zb - za) * f / filas, z1 = za + (zb - za) * (f + 1) / filas;
      const y0 = yr(z0) + 0.035, y1 = yr(z1) + 0.01;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * w, m = a + w / 2, b = a + w;
        const c = color(a, f, i);
        cuad([a, y0, z0], [m, y0 + 0.05, z0], [m, y1 + 0.05, z1], [a, y1, z1], 'liso', c[0]);
        cuad([m, y0 + 0.05, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.05, z1], 'liso', c[1]);
      }
    }
  };
  const verdes = [[0x868d68, 0x656d4b], [0x7b8559, 0x5d6644], [0x90917a, 0x6c6e58]];
  const grises = [[0x88827a, 0x68635d], [0x7f7972, 0x625d57], [0x8d8880, 0x6c6862]];
  const claros = [[0xa3a39d, 0x7f807c], [0x999a95, 0x787975]];
  onda(XI, XM, 1.8, ZC, 0.2, 5, (x, f, i) => x < 2.35 ? verdes[(f * 2 + (i >> 2)) % 3] : grises[(f + (i >> 2)) % 3]);
  onda(XM, XD, 6.6, ZC, 0.2, 2, (x, f, i) => claros[(f + (i >> 2)) % 2]);
  onda(XI, XD, ZC, 16.45, 0.3, 2, (x, f, i) => x < XM ? grises[(f + (i >> 2)) % 3] : claros[f % 2]);
  // ridge cap
  inclinado(XI, XD, YC - 0.02, ZC - 0.2, YC + 0.09, ZC, 'liso', 0x8a8a80);
  inclinado(XI, XD, YC + 0.09, ZC, YC - 0.02, ZC + 0.2, 'liso', 0x8a8a80);
  // eave gutter of the upper storey
  caja(XM, XD, yr(6.6) - 0.1, yr(6.6) + 0.03, 6.55, 6.66, 'metal', 0xb9bab6);
  cuad([XM, yr(6.6) - 0.04, 6.6], [XD, yr(6.6) - 0.04, 6.6], [XD, yr(7.2) - 0.04, 7.2], [XM, yr(7.2) - 0.04, 7.2], 'liso', 0xd8d7d2);

  // low rear roof of the right wing
  inclinado(XM, XD, yr(16.4), 16.4, 2.62, 23.6, 'liso', 0x8f8f8a);
  cuad([XM, 2.58, 16.35], [XM, 2.58, 23.55], [XM, 2.62, 23.55], [XM, yr(16.4), 16.35], 'liso', BLANCO);
  cuad([XD, 2.58, 16.35], [XD, 2.58, 23.55], [XD, 2.62, 23.55], [XD, yr(16.4), 16.35], 'liso', BLANCO);

  // white sloping parapet closing the right edge of the long roof
  {
    const a = 4.55, b = XM, z0 = 1.85, z1 = 7.2, h = 0.17;
    cuad([a, yr(z0) + h, z0], [b, yr(z0) + h, z0], [b, yr(z1) + h, z1], [a, yr(z1) + h, z1], 'liso', 0xf1f0ec);
    for (const x of [a, b])
      cuad([x, yr(z0) - 0.05, z0], [x, yr(z1) - 0.05, z1], [x, yr(z1) + h, z1], [x, yr(z0) + h, z0], 'liso', BLANCO);
    pano('frente', a, b, yr(z0) - 0.05, yr(z0) + h, z0, 'liso', BLANCO);
  }

  // ---------- CLAY TILES ----------
  const barro = [0xb0694a, 0x9a5638, 0xbd7a58, 0x8a5540, 0xa9765c];
  // row of barrel tiles; eje 'x' or 'z', from depth d0 (y0) to depth d1 (y1)
  const tejas = (eje, a0, a1, d0, y0, d1, y1, k) => {
    const n = Math.max(1, Math.round((a1 - a0) / 0.23)), w = (a1 - a0) / n;
    const P = (a, y, d) => eje === 'x' ? [a, y, d] : [d, y, a];
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w, b = a + w, p = a + w * 0.27, q = a + w * 0.73, h = 0.085;
      const c = barro[(i * 3 + k + (i >> 2)) % 5];
      cuad(P(a, y0, d0), P(p, y0 + h, d0), P(p, y1 + h, d1), P(a, y1, d1), 'liso', c);
      cuad(P(p, y0 + h, d0), P(q, y0 + h, d0), P(q, y1 + h, d1), P(p, y1 + h, d1), 'liso', c);
      cuad(P(q, y0 + h, d0), P(b, y0, d0), P(b, y1, d1), P(q, y1 + h, d1), 'liso', c);
      cuad(P(a, y0, d0), P(b, y0, d0), P(q, y0 + h, d0), P(p, y0 + h, d0), 'liso', 0x6d402d);
    }
  };
  const albardilla = (eje, a0, a1, c, y) => {
    tejas(eje, a0, a1, c - 0.24, y - 0.04, c, y + 0.1, 0);
    tejas(eje, a0, a1, c + 0.24, y - 0.04, c, y + 0.1, 2);
  };

  // ---------- DORMER ----------
  caja(0.55, 2.0, 3.3, 4.38, 4.2, 6.0, 'liso', BLANCO);
  tejas('x', 0.45, 2.1, 4.0, 4.36, 6.15, 4.55, 1);
  caja(0.5, 2.05, 4.3, 4.38, 4.08, 4.25, 'liso', 0x8a5540);
  ventana('frente', 1.42, 1.82, 3.95, 4.22, 4.2, {vidrio: 0x2b3033, marco: 0x6b5a4c, grosor: 0.04});

  // ---------- BRICK FRONT, LEFT WING ----------
  pano('frente', XI, XM, 0, 2.5, 2.185, 'ladrillo', LADR);
  caja(XI, XM, 2.42, 2.56, 2.08, 2.2, 'liso', 0x5b4a40);
  ventana('frente', 0.4, 1.95, 0.8, 2.1, 2.18, {vidrio: 0x9aa3a8, marco: 0x4a5256, nx: 4, ny: 1});
  caja(0.32, 2.03, 0.68, 0.8, 2.05, 2.2, 'ladrillo', 0x94523a);
  for (let i = 0; i <= 10; i++) {
    const x = 0.42 + i * 0.149;
    caja(x, x + 0.018, 0.78, 2.12, 2.08, 2.1, 'metal', 0xd9dad8);
  }
  caja(0.4, 1.95, 0.78, 0.8, 2.08, 2.2, 'metal', 0xd9dad8);
  caja(0.4, 1.95, 2.1, 2.12, 2.08, 2.2, 'metal', 0xd9dad8);
  caja(3.0, 3.95, 0, 2.15, 2.13, 2.2, 'liso', 0xe2e0da);
  caja(3.07, 3.88, 0, 2.08, 2.1, 2.2, 'liso', 0x5e4030);

  // ---------- UPPER STOREY, RIGHT WING ----------
  ventana('frente', 5.1, 5.95, 3.55, 4.25, 7.2, {vidrio: 0x59636a, marco: 0xf2f2ee, nx: 3, ny: 1});
  caja(5.03, 6.02, 3.45, 3.53, 7.08, 7.2, 'liso', 0xf2f1ed);
  ventana('frente', 6.65, 8.5, 3.3, 4.4, 6.95, {vidrio: 0x77828a, marco: 0xd8d9d6, nx: 4, ny: 1});
  caja(6.57, 8.58, 3.19, 3.28, 6.82, 6.95, 'liso', 0xf2f1ed);
  caja(XM, 6.2, 2.62, 2.72, 7.12, 7.2, 'liso', 0xd5d3cd);
  caja(6.2, XD, 2.62, 2.72, 6.87, 6.95, 'liso', 0xd5d3cd);
  // downpipe at the bay corner
  caja(6.12, 6.19, 0, 4.75, 7.1, 7.2, 'metal', 0xdadad6);
  // ground floor behind the garden wall
  ventana('frente', 6.65, 8.5, 0.8, 2.1, 6.95, {vidrio: 0x5d686d, marco: 0xe8e8e4, nx: 4, ny: 1});
  caja(5.0, 5.95, 0, 2.15, 7.13, 7.2, 'liso', 0x5e4030);

  // ---------- GARDENS ----------
  caja(XI, 4.5, 0, 0.05, 0.42, 2.2, 'liso', 0x65813c);
  caja(2.95, 4.0, 0, 0.07, 0.5, 2.2, 'concreto', 0xa5a096);
  caja(XM, XD, 0, 0.05, 5.4, 7.2, 'liso', 0x65813c);

  // ---------- STUCCO WALLS WITH TILE COPING ----------
  const reja = (x0, x1, y0, y1, z) => {
    const n = Math.round((x1 - x0) / 0.14), w = (x1 - x0) / n;
    const t = 0.018;
    for (let i = 0; i < n; i++) {
      const x = x0 + (i + 0.5) * w;
      caja(x - t / 2, x + t / 2, y0, y1, z, z + t, 'metal', HIERRO);
      // scrolled ends
      caja(x, x + 0.07, y1 - 0.05, y1 - 0.03, z, z + t, 'metal', HIERRO);
      caja(x + 0.055, x + 0.073, y1 - 0.15, y1 - 0.03, z, z + t, 'metal', HIERRO);
      caja(x, x + 0.07, y1 - 0.16, y1 - 0.14, z, z + t, 'metal', HIERRO);
      caja(x - 0.07, x, y0 + 0.03, y0 + 0.05, z, z + t, 'metal', HIERRO);
      caja(x - 0.073, x - 0.055, y0 + 0.03, y0 + 0.15, z, z + t, 'metal', HIERRO);
      caja(x - 0.07, x, y0 + 0.14, y0 + 0.16, z, z + t, 'metal', HIERRO);
    }
    caja(x0, x1, y0 + 0.2, y0 + 0.22, z, z + t, 'metal', HIERRO);
    caja(x0, x1, y1 - 0.22, y1 - 0.2, z, z + t, 'metal', HIERRO);
  };
  const muro = (x0, x1, z0, z1, h, v0, v1) => {
    const y0 = 0.55, y1 = 1.35;
    caja(x0, x1, 0, y0, z0, z1, 'concreto', 0xe6e5e1);
    caja(x0, x1, y1, h, z0, z1, 'concreto', 0xefeeea);
    caja(x0, v0, y0, y1, z0, z1, 'concreto', 0xefeeea);
    caja(v1, x1, y0, y1, z0, z1, 'concreto', 0xefeeea);
    reja(v0, v1, y0, y1, z0 + 0.03);
    albardilla('x', x0, x1, (z0 + z1) / 2, h);
  };
  muro(2.6, 4.55, 0.3, 0.5, 2.4, 3.05, 4.25);
  muro(4.35, XD, 5.27, 5.47, 2.4, 5.4, 8.3);
  // return along the step in the lot, up to the house front
  caja(4.35, 4.55, 0, 2.4, 0.5, 2.2, 'concreto', 0xe9e8e4);
  albardilla('z', 0.5, 1.75, 4.45, 2.4);
  // side wall of the right garden
  caja(8.7, XD, 0, 2.4, 5.47, 6.95, 'concreto', 0xe3e2de);

  // short stucco pier behind the gate, with the meter box
  caja(2.05, 2.6, 0, 2.25, 0.62, 0.85, 'concreto', 0xe9e8e4);
  caja(2.5, 2.62, 0, 2.25, 0.45, 0.85, 'concreto', 0xe9e8e4);
  albardilla('x', 2.05, 2.62, 0.73, 2.25);
  caja(2.2, 2.45, 0.95, 1.35, 0.54, 0.62, 'metal', 0xb9bcba);
  caja(2.25, 2.4, 1.1, 1.29, 0.52, 0.55, 'vidrio', 0x3a4145);

  // two galvanised service masts
  for (const x of [2.12, 2.42]) {
    caja(x, x + 0.05, 0, 4.25, 0.56, 0.62, 'metal', 0xa3a9ad);
    caja(x - 0.02, x + 0.07, 4.22, 4.32, 0.54, 0.64, 'metal', 0xc8cbcc);
    caja(x + 0.03, x + 0.16, 4.2, 4.24, 0.57, 0.6, 'metal', 0x2a2d2f);
  }

  // ---------- STEEL FENCE AND GATE ----------
  const zf = 0.36;
  caja(XI, 2.5, 0, 0.12, zf - 0.04, zf + 0.1, 'concreto', 0xa9a59c);
  caja(XI, 2.5, 0.2, 0.26, zf, zf + 0.04, 'metal', REJA);
  caja(XI, 2.5, 1.98, 2.05, zf, zf + 0.04, 'metal', REJA);
  caja(2.47, 2.6, 0, 2.08, zf - 0.03, zf + 0.09, 'metal', REJA);
  caja(XI, XI + 0.07, 0, 2.3, zf - 0.02, zf + 0.06, 'metal', REJA);
  caja(1.3, 1.36, 0, 2.05, zf - 0.02, zf + 0.06, 'metal', REJA);
  for (let i = 0; i < 17; i++) {
    const x = 0.25 + i * 0.13;
    caja(x, x + 0.025, 0.1, 2.36, zf + 0.005, zf + 0.03, 'metal', REJA);
    caja(x - 0.014, x + 0.039, 2.33, 2.4, zf - 0.01, zf + 0.045, 'metal', REJA);
  }

  // ---------- SATELLITE DISH ----------
  {
    const cx = 4.0, cy = 5.82, cz = 7.92, r = 0.34;
    caja(cx - 0.025, cx + 0.025, 5.2, 5.84, 7.9, 7.96, 'metal', 0x8b8f8e);
    const p = [];
    for (let i = 0; i <= 8; i++) {
      const t = i * Math.PI / 4;
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), cz + 0.1 * Math.sin(t)]);
    }
    for (let i = 0; i < 8; i += 2)
      cuad([cx, cy, cz], p[i], p[i + 1], p[i + 2], 'metal', 0x858a87);
    caja(cx - 0.015, cx + 0.015, cy - 0.02, cy + 0.02, cz - 0.3, cz + 0.02, 'metal', 0x6e7372);
  }

  // ---------- REAR AND PATIO OPENINGS ----------
  ventana('fondo', 0.7, 2.1, 0.9, 2.1, 16.35, {vidrio: 0x59636a, marco: 0xe8e8e4, nx: 2, ny: 1});
  caja(3.0, 3.85, 0, 2.1, 16.33, 16.41, 'liso', 0x6a5140);
  ventana('fondo', 5.3, 6.7, 0.9, 2.1, 23.55, {vidrio: 0x59636a, marco: 0xe8e8e4, nx: 2, ny: 1});
  caja(7.4, 8.25, 0, 2.1, 23.53, 23.61, 'liso', 0x6a5140);
}
