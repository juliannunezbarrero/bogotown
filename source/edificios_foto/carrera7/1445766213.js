// NOTE: the photos do not show a single consistent building. Photos 1-3 show an empty fenced
// lot with a brick apartment block behind it; photos 4-5 show a white two-storey arched house next door.
// This models the brick block (dominant between the marks in photos 1-2), with its
// width compressed to the 15.4 m lot. Back, left side and hidden parts are inferred.
export const medidas = { ancho: 15.4, fondo: 15.4, alto: 23.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0xa56546, CO = 0xa39a87, GL = 0x5d6b73, MA = 0x2b2825, RO = 0x8d857a;
  const H = 2.75, F = 0.12, C = 1.0;
  const XL = 0.1, XA = 3.8, XB = 12.5, XR = 15.3;
  const yLow = 19.3, yTop = 22.1;
  const o = (nx, ny) => ({ vidrio: GL, marco: MA, nx: nx || 2, ny: ny || 1 });
  const base = f => (f - 1) * H;
  const w0 = f => base(f) + 0.85, w1 = f => base(f) + 2.35;
  const b = (x0, x1, y0, y1, z0, z1) => caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);

  // main masses
  b(XL, 3.25, 0, yLow, 0.35, 10.7);
  b(3.25, XA, 0, yLow, 0.35, 12.5);
  b(XA, XB, 0, yTop, C, 12.5);
  b(XB, XR, 0, yLow, C, 12.5);
  b(13.7, XR, 0, yLow, 12.5, 15.2);

  // front layer of the tower, with real recesses on floors 3 and 5
  b(XA, XB, 0, w0(3), F, C);
  b(XA, 7.8, w0(3), w1(3), F, C);
  b(11.45, XB, w0(3), w1(3), F, C);
  b(XA, XB, w1(3), w0(5), F, C);
  b(XA, 8.0, w0(5), w1(5), F, C);
  b(9.6, XB, w0(5), w1(5), F, C);
  b(XA, XB, w1(5), yTop, F, C);
  // front layer of the right bay, recess on floor 5
  b(XB, XR, 0, w0(5), F, C);
  b(XB, 12.85, w0(5), w1(5), F, C);
  b(14.5, XR, w0(5), w1(5), F, C);
  b(XB, XR, w1(5), yLow, F, C);

  // glazing and railings in the recesses
  ventana('frente', 7.9, 11.35, w0(3) + 0.05, w1(3) - 0.05, C, o(5));
  baranda('frente', 7.8, 11.45, w0(3), 0.2, { alto: 0.45, color: MA, cada: 0.3 });
  ventana('frente', 8.1, 9.5, w0(5) + 0.05, w1(5) - 0.05, C, o(2));
  baranda('frente', 8.0, 9.6, w0(5), 0.2, { alto: 0.5, color: MA, cada: 0.2 });
  ventana('frente', 12.95, 14.4, w0(5) + 0.05, w1(5) - 0.05, C, o(2));
  baranda('frente', 12.85, 14.5, w0(5), 0.2, { alto: 0.5, color: MA, cada: 0.2 });

  // left wing: stacked windows with concrete spandrels, small service windows
  caja(0.45, 2.35, 0.3, w1(7), 0.28, 0.4, 'concreto', CO);
  for (let f = 1; f <= 7; f++) {
    ventana('frente', 0.5, 2.3, w0(f), w1(f), 0.28, o(3));
    ventana('frente', 2.75, 3.3, base(f) + 1.35, base(f) + 2.05, 0.35, o(1));
  }

  // regular columns of the tower
  for (let f = 1; f <= 7; f++) {
    ventana('frente', 4.15, 5.45, w0(f), w1(f), F, o(2));
    ventana('frente', 6.05, 7.4, w0(f), w1(f), F, o(2));
    if (f !== 3 && f !== 4 && f !== 5) ventana('frente', 8.1, 9.5, w0(f), w1(f), F, o(2));
    if (f >= 5) ventana('frente', 10.2, 11.65, w0(f), w1(f), F, o(2));
  }
  // floor 4: continuous window
  ventana('frente', 7.8, 11.45, w0(4), w1(4), F, o(5));
  // top floor: two long windows
  ventana('frente', 4.3, 7.6, w0(8), w1(8), F, o(5));
  ventana('frente', 8.3, 11.7, w0(8), w1(8), F, o(5));

  // concrete panels between the long windows and the right bay
  caja(11.5, 12.3, w0(4), w1(4), 0.07, 0.2, 'concreto', CO);
  caja(11.5, 12.3, w0(3), w1(3), 0.07, 0.2, 'concreto', CO);
  // floor 2 concrete panel with a slim window, and dark opening below
  caja(10.0, 11.6, base(2) + 0.1, w1(2) - 0.4, 0.07, 0.2, 'concreto', CO);
  ventana('frente', 10.0, 11.6, w1(2) - 0.4, w1(2), F, o(2));
  pano('frente', 10.0, 11.6, 0, 2.45, 0.09, 'metal', 0x4a3a32);
  caja(9.9, 10.0, 0, 2.55, 0.04, 0.2, 'metal', MA);
  caja(11.6, 11.7, 0, 2.55, 0.04, 0.2, 'metal', MA);
  caja(10.0, 11.6, 2.45, 2.55, 0.04, 0.2, 'metal', MA);
  for (let i = 1; i < 4; i++) caja(10.0 + i * 0.4 - 0.02, 10.0 + i * 0.4 + 0.02, 0, 2.45, 0.05, 0.12, 'metal', MA);

  // right bay
  for (let f = 2; f <= 7; f++) {
    if (f === 5) continue;
    const wide = f === 3 || f === 4;
    ventana('frente', wide ? 12.5 : 12.85, wide ? 14.6 : 14.45, w0(f), w1(f), F, o(wide ? 3 : 2));
  }
  caja(14.5, 15.2, 0, 2.3, 0.07, 0.2, 'concreto', CO);

  // thin brick sills
  for (let f = 2; f <= 7; f++) {
    caja(4.1, 5.5, w0(f) - 0.12, w0(f) - 0.04, 0.03, 0.2, 'ladrillo', BR2);
    caja(6.0, 7.45, w0(f) - 0.12, w0(f) - 0.04, 0.03, 0.2, 'ladrillo', BR2);
  }

  // right side
  for (let f = 1; f <= 7; f++) {
    ventana('der', 2.2, 3.6, w0(f), w1(f), XR, o(2));
    ventana('der', 5.2, 6.0, base(f) + 1.2, w1(f), XR, o(1));
    ventana('der', 7.6, 9.0, w0(f), w1(f), XR, o(2));
    ventana('der', 11.0, 12.4, w0(f), w1(f), XR, o(2));
  }
  // back
  for (let f = 1; f <= 8; f++) {
    for (let i = 0; i < 4; i++) {
      const x = 4.3 + i * 2.1;
      ventana('fondo', x, x + 1.4, w0(f), w1(f), 12.5, o(2));
    }
    if (f <= 7) {
      ventana('fondo', 0.8, 2.4, w0(f), w1(f), 10.7, o(2));
      ventana('fondo', 14.0, 15.0, w0(f), w1(f), 15.2, o(2));
    }
  }
  // upper storey sides
  ventana('der', 2.5, 4.5, w0(8), w1(8), XB, o(3));
  ventana('der', 7.0, 9.0, w0(8), w1(8), XB, o(3));
  ventana('izq', 3.0, 5.0, w0(8), w1(8), XA, o(3));
  ventana('izq', 7.5, 9.5, w0(8), w1(8), XA, o(3));

  // roofs
  techo(XL, 3.25, 0.35, 10.7, yLow + 0.02, 'concreto', RO);
  techo(3.25, XA, 0.35, 12.5, yLow + 0.02, 'concreto', RO);
  techo(XA, XB, F, 12.5, yTop + 0.02, 'concreto', RO);
  techo(XB, XR, F, 12.5, yLow + 0.02, 'concreto', RO);
  techo(13.7, XR, 12.5, 15.2, yLow + 0.02, 'concreto', RO);

  // parapets
  const T = 0.2;
  const par = (x0, x1, z0, z1, y0, y1) => {
    b(x0, x1, y0, y1, z0, z1);
    caja(x0, x1, y1, y1 + 0.08, z0, z1, 'ladrillo', BR2);
  };
  const pl = 20.05, pt = 22.75;
  par(XL, XA, 0.35, 0.35 + T, yLow, pl);
  par(XL, XL + T, 0.55, 10.5, yLow, pl);
  par(XL, 3.25, 10.5, 10.7, yLow, pl);
  par(3.25, XA, 12.3, 12.5, yLow, pl);
  par(3.25, 3.45, 10.7, 12.3, yLow, pl);
  par(XA, XB, F, F + T, yTop, pt);
  par(XA, XB, 12.3, 12.5, yTop, pt);
  par(XA, XA + T, F + T, 12.3, yTop, pt);
  par(XB - T, XB, F + T, 12.3, yTop, pt);
  par(XB, XR, F, F + T, yLow, pl);
  par(XR - T, XR, F + T, 15.0, yLow, pl);
  par(13.7, XR, 15.0, 15.2, yLow, pl);
  par(13.7, 13.9, 12.5, 15.0, yLow, pl);
  par(XB, 13.7, 12.3, 12.5, yLow, pl);

  // chimney on the left wing, raised brick end on the right bay, flue, roof hatch
  b(0.3, 1.0, yLow, 21.1, 0.6, 1.5);
  caja(0.25, 1.05, 21.1, 21.2, 0.55, 1.55, 'concreto', CO);
  b(14.85, XR, pl, 20.4, F, 0.8);
  caja(14.6, 14.75, yLow, 20.9, 1.2, 1.35, 'metal', MA);
  caja(14.5, 14.85, 20.9, 21.0, 1.1, 1.45, 'metal', MA);
  b(7.0, 9.6, yTop, 23.0, 6.0, 9.0);
  caja(6.95, 9.65, 23.0, 23.1, 5.95, 9.05, 'concreto', CO);
}
