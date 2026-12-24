export const medidas = { ancho: 44.5, fondo: 18, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb9af9c, JUNTA = 0x958c7b, OLIVA = 0x77745a, LADR = 0xa9633f, LADR2 = 0x7d4634;
  const LOSA = 0xbdb5a4, MARCO = 0xd3d6d6, VID = 0x6f8290, VID2 = 0x8d9aa0, REJA = 0xb4b8ba, BLANCO = 0xc9c8c2;
  const N = 8, H = 2.5, B0 = 2.5;
  const F = i => B0 + H * i;
  const R = F(N), TOP = 23.1;
  const W = 1.9, D = 3.4, BAY = 1.6, PIER = 1.2, POD = 1.3;

  function modulo(X, fondoZ, esIzq){
    const box = (u0, u1, y0, y1, z0, z1, mat, col) => {
      const [a, b] = X(u0, u1);
      caja(a, b, y0, y1, z0, z1, mat, col);
    };
    const pan = (u0, u1, y0, y1, z, mat, col) => {
      const [a, b] = X(u0, u1);
      pano('frente', a, b, y0, y1, z, mat, col);
    };
    const ven = (u0, u1, y0, y1, z, o) => {
      const [a, b] = X(u0, u1);
      ventana('frente', a, b, y0, y1, z, o);
    };
    const bar = (u0, u1, y, z, alto) => {
      const [a, b] = X(u0, u1);
      baranda('frente', a, b, y, z, { alto: alto, color: REJA, cada: 1.0 });
      for (let k = 1; k < 3; k++) {
        caja(a, b, y + alto * k / 3 - 0.015, y + alto * k / 3 + 0.015, z - 0.015, z + 0.015, 'metal', REJA);
      }
    };

    // main masses
    box(0, 19.4, 0, R + 0.1, D, fondoZ, 'concreto', BEIGE);
    box(0, 8.1, 0, TOP, W, D, 'concreto', BEIGE);
    box(13.5, 19.4, 0, TOP, W, D, 'concreto', BEIGE);
    box(5.9, 8.1, 0, 23.6, BAY, W, 'concreto', BEIGE);
    box(8.1, 9.0, 0, 23.5, PIER, D, 'ladrillo', LADR);

    // semi-basement and terrace parapet
    box(0, 19.4, 0, B0, POD, D, 'liso', BLANCO);
    box(0, 5.9, 2.2, 3.1, POD - 0.06, POD + 0.12, 'ladrillo', LADR);
    box(5.9, 8.1, 2.2, B0 + 0.05, POD - 0.06, POD + 0.12, 'ladrillo', LADR);
    box(9.0, 19.4, 2.2, 3.1, POD - 0.06, POD + 0.12, 'ladrillo', LADR);
    box(0, 19.4, 2.08, 2.2, POD - 0.09, POD + 0.12, 'ladrillo', LADR2);
    bar(0, 5.8, 3.1, POD, 0.45);
    bar(9.05, 19.4, 3.1, POD, 0.45);

    // olive window strips
    for (const s of [1.6, 15.0]) {
      pan(s, s + 2.8, B0, TOP - 0.25, W - 0.02, 'liso', OLIVA);
      for (let i = 0; i < N; i++) {
        const y = F(i);
        for (const q of [0.06, 1.46]) {
          ven(s + q, s + q + 1.28, y + 0.85, y + 2.23, W - 0.02,
            { vidrio: (i + (q > 1 ? 1 : 0)) % 3 === 0 ? VID2 : VID, marco: MARCO, nx: 2, grosor: 0.05 });
          box(s + q - 0.04, s + q + 1.32, y + 0.74, y + 0.85, W - 0.1, W, 'ladrillo', LADR);
        }
        if (i > 0) pan(s + 1.1, s + 1.7, y + 0.2, y + 0.3, W - 0.03, 'liso', 0x5f5d4b);
      }
    }

    // panel joints on the front
    for (let i = 1; i <= N; i++) {
      for (const s of [[0, 1.6], [4.4, 5.9], [13.5, 15.0], [17.8, 19.4]]) {
        pan(s[0], s[1], F(i) - 0.02, F(i) + 0.02, W - 0.015, 'liso', JUNTA);
      }
    }

    // recessed balcony stack and alternating bay
    for (let i = 0; i < N; i++) {
      const y = F(i);
      box(9.0, 10.0, y, y + H, 2.7, D, 'ladrillo', LADR);
      box(11.92, 12.13, y, y + H, 3.1, D, 'concreto', BEIGE);
      ven(10.05, 11.9, y + 0.12, y + 2.15, D, { vidrio: VID, marco: MARCO, nx: 2 });
      ven(12.15, 13.45, y + 0.12, y + 2.15, D, { vidrio: VID2, marco: MARCO, nx: 2 });
      if (i > 0) {
        box(8.95, 13.6, y - 0.36, y + 0.14, 1.12, D, 'concreto', LOSA);
        bar(9.02, 13.55, y + 0.14, 1.18, 0.92);
      }
      if (i % 2 === 1) {
        box(5.2, 8.8, y - 0.38, y + 0.14, 0.45, W, 'concreto', LOSA);
        bar(5.25, 8.75, y + 0.14, 0.52, 0.92);
        const [a, b] = X(5.25, 8.75);
        for (const e of [['izq', a, X(5.25, 8.75)[0] === X(5.25, 5.3)[0]], ['der', b, X(5.25, 8.75)[1] === X(5.25, 5.3)[1]]]) {
          // the end over the beige wall goes back further than the pier end
          baranda(e[0], 0.52, e[2] ? W : PIER, y + 0.14, e[1], { alto: 0.92, color: REJA, cada: 0.7 });
        }
        ven(5.98, 8.05, y + 0.16, y + 2.1, BAY, { vidrio: VID2, marco: MARCO, nx: 3 });
      } else {
        const b0 = i === 0 ? y + 0.12 : y + 0.3;
        ven(5.98, 8.05, b0, y + 2.1, BAY, { vidrio: VID, marco: MARCO, nx: 2 });
        box(5.98, 8.05, b0 + 0.58, b0 + 0.66, BAY - 0.06, BAY, 'metal', MARCO);
        if (i > 0) box(5.92, 8.1, y + 0.17, y + 0.3, BAY - 0.1, BAY, 'ladrillo', LADR);
      }
    }

    // crown: balcony roof and the raised cap over the bay
    box(9.0, 13.5, R - 0.15, TOP, 1.12, D, 'concreto', BEIGE);
    box(5.3, 8.9, 23.45, 24.05, 0.5, 4.6, 'concreto', LOSA);
    box(5.6, 8.6, R, 23.45, W, 4.6, 'concreto', BEIGE);
    box(5.25, 8.95, 24.05, 24.15, 0.45, 4.65, 'ladrillo', LADR2);

    // roof, parapets and coping
    const [x0, x1] = X(0, 19.4);
    techo(x0, x1, D, fondoZ, R + 0.12, 'concreto', 0x8c8982);
    caja(x0, x0 + 0.18, R, TOP, D, fondoZ, 'concreto', BEIGE);
    caja(x1 - 0.18, x1, R, TOP, D, fondoZ, 'concreto', BEIGE);
    caja(x0, x1, R, TOP, fondoZ - 0.18, fondoZ, 'concreto', BEIGE);
    caja(x0, x0 + 0.22, TOP, TOP + 0.08, W, fondoZ, 'ladrillo', LADR2);
    caja(x1 - 0.22, x1, TOP, TOP + 0.08, W, fondoZ, 'ladrillo', LADR2);
    caja(x0, x1, TOP, TOP + 0.08, fondoZ - 0.22, fondoZ, 'ladrillo', LADR2);
    box(0, 5.3, TOP, TOP + 0.08, W - 0.04, W + 0.25, 'ladrillo', LADR2);
    box(13.5, 19.4, TOP, TOP + 0.08, W - 0.04, W + 0.25, 'ladrillo', LADR2);
    box(8.95, 13.5, TOP, TOP + 0.08, 1.08, 1.35, 'ladrillo', LADR2);

    // blank side walls: panel joints and downpipes
    for (let i = 0; i <= N; i++) {
      pano('izq', W, fondoZ, F(i) - 0.02, F(i) + 0.02, x0 - 0.015, 'liso', JUNTA);
      pano('der', W, fondoZ, F(i) - 0.02, F(i) + 0.02, x1 + 0.015, 'liso', JUNTA);
    }
    caja(x0 - 0.1, x0, 0, TOP, 2.5, 2.6, 'liso', LOSA);
    caja(x1, x1 + 0.1, 0, TOP, 2.5, 2.6, 'liso', LOSA);
  }

  // left module is the mirror image of the right one
  const XI = (u0, u1) => [20.7 - u1, 20.7 - u0];
  const XD = (u0, u1) => [23.7 + u0, 23.7 + u1];
  modulo(XI, 15.0, true);
  modulo(XD, 16.4, false);

  // rear extension of the left module, following the lot
  caja(1.3, 18.4, 0, TOP, 15.0, 16.7, 'concreto', BEIGE);
  techo(1.3, 18.4, 15.0, 16.7, TOP + 0.02, 'concreto', 0x8c8982);

  // rear facade
  function trasera(x0, x1, p){
    const paso = (x1 - x0) / 4;
    for (let k = 0; k < 4; k++) {
      const c = x0 + paso * (k + 0.5);
      const claro = k === 1 || k === 2;
      pano('fondo', c - 1.3, c + 1.3, B0, TOP - 0.25, p + 0.02, claro ? 'ladrillo' : 'liso', claro ? LADR : OLIVA);
      for (let i = 0; i < N; i++) {
        ventana('fondo', c - 1.2, c + 1.2, F(i) + (claro ? 0.4 : 0.85), F(i) + 2.2, p + 0.02,
          { vidrio: VID, marco: MARCO, nx: claro ? 3 : 4 });
      }
    }
    for (let i = 0; i <= N; i++) {
      for (let k = 0; k <= 4; k++) {
        const a = k === 0 ? x0 : x0 + paso * (k - 0.5) + 1.3;
        const b = k === 4 ? x1 : x0 + paso * (k + 0.5) - 1.3;
        pano('fondo', a, b, F(i) - 0.02, F(i) + 0.02, p + 0.015, 'liso', JUNTA);
      }
    }
    pano('fondo', x0, x1, 0, 2.3, p + 0.02, 'ladrillo', LADR);
  }
  trasera(1.3, 18.4, 16.7);
  trasera(23.7, 43.1, 16.4);

  // recessed brick stair core between the modules
  const Z = 5.5;
  caja(20.7, 23.7, 0, R + 0.2, Z, 13.4, 'ladrillo', LADR);
  techo(20.7, 23.7, Z, 13.4, R + 0.22, 'concreto', 0x8c8982);
  caja(20.7, 23.7, R + 0.2, R + 0.5, Z, Z + 0.2, 'concreto', LOSA);
  caja(20.9, 23.5, R + 0.2, 24.0, 8, 11.5, 'concreto', BEIGE);
  for (let i = 0; i < N; i++) {
    const y = F(i);
    if (i > 0) {
      ventana('frente', 21.0, 23.2, y + 0.75, y + 2.15, Z, { vidrio: VID, marco: MARCO, nx: 2 });
      caja(20.95, 23.25, y + 0.65, y + 0.75, Z - 0.08, Z, 'ladrillo', LADR2);
    }
    ventana('fondo', 21.2, 23.2, y + 0.75, y + 2.15, 13.4, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  // terrace, entrance and dark timber pergola in the recess
  caja(20.7, 23.7, 0, B0, 3.1, Z, 'liso', BLANCO);
  caja(20.7, 23.7, 2.2, 3.1, 3.04, 3.22, 'ladrillo', LADR);
  baranda('frente', 20.7, 23.7, 3.1, 3.12, { alto: 0.45, color: REJA, cada: 1.0 });
  ventana('frente', 21.2, 23.0, B0 + 0.02, B0 + 2.1, Z, { vidrio: VID, marco: 0x4a3a30, nx: 2 });
  caja(20.7, 23.7, 4.85, 5.05, 3.0, 3.15, 'liso', 0x4b3328);
  caja(20.7, 23.7, 4.85, 5.05, 5.3, 5.5, 'liso', 0x4b3328);
  for (let k = 0; k < 8; k++) {
    const x = 20.75 + k * 0.4;
    caja(x, x + 0.1, 5.05, 5.17, 2.9, 5.5, 'liso', 0x4b3328);
  }

  // narrow brick links to the neighbouring blocks
  function enlace(x0, x1, z0, z1){
    caja(x0, x1, 0, R, z0, z1, 'ladrillo', LADR);
    techo(x0, x1, z0, z1, R + 0.02, 'concreto', 0x8c8982);
    for (let i = 0; i < N; i++) {
      ventana('frente', x0 + 0.1, x1 - 0.1, F(i) + 0.75, F(i) + 2.15, z0, { vidrio: VID, marco: MARCO });
    }
  }
  enlace(0.3, 1.3, 4.5, 7.0);
  enlace(43.1, 44.05, 10.0, 14.0);
}
