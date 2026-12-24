export const medidas = { ancho: 38.5, fondo: 34.9, alto: 66.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x80513f, LADO = 0x573529, BL = 0xe9eaec, GR = 0x8b8c88, AZ = 0x2447a0, OSC = 0x23262c;
  const VID = 0x8b9ba8, VO = 0x4d5c68, MAR = 0xd9dbdc, POD = 0xcfcfc8;
  const Y0 = 7.7, H = 2.6;
  // hacia afuera de cada cara
  const s = cara => (cara === 'frente' || cara === 'izq' ? -1 : 1);
  const saliente = (cara, a0, a1, y0, y1, p, d, m, c) => {
    const q = p + s(cara) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, c);
    else caja(lo, hi, y0, y1, a0, a1, m, c);
  };
  const pisos = (n0, n1, fn) => { for (let i = n0; i < n1; i++) fn(Y0 + i * H, i); };
  // ventanita blanca de las columnas de ladrillo
  const chica = (cara, a, y, p) => {
    const o = s(cara);
    pano(cara, a - 0.55, a + 0.55, y + 0.75, y + 2.1, p + o * 0.04, 'liso', MAR);
    pano(cara, a - 0.45, a + 0.45, y + 0.85, y + 2.0, p + o * 0.08, 'vidrio', VID);
  };
  const ladrillo = (cara, a0, a1, p, n0, n1, cols) => pisos(n0, n1, y => {
    for (let k = 0; k < cols; k++) chica(cara, a0 + (a1 - a0) * (cols === 1 ? 0.5 : 0.27 + 0.46 * k), y, p);
  });
  // ventanal de piso a techo entre losas blancas
  const mirador = (cara, a0, a1, p, n0, n1) => {
    const o = s(cara);
    pisos(n0, n1, y => {
      pano(cara, a0 + 0.3, a1 - 0.3, y + 0.3, y + 2.25, p + o * 0.04, 'vidrio', VID);
      pano(cara, a0 + 0.3, a1 - 0.3, y + 0.88, y + 0.97, p + o * 0.08, 'metal', MAR);
    });
    const n = a1 - a0 > 4 ? 3 : 2;
    for (let k = 1; k < n; k++) {
      const a = a0 + 0.3 + (a1 - a0 - 0.6) * k / n;
      pano(cara, a - 0.05, a + 0.05, Y0 + n0 * H, Y0 + n1 * H, p + o * 0.11, 'metal', MAR);
    }
  };
  // muro blanco con ventana y repisa corrida
  const blanco = (cara, a0, a1, p, n0, n1) => {
    const o = s(cara), c = (a0 + a1) / 2;
    pisos(n0, n1, y => {
      pano(cara, c - 1.05, c + 1.05, y + 0.45, y + 2.2, p + o * 0.04, 'vidrio', VO);
      pano(cara, c - 0.05, c + 0.05, y + 0.45, y + 2.2, p + o * 0.08, 'metal', MAR);
      saliente(cara, c - 1.45, c + 1.45, y + 2.27, y + 2.4, p, 0.35, 'liso', BL);
    });
  };
  // franja azul rey con rendija oscura y cuadros claros
  const azul = (cara, a0, a1, p, y0, n0, n1, rendija) => {
    const o = s(cara), c = (a0 + a1) / 2;
    pano(cara, a0, a1, y0, Y0 + n1 * H, p + o * 0.04, 'liso', AZ);
    if (rendija) pano(cara, c - 0.4, c + 0.4, y0, Y0 + n1 * H, p + o * 0.08, 'liso', OSC);
    pisos(n0, n1, y => {
      const v = rendija ? [(a0 + c - 0.4) / 2, (a1 + c + 0.4) / 2] : [c];
      v.forEach(a => pano(cara, a - 0.45, a + 0.45, y + 1.35, y + 1.95, p + o * 0.08, 'vidrio', VID));
      if (rendija) pano(cara, c - 0.4, c + 0.4, y + 2.2, y + 2.6, p + o * 0.12, 'liso', BL);
    });
  };
  const gris = (cara, a0, a1, p, n0, n1) => pisos(n0, n1, y => {
    pano(cara, a0 + 0.5, a1 - 0.5, y + 0.95, y + 2.05, p + s(cara) * 0.04, 'vidrio', VO);
    pano(cara, a0, a1, y - 0.06, y + 0.06, p + s(cara) * 0.04, 'liso', 0x74756f);
  });
  // balconcitos blancos dentro de las rendijas de ladrillo
  const nicho = (cara, a0, a1, p, d, n0, n1) => {
    pano(cara, a0, a1, Y0, Y0 + n1 * H, p + s(cara) * 0.04, 'ladrillo', LADO);
    pisos(n0, n1, y => {
      pano(cara, a0 + 0.4, a1 - 0.4, y + 0.3, y + 2.1, p + s(cara) * 0.08, 'vidrio', OSC);
      saliente(cara, a1 - 1.1, a1 - 0.02, y, y + 0.22, p, d, 'liso', BL);
    });
  };
  // plataforma comercial de dos pisos
  const vitrina = (cara, a0, a1, p, n, puerta) => {
    const paso = (a1 - a0) / n, o = s(cara);
    for (let i = 0; i < n; i++) {
      const a = a0 + paso * i + 0.25, b = a0 + paso * (i + 1) - 0.25;
      ventana(cara, a, b, 0.25, 3.3, p, { vidrio: VO, marco: 0x55585a, nx: 3, ny: i === puerta ? 1 : 2 });
      ventana(cara, a, b, 4.6, 6.8, p, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
    }
    saliente(cara, a0, a1, 3.5, 4.4, p, 0.35, 'liso', POD);
    saliente(cara, a0, a1, 7.0, Y0 + 0.1, p, 0.35, 'liso', POD);
    baranda(cara, a0, a1, Y0 + 0.1, p + o * 0.15, { alto: 1.05, color: 0x4a4d50, cada: 1.6 });
  };
  // ---------- torre baja (en las fotos queda unos cuatro pisos por debajo de su gemela) ----------
  const N = 21, T = Y0 + N * H;
  caja(1.8, 27.3, 0, T, 2.8, 16.1, 'liso', GR);
  caja(0, 1.8, 0, T - 1, 9.8, 17.2, 'liso', GR);
  gris('frente', 1.8, 10.2, 2.8, 0, N);
  gris('izq', 9.8, 16.6, 0, 0, N - 1);
  // columnas del frente
  caja(10.2, 15.2, 0, T + 0.8, 0.8, 2.8, 'liso', BL);
  caja(15.2, 18.4, 0, T + 1.6, 0, 2.8, 'ladrillo', LAD);
  caja(21.3, 27.3, 0, T + 2.4, 0, 2.8, 'ladrillo', LAD);
  caja(27.3, 30.7, 0, T + 0.6, 2.4, 16.2, 'liso', BL);
  mirador('frente', 10.6, 15.2, 0.8, 0, N);
  ladrillo('frente', 15.2, 18.4, 0, 0, N, 1);
  nicho('frente', 18.4, 21.3, 2.8, 1.6, 0, N);
  ladrillo('frente', 21.3, 27.3, 0, 0, N, 2);
  mirador('frente', 27.3, 30.7, 2.4, 0, N);
  // costado derecho: blanco, azul con rendija, blanco
  blanco('der', 2.4, 7.1, 30.7, 0, N);
  azul('der', 7.1, 11.6, 30.7, Y0, 0, N, true);
  blanco('der', 11.6, 16.2, 30.7, 0, N);
  // fondo (no se ve en las fotos): mismo ritmo
  caja(3, 9, Y0, T + 1.6, 16.1, 17.3, 'ladrillo', LAD);
  caja(12, 15.2, Y0, T + 1.6, 16.1, 17.3, 'ladrillo', LAD);
  caja(15.2, 20, Y0, T + 0.8, 16.1, 16.9, 'liso', BL);
  caja(21.3, 27.3, Y0, T + 2.4, 16.1, 17.3, 'ladrillo', LAD);
  ladrillo('fondo', 3, 9, 17.3, 0, N, 2);
  ladrillo('fondo', 12, 15.2, 17.3, 0, N, 1);
  mirador('fondo', 15.2, 20, 16.9, 0, N);
  ladrillo('fondo', 21.3, 27.3, 17.3, 0, N, 2);
  mirador('fondo', 27.3, 30.7, 16.2, 0, N);
  // cubierta y visera blanca
  techo(1.9, 27.2, 2.9, 16, T + 0.04, 'concreto', 0x8f8e89);
  baranda('frente', 1.8, 10.2, T, 2.95, { alto: 1.1, color: 0x9a9c9e, vidrio: VID });
  baranda('izq', 2.9, 16, T, 1.95, { alto: 1.1, color: 0x9a9c9e, vidrio: VID });
  caja(8, 18, T, T + 3, 6, 13, 'ladrillo', LAD);
  caja(10, 16, T + 3, 66.6, 7, 12, 'liso', BL);
  caja(28, 30.2, T + 0.6, T + 2.6, 3.4, 15.4, 'vidrio', OSC);
  caja(27.3, 31.5, T + 2.6, T + 3, 1.8, 17, 'liso', BL);
  // ---------- plataforma: esquina blanca con avisos y ala trasera más baja ----------
  const E = 31.6;
  caja(9.8, E, 0, Y0, -0.4, 17.3, 'liso', BL);
  vitrina('frente', 9.8, E, -0.4, 5, 2);
  vitrina('der', -0.4, 11, E, 3, 1);
  aviso('frente', 23.2, 31, 3.6, 4.3, -0.8, 'Integradores Industriales', { fondo: BL, tinta: 0x2a2a2a });
  aviso('der', 1, 9, 3.6, 4.3, E + 0.4, 'Integradores Industriales', { fondo: BL, tinta: 0x2a2a2a });
  techo(9.9, E - 0.1, -0.3, 17.2, Y0 + 0.04, 'concreto', 0xa39d92);
  const C = 0xc9beaa;
  caja(6.5, 37.6, 0, 6.6, 17.3, 34.8, 'liso', C);
  caja(1.1, 6.5, 0, 6.6, 17.2, 30.4, 'liso', C);
  techo(6.6, 37.5, 17.4, 34.7, 6.64, 'concreto', 0xa39d92);
  rejilla(17.6, 34.6, 0, 6.6, 4, 1, (a, b) => {
    ventana('der', a, b, 0.3, 3, 37.6, { vidrio: VO, marco: 0x55585a, nx: 3 });
    ventana('der', a, b, 4.2, 5.9, 37.6, { vidrio: VID, marco: MAR, nx: 3 });
  }, { margenX: 0.3, margenY: 0 });
  rejilla(7, 37, 0, 6.6, 6, 1, (a, b) => {
    ventana('fondo', a, b, 0.4, 2.8, 34.8, { vidrio: VO, marco: 0x55585a, nx: 2 });
    ventana('fondo', a, b, 4.2, 5.8, 34.8, { vidrio: VO, marco: MAR, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });
  caja(37.6, 38.4, 3.2, 3.9, 17.3, 34.9, 'liso', BL);
  baranda('der', 17.4, 34.8, 6.6, 37.45, { alto: 1.05, color: 0x4a4d50, cada: 1.6 });
}
