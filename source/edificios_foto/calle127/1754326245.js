export const medidas = { ancho: 18.2, fondo: 73.7, alto: 26 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcdc4b8, JUNTA = 0xa79e92, OCRE = 0xb0904f, VID = 0x2b5596, VOSC = 0x1f3044;
  const BLANCO = 0xdde2e8, MONT = 0x1d2a42, GRIS = 0x8c8a86;
  const F = 0.4, XD = 18.1, ZB = 5;

  // ---------- main volumes ----------
  caja(0.7, 8, 0, 23.4, 1.4, 30, 'ladrillo', OCRE);
  caja(8, XD, 0, 23.4, ZB, 9, 'liso', PIEDRA);
  caja(8, 18.05, 0, 23.4, 9, 30, 'ladrillo', OCRE);
  caja(0.35, XD, 0, 20.6, 30, 60, 'liso', 0xc4b89f);
  caja(1.95, XD, 0, 20.6, 60, 62, 'liso', PIEDRA);
  caja(0.35, XD, 0, 17.2, 62, 73.1, 'liso', 0xc4b89f);
  techo(0.7, XD, ZB, 30, 23.42, 'concreto', GRIS);
  techo(0.35, XD, 30, 60, 20.62, 'concreto', GRIS);
  techo(0.35, XD, 62, 73.1, 17.22, 'concreto', GRIS);

  // ---------- parapets ----------
  caja(0.65, 0.95, 22.4, 24.2, 1.4, 30, 'liso', PIEDRA);
  caja(17.8, XD, 22.4, 24.2, ZB, 30, 'liso', PIEDRA);
  caja(0.65, XD, 23.4, 24.2, 29.7, 30, 'liso', PIEDRA);
  caja(0.35, 0.6, 20.6, 21.4, 30, 60, 'liso', PIEDRA);
  caja(17.85, XD, 20.6, 21.4, 30, 62, 'liso', PIEDRA);
  caja(1.95, XD, 20.6, 21.4, 61.75, 62, 'liso', PIEDRA);
  caja(0.35, 0.6, 17.2, 18, 62, 73.1, 'liso', PIEDRA);
  caja(17.85, XD, 17.2, 18, 62, 73.1, 'liso', PIEDRA);
  caja(0.35, XD, 17.2, 18, 72.85, 73.1, 'liso', PIEDRA);

  // ---------- roof plant ----------
  caja(2.2, 8.5, 23.4, 26, 20, 28, 'concreto', 0x81746a);
  rejilla(20.4, 27.6, 24.3, 25.5, 4, 1, (a, b, c, d) => pano('izq', a, b, c, d, 2.18, 'metal', 0x4d4a48), { margenX: 0.15, margenY: 0.1 });
  caja(11, 14, 23.4, 24.9, 17, 20, 'metal', 0xa5a8aa);
  caja(6, 11, 20.6, 22.6, 46, 52, 'concreto', 0x9c948a);

  // ---------- left bay (set back from the right one) ----------
  const ZL = 1.35;
  caja(0.65, 1.1, 0, 22, 1.2, 1.45, 'liso', PIEDRA);
  caja(0.65, 0.8, 0, 22.4, 1.45, 3.4, 'liso', PIEDRA);
  caja(0.65, 8, 22, 24.2, 1.2, 1.5, 'liso', PIEDRA);
  caja(1.1, 8, 18.7, 20.1, 1.2, 1.45, 'liso', PIEDRA);
  for (const y of [19.4, 22.75, 23.5]) pano('frente', 0.65, 8, y, y + 0.03, 1.19, 'liso', JUNTA);
  for (let i = 1; i < 6; i++) {
    const x = 0.65 + i * 1.22;
    pano('frente', x, x + 0.03, 18.7, 20.1, 1.19, 'liso', JUNTA);
    pano('frente', x, x + 0.03, 22, 24.2, 1.19, 'liso', JUNTA);
  }
  pano('frente', 1.1, 7.9, 4, 18.7, ZL, 'vidrio', VID);
  pano('frente', 1.1, 8, 20.1, 22, ZL, 'vidrio', VID);
  for (let i = 0; i <= 7; i++) {
    const x = 1.1 + i * 6.74 / 7;
    caja(x, x + 0.05, 4, 18.7, 1.29, 1.36, 'metal', MONT);
    caja(x, x + 0.05, 20.1, 22, 1.29, 1.36, 'metal', MONT);
  }
  caja(1.1, 7.9, 20.35, 20.42, 1.22, 1.36, 'metal', BLANCO);
  const LIN = [6.6, 10.1, 13.55, 17];
  for (const y of LIN) {
    caja(1.1, 7.9, y, y + 0.08, 1.2, 1.36, 'metal', BLANCO);
    caja(1.1, 7.9, y + 0.42, y + 0.5, 1.2, 1.36, 'metal', BLANCO);
  }
  for (const y of [5.3, 8.1, 9.1, 11.6, 12.6, 15.05, 16.05, 18.1])
    caja(1.1, 7.9, y, y + 0.045, 1.3, 1.36, 'metal', MONT);

  // ---------- drugstore ----------
  caja(1.1, 7.9, 2.9, 4, 1.15, 1.45, 'liso', 0x1b7779);
  aviso('frente', 1.55, 3.05, 3.05, 3.85, 1.12, 'Cafam', { fondo: 0x20408f, tinta: 0xffffff });
  aviso('frente', 3.2, 7.2, 3, 3.9, 1.12, 'Droguería', { fondo: 0x1b7779, tinta: 0xe8f4f2 });
  ventana('frente', 1.1, 2.4, 0.05, 2.85, 1.38, { vidrio: 0x55707a, marco: 0xc9ced0, ny: 2 });
  ventana('frente', 2.4, 5.4, 0.05, 2.85, 1.38, { vidrio: 0x55707a, marco: 0xc9ced0, nx: 3 });
  ventana('frente', 5.4, 7.9, 0.05, 2.85, 1.38, { vidrio: 0x55707a, marco: 0xc9ced0, nx: 2, ny: 2 });
  pano('frente', 1.15, 7.85, 2.3, 2.6, 1.3, 'liso', 0x2a9693);

  // ---------- central pier ----------
  caja(7.9, 8.9, 3.8, 20.1, F, ZB, 'liso', PIEDRA);
  caja(7.9, 8.8, 0, 3.8, F + 0.1, 1.6, 'liso', 0xb9aa9b);
  caja(7.95, 8.1, 0, 3.8, 1.6, ZB, 'liso', PIEDRA);
  for (let y = 4.65; y < 20; y += 0.86) {
    pano('frente', 7.9, 8.9, y, y + 0.03, F - 0.01, 'liso', JUNTA);
    pano('izq', F, 1.2, y, y + 0.03, 7.89, 'liso', JUNTA);
  }

  // ---------- right bay with its rounded corner ----------
  const ruta = (o, xa) => {
    const r = [];
    for (let i = 0; i < 4; i++) r.push([xa + (13.8 - xa) * i / 4, F + o]);
    for (let i = 0; i <= 8; i++) {
      const t = i * Math.PI / 16;
      r.push([13.8 + (4.3 - o) * Math.sin(t), 4.8 - (4.4 - o) * Math.cos(t)]);
    }
    r.push([XD - o, ZB]);
    return r;
  };
  const muro = (o, xa, y0, y1, mat, col) => {
    const r = ruta(o, xa);
    for (let i = 0; i < r.length - 1; i++) {
      const a = r[i], b = r[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const tapa = (o, xa, y, mat, col) => {
    const r = ruta(o, xa);
    for (let i = 0; i < r.length - 2; i++) {
      const a = r[i], b = r[i + 1];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, ZB], [a[0], y, ZB], mat, col);
    }
  };
  const liston = (o, o2, xa, y0, y1, col) => {
    muro(o, xa, y0, y1, 'metal', col);
    const r = ruta(o, xa), s = ruta(o2, xa);
    for (let i = 0; i < r.length - 1; i++) {
      const a = r[i], b = r[i + 1], c = s[i + 1], d = s[i];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y0, c[1]], [d[0], y0, d[1]], 'metal', col);
    }
  };
  const parales = (o, xa, y0, y1) => {
    const r = ruta(o, xa);
    for (let i = 0; i < r.length - 1; i++)
      caja(r[i][0] - 0.03, r[i][0] + 0.03, y0, y1, r[i][1] - 0.04, r[i][1] + 0.03, 'metal', MONT);
  };
  // lower stone band and soffit
  muro(0, 8.9, 3.8, 6.1, 'liso', PIEDRA);
  tapa(0, 8.9, 3.8, 'liso', 0xb5ada3);
  tapa(0, 8.9, 6.1, 'liso', PIEDRA);
  muro(-0.01, 8.9, 4.55, 4.58, 'liso', JUNTA);
  muro(-0.01, 8.9, 5.32, 5.35, 'liso', JUNTA);
  // curtain wall
  muro(0.14, 8.9, 6.1, 19, 'vidrio', VID);
  parales(0.14, 8.9, 6.1, 19);
  for (const y of LIN.slice(1)) {
    liston(0.03, 0.14, 8.9, y, y + 0.08, BLANCO);
    liston(0.03, 0.14, 8.9, y + 0.42, y + 0.5, BLANCO);
  }
  liston(0.05, 0.14, 8.9, 6.5, 6.57, BLANCO);
  for (const y of [8.1, 9.1, 11.6, 12.6, 15.05, 16.05, 18.1])
    liston(0.1, 0.14, 8.9, y, y + 0.045, MONT);
  // cornice
  muro(0, 8.9, 19, 20.1, 'liso', PIEDRA);
  tapa(0, 8.9, 19, 'liso', PIEDRA);
  tapa(0, 7.9, 20.1, 'liso', PIEDRA);
  muro(-0.01, 8.9, 19.55, 19.58, 'liso', JUNTA);
  // set-back top storey
  muro(0.5, 8, 20.1, 22, 'vidrio', VID);
  parales(0.5, 8.03, 20.1, 22);
  liston(0.4, 0.5, 8, 20.35, 20.42, BLANCO);
  tapa(0.35, 8, 22, 'liso', PIEDRA);
  muro(0.35, 8, 22, 24.5, 'liso', PIEDRA);
  muro(0.34, 8, 22.65, 22.68, 'liso', JUNTA);
  tapa(0.35, 8, 23.42, 'concreto', GRIS);
  cuad([8, 20.1, 0.9], [8, 20.1, 1.45], [8, 22, 1.45], [8, 22, 0.9], 'vidrio', VID);
  cuad([8, 22, 0.75], [8, 22, ZB], [8, 24.5, ZB], [8, 24.5, 0.75], 'liso', PIEDRA);
  aviso('frente', 8.4, 12.8, 22.95, 24.2, 0.72, 'PLUSS 127', { fondo: PIEDRA, tinta: 0x55585c });
  // vertical stone joints
  for (const [o, y0, y1, xa] of [[0, 3.8, 6.1, 8.9], [0, 19, 20.1, 8.9], [0.35, 22, 24.5, 8]]) {
    const r = ruta(o - 0.01, xa);
    for (let i = 1; i < r.length - 1; i++) {
      if (o > 0 && i < 4) continue;
      caja(r[i][0] - 0.012, r[i][0] + 0.012, y0, y1, r[i][1] - 0.005, r[i][1] + 0.03, 'liso', JUNTA);
    }
  }

  // open awning sashes
  const abierta = (x0, x1, y, z) => {
    cuad([x0, y, z - 0.42], [x1, y, z - 0.42], [x1, y + 0.4, z], [x0, y + 0.4, z], 'vidrio', 0x6f8fb8);
    caja(x0, x1, y + 0.37, y + 0.42, z - 0.05, z + 0.02, 'metal', MONT);
  };
  abierta(4.95, 5.9, 17.08, ZL);
  abierta(9, 10.05, 17.08, F + 0.14);
  abierta(12.6, 13.75, 13.63, F + 0.14);
  abierta(11.4, 12.5, 10.18, F + 0.14);

  // ---------- recessed lobby ----------
  ventana('frente', 8.9, 17.9, 0.05, 3.6, ZB - 0.01, { vidrio: VOSC, marco: 0x5a5f63, nx: 8, ny: 2 });
  ventana('frente', 11.2, 13.4, 0.05, 2.5, ZB - 0.08, { vidrio: 0x3b5260, marco: 0xc4c8ca, nx: 2 });
  caja(15.9, 16.8, 0, 3.8, 2.1, 3, 'liso', 0xb9aa9b);

  // ---------- roof rails ----------
  baranda('frente', 0.7, 7.95, 24.2, 1.3, { alto: 0.35, color: 0x9aa3ab, cada: 1.2 });
  baranda('frente', 8.05, 13.8, 24.5, 0.78, { alto: 0.35, color: 0x9aa3ab, cada: 1.2 });
  baranda('izq', 1.4, 29.8, 24.2, 0.75, { alto: 0.35, color: 0x9aa3ab, cada: 2 });

  // ---------- side facades ----------
  const marco = 0xd5d6d3, vl = 0x4b6076;
  for (let f = 0; f < 5; f++) {
    const y = 6.8 + f * 3.4;
    ventana('izq', 5, 9.2, y, y + 1.75, 0.7, { vidrio: vl, marco, nx: 4 });
    ventana('izq', 12, 13.1, y + 0.4, y + 1.5, 0.7, { vidrio: vl, marco });
    ventana('izq', 16.2, 17.3, y + 0.4, y + 1.5, 0.7, { vidrio: vl, marco });
    ventana('izq', 21, 25.2, y, y + 1.75, 0.7, { vidrio: vl, marco, nx: 4 });
    for (const z of [11, 17, 23])
      ventana('der', z, z + 4, y, y + 1.75, 18.05, { vidrio: vl, marco, nx: 4 });
    pano('izq', 3.4, 30, y - 0.75, y - 0.69, 0.69, 'liso', 0x8d713c);
    pano('der', 9, 30, y - 0.75, y - 0.69, 18.06, 'liso', 0x8d713c);
  }
  for (const z of [12, 16.2, 22])
    ventana('izq', z, z + 1.2, 4, 5.1, 0.7, { vidrio: vl, marco });
  for (let f = 0; f < 5; f++) {
    const y = 4.4 + f * 3.4;
    rejilla(31, 59, y, y + 1.6, 6, 1, (a, b, c, d) => {
      ventana('izq', a, b, c, d, 0.35, { vidrio: vl, marco, nx: 3 });
      ventana('der', a, b, c, d, XD, { vidrio: vl, marco, nx: 3 });
    }, { margenX: 0.9, margenY: 0 });
    if (f < 4) {
      rejilla(62.5, 72.6, y, y + 1.6, 2, 1, (a, b, c, d) => {
        ventana('izq', a, b, c, d, 0.35, { vidrio: vl, marco, nx: 3 });
        ventana('der', a, b, c, d, XD, { vidrio: vl, marco, nx: 3 });
      }, { margenX: 0.9, margenY: 0 });
      rejilla(0.8, 17.6, y, y + 1.6, 4, 1, (a, b, c, d) =>
        ventana('fondo', a, b, c, d, 73.1, { vidrio: vl, marco, nx: 3 }), { margenX: 0.6, margenY: 0 });
    }
  }
  // rear access
  ventana('fondo', 2, 5, 0.05, 2.7, 73.1, { vidrio: VOSC, marco: 0x6a6d70, nx: 2 });
  pano('fondo', 9, 14, 0.05, 2.9, 73.12, 'metal', 0x8b8f92);
}
