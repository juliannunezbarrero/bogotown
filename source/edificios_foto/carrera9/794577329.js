export const medidas = { ancho: 12.6, fondo: 29.8, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd9dce0, W2 = 0xc9ccd1, V = 0x59605f, M = 0x34383b, F = 0x2b3338;
  const LAD = 0x7d4a3c, GRIS = 0x8d8d8a, GL = 0x9fb4b8, TR = 0xc3cccb;
  const bandas = [[2.8, 3.8], [5.0, 6.5], [7.7, 9.2], [10.4, 11.6]];
  const vent = [[3.8, 5.0], [6.5, 7.7], [9.2, 10.4]];

  // ---------- ground floor, set back under the upper floors ----------
  caja(0.1, 9.2, 0, 2.8, 3.2, 16.2, 'liso', W2);
  caja(9.2, 10.4, 0, 2.8, 7.2, 16.2, 'liso', W2);
  caja(0.1, 8.4, 0, 2.8, 16.2, 25.1, 'liso', W2);
  caja(8.4, 12.2, 0, 2.8, 20.5, 29.7, 'liso', W2);
  // columns
  caja(0.1, 0.5, 0, 2.8, 1.8, 2.2, 'liso', W);
  caja(4.1, 4.5, 0, 2.8, 0.4, 0.8, 'liso', W);
  caja(8.8, 9.2, 0, 2.8, 0.4, 0.8, 'liso', W);
  caja(10.1, 10.5, 0, 2.8, 3.2, 3.6, 'liso', W);
  // garage door
  caja(0.7, 4.1, 0, 2.4, 3.1, 3.2, 'metal', GRIS);
  for (let i = 1; i < 6; i++) caja(0.7, 4.1, i * 0.4 - 0.02, i * 0.4 + 0.02, 3.06, 3.1, 'metal', 0x6d6e6d);
  // entrance and lobby
  ventana('frente', 4.8, 6.4, 0.05, 2.4, 3.2, {vidrio: V, marco: F, nx: 2});
  ventana('frente', 6.7, 8.9, 0.8, 2.4, 3.2, {vidrio: V, marco: F, nx: 3});
  // brick planter and steps
  caja(6.6, 9.3, 0, 0.7, 0.9, 1.4, 'ladrillo', LAD);
  caja(6.7, 9.2, 0.7, 0.95, 1.0, 1.3, 'liso', 0x4c6238);
  caja(4.7, 6.5, 0, 0.12, 2.5, 3.2, 'concreto', GRIS);

  // ---------- upper cores ----------
  caja(0.15, 4.0, 2.8, 11.3, 1.7, 16.2, 'liso', W);
  caja(4.0, 9.25, 2.8, 11.3, 0.2, 16.2, 'liso', W);
  caja(9.25, 10.6, 2.8, 11.3, 7.0, 16.2, 'liso', W);
  caja(0.15, 8.4, 2.8, 11.3, 16.2, 25.2, 'liso', W);
  caja(8.4, 12.3, 2.8, 11.3, 20.4, 29.8, 'liso', W);

  // ---------- stepped front: projecting white bands ----------
  for (const [a, b] of bandas) {
    caja(0, 4.0, a, b, 1.5, 4.2, 'liso', W);
    caja(3.8, 9.4, a, b, 0, 2.6, 'liso', W);
  }
  // blank wall behind the corner windows, flush with the bands
  caja(0, 0.15, 2.8, 11.6, 4.2, 25.2, 'liso', W);

  // ---------- band windows wrapping the corners ----------
  for (const [a, b] of vent) {
    ventana('frente', 0.17, 3.95, a, b, 1.7, {vidrio: V, marco: M, nx: 3});
    ventana('frente', 4.02, 9.23, a, b, 0.2, {vidrio: V, marco: M, nx: 4});
    ventana('izq', 1.72, 4.15, a, b, 0.15, {vidrio: V, marco: M, nx: 2});
    ventana('izq', 0.22, 1.65, a, b, 4.0, {vidrio: V, marco: M});
    ventana('der', 0.22, 2.5, a, b, 9.25, {vidrio: V, marco: M, nx: 2});
  }
  aviso('frente', 7.1, 8.5, 9.4, 10.25, 0.12, 'VENDO', {fondo: 0xd8cfc8, tinta: 0xa8433a});

  // ---------- right side: brick strip and balconies ----------
  caja(9.25, 9.65, 0, 10.4, 2.6, 3.0, 'ladrillo', LAD);
  for (let k = 0; k < 4; k++) {
    const y = 2.8 + 2.7 * k;
    const h = k === 3 ? 0.7 : 1.0;
    const s = k === 0 ? y : y - 0.4;
    caja(9.25, 10.6, s, y + 0.1, 3.0, 7.0, 'liso', W);
    caja(10.45, 10.6, y + 0.1, y + h, 3.0, 7.0, 'liso', W);
    caja(9.25, 10.45, y + 0.1, y + h, 3.0, 3.15, 'liso', W);
    if (k < 3) {
      pano('der', 3.0, 7.0, y + 0.1, y + 2.3, 9.27, 'ladrillo', LAD);
      ventana('der', 3.7, 6.7, y + 0.15, y + 2.15, 9.28, {vidrio: V, marco: M, nx: 3});
      caja(10.2, 10.45, y + 0.1, y + 1.2, 3.6, 5.6, 'liso', 0x5d7040);
    }
  }

  // ---------- remaining side, courtyard and back windows ----------
  for (const [a, b] of vent) {
    ventana('der', 8.2, 10.2, a, b, 10.6, {vidrio: V, marco: M, nx: 2});
    ventana('der', 12.4, 14.4, a, b, 10.6, {vidrio: V, marco: M, nx: 2});
    ventana('der', 17.2, 19.4, a, b, 8.4, {vidrio: V, marco: M, nx: 2});
    ventana('der', 21.6, 23.6, a, b, 12.3, {vidrio: V, marco: M, nx: 2});
    ventana('der', 25.8, 27.8, a, b, 12.3, {vidrio: V, marco: M, nx: 2});
    ventana('fondo', 1.2, 3.6, a, b, 25.2, {vidrio: V, marco: M, nx: 2});
    ventana('fondo', 4.8, 7.2, a, b, 25.2, {vidrio: V, marco: M, nx: 2});
    ventana('fondo', 9.2, 11.5, a, b, 29.8, {vidrio: V, marco: M, nx: 2});
  }
  ventana('fondo', 1.2, 3.6, 0.9, 2.2, 25.1, {vidrio: V, marco: M, nx: 2});
  ventana('fondo', 9.2, 10.3, 0.05, 2.2, 29.7, {vidrio: V, marco: M});

  // ---------- roof parapets ----------
  caja(10.45, 10.6, 11.3, 11.6, 7.0, 16.2, 'liso', W);
  caja(8.4, 10.6, 11.3, 11.6, 16.05, 16.2, 'liso', W);
  caja(8.25, 8.4, 11.3, 11.6, 16.2, 20.4, 'liso', W);
  caja(8.4, 12.3, 11.3, 11.6, 20.4, 20.55, 'liso', W);
  caja(12.15, 12.3, 11.3, 11.6, 20.55, 29.8, 'liso', W);
  caja(8.4, 12.15, 11.3, 11.6, 29.65, 29.8, 'liso', W);
  caja(8.4, 8.55, 11.3, 11.6, 25.2, 29.65, 'liso', W);
  caja(0.15, 8.4, 11.3, 11.6, 25.05, 25.2, 'liso', W);
  techo(0.15, 8.25, 16.2, 25.05, 11.32, 'concreto', GRIS);
  techo(8.55, 12.15, 20.55, 29.65, 11.32, 'concreto', GRIS);
  techo(9.3, 10.45, 7.0, 16.05, 11.32, 'concreto', GRIS);

  // ---------- glazed penthouse: dark steel frame, translucent roof ----------
  function invernadero(x0, x1, z0, z1, yb, yf, yt, nx, nz) {
    const g = 0.14;
    const alt = z => yf + (yt - yf) * (z - z0) / (z1 - z0);
    // glass
    pano('frente', x0 + 0.05, x1 - 0.05, yb, yf - 0.05, z0 + 0.06, 'vidrio', GL);
    for (const x of [x0 + 0.06, x1 - 0.06])
      cuad([x, yb, z0 + 0.05], [x, yb, z1], [x, yt - 0.05, z1], [x, yf - 0.05, z0 + 0.05], 'vidrio', GL);
    // roof
    inclinado(x0, x1, yf, z0, yt, z1, 'liso', TR);
    // front frame
    caja(x0, x1, yb, yb + g, z0, z0 + g, 'metal', F);
    caja(x0, x1, yf - g, yf, z0, z0 + g, 'metal', F);
    for (const x of [x0, x1 - g]) {
      caja(x, x + g, yb, yf, z0, z0 + g, 'metal', F);
      caja(x, x + g, yb, yt, z1 - g, z1, 'metal', F);
      caja(x, x + g, yb, yb + g, z0, z1, 'metal', F);
    }
    // thin posts close to the front corners
    caja(x0 + 0.6, x0 + 0.7, yb, yf, z0, z0 + 0.1, 'metal', F);
    caja(x1 - 0.7, x1 - 0.6, yb, yf, z0, z0 + 0.1, 'metal', F);
    // sloped side beams
    for (const x of [x0 - 0.005, x1 + 0.005])
      cuad([x, yf - g, z0], [x, yt - g, z1], [x, yt, z1], [x, yf, z0], 'metal', F);
    for (let i = 1; i < nz; i++) {
      const z = z0 + (z1 - z0) * i / nz;
      for (const x of [x0, x1 - 0.1]) caja(x, x + 0.1, yb, alt(z) - 0.02, z - 0.05, z + 0.05, 'metal', F);
      caja(x0, x1, alt(z) - 0.06, alt(z) + 0.03, z - 0.03, z + 0.03, 'metal', 0x8b9291);
    }
    // roof ribs along the slope
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      inclinado(x - 0.03, x + 0.03, yf + 0.02, z0, yt + 0.02, z1, 'metal', 0x8b9291);
    }
  }
  techo(4.0, 9.25, 0.2, 5.2, 11.61, 'concreto', GRIS);
  caja(4.0, 9.4, 11.3, 11.6, 2.6, 5.2, 'liso', W);
  caja(0.05, 4.0, 11.3, 11.6, 4.2, 5.2, 'liso', W);
  invernadero(3.95, 9.3, 0.1, 5.2, 11.6, 14.4, 13.9, 7, 3);
  invernadero(0.1, 3.95, 1.6, 5.2, 11.6, 13.7, 13.4, 5, 2);

  // solid penthouse behind the glass
  caja(0.15, 9.3, 11.3, 13.9, 5.2, 13.5, 'liso', W);
  caja(0.05, 9.4, 13.9, 14.05, 5.1, 13.6, 'liso', W2);
  techo(0.15, 9.3, 5.2, 13.5, 14.06, 'concreto', GRIS);
  ventana('fondo', 1.2, 4.0, 11.6, 13.5, 13.5, {vidrio: V, marco: M, nx: 3});
  ventana('fondo', 5.2, 8.0, 11.6, 13.5, 13.5, {vidrio: V, marco: M, nx: 3});
  ventana('der', 10.0, 12.4, 12.1, 13.4, 9.3, {vidrio: V, marco: M, nx: 2});

  // small glazed box at the right corner
  caja(9.3, 10.5, 11.3, 11.6, 7.0, 9.4, 'liso', W);
  caja(9.3, 10.45, 11.6, 13.3, 7.05, 9.35, 'vidrio', GL);
  caja(9.3, 10.5, 13.3, 13.45, 7.0, 9.4, 'metal', F);
  for (const z of [7.0, 8.15, 9.28]) caja(10.4, 10.52, 11.6, 13.3, z, z + 0.12, 'metal', F);
  caja(9.3, 9.42, 11.6, 13.3, 6.98, 7.1, 'metal', F);

  // terrace railing, stair head and chimney
  baranda('fondo', 0.2, 8.3, 11.6, 25.12, {alto: 0.9, color: F, cada: 0.4});
  caja(2.2, 5.2, 11.3, 13.7, 17.5, 21.0, 'liso', W2);
  caja(2.1, 5.3, 13.7, 13.82, 17.4, 21.1, 'concreto', GRIS);
  caja(3.2, 4.1, 11.3, 13.3, 20.98, 21.05, 'metal', GRIS);
  caja(6.4, 7.1, 14.0, 14.6, 10.5, 11.2, 'ladrillo', LAD);
}
