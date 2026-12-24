export const medidas = { ancho: 33.8, fondo: 16.3, alto: 12.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d7d1, PARDO = 0x85553c, JUNTA = 0x68412e, MARCO = 0x2b2521;
  const VID = 0x23272c, NEGRO = 0x1b1a1a, LADR = 0x8d4f3b, TECHO = 0x8b8983;
  const Y1 = 2.85, Y2 = 4.2, Y3 = 5.85, Y4 = 7.25, Y5 = 8.8, Y6 = 10.1, Y7 = 11.1, Y8 = 12.2;
  const XD = 33.2, W = 0.7, ZF = 12.15;
  const PX = 5.9, PZ = 5.72;

  // ---------- main volume ----------
  caja(3.35, 32.85, Y1, 11.65, 0.35, 12.1, 'liso', 0x4a3a31);
  caja(3.2, 27.2, 0, Y1, 1.8, 12.1, 'liso', 0x3a322d);
  caja(27.2, 31.9, 0, Y1, 2.8, 12.1, 'liso', 0x3a322d);
  caja(3, XD, 0, 0.05, 0, 12.1, 'liso', 0xb18c66);
  // arcade ceiling
  cuad([3, Y1 - 0.01, 0], [XD, Y1 - 0.01, 0], [XD, Y1 - 0.01, 12.1], [3, Y1 - 0.01, 12.1], 'liso', 0xa08d78);

  // white painted brick columns
  for (let i = 0; i < 6; i++) {
    const x = 3 + i * PX;
    caja(x, x + W, 0, Y7, 0, W, 'ladrillo', BLANCO);
  }
  for (let j = 1; j < 3; j++) {
    const z = j * PZ;
    caja(XD - W, XD, 0, Y7, z, z + W, 'ladrillo', BLANCO);
    caja(3, 3 + W, 0, Y7, z, z + W, 'ladrillo', BLANCO);
  }
  // crowning beam / parapet
  caja(3, XD, Y7, Y8, 0, 0.5, 'ladrillo', BLANCO);
  caja(XD - 0.5, XD, Y7, Y8, 0.5, ZF, 'ladrillo', BLANCO);
  caja(3, 3.5, Y7, Y8, 0.5, ZF, 'ladrillo', BLANCO);
  caja(3.5, XD - 0.5, Y7, Y8, 11.75, ZF, 'ladrillo', BLANCO);
  cuad([3, Y7 - 0.01, 0], [XD, Y7 - 0.01, 0], [XD, Y7 - 0.01, 0.36], [3, Y7 - 0.01, 0.36], 'liso', 0xb9b7b1);
  cuad([32.84, Y7 - 0.01, 0], [XD, Y7 - 0.01, 0], [XD, Y7 - 0.01, 12.1], [32.84, Y7 - 0.01, 12.1], 'liso', 0xb9b7b1);
  techo(3.5, XD - 0.5, 0.5, 11.75, 11.67, 'concreto', TECHO);
  // low roof equipment and skylight, hidden behind the parapet
  caja(8, 10.5, 11.65, 12.15, 7, 9.5, 'concreto', 0xa5a39c);
  caja(19, 23, 11.65, 11.95, 5, 7.5, 'vidrio', 0x5c6a72);

  // ---------- canted bays ----------
  const OUT = 0.5, IN = -0.1, C = 1.1;
  function bahia(der, a0, a1, persiana, conBaranda) {
    const P = (u, y, d) => der ? [XD + d, y, u] : [u, y, -d];
    const cara = der ? 'der' : 'frente';
    const plano = d => der ? XD + d : -d;
    const b = a0 + C, c = a1 - C;
    const segs = [[a0, IN, b, OUT], [b, OUT, c, OUT], [c, OUT, a1, IN]];
    const tira = (s, t0, t1, y0, y1, e, mat, col) => {
      const u0 = s[0] + (s[2] - s[0]) * t0, u1 = s[0] + (s[2] - s[0]) * t1;
      const d0 = s[1] + (s[3] - s[1]) * t0 + e, d1 = s[1] + (s[3] - s[1]) * t1 + e;
      cuad(P(u0, y0, d0), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d0), mat, col);
    };
    // solid core behind the flat central glazing
    if (der) caja(32.8, XD + OUT - 0.02, Y1 + 0.05, Y6 - 0.05, b, c, 'liso', NEGRO);
    else caja(b, c, Y1 + 0.05, Y6 - 0.05, -OUT + 0.02, 0.4, 'liso', NEGRO);
    // tiled brown bands
    const bandas = [[Y1, Y2], [Y5, Y6]];
    for (let k = 0; k < 2; k++) {
      const y0 = bandas[k][0], y1 = bandas[k][1], ym = (y0 + y1) / 2;
      for (let s = 0; s < 3; s++) {
        tira(segs[s], 0, 1, y0, y1, 0, 'liso', PARDO);
        tira(segs[s], 0, 1, ym - 0.01, ym + 0.01, 0.012, 'liso', JUNTA);
        const n = s === 1 ? 4 : 2;
        for (let m = 1; m < n; m++) tira(segs[s], m / n - 0.004, m / n + 0.004, y0, y1, 0.012, 'liso', JUNTA);
      }
    }
    // ledge on top and soffit below
    const tapas = [[Y6, PARDO], [Y1, 0x6d4733]];
    for (let k = 0; k < 2; k++) {
      const y = tapas[k][0], col = tapas[k][1];
      cuad(P(a0, y, IN), P(b, y, OUT), P(c, y, OUT), P(a1, y, IN), 'liso', col);
      cuad(P(a0, y, -0.36), P(a0, y, IN), P(a1, y, IN), P(a1, y, -0.36), 'liso', col);
    }
    // three rows of dark glass
    const filas = [[Y2, Y3, 4, 2], [Y3, Y4, 2, 1], [Y4, Y5, 4, 2]];
    for (let f = 0; f < 3; f++) {
      const y0 = filas[f][0], y1 = filas[f][1], nc = filas[f][2], nl = filas[f][3];
      const col = f === 1 ? 0x191b1f : (persiana[f === 0 ? 0 : 1] || VID);
      ventana(cara, b, c, y0, y1, plano(OUT), { vidrio: col, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: nc, ny: 1 });
      for (let s = 0; s < 3; s += 2) {
        tira(segs[s], 0, 1, y0, y1, 0, 'vidrio', col);
        tira(segs[s], 0, 1, y0, y0 + 0.06, 0.03, 'metal', MARCO);
        tira(segs[s], 0, 1, y1 - 0.06, y1, 0.03, 'metal', MARCO);
        tira(segs[s], 0, 0.05, y0, y1, 0.03, 'metal', MARCO);
        tira(segs[s], 0.95, 1, y0, y1, 0.03, 'metal', MARCO);
        if (nl === 2) tira(segs[s], 0.475, 0.525, y0, y1, 0.03, 'metal', MARCO);
      }
    }
    // recessed top-floor strip window
    ventana(cara, a0, a1, Y6, Y7 - 0.02, plano(-0.35), { vidrio: persiana[2] || 0x2b2e32, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 5, ny: 1 });
    if (conBaranda) baranda(cara, a0 + 0.5, a1 - 0.5, Y6, plano(0.08), { alto: 0.5, color: MARCO, cada: 1.0 });
  }
  const tonos = [
    [0x5d544a, 0x6b6256, 0], [0, 0x80766a, 0x3b3d3e], [0, 0, 0x6a645b],
    [0, 0, 0x5c5851], [0, 0x2d3239, 0x5c5851]
  ];
  for (let i = 0; i < 5; i++) {
    const a = 3 + W + i * PX;
    bahia(false, a, a + PX - W, tonos[i], false);
  }
  for (let j = 0; j < 2; j++) {
    const a = W + j * PZ;
    bahia(true, a, a + PZ - W, [0, 0, 0], j === 1);
  }

  // ---------- left side (flush version of the same bays) ----------
  for (let j = 0; j < 2; j++) {
    const a = W + j * PZ, b = a + PZ - W;
    caja(3.06, 3.4, Y1, Y2, a, b, 'liso', PARDO);
    caja(3.06, 3.4, Y5, Y6, a, b, 'liso', PARDO);
    caja(3.16, 3.4, Y2, Y5, a, b, 'liso', NEGRO);
    ventana('izq', a, b, Y2, Y3, 3.16, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 6, ny: 1 });
    ventana('izq', a, b, Y3, Y4, 3.16, { vidrio: 0x191b1f, marco: MARCO, saliente: 0.05, nx: 3, ny: 1 });
    ventana('izq', a, b, Y4, Y5, 3.16, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 6, ny: 1 });
    ventana('izq', a, b, Y6, Y7 - 0.02, 3.35, { vidrio: 0x2b2e32, marco: MARCO, saliente: 0.05, nx: 5, ny: 1 });
  }

  // ---------- back wing and rear facade ----------
  caja(3.1, 13.7, 0, 11.1, 12.1, 16.2, 'ladrillo', BLANCO);
  caja(3.1, 13.7, 11.1, 11.5, 15.95, 16.2, 'ladrillo', BLANCO);
  caja(3.1, 3.35, 11.1, 11.5, 12.15, 15.95, 'ladrillo', BLANCO);
  caja(13.45, 13.7, 11.1, 11.5, 12.15, 15.95, 'ladrillo', BLANCO);
  techo(3.35, 13.45, 12.15, 15.95, 11.12, 'concreto', TECHO);
  pano('fondo', 13.7, 32.85, 0.05, Y7, 12.12, 'ladrillo', BLANCO);
  const pisos = [4.6, 7.2, 9.6];
  for (let k = 0; k < 3; k++) {
    const y = pisos[k], o = { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 3, ny: 1 };
    rejilla(3.6, 13.2, y, y + 1.3, 3, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 16.2, o), { margenX: 0.5, margenY: 0 });
    rejilla(14.4, 32.4, y, y + 1.3, 5, 1, (a0, a1, y0, y1) => ventana('fondo', a0, a1, y0, y1, 12.12, { vidrio: VID, marco: MARCO, saliente: 0.03, nx: 3, ny: 1 }), { margenX: 0.5, margenY: 0 });
    ventana('izq', 13.1, 15.2, y, y + 1.3, 3.1, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1 });
    ventana('der', 13.1, 15.2, y, y + 1.3, 13.7, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1 });
  }
  caja(17, 18.2, 0, 2.2, 12.1, 12.16, 'metal', 0x55524e);

  // ---------- ground floor, main street ----------
  const F = 1.8, G = 0.1, H = 2.35;
  const vit = (a0, a1, p, nx, col) => ventana('frente', a0, a1, G, H, p, { vidrio: col || 0x25282b, marco: 0x1e1d1d, grosor: 0.07, saliente: 0.05, nx: nx, ny: 1 });
  const rotulo = (a0, a1, p, txt, fondo, tinta) => {
    caja(a0, a1, H + 0.04, Y1 - 0.03, p - 0.12, p, 'liso', fondo);
    aviso('frente', a0, a1, H + 0.06, Y1 - 0.05, p - 0.14, txt, { fondo: fondo, tinta: tinta });
  };
  // bay 1: dark entrance, burger shop, red shutter
  vit(3.4, 5.6, F, 2, 0x17181a);
  vit(5.7, 6.7, F, 1, 0x3a2a22);
  vit(6.7, 8.1, F, 1, 0x4d3527);
  caja(6.8, 8.0, G + 0.1, 0.95, F - 0.08, F, 'liso', 0xb5432a);
  rotulo(5.7, 8.1, F, 'HAMBURGER', 0x15151c, 0x3b50ff);
  caja(8.2, 9.05, G, H + 0.3, F - 0.08, F, 'metal', 0xb02a1c);
  for (let k = 0; k < 9; k++) pano('frente', 8.27, 8.98, 0.3 + k * 0.25, 0.34 + k * 0.25, F - 0.09, 'liso', 0x74180f);
  // bay 2: liquor store and gallery entrance
  vit(9.2, 12.3, F, 3, 0x26302b);
  rotulo(9.2, 12.3, F, 'LICORES DEL PARQUE', 0x191919, 0xe9e6dc);
  aviso('frente', 10.0, 11.5, 1.5, 2.05, F - 0.07, 'LICORES', { fondo: 0x0d2213, tinta: 0xff3a32 });
  vit(12.4, 14.9, F, 2, 0x16161a);
  aviso('frente', 13.0, 14.3, 1.75, 2.15, F - 0.07, 'OPEN', { fondo: 0x1d1012, tinta: 0xff4a4a });
  aviso('frente', 11.6, 13.4, 3.12, 3.48, -OUT - 0.02, 'NEW PARK CENTER', { fondo: PARDO, tinta: 0x1c1512 });
  // bay 3: restaurant and PYLIO
  vit(15.3, 17.9, F, 2, 0x1c1b1a);
  rotulo(15.3, 17.9, F, 'CROCARITA', 0x1a1715, 0xe8c98a);
  aviso('frente', 15.75, 16.45, 1.1, 1.8, F - 0.07, 'C', { fondo: 0x141414, tinta: 0xd8c49a });
  vit(18.0, 20.8, F, 3, 0x33261f);
  rotulo(18.0, 20.8, F, 'PYLIO', 0x1523b8, 0xffffff);
  caja(20.75, 21.35, 2.2, 2.8, -0.08, 0, 'liso', 0x1a2cc4);
  aviso('frente', 20.75, 21.35, 2.2, 2.8, -0.1, 'PYLIO', { fondo: 0x1a2cc4, tinta: 0xffffff });
  // bay 4: dark door, planted strip, optician window
  vit(21.3, 23.5, F, 2, 0x18191b);
  caja(23.55, 24.05, G, H + 0.3, F - 0.1, F, 'liso', 0x33402a);
  vit(24.1, 27.1, F, 2, 0x6c7c7c);
  caja(24.3, 26.9, G, 0.95, F - 0.1, F, 'liso', 0xd4d5d2);
  aviso('frente', 24.6, 26.6, 0.35, 0.75, F - 0.12, 'GUCCI', { fondo: 0xd4d5d2, tinta: 0x8d6d69 });
  caja(24.1, 27.1, H + 0.03, Y1 - 0.03, F - 0.08, F, 'liso', 0xc9c5bb);
  // bay 5: deeper open corner
  vit(27.3, 31.85, 2.8, 4, 0x6c7c7c);
  rotulo(27.3, 31.85, 2.8, 'MARCONZ', 0xd6d2c8, 0x222222);
  ventana('der', 1.85, 2.75, G, H, 27.2, { vidrio: 0x6c7c7c, marco: 0x1e1d1d, saliente: 0.05, nx: 1, ny: 1 });

  // ---------- ground floor, right side ----------
  const L = 31.9;
  const lados = [[2.9, 5.9], [6.1, 11.4]];
  for (let j = 0; j < 2; j++) {
    const a = lados[j][0], b = lados[j][1];
    ventana('der', a, b, G, H, L, { vidrio: 0x74858a, marco: 0x9b9d9c, grosor: 0.06, saliente: 0.05, nx: j ? 4 : 3, ny: 1 });
    caja(L, L + 0.12, H + 0.04, Y1 - 0.03, a, b, 'liso', 0xdad7ce);
    aviso('der', a + 0.6, a + 2.4, H + 0.1, Y1 - 0.08, L + 0.14, 'MARCONZ', { fondo: 0xdad7ce, tinta: 0x252525 });
  }
  aviso('der', 9.3, 9.75, H + 0.08, Y1 - 0.06, L + 0.14, 'ZEISS', { fondo: 0x1c3fae, tinta: 0xffffff });
  caja(L, 32.6, 0, Y1, 11.5, 12.1, 'ladrillo', BLANCO);
  // Zeiss plaques on the corner column
  caja(32.6, 33.1, 2.15, 2.65, -0.08, 0, 'liso', 0x3b4048);
  aviso('frente', 32.65, 33.05, 2.2, 2.6, -0.1, 'ZEISS', { fondo: 0x24449c, tinta: 0xffffff });
  caja(XD, XD + 0.08, 2.15, 2.65, 0.1, 0.6, 'liso', 0xd8d8d5);
  aviso('der', 0.17, 0.53, 2.22, 2.58, XD + 0.1, 'ZEISS', { fondo: 0x24449c, tinta: 0xffffff });

  // ---------- left single-storey annex with terrace ----------
  const A = 3.35;
  caja(0.1, 3.1, 0, 4.1, A, 16.2, 'ladrillo', LADR);
  techo(0.1, 3.05, A, 16.2, 4.12, 'liso', 0x9a7a62);
  caja(0.05, 0.5, 0, 5.2, 3.22, 3.75, 'ladrillo', BLANCO);
  caja(0.5, 3.0, 2.95, 4.1, 3.25, A, 'liso', 0x5f3d2e);
  aviso('frente', 1.25, 2.95, 3.4, 3.95, 3.23, 'TERIYAKI', { fondo: 0x5f3d2e, tinta: 0xd9281f });
  pano('frente', 0.53, 1.2, 3.05, 3.9, 3.23, 'metal', 0x8b8a86);
  ventana('frente', 0.5, 3.0, 0.08, 2.5, A, { vidrio: 0x1d2023, marco: 0x141414, saliente: 0.06, nx: 3, ny: 1 });
  caja(0.5, 3.0, 2.5, 2.95, 3.28, A, 'liso', NEGRO);
  aviso('frente', 2.3, 2.9, 1.35, 2.3, 3.27, 'MENU', { fondo: 0xe6e2d8, tinta: 0x5a2d22 });
  baranda('frente', 0.5, 3.0, 4.1, 3.4, { alto: 1.05, color: 0x20201f, cada: 0.16 });
  caja(0.1, 3.1, 4.1, 5.1, 7.5, 7.65, 'liso', 0xd3c9a4);
  caja(0.1, 0.3, 4.1, 5.0, 3.75, 16.2, 'ladrillo', LADR);
  caja(0.3, 3.1, 4.1, 5.0, 16.0, 16.2, 'ladrillo', LADR);

  // ---------- floodlights on the parapet ----------
  const focos = [3.6, 9.6, 15.5, 21.4, 27.2, 32.6];
  for (let i = 0; i < focos.length; i++) {
    const x = focos[i];
    caja(x, x + 0.05, Y8, 12.6, 0.1, 0.15, 'metal', 0x55585a);
    caja(x, x + 0.05, 12.55, 12.6, -0.5, 0.15, 'metal', 0x55585a);
    caja(x - 0.13, x + 0.18, 12.52, 12.72, -0.7, -0.45, 'metal', 0x6d7173);
  }
  const focosD = [5.9, 11.6];
  for (let i = 0; i < focosD.length; i++) {
    const z = focosD[i];
    caja(33.0, 33.05, Y8, 12.6, z, z + 0.05, 'metal', 0x55585a);
    caja(33.0, 33.6, 12.55, 12.6, z, z + 0.05, 'metal', 0x55585a);
    caja(33.5, 33.75, 12.52, 12.72, z - 0.13, z + 0.18, 'metal', 0x6d7173);
  }
}
