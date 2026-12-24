export const medidas = { ancho: 11.0, fondo: 22.7, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8613f, BRICK2 = 0xb56b48, WHITE = 0xd9d6cc, CONC = 0x9b958a;
  const BLACK = 0x23252a, WOOD = [0x6b4433, 0x744b38, 0x61402f, 0x7b513c];

  // ---------- paved entrance and courtyard ----------
  caja(7.55, 10.95, 0, 0.05, 0.15, 3.3, 'concreto', 0x9a948a);
  caja(5.7, 10.95, 0, 0.05, 3.3, 11.4, 'concreto', 0x8f8a82);
  techo(8.5, 9.2, 3.5, 11.2, 0.06, 'liso', 0x4f6b35);
  techo(10.1, 10.7, 3.5, 11.2, 0.06, 'liso', 0x4f6b35);

  // ---------- garage volume (left) ----------
  caja(0.45, 5.7, 0, 2.6, 3.36, 11.1, 'ladrillo', BRICK);
  caja(0.42, 5.75, 2.6, 2.86, 3.22, 11.1, 'concreto', WHITE);
  techo(0.5, 5.7, 3.3, 11.05, 2.87, 'concreto', 0x8d8980);
  // brick pier between garage and gate
  caja(5.42, 5.72, 0, 2.6, 3.24, 3.4, 'ladrillo', BRICK2);
  // white door frame
  caja(5.27, 5.42, 0, 2.6, 3.26, 3.4, 'liso', WHITE);
  caja(0.45, 0.53, 0, 2.6, 3.26, 3.4, 'liso', 0x6b4433);
  // wooden boards: narrow leaf + wide leaf
  const n = 26, d0 = 0.55, d1 = 5.26, w = (d1 - d0) / n;
  for (let i = 0; i < n; i++) {
    const a = d0 + i * w;
    const front = i % 2 ? 3.29 : 3.265;
    caja(a + 0.006, a + w - 0.006, 0.05 + (i % 3) * 0.015, 2.5, front, 3.38, 'liso', WOOD[(i * 3 + (i % 5)) % 4]);
  }
  // joint between the two leaves
  caja(1.44, 1.48, 0.05, 2.5, 3.245, 3.38, 'liso', 0xc9c4b8);
  // scalloped white trim under the fascia
  caja(0.5, 5.42, 2.5, 2.6, 3.24, 3.38, 'liso', WHITE);
  for (let i = 0; i < 32; i++) {
    const a = 0.55 + i * 0.147;
    cuad([a, 2.51, 3.243], [a + 0.147, 2.51, 3.243], [a + 0.1, 2.44, 3.243], [a + 0.047, 2.44, 3.243], 'liso', WHITE);
  }
  // house number plate
  caja(1.55, 1.83, 2.3, 2.42, 3.235, 3.3, 'liso', 0xcfd6d2);

  // ---------- unfinished brick walls over the garage ----------
  caja(0.5, 5.65, 2.86, 3.85, 7.6, 7.78, 'ladrillo', BRICK2);
  caja(0.5, 0.68, 2.86, 3.7, 7.78, 11.05, 'ladrillo', BRICK2);
  caja(5.47, 5.65, 2.86, 3.7, 7.78, 11.05, 'ladrillo', BRICK2);
  const cols = [0.5, 1.9, 3.35, 4.6, 5.42];
  for (let i = 0; i < cols.length; i++) {
    const x = cols[i], h = 4.05 + (i % 3) * 0.17;
    caja(x, x + 0.23, 2.86, h, 7.5, 7.75, 'concreto', CONC);
    for (let k = 0; k < 2; k++)
      caja(x + 0.05 + k * 0.11, x + 0.07 + k * 0.11, h - 0.05, h + 0.45, 7.6, 7.62, 'metal', 0x6a4636);
  }
  // timber props and corrugated sheet
  cuad([2.35, 2.86, 7.3], [2.5, 2.86, 7.3], [2.08, 4.1, 7.49], [1.93, 4.1, 7.49], 'liso', 0x8a7a66);
  cuad([2.95, 2.86, 7.3], [3.1, 2.86, 7.3], [3.52, 4.2, 7.49], [3.37, 4.2, 7.49], 'liso', 0x8a7a66);
  caja(1.85, 3.65, 4.18, 4.23, 7.2, 8.1, 'metal', 0x77736d);
  caja(1.9, 2.05, 2.86, 4.18, 7.8, 7.95, 'liso', 0x8a7a66);
  caja(3.4, 3.55, 2.86, 4.18, 7.8, 7.95, 'liso', 0x8a7a66);

  // ---------- black slatted gate (right) ----------
  const posts = [5.75, 8.2, 9.5, 10.83];
  for (let i = 0; i < posts.length; i++)
    caja(posts[i], posts[i] + 0.12, 0, i === 0 ? 3.05 : 2.9, 3.24, 3.38, 'metal', BLACK);
  caja(5.75, 10.95, 2.84, 2.93, 3.24, 3.38, 'metal', BLACK);
  caja(5.75, 10.95, 0.08, 0.16, 3.25, 3.37, 'metal', BLACK);
  for (let i = 0; i < 31; i++) {
    const y = 0.23 + i * 0.084;
    caja(5.8, 10.9, y, y + 0.036, 3.28, 3.32, 'metal', BLACK);
  }
  const bars = [7.0, 8.85, 10.2];
  for (let i = 0; i < bars.length; i++)
    caja(bars[i], bars[i] + 0.035, 0.1, 2.88, 3.31, 3.35, 'metal', BLACK);
  caja(9.52, 9.6, 1.05, 1.3, 3.2, 3.26, 'metal', 0x9a9c9e);

  // ---------- courtyard party wall ----------
  caja(10.8, 10.97, 0, 2.5, 3.38, 11.4, 'ladrillo', BRICK);
  caja(10.77, 10.98, 2.5, 2.58, 3.38, 11.4, 'concreto', WHITE);

  // ---------- low house at the back ----------
  caja(2.98, 10.95, 0, 2.95, 11.35, 15.8, 'ladrillo', BRICK);
  caja(0.28, 10.95, 0, 2.95, 15.75, 22.45, 'ladrillo', BRICK);
  // flat roof slabs with a pale concrete fascia
  caja(2.96, 10.97, 2.95, 3.25, 11.23, 15.8, 'concreto', WHITE);
  caja(0.25, 10.97, 2.95, 3.25, 15.68, 22.52, 'concreto', WHITE);
  techo(3.05, 10.9, 11.3, 15.7, 3.26, 'concreto', 0x8d8980);
  techo(0.35, 10.9, 15.7, 22.45, 3.26, 'concreto', 0x8d8980);
  // courtyard facade: plaster panel, wide window, door
  caja(6.05, 10.5, 0, 2.95, 11.29, 11.4, 'liso', 0xb9bab6);
  ventana('frente', 6.25, 8.6, 0.8, 2.65, 11.29, {vidrio: 0x72818a, marco: 0xd5d6d2, nx: 3});
  ventana('frente', 9.85, 10.4, 0.8, 2.65, 11.29, {vidrio: 0x72818a, marco: 0xd5d6d2});
  caja(8.8, 9.7, 0.05, 2.3, 11.25, 11.33, 'liso', 0x65432f);
  ventana('frente', 8.8, 9.7, 2.35, 2.65, 11.29, {vidrio: 0x72818a, marco: 0xd5d6d2});
  // back facade
  rejilla(0.8, 10.4, 0.9, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.45, {vidrio: 0x6d7b84, marco: 0xd5d6d2, nx: 2});
  }, {margenX: 0.45, margenY: 0});

  // unfinished concrete column stubs with starter bars
  const stubs = [[6.2, 11.5], [7.6, 11.5], [9.0, 11.5], [10.5, 11.5], [3.2, 15.3], [6.2, 15.3], [9.0, 15.3]];
  for (let i = 0; i < stubs.length; i++) {
    const x = stubs[i][0], z = stubs[i][1], h = 3.75 + (i % 3) * 0.13;
    caja(x, x + 0.25, 3.25, h, z, z + 0.25, 'concreto', CONC);
    for (let k = 0; k < 4; k++) {
      const bx = x + 0.05 + (k % 2) * 0.13, bz = z + 0.05 + (k > 1 ? 0.13 : 0);
      caja(bx, bx + 0.02, h - 0.05, h + 0.5, bz, bz + 0.02, 'metal', 0x6a4636);
    }
  }
  // partial brick parapet and pale lean-to roof on the right
  caja(3.1, 7.6, 3.25, 3.65, 11.55, 11.7, 'ladrillo', BRICK2);
  caja(8.4, 10.8, 3.25, 3.6, 12.4, 14.8, 'liso', 0xd2d3d0);
  inclinado(8.3, 10.9, 3.6, 12.3, 4.05, 14.8, 'metal', 0xc9cbca);
  caja(8.4, 10.8, 3.6, 4.04, 14.72, 14.8, 'liso', 0xd2d3d0);
  cuad([8.4, 3.6, 12.4], [8.4, 3.6, 14.8], [8.4, 4.04, 14.8], [8.4, 3.62, 12.4], 'liso', 0xd2d3d0);
  cuad([10.8, 3.6, 12.4], [10.8, 3.6, 14.8], [10.8, 4.04, 14.8], [10.8, 3.62, 12.4], 'liso', 0xd2d3d0);
}
