export const medidas = { ancho: 8.5, fondo: 20.9, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x29292c, NEGRO2 = 0x232326, MARCO = 0x18191b, VID = 0x46525a, VIDOSC = 0x2b3338;
  const LADO = 0x343437, BLANCO = 0xf1f1ee, CLARO = 0xc9cdc8;
  const X0 = 0.1, X1 = 8.4, ZF = 20.9;
  const A = 0.8, B = 7.5;          // large glazed opening
  const D0 = 2.15, D1 = 4.4;       // entrance
  const H1 = 3.5, H2 = 3.72, H3 = 7.5, HR = 8.9;

  // main volumes
  caja(X0, X1, H1, HR, 0.3, ZF, 'concreto', LADO);
  caja(X0, X1, 0, H1, 1.5, ZF, 'concreto', LADO);
  caja(X0, D0, 0, H1, 0.3, 1.5, 'liso', NEGRO2);
  caja(D1, X1, 0, H1, 0.3, 1.5, 'liso', NEGRO2);

  // black portal framing the recessed glass
  caja(X0, A, 0, H3, 0, 0.3, 'concreto', NEGRO);
  caja(B, X1, 0, H3, 0, 0.3, 'concreto', NEGRO);
  caja(X0, X1, H3, 9.65, 0, 0.3, 'concreto', NEGRO);

  // cornice with splayed underside
  caja(0, 8.5, 9.68, 10, -0.3, 0.4, 'concreto', NEGRO2);
  cuad([X0, 9.35, 0], [X1, 9.35, 0], [8.5, 9.68, -0.3], [0, 9.68, -0.3], 'concreto', NEGRO2);
  cuad([X0, 9.35, 0], [0, 9.68, -0.3], [0, 9.68, 0.3], [X0, 9.35, 0.3], 'concreto', NEGRO2);
  cuad([X1, 9.35, 0], [8.5, 9.68, -0.3], [8.5, 9.68, 0.3], [X1, 9.35, 0.3], 'concreto', NEGRO2);
  caja(X0, X1, 9.6, 9.7, 0.02, 0.3, 'concreto', NEGRO2);

  // upper shop window
  ventana('frente', A, B, H2, H3, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.1, saliente: 0.1});
  caja(A + 0.1, B - 0.1, 7.08, H3 - 0.1, 0.25, 0.3, 'liso', CLARO);
  const juntas = [1.93, 3.05, 4.15, 5.3, 6.4];
  for (const x of juntas) caja(x - 0.012, x + 0.012, H2 + 0.08, H3 - 0.08, 0.235, 0.3, 'metal', 0x7d878b);

  // beam between floors
  caja(A, B, H1, H2, 0.08, 0.3, 'metal', MARCO);

  // ground floor glazing
  ventana('frente', A, D0, 0.04, H1, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06});
  ventana('frente', D1, B, 0.04, H1, 0.28, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06});
  for (const x of [5.45, 6.5]) caja(x - 0.012, x + 0.012, 0.1, H1 - 0.05, 0.235, 0.3, 'metal', 0x7d878b);
  // pale display platform and mezzanine edge seen in the glass
  caja(D1 + 0.06, B - 0.06, 0.1, 0.24, 0.25, 0.3, 'liso', 0xbfcacb);
  caja(D1 + 0.06, B - 0.06, 2.85, 3.2, 0.255, 0.3, 'liso', 0x9da39c);

  // recessed entrance
  ventana('frente', D0, D1, 0.04, 2.85, 1.48, {vidrio: VIDOSC, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  caja(D0, D1, 2.85, H1, 0.32, 1.5, 'liso', 0xb9b7ad);
  ventana('frente', D0, D1, 2.85, H1, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.05});
  caja(D0, D1, 0, 0.04, 0.05, 1.5, 'liso', 0x1b1b1c);
  // open glass door leaves
  caja(D0, D0 + 0.04, 0.04, 2.85, 0.3, 1.3, 'vidrio', VID);
  caja(D1 - 0.04, D1, 0.04, 2.85, 0.3, 1.3, 'vidrio', VID);
  caja(D0 + 0.04, D0 + 0.08, 0.9, 1.5, 0.42, 0.46, 'metal', 0xb8bcbe);
  caja(D1 - 0.08, D1 - 0.04, 0.9, 1.5, 0.42, 0.46, 'metal', 0xb8bcbe);

  // pink posters and yellow sticker
  const afiche = (a, b, y0, y1) => {
    caja(a, b, y0, y1, 0.23, 0.3, 'liso', 0xc873ad);
    pano('frente', a + 0.18, b - 0.16, y0 + 0.08, y1 - 0.18, 0.222, 'liso', 0xe3b7b4);
    pano('frente', a + 0.05, b - 0.05, y1 - 0.13, y1 - 0.06, 0.222, 'liso', 0xf0d6e6);
  };
  afiche(1.4, 1.98, 1.1, 1.95);
  afiche(6.0, 6.6, 0.55, 2.0);
  caja(0.88, 1.1, 0.14, 0.36, 0.24, 0.3, 'liso', 0xe2c21f);

  // SEVENSEVEN in raised white letters
  const LY = 4.55, LH = 0.4, LW = 0.31, T = 0.075, Z0 = 0.18, Z1 = 0.29;
  const bloque = (a, b, c, d) => caja(a, b, c, d, Z0, Z1, 'liso', BLANCO);
  const diag = (xa, ya, xb, yb, w) => {
    cuad([xa, ya, Z0], [xa + w, ya, Z0], [xb + w, yb, Z0], [xb, yb, Z0], 'liso', BLANCO);
    cuad([xa, ya, Z0], [xb, yb, Z0], [xb, yb, Z1], [xa, ya, Z1], 'liso', BLANCO);
    cuad([xa + w, ya, Z0], [xb + w, yb, Z0], [xb + w, yb, Z1], [xa + w, ya, Z1], 'liso', BLANCO);
  };
  const texto = 'SEVENSEVEN';
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    const x = 2.22 + i * 0.41 + (i > 4 ? 0.06 : 0);
    const m = LY + LH / 2, t = LY + LH;
    if (c === 'S' || c === 'E') {
      bloque(x, x + LW, LY, LY + T);
      bloque(x, x + LW, m - T / 2, m + T / 2);
      bloque(x, x + LW, t - T, t);
      if (c === 'E') {
        bloque(x, x + T, LY + T, m - T / 2);
        bloque(x, x + T, m + T / 2, t - T);
      } else {
        bloque(x + LW - T, x + LW, LY + T, m - T / 2);
        bloque(x, x + T, m + T / 2, t - T);
      }
    } else if (c === 'V') {
      diag(x, t, x + LW / 2 - 0.045, LY, 0.09);
      diag(x + LW - 0.09, t, x + LW / 2 - 0.045, LY, 0.09);
    } else {
      bloque(x, x + T, LY, t);
      bloque(x + LW - T, x + LW, LY, t);
      diag(x, t, x + LW - 0.09, LY, 0.09);
    }
  }

  // roof, parapets and coping
  techo(X0 + 0.2, X1 - 0.2, 0.3, ZF - 0.2, HR + 0.01, 'concreto', 0x77777a);
  caja(X0, X0 + 0.2, HR, 9.4, 0.3, ZF, 'concreto', LADO);
  caja(X1 - 0.2, X1, HR, 9.4, 0.3, ZF, 'concreto', LADO);
  caja(X0 + 0.2, X1 - 0.2, HR, 9.4, ZF - 0.2, ZF, 'concreto', LADO);

  // skylight over the double-height shop
  caja(2.2, 6.3, HR, 9.12, 3, 7, 'metal', 0x55585a);
  inclinado(2.3, 6.3, 9.13, 3.05, 9.5, 5, 'vidrio', 0xb9c6c8);
  inclinado(2.3, 6.3, 9.13, 6.95, 9.5, 5, 'vidrio', 0xb9c6c8);
  for (const x of [2.3, 6.3]) {
    cuad([x, 9.12, 3.05], [x, 9.12, 6.95], [x, 9.5, 5], [x, 9.5, 5], 'metal', 0x55585a);
  }
  for (let i = 0; i <= 5; i++) {
    const x = 2.3 + i * 0.79;
    cuad([x, 9.14, 3.05], [x + 0.05, 9.14, 3.05], [x + 0.05, 9.52, 5], [x, 9.52, 5], 'metal', 0x3b3d3f);
    cuad([x, 9.14, 6.95], [x + 0.05, 9.14, 6.95], [x + 0.05, 9.52, 5], [x, 9.52, 5], 'metal', 0x3b3d3f);
  }

  // rooftop equipment
  caja(1.2, 2.5, HR, 9.75, 14, 15.1, 'metal', 0x9a9d9e);
  caja(3.0, 4.3, HR, 9.75, 14, 15.1, 'metal', 0x9a9d9e);

  // back facade: service door and high windows
  rejilla(0.7, 7.8, 4.7, 6.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF - 0.07, {vidrio: VIDOSC, marco: MARCO, nx: 2, saliente: 0.06});
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VIDOSC, marco: MARCO, nx: 2, saliente: 0});
  }, {margenX: 0.35, margenY: 0.1});
  pano('fondo', 1.0, 2.1, 0, 2.3, ZF, 'metal', 0x4c4f52);
}
