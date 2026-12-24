export const medidas = { ancho: 16.9, fondo: 33.1, alto: 33.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb98b68, BR2 = 0xac7f5e, SURCO = 0x6b4a38;
  const MARCO = 0xb9bfbd, VF = 0x86a3a5, VL = 0x64777b, NEGRO = 0x17191c;
  const X0 = 2.2, X1 = 16.7, E = 0.35, ZB = 32.95;
  const SOF = 3.2, S0 = 4.9, H = 3.15, HV = 1.5, N = 8, YT = 29.3, YP = 29.8;

  // solid box with its underside closed (visible from the street)
  const bloque = (x0, x1, y0, y1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    if (y0 > 0) cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  };

  // ---------- main tower core ----------
  bloque(X0 + E, X1 - E, SOF, YT, E, ZB, 'ladrillo', BR);
  // soffit of the overhang
  cuad([X0, SOF - 0.02, 0], [X1, SOF - 0.02, 0], [X1, SOF - 0.02, 12.2], [X0, SOF - 0.02, 12.2], 'liso', 0x75685d);

  // brick bands for an opening: calls fn(y0, y1) for every solid stretch
  const bandas = (fn) => {
    fn(SOF, S0);
    for (let k = 0; k < N; k++) {
      const top = S0 + k * H + HV;
      fn(top, k === N - 1 ? YT : S0 + (k + 1) * H);
    }
  };

  // ---------- front: continuous bands and wrap-around glazing ----------
  bandas((y0, y1) => bloque(X0, X1, y0, y1, 0, E, 'ladrillo', BR));
  for (let k = 0; k < N; k++) {
    const y = S0 + k * H;
    ventana('frente', X0 + E, X1 - E, y, y + HV, E, { vidrio: VF, marco: MARCO, nx: 10, ny: 1, grosor: 0.06 });
    caja(X0 + E, X1 - E, y + 0.38, y + 0.43, E - 0.07, E, 'metal', MARCO);
  }

  // ---------- right side ----------
  const xr = X1 - E;
  const pilasD = [[2.9, 3.7], [4.0, 4.8], [12.6, 13.8], [16.2, 17.6], [23.8, 24.8], [25.1, 25.8], [32.0, ZB]];
  for (const [a, b] of pilasD) bloque(xr, X1, SOF, YT, a, b, 'ladrillo', BR);
  for (const [a, b] of [[3.7, 4.0], [24.8, 25.1]]) {
    pano('der', a, b, SOF, YT, xr + 0.02, 'ladrillo', SURCO);
  }
  const vanosD = [[E, 2.9, 2], [4.8, 12.6, 6], [17.6, 23.8, 5], [25.8, 32.0, 5]];
  for (const [a, b, n] of vanosD) {
    bandas((y0, y1) => bloque(xr, X1, y0, y1, a, b, 'ladrillo', BR));
    for (let k = 0; k < N; k++) {
      const y = S0 + k * H;
      ventana('der', a, b, y, y + HV, xr, { vidrio: VL, marco: MARCO, nx: n, ny: 1, grosor: 0.06 });
      caja(xr, xr + 0.07, y + 0.38, y + 0.43, a, b, 'metal', MARCO);
    }
  }
  // vertical glazed staircase slot
  bloque(xr, X1, SOF, 3.9, 13.8, 16.2, 'ladrillo', BR);
  bloque(xr, X1, 28.4, YT, 13.8, 16.2, 'ladrillo', BR);
  ventana('der', 13.8, 16.2, 3.9, 28.4, xr, { vidrio: 0x7c9294, marco: MARCO, nx: 2, ny: 16, grosor: 0.06 });

  // ---------- left side ----------
  const xl = X0 + E;
  for (const [a, b] of [[2.9, 5.2], [6.6, ZB]]) bloque(X0, xl, SOF, YT, a, b, 'ladrillo', BR);
  bandas((y0, y1) => bloque(X0, xl, y0, y1, E, 2.9, 'ladrillo', BR));
  for (let k = 0; k < N; k++) {
    const y = S0 + k * H;
    ventana('izq', E, 2.9, y, y + HV, xl, { vidrio: VF, marco: MARCO, nx: 2, ny: 1, grosor: 0.06 });
    caja(xl - 0.07, xl, y + 0.38, y + 0.43, E, 2.9, 'metal', MARCO);
    ventana('izq', 5.45, 6.4, y, y + 1.4, xl, { vidrio: VL, marco: 0x8b8f8d, nx: 1, ny: 2, grosor: 0.05 });
    ventana('izq', 9.4, 13.4, y + 0.8, y + HV, X0, { vidrio: VL, marco: MARCO, nx: 4, ny: 1, grosor: 0.05 });
    ventana('izq', 19.0, 23.0, y + 0.8, y + HV, X0, { vidrio: VL, marco: MARCO, nx: 4, ny: 1, grosor: 0.05 });
  }

  // ---------- back (inferred) ----------
  for (let k = 0; k < N; k++) {
    const y = S0 + k * H;
    ventana('fondo', 4.2, 8.4, y, y + HV, ZB, { vidrio: VL, marco: MARCO, nx: 4, ny: 1, grosor: 0.06 });
    ventana('fondo', 10.5, 14.7, y, y + HV, ZB, { vidrio: VL, marco: MARCO, nx: 4, ny: 1, grosor: 0.06 });
  }

  // ---------- parapet and roof ----------
  bloque(X0, X1, YT, YP, 0, E, 'ladrillo', BR);
  bloque(X0, xl, YT, YP, E, ZB, 'ladrillo', BR);
  bloque(xr, X1, YT, YP, E, ZB, 'ladrillo', BR);
  caja(xl, xr, YT, YP, ZB - E, ZB, 'ladrillo', BR);
  techo(xl, xr, E, ZB - E, YT + 0.02, 'concreto', 0x8d8a84);
  // stair and lift tower, with its lower step
  bloque(10.5, X1 + 0.04, YT, 32.0, 11.8, 17.6, 'ladrillo', BR);
  techo(10.6, X1 - 0.06, 11.9, 17.5, 32.02, 'concreto', 0x8d8a84);
  caja(9.0, 15.6, YT, 30.7, 8.0, 11.8, 'ladrillo', BR2);
  techo(9.1, 15.5, 8.1, 11.7, 30.72, 'concreto', 0x8d8a84);
  ventana('izq', 13.6, 14.6, YT + 0.1, 31.4, 10.5, { vidrio: 0x55595a, marco: 0x6d7070 });
  caja(4.5, 7.0, YT, 30.4, 21, 24, 'concreto', 0x9c9992);
  caja(12.0, 12.07, 30.7, 33.6, 9.5, 9.57, 'metal', 0x8a8d8f);

  // ---------- low annex on the left ----------
  bloque(0.1, X0, SOF, 4.3, 1.2, ZB, 'ladrillo', BR);
  techo(0.15, X0, 1.25, ZB - 0.05, 4.32, 'concreto', 0x8d8a84);
  baranda('frente', 0.15, X0 - 0.05, 4.3, 1.3, { alto: 1.6, color: 0x77736b, cada: 0.16 });
  baranda('izq', 1.3, 6.0, 4.3, 0.2, { alto: 1.6, color: 0x77736b, cada: 0.2 });

  // ---------- ground floor volumes ----------
  caja(0.1, 8.0, 0, SOF, 2.0, 12.2, 'ladrillo', BR2);
  caja(8.0, 14.7, 0, SOF, 2.0, 12.2, 'liso', NEGRO);
  caja(0.1, X1, 0, SOF, 12.2, ZB, 'ladrillo', BR);
  caja(0.1, 0.8, 0, SOF, 1.25, 2.0, 'ladrillo', BR);
  caja(4.15, 4.9, 0, SOF, 0.8, 2.0, 'ladrillo', BR);

  // slatted garage shutters
  for (const [a, b] of [[0.95, 4.05], [5.0, 7.9]]) {
    pano('frente', a, b, 0, 2.85, 1.97, 'metal', 0x5e594f);
    for (let i = 0; i < 11; i++) {
      const y = 0.08 + i * 0.255;
      caja(a, b, y, y + 0.17, 1.91, 1.97, 'metal', 0x777166);
    }
    caja(a, b, 2.85, 2.97, 1.88, 2.0, 'metal', 0x4b4740);
  }

  // black lobby front: address, glass doors, side glazing
  aviso('frente', 8.7, 10.5, 2.35, 2.62, 1.95, 'AK 45 No. 108-18', { fondo: NEGRO, tinta: 0xe9e9e6 });
  ventana('frente', 8.1, 10.7, 0.45, 2.25, 2.0, { vidrio: 0x24292c, marco: 0x202326, nx: 2, ny: 1, grosor: 0.04 });
  ventana('frente', 10.8, 12.7, 0.45, 3.05, 2.0, { vidrio: 0x394347, marco: 0x4b5052, nx: 2, ny: 1, grosor: 0.05 });
  ventana('frente', 12.75, 14.65, 0.45, 3.05, 2.0, { vidrio: 0x2a3033, marco: 0x24282a, nx: 2, ny: 1, grosor: 0.04 });
  caja(11.52, 11.57, 0.95, 2.1, 1.88, 2.0, 'metal', 0xd2d5d5);
  caja(11.93, 11.98, 0.95, 2.1, 1.88, 2.0, 'metal', 0xd2d5d5);
  ventana('der', 2.1, 12.1, 0.3, 3.05, 14.7, { vidrio: 0x2a3033, marco: 0x2b2f31, nx: 7, ny: 1, grosor: 0.05 });

  // small high windows in the brick base, right side
  ventana('der', 13.4, 17.4, 2.2, 2.75, X1, { vidrio: 0x3f484b, marco: 0x6d6f6d, nx: 4, ny: 1, grosor: 0.05 });
  ventana('der', 19.0, 23.0, 2.2, 2.75, X1, { vidrio: 0x3f484b, marco: 0x6d6f6d, nx: 4, ny: 1, grosor: 0.05 });
  // plain service door at the back
  ventana('fondo', 7.5, 9.0, 0, 2.3, ZB, { vidrio: 0x55595a, marco: 0x6d7070, nx: 2 });

  // entrance platform, dark steps and planters
  caja(8.0, 15.4, 0, 0.45, 0.1, 2.0, 'liso', 0x35373a);
  caja(8.0, 15.8, 0, 0.3, -0.35, 0.1, 'liso', 0x303235);
  caja(8.0, 16.2, 0, 0.15, -0.8, -0.35, 'liso', 0x2b2d30);
  caja(12.6, 15.4, 0.45, 0.85, 0.15, 0.85, 'liso', 0x232528);
  caja(12.65, 15.35, 0.85, 1.2, 0.2, 0.8, 'liso', 0xa3a13f);
  caja(8.0, 10.3, 0.45, 0.8, 0.15, 0.85, 'liso', 0x232528);
  caja(8.05, 10.25, 0.8, 1.15, 0.2, 0.8, 'liso', 0xa3a13f);
}
