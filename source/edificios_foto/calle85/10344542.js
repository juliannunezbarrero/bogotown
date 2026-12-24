export const medidas = { ancho: 16.6, fondo: 22.8, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x954d4b, ROJO2 = 0x7f3f3e, CORN = 0x552f2e, NEGRO = 0x1d1c1e;
  const VID = 0x4a5358, MARCO = 0x2b2726, GRIS = 0x8b8984, BLANCO = 0xdedcd6;
  const X0 = 1.8, X1 = 16.6, ZF = 14.2, H = 10.2;

  // ---------- Main volume, four storeys ----------
  caja(X0, X1, 3.2, H, 0.18, ZF, 'liso', ROJO);
  caja(X0, X1, 0, 3.2, 1.2, ZF, 'liso', ROJO);

  // ---------- Rear wing, two storeys ----------
  const HW = 6.2;
  caja(0.1, X1, 0, HW, 15.6, 22.42, 'liso', ROJO);
  caja(1.05, X1, 0, HW, ZF, 15.6, 'liso', ROJO);
  techo(0.1, X1, 15.6, 22.42, HW + 0.02, 'concreto', GRIS);
  caja(0.1, 0.3, HW, HW + 0.3, 15.6, 22.42, 'liso', CORN);
  caja(0.3, X1, HW, HW + 0.3, 22.22, 22.42, 'liso', CORN);
  caja(16.4, X1, HW, HW + 0.3, ZF, 22.22, 'liso', CORN);
  caja(0.3, 1.25, HW, HW + 0.3, 15.6, 15.8, 'liso', CORN);
  caja(1.05, 1.25, HW, HW + 0.3, ZF, 15.6, 'liso', CORN);

  // ---------- Main facade skin: windows are set back 18 cm ----------
  const bays = [[2.05, 4.85], [5.65, 8.6], [8.95, 12.3], [12.6, 15.9]];
  const rows = [[3.4, 4.85], [5.9, 7.35], [8.45, 9.85]];
  let px = X0;
  for (const b of bays) {
    caja(px, b[0], 3.2, H, 0, 0.18, 'liso', ROJO);
    px = b[1];
  }
  caja(px, X1, 3.2, H, 0, 0.18, 'liso', ROJO);
  const mull = [
    [0.25, 0.5, 0.76],
    [0.22, 0.42, 0.8],
    [0.23, 0.34, 0.8],
    [0.26, 0.5, 0.78]
  ];
  bays.forEach((b, i) => {
    let py = 3.2;
    for (const r of rows) {
      caja(b[0], b[1], py, r[0], 0, 0.18, 'liso', ROJO);
      py = r[1];
    }
    caja(b[0], b[1], py, H, 0, 0.18, 'liso', ROJO);
    rows.forEach((r, j) => {
      const tinte = j === 0 ? (i < 2 ? 0x70563a : 0x4b4c4a) : VID;
      ventana('frente', b[0], b[1], r[0], r[1], 0.18, {vidrio: tinte, marco: MARCO, grosor: 0.06, saliente: 0.06});
      const w = b[1] - b[0];
      for (const f of mull[i]) {
        const x = b[0] + w * f;
        caja(x - 0.025, x + 0.025, r[0], r[1], 0.12, 0.18, 'metal', MARCO);
      }
      // thin sill
      caja(b[0], b[1], r[0] - 0.05, r[0], -0.04, 0.0, 'liso', ROJO2);
    });
    // diamond security grille on the second storey
    const w = b[1] - b[0], y0 = rows[0][0], h = rows[0][1] - y0 - 0.03, e = 0.026, z = 0.11;
    for (let t = -h + 0.15; t < w; t += 0.3) {
      const a = Math.max(0, t), c = Math.min(w, t + h);
      if (c - a < 0.05) continue;
      const ya = y0 + a - t, yc = y0 + c - t;
      cuad([b[0] + a, ya, z], [b[0] + c, yc, z], [b[0] + c, yc + e, z], [b[0] + a, ya + e, z], 'metal', NEGRO);
      cuad([b[1] - a, ya, z], [b[1] - c, yc, z], [b[1] - c, yc + e, z], [b[1] - a, ya + e, z], 'metal', NEGRO);
    }
  });
  // downpipe between the second and third bays
  caja(8.72, 8.82, 3.2, H, -0.09, 0, 'metal', 0xa05a56);

  // ---------- Roof, cornice and parapets ----------
  techo(X0, X1, 0, ZF, H + 0.02, 'concreto', GRIS);
  caja(1.65, X1, H, H + 0.26, -0.35, 0.25, 'liso', CORN);
  caja(1.63, X1, H + 0.26, H + 0.32, -0.4, 0.28, 'concreto', 0x6d5a55);
  caja(1.8, 2.0, H, H + 0.3, 0.25, ZF, 'liso', CORN);
  caja(16.4, X1, H, H + 0.3, 0.25, ZF, 'liso', CORN);
  caja(2.0, 16.4, H, H + 0.3, ZF - 0.2, ZF, 'liso', CORN);
  // stair head
  caja(11.6, 14.6, H, 12.3, 9.8, 13, 'liso', ROJO2);
  caja(11.5, 14.7, 12.3, 12.42, 9.7, 13.1, 'concreto', GRIS);
  pano('frente', 12.6, 13.5, H + 0.05, 12.1, 9.78, 'metal', 0x4a4a4a);
  // kitchen exhaust duct
  caja(15.55, 15.9, H, 11.3, 1.0, 1.35, 'metal', 0xa9acac);
  caja(15.2, 16.0, 11.2, 11.6, 0.95, 1.4, 'metal', 0xb4b7b6);
  caja(15.08, 15.2, 11.12, 11.68, 0.9, 1.45, 'metal', 0x8d9090);
  // TV antenna
  caja(14.88, 14.92, H, 13.3, 0.8, 0.84, 'metal', 0x55565a);
  caja(14.85, 16.1, 13.2, 13.24, 0.8, 0.84, 'metal', 0x55565a);
  for (let i = 0; i < 6; i++) {
    const x = 15.05 + i * 0.19;
    caja(x, x + 0.02, 13.2, 13.23, 0.6, 1.04, 'metal', 0x55565a);
  }

  // ---------- Ground floor: recessed shops between piers ----------
  caja(1.8, 2.1, 0, 3.2, 0, 1.2, 'liso', ROJO);
  caja(4.8, 5.7, 0, 3.2, 0, 1.2, 'liso', ROJO);
  caja(8.72, 9.0, 0, 3.2, 0, 1.2, 'liso', ROJO);
  caja(12.62, 12.86, 0, 3.2, 0, 1.2, 'liso', 0xb02a28);
  caja(16.3, 16.6, 0, 3.2, 0, 1.2, 'liso', 0xb02a28);
  for (const p of [[1.8, 2.1], [4.8, 5.7], [8.72, 9.0], [12.62, 12.86], [16.3, 16.6]])
    caja(p[0], p[1], 0, 0.25, -0.03, 0, 'liso', 0x2b2525);
  caja(2.1, 16.3, 0, 0.1, 0.05, 1.2, 'concreto', 0x77736d);

  // Shop 1: bakery
  ventana('frente', 2.1, 3.7, 0.7, 2.5, 1.2, {vidrio: 0x5b5a55, marco: BLANCO, nx: 2});
  ventana('frente', 3.75, 4.8, 0.1, 2.5, 1.2, {vidrio: 0x3d3b39, marco: MARCO});
  caja(2.15, 3.1, 0.1, 1.15, 0.35, 0.95, 'liso', BLANCO);
  pano('frente', 2.22, 3.03, 0.55, 1.1, 0.34, 'vidrio', 0x77807f);
  for (let i = 0; i < 9; i++)
    caja(3.25 + i * 0.18, 3.28 + i * 0.18, 0.1, 0.95, 0.1, 0.13, 'metal', BLANCO);
  caja(3.2, 4.8, 0.9, 0.95, 0.1, 0.13, 'metal', BLANCO);

  // Shop 2: Paga Todo
  ventana('frente', 5.7, 8.72, 1.2, 2.5, 1.2, {vidrio: 0x5d4b48, marco: 0xb9b5ae, nx: 4, ny: 2});
  caja(5.95, 8.72, 0.1, 1.2, 0.3, 0.7, 'liso', 0x232c62);
  caja(5.9, 8.72, 1.2, 1.28, 0.22, 0.75, 'liso', BLANCO);
  caja(5.9, 8.72, 0.1, 0.24, 0.2, 0.3, 'liso', BLANCO);
  for (let i = 1; i < 9; i++)
    pano('frente', 5.95 + i * 0.307, 5.965 + i * 0.307, 0.24, 1.2, 0.29, 'liso', 0x5864a0);
  for (let j = 1; j < 4; j++)
    pano('frente', 5.95, 8.72, 0.24 + j * 0.24, 0.255 + j * 0.24, 0.29, 'liso', 0x5864a0);
  pano('frente', 6.2, 6.6, 0.4, 1.1, 0.28, 'liso', 0x4c9cb8);
  aviso('frente', 6.85, 7.6, 0.4, 1.12, 0.27, 'PAGA TODO', {fondo: 0xc92e30, tinta: 0xffffff});
  pano('frente', 7.8, 8.1, 0.7, 1.12, 0.28, 'liso', 0xd8cf9a);
  pano('frente', 8.25, 8.58, 0.45, 1.05, 0.28, 'liso', 0xc9d5dc);

  // Shop 3: cigarreria
  ventana('frente', 9.0, 9.6, 0.1, 2.45, 1.2, {vidrio: 0x55513a, marco: MARCO});
  pano('frente', 9.6, 10.55, 0.1, 2.45, 1.18, 'liso', 0x211f1e);
  ventana('frente', 10.55, 12.62, 0.1, 2.45, 1.2, {vidrio: 0x3c3a36, marco: 0x4b453c, nx: 3, ny: 2});
  caja(9.0, 9.45, 0.1, 2.3, 0.15, 0.3, 'liso', 0x2b2a28);
  for (let j = 0; j < 4; j++)
    pano('frente', 9.05, 9.4, 1.2 + j * 0.27, 1.42 + j * 0.27, 0.14, 'liso', 0xdfc92f);
  caja(8.85, 9.65, 0, 0.95, -0.35, 0.05, 'liso', 0xb93532);
  pano('frente', 8.92, 9.58, 0.12, 0.85, -0.36, 'liso', 0xd9c3b4);
  caja(10.7, 11.45, 0.1, 1.65, 0.5, 1.0, 'liso', 0xd5c53a);
  pano('frente', 10.78, 11.37, 0.9, 1.5, 0.49, 'liso', 0xe8e3c4);
  caja(11.6, 12.5, 0, 0.95, 0.0, 0.7, 'metal', 0xc2c4c2);
  caja(11.63, 12.47, 0.95, 1.6, 0.05, 0.65, 'vidrio', 0x9a8a62);
  caja(11.6, 12.5, 1.6, 1.66, 0.0, 0.7, 'metal', 0xc2c4c2);

  // Shop 4: chicken and coffee
  pano('frente', 12.86, 16.3, 0.1, 2.5, 1.18, 'liso', 0x5a1d1e);
  ventana('frente', 14.75, 16.15, 0.1, 2.3, 1.17, {vidrio: 0x3a2020, marco: 0x7e2424, nx: 2});
  caja(12.95, 14.5, 0, 1.05, -0.05, 0.65, 'liso', NEGRO);
  aviso('frente', 13.05, 14.4, 0.3, 0.95, -0.07, 'Café POLLO', {fondo: 0x1d1c1e, tinta: 0xf2ece0});
  caja(12.98, 14.47, 1.05, 1.75, 0.0, 0.6, 'vidrio', 0xa9824a);
  caja(12.95, 14.5, 1.36, 1.4, -0.03, 0.62, 'metal', 0xb9b9b5);
  caja(12.95, 14.5, 1.75, 1.82, -0.05, 0.65, 'metal', 0x39393a);
  caja(12.86, 16.3, 2.42, 2.52, -0.05, 0.1, 'liso', 0xc22b29);

  // ---------- Shop signs ----------
  caja(1.65, 5.45, 2.5, 3.2, -0.22, 0.05, 'liso', 0xb52c30);
  aviso('frente', 1.7, 2.45, 2.55, 3.15, -0.24, 'Coca-Cola', {fondo: 0xd01f2a, tinta: 0xffffff});
  aviso('frente', 2.45, 5.42, 2.78, 3.17, -0.24, 'PANES Y PANES', {fondo: 0xb52c30, tinta: 0xffffff});
  aviso('frente', 2.9, 5.0, 2.53, 2.78, -0.24, 'Domicilios', {fondo: 0xb52c30, tinta: 0xffffff});

  caja(5.5, 8.85, 2.5, 3.2, -0.22, 0.05, 'liso', 0xc52c33);
  aviso('frente', 5.53, 7.7, 2.53, 3.17, -0.24, 'PAGA TODO PARA TODO!', {fondo: 0xc92e34, tinta: 0xffffff});
  aviso('frente', 7.7, 8.82, 2.53, 3.17, -0.24, 'SU RED', {fondo: 0x2b3f94, tinta: 0xffffff});

  caja(8.9, 12.7, 2.4, 3.15, -0.25, 0.05, 'liso', 0xd6c62c);
  aviso('frente', 8.93, 11.65, 2.43, 3.1, -0.27, 'CIGARRERIA BAR EL COUNTRY', {fondo: 0xd6c62c, tinta: 0x1c1b18});
  aviso('frente', 11.65, 12.67, 2.45, 3.02, -0.27, 'SPEED', {fondo: 0x1c1b18, tinta: 0xd9dc35});
  caja(8.88, 13.1, 3.1, 3.34, -0.6, 0.0, 'liso', 0xcdbd2b);
  aviso('frente', 8.9, 13.08, 3.11, 3.33, -0.62, 'CIGARRERIA - BAR EL COUNTRY', {fondo: 0xe0d033, tinta: 0x1c1b18});

  caja(12.75, 16.55, 2.5, 3.2, -0.2, 0.05, 'liso', NEGRO);
  aviso('frente', 13.3, 16.1, 2.54, 3.17, -0.22, 'Kaluma', {fondo: 0x1d1c1e, tinta: 0xd8343a});

  // ---------- Left side facade (side street) ----------
  const lados = [[1.0, 4.0], [5.6, 8.8], [10.4, 13.4]];
  for (const s of lados)
    for (const r of rows)
      ventana('izq', s[0], s[1], r[0], r[1], X0, {vidrio: VID, marco: MARCO, nx: 4});
  // projecting pilasters
  for (const z of [4.6, 9.4])
    caja(1.72, 1.82, 0, H, z, z + 0.45, 'liso', ROJO2);
  // side shop
  ventana('izq', 5.2, 8.9, 0.1, 2.45, X0, {vidrio: 0x3f4648, marco: MARCO, nx: 4});
  ventana('izq', 1.6, 4.4, 0.6, 2.45, X0, {vidrio: 0x3f4648, marco: MARCO, nx: 3});
  caja(1.66, 1.82, 2.5, 3.2, 3.2, 8.9, 'liso', 0xd5dde2);
  aviso('izq', 3.25, 8.85, 2.53, 3.17, 1.65, 'Exce...ry', {fondo: 0xd5dde2, tinta: 0x2c6ca8});
  // entrance and restaurant sign
  pano('izq', 10.0, 11.3, 0, 2.4, 1.78, 'liso', 0x211b1b);
  caja(1.68, 1.82, 2.4, 2.5, 9.9, 11.4, 'concreto', 0x6c5550);
  ventana('izq', 11.8, 13.6, 0.8, 2.4, X0, {vidrio: 0x44484a, marco: MARCO, nx: 2});
  caja(1.7, 1.82, 2.6, 3.1, 11.0, 13.9, 'liso', 0x2c241e);
  aviso('izq', 11.03, 13.87, 2.63, 3.07, 1.69, 'RESTAURANTE', {fondo: 0x2c241e, tinta: 0xe3d3a4});

  // rear wing, side street face
  rejilla(15.9, 22.2, 3.6, 5.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.25, margenY: 0});
  ventana('izq', 16.2, 18.8, 0.7, 2.4, 0.1, {vidrio: 0x44484a, marco: MARCO, nx: 3});
  pano('izq', 19.3, 20.4, 0, 2.4, 0.08, 'liso', 0x33241f);
  ventana('izq', 20.7, 22.1, 0.7, 2.4, 0.1, {vidrio: 0x44484a, marco: MARCO, nx: 2});

  // ---------- Back ----------
  for (const b of bays)
    for (const r of [rows[1], rows[2]])
      ventana('fondo', b[0] + 0.4, b[1] - 0.4, Math.max(r[0], 6.65), r[1], ZF, {vidrio: VID, marco: MARCO, nx: 3});
  rejilla(0.4, 16.3, 3.6, 5.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.42, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.5, margenY: 0});
  rejilla(3.6, 16.3, 1.0, 2.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.42, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.7, margenY: 0});
  pano('fondo', 1.2, 2.3, 0, 2.3, 22.44, 'metal', 0x4a4542);

  // The right side is a blank party wall against the neighbour.
}
