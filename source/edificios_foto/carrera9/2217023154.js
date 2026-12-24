export const medidas = { ancho: 48.8, fondo: 18.4, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb99f78, CAFE = 0x68503f, BLANCO = 0xdcdad3, GRIS = 0x68727d;
  const METAL = 0x9a9fa3, MARCO = 0xd5d6d3, LOSA = 0x99968f;
  const VID = [0xa9b2b5, 0x8f9a9f, 0x56636b, 0xb5babb, 0x748087];
  const H = 2.6, N = 5, YT = 13.2, YP = 14.1, YA = 15.8;
  const vid = (i, k) => VID[(i * 3 + k * 2 + ((i * k) % 3)) % 5];

  // horizontal-bar railing on the three open sides of a front balcony
  function barandal(x0, x1, z0, z1, y){
    const t = 0.04, h = 0.5;
    for (const x of [x0, (x0 + x1) / 2 - t / 2, x1 - t]) caja(x, x + t, y, y + h, z0, z0 + t, 'metal', METAL);
    for (let k = 0; k < 3; k++){
      const yy = y + 0.13 + k * 0.165;
      caja(x0, x1, yy, yy + t, z0, z0 + t, 'metal', METAL);
      caja(x0, x0 + t, yy, yy + t, z0, z1, 'metal', METAL);
      caja(x1 - t, x1, yy, yy + t, z0, z1, 'metal', METAL);
    }
  }

  function bloque(o, s){
    const X = v => o + v;
    // main volume
    caja(X(1.5), X(21.7), 0, YT, 1.0, 17.5, 'ladrillo', CAFE);
    techo(X(1.5), X(21.7), 1.0, 17.5, YT + 0.02, 'concreto', LOSA);

    // front layer, open at the balcony bays
    const tramos = [
      [1.5, 3.1, CAFE], [3.1, 6.1, TAN], [6.1, 7.0, CAFE], [9.0, 14.8, TAN],
      [16.7, 17.7, CAFE], [17.7, 20.2, TAN], [20.2, 21.7, CAFE]
    ];
    for (const [a, b, c] of tramos) caja(X(a), X(b), 0, YT, 0, 1.0, 'ladrillo', c);

    // grey frames: beams and posts
    caja(X(1.5), X(9.25), 12.75, 13.25, -0.5, 1.0, 'liso', GRIS);
    caja(X(14.4), X(21.7), 12.75, 13.25, -0.5, 1.0, 'liso', GRIS);
    caja(X(9.0), X(9.25), 0, 12.75, -0.35, 0.1, 'liso', GRIS);
    caja(X(14.4), X(14.8), 0, 12.75, -0.35, 0.1, 'liso', GRIS);
    caja(X(1.4), X(1.5), 12.75, 13.25, 0.3, 2.9, 'liso', GRIS);
    caja(X(21.7), X(21.8), 12.75, 13.25, 0.3, 2.9, 'liso', GRIS);

    // front windows
    for (let i = 0; i < N; i++){
      const y = i * H, k = i + s;
      ventana('frente', X(3.15), X(4.55), y + 0.8, y + 2.2, 0, {vidrio: vid(k, 0), marco: MARCO, nx: 2});
      ventana('frente', X(4.7), X(6.05), y + 0.8, y + 2.2, 0, {vidrio: vid(k, 1), marco: MARCO, nx: 2});
      pano('frente', X(4.55), X(4.7), y + 0.8, y + 2.2, -0.03, 'liso', BLANCO);
      ventana('frente', X(9.3), X(11.5), y + 0.62, y + 2.27, 0, {vidrio: vid(k, 2), marco: MARCO, nx: 3});
      caja(X(11.5), X(11.9), y + 0.62, y + 2.27, -0.05, 0.05, 'liso', BLANCO);
      ventana('frente', X(11.9), X(14.35), y + 0.62, y + 2.27, 0, {vidrio: vid(k, 3), marco: MARCO, nx: 4});
      ventana('frente', X(17.75), X(18.9), y + 0.8, y + 2.2, 0, {vidrio: vid(k, 4), marco: MARCO, nx: 2});
      ventana('frente', X(19.02), X(20.15), y + 0.8, y + 2.2, 0, {vidrio: vid(k, 5), marco: MARCO, nx: 2});
      pano('frente', X(18.9), X(19.02), y + 0.8, y + 2.2, -0.03, 'liso', BLANCO);

      // recessed balcony doors and projecting white balconies
      for (const [a, b, q] of [[7.0, 9.0, 6], [14.8, 16.7, 7]]){
        pano('frente', X(a), X(b), y, y + H, 0.98, 'liso', 0x8d9092);
        ventana('frente', X(a + 0.12), X(b - 0.12), y + 0.06, y + 2.3, 0.97, {vidrio: vid(k, q) === 0xb5babb ? 0x748087 : 0x465259, marco: METAL, nx: 2});
        if (i > 0){
          const x0 = X(a - 0.1), x1 = X(b - 0.02), y0 = y - 0.25, y1 = y + 0.65;
          caja(X(a), X(b), y0, y, 0, 1.0, 'liso', BLANCO);
          caja(x0, x1, y0, y, -0.8, 0, 'liso', BLANCO);
          caja(x0, x1, y, y1, -0.8, -0.68, 'liso', BLANCO);
          caja(x0, x0 + 0.1, y, y1, -0.68, 0, 'liso', BLANCO);
          caja(x1 - 0.1, x1, y, y1, -0.68, 0, 'liso', BLANCO);
          barandal(x0, x1, -0.8, 0, y1);
        }
      }
    }

    // front parapets
    caja(X(1.5), X(2.7), YT, 13.5, 0, 0.25, 'ladrillo', CAFE);
    caja(X(2.7), X(7.3), YT, 14.3, 0, 0.3, 'ladrillo', CAFE);
    caja(X(7.3), X(16.4), YT, YP, 0, 0.25, 'ladrillo', TAN);
    caja(X(16.4), X(21.7), YT, YP, 0, 0.3, 'ladrillo', CAFE);
    baranda('frente', X(7.4), X(16.3), YP, 0.12, {alto: 0.4, color: METAL, cada: 0.9});
    // side and rear parapets
    caja(X(1.5), X(1.7), YT, YP, 0.3, 17.5, 'ladrillo', CAFE);
    caja(X(21.5), X(21.7), YT, YP, 0.3, 17.5, 'ladrillo', CAFE);
    caja(X(1.7), X(21.5), YT, YP, 17.25, 17.5, 'ladrillo', TAN);

    // set-back rooftop level
    caja(X(2.8), X(11.8), YT, YA, 4.2, 14.5, 'liso', BLANCO);
    caja(X(11.8), X(20.6), YT, YA - 0.15, 4.2, 14.5, 'ladrillo', TAN);
    techo(X(2.8), X(11.8), 4.2, 14.5, YA + 0.02, 'concreto', LOSA);
    techo(X(11.8), X(20.6), 4.2, 14.5, YA - 0.13, 'concreto', LOSA);
    for (const [a, b] of [[3.8, 6.4], [7.8, 10.8], [12.8, 15.4], [16.8, 19.6]]){
      ventana('frente', X(a), X(b), 13.35, 15.3, 4.2, {vidrio: 0x65737a, marco: MARCO, nx: 3});
      ventana('fondo', X(a), X(b), 14.0, 15.3, 14.5, {vidrio: 0x7c898e, marco: MARCO, nx: 3});
    }

    // steel and glass pergolas over the front terrace
    for (const [a, b] of [[2.2, 11.6], [11.9, 21.3]]){
      caja(X(a), X(b), 15.82, 15.96, 1.0, 1.12, 'metal', 0xd0d3d3);
      caja(X(a), X(b), 15.82, 15.96, 4.1, 4.22, 'metal', 0xd0d3d3);
      const n = 9;
      for (let k = 0; k <= n; k++){
        const x = X(a) + (b - a - 0.08) * k / n;
        caja(x, x + 0.08, 15.84, 15.96, 1.12, 4.1, 'metal', 0xd0d3d3);
        if (k % 3 === 0) caja(x, x + 0.08, YT, 15.82, 1.0, 1.1, 'metal', 0xd0d3d3);
      }
      caja(X(a), X(b), 15.96, 16.0, 1.0, 4.22, 'vidrio', 0xa9bcb8);
    }

    // rear facade
    for (const [a, b] of [[3.1, 6.1], [7.0, 16.7], [17.7, 20.2]])
      pano('fondo', X(a), X(b), 0, YT, 17.52, 'ladrillo', TAN);
    caja(X(1.5), X(21.7), 12.75, 13.2, 17.5, 17.8, 'liso', GRIS);
    for (let i = 0; i < N; i++){
      const y = i * H, k = i + s + 2;
      ventana('fondo', X(3.2), X(6.0), y + 0.8, y + 2.2, 17.52, {vidrio: vid(k, 1), marco: MARCO, nx: 4});
      ventana('fondo', X(9.3), X(11.5), y + 0.62, y + 2.27, 17.52, {vidrio: vid(k, 2), marco: MARCO, nx: 3});
      ventana('fondo', X(11.9), X(14.3), y + 0.62, y + 2.27, 17.52, {vidrio: vid(k, 3), marco: MARCO, nx: 3});
      ventana('fondo', X(17.8), X(20.1), y + 0.8, y + 2.2, 17.52, {vidrio: vid(k, 4), marco: MARCO, nx: 4});
      for (const [a, b] of [[7.0, 9.0], [14.8, 16.7]]){
        ventana('fondo', X(a + 0.1), X(b - 0.1), y + 0.06, y + 2.3, 17.52, {vidrio: 0x4d5a61, marco: METAL, nx: 2});
        if (i > 0){
          caja(X(a), X(b), y - 0.25, y, 17.5, 18.3, 'liso', BLANCO);
          caja(X(a), X(b), y, y + 0.65, 18.2, 18.3, 'liso', BLANCO);
          caja(X(a), X(a + 0.1), y, y + 0.65, 17.5, 18.2, 'liso', BLANCO);
          caja(X(b - 0.1), X(b), y, y + 0.65, 17.5, 18.2, 'liso', BLANCO);
          baranda('fondo', X(a), X(b), y + 0.65, 18.25, {alto: 0.5, color: METAL, cada: 0.4});
        }
      }
    }
  }

  bloque(0, 0);
  bloque(26, 2);

  // left white wing, set back, with corner balconies
  caja(0.1, 1.5, 0, YA, 5.4, 15.3, 'liso', BLANCO);
  caja(1.5, 2.8, YT, YA, 5.4, 14.5, 'liso', BLANCO);
  techo(0.1, 2.8, 5.4, 14.5, YA + 0.02, 'concreto', LOSA);
  caja(0.1, 1.5, 12.95, 13.9, 3.0, 5.4, 'liso', BLANCO);
  // right white wing: follows the slightly oblique lot limit
  caja(47.7, 48.1, 0, YA, 5.4, 11.8, 'liso', BLANCO);
  caja(46.6, 47.7, YT, YA, 5.4, 11.8, 'liso', BLANCO);
  techo(46.6, 48.1, 5.4, 11.8, YA + 0.02, 'concreto', LOSA);
  caja(47.7, 48.5, 12.95, 13.9, 3.0, 5.4, 'liso', BLANCO);

  for (let i = 0; i < N; i++){
    const y = i * H;
    // corner balconies on both ends
    if (i > 0){
      caja(0.1, 1.5, y - 0.25, y, 3.0, 5.4, 'liso', BLANCO);
      caja(0.1, 1.5, y, y + 0.6, 3.0, 3.1, 'liso', BLANCO);
      caja(0.1, 0.2, y, y + 0.6, 3.1, 5.4, 'liso', BLANCO);
      baranda('frente', 0.12, 1.5, y + 0.6, 3.05, {alto: 0.5, color: METAL, cada: 0.35});
      baranda('izq', 3.05, 5.4, y + 0.6, 0.15, {alto: 0.5, color: METAL, cada: 0.35});
      caja(47.7, 48.5, y - 0.25, y, 3.0, 5.4, 'liso', BLANCO);
      caja(47.7, 48.5, y, y + 0.6, 3.0, 3.1, 'liso', BLANCO);
      caja(48.4, 48.5, y, y + 0.6, 3.1, 5.4, 'liso', BLANCO);
      baranda('frente', 47.7, 48.48, y + 0.6, 3.05, {alto: 0.5, color: METAL, cada: 0.35});
      baranda('der', 3.05, 5.4, y + 0.6, 48.45, {alto: 0.5, color: METAL, cada: 0.35});
    }
    ventana('frente', 0.25, 1.4, y + 0.1, y + 2.2, 5.4, {vidrio: 0x5c6a71, marco: METAL, nx: 2});
    ventana('izq', 3.3, 5.2, y + 0.1, y + 2.2, 1.5, {vidrio: 0x5c6a71, marco: METAL, nx: 2});
    ventana('der', 3.3, 5.2, y + 0.1, y + 2.2, 47.7, {vidrio: 0x5c6a71, marco: METAL, nx: 2});
    // side windows
    for (const [a, b] of [[6.6, 8.2], [9.6, 10.8], [12.4, 14.0]])
      ventana('izq', a, b, y + 0.8, y + 2.2, 0.1, {vidrio: vid(i, 1), marco: MARCO, nx: 2});
    for (const [a, b] of [[6.4, 8.0], [9.4, 10.9]])
      ventana('der', a, b, y + 0.8, y + 2.2, 48.1, {vidrio: vid(i, 3), marco: MARCO, nx: 2});
    ventana('der', 13.2, 14.6, y + 0.8, y + 2.2, 47.7, {vidrio: vid(i, 2), marco: MARCO, nx: 2});
  }

  // recessed white core joining the two blocks
  caja(21.7, 23.4, 0, YP, 5.7, 12.8, 'liso', BLANCO);
  techo(21.7, 23.4, 5.7, 12.8, YP + 0.02, 'concreto', LOSA);
  caja(23.4, 27.5, 0, YA, 5.7, 12.8, 'liso', BLANCO);
  caja(27.5, 28.8, YT, YA, 5.7, 12.8, 'liso', BLANCO);
  techo(23.4, 28.8, 5.7, 12.8, YA + 0.02, 'concreto', LOSA);
  for (let i = 0; i < N; i++){
    const y = i * H;
    ventana('frente', 22.0, 23.1, y + 0.8, y + 2.2, 5.7, {vidrio: vid(i, 2), marco: MARCO, nx: 2});
    if (i > 0) ventana('frente', 24.3, 26.4, y + 0.8, y + 2.2, 5.7, {vidrio: vid(i, 4), marco: MARCO, nx: 3});
    ventana('fondo', 24.2, 26.6, y + 0.8, y + 2.2, 12.8, {vidrio: vid(i, 1), marco: MARCO, nx: 3});
  }
  // entrance at the core
  ventana('frente', 24.1, 26.6, 0.05, 2.25, 5.7, {vidrio: 0x47545b, marco: GRIS, nx: 3});
  caja(23.8, 26.9, 2.4, 2.58, 5.0, 5.7, 'liso', GRIS);
}
