export const medidas = { ancho: 13.5, fondo: 29.2, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb4623f, BR2 = 0xa65637, WH = 0xe4e2dc, DK = 0x24272a, CON = 0xa9a49a;
  const GL = 0x6f7672, GLC = 0xc3c8c6, GR = 0x8b8676;

  // window with uneven mullions (fractions of width) and a low transom
  function win(a0, a1, y0, y1, p, fr, glass, transom) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: glass, marco: DK, grosor: 0.07, saliente: 0.06 });
    for (const f of fr) {
      const x = a0 + (a1 - a0) * f;
      caja(x - 0.03, x + 0.03, y0 + 0.05, y1 - 0.05, p - 0.055, p, 'metal', DK);
    }
    if (transom) {
      const y = y0 + (y1 - y0) * 0.27;
      caja(a0 + 0.05, a1 - 0.05, y - 0.03, y + 0.03, p - 0.05, p, 'metal', DK);
    }
  }

  // ---------- MAIN VOLUMES ----------
  caja(0, 13.5, 0, 4.35, 4, 28.7, 'ladrillo', BR);
  caja(5, 13.5, 0, 4.35, 0.6, 4, 'ladrillo', BR);
  caja(0, 0.3, 0, 4.35, 1.4, 4, 'ladrillo', BR);
  caja(0, 13.5, 4.35, 13.3, 1.4, 25, 'ladrillo', BR);
  caja(1.6, 9.8, 4.35, 13.9, 0, 1.4, 'ladrillo', BR);
  caja(9.8, 13.5, 4.35, 13.9, 0.5, 1.4, 'ladrillo', BR);
  caja(12.95, 13.5, 0, 13.9, 0.3, 1.4, 'ladrillo', BR);
  caja(9.5, 10.05, 1.35, 4.35, 0.45, 0.6, 'ladrillo', BR);

  // soffits under the overhanging floors
  cuad([0.3, 4.34, 1.4], [5, 4.34, 1.4], [5, 4.34, 4], [0.3, 4.34, 4], 'liso', WH);
  cuad([1.6, 4.34, 0], [9.8, 4.34, 0], [9.8, 4.34, 1.4], [1.6, 4.34, 1.4], 'liso', WH);
  caja(1.6, 9.8, 4.33, 4.45, -0.03, 0, 'liso', WH);
  caja(0, 1.6, 4.33, 4.45, 1.37, 1.4, 'liso', WH);

  // ---------- UPPER FLOORS ----------
  for (let i = 0; i < 3; i++) {
    const y0 = 5.45 + i * 2.8, y1 = y0 + 1.75;
    win(0.55, 1.15, y0, y1, 1.4, [], GL, true);
    win(1.95, 4.55, y0, y1, 0, [0.14, 0.86], i === 1 ? GLC : GL, true);
    win(5.5, 9.74, y0, y1, 0, [0.13, 0.2, 0.7], i === 1 ? GLC : GL, true);
    // glazed return of the central bay
    pano('der', 0.06, 0.44, y0, y1, 9.815, 'vidrio', GL);
    win(10.05, 12.9, y0, y1, 0.5, [0.16, 0.84], GL, true);
    // white spandrels of the right-hand bay
    const s0 = i === 0 ? 4.35 : y0 - 1.05;
    caja(9.8, 12.95, s0, y0, 0.42, 0.5, 'liso', WH);
    // sill lines
    caja(1.9, 4.6, y0 - 0.07, y0, -0.06, 0, 'ladrillo', BR2);
    caja(5.45, 9.8, y0 - 0.07, y0, -0.06, 0, 'ladrillo', BR2);
  }
  aviso('frente', 3.4, 5.3, 4.8, 5.1, -0.02, 'EL TRÉBOL', { fondo: BR, tinta: 0x7d3f28 });

  // ---------- GROUND FLOOR, RIGHT ----------
  win(5.3, 9.4, 2.4, 4.25, 0.6, [0.08, 0.5, 0.9], GR, true);
  win(10.1, 12.9, 2.4, 4.25, 0.6, [0.12, 0.88], GR, true);
  // whitewashed brick base
  caja(7.4, 11.75, 1.35, 2.3, 0.56, 0.6, 'ladrillo', 0xd9cbbf);
  aviso('frente', 8.2, 10.0, 1.82, 2.22, 0.43, 'EL TRÉBOL', { fondo: 0xe6e0d8, tinta: 0x1c1c1c });
  aviso('frente', 8.2, 10.0, 1.6, 1.8, 0.43, 'CALLE 116', { fondo: 0xe6e0d8, tinta: 0x1c1c1c });
  caja(8.2, 10.0, 1.58, 2.24, 0.44, 0.58, 'liso', 0xe6e0d8);
  // meter cabinet
  caja(11.85, 12.93, 1.45, 2.2, 0.52, 0.6, 'metal', 0x2c2c2a);
  for (let i = 0; i < 4; i++) {
    const x = 11.95 + i * 0.24;
    pano('frente', x, x + 0.17, 1.7, 1.98, 0.51, 'metal', 0x9a9c98);
  }
  for (let i = 0; i < 10; i++) {
    const x = 11.88 + i * 0.11;
    caja(x, x + 0.015, 1.47, 2.18, 0.485, 0.52, 'metal', 0x1d1d1c);
  }
  // security cameras
  caja(9.65, 9.9, 4.08, 4.18, 0.25, 0.45, 'liso', 0xeeeeee);
  caja(13.1, 13.25, 4.7, 4.85, 0.1, 0.3, 'liso', 0xeeeeee);

  // ---------- RAISED BRICK PLANTER ----------
  caja(5, 13.5, 0, 1.25, -1.4, 0.6, 'ladrillo', BR2);
  caja(5, 13.5, 1.25, 1.36, -1.45, -1.18, 'ladrillo', BR);
  caja(5, 5.25, 1.25, 1.36, -1.18, 0.6, 'ladrillo', BR);
  caja(13.25, 13.5, 1.25, 1.36, -1.18, 0.3, 'ladrillo', BR);
  techo(5.25, 13.25, -1.18, 0.6, 1.31, 'concreto', 0xdedcd6);
  // utility niche
  caja(12, 12.5, 0, 0.95, -1.47, -1.4, 'concreto', CON);
  pano('frente', 12.1, 12.4, 0.2, 0.8, -1.48, 'metal', 0x1f2020);

  // ---------- ENTRANCE, STAIRS AND GARAGE ----------
  for (let i = 0; i < 8; i++) {
    caja(3.4, 5, 0, (i + 1) * 0.175, -1.45 + i * 0.33, -1.12 + i * 0.33, 'concreto', 0xb9ad98);
  }
  caja(3.1, 5, 0, 1.4, 1.19, 4, 'concreto', 0xb9ad98);
  caja(0.3, 3.1, 0, 1.4, 1.5, 4, 'ladrillo', BR);
  caja(0.3, 3.1, 1.4, 2.2, 1.5, 1.7, 'ladrillo', BR);
  // sunken garage opening with louvred shutter
  pano('frente', 0.45, 2.95, 0, 1.22, 1.48, 'metal', 0x25211e);
  for (let i = 0; i < 6; i++) {
    caja(0.5, 2.9, 0.12 + i * 0.18, 0.16 + i * 0.18, 1.45, 1.5, 'metal', 0x4a4038);
  }
  // sloped brick cheek wall beside the stairs
  for (const x of [3.1, 3.4]) {
    cuad([x, 0, -1.45], [x, 0, 1.7], [x, 2.2, 1.7], [x, 0.7, -1.45], 'ladrillo', BR);
  }
  pano('frente', 3.1, 3.4, 0, 0.7, -1.45, 'ladrillo', BR);
  inclinado(3.1, 3.4, 0.7, -1.45, 2.2, 1.7, 'ladrillo', BR2);
  pano('fondo', 3.1, 3.4, 1.4, 2.2, 1.7, 'ladrillo', BR);
  // sloped handrail
  for (let i = 0; i < 6; i++) {
    const z = -1.38 + i * 0.6, y = 0.7 + (z + 1.45) * 1.5 / 3.15;
    caja(3.23, 3.27, y - 0.05, y + 0.42, z, z + 0.04, 'metal', DK);
  }
  cuad([3.25, 1.1, -1.45], [3.25, 2.6, 1.7], [3.25, 2.66, 1.7], [3.25, 1.16, -1.45], 'metal', DK);
  cuad([3.22, 1.16, -1.45], [3.28, 1.16, -1.45], [3.28, 2.66, 1.7], [3.22, 2.66, 1.7], 'metal', DK);
  // lobby glazing and door
  ventana('frente', 0.8, 2.9, 1.5, 3.9, 4, { vidrio: 0x3b4041, marco: DK, nx: 3, ny: 1 });
  ventana('frente', 3.2, 4.6, 1.42, 3.9, 4, { vidrio: 0x2f3233, marco: 0x2b211b, nx: 2, ny: 1, grosor: 0.1 });

  // ---------- ROOF AND PARAPETS ----------
  caja(0, 1.6, 13.3, 13.9, 1.4, 1.6, 'ladrillo', BR);
  caja(0, 0.2, 13.3, 13.9, 1.6, 25, 'ladrillo', BR);
  caja(13.3, 13.5, 13.3, 13.9, 1.4, 25, 'ladrillo', BR);
  caja(0.2, 13.3, 13.3, 13.9, 24.8, 25, 'ladrillo', BR);
  techo(0.2, 13.3, 1.6, 24.8, 13.32, 'concreto', 0x9b978f);
  techo(0.05, 13.45, 25.05, 28.65, 4.37, 'concreto', 0x9b978f);
  baranda('frente', 1.65, 13.4, 13.9, 1.2, { alto: 0.65, color: 0x55595b, vidrio: 0x9fb0b5 });

  // set-back penthouse
  caja(0.7, 12.8, 13.3, 16.2, 3.2, 20, 'liso', 0xd6d3cb);
  caja(0.5, 13, 16.2, 16.4, 2.95, 20.2, 'metal', 0x4a4d4f);
  ventana('frente', 0.8, 4.0, 13.75, 16.1, 3.2, { vidrio: 0x7b8f96, marco: DK, nx: 3, ny: 2 });
  ventana('frente', 6.1, 9.4, 13.75, 16.1, 3.2, { vidrio: 0x7b8f96, marco: DK, nx: 3, ny: 1 });
  ventana('frente', 9.6, 12.7, 13.75, 16.1, 3.2, { vidrio: 0x7b8f96, marco: DK, nx: 3, ny: 1 });
  ventana('izq', 3.4, 7, 13.95, 16.0, 0.7, { vidrio: 0x7b8f96, marco: DK, nx: 3, ny: 1 });
  ventana('der', 3.4, 7, 13.95, 16.0, 12.8, { vidrio: 0x7b8f96, marco: DK, nx: 3, ny: 1 });
  ventana('fondo', 1.5, 5.8, 14.0, 15.9, 20, { vidrio: GL, marco: DK, nx: 3, ny: 1 });
  ventana('fondo', 7.7, 12, 14.0, 15.9, 20, { vidrio: GL, marco: DK, nx: 3, ny: 1 });
  // brick chimney / stair tower
  caja(4.2, 5.9, 13.3, 16.9, 2.5, 6.5, 'ladrillo', BR);
  caja(4.15, 5.95, 16.9, 17, 2.45, 6.55, 'concreto', CON);

  // ---------- REAR FACADE ----------
  rejilla(0.6, 12.9, 4.9, 13.3, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 25, { vidrio: GL, marco: DK, nx: 2, ny: 1 });
  }, { margenX: 0.4, margenY: 0.55 });
  ventana('fondo', 1.5, 5.5, 1.2, 3.3, 28.7, { vidrio: GL, marco: DK, nx: 3, ny: 1 });
  ventana('fondo', 8, 12, 0.1, 3.3, 28.7, { vidrio: GL, marco: DK, nx: 4, ny: 1 });
}
