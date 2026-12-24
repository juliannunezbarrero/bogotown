export const medidas = { ancho: 24.3, fondo: 18, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e8, BLANCO2 = 0xd9dbdc, BEIGE = 0xb0a78f, AZUL = 0x14285a;
  const GRIS = 0x8b8d8e, OSCURO = 0x3a3d42, MARCO = 0xb9bdc0, ZOCALO = 0x8f8f8c;
  const X0 = 0.3, XB = 6.2, XR = 24.15, XM = 22.6, XT = 21.35;
  const ZR = 3.0, ZC = 4.65, ZS = 9.0, ZF = 17.9;

  // ---------- massing ----------
  caja(X0, XB, 0, 5.2, 0, ZR, 'liso', BLANCO);        // front left block
  caja(X0, XM, 0, 5.2, ZR, ZS, 'liso', BLANCO);       // main hall behind the recess
  caja(XB, XR, 3.7, 5.1, 0, ZR, 'liso', BLANCO);      // deep canopy over entrance
  caja(XM, XR, 3.7, 5.1, ZR, ZC, 'liso', BLANCO);     // canopy return, right end
  caja(X0, XM, 0, 4.2, ZS, 12.5, 'liso', BLANCO2);    // lower rear volume
  caja(X0, XT, 0, 4.2, 12.5, ZF, 'liso', BLANCO2);

  // right end wall and slender column under the canopy
  caja(23.9, XR, 0, 3.7, 0.6, ZC, 'liso', BLANCO);
  caja(XM, 23.9, 0, 3.7, 4.45, ZC, 'liso', BLANCO2);
  caja(14.15, 14.45, 0, 3.7, 0.25, 0.55, 'liso', BLANCO);

  // ---------- parapets ----------
  caja(X0, XB, 5.2, 5.8, 0, 0.2, 'liso', BLANCO);
  caja(X0, X0 + 0.2, 5.2, 5.8, 0.2, ZS, 'liso', BLANCO);
  caja(XB - 0.2, XB, 5.2, 5.8, 0.2, ZR, 'liso', BLANCO);
  caja(XB, XR, 5.1, 5.5, 0, 0.2, 'liso', BLANCO);
  caja(XR - 0.2, XR, 5.1, 5.5, 0.2, ZC, 'liso', BLANCO);
  caja(XM, XR - 0.2, 5.1, 5.5, ZC - 0.2, ZC, 'liso', BLANCO);
  caja(XM - 0.2, XM, 5.2, 5.5, ZC, ZS, 'liso', BLANCO);
  caja(X0 + 0.2, XM - 0.2, 5.2, 5.5, ZS - 0.2, ZS, 'liso', BLANCO);
  // rear, lower parapet with the dark roof edge showing above it
  caja(X0, X0 + 0.2, 4.2, 4.5, ZS, ZF, 'liso', BLANCO);
  caja(X0 + 0.2, XT, 4.2, 4.5, ZF - 0.2, ZF, 'liso', BLANCO2);
  caja(XT - 0.2, XT, 4.2, 4.5, 12.5, ZF - 0.2, 'liso', BLANCO2);
  caja(XM - 0.2, XM, 4.2, 4.5, ZS, 12.5, 'liso', BLANCO2);
  caja(X0 + 0.25, X0 + 0.45, 4.2, 4.85, ZS, ZF - 0.25, 'metal', OSCURO);

  // ---------- roof surfaces ----------
  techo(X0 + 0.2, XB - 0.2, 0.2, ZR, 5.22, 'concreto', GRIS);
  techo(X0 + 0.2, XM - 0.2, ZR, ZS - 0.2, 5.22, 'concreto', GRIS);
  techo(XB, XR - 0.2, 0.2, ZR, 5.12, 'concreto', GRIS);
  techo(XM, XR - 0.2, ZR, ZC - 0.2, 5.12, 'concreto', GRIS);
  techo(X0 + 0.45, XM - 0.2, ZS, 12.5, 4.22, 'concreto', 0x7d7f80);
  techo(X0 + 0.45, XT - 0.2, 12.5, ZF - 0.2, 4.22, 'concreto', 0x7d7f80);
  // rooftop equipment, kept below the parapet line
  caja(9.0, 10.2, 5.2, 5.75, 6.2, 7.2, 'metal', 0xb4b6b5);
  caja(11.0, 12.2, 5.2, 5.75, 6.2, 7.2, 'metal', 0xb4b6b5);
  caja(15.0, 16.6, 4.2, 5.0, 13.5, 14.7, 'metal', 0xa9acab);
  // skylights on the rear roof
  for (let i = 0; i < 3; i++) {
    const x = 3 + i * 3.6;
    caja(x, x + 1.6, 4.2, 4.4, 11, 14.5, 'vidrio', 0x7f929a);
  }

  // ---------- blue BBVA fascia ----------
  caja(0.55, XR, 3.95, 4.75, -0.28, 0, 'liso', AZUL);
  caja(0.55, XR, 3.89, 3.95, -0.3, 0, 'metal', 0xc4c8cc);
  caja(0.55, XR, 4.75, 4.8, -0.3, 0, 'metal', 0xc4c8cc);
  const letreros = [3.1, 12.3, 21.2];
  for (let i = 0; i < letreros.length; i++) {
    aviso('frente', letreros[i] - 1.15, letreros[i] + 1.15, 4.02, 4.68, -0.3, 'BBVA', {fondo: AZUL, tinta: 0xffffff});
  }

  // ---------- front left block: large shop window ----------
  ventana('frente', 1.5, 4.7, 0.15, 2.7, 0, {vidrio: 0x829a98, marco: MARCO, grosor: 0.08, nx: 2, ny: 1});
  caja(X0, 1.4, 0, 0.12, -0.03, 0, 'concreto', ZOCALO);
  caja(4.8, XB, 0, 0.12, -0.03, 0, 'concreto', ZOCALO);

  // ---------- recessed entrance front ----------
  // blue portal around the glazed doors
  caja(7.2, 7.45, 0, 3.05, ZR - 0.15, ZR, 'liso', AZUL);
  caja(10.25, 10.5, 0, 3.05, ZR - 0.15, ZR, 'liso', AZUL);
  caja(7.45, 10.25, 2.6, 3.05, ZR - 0.15, ZR, 'liso', AZUL);
  aviso('frente', 8.1, 9.6, 2.66, 2.99, ZR - 0.17, 'BBVA', {fondo: AZUL, tinta: 0xffffff});
  ventana('frente', 7.45, 10.25, 0.03, 2.6, ZR, {vidrio: 0x3b4c58, marco: 0x9da3a8, grosor: 0.07, nx: 4, ny: 1});
  caja(8.78, 8.81, 0.9, 1.5, ZR - 0.12, ZR, 'metal', 0xd5d8da);
  caja(8.89, 8.92, 0.9, 1.5, ZR - 0.12, ZR, 'metal', 0xd5d8da);
  // banking hall windows
  ventana('frente', 11.5, 13.9, 0.3, 2.8, ZR, {vidrio: 0x6f858a, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 14.3, 16.3, 0.3, 2.8, ZR, {vidrio: 0x6f858a, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 17.6, 20.8, 0.3, 2.8, ZR, {vidrio: 0x5c7076, marco: MARCO, nx: 3, ny: 1});
  // recess skirting
  const zoc = [[XB, 7.2], [10.5, XM]];
  for (let i = 0; i < zoc.length; i++) {
    caja(zoc[i][0], zoc[i][1], 0, 0.15, ZR - 0.03, ZR, 'concreto', ZOCALO);
  }
  // recessed lights on the canopy soffit
  for (let i = 0; i < 6; i++) {
    const x = 7.6 + i * 2.9;
    caja(x, x + 0.4, 3.66, 3.7, 1.3, 1.7, 'liso', 0xf7f4e6);
  }

  // ---------- left party wall: beige lower band ----------
  pano('izq', 0.12, ZF, 0, 2.1, X0 - 0.02, 'liso', BEIGE);
  // metal copings along the visible parapets
  caja(X0 - 0.03, X0 + 0.2, 5.76, 5.8, 0, ZS, 'liso', 0xc9cbcc);
  caja(X0 + 0.2, XB, 5.76, 5.8, -0.03, 0.2, 'liso', 0xc9cbcc);

  // ---------- right side and back (inferred) ----------
  pano('der', ZC, 12.5, 0, 0.5, XM + 0.02, 'liso', BEIGE);
  ventana('der', 6.0, 7.6, 2.2, 3.0, XM, {vidrio: 0x55656c, marco: MARCO, nx: 2});
  pano('fondo', X0, XT, 0, 0.5, ZF + 0.02, 'liso', BEIGE);
  rejilla(3, 18, 2.3, 3.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x55656c, marco: MARCO, nx: 2});
  }, {margenX: 1.1, margenY: 0});
  caja(19.0, 20.0, 0, 2.15, ZF, ZF + 0.05, 'metal', 0x6d7173);
}
