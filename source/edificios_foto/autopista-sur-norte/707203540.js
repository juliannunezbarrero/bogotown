export const medidas = { ancho: 20.0, fondo: 27.6, alto: 32.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x4b515d, PIEDRA2 = 0x596170, JUNTA = 0x343943, RAYA = 0xc3c8d0;
  const OSCURO = 0x24272e, VID = 0x8ea4b8, VIDOSC = 0x3c4b5c, MARCO = 0x2b2f37;
  const PODIO = 0x5b6572, MORADO = 0x5a4fc4, BLANCO = 0xd9dce0;
  const XI = 5.1, XD = 14.85, ZF = 27.4, YB = 6.4, H = 3.0, N = 8, YT = 30.5, YP = 31.3;

  // ---------- Podium ----------
  caja(0.02, 19.98, 0, 4.4, 2.0, 25.9, 'liso', PIEDRA);
  caja(0.02, 19.98, 4.4, 5.6, 1.85, 25.9, 'liso', PODIO);
  caja(XI, 14.95, 0, 4.4, 0.4, 2.0, 'liso', PIEDRA);
  caja(XI, XD, 0, 5.6, 25.8, ZF, 'liso', PIEDRA);
  // continuous stone fascia, stepped with the lot
  caja(0.02, XI, 4.4, 6.3, 1.6, 1.9, 'liso', PODIO);
  caja(14.95, 19.98, 4.4, 6.3, 1.62, 1.9, 'liso', PODIO);
  caja(XI, 14.95, 4.4, 6.3, -0.1, 2.0, 'liso', PODIO);
  // parapets of the low roofs
  caja(0.02, 0.22, 5.6, 6.3, 1.9, 25.9, 'liso', PODIO);
  caja(19.78, 19.98, 5.6, 6.3, 1.9, 25.9, 'liso', PODIO);
  caja(0.22, XI, 5.6, 6.3, 25.7, 25.9, 'liso', PODIO);
  caja(XD, 19.78, 5.6, 6.3, 25.7, 25.9, 'liso', PODIO);
  // fascia joints
  pano('frente', 0.02, XI, 5.33, 5.36, 1.585, 'liso', JUNTA);
  pano('frente', XI, 14.95, 5.33, 5.36, -0.115, 'liso', JUNTA);
  pano('frente', 14.95, 19.98, 5.33, 5.36, 1.605, 'liso', JUNTA);
  for (let i = 1; i < 4; i++) {
    pano('frente', i * 1.27, i * 1.27 + 0.03, 4.4, 6.3, 1.585, 'liso', JUNTA);
    pano('frente', 14.95 + i * 1.25, 14.98 + i * 1.25, 4.4, 6.3, 1.605, 'liso', JUNTA);
  }
  for (let i = 1; i < 8; i++) {
    pano('frente', XI + i * 1.23, XI + i * 1.23 + 0.03, 4.4, 6.3, -0.115, 'liso', JUNTA);
  }

  // ---------- Juan Valdez cafe (left wing) ----------
  caja(0.25, 4.95, 3.25, 4.35, 1.68, 2.0, 'liso', 0x2a1b1f);
  aviso('frente', 1.25, 4.9, 3.35, 4.25, 1.665, 'Juan Valdez Café', {fondo: 0x2a1b1f, tinta: 0xf4f0ea});
  pano('frente', 0.4, 1.15, 3.42, 4.18, 1.665, 'liso', 0xe9e4dc);
  cuad([0.5, 3.8, 1.65], [0.77, 3.5, 1.65], [1.05, 3.8, 1.65], [0.77, 4.1, 1.65], 'liso', 0x2a1b1f);
  ventana('frente', 0.3, 1.9, 0.15, 3.2, 2.0, {vidrio: 0x33404a, marco: OSCURO, nx: 2, ny: 1});
  ventana('frente', 1.95, 3.45, 0.05, 3.2, 2.0, {vidrio: 0x2c3740, marco: OSCURO, nx: 2, ny: 1});
  ventana('frente', 3.5, 4.9, 0.15, 3.2, 2.0, {vidrio: 0x33404a, marco: OSCURO, nx: 2, ny: 1});
  caja(2.62, 2.66, 0.9, 1.6, 1.9, 2.0, 'metal', 0xb0b4b8);
  caja(2.74, 2.78, 0.9, 1.6, 1.9, 2.0, 'metal', 0xb0b4b8);

  // ---------- Service door in the stone wall ----------
  caja(5.85, 6.85, 0, 2.55, 0.34, 0.4, 'metal', 0x6f7a88);
  pano('frente', 5.95, 6.75, 0.05, 2.45, 0.325, 'metal', 0x8792a0);
  pano('frente', 6.05, 6.4, 1.75, 2.1, 0.31, 'liso', 0xd8dde2);
  pano('frente', XI, 7.25, 2.9, 2.93, 0.385, 'liso', JUNTA);

  // ---------- Betting shop ----------
  for (let i = 0; i < 4; i++) {
    const a = 7.35 + i * 1.38;
    ventana('frente', a, a + 1.34, 0.1, 2.55, 0.4, {vidrio: i === 2 ? 0x2b3540 : 0x4a5a6c, marco: 0x30343c, nx: 2, ny: 1});
    ventana('frente', a, a + 1.34, 2.6, 4.35, 0.4, {vidrio: 0x93a2ae, marco: 0x30343c, nx: 1, ny: 1});
  }
  pano('frente', 7.45, 10.0, 0.5, 1.2, 0.32, 'liso', 0x2f57a0);
  caja(8.3, 12.5, 3.15, 4.25, 0.08, 0.4, 'liso', 0xe4e4e6);
  aviso('frente', 8.35, 10.75, 3.2, 4.2, 0.065, 'PAGA TODO', {fondo: 0xb8232f, tinta: 0xffffff});
  aviso('frente', 10.75, 12.45, 3.2, 4.2, 0.065, 'BetPlay', {fondo: 0x2450a8, tinta: 0xffffff});

  // ---------- White roller shutters at the right ----------
  caja(13.05, 14.9, 0, 4.35, 0.32, 0.4, 'liso', BLANCO);
  caja(15.0, 19.85, 0, 4.35, 1.92, 2.0, 'liso', BLANCO);
  for (let k = 1; k < 17; k++) {
    pano('frente', 13.1, 14.85, k * 0.25, k * 0.25 + 0.035, 0.305, 'liso', 0xa9aeb5);
    pano('frente', 15.05, 19.8, k * 0.25, k * 0.25 + 0.035, 1.905, 'liso', 0xa9aeb5);
  }
  caja(17.35, 17.5, 0, 4.35, 1.86, 1.95, 'liso', 0xb9bdc3);

  // ---------- Tower ----------
  caja(XI, XD, 5.5, YT, 0, ZF, 'liso', PIEDRA);
  caja(XI, XD, YT, YP, 0, 0.22, 'liso', PIEDRA);
  caja(XI, XD, YT, YP, ZF - 0.22, ZF, 'liso', PIEDRA);
  caja(XI, XI + 0.22, YT, YP, 0.22, ZF - 0.22, 'liso', PIEDRA);
  caja(XD - 0.22, XD, YT, YP, 0.22, ZF - 0.22, 'liso', PIEDRA);
  techo(XI + 0.22, XD - 0.22, 0.22, ZF - 0.22, YT + 0.02, 'concreto', 0x74777b);
  // rooftop machine room and equipment
  caja(7.6, 12.2, YT, 32.5, 15, 20, 'liso', PIEDRA2);
  ventana('frente', 9.3, 10.3, YT + 0.1, 32.2, 15, {vidrio: VIDOSC, marco: MARCO});
  caja(8.0, 9.6, YT, 31.6, 9, 10.6, 'metal', 0x9aa0a6);
  caja(10.6, 12.2, YT, 31.6, 9, 10.6, 'metal', 0x9aa0a6);

  // irregular light stripes on the left of the facade
  const patrones = [
    [0.08, 0.40, 0.72, 1.35, 1.66, 2.42],
    [0.10, 0.78, 1.08, 1.40, 2.12, 2.44],
    [0.20, 0.52, 1.25, 1.95, 2.27, 2.60]
  ];
  for (let i = 0; i < N; i++) {
    const pt = patrones[(i * 2 + 1) % 3];
    for (let k = 0; k < pt.length; k++) {
      const y = YB + i * H + pt[k];
      caja(XI, 10.05, y, y + 0.14, -0.04, 0.02, 'liso', RAYA);
    }
  }
  pano('frente', XI, 10.05, 30.55, 30.63, -0.02, 'liso', 0x8f96a1);
  // vertical seams framing the window column
  pano('frente', 10.06, 10.13, 6.3, YP, -0.015, 'liso', OSCURO);
  pano('frente', 12.08, 12.12, 6.3, YP, -0.015, 'liso', JUNTA);

  // window column and stone joints
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    pano('frente', 10.13, 12.08, y - 0.08, y + 0.24, -0.012, 'liso', PIEDRA2);
    ventana('frente', 10.2, 12.02, y + 0.28, y + 2.72, 0, {vidrio: i % 3 === 1 ? 0x9fb2c4 : VID, marco: MARCO, grosor: 0.06});
    for (let k = 0; k < 3; k++) {
      pano('frente', 12.12, XD, y + k, y + k + 0.03, -0.012, 'liso', JUNTA);
      pano('der', 0, 5.0, y + k, y + k + 0.03, XD + 0.012, 'liso', JUNTA);
    }
    pano('izq', 0, 5.5, y, y + 0.03, XI - 0.012, 'liso', JUNTA);
    pano('izq', 2.3, 5.5, y + 1.5, y + 1.53, XI - 0.012, 'liso', JUNTA);
  }
  pano('frente', 13.45, 13.48, 6.3, YP, -0.012, 'liso', JUNTA);
  for (let k = 1; k < 4; k++) {
    pano('der', k * 1.25, k * 1.25 + 0.03, 6.3, YP, XD + 0.012, 'liso', JUNTA);
  }
  pano('izq', 3.9, 3.93, 6.3, YP, XI - 0.012, 'liso', JUNTA);

  // ---------- Vertical sign: Mercure HOTEL, reading upwards ----------
  const e = [[[0, 0.36], [1, 0.36], [1, 0.58], [0.75, 0.72], [0.25, 0.72], [0, 0.5], [0, 0.2], [0.25, 0], [0.92, 0]]];
  const r = [[[0, 0], [0, 0.72]], [[0, 0.48], [0.35, 0.72], [0.9, 0.72]]];
  const letras = [
    [1.15, 1.1, [[[0, 0], [0, 1], [0.5, 0.3], [1, 1], [1, 0]]]],
    [0.8, 1.1, e],
    [0.52, 1.1, r],
    [0.75, 1.1, [[[1, 0.64], [0.72, 0.72], [0.25, 0.72], [0, 0.5], [0, 0.2], [0.25, 0], [0.72, 0], [1, 0.08]]]],
    [0.78, 1.1, [[[0, 0.72], [0, 0.2], [0.25, 0], [0.6, 0], [1, 0.2]], [[1, 0.72], [1, 0]]]],
    [0.52, 1.1, r],
    [0.8, 1.1, e],
    null,
    [0.66, 0.88, [[[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, 0.5], [1, 0.5]]]],
    [0.76, 0.88, [[[0.3, 0], [0.7, 0], [1, 0.3], [1, 0.7], [0.7, 1], [0.3, 1], [0, 0.7], [0, 0.3], [0.3, 0]]]],
    [0.66, 0.88, [[[0, 1], [1, 1]], [[0.5, 0], [0.5, 1]]]],
    [0.58, 0.88, [[[1, 0], [0, 0], [0, 1], [1, 1]], [[0, 0.5], [0.85, 0.5]]]],
    [0.55, 0.88, [[[0, 1], [0, 0], [1, 0]]]]
  ];
  let yl = 17.1;
  const xb = 14.2, g = 0.08, zl = -0.06;
  for (const L of letras) {
    if (!L) { yl += 0.3; continue; }
    const w = L[0], h = L[1];
    for (const linea of L[2]) {
      for (let k = 0; k + 1 < linea.length; k++) {
        const x0 = xb - linea[k][1] * h, y0 = yl + linea[k][0] * w;
        const x1 = xb - linea[k + 1][1] * h, y1 = yl + linea[k + 1][0] * w;
        const d = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
        const ux = (x1 - x0) / d * g, uy = (y1 - y0) / d * g;
        cuad([x0 - ux - uy, y0 - uy + ux, zl], [x1 + ux - uy, y1 + uy + ux, zl],
             [x1 + ux + uy, y1 + uy - ux, zl], [x0 - ux + uy, y0 - uy - ux, zl], 'liso', MORADO);
      }
    }
    yl += w + 0.23;
  }

  // ---------- Saw-tooth bays on both flanks ----------
  const diente = (xw, s, z0, z1, yt) => {
    const y0 = 5.6, a = 0.4, b = 1.5, dz = z1 - z0;
    const X = (t, o) => xw + s * (a + (b - a) * t + o);
    const faja = (t0, t1, ya, yb, mat, col, o) => cuad(
      [X(t0, o), ya, z0 + dz * t0], [X(t1, o), ya, z0 + dz * t1],
      [X(t1, o), yb, z0 + dz * t1], [X(t0, o), yb, z0 + dz * t0], mat, col);
    cuad([xw, y0, z0], [X(0, 0), y0, z0], [X(0, 0), yt, z0], [xw, yt, z0], 'liso', OSCURO);
    faja(0, 1, y0, yt, 'liso', PIEDRA, 0);
    cuad([xw, y0, z1], [X(1, 0), y0, z1], [X(1, 0), yt, z1], [xw, yt, z1], 'liso', PIEDRA);
    cuad([xw, yt, z0], [X(0, 0), yt, z0], [X(1, 0), yt, z1], [xw, yt, z1], 'concreto', 0x6c7076);
    // dark perforated screen and pale metal strip
    faja(0.03, 0.36, 6.3, yt - 0.1, 'metal', OSCURO, 0.025);
    faja(0.8, 0.98, 6.3, yt - 0.1, 'metal', 0x98a4b4, 0.025);
    for (let i = 0; i < N; i++) {
      const y = YB + i * H;
      faja(0.4, 0.76, y + 0.3, y + 2.6, 'liso', MARCO, 0.025);
      faja(0.43, 0.73, y + 0.4, y + 2.5, 'vidrio', VIDOSC, 0.05);
      for (let k = 0; k < 4; k++) {
        faja(0.03, 0.36, y + 0.3 + k * 0.7, y + 0.35 + k * 0.7, 'metal', 0x454a54, 0.045);
      }
    }
  };
  for (let k = 0; k < 3; k++) {
    diente(XI, -1, 5.6 + k * 4.5, 10.1 + k * 4.5, 30.4);
    diente(XD, 1, 5.0 + k * 4.5, 9.5 + k * 4.5, 30.4);
  }

  // ---------- Left flank windows, rear flank windows and back ----------
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    ventana('izq', 0.45, 2.15, y + 0.3, y + 2.6, XI, {vidrio: VIDOSC, marco: OSCURO, grosor: 0.09});
    ventana('izq', 21.2, 23.2, y + 0.7, y + 2.4, XI, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
    rejilla(5.8, 14.2, y + 0.6, y + 2.5, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
    pano('fondo', XI, XD, y, y + 0.05, ZF + 0.015, 'liso', JUNTA);
  }
  ventana('fondo', 9.4, 10.6, 0.05, 2.4, ZF, {vidrio: VIDOSC, marco: MARCO});

  // ---------- Black metal fire escape, right rear flank ----------
  const HIERRO = 0x1d1f23;
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    caja(XD, 17.0, y - 0.1, y, 19.4, 20.8, 'metal', HIERRO);
    caja(XD, 17.0, y + 1.4, y + 1.5, 24.2, 25.5, 'metal', HIERRO);
    baranda('der', 19.4, 20.8, y, 16.96, {alto: 1.0, color: HIERRO, cada: 0.35});
    baranda('der', 24.2, 25.5, y + 1.5, 16.96, {alto: 1.0, color: HIERRO, cada: 0.35});
    baranda('fondo', XD, 17.0, y + 1.5, 25.46, {alto: 1.0, color: HIERRO, cada: 0.35});
    inclinado(XD + 0.05, 15.85, y, 20.8, y + 1.5, 24.2, 'metal', HIERRO);
    cuad([15.85, y, 20.8], [15.85, y + 1.5, 24.2], [15.85, y + 1.75, 24.2], [15.85, y + 0.25, 20.8], 'metal', HIERRO);
    if (i < N - 1) {
      inclinado(15.95, 16.95, y + H, 20.8, y + 1.5, 24.2, 'metal', HIERRO);
      cuad([16.96, y + H, 20.8], [16.96, y + 1.5, 24.2], [16.96, y + 1.75, 24.2], [16.96, y + H + 0.25, 20.8], 'metal', HIERRO);
    }
    ventana('der', 19.6, 20.6, y + 0.05, y + 2.2, XD, {vidrio: VIDOSC, marco: HIERRO});
  }
  caja(16.88, 17.0, 5.6, 28.4, 19.4, 19.52, 'metal', HIERRO);
  caja(16.88, 17.0, 5.6, 29.9, 25.38, 25.5, 'metal', HIERRO);
}
