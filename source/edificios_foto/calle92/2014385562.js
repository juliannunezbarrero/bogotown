export const medidas = { ancho: 26.7, fondo: 22.9, alto: 32.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb08a68, BRICK2 = 0xa67c5a, CREAM = 0xd8cfb2, BAND = 0xcfc8b4, LINE = 0xaaa288;
  const DARK = 0x2b2826, FRAME = 0x4a4641, GLASS = 0x9fb2b8, GLASSD = 0x4c5a5e;
  const GREEN = 0x55703a, GREEN2 = 0x6f8a45, WOOD = 0x4a2c20, ROOF = 0x8d8a83;
  const L = 0.15, R = 26.5, B = 22.6, H0 = 3.6, FH = 2.85, N = 9, TOP = H0 + N * FH;
  const Z = 2.2, CZ = 0.25;
  const soffit = (x0, x1, y, z0, z1, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- main volumes ----------
  caja(L, R, 0, H0, Z, B, 'ladrillo', BRICK2);
  caja(L, R, H0, TOP, Z, B, 'ladrillo', BRICK);
  caja(L, 4.2, H0, TOP, 0, Z, 'ladrillo', BRICK);
  caja(4.2, 7.8, H0, TOP, CZ, Z, 'liso', CREAM);
  caja(10.8, 13.3, H0, TOP, 0.35, Z, 'ladrillo', BRICK2);
  caja(17, 21.5, H0, TOP, CZ, Z, 'liso', CREAM);
  caja(21.5, R, H0, TOP, 0, Z, 'ladrillo', BRICK);
  soffit(L, 4.2, H0, 0, Z, 'liso', BAND);
  soffit(4.2, 7.8, H0, CZ, Z, 'liso', BAND);
  soffit(17, 21.5, H0, CZ, Z, 'liso', BAND);
  soffit(21.5, R, H0, 0, Z, 'liso', BAND);

  // ---------- ground floor ----------
  pano('frente', L, 17, 0, H0, Z - 0.02, 'liso', DARK);
  ventana('frente', 7.9, 10.1, 0.3, 2.9, Z - 0.03, {vidrio: GLASSD, marco: DARK, nx: 2});
  ventana('frente', 13.7, 16.7, 0.3, 2.9, Z - 0.03, {vidrio: GLASSD, marco: DARK, nx: 3});
  const columna = (cx, rx, rz) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const xa = cx - rx * Math.cos(a), za = Z - rz * Math.sin(a);
      const xb = cx - rx * Math.cos(b), zb = Z - rz * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, H0, zb], [xa, H0, za], 'concreto', 0xbdb59c);
    }
  };
  columna(2.1, 1.3, 1.5);
  columna(6.2, 1.1, 1.4);
  columna(11.9, 1.5, 1.5);
  // cream panelled wall
  caja(17, 19.7, 0, H0, 0.7, Z, 'liso', CREAM);
  for (let k = 1; k < 7; k++) pano('frente', 17, 19.7, k * 0.5, k * 0.5 + 0.025, 0.69, 'liso', LINE);
  // lobby with vertical timber slats, brick corner pier
  pano('frente', 19.7, 25.6, 0, H0, 1.2, 'vidrio', 0x3a4244);
  soffit(19.7, 25.6, 0.02, 1.2, Z, 'liso', DARK);
  caja(19.7, 25.6, 3.15, H0, 0.4, 1.2, 'liso', DARK);
  for (let i = 0; i < 17; i++) {
    const x = 19.75 + i * 0.355;
    if (i === 3 || i === 4) continue;
    caja(x, x + 0.14, 0, 3.15, 0.42, 0.72, 'liso', WOOD);
  }
  caja(25.6, R, 0, H0, 0, Z, 'ladrillo', BRICK);
  aviso('frente', 20.5, 21.7, 3.2, 3.52, 0.38, '2028', {fondo: DARK, tinta: 0xc9c2b0});

  // ---------- balcony extents for floors 2..10 ----------
  const izqX = [4.6, 7.0, 4.6, 7.0, 4.6, 4.6, 7.0, 7.0, 4.6];
  const derX = [20.6, 20.6, 17.6, 20.6, 20.6, 17.6, 20.6, 20.6, 17.6];
  const verde = [3, 3, 1, 1, 2, 3, 1, 1, 1];

  for (let f = 0; f < N; f++) {
    const y = H0 + f * FH, x0 = izqX[f], x1 = derX[f];
    const yb = y - 0.35, yt = y + 0.55;

    // planter band and slab
    caja(x0, x1, yb, yt, -1.1, -0.3, 'concreto', BAND);
    caja(x0, 7.8, yb, yt, -0.3, CZ, 'concreto', BAND);
    caja(17, x1, yb, yt, -0.3, CZ, 'concreto', BAND);
    caja(7.8, 17, yb, y, -0.3, Z, 'concreto', BAND);
    soffit(x0, x1, yb, -1.1, CZ, 'concreto', 0xb5ad98);
    soffit(7.8, 17, yb, CZ, Z, 'concreto', 0xb5ad98);

    // recessed terraces
    pano('frente', 7.8, 10.8, y, y + FH - 0.35, Z - 0.02, 'liso', CREAM);
    pano('frente', 13.3, 17, y, y + FH - 0.35, Z - 0.02, 'liso', CREAM);
    ventana('frente', 8.0, 10.7, y + 0.03, y + 2.3, Z - 0.03, {vidrio: GLASSD, marco: FRAME, nx: 2});
    ventana('frente', 13.5, 16.8, y + 0.03, y + 2.3, Z - 0.03, {vidrio: GLASSD, marco: FRAME, nx: 3});
    if (f < 3) {
      baranda('frente', 7.8, 10.8, y, -0.2, {alto: 1.0, color: 0x33363a, cada: 0.5});
      baranda('frente', 13.3, 17, y, -0.2, {alto: 1.0, color: 0x33363a, cada: 0.5});
    }

    // cream wall windows, with side louvre
    ventana('frente', 5.0, 6.8, y + 0.6, y + 2.4, CZ, {vidrio: GLASS, marco: FRAME});
    pano('frente', 5.44, 5.5, y + 0.66, y + 2.34, CZ - 0.05, 'metal', FRAME);
    ventana('frente', 18.0, 20.1, y + 0.6, y + 2.4, CZ, {vidrio: GLASS, marco: FRAME});
    pano('frente', 18.5, 18.56, y + 0.66, y + 2.34, CZ - 0.05, 'metal', FRAME);
    caja(20.1, 20.38, y + 0.55, y + 2.4, CZ - 0.06, CZ, 'metal', 0x3c3935);
    for (let s = 1; s < 8; s++)
      pano('frente', 20.12, 20.36, y + 0.55 + s * 0.22, y + 0.6 + s * 0.22, CZ - 0.07, 'metal', 0x69645c);

    // horizontal joints of the cream cladding
    for (let k = 0; k < 6; k++) {
      const yl = y + 0.1 + k * 0.475, h = 0.025, p = CZ - 0.01;
      if (yl > y + 0.5 && yl < y + 2.42) {
        pano('frente', 4.2, 4.98, yl, yl + h, p, 'liso', LINE);
        pano('frente', 6.82, 7.8, yl, yl + h, p, 'liso', LINE);
        pano('frente', 17, 17.98, yl, yl + h, p, 'liso', LINE);
        pano('frente', 20.4, 21.5, yl, yl + h, p, 'liso', LINE);
      } else {
        pano('frente', 4.2, 7.8, yl, yl + h, p, 'liso', LINE);
        pano('frente', 17, 21.5, yl, yl + h, p, 'liso', LINE);
      }
    }

    // brick bays: one window per floor
    ventana('frente', 0.95, 3.05, y + 0.6, y + 2.4, 0, {vidrio: GLASS, marco: FRAME});
    pano('frente', 1.4, 1.46, y + 0.66, y + 2.34, -0.05, 'metal', FRAME);
    ventana('frente', 22.6, 25.3, y + 0.55, y + 2.45, 0, {vidrio: GLASS, marco: FRAME});
    pano('frente', 23.05, 23.11, y + 0.61, y + 2.39, -0.05, 'metal', FRAME);

    // planting that spills over the balconies
    const paso = 0.55, n = Math.floor((x1 - x0) / paso);
    for (let i = 0; i < n; i++) {
      const q = (i * 7 + f * 5 + (i * i) % 11) % 10;
      const xa = x0 + i * paso;
      if (q < verde[f] * 3) {
        const cae = 0.18 + 0.075 * ((q * 3 + i) % 9) * (f === 0 ? 1.15 : 0.8);
        caja(xa, xa + paso * 0.9, yt - cae, yt + 0.06, -1.15, -1.1, 'liso', q % 2 ? GREEN : GREEN2);
      }
      if (verde[f] > 1 && q < 8)
        caja(xa, xa + paso * 0.85, yt, yt + 0.12 + 0.045 * (q % 5), -0.95, -0.5, 'liso', q % 3 ? GREEN2 : GREEN);
    }

    // right side: cream framed window pairs
    const grupos = [[5, 10.4], [13, 18.4]];
    for (let g = 0; g < 2; g++) {
      const a = grupos[g][0], b = grupos[g][1];
      caja(R, R + 0.1, y + 0.3, y + 2.6, a, b, 'liso', CREAM);
      ventana('der', a + 0.3, a + 2.1, y + 0.6, y + 2.35, R + 0.1, {vidrio: GLASS, marco: FRAME, nx: 2});
      ventana('der', b - 2.1, b - 0.3, y + 0.6, y + 2.35, R + 0.1, {vidrio: GLASS, marco: FRAME, nx: 2});
      pano('der', a + 2.3, b - 2.3, y + 0.6, y + 2.35, R + 0.11, 'ladrillo', BRICK);
    }
    ventana('der', 20.1, 21.3, y + 0.9, y + 2.3, R, {vidrio: GLASS, marco: FRAME});

    // left side: mostly blank wall with small windows
    ventana('izq', 8, 9.2, y + 0.9, y + 2.3, L, {vidrio: GLASS, marco: FRAME});
    ventana('izq', 15, 16.2, y + 0.9, y + 2.3, L, {vidrio: GLASS, marco: FRAME});

    // back
    caja(8, 18.6, y - 0.15, y + 0.15, B, B + 0.15, 'concreto', BAND);
    rejilla(1, 25.6, y + 0.65, y + 2.35, 6, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, {vidrio: GLASS, marco: FRAME, nx: 2});
    }, {margenX: 0.8, margenY: 0});
  }

  // back and side ground-floor openings
  rejilla(1, 25.6, 0.9, 2.7, 6, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, B, {vidrio: GLASSD, marco: FRAME, nx: 2});
  }, {margenX: 0.8, margenY: 0});
  ventana('der', 6, 9, 0.9, 2.6, R, {vidrio: GLASSD, marco: FRAME, nx: 3});

  // ---------- crown and roof ----------
  caja(7.0, 20.6, TOP - 0.3, TOP + 0.15, -1.1, CZ, 'concreto', BAND);
  caja(7.8, 17, TOP - 0.3, TOP + 0.02, CZ, Z, 'concreto', BAND);
  soffit(7.0, 20.6, TOP - 0.3, -1.1, CZ, 'concreto', 0xb5ad98);
  soffit(7.8, 17, TOP - 0.3, CZ, Z, 'concreto', 0xb5ad98);
  const PT = TOP + 0.85;
  caja(L, 4.2, TOP, PT, 0, 0.25, 'ladrillo', BRICK);
  caja(4.2, 21.5, TOP, PT - 0.15, CZ, 0.5, 'liso', CREAM);
  caja(21.5, R, TOP, PT, 0, 0.25, 'ladrillo', BRICK);
  caja(L, L + 0.25, TOP, PT, 0.25, B, 'ladrillo', BRICK);
  caja(R - 0.25, R, TOP, PT, 0.25, B, 'ladrillo', BRICK);
  caja(L + 0.25, R - 0.25, TOP, PT, B - 0.25, B, 'ladrillo', BRICK);
  // pale copings
  caja(L, 4.2, PT, PT + 0.08, 0, 0.3, 'concreto', BAND);
  caja(21.5, R, PT, PT + 0.08, 0, 0.3, 'concreto', BAND);
  caja(L, L + 0.3, PT, PT + 0.08, 0.3, B, 'concreto', BAND);
  caja(R - 0.3, R, PT, PT + 0.08, 0.3, B, 'concreto', BAND);
  caja(L + 0.3, R - 0.3, PT, PT + 0.08, B - 0.3, B, 'concreto', BAND);
  techo(L + 0.25, R - 0.25, 0.5, B - 0.25, TOP + 0.04, 'concreto', ROOF);

  // lift and stair rooms, rooftop equipment
  caja(10, 16.2, TOP, 32.3, 9, 14.5, 'ladrillo', BRICK2);
  caja(9.85, 16.35, 32.3, 32.5, 8.85, 14.65, 'concreto', BAND);
  ventana('frente', 11, 12.8, TOP + 1, TOP + 2.2, 9, {vidrio: GLASSD, marco: FRAME, nx: 2});
  pano('der', 10.5, 11.5, TOP + 0.05, TOP + 2.15, 16.22, 'metal', 0x6b6d6e);
  caja(19.5, 21.5, TOP, TOP + 1.1, 13, 15, 'metal', 0x9a9d9e);
  caja(5, 6.6, TOP, TOP + 1.0, 14, 16, 'metal', 0x9a9d9e);
}
