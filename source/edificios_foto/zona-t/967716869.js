export const medidas = { ancho: 13.4, fondo: 53.9, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x969b9b, GRIS2 = 0x868b8b, BLANCO = 0xe2e2df, PIEDRA = 0xa39d92, JUNTA = 0x77736b;
  const SOFITO = 0xcfc8c0, VID = 0x56666b, MARCO = 0x7d9294, CUB = 0x8b8c8a, VERDE = 0x4c6337;
  const Y0 = 4.6, H = 2.9, N = 4, YT = Y0 + H * N, YP = YT + 0.5;
  const vo = { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.08 };

  // ---------- MASSING ----------
  caja(1.4, 13.3, 0, 3.6, 0, 53.7, 'concreto', PIEDRA);
  caja(1.4, 13.3, 3.6, Y0, 0, 53.7, 'concreto', GRIS);
  caja(1.6, 13.3, Y0, YT, 0.2, 18.8, 'liso', BLANCO);
  caja(3.2, 13.3, Y0, 19.1, 18.8, 25, 'liso', BLANCO);
  caja(1.6, 13.3, Y0, YT, 25, 53.7, 'liso', BLANCO);
  caja(2.6, 13.1, YT, 19.5, 25, 40, 'liso', BLANCO);
  techo(1.6, 13.3, 0.2, 18.8, YT + 0.01, 'concreto', CUB);
  techo(1.6, 13.3, 40, 53.7, YT + 0.01, 'concreto', CUB);
  techo(3.2, 13.3, 18.8, 25, 19.11, 'concreto', CUB);
  techo(2.6, 13.1, 25, 40, 19.51, 'concreto', CUB);

  // ---------- CANOPY with sloping soffit ----------
  const ZC = 25.5;
  caja(0, 1.4, 4.42, Y0, -1.4, ZC, 'concreto', GRIS2);
  caja(1.4, 13.4, 4.42, Y0, -1.4, 0, 'concreto', GRIS2);
  caja(0.05, 0.2, 3.85, 4.42, -1.35, ZC, 'concreto', GRIS);
  caja(0.2, 13.4, 3.85, 4.42, -1.35, -1.2, 'concreto', GRIS);
  cuad([0.05, 3.85, -1.35], [1.4, 3.45, 0], [1.4, 3.45, ZC], [0.05, 3.85, ZC], 'liso', SOFITO);
  cuad([0.05, 3.85, -1.35], [13.4, 3.85, -1.35], [13.4, 3.45, 0], [1.4, 3.45, 0], 'liso', SOFITO);
  cuad([0.05, 3.85, ZC], [1.4, 3.45, ZC], [1.4, 4.42, ZC], [0.05, 4.42, ZC], 'concreto', GRIS);
  cuad([13.38, 3.85, -1.35], [13.38, 3.45, 0], [13.38, 4.42, 0], [13.38, 4.42, -1.35], 'concreto', GRIS);

  // ---------- CONCRETE GRID, PARK SIDE ----------
  const bandas = (z0, z1) => {
    for (let k = 0; k <= N; k++) {
      const y = Y0 + k * H;
      caja(1.4, 1.62, k === 0 ? y : y - 0.32, k === N ? YP : y + 0.33, z0, z1, 'concreto', GRIS);
    }
  };
  const pilar = (z0, z1) => caja(1.38, 1.62, Y0, YP, z0, z1, 'concreto', GRIS);
  const ventIzq = (z0, z1) => {
    for (let k = 0; k < N; k++) {
      const y = Y0 + k * H;
      caja(1.45, 1.62, y + 0.33, y + 0.85, z0, z1, 'concreto', GRIS);
      ventana('izq', z0, z1, y + 0.85, y + H - 0.32, 1.6, vo);
    }
  };
  bandas(0, 18.8);
  pilar(0, 0.7); pilar(6.1, 6.6); pilar(12.1, 12.6); pilar(18.1, 18.8);
  ventIzq(0.7, 3.3); ventIzq(9.5, 12.1); ventIzq(15.5, 18.1);
  [3.3, 9.3, 15.3].forEach(z => caja(1.48, 1.62, Y0, YT, z, z + 0.2, 'concreto', GRIS));
  // ventilation grille in a lower panel
  for (let i = 0; i < 5; i++) caja(1.56, 1.62, 5.15 + i * 0.1, 5.2 + i * 0.1, 5.3, 5.7, 'metal', 0x858988);

  // ---------- PLANTED BALCONIES ----------
  caja(1.6, 3.3, Y0, YT, 24.75, 25, 'liso', BLANCO);
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    caja(0.35, 3.25, y, y + 0.2, 18.8, 24.8, 'concreto', 0xc9cac6);
    caja(0.35, 0.55, y + 0.2, y + 1.0, 18.8, 24.8, 'liso', 0xd6d7d3);
    caja(0.55, 1.6, y + 0.2, y + 1.0, 18.8, 18.95, 'liso', 0xd6d7d3);
    caja(0.55, 1.6, y + 0.2, y + 1.0, 24.65, 24.8, 'liso', 0xd6d7d3);
    caja(0.55, 0.95, y + 0.2, y + 0.95, 18.95, 24.65, 'liso', 0x5b5144);
    for (let i = 0; i < 9; i++) {
      const z = 19 + i * 0.62, h = 0.15 + ((i * 7 + k * 5) % 5) * 0.07;
      caja(0.5, 0.95, y + 0.9, y + 1.0 + h, z, z + 0.6, 'liso', (i + k) % 2 ? VERDE : 0x5d7541);
    }
    if (k < N) ventana('izq', 19.2, 24.5, y + 0.25, y + 2.6, 3.2, { vidrio: 0x3f4c50, marco: MARCO, nx: 4, ny: 1 });
    else ventana('izq', 19.6, 24, y + 0.4, y + 2.3, 3.2, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  }

  // ---------- REAR WING, PARK SIDE ----------
  bandas(25, 53.7);
  pilar(25, 25.5);
  for (let b = 0; b < 4; b++) {
    const z = 25.5 + b * 7.05;
    pilar(z + 6.55, z + 7.05);
    ventIzq(z + 3.7, z + 6.55);
    caja(1.48, 1.62, Y0, YT, z + 3.5, z + 3.7, 'concreto', GRIS);
  }
  for (let i = 0; i < 4; i++) ventana('izq', 26.2 + i * 3.4, 28 + i * 3.4, 17.3, 18.6, 2.6, vo);
  caja(2.5, 13.2, 19.5, 19.75, 24.95, 25.2, 'concreto', GRIS);
  caja(2.5, 2.75, 19.5, 19.75, 25.2, 40, 'concreto', GRIS);

  // ---------- STREET FACADE ----------
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    caja(1.4, 13.3, k === 0 ? y : y - 0.32, k === N ? YP : y + 0.33, 0, 0.22, 'concreto', GRIS);
  }
  caja(1.38, 2.3, Y0, YP, -0.02, 0.22, 'concreto', GRIS);
  // vertical concrete towers with a splayed flank
  const torre = (xa, xb, xc, zf, yt, col) => {
    const P = [[xa, 0.2], [xb, zf], [xc, zf], [xc, 0.2]];
    for (let i = 0; i < 3; i++) {
      const a = P[i], b = P[i + 1];
      cuad([a[0], Y0, a[1]], [b[0], Y0, b[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], 'concreto', i === 0 ? GRIS2 : col);
    }
    cuad([xa, YT, 0.2], [xc, YT, 0.2], [xc, yt, 0.2], [xa, yt, 0.2], 'concreto', col);
    cuad([xa, yt, 0.2], [xb, yt, zf], [xc, yt, zf], [xc, yt, 0.2], 'concreto', col);
    for (let k = 1; k <= N; k++) {
      const y = Y0 + k * H - 0.6;
      pano('frente', xb, xc, y, y + 0.04, zf - 0.01, 'liso', 0x73787a);
    }
  };
  torre(6.5, 7.1, 8.5, -0.85, 16.9, GRIS);
  torre(10.1, 10.5, 12.3, -1.1, 17.4, GRIS);
  for (let k = 0; k < N; k++) {
    const y = Y0 + k * H;
    // slot between the towers
    ventana('frente', 8.6, 10.0, y + 0.95, y + 2.5, 0.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    caja(8.5, 10.1, y + 2.55, y + 2.95, -0.35, 0.2, 'concreto', GRIS);
    ventana('frente', 12.4, 13.2, y + 0.6, y + 2.5, 0.2, { vidrio: VID, marco: MARCO });
  }

  // ---------- GROUND FLOOR ----------
  // panel joints
  pano('frente', 1.4, 13.3, 1.62, 1.66, -0.01, 'liso', JUNTA);
  for (let x = 4.3; x < 10.5; x += 2.1) pano('frente', x, x + 0.04, 0, 3.45, -0.01, 'liso', JUNTA);
  pano('frente', 8.55, 10.55, 0.02, 3.45, -0.005, 'concreto', 0x8a857b);
  ventana('frente', 10.8, 13.1, 0.1, 2.9, 0, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  pano('izq', 0, 16, 1.62, 1.66, 1.39, 'liso', JUNTA);
  for (let z = 0.75; z < 16; z += 2.6) pano('izq', z, z + 0.04, 0, 3.45, 1.39, 'liso', JUNTA);
  ventana('izq', 0.6, 2.5, 2.15, 3.4, 1.4, { vidrio: VID, marco: MARCO, nx: 1, ny: 2, grosor: 0.09 });
  ventana('izq', 2.85, 3.45, 2.15, 3.4, 1.4, { vidrio: VID, marco: MARCO, nx: 1, ny: 2, grosor: 0.09 });
  // clinic sign
  aviso('izq', 9.35, 10.15, 2.45, 3.2, 1.37, 'C', { fondo: PIEDRA, tinta: 0x1261a8 });
  aviso('izq', 6.3, 9.3, 2.72, 3.2, 1.37, 'Clínica del Country', { fondo: PIEDRA, tinta: 0x24272c });
  aviso('izq', 6.9, 9.3, 2.42, 2.7, 1.37, 'Urgencias Pediátricas', { fondo: PIEDRA, tinta: 0xc22431 });
  aviso('izq', 6.9, 9.3, 2.12, 2.4, 1.37, 'Urgencias Obstétricas', { fondo: PIEDRA, tinta: 0xc22431 });
  // access ramp, side wall, handrail and entrance platform
  cuad([0.15, 0.02, 5], [1.4, 0.02, 5], [1.4, 0.8, 16], [0.15, 0.8, 16], 'concreto', 0x5f6161);
  for (let i = 1; i < 22; i++) {
    const z = 5 + i * 0.5, y = 0.03 + (z - 5) * 0.78 / 11;
    cuad([0.15, y, z], [1.4, y, z], [1.4, y + 0.004, z + 0.05], [0.15, y + 0.004, z + 0.05], 'liso', 0x444747);
  }
  caja(0, 0.16, 0, 1.25, 5.5, 16, 'concreto', 0xb9b4a9);
  caja(0, 1.4, 0, 0.8, 16, 24, 'concreto', 0x858582);
  for (let i = 0; i < 4; i++) caja(0, 1.4, 0, 0.64 - i * 0.16, 24 + i * 0.3, 24.3 + i * 0.3, 'concreto', 0x858582);
  cuad([1.3, 0.9, 5], [1.3, 1.68, 16], [1.3, 1.75, 16], [1.3, 0.97, 5], 'metal', 0x55585a);
  cuad([1.3, 0.97, 5], [1.3, 1.75, 16], [1.4, 1.75, 16], [1.4, 0.97, 5], 'metal', 0x55585a);
  ventana('izq', 16.6, 20, 0.82, 3.3, 1.4, { vidrio: 0x46565b, marco: MARCO, nx: 4, ny: 1 });
  ventana('izq', 20.4, 23.6, 0.82, 3.3, 1.4, { vidrio: 0x46565b, marco: MARCO, nx: 3, ny: 1 });
  baranda('izq', 16, 24, 0.8, 0.08, { alto: 0.95, color: 0x70767a, cada: 0.5 });
  for (let i = 0; i < 7; i++) ventana('izq', 27 + i * 3.8, 29.4 + i * 3.8, 1.2, 3.1, 1.4, vo);

  // ---------- SET-BACK TOP FLOOR WITH CURVED PROFILE ----------
  const X0 = 2.8, X1 = 13.1;
  const perfil = [[2.5, 18.0], [2.6, 18.45], [2.9, 18.85], [3.4, 19.1], [4.1, 19.2], [10.3, 19.2],
    [11.2, 19.1], [12, 18.85], [12.8, 18.5], [13.6, 18.25], [14.5, 18.15], [18.8, 18.15]];
  pano('frente', X0, X1, YT, 18.0, 2.5, 'liso', BLANCO);
  for (let i = 0; i < perfil.length - 1; i++) {
    const [za, ha] = perfil[i], [zb, hb] = perfil[i + 1];
    [X0, X1].forEach(x => cuad([x, YT, za], [x, YT, zb], [x, hb, zb], [x, ha, za], 'liso', BLANCO));
    cuad([X0 - 0.15, ha, za], [X1, ha, za], [X1, hb, zb], [X0 - 0.15, hb, zb], 'concreto', 0xb4b6b3);
    cuad([X0 - 0.15, ha - 0.16, za], [X0 - 0.15, hb - 0.16, zb], [X0 - 0.15, hb, zb], [X0 - 0.15, ha, za], 'liso', 0xc6c8c5);
    cuad([X0 - 0.15, ha - 0.16, za], [X0, ha - 0.16, za], [X0, hb - 0.16, zb], [X0 - 0.15, hb - 0.16, zb], 'liso', 0xb7b9b6);
  }
  ventana('izq', 12.3, 14.2, 16.75, 17.9, X0, vo);
  ventana('izq', 15.8, 17.8, 16.75, 17.9, X0, vo);
  ventana('frente', 4, 7.2, 16.75, 17.85, 2.5, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  baranda('izq', 0.1, 18.7, YP, 1.5, { alto: 0.6, color: 0xa9adae, cada: 1.4 });
  baranda('frente', 1.5, 13.2, YP, 0.1, { alto: 0.6, color: 0xa9adae, cada: 1.4 });
  baranda('izq', 4.1, 10.3, 19.2, 3.0, { alto: 0.7, color: 0xa9adae, cada: 1.2 });

  // ---------- ROOFTOP EQUIPMENT ----------
  caja(7.8, 12.2, YT, 17.5, 0.8, 1.9, 'metal', 0xb9bdbe);
  caja(8.4, 9.3, 17.5, 17.9, 0.9, 1.8, 'metal', 0xa8adae);
  caja(10.4, 11.4, 17.5, 17.9, 0.9, 1.8, 'metal', 0xa8adae);
  caja(7, 11.5, 19.5, 21.2, 30, 35, 'liso', 0xd5d6d2);
  techo(7, 11.5, 30, 35, 21.21, 'concreto', CUB);
  caja(4, 4.07, 19.1, 22.6, 21, 21.07, 'metal', 0x777b7d);
  caja(3.6, 4.5, 22.1, 22.15, 21, 21.05, 'metal', 0x777b7d);
  caja(4.4, 4.48, 19.5, 22.5, 27, 27.08, 'metal', 0x777b7d);
  caja(8, 10, YT, 17.5, 44, 47, 'metal', 0xa8adae);

  // ---------- RIGHT SIDE ----------
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    pano('der', 0.2, 53.7, k === 0 ? y : y - 0.3, k === N ? y : y + 0.3, 13.31, 'concreto', GRIS);
  }
  for (let i = 0; i < 9; i++) {
    const z = 0.2 + i * 6.6;
    pano('der', z, z + 0.5, Y0, YT, 13.315, 'concreto', GRIS);
    if (i > 0 && i < 8) for (let k = 0; k < N; k++)
      ventana('der', z + 3.4, z + 5.6, Y0 + k * H + 0.9, Y0 + k * H + 2.5, 13.3, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }
  caja(13.1, 13.3, YT, YP, 0.2, 18.8, 'concreto', GRIS);
  caja(13.1, 13.3, YT, YP, 25, 53.7, 'concreto', GRIS);

  // ---------- BACK ----------
  caja(1.4, 13.3, YT, YP, 53.5, 53.7, 'concreto', GRIS);
  for (let k = 0; k <= N; k++) {
    const y = Y0 + k * H;
    pano('fondo', 1.6, 13.3, k === 0 ? y : y - 0.3, k === N ? y : y + 0.3, 53.71, 'concreto', GRIS);
  }
  rejilla(1.8, 13.1, Y0, YT, 3, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.7, a1 - 0.7, y0 + 0.9, y1 - 0.4, 53.7, vo);
  }, {});
  ventana('fondo', 3, 5.4, 0.1, 2.6, 53.7, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
}
