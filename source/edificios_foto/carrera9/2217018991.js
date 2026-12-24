export const medidas = { ancho: 19.4, fondo: 7.8, alto: 15.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb3694c, CO = 0x9c958a, CR = 0xdcc48f, CR2 = 0xd9cfb8, ST = 0x67625e;
  const DK = 0x2b2a2b, GL = 0x8fa0a8, GD = 0x3d4a52, WH = 0xe4e2dc;
  const X0 = 1.4, X1 = 19.25, ZB = 7.75, YG = 13.1, YE = 14.5;
  const OX0 = 7.7, OX1 = 11.25;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YG, 1.5, ZB, 'ladrillo', BR);
  caja(X0, OX0, 0, YG, 0, 1.5, 'ladrillo', BR);
  caja(OX1, X1, 0, YG, 0, 1.5, 'ladrillo', BR);
  caja(OX0, OX1, 0, 8.2, 0, 1.5, 'ladrillo', BR);
  caja(OX0, OX1, 9.3, 9.6, 0, 1.5, 'concreto', CO);
  caja(OX0, OX1, 12.0, YG, 0, 1.5, 'ladrillo', BR);
  // low single-storey extension on the left
  caja(0.05, X0, 0, 4.1, 0, ZB, 'ladrillo', BR);
  caja(0, X0, 4.1, 4.25, -0.03, ZB, 'concreto', CO);
  // glazed top storey core
  caja(X0 + 0.08, X1 - 0.08, YG, YE, 0, ZB, 'liso', 0x55585a);

  // ---------- front: exposed concrete frame ----------
  const cols = [[1.4, 1.75], [7.15, 7.5], [12.25, 12.75], [17.75, 18.05], [18.65, 19.25]];
  for (const c of cols) caja(c[0], c[1], 2.9, YG, -0.04, 0, 'concreto', CO);
  for (const y of [4.1, 6.75, 9.35, 11.95]) {
    if (y === 4.1) {
      caja(X0, 7.15, y, y + 0.25, -0.03, 0, 'concreto', CO);
      caja(12.3, X1, y, y + 0.25, -0.03, 0, 'concreto', CO);
    } else caja(X0, X1, y, y + 0.27, -0.03, 0, 'concreto', CO);
  }
  caja(X0, X1, YG - 0.1, YG, -0.06, 0, 'concreto', 0x8a847b);

  // ---------- front: recessed openings ----------
  for (const r of [[9.6, 12.0], [8.2, 9.3]]) {
    pano('frente', OX0, OX1, r[0], r[1], 1.48, 'liso', WH);
    pano('der', 0, 1.5, r[0], r[1], OX0 + 0.01, 'liso', 0xd6d3cb);
    pano('izq', 0, 1.5, r[0], r[1], OX1 - 0.01, 'liso', 0xd6d3cb);
    techo(OX0, OX1, 0, 1.5, r[0] + 0.01, 'concreto', 0x8d877d);
  }
  ventana('frente', 7.95, 9.0, 10.3, 11.5, 1.48, {vidrio: GD, marco: DK, nx: 2});
  pano('frente', 9.7, 10.9, 9.62, 11.6, 1.46, 'liso', 0x35302f);
  caja(9.45, 9.62, 8.2, 9.3, 0, 1.5, 'liso', WH);
  pano('frente', 8.2, 9.1, 8.3, 9.2, 1.46, 'liso', 0x4b4141);
  caja(8.4, 9.0, 8.45, 9.15, 0.5, 0.56, 'liso', 0xa34f5c);
  caja(8.35, 9.05, 9.14, 9.3, 0.5, 0.56, 'metal', 0x777777);
  caja(10.0, 10.25, 8.2, 8.45, 0.15, 0.4, 'liso', 0x8c4a32);
  caja(10.65, 10.9, 8.2, 8.5, 0.15, 0.4, 'liso', 0x4f7040);
  // corrugated white awning
  const n = 18, aw = (OX1 - OX0 + 0.2) / n;
  for (let i = 0; i < n; i++) {
    const a = OX0 - 0.15 + i * aw;
    inclinado(a, a + aw, 9.2, -0.85, 9.6, 0, 'liso', i % 2 ? 0xf0eee6 : 0xc9c6bc);
  }
  caja(OX0 - 0.15, OX1 + 0.05, 9.53, 9.6, -0.06, 0, 'metal', 0xb8b5ab);

  // long low window of the second floor
  ventana('frente', 7.6, 12.15, 6.0, 6.7, 0, {vidrio: GD, marco: DK, nx: 4});

  // ---------- front: banners ----------
  // blue doctor banner
  pano('frente', 2.4, 6.2, 5.2, 9.2, -0.06, 'liso', 0x8fc3cf);
  aviso('frente', 2.6, 6.0, 8.75, 9.1, -0.075, 'DOCTOR JOSE GREGORIO HERNANDEZ', {fondo: 0x8fc3cf, tinta: 0xe8d23a});
  pano('frente', 3.4, 5.3, 6.95, 8.65, -0.07, 'liso', 0xb9d88c);
  pano('frente', 3.95, 4.75, 6.95, 7.65, -0.08, 'liso', 0x23262c);
  pano('frente', 4.25, 4.45, 7.2, 7.65, -0.09, 'liso', 0xf2f2ee);
  pano('frente', 4.1, 4.6, 7.65, 8.3, -0.08, 'liso', 0xc99b7c);
  pano('frente', 4.05, 4.65, 8.2, 8.42, -0.09, 'liso', 0x2a2422);
  pano('frente', 4.18, 4.52, 7.83, 7.92, -0.09, 'liso', 0x2a2422);
  aviso('frente', 2.5, 6.1, 6.0, 6.6, -0.075, '319 368 5896', {fondo: 0x7fb4bd, tinta: 0xf2e23c});
  aviso('frente', 2.5, 6.1, 5.4, 6.0, -0.075, '319 368 0367', {fondo: 0x7fb4bd, tinta: 0xf2e23c});

  // Papeleria banner
  caja(7.2, 12.2, 2.9, 5.85, -0.08, 0, 'liso', 0x1d1b1c);
  aviso('frente', 7.3, 10.6, 4.95, 5.75, -0.1, 'Papelería', {fondo: 0xe6dc3e, tinta: 0x222222});
  pano('frente', 7.35, 7.95, 5.05, 5.65, -0.115, 'liso', 0xc4262e);
  pano('frente', 10.95, 11.8, 5.2, 5.7, -0.1, 'liso', 0xd98a4a);
  aviso('frente', 10.7, 12.1, 4.98, 5.15, -0.1, 'Tienda escolar', {fondo: 0xc4262e, tinta: 0xffffff});
  aviso('frente', 7.2, 12.2, 4.35, 4.93, -0.1, 'TEMPORADA ESCOLAR', {fondo: 0xe6dc3e, tinta: 0xc4262e});
  aviso('frente', 7.2, 12.2, 4.05, 4.35, -0.1, 'Útiles escolares - Suministros para oficina', {fondo: 0xe6dc3e, tinta: 0x222222});
  pano('frente', 7.3, 9.3, 3.2, 4.0, -0.1, 'liso', 0xe9e9ea);
  pano('frente', 7.6, 9.0, 3.55, 3.62, -0.11, 'liso', 0xd7a23a);
  pano('frente', 8.2, 8.27, 3.3, 3.9, -0.11, 'liso', 0x8a9ab8);
  aviso('frente', 9.7, 12.0, 3.8, 4.03, -0.1, 'DOMICILIOS', {fondo: 0xc4262e, tinta: 0xffffff});
  aviso('frente', 9.5, 12.1, 3.58, 3.8, -0.1, '300 603 2783', {fondo: 0x1d1b1c, tinta: 0xffffff});
  aviso('frente', 9.5, 12.1, 3.37, 3.58, -0.1, '322 748 4667', {fondo: 0x1d1b1c, tinta: 0xffffff});
  aviso('frente', 9.5, 12.1, 3.16, 3.37, -0.1, '601 476 4929', {fondo: 0x1d1b1c, tinta: 0xffffff});
  aviso('frente', 7.2, 12.2, 2.9, 3.14, -0.1, 'Cra 8 H N° 163 A 20', {fondo: 0xe6dc3e, tinta: 0x222222});

  // tattered grey banner
  const tx = [13.1, 13.7, 14.4, 15.1, 15.8, 16.4], tb = [6.1, 5.65, 5.8, 5.5, 5.75, 5.6];
  for (let i = 0; i < 5; i++) {
    cuad([tx[i], tb[i], -0.06], [tx[i + 1], tb[i + 1], -0.06], [tx[i + 1], 8.5 - (i + 1) * 0.02, -0.06], [tx[i], 8.5 - i * 0.02, -0.06], 'liso', i > 2 ? 0x8d9a9c : 0xb4bab8);
  }
  const tl = ['MANICURE Y PEDICURE', 'UÑAS PERMANENTES', 'PESTAÑAS PUNTO A PUNTO', 'DISEÑO DE CEJAS', 'LIMPIEZA FACIAL', 'MAQUILLAJE'];
  for (let i = 0; i < tl.length; i++)
    aviso('frente', 13.3, 15.1, 7.95 - i * 0.28, 8.17 - i * 0.28, -0.075, tl[i], {fondo: 0xb4bab8, tinta: 0x33383a});
  pano('frente', 13.6, 14.7, 4.75, 5.4, -0.02, 'liso', 0xc98f78);

  // ---------- front: painted base and graffiti ----------
  pano('frente', 0.05, 7.15, 0, 2.9, -0.02, 'liso', 0xa3a1a3);
  pano('frente', 7.15, X1, 0, 2.6, -0.02, 'liso', 0x7e3a37);
  pano('frente', 7.15, X1, 0, 0.7, -0.03, 'liso', 0x55494a);
  // character on the far left
  pano('frente', 0.4, 1.6, 0.3, 1.5, -0.035, 'liso', 0x8fb5a8);
  pano('frente', 0.55, 1.5, 1.4, 2.3, -0.045, 'liso', 0x6fa394);
  pano('frente', 0.35, 1.7, 2.2, 2.65, -0.055, 'liso', 0xc9ccca);
  pano('frente', 0.7, 0.95, 1.7, 2.0, -0.055, 'liso', 0x1f2324);
  pano('frente', 1.1, 1.35, 1.7, 2.0, -0.055, 'liso', 0x1f2324);
  // wild-style strokes: grey mural, then white on red
  for (let i = 0; i < 13; i++) {
    const a = 2.0 + i * 0.38, s = (i % 3 - 1) * 0.3, b = 0.35 + (i % 4) * 0.15;
    const c = [0x4e5f8c, 0xd5d3d6, 0x99544f, 0x34343c][i % 4];
    cuad([a, b, -0.035 - (i % 3) * 0.006], [a + 0.2, b, -0.035 - (i % 3) * 0.006], [a + 0.3 + s, 2.65 - (i % 3) * 0.2, -0.035 - (i % 3) * 0.006], [a + 0.05 + s, 2.6, -0.035 - (i % 3) * 0.006], 'liso', c);
  }
  for (let i = 0; i < 14; i++) {
    const a = 7.7 + i * 0.52, s = (i % 3 - 1) * 0.35, z = -0.045 - (i % 3) * 0.006;
    cuad([a, 0.5 + (i % 3) * 0.15, z], [a + 0.24, 0.45, z], [a + 0.32 + s, 2.2, z], [a + 0.05 + s, 2.35 - (i % 2) * 0.25, z], 'liso', i % 3 === 1 ? 0x221f24 : 0xc5c0c2);
  }
  // black horned figure
  pano('frente', 15.6, 17.0, 0.5, 1.8, -0.065, 'liso', 0x1c1a20);
  cuad([15.6, 1.8, -0.065], [16.0, 1.8, -0.065], [15.6, 2.55, -0.065], [15.5, 2.5, -0.065], 'liso', 0x1c1a20);
  cuad([16.6, 1.8, -0.065], [17.0, 1.8, -0.065], [17.15, 2.5, -0.065], [17.05, 2.55, -0.065], 'liso', 0x1c1a20);
  pano('frente', 15.9, 16.2, 1.2, 1.45, -0.075, 'liso', 0xe2dfdf);
  pano('frente', 16.45, 16.75, 1.2, 1.45, -0.075, 'liso', 0xe2dfdf);
  // tags on the brick
  aviso('frente', 1.8, 5.2, 3.75, 5.05, -0.05, 'CBWN', {fondo: 0x8f8580, tinta: 0x161618});
  aviso('frente', 2.9, 4.8, 3.2, 3.7, -0.05, 'CREW', {fondo: BR, tinta: 0x1d1a1a});
  aviso('frente', 12.4, 14.3, 2.95, 4.05, -0.05, 'AB', {fondo: 0x2a292c, tinta: 0xb9b6b2});
  aviso('frente', 14.8, 18.4, 2.8, 4.05, -0.05, 'BUDZ', {fondo: 0x4a4644, tinta: 0xe3e1dc});

  // ---------- front: glazed top storey ----------
  const gz = [[1.45, 3.3, 2], [3.4, 6.0, 3], [6.1, 8.9, 3], [9.0, 10.95, 2], [11.05, 13.1, 2], [13.2, 16.0, 2], [16.1, 19.2, 3]];
  gz.forEach((g, i) => {
    ventana('frente', g[0], g[1], YG, YE - 0.05, 0, {vidrio: i % 2 ? 0x9fb0b8 : GL, marco: 0x34322f, nx: g[2]});
  });

  // ---------- vaulted roof ----------
  const zc = 3.825, h = 3.975, N = 12;
  const yr = z => YE + 0.92 * (1 - ((z - zc) / h) * ((z - zc) / h));
  for (let i = 0; i < N; i++) {
    const a = zc - h + 2 * h * i / N, b = zc - h + 2 * h * (i + 1) / N;
    const ya = yr(a), yb = yr(b);
    cuad([1.2, ya, a], [19.4, ya, a], [19.4, yb, b], [1.2, yb, b], 'metal', 0x7d8184);
    for (const x of [1.2, 19.4])
      cuad([x, ya - 0.14, a], [x, yb - 0.14, b], [x, yb, b], [x, ya, a], 'metal', 0x3a3b3d);
    // glazed gables follow the arch
    const ga = Math.max(a, 0), gb = Math.min(b, ZB);
    for (const x of [X0, X1])
      cuad([x, YG, ga], [x, YG, gb], [x, yr(gb) - 0.02, gb], [x, yr(ga) - 0.02, ga], 'vidrio', GL);
  }
  caja(1.2, 19.4, YE - 0.12, YE, -0.15, 0, 'metal', 0x3a3b3d);
  // gable mullions and rails
  for (const z of [0, 1.3, 2.55, 3.8, 5.05, 6.35, 7.65]) {
    const t = Math.min(yr(z), yr(z + 0.1)) - 0.02;
    caja(X0 - 0.05, X0 + 0.04, YG, t, z, z + 0.1, 'metal', DK);
    caja(X1 - 0.04, X1 + 0.05, YG, t, z, z + 0.1, 'metal', DK);
  }
  for (const y of [YG, YE - 0.1]) {
    caja(X0 - 0.06, X0 + 0.04, y, y + 0.09, 0, ZB, 'metal', DK);
    caja(X1 - 0.04, X1 + 0.06, y, y + 0.09, 0, ZB, 'metal', DK);
  }

  // ---------- right facade (shops, ribbon windows) ----------
  caja(X1, X1 + 0.1, 0, YG, 0, 1.0, 'concreto', ST);
  caja(X1, X1 + 0.1, 0, YG, 7.15, ZB, 'concreto', ST);
  for (const f of [4.35, 6.95, 9.55]) {
    ventana('der', 1.0, 7.15, f + 0.3, f + 1.95, X1, {vidrio: GD, marco: DK, nx: 4});
    caja(X1, X1 + 0.07, f + 0.85, f + 0.9, 1.0, 7.15, 'metal', DK);
  }
  for (const s of [[4.2, 4.65], [6.3, 7.25], [8.9, 9.85], [11.5, 12.75]])
    caja(X1, X1 + 0.09, s[0], s[1], 1.0, 7.15, 'liso', CR2);
  caja(X1, X1 + 0.1, 12.75, YG, 1.0, 7.15, 'concreto', ST);
  // ajar window sash of the fourth floor
  caja(X1, X1 + 0.13, 10.0, 11.4, 1.05, 1.12, 'metal', DK);

  // ground floor shops
  pano('der', 1.0, 7.15, 0, 4.2, X1 + 0.01, 'liso', 0x2e2b33);
  caja(X1, X1 + 0.12, 3.0, 4.2, 0.55, 4.4, 'liso', 0x3b2f86);
  aviso('der', 0.6, 4.35, 3.05, 4.15, X1 + 0.13, 'Ta-Da!', {fondo: 0x3b2f86, tinta: 0xffffff});
  pano('der', 3.75, 4.2, 3.2, 4.0, X1 + 0.14, 'liso', 0xe59a3c);
  caja(X1, X1 + 0.12, 3.0, 4.1, 4.55, 7.6, 'liso', 0x20282a);
  aviso('der', 4.65, 7.5, 3.1, 4.0, X1 + 0.13, 'DROGUERIA', {fondo: 0x1f3a3a, tinta: 0x7fd0b0});
  // shop 1: lit menu, counter and glass
  pano('der', 1.15, 4.2, 2.3, 2.95, X1 + 0.03, 'liso', 0x3a1f1a);
  for (let i = 0; i < 4; i++)
    pano('der', 1.3 + i * 0.7, 1.85 + i * 0.7, 2.4, 2.85, X1 + 0.04, 'liso', i % 2 ? 0xd9702c : 0xb8472a);
  ventana('der', 1.15, 2.9, 0.4, 2.25, X1 + 0.02, {vidrio: 0x2c3338, marco: 0x3b2f86, nx: 2});
  ventana('der', 3.0, 4.2, 0.05, 2.25, X1 + 0.02, {vidrio: 0x2c3338, marco: 0x3b2f86, nx: 2});
  aviso('der', 0.1, 0.9, 2.3, 2.8, X1 + 0.12, 'Tu Tienda', {fondo: 0x1f4a50, tinta: 0xf0a040});
  // shop 2: rolling shutters
  caja(X1, X1 + 0.1, 0, 3.0, 4.3, 4.5, 'concreto', ST);
  for (let i = 0; i < 14; i++)
    caja(X1, X1 + (i % 2 ? 0.05 : 0.07), 0.05 + i * 0.2, 0.25 + i * 0.2, 4.55, 7.1, 'metal', i % 2 ? 0x4d4b50 : 0x5b595e);
  caja(X1, X1 + 0.1, 0, 2.95, 5.78, 5.88, 'metal', 0x38363a);

  // ---------- left facade (cream, over the low roof) ----------
  caja(X0 - 0.05, X0, 4.25, YG, 0.3, ZB, 'liso', CR);
  caja(X0 - 0.07, X0, 4.25, YG, 0, 0.3, 'concreto', 0x6b4e3e);
  caja(X0 - 0.09, X0, YG - 0.15, YG, 0, ZB, 'liso', 0x6b4e3e);
  for (const f of [6.95, 9.55]) {
    ventana('izq', 0.4, 2.5, f + 0.45, f + 2.1, X0 - 0.05, {vidrio: GD, marco: DK, nx: 3});
    ventana('izq', 3.45, 4.5, f + 0.45, f + 2.1, X0 - 0.05, {vidrio: GD, marco: DK, nx: 2});
    ventana('izq', 5.0, 7.1, f + 0.45, f + 2.1, X0 - 0.05, {vidrio: GD, marco: DK, nx: 3});
  }
  ventana('izq', 0.4, 4.6, 4.45, 6.3, X0 - 0.05, {vidrio: GD, marco: DK, nx: 4});
  ventana('izq', 5.0, 7.2, 4.45, 6.3, X0 - 0.05, {vidrio: GD, marco: DK, nx: 2});

  // ---------- back: party wall with exposed frame ----------
  for (const y of [4.1, 6.75, 9.35, 11.95])
    pano('fondo', X0, X1, y, y + 0.27, ZB + 0.02, 'concreto', CO);
  for (const c of cols)
    pano('fondo', c[0], c[1], 0, YG, ZB + 0.03, 'concreto', CO);
  pano('fondo', X0 + 0.1, X1 - 0.1, YG, YE - 0.05, ZB + 0.01, 'vidrio', GL);
  for (let i = 0; i <= 12; i++) {
    const x = X0 + 0.1 + i * (X1 - X0 - 0.3) / 12;
    pano('fondo', x, x + 0.1, YG, YE - 0.05, ZB + 0.03, 'metal', DK);
  }
}
