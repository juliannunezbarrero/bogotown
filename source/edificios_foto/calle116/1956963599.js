export const medidas = { ancho: 13.6, fondo: 24.9, alto: 24.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xdccd98, CREMA2 = 0xd0c08a, CLARO = 0xe6dbb0, VERDE = 0x24443a;
  const VID = 0x6f8288, VIDOSC = 0x35423f, CORT = 0x8f8d80, BLANCO = 0xd8d8cc;
  const OSC = 0x22251f, GRIS = 0x8c8c86, TEJA = 0x8a8478;
  const H = 17.4, X0 = 3.2, X1 = 13.5;

  // ---------- Volumes ----------
  // ground floor: solid on the left, recessed garages on the right
  caja(X0, 7.5, 0, 2.1, 0, 8.9, 'liso', CREMA);
  caja(7.5, X1, 0, 2.1, 1.1, 8.9, 'liso', CREMA2);
  caja(7.5, 7.75, 0, 2.1, 0, 1.1, 'liso', CREMA);
  caja(9.95, 10.5, 0, 2.1, 0, 1.1, 'liso', CREMA);
  caja(13.25, X1, 0, 2.1, 0, 1.1, 'liso', CREMA);
  // front tower
  caja(X0, X1, 2.1, H, 0, 8.9, 'liso', CREMA);
  // middle body beside the light well
  caja(X0, 10.4, 0, H, 8.9, 13.2, 'liso', CREMA);
  // rear body, one storey lower
  caja(X0, X1, 0, 14.6, 13.2, 24.8, 'liso', CREMA);
  // low left wing
  caja(0.1, X0, 0, 6.0, 1.1, 24.8, 'liso', CREMA);

  // ---------- Roofs and parapets ----------
  techo(X0, X1, 0, 8.9, H + 0.02, 'concreto', TEJA);
  techo(X0, 10.4, 8.9, 13.2, H + 0.02, 'concreto', TEJA);
  techo(X0, X1, 13.2, 24.8, 14.62, 'concreto', TEJA);
  techo(0.1, X0, 1.1, 24.8, 6.02, 'concreto', TEJA);
  caja(X0, X1, H, 17.8, 0, 0.2, 'liso', CREMA);
  caja(X0, X0 + 0.2, H, 17.8, 0.2, 13.2, 'liso', CREMA);
  caja(X1 - 0.2, X1, H, 17.8, 0.2, 8.9, 'liso', CREMA);
  caja(10.4, X1 - 0.2, H, 17.8, 8.7, 8.9, 'liso', CREMA);
  caja(10.2, 10.4, H, 17.8, 8.9, 13.2, 'liso', CREMA);
  caja(X0 + 0.2, 10.2, H, 17.8, 13.0, 13.2, 'liso', CREMA);
  caja(X0, X1, 17.8, 17.9, -0.1, 0.25, 'liso', CLARO);
  caja(X0, X1, 14.6, 15.1, 24.6, 24.8, 'liso', CREMA);
  caja(X0, X0 + 0.2, 14.6, 15.1, 13.2, 24.6, 'liso', CREMA);
  caja(X1 - 0.2, X1, 14.6, 15.1, 13.2, 24.6, 'liso', CREMA);
  caja(0.1, X0, 6.0, 6.7, 1.1, 1.3, 'liso', CREMA);
  caja(0.1, 0.3, 6.0, 6.7, 1.3, 24.8, 'liso', CREMA);
  caja(0.3, X0, 6.0, 6.7, 24.6, 24.8, 'liso', CREMA);

  // ---------- Penthouse with green trim ----------
  caja(4.7, 9.5, H, 20.0, 1.0, 6.4, 'liso', CREMA2);
  caja(4.6, 9.6, 20.0, 20.2, 0.9, 6.5, 'liso', VERDE);
  ventana('frente', 6.9, 8.4, 18.1, 19.95, 1.0, {vidrio: 0x9aa9ae, marco: 0xb5b8ae, nx: 2});
  ventana('der', 2.5, 4.2, 18.3, 19.5, 9.5, {vidrio: VID, marco: VERDE, nx: 2});
  ventana('fondo', 6, 8, 18.3, 19.5, 6.4, {vidrio: VID, marco: VERDE, nx: 2});
  // antennas and dishes
  caja(5.65, 5.72, 20.2, 24.2, 2.0, 2.07, 'metal', GRIS);
  caja(8.2, 8.26, 20.2, 21.4, 2.0, 2.06, 'metal', GRIS);
  caja(5.72, 8.2, 21.2, 21.25, 2.0, 2.05, 'metal', GRIS);
  for (let i = 0; i < 6; i++) {
    const x = 6.0 + i * 0.38;
    caja(x, x + 0.03, 21.0, 21.45, 2.0, 2.05, 'metal', GRIS);
  }
  for (const x of [4.95, 8.9]) {
    caja(x, x + 0.07, 20.2, 20.9, 1.3, 1.37, 'metal', GRIS);
    const s = x < 6 ? -1 : 1, c = x + 0.035;
    cuad([c - 0.38, 20.8 - s * 0.12, 1.28], [c + 0.3, 20.6 + s * 0.12, 1.28],
         [c + 0.38, 21.15 + s * 0.12, 1.5], [c - 0.3, 21.3 - s * 0.12, 1.5], 'metal', 0xa5a7a5);
  }

  // ---------- Main facade ----------
  // clerestory strip under the parapet
  for (const [a, b] of [[3.85, 6.3], [6.85, 9.5], [10.05, 12.4]]) {
    ventana('frente', a, b, 16.55, 17.3, 0, {vidrio: VID, marco: CLARO, nx: 3});
    caja(a - 0.08, b + 0.08, 16.42, 16.55, -0.1, 0, 'liso', CLARO);
  }
  caja(X0, X1, 16.12, 16.24, -0.06, 0, 'liso', CLARO);

  // floors 3, 4 and 5
  const pisos = [[6.95, 8.65], [10.15, 11.85], [13.25, 14.95]];
  pisos.forEach(([y0, y1], k) => {
    const marco = k === 2 ? 0xc9cbbd : VERDE;
    const vid = k === 0 ? CORT : VID;
    ventana('frente', 3.85, 6.1, y0, y1, 0, {vidrio: VID, marco, nx: 2});
    ventana('frente', 8.0, 10.15, y0, y1, 0, {vidrio: vid, marco, nx: 2});
    ventana('frente', 10.6, 13.25, y0, y1, 0, {vidrio: vid, marco, nx: 3});
    for (const [a, b] of [[3.85, 6.1], [8.0, 10.15], [10.6, 13.25]]) {
      caja(a - 0.06, b + 0.06, y0 - 0.12, y0, -0.12, 0, 'liso', k === 2 ? CLARO : VERDE);
      if (k === 0) {
        // lower dark hopper band, light blinds above
        pano('frente', a + 0.08, b - 0.08, y0 + 0.08, y0 + 0.5, -0.03, 'vidrio', VIDOSC);
      }
    }
  });

  // second floor: left window and projecting bay
  ventana('frente', 3.55, 6.0, 3.55, 5.2, 0, {vidrio: CORT, marco: 0x4a463c, nx: 3});
  caja(3.45, 6.1, 3.42, 3.55, -0.12, 0, 'liso', CLARO);
  caja(7.5, X1, 2.1, 5.45, -0.6, 0, 'liso', CREMA);
  caja(7.4, X1, 3.38, 3.52, -0.72, 0, 'liso', CLARO);
  caja(7.4, X1, 5.45, 5.57, -0.7, 0, 'liso', CLARO);
  ventana('frente', 7.9, 11.3, 3.58, 5.25, -0.6, {vidrio: CORT, marco: 0x4a463c, nx: 4});
  ventana('frente', 11.4, 13.3, 3.58, 5.25, -0.6, {vidrio: CORT, marco: 0x4a463c, nx: 2});
  // dark plaque
  caja(6.45, 7.2, 4.75, 5.05, -0.05, 0, 'liso', 0x3a3a34);
  // string course above the ground floor
  caja(X0, 7.5, 2.1, 2.22, -0.08, 0, 'liso', CLARO);

  // ground floor: barred windows, door, garages
  ventana('frente', 3.4, 5.4, 0.75, 1.75, 0, {vidrio: VIDOSC, marco: OSC, nx: 6, ny: 2});
  caja(5.95, 7.05, 0, 0.1, -0.2, 0, 'concreto', GRIS);
  caja(5.95, 7.05, 0.1, 2.0, -0.05, 0, 'metal', 0xa9aca4);
  ventana('frente', 6.15, 6.85, 1.05, 1.8, -0.05, {vidrio: VID, marco: 0x8d918b, nx: 2});
  for (const [a, b, n] of [[7.75, 9.95, 8], [10.5, 13.25, 10]]) {
    pano('frente', a, b, 0, 2.1, 1.08, 'metal', OSC);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.02, x + 0.02, 0, 2.1, 1.0, 1.1, 'metal', 0x3a4038);
    }
    caja(a, b, 1.0, 1.08, 0.98, 1.1, 'metal', 0x3a4038);
  }

  // low left wing front
  ventana('frente', 0.45, 2.8, 0.75, 1.75, 1.1, {vidrio: VIDOSC, marco: OSC, nx: 6, ny: 2});
  ventana('frente', 0.5, 2.8, 3.55, 5.2, 1.1, {vidrio: CORT, marco: 0x4a463c, nx: 3});
  caja(0.1, X0, 2.1, 2.22, 1.02, 1.1, 'liso', CLARO);
  caja(0.1, X0, 6.7, 6.8, 1.02, 1.35, 'liso', CLARO);

  // ---------- Left side (above the low wing) ----------
  for (const [y0, y1] of pisos) {
    ventana('izq', 3.2, 4.6, y0 + 0.2, y1, X0, {vidrio: VID, marco: VERDE, nx: 2});
    ventana('izq', 9.6, 11.4, y0 + 0.2, y1, X0, {vidrio: VID, marco: VERDE, nx: 2});
  }
  for (const [y0, y1] of pisos.slice(0, 2)) {
    ventana('izq', 16.5, 18.3, y0 + 0.2, y1, X0, {vidrio: VID, marco: VERDE, nx: 2});
  }

  // ---------- Light well on the right; the rest is party wall ----------
  for (const [y0, y1] of [[3.55, 5.2], ...pisos]) {
    ventana('der', 10.0, 12.1, y0, y1, 10.4, {vidrio: VID, marco: VERDE, nx: 2});
    ventana('fondo', 11.2, 12.8, y0, y1, 8.9, {vidrio: VID, marco: VERDE, nx: 2});
  }

  // ---------- Back ----------
  for (const [y0, y1] of [[3.55, 5.2], [6.95, 8.65], [10.15, 11.85]]) {
    rejilla(X0 + 0.3, X1 - 0.3, y0, y1, 3, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 24.8, {vidrio: VID, marco: VERDE, nx: 3});
    }, {margenX: 0.45, margenY: 0});
  }
  ventana('fondo', 4.2, 7.0, 0.3, 2.3, 24.8, {vidrio: VIDOSC, marco: VERDE, nx: 3});
  ventana('fondo', 9.0, 12.4, 0.3, 2.3, 24.8, {vidrio: VIDOSC, marco: VERDE, nx: 4});
  ventana('fondo', 0.8, 2.6, 3.55, 5.2, 24.8, {vidrio: VID, marco: VERDE, nx: 2});
}
