export const medidas = { ancho: 11.5, fondo: 16.2, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e3, W2 = 0xd6d6d2, RED = 0xb5322f, SIGN = 0xa81626, GR = 0x5b5c5f;
  const DK = 0x24262a, GL = 0x3c474e, BR = 0x6e3f33, TEJA = 0xa9583c, ROOF = 0x85827c;

  // ---------- main volumes ----------
  caja(0, 7.1, 0, 6.6, 0, 10.1, 'liso', W);              // white front block
  caja(7.1, 10.2, 0, 6.6, 1.5, 10.1, 'liso', W);         // recessed restaurant wing
  caja(10.2, 11.5, 0, 6.6, 3.8, 10.1, 'liso', W);        // second setback
  caja(4.0, 11.5, 0, 6.2, 10.1, 13.1, 'liso', W2);       // body beside the patio
  caja(0.4, 11.5, 0, 6.2, 13.1, 16.1, 'liso', W2);       // rear body

  // roofs
  techo(0.15, 6.95, 0.15, 9.95, 6.63, 'concreto', ROOF);
  techo(7.1, 10.2, 1.65, 9.95, 6.63, 'concreto', ROOF);
  techo(10.2, 11.35, 3.95, 9.95, 6.63, 'concreto', ROOF);
  techo(4.0, 11.5, 10.1, 13.1, 6.23, 'concreto', ROOF);
  // rear tiled roof, falling to the back
  inclinado(0.4, 11.5, 6.2, 16.2, 7.0, 13.1, 'ladrillo', TEJA);
  pano('frente', 0.4, 11.5, 6.2, 7.0, 13.1, 'liso', W2);
  for (const x of [0.4, 11.5])
    cuad([x, 6.2, 13.1], [x, 7.0, 13.1], [x, 6.23, 16.1], [x, 6.2, 16.1], 'liso', W2);

  // ---------- white block parapet and pier ----------
  caja(0, 6.4, 6.6, 6.95, 0, 0.15, 'liso', W);
  caja(0, 0.15, 6.6, 6.95, 0.15, 10.1, 'liso', W);
  caja(0.15, 11.5, 6.6, 6.95, 9.95, 10.1, 'liso', W);
  caja(0, 6.4, 6.95, 7.02, -0.05, 0.2, 'concreto', 0xb4b3ae);
  caja(6.4, 7.1, 3.45, 7.5, -0.08, 0.7, 'liso', W);
  caja(6.35, 7.15, 7.5, 7.58, -0.12, 0.75, 'concreto', 0xb4b3ae);

  // ---------- red parapet ----------
  caja(7.1, 10.2, 6.5, 7.5, 1.4, 1.65, 'liso', RED);
  caja(6.95, 7.1, 6.6, 7.5, 0.7, 9.95, 'liso', RED);
  caja(10.05, 10.2, 6.6, 7.5, 1.65, 3.95, 'liso', RED);
  caja(10.2, 11.5, 6.5, 7.5, 3.7, 3.95, 'liso', RED);
  caja(11.35, 11.5, 6.6, 7.5, 3.95, 9.95, 'liso', RED);
  caja(7.1, 10.24, 6.22, 6.5, 1.38, 1.5, 'liso', GR);
  pano('der', 1.5, 3.8, 6.22, 6.6, 10.22, 'liso', GR);
  caja(10.2, 11.5, 6.3, 6.5, 2.9, 3.8, 'liso', RED);     // red eave over the setback
  caja(7.1, 10.2, 7.5, 7.56, 1.36, 1.69, 'liso', 0x8f2a28);
  caja(10.2, 11.5, 7.5, 7.56, 3.66, 3.99, 'liso', 0x8f2a28);

  // ---------- slab / canopies between floors ----------
  caja(0, 7.1, 3.3, 3.45, -0.65, 0, 'concreto', 0x77787a);
  caja(0, 7.1, 3.24, 3.3, -0.62, 0, 'metal', DK);
  caja(7.1, 10.4, 3.3, 3.45, 0.85, 1.5, 'liso', W);
  caja(10.2, 11.5, 3.3, 3.45, 1.5, 3.8, 'liso', W);
  caja(7.1, 10.2, 2.9, 3.3, 1.42, 1.5, 'liso', RED);
  caja(10.2, 11.5, 2.9, 3.3, 3.72, 3.8, 'liso', RED);

  // vertical security bars with two horizontal rails
  const reja = (a0, a1, y0, y1, p, n) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.1, p - 0.075, 'metal', DK);
    }
    for (const y of [y0, (y0 + y1) / 2, y1])
      caja(a0, a1, y - 0.015, y + 0.015, p - 0.11, p, 'metal', DK);
  };

  // ---------- upper floor, front ----------
  ventana('frente', 0.9, 5.2, 4.55, 6.05, 0, {vidrio: 0x59636a, marco: 0xd8d8d4, nx: 5, ny: 2, grosor: 0.08});
  reja(0.9, 5.2, 4.55, 6.05, 0, 25);
  caja(0.8, 5.3, 4.43, 4.53, -0.12, 0, 'concreto', 0xbdbcb7);

  ventana('frente', 7.2, 7.72, 4.4, 6.0, 1.5, {vidrio: GL, marco: DK, nx: 1, ny: 3});
  reja(7.2, 7.72, 4.4, 6.0, 1.5, 4);
  ventana('frente', 10.35, 11.3, 4.45, 6.0, 3.8, {vidrio: GL, marco: DK, nx: 2, ny: 2});
  reja(10.35, 11.3, 4.45, 6.0, 3.8, 7);

  // PPC sign box
  caja(7.82, 10.9, 5.15, 6.15, 1.25, 1.5, 'liso', SIGN);
  aviso('frente', 7.86, 10.86, 5.19, 6.11, 1.23, 'PPC', {fondo: SIGN, tinta: 0xffffff});
  caja(7.82, 10.9, 6.15, 6.19, 1.2, 1.5, 'metal', 0xc9c9c9);
  caja(7.82, 10.9, 5.11, 5.15, 1.2, 1.5, 'metal', 0x7d1019);

  // ---------- ground floor, white block ----------
  caja(0, 7.1, 0, 0.45, -0.05, 0, 'concreto', 0x8b8780);
  ventana('frente', 0.4, 2.0, 0.95, 2.85, 0, {vidrio: GL, marco: BR, nx: 3, ny: 2});
  reja(0.4, 2.0, 0.95, 2.85, 0, 11);
  ventana('frente', 2.4, 4.6, 0.95, 2.85, 0, {vidrio: GL, marco: BR, nx: 4, ny: 2});
  reja(2.4, 4.6, 0.95, 2.85, 0, 15);
  caja(0.3, 4.7, 0.83, 0.93, -0.12, 0, 'concreto', 0xa9a59d);
  // entrance
  caja(5.1, 6.5, 0, 2.75, -0.08, 0, 'metal', DK);
  ventana('frente', 5.18, 5.78, 0.5, 2.6, -0.08, {vidrio: GL, marco: BR, nx: 1, ny: 3});
  ventana('frente', 5.82, 6.42, 0.5, 2.6, -0.08, {vidrio: GL, marco: BR, nx: 1, ny: 3});

  // ---------- ground floor, restaurant ----------
  ventana('frente', 7.25, 8.75, 0.08, 2.8, 1.5, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  ventana('frente', 8.9, 10.1, 0.6, 2.8, 1.5, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  caja(8.8, 10.2, 0, 0.55, 1.42, 1.5, 'liso', RED);
  ventana('frente', 10.35, 11.35, 0.08, 2.8, 3.8, {vidrio: GL, marco: DK, nx: 2, ny: 1});

  // ---------- returns of the setbacks ----------
  ventana('der', 1.9, 3.4, 0.6, 2.8, 10.2, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  ventana('der', 2.0, 3.3, 4.45, 6.0, 10.2, {vidrio: GL, marco: DK, nx: 2, ny: 2});

  // ---------- party walls: subtle slab lines ----------
  pano('izq', 0, 10.1, 3.3, 3.45, -0.01 + 0.005, 'concreto', 0xb9b8b3);
  caja(0, 0.2, 6.95, 7.02, 0.2, 10.1, 'concreto', 0xb4b3ae);

  // ---------- patio ----------
  ventana('izq', 10.7, 12.5, 0.9, 2.5, 4.0, {vidrio: GL, marco: W, nx: 3, ny: 1});
  ventana('izq', 10.7, 12.5, 4.2, 5.6, 4.0, {vidrio: GL, marco: W, nx: 3, ny: 1});
  for (const y of [0.9, 4.2]) {
    ventana('fondo', 1.2, 3.2, y, y + 1.5, 10.1, {vidrio: GL, marco: W, nx: 3, ny: 1});
    ventana('frente', 1.2, 3.2, y, y + 1.5, 13.1, {vidrio: GL, marco: W, nx: 3, ny: 1});
  }

  // ---------- back ----------
  rejilla(0.9, 11.0, 4.1, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.1, {vidrio: GL, marco: 0xd8d8d4, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  rejilla(0.9, 8.4, 0.95, 2.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.1, {vidrio: GL, marco: 0xd8d8d4, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  caja(9.3, 10.3, 0, 2.3, 16.1, 16.16, 'metal', BR);
  caja(0.4, 11.5, 3.2, 3.35, 16.1, 16.15, 'concreto', 0xb9b8b3);

  // ---------- rooftop ----------
  caja(8.0, 9.4, 6.6, 7.3, 7.2, 8.6, 'metal', 0x9a9c9d);
  caja(2.2, 3.6, 6.6, 6.85, 5.0, 6.6, 'liso', W2);
  pano('frente', 2.3, 3.5, 6.66, 6.82, 4.99, 'vidrio', GL);
  techo(2.3, 3.5, 5.1, 6.5, 6.87, 'vidrio', 0x70838c);
}
