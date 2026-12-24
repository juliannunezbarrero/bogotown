export const medidas = { ancho: 18.5, fondo: 14.1, alto: 18.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5674a, BR2 = 0x8f573f, CO = 0xb9ab9a, TE = 0x87503c;
  const VI = 0x46545c, MA = 0x3b3632, OS = 0x4a3a30;
  const X0 = 0.1, XM = 17.5, X1 = 18.3, Z0 = 0.6, ZN = 9.8, Z1 = 13.8;
  const H = 2.7, N = 5, E = H * N;
  const XR = 5, YR = 17.2, YL = 14.6;
  const yr = x => x < XR ? YL + (x - X0) * (YR - YL) / (XR - X0)
                         : YR - (x - XR) * (YR - E) / (X1 - XR);
  const op = { vidrio: VI, marco: MA };

  // main volumes, following the notch at the back right of the lot
  caja(X0, XM, 0, E, Z0, Z1, 'ladrillo', BR);
  caja(XM, X1, 0, E, Z0, ZN, 'ladrillo', BR);

  // plinth and floor bands
  caja(0.05, XM + 0.05, 0, 0.45, 0.53, 13.85, 'concreto', 0x8d857b);
  caja(XM + 0.05, 18.35, 0, 0.45, 0.53, 9.85, 'concreto', 0x8d857b);
  for (let f = 1; f <= N; f++) {
    const y = f * H;
    caja(0.06, XM + 0.04, y - 0.22, y, 0.54, 13.84, 'concreto', CO);
    caja(XM + 0.04, 18.34, y - 0.22, y, 0.54, 9.84, 'concreto', CO);
  }

  // brick gables below the asymmetric pitched roof
  cuad([X0, E, Z0], [X1, E, Z0], [XR, YR, Z0], [X0, YL, Z0], 'ladrillo', BR);
  cuad([X0, E, Z1], [XR, E, Z1], [XR, YR, Z1], [X0, YL, Z1], 'ladrillo', BR);
  cuad([XR, E, Z1], [XM, E, Z1], [XM, yr(XM), Z1], [XR, YR, Z1], 'ladrillo', BR);
  cuad([XM, E, ZN], [X1, E, ZN], [X1, E + 0.01, ZN], [XM, yr(XM), ZN], 'ladrillo', BR);
  pano('izq', Z0, Z1, E, YL, X0, 'ladrillo', BR);
  pano('der', ZN, Z1, E, yr(XM), XM, 'ladrillo', BR);

  // roof planes
  const ZF = 0.3, ZB = 13.85;
  cuad([X0, YL, ZF], [XR, YR, ZF], [XR, YR, ZB], [X0, YL, ZB], 'ladrillo', TE);
  cuad([XR, YR, ZF], [XM, yr(XM), ZF], [XM, yr(XM), ZB], [XR, YR, ZB], 'ladrillo', TE);
  cuad([XM, yr(XM), ZF], [X1, E, ZF], [X1, E, 9.85], [XM, yr(XM), 9.85], 'ladrillo', TE);
  // sloping fascias, soffits and ridge
  for (const [a, b] of [[X0, XR], [XR, X1]]) {
    const ya = yr(a), yb = yr(b);
    cuad([a, ya - 0.28, ZF], [b, yb - 0.28, ZF], [b, yb, ZF], [a, ya, ZF], 'concreto', CO);
    cuad([a, ya - 0.28, ZF], [b, yb - 0.28, ZF], [b, yb - 0.28, Z0], [a, ya - 0.28, Z0], 'concreto', CO);
  }
  caja(XR - 0.14, XR + 0.14, YR - 0.12, YR + 0.07, ZF, ZB, 'ladrillo', BR2);

  // chimney
  caja(3.3, 4.6, 15.2, 18.45, 3, 4.3, 'ladrillo', BR);
  caja(3.15, 4.75, 18.3, 18.55, 2.85, 4.45, 'concreto', CO);
  caja(3.5, 4.4, 18.55, 18.8, 3.2, 4.1, 'ladrillo', BR2);

  // attic windows in the front gable
  ventana('frente', 3.1, 6.9, 14.1, 15.6, Z0, { vidrio: VI, marco: MA, nx: 4 });
  ventana('frente', 8.6, 10.8, 14.0, 15.0, Z0, { vidrio: VI, marco: MA, nx: 2 });
  caja(2.9, 7.1, 13.94, 14.1, 0.48, 0.65, 'concreto', CO);
  caja(8.4, 11, 13.84, 14, 0.48, 0.65, 'concreto', CO);

  // brick piers on the main facade
  for (const x of [0.1, 5.35, 8.95, 12.55, 17.8])
    caja(x, x + 0.5, 0, E - 0.22, 0.4, 0.65, 'ladrillo', BR2);

  // upper floors: living rooms with balconies and paired bedroom windows
  for (let f = 1; f < N; f++) {
    const y = f * H;
    for (const [a, b] of [[0.9, 5.1], [13.3, 17.5]]) {
      ventana('frente', a, b, y + 0.08, y + 2.3, Z0, { vidrio: VI, marco: MA, nx: 4 });
      caja(a - 0.2, b + 0.2, y - 0.2, y, -0.4, 0.65, 'concreto', CO);
      caja(a - 0.2, b + 0.2, y, y + 0.4, -0.4, -0.25, 'ladrillo', BR);
      baranda('frente', a - 0.2, b + 0.2, y + 0.4, -0.32, { alto: 0.6, color: MA, cada: 0.3 });
      for (const x of [a - 0.2, b + 0.08])
        caja(x, x + 0.12, y, y + 1, -0.25, 0.65, 'ladrillo', BR);
    }
    for (const [a, b] of [[6.3, 8.5], [9.9, 12.1]]) {
      ventana('frente', a, b, y + 0.8, y + 2.25, Z0, { vidrio: VI, marco: MA, nx: 2 });
      caja(a - 0.1, b + 0.1, y + 0.68, y + 0.8, 0.48, 0.65, 'concreto', CO);
    }
  }

  // ground floor: entrance, canopy and windows
  for (const [a, b] of [[0.9, 5.1], [13.3, 17.5]])
    ventana('frente', a, b, 0.85, 2.25, Z0, { vidrio: VI, marco: MA, nx: 4 });
  ventana('frente', 6.3, 8.5, 0.85, 2.25, Z0, { vidrio: VI, marco: MA, nx: 2 });
  ventana('frente', 9.8, 12.2, 0.05, 2.3, 0.5, { vidrio: 0x38434a, marco: OS, nx: 3, grosor: 0.1 });
  caja(9.5, 12.5, 2.35, 2.55, -0.5, 0.65, 'concreto', CO);
  caja(9.6, 12.4, 0, 0.08, 0.1, 0.6, 'concreto', 0x9a9389);

  // sides and back
  for (let f = 0; f < N; f++) {
    const y = f * H;
    for (const [a, b] of [[1.5, 3.3], [4.7, 5.7], [7.1, 8.9]])
      ventana('der', a, b, y + 0.85, y + 2.25, X1, { vidrio: VI, marco: MA, nx: b - a > 1.2 ? 2 : 1 });
    ventana('der', 11, 12.6, y + 0.85, y + 2.25, XM, { vidrio: VI, marco: MA, nx: 2 });
    for (const [a, b] of [[2, 3.6], [6.6, 7.6], [10.6, 12.2]])
      ventana('izq', a, b, y + 0.85, y + 2.25, X0, op);
    rejilla(0.8, 16.8, y + 0.85, y + 2.25, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y1, Z1, { vidrio: VI, marco: MA, nx: 2 });
    });
  }
  ventana('fondo', 3.4, 6.6, 14.1, 15.4, Z1, { vidrio: VI, marco: MA, nx: 3 });
}
