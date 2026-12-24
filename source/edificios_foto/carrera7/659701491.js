export const medidas = { ancho: 18.7, fondo: 30.4, alto: 40.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad7860, BR2 = 0xa56a50, BAND = 0xb98468, CON = 0xa59d8e;
  const GL = 0x4b5661, MK = 0x2b2c2e, ROOF = 0x8b8780;
  const G = 3.6, S = 2.9, N = 12;
  const b = i => G + i * S;
  const RA = b(12), RB = b(11), RE = b(9), RF = b(10);
  const op = (nx, ny) => ({ vidrio: GL, marco: MK, grosor: 0.07, saliente: 0.05, nx: nx, ny: ny || 1 });

  // ---------- main volumes ----------
  caja(1.5, 9.7, 0, RA, 0, 10, 'ladrillo', BR);          // tall left bay
  caja(9.7, 10.5, 0, RA + 0.1, 0.4, 10, 'ladrillo', BR2); // recessed pier
  caja(10.5, 16.5, 0, RB, 0, 10, 'ladrillo', BR);        // right bay, one storey lower
  caja(0.3, 10.5, 0, RA, 10, 22, 'ladrillo', BR2);       // rear left wing
  caja(10.5, 16.5, 0, RB, 10, 22, 'ladrillo', BR2);      // rear right
  caja(16.5, 18.4, 0, RE, 4, 22, 'ladrillo', BR2);       // stepped right wing
  caja(5, 12, 0, RF, 22, 30.2, 'ladrillo', BR2);         // back volume

  // ---------- roofs and parapets ----------
  function cubierta(x0, x1, z0, z1, y, h) {
    const t = 0.2;
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.03, 'concreto', ROOF);
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', BAND);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', BR2);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', BR2);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', BR2);
  }
  cubierta(1.5, 9.7, 0, 10, RA, 0.5);
  cubierta(0.3, 10.5, 10, 22, RA, 0.5);
  cubierta(10.5, 16.5, 0, 22, RB, 0.55);
  cubierta(16.5, 18.4, 4, 22, RE, 0.55);
  cubierta(5, 12, 22, 30.2, RF, 0.5);

  // lift and stair core on the roof
  caja(4.5, 9.3, RA, 40.7, 12, 17, 'ladrillo', BR2);
  caja(4.4, 9.4, 40.7, 40.9, 11.9, 17.1, 'concreto', CON);
  pano('der', 13, 14, RA + 0.05, RA + 2.05, 9.32, 'metal', 0x55585a);
  caja(12.5, 14.5, RB, RB + 1.2, 13, 15, 'metal', 0x9a9c9c);

  // tall brick shaft hanging on the left side wall
  caja(0.7, 1.5, b(7), 39.5, 6.6, 9.2, 'ladrillo', BR2);
  caja(0.65, 1.7, 39.5, 39.65, 6.55, 9.25, 'concreto', CON);

  // ---------- left bay: ribbon windows wrapping the corner ----------
  for (let i = 0; i <= N; i++) {
    const y0 = b(i) - 0.15, y1 = i === N ? b(i) + 0.5 : b(i) + 0.95;
    caja(1.25, 9.7, y0, y1, -0.25, 0, 'ladrillo', BAND);
    caja(1.25, 1.5, y0, y1, 0, 1.7, 'ladrillo', BAND);
    if (i < N) {
      ventana('frente', 1.55, 9.5, b(i) + 0.95, b(i) + 2.75, 0, op(4));
      ventana('izq', 0.05, 1.6, b(i) + 0.95, b(i) + 2.75, 1.5, op(1));
    }
  }

  // ---------- right bay ----------
  for (let i = 0; i < 9; i++) {
    ventana('frente', 12.7, 16.25, b(i) + 0.95, b(i) + 2.7, 0, op(2));
    caja(12.6, 16.5, b(i) + 0.83, b(i) + 0.95, -0.1, 0, 'ladrillo', BAND);
  }
  // double-height window at the top
  ventana('frente', 12.7, 16.25, b(9) + 0.95, b(11) - 0.25, 0, op(3, 2));
  caja(12.6, 16.5, b(9) + 0.83, b(9) + 0.95, -0.1, 0, 'ladrillo', BAND);

  // ---------- stepped right wing: corner glazing ----------
  for (let i = 0; i <= 9; i++) {
    const y0 = b(i) - 0.15, y1 = i === 9 ? b(i) + 0.55 : b(i) + 0.95;
    caja(16.5, 18.65, y0, y1, 3.8, 4, 'ladrillo', BAND);
    caja(18.4, 18.65, y0, y1, 4, 11, 'ladrillo', BAND);
    if (i < 9) {
      ventana('frente', 16.6, 18.35, b(i) + 0.95, b(i) + 2.75, 4, op(1));
      ventana('der', 4.1, 10.9, b(i) + 0.95, b(i) + 2.75, 18.4, op(4));
      ventana('der', 13.5, 14.7, b(i) + 1.05, b(i) + 2.35, 18.4, op(1));
      ventana('der', 17, 20, b(i) + 1.05, b(i) + 2.55, 18.4, op(2));
    }
  }
  // upper floors above the step
  for (let i = 9; i < 11; i++) {
    ventana('der', 5, 10, b(i) + 1.05, b(i) + 2.6, 16.5, op(3));
    ventana('der', 15, 19, b(i) + 1.05, b(i) + 2.6, 16.5, op(2));
  }

  // ---------- left side, rear wing ----------
  for (let i = 0; i <= N; i++) {
    const y0 = b(i) - 0.15, y1 = i === N ? b(i) + 0.5 : b(i) + 0.95;
    caja(0.02, 0.3, y0, y1, 10.3, 16.3, 'ladrillo', BAND);
    if (i < N) {
      ventana('izq', 10.4, 16.2, b(i) + 0.95, b(i) + 2.75, 0.3, op(4));
      ventana('izq', 17.6, 18.6, b(i) + 1.15, b(i) + 2.35, 0.3, op(1));
      ventana('izq', 20.1, 21.1, b(i) + 1.15, b(i) + 2.35, 0.3, op(1));
    }
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y0 = b(i) + 1.0, y1 = b(i) + 2.6;
    ventana('fondo', 1.2, 4.2, y0, y1, 22, op(2));
    if (i < 11) ventana('fondo', 12.7, 15.9, y0, y1, 22, op(2));
    if (i < 10) {
      ventana('fondo', 5.7, 8.1, y0, y1, 30.2, op(2));
      ventana('fondo', 8.9, 11.3, y0, y1, 30.2, op(2));
      ventana('izq', 24.5, 27.5, y0, y1, 5, op(2));
      ventana('der', 24.5, 27.5, y0, y1, 12, op(2));
    } else {
      ventana('fondo', 6, 9.5, y0, y1, 22, op(2));
    }
  }

  // ---------- ground floor ----------
  caja(1.45, 9.7, 0, 0.35, -0.08, 0, 'concreto', CON);
  caja(12.6, 16.55, 0, 0.35, -0.08, 0, 'concreto', CON);
  ventana('frente', 1.9, 5.3, 0.5, 3.0, 0, op(3));
  ventana('frente', 5.9, 9.3, 0.5, 3.0, 0, op(3));
  ventana('frente', 13, 16, 0.5, 2.9, 0, op(3));
  // entrance and canopy
  ventana('frente', 10.6, 12.4, 0.02, 2.6, 0, op(2));
  caja(9.8, 12.6, 2.85, 3.1, -1.3, 0, 'concreto', 0xc2ab84);
  caja(9.9, 10.1, 0, 2.85, -1.2, -1.0, 'metal', MK);
  caja(12.3, 12.5, 0, 2.85, -1.2, -1.0, 'metal', MK);
  // side and rear openings
  ventana('izq', 11, 15.6, 0.9, 2.9, 0.3, op(4));
  ventana('der', 5, 10, 0.9, 2.9, 18.4, op(4));
  pano('der', 14, 19, 0.02, 2.7, 18.42, 'metal', 0x4a4c4e);
  pano('fondo', 7.5, 9.5, 0.02, 2.5, 30.22, 'metal', 0x4a4c4e);
}
