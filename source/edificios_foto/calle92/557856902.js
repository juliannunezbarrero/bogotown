export const medidas = { ancho: 12.9, fondo: 24, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0x9a6f55, B2 = 0x8c634b, B3 = 0xa67b5f;
  const V = 0x3a454b, M = 0x25282a, CL = 0xc9ced0, G = 0x3d7a5c, R = 0x77736c;
  const pisos = [2.9, 5.7, 8.5, 11.3];
  const w = { vidrio: V, marco: M };

  // ---- main volumes
  caja(1.3, 8.85, 0, 14, 0.9, 13, 'ladrillo', B);
  caja(8.85, 12.1, 0, 14, 2.6, 23.4, 'ladrillo', B);
  caja(0.75, 8.85, 0, 14, 13, 23.4, 'ladrillo', B);
  techo(1.3, 8.85, 0.9, 13, 14.02, 'concreto', R);
  techo(0.75, 8.85, 13, 23.4, 14.02, 'concreto', R);
  techo(8.85, 12.1, 2.6, 23.4, 14.02, 'concreto', R);

  // ---- main facade: brick piers
  caja(1.3, 2.0, 0, 13.7, 0.1, 0.9, 'ladrillo', B);
  caja(8.3, 8.85, 0, 13.7, 0.45, 0.9, 'ladrillo', B);

  // continuous balcony bands and strip windows
  pisos.forEach((f, i) => {
    const y0 = f - 0.45, y1 = f + 0.7;
    caja(1.3, 8.85, y0, y1, 0.05, 0.9, 'ladrillo', B3);
    caja(8.85, 12.85, y0, y1, 1.65, 2.6, 'ladrillo', B3);
    caja(12.1, 12.85, y0, y1, 2.6, 3.4, 'ladrillo', B3);
    baranda('frente', 2.05, 8.8, y1, 0.14, { alto: 0.35, color: M, cada: 0.9 });
    baranda('frente', 8.95, 12.75, y1, 1.75, { alto: 0.35, color: M, cada: 0.9 });
    const a = [CL, V, V, 0xaab4b8][i];
    const b = [CL, 0x50565a, 0x8b979c, 0x8b979c][i];
    ventana('frente', 2.05, 5.2, y1, f + 2.32, 0.9, { vidrio: a, marco: M, nx: 3 });
    ventana('frente', 5.25, 8.25, y1, f + 2.32, 0.9, { vidrio: b, marco: M, nx: 3 });
    ventana('frente', 9.0, 11.95, y1, f + 2.32, 2.6, { vidrio: V, marco: M, nx: 3 });
  });

  // top parapet of the main facade, stepped in plan
  caja(1.3, 5.2, 13.65, 15, 0.05, 0.9, 'ladrillo', B);
  caja(5.2, 8.85, 13.65, 15, 0.3, 0.9, 'ladrillo', B3);
  caja(8.85, 12.85, 13.65, 15, 1.65, 2.6, 'ladrillo', B);
  baranda('frente', 1.4, 8.8, 15, 0.55, { alto: 0.35, color: M, cada: 0.8 });
  baranda('frente', 8.9, 12.8, 15, 2.1, { alto: 0.35, color: M, cada: 0.8 });

  // ---- ground floor: garage, lobby, planter
  pano('frente', 2.1, 4.7, 0, 2.4, 0.87, 'metal', 0x1d1f21);
  for (let k = 1; k < 6; k++) caja(2.1, 4.7, k * 0.4 - 0.02, k * 0.4 + 0.02, 0.83, 0.9, 'metal', 0x33373a);
  ventana('frente', 5.0, 6.1, 0.05, 2.3, 0.9, { vidrio: V, marco: M, nx: 2 });
  ventana('frente', 6.3, 8.2, 0.7, 2.3, 0.9, { vidrio: V, marco: M, nx: 2 });
  caja(6.25, 8.3, 0, 0.6, 0.3, 0.9, 'ladrillo', B2);
  ventana('frente', 9.1, 11.9, 0.7, 2.3, 2.6, { vidrio: V, marco: M, nx: 3 });
  caja(8.95, 12.1, 0, 0.6, 1.9, 2.6, 'ladrillo', B2);

  // ---- right side: large bay near the front
  caja(12.1, 12.45, 2.45, 13.65, 3.8, 8.8, 'ladrillo', B);
  pisos.forEach((f, i) => {
    caja(12.1, 12.85, f - 0.45, f + 0.65, 3.4, 9.0, 'ladrillo', B3);
    ventana('der', 4.0, 8.6, f + 0.65, f + 2.32, 12.45, { vidrio: i === 0 ? 0xaab4b8 : V, marco: M, nx: 3 });
  });
  caja(12.1, 12.85, 13.65, 15, 2.6, 9.0, 'ladrillo', B);
  ventana('der', 4.2, 8.4, 0.8, 2.3, 12.1, { vidrio: V, marco: M, nx: 3 });

  // two columns of brick balconies with narrow slot windows
  [0.1, 2.9, 5.7, 8.5, 11.3].forEach((f, i) => {
    [[10.0, 12.6], [17.2, 20.0]].forEach(c => {
      if (i > 0) caja(12.1, 12.85, f - 0.35, f + 0.7, c[0] - 0.15, c[1] + 0.15, 'ladrillo', B3);
      ventana('der', c[0], c[1], f + 0.7, f + 2.25, 12.1, { vidrio: i === 0 ? CL : V, marco: M, nx: 2 });
    });
    ventana('der', 13.1, 13.65, f + 0.55, f + 2.2, 12.1, w);
    ventana('der', 15.9, 16.45, f + 0.55, f + 2.2, 12.1, w);
    ventana('der', 21.6, 22.6, f + 0.9, f + 2.2, 12.1, w);
  });

  // ---- left side: slots by the corner, strip windows, small rear windows
  pisos.forEach(f => {
    ventana('izq', 1.7, 2.35, f + 0.4, f + 2.25, 1.3, w);
    ventana('izq', 3.4, 3.95, f + 0.4, f + 2.25, 1.3, w);
    ventana('izq', 5.4, 10.9, f + 0.95, f + 2.2, 1.3, { vidrio: V, marco: M, nx: 6 });
    ventana('izq', 14.6, 17.2, f + 0.95, f + 2.2, 0.75, { vidrio: V, marco: M, nx: 3 });
    ventana('izq', 19.6, 21.4, f + 0.95, f + 2.2, 0.75, { vidrio: V, marco: M, nx: 2 });
  });
  ventana('izq', 5.4, 8.4, 1.2, 2.2, 1.3, { vidrio: V, marco: M, nx: 3 });

  // ---- back
  rejilla(1.2, 11.7, 0, 14, 3, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + 1.0, y0 + 2.35, 23.4, { vidrio: V, marco: M, nx: 2 });
  }, { margenX: 0, margenY: 0 });

  // ---- roof: side and rear parapets
  caja(1.3, 1.52, 14, 15, 0.9, 13, 'ladrillo', B);
  caja(0.75, 0.97, 14, 14.7, 13, 23.4, 'ladrillo', B);
  caja(0.97, 1.52, 14, 14.7, 13, 13.22, 'ladrillo', B);
  caja(0.97, 12.1, 14, 14.5, 23.18, 23.4, 'ladrillo', B);
  caja(11.88, 12.1, 14, 14.5, 16.5, 23.18, 'ladrillo', B);

  // taller brick volume flush with the right side
  caja(8.4, 12.1, 14, 16.2, 9, 16.5, 'ladrillo', B);
  techo(8.4, 12.1, 9, 16.5, 16.22, 'concreto', R);
  baranda('der', 9.1, 16.4, 16.2, 12.0, { alto: 0.35, color: M, cada: 0.9 });

  // setback penthouse with green roof edge
  caja(2.6, 8.4, 14, 15.6, 5, 15.5, 'ladrillo', B2);
  ventana('frente', 3.0, 8.0, 14.4, 15.4, 5, { vidrio: V, marco: M, nx: 5 });
  ventana('izq', 6, 14.5, 14.5, 15.4, 2.6, { vidrio: V, marco: M, nx: 7 });
  caja(2.2, 8.4, 15.6, 15.8, 4.5, 15.8, 'metal', G);
  inclinado(2.2, 8.4, 15.8, 4.5, 16.2, 10, 'metal', G);
  inclinado(2.2, 8.4, 16.2, 10, 15.8, 15.8, 'metal', G);

  // chimney
  caja(6.9, 8.4, 14, 17.6, 1.7, 3.0, 'ladrillo', B3);
  caja(6.85, 8.45, 17.6, 17.75, 1.65, 3.05, 'concreto', 0x8a7466);

  // TV antenna
  caja(4.98, 5.03, 15.75, 17.75, 5.0, 5.05, 'metal', 0x6a6e70);
  caja(4.4, 5.6, 17.5, 17.54, 5.0, 5.05, 'metal', 0x6a6e70);
  caja(4.6, 5.4, 17.15, 17.19, 5.0, 5.05, 'metal', 0x6a6e70);
}
