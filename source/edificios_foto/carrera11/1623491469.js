export const medidas = { ancho: 18.8, fondo: 13.7, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdad3, BLANCO2 = 0xe8e6e0, TEJA = 0x9a6a55, TEJA2 = 0xab7a63;
  const LADRILLO = 0x8a5140, VIDRIO = 0x4a5558, OSCURO = 0x35302d, GRIS = 0x8d8b86;
  const X0 = 0.1, X1 = 17.6, Z0 = 0, Z1 = 11.65;
  const YE = 5.9, YR = 8.3, ZR = 5.8;
  const m = (YR - YE) / ZR;
  const ZA = -0.45, YA = YE + m * ZA;

  // Main two-storey volume
  caja(X0, X1, 0, YE, Z0, Z1, 'liso', BLANCO);
  // Low rear annex and side service strip
  caja(2.6, 6.6, 0, 3.2, Z1, 13.55, 'liso', BLANCO);
  caja(2.6, 6.6, 3.2, 3.35, Z1, 13.55, 'concreto', GRIS);
  caja(X1, 18.4, 0, 3.0, 9.0, Z1, 'liso', BLANCO);
  caja(X1, 18.4, 3.0, 3.12, 9.0, Z1, 'concreto', GRIS);

  // Gable ends
  for (const x of [X0, X1]) {
    cuad([x, YE - 0.02, Z0], [x, YE - 0.02, ZR], [x, YR, ZR], [x, YE, Z0], 'liso', BLANCO);
    cuad([x, YE - 0.02, ZR], [x, YE - 0.02, Z1], [x, YE, Z1], [x, YR, ZR], 'liso', BLANCO);
  }

  // Clay tile roof, ridge parallel to the street
  cuad([X0, YA, ZA], [X1, YA, ZA], [X1, YR, ZR], [X0, YR, ZR], 'liso', TEJA);
  cuad([X0, YR, ZR], [X1, YR, ZR], [X1, YE, Z1], [X0, YE, Z1], 'liso', TEJA);

  // Raised tile courses
  const n = 44, paso = (X1 - X0) / n, h = 0.07;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso + paso * 0.2, b = a + paso * 0.6, c = (a + b) / 2;
    cuad([a, YA, ZA], [c, YA + h, ZA], [c, YR + h, ZR], [a, YR, ZR], 'liso', TEJA2);
    cuad([c, YA + h, ZA], [b, YA, ZA], [b, YR, ZR], [c, YR + h, ZR], 'liso', TEJA);
    cuad([a, YE, Z1], [c, YE + h, Z1], [c, YR + h, ZR], [a, YR, ZR], 'liso', TEJA2);
    cuad([c, YE + h, Z1], [b, YE, Z1], [b, YR, ZR], [c, YR + h, ZR], 'liso', TEJA);
  }
  caja(X0, X1, YR - 0.1, YR + 0.14, ZR - 0.16, ZR + 0.16, 'liso', TEJA2);

  // Eaves: soffit, fascia and gutter
  caja(X0, X1, YA - 0.12, YA, ZA, Z0, 'liso', BLANCO2);
  caja(X0, X1, YA - 0.1, YA + 0.03, ZA - 0.08, ZA, 'metal', 0x77706a);
  caja(X0, X1, YE - 0.14, YE, Z1, Z1 + 0.1, 'liso', BLANCO2);

  // Main facade: brick plinth, floor band and pilasters
  const nb = 5, bw = (X1 - X0) / nb;
  caja(X0, X0 + 2 * bw + 0.7, 0, 0.7, -0.06, Z0, 'ladrillo', LADRILLO);
  caja(X0 + 3 * bw - 0.7, X1, 0, 0.7, -0.06, Z0, 'ladrillo', LADRILLO);
  caja(X0, X1, 2.85, 3.1, -0.1, Z0, 'liso', BLANCO2);
  for (let i = 0; i <= nb; i++) {
    const c = X0 + i * bw;
    const a = Math.max(X0, c - 0.15), b = Math.min(X1, c + 0.15);
    caja(a, b, 0, YA - 0.12, -0.14, Z0, 'liso', BLANCO2);
  }

  for (let i = 0; i < nb; i++) {
    const a = X0 + i * bw + 0.35, b = X0 + (i + 1) * bw - 0.35;
    // Upper floor: wide white multi-pane windows
    ventana('frente', a, b, 3.75, 5.4, Z0, {vidrio: VIDRIO, marco: 0xeceae4, nx: 4, ny: 2});
    caja(a - 0.05, b + 0.05, 3.63, 3.75, -0.12, Z0, 'concreto', 0xc9c6be);
    if (i === 2) {
      // Entrance
      const c = (a + b) / 2;
      caja(c - 0.9, c + 0.9, 0, 0.12, -0.5, Z0, 'concreto', GRIS);
      pano('frente', c - 0.65, c + 0.65, 0.12, 2.35, -0.03, 'liso', 0x4b372c);
      caja(c - 0.75, c - 0.65, 0.12, 2.45, -0.09, Z0, 'liso', BLANCO2);
      caja(c + 0.65, c + 0.75, 0.12, 2.45, -0.09, Z0, 'liso', BLANCO2);
      caja(c - 0.65, c + 0.65, 2.35, 2.45, -0.09, Z0, 'liso', BLANCO2);
      caja(c - 0.01, c + 0.01, 0.12, 2.35, -0.05, Z0, 'liso', 0x2c211b);
      caja(c - 1.1, c + 1.1, 2.6, 2.72, -0.7, Z0, 'concreto', 0xc9c6be);
    } else {
      ventana('frente', a + 0.2, b - 0.2, 1.0, 2.5, Z0, {vidrio: VIDRIO, marco: 0xeceae4, nx: 3, ny: 2});
      caja(a + 0.15, b - 0.15, 0.9, 1.0, -0.12, Z0, 'concreto', 0xc9c6be);
    }
  }

  // Downpipes at both ends
  caja(X0 + 0.18, X0 + 0.27, 0, YA - 0.1, -0.1, Z0, 'metal', 0xb9b6ae);
  caja(X1 - 0.27, X1 - 0.18, 0, YA - 0.1, -0.1, Z0, 'metal', 0xb9b6ae);

  // Side gables: mostly blank white walls with small dark windows
  const lado = {vidrio: 0x2f3638, marco: OSCURO, grosor: 0.06, saliente: 0.05, nx: 2};
  ventana('izq', 5.2, 6.4, 5.9, 6.9, X0, lado);
  ventana('der', 5.2, 6.4, 5.9, 6.9, X1, lado);
  ventana('der', 2.0, 3.2, 3.8, 5.0, X1, lado);
  ventana('der', 7.2, 8.4, 3.8, 5.0, X1, lado);
  ventana('der', 2.0, 3.2, 1.1, 2.3, X1, lado);

  // Rear facade
  for (let i = 0; i < nb; i++) {
    const c = X0 + (i + 0.5) * bw;
    ventana('fondo', c - 0.9, c + 0.9, 3.95, 5.2, Z1, {vidrio: VIDRIO, marco: 0xeceae4, nx: 2, ny: 1});
    if (i >= 2) {
      ventana('fondo', c - 0.9, c + 0.9, 1.0, 2.3, Z1, {vidrio: VIDRIO, marco: 0xeceae4, nx: 2, ny: 1});
    }
  }
  ventana('fondo', 3.1, 4.4, 1.1, 2.2, 13.55, {vidrio: VIDRIO, marco: 0xeceae4, nx: 2, saliente: 0.04});
  pano('fondo', 5.1, 6.0, 0, 2.1, 13.57, 'metal', 0x6b6660);
}
