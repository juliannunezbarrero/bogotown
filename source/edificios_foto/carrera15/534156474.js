export const medidas = { ancho: 19.5, fondo: 29.5, alto: 30.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, BLANCO2 = 0xd9dbdd, JUNTA = 0xc3c6c9;
  const AZUL = 0x1c3fa6, VID = 0x2b3448, MARCO = 0x1d2129;
  const W = 19.5, D = 29.5;
  const TX0 = 0.3, TX1 = 19.2, TZ0 = 0.35, TG = 0.75, TZ1 = 25;
  const ROOF = 28.1, TOP = 29.4;

  // ---------- Two-storey base ----------
  caja(0, W, 0, 5.9, 0.9, D, 'liso', BLANCO2);
  caja(0, 0.7, 0, 5.9, 0, 0.9, 'liso', BLANCO);
  caja(17.9, W, 0, 5.9, 0, 0.9, 'liso', BLANCO);
  // cornice: deep fascia, recessed groove, upper lip
  caja(0, W, 5.9, 7.1, 0, D, 'liso', BLANCO);
  caja(0.15, W - 0.15, 7.1, 7.38, 0.15, D - 0.15, 'liso', BLANCO2);
  caja(0, W, 7.38, 7.6, 0, D, 'liso', BLANCO);
  techo(0.05, W - 0.05, TZ1, D - 0.05, 7.62, 'concreto', 0x9a9b99);

  // shopfront glazing: 12 bays
  const BX0 = 0.7, BX1 = 17.9, N = 12, bw = (BX1 - BX0) / N;
  const alta = [0xaab4b3, 0xaab4b3, 0xa3adac, 0x7d8988, 0x828e8d, 0x899493,
                0x7d8988, 0x747f80, 0x838f8e, 0x7b8787, 0x87928f, 0xa3adac];
  const baja = [0x7f8b8d, 0x59646a, 0x6d787b, 0x97a3a3, 0x939f9f, 0x778386,
                0xa7b1b0, 0x353d42, 0x929e9e, 0x8b9798, 0x919d9d, 0x899596];
  for (let i = 0; i < N; i++) {
    const a = BX0 + i * bw, b = a + bw;
    ventana('frente', a, b, 4.0, 5.9, 0.9, {vidrio: alta[i], marco: 0x2a3035, grosor: 0.05, saliente: 0.06});
    if (i === 6) {
      // sliding entrance door, light frame
      ventana('frente', a, b, 0.05, 3.1, 0.9, {vidrio: baja[i], marco: 0xd5d9da, grosor: 0.09, saliente: 0.1, nx: 2});
    } else if (i === 7) {
      ventana('frente', a, b, 0.05, 3.1, 0.9, {vidrio: baja[i], marco: 0x20252a, grosor: 0.08, saliente: 0.08});
    } else {
      ventana('frente', a, b, 2.2, 3.1, 0.9, {vidrio: 0xa9b3b2, marco: 0x2a3035, grosor: 0.04, saliente: 0.06});
      ventana('frente', a, b, 0.35, 2.2, 0.9, {vidrio: baja[i], marco: 0x2a3035, grosor: 0.04, saliente: 0.06});
      caja(a, b, 0, 0.35, 0.8, 0.9, 'liso', AZUL);
    }
  }
  // door handles
  const dm = BX0 + 6.5 * bw;
  caja(dm - 0.14, dm - 0.1, 0.9, 1.7, 0.76, 0.9, 'metal', 0xc8cccd);
  caja(dm + 0.1, dm + 0.14, 0.9, 1.7, 0.76, 0.9, 'metal', 0xc8cccd);

  // blue sign band
  caja(BX0, BX1, 3.1, 4.0, 0.76, 0.9, 'liso', AZUL);
  for (let i = 2; i < N; i += 2) {
    const x = BX0 + i * bw;
    if (i !== 2) pano('frente', x - 0.012, x + 0.012, 3.1, 4.0, 0.75, 'liso', 0x16338a);
  }
  aviso('frente', 2.2, 4.9, 3.2, 3.9, 0.74, 'Colsanitas', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 15.3, 17.6, 3.28, 3.82, 0.74, 'Clínica Dental', {fondo: AZUL, tinta: 0xffffff});
  // Colsanitas petals
  const zl = 0.73;
  cuad([1.55, 3.86, zl], [1.8, 3.8, zl], [1.86, 3.55, zl], [1.62, 3.62, zl], 'liso', 0x5fc3e8);
  cuad([1.9, 3.56, zl], [1.93, 3.78, zl], [2.17, 3.9, zl], [2.12, 3.66, zl], 'liso', 0x8cc63f);
  cuad([1.5, 3.36, zl], [1.66, 3.54, zl], [1.86, 3.5, zl], [1.72, 3.3, zl], 'liso', 0x3fae6a);
  cuad([1.88, 3.5, zl], [2.1, 3.5, zl], [2.16, 3.3, zl], [1.94, 3.27, zl], 'liso', 0x2f9fd8);

  // soffit downlights
  for (let i = 0; i < 6; i++) {
    const x = 2.2 + i * 2.85;
    caja(x - 0.3, x + 0.3, 5.86, 5.9, 0.3, 0.5, 'liso', 0xb9bcbd);
  }

  // ---------- Tower ----------
  caja(TX0, TX1, 7.6, ROOF, TG, TZ1, 'liso', BLANCO);

  // each tier: y0, y1, windows [x0, x1, columns]
  const tiers = [
    {y0: 7.75, y1: 13.9, pisos: 2, v: [[0.9, 2.2, 1], [5.4, 6.8, 1], [7.3, 13.2, 4], [16.7, 17.9, 1]]},
    {y0: 14.4, y1: 19.9, pisos: 2, v: [[0.8, 3.4, 2], [7.3, 12.1, 3], [15.5, 17.9, 2]]},
    {y0: 20.4, y1: 25.9, pisos: 2, v: [[0.8, 2.2, 1], [5.4, 6.8, 1], [7.3, 13.2, 4], [16.9, 18.1, 1]]},
    {y0: 26.4, y1: 29.1, pisos: 1, v: [[0.8, 2.2, 1], [5.4, 6.8, 1], [7.3, 12.1, 3], [15.2, 18.1, 2]]}
  ];
  let yPrev = 7.6;
  for (let t = 0; t < tiers.length; t++) {
    const T = tiers[t];
    // horizontal white band below this tier
    caja(TX0, TX1, yPrev, T.y0, TZ0, TG, 'liso', BLANCO);
    yPrev = T.y1;
    // white piers between the openings
    let x = TX0;
    for (let k = 0; k < T.v.length; k++) {
      caja(x, T.v[k][0], T.y0, T.y1, TZ0, TG, 'liso', BLANCO);
      x = T.v[k][1];
    }
    caja(x, TX1, T.y0, T.y1, TZ0, TG, 'liso', BLANCO);

    // recessed glazing; the top tier leaves an open frame above the roof
    const yt = t === 3 ? ROOF : T.y1;
    const h = (yt - T.y0) / T.pisos;
    for (let k = 0; k < T.v.length; k++) {
      const a = T.v[k][0], b = T.v[k][1], n = T.v[k][2];
      ventana('frente', a, b, T.y0, yt, TG, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.08, nx: n});
      for (let s = 0; s < T.pisos; s++) {
        const ys = T.y0 + s * h;
        if (s > 0) caja(a, b, ys - 0.12, ys + 0.12, 0.66, TG, 'metal', MARCO);
        if (T.pisos > 1) {
          caja(a, b, ys + h * 0.34 - 0.03, ys + h * 0.34 + 0.03, 0.66, TG, 'metal', MARCO);
          caja(a, b, ys + h * 0.7 - 0.03, ys + h * 0.7 + 0.03, 0.66, TG, 'metal', MARCO);
        }
        // a few lighter panes (blinds and reflections)
        const cw = (b - a) / n;
        for (let c = 0; c < n; c++) {
          if ((t * 5 + k * 3 + s * 2 + c * 3) % 7 === 1) {
            caja(a + c * cw + 0.08, a + (c + 1) * cw - 0.08,
                 ys + h * 0.7 + 0.05, ys + h - 0.14, 0.69, TG, 'vidrio', 0x66748a);
          }
        }
      }
    }
  }
  // top beam of the facade, closing the open frames
  caja(TX0, TX1, 29.1, TOP, TZ0, TG, 'liso', BLANCO);

  // SCO sign on the facade
  aviso('frente', 2.65, 4.95, 8.75, 9.65, TZ0 - 0.02, 'SCO', {fondo: BLANCO, tinta: 0x1f5fa8});
  aviso('frente', 2.5, 5.1, 8.45, 8.72, TZ0 - 0.02, 'SOCIEDAD DE CIRUGIA OCULAR SA', {fondo: BLANCO, tinta: 0x2a5c98});

  // ---------- Parapets and roof ----------
  caja(TX0, TX0 + 0.25, ROOF, TOP, TG, TZ1, 'liso', BLANCO);
  caja(TX1 - 0.25, TX1, ROOF, TOP, TG, TZ1, 'liso', BLANCO);
  caja(TX0 + 0.25, TX1 - 0.25, ROOF, TOP, TZ1 - 0.25, TZ1, 'liso', BLANCO);
  techo(TX0 + 0.25, TX1 - 0.25, TG, TZ1 - 0.25, ROOF + 0.02, 'concreto', 0x8f9190);
  // stair and lift core, set back out of street view
  caja(7, 12.5, ROOF, 30.45, 14, 20, 'liso', BLANCO2);
  caja(6.9, 12.6, 30.45, 30.6, 13.9, 20.1, 'concreto', 0xa3a5a4);
  caja(9.2, 10.1, ROOF, 30.2, 13.95, 14, 'metal', 0x6c7276);
  // rooftop equipment
  caja(3, 5, ROOF, 29.3, 15, 17, 'metal', 0xa9adaf);
  caja(14.6, 16.6, ROOF, 29.3, 15, 17, 'metal', 0xa9adaf);

  // ---------- Left side: blank white wall, joints and large sign ----------
  const juntas = [10.75, 14.15, 17.15, 20.15, 23.15, 26.15];
  for (let i = 0; i < juntas.length; i++) {
    const y = juntas[i];
    pano('izq', TZ0, TZ1, y - 0.02, y + 0.02, TX0 - 0.01, 'liso', JUNTA);
    pano('der', TZ0, TZ1, y - 0.02, y + 0.02, TX1 + 0.01, 'liso', JUNTA);
  }
  aviso('izq', 1.8, 7.6, 26.75, 28.85, TX0 - 0.02, 'SCO', {fondo: BLANCO, tinta: 0x1f5fa8});
  aviso('izq', 1.8, 7.6, 26.3, 26.7, TX0 - 0.02, 'SOCIEDAD DE CIRUGIA OCULAR SA', {fondo: BLANCO, tinta: 0x2a5c98});

  // ---------- Right side: mostly blank, narrow windows toward the rear ----------
  for (let s = 0; s < 3; s++) {
    const y0 = 17.5 + s * 3;
    ventana('der', 11, 12.4, y0, y0 + 2.2, TX1, {vidrio: VID, marco: MARCO, ny: 2});
    ventana('der', 18, 20.6, y0, y0 + 2.2, TX1, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Back ----------
  rejilla(TX0 + 0.6, TX1 - 0.6, 7.9, 27.8, 5, 7, (a0, a1, y0, y1, i, j) => {
    const estrecha = (i + j) % 2 === 0;
    ventana('fondo', a0, estrecha ? a0 + (a1 - a0) * 0.6 : a1, y0, y1, TZ1,
      {vidrio: VID, marco: MARCO, nx: estrecha ? 1 : 2, ny: 2});
  }, {margenX: 0.45, margenY: 0.35});
  rejilla(0.8, W - 0.8, 0.6, 5.7, 5, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 2 && j === 0) {
      caja(a0, a1, 0, y1, D - 0.06, D, 'metal', 0x6c7276);
    } else {
      ventana('fondo', a0, a1, y0, y1, D - 0.08, {vidrio: 0x4a5660, marco: MARCO, nx: 2});
    }
  }, {margenX: 0.5, margenY: 0.35});
  baranda('fondo', 0.1, W - 0.1, 7.6, D - 0.15, {alto: 1.0, color: 0x50565a, cada: 0.6});
}
