export const medidas = { ancho: 21.1, fondo: 12.7, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, CREMA = 0xd9d2c2, BEIGE = 0xc9b79c, TAN = 0xb99a72;
  const GRIS = 0x44464a, MARCO = 0x34373a, VID = 0x9fadb0, ESMER = 0x84918f, VERDE = 0x5f7a3a;
  const ZF = 3.0, ZB = 12.5, Y1 = 1.1, Y2 = 3.7, Y3 = 4.6, YR = 10.0;

  // ---------- main volumes ----------
  caja(0, 20.4, 0, Y1, ZF, ZB, 'concreto', GRIS);
  caja(0, 20.2, Y1, Y2, ZF, ZB, 'liso', CREMA);
  caja(0, 21.1, Y2, Y3, 1.6, 12.6, 'liso', BLANCO);
  caja(0, 21.1, Y3 - 0.22, Y3 - 0.12, 1.53, 1.6, 'liso', 0xcfccc4);
  caja(0, 12, Y3, YR, ZF, ZB, 'liso', BLANCO);
  caja(12, 19.2, Y3, YR, 2.6, ZB, 'ladrillo', TAN);

  // ---------- ground floor: frosted glazing ----------
  caja(3.6, 16.9, 0.85, Y1 + 0.03, 2.9, ZF, 'liso', CREMA);
  const tramos = [[0.3, 4.4, 3], [4.4, 8.3, 3], [8.3, 12.3, 3], [12.3, 16.8, 3]];
  for (const [a, b, n] of tramos) {
    ventana('frente', a, b, Y1 + 0.05, Y2 - 0.03, ZF, {vidrio: ESMER, marco: MARCO, grosor: 0.06, nx: 1, ny: 1});
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, Y1 + 0.1, Y2 - 0.1, ZF - 0.05, 'metal', 0x657070);
    }
    for (const y of [1.95, 2.5, 3.1]) {
      pano('frente', a + 0.1, b - 0.1, y, y + 0.035, ZF - 0.052, 'metal', MARCO);
    }
  }
  caja(12.24, 12.36, Y1, Y2, 2.88, ZF, 'metal', MARCO);
  // entrance
  ventana('frente', 16.85, 18.4, Y1 + 0.02, Y2 - 0.03, ZF, {vidrio: 0x78868a, marco: MARCO, grosor: 0.09, nx: 2});
  ventana('frente', 18.45, 20.15, Y1 + 0.02, Y2 - 0.03, ZF, {vidrio: ESMER, marco: MARCO, grosor: 0.06});
  caja(18.36, 18.5, Y1, Y2, 2.88, ZF, 'metal', MARCO);
  caja(17.68, 17.72, 1.8, 2.5, 2.88, ZF, 'metal', 0xb8bcc0);
  pano('frente', 18.6, 18.9, 2.95, 3.25, ZF - 0.07, 'liso', 0xd8c23a);

  // ---------- second floor ----------
  ventana('frente', 1.0, 3.6, Y3 + 0.05, 6.75, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.5, 6.8, Y3 + 0.05, 6.75, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  pano('frente', 4.6, 6.7, 6.2, 6.25, ZF - 0.065, 'metal', MARCO);
  ventana('frente', 8.0, 11.4, Y3 + 0.05, 6.7, ZF, {vidrio: VID, marco: MARCO, nx: 3});
  caja(7.3, 7.44, 6.15, 6.45, 2.88, ZF, 'metal', 0x8b8d8e);
  ventana('frente', 12.9, 15.3, Y3 + 0.05, 6.8, 2.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 16.2, 18.5, Y3 + 0.05, 6.8, 2.6, {vidrio: VID, marco: MARCO, nx: 2});

  // continuous terrace railing
  baranda('frente', 0.05, 21.0, Y3, 1.7, {alto: 0.95, color: MARCO, cada: 1.3});
  baranda('der', 1.7, 12.4, Y3, 21.0, {alto: 0.95, color: MARCO, cada: 1.3});
  for (let k = 1; k <= 6; k++) {
    const y = Y3 + k * 0.13;
    pano('frente', 0.05, 21.0, y, y + 0.022, 1.69, 'metal', MARCO);
    pano('der', 1.7, 12.4, y, y + 0.022, 21.01, 'metal', MARCO);
  }

  // ---------- third floor ----------
  ventana('frente', 1.0, 3.6, 7.35, 9.5, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.5, 6.7, 7.35, 9.6, ZF, {vidrio: VID, marco: MARCO, nx: 2});
  // projecting balcony box
  caja(7.6, 12, 6.75, 7.35, 1.8, ZF, 'liso', BEIGE);
  caja(7.6, 8.2, 7.35, 9.65, 1.8, ZF, 'liso', BEIGE);
  caja(11.75, 12, 7.35, 9.65, 1.8, ZF, 'liso', BEIGE);
  caja(7.6, 12, 9.65, 10.35, 1.8, ZF, 'liso', CREMA);
  ventana('frente', 8.25, 11.7, 7.38, 9.6, ZF, {vidrio: VID, marco: MARCO, nx: 3});
  caja(8.95, 9.2, 7.36, 9.6, 2.9, ZF, 'metal', MARCO);
  baranda('frente', 8.2, 11.75, 7.35, 1.88, {alto: 0.95, color: MARCO, cada: 0.9});
  for (let k = 1; k <= 6; k++) {
    const y = 7.35 + k * 0.13;
    pano('frente', 8.2, 11.75, y, y + 0.022, 1.87, 'metal', MARCO);
  }
  // right-hand volume
  ventana('frente', 12.9, 15.3, 7.35, 9.5, 2.6, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 16.2, 18.5, 7.35, 9.5, 2.6, {vidrio: VID, marco: MARCO, nx: 2});
  caja(12, 19.2, 7.0, 7.15, 2.52, 2.6, 'liso', CREMA);

  // ---------- right side ----------
  for (const z of [4.0, 7.0, 10.0]) {
    ventana('der', z, z + 1.7, Y3 + 0.05, 6.8, 19.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', z, z + 1.7, 7.7, 9.4, 19.2, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('der', 3.1, 6.2, Y1 + 0.05, Y2 - 0.05, 20.2, {vidrio: ESMER, marco: MARCO, nx: 2, ny: 3});
  ventana('der', 8.0, 10.5, 2.2, 3.4, 20.2, {vidrio: ESMER, marco: MARCO, nx: 2});

  // ---------- back ----------
  rejilla(0.6, 18.8, Y3 + 0.4, YR - 0.3, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.75, margenY: 0.45});
  rejilla(0.6, 19.6, 1.5, 3.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: ESMER, marco: MARCO, nx: 2});
  }, {margenX: 0.75, margenY: 0.25});

  // ---------- roof ----------
  techo(0.2, 19, 3.2, 12.3, YR + 0.02, 'concreto', 0x9b9890);
  caja(0, 7.6, YR, 10.35, ZF, 3.2, 'liso', BLANCO);
  caja(7.6, 12, YR, 10.35, ZF, 3.2, 'liso', CREMA);
  caja(12, 19.2, YR, 10.35, 2.6, 2.8, 'liso', BEIGE);
  caja(0, 19.2, YR, 10.35, 12.3, ZB, 'liso', BLANCO);
  caja(0, 0.2, YR, 10.35, 3.2, 12.3, 'liso', BLANCO);
  caja(19, 19.2, YR, 10.35, 2.8, 12.3, 'liso', BEIGE);
  caja(13.2, 17, YR, 11.9, 7.5, 11.5, 'liso', CREMA);
  caja(13.1, 17.1, 11.9, 12.02, 7.4, 11.6, 'concreto', 0x9b9890);
  ventana('frente', 13.7, 15.3, 10.15, 11.7, 7.5, {vidrio: VID, marco: MARCO, nx: 2});
  // terrace pergola
  for (const x of [8.0, 11.4]) {
    for (const z of [2.1, 5.4]) caja(x, x + 0.09, YR, 11.1, z, z + 0.09, 'metal', MARCO);
    caja(x, x + 0.09, 11.1, 11.22, 1.9, 5.7, 'metal', MARCO);
  }
  for (let i = 0; i < 13; i++) {
    const z = 1.95 + i * 0.3;
    caja(7.8, 11.7, 11.22, 11.29, z, z + 0.06, 'metal', 0x51463d);
  }
  baranda('frente', 7.7, 11.9, 10.35, 1.95, {alto: 0.4, color: MARCO, cada: 1.0});
  // slanted louvre screen at the end of the pergola
  caja(11.9, 11.98, 10.35, 11.9, 3.1, 3.18, 'metal', 0x594b40);
  caja(11.9, 11.98, 10.35, 10.7, 1.9, 1.98, 'metal', 0x594b40);
  cuad([11.94, 10.65, 1.9], [11.94, 10.73, 1.9], [11.94, 11.9, 3.18], [11.94, 11.82, 3.18], 'metal', 0x594b40);
  for (let i = 0; i < 9; i++) {
    const y = 10.42 + i * 0.16;
    const z0 = Math.max(1.92, 1.92 + (y - 10.65) * 1.02);
    caja(11.91, 11.97, y, y + 0.07, z0, 3.15, 'metal', 0x6d5a4a);
  }
  // tall flue
  caja(14.9, 15.12, YR, 12.4, 3.4, 3.62, 'metal', 0x55585b);
  caja(14.86, 15.16, 12.4, 12.6, 3.36, 3.66, 'metal', 0x3f4245);

  // ---------- stone wall at the left ----------
  caja(0, 3.6, 0, 5.2, 0.05, 0.5, 'concreto', 0xc4b28c);
  caja(3.2, 3.6, 0, 5.2, 0.5, 1.5, 'concreto', 0xc9b081);
  const piedra = [0xc9ab74, 0xd2b98a, 0xbd9a62, 0xd8c297, 0xc4a57a, 0xb58c58, 0xcdb384];
  const NX = 7, NY = 11;
  const vert = (i, j) => {
    const bx = i > 0 && i < NX, by = j > 0 && j < NY;
    return [
      3.6 * i / NX + (bx ? 0.15 * Math.sin(i * 12.9 + j * 7.3) : 0),
      5.2 * j / NY + (by ? 0.14 * Math.sin(i * 5.7 + j * 17.1) : 0)
    ];
  };
  for (let i = 0; i < NX; i++) {
    for (let j = 0; j < NY; j++) {
      const v = [vert(i, j), vert(i + 1, j), vert(i + 1, j + 1), vert(i, j + 1)];
      const cx = (v[0][0] + v[1][0] + v[2][0] + v[3][0]) / 4;
      const cy = (v[0][1] + v[1][1] + v[2][1] + v[3][1]) / 4;
      const q = v.map(([x, y]) => [cx + (x - cx) * 0.94, cy + (y - cy) * 0.94, 0.035]);
      cuad(q[0], q[1], q[2], q[3], 'concreto', piedra[(i * 3 + j * 5 + i * j) % 7]);
    }
  }
  for (let j = 0; j < 11; j++) {
    const y = j * 5.2 / 11, m = 0.75 + 0.25 * Math.sin(j * 4.1);
    pano('der', 0.08, m - 0.02, y + 0.02, y + 0.45, 3.615, 'concreto', piedra[(j * 3) % 7]);
    pano('der', m + 0.02, 1.47, y + 0.02, y + 0.45, 3.615, 'concreto', piedra[(j * 5 + 2) % 7]);
  }
  caja(3.6, 3.95, 4.85, 4.93, 0.2, 0.45, 'metal', 0x6b6e70);

  // ---------- stepped planters ----------
  caja(0, 3.6, 0, 0.4, 1.5, ZF, 'concreto', GRIS);
  caja(3.6, 16.9, 0, 0.4, 0.1, 1.4, 'concreto', GRIS);
  caja(3.6, 16.9, 0, 0.75, 1.4, ZF, 'concreto', GRIS);
  techo(3.7, 16.8, 0.45, 1.4, 0.415, 'concreto', 0xa3947c);
  techo(3.7, 16.8, 1.75, 2.88, 0.765, 'concreto', 0xa3947c);
  caja(3.7, 16.8, 0.4, 0.5, 0.16, 0.42, 'liso', VERDE);
  caja(3.7, 16.8, 0.75, 0.85, 1.46, 1.72, 'liso', VERDE);

  // ---------- entrance stairs ----------
  const HX0 = 17.0, HX1 = 20.4;
  caja(HX0, HX1, 0, Y1, 2.1, ZF, 'concreto', 0xa5a39d);
  for (let i = 1; i <= 6; i++) {
    const h = Y1 - i * Y1 / 7, z = 2.1 - i * 0.34;
    caja(HX0, HX1, 0, h, z, z + 0.34, 'concreto', 0xa5a39d);
    pano('frente', HX0, HX1, h - 0.04, h, z - 0.008, 'concreto', 0xc0beb7);
  }
  for (const x of [16.96, 20.42]) {
    cuad([x, 0, 0.06], [x, 0.25, 0.06], [x, 1.18, 2.1], [x, 0.75, 2.1], 'metal', 0x303236);
  }
  for (const x of [17.1, 20.25]) {
    for (const [z, y] of [[0.12, 0.1], [1.1, 0.55], [2.12, 1.05]]) {
      caja(x, x + 0.05, y, y + 0.98, z, z + 0.05, 'metal', 0xb4b8ba);
    }
    for (const d of [0.5, 0.92]) {
      cuad([x, 0.1 + d, 0.12], [x, 0.16 + d, 0.12], [x, 1.11 + d, 2.17], [x, 1.05 + d, 2.17], 'metal', 0xc2c6c8);
      cuad([x, 0.16 + d, 0.12], [x + 0.05, 0.16 + d, 0.12], [x + 0.05, 1.11 + d, 2.17], [x, 1.11 + d, 2.17], 'metal', 0xc2c6c8);
    }
    baranda('der', 2.15, 2.9, Y1, x + 0.02, {alto: 0.95, color: 0xb4b8ba, cada: 0.7});
  }
}
