export const medidas = { ancho: 14.8, fondo: 21.8, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x555b66, OSC = 0x3b3f48, LINEA = 0x454a54, AZUL = 0x2f62ad;
  const BLANCO = 0xd5d8da, VID = 0x4a5a6c, NEGRO = 0x24262b, TECHO = 0x7d8084;
  const R = 14.6, S = 2.95, T = 6.2;

  // ---------- Ground floor, recessed under the upper storey ----------
  caja(4.3, 13.8, 0, S, 0.65, 16.0, 'liso', OSC);
  caja(0.1, 4.3, 0, S, 1.1, 21.5, 'liso', OSC);
  caja(4.3, 11.4, 0, S, 16.0, 21.5, 'liso', OSC);

  // ---------- Upper storey ----------
  caja(4.3, R, S, T, 0.05, 16.0, 'liso', GRIS);
  caja(0.1, 4.3, S, T, 1.1, 21.5, 'liso', GRIS);
  caja(4.3, 11.4, S, T, 16.0, 21.5, 'liso', GRIS);

  // Dark band at the edge of the overhang
  caja(4.3, R + 0.04, S - 0.12, S + 0.12, 0.01, 0.2, 'liso', NEGRO);
  caja(R - 0.15, R + 0.04, S - 0.12, S + 0.12, 0.2, 16.0, 'liso', NEGRO);

  // Posts under the overhang
  for (const z of [0.15, 4.1, 8.1, 12.1, 15.75]) {
    caja(R - 0.25, R - 0.07, 0, S, z, z + 0.18, 'metal', NEGRO);
  }
  caja(4.4, 4.58, 0, S, 0.15, 0.33, 'metal', NEGRO);
  caja(9.4, 9.58, 0, S, 0.15, 0.33, 'metal', NEGRO);

  // Horizontal cladding joints
  for (let y = S + 0.45; y < T - 0.2; y += 0.4) {
    pano('frente', 4.3, R, y, y + 0.03, 0.042, 'liso', LINEA);
    pano('frente', 0.1, 4.3, y, y + 0.03, 1.092, 'liso', LINEA);
    pano('der', 0.05, 16.0, y, y + 0.03, R + 0.008, 'liso', LINEA);
    pano('der', 16.0, 21.5, y, y + 0.03, 11.408, 'liso', LINEA);
    pano('izq', 1.1, 21.5, y, y + 0.03, 0.092, 'liso', LINEA);
    pano('fondo', 0.1, 11.4, y, y + 0.03, 21.508, 'liso', LINEA);
  }

  const azul = (cara, a0, a1, y0, y1, p, nx = 1) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: AZUL, grosor: 0.15, saliente: 0.08, nx, ny: 1 });

  // ---------- Main facade ----------
  azul('frente', 1.3, 3.0, 3.85, 5.55, 1.1, 2);
  azul('frente', 5.9, 7.8, 3.85, 5.55, 0.05, 2);
  azul('frente', 10.5, 12.7, 3.85, 5.55, 0.05, 2);

  ventana('frente', 1.1, 3.3, 0.8, 2.4, 1.1, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('frente', 4.9, 7.5, 0.7, 2.45, 0.65, { vidrio: VID, marco: NEGRO, nx: 3 });
  ventana('frente', 8.2, 9.9, 0.05, 2.5, 0.65, { vidrio: VID, marco: AZUL, grosor: 0.1, nx: 2 });
  ventana('frente', 10.6, 13.2, 0.7, 2.45, 0.65, { vidrio: VID, marco: NEGRO, nx: 3 });

  // ---------- Right side, the long facade ----------
  azul('der', 1.4, 2.85, 3.75, 5.65, R);
  caja(R, R + 0.05, 4.0, 5.65, 2.95, 8.5, 'metal', 0x244b91);
  aviso('der', 3.0, 8.45, 4.05, 5.6, R + 0.06, 'Disponible En Arriendo', { fondo: 0x2b5cad, tinta: 0xffffff });
  azul('der', 13.9, 15.1, 3.75, 5.6, R);
  azul('der', 18.4, 19.6, 3.75, 5.6, 11.4);

  ventana('der', 1.5, 3.7, 0.8, 2.4, 13.8, { vidrio: VID, marco: NEGRO, nx: 2 });
  ventana('der', 4.8, 7.4, 0.8, 2.4, 13.8, { vidrio: VID, marco: NEGRO, nx: 3 });
  caja(13.8, 13.86, 0, 2.45, 8.7, 9.7, 'liso', NEGRO);
  caja(13.8, 13.87, 0, 2.5, 11.0, 12.1, 'liso', 0xb9bcc0);
  ventana('der', 13.0, 15.1, 0.8, 2.4, 13.8, { vidrio: VID, marco: NEGRO, nx: 2 });
  caja(11.4, 11.46, 0, 2.3, 17.0, 18.0, 'liso', NEGRO);
  ventana('der', 18.6, 20.4, 0.9, 2.3, 11.4, { vidrio: VID, marco: NEGRO, nx: 2 });

  // ---------- Left side and back (inferred) ----------
  for (const z of [4.5, 10.5, 16.5]) {
    azul('izq', z, z + 1.3, 3.85, 5.5, 0.1);
  }
  for (const x of [1.6, 5.2, 8.8]) {
    azul('fondo', x, x + 1.3, 3.85, 5.5, 21.5);
  }
  ventana('fondo', 1.6, 3.4, 0.9, 2.3, 21.5, { vidrio: VID, marco: NEGRO, nx: 2 });
  caja(5.6, 6.6, 0, 2.2, 21.5, 21.56, 'liso', NEGRO);
  ventana('fondo', 8.2, 10.0, 0.9, 2.3, 21.5, { vidrio: VID, marco: NEGRO, nx: 2 });
  azul('fondo', 12.4, 13.6, 3.85, 5.5, 16.0);

  // ---------- Roof, parapets and light coping ----------
  techo(4.3, R, 0.05, 16.0, T + 0.01, 'concreto', TECHO);
  techo(0.1, 4.3, 1.1, 21.5, T + 0.01, 'concreto', TECHO);
  techo(4.3, 11.4, 16.0, 21.5, T + 0.01, 'concreto', TECHO);

  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, T, T + 0.28, z0, z1, 'liso', GRIS);
    caja(x0, x1, T + 0.28, T + 0.38, z0, z1, 'metal', BLANCO);
  };
  muro(4.3, R, 0.05, 0.23);
  muro(0.1, 4.3, 1.1, 1.28);
  muro(4.3, 4.48, 0.23, 1.28);
  muro(R - 0.18, R, 0.23, 16.0);
  muro(11.4, R - 0.18, 15.82, 16.0);
  muro(11.22, 11.4, 15.82, 21.5);
  muro(0.1, 11.22, 21.32, 21.5);
  muro(0.1, 0.28, 1.28, 21.32);

  // ---------- Set-back rooftop room ----------
  const x0 = 4.6, x1 = 11.6, z0 = 4.4, z1 = 12.6, H = 8.6;
  caja(x0, x1, T, H, z0, z1, 'liso', 0x5d6470);
  caja(x0 - 0.5, x1 + 0.6, H, H + 0.2, z0 - 0.6, z1 + 0.6, 'liso', OSC);
  techo(x0 - 0.5, x1 + 0.6, z0 - 0.6, z1 + 0.6, H + 0.21, 'metal', 0x8b9096);
  rejilla(z0 + 0.2, z0 + 3.4, 7.1, 8.4, 2, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, x1, { vidrio: 0x6b7c8c, marco: OSC, nx: 2 });
  }, { margenX: 0.08, margenY: 0 });
  aviso('der', 8.0, 8.75, 6.75, 8.5, x1 + 0.03, 'SE ARRIENDA', { fondo: 0xe8d32a, tinta: 0x222222 });
  ventana('der', 9.3, 12.1, 7.1, 8.4, x1, { vidrio: 0x6b7c8c, marco: OSC, nx: 3 });
  rejilla(x0 + 0.3, x1 - 0.3, 7.1, 8.4, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, z0, { vidrio: 0x6b7c8c, marco: OSC, nx: 2 });
  }, { margenX: 0.12, margenY: 0 });
  ventana('fondo', 6.2, 8.4, 7.1, 8.3, z1, { vidrio: 0x6b7c8c, marco: OSC, nx: 2 });
  ventana('izq', 6.5, 8.6, 7.1, 8.3, x0, { vidrio: 0x6b7c8c, marco: OSC, nx: 2 });

  // Water tank, chimneys and equipment near the front
  caja(8.2, 9.3, T, T + 0.5, 1.7, 2.8, 'concreto', 0x77797c);
  caja(8.3, 9.2, T + 0.5, T + 1.5, 1.8, 2.7, 'liso', 0x202226);
  caja(8.5, 9.0, T + 1.5, T + 1.62, 2.0, 2.5, 'liso', 0x202226);
  caja(11.0, 11.8, T, T + 1.0, 2.0, 2.8, 'concreto', 0x6a6d72);
  caja(10.92, 11.88, T + 1.0, T + 1.1, 1.92, 2.88, 'metal', 0x9a9da0);
  caja(6.4, 6.65, T, T + 1.5, 2.4, 2.65, 'metal', 0x888b8f);

  // Slender mast on the rooftop room
  caja(8.0, 8.05, H + 0.2, 9.18, 8.0, 8.05, 'metal', 0x777a7d);
  caja(7.7, 8.35, 9.1, 9.14, 8.0, 8.05, 'metal', 0x777a7d);
}
