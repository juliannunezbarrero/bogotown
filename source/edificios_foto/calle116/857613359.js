export const medidas = { ancho: 9, fondo: 23, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x8d857a, LADO = 0x877f75, CLARO = 0xb3aa9c, JUNTA = 0x6f695f;
  const MARCO = 0x1f2426, VID = 0x74838a, VIDPB = 0x829089, AMARILLO = 0xe9e02c;
  const H = 11.6, ROOF = 11.0;
  const L = 0.85, R = 8.35, P = 0.2, ZB = 22.9;
  const cw = (R - L) / 6;
  const X = i => L + cw * i;

  // ---------- main volume ----------
  caja(0.03, 9, 0, ROOF, P + 0.01, ZB, 'liso', LADO);

  // ---------- front portal frame, projecting around the glazing ----------
  caja(0.03, L, 0, H, 0.02, P + 0.01, 'liso', MURO);
  caja(R, 9, 0, H, 0.02, P + 0.01, 'liso', MURO);
  caja(L, R, 9.95, H, 0.02, P + 0.01, 'liso', MURO);

  // parapets and roof
  caja(0.03, 9, ROOF, H, P + 0.01, 0.4, 'liso', MURO);
  caja(0.03, 0.25, ROOF, H, 0.4, ZB, 'liso', LADO);
  caja(8.78, 9, ROOF, H, 0.4, ZB, 'liso', LADO);
  caja(0.25, 8.78, ROOF, H, ZB - 0.2, ZB, 'liso', LADO);
  techo(0.25, 8.78, 0.4, ZB - 0.2, ROOF + 0.02, 'concreto', 0x8f8f8b);
  // roof hatch and skylight, hidden behind the parapet
  caja(6.2, 7.8, ROOF, 11.45, 15, 17, 'concreto', 0x9a978f);
  caja(2.6, 5.0, ROOF, 11.3, 9, 12, 'metal', 0x6d7274);
  techo(2.7, 4.9, 9.1, 11.9, 11.32, 'vidrio', VID);

  // light trim around the glazing
  caja(L - 0.1, R + 0.1, 9.95, 10.08, 0, 0.05, 'liso', CLARO);
  caja(L - 0.1, L, 3.2, 9.95, 0, 0.05, 'liso', CLARO);
  caja(R, R + 0.1, 3.2, 9.95, 0, 0.05, 'liso', CLARO);

  // vertical panel joints on the front
  for (const x of [3.35, 5.85]) caja(x - 0.01, x + 0.01, 10.08, H, 0.008, 0.03, 'liso', JUNTA);

  // ---------- floor bands on the facade ----------
  caja(L, R, 3.2, 3.6, 0.08, P + 0.01, 'liso', CLARO);
  // the upper band only covers the four right-hand bays
  caja(X(2), R, 6.6, 6.95, 0.08, P + 0.01, 'liso', CLARO);
  ventana('frente', X(0), X(2), 6.6, 6.95, P, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.07, nx: 2, ny: 1});

  // ---------- curtain wall, storeys 2 and 3 ----------
  const filas = [
    [3.6, 4.3], [4.3, 4.7], [4.7, 6.25], [6.25, 6.6],
    [6.95, 7.95], [7.95, 9.4], [9.4, 9.95]
  ];
  for (const [y0, y1] of filas) {
    ventana('frente', L, R, y0, y1, P, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.07, nx: 6, ny: 1});
  }
  // stronger vertical mullions
  for (let i = 0; i <= 6; i++) {
    const x = Math.min(Math.max(X(i), L + 0.035), R - 0.035);
    caja(x - 0.035, x + 0.035, 3.6, i < 2 ? 9.95 : 6.6, 0.1, P + 0.01, 'metal', MARCO);
    if (i >= 2) caja(x - 0.035, x + 0.035, 6.95, 9.95, 0.1, P + 0.01, 'metal', MARCO);
  }
  // top-hung sashes, slightly open, on the third storey
  for (const i of [0, 2, 3, 5]) {
    const a = X(i) + 0.05, b = X(i + 1) - 0.05;
    cuad([a, 7.93, 0.12], [b, 7.93, 0.12], [b, 7.5, -0.12], [a, 7.5, -0.12], 'vidrio', 0x4d595e);
    cuad([a, 7.5, -0.12], [b, 7.5, -0.12], [b, 7.44, -0.15], [a, 7.44, -0.15], 'metal', MARCO);
  }

  // ---------- ground floor shopfront ----------
  ventana('frente', L, R, 2.6, 3.2, P, {vidrio: VIDPB, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 6, ny: 1});
  ventana('frente', X(0), X(2), 0, 2.6, P, {vidrio: VIDPB, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 2, ny: 1});
  ventana('frente', X(2), X(4), 0, 2.6, P, {vidrio: VIDPB, marco: MARCO, grosor: 0.07, saliente: 0.1, nx: 2, ny: 1});
  ventana('frente', X(4), X(6), 0, 2.6, P, {vidrio: VIDPB, marco: MARCO, grosor: 0.06, saliente: 0.08, nx: 2, ny: 1});
  // glass door handles and threshold
  caja(X(3) - 0.14, X(3) - 0.1, 0.8, 1.7, 0.09, P + 0.01, 'metal', 0xc4c8c8);
  caja(X(3) + 0.1, X(3) + 0.14, 0.8, 1.7, 0.09, P + 0.01, 'metal', 0xc4c8c8);
  caja(L, R, 0, 0.05, 0.02, P + 0.01, 'concreto', 0xa9a8a3);
  // street number
  aviso('frente', X(5) + 0.15, X(5) + 0.75, 2.2, 2.4, 0.18, '71C-50', {fondo: VIDPB, tinta: 0x1b1b1b});

  // ---------- yellow rental banners ----------
  const cartel = (a0, a1, y0, y1) => {
    const h = y1 - y0;
    caja(a0, a1, y0, y1, 0.07, P + 0.01, 'liso', AMARILLO);
    aviso('frente', a0, a1, y0 + h * 0.68, y1, 0.06, 'SE ARRIENDA', {fondo: AMARILLO, tinta: 0xc8281e});
    aviso('frente', a0, a1, y0 + h * 0.36, y0 + h * 0.68, 0.06, '500 Mts²', {fondo: AMARILLO, tinta: 0x1c1c18});
    aviso('frente', a0, a1, y0, y0 + h * 0.36, 0.06, '311 2896864', {fondo: AMARILLO, tinta: 0x1c1c18});
  };
  cartel(3.95, 6.05, 8.75, 9.8);
  cartel(3.4, 5.5, 3.55, 4.6);

  // ---------- left side: blank wall with light bands at the slabs ----------
  for (const [y0, y1] of [[3.2, 3.6], [6.5, 6.95], [9.55, 9.95]]) {
    caja(0, 0.05, y0, y1, 0.02, ZB, 'liso', CLARO);
  }
  for (let k = 1; k < 6; k++) {
    const z = k * ZB / 6;
    caja(0.015, 0.04, 0, H, z - 0.012, z + 0.012, 'liso', JUNTA);
  }

  // ---------- back: inferred, sober windows ----------
  for (const y of [4.4, 7.7]) {
    rejilla(0.9, 8.1, y, y + 1.6, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.2, margenY: 0});
  }
  ventana('fondo', 1.1, 4.4, 1.0, 2.6, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(6, 7, 0, 2.2, ZB - 0.02, ZB + 0.05, 'metal', 0x4a4d4e);
  for (const y of [3.2, 6.55]) caja(0.03, 9, y, y + 0.35, ZB - 0.02, ZB + 0.03, 'liso', CLARO);
}
