export const medidas = { ancho: 27.8, fondo: 74.3, alto: 41.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa6abad, GRIS_LADO = 0x8b949b, JUNTA = 0x737b80;
  const V_FRENTE = 0x9cc6c5, V_LADO = 0x8ba5b9, V_OSC = 0x2b373c, V_BAJO = 0x6d8f8e;
  const MARCO = 0xb4bfc1, OSC = 0x3b4448, BEIGE = 0xb9a78d;
  const Y0 = 6.2, H = 3.7, N = 9, BANDA = 1.4, YT = Y0 + N * H, YP = 40.5;

  // block attached to a wall plane p, projecting e outwards
  function bloque(cara, a0, a1, y0, y1, p, e, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - e, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + e, mat, col);
    else if (cara === 'izq') caja(p - e, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + e, y0, y1, a0, a1, mat, col);
  }
  const fuera = (cara, p, e) => (cara === 'frente' || cara === 'izq') ? p - e : p + e;

  // curtain wall: continuous glass, spandrel bands and fine joints
  function muro(cara, a0, a1, p, vid, banda, paso){
    for (let i = 0; i < N; i++){
      const y = Y0 + i * H;
      pano(cara, a0, a1, y + BANDA, y + H, fuera(cara, p, 0.02), 'vidrio', vid);
      bloque(cara, a0, a1, y, y + BANDA, p, 0.06, 'metal', banda);
      pano(cara, a0, a1, y + 0.68, y + 0.72, fuera(cara, p, 0.07), 'liso', JUNTA);
      pano(cara, a0, a1, y + 2.5, y + 2.55, fuera(cara, p, 0.04), 'liso', JUNTA);
    }
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let k = 1; k < n; k++){
      const a = a0 + (a1 - a0) * k / n;
      pano(cara, a - 0.025, a + 0.025, Y0, YT, fuera(cara, p, 0.08), 'liso', JUNTA);
    }
    bloque(cara, a0, a1, YT, YP, p, 0.06, 'metal', banda);
  }

  // ---------- upper volumes: three blocks joined by recessed necks ----------
  const vols = [
    [0.12, 27.68, 0.15, 15.5],
    [2.0, 25.8, 15.5, 24.3],
    [0.25, 27.55, 24.3, 54.65],
    [2.0, 25.8, 54.65, 63.65],
    [0.25, 27.55, 63.65, 74.15]
  ];
  vols.forEach(([x0, x1, z0, z1], i) => {
    caja(x0, x1, Y0, YT, z0, z1, 'liso', GRIS_LADO);
    cuad([x0, Y0 - 0.01, z0], [x1, Y0 - 0.01, z0], [x1, Y0 - 0.01, z1], [x0, Y0 - 0.01, z1], 'liso', 0xc3bcae);
    techo(x0, x1, z0, z1, YT + 0.03, 'concreto', 0x8e8d88);
    // parapets
    caja(x0, x0 + 0.25, YT, YP, z0, z1, 'liso', GRIS);
    caja(x1 - 0.25, x1, YT, YP, z0, z1, 'liso', GRIS);
    if (i % 2 === 0){
      caja(x0, x1, YT, YP, z0, z0 + 0.25, 'liso', GRIS);
      caja(x0, x1, YT, YP, z1 - 0.25, z1, 'liso', GRIS);
    }
    const oscuro = i % 2 === 1;
    muro('izq', z0, z1, x0, oscuro ? V_OSC : V_LADO, GRIS_LADO, oscuro ? 2.2 : 1.53);
    muro('der', z0, z1, x1, oscuro ? V_OSC : V_LADO, GRIS_LADO, oscuro ? 2.2 : 1.53);
  });

  // dark glazed returns looking into the necks
  [[0.25, 2.0], [25.8, 27.55]].forEach(([a, b]) => {
    muro('frente', a, b, 24.3, V_OSC, GRIS_LADO, 3);
    muro('fondo', a, b, 15.5, V_OSC, GRIS_LADO, 3);
    muro('frente', a, b, 63.65, V_OSC, GRIS_LADO, 3);
    muro('fondo', a, b, 54.65, V_OSC, GRIS_LADO, 3);
  });
  muro('fondo', 0.25, 27.55, 74.15, V_FRENTE, GRIS, 2.28);

  // small opened sashes scattered over the left curtain wall
  [[30, 7], [34, 7], [40, 7], [44.5, 7], [28, 5], [31.5, 3], [37, 3], [47, 4]].forEach(([z, i]) => {
    const y = Y0 + i * H + BANDA + 0.35;
    ventana('izq', z, z + 0.85, y, y + 1.5, 0.22, {vidrio: 0x26383c, marco: 0x9fb0b4, grosor: 0.06, saliente: 0.06});
  });

  // ---------- main facade ----------
  const FX0 = 0.12, FX1 = 27.68, W = (FX1 - FX0) / 12, ZF = 0.15;
  const LX0 = FX0 + 3 * W, LX1 = FX0 + 7 * W;
  for (let i = 0; i < N; i++){
    const y = Y0 + i * H;
    const tramos = i === 8 ? [[0.05, LX0], [LX1, 27.75]] : [[0.05, 27.75]];
    tramos.forEach(([a, b]) => {
      caja(a, b, y, y + BANDA, 0.03, ZF, 'metal', GRIS);
      pano('frente', a, b, y + 0.68, y + 0.72, 0.02, 'liso', JUNTA);
    });
    for (let k = 0; k < 12; k++){
      const a = FX0 + k * W, logo = k >= 3 && k < 7;
      if (k > 0 && !(i === 8 && k > 3 && k < 7))
        pano('frente', a - 0.02, a + 0.02, y, y + BANDA, 0.018, 'liso', JUNTA);
      if (logo && i >= 7) continue;
      ventana('frente', a, a + W, y + BANDA, y + H, ZF,
        {vidrio: i === 0 ? 0x47686b : V_FRENTE, marco: MARCO, grosor: 0.05, saliente: 0.05, ny: i === 0 ? 1 : 2});
    }
  }
  caja(0.05, 27.75, YT, YP, 0.03, ZF, 'metal', GRIS);
  caja(0.05, 27.75, YP, YP + 0.08, 0.03, 0.42, 'metal', 0xdadcd8);
  baranda('frente', 0.2, 27.6, YP + 0.08, 0.25, {alto: 0.6, color: 0xe2e4e0, vidrio: 0xd5e0dd});
  baranda('izq', 0.3, 15.4, YP, 0.25, {alto: 0.6, color: 0xe2e4e0, vidrio: 0xd5e0dd});
  baranda('der', 0.3, 15.4, YP, 27.55, {alto: 0.6, color: 0xe2e4e0, vidrio: 0xd5e0dd});

  // two-storey glass panel with the corporate sign
  const LY0 = Y0 + 7 * H + BANDA;
  ventana('frente', LX0, LX1, LY0, YT, ZF, {vidrio: 0x8dbab9, marco: 0x5d696d, grosor: 0.12, saliente: 0.1, nx: 6, ny: 4});
  caja(9.45, 15.75, 36.5, 38.1, 0.03, ZF, 'liso', 0x7fa3a7);
  aviso('frente', 9.5, 15.7, 37.33, 38.05, 0.015, 'CAMARA COLOMBIANA', {fondo: 0x7fa3a7, tinta: 0xf4f6f6});
  aviso('frente', 9.5, 15.7, 36.55, 37.27, 0.015, 'DE LA INFRAESTRUCTURA', {fondo: 0x7fa3a7, tinta: 0xf4f6f6});
  // blue isometric cube logo
  {
    const c = 8.3, m = 37.3, r = 1.05, q = 0.88, z = 0.01;
    caja(c - 0.5, c + 0.5, m - 0.5, m + 0.5, 0.02, ZF, 'liso', 0x3d5597);
    cuad([c, m + r, z], [c + q, m + r / 2, z], [c, m, z], [c - q, m + r / 2, z], 'liso', 0xa9bfe8);
    cuad([c - q, m + r / 2, z], [c, m, z], [c, m - r, z], [c - q, m - r / 2, z], 'liso', 0x3c589f);
    cuad([c + q, m + r / 2, z], [c, m, z], [c, m - r, z], [c + q, m - r / 2, z], 'liso', 0x6e8cd0);
  }
  ventana('frente', 14.3, 14.85, 34.4, 35.7, 0.1, {vidrio: 0x2d4a50, marco: 0x7f9294, grosor: 0.05, saliente: 0.05});

  // ---------- recessed ground floor ----------
  caja(1.2, 26.6, 0, Y0, 1.3, 15.5, 'liso', 0x59686a);
  caja(2.3, 25.5, 0, Y0, 15.5, 24.3, 'liso', 0x59686a);
  caja(1.7, 26.1, 0, Y0, 24.3, 48, 'liso', 0x59686a);
  caja(5, 26.1, 0, Y0, 48, 54.65, 'liso', BEIGE);
  caja(2.3, 25.5, 0, Y0, 54.65, 63.65, 'liso', 0x59686a);
  caja(1.2, 26.6, 0, Y0, 63.65, 73.4, 'liso', 0x59686a);
  // beige portal at the side passage
  caja(0.45, 5, 0, Y0, 47.4, 48.3, 'concreto', BEIGE);
  caja(0.45, 1.3, 0, Y0, 53.6, 54.5, 'concreto', BEIGE);

  // front: dark upper transom behind, projecting glazed shopfront below
  rejilla(1.2, 26.6, 3.3, 6.1, 11, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 1.3, {vidrio: 0x3c5553, marco: 0x72817f, grosor: 0.05});
  });
  caja(1.2, 26.6, 0, 3.3, 0.6, 1.3, 'liso', 0x6d8583);
  caja(1.15, 26.65, 0, 0.18, 0.5, 0.6, 'concreto', 0x7d7f7d);
  rejilla(1.2, 26.6, 0.18, 2.5, 11, 1, (a, b, c, d, i) => {
    const puerta = i === 5 || i === 6;
    ventana('frente', a, b, c, d, 0.6, {vidrio: puerta ? 0x354c4c : V_BAJO, marco: puerta ? OSC : 0x93a5a3, grosor: puerta ? 0.09 : 0.05, nx: puerta ? 2 : 1});
  });
  // frosted glass strip above the shopfront
  pano('frente', 1.2, 26.6, 2.5, 3.3, 0.57, 'vidrio', 0xa9c8c2);
  caja(1.15, 26.65, 3.25, 3.35, 0.5, 1.3, 'metal', 0xb9c6c3);
  // white diamond emblem on the glass
  cuad([3.6, 3.25, 0.49], [4.05, 2.8, 0.49], [3.6, 2.35, 0.49], [3.15, 2.8, 0.49], 'liso', 0xe9eeec);
  cuad([3.6, 3.0, 0.48], [3.8, 2.8, 0.48], [3.6, 2.6, 0.48], [3.4, 2.8, 0.48], 'liso', 0x7f9d99);
  caja(3.5, 3.7, 2.7, 2.9, 0.485, 0.6, 'liso', 0x7f9d99);

  // sides and back at street level
  function bajo(cara, a0, a1, p, n){
    rejilla(a0, a1, 0.15, 6.1, n, 1, (a, b, c, d) => {
      ventana(cara, a, b, c, d, p, {vidrio: V_BAJO, marco: 0x82918f, grosor: 0.06, ny: 2});
    });
  }
  bajo('izq', 1.4, 15.5, 1.2, 6);
  bajo('der', 1.4, 15.5, 26.6, 6);
  bajo('izq', 15.5, 24.3, 2.3, 3);
  bajo('der', 15.5, 24.3, 25.5, 3);
  bajo('izq', 24.3, 47.4, 1.7, 9);
  bajo('der', 24.3, 54.6, 26.1, 11);
  bajo('izq', 54.7, 63.6, 2.3, 3);
  bajo('der', 54.7, 63.6, 25.5, 3);
  bajo('izq', 63.7, 73.3, 1.2, 4);
  bajo('der', 63.7, 73.3, 26.6, 4);
  bajo('fondo', 1.3, 26.5, 73.4, 10);
  ventana('izq', 49.2, 52.6, 0.1, 3.2, 5, {vidrio: 0x34474a, marco: OSC, grosor: 0.1, nx: 2});

  // ---------- roof plant ----------
  caja(9, 18.8, YT, 41.4, 29, 40, 'concreto', 0x9a9b98);
  techo(8.9, 18.9, 28.9, 40.1, 41.42, 'liso', 0x7e807e);
  rejilla(29.5, 39.5, YT + 0.5, 41.1, 4, 1, (a, b, c, d) => {
    pano('izq', a, b, c, d, 8.98, 'metal', 0x6d7476);
    pano('der', a, b, c, d, 18.82, 'metal', 0x6d7476);
  }, {margenX: 0.2, margenY: 0});
  caja(10, 17, YT, 41.1, 66, 71, 'concreto', 0x9a9b98);
  for (let k = 0; k < 4; k++){
    caja(6 + k * 4, 8.4 + k * 4, YT, 40.9, 8, 10.4, 'metal', 0xa9aeae);
    caja(6.5 + k * 4, 7.9 + k * 4, 40.9, 41.05, 8.5, 9.9, 'metal', 0x4b5052);
  }
  baranda('izq', 63.9, 73.9, YP, 0.4, {alto: 0.9, color: 0x8d9496, cada: 1.2});
  baranda('frente', 0.5, 27.3, YP, 63.8, {alto: 0.9, color: 0x8d9496, cada: 1.5});
}
