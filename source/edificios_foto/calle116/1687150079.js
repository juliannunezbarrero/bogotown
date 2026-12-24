export const medidas = { ancho: 20.7, fondo: 34.0, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdfe1e4, COP = 0xc3c6ca, DARK = 0x26282b, FR = 0x1f2123;
  const CORT = 0xa9aeb0, OSC = 0x4a5358, PERS = 0xb9bdbe;
  const R = 14.6, H = 15.2;            // roof slab and parapet top
  const X0 = 0.1, X1 = 20.6, ZB = 33.7;
  const tops = [2.4, 5.25, 8.1, 10.95, 13.8];

  // ---------- Massing: facade stepping back towards the right ----------
  caja(X0, 4.2, 0, R, 0.95, 1.6, 'liso', W);
  caja(0.9, 4.2, 0, R, 1.6, 4.6, 'liso', W);
  caja(4.2, 10.15, 0, R, 1.5, 4.6, 'liso', W);
  caja(10.15, 14.0, 0, R, 3.2, 4.6, 'liso', W);
  caja(X0, 14.0, 0, R, 4.6, ZB, 'liso', W);
  caja(14.0, 17.6, 0, R, 4.6, 14.0, 'liso', W);
  caja(17.6, X1, 0, R, 5.2, 14.0, 'liso', W);
  caja(14.0, 15.6, 0, R, 14.0, 19.1, 'liso', W);
  caja(14.0, X1, 0, R, 19.1, ZB, 'liso', W);

  // Overhanging cap over the recessed left corner
  caja(X0, 0.9, 14.0, R, 1.6, 4.6, 'liso', W);
  cuad([X0, 14.0, 1.6], [0.9, 14.0, 1.6], [0.9, 14.0, 4.6], [X0, 14.0, 4.6], 'liso', W2);

  // ---------- Parapets with coping ----------
  const t = 0.2;
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, H - 0.07, z0, z1, 'liso', W);
    caja(x0, x1, H - 0.07, H, z0, z1, 'metal', COP);
  };
  par(X0, 4.2, 0.95, 0.95 + t);
  par(4.2 - t, 4.2, 0.95 + t, 1.5);
  par(4.2 - t, 10.15, 1.5, 1.5 + t);
  par(10.15 - t, 10.15, 1.5 + t, 3.2);
  par(10.15 - t, 14.0, 3.2, 3.2 + t);
  par(14.0 - t, 14.0, 3.2 + t, 4.6);
  par(14.0 - t, 17.6, 4.6, 4.6 + t);
  par(17.6 - t, 17.6, 4.6 + t, 5.2);
  par(17.6 - t, X1, 5.2, 5.2 + t);
  par(X1 - t, X1, 5.2 + t, 14.0 - t);
  par(15.6 - t, X1, 14.0 - t, 14.0);
  par(15.6 - t, 15.6, 14.0, 19.1);
  par(15.6 - t, X1, 19.1, 19.1 + t);
  par(X1 - t, X1, 19.1 + t, ZB - t);
  par(X0, X1, ZB - t, ZB);
  par(X0, X0 + t, 0.95 + t, ZB - t);

  // ---------- Dark base strip ----------
  pano('frente', X0, 4.2, 0, 0.35, 0.93, 'liso', DARK);
  pano('frente', 4.2, 10.15, 0, 0.35, 1.48, 'liso', DARK);
  pano('der', 1.5, 3.2, 0, 0.35, 10.17, 'liso', DARK);
  pano('frente', 10.17, 14.0, 0, 0.35, 3.18, 'liso', DARK);
  pano('der', 3.2, 4.58, 0, 0.35, 14.02, 'liso', DARK);
  pano('frente', 14.02, 17.6, 0, 0.35, 4.58, 'liso', DARK);
  pano('frente', 17.6, X1, 0, 0.35, 5.18, 'liso', DARK);

  // ---------- Main facade windows ----------
  // Large corner window: glass above, dark low pane below, returning on the right side
  const grande = (a0, a1, p, xr, z1, i) => {
    const y1 = tops[i], y0 = y1 - (i === 0 ? 1.9 : 2.1), ym = y0 + 0.55;
    const g = [CORT, CORT, PERS, OSC, CORT][i];
    ventana('frente', a0, a1, ym, y1, p, {vidrio: g, marco: FR, nx: 2, saliente: 0.07});
    ventana('frente', a0, a1, y0, ym, p, {vidrio: 0x30373b, marco: FR, saliente: 0.07});
    ventana('der', p + 0.03, z1, ym, y1, xr, {vidrio: g, marco: FR, saliente: 0.04});
    ventana('der', p + 0.03, z1, y0, ym, xr, {vidrio: 0x30373b, marco: FR, saliente: 0.04});
    caja(a0 - 0.05, a1, y0 - 0.1, y0, p - 0.12, p, 'liso', W2);
  };
  for (let i = 0; i < 5; i++) {
    const y1 = tops[i];
    grande(7.75, 10.13, 1.5, 10.15, 2.45, i);
    grande(11.6, 13.98, 3.2, 14.0, 4.1, i);
    if (i === 0) {
      // ground floor: small horizontal slots
      ventana('frente', 4.3, 5.95, 1.75, 2.35, 1.5, {vidrio: OSC, marco: FR});
      ventana('frente', 15.4, 17.0, 1.75, 2.35, 4.6, {vidrio: OSC, marco: FR});
      ventana('frente', 18.4, 20.1, 0.5, 2.4, 5.2, {vidrio: CORT, marco: FR, nx: 2});
    } else {
      ventana('frente', 4.3, 5.95, y1 - 1.6, y1, 1.5, {vidrio: i === 2 ? OSC : CORT, marco: FR, nx: 2});
      ventana('frente', 15.4, 17.0, y1 - 1.55, y1, 4.6, {vidrio: PERS, marco: FR, nx: 2});
      ventana('frente', 18.4, 20.1, y1 - 1.55, y1, 5.2, {vidrio: i === 3 ? OSC : PERS, marco: FR, nx: 2});
    }
  }

  // Lettering on the blank wall
  aviso('frente', 1.0, 3.2, 1.95, 2.25, 0.92, 'Edificio Alameda', {fondo: W, tinta: 0x1a1a1a});
  aviso('frente', 1.0, 3.2, 1.62, 1.92, 0.92, 'de Santa Bárbara', {fondo: W, tinta: 0x1a1a1a});
  aviso('frente', 1.0, 3.2, 1.29, 1.59, 0.92, 'Calle 116 # 9-15', {fondo: W, tinta: 0x1a1a1a});

  // ---------- Left side ----------
  for (let i = 0; i < 5; i++) {
    const y1 = tops[i];
    // tall windows in the recessed corner
    ventana('izq', 2.0, 4.2, y1 - 1.95, y1, 0.9, {vidrio: CORT, marco: FR, nx: 2});
    [[7.0, 8.6], [11.2, 13.4], [16.2, 17.8], [21.0, 23.2], [26.0, 27.6], [30.2, 31.8]].forEach((v, k) => {
      if (i === 0 && k === 2) return;
      ventana('izq', v[0], v[1], y1 - 1.55, y1, X0, {vidrio: (i + k) % 3 ? CORT : OSC, marco: FR, nx: 2});
    });
  }
  // side door
  ventana('izq', 16.0, 18.0, 0.05, 2.4, X0, {vidrio: OSC, marco: FR, nx: 2});

  // ---------- Back ----------
  for (let i = 0; i < 5; i++) {
    const y1 = tops[i];
    [[1.6, 3.2], [5.0, 7.4], [9.0, 11.4], [13.4, 15.0], [17.0, 19.4]].forEach((v, k) => {
      const big = v[1] - v[0] > 2;
      ventana('fondo', v[0], v[1], y1 - (big ? 1.9 : 1.5), y1, ZB, {vidrio: (i + k) % 3 ? CORT : OSC, marco: FR, nx: 2});
    });
  }

  // ---------- Right side light court (rest is a blank party wall) ----------
  for (let i = 0; i < 5; i++) {
    const y1 = tops[i];
    ventana('der', 15.6, 17.5, y1 - 1.4, y1, 15.6, {vidrio: OSC, marco: FR, nx: 2});
    ventana('fondo', 17.2, 18.8, y1 - 1.4, y1, 14.0, {vidrio: OSC, marco: FR, nx: 2});
    ventana('frente', 17.2, 18.8, y1 - 1.4, y1, 19.1, {vidrio: OSC, marco: FR, nx: 2});
  }

  // ---------- Set-back penthouse and roof ----------
  caja(1.6, 9.2, R, 17.5, 5.3, 28.0, 'liso', W);
  caja(9.2, 13.4, R, 17.2, 6.0, 28.0, 'liso', W);
  caja(13.4, 15.2, R, 16.5, 7.0, 26.0, 'liso', W);
  caja(1.5, 9.3, 17.5, 17.6, 5.2, 28.1, 'metal', COP);
  caja(9.3, 13.5, 17.2, 17.3, 5.8, 28.1, 'metal', COP);
  techo(1.7, 9.1, 5.4, 27.9, 17.62, 'concreto', 0xa3a29d);
  techo(9.4, 13.4, 5.9, 27.9, 17.32, 'concreto', 0xa3a29d);
  techo(14.0, 17.3, 4.9, 6.9, R + 0.02, 'concreto', 0xa3a29d);
  techo(15.3, 20.3, 7.0, 13.7, R + 0.02, 'concreto', 0xa3a29d);
  techo(15.3, 20.3, 19.4, 33.4, R + 0.02, 'concreto', 0xa3a29d);
  ventana('frente', 9.9, 13.2, 14.75, 17.0, 6.0, {vidrio: OSC, marco: FR, nx: 4});
  ventana('frente', 2.4, 4.6, 15.0, 16.9, 5.3, {vidrio: OSC, marco: FR, nx: 2});
  for (let k = 0; k < 4; k++) {
    const z = 7.5 + k * 5;
    ventana('izq', z, z + 2.6, 14.9, 16.9, 1.6, {vidrio: OSC, marco: FR, nx: 2});
  }
  ventana('fondo', 3.0, 7.0, 14.8, 16.9, 28.0, {vidrio: OSC, marco: FR, nx: 4});
  ventana('fondo', 9.8, 12.8, 14.8, 16.9, 28.0, {vidrio: OSC, marco: FR, nx: 3});

  // Chimney
  caja(8.9, 9.7, R, 18.6, 4.6, 5.3, 'liso', W);
  caja(9.0, 9.6, 18.6, 18.75, 4.7, 5.2, 'liso', DARK);
  caja(8.85, 9.75, 18.75, 18.9, 4.55, 5.35, 'liso', W2);

  // Terrace railings standing on the parapet
  baranda('frente', 10.2, 13.9, H, 3.3, {alto: 0.55, color: 0x4a4e52, cada: 0.9});
  baranda('der', 3.3, 4.7, H, 13.9, {alto: 0.55, color: 0x4a4e52, cada: 0.7});
}
