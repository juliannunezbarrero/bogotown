export const medidas = { ancho: 20.0, fondo: 18.1, alto: 26.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xac8f6d, LAD2 = 0x92775a, CON = 0xa59d8e, MARCO = 0x24262a;
  const VID = 0x8494a0, VID2 = 0x3a444e, BLANCO = 0xd8d8d4;
  const L = 0.1, R = 19.9, B = 17.9;      // wall planes
  const F0 = 6.9, H = 2.8, N = 6;         // first main floor, storey height, storeys
  const ZB0 = 8.4, ZB1 = 12.3, XR = 1.6;  // recessed balcony column

  // ---------- massing ----------
  caja(XR, 14, 0, 24.3, 0, ZB1, 'ladrillo', LAD);
  caja(XR, 14, 0, 23.6, ZB1, B, 'ladrillo', LAD);
  caja(14, R, 0, 24.3, 0, 9.4, 'ladrillo', LAD);
  // left layer, with the balconies and the ground floor recess left open
  caja(L, XR, 0, 24.3, 0, ZB0, 'ladrillo', LAD);
  caja(L, XR, 0, F0, ZB0, 10, 'ladrillo', LAD);
  caja(L, XR, 3.3, F0, 10, 17.2, 'ladrillo', LAD);
  caja(L, XR, 0, F0, 17.2, B, 'ladrillo', LAD);
  caja(L, XR, F0, 23.6, ZB1, B, 'ladrillo', LAD);
  for (let f = 0; f < N; f++) {
    const y = F0 + f * H;
    caja(L, XR, y + 2.4, f === N - 1 ? 24.3 : y + H, ZB0, ZB1, 'ladrillo', LAD);
  }

  // ---------- parapets and roof ----------
  const e = 0.25;
  caja(L, R, 24.3, 25, 0, e, 'ladrillo', LAD);
  caja(R - e, R, 24.3, 25, e, 9.4, 'ladrillo', LAD);
  caja(14, R - e, 24.3, 25, 9.4 - e, 9.4, 'ladrillo', LAD);
  caja(L, L + e, 24.3, 25, e, ZB1, 'ladrillo', LAD);
  caja(L + e, 14, 24.3, 25, ZB1 - e, ZB1, 'ladrillo', LAD);
  caja(14 - e, 14, 24.3, 25, 9.4, ZB1 - e, 'ladrillo', LAD);
  caja(L, L + e, 23.6, 24.1, ZB1, B, 'ladrillo', LAD);
  caja(14 - e, 14, 23.6, 24.1, ZB1, B, 'ladrillo', LAD);
  caja(L + e, 14 - e, 23.6, 24.1, B - e, B, 'ladrillo', LAD);
  techo(L + e, 14 - e, e, ZB1 - e, 24.33, 'concreto', 0x8d8a83);
  techo(14 - e, R - e, e, 9.4 - e, 24.33, 'concreto', 0x8d8a83);
  techo(L + e, 14 - e, ZB1, B - e, 23.63, 'concreto', 0x8d8a83);
  // rooftop room and chimney
  caja(1.5, 9, 24.3, 26.25, 6.5, 11.8, 'ladrillo', LAD);
  caja(1.4, 9.1, 26.25, 26.4, 6.4, 11.9, 'concreto', CON);
  ventana('izq', 7, 11.3, 25.2, 26.0, 1.5, { vidrio: VID, marco: MARCO, nx: 4 });
  ventana('frente', 2.2, 5.2, 25.2, 26.0, 6.5, { vidrio: VID, marco: MARCO, nx: 3 });
  caja(L, 0.7, 24.3, 25.7, 4.3, 4.9, 'ladrillo', LAD2);

  // window made of unequal panes; cuts = fractions, low = panes with a bottom light
  const win = (cara, a0, a1, y0, y1, p, cuts, low, vid) => {
    const w = a1 - a0;
    const o = { vidrio: vid, marco: MARCO, grosor: 0.06 };
    for (let i = 0; i < cuts.length - 1; i++) {
      const b0 = a0 + w * cuts[i], b1 = a0 + w * cuts[i + 1];
      if (low[i]) {
        const ym = y0 + (y1 - y0) * 0.27;
        ventana(cara, b0, b1, y0, ym, p, o);
        ventana(cara, b0, b1, ym, y1, p, o);
      } else ventana(cara, b0, b1, y0, y1, p, o);
    }
  };

  // ---------- six typical storeys ----------
  for (let f = 0; f < N; f++) {
    const y = F0 + f * H, s = y + 0.4, t = y + 2.4;
    const v1 = f % 3 === 1 ? 0x566673 : VID;
    const v2 = f % 2 === 0 ? VID : 0x60707c;

    // main facade
    win('frente', L, 1.15, s, t, 0, [0, 1], [1], VID);
    win('frente', 2.3, 4.65, s, t, 0, [0, 0.55, 0.78, 1], [1, 0, 0], v1);
    win('frente', 6.0, 10.3, s, t, 0, [0, 0.6, 0.8, 1], [1, 0, 0], v2);
    win('frente', 11.8, 18.3, s, t, 0, [0, 0.28, 0.64, 0.76, 1], [1, 1, 0, 0], v1);
    // projecting brick sills
    caja(2.2, 4.75, s - 0.1, s, -0.06, 0, 'ladrillo', LAD2);
    caja(5.9, 10.4, s - 0.1, s, -0.06, 0, 'ladrillo', LAD2);
    caja(11.7, 18.4, s - 0.1, s, -0.06, 0, 'ladrillo', LAD2);

    // left side: corner window, small light, narrow window, balcony, pair
    win('izq', 0, 3.5, s, t, L, [0, 0.55, 1], [1, 1], VID);
    ventana('izq', 4.2, 4.85, t - 0.65, t, L, { vidrio: VID2, marco: MARCO });
    win('izq', 5.6, 7.7, s, t, L, [0, 0.65, 1], [1, 0], v2);
    ventana('izq', ZB0 + 0.3, ZB1 - 0.3, y + 0.05, y + 2.3, XR, { vidrio: VID2, marco: MARCO, nx: 3 });
    baranda('izq', ZB0, ZB1, y, L + 0.08, { alto: 1.0, color: MARCO, cada: 0.2 });
    win('izq', 12.8, 15.0, s, t, L, [0, 0.6, 1], [1, 0], v1);
    win('izq', 15.3, 17.5, s, t, L, [0, 0.6, 1], [1, 0], VID);

    // back
    ventana('fondo', 1.5, 4.2, s, t, B, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 6.2, 7.4, s + 0.7, t, B, { vidrio: VID2, marco: MARCO });
    ventana('fondo', 9.4, 12.4, s, t, B, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', 15.6, 18.4, s, t, 9.4, { vidrio: VID, marco: MARCO, nx: 2 });
    // inner side of the L
    ventana('der', 11.8, 14.0, s, t, 14, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- low storey with strip windows ----------
  const tira = { vidrio: VID2, marco: MARCO };
  const strip = (cara, a0, a1, p, nx) =>
    ventana(cara, a0, a1, 5.55, 6.25, p, { ...tira, nx });
  strip('frente', L, 1.15, 0, 1);
  strip('frente', 2.3, 4.65, 0, 2);
  strip('frente', 6.0, 10.3, 0, 3);
  strip('frente', 11.8, 18.3, 0, 4);
  strip('izq', 0, 3.5, L, 2);
  strip('izq', 5.6, 7.7, L, 2);
  strip('izq', 8.6, 12.1, L, 3);
  strip('izq', 12.8, 17.4, L, 4);
  strip('fondo', 1.5, 4.2, B, 2);
  strip('fondo', 9.4, 12.4, B, 3);

  // ---------- ground floor, main facade ----------
  win('frente', 1.9, 4.4, 0.65, 2.95, 0, [0, 0.55, 1], [0, 0], VID2);
  win('frente', 5.9, 10.6, 0.65, 2.95, 0, [0, 0.36, 0.7, 1], [0, 0, 0], VID2);
  win('frente', 12.0, 18.9, 0.65, 2.95, 0, [0, 0.3, 0.6, 0.85, 1], [0, 0, 0, 0], VID2);
  caja(1.8, 4.5, 0.53, 0.65, -0.07, 0, 'ladrillo', LAD2);
  caja(5.8, 10.7, 0.53, 0.65, -0.07, 0, 'ladrillo', LAD2);
  caja(11.9, 19.0, 0.53, 0.65, -0.07, 0, 'ladrillo', LAD2);

  // ---------- ground floor, left side ----------
  const loc = { vidrio: VID2, marco: BLANCO, grosor: 0.08 };
  ventana('izq', 0.6, 2.2, 0.35, 3.0, L, loc);
  ventana('izq', 2.2, 3.1, 0.05, 2.35, L, loc);
  ventana('izq', 3.1, 4.0, 0.05, 2.35, L, loc);
  ventana('izq', 2.2, 4.0, 2.35, 3.0, L, loc);
  ventana('izq', 4.0, 6.2, 0.35, 3.0, L, { ...loc, nx: 2 });
  // recessed entrance and garage
  ventana('izq', 10.2, 12.6, 0.05, 3.0, XR, { vidrio: VID2, marco: MARCO, nx: 3 });
  caja(XR - 0.08, XR, 0, 3.0, 12.9, 17.0, 'metal', 0x2f3033);
  for (let i = 1; i < 6; i++) {
    caja(XR - 0.12, XR - 0.08, i * 0.5, i * 0.5 + 0.05, 12.9, 17.0, 'metal', 0x46484c);
  }
  caja(L, L + 0.3, 0, 3.3, 12.6, 12.9, 'ladrillo', LAD);

  // ---------- ground floor, back ----------
  ventana('fondo', 1.5, 4.2, 1.0, 2.9, B, { vidrio: VID2, marco: MARCO, nx: 2 });
  caja(9.8, 10.9, 0, 2.2, B, B + 0.05, 'metal', 0x3a3c40);
  ventana('fondo', 15.6, 18.4, 1.0, 2.9, 9.4, { vidrio: VID2, marco: MARCO, nx: 2 });
}
