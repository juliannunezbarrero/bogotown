export const medidas = { ancho: 15.9, fondo: 30.0, alto: 5.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e6, W2 = 0xd6d8da, EDGE = 0x8f9192, GR = 0x77787a, DARK = 0x4a4b4d;
  const TILE = 0xa8644c, GLASS = 0x6f7f86, WOOD = 0x4b3229, BAND = 0xc3cdd0;

  // ---------- walls ----------
  caja(0, 4.2, 0, 3.1, 0, 11.7, 'liso', W);            // left block, on the street line
  caja(4.2, 11.9, 0, 3.3, 2.8, 11.7, 'liso', W);       // recessed main body
  caja(0, 15.4, 0, 3.3, 11.7, 24.0, 'liso', W);        // wide wing
  caja(0, 14.0, 0, 3.3, 24.0, 29.6, 'liso', W);        // rear body

  // ---------- roof slabs with deep white fascias ----------
  const slab = (x0, x1, y0, y1, z0, z1) => {
    caja(x0, x1, y0, y1 - 0.06, z0, z1, 'liso', W2);
    caja(x0, x1, y1 - 0.06, y1, z0, z1, 'concreto', EDGE);
  };
  slab(0, 4.6, 3.1, 3.45, -0.6, 11.1);
  slab(4.1, 13.3, 3.3, 3.8, 1.0, 11.1);
  slab(0, 15.85, 3.3, 3.75, 11.1, 24.2);
  slab(0, 14.35, 3.3, 3.75, 24.2, 29.9);
  // stepped soffit under the main eave
  caja(4.2, 12.9, 3.2, 3.3, 1.5, 2.8, 'liso', W);
  caja(11.9, 12.9, 3.2, 3.3, 2.8, 11.1, 'liso', W);
  // small plate on the corner of the fascia
  pano('der', 1.3, 1.75, 3.42, 3.66, 13.315, 'metal', 0x6f8584);

  // ---------- low hipped clay tile roofs ----------
  const hip = (x0, x1, z0, z1, y0, y1, r) => {
    const zm = (z0 + z1) / 2, a = zm - 0.12, b = zm + 0.12, c = x0 + r, d = x1 - r;
    cuad([x0, y0, z0], [x1, y0, z0], [d, y1, a], [c, y1, a], 'ladrillo', TILE);
    cuad([x1, y0, z1], [x0, y0, z1], [c, y1, b], [d, y1, b], 'ladrillo', TILE);
    cuad([x0, y0, z1], [x0, y0, z0], [c, y1, a], [c, y1, b], 'ladrillo', TILE);
    cuad([x1, y0, z0], [x1, y0, z1], [d, y1, b], [d, y1, a], 'ladrillo', TILE);
    caja(c, d, y1 - 0.08, y1 + 0.05, a, b, 'ladrillo', 0x8f4f3c);
  };
  hip(0.3, 12.5, 0.5, 11.4, 3.44, 4.7, 4.2);
  hip(0.5, 15.3, 11.6, 23.8, 3.72, 4.75, 5);
  hip(0.5, 13.8, 24.4, 29.5, 3.72, 4.4, 2.5);

  // ---------- chimney ----------
  caja(9.9, 11.1, 3.5, 4.5, 4.2, 5.2, 'liso', W2);
  caja(9.8, 11.2, 4.5, 4.62, 4.1, 5.3, 'concreto', 0xa9a9a6);
  caja(10.1, 10.9, 4.62, 4.88, 4.4, 5.0, 'concreto', DARK);
  caja(9.9, 11.1, 4.88, 4.98, 4.2, 5.2, 'concreto', 0x66625e);
  caja(10.2, 10.8, 4.98, 5.12, 4.45, 4.95, 'concreto', 0x55514d);

  // frosted horizontal bands on the glazing
  const bandsF = (a0, a1, y0, y1, p, n) => {
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * (i + 0.5) / n;
      pano('frente', a0, a1, y - 0.035, y + 0.035, p - 0.045, 'liso', BAND);
    }
  };

  // ---------- left block: framed window over projecting pedestal ----------
  caja(0.75, 3.25, 0, 1.22, -0.3, 0, 'liso', W);
  caja(0.68, 3.32, 1.22, 1.32, -0.38, 0, 'concreto', 0xb9bab9);
  caja(0.68, 3.32, 2.88, 3.02, -0.4, 0, 'concreto', 0xc6c7c6);
  ventana('frente', 0.8, 3.2, 1.32, 2.88, 0, {vidrio: GLASS, marco: 0xb5b8b9, nx: 2, ny: 1});
  bandsF(0.9, 3.1, 1.75, 2.75, 0, 5);
  caja(0, 0.75, 0, 0.18, -0.03, 0, 'concreto', GR);
  caja(3.25, 4.2, 0, 0.18, -0.03, 0, 'concreto', GR);

  // ---------- terrace ----------
  caja(5.6, 13.3, 0, 0.5, 1.0, 8.6, 'concreto', 0x6b6a67);   // recessed base
  caja(5.3, 13.85, 0.5, 0.75, 0.5, 8.9, 'concreto', 0xb7b6b1); // floor slab
  // front parapet / planter, stepped outwards towards the top
  caja(5.3, 13.85, 0.5, 0.78, 0.45, 0.7, 'liso', W2);
  caja(5.25, 13.95, 0.78, 1.38, 0.32, 0.55, 'liso', W);
  caja(5.2, 14.03, 1.38, 1.46, 0.26, 0.62, 'concreto', 0xa3a39f);
  caja(5.25, 13.4, 0.75, 1.32, 1.0, 1.12, 'liso', W);
  techo(5.25, 13.4, 0.55, 1.0, 1.28, 'concreto', 0x5b4b38);
  caja(5.25, 5.4, 0.75, 1.38, 0.55, 1.12, 'liso', W);
  // right side
  caja(13.6, 13.9, 0.5, 0.78, 0.5, 8.9, 'liso', W2);
  caja(13.75, 13.98, 0.78, 1.38, 0.32, 8.95, 'liso', W);
  caja(13.68, 14.05, 1.38, 1.46, 0.26, 9.0, 'concreto', 0xa3a39f);
  caja(13.15, 13.27, 0.75, 1.32, 1.12, 8.95, 'liso', W);
  techo(13.27, 13.75, 0.55, 8.95, 1.28, 'concreto', 0x5b4b38);
  caja(11.9, 13.98, 0.5, 1.38, 8.83, 8.95, 'liso', W);
  // low planting in the planters
  for (let i = 0; i < 5; i++) {
    const x = 9.6 + i * 0.75;
    caja(x, x + 0.45, 1.25, 1.55 + (i % 3) * 0.08, 0.66, 0.95, 'liso', i % 2 ? 0x5d6b3a : 0x4b5b30);
  }
  for (let i = 0; i < 5; i++) {
    const z = 1.6 + i * 1.3;
    caja(13.32, 13.66, 1.25, 1.55 + (i % 2) * 0.2, z, z + 0.55, 'liso', i % 2 ? 0x66733f : 0x4b5b30);
  }
  // steps and railing between the block and the terrace
  caja(4.2, 5.3, 0, 0.25, 0.7, 2.8, 'concreto', 0xa9a8a3);
  caja(4.2, 5.3, 0.25, 0.5, 1.05, 2.8, 'concreto', 0xa9a8a3);
  caja(4.2, 5.6, 0.5, 0.75, 1.4, 2.8, 'concreto', 0xb7b6b1);
  baranda('frente', 4.25, 5.28, 0.75, 1.45, {alto: 0.75, color: 0xc9cbcc, cada: 0.34});

  // benches against the main wall
  const bench = (x) => {
    caja(x, x + 1.25, 1.13, 1.2, 2.2, 2.65, 'liso', WOOD);
    caja(x, x + 1.25, 1.27, 1.42, 2.65, 2.7, 'liso', WOOD);
    caja(x, x + 1.25, 1.47, 1.62, 2.65, 2.7, 'liso', WOOD);
    caja(x + 0.08, x + 0.14, 0.75, 1.62, 2.24, 2.72, 'metal', 0x2d2d2e);
    caja(x + 1.11, x + 1.17, 0.75, 1.62, 2.24, 2.72, 'metal', 0x2d2d2e);
  };
  bench(5.65); bench(7.1);
  caja(10.95, 11.75, 1.13, 1.2, 2.25, 2.65, 'liso', WOOD);
  caja(10.95, 11.75, 1.27, 1.6, 2.65, 2.7, 'liso', WOOD);
  caja(11.0, 11.06, 0.75, 1.6, 2.28, 2.72, 'metal', 0x2d2d2e);
  caja(11.64, 11.7, 0.75, 1.6, 2.28, 2.72, 'metal', 0x2d2d2e);

  // ---------- recessed main wall ----------
  ventana('frente', 4.45, 5.5, 1.3, 2.95, 2.8, {vidrio: GLASS, marco: 0x9da1a3});
  bandsF(4.54, 5.41, 1.6, 2.85, 2.8, 5);
  aviso('frente', 8.12, 8.42, 1.95, 2.12, 2.78, 'SALIDA', {fondo: 0x1f8a5a, tinta: 0xffffff});

  // projecting glazed bay with the sale signs
  caja(8.6, 10.8, 0.75, 2.78, 2.2, 2.8, 'liso', W);
  caja(8.52, 10.88, 2.78, 2.9, 2.12, 2.8, 'liso', W);
  pano('frente', 8.55, 10.85, 2.92, 3.18, 2.785, 'vidrio', 0x2f3638);
  caja(9.67, 9.73, 2.9, 3.2, 2.74, 2.8, 'liso', W2);
  ventana('frente', 8.68, 10.72, 0.8, 2.72, 2.2, {vidrio: GLASS, marco: 0xe8e9ea, nx: 2, ny: 1});
  ventana('der', 2.25, 2.75, 0.8, 2.72, 10.8, {vidrio: GLASS, marco: 0xe8e9ea});
  ventana('izq', 2.25, 2.75, 0.8, 2.72, 8.6, {vidrio: GLASS, marco: 0xe8e9ea});
  bandsF(8.78, 10.62, 0.95, 2.6, 2.2, 7);
  caja(9.1, 10.3, 1.88, 2.68, 2.11, 2.2, 'liso', 0xe9e7e2);
  aviso('frente', 9.1, 10.3, 2.32, 2.68, 2.1, 'SE VENDE', {fondo: 0xd9d3c8, tinta: 0xe0662b});
  aviso('frente', 9.1, 10.3, 1.88, 2.32, 2.1, '312 364 1890', {fondo: 0xeceae5, tinta: 0x2a2a2c});
  caja(9.3, 10.1, 1.35, 1.88, 2.11, 2.2, 'liso', 0xf0eeee);
  aviso('frente', 9.3, 10.1, 1.56, 1.88, 2.1, 'SE VENDE', {fondo: 0xf3f1f1, tinta: 0xc8283c});
  aviso('frente', 9.3, 10.1, 1.35, 1.56, 2.1, 'TEL 312 364 1890', {fondo: 0xf3f1f1, tinta: 0x333344});

  // ---------- right side of main body: tall glazed door ----------
  ventana('der', 6.3, 8.3, 0.78, 2.45, 11.9, {vidrio: GLASS, marco: 0xdfe1e2, nx: 3, ny: 1});
  ventana('der', 6.3, 8.3, 2.5, 3.18, 11.9, {vidrio: 0x3d4649, marco: 0xdfe1e2, nx: 5, ny: 1});
  caja(11.97, 12.0, 1.55, 1.85, 7.25, 7.29, 'metal', 0x9a9c9e);
  caja(11.9, 11.97, 1.55, 1.6, 7.25, 7.29, 'metal', 0x9a9c9e);
  caja(12.55, 12.65, 0.75, 3.2, 8.4, 8.5, 'liso', W);  // slim white post

  // ---------- wing facing the street ----------
  ventana('frente', 14.45, 15.25, 1.7, 3.1, 11.7, {vidrio: GLASS, marco: 0xd9dbdc, nx: 1, ny: 5});
  caja(11.9, 15.4, 0, 0.2, 11.66, 11.7, 'concreto', GR);

  // ---------- right side of the wing and rear (inferred) ----------
  rejilla(12.4, 23.4, 1.2, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 15.4, {vidrio: GLASS, marco: 0xd9dbdc, nx: 2, ny: 1});
    caja(15.4, 15.5, y0 - 0.1, y0, a0 - 0.05, a1 + 0.05, 'concreto', 0xb9bab9);
  }, {margenX: 0.55, margenY: 0});
  caja(15.4, 15.43, 0, 0.2, 11.7, 24.0, 'concreto', GR);
  ventana('der', 25.2, 26.6, 1.2, 2.7, 14.0, {vidrio: GLASS, marco: 0xd9dbdc, nx: 2, ny: 1});
  caja(14.0, 14.05, 0, 2.2, 27.4, 28.4, 'metal', 0x8d9193);
  caja(14.0, 14.03, 0, 0.2, 24.0, 27.4, 'concreto', GR);

  // ---------- back ----------
  rejilla(0.8, 13.2, 1.2, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29.6, {vidrio: GLASS, marco: 0xd9dbdc, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
  caja(0, 14.0, 0, 0.2, 29.6, 29.63, 'concreto', GR);
}
