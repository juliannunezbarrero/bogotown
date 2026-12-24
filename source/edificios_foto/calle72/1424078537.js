export const medidas = { ancho: 19.9, fondo: 30.0, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6a50, LAD2 = 0x8c5f49, CON = 0x77695c, CON2 = 0x8d8270;
  const EST = 0xa39a7e, NEG = 0x24211f, VID = 0x4b5557, CLARO = 0x98a3a3;
  const VERDE = 0x1c4a3c, BLANCO = 0xc9c5ba, TECHO = 0x7d7a74, TERRA = 0x80564a;
  const X0 = 4.85, X1 = 19.8, F = -0.15;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 8.45, 0, 11.55, 'ladrillo', LAD);
  caja(X0, 16.0, 0, 8.45, 11.55, 14.45, 'ladrillo', LAD2);
  caja(6.75, 16.0, 0, 8.45, 14.45, 20.35, 'ladrillo', LAD2);
  caja(0.05, 16.0, 0, 8.45, 20.35, 29.85, 'ladrillo', LAD2);
  caja(16.0, 19.65, 0, 8.45, 17.75, 26.65, 'ladrillo', LAD2);

  // ---------- Front brick bands (window strips stay recessed) ----------
  caja(X0, X1, 3.0, 3.7, F, 0, 'ladrillo', LAD);
  caja(X0, X1, 5.6, 6.7, F, 0, 'ladrillo', LAD);
  caja(X0, X1, 8.3, 9.3, F, 0.12, 'ladrillo', LAD);
  caja(19.5, X1, 0, 3.0, F, 0, 'ladrillo', LAD);
  caja(19.5, X1, 3.7, 5.6, F, 0, 'ladrillo', LAD);
  caja(19.5, X1, 6.7, 8.3, F, 0, 'ladrillo', LAD);
  caja(X0, X1, 5.55, 5.63, F - 0.03, 0, 'concreto', 0x4a4039);
  caja(X0, X1, 9.3, 9.36, F - 0.03, 0.15, 'concreto', CON);

  // ---------- Ground floor (hidden behind the viaduct, inferred) ----------
  const porton = (a, b) => {
    caja(a, b, 0, 2.6, -0.06, 0, 'metal', 0x3a3836);
    for (let i = 1; i < 9; i++) {
      const x = a + (b - a) * i / 9;
      caja(x - 0.025, x + 0.025, 0.05, 2.55, -0.1, -0.06, 'metal', 0x25211f);
    }
  };
  porton(5.3, 9.2);
  porton(15.3, 19.1);
  ventana('frente', 9.8, 11.1, 0.05, 2.5, 0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 11.7, 14.7, 0.9, 2.5, 0, {vidrio: VID, marco: NEG, nx: 4, ny: 1});

  // ---------- Second floor ----------
  ventana('frente', 4.9, 6.95, 3.7, 5.6, 0, {vidrio: 0x687071, marco: NEG, nx: 1, ny: 1});
  const persiana = (a, b) => {
    caja(a, b, 3.7, 5.6, -0.04, 0, 'metal', 0x292726);
    const n = Math.round((b - a) / 0.16);
    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.5) * (b - a) / n;
      caja(x - 0.03, x + 0.03, 3.72, 5.58, -0.08, -0.04, 'metal', 0x353230);
    }
  };
  persiana(6.95, 9.4);
  ventana('frente', 9.4, 9.92, 3.7, 5.6, 0, {vidrio: 0x555b59, marco: NEG, nx: 2, ny: 5});
  persiana(9.92, 11.35);
  ventana('frente', 14.75, 16.3, 3.7, 5.6, 0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 16.3, 19.5, 3.7, 5.6, 0, {vidrio: 0x3b4346, marco: NEG, nx: 3, ny: 1});

  // ---------- Third floor ----------
  ventana('frente', 4.9, 7.05, 6.7, 8.3, 0, {vidrio: CLARO, marco: NEG, nx: 6, ny: 4, grosor: 0.05});
  caja(6.62, 6.7, 6.7, 8.3, -0.09, 0, 'metal', NEG);
  caja(7.05, 9.45, 6.7, 8.3, -0.07, 0, 'concreto', EST);
  ventana('frente', 9.45, 10.0, 6.7, 8.3, 0, {vidrio: 0x7d8789, marco: NEG, nx: 2, ny: 5});
  caja(10.0, 11.35, 6.7, 8.3, -0.07, 0, 'concreto', EST);
  ventana('frente', 14.75, 16.25, 6.7, 8.3, 0, {vidrio: 0x7f8b8b, marco: NEG, nx: 5, ny: 5, grosor: 0.05});
  ventana('frente', 16.25, 19.5, 6.7, 8.3, 0, {vidrio: VERDE, marco: NEG, nx: 2, ny: 1});

  // ---------- Projecting bays with chamfered sides ----------
  const prisma = (a, b, ch, y0, y1, zf, mat, col) => {
    const P = [[a, 0], [a + ch, zf], [b - ch, zf], [b, 0]];
    for (let i = 0; i < 3; i++) {
      const p = P[i], q = P[i + 1];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    }
    for (const y of [y0, y1])
      cuad([P[0][0], y, 0], [P[1][0], y, zf], [P[2][0], y, zf], [P[3][0], y, 0], mat, col);
  };
  const mirador = (y0, y1, vid, nx, ny, colBase, colTapa) => {
    const a = 11.35, b = 14.78, ch = 0.38, zf = -0.68;
    prisma(a, b, ch, y0, y1, zf, 'vidrio', vid);
    ventana('frente', a + ch, b - ch, y0, y1, zf, {vidrio: vid, marco: NEG, nx: nx, ny: ny, grosor: 0.06});
    caja(a + ch - 0.05, a + ch + 0.05, y0, y1, zf - 0.03, zf + 0.07, 'metal', NEG);
    caja(b - ch - 0.05, b - ch + 0.05, y0, y1, zf - 0.03, zf + 0.07, 'metal', NEG);
    caja(a - 0.03, a + 0.05, y0, y1, -0.17, 0, 'metal', NEG);
    caja(b - 0.05, b + 0.03, y0, y1, -0.17, 0, 'metal', NEG);
    prisma(a - 0.1, b + 0.1, ch, y0 - 0.2, y0, zf - 0.1, 'concreto', colBase);
    prisma(a - 0.1, b + 0.1, ch, y1, y1 + 0.18, zf - 0.1, 'concreto', colTapa);
  };
  mirador(3.75, 5.6, 0x6c7678, 2, 1, CON, 0x4b4038);
  mirador(6.75, 8.35, 0x8d999d, 9, 5, CON2, 0x65584b);

  // ---------- Top floor: covered open terrace ----------
  caja(X0, X1, 8.45, 11.0, 3.6, 11.55, 'ladrillo', LAD2);
  pano('frente', X0, 16.2, 8.45, 11.0, 3.57, 'liso', 0x77564a);
  ventana('frente', 6.2, 9.8, 8.6, 10.6, 3.56, {vidrio: 0x3c4344, marco: NEG, nx: 4, ny: 1});
  ventana('frente', 11.6, 15.2, 8.6, 10.6, 3.56, {vidrio: 0x3c4344, marco: NEG, nx: 4, ny: 1});
  techo(X0, 16.2, 0.1, 3.6, 8.47, 'concreto', 0x84705f);
  caja(X0, X0 + 0.18, 8.45, 9.3, 0.12, 3.6, 'ladrillo', LAD);
  // glazed room at the right end
  caja(16.2, X1, 8.45, 11.0, 0.1, 3.6, 'ladrillo', LAD);
  ventana('frente', 16.3, 19.65, 9.36, 11.0, 0.1, {vidrio: 0x29383a, marco: NEG, nx: 3, ny: 1});
  ventana('izq', 0.3, 3.4, 9.36, 10.95, 16.2, {vidrio: 0x29383a, marco: NEG, nx: 3, ny: 1});
  // white columns
  for (const x of [4.9, 10.75, 15.92])
    caja(x, x + 0.24, 9.3, 11.0, -0.08, 0.16, 'liso', BLANCO);
  caja(4.9, 5.1, 9.3, 11.0, 3.36, 3.6, 'liso', BLANCO);

  // roof slab, stained fascia and terracotta soffit
  caja(4.82, 19.84, 11.0, 11.5, -0.35, 11.55, 'concreto', CON);
  caja(4.81, 19.85, 11.5, 11.58, -0.4, 11.57, 'concreto', 0x514a40);
  cuad([4.82, 10.99, -0.35], [19.84, 10.99, -0.35], [19.84, 10.99, 3.6], [4.82, 10.99, 3.6], 'liso', TERRA);
  techo(5.0, 19.65, -0.2, 11.4, 11.6, 'concreto', TECHO);
  // stair head and water tank
  caja(11.0, 13.8, 11.58, 12.65, 8.0, 11.2, 'ladrillo', LAD2);
  caja(10.95, 13.85, 12.6, 12.7, 7.95, 11.25, 'concreto', CON2);
  caja(14.6, 16.0, 11.58, 12.5, 8.8, 10.4, 'liso', 0x4d5355);

  // ---------- Vertical yellow parking banner ----------
  caja(4.87, 5.43, 3.35, 5.75, -0.22, F, 'liso', 0xe3cf2c);
  const letras = (txt, a, b) => {
    const h = 2.3 / 11;
    for (let i = 0; i < txt.length; i++)
      aviso('frente', a, b, 5.7 - (i + 1) * h, 5.7 - i * h, -0.23, txt[i], {fondo: 0xe3cf2c, tinta: 0x1a1a14});
  };
  letras('PARQUEADERO', 4.9, 5.14);
  letras('PUBLICO', 5.16, 5.4);

  // ---------- Left side ----------
  for (const [y0, y1] of [[3.9, 5.5], [6.75, 8.25]]) {
    ventana('izq', 0.1, 1.9, y0, y1, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    ventana('izq', 4.6, 6.2, y0, y1, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    ventana('izq', 8.8, 10.4, y0, y1, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    ventana('izq', 16.2, 18.2, y0, y1, 6.75, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }
  ventana('izq', 5.0, 6.4, 9.5, 10.7, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('izq', 8.8, 10.2, 9.5, 10.7, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  for (const y of [3.1, 5.9])
    caja(4.81, X0, y, y + 0.2, 0, 14.4, 'concreto', CON2);

  // ---------- Right side: party wall with light well ----------
  for (const [y0, y1] of [[1.0, 2.4], [3.9, 5.4], [6.75, 8.1]]) {
    ventana('der', 12.4, 14.0, y0, y1, 16.0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    ventana('der', 15.0, 16.6, y0, y1, 16.0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    ventana('fondo', 17.0, 18.8, y0, y1, 11.55, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }

  // ---------- Back ----------
  for (const [y0, y1] of [[1.0, 2.4], [3.9, 5.4], [6.75, 8.1]]) {
    rejilla(0.8, 15.4, y0, y1, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 29.85, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
    }, {margenX: 0.45, margenY: 0});
    ventana('fondo', 16.8, 18.9, y0, y1, 26.65, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }
  for (const y of [3.1, 5.9]) {
    caja(0.05, 16.0, y, y + 0.2, 29.85, 29.89, 'concreto', CON2);
  }
  for (const x of [6.8, 8.9, 11.6, 13.7])
    ventana('fondo', x, x + 1.5, 9.4, 10.7, 11.55, {vidrio: VID, marco: NEG, nx: 2, ny: 1});

  // ---------- Rear flat roofs and parapets ----------
  techo(X0, 16.0, 11.55, 14.45, 8.47, 'concreto', TECHO);
  techo(6.75, 16.0, 14.45, 20.35, 8.47, 'concreto', TECHO);
  techo(0.05, 16.0, 20.35, 29.85, 8.47, 'concreto', TECHO);
  techo(16.0, 19.65, 17.75, 26.65, 8.47, 'concreto', TECHO);
  const murete = (a, b, c, d) => {
    caja(a, b, 8.45, 8.95, c, d, 'ladrillo', LAD2);
    caja(a, b, 8.95, 9.03, c, d, 'concreto', CON2);
  };
  murete(X0, X0 + 0.15, 11.55, 14.45);
  murete(X0 + 0.15, 6.9, 14.3, 14.45);
  murete(6.75, 6.9, 14.45, 20.35);
  murete(0.05, 6.75, 20.35, 20.5);
  murete(0.05, 0.2, 20.5, 29.7);
  murete(0.05, 16.0, 29.7, 29.85);
  murete(15.85, 16.0, 26.65, 29.7);
  murete(16.0, 19.65, 26.5, 26.65);
  murete(19.5, 19.65, 17.9, 26.5);
  murete(16.0, 19.65, 17.75, 17.9);
  murete(15.85, 16.0, 11.55, 17.75);
}
