export const medidas = { ancho: 15.6, fondo: 26.6, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9654b, LAD2 = 0x965640, CON = 0xb9ad98, TEAL = 0x5d9f97, VID = 0x67828f;
  const MARCO = 0xc3d0cd, GRIS = 0xb4b8b6, OSC = 0x2c2826;
  const X0 = 4.8, X1 = 15.5, ZB = 1.2, ZF = 26.5;
  const YB = 4.6, H = 3.1, N = 6, YT = YB + N * H; // 23.2

  // ---- Main volumes ----
  caja(X0, X1, 0, YT, ZB, ZF, 'ladrillo', LAD);
  caja(X0, X1, 0, YB, 0.25, ZB, 'ladrillo', LAD);
  caja(X0, X1, YB, YT, 0, ZB, 'vidrio', TEAL);
  caja(X0, X1, YB - 0.14, YB, -0.05, ZB, 'metal', GRIS);

  // ---- Glass curtain wall with side returns ----
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    ventana('frente', X0, X1, y + 0.02, y + 0.98, 0, {vidrio: TEAL, marco: 0x8dbdb5, grosor: 0.05, saliente: 0.04, nx: 7, ny: 1});
    ventana('frente', X0, X1, y + 1.0, y + H - 0.02, 0, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 7, ny: 2});
    ventana('izq', 0.04, ZB - 0.04, y + 0.02, y + 0.98, X0, {vidrio: TEAL, marco: 0x8dbdb5, grosor: 0.05, saliente: 0.04});
    ventana('izq', 0.04, ZB - 0.04, y + 1.0, y + H - 0.02, X0, {vidrio: 0x3f5660, marco: MARCO, grosor: 0.06, saliente: 0.05, ny: 2});
    ventana('der', 0.04, ZB - 0.04, y + 0.02, y + 0.98, X1, {vidrio: TEAL, marco: 0x8dbdb5, grosor: 0.05, saliente: 0.04});
    ventana('der', 0.04, ZB - 0.04, y + 1.0, y + H - 0.02, X1, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, ny: 2});
  }

  // ---- Louvres helper ----
  function persiana(cara, a0, a1, y0, y1, p) {
    const n = 6, s = (y1 - y0) / n;
    if (cara === 'frente') {
      caja(a0, a1, y0, y1, p - 0.03, p + 0.05, 'metal', 0x858988);
      for (let k = 0; k < n; k++) caja(a0, a1, y0 + k * s + s * 0.35, y0 + (k + 1) * s, p - 0.08, p, 'metal', 0xc2c5c2);
    } else {
      caja(p - 0.03, p + 0.05, y0, y1, a0, a1, 'metal', 0x858988);
      for (let k = 0; k < n; k++) caja(p - 0.08, p, y0 + k * s + s * 0.35, y0 + (k + 1) * s, a0, a1, 'metal', 0xc2c5c2);
    }
  }

  // ---- Brick base, main street ----
  persiana('frente', 5.5, 9.6, 0.75, 1.55, 0.25);
  persiana('frente', 10.4, 14.7, 0.75, 1.55, 0.25);
  ventana('frente', 5.9, 9.6, 2.0, 4.1, 0.25, {vidrio: 0x4d6670, marco: GRIS, nx: 4, ny: 2});
  ventana('frente', 10.4, 14.7, 2.0, 4.1, 0.25, {vidrio: 0x4d6670, marco: GRIS, nx: 4, ny: 2});

  // Brick planter along the front
  caja(X0, X1, 0, 0.55, -1.2, 0.25, 'ladrillo', LAD2);
  caja(X0 + 0.15, X1 - 0.15, 0.55, 0.8, -1.05, 0.12, 'liso', 0x4d6b34);

  // ---- Left side facade ----
  persiana('izq', 0.8, 6.4, 0.75, 1.55, X0);
  ventana('izq', 0.7, 6.7, 1.9, 4.2, X0, {vidrio: 0x4d6670, marco: GRIS, nx: 5, ny: 3});
  ventana('izq', 4.0, 6.7, 5.4, 7.2, X0, {vidrio: 0x4d6670, marco: GRIS, nx: 3, ny: 2});
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    ventana('izq', 8.8, 18.8, y + 0.95, y + 2.75, X0, {vidrio: 0x7b939e, marco: 0xd0d2cc, nx: 6, ny: 2});
    caja(X0 - 0.08, X0, y + 0.83, y + 0.95, 8.7, 18.9, 'ladrillo', LAD2);
    ventana('izq', 21.4, 23.8, y + 0.95, y + 2.75, X0, {vidrio: 0x7b939e, marco: 0xd0d2cc, nx: 2, ny: 2});
    caja(X0 - 0.08, X0, y + 0.83, y + 0.95, 21.3, 23.9, 'ladrillo', LAD2);
  }

  // ---- Low gate volume on the left, set back from the street ----
  caja(0.05, X0, 0, 5.0, 7.6, 20, 'ladrillo', LAD2);
  caja(0.05, 0.9, 0, 3.9, 7.0, 7.6, 'ladrillo', LAD);
  caja(4.3, X0, 0, 3.9, 7.0, 7.6, 'ladrillo', LAD);
  caja(0.05, X0, 3.9, 5.1, 6.8, 7.65, 'concreto', CON);
  caja(0.9, 4.3, 0, 3.9, 7.5, 7.6, 'metal', OSC);
  for (let k = 0; k <= 8; k++) {
    const x = 0.9 + k * 0.4125;
    caja(x, x + 0.06, 0, 3.9, 7.44, 7.5, 'metal', 0x463d38);
  }
  caja(0.9, 4.3, 2.55, 2.65, 7.42, 7.5, 'metal', 0x463d38);
  aviso('frente', 2.8, 3.3, 1.5, 1.9, 7.41, 'P', {fondo: 0xd8b32c, tinta: 0x222222});
  // Terrace above the gate
  caja(0.05, 2.7, 5.0, 6.5, 10, 15, 'ladrillo', LAD);
  caja(0.05, 2.8, 6.5, 6.62, 9.9, 15.1, 'concreto', CON);
  baranda('frente', 0.1, X0 - 0.05, 5.1, 7.2, {alto: 0.95, color: 0x3a3a3a, cada: 0.3});
  techo(0.1, X0, 15.1, 19.9, 5.02, 'concreto', 0x8f8a80);
  ventana('fondo', 1.0, 3.8, 1.2, 2.8, 20, {vidrio: 0x5b707a, marco: GRIS, nx: 2});

  // ---- Right side: mostly blank brick, one column of windows ----
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    ventana('der', 9.5, 12.5, y + 0.95, y + 2.65, X1, {vidrio: 0x7b939e, marco: 0xd0d2cc, nx: 2, ny: 2});
    ventana('der', 18.5, 21.5, y + 0.95, y + 2.65, X1, {vidrio: 0x7b939e, marco: 0xd0d2cc, nx: 2, ny: 2});
  }

  // ---- Back ----
  rejilla(X0 + 0.6, X1 - 0.6, YB, YT, 3, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0 + 0.95, y0 + 2.7, ZF, {vidrio: 0x7b939e, marco: 0xd0d2cc, nx: 3, ny: 2});
  }, {margenX: 0, margenY: 0});
  caja(6.0, 7.2, 0, 2.3, ZF, ZF + 0.06, 'metal', 0x55504b);
  ventana('fondo', 8.6, 14.2, 1.4, 3.4, ZF, {vidrio: 0x5b707a, marco: GRIS, nx: 4});

  // ---- Roof, parapets and rooftop volumes ----
  techo(X0 + 0.25, X1 - 0.25, 0.25, ZF - 0.25, YT + 0.02, 'concreto', 0x8f8c85);
  caja(X0, X0 + 0.25, YT, YT + 0.6, ZB, ZF, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, YT, YT + 0.6, ZB, ZF, 'ladrillo', LAD);
  caja(X0 + 0.25, X1 - 0.25, YT, YT + 0.6, ZF - 0.25, ZF, 'ladrillo', LAD);
  caja(X0 - 0.04, X0 + 0.29, YT + 0.6, YT + 0.7, ZB, ZF, 'concreto', CON);
  caja(X1 - 0.29, X1 + 0.04, YT + 0.6, YT + 0.7, ZB, ZF, 'concreto', CON);
  caja(X0 + 0.29, X1 - 0.29, YT + 0.6, YT + 0.7, ZF - 0.29, ZF + 0.04, 'concreto', CON);
  // Glazed crown of the curtain wall
  caja(X0, X1, YT, YT + 0.6, 0, 0.12, 'vidrio', TEAL);
  caja(X0, X0 + 0.12, YT, YT + 0.6, 0.12, ZB, 'vidrio', TEAL);
  caja(X1 - 0.12, X1, YT, YT + 0.6, 0.12, ZB, 'vidrio', TEAL);
  caja(X0, X1, YT + 0.6, YT + 0.7, -0.05, 0.17, 'metal', MARCO);
  // Stair and lift housing
  caja(9.2, 13.6, YT, 25.4, 13, 18.5, 'ladrillo', LAD2);
  caja(9.1, 13.7, 25.4, 25.55, 12.9, 18.6, 'concreto', CON);
  caja(10.0, 10.9, YT, YT + 2.0, 12.94, 13, 'metal', 0x6b6e6e);
  caja(6.6, 8.2, YT, YT + 1.1, 20, 22, 'metal', 0x9b9f9e);
}
