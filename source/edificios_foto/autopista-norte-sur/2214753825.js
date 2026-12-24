export const medidas = { ancho: 16.7, fondo: 26.5, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e6049, BR2 = 0x8a523f, CO = 0x9b9388, FR = 0x34373a, ROOF = 0x7d7871;
  const G = [0x8e999c, 0xb9bfbd, 0x68757b, 0xa9b1b0, 0x59666c];
  const Y0 = 2.9, H = 2.65, N = 6, T = Y0 + H * N;
  const gl = (i, j) => G[(i * 3 + j * 2 + ((i * j) % 3)) % G.length];

  // upper volume: brick box, concrete base line and parapet with coping
  const vol = (x0, x1, z0, z1, top) => {
    caja(x0, x1, Y0, top, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.03, x1 + 0.03, Y0 - 0.02, Y0 + 0.12, z0 - 0.03, z1 + 0.03, 'concreto', CO);
  };
  const pret = (x0, x1, z0, z1, y, h) => {
    caja(x0, x1, y, y + h, z0, z1, 'ladrillo', BR2);
  };

  // ---------- ground floor, slightly recessed ----------
  caja(0.6, 15.6, 0, Y0, 0.5, 14.6, 'ladrillo', BR);
  caja(0.6, 16.3, 0, Y0, 14.5, 26.1, 'ladrillo', BR);
  caja(0.55, 15.65, 0, 0.3, 0.45, 14.6, 'concreto', CO);
  caja(0.55, 16.35, 0, 0.3, 14.45, 26.15, 'concreto', CO);
  // underside of the overhang
  cuad([0.3, 2.87, 0.35], [15.4, 2.87, 0.35], [15.4, 2.87, 26.4], [0.3, 2.87, 26.4], 'concreto', CO);
  cuad([3.6, 2.86, 0], [5.7, 2.86, 0], [5.7, 2.86, 0.6], [3.6, 2.86, 0.6], 'concreto', CO);
  cuad([5.7, 2.86, 0.15], [15.3, 2.86, 0.15], [15.3, 2.86, 0.6], [5.7, 2.86, 0.6], 'concreto', CO);
  cuad([15.3, 2.86, 0.15], [15.9, 2.86, 1.1], [15.9, 2.86, 11], [15.3, 2.86, 11], 'concreto', CO);
  cuad([15.9, 2.86, 1.3], [16.35, 2.86, 1.3], [16.35, 2.86, 4.5], [15.9, 2.86, 4.5], 'concreto', CO);
  cuad([15.3, 2.86, 14.5], [16.6, 2.86, 14.5], [16.6, 2.86, 26.4], [15.3, 2.86, 26.4], 'concreto', CO);

  // ---------- upper volumes ----------
  vol(0.3, 15.9, 1.1, 11, T);
  vol(0.3, 15.0, 10.9, 14.6, T);
  vol(0.3, 16.6, 14.5, 26.4, T);
  vol(0.3, 3.7, 0.35, 1.2, T);
  vol(3.6, 5.7, 0, 1.2, T);
  vol(5.6, 11.9, 0.15, 1.2, T);
  vol(13.3, 15.3, 0.15, 1.2, T);
  vol(15.8, 16.35, 1.3, 4.5, T);

  // chamfered corner
  const PT = T + 0.4;
  cuad([15.3, Y0, 0.15], [15.9, Y0, 1.1], [15.9, PT, 1.1], [15.3, PT, 0.15], 'ladrillo', BR);
  cuad([15.3, PT, 0.15], [15.9, PT, 1.1], [15.3, PT, 1.15], [15.3, PT, 0.6], 'ladrillo', BR2);

  // chimneys
  caja(8.6, 9.65, 0, 20.75, -0.3, 0.9, 'ladrillo', BR);
  caja(8.55, 9.7, 20.75, 20.9, -0.35, 0.95, 'ladrillo', BR2);
  caja(0.05, 1.0, 0, 20.6, 11, 12.3, 'ladrillo', BR);
  caja(0, 1.05, 20.6, 20.75, 10.95, 12.35, 'ladrillo', BR2);

  // ---------- roof ----------
  techo(0.4, 15.8, 1.2, 11, T + 0.02, 'concreto', ROOF);
  techo(0.4, 14.9, 11, 14.5, T + 0.02, 'concreto', ROOF);
  techo(0.4, 16.5, 14.5, 26.3, T + 0.02, 'concreto', ROOF);
  // parapets
  pret(0.3, 3.6, 0.35, 0.6, T, 0.4);
  pret(3.6, 5.7, 0, 1.2, T, 0.65);
  pret(5.7, 13.3, 0.15, 0.4, T, 0.4);
  pret(13.3, 15.3, 0.15, 0.4, T, 0.4);
  pret(15.65, 15.9, 1.1, 11, T, 0.4);
  pret(15.9, 16.35, 1.3, 4.5, T, 0.4);
  pret(14.75, 15.9, 10.75, 11, T, 0.4);
  pret(14.75, 15.0, 11, 14.5, T, 0.4);
  pret(14.75, 16.6, 14.5, 14.75, T, 0.4);
  pret(16.35, 16.6, 14.75, 26.4, T, 0.4);
  pret(0.3, 16.35, 26.15, 26.4, T, 0.4);
  pret(0.3, 0.55, 0.6, 26.15, T, 0.4);
  // stair / lift housing
  caja(5.5, 9.5, T, T + 1.4, 11.5, 15.5, 'ladrillo', BR2);
  techo(5.6, 9.4, 11.6, 15.4, T + 1.42, 'concreto', ROOF);

  // large window: panes above a darker lower strip
  const grande = (cara, a0, a1, b, p, c, nx) => {
    ventana(cara, a0, a1, b + 1.12, b + 2.5, p, {vidrio: c, marco: FR, nx: nx, ny: 1});
    ventana(cara, a0, a1, b + 0.75, b + 1.12, p, {vidrio: 0x4d585d, marco: FR, nx: 1, ny: 1});
  };

  for (let j = 0; j < N; j++) {
    const b = Y0 + H * j;
    const s = b + 0.75, t = b + 2.5;

    // ----- main facade -----
    ventana('frente', 4.15, 5.45, b + 2.03, t, 0, {vidrio: 0x4a5459, marco: FR, nx: 2, ny: 1});
    grande('frente', 6.0, 8.4, b, 0.15, gl(0, j), 3);
    grande('frente', 9.75, 11.85, b, 0.15, gl(1, j), 2);

    // recessed niche beside the window, with flush brick spandrels
    caja(11.9, 13.3, b, b + 0.6, 0.15, 1.1, 'ladrillo', BR);
    caja(11.9, 13.3, t, b + H, 0.15, 1.1, 'ladrillo', BR);
    cuad([11.9, t - 0.01, 0.15], [13.3, t - 0.01, 0.15], [13.3, t - 0.01, 1.1], [11.9, t - 0.01, 1.1], 'liso', 0xa89c90);
    ventana('frente', 12.2, 13.0, b + 1.5, b + 2.3, 1.1, {vidrio: 0x4a5459, marco: FR, nx: 1, ny: 1});
    ventana('der', 0.25, 1.0, s, t, 11.9, {vidrio: gl(1, j), marco: FR, saliente: 0.04});
    ventana('izq', 0.3, 0.95, b + 0.65, t - 0.03, 13.3, {vidrio: 0x9aa5a7, marco: FR, saliente: 0.04});

    // narrow window on the chamfer
    const q = (f, d) => [15.3 + 0.6 * f + 0.845 * d, 0.15 + 0.95 * f - 0.535 * d];
    const obl = (f0, f1, y0, y1, d, m, c) => {
      const A = q(f0, d), B = q(f1, d);
      cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], m, c);
    };
    obl(0.2, 0.8, s - 0.05, t + 0.05, 0.02, 'metal', FR);
    obl(0.27, 0.73, s + 0.02, t - 0.02, 0.04, 'vidrio', gl(2, j));

    // ----- right facade, front half -----
    grande('der', 1.4, 4.35, b, 16.35, gl(3, j), 3);
    ventana('frente', 15.95, 16.32, s, t, 1.3, {vidrio: gl(3, j), marco: FR, grosor: 0.05});
    ventana('der', 5.9, 7.7, s, t, 15.9, {vidrio: gl(4, j), marco: FR, nx: 2, ny: 1});
    ventana('der', 8.9, 10.7, s, t, 15.9, {vidrio: gl(5, j), marco: FR, nx: 2, ny: 1});
    // recessed service strip
    ventana('der', 11.3, 12.2, b + 1.5, t, 15.0, {vidrio: 0x4a5459, marco: FR, nx: 1, ny: 2});
    ventana('der', 13.0, 14.0, b + 1.5, t, 15.0, {vidrio: 0x59666c, marco: FR, nx: 1, ny: 2});

    // ----- right facade, projecting rear half -----
    grande('der', 15.3, 17.7, b, 16.6, gl(6, j), 2);
    ventana('der', 19.2, 21.2, s, t, 16.6, {vidrio: gl(7, j), marco: FR, nx: 2, ny: 1});
    grande('der', 23.5, 26.1, b, 16.6, gl(8, j), 2);

    // ----- left facade -----
    grande('izq', 3.0, 5.2, b, 0.3, gl(2, j), 2);
    grande('izq', 7.4, 9.6, b, 0.3, gl(4, j), 2);
    ventana('izq', 13.4, 14.3, b + 1.5, t, 0.3, {vidrio: 0x4a5459, marco: FR});
    ventana('izq', 16.4, 18.4, s, t, 0.3, {vidrio: gl(6, j), marco: FR, nx: 2, ny: 1});
    ventana('izq', 21.8, 24.2, s, t, 0.3, {vidrio: gl(1, j), marco: FR, nx: 2, ny: 1});

    // ----- back -----
    ventana('fondo', 1.6, 4.0, s, t, 26.4, {vidrio: gl(3, j), marco: FR, nx: 2, ny: 1});
    ventana('fondo', 5.4, 6.4, b + 1.5, t, 26.4, {vidrio: 0x4a5459, marco: FR});
    ventana('fondo', 7.4, 9.6, s, t, 26.4, {vidrio: gl(5, j), marco: FR, nx: 2, ny: 1});
    ventana('fondo', 10.6, 11.6, b + 1.5, t, 26.4, {vidrio: 0x4a5459, marco: FR});
    ventana('fondo', 12.9, 15.3, s, t, 26.4, {vidrio: gl(7, j), marco: FR, nx: 2, ny: 1});
  }

  // ---------- ground floor openings ----------
  ventana('frente', 1.4, 3.2, 1.6, 2.5, 0.5, {vidrio: 0x4d585d, marco: FR, nx: 3, ny: 1});
  ventana('frente', 4.1, 5.5, 1.6, 2.5, 0.5, {vidrio: 0x4d585d, marco: FR, nx: 2, ny: 1});
  ventana('frente', 6.1, 8.3, 1.0, 2.5, 0.5, {vidrio: 0x59666c, marco: FR, nx: 3, ny: 1});
  ventana('frente', 9.9, 11.9, 1.0, 2.5, 0.5, {vidrio: 0x59666c, marco: FR, nx: 3, ny: 1});
  ventana('frente', 13.0, 14.8, 1.0, 2.5, 0.5, {vidrio: 0x4d585d, marco: FR, nx: 4, ny: 1});

  ventana('der', 1.6, 4.2, 0.8, 2.5, 15.6, {vidrio: 0x4d585d, marco: FR, nx: 6, ny: 1});
  ventana('der', 5.9, 7.7, 0.8, 2.5, 15.6, {vidrio: 0x59666c, marco: FR, nx: 4, ny: 1});
  ventana('der', 8.7, 10.4, 0.8, 2.5, 15.6, {vidrio: 0x4d585d, marco: FR, nx: 4, ny: 1});
  // entrance: glazed doors, steps and canopy
  ventana('der', 11.4, 14.1, 0.3, 2.45, 15.6, {vidrio: 0x59666c, marco: FR, nx: 4, ny: 1});
  caja(15.5, 16.6, 0, 0.15, 11.2, 14.3, 'concreto', CO);
  caja(15.5, 16.2, 0.15, 0.3, 11.2, 14.3, 'concreto', CO);
  caja(15.5, 16.65, 2.55, 2.75, 11.1, 14.4, 'concreto', CO);
  cuad([15.6, 2.54, 11.1], [16.65, 2.54, 11.1], [16.65, 2.54, 14.4], [15.6, 2.54, 14.4], 'concreto', CO);
  ventana('der', 15.5, 17.6, 0.8, 2.5, 16.3, {vidrio: 0x59666c, marco: FR, nx: 3, ny: 1});
  ventana('der', 19.2, 21.2, 0.8, 2.5, 16.3, {vidrio: 0x4d585d, marco: FR, nx: 3, ny: 1});
  ventana('der', 23.4, 25.6, 0.8, 2.5, 16.3, {vidrio: 0x59666c, marco: FR, nx: 3, ny: 1});

  for (const z of [3.0, 7.4, 16.4, 21.8]) {
    ventana('izq', z, z + 2.0, 1.2, 2.5, 0.6, {vidrio: 0x4d585d, marco: FR, nx: 3, ny: 1});
  }
  for (const x of [1.6, 7.4, 12.9]) {
    ventana('fondo', x, x + 2.2, 1.2, 2.5, 26.1, {vidrio: 0x4d585d, marco: FR, nx: 3, ny: 1});
  }
  pano('fondo', 10.4, 11.4, 0.3, 2.4, 26.13, 'metal', 0x4a4d50);
}
