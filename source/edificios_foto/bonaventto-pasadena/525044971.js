export const medidas = { ancho: 12.0, fondo: 22.8, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0xd3a066, OCRE2 = 0xc48d58, CREMA = 0xd8c3a0, ROJIZO = 0x7d4030;
  const MADERA = 0x6b3d22, OSCURO = 0x3c2a20, PERSIANA = 0xc6cbca, VIDRIO = 0x4a5960;
  const TEJAS = [0xa9745a, 0x96624b, 0xb98a6c, 0x85584a, 0xa3806a, 0x9c6a4e];
  const ZR = 7, YR = 7.09;
  const yF = z => 5.4 + 0.26 * (z - 0.5);
  const yB = z => YR - 0.26 * (z - ZR);

  // Clay tile slope, from the eave (zA, yA) to the top (zB, yB)
  function tejas(x0, x1, zA, yA, zB, yT, filas, semilla){
    cuad([x0, yA, zA], [x1, yA, zA], [x1, yT, zB], [x0, yT, zB], 'liso', 0x6e4636);
    const n = Math.round((x1 - x0) / 0.24), w = (x1 - x0) / n, h = 0.08;
    for (let c = 0; c < n; c++) {
      const a = x0 + c * w, b = a + w, m = (a + b) / 2;
      for (let f = 0; f < filas; f++) {
        const t0 = f / filas, t1 = (f + 1) / filas;
        const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
        const ya = yA + (yT - yA) * t0 + 0.03, yb = yA + (yT - yA) * t1 + 0.005;
        const col = TEJAS[(c * 7 + f * 5 + ((c * f) % 4) + semilla) % TEJAS.length];
        cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', col);
        cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', col);
      }
    }
  }

  // ---------- Main volumes ----------
  caja(0.1, 11.6, 0, 2.6, 1.9, 13.4, 'liso', ROJIZO);          // recessed ground floor
  caja(0.1, 4.6, 2.5, 5.5, 1.9, 13.4, 'concreto', OCRE2);      // upper left
  caja(4.6, 11.6, 2.5, 5.3, 0.9, 13.4, 'concreto', OCRE);      // upper right, overhanging
  caja(4.6, 11.6, 2.42, 2.5, 0.92, 1.95, 'liso', 0xb58a5c);

  // Side walls: ground floor cladding and gables
  pano('der', 1.9, 13.4, 0, 2.6, 11.61, 'concreto', OCRE2);
  pano('izq', 1.9, 13.4, 0, 2.6, 0.09, 'concreto', OCRE);
  cuad([11.61, 5.2, 0.9], [11.61, 5.2, ZR], [11.61, YR, ZR], [11.61, yF(0.9), 0.9], 'concreto', OCRE);
  cuad([11.61, 5.2, ZR], [11.61, 5.2, 13.4], [11.61, yB(13.4), 13.4], [11.61, YR, ZR], 'concreto', OCRE);
  cuad([0.09, 5.2, 1.9], [0.09, 5.2, ZR], [0.09, YR, ZR], [0.09, yF(1.9), 1.9], 'concreto', OCRE);
  cuad([0.09, 5.2, ZR], [0.09, 5.2, 13.4], [0.09, yB(13.4), 13.4], [0.09, YR, ZR], 'concreto', OCRE);
  cuad([4.59, 5.2, 0.9], [4.59, 5.2, 1.95], [4.59, yF(1.95), 1.95], [4.59, yF(0.9), 0.9], 'concreto', OCRE);
  pano('frente', 0.1, 4.6, 5.4, yF(1.9), 1.89, 'concreto', OCRE2);
  pano('frente', 4.6, 11.6, 5.2, yF(0.9), 0.89, 'concreto', OCRE);
  pano('fondo', 0.1, 11.6, 5.2, yB(13.4), 13.41, 'concreto', OCRE);

  // ---------- Main roof ----------
  tejas(4.5, 11.65, 0.5, yF(0.5), ZR, YR, 8, 0);
  tejas(0.0, 4.5, 1.4, yF(1.4), ZR, YR, 7, 3);
  tejas(0.0, 11.65, 13.7, yB(13.7), ZR, YR, 3, 1);
  caja(0.0, 11.65, YR - 0.03, YR + 0.14, ZR - 0.13, ZR + 0.13, 'liso', 0x94634d);
  // eaves and fascia
  caja(4.5, 11.65, 5.22, 5.39, 0.5, 0.92, 'liso', OSCURO);
  caja(0.0, 4.6, 5.46, 5.63, 1.4, 1.93, 'liso', OSCURO);
  caja(0.0, 11.65, 5.2, 5.34, 13.38, 13.7, 'liso', OSCURO);
  // pale verge on the right gable
  cuad([11.66, yF(0.5) - 0.14, 0.5], [11.66, YR - 0.14, ZR], [11.66, YR + 0.08, ZR], [11.66, yF(0.5) + 0.08, 0.5], 'liso', CREMA);
  cuad([11.66, YR - 0.14, ZR], [11.66, yB(13.7) - 0.14, 13.7], [11.66, yB(13.7) + 0.08, 13.7], [11.66, YR + 0.08, ZR], 'liso', CREMA);

  // ---------- Garage with its lower tiled roof ----------
  caja(0.1, 4.75, 0, 2.5, 0.9, 1.95, 'liso', ROJIZO);
  tejas(0.0, 4.85, 0.35, 2.62, 1.92, 3.3, 3, 2);
  caja(0.0, 4.85, 2.42, 2.6, 0.35, 0.95, 'liso', OSCURO);
  for (const x of [0.09, 4.76])
    cuad([x, 2.45, 0.9], [x, 2.45, 1.95], [x, 3.29, 1.9], [x, 2.85, 0.9], 'liso', ROJIZO);
  caja(0.3, 4.3, 0, 2.3, 0.84, 0.92, 'metal', 0x25282b);
  rejilla(0.36, 4.24, 0.12, 2.24, 4, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.83, 'vidrio', 0x71838c);
  }, { margenX: 0.04, margenY: 0.05 });

  // ---------- Upper floor windows ----------
  function ventanal(a0, a1, y0, y1, p, izq, der){
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, p - 0.16, p + 0.02, 'liso', MADERA);
    caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.12, p - 0.16, p + 0.02, 'liso', MADERA);
    caja(a0 - 0.1, a0, y0, y1, p - 0.13, p + 0.02, 'liso', MADERA);
    caja(a1, a1 + 0.1, y0, y1, p - 0.13, p + 0.02, 'liso', MADERA);
    const o = { marco: MADERA, grosor: 0.06, saliente: 0.08 };
    const b0 = a0 + izq, b1 = a1 - der;
    if (izq) ventana('frente', a0, b0, y0, y1, p, { ...o, vidrio: VIDRIO, nx: 2, ny: 4 });
    ventana('frente', b0, b1, y0, y1, p, { ...o, vidrio: PERSIANA });
    if (der) ventana('frente', b1, a1, y0, y1, p, { ...o, vidrio: VIDRIO, nx: 2, ny: 4 });
  }
  ventanal(0.95, 4.1, 3.55, 4.9, 1.88, 0.5, 0.5);
  ventanal(5.6, 7.55, 3.55, 4.9, 0.88, 0.5, 0);
  ventanal(9.05, 11.48, 3.55, 4.9, 0.88, 0.45, 0);
  // corner return of the right window
  ventana('der', 0.92, 1.5, 3.55, 4.9, 11.62, { vidrio: VIDRIO, marco: MADERA });

  // ---------- Recessed ground floor, right ----------
  caja(5.1, 6.2, 0, 2.25, 1.82, 1.92, 'liso', MADERA);
  caja(5.2, 6.1, 0.05, 2.15, 1.78, 1.84, 'liso', 0x4d2a19);
  caja(5.96, 6.02, 0.95, 1.2, 1.74, 1.79, 'metal', 0xb9a26a);
  caja(4.9, 6.4, 0, 0.12, 1.2, 1.92, 'concreto', 0x8c8178);
  ventana('frente', 6.6, 8.2, 0.7, 2.2, 1.89, { vidrio: VIDRIO, marco: MADERA, nx: 4, ny: 3 });
  ventana('frente', 8.9, 11.0, 0.7, 2.2, 1.89, { vidrio: VIDRIO, marco: MADERA, nx: 5, ny: 3 });
  aviso('frente', 11.28, 11.5, 2.85, 3.0, 0.88, '12', { fondo: 0x2f6b62, tinta: 0xffffff });

  // ---------- Right side ----------
  ventana('der', 3.2, 4.2, 2.9, 5.0, 11.62, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 3 });
  ventana('der', 5.2, 6.2, 2.9, 5.0, 11.62, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 3 });
  ventana('der', 3.2, 4.4, 0.8, 2.1, 11.62, { vidrio: VIDRIO, marco: MADERA, nx: 2 });
  ventana('der', 10.6, 12.0, 3.5, 4.8, 11.62, { vidrio: VIDRIO, marco: MADERA, nx: 2 });
  caja(11.5, 11.9, 0, 5.7, 7.6, 8.7, 'concreto', CREMA);
  caja(11.48, 11.92, 5.7, 5.78, 7.56, 8.74, 'concreto', 0xb9a585);

  // ---------- Rear wing, one storey ----------
  caja(0.1, 3.8, 0, 2.7, 13.35, 22.4, 'concreto', OCRE);
  tejas(0.0, 3.9, 22.7, 2.76, 13.42, 4.0, 4, 4);
  for (const x of [0.09, 3.81])
    cuad([x, 2.6, 13.4], [x, 2.6, 22.4], [x, 2.79, 22.4], [x, 3.99, 13.4], 'concreto', OCRE);
  caja(0.0, 3.9, 2.6, 2.75, 22.38, 22.7, 'liso', OSCURO);
  ventana('der', 14.6, 16.6, 0.8, 2.2, 3.82, { vidrio: VIDRIO, marco: MADERA, nx: 3 });
  ventana('der', 18.0, 20.0, 0.8, 2.2, 3.82, { vidrio: VIDRIO, marco: MADERA, nx: 3 });
  ventana('fondo', 1.1, 2.8, 0.8, 2.2, 22.41, { vidrio: VIDRIO, marco: MADERA, nx: 2 });

  // ---------- Main rear facade ----------
  ventana('fondo', 4.8, 7.4, 0.1, 2.2, 13.42, { vidrio: VIDRIO, marco: MADERA, nx: 3 });
  ventana('fondo', 8.4, 10.8, 0.8, 2.2, 13.42, { vidrio: VIDRIO, marco: MADERA, nx: 3 });
  ventana('fondo', 4.9, 7.1, 3.5, 4.8, 13.42, { vidrio: PERSIANA, marco: MADERA, nx: 2 });
  ventana('fondo', 8.5, 10.7, 3.5, 4.8, 13.42, { vidrio: PERSIANA, marco: MADERA, nx: 2 });

  // ---------- Roof antenna ----------
  caja(8.58, 8.62, 7.0, 8.28, 6.98, 7.02, 'metal', 0x777b7d);
  caja(8.2, 9.0, 7.72, 7.75, 6.98, 7.02, 'metal', 0x777b7d);
  caja(8.35, 8.85, 7.98, 8.01, 6.98, 7.02, 'metal', 0x777b7d);
}
