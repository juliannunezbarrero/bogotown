export const medidas = { ancho: 11.0, fondo: 15.1, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd5, LATERAL = 0xcfccc4, ZOCALO = 0x8d8a84;
  const TEJA = 0x98604a, TEJA2 = 0x7f4c3b, CUMBRE = 0xa87058;
  const VID = 0x35424b, MARCO = 0xf0efea, REJA = 0xe6e6e2;

  // ---- Volumes ----
  caja(0.1, 7.5, 0, 5.3, 0.1, 13.3, 'liso', BLANCO);
  caja(7.5, 10.95, 0, 4.9, 2.3, 13.3, 'liso', BLANCO);
  caja(0.1, 5.0, 0, 2.8, 13.3, 14.95, 'liso', LATERAL);

  // Plinths
  caja(0.1, 7.5, 0, 0.4, 0.04, 0.1, 'concreto', ZOCALO);
  caja(7.5, 10.95, 0, 0.4, 2.24, 2.3, 'concreto', ZOCALO);

  // Gable ends (four-point polygons with the base midpoint)
  const hastial = (x, z0, z1, zc, yb, y0, yc, y1, color) => {
    cuad([x, yb, z0], [x, y0, z0], [x, yc, zc], [x, yb, zc], 'liso', color);
    cuad([x, yb, zc], [x, yc, zc], [x, y1, z1], [x, yb, z1], 'liso', color);
  };
  hastial(0.1, 0.1, 13.3, 6.7, 5.3, 5.37, 7.1, 5.35, LATERAL);
  hastial(7.48, 0.1, 13.3, 6.7, 5.3, 5.37, 7.1, 5.35, LATERAL);
  hastial(10.95, 2.3, 13.3, 7.7, 4.9, 4.95, 6.4, 4.9, LATERAL);

  // ---- Clay tile roofs ----
  const faldon = (x0, x1, ya, za, yb, zb) => {
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', TEJA2);
    const n = Math.round((x1 - x0) / 0.3), w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.03, b = x0 + (i + 1) * w - 0.03, m = (a + b) / 2;
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', TEJA);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', TEJA);
    }
  };
  faldon(0.1, 7.5, 5.25, -0.35, 7.1, 6.7);
  faldon(0.1, 7.5, 5.35, 13.3, 7.1, 6.7);
  faldon(7.5, 10.95, 4.9, 2.1, 6.4, 7.7);
  faldon(7.5, 10.95, 4.9, 13.3, 6.4, 7.7);
  caja(0.1, 7.5, 7.03, 7.22, 6.57, 6.83, 'liso', CUMBRE);
  caja(7.5, 10.95, 6.33, 6.52, 7.57, 7.83, 'liso', CUMBRE);

  // Eaves and gutters
  caja(0.1, 7.5, 5.1, 5.25, -0.3, 0.1, 'liso', 0xc9c4b9);
  caja(0.1, 7.5, 5.14, 5.27, -0.4, -0.3, 'metal', 0xb9b9b4);
  caja(7.5, 10.95, 4.75, 4.9, 2.12, 2.3, 'liso', 0xc9c4b9);

  // White party-wall coping on the left edge
  const remate = (ya, za, yb, zb) => {
    const x0 = 0.1, x1 = 0.28, h = 0.24;
    cuad([x0, ya, za], [x0, yb, zb], [x0, yb + h, zb], [x0, ya + h, za], 'liso', BLANCO);
    cuad([x1, ya, za], [x1, yb, zb], [x1, yb + h, zb], [x1, ya + h, za], 'liso', BLANCO);
    cuad([x0, ya + h, za], [x1, ya + h, za], [x1, yb + h, zb], [x0, yb + h, zb], 'liso', BLANCO);
    cuad([x0, ya, za], [x1, ya, za], [x1, ya + h, za], [x0, ya + h, za], 'liso', BLANCO);
  };
  remate(5.25, -0.35, 7.1, 6.7);
  remate(5.35, 13.3, 7.1, 6.7);

  // Chimney
  caja(5.9, 6.6, 5.3, 7.55, 8.0, 8.6, 'liso', BLANCO);
  caja(5.82, 6.68, 7.55, 7.7, 7.92, 8.68, 'concreto', 0x9c9890);

  // ---- Main facade ----
  const conAlfeizar = (a0, a1, y0, y1, p, nx) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx, ny: 1 });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, p - 0.12, p, 'concreto', 0xb8b4aa);
  };
  // Upper storey
  conAlfeizar(0.7, 2.4, 3.35, 4.7, 0.1, 3);
  conAlfeizar(3.0, 4.7, 3.35, 4.7, 0.1, 3);
  conAlfeizar(5.3, 7.0, 3.35, 4.7, 0.1, 3);
  conAlfeizar(8.3, 10.2, 3.2, 4.4, 2.3, 3);

  // Floor band
  caja(0.1, 7.5, 2.65, 2.8, 0.02, 0.1, 'liso', 0xc6c2b8);
  caja(7.5, 10.95, 2.65, 2.8, 2.22, 2.3, 'liso', 0xc6c2b8);

  // Ground floor windows with security bars
  conAlfeizar(0.7, 2.7, 0.95, 2.3, 0.1, 3);
  conAlfeizar(5.1, 7.0, 0.95, 2.3, 0.1, 3);
  baranda('frente', 0.7, 2.7, 0.95, 0.0, { alto: 1.3, color: REJA, cada: 0.2 });
  baranda('frente', 5.1, 7.0, 0.95, 0.0, { alto: 1.3, color: REJA, cada: 0.2 });

  // Entrance, step and small canopy
  caja(3.35, 4.45, 0, 2.25, 0.03, 0.1, 'liso', MARCO);
  pano('frente', 3.45, 4.35, 0.12, 2.15, 0.02, 'liso', 0x6b4a38);
  ventana('frente', 3.65, 4.15, 1.3, 2.0, 0.02, { vidrio: VID, marco: 0x5a3d2e, grosor: 0.04, saliente: 0.03 });
  caja(3.2, 4.6, 0, 0.12, -0.35, 0.1, 'concreto', 0x9c9890);
  caja(3.1, 4.7, 2.4, 2.52, -0.55, 0.1, 'concreto', 0xc0bcb2);

  // Metal garage door in the recessed right wing
  caja(7.95, 10.5, 0, 2.4, 2.22, 2.3, 'metal', 0xc9cbc9);
  for (let i = 1; i < 8; i++) {
    caja(8.0, 10.45, i * 0.3 - 0.02, i * 0.3 + 0.02, 2.19, 2.22, 'metal', 0x9da09f);
  }

  // ---- Sides ----
  // Left: blank party wall with a floor joint
  pano('izq', 0.1, 13.3, 2.68, 2.76, 0.09, 'liso', 0xb9b5ab);
  // Right: short exposed return and blank wing wall
  ventana('der', 0.8, 1.6, 3.5, 4.6, 7.5, { vidrio: VID, marco: MARCO, saliente: 0.03 });
  pano('der', 2.3, 13.3, 2.68, 2.76, 10.96, 'liso', 0xb9b5ab);

  // ---- Back ----
  const atras = { vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.05 };
  ventana('fondo', 0.8, 2.2, 3.4, 4.7, 13.3, atras);
  ventana('fondo', 3.0, 4.4, 3.4, 4.7, 13.3, atras);
  ventana('fondo', 5.5, 6.9, 3.4, 4.7, 13.3, atras);
  ventana('fondo', 8.3, 10.1, 3.2, 4.4, 13.3, atras);
  ventana('fondo', 8.3, 10.1, 0.9, 2.2, 13.3, atras);
  ventana('fondo', 5.7, 6.9, 0.05, 2.2, 13.3, atras);
  ventana('fondo', 1.2, 3.6, 0.9, 2.1, 14.95, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04 });

  // Rear single-storey flat roof
  caja(0.1, 5.0, 2.8, 2.95, 13.3, 14.95, 'concreto', 0xa39f96);
}
