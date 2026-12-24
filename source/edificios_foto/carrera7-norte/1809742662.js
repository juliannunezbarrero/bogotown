export const medidas = { ancho: 15.1, fondo: 21.1, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xc9c2a4, CLARO = 0xd6d0b6, BANDA = 0xb5ae90, ZOCALO = 0x8f8a78;
  const VID = 0x39444a, MARCO = 0x6a6b64, TECHO = 0x85847c;
  const X0 = 0.35, X1 = 14.7, Z0 = 1.45, Z1 = 20.6;
  const H = 2.75, N = 4, YT = H * N;
  const BX0 = 6.95, BX1 = 11.4, BZ = 0.35;

  // Main volume and projecting stair core
  caja(X0, X1, 0, YT, Z0, Z1, 'concreto', CREMA);
  caja(BX0, BX1, 0, YT, BZ, Z0 + 0.1, 'concreto', CLARO);

  // Projecting roof slab and parapet
  caja(0.05, 15.05, YT, YT + 0.4, 1.15, 20.95, 'concreto', CLARO);
  caja(6.8, 11.55, YT, YT + 0.4, 0.15, 1.2, 'concreto', CLARO);
  const P0 = YT + 0.4, P1 = YT + 1.05;
  caja(0.05, 6.8, P0, P1, 1.15, 1.4, 'concreto', CLARO);
  caja(11.55, 15.05, P0, P1, 1.15, 1.4, 'concreto', CLARO);
  caja(6.8, 11.55, P0, P1, 0.15, 0.4, 'concreto', CLARO);
  caja(6.8, 7.05, P0, P1, 0.4, 1.4, 'concreto', CLARO);
  caja(11.3, 11.55, P0, P1, 0.4, 1.4, 'concreto', CLARO);
  caja(0.05, 15.05, P0, P1, 20.7, 20.95, 'concreto', CLARO);
  caja(0.05, 0.3, P0, P1, 1.4, 20.7, 'concreto', CLARO);
  caja(14.8, 15.05, P0, P1, 1.4, 20.7, 'concreto', CLARO);
  techo(0.3, 14.8, 1.4, 20.7, P0 + 0.02, 'concreto', TECHO);

  // Low rooftop tank room
  caja(5.6, 9.4, P0, 12.9, 9, 13, 'concreto', BANDA);
  caja(5.45, 9.55, 12.9, 13.1, 8.85, 13.15, 'concreto', CLARO);
  ventana('frente', 6.6, 8.2, 11.9, 12.5, 9, {vidrio: VID, marco: MARCO, nx: 2});

  // Plinth
  caja(X0 - 0.06, BX0, 0, 0.45, Z0 - 0.06, Z0 + 0.1, 'concreto', ZOCALO);
  caja(BX1, X1 + 0.06, 0, 0.45, Z0 - 0.06, Z0 + 0.1, 'concreto', ZOCALO);
  caja(X0 - 0.06, X1 + 0.06, 0, 0.45, Z1 - 0.1, Z1 + 0.06, 'concreto', ZOCALO);
  caja(X0 - 0.06, X0 + 0.1, 0, 0.45, Z0, Z1, 'concreto', ZOCALO);
  caja(X1 - 0.1, X1 + 0.06, 0, 0.45, Z0, Z1, 'concreto', ZOCALO);

  // Thin slab bands between storeys
  for (let f = 1; f < N; f++) {
    const y = f * H;
    caja(X0 - 0.05, BX0, y - 0.1, y + 0.1, Z0 - 0.05, Z0 + 0.1, 'concreto', BANDA);
    caja(BX1, X1 + 0.05, y - 0.1, y + 0.1, Z0 - 0.05, Z0 + 0.1, 'concreto', BANDA);
    caja(X1 - 0.1, X1 + 0.05, y - 0.1, y + 0.1, Z0, Z1, 'concreto', BANDA);
    caja(X0 - 0.05, X1 + 0.05, y - 0.1, y + 0.1, Z1 - 0.1, Z1 + 0.05, 'concreto', BANDA);
  }

  const op = (nx) => ({vidrio: VID, marco: MARCO, nx: nx, ny: 1, grosor: 0.06});
  const alfeizarX = (a0, a1, y, z0, z1) =>
    caja(a0 - 0.08, a1 + 0.08, y - 0.1, y, z0, z1, 'concreto', CLARO);

  // Main facade
  for (let f = 0; f < N; f++) {
    const y0 = f * H + 0.95, y1 = f * H + 2.35;
    const v = [[1.0, 3.1, 3], [4.1, 6.2, 3], [12.1, 14.2, 3]];
    for (const [a, b, n] of v) {
      ventana('frente', a, b, y0, y1, Z0, op(n));
      alfeizarX(a, b, y0, Z0 - 0.12, Z0 + 0.05);
    }
    // stair core glazing
    if (f > 0) {
      ventana('frente', 8.3, 10.05, y0 - 0.25, y1, BZ, op(2));
      alfeizarX(8.3, 10.05, y0 - 0.25, BZ - 0.12, BZ + 0.05);
    }
  }

  // Entrance
  ventana('frente', 8.1, 10.25, 0.05, 2.25, BZ, {vidrio: 0x2b3336, marco: 0x55564f, nx: 2, ny: 1, grosor: 0.09});
  caja(7.7, 10.65, 2.35, 2.52, 0.05, BZ + 0.1, 'concreto', CLARO);

  // Right side: windows between vertical piers
  const bays = 5, L = (Z1 - Z0) / bays;
  for (let i = 0; i <= bays; i++) {
    const c = Math.min(Math.max(Z0 + i * L, Z0 + 0.2), Z1 - 0.2);
    caja(X1 - 0.1, X1 + 0.28, 0, YT, c - 0.2, c + 0.2, 'concreto', CLARO);
  }
  for (let i = 0; i < bays; i++) {
    const a = Z0 + i * L + 0.55, b = Z0 + (i + 1) * L - 0.55;
    for (let f = 0; f < N; f++) {
      const y0 = f * H + 0.95, y1 = f * H + 2.4;
      ventana('der', a, b, y0, y1, X1, op(3));
      caja(X1 - 0.05, X1 + 0.12, y0 - 0.1, y0, a - 0.08, b + 0.08, 'concreto', CLARO);
    }
  }

  // Back
  for (let f = 0; f < N; f++) {
    const y0 = f * H + 0.95, y1 = f * H + 2.35;
    for (const [a, b, n] of [[1.0, 3.1, 3], [4.3, 6.4, 3], [7.1, 8.0, 1], [8.7, 10.8, 3], [12.0, 14.1, 3]]) {
      ventana('fondo', a, b, y0, y1, Z1, op(n));
      alfeizarX(a, b, y0, Z1 - 0.05, Z1 + 0.12);
    }
  }

  // Left side: largely blank wall with small service windows
  for (let f = 0; f < N; f++) {
    for (const c of [7.2, 14.8]) {
      ventana('izq', c - 0.5, c + 0.5, f * H + 1.35, f * H + 2.3, X0, op(2));
    }
  }

  // Downpipes
  caja(X0 - 0.1, X0 + 0.02, 0, YT, 10.9, 11.02, 'metal', 0xa9a58f);
  caja(BX0 - 0.14, BX0 - 0.02, 0, YT, Z0 - 0.12, Z0 + 0.02, 'metal', 0xa9a58f);
}
