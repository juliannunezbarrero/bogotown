export const medidas = { ancho: 30.1, fondo: 30.1, alto: 34.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9664a, LADO = 0x86503c, BL = 0xd9d5c8, CR = 0xd6c9ab;
  const VI = 0x3c4852, MA = 0x2b2927, SOF = 0xaaa598, TEAL = 0x3fa898, HI = 0x222222;
  const N = 10, H = 2.7, F0 = 3.5, B = 3.0, R = 30.5, P = 31.4;
  const X0 = 0.1, X1 = 29.9, ZF = 29.9, ZR = 1.4;

  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  const cuerpo = (x0, x1, z0, z1, mat, c) => {
    caja(x0, x1, B, R, z0, z1, mat, c);
    soffit(x0, x1, z0, z1, B, SOF);
  };
  // inexpensive window for the less visible faces
  const simple = (cara, a0, a1, y0, y1, p) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0 - 0.08, a1 + 0.08, y0 - 0.08, y1 + 0.08, p + s * 0.03, 'liso', MA);
    const m = (a0 + a1) / 2;
    pano(cara, a0, m - 0.03, y0, y1, p + s * 0.05, 'vidrio', VI);
    pano(cara, m + 0.03, a1, y0, y1, p + s * 0.05, 'vidrio', VI);
  };

  // ---------- Main volumes ----------
  cuerpo(X0, 6.5, 0, 12.1, 'ladrillo', LAD);
  cuerpo(23.5, X1, 0, 12.1, 'ladrillo', LAD);
  cuerpo(6.5, 23.5, ZR, 12.1, 'concreto', BL);
  cuerpo(3.1, 27, 12.1, 18.1, 'concreto', CR);
  cuerpo(X0, X1, 18.1, ZF, 'ladrillo', LAD);

  // Piers framing the balcony recesses
  const pilas = [[6.5, 7.1], [10.9, 11.3], [18.7, 19.1], [22.9, 23.5]];
  for (const q of pilas) {
    caja(q[0], q[1], B, P, 0, ZR, 'concreto', BL);
    soffit(q[0], q[1], 0, ZR, B, SOF);
  }
  // Projecting window bays
  const bays = [[11.3, 13.2], [16.8, 18.7]];
  for (const q of bays) {
    caja(q[0], q[1], B, P, -0.5, ZR, 'concreto', BL);
    soffit(q[0], q[1], -0.5, ZR, B, SOF);
  }

  // ---------- Curved balconies ----------
  const balcon = (a, b, y, puertaIzq) => {
    caja(a, b, y - 0.5, y, 0, ZR, 'concreto', BL);
    soffit(a, b, 0, ZR, y - 0.5, SOF);
    const S = 8, pts = [];
    for (let k = 0; k <= S; k++) {
      const t = -1 + 2 * k / S;
      pts.push([a + (b - a) * k / S, -1.2 * Math.sqrt(Math.max(0, 1 - t * t * t * t))]);
    }
    const yp = y + 0.35, yr = y + 1.0;
    for (let k = 0; k < S; k++) {
      const p = pts[k], q = pts[k + 1];
      cuad([p[0], y - 0.5, p[1]], [q[0], y - 0.5, q[1]], [q[0], yp, q[1]], [p[0], yp, p[1]], 'concreto', BL);
      cuad([p[0], y - 0.5, 0], [q[0], y - 0.5, 0], [q[0], y - 0.5, q[1]], [p[0], y - 0.5, p[1]], 'liso', SOF);
      cuad([p[0], y, 0], [q[0], y, 0], [q[0], y, q[1]], [p[0], y, p[1]], 'liso', SOF);
      cuad([p[0], yr - 0.06, p[1]], [q[0], yr - 0.06, q[1]], [q[0], yr, q[1]], [p[0], yr, p[1]], 'metal', HI);
      for (let m = 0; m < 3; m++) {
        const f = m / 3, g = f + 0.03 / 0.48;
        const x0 = p[0] + (q[0] - p[0]) * f, z0 = p[1] + (q[1] - p[1]) * f;
        const x1 = p[0] + (q[0] - p[0]) * g, z1 = p[1] + (q[1] - p[1]) * g;
        cuad([x0, yp, z0], [x1, yp, z1], [x1, yr, z1], [x0, yr, z0], 'metal', HI);
      }
    }
    if (puertaIzq) ventana('frente', a + 0.3, a + 2.5, y + 0.05, y + 2.05, ZR, {vidrio: VI, marco: MA, nx: 2});
    else ventana('frente', b - 2.5, b - 0.3, y + 0.05, y + 2.05, ZR, {vidrio: VI, marco: MA, nx: 2});
  };

  // ---------- Typical floors ----------
  for (let i = 0; i < N; i++) {
    const y = F0 + i * H, a = y + 0.8, b = y + 2.4;
    const op = {vidrio: VI, marco: MA, nx: 2};

    balcon(7.1, 10.9, y, false);
    balcon(19.1, 22.9, y, true);

    // White centre
    ventana('frente', 11.55, 12.95, a, b, -0.5, op);
    ventana('frente', 17.05, 18.45, a, b, -0.5, op);
    ventana('frente', 13.45, 14.85, a, b, ZR, op);
    ventana('frente', 15.15, 16.55, a, b, ZR, op);

    // Left brick: corner window with cream surround, and narrow window
    caja(X0, 3.1, a - 0.45, a, -0.35, 0, 'concreto', CR);
    soffit(X0, 3.1, -0.35, 0, a - 0.45, SOF);
    caja(X0, 3.1, b, b + 0.2, -0.35, 0, 'concreto', CR);
    soffit(X0, 3.1, -0.35, 0, b, SOF);
    caja(2.9, 3.1, a, b, -0.35, 0, 'concreto', CR);
    ventana('frente', 0.2, 2.9, a, b, -0.05, op);
    ventana('frente', 4.7, 6.4, a, b, 0, op);

    // Right brick: wide window with cream surround
    caja(23.5, 26.4, a - 0.18, a, -0.12, 0, 'concreto', CR);
    caja(23.5, 26.4, b, b + 0.15, -0.12, 0, 'concreto', CR);
    caja(26.2, 26.4, a, b, -0.12, 0, 'concreto', CR);
    ventana('frente', 23.65, 26.2, a, b, 0, op);

    // Left side
    ventana('izq', 0.2, 1.8, a, b, X0, {vidrio: VI, marco: MA});
    ventana('izq', 5.0, 6.6, a, b, X0, {vidrio: VI, marco: MA});
    ventana('izq', 8.8, 10.6, a, b, X0, {vidrio: VI, marco: MA});
    simple('izq', 13.6, 16.6, a, b, 3.1);
    simple('izq', 19.6, 21.4, a, b, X0);
    simple('izq', 23.2, 24.8, a, b, X0);
    simple('izq', 26.6, 28.4, a, b, X0);

    // Right side
    ventana('der', 2.6, 4.2, a, b, X1, {vidrio: VI, marco: MA});
    ventana('der', 7.6, 9.6, a, b, X1, {vidrio: VI, marco: MA});
    simple('der', 13.6, 16.6, a, b, 27);
    simple('der', 19.6, 21.4, a, b, X1);
    simple('der', 23.2, 24.8, a, b, X1);
    simple('der', 26.6, 28.4, a, b, X1);
  }

  // Continuous cream vertical bands on the sides
  pano('izq', 2.1, 2.9, B, R, X0 - 0.02, 'concreto', CR);
  pano('izq', 6.9, 8.5, B, R, X0 - 0.02, 'concreto', CR);
  pano('izq', 21.7, 22.9, B, R, X0 - 0.02, 'concreto', CR);
  pano('der', 1.9, 2.4, B, R, X1 + 0.02, 'concreto', BL);
  pano('der', 4.4, 4.9, B, R, X1 + 0.02, 'concreto', BL);
  pano('der', 9.8, 11.2, B, R, X1 + 0.02, 'concreto', BL);
  pano('der', 21.7, 22.9, B, R, X1 + 0.02, 'concreto', BL);

  // Back: brick ends with a pale centre
  pano('fondo', 9.5, 20.5, B, R, ZF + 0.02, 'concreto', BL);
  const atras = [[1.8, 4.0], [6.0, 8.0], [10.4, 12.4], [13.8, 16.2], [17.6, 19.6], [22.0, 24.0], [26.0, 28.2]];
  for (let i = 0; i < N; i++) {
    const y = F0 + i * H;
    for (const w of atras) simple('fondo', w[0], w[1], y + 0.8, y + 2.4, ZF + 0.02);
  }

  // Building name on the white band
  aviso('frente', 13.9, 16.1, 3.3, 4.05, ZR - 0.04, 'LA ALAMEDA', {fondo: BL, tinta: 0x26282a});

  // ---------- Recessed ground floor ----------
  caja(3.6, 26.5, 0, B, 5, 29, 'ladrillo', LADO);
  caja(0.6, 3.6, 0, B, 19, 29, 'ladrillo', LADO);
  caja(26.5, 29.4, 0, B, 19, 29, 'ladrillo', LADO);
  caja(26.5, 29.4, 0, B, 5, 11.6, 'ladrillo', LADO);
  const og = {vidrio: 0x26303a, marco: MA, nx: 3};
  ventana('frente', 4.4, 6.6, 0.8, 2.6, 5, og);
  ventana('frente', 8.0, 11.2, 0.8, 2.6, 5, og);
  ventana('frente', 13.2, 16.8, 0.05, 2.7, 5, {vidrio: 0x26303a, marco: MA, nx: 4, ny: 2});
  ventana('frente', 18.4, 22.4, 0.05, 2.7, 5, {vidrio: 0x1d252c, marco: MA, nx: 4});
  ventana('frente', 24.4, 28.6, 0.9, 2.6, 5, og);
  simple('izq', 7, 9.5, 0.9, 2.5, 3.6);
  simple('izq', 21, 23, 0.9, 2.5, 0.6);
  simple('der', 6.5, 9.5, 0.9, 2.5, 29.4);
  simple('der', 21, 23, 0.9, 2.5, 29.4);
  simple('fondo', 5, 8, 0.9, 2.5, 29);
  simple('fondo', 22, 25, 0.9, 2.5, 29);
  pano('fondo', 13.8, 16.2, 0, 2.4, 29.03, 'metal', 0x3a3632);

  // Columns, several wrapped in green protective mesh as in the photos
  for (const x of [0.2, 6.7, 11.9, 17.4, 22.9, 29.0]) {
    caja(x, x + 0.8, 0, B, 1.5, 2.3, 'concreto', BL);
    if (x < 28) caja(x - 0.06, x + 0.86, 0.1, 2.5, 1.44, 2.36, 'liso', TEAL);
  }
  for (const z of [6.2, 11.2]) caja(0.2, 0.9, 0, B, z, z + 0.7, 'concreto', BL);

  // Low brick planters
  caja(23.8, 29.0, 0, 0.65, 1.7, 2.1, 'ladrillo', LAD);
  caja(23.8, 29.0, 0.65, 0.73, 1.65, 2.15, 'concreto', CR);
  caja(0.9, 6.6, 0, 0.6, 1.7, 2.1, 'ladrillo', LAD);

  // ---------- Roof and parapets ----------
  const g = 0x858078;
  techo(X0, X1, 0.2, 12.1, R + 0.03, 'concreto', g);
  techo(3.1, 27, 12.1, 18.1, R + 0.03, 'concreto', g);
  techo(X0, X1, 18.1, ZF, R + 0.03, 'concreto', g);
  // Close the roof over the top balcony recesses and form a canopy
  for (const q of [[7.1, 10.9], [19.1, 22.9]]) {
    caja(q[0], q[1], R - 0.2, P, 0, ZR, 'concreto', BL);
    soffit(q[0], q[1], 0, ZR, R - 0.2, SOF);
  }
  const t = 0.2;
  const muro = (x0, x1, z0, z1, m, c) => {
    caja(x0, x1, R - 0.02, P, z0, z1, m, c);
  };
  muro(X0, 6.5, 0, t, 'ladrillo', LAD);
  muro(23.5, X1, 0, t, 'ladrillo', LAD);
  muro(13.2, 16.8, ZR, ZR + t, 'concreto', BL);
  muro(X0, X0 + t, t, 12.1, 'ladrillo', LAD);
  muro(X1 - t, X1, t, 12.1, 'ladrillo', LAD);
  muro(X0 + t, 3.1, 12.1 - t, 12.1, 'ladrillo', LAD);
  muro(27, X1 - t, 12.1 - t, 12.1, 'ladrillo', LAD);
  muro(3.1, 3.1 + t, 12.1, 18.1, 'concreto', CR);
  muro(27 - t, 27, 12.1, 18.1, 'concreto', CR);
  muro(X0, 3.1, 18.1, 18.1 + t, 'ladrillo', LAD);
  muro(27, X1, 18.1, 18.1 + t, 'ladrillo', LAD);
  muro(X0, X0 + t, 18.1 + t, ZF, 'ladrillo', LAD);
  muro(X1 - t, X1, 18.1 + t, ZF, 'ladrillo', LAD);
  muro(X0 + t, X1 - t, ZF - t, ZF, 'ladrillo', LAD);

  // Lift and stair core, water tank room
  caja(11.5, 18.5, R, 33.6, 11.5, 18, 'concreto', BL);
  caja(11.3, 18.7, 33.6, 33.8, 11.3, 18.2, 'concreto', CR);
  caja(13, 16, 33.8, 34.2, 13, 16, 'concreto', g);
  pano('frente', 12.2, 13.2, R + 0.03, 32.6, 11.47, 'metal', 0x4a4743);
  simple('frente', 14.5, 17.5, 32.2, 33.1, 11.5);
  caja(5.5, 8.5, R, 32.2, 21, 24, 'concreto', CR);
}
