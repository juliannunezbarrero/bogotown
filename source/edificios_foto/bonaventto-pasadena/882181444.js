export const medidas = { ancho: 9, fondo: 27, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfe2e6, PUERTA = 0xd6dade, SOMBRA = 0xaab0b8, LINEA = 0xb9bec5;
  const AZUL = 0x2f62b4, CELESTE = 0xb9d0ea, GRIS = 0x9a9c9c, OSCURO = 0x4a4e54;
  const X0 = 0.12, X1 = 8.9, ZB = 7;

  // ---------- Front garage volume ----------
  caja(X0, X1, 0, 3.5, 0, ZB, 'liso', BLANCO);
  // gently sloped roof, rising toward the back
  inclinado(X0, X1, 3.56, 0, 3.95, ZB, 'metal', 0xb8c0c8);
  cuad([X0, 3.48, 0], [X0, 3.48, ZB], [X0, 3.95, ZB], [X0, 3.56, 0], 'liso', BLANCO);
  cuad([X1, 3.48, 0], [X1, 3.48, ZB], [X1, 3.95, ZB], [X1, 3.56, 0], 'liso', BLANCO);
  // roof corrugations
  for (let i = 1; i < 30; i++) {
    const x = X0 + (X1 - X0) * i / 30;
    cuad([x - 0.05, 3.575, 0], [x + 0.05, 3.575, 0], [x + 0.05, 3.965, ZB], [x - 0.05, 3.965, ZB], 'metal', 0xa3adb8);
  }
  // blue corrugated edge along the front
  caja(0.02, 8.98, 3.47, 3.55, -0.16, 0.12, 'metal', AZUL);
  for (let i = 0; i < 36; i++) {
    const x = 0.04 + i * 0.249;
    caja(x, x + 0.13, 3.54, 3.61, -0.18, 0.14, 'metal', 0x3d74c8);
  }
  // blue edge along the left side
  cuad([0.03, 3.46, 0], [0.03, 3.85, ZB], [0.03, 3.98, ZB], [0.03, 3.59, 0], 'metal', AZUL);
  cuad([0.03, 3.59, 0], [0.03, 3.98, ZB], [0.2, 3.98, ZB], [0.2, 3.59, 0], 'metal', AZUL);

  // ---------- Main facade: louvres ----------
  for (let k = 0; k < 4; k++) {
    const a = 0.35 + k * 2.12, b = a + 1.95;
    pano('frente', a, b, 3.12, 3.4, -0.01, 'metal', 0x747a82);
    for (let s = 0; s < 4; s++) {
      caja(a, b, 3.13 + s * 0.07, 3.165 + s * 0.07, -0.05, 0, 'metal', BLANCO);
    }
    caja(a - 0.04, a, 3.1, 3.42, -0.05, 0, 'metal', PUERTA);
    caja(b, b + 0.04, 3.1, 3.42, -0.05, 0, 'metal', PUERTA);
  }

  // embossed square moulding
  const cuadroF = (x, y) => {
    const h = 0.1;
    caja(x - h, x + h, y - h, y + h, -0.055, 0, 'liso', SOMBRA);
    caja(x - h + 0.015, x + h - 0.03, y - h + 0.03, y + h - 0.015, -0.07, -0.05, 'liso', 0xe8ebee);
  };
  const cuadroI = (z, y) => {
    const h = 0.1;
    caja(X0 - 0.04, X0, y - h, y + h, z - h, z + h, 'liso', SOMBRA);
    caja(X0 - 0.055, X0 - 0.035, y - h + 0.03, y + h - 0.015, z - h + 0.015, z + h - 0.03, 'liso', 0xe8ebee);
  };

  // ---------- Two wide panelled garage doors ----------
  for (let d = 0; d < 2; d++) {
    const a = 0.5 + d * 4.15, b = a + 3.9;
    caja(a, b, 0.06, 2.8, -0.03, 0, 'liso', PUERTA);
    caja(a - 0.05, a, 0, 2.86, -0.06, 0, 'metal', LINEA);
    caja(b, b + 0.05, 0, 2.86, -0.06, 0, 'metal', LINEA);
    caja(a - 0.05, b + 0.05, 2.8, 2.86, -0.06, 0, 'metal', LINEA);
    pano('frente', a, b, 0, 0.06, -0.035, 'liso', OSCURO);
    for (let r = 1; r < 6; r++) {
      pano('frente', a, b, r * 0.46 + 0.04, r * 0.46 + 0.055, -0.034, 'liso', LINEA);
    }
    pano('frente', (a + b) / 2 - 0.012, (a + b) / 2 + 0.012, 0.06, 2.8, -0.036, 'liso', SOMBRA);
    for (let c = 0; c < 4; c++) {
      const x = a + 0.5 + c * 0.967;
      for (let q = 0; q < 3; q++) {
        cuadroF(x, 2.4 - q * 0.29);
        cuadroF(x, 1.12 - q * 0.29);
      }
    }
  }

  // ---------- Left side: same embossed panels ----------
  for (let k = 0; k <= 4; k++) {
    const z = 0.3 + k * 1.6;
    pano('izq', z - 0.012, z + 0.012, 0.25, 3.3, X0 - 0.008, 'liso', SOMBRA);
  }
  for (let r = 1; r < 7; r++) {
    pano('izq', 0.1, ZB - 0.1, r * 0.46, r * 0.46 + 0.015, X0 - 0.006, 'liso', LINEA);
  }
  for (let k = 0; k < 4; k++) {
    for (let c = 0; c < 2; c++) {
      const z = 0.75 + k * 1.6 + c * 0.7;
      for (let q = 0; q < 3; q++) {
        cuadroI(z, 2.35 - q * 0.29);
        cuadroI(z, 1.12 - q * 0.29);
      }
    }
  }
  caja(0.01, X0, 0, 0.22, 0, ZB, 'concreto', GRIS);

  // ---------- Set-back two-storey pale blue volume ----------
  caja(X0, X1, 0, 5.6, ZB, 26.9, 'liso', CELESTE);
  // party walls and back in off-white render
  pano('izq', ZB + 0.02, 26.88, 0, 5.58, X0 - 0.01, 'concreto', 0xcfd3d6);
  pano('der', 0, 26.88, 0, 3.46, X1 + 0.01, 'concreto', 0xd3d5d6);
  pano('der', ZB + 0.02, 26.88, 3.4, 5.58, X1 + 0.01, 'concreto', 0xd3d5d6);
  techo(X0, X1, ZB, 26.9, 5.61, 'concreto', 0xb9bab8);

  // upper windows looking over the garage roof
  ventana('frente', 1.7, 3.7, 4.3, 5.25, ZB, {vidrio: 0x5b6873, marco: 0xe6e9ec, nx: 3, ny: 1});
  ventana('frente', 5.2, 7.4, 4.3, 5.25, ZB, {vidrio: 0x5b6873, marco: 0xe6e9ec, nx: 3, ny: 1});
  caja(1.6, 3.8, 4.2, 4.27, ZB - 0.1, ZB, 'concreto', 0xd9dde0);
  caja(5.1, 7.5, 4.2, 4.27, ZB - 0.1, ZB, 'concreto', 0xd9dde0);
  // vertical joints of the blue cladding
  for (const x of [0.9, 4.4, 8.2]) {
    pano('frente', x, x + 0.025, 3.95, 5.55, ZB - 0.01, 'liso', 0x8eaed0);
  }
  // flashing where the garage roof meets the wall
  caja(X0, X1, 3.9, 4.02, ZB - 0.08, ZB, 'metal', 0x8b98a6);

  // white roof edge, low on the left and rising to the right
  caja(0.05, 4.3, 5.55, 5.72, ZB - 0.12, ZB + 0.2, 'liso', 0xe4e6e8);
  const XR = 4.3, ZR = 17;
  cuad([XR, 5.55, ZB - 0.03], [X1, 5.55, ZB - 0.03], [X1, 6.2, ZB - 0.03], [XR, 5.75, ZB - 0.03], 'liso', 0xeceeef);
  cuad([XR, 5.75, ZB - 0.03], [X1, 6.2, ZB - 0.03], [X1, 6.2, ZR], [XR, 5.75, ZR], 'metal', 0xd4d8da);
  cuad([X1, 5.55, ZB - 0.03], [X1, 5.55, ZR], [X1, 6.2, ZR], [X1, 6.2, ZB - 0.03], 'liso', 0xdcdfe1);
  cuad([XR, 5.55, ZB - 0.03], [XR, 5.55, ZR], [XR, 5.75, ZR], [XR, 5.75, ZB - 0.03], 'liso', 0xdcdfe1);
  cuad([XR, 5.55, ZR], [X1, 5.55, ZR], [X1, 6.2, ZR], [XR, 5.75, ZR], 'liso', 0xdcdfe1);
  // grey coping following the slope
  cuad([XR, 5.68, ZB - 0.06], [X1, 6.13, ZB - 0.06], [X1, 6.24, ZB - 0.06], [XR, 5.79, ZB - 0.06], 'concreto', GRIS);
  cuad([XR, 5.79, ZB - 0.06], [X1, 6.24, ZB - 0.06], [X1, 6.24, ZB + 0.18], [XR, 5.79, ZB + 0.18], 'concreto', GRIS);

  // low parapets around the rear flat roof
  caja(X0, X0 + 0.15, 5.58, 5.8, ZB + 0.2, 26.9, 'concreto', 0xc9cccd);
  caja(X1 - 0.15, X1, 5.58, 5.8, ZR, 26.9, 'concreto', 0xc9cccd);
  caja(X0, X1, 5.58, 5.8, 26.75, 26.9, 'concreto', 0xc9cccd);

  // ---------- Back facade (inferred) ----------
  rejilla(0.7, 8.3, 3.3, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.3, y1 - 0.2, 26.9, {vidrio: 0x5b6873, marco: 0xe6e9ec, nx: 2, ny: 1, saliente: 0.05});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 1.1, 3.1, 1, 2.2, 26.9, {vidrio: 0x5b6873, marco: 0xe6e9ec, nx: 2, ny: 1, saliente: 0.05});
  caja(5.6, 6.6, 0, 2.15, 26.88, 26.95, 'metal', 0xc3c8cd);
}
