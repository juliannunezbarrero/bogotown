export const medidas = { ancho: 18.0, fondo: 14.5, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaea, BLANCO2 = 0xdcdedf, GRIS = 0x8b9094, OSCURO = 0x34383a;
  const MARCO = 0x4a4f53, VIDRIO = 0x8d9ba3, VIDRIO_OSC = 0x2c363c, MARRON = 0x6b5443, CUBIERTA = 0xa9acad;
  const H = 5.2, R = 4.6, F = 4.1;

  // ---------- Main white pavilion ----------
  caja(1.6, 12.5, 0, R, 0.6, 14.5, 'liso', BLANCO);
  caja(0, 1.6, 0, R, 6, 14.5, 'liso', BLANCO);
  // deep front fascia over the recessed shopfront
  caja(1.6, 12.5, F, H, 0, 0.6, 'liso', BLANCO);
  // left pier and blind block carrying the logo
  caja(1.6, 1.9, 0, F, 0, 0.6, 'liso', BLANCO);
  caja(8.4, 12.5, 0, F, 0, 0.6, 'liso', BLANCO2);
  // parapets
  caja(1.6, 1.8, R, H, 0.6, 6.2, 'liso', BLANCO);
  caja(0, 1.6, R, H, 6, 6.2, 'liso', BLANCO);
  caja(0, 0.2, R, H, 6.2, 14.3, 'liso', BLANCO);
  caja(12.3, 12.5, R, H, 0.6, 14.3, 'liso', BLANCO);
  caja(0, 12.5, R, H, 14.3, 14.5, 'liso', BLANCO);
  // roof finish and equipment
  techo(1.8, 12.3, 0.6, 14.3, R + 0.02, 'concreto', CUBIERTA);
  techo(0.2, 1.8, 6.2, 14.3, R + 0.02, 'concreto', CUBIERTA);
  caja(4, 5.4, R, 5.15, 9, 10.2, 'metal', 0xb9bdbf);
  caja(8, 9.4, R, 5.15, 9, 10.2, 'metal', 0xb9bdbf);

  // fascia joints and lower metal trim
  for (let i = 1; i < 6; i++) {
    const x = 1.6 + i * 10.9 / 6;
    pano('frente', x - 0.015, x + 0.015, F + 0.08, H, -0.01, 'liso', 0xbfc3c5);
  }
  caja(1.6, 12.5, F, F + 0.08, -0.04, 0, 'metal', GRIS);
  // plinth
  caja(8.4, 12.5, 0, 0.25, -0.04, 0, 'concreto', GRIS);

  // ---------- Recessed shopfront ----------
  caja(1.9, 8.4, 0, 0.15, 0.4, 0.6, 'concreto', GRIS);
  ventana('frente', 1.95, 3.25, 0.15, 3.0, 0.6, {vidrio: VIDRIO_OSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 1.95, 3.25, 3.05, 4.05, 0.6, {vidrio: VIDRIO_OSC, marco: MARCO});
  rejilla(3.35, 8.35, 0.15, 4.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.6, {vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 3});
    // pale vinyl band on the glass
    pano('frente', a0 + 0.15, a1 - 0.15, 2.95, 3.3, 0.52, 'liso', 0xd3d7d9);
  }, {margenX: 0.03, margenY: 0});
  // door handles
  caja(2.5, 2.54, 1.0, 1.6, 0.48, 0.6, 'metal', 0xc9cccd);
  caja(2.66, 2.7, 1.0, 1.6, 0.48, 0.6, 'metal', 0xc9cccd);

  // ---------- Round BMW emblem ----------
  const cx = 11.2, cy = 3.2;
  const sector = (r0, r1, a, b, z, col) => {
    const p = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    cuad(p(r0, a), p(r1, a), p(r1, b), p(r0, b), 'liso', col);
  };
  const N = 24;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const q = Math.floor(i / 6);
    sector(0.56, 0.6, a, b, -0.03, 0xc8ccce);
    sector(0.36, 0.56, a, b, -0.03, 0x17191c);
    sector(0.32, 0.36, a, b, -0.03, 0xc8ccce);
    sector(0.01, 0.32, a, b, -0.03, q % 2 === 1 ? 0x1c78bd : 0xf4f5f5);
  }

  // ---------- Left side and back ----------
  rejilla(1.0, 5.8, 1.0, 3.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.6, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  rejilla(6.6, 14, 2.3, 3.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.06, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  rejilla(0.6, 9.6, 2.3, 3.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.44, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  pano('fondo', 10.4, 11.4, 0, 2.2, 14.5, 'metal', GRIS);

  // ---------- Low dark wing on the right, following the oblique lot line ----------
  const W = 3.6, B = 2.9;
  const P = [[12.5, 0], [15.1, 4.1], [15.1, 6], [16.1, 6], [16.6, 6.9], [18, 10.6], [18, 14.5]];
  const Q = P.map((p, i) => [p[0] - 0.25, i === 6 ? 14.5 : p[1] + 0.25]);
  const vanos = [3, 1, 0, 0, 2, 2];
  for (let i = 0; i < 6; i++) {
    const a = P[i], b = P[i + 1], c = Q[i], d = Q[i + 1];
    // brown canopy fascia on the outline
    cuad([a[0], B, a[1]], [b[0], B, b[1]], [b[0], W, b[1]], [a[0], W, a[1]], 'liso', MARRON);
    // recessed dark wall
    cuad([c[0], 0, c[1]], [d[0], 0, d[1]], [d[0], W, d[1]], [c[0], W, c[1]], 'liso', OSCURO);
    // glazing with pale frames
    const dx = d[0] - c[0], dz = d[1] - c[1], L = Math.sqrt(dx * dx + dz * dz);
    const ox = dz / L, oz = -dx / L;
    const n = vanos[i];
    const placa = (t0, t1, y0, y1, o, mat, col) => {
      const x0 = c[0] + dx * t0 + ox * o, z0 = c[1] + dz * t0 + oz * o;
      const x1 = c[0] + dx * t1 + ox * o, z1 = c[1] + dz * t1 + oz * o;
      cuad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], mat, col);
    };
    for (let k = 0; k < n; k++) {
      const m = 0.18 / L, g = 0.07 / L;
      const t0 = k / n + m, t1 = (k + 1) / n - m;
      placa(t0, t1, 0.5, 2.7, 0.03, 'metal', 0x8a8478);
      placa(t0 + g, t1 - g, 0.57, 2.63, 0.06, 'vidrio', VIDRIO_OSC);
    }
  }
  // back wall of the wing
  pano('fondo', 12.5, 17.75, 0, B, 14.5, 'liso', OSCURO);
  pano('fondo', 12.5, 18, B, W, 14.5, 'liso', MARRON);
  rejilla(12.8, 17.5, 1.5, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.44, {vidrio: VIDRIO_OSC, marco: MARCO});
  }, {margenX: 0.2, margenY: 0});
  // wing roof and canopy soffit
  const losa = (y, mat, col) => {
    cuad([12.5, y, 0], [13.8, y, 2.05], [15.1, y, 4.1], [12.5, y, 4.1], mat, col);
    cuad([12.5, y, 4.1], [15.1, y, 4.1], [15.1, y, 6], [12.5, y, 6], mat, col);
    cuad([12.5, y, 6], [16.1, y, 6], [16.6, y, 6.9], [12.5, y, 6.9], mat, col);
    cuad([12.5, y, 6.9], [16.6, y, 6.9], [18, y, 10.6], [12.5, y, 10.6], mat, col);
    cuad([12.5, y, 10.6], [18, y, 10.6], [18, y, 14.5], [12.5, y, 14.5], mat, col);
  };
  losa(W, 'metal', 0x77706a);
  losa(B, 'liso', 0x544439);
}
