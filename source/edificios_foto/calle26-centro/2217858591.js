export const medidas = { ancho: 13.4, fondo: 15.9, alto: 11.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc2a4, PIER = 0xc9bea4, PIEDRA = 0xc9ac78, JUNTA = 0xa08a62;
  const VID = 0x5d6a70, MARCO = 0x6f7272, BLANCO = 0xd9d8d2, OSC = 0x24262a;
  const NAR = 0xe8622c, AZUL = 0x1f2f8f;
  const XL = 0.5, ZF = 0.1, XR = 13.1, Y1 = 3.0, H = 2.85, YR = 11.55, ALTO = 11.8;
  const GX = 1.1, GZ = 0.9;

  // box projecting d outwards from wall plane p
  function sal(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else caja(p - d, p, y0, y1, a0, a1, mat, col);
  }

  // ---------- upper volumes ----------
  caja(XL, XR, Y1, YR, ZF, 11.0, 'concreto', CREMA);
  caja(XL, 8.3, Y1, YR, 11.0, 15.8, 'concreto', CREMA);
  // slightly oblique right party wall
  cuad([13.1, 0, 0.9], [13.4, 0, 11.0], [13.4, YR, 11.0], [13.1, YR, 0.1], 'concreto', 0xc4b89c);
  pano('fondo', 13.05, 13.4, 0, YR, 11.0, 'concreto', 0xc4b89c);
  cuad([13.1, ALTO, 0.1], [13.4, ALTO, 11.0], [13.1, ALTO, 11.0], [13.05, ALTO, 5], 'concreto', 0x8f8d86);
  cuad([13.1, YR, 0.1], [13.4, YR, 11.0], [13.4, ALTO, 11.0], [13.1, ALTO, 0.1], 'liso', BLANCO);
  pano('fondo', 13.05, 13.4, YR, ALTO, 11.0, 'liso', BLANCO);
  // underside of the overhang
  cuad([XL, Y1, ZF], [XR, Y1, ZF], [XR, Y1, 1.8], [XL, Y1, 1.8], 'liso', 0xb9b3a4);
  cuad([XL, Y1, 1.8], [1.6, Y1, 1.8], [1.6, Y1, 15.8], [XL, Y1, 15.8], 'liso', 0xb9b3a4);

  // ---------- roof slab with eaves ----------
  caja(0, XR, YR, ALTO, -0.7, 11.05, 'liso', BLANCO);
  caja(0, 8.4, YR, ALTO, 11.05, 15.9, 'liso', BLANCO);
  cuad([0, YR - 0.01, -0.7], [XR, YR - 0.01, -0.7], [XR, YR - 0.01, ZF], [0, YR - 0.01, ZF], 'liso', 0xc4c3be);
  cuad([0, YR - 0.01, ZF], [XL, YR - 0.01, ZF], [XL, YR - 0.01, 15.9], [0, YR - 0.01, 15.9], 'liso', 0xc4c3be);
  techo(0.25, 12.9, -0.45, 10.85, ALTO + 0.02, 'concreto', 0x8f8d86);
  techo(0.25, 8.15, 10.85, 15.65, ALTO + 0.02, 'concreto', 0x8f8d86);
  for (const x of [1.6, 5.2, 8.8, 11.6]) caja(x, x + 0.12, ALTO - 0.02, 11.93, -0.7, -0.1, 'metal', 0x55565a);
  for (const z of [3.5, 9.5]) caja(0, 0.6, ALTO - 0.02, 11.93, z, z + 0.12, 'metal', 0x55565a);

  // ---------- spandrels and windows ----------
  const tonos = [0xcdb27e, 0xc4a570, 0xd4bd8d, 0xc9ad7b, 0xd0b888, 0xbf9f6a];
  function antepecho(cara, a0, a1, y0, y1, p, tipo, s){
    if (tipo === 'rayas') {
      pano(cara, a0, a1, y0, y1, p - 0.015, 'liso', 0x8f7a54);
      const n = Math.round((a1 - a0) / 0.19), w = (a1 - a0) / n;
      for (let i = 0; i < n; i++)
        pano(cara, a0 + i * w + 0.015, a0 + (i + 1) * w - 0.015, y0 + 0.05, y1 - 0.05, p - 0.035, 'concreto', tonos[(i * 5 + s * 3 + (i >> 2)) % 6]);
    } else if (tipo === 'lamas') {
      pano(cara, a0, a1, y0, y1, p - 0.015, 'liso', 0x8f7a54);
      for (let i = 0; i < 7; i++) {
        const h = (y1 - y0) / 7;
        pano(cara, a0 + 0.03, a1 - 0.03, y0 + i * h + 0.02, y0 + (i + 1) * h - 0.02, p - 0.035, 'concreto', tonos[(i * 5 + s) % 6]);
      }
    } else {
      const marm = [0xd3c199, 0xcfba8e, 0xd8c8a4, 0xcbb084, 0xd5c49e, 0xc4a183];
      const n = Math.max(3, Math.round((a1 - a0) / 0.6)), w = (a1 - a0) / n;
      for (let i = 0; i < n; i++)
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y0, y1, p - 0.02, 'concreto', marm[(i * 7 + s * 5 + (i >> 1)) % 6]);
    }
  }
  function vano(cara, b, p, f){
    const y0 = Y1 + f * H, ym = y0 + 1.1, y1 = y0 + H;
    antepecho(cara, b.a0, b.a1, y0 + 0.08, ym - 0.06, p, b.tipo, f + b.n);
    sal(cara, b.a0, b.a1, y0, y0 + 0.08, p, 0.07, 'concreto', 0xbdae90);
    sal(cara, b.a0, b.a1, ym - 0.06, ym + 0.02, p, 0.13, 'concreto', 0xb9a78a);
    ventana(cara, b.a0, b.a1, ym + 0.02, y1 - 0.03, p, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: b.n, ny: 1});
    // transoms: high one across, low one on alternate panes
    sal(cara, b.a0, b.a1, y1 - 0.48, y1 - 0.44, p, 0.06, 'metal', MARCO);
    const w = (b.a1 - b.a0) / b.n;
    for (let i = 0; i < b.n; i++)
      if (b.n < 3 || i % 3 !== 1) sal(cara, b.a0 + i * w, b.a0 + (i + 1) * w, ym + 0.42, ym + 0.46, p, 0.06, 'metal', MARCO);
  }
  const frente = [
    {a0: 0.85, a1: 4.25, n: 4, tipo: 'rayas'},
    {a0: 4.6, a1: 5.75, n: 2, tipo: 'lamas'},
    {a0: 6.1, a1: 10.8, n: 8, tipo: 'liso'},
    {a0: 11.12, a1: 12.8, n: 3, tipo: 'rayas'}
  ];
  const lado = [
    {a0: 4.25, a1: 6.65, n: 4, tipo: 'rayas'},
    {a0: 7.0, a1: 12.2, n: 8, tipo: 'liso'},
    {a0: 12.6, a1: 15.35, n: 4, tipo: 'liso'}
  ];
  for (let f = 0; f < 3; f++) {
    for (const b of frente) vano('frente', b, ZF, f);
    for (const b of lado) vano('izq', b, XL, f);
  }
  // continuous vertical piers
  for (const [a, b] of [[XL, 0.85], [4.25, 4.6], [5.75, 6.1], [10.8, 11.12], [12.8, XR]])
    sal('frente', a, b, Y1, YR, ZF, 0.16, 'concreto', PIER);
  for (const [a, b] of [[4.0, 4.25], [6.65, 7.0], [12.2, 12.6], [15.35, 15.8]])
    sal('izq', a, b, Y1, YR, XL, 0.16, 'concreto', PIER);

  // ---------- blank stone wall at the corner (left side) ----------
  sal('izq', -0.06, 4.0, Y1, YR, XL, 0.1, 'concreto', JUNTA);
  const piedra = [0xcbab73, 0xc49e62, 0xd2b684, 0xc8a56b, 0xd6bf92, 0xb98f52, 0xcdb07c];
  rejilla(-0.06, 4.0, Y1, YR, 4, 12, (a0, a1, y0, y1, i, j) => {
    const c = j === 0 ? 0xd3c29c : piedra[(i * 3 + j * 5 + ((i * j) % 4)) % 7];
    pano('izq', a0 + 0.008, a1 - 0.008, y0 + 0.008, y1 - 0.008, XL - 0.115, 'concreto', c);
  });

  // ---------- opened sashes ----------
  for (const f of [0, 1, 2]) {
    const y = Y1 + f * H + 1.5;
    if (f > 0) {
      inclinado(4.65, 5.7, y - 0.3, -0.45, y, 0.04, 'vidrio', 0x7b8a8c);
      caja(4.65, 5.7, y - 0.33, y - 0.29, -0.47, -0.43, 'metal', MARCO);
    }
  }
  for (const f of [1, 2]) {
    const y = Y1 + f * H + 1.25;
    cuad([XL - 0.05, y, 6.3], [0.02, y, 6.55], [0.02, y + 1.0, 6.55], [XL - 0.05, y + 1.0, 6.3], 'vidrio', 0x7b8a8c);
  }
  inclinado(11.7, 12.2, 10.7, -0.25, 11.0, 0.04, 'vidrio', 0x7b8a8c);

  // rental signs on the first upper floor
  aviso('frente', 7.6, 8.5, 4.45, 5.15, ZF - 0.08, 'ARRIENDO', {fondo: 0xf0eeee, tinta: 0xc02a2a});
  aviso('frente', 9.3, 10.4, 4.6, 5.4, ZF - 0.08, 'SE ARRIENDA', {fondo: 0xe6d43a, tinta: 0x222222});
  aviso('izq', 8.7, 9.6, 4.5, 5.3, XL - 0.08, 'SE ARRIENDA', {fondo: 0xe6d43a, tinta: 0x222222});
  aviso('izq', 10.4, 11.2, 4.4, 5.1, XL - 0.08, 'ARRIENDO', {fondo: 0xf0eeee, tinta: 0xc02a2a});
  aviso('izq', 4.35, 5.4, 4.5, 5.4, XL - 0.08, 'SE ARRIENDA', {fondo: 0xe6d43a, tinta: 0x222222});
  // street plate and floodlights
  aviso('frente', 0.92, 1.6, 3.3, 3.65, ZF - 0.05, 'CALLE 26', {fondo: 0x2f5a5c, tinta: 0xffffff});
  for (const x of [0.6, 5.85]) {
    caja(x, x + 0.06, 5.0, 5.06, -0.4, 0, 'metal', OSC);
    caja(x - 0.12, x + 0.2, 4.9, 5.1, -0.5, -0.35, 'metal', OSC);
  }
  for (const z of [4.1, 6.8]) {
    caja(0.05, 0.4, 5.0, 5.06, z, z + 0.06, 'metal', OSC);
    caja(0.02, 0.17, 4.9, 5.1, z - 0.12, z + 0.2, 'metal', OSC);
  }

  // ---------- ground floor volumes ----------
  const MURO = 0xd2c8b4;
  caja(GX, 4.95, 0, Y1, GZ, 7.0, 'concreto', MURO);
  caja(1.55, XR, 0, Y1, 1.7, 11.0, 'concreto', 0xb8ad98);
  caja(GX, 8.3, 0, Y1, 8.7, 15.8, 'concreto', 0xcdb994);
  caja(1.55, 8.3, 0, Y1, 7.0, 8.7, 'concreto', 0xd6d0c4);

  // front: piers and lintel over the recessed shops
  for (const [a, b] of [[6.6, 7.15], [8.4, 9.15], [10.95, 11.25], [12.92, XR]])
    caja(a, b, 0, Y1, GZ, 1.7, 'concreto', 0xc7b48e);
  caja(4.95, XR, 2.65, Y1, GZ + 0.04, 1.7, 'liso', 0x8a7a62);
  cuad([4.95, 2.64, GZ + 0.04], [XR, 2.64, GZ + 0.04], [XR, 2.64, 1.7], [4.95, 2.64, 1.7], 'liso', 0x6b604f);
  // green shop
  pano('frente', 4.95, 6.6, 0, 2.65, 1.68, 'liso', 0x4f8a2c);
  pano('frente', 5.35, 6.35, 0, 2.2, 1.66, 'liso', OSC);
  caja(5.6, 6.5, 0, 0.95, 1.1, 1.68, 'liso', 0xe9e4e4);
  aviso('frente', 5.62, 6.48, 0.1, 0.85, 1.08, 'HELADOS', {fondo: 0xc3203f, tinta: 0xffffff});
  caja(5.0, 5.3, 0, 1.8, 1.2, 1.68, 'metal', 0x5b7a3a);
  // second opening
  pano('frente', 7.15, 8.4, 0, 2.65, 1.68, 'liso', 0x35322f);
  ventana('frente', 7.2, 8.35, 0.05, 2.1, 1.66, {vidrio: 0x3d4548, marco: 0x77736a, nx: 2, ny: 1});
  // bakery opening with rolled shutter
  pano('frente', 9.15, 10.95, 0, 2.65, 1.68, 'liso', 0x2b2927);
  ventana('frente', 9.25, 10.85, 0.05, 2.25, 1.66, {vidrio: 0x3a4042, marco: 0x55524c, nx: 3, ny: 2});
  caja(9.15, 10.95, 2.28, 2.66, 1.0, 1.35, 'metal', 0xa39a7c);
  for (let i = 0; i < 4; i++) pano('frente', 9.15, 10.95, 2.31 + i * 0.09, 2.33 + i * 0.09, 0.99, 'metal', 0x716a55);
  // glass doors
  ventana('frente', 11.27, 12.9, 0.08, 2.63, 1.15, {vidrio: 0x59656a, marco: 0xb5b5b0, nx: 3, ny: 1});
  caja(11.25, 12.92, 0, 2.65, 1.16, 1.7, 'liso', 0x4a4a48);
  // zigzag lattice frieze
  for (let i = 0; i < 16; i++) {
    const x = 9.2 + i * 0.235, u = i % 2;
    cuad([x, u ? 2.96 : 2.69, GZ + 0.02], [x + 0.03, u ? 2.96 : 2.69, GZ + 0.02], [x + 0.265, u ? 2.69 : 2.96, GZ + 0.02], [x + 0.235, u ? 2.69 : 2.96, GZ + 0.02], 'liso', 0x3a332a);
  }

  // pharmacy barred window
  ventana('frente', 1.75, 4.3, 0.65, 2.32, GZ, {vidrio: 0x6a7272, marco: 0x8b8268, nx: 3, ny: 1});
  for (let i = 0; i <= 18; i++) {
    const x = 1.75 + i * 0.14;
    caja(x, x + 0.025, 0.6, 2.33, GZ - 0.13, GZ - 0.1, 'metal', 0x9a9072);
  }
  for (const y of [0.62, 1.2, 1.8]) caja(1.73, 4.32, y, y + 0.03, GZ - 0.14, GZ, 'metal', 0x9a9072);
  pano('frente', 3.7, 4.05, 0.2, 0.45, GZ - 0.02, 'metal', 0x6d5f45);

  // pharmacy signs wrapping the corner
  caja(GX - 0.25, 4.95, 2.34, 2.99, GZ - 0.25, GZ, 'liso', AZUL);
  caja(GX - 0.25, GX, 2.34, 2.99, GZ - 0.25, 5.2, 'liso', AZUL);
  const zs = GZ - 0.27, xs = GX - 0.27;
  cuad([1.65, 2.34, zs], [2.1, 2.34, zs], [2.1, 2.99, zs], [1.95, 2.99, zs], 'liso', NAR);
  pano('frente', 2.1, 4.95, 2.34, 2.99, zs, 'liso', NAR);
  aviso('frente', 2.3, 4.7, 2.65, 2.96, zs - 0.015, 'DROGUERÍA', {fondo: NAR, tinta: 0xffffff});
  aviso('frente', 2.5, 4.5, 2.38, 2.63, zs - 0.015, 'FAMIFARMA.26', {fondo: NAR, tinta: 0xffffff});
  cuad([xs, 2.34, 4.6], [xs, 2.34, 4.2], [xs, 2.99, 4.2], [xs, 2.99, 4.35], 'liso', NAR);
  pano('izq', 1.0, 4.2, 2.34, 2.99, xs, 'liso', NAR);
  aviso('izq', 2.15, 4.1, 2.65, 2.96, xs - 0.015, 'DROGUERÍA', {fondo: NAR, tinta: 0xffffff});
  aviso('izq', 2.25, 4.0, 2.38, 2.63, xs - 0.015, 'FAMIFARMA.26', {fondo: NAR, tinta: 0xffffff});
  pano('izq', 2.02, 2.05, 2.38, 2.95, xs - 0.015, 'liso', 0xffffff);
  aviso('izq', 1.05, 1.95, 2.7, 2.93, xs - 0.015, 'INYECTOLOGÍA', {fondo: NAR, tinta: 0xffffff});
  aviso('izq', 1.05, 1.95, 2.4, 2.62, xs - 0.015, '322 724 1121', {fondo: NAR, tinta: 0xffffff});

  // ---------- ground floor, left side ----------
  // pharmacy entrance with drinks fridge
  pano('izq', 1.45, 3.0, 0, 2.3, GX - 0.02, 'liso', 0x33383a);
  ventana('izq', 1.5, 2.35, 0.05, 2.28, GX - 0.02, {vidrio: 0x59676a, marco: 0x55524c, nx: 2, ny: 3});
  caja(GX - 0.12, GX, 0.05, 2.0, 2.4, 2.95, 'liso', 0xb5121b);
  pano('izq', 2.46, 2.89, 0.75, 1.65, GX - 0.13, 'vidrio', 0x3b2a2c);
  aviso('izq', 2.44, 2.91, 1.7, 1.95, GX - 0.13, 'Coca-Cola', {fondo: 0xc8141e, tinta: 0xffffff});
  aviso('izq', 1.02, 1.4, 2.08, 2.28, GX - 0.03, '25A-95', {fondo: 0xe8e8e4, tinta: 0x222222});
  aviso('izq', 3.1, 3.4, 1.9, 2.2, GX - 0.03, 'QR', {fondo: 0xd0287c, tinta: 0xffffff});
  ventana('izq', 3.5, 4.95, 0.85, 2.3, GX, {vidrio: 0x6d7c80, marco: 0x5f6263, nx: 2, ny: 2});
  ventana('izq', 5.5, 5.85, 0.85, 2.75, GX, {vidrio: 0x6d7c80, marco: 0x5f6263, nx: 1, ny: 3});
  // recessed main entrance and steps
  pano('izq', 7.15, 8.05, 0.45, 2.9, 1.53, 'liso', 0x3b2625);
  caja(1.46, 1.55, 1.0, 2.2, 7.28, 7.32, 'metal', 0xb9b9b4);
  caja(1.46, 1.55, 1.5, 1.85, 8.25, 8.45, 'metal', 0x8e9090);
  caja(0.75, 1.55, 0, 0.45, 6.5, 8.9, 'concreto', 0x7a6a5f);
  caja(0.4, 0.75, 0, 0.3, 6.5, 8.9, 'concreto', 0x85766a);
  caja(0.05, 0.4, 0, 0.15, 6.5, 8.9, 'concreto', 0x8f8276);
  // office windows and secondary door
  ventana('izq', 9.3, 11.8, 0.95, 2.85, GX, {vidrio: 0x5f7476, marco: 0x5f6263, nx: 3, ny: 3});
  ventana('izq', 12.7, 13.5, 0.95, 2.85, GX, {vidrio: 0x5f7476, marco: 0x5f6263, nx: 1, ny: 3});
  pano('izq', 14.2, 15.3, 0, 2.5, GX - 0.02, 'liso', 0x6b5238);
  for (let i = 0; i < 6; i++) pano('izq', 14.24 + i * 0.18, 14.36 + i * 0.18, 0.05, 2.45, GX - 0.035, 'liso', 0x8a6c49);
  // planter
  caja(0.05, GX, 0, 0.6, 8.9, 13.9, 'concreto', 0xc8bda6);
  for (let i = 0; i < 9; i++)
    caja(0.15 + (i % 2) * 0.08, 0.95, 0.58, 0.82 + ((i * 3) % 4) * 0.09, 9.0 + i * 0.53, 9.5 + i * 0.53, 'liso', [0x35502b, 0x40602f, 0x2e4726][i % 3]);

  // ---------- back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = Y1 + f * H + 1.12;
    for (const [a, b, n] of [[1.2, 3.4, 3], [4.6, 5.6, 1], [6.0, 7.7, 2]])
      ventana('fondo', a, b, y, y + 1.5, 15.8, {vidrio: VID, marco: MARCO, nx: n, ny: 2});
    ventana('fondo', 9.2, 12.4, y, y + 1.5, 11.0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }
  ventana('fondo', 1.6, 3.4, 1.0, 2.4, 15.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('fondo', 5.0, 5.95, 0, 2.15, 15.82, 'metal', 0x5c5a55);
}
