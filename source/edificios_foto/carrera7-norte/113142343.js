export const medidas = { ancho: 45.6, fondo: 45.8, alto: 47 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xbdbdb8, C2 = 0xa9aaa6, J = 0x8f918e, G = 0x587486, G2 = 0x3c5262;
  const M = 0xaab2b5, LV = 0x92979a, D = 0x3b4043;
  const X0 = 0.4, X1 = 28.8, ZF = 0.9, ZB = 27, BASE = 12, H = 3.6, N = 8;
  const YT = BASE + N * H, TOP = 44.6;

  // ---- Main volumes ----
  caja(X0, X1, 0, BASE, ZF, ZB, 'concreto', C);
  caja(X0, X1, BASE, TOP - 0.7, ZF, ZB, 'concreto', C);
  caja(X0, X1, 0, BASE, ZB, 40.5, 'concreto', C);
  caja(6.2, X1, 0, 8.2, 40.5, 44, 'concreto', C2);
  caja(X1, 42, 0, 8.2, 16.6, 44, 'concreto', C);

  // ---- Projecting concrete frame of the main facade ----
  caja(26, X1, 0, YT, 0.2, ZF, 'concreto', C);
  caja(21, 23.2, BASE, YT - H - 0.3, 0.2, ZF, 'concreto', C);
  caja(14.2, 21, YT - H - 2.2, YT - H - 0.3, 0.2, ZF, 'concreto', C);
  caja(X0, X1, YT, TOP, 0.2, ZF, 'concreto', C);
  caja(X0, 26, BASE - 0.9, BASE, 0.2, ZF, 'concreto', C);
  caja(21, 26, 0, BASE - 0.9, 0.2, ZF, 'concreto', C);
  caja(X0, 1.0, 0, YT, 0.2, ZF, 'concreto', C);

  // Panel joints in the concrete
  for (let i = 0; i <= 11; i++) {
    const y = 1.2 + i * 3.6;
    if (y < YT) {
      pano('frente', 26, X1, y, y + 0.05, 0.18, 'liso', J);
      pano('der', 0.2, ZB, y, y + 0.05, X1 + 0.02, 'liso', J);
    }
  }
  for (let i = 1; i < 10; i++) {
    const x = X0 + i * 2.84;
    pano('frente', x, x + 0.04, YT, TOP, 0.18, 'liso', J);
  }
  for (let k = 0; k < 4; k++) {
    pano('frente', 21, 26, 1.8 + k * 2.4, 1.85 + k * 2.4, 0.18, 'liso', J);
  }
  pano('frente', 23.5, 23.54, 0, BASE, 0.18, 'liso', J);

  // ---- Office floors: curtain wall ----
  const tramo = (a0, a1, y, nx) => {
    pano('frente', a0, a1, y, y + 1.0, ZF - 0.03, 'vidrio', G2);
    ventana('frente', a0, a1, y + 1.0, y + H, ZF - 0.03,
      {vidrio: G, marco: M, grosor: 0.07, saliente: 0.08, nx: nx, ny: 1});
  };
  // pale top-hung vents, slightly open
  const abierta = (a0, a1, y) => {
    inclinado(a0, a1, y, ZF - 0.42, y + 0.5, ZF - 0.05, 'metal', 0xd4dadb);
  };
  for (let f = 0; f < N; f++) {
    const y = BASE + f * H;
    if (f === N - 1) {
      tramo(1.0, 14.2, y, 9);
      tramo(14.2, 26, y, 8);
      abierta(16, 17.4, y + 1.1);
      abierta(23.7, 25.3, y + 1.1);
    } else {
      tramo(1.0, 14.2, y, 9);
      if (f === N - 2) {
        ventana('frente', 14.2, 21, y, y + H - 2.2, ZF - 0.03,
          {vidrio: G, marco: M, nx: 5, ny: 1});
      } else {
        tramo(14.2, 21, y, 5);
        abierta(17, 18.3, y + 1.1);
        if (f % 2 === 0) abierta(19.7, 20.9, y + 1.1);
      }
      tramo(23.2, 26, y, 2);
      abierta(23.3, 24.5, y + 1.1);
      if (f % 3 !== 1) abierta(24.7, 25.9, y + 1.1);
    }
    if (f % 2 === 1) abierta(2.5, 3.9, y + 1.1);
    abierta(8.4, 9.8, y + 1.1);
  }
  // Vertical edge between the blue curtain wall and the framed bay
  caja(14.05, 14.35, BASE, YT, 0.45, ZF, 'metal', M);

  // ---- Number on the crown ----
  aviso('frente', 21.2, 26.2, YT + 0.6, TOP - 0.6, 0.15, '128', {fondo: C, tinta: 0x44474a});

  // ---- Louvred podium ----
  pano('frente', 1.0, 21, 4.2, BASE - 0.9, ZF - 0.03, 'metal', 0x6d7376);
  for (let x = 1.1; x < 20.9; x += 0.42) {
    caja(x, x + 0.14, 4.2, BASE - 0.9, 0.5, ZF, 'metal', LV);
  }
  caja(1.0, 21, 7.5, 7.7, 0.42, ZF, 'metal', M);
  caja(1.0, 21, 3.7, 4.2, 0.2, ZF, 'concreto', C);

  // ---- Ground floor ----
  rejilla(1.2, 14.2, 0.4, 3.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF - 0.03, {vidrio: G2, marco: D, nx: 2, ny: 1});
  }, {margenX: 0.2, margenY: 0});
  ventana('frente', 14.6, 20.8, 0.05, 3.6, ZF - 0.03,
    {vidrio: G2, marco: D, grosor: 0.1, nx: 4, ny: 1});
  caja(14.2, 21, 3.4, 3.65, -0.9, ZF, 'metal', D);

  // ---- Right side of the tower ----
  for (let f = 0; f < N; f++) {
    const y = BASE + f * H;
    rejilla(5, 25, y + 1.0, y + 3.1, 5, 1, (a0, a1, y0, y1) => {
      ventana('der', a0, a1, y0, y1, X1 + 0.02, {vidrio: G, marco: M, nx: 2, ny: 1});
    }, {margenX: 0.6, margenY: 0});
  }
  pano('der', 3, 15.5, 4.2, 11, X1 + 0.02, 'metal', 0x6d7376);
  for (let z = 3.1; z < 15.3; z += 0.5) {
    caja(X1, X1 + 0.18, 4.2, 11, z, z + 0.15, 'metal', LV);
  }

  // ---- Left side: mostly blank with a stair window strip ----
  for (let f = 0; f < N; f++) {
    const y = BASE + f * H;
    ventana('izq', 3, 8, y + 1.0, y + 3.1, X0 - 0.02, {vidrio: G, marco: M, nx: 3, ny: 1});
    ventana('izq', 18, 23, y + 1.0, y + 3.1, X0 - 0.02, {vidrio: G, marco: M, nx: 3, ny: 1});
    pano('izq', ZF, ZB, y, y + 0.05, X0 - 0.02, 'liso', J);
  }

  // ---- Back of the tower ----
  for (let f = 0; f < N; f++) {
    const y = BASE + f * H;
    rejilla(1.6, 27.6, y + 1.0, y + 3.1, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB + 0.02, {vidrio: G, marco: M, nx: 3, ny: 1});
    }, {margenX: 0.35, margenY: 0});
  }

  // ---- Low rear and right wings ----
  for (let f = 0; f < 2; f++) {
    const y = 0.9 + f * 3.8;
    rejilla(29.4, 41.6, y, y + 2.3, 4, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, 16.58, {vidrio: G, marco: M, nx: 2, ny: 1});
    }, {margenX: 0.3, margenY: 0});
    rejilla(18, 43, y, y + 2.3, 7, 1, (a0, a1, y0, y1) => {
      ventana('der', a0, a1, y0, y1, 42.02, {vidrio: G, marco: M, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0});
    rejilla(7, 41, y, y + 2.3, 9, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 44.02, {vidrio: G, marco: M, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  }

  // ---- Roofs, parapets and plant ----
  const R = 0x85878a;
  techo(X0 + 0.3, X1 - 0.3, ZF, ZB - 0.3, TOP - 0.67, 'concreto', R);
  caja(X0, X0 + 0.3, TOP - 0.7, TOP, ZF, ZB, 'concreto', C);
  caja(X1 - 0.3, X1, TOP - 0.7, TOP, ZF, ZB, 'concreto', C);
  caja(X0 + 0.3, X1 - 0.3, TOP - 0.7, TOP, ZB - 0.3, ZB, 'concreto', C);
  caja(9, 19, TOP - 0.7, 46.9, 11, 20, 'concreto', C2);
  for (let i = 0; i < 3; i++) {
    caja(20.5 + i * 2.2, 22 + i * 2.2, TOP - 0.7, TOP + 0.6, 14, 16.5, 'metal', M);
  }

  techo(X0, X1, ZB, 40.5, BASE + 0.03, 'concreto', R);
  baranda('fondo', X0, X1, BASE, 40.4, {alto: 1.0, color: M, cada: 1.2});
  baranda('izq', ZB, 40.4, BASE, X0 + 0.1, {alto: 1.0, color: M, cada: 1.2});
  baranda('der', ZB, 40.4, BASE, X1 - 0.1, {alto: 1.0, color: M, cada: 1.2});

  techo(X1, 42, 16.6, 44, 8.23, 'concreto', R);
  caja(X1, 42, 8.2, 8.9, 16.6, 16.9, 'concreto', C);
  caja(41.7, 42, 8.2, 8.9, 16.9, 44, 'concreto', C);
  caja(6.2, 41.7, 8.2, 8.9, 43.7, 44, 'concreto', C);
  caja(33, 36, 8.2, 9.7, 26, 30, 'metal', M);
}
