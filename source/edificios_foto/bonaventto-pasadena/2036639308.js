export const medidas = { ancho: 9.3, fondo: 24.2, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9ae98, BLANCO = 0xd9d7d0, ROJO = 0x8a3530, GRIS = 0xa9adb0;
  const OSCURO = 0x30302f, MARRON = 0x5a4238, TEJA = 0x8d8a83, VIDRIO = 0x39424a;
  const X0 = 0.1, X1 = 9.28, F = 0.12, G = 0.75, S = 2.65;

  // Main volumes: recessed ground floor, projecting upper floor
  caja(X0, X1, 0, S, G, 16.55, 'liso', BLANCO);
  caja(X0, X1, S, 5.2, F, 16.55, 'concreto', PIEDRA);
  // Rear wing and back volume, leaving the side patio open
  caja(5.12, X1, 0, 5.0, 16.55, 23.0, 'liso', BLANCO);
  caja(2.42, X1, 0, 2.8, 23.0, 24.05, 'liso', BLANCO);
  techo(5.12, X1, 16.55, 23.0, 5.02, 'concreto', TEJA);
  techo(2.42, X1, 23.0, 24.05, 2.82, 'concreto', TEJA);

  // Parapets and low pitched roof
  caja(X0, X1, 5.2, 5.62, F, 0.34, 'concreto', PIEDRA);
  caja(X0, X1, 5.62, 5.72, F - 0.07, 0.4, 'concreto', 0x8b8274);
  caja(X0, X0 + 0.15, 5.2, 5.72, 0.34, 16.55, 'liso', BLANCO);
  caja(X1 - 0.15, X1, 5.2, 5.72, 0.34, 16.55, 'liso', BLANCO);
  inclinado(X0 + 0.15, X1 - 0.15, 5.23, 0.34, 5.66, 8.2, 'concreto', TEJA);
  inclinado(X0 + 0.15, X1 - 0.15, 5.66, 8.2, 5.23, 16.55, 'concreto', TEJA);
  caja(X0 + 0.15, X1 - 0.15, 5.6, 5.7, 8.1, 8.3, 'concreto', 0x77736c);
  caja(6.6, 7.6, 5.2, 5.8, 12.0, 13.0, 'liso', BLANCO);

  // Upper floor windows with projecting red surrounds
  const vent = [[0.95, 4.0], [5.05, 8.35]];
  const Y0 = 3.4, Y1 = 5.05;

  // Irregular stone cladding
  const tonos = [0xc6bca6, 0xaea28b, 0xd0c7b3, 0xa19782, 0xbdb098, 0xc9c0ae];
  rejilla(X0 + 0.02, X1 - 0.02, S + 0.04, 5.6, 21, 13, (a0, a1, y0, y1, i, j) => {
    for (const [v0, v1] of vent) {
      if (a1 > v0 - 0.12 && a0 < v1 + 0.12 && y1 > Y0 - 0.12 && y0 < Y1 + 0.12) return;
    }
    const k = (i * 7 + j * 11 + (i * j) % 5) % 6;
    pano('frente', a0, a1, y0, y1, F - 0.012, 'concreto', tonos[k]);
  }, {margenX: 0.012, margenY: 0.01});

  for (const [a, b] of vent) {
    caja(a - 0.14, a, Y0 - 0.14, Y1 + 0.12, F - 0.24, F + 0.02, 'liso', ROJO);
    caja(b, b + 0.14, Y0 - 0.14, Y1 + 0.12, F - 0.24, F + 0.02, 'liso', ROJO);
    caja(a, b, Y0 - 0.14, Y0, F - 0.24, F + 0.02, 'liso', ROJO);
    caja(a, b, Y1, Y1 + 0.12, F - 0.24, F + 0.02, 'liso', ROJO);
    ventana('frente', a, b, Y0, Y1, F, {vidrio: VIDRIO, marco: 0x4a3530, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    // Horizontal security bars
    for (let i = 1; i < 6; i++) {
      const y = Y0 + (Y1 - Y0) * i / 6;
      caja(a, b, y - 0.012, y + 0.012, F - 0.09, F - 0.06, 'metal', 0x574a45);
    }
  }

  // House number
  aviso('frente', 4.05, 5.15, 2.8, 3.06, F - 0.03, '104 T 98', {fondo: 0xc6bca6, tinta: 0x222222});

  // Ground floor: garage doors, entrance and red piers
  caja(X0, X1, S - 0.12, S, F, G, 'liso', 0xc9c4b8);
  for (const x of [X0, 4.2, 5.55, X1 - 0.3]) {
    caja(x, x + 0.3, 0, S, G - 0.22, G + 0.02, 'liso', ROJO);
  }
  const porton = (a, b) => {
    pano('frente', a, b, 0.08, 2.35, G - 0.02, 'metal', MARRON);
    const n = Math.round((b - a) / 0.28);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.05) * i / n;
      caja(x, x + 0.05, 0.08, 2.35, G - 0.06, G, 'metal', 0x46342d);
    }
    caja(a, b, 2.3, 2.4, G - 0.08, G, 'metal', 0x46342d);
  };
  porton(0.45, 4.15);
  porton(5.9, 8.93);
  pano('frente', 4.55, 5.5, 0.08, 2.35, G - 0.02, 'liso', OSCURO);
  caja(4.62, 5.15, 0.08, 2.15, G - 0.07, G, 'liso', ROJO);
  ventana('frente', 5.18, 5.48, 0.2, 2.15, G - 0.02, {vidrio: VIDRIO, marco: ROJO, grosor: 0.04});

  // Paved forecourt and grey steel fence
  caja(X0, X1, 0, 0.08, -1.4, G, 'concreto', 0xa7a39b);
  const Z = -1.32, H = 2.15;
  caja(X0, X1, 0.16, 0.22, Z - 0.03, Z + 0.03, 'metal', GRIS);
  caja(X0, X1, H - 0.2, H - 0.14, Z - 0.03, Z + 0.03, 'metal', GRIS);
  for (let i = 0; i <= 64; i++) {
    const x = X0 + (X1 - X0 - 0.04) * i / 64;
    caja(x, x + 0.04, 0.08, H, Z - 0.02, Z + 0.02, 'metal', GRIS);
  }
  for (const x of [X0, 3.1, 4.4, 5.5, X1 - 0.1]) {
    caja(x, x + 0.1, 0.05, H + 0.05, Z - 0.05, Z + 0.05, 'metal', 0x8f9497);
  }
  caja(5.3, 5.5, 1.0, 1.2, Z - 0.06, Z + 0.04, 'metal', 0x6d7174);
  // Fence returns to the house
  for (const x of [X0, X1 - 0.05]) {
    caja(x, x + 0.05, 0.16, 0.22, Z, G, 'metal', GRIS);
    caja(x, x + 0.05, H - 0.2, H - 0.14, Z, G, 'metal', GRIS);
    for (let i = 1; i < 14; i++) {
      const z = Z + (G - Z) * i / 14;
      caja(x, x + 0.04, 0.08, H, z - 0.02, z + 0.02, 'metal', GRIS);
    }
  }

  // Back elevations and patio windows
  const op = {vidrio: VIDRIO, marco: 0xe4e2dc, nx: 2};
  ventana('fondo', 0.8, 2.2, 3.5, 4.8, 16.55, op);
  ventana('fondo', 2.9, 4.5, 3.5, 4.8, 16.55, op);
  ventana('fondo', 2.9, 4.5, 0.3, 2.3, 16.55, op);
  ventana('fondo', 0.8, 2.2, 1.0, 2.3, 16.55, op);
  ventana('izq', 17.4, 19.2, 3.4, 4.6, 5.12, op);
  ventana('izq', 20.2, 22.0, 3.4, 4.6, 5.12, op);
  ventana('izq', 17.4, 19.2, 0.9, 2.2, 5.12, op);
  ventana('izq', 20.2, 22.0, 0.9, 2.2, 5.12, op);
  ventana('fondo', 5.7, 7.0, 3.4, 4.6, 23.0, op);
  ventana('fondo', 7.6, 8.8, 3.4, 4.6, 23.0, op);
  ventana('fondo', 6.2, 8.0, 1.0, 2.2, 24.05, op);
}
