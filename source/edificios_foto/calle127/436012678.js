export const medidas = { ancho: 26.0, fondo: 13.3, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CR = 0xc9bfa3, CR2 = 0xbfb597, LAD = 0x64504c, LAD2 = 0x584541;
  const VID = 0x4d555a, VOS = 0x2c3134, MAR = 0x37302b, GRIS = 0x8b877e, COP = 0x8f8670, ROJO = 0x8a5a48;
  const zV = 0.25;   // window plane of the upper floors
  const zPB = 1.0;   // recessed ground floor plane
  const pisos = [[5.9, 7.3], [8.5, 9.9], [11.1, 12.4]];

  // ---------- main volumes ----------
  caja(0.1, 22.9, 0, 4.85, zPB, 13.2, 'concreto', CR);
  caja(0.1, 3.7, 4.85, 8.3, zV, 13.2, 'concreto', CR);
  caja(3.7, 22.9, 4.85, 13.0, zV, 13.2, 'concreto', CR);
  // lower right wing, split by the light well
  caja(22.9, 25.8, 0, 8.3, 1.15, 4.3, 'concreto', CR);
  caja(22.9, 25.8, 0, 8.3, 7.05, 13.2, 'concreto', CR);
  // small volume behind, on the left terrace
  caja(1.8, 3.7, 8.3, 10.2, 6, 10, 'concreto', CR2);

  // ---------- brick piers ----------
  caja(6.35, 8.35, 1.9, 13.6, -0.12, 1.0, 'ladrillo', LAD);
  caja(19.0, 22.95, 4.85, 13.6, -0.12, 1.05, 'ladrillo', LAD);

  // ---------- front spandrel bands ----------
  // left part
  caja(0.1, 6.35, 4.85, 5.9, 0, zV, 'concreto', CR);
  caja(0.1, 2.1, 5.9, 7.3, 0, zV, 'concreto', CR);
  caja(0.1, 6.35, 7.3, 8.5, 0, zV, 'concreto', CR);
  caja(3.7, 6.35, 9.9, 11.1, 0, zV, 'concreto', CR);
  caja(3.7, 6.35, 12.4, 13.5, 0, zV, 'concreto', CR);
  // central part
  caja(8.35, 19.0, 4.85, 5.9, 0, zV, 'concreto', CR);
  caja(8.35, 19.0, 7.3, 8.5, 0, zV, 'concreto', CR);
  caja(8.35, 19.0, 9.9, 11.1, 0, zV, 'concreto', CR);
  caja(8.35, 19.0, 12.4, 13.5, 0, zV, 'concreto', CR);

  // ---------- upper windows, irregular rhythm ----------
  const fila = (a, b, y0, y1, cortes, tonos) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana('frente', a + (b - a) * cortes[i], a + (b - a) * cortes[i + 1], y0, y1, zV,
        { vidrio: tonos[i % tonos.length], marco: MAR, grosor: 0.05, saliente: 0.05 });
    }
  };
  const T1 = [0x747673, 0x6a6e6d, VID, 0x74736d, 0x4a5358, 0x666a69];
  const T2 = [0x7a7a74, 0x737570, 0x454d52, 0x777770, 0x50585c, 0x6e716e];
  const T3 = [0x6d6d68, 0x666b6c, 0x75695f, 0x766b62, 0x5a6060, 0x4a4f50];
  fila(8.37, 18.98, pisos[0][0], pisos[0][1], [0, 0.08, 0.23, 0.33, 0.53, 0.62, 0.705, 0.80, 0.91, 1], T3);
  fila(8.37, 18.98, pisos[1][0], pisos[1][1], [0, 0.08, 0.23, 0.33, 0.53, 0.62, 0.705, 0.80, 0.91, 1], T2);
  fila(8.37, 18.98, pisos[2][0], pisos[2][1], [0, 0.08, 0.23, 0.33, 0.53, 0.62, 0.705, 0.91, 1], T1);
  fila(2.1, 6.33, pisos[0][0], pisos[0][1], [0, 0.18, 0.37, 0.78, 1], [0x74756f, 0x6d706d]);
  fila(3.85, 6.33, pisos[1][0], pisos[1][1], [0, 0.32, 0.66, 1], [0x74756f, 0x6d706d]);
  fila(3.85, 6.33, pisos[2][0], pisos[2][1], [0, 0.65, 1], [0x485157, 0x535b5f]);
  // dark sills
  for (const [y0] of pisos) caja(8.35, 19.0, y0, y0 + 0.04, 0.02, zV, 'metal', MAR);
  caja(2.1, 6.35, 5.9, 5.94, 0.02, zV, 'metal', MAR);
  caja(3.7, 6.35, 8.5, 8.54, 0.02, zV, 'metal', MAR);
  caja(3.7, 6.35, 11.1, 11.14, 0.02, zV, 'metal', MAR);

  // ---------- ground floor ----------
  // projecting bays either side of the first brick pier
  caja(3.7, 6.35, 1.9, 3.15, 0, zPB, 'concreto', CR);
  caja(3.8, 6.35, 3.15, 4.85, 0.15, zPB, 'concreto', CR2);
  ventana('frente', 3.88, 6.32, 3.2, 4.78, 0.15, { vidrio: VID, marco: MAR, nx: 3, grosor: 0.05 });
  ventana('izq', 0.22, 0.94, 3.2, 4.78, 3.8, { vidrio: VID, marco: MAR, grosor: 0.05 });
  caja(8.35, 11.2, 1.9, 3.15, 0, zPB, 'concreto', CR);
  caja(8.35, 11.1, 3.15, 4.85, 0.15, zPB, 'concreto', CR2);
  ventana('frente', 8.4, 11.05, 3.2, 4.78, 0.15, { vidrio: VID, marco: MAR, nx: 4, grosor: 0.05 });
  ventana('der', 0.22, 0.94, 3.2, 4.78, 11.1, { vidrio: VID, marco: MAR, grosor: 0.05 });
  // recessed windows
  ventana('frente', 0.4, 3.55, 3.1, 4.75, zPB, { vidrio: VOS, marco: MAR, nx: 3, grosor: 0.06 });
  ventana('frente', 11.5, 15.0, 3.1, 4.75, zPB, { vidrio: VOS, marco: MAR, nx: 5, grosor: 0.06 });
  ventana('frente', 19.45, 22.3, 3.0, 4.75, zPB, { vidrio: VOS, marco: MAR, nx: 3, grosor: 0.06 });
  // side fin and columns carrying the overhang
  caja(0.1, 0.35, 0, 4.85, 0.3, zPB, 'concreto', CR);
  caja(15.05, 15.4, 1.9, 4.85, 0.35, zPB, 'concreto', CR);
  caja(19.0, 19.35, 0, 4.85, 0.35, zPB, 'concreto', CR);
  caja(22.4, 22.8, 0, 4.85, 0.35, zPB, 'concreto', CR);

  // garage gate under the building
  pano('frente', 7.5, 10.6, 0, 1.88, zPB - 0.02, 'metal', 0x211d1b);
  for (let i = 0; i <= 15; i++) {
    const x = 7.5 + i * 0.2;
    caja(x, x + 0.05, 0, 1.88, zPB - 0.07, zPB, 'metal', 0x3a302b);
  }

  // entrance: door and dark glazing
  ventana('frente', 15.45, 17.1, 1.95, 4.75, zPB, { vidrio: 0x201f1f, marco: 0x2c2420, nx: 4, grosor: 0.08 });
  ventana('frente', 17.1, 18.95, 1.95, 4.75, zPB, { vidrio: VOS, marco: MAR, nx: 2, ny: 2, grosor: 0.06 });
  caja(16.24, 16.3, 2.7, 3.5, zPB - 0.12, zPB, 'metal', 0xa08c60);

  // entrance landing and steps
  caja(15.05, 19.0, 0, 1.9, 0.6, zPB, 'concreto', GRIS);
  const n = 10;
  for (let i = 0; i < n; i++) {
    const z0 = -1.5 + i * 0.21;
    caja(15.3, 17.2, 0, 0.19 * (i + 1), z0, 0.62, 'concreto', i % 2 ? 0x8d8a82 : 0x96938a);
  }
  // sloping stair walls with brick coping
  for (const x of [15.05, 17.2]) {
    const b = x + 0.25, za = -1.5, zb = 0.6, ya = 0.65, yb = 2.55;
    cuad([x, 0, za], [x, 0, zb], [x, yb, zb], [x, ya, za], 'concreto', CR);
    cuad([b, 0, za], [b, 0, zb], [b, yb, zb], [b, ya, za], 'concreto', CR);
    pano('frente', x, b, 0, ya, za, 'concreto', CR);
    inclinado(x, b, ya, za, yb, zb, 'ladrillo', ROJO);
    caja(x, b, 1.9, yb, zb, zPB, 'concreto', CR);
  }

  // lettering
  aviso('frente', 14.7, 16.9, 5.38, 5.8, -0.02, 'El Pinar', { fondo: CR, tinta: 0x2b2522 });
  aviso('frente', 14.5, 17.1, 5.08, 5.34, -0.02, 'Calle 127 No 71-80', { fondo: CR, tinta: 0x2b2522 });

  // ---------- right wing ----------
  ventana('frente', 23.15, 25.5, 5.9, 7.3, 1.15, { vidrio: 0x5a4f42, marco: MAR, nx: 3 });
  ventana('frente', 23.2, 25.5, 2.2, 4.6, 1.15, { vidrio: 0x23211f, marco: MAR, nx: 4 });
  techo(22.95, 25.8, 1.15, 4.3, 8.32, 'concreto', GRIS);
  techo(22.95, 25.8, 7.05, 13.2, 8.32, 'concreto', GRIS);
  baranda('frente', 22.95, 25.75, 8.3, 1.22, { alto: 0.9, color: MAR, cada: 0.25 });
  baranda('der', 1.22, 4.25, 8.3, 25.72, { alto: 0.9, color: MAR, cada: 0.25 });
  baranda('der', 7.1, 13.1, 8.3, 25.72, { alto: 0.9, color: MAR, cada: 0.25 });
  baranda('fondo', 22.95, 25.75, 8.3, 13.12, { alto: 0.9, color: MAR, cada: 0.25 });
  for (const [y0, y1] of [[3.1, 4.6], [5.9, 7.3]])
    ventana('der', 8.6, 11.4, y0, y1, 25.8, { vidrio: VID, marco: MAR, nx: 3 });
  // light well and upper right side
  for (const [y0, y1] of pisos) {
    ventana('der', 4.9, 6.5, y0, y1, 22.9, { vidrio: VID, marco: MAR, nx: 2 });
    if (y0 > 8.4) ventana('der', 8.8, 11.2, y0, y1, 22.9, { vidrio: VID, marco: MAR, nx: 3 });
  }

  // ---------- left terrace ----------
  techo(0.3, 3.7, 0.25, 13.0, 8.32, 'concreto', GRIS);
  caja(0.1, 0.3, 8.3, 8.5, zV, 13.2, 'concreto', CR);
  caja(0.3, 3.7, 8.3, 8.5, 13.0, 13.2, 'concreto', CR);
  caja(0.1, 3.7, 8.5, 8.55, 0, 0.22, 'metal', COP);
  caja(0.1, 0.3, 8.5, 8.55, 0.22, 13.2, 'metal', COP);
  techo(1.8, 3.7, 6, 10, 10.22, 'concreto', GRIS);
  // small lamps on the blank side wall
  caja(3.5, 3.7, 10.0, 10.12, 1.2, 1.32, 'metal', 0x2a2725);
  caja(3.5, 3.7, 9.1, 9.22, 1.2, 1.32, 'metal', 0x2a2725);

  // ---------- back ----------
  rejilla(4.0, 22.6, 5.6, 13.0, 6, 3, (a0, a1, y0, y1, i, j) => {
    const [v0, v1] = pisos[j];
    ventana('fondo', a0 + 0.35, a1 - 0.35, v0, v1, 13.2, { vidrio: VID, marco: MAR, nx: 3, saliente: 0.05 });
  });
  rejilla(0.5, 22.6, 3.1, 4.6, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, 3.1, 4.6, 13.2, { vidrio: VID, marco: MAR, nx: 2, saliente: 0.05 });
  });
  ventana('fondo', 0.9, 3.0, 5.9, 7.3, 13.2, { vidrio: VID, marco: MAR, nx: 2, saliente: 0.05 });

  // ---------- main roof ----------
  techo(3.9, 22.7, 0.25, 13.0, 13.02, 'concreto', GRIS);
  caja(3.7, 3.9, 13.0, 13.5, zV, 13.2, 'concreto', CR);
  caja(22.7, 22.9, 13.0, 13.5, 1.05, 13.2, 'concreto', CR);
  caja(3.9, 22.7, 13.0, 13.5, 13.0, 13.2, 'concreto', CR);
  caja(3.7, 6.35, 13.5, 13.55, 0, 0.25, 'metal', COP);
  caja(8.35, 19.0, 13.5, 13.55, 0, 0.25, 'metal', COP);
  caja(3.7, 3.9, 13.5, 13.55, 0.25, 13.2, 'metal', COP);
  caja(6.35, 8.35, 13.6, 13.65, -0.12, 1.0, 'metal', LAD2);
  caja(19.0, 22.95, 13.6, 13.65, -0.12, 1.05, 'metal', LAD2);
  baranda('frente', 10.0, 18.95, 13.55, 0.13, { alto: 0.55, color: 0x81796a, cada: 0.2 });

  // set-back penthouse and brick chimney
  caja(8.6, 18.6, 13.0, 15.2, 3.0, 10.5, 'concreto', CR2);
  techo(8.6, 18.6, 3.0, 10.5, 15.22, 'concreto', GRIS);
  caja(8.6, 18.6, 15.2, 15.3, 3.0, 3.2, 'metal', COP);
  ventana('frente', 9.2, 13.6, 13.2, 14.8, 3.0, { vidrio: VID, marco: MAR, nx: 4 });
  ventana('frente', 14.2, 18.1, 13.2, 14.8, 3.0, { vidrio: VID, marco: MAR, nx: 4 });
  ventana('fondo', 10.0, 17.0, 13.6, 14.8, 10.5, { vidrio: VID, marco: MAR, nx: 5 });
  caja(14.3, 15.9, 13.0, 16.5, 4.0, 5.3, 'ladrillo', LAD2);
  caja(14.25, 15.95, 16.5, 16.6, 3.95, 5.35, 'concreto', 0x4d4542);
}
