export const medidas = { ancho: 20.0, fondo: 37.8, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, SOFITO = 0xdcdcda, OSCURO = 0x2f2b28, ALERO = 0x4b4e47;
  const GRIS = 0x5c5e5f, VID = 0x9ba6a4, VIDB = 0x8b9596, CUBIERTA = 0x5a5c56;
  const X0 = 1.6, X1 = 18.4, ZF = 18, RX = 10.4;

  // ---------- main two-storey volume, with recessed entrance ----------
  caja(X0, X1, 3.3, 6.97, 0, ZF, 'liso', BLANCO);
  caja(X0, 6.9, 0, 3.3, 0, ZF, 'liso', BLANCO);
  caja(11.2, X1, 0, 3.3, 0, ZF, 'liso', BLANCO);
  caja(6.9, 11.2, 0, 3.3, 1.2, ZF, 'liso', BLANCO);

  // ---------- low side wings ----------
  caja(0, X0, 0, 5.4, 0.15, 12, 'liso', BLANCO);
  caja(X1, 20, 0, 5.4, 0.15, 12, 'liso', BLANCO);
  caja(0, X0, 5.4, 5.48, 0.1, 12, 'liso', GRIS);
  caja(X1, 20, 5.4, 5.48, 0.1, 12, 'liso', GRIS);

  // left wing: white garage gate
  pano('frente', 0.05, 1.5, 0.05, 3.2, 0.13, 'metal', 0xd3d6d8);
  for (let i = 0; i <= 10; i++) {
    const x = 0.06 + i * 0.138;
    caja(x, x + 0.04, 0.05, 3.15, 0.08, 0.15, 'metal', 0xf0f1f2);
  }
  for (const y of [0.05, 1.6, 3.1]) caja(0.05, 1.5, y, y + 0.09, 0.07, 0.15, 'metal', 0xf0f1f2);
  aviso('frente', 0.55, 1.0, 4.1, 4.65, 0.13, 'P', {fondo: 0xf4f4f4, tinta: 0xb3262b});

  // ---------- windows ----------
  const franja = (xs, y0, y1, p, color) => {
    for (let i = 0; i < xs.length - 1; i++)
      ventana('frente', xs[i], xs[i + 1], y0, y1, p, {vidrio: color, marco: OSCURO, grosor: 0.06, saliente: 0.06});
  };
  // upper floor: three wide windows with narrow side sashes
  franja([1.75, 2.4, 5.9, 6.5], 5.0, 6.82, 0, VID);
  franja([6.75, 7.35, 10.8, 11.3, 11.8], 5.0, 6.82, 0, VID);
  franja([12.0, 12.6, 17.0, 17.9], 5.0, 6.82, 0, VID);

  // ground floor: low row, tall row, security bars showing at the top
  const baja = (xs, p) => {
    franja(xs, 0.85, 1.5, p, VIDB);
    franja(xs, 1.5, 3.25, p, VIDB);
    const a = xs[0] + 0.15, b = xs[xs.length - 1] - 0.1;
    for (let x = a; x < b; x += 0.24)
      pano('frente', x, x + 0.03, 2.72, 3.19, p - 0.04, 'liso', 0xd5d8d8);
  };
  baja([1.95, 2.5, 5.85, 6.45], 0);
  baja([12.2, 12.8, 16.4, 17.2], 0);
  baja([18.55, 19.2, 19.88], 0.15);

  // ---------- entrance ----------
  caja(7.0, 11.9, 0, 0.28, -0.7, 1.2, 'liso', 0x222325);
  caja(6.9, 7.0, 0, 3.3, 0.02, 1.2, 'liso', GRIS);
  caja(11.05, 11.2, 0, 3.3, 0.02, 1.2, 'liso', GRIS);
  caja(6.9, 11.2, 3.18, 3.3, 0.02, 1.2, 'liso', GRIS);
  caja(7.05, 7.8, 0.28, 3.1, 1.1, 1.2, 'liso', 0xf0f0f0);
  caja(10.05, 11.0, 0.28, 3.1, 1.1, 1.2, 'liso', 0xf0f0f0);
  ventana('frente', 7.85, 8.1, 0.28, 3.15, 1.2, {vidrio: 0x59636a, marco: OSCURO, grosor: 0.05});
  ventana('frente', 8.1, 9.7, 0.28, 3.15, 1.2, {vidrio: 0x59636a, marco: OSCURO, grosor: 0.07, nx: 2});
  ventana('frente', 9.7, 10.0, 0.28, 3.15, 1.2, {vidrio: 0x59636a, marco: OSCURO, grosor: 0.05});
  for (let i = 0; i < 11; i++) {
    const x = 8.2 + i * 0.137;
    pano('frente', x, x + 0.025, 0.36, 1.05, 1.15, 'liso', 0xd8dada);
    pano('frente', x, x + 0.025, 2.5, 3.08, 1.15, 'liso', 0xd8dada);
  }
  caja(8.7, 9.15, 1.55, 1.7, 1.12, 1.2, 'metal', 0x17181a);
  // round yellow sticker (octagon)
  {
    const cx = 8.35, cy = 2.8, r = 0.19, z = 1.13, k = 0.41;
    const c = 0xd9bd2f;
    cuad([cx - r, cy - r * k, z], [cx + r, cy - r * k, z], [cx + r, cy + r * k, z], [cx - r, cy + r * k, z], 'liso', c);
    cuad([cx - r, cy + r * k, z], [cx + r, cy + r * k, z], [cx + r * k, cy + r, z], [cx - r * k, cy + r, z], 'liso', c);
    cuad([cx - r * k, cy - r, z], [cx + r * k, cy - r, z], [cx + r, cy - r * k, z], [cx - r, cy - r * k, z], 'liso', c);
  }
  // house number plates
  caja(10.1, 10.4, 2.95, 3.07, 1.07, 1.12, 'liso', 0x2a2a2a);
  caja(1.65, 1.9, 3.08, 3.2, -0.03, 0.02, 'liso', 0x2a2a2a);

  // ---------- low gabled roof with thick rounded eave ----------
  const YE = 7.65, YR = 8.2;
  const anillo = (d, dy) => [
    [d, YE + dy, -1.2 + d],
    [RX, YR + dy, -1.5 + d],
    [20 - d, YE + dy, -1.2 + d],
    [20 - d, YE + dy, 18.8 - d],
    [RX, YR + dy, 18.8 - d],
    [d, YE + dy, 18.8 - d]
  ];
  const perfil = [[0.25, 0], [0.06, -0.13], [0, -0.35], [0.08, -0.58], [0.28, -0.75]];
  const anillos = perfil.map(q => anillo(q[0], q[1]));
  for (let k = 0; k < anillos.length - 1; k++) {
    const A = anillos[k], B = anillos[k + 1];
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6;
      cuad(B[i], B[j], A[j], A[i], 'liso', ALERO);
    }
  }
  const T = anillos[0], S = anillos[anillos.length - 1];
  cuad(T[0], T[1], T[4], T[5], 'concreto', CUBIERTA);
  cuad(T[1], T[2], T[3], T[4], 'concreto', CUBIERTA);
  cuad(S[0], S[1], S[4], S[5], 'liso', SOFITO);
  cuad(S[1], S[2], S[3], S[4], 'liso', SOFITO);
  // wall infill up to the sloping soffit
  for (const z of [-0.01, ZF + 0.01]) {
    cuad([X0, 6.85, z], [RX, 6.85, z], [RX, 7.45, z], [X0, 6.98, z], 'liso', BLANCO);
    cuad([RX, 6.85, z], [X1, 6.85, z], [X1, 6.98, z], [RX, 7.45, z], 'liso', BLANCO);
  }
  // floodlights on the eave
  for (const x of [5.1, 15.3]) {
    const y = x < RX ? YE + (YR - YE) * x / RX : YE + (YR - YE) * (20 - x) / (20 - RX);
    caja(x - 0.22, x + 0.22, y - 0.12, y + 0.1, -1.44, -1.0, 'metal', x < RX ? 0xc9ccca : 0x2b2c2c);
  }
  // small soffit lamps
  for (const x of [4.5, 9.2, 14.8]) {
    const y = x < RX ? 6.9 + 0.55 * (x - 0.28) / (RX - 0.28) : 6.9 + 0.55 * (19.72 - x) / (19.72 - RX);
    caja(x - 0.07, x + 0.07, y - 0.06, y + 0.04, -0.7, -0.56, 'liso', 0x555555);
  }

  // ---------- sides of the main volume, behind the wings ----------
  for (const z of [13, 15.4]) {
    ventana('izq', z, z + 1.6, 5.0, 6.6, X0, {vidrio: VID, marco: OSCURO, nx: 2});
    ventana('der', z, z + 1.6, 5.0, 6.6, X1, {vidrio: VID, marco: OSCURO, nx: 2});
  }

  // ---------- rear single-storey volume (inferred) ----------
  const bx0 = 3.0, bx1 = 17.0, bz1 = 29.5;
  caja(bx0, bx1, 0, 3.5, ZF, bz1, 'liso', 0xdedfde);
  techo(bx0 + 0.2, bx1 - 0.2, ZF, bz1 - 0.2, 3.52, 'concreto', 0x8b8c88);
  caja(bx0, bx0 + 0.2, 3.5, 3.9, ZF, bz1, 'liso', 0xdedfde);
  caja(bx1 - 0.2, bx1, 3.5, 3.9, ZF, bz1, 'liso', 0xdedfde);
  caja(bx0 + 0.2, bx1 - 0.2, 3.5, 3.9, bz1 - 0.2, bz1, 'liso', 0xdedfde);
  caja(8.5, 11.5, 3.5, 3.8, 22, 25, 'metal', 0x8d9193);
  techo(8.65, 11.35, 22.15, 24.85, 3.82, 'vidrio', 0x8fa3a8);

  // rear openings
  rejilla(3.6, 16.4, 0.9, 2.8, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) {
      caja(a0 + 0.4, a1 - 0.4, 0, 2.5, bz1, bz1 + 0.05, 'metal', 0x6a6d6e);
    } else {
      ventana('fondo', a0, a1, y0, y1, bz1, {vidrio: VIDB, marco: OSCURO, nx: 3});
    }
  }, {margenX: 0.4, margenY: 0});
  rejilla(2.0, 18.0, 5.0, 6.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: OSCURO, nx: 3});
  }, {margenX: 0.4, margenY: 0});
  for (const z of [20, 23.2, 26.4]) {
    ventana('izq', z, z + 1.8, 1.0, 2.7, bx0, {vidrio: VIDB, marco: OSCURO, nx: 2});
    ventana('der', z, z + 1.8, 1.0, 2.7, bx1, {vidrio: VIDB, marco: OSCURO, nx: 2});
  }
}
