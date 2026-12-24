export const medidas = { ancho: 8.8, fondo: 3.1, alto: 10.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const rosa = 0x87525a, crema = 0xcdbfa6, bloque = 0x81796f, junta = 0x686159;
  const conc = 0x969087, lamina = 0x9da3a6, laminaOsc = 0x747c81, vid = 0x59666e, blanco = 0xdcdad2;
  const X0 = 0.1, X1 = 8.7, Z1 = 3.0, XS = 3.75;

  // Main volumes: pink front skin over a raw block body
  caja(X0, X1, 0, 9.2, 0.15, Z1, 'concreto', bloque);
  caja(X0, X1, 0, 9.2, 0, 0.15, 'liso', rosa);
  caja(XS, X1, 9.2, 10.4, 0.15, Z1, 'concreto', bloque);
  caja(XS, X1, 9.2, 10.4, 0, 0.15, 'liso', rosa);

  // Plinth
  caja(X0, X1, 0, 0.4, -0.04, 0, 'concreto', 0x6b4548);

  // Cream mouldings and corner strip
  caja(X0, X1, 2.88, 3.06, -0.12, 0, 'liso', crema);
  caja(X0, X1, 8.1, 8.27, -0.12, 0, 'liso', crema);
  caja(X1 - 0.16, X1, 0, 10.4, -0.05, 0, 'liso', crema);
  caja(X0, X0 + 0.12, 0, 9.2, -0.05, 0, 'liso', crema);
  caja(XS, X1, 10.4, 10.52, -0.08, 0.2, 'liso', crema);
  caja(XS, XS + 0.12, 9.2, 10.4, -0.05, 0, 'liso', crema);
  caja(X0, XS, 9.12, 9.24, -0.08, 0.15, 'liso', crema);

  // Upper left: corrugated metal enclosure
  caja(X0, XS, 9.24, 10.1, 0.1, Z1, 'metal', laminaOsc);
  for (let i = 0; i < 9; i++) {
    const y = 9.28 + i * 0.09;
    caja(X0 + 0.08, XS - 0.05, y, y + 0.045, 0.04, 0.1, 'metal', lamina);
  }
  for (const x of [X0, 1.88, XS - 0.08]) {
    caja(x, x + 0.08, 9.24, 10.1, 0.02, 0.1, 'liso', crema);
  }
  caja(X0, XS, 10.1, 10.18, 0, Z1, 'metal', lamina);
  for (let i = 0; i < 12; i++) {
    const x = X0 + 0.1 + i * 0.3;
    caja(x, x + 0.06, 10.18, 10.22, 0, Z1, 'metal', laminaOsc);
  }

  // Right-hand roof: slab, back and side parapets, metal sheets
  techo(XS, X1, 0, Z1, 10.405, 'concreto', conc);
  caja(X1 - 0.14, X1, 10.4, 10.52, 0.2, Z1, 'concreto', conc);
  caja(XS, X1 - 0.14, 10.4, 10.5, Z1 - 0.14, Z1, 'concreto', conc);
  caja(4.3, 6.9, 10.4, 10.58, 0.5, 2.5, 'metal', laminaOsc);
  for (let i = 0; i < 9; i++) {
    const x = 4.32 + i * 0.3;
    caja(x, x + 0.06, 10.58, 10.62, 0.5, 2.5, 'metal', lamina);
  }
  caja(7.5, 7.56, 10.4, 10.75, 1.4, 1.46, 'metal', laminaOsc);

  // Front windows on the second and third storeys
  const vanos = [[0.95, 2.45], [3.9, 5.2], [6.75, 8.15]];
  for (const base of [3.06, 5.66]) {
    for (const [a, b] of vanos) {
      ventana('frente', a, b, base + 0.9, base + 2.3, 0, {vidrio: vid, marco: blanco, nx: 3, ny: 1});
      caja(a - 0.1, b + 0.1, base + 0.79, base + 0.89, -0.12, 0, 'liso', crema);
      // light curtains seen behind the side panes
      pano('frente', a + 0.1, a + 0.4, base + 1.0, base + 2.2, -0.025, 'vidrio', 0xb5b8b5);
    }
  }

  // Ground floor: barred windows and metal door
  for (const [a, b] of [[0.95, 2.45], [6.5, 8.15]]) {
    ventana('frente', a, b, 1.2, 2.7, 0, {vidrio: 0x465158, marco: blanco, nx: 3, ny: 2});
    caja(a - 0.1, b + 0.1, 1.08, 1.19, -0.12, 0, 'liso', crema);
    for (let i = 0; i <= 8; i++) {
      const x = a + (b - a - 0.03) * i / 8;
      caja(x, x + 0.03, 1.19, 2.72, -0.1, -0.07, 'metal', blanco);
    }
    for (const y of [1.45, 1.95, 2.45]) {
      caja(a, b, y, y + 0.03, -0.1, 0, 'metal', blanco);
    }
  }
  caja(3.95, 5.15, 0, 2.55, -0.06, 0, 'liso', crema);
  caja(4.05, 5.05, 0.04, 2.05, -0.09, -0.06, 'metal', 0x4c3b38);
  for (let i = 0; i < 4; i++) {
    caja(4.15, 4.95, 0.2 + i * 0.45, 0.52 + i * 0.45, -0.11, -0.09, 'metal', 0x5b4844);
  }
  ventana('frente', 4.05, 5.05, 2.1, 2.48, -0.06, {vidrio: vid, marco: blanco, nx: 2});
  caja(4.9, 4.94, 1.0, 1.2, -0.14, -0.09, 'metal', 0xb8b8b0);
  caja(3.95, 5.15, 0, 0.12, -0.3, 0, 'concreto', conc);

  // Raw right-hand side: concrete frame, block courses, small windows
  for (const y of [2.8, 5.4, 8.02, 10.2]) {
    caja(X1, X1 + 0.03, y, y + 0.2, 0.15, Z1, 'concreto', conc);
  }
  for (const z of [0.15, Z1 - 0.22]) {
    caja(X1, X1 + 0.03, 0, 10.4, z, z + 0.22, 'concreto', conc);
  }
  for (let y = 0.25; y < 10.2; y += 0.25) {
    pano('der', 0.37, Z1 - 0.22, y, y + 0.02, X1 + 0.006, 'liso', junta);
  }
  ventana('der', 1.35, 2.15, 9.0, 9.8, X1 + 0.01, {vidrio: vid, marco: blanco, nx: 2});
  ventana('der', 1.35, 2.05, 6.7, 7.5, X1 + 0.01, {vidrio: vid, marco: blanco, nx: 2});

  // Left party wall: exposed slab edges
  for (const y of [2.8, 5.4, 8.02]) {
    caja(X0 - 0.03, X0, y, y + 0.2, 0.15, Z1, 'concreto', conc);
  }

  // Rear elevation
  for (const y of [2.8, 5.4, 8.02]) {
    caja(X0, X1, y, y + 0.2, Z1, Z1 + 0.03, 'concreto', conc);
  }
  for (const base of [3.0, 5.6]) {
    for (const [a, b] of [[1.2, 2.4], [6.4, 7.6]]) {
      ventana('fondo', a, b, base + 0.95, base + 2.1, Z1, {vidrio: vid, marco: blanco, nx: 2});
    }
  }
  ventana('fondo', 5.6, 6.8, 8.95, 9.9, Z1, {vidrio: vid, marco: blanco, nx: 2});
  caja(4.0, 4.9, 0, 2.1, Z1, Z1 + 0.05, 'metal', 0x5b4844);

  // Rainwater downpipe on the front
  caja(5.9, 5.98, 0.4, 10.4, -0.08, 0, 'metal', 0x7a4a51);
}
