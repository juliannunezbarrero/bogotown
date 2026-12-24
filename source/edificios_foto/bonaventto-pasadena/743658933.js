export const medidas = { ancho: 15.9, fondo: 29.7, alto: 4.9 };
// Nota: en las fotos el muro de arcos sigue recto en z = 0 hasta x = 15.9 (cierra un jardin).
// El lote prohibe construir ahi, asi que tres de los cuatro arcos van en el plano retrasado del contorno.
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e1, ROJO = 0x9a4630, TEJA = 0xa05c4a, TEJA2 = 0x8c5143;
  const GRIS = 0x8f8f8a, GRIS2 = 0xa3a29c, CREMA = 0xd9d4c8, VID = 0x39433c;
  const H = 3.0, N = 10;

  // Nucleos macizos, algo retirados de la piel exterior
  caja(0.4, 7.55, 0, 3.1, 0.25, 8.3, 'liso', CREMA);
  caja(0.4, 15.5, 0, 3.1, 8.3, 23.25, 'liso', CREMA);
  caja(0.4, 3.5, 0, 3.1, 23.25, 27.1, 'liso', CREMA);
  caja(0.4, 6.6, 0, 3.1, 27.1, 29.15, 'liso', CREMA);

  // Muro de (ax,az) a (bx,bz), con el exterior en la normal (uz,-ux)
  function muro(ax, az, bx, bz, huecos, zocalo) {
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    const P = (s, y, d) => [ax + ux * s + uz * d, y, az + uz * s - ux * d];
    const q = (s0, s1, y0, y1, d, mat, col) =>
      cuad(P(s1, y0, d), P(s0, y0, d), P(s0, y1, d), P(s1, y1, d), mat, col);
    const banda = (s0, s1, y0, y1, d) => {
      q(s0, s1, y0, y1, d, 'liso', ROJO);
      cuad(P(s0, y1, d), P(s1, y1, d), P(s1, y1, 0), P(s0, y1, 0), 'liso', ROJO);
    };

    let cur = 0;
    for (const h of huecos) {
      const a = h.a, b = h.b, y0 = h.y0;
      if (a > cur) {
        q(cur, a, 0, H, 0, 'concreto', BLANCO);
        if (zocalo) banda(cur, a, 0, 0.12, 0.035);
      }
      cur = b;
      if (h.puerta) {
        q(a, b, h.y1, H, 0, 'concreto', BLANCO);
        continue;
      }
      q(a, b, 0, y0, 0, 'concreto', BLANCO);
      if (zocalo) banda(a, b, 0, 0.12, 0.035);
      const c = (a + b) / 2, r = (b - a) / 2, ys = h.ys, g = 0.08;
      const alt = s => ys + Math.sqrt(Math.max(0, r * r - (s - c) * (s - c)));
      // jambas y alfeizar
      for (const e of [[a, a + g], [b, b - g]]) {
        cuad(P(e[0], y0, 0.04), P(e[0], ys, 0.04), P(e[0], ys, -0.2), P(e[0], y0, -0.2), 'liso', ROJO);
        q(Math.min(e[0], e[1]), Math.max(e[0], e[1]), y0, ys, 0.04, 'liso', ROJO);
      }
      cuad(P(a, y0, 0.04), P(b, y0, 0.04), P(b, y0, -0.2), P(a, y0, -0.2), 'liso', ROJO);
      q(a, b, y0, y0 + 0.07, -0.04, 'liso', ROJO);
      // arco
      for (let i = 0; i < N; i++) {
        const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
        const s0 = c + r * Math.cos(t0), s1 = c + r * Math.cos(t1);
        const h0 = ys + r * Math.sin(t0), h1 = ys + r * Math.sin(t1);
        const ri = r - g;
        const m0 = c + ri * Math.cos(t0), m1 = c + ri * Math.cos(t1);
        const k0 = ys + ri * Math.sin(t0), k1 = ys + ri * Math.sin(t1);
        cuad(P(s1, h1, 0), P(s0, h0, 0), P(s0, H, 0), P(s1, H, 0), 'concreto', BLANCO);
        cuad(P(m1, k1, 0.04), P(m0, k0, 0.04), P(s0, h0, 0.04), P(s1, h1, 0.04), 'liso', ROJO);
        cuad(P(s0, h0, 0.04), P(s1, h1, 0.04), P(s1, h1, -0.2), P(s0, h0, -0.2), 'liso', ROJO);
        cuad(P(s1, y0, -0.2), P(s0, y0, -0.2), P(s0, h0, -0.2), P(s1, h1, -0.2), 'vidrio', VID);
      }
      // reja
      const nb = Math.round((b - a) / 0.18);
      for (let i = 1; i < nb; i++) {
        const s = a + (b - a) * i / nb;
        q(s - 0.02, s + 0.02, y0, alt(s), -0.06, 'liso', ROJO);
      }
      q(a, b, ys - 0.03, ys + 0.03, -0.05, 'liso', ROJO);
      // linea roja bajo los arcos
      banda(Math.max(0, a - 0.38), Math.min(L, b + 0.38), y0 - 0.08, y0, 0.05);
    }
    if (cur < L) {
      q(cur, L, 0, H, 0, 'concreto', BLANCO);
      if (zocalo) banda(cur, L, 0, 0.12, 0.035);
    }

    // Albardilla de teja: moldura, faldon y cobijas onduladas
    const e0 = -0.15, e1 = L + 0.15;
    q(e0, e1, 2.92, 3.02, 0.13, 'liso', CREMA);
    cuad(P(e0, 2.92, 0.13), P(e1, 2.92, 0.13), P(e1, 2.92, 0), P(e0, 2.92, 0), 'liso', CREMA);
    cuad(P(e1, 3.01, 0.15), P(e0, 3.01, 0.15), P(e0, 3.24, -0.3), P(e1, 3.24, -0.3), 'liso', TEJA2);
    cuad(P(e1, 3.24, -0.3), P(e0, 3.24, -0.3), P(e0, 3.08, -0.6), P(e1, 3.08, -0.6), 'liso', TEJA2);
    const nt = Math.round((e1 - e0) / 0.28), w = (e1 - e0) / nt;
    for (let i = 0; i < nt; i++) {
      const s0 = e0 + i * w + 0.02, s2 = e0 + (i + 1) * w - 0.02, sm = (s0 + s2) / 2;
      const col = i % 3 === 1 ? 0xab6853 : TEJA;
      cuad(P(sm, 3.1, 0.15), P(s0, 3.01, 0.15), P(s0, 3.24, -0.3), P(sm, 3.33, -0.3), 'liso', col);
      cuad(P(s2, 3.01, 0.15), P(sm, 3.1, 0.15), P(sm, 3.33, -0.3), P(s2, 3.24, -0.3), 'liso', col);
    }
  }

  const arco = (a, b) => ({ a, b, y0: 0.7, ys: 2.25 - (b - a) / 2 });

  // Fachada principal: porton + primer arco
  muro(0.15, 0, 7.8, 0, [
    { a: 0.3, b: 5.5, y0: 0, y1: 2.2, puerta: true },
    arco(5.85, 7.35)
  ], true);
  // Costado del ala del garaje
  muro(7.8, 0, 7.8, 7.5, [arco(1.0, 2.8), arco(4.2, 6.0)], true);
  // Fachada retrasada con tres arcos
  muro(7.8, 7.5, 15.75, 8.0, [arco(0.5, 2.3), arco(3.05, 4.85), arco(5.6, 7.4)], true);
  // Costado derecho
  muro(15.75, 8.0, 15.75, 23.5, [arco(0.7, 2.5), arco(3.2, 5.0), arco(5.7, 7.5)], true);
  // Fondo y patio posterior
  muro(15.75, 23.5, 3.75, 23.5, [], false);
  muro(3.75, 23.5, 3.75, 26.85, [], false);
  muro(3.75, 26.85, 6.85, 26.85, [], false);
  muro(6.85, 26.85, 6.85, 29.4, [], false);
  muro(6.85, 29.4, 0.15, 29.4, [], false);
  // Costado izquierdo, con un arco junto a la calle
  muro(0.15, 29.4, 0.15, 0, [arco(26.8, 28.6)], true);

  // Porton metalico (x 0.45 a 5.65)
  const g0 = 0.45, g1 = 5.65, gy = 2.2;
  pano('frente', g0, g1, 0, gy, 0.2, 'vidrio', 0x2f3436);
  caja(g0, g0 + 0.12, 0, gy, -0.05, 0.25, 'liso', ROJO);
  caja(g1 - 0.12, g1, 0, gy, -0.05, 0.25, 'liso', ROJO);
  caja(g0, g1, gy - 0.12, gy, -0.05, 0.25, 'liso', ROJO);
  caja(g0, g1, 0.03, 0.13, 0.02, 0.1, 'liso', ROJO);
  caja(g0, g1, 1.12, 1.21, 0.02, 0.1, 'liso', ROJO);
  caja(3.12, 3.26, 0, gy, 0, 0.12, 'liso', ROJO);
  caja(4.72, 4.86, 0, gy, 0, 0.12, 'liso', ROJO);
  for (let i = 1; i < 32; i++) {
    const x = g0 + (g1 - g0) * i / 32;
    caja(x - 0.018, x + 0.018, 0.05, gy - 0.05, 0.04, 0.08, 'liso', ROJO);
  }
  // Placa de numero y citofono
  caja(3.05, 3.3, 2.34, 2.44, -0.03, 0.01, 'liso', 0x4c5650);
  caja(5.76, 5.87, 1.3, 1.45, -0.04, 0.01, 'metal', 0x77777a);

  // Ventanas y puerta secundarias
  const op = { vidrio: 0x46545a, marco: ROJO, nx: 3, ny: 1 };
  ventana('der', 17.0, 18.5, 0.95, 2.2, 15.75, op);
  ventana('der', 21.0, 22.5, 0.95, 2.2, 15.75, op);
  caja(15.7, 15.8, 0, 2.15, 19.3, 20.2, 'liso', 0x5a3a2c);
  ventana('fondo', 5.0, 6.6, 0.95, 2.2, 23.5, op);
  ventana('fondo', 8.0, 10.2, 0.3, 2.3, 23.5, op);
  ventana('fondo', 12.2, 14.2, 0.95, 2.2, 23.5, op);
  ventana('fondo', 2.4, 4.2, 0.95, 2.2, 29.4, op);

  // Cubierta ondulada gris de poca pendiente
  const E = 3.15, C = 4.0, zc = 15.8;
  inclinado(0.5, 7.4, E, 0.4, C, zc, 'concreto', GRIS);
  inclinado(7.4, 15.4, E, 8.0, C, zc, 'concreto', GRIS);
  inclinado(0.5, 15.4, C, zc, E, 23.2, 'concreto', GRIS);
  for (let i = 0; i < 37; i++) {
    const x = 0.6 + i * 0.4;
    const z0 = x < 7.2 ? 0.4 : 8.0;
    inclinado(x, x + 0.18, E + 0.035, z0, C + 0.035, zc, 'concreto', GRIS2);
    inclinado(x, x + 0.18, C + 0.035, zc, E + 0.035, 23.2, 'concreto', GRIS2);
  }
  caja(0.5, 15.4, C - 0.08, C + 0.08, zc - 0.13, zc + 0.13, 'concreto', GRIS2);
  // Cierres laterales de la cubierta
  const yd = E + (C - E) * 7.6 / 15.4;
  cuad([7.4, E, 0.4], [7.4, E, 8.0], [7.4, C, zc], [7.4, yd, 8.0], 'concreto', BLANCO);
  cuad([15.4, 3.05, 8.0], [15.4, 3.05, 23.2], [15.4, E, 23.2], [15.4, C, zc], 'concreto', BLANCO);
  cuad([0.5, 3.05, 0.4], [0.5, 3.05, 23.2], [0.5, E, 23.2], [0.5, C, zc], 'concreto', BLANCO);
  // Cubiertas planas posteriores
  techo(0.4, 3.5, 23.2, 27.1, 3.13, 'concreto', GRIS);
  techo(0.4, 6.6, 27.1, 29.15, 3.13, 'concreto', GRIS);

  // Chimeneas blancas
  for (const k of [[2.6, 11.5, 4.8], [5.6, 17.0, 4.6]]) {
    caja(k[0], k[0] + 0.6, 3.05, k[2], k[1], k[1] + 0.6, 'concreto', BLANCO);
    caja(k[0] - 0.08, k[0] + 0.68, k[2], k[2] + 0.1, k[1] - 0.08, k[1] + 0.68, 'concreto', CREMA);
  }
}
