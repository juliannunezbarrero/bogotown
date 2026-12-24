export const medidas = { ancho: 18.8, fondo: 12.1, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa87a5c, BR2 = 0x946850, CO = 0x8d897b, CO2 = 0xa39e8e, MA = 0x2b2a28, VI = 0x5d6a70, TE = 0x77736a;
  const op = (nx, ny) => ({ vidrio: VI, marco: MA, nx: nx || 1, ny: ny || 1 });

  // flat roof with a brick parapet standing on it
  function azotea(x0, x1, z0, z1, y, h) {
    const t = 0.22;
    techo(x0, x1, z0, z1, y + 0.02, 'concreto', TE);
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', BR);
  }

  // ---------- main massing ----------
  caja(0.6, 18.7, 0, 9.3, 3.6, 8.6, 'ladrillo', BR);
  azotea(0.6, 18.7, 3.6, 8.6, 9.3, 0.45);
  caja(0.6, 17.6, 0, 8.6, 8.6, 12.0, 'ladrillo', BR);
  azotea(0.6, 17.6, 8.6, 12.0, 8.6, 0.4);

  // ---------- projecting bays on the main facade ----------
  // zf = outermost plane (brick spandrel), zb = where it meets the core
  function cuerpo(x0, x1, zf, zb, n) {
    const zw = zf + 0.65;
    caja(x0, x1, 0, 9.2, zw, zb, 'ladrillo', BR);
    // concrete sill band of the first floor
    caja(x0, x1, 3.1, 3.9, zf + 0.25, zw, 'concreto', CO2);
    // projecting brick spandrel / planter with bevelled underside
    caja(x0, x1, 5.95, 7.0, zf, zw, 'ladrillo', BR);
    cuad([x0, 5.95, zf], [x1, 5.95, zf], [x1, 5.65, zw], [x0, 5.65, zw], 'concreto', CO);
    cuad([x0, 5.95, zf], [x0, 5.95, zw], [x0, 5.65, zw], [x0, 5.65, zw], 'ladrillo', BR2);
    cuad([x1, 5.95, zf], [x1, 5.95, zw], [x1, 5.65, zw], [x1, 5.65, zw], 'ladrillo', BR2);
    // soldier course along the top of the spandrel
    caja(x0, x1, 7.0, 7.08, zf, zf + 0.2, 'ladrillo', BR2);
    // concrete crown
    caja(x0, x1, 8.75, 9.75, zf + 0.15, zb, 'concreto', CO);
    techo(x0, x1, zf + 0.15, zb, 9.76, 'concreto', TE);
    // glass
    ventana('frente', x0 + 0.1, x1 - 0.1, 0.7, 2.7, zw, op(n, 1));
    ventana('frente', x0 + 0.05, x1 - 0.05, 3.9, 5.62, zw, op(n, 2));
    ventana('frente', x0 + 0.05, x1 - 0.05, 7.05, 8.75, zw, op(n, 1));
  }

  // brick fin whose top slopes down to the right
  function aleta(x0, x1, xs, z0, z1, yb, yt) {
    caja(x0, x1, 0, yt, z0, z1, 'ladrillo', BR);
    cuad([x1, yb, z0], [xs, yb, z0], [xs, yb + 0.05, z0], [x1, yt, z0], 'ladrillo', BR);
    cuad([x1, yb, z1], [xs, yb, z1], [xs, yb + 0.05, z1], [x1, yt, z1], 'ladrillo', BR);
    cuad([x1, yt, z0], [xs, yb + 0.05, z0], [xs, yb + 0.05, z1], [x1, yt, z1], 'ladrillo', BR2);
  }

  // Bay 1 (left, furthest forward)
  cuerpo(1.9, 6.0, 0.1, 3.6, 3);
  aleta(1.4, 1.9, 3.5, 0.75, 2.4, 9.75, 11.1);
  caja(1.4, 1.9, 0, 9.3, 2.4, 3.6, 'ladrillo', BR);
  // brick pier closing bay 1
  caja(6.0, 7.2, 0, 10.2, 0.8, 3.6, 'ladrillo', BR);
  techo(6.0, 7.2, 0.8, 3.6, 10.21, 'ladrillo', BR2);

  // Recess between the bays, with concrete bands
  caja(7.2, 8.3, 0, 9.2, 3.0, 3.6, 'ladrillo', BR2);
  caja(7.2, 8.3, 5.7, 6.8, 2.3, 3.0, 'concreto', CO);
  caja(7.2, 8.3, 8.7, 9.6, 2.5, 3.6, 'concreto', CO);
  ventana('frente', 7.3, 8.2, 3.9, 5.6, 3.0, op(1, 1));
  ventana('frente', 7.3, 8.2, 7.0, 8.6, 3.0, op(1, 1));
  ventana('frente', 7.3, 8.2, 0.7, 2.7, 3.0, op(1, 1));

  // Bay 2 (centre)
  cuerpo(8.3, 11.4, 1.1, 3.6, 2);

  // Tall brick towers with an open top
  function torre(x0, x1, z0, z1, yo, yt) {
    caja(x0, x1, 0, yo, z0, z1, 'ladrillo', BR);
    caja(x0, x0 + 0.25, yo, yt, z0, z1, 'ladrillo', BR);
    caja(x1 - 0.25, x1, yo, yt, z0, z1, 'ladrillo', BR);
    caja(x0 + 0.25, x1 - 0.25, yt - 0.25, yt, z0, z1, 'concreto', CO);
    techo(x0 + 0.25, x1 - 0.25, z0, z1, yo + 0.01, 'concreto', TE);
  }
  torre(11.4, 12.9, 1.3, 3.7, 10.7, 11.75);
  torre(2.4, 3.7, 4.3, 5.8, 10.2, 11.4);

  // Bay 3
  cuerpo(12.9, 15.2, 1.9, 3.6, 2);
  // sloped brick gable behind bay 3
  aleta(12.9, 13.3, 15.2, 3.3, 3.6, 9.75, 10.7);

  // Right end block: plain brick with one window per floor
  caja(15.2, 18.7, 0, 9.9, 2.9, 3.6, 'ladrillo', BR);
  techo(15.2, 18.7, 2.9, 3.6, 9.91, 'ladrillo', BR2);
  [[0.8, 2.7], [3.9, 5.6], [7.05, 8.7]].forEach(([a, b]) => {
    ventana('frente', 16.1, 17.7, a, b, 2.9, op(2, 1));
    caja(16.0, 17.8, a - 0.3, a, 2.8, 2.9, 'concreto', CO);
  });

  // ---------- left side ----------
  // corner glass returning on the exposed flank of bay 1
  ventana('izq', 2.6, 3.4, 7.05, 8.6, 1.4, op(1, 1));
  ventana('izq', 2.6, 3.4, 3.9, 5.6, 1.4, op(1, 1));
  // top floor: wide strip and tall window under a concrete lintel
  caja(0.5, 0.6, 8.55, 8.95, 4.2, 8.0, 'concreto', CO);
  ventana('izq', 4.3, 5.3, 7.0, 8.55, 0.6, op(2, 1));
  ventana('izq', 6.2, 7.9, 7.4, 8.55, 0.6, op(3, 1));
  ventana('izq', 9.3, 11.2, 7.0, 8.2, 0.6, op(3, 1));
  // middle floor
  ventana('izq', 4.3, 5.2, 3.8, 5.8, 0.6, op(2, 2));
  ventana('izq', 6.8, 7.9, 3.8, 5.8, 0.6, op(2, 2));
  ventana('izq', 9.6, 10.9, 3.9, 5.6, 0.6, op(2, 1));
  caja(0.5, 0.6, 3.1, 3.8, 6.8, 7.9, 'concreto', CO2);
  caja(0.5, 0.6, 3.1, 3.8, 4.3, 5.2, 'concreto', CO2);
  // small square windows
  ventana('izq', 8.4, 8.85, 6.2, 6.7, 0.6, op(1, 1));
  ventana('izq', 8.4, 8.85, 3.2, 3.7, 0.6, op(1, 1));
  // ground floor and entrance
  ventana('izq', 4.3, 5.2, 0.9, 2.6, 0.6, op(2, 1));
  ventana('izq', 9.6, 10.9, 0.9, 2.6, 0.6, op(2, 1));
  pano('izq', 6.75, 7.95, 0, 2.4, 0.58, 'metal', 0x3a322b);
  ventana('izq', 6.75, 7.95, 0.1, 2.4, 0.57, op(2, 1));
  caja(0.05, 0.6, 2.55, 2.8, 6.4, 8.3, 'concreto', CO);

  // ---------- right side ----------
  [[0.8, 2.7], [3.9, 5.6], [7.05, 8.7]].forEach(([a, b]) => {
    ventana('der', 4.2, 5.6, a, b, 18.7, op(2, 1));
    ventana('der', 6.7, 7.8, a, b, 18.7, op(2, 1));
    ventana('der', 9.6, 11.0, a, Math.min(b, 8.3), 17.6, op(2, 1));
  });
  caja(18.7, 18.78, 3.1, 3.9, 4.1, 7.9, 'concreto', CO);
  caja(18.7, 18.78, 8.7, 9.2, 4.1, 7.9, 'concreto', CO);

  // ---------- back ----------
  [[0.9, 2.6], [3.9, 5.6], [6.8, 8.2]].forEach(([a, b]) => {
    for (let i = 0; i < 5; i++) {
      const x = 1.7 + i * 3.25;
      ventana('fondo', x, x + 1.8, a, b, 12.0, op(2, 1));
    }
  });
  caja(0.6, 17.6, 3.1, 3.4, 12.0, 12.06, 'concreto', CO);
  caja(0.6, 17.6, 6.1, 6.4, 12.0, 12.06, 'concreto', CO);

  // ---------- roof ----------
  caja(9.0, 12.0, 9.3, 10.6, 5.2, 7.8, 'ladrillo', BR2);
  techo(8.9, 12.1, 5.1, 7.9, 10.61, 'concreto', TE);
  caja(14.6, 15.8, 9.3, 10.4, 6.0, 7.0, 'ladrillo', BR);
  caja(14.5, 15.9, 10.4, 10.52, 5.9, 7.1, 'concreto', CO);
  caja(5.6, 7.2, 9.3, 9.65, 5.6, 7.2, 'metal', 0x6d7174);
}
