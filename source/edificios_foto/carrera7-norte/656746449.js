export const medidas = { ancho: 17.8, fondo: 22.2, alto: 8.4 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaea, REMATE = 0xf3f3f1, SOMBRA = 0x8d8f90, ZOCALO = 0x75614f;
  const VIDRIO = 0x26313a, MARCO = 0x4a4d50, CUBIERTA = 0x9b9d9c, ROJO = 0xbf5563, NEGRO = 0x24211f;
  const H = 4.5, PRETIL = 5.25;
  const X0 = 0.25, XM = 8.15, X1 = 16.3, X2 = 17.2, XB = 3.3;
  const Z0 = 0.3, ZM = 3.1, ZC = 15.6, ZL = 18.5, Z1 = 21.75;

  // Main volumes, following the stepped lot outline
  const vols = [
    [X0, XM, Z0, ZL], [XB, XM, ZL, Z1], [XM, X1, ZM, Z1], [X1, X2, ZC, Z1]
  ];
  for (const [a, b, c, d] of vols) {
    caja(a, b, 0, H, c, d, 'liso', BLANCO);
    techo(a, b, c, d, H + 0.03, 'concreto', CUBIERTA);
  }

  const signo = { frente: -1, fondo: 1, izq: -1, der: 1 };
  const esX = (c) => c === 'frente' || c === 'fondo';
  // Box attached to a face; d0..d1 is measured outward from the wall plane
  function pieza(c, a0, a1, y0, y1, p, d0, d1, mat, col) {
    const q0 = p + signo[c] * d0, q1 = p + signo[c] * d1;
    const lo = Math.min(q0, q1), hi = Math.max(q0, q1);
    if (esX(c)) caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }
  function pt(c, a, y, p, d) {
    const q = p + signo[c] * d;
    return esX(c) ? [a, y, q] : [q, y, a];
  }

  // Plinth, cornice, parapet and battlements
  function borde(c, a0, a1, p) {
    pieza(c, a0, a1, 0, 0.6, p, -0.05, 0.05, 'concreto', ZOCALO);
    pieza(c, a0 - 0.12, a1 + 0.12, H - 0.16, H - 0.04, p, -0.05, 0.12, 'liso', SOMBRA);
    pieza(c, a0 - 0.18, a1 + 0.18, H - 0.04, H + 0.1, p, -0.05, 0.18, 'liso', REMATE);
    pieza(c, a0, a1, H, PRETIL, p, -0.25, 0, 'liso', BLANCO);
    const L = a1 - a0, w = 0.62;
    const n = Math.max(1, Math.round((L - w) / 1.25));
    for (let i = 0; i <= n; i++) {
      const s = a0 + (L - w) * i / n;
      const esquina = i === 0 || i === n;
      const alto = esquina ? 6.05 : 5.72;
      pieza(c, s, s + w, PRETIL - 0.02, alto, p, -0.25, 0.01, 'liso', REMATE);
      pieza(c, s + 0.16, s + w - 0.16, alto - 0.02, alto + 0.18, p, -0.23, -0.02, 'liso', REMATE);
    }
  }
  borde('frente', X0, XM, Z0);
  borde('der', Z0, ZM, XM);
  borde('frente', XM, X1, ZM);
  borde('der', ZM, ZC, X1);
  borde('frente', X1, X2, ZC);
  borde('der', ZC, Z1, X2);
  borde('fondo', XB, X2, Z1);
  borde('izq', ZL, Z1, XB);
  borde('fondo', X0, XB, ZL);
  borde('izq', Z0, ZL, X0);

  // Window with a semicircular head
  function arco(c, m, w, y0, y1, p, nx, ny) {
    const r = w / 2, N = 6;
    ventana(c, m - r, m + r, y0, y1, p, { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx: nx, ny: ny });
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      const xa = m - r * Math.cos(t0), xb = m - r * Math.cos(t1);
      const ya = y1 + Math.max(0.01, r * Math.sin(t0)), yb = y1 + Math.max(0.01, r * Math.sin(t1));
      cuad(pt(c, xa, y1 - 0.01, p, 0.03), pt(c, xb, y1 - 0.01, p, 0.03),
           pt(c, xb, yb, p, 0.03), pt(c, xa, ya, p, 0.03), 'vidrio', VIDRIO);
      const R = r + 0.09;
      cuad(pt(c, xa, ya, p, 0.05), pt(c, xb, yb, p, 0.05),
           pt(c, m - R * Math.cos(t1), y1 + R * Math.sin(t1), p, 0.05),
           pt(c, m - R * Math.cos(t0), y1 + R * Math.sin(t0), p, 0.05), 'liso', REMATE);
    }
    if (y0 > 0.7) pieza(c, m - r - 0.1, m + r + 0.1, y0 - 0.12, y0, p, -0.02, 0.1, 'liso', REMATE);
  }

  // Front, projecting left wing
  for (const m of [1.35, 3.35, 5.1, 6.35, 7.4]) arco('frente', m, 0.72, 1.65, 3.0, Z0, 2, 3);

  // Front, recessed entrance wing: three high windows, red awning, doors
  for (const m of [11.0, 12.3, 13.6]) arco('frente', m, 0.72, 3.1, 3.6, ZM, 2, 1);
  const T0 = 9.7, T1 = 14.9, ZT = 2.15;
  inclinado(T0, T1, 2.5, ZT, 2.95, ZM, 'liso', ROJO);
  pano('frente', T0, T1, 2.12, 2.5, ZT, 'liso', ROJO);
  for (const x of [T0, T1]) {
    cuad([x, 2.12, ZT], [x, 2.12, ZM], [x, 2.95, ZM], [x, 2.5, ZT], 'liso', ROJO);
  }
  for (const x of [T0 + 0.05, 11.4, 13.15, T1 - 0.11]) {
    caja(x, x + 0.06, 0, 2.5, ZT + 0.02, ZT + 0.08, 'metal', 0xe2e2e2);
  }
  ventana('frente', 11.35, 13.25, 0.05, 2.35, ZM - 0.06, { vidrio: VIDRIO, marco: 0x5a3b2c, nx: 2, ny: 2 });
  ventana('frente', 9.9, 10.9, 0.9, 2.1, ZM, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('frente', 13.7, 14.7, 0.9, 2.1, ZM, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  caja(11.1, 13.5, 0, 0.12, 2.5, ZM, 'concreto', 0xa7a49d);

  // Raised parapet with a dark cross over the entrance
  caja(11.2, 13.4, H, 6.15, ZM - 0.03, ZM + 0.3, 'liso', REMATE);
  caja(11.75, 12.85, 6.13, 6.5, ZM - 0.02, ZM + 0.28, 'liso', REMATE);
  caja(12.25, 12.35, 6.48, 7.4, ZM + 0.08, ZM + 0.18, 'metal', NEGRO);
  caja(12.0, 12.6, 7.0, 7.1, ZM + 0.08, ZM + 0.18, 'metal', NEGRO);

  // Right side: narrow windows, dark arched door, lettering
  for (const m of [4.7, 6.9, 7.8, 8.7, 11.7, 12.6, 14.3]) arco('der', m, 0.46, 1.3, 3.0, X1, 1, 3);
  arco('der', 10.2, 1.25, 0.05, 2.45, X1 + 0.06, 2, 2);
  caja(X1, X1 + 0.35, 0, 0.12, 9.4, 11.0, 'concreto', 0xa7a49d);
  // Lettering is barely legible in the photos: best reading
  aviso('der', 7.0, 12.8, 3.58, 4.1, X1 + 0.03, 'SANTA ROSA DE LIMA', { fondo: BLANCO, tinta: 0x4b4038 });
  for (const m of [17.0, 18.65, 20.3]) arco('der', m, 0.46, 1.3, 3.0, X2, 1, 3);
  arco('der', 1.7, 0.6, 1.65, 3.0, XM, 1, 3);

  // Left side and back (not visible, same rhythm)
  for (let i = 0; i < 7; i++) arco('izq', 1.9 + i * 2.5, 0.72, 1.65, 3.0, X0, 2, 3);
  for (const m of [5.0, 7.4, 12.4, 14.8]) arco('fondo', m, 0.72, 1.65, 3.0, Z1, 2, 3);
  ventana('fondo', 9.3, 10.5, 0.05, 2.3, Z1 + 0.06, { vidrio: VIDRIO, marco: 0x5a3b2c, nx: 2, ny: 2 });

  // White octagonal lantern on the roof
  const cx = 9.6, cz = 9.8, R = 3.1, yb = H - 0.05, ya = 6.75, yc = 7.75;
  const oct = (i, r) => {
    const t = Math.PI / 8 + i * Math.PI / 4;
    return [cx + r * Math.cos(t), cz + r * Math.sin(t)];
  };
  for (let i = 0; i < 8; i++) {
    const a = oct(i, R), b = oct(i + 1, R);
    cuad([a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], ya, b[1]], [a[0], ya, a[1]], 'liso', BLANCO);
    const e = oct(i, R + 0.2), f = oct(i + 1, R + 0.2);
    cuad([a[0], ya - 0.12, a[1]], [b[0], ya - 0.12, b[1]], [f[0], ya - 0.12, f[1]], [e[0], ya - 0.12, e[1]], 'liso', SOMBRA);
    cuad([e[0], ya - 0.12, e[1]], [f[0], ya - 0.12, f[1]], [f[0], ya + 0.05, f[1]], [e[0], ya + 0.05, e[1]], 'liso', REMATE);
    const g = oct(i, 0.45), h = oct(i + 1, 0.45);
    cuad([e[0], ya + 0.05, e[1]], [f[0], ya + 0.05, f[1]], [h[0], yc, h[1]], [g[0], yc, g[1]], 'liso', 0xd9dbdc);
    // clerestory pane, just proud of each side
    const c0 = oct(i, R + 0.03), c1 = oct(i + 1, R + 0.03);
    const mix = (t) => [c0[0] + (c1[0] - c0[0]) * t, c0[1] + (c1[1] - c0[1]) * t];
    for (const [t0, t1] of [[0.2, 0.44], [0.56, 0.8]]) {
      const u = mix(t0), v = mix(t1);
      cuad([u[0], 5.65, u[1]], [v[0], 5.65, v[1]], [v[0], 6.35, v[1]], [u[0], 6.35, u[1]], 'vidrio', VIDRIO);
    }
  }
  caja(cx - 0.42, cx + 0.42, yc - 0.15, yc + 0.2, cz - 0.42, cz + 0.42, 'liso', REMATE);
  caja(cx - 0.18, cx + 0.18, yc + 0.18, 8.4, cz - 0.18, cz + 0.18, 'liso', REMATE);
}
