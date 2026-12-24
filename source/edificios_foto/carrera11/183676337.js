export const medidas = { ancho: 26.4, fondo: 37.5, alto: 38.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb39168, BR2 = 0xa07f58, ST = 0x4b4e55, ST2 = 0x3a3d43, DK = 0x2b2e33;
  const GL = 0x7f979c, GD = 0x4a5a5e, BEI = 0xc2a57c, WH = 0xe6e6e2, MT = 0x59636a, ROOF = 0x8b8982;
  const H = 3.05, Y = k => 4.6 + (k - 2) * H;   // base of storey k (2..11)
  const YR = Y(12), YP = YR + 1.1;              // roof slab, parapet top
  const X0 = 1.2, X1 = 20;

  // ---------- PODIUM ----------
  caja(0.5, X1, 0, 4.2, 0.9, 30.4, 'liso', ST);
  caja(0.5, 7, 0, 4.2, 30.4, 37.4, 'liso', ST);
  // ---------- TOWER ----------
  caja(X0, X1, 4.2, YR, 0, 10.8, 'ladrillo', BR);
  caja(X0, 19.3, 4.2, YR, 10.8, 15.4, 'ladrillo', BR);
  caja(X0, X1, 4.2, YR, 15.4, 30.4, 'ladrillo', BR);
  caja(X0, 7, 4.2, YR, 30.4, 37.4, 'ladrillo', BR);

  // ---------- ROOF ----------
  techo(X0, 19.3, 0, 30.4, YR + 0.03, 'concreto', ROOF);
  techo(X0, 7, 30.4, 37.4, YR + 0.03, 'concreto', ROOF);
  const par = (a, b, c, d) => {
    caja(a, b, YR, YP, c, d, 'ladrillo', BR);
    caja(a, b, YP, YP + 0.1, c, d, 'concreto', 0x8f7c62);
  };
  par(X0, X1, 0, 0.3);
  par(X0, X0 + 0.3, 0.3, 37.1);
  par(X0, 7, 37.1, 37.4);
  par(6.7, 7, 30.4, 37.1);
  par(7, X1, 30.1, 30.4);
  par(19.7, X1, 0.3, 10.8);
  par(19.3, 19.7, 10.5, 10.8);
  par(19, 19.3, 10.5, 15.7);
  par(19.3, 19.7, 15.4, 15.7);
  par(19.7, X1, 15.4, 30.1);
  caja(9, 15, YR, 38.1, 12, 19, 'ladrillo', BR2);
  caja(8.9, 15.1, 38.1, 38.3, 11.9, 19.1, 'concreto', ROOF);
  pano('frente', 11, 12, YR + 0.05, YR + 2.1, 11.98, 'metal', DK);
  caja(9.5, 12, YR, YR + 1.3, 22, 24.5, 'metal', 0x9a9d9e);
  caja(13, 15.5, YR, YR + 1.3, 22, 24.5, 'metal', 0x9a9d9e);
  caja(3, 5, YR, YR + 1.2, 31.5, 34, 'metal', 0x9a9d9e);

  // ---------- FRONT: PROJECTING STONE FRAME ----------
  const fx0 = 1.6, fx1 = 19.1, gx0 = 3.0, gx1 = 17.8;
  const fy0 = 7.4, fy1 = 34.9, gy0 = 8.9, gy1 = 34.0, fz = -0.95;
  caja(fx0, gx0, fy0, fy1, fz, 0, 'liso', ST);
  caja(gx1, fx1, fy0, fy1, fz, 0, 'liso', ST);
  caja(gx0, gx1, fy0, gy0, fz, 0, 'liso', ST);
  caja(gx0, gx1, gy1, fy1, fz, 0, 'liso', ST);
  caja(gx0, gx1, gy0, gy1, -0.6, 0, 'liso', 0x5f6f75);
  // curtain wall, one glass band per storey with a spandrel at each slab
  for (let k = 3; k <= 11; k++) {
    const a = k === 3 ? gy0 : Y(k) + 0.18;
    const b = k === 11 ? gy1 : Y(k + 1) - 0.18;
    ventana('frente', gx0, gx1, a, b, -0.6,
      { vidrio: k < 6 ? 0x6f8a8c : 0x8ea6ae, marco: MT, grosor: 0.08, saliente: 0.1, nx: 7, ny: 1 });
    if (k > 3) pano('frente', gx0, gx1, Y(k) - 0.18, Y(k) + 0.18, -0.63, 'vidrio', 0x55676c);
  }
  // stone panel joints
  for (let y = fy0 + 0.75; y < fy1 - 0.1; y += 0.75) {
    if (y < gy0 || y > gy1) {
      pano('frente', fx0, fx1, y, y + 0.025, fz - 0.01, 'liso', ST2);
    } else {
      pano('frente', fx0, gx0, y, y + 0.025, fz - 0.01, 'liso', ST2);
      pano('frente', gx1, fx1, y, y + 0.025, fz - 0.01, 'liso', ST2);
    }
    pano('izq', fz, 0, y, y + 0.025, fx0 - 0.01, 'liso', ST2);
  }
  pano('frente', 2.29, 2.315, fy0, fy1, fz - 0.01, 'liso', ST2);
  pano('frente', 18.44, 18.465, fy0, fy1, fz - 0.01, 'liso', ST2);
  for (let i = 0; i <= 10; i++) {
    const x = gx0 + (gx1 - gx0) * i / 10;
    pano('frente', x - 0.012, x + 0.012, fy0, gy0, fz - 0.01, 'liso', ST2);
  }

  // ---------- FRONT: SECOND STOREY ----------
  for (let i = 0; i < 4; i++) {
    const w = 15.2 / 4, a = 2.6 + i * w;
    ventana('frente', a, a + w, 4.75, 7.25, 0, { vidrio: GD, marco: DK, grosor: 0.09, saliente: 0.08, nx: 3, ny: 1 });
  }
  aviso('frente', 7.9, 8.55, 5.7, 6.6, -0.14, 'ARRIENDO', { fondo: 0xf2f0ee, tinta: 0xb3262b });
  aviso('frente', 12.4, 13.05, 5.7, 6.6, -0.14, 'ARRIENDO', { fondo: 0xf2f0ee, tinta: 0xb3262b });

  // ---------- CANOPY ----------
  caja(0, 26.4, 4.2, 4.55, -1.4, 0.95, 'metal', ST2);
  caja(0, X0, 4.2, 4.55, 0.95, 37.4, 'metal', ST2);
  pano('frente', 0, 26.4, 4.46, 4.55, -1.41, 'metal', 0x6a6e75);

  // ---------- FRONT: GROUND FLOOR SHOP ----------
  caja(0.5, 2.6, 0, 4.2, 0, 0.9, 'liso', ST);
  caja(5.5, 6.1, 0, 4.2, 0, 0.9, 'liso', ST);
  caja(18.5, 20.3, 0, 4.2, 0, 0.9, 'liso', ST);
  for (let y = 0.8; y < 4; y += 0.8) {
    pano('frente', 0.5, 2.6, y, y + 0.025, -0.01, 'liso', ST2);
    pano('frente', 18.5, 20.3, y, y + 0.025, -0.01, 'liso', ST2);
  }
  caja(2.6, 5.5, 3.2, 4.2, 0.3, 0.9, 'liso', BEI);
  caja(6.1, 18.5, 3.05, 4.2, 0.3, 0.9, 'liso', BEI);
  caja(6.1, 18.5, 0, 0.4, 0.2, 0.9, 'liso', ST2);
  // left shop door with steps
  caja(2.6, 5.5, 0, 0.15, -0.6, 0.9, 'concreto', 0x77777a);
  caja(2.6, 5.5, 0.15, 0.3, -0.2, 0.9, 'concreto', 0x77777a);
  ventana('frente', 2.6, 5.5, 0.3, 3.2, 0.85, { vidrio: 0x2f383c, marco: DK, nx: 3, ny: 1 });
  aviso('frente', 2.85, 4.4, 2.45, 2.85, 0.76, 'DERCAUTOS', { fondo: 0x23282b, tinta: 0xffffff });
  // showroom glass and white panels
  ventana('frente', 7.7, 13.2, 0.4, 3.05, 0.85, { vidrio: 0x5d625c, marco: DK, nx: 3, ny: 1 });
  ventana('frente', 14.5, 17.4, 0.4, 3.05, 0.85, { vidrio: 0x75705f, marco: DK, nx: 2, ny: 1 });
  caja(6.1, 7.7, 0.4, 3.05, 0.75, 0.9, 'liso', WH);
  caja(13.2, 14.5, 0.4, 3.05, 0.75, 0.9, 'liso', WH);
  caja(17.4, 18.5, 0.4, 3.05, 0.75, 0.9, 'liso', WH);
  // ZEEKR sign and square logo
  aviso('frente', 9.0, 13.2, 3.3, 3.95, 0.27, 'Z E E K R', { fondo: BEI, tinta: 0x35332f });
  const logo = (x, y, s, z) => {
    caja(x, x + s, y, y + s, z - 0.05, z, 'liso', 0x4a4742);
    pano('frente', x + s * 0.14, x + s * 0.42, y + s * 0.14, y + s * 0.72, z - 0.06, 'liso', 0xf4f2ec);
    pano('frente', x + s * 0.58, x + s * 0.86, y + s * 0.28, y + s * 0.86, z - 0.06, 'liso', 0xf4f2ec);
  };
  logo(8.0, 3.25, 0.75, 0.3);

  // ---------- RIGHT: LOW ENTRANCE WING ----------
  caja(X1, 26.3, 0, 4.2, 3.2, 10.8, 'ladrillo', BR);
  caja(25.3, 26.3, 0, 4.2, 0, 3.2, 'ladrillo', BR);
  caja(X1, 20.3, 0, 4.2, 0.9, 3.2, 'liso', ST);
  caja(X1, 26.3, 4.2, 4.6, 0.95, 10.8, 'concreto', ROOF);
  caja(20.3, 25.3, 0, 0.17, -0.7, 3.2, 'concreto', 0x7c7c7e);
  caja(20.3, 25.3, 0.17, 0.34, -0.3, 3.2, 'concreto', 0x7c7c7e);
  caja(20.3, 25.3, 0.34, 0.5, 0.1, 3.2, 'concreto', 0x7c7c7e);
  caja(20.3, 25.3, 3.7, 4.2, 0.2, 3.2, 'liso', BEI);
  ventana('frente', 20.3, 25.3, 0.5, 3.7, 3.15, { vidrio: 0x6b5e45, marco: DK, nx: 4, ny: 1 });
  caja(23.9, 24.5, 0.5, 3.0, 1.3, 1.5, 'liso', 0x25282b);
  logo(23.98, 2.1, 0.44, 1.3);
  for (let i = 0; i < 6; i++) {
    const x = 20.6 + i * 1.05;
    caja(x, x + 0.15, 4.0, 4.2, -1.3, 0, 'metal', DK);
  }
  // terrace parapet
  caja(X1, 26.3, 4.55, 5.55, 0, 0.3, 'ladrillo', BR);
  caja(26.0, 26.3, 4.55, 5.55, 0.3, 10.8, 'ladrillo', BR);
  caja(X1, 26.0, 4.55, 5.55, 10.5, 10.8, 'ladrillo', BR);

  // ---------- RIGHT REAR LOW VOLUME ----------
  caja(X1, 26.3, 0, 7.3, 15.4, 30.1, 'ladrillo', BR);
  caja(X1, 26.3, 7.3, 7.7, 15.4, 15.65, 'ladrillo', BR2);
  caja(26.05, 26.3, 7.3, 7.7, 15.65, 30.1, 'ladrillo', BR2);
  caja(X1, 26.05, 7.3, 7.7, 29.85, 30.1, 'ladrillo', BR2);
  techo(X1, 26.05, 15.65, 29.85, 7.33, 'concreto', ROOF);
  ventana('frente', 21, 25, 4.8, 6.8, 15.4, { vidrio: GD, marco: DK, nx: 3 });
  ventana('fondo', 21, 25, 4.8, 6.8, 30.1, { vidrio: GD, marco: DK, nx: 3 });
  ventana('fondo', 21, 25, 1, 3.2, 30.1, { vidrio: GD, marco: DK, nx: 3 });

  // ---------- LEFT SIDE: THREE COLUMNS OF BALCONIES ----------
  const bays = [[4.8, 13.6], [14.4, 23.2], [24.0, 32.8]];
  for (const z of [4.4, 13.6, 23.2, 32.8]) {
    const w = z === 4.4 ? 0.4 : 0.8;
    caja(X0 - 0.2, X0, 4.55, YR - 0.15, z, z + w, 'liso', ST);
  }
  for (let k = 2; k <= 11; k++) {
    const y = Y(k);
    for (const [a, b] of bays) {
      ventana('izq', a + 0.1, b - 0.1, y + 0.1, y + 2.5, X0, { vidrio: GL, marco: DK, grosor: 0.08, nx: 4, ny: 1 });
      if (k < 11) {
        const s = a + 0.35, e = b - 0.35;
        if (k > 2) caja(0.02, X0, y - 0.3, y + 0.05, s, e, 'liso', ST2);
        const by = k > 2 ? y + 0.05 : 4.55;
        const o = { alto: 1.0, color: 0x6d7478, vidrio: 0xa9c0c2 };
        baranda('izq', s, e, by, 0.12, o);
        baranda('frente', 0.12, X0, by, s + 0.05, o);
        baranda('fondo', 0.12, X0, by, e - 0.05, o);
      } else {
        caja(X0 - 0.2, X0, y - 0.2, y + 0.05, a, b, 'liso', ST2);
        baranda('izq', a, b, y + 0.05, X0 - 0.12, { alto: 0.95, color: 0x6d7478, vidrio: 0xa9c0c2 });
      }
    }
    ventana('izq', 34.6, 36.4, y + 0.9, y + 2.4, X0, { vidrio: GD, marco: DK, nx: 2 });
  }
  // left ground floor openings
  ventana('izq', 3.2, 7.6, 0.5, 3.3, 0.5, { vidrio: 0x3d474a, marco: DK, nx: 3 });
  ventana('izq', 9.5, 13.5, 0.5, 3.3, 0.5, { vidrio: 0x3d474a, marco: DK, nx: 3 });
  ventana('izq', 17, 20, 0.1, 3.0, 0.5, { vidrio: 0x3d474a, marco: DK, nx: 2 });
  pano('izq', 25, 31, 0.05, 3.1, 0.48, 'metal', 0x6d7072);
  aviso('izq', 3.6, 7.2, 3.45, 4.0, 0.47, 'Z E E K R', { fondo: ST, tinta: 0xffffff });

  // ---------- RIGHT SIDE, LIGHT WELL AND BACK ----------
  for (let k = 2; k <= 11; k++) {
    const y = Y(k);
    if (k > 2) ventana('der', 5.4, 6.6, y + 0.9, y + 2.3, X1, { vidrio: GD, marco: DK });
    ventana('der', 11.8, 14.4, y + 0.9, y + 2.4, 19.3, { vidrio: GD, marco: DK, nx: 2 });
    if (k > 3) {
      for (let i = 0; i < 3; i++) {
        const a = 17 + i * 4.4;
        ventana('der', a, a + 2.8, y + 0.7, y + 2.4, X1, { vidrio: GD, marco: DK, nx: 2 });
      }
    }
    for (let i = 0; i < 3; i++) {
      const a = 8 + i * 4;
      ventana('fondo', a, a + 3, y + 0.6, y + 2.45, 30.4, { vidrio: GL, marco: DK, nx: 2 });
    }
    ventana('fondo', 2.2, 6, y + 0.6, y + 2.45, 37.4, { vidrio: GL, marco: DK, nx: 3 });
    ventana('der', 32.5, 35.3, y + 0.7, y + 2.4, 7, { vidrio: GD, marco: DK, nx: 2 });
  }
  pano('fondo', 9, 10.2, 0.02, 2.3, 30.43, 'metal', DK);
  ventana('fondo', 12, 18, 1.0, 3.0, 30.4, { vidrio: GD, marco: DK, nx: 4 });
}
