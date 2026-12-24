export const medidas = { ancho: 17.2, fondo: 32.6, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MALVA = 0x8d8184, OSC = 0x3b393d, NEGRO = 0x232326, MARCO = 0x26262a;
  const CORT = 0xa9aaa3, CLARO = 0xb4bcbe, AZUL = 0x55636d, MADERA = 0x8a6a48, GRIS = 0x77757a;
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', col);

  // ---------- main volumes ----------
  caja(4.2, 16.95, 0, 0.6, 1.35, 18, 'concreto', NEGRO);
  caja(4.05, 17.0, 0.6, 3.5, 1.1, 18, 'concreto', MALVA);
  soffit(4.05, 17.0, 1.1, 1.4, 0.6, NEGRO);
  caja(4.05, 17.0, 3.5, 12.0, 0.9, 18, 'concreto', MALVA);
  caja(4.45, 17.0, 0, 12.0, 18, 32.0, 'concreto', MALVA);
  soffit(4.05, 16.75, 0.7, 1.1, 3.5, MALVA);
  techo(4.3, 16.8, 1.0, 18, 12.02, 'concreto', GRIS);
  techo(4.7, 16.8, 18, 31.8, 12.02, 'concreto', GRIS);

  // parapets on sides and back
  caja(4.05, 4.25, 12.0, 12.4, 0.9, 18, 'concreto', MALVA);
  caja(4.45, 4.65, 12.0, 12.4, 18, 32.0, 'concreto', MALVA);
  caja(16.8, 17.0, 12.0, 12.4, 2.4, 32.0, 'concreto', MALVA);
  caja(4.65, 16.8, 12.0, 12.4, 31.8, 32.0, 'concreto', MALVA);
  caja(4.25, 4.65, 12.0, 12.4, 17.8, 18.0, 'concreto', MALVA);

  // dark vertical edge at the right corner
  caja(16.75, 17.15, 0, 13.2, 0.75, 2.4, 'concreto', OSC);

  // ---------- facade skin (leaves the window columns recessed) ----------
  const cols = [[6.0, 7.7], [9.3, 11.0]];
  caja(4.05, 6.0, 3.5, 12.4, 0.7, 0.9, 'concreto', MALVA);
  caja(7.7, 9.3, 3.5, 12.4, 0.7, 0.9, 'concreto', MALVA);
  caja(11.0, 16.75, 3.5, 12.4, 0.7, 0.9, 'concreto', MALVA);

  // two-pane window; the narrow sash is on the right or on the left
  const doble = (a0, a1, y0, y1, p, estrechaDer, col) => {
    const m = estrechaDer ? a0 + (a1 - a0) * 0.66 : a0 + (a1 - a0) * 0.34;
    ventana('frente', a0, m, y0, y1, p, {vidrio: col, marco: MARCO, grosor: 0.06});
    ventana('frente', m, a1, y0, y1, p, {vidrio: col, marco: MARCO, grosor: 0.06});
  };

  cols.forEach(([a, b], c) => {
    caja(a, b, 3.5, 3.7, 0.7, 0.9, 'concreto', MALVA);
    for (let f = 0; f < 3; f++) {
      const s = 3.7 + f * 2.75;
      caja(a, b, s, s + 1.15, 0.8, 0.9, 'concreto', OSC);
      doble(a, b, s + 1.15, s + 2.5, 0.9, c === 0, f === 0 ? CORT : CLARO);
      soffit(a, b, 0.7, 0.9, s + 2.5, MALVA);
      caja(a, b, s + 2.5, f < 2 ? s + 2.75 : 12.4, 0.7, 0.9, 'concreto', MALVA);
    }
  });

  // ---------- right bay: projecting dark bands and wide windows ----------
  const BX0 = 11.8, BX1 = 16.4, BZ = 0.1;
  const bandas = [[3.5, 4.7], [6.25, 7.45], [9.0, 10.2], [11.75, 13.0]];
  bandas.forEach(([y0, y1]) => {
    caja(BX0, BX1, y0, y1, BZ, 0.7, 'concreto', OSC);
    soffit(BX0, BX1, BZ, 0.7, y0, GRIS);
  });
  caja(BX0, 16.75, 12.4, 13.0, 0.7, 0.9, 'concreto', OSC);

  const corrida = (xs, y0, y1, p, zocalo, col) => {
    for (let i = 0; i < xs.length - 1; i++) {
      const o = {vidrio: col, marco: MARCO, grosor: 0.06};
      if (zocalo > 0) {
        ventana('frente', xs[i], xs[i + 1], y0, y0 + zocalo, p, o);
        ventana('frente', xs[i], xs[i + 1], y0 + zocalo, y1, p, o);
      } else ventana('frente', xs[i], xs[i + 1], y0, y1, p, o);
    }
  };
  const xb = [12.15, 12.6, 14.0, 14.5, 16.35];
  corrida(xb, 4.7, 6.22, 0.7, 0.34, CORT);
  corrida(xb, 7.45, 8.97, 0.7, 0.3, CLARO);
  corrida(xb, 10.2, 11.72, 0.7, 0, AZUL);

  // ---------- ground floor ----------
  ventana('frente', 6.0, 7.8, 2.05, 3.4, 1.1, {vidrio: CORT, marco: MARCO, nx: 3});
  doble(9.3, 11.1, 2.05, 3.4, 1.1, false, CORT);
  corrida([12.2, 12.7, 14.0, 15.3, 15.9], 1.65, 3.4, 1.1, 0.4, CORT);
  aviso('frente', 4.4, 5.45, 2.75, 3.05, 1.08, '9 77/83', {fondo: MALVA, tinta: 0x252528});

  // ---------- low entrance wing on the left ----------
  caja(0.45, 4.05, 0, 3.5, 8.0, 18.1, 'concreto', MALVA);
  caja(0.45, 4.05, 2.7, 3.5, 5.8, 8.0, 'concreto', MALVA);
  soffit(0.45, 4.05, 5.8, 8.0, 2.7, GRIS);
  caja(0.45, 0.7, 0, 2.7, 5.8, 8.0, 'concreto', MALVA);
  for (let i = 0; i < 5; i++)
    caja(0.7, 4.05, i * 0.17, (i + 1) * 0.17, 5.85 + i * 0.28, 8.0, 'concreto', 0x8c8984);
  pano('frente', 0.7, 4.05, 0.85, 2.7, 7.98, 'liso', NEGRO);
  ventana('frente', 1.4, 3.4, 0.85, 2.6, 7.96, {vidrio: 0x39434a, marco: MARCO, nx: 2});
  aviso('frente', 0.75, 3.7, 2.92, 3.28, 5.78, 'EDIFICIO USATA', {fondo: MALVA, tinta: 0x252528});
  techo(0.5, 4.0, 5.9, 18.0, 3.52, 'concreto', GRIS);
  baranda('frente', 0.5, 4.0, 3.5, 5.88, {alto: 0.9, color: NEGRO, cada: 0.16});
  baranda('izq', 5.9, 18.0, 3.5, 0.53, {alto: 0.9, color: NEGRO, cada: 0.3});

  // ---------- glazed roof terrace ----------
  const GL = 0xc3ccd0;
  // left, lower section
  caja(4.2, 11.8, 12.0, 13.7, 0.95, 5.0, 'vidrio', GL);
  caja(4.05, 11.8, 13.7, 13.83, 0.72, 1.0, 'metal', MARCO);
  caja(4.05, 4.25, 13.7, 13.83, 1.0, 5.0, 'metal', MARCO);
  caja(4.1, 11.8, 12.4, 12.46, 0.82, 0.95, 'metal', MARCO);
  caja(4.2, 11.8, 13.05, 13.1, 0.89, 0.95, 'metal', GRIS);
  for (let i = 0; i <= 8; i++) {
    const x = 4.2 + i * 0.93, madera = i % 2 === 0 && i > 0;
    caja(x, x + (madera ? 0.13 : 0.06), 12.4, 13.7, 0.86, 0.95, madera ? 'liso' : 'metal', madera ? MADERA : MARCO);
    caja(x, x + 0.07, 13.7, 13.77, 1.0, 5.0, 'metal', MARCO);
  }
  for (let i = 0; i < 4; i++)
    caja(4.13, 4.2, 12.4, 13.7, 1.0 + i * 1.3, 1.07 + i * 1.3, 'metal', MARCO);
  // right, higher section standing on the top band
  caja(11.9, 16.35, 13.0, 14.45, 0.22, 5.0, 'vidrio', GL);
  caja(11.9, 16.35, 12.0, 13.0, 0.9, 5.0, 'concreto', OSC);
  caja(11.75, 16.42, 14.45, 14.6, 0.12, 0.4, 'metal', MARCO);
  caja(11.75, 11.95, 14.45, 14.6, 0.4, 5.0, 'metal', MARCO);
  caja(16.22, 16.42, 14.45, 14.6, 0.4, 5.0, 'metal', MARCO);
  caja(11.9, 16.35, 13.7, 13.75, 0.16, 0.22, 'metal', GRIS);
  for (let i = 0; i <= 6; i++) {
    const x = 11.9 + i * 0.73, grueso = i % 3 === 0;
    caja(x, x + (grueso ? 0.07 : 0.04), 13.0, 14.45, 0.15, 0.22, 'metal', grueso ? MARCO : GRIS);
    caja(x, x + 0.06, 14.45, 14.52, 0.4, 5.0, 'metal', MARCO);
  }
  for (let i = 0; i < 4; i++) {
    const z = 0.9 + i * 1.3;
    caja(11.84, 11.9, 13.0, 14.45, z, z + 0.07, 'metal', MARCO);
    caja(16.35, 16.41, 13.0, 14.45, z, z + 0.07, 'metal', MARCO);
  }
  // roof room behind the terrace, stair and lift housing
  caja(6.0, 16.0, 12.0, 14.3, 5.0, 14.0, 'concreto', MALVA);
  techo(6.1, 15.9, 5.1, 13.9, 14.32, 'concreto', GRIS);
  ventana('fondo', 7.5, 10.0, 12.6, 14.0, 14.0, {vidrio: AZUL, marco: MARCO, nx: 3});
  caja(8.5, 12.5, 12.0, 14.2, 19.0, 23.0, 'concreto', GRIS);

  // ---------- inferred sides and back ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.9 : 4.85 + (f - 1) * 2.75;
    const o = {vidrio: f === 0 ? CORT : CLARO, marco: MARCO, nx: 2};
    [6.5, 12.0, 20.5, 26.5].forEach(z =>
      ventana('der', z, z + 1.7, y, y + 1.35, 17.0, o));
    if (f > 0) [9.0, 14.0].forEach(z =>
      ventana('izq', z, z + 1.3, y, y + 1.35, 4.05, o));
    [21.0, 27.0].forEach(z =>
      ventana('izq', z, z + 1.5, y, y + 1.35, 4.45, o));
    [[5.4, 7.4], [9.2, 11.2], [12.8, 16.0]].forEach(([a, b]) => {
      ventana('fondo', a, b, y, y + 1.35, 32.0, {vidrio: CORT, marco: MARCO, nx: b - a > 2.5 ? 4 : 2});
      if (f > 0) pano('fondo', a, b, y - 1.15, y, 32.02, 'concreto', OSC);
    });
  }
}
