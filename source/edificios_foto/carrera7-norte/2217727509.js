export const medidas = { ancho: 41, fondo: 6.1, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x87463c, ROJO2 = 0x743a32, REMATE = 0xa3574c, NEGRO = 0x1d1b20;
  const GRIS = 0x868b8e, GRIS2 = 0x6f7579, BLANCO = 0xe6e5e0, CELO = 0xb3aaa3;
  const ZB = 6.05;

  // Walled volume with parapet, sheet roof, red coping and black rear wall
  function bloque(x0, x1, h){
    const r = h - 0.5, t = 0.2;
    caja(x0, x1, 0, r, 0, ZB, 'liso', ROJO);
    caja(x0, x1, r, h - 0.1, 0, t, 'liso', ROJO);
    caja(x0, x1, r, h - 0.1, ZB - t, ZB, 'liso', ROJO);
    caja(x0, x0 + t, r, h - 0.1, t, ZB - t, 'liso', ROJO);
    caja(x1 - t, x1, r, h - 0.1, t, ZB - t, 'liso', ROJO);
    caja(x0, x1, h - 0.1, h, -0.06, t + 0.04, 'liso', REMATE);
    caja(x0, x1, h - 0.1, h, ZB - t - 0.04, 6.1, 'liso', REMATE);
    caja(x0, x0 + t, h - 0.1, h, t + 0.04, ZB - t - 0.04, 'liso', REMATE);
    caja(x1 - t, x1, h - 0.1, h, t + 0.04, ZB - t - 0.04, 'liso', REMATE);
    techo(x0 + t, x1 - t, t, ZB - t, r + 0.02, 'metal', 0xa9adac);
    for (let x = x0 + 0.8; x < x1 - 0.4; x += 0.8)
      caja(x, x + 0.06, r, r + 0.07, t, ZB - t, 'metal', 0x969b9b);
    caja(x0, x1, 0, h - 0.1, ZB, 6.1, 'liso', NEGRO);
    caja(x0, x1, 0, 0.25, -0.03, 0, 'liso', ROJO2);
  }

  // Decorative geometric lattice over dark glass
  function celosia(a0, a1, y0, y1, nx, ny){
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x2b2a2e, marco: CELO, grosor: 0.08, saliente: 0.08});
    const z = -0.05, w = 0.04;
    function barra(xa, ya, xb, yb){
      const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
      const px = -dy / l * w, py = dx / l * w;
      cuad([xa + px, ya + py, z], [xb + px, yb + py, z],
           [xb - px, yb - py, z], [xa - px, ya - py, z], 'liso', CELO);
    }
    rejilla(a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, nx, ny, (b0, b1, c0, c1, i, j) => {
      const mx = (b0 + b1) / 2, my = (c0 + c1) / 2;
      if ((i + j) % 2 === 0) {
        barra(b0, c0, b1, c1);
        barra(b0, my, mx, c1);
        barra(mx, c0, b1, my);
      } else {
        barra(b0, c1, b1, c0);
        barra(b0, my, mx, c0);
        barra(mx, c1, b1, my);
      }
      if (i > 0) barra(b0, c0, b0, c1);
      if (j > 0) barra(b0, c0, b1, c0);
    }, {margenX: 0, margenY: 0});
  }

  // LEFT WALL
  bloque(0, 7, 3.6);
  celosia(1.0, 2.6, 0.5, 3.1, 3, 5);
  celosia(4.3, 5.9, 0.5, 3.1, 3, 5);

  // RECESSED ENTRANCE
  caja(7, 13, 0, 3.1, 3, ZB, 'liso', ROJO2);
  caja(7, 13, 2.8, 3.1, 0.4, 3, 'liso', 0xc9c4bb);
  caja(7, 13, 2.8, 3.6, 0, 0.4, 'liso', ROJO);
  caja(7, 13, 0, 0.06, 0, 3, 'concreto', 0x8d8a84);
  techo(7, 13, 0.4, ZB, 3.12, 'concreto', 0x8f8d88);
  caja(7, 13, 0, 3.5, ZB, 6.1, 'liso', NEGRO);
  caja(7, 13, 3.5, 3.6, ZB - 0.2, 6.1, 'liso', REMATE);
  caja(7, 13, 3.1, 3.5, ZB - 0.2, ZB, 'liso', ROJO);
  ventana('frente', 7.5, 9.3, 0.9, 2.5, 3, {vidrio: 0x34424a, marco: 0x3a3a3a, nx: 2});
  ventana('frente', 9.9, 12.3, 0.08, 2.5, 3, {vidrio: 0x2d3a40, marco: 0x3a3a3a, nx: 2});

  // SIGN WITH TWO HEARTS
  caja(6.4, 13, 3.6, 5.3, -0.2, 0.05, 'liso', BLANCO);
  caja(6.4, 13, 3.5, 3.6, -0.2, 0, 'metal', 0x77787a);
  for (const x of [7.2, 9.7, 12.2]) caja(x, x + 0.1, 3.6, 5.1, 0.05, 0.17, 'metal', GRIS2);
  function corazon(cx, y0, ancho, alto, color){
    const n = 18, R = ancho / 2;
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n, a = y0 + alto * k / n, b = y0 + alto * (k + 1) / n;
      if (t < 0.65) {
        const m = R * Math.pow(Math.sin(Math.PI / 2 * t / 0.65), 0.9);
        caja(cx - m, cx + m, a, b, -0.26, -0.2, 'liso', color);
      } else {
        const u = (t - 0.65) / 0.35, m = R * 0.5 * Math.sqrt(1 - u * u);
        caja(cx - R / 2 - m, cx - R / 2 + m, a, b, -0.26, -0.2, 'liso', color);
        caja(cx + R / 2 - m, cx + R / 2 + m, a, b, -0.26, -0.2, 'liso', color);
      }
    }
  }
  corazon(8.7, 3.72, 2.1, 1.46, 0xb9303a);
  corazon(11.0, 3.72, 2.1, 1.46, 0x263f70);
  aviso('frente', 8.2, 9.2, 4.3, 4.7, -0.27, 'La', {fondo: 0xb9303a, tinta: 0xffffff});
  aviso('frente', 10.4, 11.6, 4.3, 4.7, -0.27, 'Cita', {fondo: 0x263f70, tinta: 0xffffff});

  // CENTRAL WALL WITH LONG BANNER
  bloque(13, 21, 3.4);
  caja(13.2, 20.8, 3.0, 4.25, -0.16, -0.06, 'liso', 0xd9d8d6);
  caja(13.2, 20.8, 3.0, 3.1, -0.06, 0, 'metal', GRIS2);
  aviso('frente', 13.35, 20.65, 3.45, 4.15, -0.17, 'LA CITA', {fondo: 0xe2e0df, tinta: 0x76506f});
  pano('frente', 13.35, 20.65, 3.12, 3.34, -0.17, 'liso', 0x9b8398);
  for (const x of [14, 17, 19.9]) caja(x, x + 0.08, 3.4, 4.2, -0.06, 0.02, 'metal', GRIS2);

  // GREY CORRUGATED GATE AND SHEET ROOF BEHIND
  caja(21, 25, 0, 2.9, 0.3, ZB, 'liso', GRIS2);
  for (let i = 0; i < 20; i++)
    caja(21 + i * 0.2, 21.11 + i * 0.2, 0.08, 2.8, 0.23, 0.3, 'metal', GRIS);
  caja(21, 25, 2.8, 2.95, 0.18, 0.3, 'metal', GRIS2);
  caja(21, 25, 0, 0.08, 0.18, 0.3, 'metal', GRIS2);
  caja(22.95, 23.05, 0.08, 2.8, 0.19, 0.3, 'metal', 0x5c6165);
  caja(23.1, 23.18, 1.2, 1.5, 0.17, 0.3, 'metal', 0x333537);
  inclinado(21, 25, 2.95, 0.3, 3.65, ZB, 'metal', 0xd0d2cf);
  for (let i = 1; i < 8; i++)
    cuad([21 + i * 0.5, 2.98, 0.3], [21.07 + i * 0.5, 2.98, 0.3],
         [21.07 + i * 0.5, 3.68, ZB], [21 + i * 0.5, 3.68, ZB], 'metal', 0xb2b6b4);
  cuad([21, 2.9, 0.3], [21, 2.95, 0.3], [21, 3.65, ZB], [21, 2.9, ZB], 'liso', ROJO);
  caja(21, 25, 0, 3.6, ZB, 6.1, 'liso', NEGRO);
  caja(21, 25, 3.6, 3.7, ZB - 0.05, 6.1, 'liso', REMATE);

  // TALLER RIGHT WALL WITH VERTICAL LATTICES
  bloque(25, 41, 4.3);
  celosia(27.2, 28.5, 0.6, 3.8, 2, 6);
  celosia(31.0, 32.3, 0.6, 3.8, 2, 6);
  celosia(34.8, 36.1, 0.6, 3.8, 2, 6);
  celosia(38.4, 39.7, 0.6, 3.8, 2, 6);
  for (const x of [25, 29.6, 33.4, 37.1, 40.75])
    caja(x, x + 0.25, 0.25, 4.2, -0.05, 0, 'liso', ROJO2);

  // Side walls: blank party walls with a plinth
  pano('izq', 0.05, 6, 0, 0.25, 0, 'liso', ROJO2);
  pano('der', 0.05, 6, 0, 0.25, 41, 'liso', ROJO2);
}
