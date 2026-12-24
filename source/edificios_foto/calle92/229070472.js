export const medidas = { ancho: 20.6, fondo: 33.0, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xaaa89b, MURO2 = 0xa19f92, BANDA = 0xb0aea2, MARCO = 0xe2e3df;
  const OSCURO = 0x4a4c4e, ALF = 0xc9c8c0, TECHO = 0x85837c;
  const V_OSC = 0x56616a, V_CORT = 0xaeb8c2, V_PB = 0x7c7a71, V_PH = 0x8da1b4;

  // thin box attached to a wall plane, projecting d outwards
  const pieza = (c, a0, a1, y0, y1, p, d, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (c === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };

  // window units: 'A' = narrow | wide | split casement | wide ; 'B' = narrow | wide | narrow
  const unidad = (c, a0, a1, y0, y1, p, tipo, vidrio, persiana) => {
    const w = a1 - a0, yt = y0 + (y1 - y0) * 0.66;
    const o = { vidrio: vidrio, marco: MARCO, grosor: 0.045, saliente: 0.06 };
    const v = (f0, f1, b, t) => ventana(c, a0 + w * f0, a0 + w * f1, b, t, p, o);
    const cortina = (f0, f1) => {
      if (persiana > 0) pieza(c, a0 + w * f0 + 0.05, a0 + w * f1 - 0.05,
        y1 - (y1 - y0) * persiana, y1 - 0.05, p, 0.045, 'liso', 0xc3c7c8);
    };
    if (tipo === 'A') {
      v(0, 0.13, y0, yt); v(0, 0.13, yt, y1);
      v(0.13, 0.43, y0, y1); cortina(0.13, 0.43);
      v(0.43, 0.68, yt, y1);
      v(0.43, 0.555, y0, yt); v(0.555, 0.68, y0, yt);
      v(0.68, 1, y0, y1); cortina(0.68, 1);
    } else {
      v(0, 0.19, y0, yt); v(0, 0.19, yt, y1);
      v(0.19, 0.81, y0, y1); cortina(0.19, 0.81);
      v(0.81, 1, y0, yt); v(0.81, 1, yt, y1);
    }
    pieza(c, a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, p, 0.1, 'liso', ALF);
  };

  // ---------- MASSING ----------
  // ground floor, set back under the upper floors
  caja(0.7, 17.9, 0, 4.85, 1.0, 4.4, 'concreto', MURO);
  caja(0.7, 9.1, 0, 4.85, 0.7, 1.0, 'concreto', MURO);
  caja(12.7, 17.9, 0, 4.85, 0.7, 1.0, 'concreto', MURO);
  caja(9.1, 12.7, 2.1, 4.85, 0.7, 1.0, 'concreto', MURO);
  caja(0.7, 16.0, 0, 4.85, 4.4, 29.5, 'concreto', MURO);
  // three upper floors
  caja(0.2, 17.9, 4.85, 13.0, 0, 4.4, 'concreto', MURO);
  caja(0.2, 16.0, 4.85, 13.0, 4.4, 29.5, 'concreto', MURO);
  // projecting crown band
  caja(0.0, 18.15, 13.0, 14.5, -0.55, 4.4, 'concreto', BANDA);
  caja(0.0, 16.15, 13.0, 14.5, 4.4, 29.6, 'concreto', BANDA);
  // low rear annexe
  caja(11.8, 16.0, 0, 3.2, 29.5, 32.9, 'concreto', MURO2);
  caja(16.0, 20.5, 0, 3.2, 29.9, 32.9, 'concreto', MURO2);
  techo(11.8, 16.0, 29.65, 32.9, 3.22, 'concreto', TECHO);
  techo(16.0, 20.5, 29.9, 32.9, 3.22, 'concreto', TECHO);

  // ---------- MAIN FACADE ----------
  const filas = [[6.0, 7.6], [8.7, 10.3], [11.4, 12.88]];
  const vanos = [[0.32, 4.8, 'A'], [6.2, 9.1, 'B'], [9.8, 12.65, 'B'], [13.1, 17.75, 'A']];
  const pers = [[0, 0.62, 0.62, 0.55], [0, 0, 0.2, 0.5], [0, 0, 0, 0]];
  filas.forEach((f, j) => vanos.forEach((q, i) => {
    unidad('frente', q[0], q[1], f[0], f[1], 0, q[2], j === 2 ? V_CORT : V_OSC, pers[j][i]);
  }));
  // ground floor windows with slatted blinds
  [[1.0, 4.85, 'A'], [6.25, 9.1, 'B'], [9.8, 12.65, 'B'], [13.1, 17.7, 'A']].forEach(q => {
    unidad('frente', q[0], q[1], 3.1, 4.75, 0.7, q[2], V_PB, 0);
    for (let k = 0; k < 8; k++) {
      const y = 3.2 + k * 0.185;
      pieza('frente', q[0] + 0.05, q[1] - 0.05, y, y + 0.085, 0.7, 0.045, 'liso', 0xb9b5a7);
    }
  });
  // for-sale notice and street plate
  aviso('frente', 13.95, 14.8, 6.75, 7.4, -0.08, 'SE VENDE', { fondo: 0xe6e6ea, tinta: 0xb52a35 });
  pieza('frente', 1.7, 2.2, 5.05, 5.3, 0, 0.04, 'metal', 0x1f5a41);
  pieza('frente', 2.22, 2.36, 5.05, 5.3, 0, 0.04, 'metal', 0xa52f35);

  // garage door, recessed
  caja(9.1, 12.7, 0, 2.1, 0.92, 1.0, 'metal', 0xd9dcdc);
  for (let k = 0; k < 18; k++) {
    const x = 9.2 + k * 0.194;
    caja(x, x + 0.07, 0.08, 2.02, 0.89, 0.92, 'metal', 0xeaecec);
  }
  caja(9.1, 12.7, 1.02, 1.12, 0.87, 0.92, 'metal', 0xc3c7c7);
  caja(9.1, 12.7, 0, 0.08, 0.87, 0.92, 'metal', 0xa9adad);
  caja(9.1, 9.17, 0, 2.1, 0.82, 0.92, 'metal', 0x8b8e8c);
  caja(12.63, 12.7, 0, 2.1, 0.82, 0.92, 'metal', 0x8b8e8c);
  // floodlights above the garage
  caja(10.86, 10.96, 2.65, 2.9, 0.58, 0.7, 'metal', OSCURO);
  caja(10.7, 11.12, 2.8, 2.92, 0.45, 0.6, 'metal', OSCURO);

  // ---------- LEFT FACADE ----------
  const bahias = [[1.1, 4.3], [5.4, 8.6], [10.0, 13.0], [17.4, 20.4], [21.6, 24.6], [25.8, 28.8]];
  bahias.forEach((b, i) => {
    filas.forEach((f, j) => unidad('izq', b[0], b[1], f[0], f[1], 0.2, 'B', j === 2 ? V_CORT : V_OSC, (i + j) % 3 === 0 ? 0.5 : 0));
    unidad('izq', b[0], b[1], 3.1, 4.75, 0.7, 'B', V_PB, 0);
  });
  // stair hall and side entrance
  filas.forEach(f => ventana('izq', 14.4, 16.0, f[0], f[1], 0.2, { vidrio: V_OSC, marco: MARCO, nx: 2 }));
  ventana('izq', 14.1, 16.3, 0.1, 2.4, 0.7, { vidrio: V_OSC, marco: 0x6a6660, nx: 2, grosor: 0.09 });
  caja(0.15, 0.7, 2.5, 2.65, 13.9, 16.5, 'concreto', BANDA);
  ventana('izq', 14.4, 16.0, 3.1, 4.75, 0.7, { vidrio: V_PB, marco: MARCO, nx: 2 });

  // ---------- RIGHT FACADE ----------
  [[6.0, 9.0], [11.0, 14.0], [16.5, 19.5], [22.0, 25.0]].forEach(b => {
    filas.forEach((f, j) => {
      ventana('der', b[0], b[1], f[0], f[1], 16.0, { vidrio: j === 2 ? V_CORT : V_OSC, marco: MARCO, nx: 3 });
      pieza('der', b[0] - 0.05, b[1] + 0.05, f[0] - 0.07, f[0], 16.0, 0.1, 'liso', ALF);
    });
    ventana('der', b[0], b[1], 3.1, 4.75, 16.0, { vidrio: V_PB, marco: MARCO, nx: 3 });
  });

  // ---------- BACK ----------
  [[1.4, 4.6], [6.2, 9.4], [11.6, 14.8]].forEach((b, i) => {
    filas.forEach((f, j) => {
      ventana('fondo', b[0], b[1], f[0], f[1], 29.5, { vidrio: j === 2 ? V_CORT : V_OSC, marco: MARCO, nx: 3 });
      pieza('fondo', b[0] - 0.05, b[1] + 0.05, f[0] - 0.07, f[0], 29.5, 0.1, 'liso', ALF);
    });
    if (i < 2) ventana('fondo', b[0], b[1], 3.1, 4.75, 29.5, { vidrio: V_PB, marco: MARCO, nx: 3 });
  });
  ventana('fondo', 13.0, 15.0, 1.1, 2.4, 32.9, { vidrio: V_OSC, marco: MARCO, nx: 2 });

  // ---------- GLAZED PENTHOUSE ----------
  caja(4.6, 17.8, 14.5, 15.75, -0.3, 4.4, 'liso', 0xb9bcbb);
  caja(4.6, 15.8, 14.5, 15.75, 4.4, 10.0, 'liso', 0xb9bcbb);
  const vph = { vidrio: V_PH, marco: MARCO, grosor: 0.05 };
  const cortes = [4.6, 5.3, 8.0, 9.7, 13.0, 15.5, 17.8];
  for (let k = 0; k < cortes.length - 1; k++)
    ventana('frente', cortes[k], cortes[k + 1], 14.55, 15.72, -0.3, vph);
  ventana('der', -0.25, 4.35, 14.55, 15.72, 17.8, { vidrio: V_PH, marco: MARCO, grosor: 0.05, nx: 3 });
  ventana('der', 4.6, 9.9, 14.55, 15.72, 15.8, { vidrio: V_PH, marco: MARCO, grosor: 0.05, nx: 3 });
  ventana('izq', -0.2, 9.9, 14.55, 15.72, 4.6, { vidrio: V_PH, marco: MARCO, grosor: 0.05, nx: 5 });
  ventana('fondo', 5.0, 15.4, 14.55, 15.72, 10.0, { vidrio: V_PH, marco: MARCO, grosor: 0.05, nx: 5 });

  // covered open terrace at the left corner
  [[0.15, -0.4], [2.3, -0.4], [0.15, 3.2], [0.15, 6.6], [0.15, 9.8]].forEach(q =>
    caja(q[0], q[0] + 0.09, 14.5, 15.75, q[1], q[1] + 0.09, 'metal', MARCO));
  baranda('frente', 0.2, 4.6, 14.5, -0.35, { alto: 0.75, color: MARCO, vidrio: V_PH });
  baranda('izq', -0.35, 9.85, 14.5, 0.2, { alto: 0.75, color: MARCO, vidrio: V_PH });

  // thin roof slab with dark edge
  caja(0.05, 18.1, 15.75, 15.9, -0.5, 4.4, 'metal', OSCURO);
  caja(0.05, 16.05, 15.75, 15.9, 4.4, 10.2, 'metal', OSCURO);
  techo(0.15, 18.0, -0.4, 4.4, 15.92, 'concreto', TECHO);
  techo(0.15, 15.95, 4.4, 10.1, 15.92, 'concreto', TECHO);
  // projecting beam ends
  [4.5, 4.9, 6.3, 6.6, 8.8, 12.8, 14.9, 15.3, 16.5].forEach(x =>
    caja(x, x + 0.09, 15.88, 16.02, -1.05, 0.6, 'metal', 0x39393c));

  // ---------- REAR ROOF ----------
  techo(0.2, 15.95, 10.2, 29.4, 14.52, 'concreto', TECHO);
  caja(0.0, 0.2, 14.5, 15.0, 10.2, 29.6, 'concreto', BANDA);
  caja(15.95, 16.15, 14.5, 15.0, 10.2, 29.6, 'concreto', BANDA);
  caja(0.2, 15.95, 14.5, 15.0, 29.4, 29.6, 'concreto', BANDA);
  // stair / tank housing and chimney
  caja(6.0, 10.5, 14.5, 16.4, 13.5, 17.5, 'concreto', MURO2);
  caja(5.9, 10.6, 16.4, 16.52, 13.4, 17.6, 'concreto', TECHO);
  caja(9.0, 9.5, 15.9, 16.65, 5.5, 6.0, 'concreto', MURO2);
  caja(8.9, 9.6, 16.65, 16.8, 5.4, 6.1, 'metal', OSCURO);
}
