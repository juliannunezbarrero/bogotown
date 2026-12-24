export const medidas = { ancho: 48.2, fondo: 18.9, alto: 77.4 };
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
  // ---------- torre alta (la que da a la Calle 26) ----------
  const N = 25, NB = 21, T = Y0 + N * H, TB = Y0 + NB * H;
  caja(16.3, 45.2, 0, T, 2.7, 17.3, 'liso', BL);
  // columnas del frente
  caja(16.3, 22.4, Y0, T + 2.4, 0, 2.7, 'ladrillo', LAD);
  caja(25.3, 28.4, Y0, T + 1.6, 0, 2.7, 'ladrillo', LAD);
  caja(28.4, 33.4, Y0, T + 0.8, 0.8, 2.7, 'liso', BL);
  caja(37.6, 43.7, Y0, T + 2.4, 0, 2.7, 'ladrillo', LAD);
  caja(43.7, 47.8, 0, T + 0.6, 1.7, 9, 'liso', BL);
  caja(12.9, 16.3, 0, TB + 0.7, 1.7, 15.4, 'liso', BL);
  ladrillo('frente', 16.3, 22.4, 0, 0, N, 2);
  ladrillo('frente', 25.3, 28.4, 0, 0, N, 1);
  mirador('frente', 28.4, 33.0, 0.8, 0, N);
  saliente('frente', 33.0, 33.4, Y0, T + 0.8, 0.8, 0.4, 'liso', BL);
  ladrillo('frente', 37.6, 43.7, 0, 0, N, 2);
  mirador('frente', 43.7, 47.8, 1.7, 0, N);
  mirador('frente', 12.9, 16.3, 1.7, 0, NB);
  nicho('frente', 22.4, 25.3, 2.7, 1.6, 0, N);
  nicho('frente', 33.4, 37.6, 2.7, 1.6, 0, N);
  // costado izquierdo: blanco, azul con rendija, blanco; arriba se retira
  blanco('izq', 1.7, 6.2, 12.9, 0, NB);
  azul('izq', 6.2, 10.9, 12.9, Y0, 0, NB, true);
  blanco('izq', 10.9, 15.4, 12.9, 0, NB);
  blanco('izq', 2.9, 7.4, 16.3, NB + 1, N);
  blanco('izq', 11.5, 16, 16.3, NB + 1, N);
  pano('izq', 7.9, 11.0, TB + 0.7, T, 16.26, 'ladrillo', LADO);
  // costado derecho: blanco y azul, y el tramo gris que une con la otra torre
  const D = 47.8;
  blanco('der', 1.8, 6.3, D, 0, N);
  azul('der', 6.4, 9, D, 0, 0, N, false);
  caja(45.2, 45.6, 0, T - 1, 9, 14.4, 'liso', GR);
  gris('der', 9, 14.4, 45.6, 0, N - 1);
  // fondo (no se ve en las fotos): mismo ritmo
  caja(16.3, 22.4, Y0, T + 1.6, 17.3, 18.8, 'ladrillo', LAD);
  caja(25.3, 28.4, Y0, T + 1.6, 17.3, 18.8, 'ladrillo', LAD);
  caja(28.4, 33.0, Y0, T + 0.8, 17.3, 18.2, 'liso', BL);
  caja(33.0, 39.0, Y0, T + 1.6, 17.3, 18.8, 'ladrillo', LAD);
  ladrillo('fondo', 16.3, 22.4, 18.8, 0, N, 2);
  ladrillo('fondo', 25.3, 28.4, 18.8, 0, N, 1);
  mirador('fondo', 28.4, 33.0, 18.2, 0, N);
  ladrillo('fondo', 33.0, 39.0, 18.8, 0, N, 2);
  pano('fondo', 22.4, 25.3, Y0, T, 17.34, 'ladrillo', LADO);
  blanco('fondo', 40, 44.6, 17.3, 0, N);
  // cubierta: antepechos, cuarto de máquinas y visera blanca
  techo(16.4, 45.1, 2.8, 17.2, T + 0.04, 'concreto', 0x8f8e89);
  baranda('izq', 2.8, 17.2, T, 16.45, { alto: 1.1, color: 0x9a9c9e, vidrio: VID });
  baranda('der', 9, 17.2, T, 45.05, { alto: 1.1, color: 0x9a9c9e, vidrio: VID });
  caja(26, 37, T, T + 3.2, 6, 13, 'ladrillo', LAD);
  caja(28, 34, T + 3.2, 77.4, 7, 12, 'liso', BL);
  caja(44.2, 47.7, T + 0.6, T + 2.7, 2.6, 8.6, 'vidrio', OSC);
  caja(43.7, 48.2, T + 2.7, T + 3.1, 1.0, 9, 'liso', BL);
  // ---------- plataforma ----------
  caja(0.4, 43.7, 0, Y0, 0, 2.7, 'liso', POD);
  caja(0.4, 16.3, 0, Y0, 2.7, 17.4, 'liso', POD);
  caja(16.3, 39, 0, Y0, 17.3, 18.8, 'liso', POD);
  vitrina('frente', 0.4, 43.7, 0, 9, 4);
  vitrina('izq', 0.6, 17.2, 0.4, 3, 1);
  techo(0.5, 12.9, 0.1, 17.3, Y0 + 0.04, 'concreto', 0xa39d92);
  rejilla(17, 38.5, 4.5, 6.7, 6, 1, (a, b, y, z) => ventana('fondo', a, b, y, z, 18.8, { vidrio: VO, marco: MAR, nx: 2 }), { margenX: 0.4, margenY: 0 });
  // pérgola de la terraza
  [[2.5, 4], [2.5, 9], [9, 4], [9, 9]].forEach(k => caja(k[0], k[0] + 0.2, Y0, Y0 + 2.5, k[1], k[1] + 0.2, 'metal', 0x55504a));
  caja(2.3, 9.4, Y0 + 2.5, Y0 + 2.7, 3.8, 9.4, 'metal', 0x6a645c);
}
