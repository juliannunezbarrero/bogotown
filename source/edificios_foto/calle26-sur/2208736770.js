export const medidas = { ancho: 17.4, fondo: 11.2, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xe4e7ea, azul = 0x24386b, azulOsc = 0x1b2a50;
  const vid = 0x2c3b50, gris = 0x8b9095, losa = 0xc9cdd0;
  const X0 = 0.2, X1 = 17.2, Z0 = 0, Z1 = 10.9, H = 4.7;

  // Main volume
  caja(X0, X1, 0, H, Z0, Z1, 'liso', blanco);

  // Blue plinth and upper band around all sides
  const banda = (y0, y1, s, c) => {
    caja(X0 - s, X1 + s, y0, y1, Z0 - s, Z0 + 0.02, 'liso', c);
    caja(X0 - s, X1 + s, y0, y1, Z1 - 0.02, Z1 + s, 'liso', c);
    caja(X0 - s, X0 + 0.02, y0, y1, Z0, Z1, 'liso', c);
    caja(X1 - 0.02, X1 + s, y0, y1, Z0, Z1, 'liso', c);
  };
  banda(0, 0.7, 0.06, azul);
  banda(4.2, 4.5, 0.05, azul);

  // Eaves slab and low pitched roof
  const E0 = -0.4, E1 = 11.2, ZM = 5.4, YE = 4.88, YR = 6.05;
  caja(0, 17.4, H, YE, E0, E1, 'liso', losa);
  inclinado(0, 17.4, YE, E0, YR, ZM, 'metal', gris);
  inclinado(0, 17.4, YE, E1, YR, ZM, 'metal', gris);
  for (const x of [0.02, 17.38]) {
    cuad([x, YE, ZM], [x, YE, E1], [x, YR, ZM], [x, YE, E0], 'liso', blanco);
  }
  caja(0, 17.4, YR - 0.08, 6.1, ZM - 0.15, ZM + 0.15, 'metal', 0x747a80);
  // Standing seams of the roof
  for (let i = 0; i <= 17; i++) {
    const x = 0.1 + i * (17.1 / 17);
    inclinado(x, x + 0.08, YE + 0.03, E0, YR + 0.03, ZM, 'metal', 0x747a80);
    inclinado(x, x + 0.08, YE + 0.03, E1, YR + 0.03, ZM, 'metal', 0x747a80);
  }

  // Main facade: five bays separated by shallow pilasters
  const n = 5, paso = (X1 - X0) / n;
  for (let i = 0; i <= n; i++) {
    const c = Math.min(X1 - 0.15, Math.max(X0 + 0.15, X0 + i * paso));
    caja(c - 0.15, c + 0.15, 0.7, 4.2, -0.12, 0.02, 'liso', blanco);
  }
  const op = { vidrio: vid, marco: azulOsc, grosor: 0.09, saliente: 0.07, nx: 4, ny: 2 };
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, b = a + paso;
    if (i === 2) {
      // Entrance with blue frame, glazed doors and canopy
      const m = (a + b) / 2;
      caja(m - 1.15, m - 0.95, 0, 2.95, -0.14, 0.02, 'metal', azul);
      caja(m + 0.95, m + 1.15, 0, 2.95, -0.14, 0.02, 'metal', azul);
      ventana('frente', m - 0.95, m + 0.95, 0.05, 2.75, -0.07,
        { vidrio: vid, marco: azul, grosor: 0.1, saliente: 0.06, nx: 2, ny: 1 });
      caja(m - 1.4, m + 1.4, 2.85, 3.05, -1.0, 0.02, 'metal', azul);
      ventana('frente', m - 0.95, m + 0.95, 3.2, 3.95, 0,
        { vidrio: vid, marco: azulOsc, nx: 2, ny: 1 });
    } else {
      ventana('frente', a + 0.4, b - 0.4, 1.5, 3.6, 0, op);
      caja(a + 0.3, b - 0.3, 1.38, 1.5, -0.14, 0.02, 'liso', losa);
    }
  }

  // Sides
  for (const [cara, p] of [['izq', X0], ['der', X1]]) {
    rejilla(Z0 + 0.4, Z1 - 0.4, 1.5, 3.6, 3, 1, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, p,
        { vidrio: vid, marco: azulOsc, grosor: 0.09, saliente: 0.07, nx: 3, ny: 2 });
    }, { margenX: 0.45, margenY: 0 });
  }

  // Back: high windows and a service door
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, b = a + paso;
    if (i === 3) {
      caja(a + 1.1, a + 2.2, 0, 2.3, Z1 - 0.02, Z1 + 0.1, 'metal', azul);
    } else {
      ventana('fondo', a + 0.6, b - 0.6, 2.1, 3.6, Z1,
        { vidrio: vid, marco: azulOsc, nx: 3, ny: 1 });
    }
  }
}
