export const medidas = { ancho: 16.1, fondo: 29.5, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, BLANCO2 = 0xd3d3d0, NEGRO = 0x2a2d31, BANDA = 0x3b3f46, TAPA = 0x4a4e55;
  const V = 0x39434a, CORTINA = 0x8d908c, GRIS = 0x8b8b88;
  const W = 16, F = 0.6, C = 0.1, H = 13.5;

  // ---------- Main volumes, with the two side light wells ----------
  caja(0, W, 0, H, F, 12.4, 'liso', BLANCO);
  caja(5, 12, 0, H, 12.4, 17.4, 'liso', BLANCO2);
  caja(12, W, 0, H, 16.3, 17.4, 'liso', BLANCO2);
  caja(0, W, 0, H, 17.4, 29.2, 'liso', BLANCO2);

  // Projecting central body
  const X0 = 3.25, X1 = 12.75;
  caja(X0, X1, 1.5, 13.3, C, F, 'liso', BLANCO);

  // Dark projecting bands
  const bandas = [[1.4, 2.45], [4.4, 5.2], [7.35, 8.2], [10.05, 10.85], [12.6, 13.4]];
  bandas.forEach(([b0, b1]) => {
    caja(X0 - 0.1, X1 + 0.1, b0, b1 - 0.12, -0.4, F, 'concreto', BANDA);
    caja(X0 - 0.17, X1 + 0.17, b1 - 0.12, b1, -0.48, F, 'liso', TAPA);
  });

  // Window with a narrow opening light and a transom inside it
  function vent(a0, a1, y0, y1, p, m, lado, vidrio, grosor, sal) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio, marco: NEGRO, grosor, saliente: sal});
    const xm = lado < 0 ? a0 + m : a1 - m;
    caja(xm - 0.035, xm + 0.035, y0 + 0.05, y1 - 0.05, p - 0.07, p, 'metal', NEGRO);
    const t0 = lado < 0 ? a0 + 0.05 : xm, t1 = lado < 0 ? xm : a1 - 0.05;
    const yt = y1 - (y1 - y0) * 0.32;
    caja(t0, t1, yt - 0.025, yt + 0.025, p - 0.065, p, 'metal', NEGRO);
  }

  // Large central windows, two per floor
  const claros = [[CORTINA, V], [V, V], [CORTINA, V], [V, 0x4a4541]];
  for (let i = 0; i < 4; i++) {
    const y0 = bandas[i][1] + 0.02, y1 = bandas[i + 1][0] - 0.02;
    vent(3.6, 7.8, y0, y1, C, 0.95, -1, claros[i][0], 0.08, 0.07);
    vent(8.25, 12.4, y0, y1, C, 0.95, -1, claros[i][1], 0.08, 0.07);
    caja(6.35, 6.41, y0 + 0.05, y1 - 0.05, C - 0.07, C, 'metal', NEGRO);
    caja(11.0, 11.06, y0 + 0.05, y1 - 0.05, C - 0.07, C, 'metal', NEGRO);
  }

  // Side windows with thick black surrounds
  const lat = [[3.05, 4.4], [6.0, 7.3], [8.7, 9.95], [11.25, 12.5]];
  lat.forEach(([y0, y1], i) => {
    vent(0.35, 3.0, y0, y1, F, 0.85, -1, i === 3 ? CORTINA : V, 0.16, 0.16);
    vent(13.05, 15.75, y0, y1, F, 0.85, 1, i === 2 ? CORTINA : V, 0.16, 0.16);
  });

  // Planters and flowers on the bands
  for (let k = 0; k < 9; k++) {
    const x = 8.4 + k * 0.46;
    caja(x, x + 0.3, 5.2, 5.38 + (k % 3) * 0.06, -0.38, -0.16, 'liso', k % 3 === 1 ? 0xa8483f : 0x4d6638);
  }
  for (let k = 0; k < 4; k++) {
    const x = 3.8 + k * 0.9;
    caja(x, x + 0.35, 8.2, 8.38 + (k % 2) * 0.07, -0.38, -0.16, 'liso', 0x566b3e);
  }

  // ---------- Semi-basement and entrance ----------
  caja(X0, X1, 0, 0.25, F - 0.06, F, 'concreto', GRIS);
  ventana('frente', 0.35, 1.5, 0.75, 1.5, F, {vidrio: V, marco: NEGRO, nx: 2});
  ventana('frente', 3.5, 5.7, 0.35, 1.35, F, {vidrio: CORTINA, marco: 0xd8d8d5, nx: 4});
  caja(6.0, 6.15, 0, 1.4, 0.2, F, 'liso', BLANCO);
  caja(7.95, 8.1, 0, 1.4, 0.2, F, 'liso', BLANCO);
  ventana('frente', 6.2, 7.9, 0.02, 1.38, F - 0.07, {vidrio: 0x23282c, marco: NEGRO, nx: 3});
  ventana('frente', 8.4, 10.4, 0.35, 1.35, F, {vidrio: V, marco: NEGRO, nx: 3});
  ventana('frente', 10.6, 12.6, 0.35, 1.35, F, {vidrio: V, marco: NEGRO, nx: 3});
  // Dark slatted garage front on the right
  caja(12.95, 15.95, 0, 1.4, F - 0.08, F, 'metal', 0x1f2124);
  for (let k = 0; k < 6; k++) {
    caja(12.95, 15.95, 0.12 + k * 0.22, 0.2 + k * 0.22, F - 0.13, F - 0.08, 'metal', 0x363a3e);
  }

  // ---------- Glazed top floor ----------
  const P = 0.95, PB = 10.8;
  caja(0, W, H, 13.7, F, 0.8, 'liso', BLANCO2);
  caja(0.1, 15.9, H, 14.85, P, PB, 'liso', BLANCO);
  const at = [
    [0.4, 1.95, 0xb9bcba, 1], [2.0, 3.55, 0xb9bcba, 1], [3.6, 4.45, CORTINA, 1],
    [4.5, 7.85, 0x68747a, 3], [8.3, 9.7, 0xb9bcba, 2], [9.75, 12.1, 0x7d8688, 2],
    [12.35, 15.1, V, 2]
  ];
  at.forEach(([a0, a1, v, nx], i) => {
    ventana('frente', a0, a1, 13.68, 14.75, P, {vidrio: v, marco: i === 6 ? NEGRO : 0xdededb, nx, grosor: 0.06});
  });
  // Thin roof edge with exposed rafters
  caja(0.02, 15.98, 14.85, 15.0, 0.6, PB + 0.2, 'metal', 0x55585a);
  for (let k = 0; k < 24; k++) {
    const x = 0.2 + k * 0.67;
    caja(x, x + 0.07, 14.77, 14.85, 0.62, P, 'metal', 0x3a3c3e);
  }
  techo(0.1, 15.9, 0.7, PB + 0.1, 15.02, 'metal', 0x858887);
  for (let k = 0; k < 4; k++) {
    ventana('fondo', 0.9 + k * 3.7, 3.7 + k * 3.7, 13.65, 14.7, PB, {vidrio: V, marco: 0xdededb, nx: 3});
  }

  // ---------- Rear roofs ----------
  techo(5.1, 11.9, 12.4, 17.5, H + 0.02, 'concreto', 0x8e8d89);
  techo(0.15, 15.85, 17.55, 29.05, H + 0.02, 'concreto', 0x8e8d89);
  caja(0, W, H, 13.9, 29.05, 29.2, 'liso', BLANCO2);
  caja(0, 0.15, H, 13.9, 17.4, 29.05, 'liso', BLANCO2);
  caja(W - 0.15, W, H, 13.9, 16.3, 29.05, 'liso', BLANCO2);
  caja(0.15, 5, H, 13.9, 17.4, 17.55, 'liso', BLANCO2);
  // Stair and tank housing
  caja(6.2, 10.6, H, 15.45, 13, 17, 'liso', BLANCO2);
  caja(6.1, 10.7, 15.45, 15.6, 12.9, 17.1, 'concreto', GRIS);
  pano('fondo', 7.8, 8.7, H, 15.3, 17.02, 'metal', 0x55595c);
  // Skylights
  for (let k = 0; k < 2; k++) {
    caja(3 + k * 7, 5.4 + k * 7, H, 13.75, 21, 23.2, 'concreto', GRIS);
    techo(3.1 + k * 7, 5.3 + k * 7, 21.1, 23.1, 13.77, 'vidrio', 0x7f8d93);
  }

  // ---------- Light-well and rear windows ----------
  for (let i = 0; i < 4; i++) {
    const y0 = lat[i][0], y1 = lat[i][1];
    const o = {vidrio: V, marco: NEGRO, nx: 2};
    ventana('fondo', 0.8, 4.2, y0, y1, 12.4, o);
    ventana('fondo', 12.7, 15.3, y0, y1, 12.4, o);
    ventana('frente', 0.8, 4.2, y0, y1, 17.4, o);
    ventana('frente', 12.7, 15.3, y0, y1, 16.3, o);
    ventana('izq', 13.8, 16.0, y0, y1, 5, o);
    ventana('der', 13.3, 15.4, y0, y1, 12, o);
  }
  for (let i = 0; i < 4; i++) {
    const y0 = lat[i][0] - 0.2, y1 = lat[i][1];
    ventana('fondo', 0.7, 3.1, y0, y1, 29.2, {vidrio: V, marco: NEGRO, nx: 2});
    ventana('fondo', 3.9, 7.6, y0, y1, 29.2, {vidrio: i % 2 ? CORTINA : V, marco: NEGRO, nx: 3});
    ventana('fondo', 8.4, 12.1, y0, y1, 29.2, {vidrio: i % 2 ? V : CORTINA, marco: NEGRO, nx: 3});
    ventana('fondo', 12.9, 15.3, y0, y1, 29.2, {vidrio: V, marco: NEGRO, nx: 2});
  }
  bandas.forEach(([b0]) => {
    caja(0.02, W - 0.02, b0 + 0.2, b0 + 0.4, 29.2, 29.28, 'concreto', BANDA);
  });
  pano('fondo', 7.4, 8.6, 0, 1.55, 29.22, 'metal', 0x44484b);
}
