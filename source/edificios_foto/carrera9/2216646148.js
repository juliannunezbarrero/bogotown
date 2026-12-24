// Supuesto: las marcas rojas caen a caballo entre dos casas; se modela la de ladrillo con marcos verde azulado.
export const medidas = { ancho: 6.0, fondo: 18.6, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LAD2 = 0x6f4638, SID = 0xa86a3c, SIDO = 0x7d4c2b;
  const BANDA = 0x7a4a3c, TEAL = 0x3f7f80, TEALC = 0x8fb9b8, VID = 0x53666b;
  const GRIS = 0x9a958c, CREMA = 0xcfc4a0, MURO = 0xa39a8c;
  const F = -0.6; // plano de los pisos superiores en voladizo

  // ---------- Volúmenes ----------
  caja(0, 6, 0, 2.6, 0, 15, 'ladrillo', LAD);
  caja(0, 6, 2.6, 5.35, F, 15, 'ladrillo', LAD);
  caja(0, 6, 5.35, 5.65, F - 0.05, 15, 'concreto', BANDA);
  caja(0, 6, 5.65, 7.85, F, 15, 'liso', SID);
  caja(0, 6, 7.85, 8.0, F, 15, 'concreto', GRIS);
  caja(0, 6, 2.5, 2.62, F, 0, 'concreto', 0x8a6a58);

  // medianeras laterales revocadas
  pano('izq', 0.02, 15, 0, 7.98, 0, 'concreto', MURO);
  pano('der', 0.02, 15, 0, 7.98, 6, 'concreto', MURO);

  // antepecho de ladrillo oscuro y muretes de cubierta
  caja(0, 6, 7.8, 8.6, F - 0.06, F + 0.14, 'ladrillo', LAD2);
  caja(0, 6, 8.6, 8.66, F - 0.09, F + 0.17, 'concreto', 0x8b6f60);
  caja(0, 0.14, 8.0, 8.6, F + 0.14, 15, 'ladrillo', LAD);
  caja(5.86, 6, 8.0, 8.6, F + 0.14, 15, 'ladrillo', LAD);
  caja(0.14, 5.86, 8.0, 8.6, 14.86, 15, 'ladrillo', LAD);
  techo(0.14, 5.86, 7, 14.86, 8.02, 'concreto', 0x8d8a84);

  // patio posterior
  caja(0, 0.15, 0, 2.6, 15, 18.6, 'ladrillo', LAD);
  caja(5.85, 6, 0, 2.6, 15, 18.6, 'ladrillo', LAD);
  caja(0.15, 5.85, 0, 2.6, 18.45, 18.6, 'ladrillo', LAD);
  caja(0.15, 5.85, 0, 0.06, 15, 18.45, 'concreto', GRIS);

  // ---------- Revestimiento horizontal del tercer piso ----------
  for (let i = 0; i < 13; i++) {
    const y = 5.72 + i * 0.165;
    const tramos = (y > 6.2 && y < 7.62) ? [[0, 0.33], [2.72, 3.13], [5.72, 6]] : [[0, 6]];
    for (const t of tramos) caja(t[0], t[1], y, y + 0.035, F - 0.025, F, 'liso', SIDO);
  }

  // ---------- Ventanas pisos 2 y 3 ----------
  const vent = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: TEAL, grosor: 0.07, saliente: 0.07, nx: nx, ny: 1});
    // montante superior
    caja(a0 + 0.05, a1 - 0.05, y1 - 0.36, y1 - 0.31, F - 0.05, F, 'metal', TEAL);
  };
  vent(0.55, 2.5, 3.95, 5.05, 4);
  vent(3.45, 5.35, 3.95, 5.05, 4);
  vent(0.35, 2.7, 6.28, 7.55, 3);
  vent(3.15, 5.7, 6.28, 7.55, 3);
  caja(0.5, 2.55, 3.87, 3.95, F - 0.09, F, 'ladrillo', LAD2);
  caja(3.4, 5.4, 3.87, 3.95, F - 0.09, F, 'ladrillo', LAD2);

  // ---------- Planta baja ----------
  // machones de ladrillo bajo el voladizo
  caja(0, 0.4, 0, 2.5, -0.2, 0, 'ladrillo', LAD);
  caja(2.8, 3.3, 0, 2.5, -0.2, 0, 'ladrillo', LAD);
  caja(5.4, 6, 0, 2.5, -0.2, 0, 'ladrillo', LAD);
  caja(0, 6, 0, 0.12, -0.22, 0, 'concreto', 0x85786c);

  // reja de rombos
  const rombos = (a0, a1, y0, y1, nx, ny, z, col) => {
    const g = 0.022;
    rejilla(a0, a1, y0, y1, nx, ny, (x0, x1, b0, b1) => {
      cuad([x0 - g, b0, z], [x0 + g, b0, z], [x1 + g, b1, z], [x1 - g, b1, z], 'metal', col);
      cuad([x1 - g, b0, z], [x1 + g, b0, z], [x0 + g, b1, z], [x0 - g, b1, z], 'metal', col);
    }, {margenX: 0, margenY: 0});
  };

  // puerta peatonal
  caja(0.52, 1.22, 0.1, 2.25, -0.05, 0, 'metal', TEAL);
  pano('frente', 0.62, 1.12, 1.2, 2.12, -0.06, 'vidrio', VID);
  for (let i = 0; i < 4; i++) caja(0.66 + i * 0.125, 0.69 + i * 0.125, 0.2, 2.12, -0.08, -0.05, 'metal', TEALC);

  // ventana enrejada
  ventana('frente', 1.42, 2.7, 0.95, 2.25, 0, {vidrio: VID, marco: TEAL, nx: 2, ny: 1});
  rombos(1.49, 2.63, 1.02, 2.18, 5, 5, -0.075, TEALC);
  caja(1.37, 2.75, 0.87, 0.95, -0.1, 0, 'concreto', 0x8b6f60);

  // portón de garaje: lámina abajo, reja de rombos arriba
  caja(3.38, 5.32, 0.05, 2.35, -0.05, 0, 'metal', TEAL);
  pano('frente', 3.46, 5.24, 1.15, 2.27, -0.06, 'vidrio', VID);
  rombos(3.46, 5.24, 1.15, 2.27, 8, 5, -0.075, TEALC);
  for (let i = 0; i < 12; i++) {
    const x = 3.46 + i * 0.15;
    caja(x, x + 0.07, 0.14, 1.1, -0.075, -0.05, 'metal', TEALC);
  }
  for (const x of [3.38, 4.0, 4.65, 5.26]) caja(x, x + 0.06, 0.05, 2.35, -0.1, -0.05, 'metal', TEAL);
  caja(3.38, 5.32, 1.09, 1.16, -0.1, -0.05, 'metal', TEAL);

  // número y contador
  caja(0.1, 0.32, 1.65, 1.85, -0.225, -0.2, 'liso', 0xe4e0d4);
  caja(5.55, 5.85, 1.2, 1.65, -0.26, -0.2, 'metal', 0x9b9d9a);

  // ---------- Cuarto piso: mirador acristalado (derecha) ----------
  const X0 = 3.0, Z1 = 3.5, Y0 = 8.6, Y1 = 10.62;
  caja(X0, 6, 8.0, Y0 + 0.06, F + 0.1, Z1, 'ladrillo', LAD2);
  caja(X0 + 0.04, 5.96, Y0, Y1, F + 0.08, Z1, 'vidrio', 0x8fa5ab);
  // cortinas claras tras los paños
  for (let i = 0; i < 5; i++) {
    const w = (6 - X0) / 5, a = X0 + i * w;
    pano('frente', a + 0.1, a + w * 0.55, Y0 + 0.12, Y1 - 0.5, F + 0.07, 'vidrio', 0xb9c4c4);
  }
  for (let i = 0; i <= 5; i++) {
    const x = X0 + i * (6 - X0 - 0.07) / 5;
    caja(x, x + 0.07, Y0, Y1, F, F + 0.1, 'metal', TEALC);
  }
  for (const y of [Y0 + 0.05, Y1 - 0.45, Y1 - 0.07]) {
    caja(X0, 6, y, y + 0.07, F, F + 0.1, 'metal', TEALC);
    caja(X0, X0 + 0.06, y, y + 0.07, F, Z1, 'metal', TEALC);
    caja(5.94, 6, y, y + 0.07, F, Z1, 'metal', TEALC);
  }
  for (let i = 1; i <= 4; i++) {
    const z = F + i * (Z1 - F - 0.07) / 4;
    caja(X0, X0 + 0.06, Y0, Y1, z, z + 0.07, 'metal', TEALC);
    caja(5.94, 6, Y0, Y1, z, z + 0.07, 'metal', TEALC);
  }
  caja(X0 - 0.05, 6, Y1, 10.72, F - 0.1, Z1 + 0.05, 'metal', 0x7f9696);

  // ---------- Terraza cubierta (izquierda) ----------
  techo(0.14, X0, F + 0.14, Z1, 8.02, 'concreto', 0x94705c);
  caja(0, 0.28, 8.6, 10.2, F, F + 0.3, 'ladrillo', LAD);
  caja(0, 0.12, 8.6, 10.1, F + 0.3, Z1, 'ladrillo', LAD);
  // baranda ornamental
  baranda('frente', 0.28, X0, 8.66, F + 0.04, {alto: 0.55, color: CREMA, cada: 0.22});
  rombos(0.28, X0, 8.7, 9.18, 12, 2, F + 0.03, CREMA);
  // cubierta de teja plástica amarillenta
  inclinado(0, X0, 10.2, F - 0.12, 10.62, Z1, 'liso', 0xc4a765);
  caja(0, X0, 10.1, 10.2, F - 0.04, F + 0.05, 'metal', 0x6a5a40);
  for (let i = 0; i <= 12; i++) {
    const x = 0.02 + i * 0.243;
    cuad([x, 10.215, F - 0.12], [x + 0.05, 10.215, F - 0.12], [x + 0.05, 10.64, Z1], [x, 10.64, Z1], 'liso', 0x9a8048);
  }
  caja(X0 - 0.08, X0, 8.6, 10.2, F, F + 0.08, 'metal', 0x6a5a40);

  // cuarto posterior de la azotea
  caja(0, 6, 8.0, 10.6, Z1, 7, 'ladrillo', 0x9b6a50);
  caja(0, 6, 10.6, 10.8, Z1, 7.1, 'metal', 0x85827b);
  ventana('frente', 1.4, 2.7, 8.95, 10.0, Z1, {vidrio: VID, marco: TEAL, nx: 2});
  caja(0.4, 1.15, 8.02, 10.0, Z1 - 0.05, Z1, 'metal', TEAL);
  ventana('fondo', 0.8, 2.4, 9.0, 10.1, 7, {vidrio: VID, marco: TEAL, nx: 2});
  caja(3.8, 4.6, 8.02, 10.05, 7, 7.05, 'metal', TEAL);

  // tanque de agua
  caja(4.2, 5.4, 8.0, 8.25, 10, 11.2, 'concreto', GRIS);
  caja(4.3, 5.3, 8.25, 9.35, 10.1, 11.1, 'liso', 0x3b4a55);

  // ---------- Fachada posterior ----------
  for (const y of [3.75, 6.3]) {
    ventana('fondo', 0.6, 2.4, y, y + 1.2, 15, {vidrio: VID, marco: TEAL, nx: 3});
    ventana('fondo', 3.6, 5.4, y, y + 1.2, 15, {vidrio: VID, marco: TEAL, nx: 3});
  }
  ventana('fondo', 0.6, 2.4, 1.0, 2.2, 15, {vidrio: VID, marco: TEAL, nx: 3});
  caja(3.9, 4.8, 0.06, 2.15, 15, 15.05, 'metal', TEAL);

  // bajante en el borde derecho
  caja(5.9, 5.98, 2.6, 8.6, F - 0.1, F, 'metal', 0x6d6a66);
}
