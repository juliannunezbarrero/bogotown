export const medidas = { ancho: 22.5, fondo: 73.9, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d0bd, CREMA2 = 0xb9af9c, LAD = 0xa9623f, LAD2 = 0x8c4e33;
  const ROJO = 0xc9202e, NEGRO = 0x26272a, VID = 0x8f9a9e, VOSC = 0x3b444a, AZUL = 0x2b3a9a;
  const G = 4.2, FH = 2.8, N = 7, TOP = G + FH * N + 0.4; // 24.2
  const op = (nx, vidrio) => ({ vidrio: vidrio || VID, marco: NEGRO, grosor: 0.09, saliente: 0.07, nx: nx, ny: 1 });

  // parapet around a flat roof
  function pretil(x0, x1, z0, z1, y, h, mat, col){
    const t = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, mat, col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.02, 'concreto', 0x8d8a84);
  }

  // ---------- FRONT VOLUMES ----------
  const frente = [
    [3, 13, 0, 'liso', CREMA],
    [13, 15.2, 2.5, 'ladrillo', LAD],
    [15.2, 17.2, 1.5, 'liso', CREMA],
    [17.2, 19, 2.5, 'ladrillo', LAD],
    [19, 22, 1.5, 'liso', CREMA]
  ];
  for (const [x0, x1, z, m, c] of frente){
    caja(x0, x1, G, TOP, z, 4, m, c);
    pretil(x0, x1, z, 4, TOP, 0.45, m, c);
  }
  // glazed first-floor volume on the right
  caja(13, 22, G, G + FH, 0.9, 4, 'liso', CREMA);
  ventana('frente', 13.4, 17.4, G + 1.0, G + 2.6, 0.9, op(5));
  ventana('frente', 17.6, 21.7, G + 1.0, G + 2.6, 0.9, op(5));
  ventana('der', 1.2, 3.6, G + 1.0, G + 2.6, 22, op(3));

  // ---------- LONG WINGS: stepped brick bays ----------
  // z0, z1, left x, right x
  const seg = [
    [4, 10, 2.2, 22.4],
    [10, 17, 1.5, 21.7],
    [17, 25, 0.8, 22.4],
    [25, 35, 0.1, 21.7],
    [35, 46, 0.8, 22.4],
    [46, 60, 0.1, 18.5],
    [60, 73.8, 0.8, 17.8]
  ];
  for (const [z0, z1, xl, xr] of seg){
    caja(xl, xr, G, TOP, z0, z1, 'ladrillo', LAD);
    pretil(xl, xr, z0, z1, TOP, 0.4, 'ladrillo', LAD);
    caja(3.4, xr - 0.4, 0, G, z0, z1, 'liso', 0xcfc6b4);
  }

  // ---------- WINDOWS PER STOREY ----------
  for (let f = 0; f < N; f++){
    const b = G + f * FH, y0 = b + 0.95, y1 = b + 2.6;
    // corner window wrapping the cream volume
    ventana('frente', 3, 5.9, y0, y1, 0, {vidrio: VID, marco: NEGRO, grosor: 0.1, saliente: 0.09, nx: 2, ny: 1});
    ventana('izq', 0, 1.5, y0, y1, 3, {vidrio: VID, marco: NEGRO, grosor: 0.1, saliente: 0.09, nx: 1, ny: 1});
    // fine storey joints in the render
    if (f > 0){
      pano('frente', 3, 13, b + 0.1, b + 0.14, -0.015, 'liso', CREMA2);
      pano('frente', 3, 13, b + 0.5, b + 0.53, -0.015, 'liso', CREMA2);
      pano('frente', 15.2, 17.2, b + 0.1, b + 0.14, 1.485, 'liso', CREMA2);
      pano('frente', 19, 22, b + 0.1, b + 0.14, 1.485, 'liso', CREMA2);
      pano('der', 1.5, 4, b + 0.1, b + 0.14, 22.015, 'liso', CREMA2);
      ventana('frente', 13.3, 14.9, y0, y1, 2.5, op(2, VOSC));
      ventana('frente', 17.25, 18.95, y0, y1, 2.5, op(2, VOSC));
      ventana('frente', 19.7, 21.3, y0, y1, 1.5, op(2));
    }
    // side bays
    for (let i = 0; i < seg.length; i++){
      const [z0, z1, xl, xr] = seg[i];
      const nx = Math.max(3, Math.round((z1 - z0) / 1.9));
      ventana('izq', z0 + 0.02, z1 - 0.5, b + 0.85, y1, xl, op(nx));
      const prevL = i === 0 ? 3 : seg[i - 1][2];
      if (prevL > xl + 0.3) ventana('frente', xl, prevL - 0.05, b + 0.85, y1, z0, op(1));
      if (i < 5){
        const m = z0 + (z1 - z0) * 0.58;
        ventana('der', z0 + 0.4, m - 0.2, b + 0.85, y1, xr, op(2));
        ventana('der', m + 0.2, z1 - 0.4, b + 0.85, y1, xr, op(2));
      } else {
        ventana('der', z0 + 1.5, z1 - 1.5, b + 0.85, y1, xr, op(4));
      }
    }
    // back facade
    rejilla(1.5, 17.2, y0, y1, 3, 1, (a0, a1, c0, c1) => {
      ventana('fondo', a0, a1, c0, c1, 73.8, op(3));
    }, {margenX: 0.8, margenY: 0});
  }

  // ---------- SET-BACK PENTHOUSE AND ROOF ----------
  const P1 = 27.3;
  caja(5.5, 19.5, TOP, P1, 5.5, 34, 'ladrillo', LAD);
  pretil(5.5, 19.5, 5.5, 34, P1, 0.25, 'ladrillo', LAD2);
  caja(4.5, 15.5, TOP, P1, 37, 70, 'ladrillo', LAD);
  pretil(4.5, 15.5, 37, 70, P1, 0.25, 'ladrillo', LAD2);
  ventana('frente', 6.5, 11.5, TOP + 0.7, P1 - 0.4, 5.5, op(4));
  ventana('frente', 13.5, 18.5, TOP + 0.7, P1 - 0.4, 5.5, op(4));
  for (let i = 0; i < 4; i++){
    const z = 6.5 + i * 6.9;
    ventana('izq', z, z + 5, TOP + 0.7, P1 - 0.4, 5.5, op(3));
    ventana('der', z, z + 5, TOP + 0.7, P1 - 0.4, 19.5, op(3));
    ventana('izq', z + 32, z + 37, TOP + 0.7, P1 - 0.4, 4.5, op(3));
    ventana('der', z + 32, z + 37, TOP + 0.7, P1 - 0.4, 15.5, op(3));
  }
  caja(9.5, 14, P1, 28.6, 14, 20, 'liso', CREMA);
  caja(8, 12, P1, 28.5, 48, 54, 'liso', CREMA);
  baranda('frente', 3.1, 12.9, TOP + 0.45, 0.1, {alto: 0.6, color: NEGRO, cada: 1.2});

  // ---------- GROUND FLOOR, MAIN FACADE ----------
  caja(3.4, 22, 0, G, 0.9, 4, 'liso', ROJO);
  // red fascia under the overhang
  caja(3.2, 22, 3.3, G, 0.65, 0.9, 'liso', ROJO);
  aviso('frente', 5.2, 7.0, 3.4, 4.08, 0.6, 'OXXO', {fondo: 0xd8152a, tinta: 0xffffff});
  caja(5.1, 7.1, 3.34, 3.4, 0.56, 0.65, 'liso', 0xf2b51d);
  caja(5.1, 7.1, 4.08, 4.14, 0.56, 0.65, 'liso', 0xf2b51d);
  // corner pier, white and blue
  caja(3.3, 3.75, 0, 3.3, 0.8, 1.3, 'liso', 0xd8d8da);
  caja(3.75, 4.0, 0, 3.3, 0.82, 0.95, 'liso', AZUL);
  // glazed entrance
  ventana('frente', 4.05, 5.5, 0.05, 3.2, 0.9, op(1, 0x20262b));
  ventana('frente', 5.5, 7.1, 0.05, 3.2, 0.9, op(2, 0x20262b));
  ventana('frente', 7.1, 8.0, 0.05, 3.2, 0.9, op(1, 0x20262b));
  // PONY mural window
  ventana('frente', 8.6, 14.2, 0.45, 3.15, 0.9, {vidrio: 0x7d1c48, marco: 0x4a1a2c, grosor: 0.1, saliente: 0.08, nx: 1, ny: 1});
  pano('frente', 8.72, 14.08, 0.57, 3.03, 0.84, 'liso', 0x8a1f4e);
  aviso('frente', 11.4, 13.5, 2.05, 2.75, 0.81, 'PONY', {fondo: 0x8a1f4e, tinta: 0xffffff});
  const LIMA = 0xb9d23a, zl = 0.815;
  const q = (a, b, c, d, col) => cuad([a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', col);
  q([9.75, 2.4], [10.05, 2.4], [10.05, 2.75], [9.75, 2.75], LIMA);
  q([9.6, 1.5], [10.15, 1.5], [10.25, 2.35], [9.6, 2.35], LIMA);
  q([9.6, 1.55], [9.9, 1.5], [9.4, 0.8], [9.15, 0.85], LIMA);
  q([9.9, 1.5], [10.15, 1.6], [11.0, 0.95], [10.8, 0.8], LIMA);
  q([10.2, 2.3], [10.2, 2.05], [10.85, 1.85], [10.9, 2.0], LIMA);
  q([9.6, 2.3], [9.6, 2.05], [9.05, 1.75], [9.0, 1.9], LIMA);
  q([12.0, 1.05], [12.25, 0.8], [12.5, 1.05], [12.25, 1.3], 0xf0f0f0);
  // dotted white path on the red wall
  for (let i = 0; i < 12; i++){
    const x = 14.45 + i * 0.16, y = 0.7 + 2.2 * Math.sin(i / 11 * 1.5);
    pano('frente', x, x + 0.08, y, y + 0.08, 0.88, 'liso', 0xf4e8e8);
  }
  // colourful mural window on the right
  ventana('frente', 16.5, 21.4, 0.45, 3.15, 0.9, {vidrio: 0x5d2140, marco: 0x4a1a2c, grosor: 0.1, saliente: 0.08, nx: 2, ny: 1});
  q([16.7, 0.6], [18.0, 0.6], [18.6, 2.0], [16.7, 2.6], 0x2f9bb0);
  q([18.1, 0.6], [19.8, 0.6], [19.4, 2.9], [18.7, 2.0], 0xe9b13a);
  q([19.9, 0.6], [21.2, 0.6], [21.2, 2.4], [19.5, 2.9], 0xd8573a);
  // street plate and small green sign on the cream wall
  aviso('frente', 4.0, 5.5, G + 0.42, G + 0.74, -0.03, 'Carrera 11', {fondo: 0x24463a, tinta: 0xffffff});
  pano('frente', 3.9, 4.8, G + 0.1, G + 0.33, -0.03, 'liso', 0x2c7a4b);

  // ---------- GROUND FLOOR, LEFT SIDE ----------
  caja(3.15, 3.4, 3.3, G, 0.9, 15, 'liso', ROJO);
  aviso('izq', 2.4, 4.2, 3.4, 4.08, 3.1, 'OXXO', {fondo: 0xd8152a, tinta: 0xffffff});
  const colores = [0xb52a35, 0x46606a, 0x33479f, 0x46606a];
  for (let i = 0; i < 4; i++){
    const z = 1.6 + i * 3.35;
    caja(3.3, 3.4, 0, 3.3, z - 0.3, z + 0.15, 'liso', AZUL);
    ventana('izq', z + 0.25, z + 2.95, 0.3, 3.2, 3.4, op(2, colores[i]));
  }
  aviso('izq', 2.0, 4.3, 1.5, 2.5, 3.3, 'ENERGIA', {fondo: 0xb52a35, tinta: 0xffffff});
  // residential entrances, shops and piers further back
  for (let i = 0; i < 10; i++){
    const z = 15.4 + i * 5.8;
    caja(3.1, 3.4, 0, G, z, z + 0.6, 'liso', CREMA);
    ventana('izq', z + 1.0, z + 5.2, i % 3 === 0 ? 0.05 : 0.5, 3.2, 3.4, op(3, VOSC));
  }

  // ---------- GROUND FLOOR, RIGHT SIDE AND BACK ----------
  pano('der', 0.9, 4, 0, 0.35, 22.02, 'liso', 0x7a2028);
  for (let i = 0; i < 5; i++){
    const [z0, z1, , xr] = seg[i];
    ventana('der', z0 + 1.2, z1 - 1.2, 1.5, 3.1, xr - 0.4, op(3, VOSC));
  }
  pano('fondo', 6, 11, 0, 3, 73.83, 'metal', 0x55585a);
  ventana('fondo', 12.5, 15.5, 1.2, 3, 73.8, op(2, VOSC));
}
