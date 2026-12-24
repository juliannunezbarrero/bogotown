export const medidas = { ancho: 21.6, fondo: 20.5, alto: 19.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9643f, BR2 = 0x8f5032, ROJO = 0xc4161c, NEGRO = 0x23262a;
  const CONC = 0xb5ada0, BLANCO = 0xe9e9e6, OSC = 0x2b333b, LOSA = 0x8d8a84;
  const Y0 = 4.2, PISO = 2.8, ANTE = 1.35, YP = 16.3, YT = 18.2;

  // ---- Faceted front: L -> S (pier) -> P (corner) -> Q (blank wall) ----
  // d = distance inwards from the brick plane
  const L = d => [5.0 + 0.692 * d, 8.2 + 0.722 * d];
  const S = d => [5.94 + 0.692 * d, 7.3 + 0.722 * d];
  const P = d => [12.2 + 0.126 * d, 1.3 + 1.264 * d];
  const Q = d => [16.6, 4.1 + d / 0.844];
  const G = [5.6, 9.9], R = [16.6, 9.9];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const muro = (a, b, y0, y1, mat, col) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  const plano = (a, b, c, e, y, mat, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [e[0], y, e[1]], mat, col);

  // strip of glazing with mullions and a high transom
  function cinta(fa, fb, d, y0, y1, n, color, transom) {
    const a = fa(d), b = fb(d), a2 = fa(d - 0.05), b2 = fb(d - 0.05);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const w = 0.035 / len;
    for (let i = 0; i < n; i++) {
      muro(mix(a, b, i / n), mix(a, b, (i + 1) / n), y0, y1, 'vidrio', color(i));
    }
    for (let i = 0; i <= n; i++) {
      const t = Math.min(1 - w, Math.max(w, i / n));
      muro(mix(a2, b2, t - w), mix(a2, b2, t + w), y0, y1, 'metal', NEGRO);
    }
    muro(a2, b2, y0, y0 + 0.07, 'metal', NEGRO);
    muro(a2, b2, y1 - 0.07, y1, 'metal', NEGRO);
    if (transom) {
      const yt = y0 + (y1 - y0) * 0.78;
      muro(a2, b2, yt, yt + 0.05, 'metal', NEGRO);
    }
  }

  // projecting brick band with its ledges
  function franja(y0, y1) {
    muro(S(0), P(0), y0, y1, 'ladrillo', BR);
    muro(P(0), Q(0), y0, y1, 'ladrillo', BR);
    for (const y of [y0, y1]) {
      plano(S(0), P(0), P(0.22), S(0.22), y, 'ladrillo', BR2);
      plano(P(0), Q(0), Q(0.22), P(0.22), y, 'ladrillo', BR2);
    }
  }

  // ---- Main volumes ----
  caja(5.6, 16.6, 0, YP, 9.9, 20.3, 'ladrillo', BR);
  caja(5.6, 16.6, YP, YT, 9.9, 17, 'ladrillo', BR);
  caja(16.6, 21.05, Y0, 17.2, 4.6, 20.3, 'ladrillo', BR);
  caja(16.6, 21.05, 0, Y0, 5.0, 20.3, 'ladrillo', BR);
  caja(14.2, 16.6, 0, Y0, 5.0, 9.9, 'ladrillo', BR);
  caja(2.6, 5.6, 0, 17.0, 11.9, 20.3, 'ladrillo', BR);
  caja(0.15, 2.6, 0, 6.5, 13.6, 20.3, 'ladrillo', BR);
  caja(17.5, 20.5, 17.2, 19.3, 9, 14, 'ladrillo', BR);
  techo(16.8, 20.85, 4.8, 8.9, 17.22, 'concreto', LOSA);
  techo(5.8, 16.4, 10.1, 16.8, YT + 0.02, 'concreto', LOSA);
  techo(5.8, 16.4, 17.1, 20.1, YP + 0.02, 'concreto', LOSA);
  techo(2.8, 5.4, 12.1, 20.1, 17.02, 'concreto', LOSA);
  techo(0.35, 2.5, 13.8, 20.1, 6.52, 'concreto', LOSA);

  // ---- Faceted office floors ----
  muro(L(0), S(0), 0, YP, 'ladrillo', BR);
  muro(L(0), G, 0, YP, 'ladrillo', BR);
  for (let i = 0; i < 4; i++) {
    const y = Y0 + PISO * i;
    franja(y, y + ANTE);
    const w0 = y + ANTE, w1 = y + PISO;
    muro(S(0), S(0.22), w0, w1, 'ladrillo', BR2);
    const col = k => i === 0
      ? ((k * 5 + 1) % 4 === 0 ? 0x5d686d : 0xa3adae)
      : ((k * 3 + i * 2) % 7 === 0 ? 0x68747a : (k + i) % 3 === 0 ? 0x38424a : OSC);
    cinta(S, P, 0.2, w0, w1, 9, col, true);
    cinta(P, Q, 0.2, w0, w1, 4, k => col(k + 1), true);
  }
  franja(Y0 + PISO * 4, YP);
  muro(S(0.22), P(0.22), 15.9, YP, 'ladrillo', BR2);
  muro(P(0.22), Q(0.22), 15.9, YP, 'ladrillo', BR2);

  // soffit over the pavement and terrace floor
  for (const [y, c] of [[Y0 + 0.01, 0xc9c4ba], [15.95, LOSA]]) {
    plano(S(0), P(0), Q(0), R, y, 'concreto', c);
    plano(L(0), S(0), R, G, y, 'concreto', c);
  }

  // thin railing on the parapet
  for (const [fa, fb, n] of [[S, P, 8], [P, Q, 5]]) {
    const a = fa(0.12), b = fb(0.12);
    muro(a, b, YP + 0.4, YP + 0.45, 'metal', NEGRO);
    for (let i = 0; i <= n; i++) {
      const t = Math.min(0.995, i / n);
      muro(mix(a, b, t), mix(a, b, t + 0.005), YP, YP + 0.45, 'metal', NEGRO);
    }
  }

  // ---- Set-back top floor ----
  const D = 1.2;
  muro(L(D), P(D), 15.95, YT, 'ladrillo', BR);
  muro(P(D), Q(D), 15.95, YT, 'ladrillo', BR);
  muro(G, L(D), 15.95, YT, 'ladrillo', BR);
  pano('der', Q(D)[1], 9.9, 17.2, YT, 16.6, 'ladrillo', BR);
  plano(L(D), P(D), Q(D), R, YT, 'concreto', LOSA);
  plano(L(D), mix(L(D), R, 0.5), R, G, YT, 'concreto', LOSA);
  cinta(S, P, D - 0.03, 16.55, 17.5, 9, k => k % 4 === 1 ? 0x59656c : OSC, false);
  cinta(P, d => mix(P(d), Q(d), 0.6), D - 0.03, 16.55, 17.5, 3, () => OSC, false);

  // ---- Blank brick wall with the vertical slot ----
  const sx0 = 17.0, sx1 = 17.9, sy0 = 7.6, sy1 = 15.6, zf = 4.1;
  caja(16.6, sx0, Y0, 17.2, zf, 4.6, 'ladrillo', BR);
  caja(sx1, 21.05, Y0, 17.2, zf, 4.6, 'ladrillo', BR);
  caja(sx0, sx1, Y0, sy0, zf, 4.6, 'ladrillo', BR);
  caja(sx0, sx1, sy1, 17.2, zf, 4.6, 'ladrillo', BR);
  pano('frente', sx0, sx1, sy0, sy1, 4.58, 'ladrillo', 0x6f3d27);
  const dientes = 30, paso = (sy1 - sy0) / dientes;
  for (let i = 0; i < dientes; i++) {
    const y = sy0 + i * paso;
    caja(sx0 - 0.06, sx0 + 0.12, y, y + paso * 0.5, zf - 0.05, 4.3, 'ladrillo', BR2);
    caja(sx1 - 0.12, sx1 + 0.06, y, y + paso * 0.5, zf - 0.05, 4.3, 'ladrillo', BR2);
  }

  function columna(cx, cz, r, y0, y1, n) {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      muro([cx + r * Math.cos(a), cz + r * Math.sin(a)],
           [cx + r * Math.cos(b), cz + r * Math.sin(b)], y0, y1, 'concreto', CONC);
    }
  }
  columna(17.45, 4.4, 0.24, sy0, sy1, 12);

  // vertical lettering "desarrollo"
  const F = {
    d: ['001', '001', '111', '101', '111'],
    e: ['111', '101', '111', '100', '111'],
    s: ['111', '100', '111', '001', '111'],
    a: ['111', '001', '111', '101', '111'],
    r: ['000', '111', '100', '100', '100'],
    o: ['000', '111', '101', '101', '111'],
    l: ['010', '010', '010', '010', '010']
  };
  const palabra = 'desarrollo';
  for (let k = 0; k < palabra.length; k++) {
    const m = F[palabra[k]], top = 15.2 - k * 0.76;
    for (let f = 0; f < 5; f++) for (let c = 0; c < 3; c++) {
      if (m[f][c] === '1') {
        const x = 19.55 + c * 0.14, y = top - (f + 1) * 0.105;
        caja(x, x + 0.14, y, y + 0.105, 4.03, 4.12, 'metal', 0x2a2422);
      }
    }
  }

  // ---- Ground floor: recessed D1 shop ----
  const A = [14.2, 4.95], B = [8.4, 9.9];
  muro(S(0), B, 0, Y0, 'ladrillo', BR);
  muro(B, A, 3.3, Y0, 'liso', ROJO);
  muro(B, A, 0, 0.3, 'liso', 0x77736c);
  for (let i = 0; i < 6; i++) {
    muro(mix(B, A, i / 6), mix(B, A, (i + 1) / 6), 0.3, 3.3, 'vidrio', i % 2 ? 0x3b4246 : 0x2c3236);
  }
  const A2 = [14.16, 4.9], B2 = [8.36, 9.85];
  for (let i = 0; i <= 6; i++) {
    const t = Math.min(0.99, i / 6);
    muro(mix(B2, A2, t), mix(B2, A2, t + 0.01), 0, 3.3, 'metal', i === 6 ? BLANCO : 0x5a5d60);
  }
  caja(14.2, 21.05, 3.35, Y0, 4.3, 5.0, 'liso', ROJO);
  caja(20.5, 21.05, 0, Y0, 4.05, 5.0, 'liso', ROJO);
  caja(14.0, 14.25, 0, Y0, 4.75, 5.05, 'liso', ROJO);

  for (const [x0, x1] of [[14.3, 17.0], [17.4, 20.45]]) {
    ventana('frente', x0, x1, 2.45, 3.33, 4.97, {vidrio: 0x9aa39f, marco: BLANCO, nx: 4, ny: 1});
    ventana('frente', x0, x1, 0.03, 2.45, 4.97, {vidrio: 0x4d565a, marco: BLANCO, nx: 4, ny: 1, grosor: 0.09});
    caja(x0, x1, 2.38, 2.52, 4.84, 5.0, 'metal', BLANCO);
  }
  // stickers on the doors
  caja(14.75, 15.2, 1.2, 1.65, 4.88, 4.98, 'liso', 0x8dc63f);
  caja(16.45, 16.85, 1.0, 1.9, 4.88, 4.98, 'liso', ROJO);
  caja(18.4, 18.8, 1.1, 1.7, 4.88, 4.98, 'liso', ROJO);
  caja(19.1, 19.5, 1.1, 1.7, 4.88, 4.98, 'liso', ROJO);
  caja(19.9, 20.3, 0.9, 1.9, 4.88, 4.98, 'liso', 0xd8d2c8);

  // round concrete columns
  columna(9.9, 4.3, 0.4, 0, Y0, 16);
  columna(17.2, 4.55, 0.36, 0, Y0, 16);

  // D1 sign
  caja(16.85, 18.15, 3.2, 4.5, 3.92, 4.35, 'liso', BLANCO);
  aviso('frente', 16.91, 18.09, 3.26, 4.44, 3.9, 'D1', {fondo: 0xd3151c, tinta: 0xffffff});

  // ---- Left wing: tall blue glazing, garage ----
  ventana('frente', 3.7, 5.2, 4.4, 15.8, 11.9, {vidrio: 0x2c4a78, marco: NEGRO, nx: 3, ny: 8});
  ventana('frente', 3.7, 5.2, 0.05, 2.9, 11.9, {vidrio: 0x23292e, marco: NEGRO, nx: 2, ny: 1});
  caja(0.4, 2.4, 0, 2.6, 13.52, 13.62, 'metal', 0x7b4a35);
  for (let i = 1; i < 7; i++) {
    caja(0.4, 2.4, i * 0.37, i * 0.37 + 0.04, 13.49, 13.54, 'metal', 0x53301f);
  }
  for (let i = 1; i < 4; i++) {
    const y = Y0 + PISO * i + ANTE;
    ventana('izq', 13.2, 15.4, y, y + 1.3, 2.6, {vidrio: OSC, marco: NEGRO, nx: 2, ny: 1});
    ventana('izq', 16.6, 19.2, y, y + 1.3, 2.6, {vidrio: OSC, marco: NEGRO, nx: 3, ny: 1});
  }

  // ---- Right side and back ----
  for (let i = 0; i < 4; i++) {
    const y = Y0 + PISO * i + ANTE;
    if (i > 0) {
      ventana('der', 8.5, 12.6, y, y + 1.4, 21.05, {vidrio: OSC, marco: NEGRO, nx: 4, ny: 1});
      ventana('der', 14.2, 19.0, y, y + 1.4, 21.05, {vidrio: OSC, marco: NEGRO, nx: 5, ny: 1});
    }
    ventana('fondo', 3.4, 8.8, y, y + 1.4, 20.3, {vidrio: OSC, marco: NEGRO, nx: 5, ny: 1});
    ventana('fondo', 9.8, 14.6, y, y + 1.4, 20.3, {vidrio: OSC, marco: NEGRO, nx: 5, ny: 1});
    ventana('fondo', 15.6, 20.2, y, y + 1.4, 20.3, {vidrio: OSC, marco: NEGRO, nx: 4, ny: 1});
  }
  ventana('fondo', 7.0, 15.0, 16.7, 17.7, 17.0, {vidrio: OSC, marco: NEGRO, nx: 7, ny: 1});
  caja(10.5, 11.6, 0, 2.3, 20.28, 20.36, 'metal', 0x4a4d50);
}
