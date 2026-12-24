export const medidas = { ancho: 12.2, fondo: 6, alto: 6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xc9c0a0, verde = 0x6f8f7c, verdeOsc = 0x57776a, blanco = 0xe4e4dc;
  const zocalo = 0x8b877a, losa = 0xb5ad92, gris = 0x85837b, vid = 0x35434a;
  const XL = 0.15, XR = 12.02, ZB = 5.9, H = 5.6, T = 6.0;

  // L-shaped massing
  caja(XL, XR, 0, H, 0, 3.3, 'liso', crema);
  caja(2.6, XR, 0, H, 3.3, ZB, 'liso', crema);

  // roof finish
  techo(XL + 0.15, XR - 0.15, 0.15, 3.15, H + 0.02, 'concreto', gris);
  techo(2.75, XR - 0.15, 3.15, ZB - 0.15, H + 0.02, 'concreto', gris);

  // parapet
  caja(XL, XR, H, T - 0.08, 0, 0.15, 'liso', crema);
  caja(XL, XL + 0.15, H, T - 0.08, 0.15, 3.3, 'liso', crema);
  caja(XL + 0.15, 2.75, H, T - 0.08, 3.15, 3.3, 'liso', crema);
  caja(2.6, 2.75, H, T - 0.08, 3.3, ZB, 'liso', crema);
  caja(2.75, XR, H, T - 0.08, ZB - 0.15, ZB, 'liso', crema);
  caja(XR - 0.15, XR, H, T - 0.08, 0.15, ZB - 0.15, 'liso', crema);
  // coping
  caja(XL, XR, T - 0.08, T, -0.08, 0.2, 'concreto', losa);
  caja(XL, XL + 0.2, T - 0.08, T, 0.2, 3.3, 'concreto', losa);
  caja(XL + 0.2, 2.8, T - 0.08, T, 3.1, 3.3, 'concreto', losa);
  caja(2.6, 2.8, T - 0.08, T, 3.3, ZB, 'concreto', losa);
  caja(2.8, XR, T - 0.08, T, ZB - 0.2, ZB, 'concreto', losa);
  caja(XR - 0.2, XR, T - 0.08, T, 0.2, ZB - 0.2, 'concreto', losa);

  // front plinth, interrupted at the door
  caja(XL, 6.55, 0, 0.35, -0.05, 0, 'concreto', zocalo);
  caja(7.65, XR, 0, 0.35, -0.05, 0, 'concreto', zocalo);

  // white security grille in front of a window
  function reja(a0, a1, y0, y1) {
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, -0.1, -0.07, 'metal', blanco);
    }
    for (let k = 0; k < 3; k++) {
      const y = y0 + 0.02 + (y1 - y0 - 0.04) * k / 2;
      caja(a0, a1, y - 0.02, y + 0.02, -0.11, 0, 'metal', blanco);
    }
  }

  // main facade: four bays, green vertical panels beside the windows
  const bay = (XR - XL) / 4;
  for (let i = 0; i < 4; i++) {
    const b = XL + i * bay;
    const w0 = b + 0.55, w1 = b + 1.85;
    const g0 = b + 1.97, g1 = b + 2.6;
    caja(g0, g1, 0.35, 5.45, -0.05, 0, 'liso', verde);
    caja(g0 - 0.05, g0, 0.35, 5.45, -0.09, 0, 'liso', verdeOsc);
    caja(g1, g1 + 0.05, 0.35, 5.45, -0.09, 0, 'liso', verdeOsc);

    // upper floor
    ventana('frente', w0, w1, 3.7, 5.0, 0, {vidrio: vid, marco: blanco, nx: 2, ny: 2});
    caja(w0 - 0.08, w1 + 0.07, 3.6, 3.7, -0.12, 0, 'concreto', losa);
    reja(w0, w1, 3.7, 5.0);

    // spandrel below the upper window
    pano('frente', w0, w1, 2.9, 3.55, -0.015, 'liso', verde);

    // ground floor
    if (i === 2) {
      caja(6.55, 7.65, 0, 0.12, -0.3, 0, 'concreto', zocalo);
      caja(6.6, 7.6, 0.12, 2.2, -0.05, 0, 'metal', verdeOsc);
      pano('frente', 6.72, 7.05, 1.1, 2.05, -0.06, 'vidrio', vid);
      pano('frente', 7.15, 7.48, 1.1, 2.05, -0.06, 'vidrio', vid);
      caja(7.08, 7.12, 0.12, 2.2, -0.07, -0.05, 'metal', blanco);
      caja(6.45, 7.75, 2.4, 2.5, -0.6, 0, 'concreto', losa);
    } else {
      ventana('frente', w0, w1, 1.0, 2.35, 0, {vidrio: vid, marco: blanco, nx: 2, ny: 2});
      caja(w0 - 0.08, w1 + 0.07, 0.9, 1.0, -0.12, 0, 'concreto', losa);
      reja(w0, w1, 1.0, 2.35);
    }
  }

  // back facade
  rejilla(2.6, XR, 0, H, 3, 2, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2;
    const base = j === 0 ? 1.0 : 3.7;
    ventana('fondo', c - 0.6, c + 0.6, base, base + 1.25, ZB, {vidrio: vid, marco: blanco, nx: 2, ny: 1});
  });
  // rear of the shallow left wing
  ventana('fondo', 0.85, 1.95, 3.7, 4.9, 3.3, {vidrio: vid, marco: blanco, nx: 2, ny: 1});

  // right side: one small window per floor; the left side stays a blank wall
  ventana('der', 2.5, 3.5, 1.2, 2.3, XR, {vidrio: vid, marco: blanco, nx: 2, ny: 1});
  ventana('der', 2.5, 3.5, 3.8, 4.9, XR, {vidrio: vid, marco: blanco, nx: 2, ny: 1});
}
