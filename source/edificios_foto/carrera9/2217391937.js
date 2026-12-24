export const medidas = { ancho: 12.1, fondo: 12.1, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcdbfa3, BANDA = 0xe0d8c6, ZOCALO = 0x8b8478, LADR = 0xa8694a;
  const VID = 0x51626c, MARCO = 0xe6e4de, CUB = 0x8d8a84, MET = 0x4b4f52;
  const PISOS = 5, H = 2.5, T = PISOS * H;
  const X0 = 0.1, X1 = 2.5, X2 = 9.6, X3 = 12.0;
  const Z0 = 0.12, Z1 = 2.95, Z2 = 3.5, Z3 = 5.15, Z4 = 9.3, Z5 = 11.9;

  // Main volumes, following the notched outline
  caja(X1, X3, 0, T, Z0, Z2, 'liso', MURO);
  caja(X1, X2, 0, T, Z2, Z3, 'liso', MURO);
  caja(X1, X3, 0, T, Z3, Z5, 'liso', MURO);
  caja(X0, X1, 0, T, Z1, Z4, 'ladrillo', LADR);

  // Roof surfaces
  techo(X1, X3, Z0, Z2, T + 0.02, 'concreto', CUB);
  techo(X1, X2, Z2, Z3, T + 0.02, 'concreto', CUB);
  techo(X1, X3, Z3, Z5, T + 0.02, 'concreto', CUB);
  techo(X0, X1, Z1, Z4, T + 0.02, 'concreto', CUB);

  // Parapet around the complete outline
  const g = 0.15, yp = T + 0.6;
  const par = (a, b, c, d) => {
    caja(a, b, T, yp, c, d, 'liso', MURO);
    caja(a, b, yp, yp + 0.08, c, d, 'concreto', BANDA);
  };
  par(X1, X3, Z0, Z0 + g);
  par(X3 - g, X3, Z0 + g, Z2);
  par(X2, X3 - g, Z2 - g, Z2);
  par(X2 - g, X2, Z2 - g, Z3 + g);
  par(X2, X3 - g, Z3, Z3 + g);
  par(X3 - g, X3, Z3, Z5);
  par(X1, X3 - g, Z5 - g, Z5);
  par(X1, X1 + g, Z4, Z5 - g);
  par(X0, X1, Z4 - g, Z4);
  par(X0, X0 + g, Z1, Z4 - g);
  par(X0 + g, X1, Z1, Z1 + g);
  par(X1, X1 + g, Z0 + g, Z1);

  // Front plinth and floor bands
  caja(X1, X3, 0, 0.4, Z0 - 0.05, Z0, 'concreto', ZOCALO);
  for (let i = 1; i <= PISOS; i++) {
    const y = i * H;
    caja(X1, X3, y - 0.1, y + 0.1, Z0 - 0.07, Z0, 'concreto', BANDA);
    caja(X1, X3, y - 0.1, y + 0.1, Z5, Z5 + 0.06, 'concreto', BANDA);
    caja(X0, X1, y - 0.1, y + 0.1, Z1 - 0.05, Z1, 'concreto', BANDA);
  }

  // Brick panels between the front window columns
  for (let i = 0; i < PISOS; i++) {
    const y = i * H;
    const b = i === 0 ? 0.4 : y + 0.1;
    const t = y + H - 0.1;
    caja(5.15, 5.75, b, t, Z0 - 0.04, Z0, 'ladrillo', LADR);
    caja(8.85, 9.45, b, t, Z0 - 0.04, Z0, 'ladrillo', LADR);
  }

  for (let i = 0; i < PISOS; i++) {
    const y = i * H, s = y + 0.95, t = y + 2.2;
    const op = { vidrio: VID, marco: MARCO, nx: 2 };

    // Main facade: bedroom, living room, bedroom
    ventana('frente', 3.0, 4.8, s, t, Z0, op);
    ventana('frente', 6.1, 8.5, y + 0.6, t, Z0, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('frente', 9.8, 11.6, s, t, Z0, op);
    caja(2.9, 4.9, s - 0.1, s, Z0 - 0.1, Z0, 'concreto', BANDA);
    caja(6.0, 8.6, y + 0.5, y + 0.6, Z0 - 0.1, Z0, 'concreto', BANDA);
    caja(9.7, 11.7, s - 0.1, s, Z0 - 0.1, Z0, 'concreto', BANDA);

    // Recessed stair wing
    if (i > 0) {
      ventana('frente', 0.7, 1.9, y + 0.8, t, Z1, { vidrio: VID, marco: MARCO, ny: 2 });
    }

    // Back
    ventana('fondo', 3.1, 4.7, s, t, Z5, op);
    ventana('fondo', 6.4, 7.8, s + 0.2, t, Z5, op);
    ventana('fondo', 9.6, 11.3, s, t, Z5, op);
    ventana('fondo', 0.8, 1.8, s + 0.2, t, Z4, { vidrio: VID, marco: MARCO });

    // Left side
    ventana('izq', 4.0, 5.2, s, t, X0, op);
    ventana('izq', 7.0, 8.2, s, t, X0, op);
    ventana('izq', 10.0, 11.2, s, t, X1, op);

    // Right side and small light well
    ventana('der', 1.2, 2.4, s, t, X3, op);
    ventana('der', 6.2, 7.6, s, t, X3, op);
    ventana('der', 9.3, 10.7, s, t, X3, op);
    ventana('der', 3.95, 4.7, s + 0.3, t, X2, { vidrio: VID, marco: MARCO });
  }

  // Entrance in the recessed wing
  caja(0.55, 2.05, 0, 0.12, Z1 - 0.6, Z1, 'concreto', ZOCALO);
  ventana('frente', 0.7, 1.9, 0.12, 2.15, Z1, { vidrio: 0x3d4a50, marco: MET, nx: 2, grosor: 0.09 });
  caja(0.4, 2.3, 2.22, 2.34, Z1 - 0.8, Z1, 'concreto', BANDA);

  // Stair head and water tank
  caja(3.2, 6.0, T, T + 1.55, 5.8, 8.6, 'liso', MURO);
  caja(3.1, 6.1, T + 1.55, T + 1.67, 5.7, 8.7, 'concreto', BANDA);
  pano('frente', 4.1, 4.9, T + 0.03, T + 1.45, 5.78, 'metal', MET);
  caja(7.4, 9.0, T, T + 1.2, 6.6, 8.2, 'concreto', 0x9c9890);
}
