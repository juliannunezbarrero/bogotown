export const medidas = { ancho: 18.0, fondo: 24.8, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdfe1e4, BL2 = 0xd3d6da, BANDA = 0xd6d9de, AZUL = 0x2748a8, JUNTA = 0xa4a8ad;
  const GRIS = 0x8f9294, MARCO = 0xf0f0ec, VID = 0x9aa4a8, NEGRO = 0x1f1f22, LOGO = 0x5f9fc0;

  // ---------- Two-storey main volume, set back behind the front wall ----------
  caja(0.02, 15.5, 0, 6.25, 6, 13.95, 'liso', BL);
  // blue fascia / eaves slab
  caja(0.02, 15.7, 6.2, 6.6, 5.4, 13.98, 'liso', AZUL);
  // low-pitched light roof rising to the back
  inclinado(0.02, 15.7, 6.64, 5.4, 7.2, 13.98, 'metal', 0xc9ccce);
  cuad([0.02, 6.6, 5.4], [0.02, 6.6, 13.98], [0.02, 7.2, 13.98], [0.02, 6.64, 5.4], 'liso', BL);
  cuad([15.7, 6.6, 5.4], [15.7, 6.6, 13.98], [15.7, 7.2, 13.98], [15.7, 6.64, 5.4], 'liso', BL);
  cuad([0.02, 6.6, 13.98], [15.7, 6.6, 13.98], [15.7, 7.2, 13.98], [0.02, 7.2, 13.98], 'liso', BL);
  caja(15.52, 15.62, 3.1, 6.2, 6.1, 6.2, 'metal', 0xc4c7ca); // downpipe
  caja(15.45, 15.56, 3.1, 6.2, 6.08, 6.22, 'metal', 0xc4c7ca);

  // ---------- Low volumes ----------
  caja(7.6, 17.9, 0, 3.2, 0.25, 6.05, 'liso', BL2);
  techo(7.6, 17.9, 0.25, 6.0, 3.22, 'concreto', GRIS);
  caja(15.45, 17.86, 0, 3.2, 6, 14, 'liso', BL2);
  techo(15.5, 17.86, 6, 14, 3.22, 'concreto', GRIS);
  // rear single-storey wing
  caja(8.68, 17.78, 0, 3.4, 13.9, 24.6, 'liso', BL2);
  techo(8.75, 17.7, 14, 24.5, 3.42, 'concreto', GRIS);
  caja(8.68, 17.78, 3.4, 3.65, 24.4, 24.6, 'liso', BL);
  caja(8.68, 8.86, 3.4, 3.65, 14, 24.4, 'liso', BL);
  caja(17.6, 17.78, 3.4, 3.65, 14, 24.4, 'liso', BL);
  // entrance patio on the left, open to the sky
  caja(0.02, 7.65, 0, 0.1, 0.2, 6.05, 'concreto', 0xa39c92);
  caja(0.02, 0.2, 0, 3.8, 0.2, 6.05, 'liso', BL);
  caja(17.7, 17.9, 3.2, 3.8, 0.2, 6, 'liso', BL);

  // ---------- Street wall ----------
  caja(0.02, 5.5, 0, 2.75, 0, 0.28, 'liso', BL);
  caja(7.0, 17.95, 0, 2.75, 0, 0.28, 'liso', BL);
  caja(0.02, 17.95, 2.72, 3.8, -0.14, 0.28, 'liso', BANDA);
  caja(0.02, 5.5, 0, 0.12, -0.03, 0.05, 'concreto', 0xaaa9a5);
  caja(7.0, 9.0, 0, 0.12, -0.03, 0.05, 'concreto', 0xaaa9a5);

  // white barred gate, recessed in the opening
  caja(5.5, 7.0, 0, 0.12, 0.05, 0.28, 'concreto', 0x98948c);
  for (let i = 0; i <= 11; i++) {
    const x = 5.53 + i * 0.127;
    caja(x, x + 0.045, 0.1, 2.74, 0.14, 0.185, 'metal', 0xf0f0ee);
  }
  for (const y of [0.18, 0.95, 2.6]) caja(5.5, 7.0, y, y + 0.07, 0.13, 0.195, 'metal', 0xf0f0ee);
  caja(5.42, 5.5, 0, 2.72, -0.05, 0.05, 'liso', BL2);
  caja(7.0, 7.08, 0, 2.72, -0.05, 0.05, 'liso', BL2);

  // door and garage panels to the left of the gate
  for (const [a, b] of [[0.35, 2.25], [2.3, 4.2]]) {
    caja(a, b, 0.05, 2.6, -0.035, 0.05, 'metal', 0xe4e6e8);
    pano('frente', a + 0.93, a + 0.96, 0.05, 2.6, -0.045, 'liso', JUNTA);
  }
  caja(4.24, 4.3, 0, 2.72, -0.05, 0.05, 'liso', JUNTA);
  // intercoms
  caja(5.13, 5.23, 1.75, 1.98, -0.05, 0.05, 'metal', 0x55585c);
  caja(4.78, 4.88, 1.75, 1.98, -0.05, 0.05, 'metal', 0x55585c);

  // panels to the right of the poster
  const px = [12.38, 13.42, 14.62, 15.82, 16.9, 17.85];
  for (let i = 0; i < px.length - 1; i++) {
    caja(px[i] + 0.03, px[i + 1] - 0.03, 0.1, 2.66, -0.035, 0.05, 'metal', i % 2 ? 0xd9dce0 : 0xe0e2e5);
  }
  for (const x of px) pano('frente', x - 0.03, x + 0.03, 0, 2.72, -0.01, 'liso', JUNTA);

  // ---------- Advertising window ----------
  caja(8.92, 12.3, 0.05, 0.36, -0.06, 0.05, 'liso', 0xd2cfc3);
  caja(8.9, 12.32, 0, 0.07, -0.08, 0.05, 'metal', 0xa58a52);
  caja(8.9, 8.97, 0, 2.72, -0.07, 0.05, 'metal', 0xc3c6c8);
  caja(12.22, 12.3, 0, 2.72, -0.07, 0.05, 'metal', 0xc3c6c8);
  caja(8.97, 12.22, 0.36, 2.72, -0.03, 0.05, 'liso', 0xb4c48e);
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  pano('frente', 11.0, 12.22, 0.36, 2.72, -0.034, 'liso', 0xa5b985);
  // figure: torso, shoulders and arms
  const P1 = 0xd9dba4, P2 = 0xc8cc90;
  q([9.75, 2.7], [11.05, 2.7], [10.95, 2.05], [9.65, 2.0], -0.04, P1);
  q([9.65, 2.0], [10.95, 2.05], [10.72, 1.35], [9.92, 1.35], -0.04, P1);
  q([9.92, 1.35], [10.72, 1.35], [10.95, 0.72], [9.88, 0.72], -0.04, P1);
  q([9.88, 0.72], [10.95, 0.72], [10.72, 0.38], [10.25, 0.38], -0.04, P2);
  q([9.75, 2.7], [9.95, 2.45], [9.62, 1.85], [9.4, 1.95], -0.046, P2);
  q([9.4, 1.95], [9.55, 1.75], [10.6, 2.15], [10.5, 2.35], -0.046, P2);
  q([10.35, 2.15], [10.45, 1.92], [11.9, 1.98], [11.75, 2.2], -0.05, 0xe0dfae);
  q([11.15, 2.62], [11.4, 2.55], [11.95, 2.05], [11.7, 2.05], -0.046, P2);
  q([9.9, 2.71], [10.75, 2.71], [10.6, 2.55], [10.1, 2.52], -0.05, 0x7a3b26);
  aviso('frente', 9.03, 9.68, 2.46, 2.66, -0.055, 'SILIMED', {fondo: 0xb4c48e, tinta: 0x3a3f35});
  aviso('frente', 10.98, 12.1, 1.22, 1.37, -0.05, '¡Sueña tu cuerpo y hazlo realidad!', {fondo: 0xa5b985, tinta: 0x2f3a2a});
  aviso('frente', 11.38, 12.1, 0.8, 0.95, -0.05, 'CAMILO TORRES', {fondo: 0xa5b985, tinta: 0x55604a});

  // address plates
  aviso('frente', 7.15, 7.8, 2.27, 2.69, -0.03, 'Ac 127 No 17A 91', {fondo: 0x1f7a55, tinta: 0xffffff});
  aviso('frente', 7.92, 8.17, 2.57, 2.69, -0.03, '17-91', {fondo: 0x3a3020, tinta: 0xe8d9a0});
  caja(7.84, 8.17, 2.23, 2.31, -0.04, 0.05, 'liso', 0xa8703c);

  // ---------- Clinic sign on the band ----------
  aviso('frente', 7.28, 13.35, 3.09, 3.76, -0.16, 'Clínica InterCirugías', {fondo: BANDA, tinta: NEGRO});
  aviso('frente', 7.48, 12.42, 2.79, 3.06, -0.16, 'CIRUGÍA PLÁSTICA ESTÉTICA RECONSTRUCTIVA', {fondo: BANDA, tinta: 0x2a2a2e});
  // "C" logo ring, opening to the right, slightly above the wall top
  const cx = 6.68, cy = 3.42, n = 18, t0 = 0.75, t1 = 5.35;
  const pt = (t, r, z) => [cx + Math.cos(t) * r, cy + Math.sin(t) * r * 1.02, z];
  const inner = (i) => 0.55 - 0.05 - 0.15 * Math.sin(Math.PI * i / n);
  for (let i = 0; i < n; i++) {
    const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
    cuad(pt(a, 0.56, -0.2), pt(b, 0.56, -0.2), pt(b, inner(i + 1), -0.2), pt(a, inner(i), -0.2), 'liso', LOGO);
    cuad(pt(a, 0.56, -0.2), pt(b, 0.56, -0.2), pt(b, 0.56, -0.13), pt(a, 0.56, -0.13), 'liso', 0x3f7391);
  }
  // "i" stem, foot and dot
  caja(6.7, 6.84, 2.95, 3.6, -0.21, -0.12, 'liso', LOGO);
  cuad([6.7, 3.0, -0.21], [6.84, 3.05, -0.21], [7.16, 3.28, -0.21], [7.1, 3.14, -0.21], 'liso', LOGO);
  cuad([6.55, 3.6, -0.21], [6.84, 3.6, -0.21], [6.84, 3.5, -0.21], [6.6, 3.52, -0.21], 'liso', LOGO);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4, m = (a + b) / 2;
    const d = (t, r) => [6.77 + Math.cos(t) * r, 3.72 + Math.sin(t) * r, -0.215];
    cuad([6.77, 3.72, -0.215], d(a, 0.09), d(m, 0.09), d(b, 0.09), 'liso', NEGRO);
  }

  // floodlight and pole on top of the wall
  caja(10.28, 10.33, 3.78, 4.12, 0.05, 0.1, 'metal', NEGRO);
  caja(10.14, 10.47, 3.95, 4.17, -0.02, 0.12, 'metal', NEGRO);
  caja(11.2, 11.24, 3.78, 4.65, 0.08, 0.12, 'metal', 0xb9bcc0);

  // ---------- Upper storey facade ----------
  const f = 6;
  ventana('frente', 1.3, 3.65, 4.6, 5.98, f, {vidrio: VID, marco: MARCO, nx: 4, ny: 4});
  ventana('frente', 4.2, 6.5, 4.6, 5.98, f, {vidrio: VID, marco: MARCO, nx: 4, ny: 4});
  ventana('frente', 8.4, 10.1, 4.6, 5.98, f, {vidrio: VID, marco: MARCO, nx: 3, ny: 4});
  ventana('frente', 12.95, 14.85, 4.6, 5.98, f, {vidrio: VID, marco: MARCO, nx: 3, ny: 4});
  for (const [a, b] of [[6.75, 7.6], [10.25, 11.0], [11.08, 11.85]]) {
    caja(a, b, 3.6, 6.0, f - 0.05, f + 0.05, 'liso', 0xe9eaea);
    pano('frente', a + 0.07, b - 0.07, 3.7, 5.93, f - 0.06, 'liso', 0xd5d7d8);
  }
  // pilasters between the bays
  for (const x of [0.02, 3.85, 7.8, 12.2, 15.25]) caja(x, x + 0.22, 3.2, 6.2, f - 0.1, f + 0.05, 'liso', 0xe8e9ea);

  // ground-floor openings facing the patio
  ventana('frente', 1.0, 3.6, 0.9, 2.6, f, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 5.2, 6.9, 0.12, 2.5, f, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Back ----------
  for (const x of [1.2, 4.6]) {
    ventana('fondo', x, x + 2.0, 0.9, 2.3, 13.95, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const x of [1.2, 4.6, 9.4, 12.6]) {
    ventana('fondo', x, x + 2.0, 4.5, 5.8, 13.95, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const x of [9.6, 12.4, 15.2]) {
    ventana('fondo', x, x + 1.7, 1.0, 2.4, 24.6, {vidrio: VID, marco: MARCO, nx: 2});
  }
}
