export const medidas = { ancho: 37.8, fondo: 11.8, alto: 31.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 12, F = 2.45, H = N * F, HP = 30.25;
  const MURO = 0x9b8d76, GRIS = 0x98938a, JUNTA = 0x7b6f5d, CLARO = 0xb5ab98, OSC = 0x897b65;
  const LAD = 0xa9583d, MARCO = 0xe4e7e6, VID = 0x7f9fb4, VID2 = 0x5c7689, TUBO = 0xc9b57a, TECHO = 0x88847b;

  // ---------- Solid volumes, following the stepped outline ----------
  caja(0.1, 12, 0, H, 0, 9.6, 'concreto', MURO);
  caja(12, 16.2, 0, H, 0, 11.7, 'concreto', MURO);
  caja(16.2, 19.9, 0, H, 0.6, 11.7, 'concreto', GRIS);
  caja(19.9, 25.3, 0, H, 2.2, 11.7, 'concreto', MURO);
  caja(25.3, 31.8, 0, H, 4.8, 11.7, 'concreto', MURO);
  caja(31.8, 34.7, 0, H, 6.3, 11.7, 'concreto', MURO);
  caja(34.7, 37.7, 0, H, 8.3, 11.7, 'concreto', MURO);

  // Outline segments: left to right along the front, then around the back
  const P = [[0.1, 0], [16.2, 0], [19.9, 0.6], [19.9, 2.2], [25.3, 2.2], [31.8, 4.8], [31.8, 6.3],
    [34.7, 6.3], [34.7, 7.6], [37.7, 8.3], [37.7, 11.7], [12, 11.7], [12, 9.6], [0.1, 9.6]];
  const seg = P.map((a, i) => {
    const b = P[(i + 1) % P.length];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const pt = (t, y, o) => [a[0] + ux * t + uz * o, y, a[1] + uz * t - ux * o];
    const q = (t0, t1, y0, y1, o, mat, col) =>
      cuad(pt(t0, y0, o), pt(t1, y0, o), pt(t1, y1, o), pt(t0, y1, o), mat, col);
    return { L, pt, q };
  });

  // Oblique walls and the roof wedges behind them
  const cuna = (s, x, z, col) => {
    s.q(0, s.L, 0, H, 0, 'concreto', col);
    const a = s.pt(0, H, 0), m = s.pt(s.L / 2, H, 0), b = s.pt(s.L, H, 0);
    cuad(a, m, b, [x, H, z], 'concreto', TECHO);
  };
  cuna(seg[1], 16.2, 0.6, GRIS);
  cuna(seg[4], 25.3, 4.8, MURO);
  cuna(seg[8], 34.7, 8.3, MURO);

  // ---------- Parapet and precast joints ----------
  seg.forEach((s, i) => {
    const col = i === 1 ? GRIS : MURO;
    s.q(0, s.L, H, HP, 0, 'concreto', col);
    s.q(0, s.L, H, HP, -0.2, 'concreto', OSC);
    cuad(s.pt(0, HP, 0), s.pt(s.L, HP, 0), s.pt(s.L, HP, -0.2), s.pt(0, HP, -0.2), 'concreto', JUNTA);
    for (let j = 1; j <= N; j++) s.q(0, s.L, j * F - 0.03, j * F + 0.03, 0.012, 'concreto', JUNTA);
  });

  // ---------- Pale plaster patches on the blank panels ----------
  const parches = (s, t0, t1, n) => {
    const w = (t1 - t0) / n;
    for (let j = 0; j < N; j++) for (let i = 0; i < n; i++) {
      const k = (i * 7 + j * 5 + n) % 4;
      const m = w * (0.17 + 0.03 * k);
      s.q(t0 + i * w + m, t0 + (i + 1) * w - m, j * F + 0.42 + 0.08 * k, j * F + 2.08 - 0.07 * ((k + j) % 3),
        0.02, 'concreto', k === 1 ? 0xa99e8a : CLARO);
    }
  };
  parches(seg[0], 0.35, 3.6, 6);
  parches(seg[0], 7.25, 8.0, 1);
  parches(seg[0], 9.35, 9.95, 1);
  parches(seg[0], 11.3, 12.1, 1);
  parches(seg[3], 1.95, 3.85, 4);
  parches(seg[4], 0.25, 1.25, 2);
  parches(seg[4], 2.8, 4.0, 2);
  parches(seg[4], 5.6, 6.8, 2);
  parches(seg[6], 0.6, 2.7, 4);
  parches(seg[8], 0.2, 2.05, 4);
  parches(seg[9], 0.25, 3.15, 5);
  parches(seg[13], 0.5, 4.4, 5);
  parches(seg[13], 5.2, 9.1, 5);
  // Vertical joints between panels
  [[0, 3.75], [0, 7.85], [0, 11.75], [3, 1.8], [4, 3.4], [9, 1.7], [13, 4.8]].forEach(([i, t]) =>
    seg[i].q(t - 0.02, t + 0.02, 0, H, 0.014, 'concreto', JUNTA));
  // Dark edges of the right-hand side wall
  seg[9].q(0, 0.1, 0, H, 0.016, 'concreto', OSC);
  seg[9].q(3.3, 3.4, 0, H, 0.016, 'concreto', OSC);

  // ---------- Brick stripes and the brick band crowning them ----------
  caja(5.2, 5.95, 0, 29.1, -0.05, 0, 'ladrillo', LAD);
  caja(13.45, 14.2, 0, 29.1, -0.05, 0, 'ladrillo', LAD);
  caja(5.2, 14.2, 29.1, HP + 0.03, -0.05, 0.02, 'ladrillo', LAD);

  // ---------- Windows ----------
  const oblicua = (s, c, y0, y1) => {
    const a = c - 0.55, b = c + 0.55;
    s.q(a, b, y0, y1, 0.035, 'metal', MARCO);
    s.q(a + 0.07, c - 0.03, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID);
    s.q(c + 0.03, b - 0.07, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID2);
    s.q(a - 0.05, b + 0.05, y0 - 0.09, y0, 0.03, 'concreto', JUNTA);
  };
  for (let j = 0; j < N; j++) {
    const y0 = j * F + 0.92, y1 = j * F + 2.14;
    const op = { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.06 };
    [4.6, 6.55, 8.8, 10.7, 12.85, 14.8].forEach(c => {
      ventana('frente', c - 0.55, c + 0.55, y0, y1, 0, op);
      pano('frente', c - 0.55, c + 0.55, y0 - 0.09, y0, -0.02, 'concreto', JUNTA);
    });
    oblicua(seg[1], 1.0, y0, y1);
    oblicua(seg[1], 2.75, y0, y1);
    [21.05, 24.5].forEach(c => {
      ventana('frente', c - 0.55, c + 0.55, y0, y1, 2.2, op);
      pano('frente', c - 0.55, c + 0.55, y0 - 0.09, y0, 2.18, 'concreto', JUNTA);
    });
    oblicua(seg[4], 2.0, y0, y1);
    oblicua(seg[4], 4.85, y0, y1);
    // Dark column of windows on the stepped return
    ventana('der', 6.45, 7.45, y0 - 0.1, y1, 34.7, { vidrio: 0x38434a, marco: 0x8d8b82, grosor: 0.05 });
    // Back: same rhythm (inferred)
    [2.2, 5.2, 8.0, 10.6].forEach(c => ventana('fondo', c - 0.55, c + 0.55, y0, y1, 9.6, op));
    [14, 17, 20, 23.5, 26.5, 29.5, 33].forEach(c => ventana('fondo', c - 0.55, c + 0.55, y0, y1, 11.7, op));
  }

  // ---------- Building entrance ----------
  ventana('frente', 22.0, 23.7, 0.05, 2.2, 2.16, { vidrio: 0x46565f, marco: 0x3b3f42, nx: 2, ny: 1 });
  caja(21.8, 23.9, 2.27, 2.4, 1.3, 2.2, 'concreto', 0x858078);

  // ---------- Exposed downpipes ----------
  caja(32.0, 32.12, 0, HP + 0.1, 6.17, 6.3, 'metal', TUBO);
  caja(32.22, 32.32, 0, 27.5, 6.19, 6.3, 'metal', 0xa8644a);
  caja(36.85, 36.97, 0, HP + 0.1, 7.98, 8.3, 'metal', TUBO);
  caja(37.2, 37.3, 0, 28.8, 8.07, 8.3, 'metal', TUBO);
  for (let j = 0; j < N; j++) {
    caja(36.9, 37.25, j * F + 1.2, j * F + 1.28, 8.04, 8.3, 'metal', TUBO);
  }

  // ---------- Roof: raised cores, slab finish, hatches ----------
  const nucleo = (x0, x1, z0, z1, y) => {
    caja(x0, x1, H, y - 0.12, z0, z1, 'concreto', MURO);
    caja(x0 - 0.02, x1 + 0.02, y - 0.12, y, z0 - 0.02, z1 + 0.02, 'concreto', OSC);
  };
  nucleo(0.14, 3.6, 0.03, 4.6, 31.5);
  nucleo(21.6, 24.5, 2.23, 6.6, 31.7);
  nucleo(32.2, 34.4, 7.6, 10.4, 31.0);
  techo(3.8, 11.8, 0.3, 9.3, H + 0.02, 'concreto', TECHO);
  techo(12.2, 19.6, 0.9, 11.4, H + 0.02, 'concreto', TECHO);
  techo(20.2, 31.5, 5.0, 11.4, H + 0.02, 'concreto', TECHO);
  caja(9, 10.2, H, H + 0.6, 5, 6.2, 'concreto', 0x8f897d);
  caja(16.5, 17.7, H, H + 0.6, 6, 7.2, 'concreto', 0x8f897d);
  caja(27.5, 28.7, H, H + 0.6, 7.5, 8.7, 'concreto', 0x8f897d);
}
