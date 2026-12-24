export const medidas = { ancho: 10.0, fondo: 34.6, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6dfd6, W2 = 0xd3ccc3, JUNTA = 0xc4bcb2, BEIGE = 0xa8998a;
  const OSC = 0x2b2826, VID = 0x35403f, VERDE = 0xa9c4b8, MARCO = 0x3a3836;
  const F = 0.2, R = 2.4, X0 = 0.1, X1 = 10.0;
  const YR = 11.4, YT = 12.0;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, YR, R, 32.4, 'liso', W2);
  caja(X0, 6.1, 0, YR, 32.4, 34.45, 'liso', W2);

  // ---------- White front frame ----------
  caja(X0, 3.0, 4.05, YR, F, R, 'liso', W);
  caja(9.5, X1, 4.05, YR, F, R, 'liso', W);
  caja(3.0, 9.5, 4.05, 4.7, F, R, 'liso', W);
  caja(3.0, 9.5, 7.3, 7.95, F, R, 'liso', W);
  caja(3.0, 9.5, 10.5, YR, F, R, 'liso', W);

  // Parapets
  caja(X0, X1, YR, YT, F, F + 0.25, 'liso', W);
  caja(X0, X0 + 0.2, YR, YT, F + 0.25, 34.45, 'liso', W);
  caja(X1 - 0.2, X1, YR, YT, F + 0.25, 32.4, 'liso', W);
  caja(X0 + 0.2, 6.1, YR, YT, 34.25, 34.45, 'liso', W2);
  caja(5.9, X1 - 0.2, YR, YT, 32.2, 32.4, 'liso', W2);
  caja(5.9, 6.1, YR, YT, 32.4, 34.25, 'liso', W2);

  // Fine cladding joints
  for (const y of [4.72, 7.3, 7.95, 10.5]) {
    pano('frente', X0, 3.0, y, y + 0.02, F - 0.01, 'liso', JUNTA);
  }
  pano('frente', X0, X1, 11.35, 11.37, F - 0.01, 'liso', JUNTA);

  // Lettering on the blank wall at the left
  aviso('frente', 0.7, 2.4, 8.95, 9.3, F - 0.02, 'Number One', {fondo: W, tinta: 0x2a2827});

  // ---------- Recessed terraces, storeys 2 and 3 ----------
  const pisos = [[4.7, 7.3], [7.95, 10.5]];
  for (let k = 0; k < 2; k++) {
    const b = pisos[k][0], t = pisos[k][1];
    pano('frente', 3.0, 9.5, b, t, R - 0.02, 'liso', OSC);
    // dark soffit and warm-coloured reveals
    caja(3.0, 9.5, t - 0.06, t, F + 0.12, R, 'liso', 0x4a433d);
    caja(3.0, 3.05, b, t - 0.06, F + 0.1, R, 'liso', BEIGE);
    caja(9.45, 9.5, b, t - 0.06, F + 0.1, R, 'liso', BEIGE);
    const c = [3.05, 5.1, 7.2, 9.45];
    for (let i = 0; i < 3; i++) {
      ventana('frente', c[i] + 0.05, c[i + 1] - 0.05, b + 0.08, t - 0.15, R - 0.03,
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
    // deep columns
    caja(3.75, 4.08, b, t - 0.06, 0.65, 1.3, 'concreto', BEIGE);
    caja(7.25, 7.6, b, t - 0.06, 0.65, 1.3, 'concreto', BEIGE);
    // glass balustrade
    baranda('frente', 3.05, 9.45, b, F + 0.15, {alto: 0.95, color: 0x8d9695, vidrio: 0x8fa5a6});
    // planters with foliage
    caja(3.1, 9.4, b, b + 0.4, 1.7, 2.1, 'liso', 0x4b443d);
    for (let i = 0; i < 15; i++) {
      const x = 3.2 + i * 0.41;
      const h = 0.45 + ((i * 7 + k * 3) % 5) * 0.24;
      const g = [0x3f5a2c, 0x54703a, 0x2f4724][(i + k) % 3];
      caja(x, x + 0.27, b + 0.4, b + 0.4 + h, 1.76, 2.04, 'liso', g);
      cuad([x - 0.08, b + 0.4 + h * 0.5, 1.7], [x + 0.36, b + 0.4 + h * 0.65, 1.9],
           [x + 0.26, b + 0.55 + h, 2.0], [x, b + 0.5 + h, 1.75], 'liso', g);
    }
  }

  // ---------- Ground floor shopfront ----------
  const G = 0.75;
  caja(X0, X1, 0, 4.05, G, R, 'liso', W2);
  caja(X0, 0.45, 0, 4.05, F, G, 'liso', W);
  caja(9.8, X1, 0, 4.05, F, G, 'liso', W);
  caja(0.45, 9.8, 0, 0.1, F + 0.1, G, 'concreto', 0xb5ab9d);
  // pale green glazed piers
  caja(1.5, 1.9, 0.1, 4.05, F + 0.15, G, 'liso', 0xc6d4ca);
  caja(4.7, 5.05, 0.1, 4.05, F + 0.15, G, 'liso', 0xc6d4ca);
  caja(8.2, 8.5, 0.1, 4.05, F + 0.15, G, 'liso', 0xc6d4ca);
  const op = {vidrio: VERDE, marco: 0xd5dcd5, grosor: 0.05};
  ventana('frente', 0.47, 1.48, 0.12, 4.0, G - 0.01, op);
  ventana('frente', 1.92, 4.68, 0.12, 4.0, G - 0.01, {vidrio: VERDE, marco: 0xd5dcd5, grosor: 0.05, nx: 2});
  ventana('frente', 8.52, 9.78, 0.12, 4.0, G - 0.01, op);
  // entrance: transom, dark lintel and glass doors
  ventana('frente', 5.07, 8.18, 3.0, 4.0, G - 0.01, op);
  caja(5.05, 8.2, 2.8, 2.98, G - 0.15, G, 'metal', 0x37352f);
  ventana('frente', 5.07, 8.18, 0.12, 2.78, G - 0.01,
    {vidrio: 0x8b8a72, marco: 0x4b4a42, grosor: 0.06, nx: 4});
  for (const x of [6.5, 6.7]) {
    caja(x, x + 0.03, 0.95, 1.75, G - 0.12, G, 'metal', 0xb9bdbc);
  }

  // ---------- Party walls: blank, with slab lines ----------
  for (const y of [4.05, 7.6, 10.9]) {
    pano('izq', R, 34.4, y, y + 0.06, X0 - 0.01, 'liso', JUNTA);
    pano('der', R, 32.35, y, y + 0.06, X1 - 0.0, 'liso', JUNTA);
  }

  // ---------- Back facade ----------
  for (let k = 0; k < 3; k++) {
    const y0 = [1.0, 5.2, 8.6][k], y1 = [3.2, 7.0, 10.4][k];
    rejilla(0.5, 5.7, y0, y1, 2, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 34.46, {vidrio: 0x5d6d70, marco: MARCO, nx: 2});
    }, {margenX: 0.25, margenY: 0});
    if (k > 0) {
      ventana('fondo', 6.9, 9.3, y0, y1, 32.41, {vidrio: 0x5d6d70, marco: MARCO, nx: 2});
    }
  }
  caja(7.4, 8.6, 0, 2.3, 32.4, 32.46, 'metal', 0x55585a);

  // ---------- Roof ----------
  techo(X0 + 0.2, X1 - 0.2, F + 0.25, 32.2, YR + 0.02, 'concreto', 0x8f8c86);
  techo(X0 + 0.2, 5.9, 32.2, 34.25, YR + 0.02, 'concreto', 0x8f8c86);
  for (let i = 0; i < 3; i++) {
    const z = 8 + i * 5;
    caja(3.4, 6.6, YR, YR + 0.3, z, z + 2.2, 'metal', 0x9a9d9d);
    techo(3.5, 6.5, z + 0.1, z + 2.1, YR + 0.32, 'vidrio', 0x8fa5a6);
  }
  caja(1.2, 4.2, YR, 12.85, 24.5, 28.5, 'liso', W2);
  caja(1.1, 4.3, 12.8, 12.9, 24.4, 28.6, 'concreto', 0x9b978f);
  caja(6.3, 7.7, YR, 12.4, 25, 26.4, 'metal', 0xa8abab);
  caja(6.3, 7.7, YR, 12.4, 27.2, 28.6, 'metal', 0xa8abab);
}
