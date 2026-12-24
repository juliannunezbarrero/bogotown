export const medidas = { ancho: 27.1, fondo: 21.4, alto: 21 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9785a, BR2 = 0xa96c50, GRIS = 0x55575a, OSC = 0x2e3033, CON = 0x8d8c88;
  const V = 0x3a464c, CORT = 0x9da5a3, MARCO = 0x2b2d30;
  const B = 1.0, H = 3.0, R = 1.6, T = 4.5;
  const F = i => B + H * i;
  const TOP = F(6);

  // Semi-basement, recessed under the building
  caja(0.3, 26.8, 0, 0.98, 0.6, 21.1, 'concreto', 0x4a4845);
  for (let k = 0; k < 9; k++) {
    const a = 0.9 + k * 2.85;
    pano('frente', a, a + 2.3, 0.2, 0.8, 0.57, 'metal', 0x25272a);
    for (let s = 0; s < 3; s++) {
      caja(a, a + 2.3, 0.28 + s * 0.17, 0.33 + s * 0.17, 0.52, 0.6, 'metal', 0x77797a);
    }
  }

  // Main body: five full storeys and a sixth with set-back ends
  caja(0.1, 27.0, 0.98, F(5), R, 21.3, 'ladrillo', BR);
  caja(0.1, 27.0, F(5), TOP, T, 21.3, 'ladrillo', BR);
  caja(8.9, 16.4, F(5), TOP, R, T, 'ladrillo', BR);

  // Projecting brick bays
  caja(3.8, 8.9, B, F(5), 0, R, 'ladrillo', BR);
  caja(3.8, 8.9, F(5), TOP, 0, T, 'ladrillo', BR);
  caja(16.4, 22.8, B, F(5), 0, R, 'ladrillo', BR);
  caja(16.4, 22.8, F(5), TOP, 0, T, 'ladrillo', BR);

  // Windows of the left brick bay
  const izqW = [
    [4.5, 7.0, V], [4.5, 7.5, CORT], [5.3, 7.5, CORT],
    [5.0, 7.5, V], [5.0, 7.8, V], [5.4, 7.4, V]
  ];
  izqW.forEach((w, i) => {
    const y = F(i), alto = i === 5 ? 2.2 : 2.6;
    ventana('frente', w[0], w[1], y + 0.8, y + alto, 0, {vidrio: w[2], marco: MARCO, nx: 2, ny: 1});
    caja(w[0] - 0.05, w[1] + 0.05, y + 0.66, y + 0.74, -0.08, 0, 'concreto', BR2);
  });
  // Windows of the right brick bay
  const derW = [
    [19.6, 22.0, V], [19.4, 22.0, CORT], [19.2, 21.9, V],
    [17.7, 21.7, CORT], [18.2, 21.8, V], [17.4, 20.4, V]
  ];
  derW.forEach((w, i) => {
    const y = F(i), alto = i === 5 ? 2.2 : 2.6;
    ventana('frente', w[0], w[1], y + 0.8, y + alto, 0, {vidrio: w[2], marco: MARCO, nx: i === 3 ? 3 : 2, ny: 1});
    caja(w[0] - 0.05, w[1] + 0.05, y + 0.66, y + 0.74, -0.08, 0, 'concreto', BR2);
  });

  // Recessed balcony bays
  const bays = [[0.1, 3.8, 5], [8.9, 16.4, 6], [22.8, 27.0, 5]];
  bays.forEach((b, n) => {
    const a0 = b[0], a1 = b[1], pisos = b[2];
    for (let i = 0; i <= pisos; i++) {
      caja(a0, a1, F(i) - 0.3, F(i), -0.12, R, 'concreto', GRIS);
    }
    for (let i = 0; i < pisos; i++) {
      const y = F(i);
      pano('frente', a0, a1, y, y + 2.7, R - 0.02, 'liso', OSC);
      if (n === 1) {
        if (i === 0) {
          // White louvred shutters on the first storey
          pano('frente', 9.2, 12.6, y + 0.05, y + 2.5, R - 0.05, 'liso', 0x6d706e);
          for (let s = 0; s < 11; s++) {
            caja(9.2, 12.6, y + 0.12 + s * 0.215, y + 0.24 + s * 0.215, R - 0.11, R - 0.02, 'liso', 0xc9cbc7);
          }
        } else {
          ventana('frente', 9.2, 12.6, y + 0.05, y + 2.5, R - 0.03, {vidrio: i % 2 ? CORT : V, marco: MARCO, nx: 3, ny: 1});
        }
        ventana('frente', 13.3, 16.1, y + 0.05, y + 2.5, R - 0.03, {vidrio: i % 3 === 1 ? V : CORT, marco: MARCO, nx: 3, ny: 1});
      } else {
        ventana('frente', a0 + 0.35, a1 - (n === 2 ? 0.75 : 0.35), y + 0.05, y + 2.5, R - 0.03,
          {vidrio: (i + n) % 3 === 0 ? V : CORT, marco: MARCO, nx: 3, ny: 1});
      }
      if (n === 2 && i >= 3) {
        baranda('frente', a0, 26.5, y, -0.06, {alto: 1.0, color: 0x3a3c3e, vidrio: 0x9fb0b2});
      } else {
        baranda('frente', a0, n === 2 ? 26.5 : a1, y, -0.06, {alto: 1.0, color: 0x2c2e30, cada: 0.16});
      }
    }
  });
  // Divider in the central bay and dark fins at the ends
  caja(12.85, 13.05, B, TOP, 0.1, R, 'concreto', GRIS);
  caja(26.5, 27.0, B, F(5) + 1.0, -0.14, R, 'concreto', 0x5f6164);
  caja(0.1, 0.35, B, F(5), -0.1, R, 'concreto', GRIS);

  // Sixth-storey terraces
  techo(0.1, 3.8, R, T, F(5) + 0.02, 'concreto', CON);
  techo(22.8, 27.0, R, T, F(5) + 0.02, 'concreto', CON);
  ventana('frente', 0.5, 3.4, F(5) + 0.05, F(5) + 2.5, T, {vidrio: V, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 23.2, 26.6, F(5) + 0.05, F(5) + 2.5, T, {vidrio: V, marco: MARCO, nx: 3, ny: 1});
  const vb = {alto: 1.05, color: 0x55585a, vidrio: 0xa9bcc0};
  baranda('frente', 0.1, 3.8, F(5), 0.0, vb);
  baranda('frente', 22.8, 26.5, F(5), 0.0, vb);
  baranda('izq', 0.0, T, F(5), 0.16, vb);
  baranda('der', R, T, F(5), 26.94, vb);

  // Side facades
  for (let i = 0; i < 6; i++) {
    const y = F(i);
    [[6.0, 7.6], [10.2, 12.4], [15.6, 17.8]].forEach((w, k) => {
      const o = {vidrio: (i + k) % 3 === 0 ? CORT : V, marco: MARCO, nx: 2, ny: 1};
      ventana('izq', w[0], w[1], y + 0.9, y + 2.5, 0.1, o);
      ventana('der', w[0], w[1], y + 0.9, y + 2.5, 27.0, o);
    });
  }

  // Rear facade
  for (let i = 0; i < 6; i++) {
    const y = F(i);
    rejilla(0.8, 26.3, y + 0.8, y + 2.6, 6, 1, (a0, a1, y0, y1, c) => {
      ventana('fondo', a0, a1, y0, y1, 21.3, {vidrio: (i + c) % 3 === 0 ? CORT : V, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.75, margenY: 0});
    if (i > 0) caja(0.1, 27.0, y - 0.22, y, 21.3, 21.36, 'concreto', CON);
  }
  // Rear entrance
  pano('fondo', 12.4, 14.7, 0, 0.98, 21.12, 'metal', OSC);

  // Roof and parapets
  const P = TOP + 0.6;
  techo(0.35, 26.75, T + 0.25, 21.05, TOP + 0.03, 'concreto', 0x85827c);
  techo(4.05, 8.65, 0.25, T + 0.25, TOP + 0.03, 'concreto', 0x85827c);
  techo(16.65, 22.55, 0.25, T + 0.25, TOP + 0.03, 'concreto', 0x85827c);
  caja(3.8, 8.9, TOP, P, 0, 0.25, 'ladrillo', BR);
  caja(16.4, 22.8, TOP, P, 0, 0.25, 'ladrillo', BR);
  [3.8, 8.65, 16.4, 22.55].forEach(x => {
    caja(x, x + 0.25, TOP, P, 0.25, T, 'ladrillo', BR);
  });
  caja(0.1, 3.8, TOP, P, T, T + 0.25, 'ladrillo', BR);
  caja(22.8, 27.0, TOP, P, T, T + 0.25, 'ladrillo', BR);
  baranda('frente', 8.9, 16.4, TOP, 0.0, vb);
  caja(0.1, 0.35, TOP, P, T + 0.25, 21.05, 'ladrillo', BR);
  caja(26.75, 27.0, TOP, P, T + 0.25, 21.05, 'ladrillo', BR);
  caja(0.1, 27.0, TOP, P, 21.05, 21.3, 'ladrillo', BR);

  // Brick chimney beside the central bay
  caja(16.4, 17.5, P, 20.9, 0, 1.5, 'ladrillo', BR);
  caja(16.65, 17.5, TOP, P, 0.25, 1.5, 'ladrillo', BR);
  caja(16.36, 17.54, 20.9, 21.0, -0.04, 1.54, 'concreto', BR2);

  // Stair and lift housing, plus roof equipment
  caja(11.0, 16.0, TOP, 20.8, 9.5, 14.5, 'ladrillo', BR2);
  caja(10.9, 16.1, 20.8, 20.95, 9.4, 14.6, 'concreto', CON);
  pano('frente', 12.0, 12.9, TOP + 0.03, 20.7, 9.47, 'metal', GRIS);
  caja(5.0, 6.6, TOP, 19.9, 14.0, 15.4, 'metal', 0x9a9c9b);
  caja(20.5, 22.3, TOP, 19.9, 12.0, 13.4, 'metal', 0x9a9c9b);
}
