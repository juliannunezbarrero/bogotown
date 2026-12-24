export const medidas = { ancho: 16.3, fondo: 27.2, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5644, LAD2 = 0xa5694e, CON = 0x8c8675, BLA = 0xdcdcd8;
  const VID = 0x39434a, MAR = 0xb4b6b3, OSC = 0x24262a, ROJO = 0xd8344a, AZUL = 0x2c3b78;
  const X0 = 0.7, X1 = 16.25, ZB = 22;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 4.1, 0.5, ZB, 'ladrillo', LAD2);
  caja(X0, X1, 4.1, 13.6, 0, ZB, 'ladrillo', LAD2);
  caja(X0, X1, 0, 4.1, ZB, 26.6, 'ladrillo', LAD2);
  techo(X0 + 0.05, X1 - 0.05, 0.3, ZB - 0.05, 13.63, 'concreto', 0x77756e);
  techo(X0 + 0.05, X1 - 0.05, ZB + 0.05, 26.55, 4.13, 'concreto', 0x807d75);

  // darker brick of the main facade, right-hand section
  pano('frente', 8.9, 15.6, 4.1, 13.3, -0.015, 'ladrillo', LAD);

  // projecting bay on the left, with splayed right end
  const bx = 8.3, ex = 8.9, bz = -0.6;
  caja(X0, bx, 4.1, 13.3, bz, 0, 'ladrillo', LAD);
  caja(X0, bx, 13.3, 14.2, bz, 0.2, 'concreto', CON);
  caja(bx, 15.6, 13.3, 14.2, -0.03, 0.2, 'concreto', CON);
  cuad([bx, 4.1, bz], [ex, 4.1, 0], [ex, 13.3, 0], [bx, 13.3, bz], 'ladrillo', LAD);
  cuad([bx, 13.3, bz], [ex, 13.3, 0], [ex, 14.2, 0], [bx, 14.2, bz], 'concreto', CON);
  for (const y of [4.1, 14.2])
    cuad([bx, y, bz], [8.6, y, -0.3], [ex, y, 0], [bx, y, 0], 'concreto', CON);

  // brick end pier and taller party wall on the right
  caja(15.6, X1, 4.1, 14.8, -0.06, 0.4, 'ladrillo', LAD2);
  caja(15.95, X1, 13.6, 14.8, 0.4, 9, 'ladrillo', LAD2);
  caja(15.95, X1, 13.6, 14.3, 9, ZB, 'ladrillo', LAD2);
  caja(15.9, 16.28, 14.8, 14.87, -0.06, 9, 'concreto', 0x6d625a);
  // left and rear parapets
  caja(X0, X0 + 0.2, 13.6, 14.2, 0.2, ZB, 'ladrillo', LAD);
  caja(X0 + 0.2, 15.95, 13.6, 14.2, ZB - 0.2, ZB, 'ladrillo', LAD);

  // chimney and stair housing
  caja(1.1, 1.95, 13.6, 15.3, 1.4, 2.3, 'ladrillo', LAD);
  caja(1.0, 2.05, 15.3, 15.45, 1.3, 2.4, 'concreto', 0x45413d);
  caja(6.5, 10.5, 13.6, 15.85, 13, 17.5, 'ladrillo', LAD2);
  caja(6.4, 10.6, 15.85, 16, 12.9, 17.6, 'concreto', CON);
  pano('fondo', 7, 7.9, 13.65, 15.65, 17.52, 'metal', 0x5b5e60);

  // ---------- upper-floor windows ----------
  function corrugado(a0, a1, y0, y1, p) {
    pano('frente', a0, a1, y0, y1, p - 0.03, 'liso', 0xc3c3be);
    const n = Math.max(2, Math.round((a1 - a0) / 0.13));
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * (i + 0.5) / n;
      pano('frente', a - 0.015, a + 0.015, y0, y1, p - 0.04, 'liso', 0x8f908d);
    }
  }
  function travesano(a0, a1, y, p) {
    caja(a0, a1, y - 0.03, y + 0.03, p - 0.07, p, 'metal', MAR);
  }
  function chaflan(t0, t1, y0, y1, d, mat, col) {
    const k = d * 0.7071, w = 0.6;
    const A = [bx + w * t0 + k, bz + w * t0 - k], B = [bx + w * t1 + k, bz + w * t1 - k];
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], mat, col);
  }
  const pisos = [[5.1, 7.0], [8.1, 10.0], [11.0, 12.9]];
  pisos.forEach(([y0, y1], f) => {
    // projecting bay: panel | pane | wide pane | narrow pane | wide pane | panel
    const L = 0.78, W = bx - 0.02 - L;
    const c = [0, 0.09, 0.25, 0.585, 0.67, 0.94, 1].map(t => L + W * t);
    corrugado(c[0], c[1], y0, y1, bz);
    for (let i = 1; i < 5; i++)
      ventana('frente', c[i], c[i + 1], y0, y1, bz, {
        vidrio: (f === 0 && (i === 2 || i === 4)) ? 0x586066 : VID, marco: MAR, grosor: 0.06,
        nx: (f === 2 && i === 2) ? 2 : 1, ny: 1 });
    travesano(c[1], c[2], y1 - 0.45, bz);
    corrugado(c[5], c[6], y0, y1, bz);
    caja(X0, bx, y0 - 0.1, y0, bz - 0.08, bz, 'concreto', 0x55514c);
    caja(X0, bx, y1, y1 + 0.08, bz - 0.08, bz, 'liso', 0xaaa9a3);

    // splayed return
    chaflan(0, 1, y0 - 0.1, y1 + 0.08, 0.02, 'metal', MAR);
    chaflan(0.12, 0.88, y0 + 0.02, y1 - 0.04, 0.04, 'vidrio', VID);

    // right-hand, set-back window
    const R = 8.97, V = 13.5 - R;
    const d = [0, 0.13, 0.67, 1].map(t => R + V * t);
    for (let i = 0; i < 3; i++)
      ventana('frente', d[i], d[i + 1], y0, y1, -0.015, { vidrio: VID, marco: MAR, grosor: 0.06 });
    travesano(d[2], d[3], y1 - 0.45, -0.015);
    caja(ex, 13.58, y0 - 0.1, y0, -0.1, 0, 'concreto', 0x55514c);
    caja(ex, 13.58, y1, y1 + 0.08, -0.1, 0, 'liso', 0xaaa9a3);

    // rear facade
    rejilla(1.5, 15.5, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: VID, marco: MAR, nx: 3 });
    }, { margenX: 0.45, margenY: 0 });
  });
  // rental sign, second upper floor
  aviso('frente', 2.95, 5.0, 8.3, 8.8, bz - 0.09, '310 666 3150', { fondo: 0xe6e6e2, tinta: 0x25282c });
  aviso('frente', 3.6, 4.35, 8.82, 9.05, bz - 0.09, 'ARRIENDO', { fondo: 0xd9d4cf, tinta: 0xb03030 });

  // ---------- ground floor ----------
  caja(X0, 16.2, 0, 0.15, -0.5, 0.5, 'concreto', 0x8d8a83);
  caja(X0, 1.6, 0.15, 3.2, -0.1, 0.5, 'liso', BLA);
  caja(8.0, 9.2, 0.15, 3.2, -0.1, 0.5, 'liso', BLA);
  caja(13.6, 15.75, 0.15, 3.2, 0.05, 0.5, 'liso', BLA);
  caja(15.75, 16.28, 0, 4.1, -0.32, 0.9, 'liso', BLA);

  // sign fascia
  caja(X0, 15.75, 3.2, 4.1, -0.3, 0.5, 'liso', 0xc9cdd9);
  caja(X0, 15.75, 3.15, 3.2, -0.32, 0.5, 'metal', 0x9a9da3);
  pano('frente', 9.17, 9.22, 3.2, 4.1, -0.31, 'liso', 0x777b85);

  // octagonal colour shape, used for logos and window graphics
  function mancha(cx, cy, rx, ry, p, col) {
    const k = 0.45;
    pano('frente', cx - rx, cx + rx, cy - ry * k, cy + ry * k, p, 'liso', col);
    cuad([cx - rx, cy + ry * k, p], [cx + rx, cy + ry * k, p], [cx + rx * k, cy + ry, p], [cx - rx * k, cy + ry, p], 'liso', col);
    cuad([cx - rx * k, cy - ry, p], [cx + rx * k, cy - ry, p], [cx + rx, cy - ry * k, p], [cx - rx, cy - ry * k, p], 'liso', col);
  }
  function letrero(x, fin) {
    mancha(x, 3.65, 0.3, 0.3, -0.32, ROJO);
    cuad([x - 0.27, 3.6, -0.33], [x + 0.27, 3.74, -0.33], [x + 0.27, 3.8, -0.33], [x - 0.27, 3.66, -0.33], 'liso', 0xf0f0f4);
    cuad([x - 0.2, 3.48, -0.33], [x + 0.27, 3.6, -0.33], [x + 0.27, 3.65, -0.33], [x - 0.2, 3.53, -0.33], 'liso', 0xf0f0f4);
    aviso('frente', x + 0.42, x + 3.9, 3.36, 3.94, -0.32, 'Banco Finandina', { fondo: 0xc9cdd9, tinta: AZUL });
    cuad([fin - 1.6, 4.09, -0.32], [fin, 4.09, -0.32], [fin, 3.72, -0.32], [fin - 1.1, 3.8, -0.32], 'liso', ROJO);
    for (let i = 0; i < 3; i++)
      pano('frente', fin - 1.0 + i * 0.3, fin - 0.85 + i * 0.3, 3.88, 4.02, -0.33, 'liso', 0xf0e6e8);
    aviso('frente', fin - 1.6, fin - 0.1, 3.27, 3.42, -0.32, 'www.bancofinandina.com', { fondo: 0xc9cdd9, tinta: AZUL });
  }
  letrero(2.1, 9.1);
  letrero(9.75, 15.7);

  // large left shop window
  const s = [1.6, 3.75, 5.9, 8.0];
  for (let i = 0; i < 3; i++)
    ventana('frente', s[i], s[i + 1], 0.2, 3.15, 0.5, { vidrio: 0x23282d, marco: OSC, grosor: 0.06 });
  const g = 0.47;
  mancha(2.05, 2.72, 0.36, 0.36, g, ROJO);
  mancha(1.9, 0.75, 0.22, 0.42, g, ROJO);
  mancha(4.65, 2.85, 0.8, 0.22, g, ROJO);
  mancha(4.3, 2.55, 0.42, 0.25, g - 0.005, ROJO);
  mancha(7.65, 2.2, 0.27, 0.75, g, ROJO);
  mancha(7.45, 1.35, 0.3, 0.4, g - 0.005, ROJO);
  mancha(5.2, 0.6, 0.5, 0.3, g, ROJO);
  pano('frente', 6.35, 6.75, 2.3, 2.7, g, 'liso', 0xd9d9d9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    if ((i + j) % 2 === 0)
      pano('frente', 6.39 + i * 0.12, 6.47 + i * 0.12, 2.34 + j * 0.12, 2.42 + j * 0.12, g - 0.01, 'liso', 0x25282c);
  ['Únete a la banca', 'que te libera', 'de ataduras.'].forEach((t, i) =>
    aviso('frente', 6.02, 7.22, 2.02 - i * 0.2, 2.2 - i * 0.2, g, t, { fondo: 0x23282d, tinta: 0xf2f2f2 }));

  // street number on central pillar
  aviso('frente', 8.2, 9.0, 2.8, 3.05, -0.12, '78A-32', { fondo: BLA, tinta: 0x222222 });

  // entrance: double glass door with transom
  ventana('frente', 9.2, 11.5, 2.55, 3.15, 0.5, { vidrio: 0x23282d, marco: OSC, nx: 2 });
  ventana('frente', 9.2, 10.35, 0.15, 2.55, 0.5, { vidrio: 0x2c3338, marco: OSC, grosor: 0.08 });
  ventana('frente', 10.35, 11.5, 0.15, 2.55, 0.5, { vidrio: 0x2c3338, marco: OSC, grosor: 0.08 });
  caja(10.2, 10.24, 0.95, 1.7, 0.4, 0.5, 'metal', 0xc4c6c8);
  caja(10.46, 10.5, 0.95, 1.7, 0.4, 0.5, 'metal', 0xc4c6c8);
  pano('frente', 9.75, 10.0, 1.6, 1.95, g, 'liso', 0xdedede);
  pano('frente', 10.65, 10.95, 1.65, 2.0, g, 'liso', 0xdedede);

  // right window with the portrait graphic
  ventana('frente', 11.5, 13.6, 0.2, 3.15, 0.5, { vidrio: 0x23282d, marco: OSC, grosor: 0.06 });
  mancha(12.0, 2.65, 0.4, 0.4, g, ROJO);
  mancha(13.2, 1.4, 0.32, 0.85, g, ROJO);
  mancha(12.0, 0.75, 0.42, 0.45, g, ROJO);
  mancha(12.5, 1.45, 0.5, 0.6, g - 0.01, 0x9a78c8);
  pano('frente', 12.15, 12.85, 0.65, 1.3, g - 0.012, 'liso', 0x8c6abb);
  mancha(12.5, 2.25, 0.2, 0.28, g - 0.015, 0x6b4335);
  pano('frente', 12.35, 12.65, 2.42, 2.56, g - 0.02, 'liso', 0x1d1918);

  // entrance ramp railing
  baranda('frente', 11.7, 14.6, 0.15, -0.42, { alto: 0.95, color: 0xb9bcbe, cada: 1.4 });

  // rear ground-floor openings
  ventana('fondo', 2, 6, 1, 3, 26.6, { vidrio: VID, marco: MAR, nx: 4 });
  ventana('fondo', 10, 14, 1, 3, 26.6, { vidrio: VID, marco: MAR, nx: 4 });
  pano('fondo', 7.4, 8.6, 0, 2.3, 26.63, 'metal', 0x55595c);
}
