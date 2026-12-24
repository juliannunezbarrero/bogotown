export const medidas = { ancho: 16.5, fondo: 12, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e5e3, BL2 = 0xcfd2d1, VERDE = 0x86c04a, VERDE2 = 0x6fa63b;
  const GRIS = 0x85888a, OSC = 0x3b3f40, VID = 0x46554f, MARCO = 0xe8e9e6;
  const X0 = 0.1, X1 = 16.3, YP = 3.2, YR = 6.0, H = 7.0;

  // ---------- Ground floor volumes ----------
  caja(X0, 4.2, 0, YP, 0.2, 2.2, 'liso', BL);            // left bay with shutters
  caja(4.2, 7.2, 0, YP, 1.4, 2.2, 'liso', BL);           // recessed entrance
  caja(7.2, 13.3, 0, YP, 1.4, 12, 'liso', BL);
  caja(10.2, 13.3, 0, YP, 0, 1.4, 'liso', BL);           // forward white volume
  caja(13.3, X1, 0, YP, 2.6, 12, 'liso', BL2);           // behind the fence
  caja(X1 - 0.2, X1, 0, YP, 0.1, 2.6, 'liso', BL);       // right party wall
  caja(X0, 7.2, 0, YP, 7.4, 12, 'liso', BL2);            // rear wing

  // ---------- Upper floor volumes ----------
  caja(X0, X1, YP, YR, 0.1, 2.2, 'liso', BL);
  caja(7.2, X1, YP, YR, 2.2, 12, 'liso', BL);
  caja(X0, 7.2, YP, YR, 7.4, 12, 'liso', BL2);

  // Projecting white window band
  caja(X0, 10.7, YP, 5.6, -0.25, 0.1, 'liso', BL);
  caja(X0, 10.8, 5.6, 5.76, -0.5, 0.1, 'liso', 0xf0f0ee);
  caja(X0, 10.7, YP - 0.06, YP + 0.06, -0.3, 0.1, 'liso', 0xbfc3c3);
  caja(X0, 10.7, 3.84, 3.92, -0.31, -0.25, 'liso', 0xf0f0ee);

  // Three large windows, small lights at the bottom
  const grandes = [[0.45, 2.35], [3.0, 6.3], [6.95, 9.85]];
  for (let i = 0; i < 3; i++) {
    const a = grandes[i][0], b = grandes[i][1];
    ventana('frente', a, b, 4.32, 5.4, -0.25, {vidrio: VID, marco: OSC, grosor: 0.06});
    ventana('frente', a, b, 3.95, 4.32, -0.25, {vidrio: 0x8e9c98, marco: MARCO, grosor: 0.05, nx: i === 0 ? 2 : 3});
  }
  // Ribbed white cladding between windows
  const ribs = [[2.38, 2.97], [6.33, 6.92], [9.9, 10.65]];
  for (const r of ribs)
    for (let k = 0; k < 10; k++)
      caja(r[0], r[1], 3.98 + k * 0.145, 4.05 + k * 0.145, -0.28, -0.25, 'liso', BL2);

  // ---------- Green fascia and vertical band ----------
  caja(X0, X1, 5.76, H, -0.05, 0.2, 'liso', VERDE);
  caja(10.7, 11.95, YP, 5.76, -0.12, 0.1, 'liso', VERDE);
  caja(X0, X1, H - 0.05, H + 0.05, -0.1, 0.25, 'metal', 0x5b6460);
  for (let i = 1; i < 14; i++) {
    const x = X0 + i * (X1 - X0) / 14;
    pano('frente', x - 0.012, x + 0.012, 5.78, H - 0.06, -0.065, 'liso', VERDE2);
  }
  pano('frente', X0, X1, 6.37, 6.395, -0.065, 'liso', VERDE2);
  // Short green returns
  caja(X0, X0 + 0.2, YR, H, 0.2, 1.2, 'liso', VERDE);
  caja(X1 - 0.2, X1, YR, H, 0.2, 1.2, 'liso', VERDE);

  // Right-hand pair of upper windows
  ventana('frente', 12.1, 13.45, 3.95, 5.6, 0.1, {vidrio: 0x4a5450, marco: OSC, nx: 2});
  ventana('frente', 13.65, 15.4, 3.95, 5.6, 0.1, {vidrio: 0x4a5450, marco: OSC, nx: 3});
  caja(12.0, 15.5, 3.85, 3.94, 0, 0.1, 'liso', 0xf0f0ee);
  caja(11.95, X1, YP - 0.05, YP + 0.08, 0, 0.1, 'liso', 0xbfc3c3);

  // ---------- Ground floor: shutters ----------
  const cort = [[0.3, 2.1], [2.3, 4.05]];
  for (const c of cort) {
    pano('frente', c[0], c[1], 0.05, 2.8, 0.18, 'metal', 0xd6d9d8);
    for (let k = 0; k < 18; k++)
      caja(c[0], c[1], 0.1 + k * 0.15, 0.15 + k * 0.15, 0.15, 0.2, 'metal', 0xc2c6c6);
    caja(c[0], c[1], 2.8, 3.02, 0.08, 0.2, 'metal', BL2);
  }

  // ---------- Recessed glass entrance ----------
  caja(4.2, 10.2, 0, 0.1, 0.3, 1.4, 'concreto', 0x9a6f60);
  ventana('frente', 4.5, 6.0, 0.15, 2.8, 1.4, {vidrio: 0xa9b7b6, marco: MARCO, nx: 2});
  ventana('frente', 6.05, 7.75, 0.12, 2.8, 1.4, {vidrio: 0x9dadac, marco: 0xb9bebe, nx: 2});
  ventana('frente', 7.8, 9.3, 0.15, 2.8, 1.4, {vidrio: 0xa9b7b6, marco: MARCO});
  caja(6.83, 6.87, 0.9, 1.5, 1.28, 1.4, 'metal', 0x6d7273);
  caja(6.93, 6.97, 0.9, 1.5, 1.28, 1.4, 'metal', 0x6d7273);
  // Poster on the glass
  caja(6.15, 6.75, 1.6, 2.5, 1.31, 1.4, 'liso', 0xf1f1f1);
  pano('frente', 6.18, 6.72, 2.1, 2.35, 1.295, 'liso', 0x55477e);

  // ---------- Forward volume with white door ----------
  caja(11.75, 11.83, 0, 2.3, -0.05, 0, 'metal', 0xaeb3b4);
  caja(12.92, 13.0, 0, 2.3, -0.05, 0, 'metal', 0xaeb3b4);
  caja(11.75, 13.0, 2.22, 2.3, -0.05, 0, 'metal', 0xaeb3b4);
  pano('frente', 11.83, 12.92, 0.03, 2.22, -0.015, 'metal', 0xcdd1d3);
  pano('frente', 12.365, 12.385, 0.03, 2.22, -0.025, 'liso', 0x8f9596);
  caja(12.44, 12.5, 1.0, 1.15, -0.06, 0, 'metal', 0x55595a);
  pano('frente', 10.2, 13.3, 0, 0.15, -0.012, 'liso', 0xa9acab);

  // ---------- Barred fence beneath the upper floor ----------
  caja(13.3, X1 - 0.2, 0, 0.2, 0.15, 0.3, 'concreto', 0x9c9890);
  caja(13.3, X1 - 0.2, 2.1, 2.18, 0.18, 0.26, 'metal', 0x695b4b);
  caja(13.3, X1 - 0.2, 0.4, 0.46, 0.18, 0.26, 'metal', 0x695b4b);
  for (let i = 0; i < 20; i++) {
    const x = 13.34 + i * 0.142;
    caja(x, x + 0.06, 0.2, 2.25, 0.19, 0.25, 'metal', 0x7c6c58);
  }
  pano('frente', 13.4, 16.0, 0.05, 2.6, 2.58, 'liso', 0x4d4b47);

  // ---------- Roof ----------
  techo(X0, 7.2, 0.2, 2.2, YR + 0.015, 'concreto', GRIS);
  techo(7.2, X1, 0.2, 12, YR + 0.015, 'concreto', GRIS);
  techo(X0, 7.2, 7.4, 12, YR + 0.015, 'concreto', GRIS);
  const YB = 6.4;
  caja(X0, X1, YR, YB, 11.8, 12, 'liso', BL2);
  caja(X1 - 0.2, X1, YR, YB, 1.2, 11.8, 'liso', BL2);
  caja(X0, X0 + 0.2, YR, YB, 1.2, 2.2, 'liso', BL2);
  caja(X0, X0 + 0.2, YR, YB, 7.4, 11.8, 'liso', BL2);
  caja(X0 + 0.2, 7.2, YR, YB, 2.0, 2.2, 'liso', BL2);
  caja(X0 + 0.2, 7.2, YR, YB, 7.4, 7.6, 'liso', BL2);
  caja(7.2, 7.4, YR, YB, 2.0, 7.6, 'liso', BL2);
  // Skylight and rooftop unit
  caja(10, 12, YR, 6.3, 5, 7, 'metal', 0xa3a8a9);
  techo(10.1, 11.9, 5.1, 6.9, 6.315, 'vidrio', 0x7f9396);
  caja(13.6, 14.6, YR, 6.75, 8.6, 9.5, 'metal', 0xb4b8b8);

  // ---------- Courtyard faces ----------
  for (let f = 0; f < 2; f++) {
    const y0 = f === 0 ? 1.0 : 4.1, y1 = f === 0 ? 2.4 : 5.4;
    ventana('fondo', 1.2, 3.0, y0, y1, 2.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 4.2, 6.0, y0, y1, 2.2, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 1.2, 3.0, y0, y1, 7.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 4.2, 6.0, y0, y1, 7.4, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 3.6, 6.0, y0, y1, 7.2, {vidrio: VID, marco: MARCO, nx: 3});
  }

  // ---------- Back facade (inferred), set flush to stay inside the lot ----------
  rejilla(0.8, 15.6, 4.0, 5.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 11.99, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.01});
  }, {margenX: 0.5, margenY: 0});
  rejilla(0.8, 15.6, 1.1, 2.4, 5, 1, (a0, a1, y0, y1, i) => {
    if (i !== 2) ventana('fondo', a0, a1, y0, y1, 11.99, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.01});
  }, {margenX: 0.7, margenY: 0});
}
