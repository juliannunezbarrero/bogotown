export const medidas = { ancho: 40.4, fondo: 11.7, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc3c5c3, CLARO = 0xd9dad6, ZOCALO = 0x8d908e;
  const CAFE = 0x74513f, VERDE = 0x2f4a40, POSTIGO = 0x25322f;
  const BLANCO = 0xe9e9e4, VIDRIO = 0x53626a;
  const X0 = 1.25, X1 = 39.2, Z0 = 0.3, ZR = 0.9, Z1 = 10.35;
  const ALERO = 11.0, CIMA = 13.3, H = 2.72;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, ALERO, ZR, Z1, 'ladrillo', GRIS);
  const bloques = [[X0, 11.5], [13.7, 24.4], [26.6, X1]];
  for (const [a, b] of bloques) {
    caja(a, b, 0, ALERO, Z0, ZR, 'ladrillo', GRIS);
    caja(a, b, 0, 0.45, Z0 - 0.06, Z0, 'concreto', ZOCALO);
    for (let f = 1; f < 4; f++) {
      caja(a, b, 0.2 + f * H - 0.06, 0.2 + f * H + 0.06, Z0 - 0.04, Z0, 'liso', CLARO);
    }
  }
  // Side and rear projections following the irregular lot
  caja(0.25, X0, 0, ALERO, 3.1, 7.4, 'ladrillo', GRIS);
  caja(X1, 39.95, 0, ALERO, 5.6, 8.6, 'ladrillo', CAFE);
  caja(6.0, 14.7, 0, ALERO, Z1, 11.5, 'ladrillo', GRIS);
  caja(31.0, 34.1, 0, ALERO, Z1, 11.2, 'ladrillo', GRIS);

  // Brown brick right-hand side
  pano('der', Z0, Z1, 0, ALERO, X1 + 0.03, 'ladrillo', CAFE);

  // ---------- Shuttered windows ----------
  function vano(cara, c, y0, y1, p, ancho, postigos) {
    const a = c - ancho / 2, b = c + ancho / 2;
    ventana(cara, a, b, y0, y1, p, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 3});
    const s = cara === 'frente' ? -1 : 1;
    const q0 = Math.min(p, p + s * 0.07), q1 = Math.max(p, p + s * 0.07);
    const r0 = Math.min(p, p + s * 0.13), r1 = Math.max(p, p + s * 0.13);
    if (postigos) {
      caja(a - 0.6, a - 0.08, y0 - 0.04, y1 + 0.04, q0, q1, 'liso', POSTIGO);
      caja(b + 0.08, b + 0.6, y0 - 0.04, y1 + 0.04, q0, q1, 'liso', POSTIGO);
    }
    caja(a - 0.08, b + 0.08, y0 - 0.14, y0 - 0.04, r0, r1, 'liso', CLARO);
  }

  const ejes = [2.75, 6.0, 9.3, 15.9, 19.2, 22.4, 28.5, 32.0, 35.7];
  for (const c of ejes) {
    for (let f = 0; f < 4; f++) {
      const y = 0.2 + f * H + 0.8;
      vano('frente', c, y, y + 1.5, Z0, 1.15, true);
    }
  }

  // ---------- Recessed stair bays and entrances ----------
  for (const c of [12.6, 25.5]) {
    ventana('frente', c - 0.75, c + 0.75, 0.1, 2.3, ZR, {vidrio: 0x39464a, marco: POSTIGO, nx: 2, ny: 1});
    caja(c - 1.1, c + 1.1, 2.5, 2.66, -0.35, ZR, 'concreto', CLARO);
    caja(c - 1.1, c + 1.1, 0, 0.1, 0.1, ZR, 'concreto', ZOCALO);
    for (let f = 1; f < 4; f++) {
      const y = 0.2 + f * H + 0.45;
      ventana('frente', c - 0.55, c + 0.55, y, y + 1.6, ZR, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 3});
    }
  }

  // ---------- Rear facade ----------
  const traseros = [[3.4, Z1], [7.8, 11.5], [10.4, 11.5], [13.0, 11.5], [17.2, Z1], [20.4, Z1], [23.6, Z1], [27.0, Z1], [32.55, 11.2], [36.8, Z1]];
  for (const [c, p] of traseros) {
    for (let f = 0; f < 4; f++) {
      const y = 0.2 + f * H + 0.85;
      ventana('fondo', c - 0.6, c + 0.6, y, y + 1.4, p, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 2});
    }
  }

  // ---------- Side facades ----------
  for (let f = 0; f < 4; f++) {
    const y = 0.2 + f * H + 0.8;
    ventana('der', 1.5, 2.5, y, y + 1.5, X1 + 0.03, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.1, nx: 2, ny: 3});
    ventana('der', 3.7, 4.7, y, y + 1.5, X1 + 0.03, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.1, nx: 2, ny: 3});
    ventana('der', 6.5, 7.7, y, y + 1.5, 39.95, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.1, nx: 2, ny: 3});
    ventana('izq', 4.6, 5.8, y, y + 1.5, 0.25, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 3});
  }

  // ---------- Eaves ----------
  caja(X0, X1, ALERO - 0.2, ALERO + 0.06, 0.08, Z1, 'liso', CLARO);
  techo(0.25, X0, 3.1, 7.4, ALERO + 0.02, 'liso', VERDE);
  techo(X1, 39.95, 5.6, 8.6, ALERO + 0.02, 'liso', VERDE);
  techo(6.0, 14.7, Z1, 11.5, ALERO + 0.02, 'liso', VERDE);
  techo(31.0, 34.1, Z1, 11.2, ALERO + 0.02, 'liso', VERDE);

  // ---------- Green mansard roof ----------
  const d = 1.2, yb = ALERO + 0.05, za = 0.15;
  caja(X0 + d, X1 - d, ALERO, CIMA, za + d, Z1 - d, 'liso', VERDE);
  inclinado(X0 + d, X1 - d, yb, za, CIMA, za + d, 'liso', VERDE);
  inclinado(X0 + d, X1 - d, yb, Z1, CIMA, Z1 - d, 'liso', VERDE);
  // Hipped corners
  cuad([X0, yb, za], [X0 + d, yb, za], [X0 + d, CIMA, za + d], [X0 + d, CIMA, za + d], 'liso', VERDE);
  cuad([X1 - d, yb, za], [X1, yb, za], [X1 - d, CIMA, za + d], [X1 - d, CIMA, za + d], 'liso', VERDE);
  cuad([X0, yb, Z1], [X0 + d, yb, Z1], [X0 + d, CIMA, Z1 - d], [X0 + d, CIMA, Z1 - d], 'liso', VERDE);
  cuad([X1 - d, yb, Z1], [X1, yb, Z1], [X1 - d, CIMA, Z1 - d], [X1 - d, CIMA, Z1 - d], 'liso', VERDE);
  cuad([X0, yb, za], [X0, yb, Z1], [X0 + d, CIMA, Z1 - d], [X0 + d, CIMA, za + d], 'liso', VERDE);
  cuad([X1, yb, za], [X1, yb, Z1], [X1 - d, CIMA, Z1 - d], [X1 - d, CIMA, za + d], 'liso', VERDE);
  caja(X0 + d - 0.05, X1 - d + 0.05, CIMA, CIMA + 0.12, za + d - 0.05, Z1 - d + 0.05, 'liso', 0x3a574b);

  // Attic dormers
  for (const c of ejes) {
    caja(c - 0.75, c + 0.75, ALERO, 12.75, 0.35, 1.6, 'liso', CLARO);
    caja(c - 0.87, c + 0.87, 12.75, 12.88, 0.22, 1.6, 'liso', VERDE);
    ventana('frente', c - 0.55, c + 0.55, 11.35, 12.6, 0.35, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 2});
  }
  for (const c of [3.7, 8.5, 13.2, 18.0, 22.8, 27.6, 32.5, 36.8]) {
    caja(c - 0.7, c + 0.7, ALERO, 12.75, 8.9, 10.2, 'liso', CLARO);
    caja(c - 0.8, c + 0.8, 12.75, 12.88, 8.9, 10.3, 'liso', VERDE);
    ventana('fondo', c - 0.5, c + 0.5, 11.4, 12.6, 10.2, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 2});
  }

  // Chimney and ventilation stacks
  for (const c of [7.6, 20.5, 33.8]) {
    caja(c - 0.5, c + 0.5, CIMA, 14.05, 5.0, 5.8, 'ladrillo', GRIS);
    caja(c - 0.6, c + 0.6, 14.05, 14.2, 4.9, 5.9, 'concreto', ZOCALO);
  }
}
