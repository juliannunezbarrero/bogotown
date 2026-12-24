export const medidas = { ancho: 15.1, fondo: 33.3, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5f47, BR2 = 0x86503c, CR = 0xc9bda6, CR2 = 0xb5aa95;
  const VI = 0x3b464b, MA = 0x3a3632, OS = 0x2e2b29;
  const X0 = 0.3, X1 = 14.8, ZF = 2.2, ZB = 28.3, H0 = 3.0, HP = 2.8, N = 5;
  const TOP = H0 + HP * N;

  // main volumes: recessed ground floor, upper body, narrow rear wing
  caja(X0, X1, 0, H0, 3.4, ZB, 'ladrillo', BR2);
  caja(X0, X1, H0, TOP, ZF, ZB, 'ladrillo', BR);
  caja(X0, 6.3, 0, TOP, ZB, 33.2, 'ladrillo', BR);
  // soffit over the recessed ground floor
  cuad([X0, H0, ZF], [X1, H0, ZF], [X1, H0, 3.4], [X0, H0, 3.4], 'concreto', CR2);

  // front band with chamfered ends
  function banda(y0, y1, zf, mat, col){
    const xa = 1.4, xb = 13.7, zc = 2.0;
    caja(xa, xb, y0, y1, zf, ZF, mat, col);
    cuad([X0, y0, zc], [xa, y0, zf], [xa, y1, zf], [X0, y1, zc], mat, col);
    cuad([xb, y0, zf], [X1, y0, zc], [X1, y1, zc], [xb, y1, zf], mat, col);
    pano('izq', zc, ZF, y0, y1, X0, mat, col);
    pano('der', zc, ZF, y0, y1, X1, mat, col);
    for (const y of [y0, y1]) {
      cuad([X0, y, ZF], [X0, y, zc], [xa, y, zf], [xa, y, ZF], mat, col);
      cuad([xb, y, ZF], [xb, y, zf], [X1, y, zc], [X1, y, ZF], mat, col);
    }
    cuad([xa, y0, zf], [xb, y0, zf], [xb, y0, ZF], [xa, y0, ZF], mat, col);
  }

  for (let i = 0; i < N; i++) {
    const y = H0 + i * HP, w0 = y + 1.2, w1 = y + HP - 0.05;
    // cream slab edge and brick parapet
    banda(y, y + 0.3, 0.8, 'concreto', CR);
    banda(y + 0.3, y + 1.15, 0.88, 'ladrillo', BR);
    // central enclosed bay
    caja(5.0, 10.1, y + 1.15, y + HP, 1.05, ZF, 'ladrillo', BR);
    ventana('frente', 5.25, 9.85, w0, w1, 1.05, {vidrio: VI, marco: MA, nx: 4});
    ventana('izq', 1.2, 2.05, w0, w1, 5.0, {vidrio: VI, marco: MA});
    ventana('der', 1.2, 2.05, w0, w1, 10.1, {vidrio: VI, marco: MA});
    // recessed balcony glazing
    ventana('frente', 0.7, 4.8, w0, w1, ZF, {vidrio: VI, marco: MA, nx: 3});
    ventana('frente', 10.3, 14.4, w0, w1, ZF, {vidrio: VI, marco: MA, nx: 3});
    // rails over the parapets
    baranda('frente', 1.45, 4.95, y + 1.15, 0.97, {alto: 0.3, color: 0x4a4642, cada: 0.5});
    baranda('frente', 10.15, 13.65, y + 1.15, 0.97, {alto: 0.3, color: 0x4a4642, cada: 0.5});

    // slab lines along sides and back
    caja(0.22, 14.88, y, y + 0.3, ZF, 28.36, 'concreto', CR);
    caja(0.22, 6.36, y, y + 0.3, ZB, 33.26, 'concreto', CR);

    // side windows
    for (let k = 0; k < 6; k++) {
      const a = 3.6 + k * 4.1, big = k % 2 === 0;
      const b = a + (big ? 2.6 : 1.5);
      ventana('der', a, b, w0, y + 2.6, X1, {vidrio: VI, marco: MA, nx: big ? 3 : 2});
      if (k > 0) ventana('izq', a, a + 1.4, w0, y + 2.6, X0, {vidrio: VI, marco: MA, nx: 2});
    }
    // back windows
    ventana('fondo', 1.2, 5.4, w0, y + 2.6, 33.2, {vidrio: VI, marco: MA, nx: 3});
    ventana('fondo', 7.2, 10.2, w0, y + 2.6, ZB, {vidrio: VI, marco: MA, nx: 3});
    ventana('fondo', 11.2, 14.2, w0, y + 2.6, ZB, {vidrio: VI, marco: MA, nx: 3});
    ventana('der', 29.6, 31.8, w0, y + 2.6, 6.3, {vidrio: VI, marco: MA, nx: 2});
  }

  // roof slab, parapets and coping
  banda(TOP, TOP + 0.3, 0.8, 'concreto', CR);
  techo(X0, X1, ZF, ZB, TOP + 0.02, 'concreto', 0x8b8780);
  techo(X0, 6.3, ZB, 33.2, TOP + 0.02, 'concreto', 0x8b8780);
  const P = TOP + 0.7;
  function muro(x0, x1, z0, z1){
    caja(x0, x1, TOP, P, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, P, P + 0.1, z0 - 0.04, z1 + 0.04, 'concreto', CR);
  }
  muro(X0, X1, ZF, ZF + 0.2);
  muro(X0, X0 + 0.2, ZF + 0.2, 33.0);
  muro(X1 - 0.2, X1, ZF + 0.2, ZB - 0.2);
  muro(6.3, X1, ZB - 0.2, ZB);
  muro(6.1, 6.3, ZB, 33.0);
  muro(X0, 6.3, 33.0, 33.2);

  // set-back rooftop rooms
  caja(3.6, 11.5, TOP, 19.4, 6.5, 17.5, 'ladrillo', BR);
  caja(3.4, 11.7, 19.4, 19.6, 6.3, 17.7, 'concreto', CR);
  ventana('frente', 4.2, 10.9, TOP + 0.35, 19.2, 6.5, {vidrio: VI, marco: MA, nx: 5});
  ventana('der', 8, 11, TOP + 0.7, 19.1, 11.5, {vidrio: VI, marco: MA, nx: 3});
  ventana('izq', 8, 11, TOP + 0.7, 19.1, 3.6, {vidrio: VI, marco: MA, nx: 3});
  caja(6, 9.2, 19.6, 20.2, 12, 16, 'concreto', CR2);
  caja(8, 10, TOP, TOP + 1.2, 21, 23, 'metal', 0x8d9092);

  // ground floor: brick columns under the overhang
  for (const x of [1.4, 4.75, 9.75, 13.1])
    caja(x, x + 0.6, 0, H0, 1.05, 1.65, 'ladrillo', BR);
  // lobby, side window and garage
  ventana('frente', 5.5, 9.6, 0.1, 2.7, 3.4, {vidrio: 0x30393d, marco: MA, nx: 4});
  caja(7.45, 7.6, 0.95, 1.5, 3.28, 3.4, 'metal', 0xb0a998);
  ventana('frente', 1.0, 4.6, 0.9, 2.6, 3.4, {vidrio: VI, marco: MA, nx: 3});
  caja(10.5, 14.3, 0, 2.6, 3.3, 3.4, 'metal', 0x4b4540);
  for (let i = 1; i < 9; i++)
    caja(10.5, 14.3, i * 0.28, i * 0.28 + 0.04, 3.25, 3.3, 'metal', OS);
  // entrance step
  caja(5.4, 9.7, 0, 0.1, 1.7, 3.4, 'concreto', CR2);
  // building name on the slab edge
  aviso('frente', 5.8, 9.3, 3.03, 3.27, 0.77, 'EDIFICIO', {fondo: CR, tinta: 0x4a3a30});

  // front planter, pale coping and shrubs
  caja(0.35, 4.75, 0, 0.65, 0.7, 0.95, 'ladrillo', BR);
  caja(0.35, 4.75, 0.65, 0.75, 0.66, 0.99, 'concreto', CR);
  caja(0.35, 0.6, 0, 0.65, 0.95, 3.4, 'ladrillo', BR);
  caja(0.6, 4.75, 0, 0.5, 0.95, 2.6, 'liso', 0x4c5a35);
  for (let i = 0; i < 12; i++) {
    const x = 0.75 + i * 0.32, h = 0.95 + (i % 3) * 0.14;
    cuad([x, 0.5, 1.8], [x + 0.25, 0.5, 1.9], [x + 0.36, h, 1.75], [x - 0.08, h, 1.7], 'liso', i % 2 ? 0x6c8050 : 0x59703f);
  }

  // ground floor openings on the other sides
  for (let k = 0; k < 5; k++) {
    const a = 6 + k * 4.4;
    ventana('der', a, a + 1.8, 1.3, 2.5, X1, {vidrio: VI, marco: MA, nx: 2});
  }
  ventana('fondo', 1.4, 5.2, 0.9, 2.5, 33.2, {vidrio: VI, marco: MA, nx: 3});
  ventana('fondo', 7.4, 13.8, 0.2, 2.5, ZB, {vidrio: VI, marco: MA, nx: 5});
}
