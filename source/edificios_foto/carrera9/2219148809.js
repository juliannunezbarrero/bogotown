export const medidas = { ancho: 14.0, fondo: 18.3, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c9ae, SUCIO = 0xb5a78f, MARCO = 0x3a2622;
  const PORTON = 0x4a2d22, OCRE = 0x7d6a3c, LISTON = 0xa8955c;
  const REJA = 0xb4b3a6, GRIS = 0x8f8a80, LADRILLO = 0x9a5a40;
  const FV = -0.7;   // projecting upper facade
  const FT = -0.5;   // top floor wall, slightly set back

  // ---------- main volumes ----------
  caja(0, 14, 0, 2.7, 0.2, 16.0, 'liso', CREMA);
  caja(6.1, 14, 0, 2.7, 0, 0.2, 'liso', CREMA);
  caja(0, 14, 2.7, 8.2, 0, 16.0, 'liso', CREMA);
  caja(8.1, 14, 0, 8.2, 16.0, 18.2, 'liso', CREMA);

  // projecting upper storeys
  caja(0.1, 14, 2.7, 6.8, FV, 0, 'liso', CREMA);
  caja(0.1, 14, 6.8, 8.05, FT, 0, 'liso', CREMA);
  caja(0.1, 14, 8.05, 8.45, FV, 0.2, 'liso', CREMA);
  caja(0.1, 14, 8.45, 8.52, FV - 0.05, 0.25, 'concreto', SUCIO);

  // roof and parapets
  techo(0.2, 13.8, 0.25, 15.8, 8.22, 'concreto', GRIS);
  techo(8.3, 13.8, 15.8, 18.0, 8.22, 'concreto', GRIS);
  caja(0, 0.2, 8.2, 8.5, 0.25, 16.0, 'concreto', SUCIO);
  caja(13.8, 14, 8.2, 8.5, 0.25, 18.2, 'concreto', SUCIO);
  caja(0.2, 8.1, 8.2, 8.5, 15.8, 16.0, 'concreto', SUCIO);
  caja(8.1, 8.3, 8.2, 8.5, 15.8, 18.2, 'concreto', SUCIO);
  caja(8.3, 13.8, 8.2, 8.5, 18.0, 18.2, 'concreto', SUCIO);

  // ---------- helpers ----------
  const parteluz = (x, y0, y1, p) =>
    caja(x - 0.045, x + 0.045, y0, y1, p - 0.06, p + 0.02, 'liso', MARCO);

  // ---------- top floor windows ----------
  const altas = [
    [1.3, 4.74, [1.62, 4.3], 0x7d8490],
    [5.9, 9.25, [6.25, 8.75], 0x9aa09c],
    [10.4, 13.35, [10.65, 12.9], 0x7c8088]
  ];
  for (const [a, b, ms, vidrio] of altas) {
    ventana('frente', a, b, 6.82, 8.0, FT, {vidrio, marco: MARCO, grosor: 0.08});
    for (const m of ms) parteluz(m, 6.86, 7.96, FT);
  }

  // ---------- middle floor windows, with security grilles ----------
  const medias = [
    [0.12, 5.35, [2.94, 3.84]],
    [5.6, 9.6, [7.2, 8.3]],
    [9.9, 13.4, [11.2, 12.4]]
  ];
  for (const [a, b, ms] of medias) {
    ventana('frente', a, b, 3.95, 5.55, FV, {vidrio: 0x626a6e, marco: MARCO, grosor: 0.09});
    const n = Math.round((b - a - 0.2) / 0.17);
    const paso = (b - a - 0.2) / n;
    for (let i = 1; i < n; i++) {
      const x = a + 0.1 + i * paso;
      pano('frente', x - 0.012, x + 0.012, 4.04, 5.46, FV - 0.035, 'liso', REJA);
      // staggered short cross bars
      const y = 4.3 + (i % 3) * 0.38;
      pano('frente', x, x + paso, y, y + 0.022, FV - 0.035, 'liso', REJA);
    }
    for (const m of ms) parteluz(m, 4.0, 5.5, FV);
  }
  // glazed return of the corner window
  pano('izq', -0.64, -0.06, 4.03, 5.47, 0.08, 'vidrio', 0x626a6e);
  caja(0.05, 0.1, 3.95, 4.03, FV, 0, 'liso', MARCO);
  caja(0.05, 0.1, 5.47, 5.55, FV, 0, 'liso', MARCO);
  caja(0.05, 0.1, 4.03, 5.47, FV, FV + 0.06, 'liso', MARCO);
  caja(0.05, 0.1, 4.03, 5.47, -0.06, 0, 'liso', MARCO);

  // ---------- garage gates ----------
  caja(0, 6.1, 0, 2.7, 0.12, 0.2, 'liso', PORTON);
  const hojas = [[0.05, 2.94], [2.94, 6.08]];
  for (const [a, b] of hojas) {
    caja(a, a + 0.09, 0, 2.7, 0.04, 0.12, 'liso', PORTON);
    caja(b - 0.09, b, 0, 2.7, 0.04, 0.12, 'liso', PORTON);
    pano('frente', a + 0.12, b - 0.12, 0.15, 2.0, 0.11, 'liso', OCRE);
    const n = Math.round((b - a - 0.24) / 0.21);
    const paso = (b - a - 0.24) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.12 + (i + 0.5) * paso;
      caja(x - 0.045, x + 0.045, 0.12, 2.12, 0.05, 0.12, 'metal', LISTON);
      pano('frente', x + paso / 2 - 0.02, x + paso / 2 + 0.02, 0.15, 2.0, 0.1, 'liso', 0x33221a);
      pano('frente', x - 0.012, x + 0.012, 2.16, 2.68, 0.11, 'liso', 0x33201a);
    }
    caja(a, b, 0.04, 0.14, 0.045, 0.12, 'liso', PORTON);
    caja(a, b, 1.08, 1.15, 0.045, 0.12, 'liso', PORTON);
  }

  // ---------- ground floor windows with diamond lattice ----------
  const bajas = [[6.4, 9.75], [10.2, 13.3]];
  const g0 = 0.75, g1 = 2.5;
  for (const [a, b] of bajas) {
    ventana('frente', a, b, g0, g1, 0, {vidrio: 0x4e565a, marco: MARCO, grosor: 0.09});
    parteluz(a + (b - a) * 0.3, g0 + 0.05, g1 - 0.05, 0);
    parteluz(a + (b - a) * 0.75, g0 + 0.05, g1 - 0.05, 0);
    const l = a + 0.08, r = b - 0.08, y0 = g0 + 0.08, h = g1 - g0 - 0.16, w = 1.0;
    for (let c = l - w + 0.15; c < r - 0.05; c += 0.27) {
      const t0 = Math.max(0, (l - c) / w), t1 = Math.min(1, (r - 0.03 - c) / w);
      if (t1 - t0 < 0.04) continue;
      const xa = c + t0 * w, xb = c + t1 * w;
      const ya = y0 + t0 * h, yb = y0 + t1 * h;
      cuad([xa, ya, -0.07], [xa + 0.025, ya, -0.07], [xb + 0.025, yb, -0.07], [xb, yb, -0.07], 'liso', REJA);
      const yc = y0 + h - t0 * h, yd = y0 + h - t1 * h;
      cuad([xa, yc, -0.075], [xa + 0.025, yc, -0.075], [xb + 0.025, yd, -0.075], [xb, yd, -0.075], 'liso', REJA);
    }
  }
  // plinth, notice, intercom and house number plates
  caja(6.1, 14, 0, 0.18, -0.03, 0, 'concreto', SUCIO);
  pano('frente', 6.55, 6.98, 1.65, 1.98, -0.085, 'liso', 0xd5dce2);
  caja(6.17, 6.29, 1.3, 1.62, -0.04, 0, 'metal', 0x77777a);
  pano('frente', 3.3, 3.55, 2.83, 2.95, FV - 0.012, 'liso', 0x4d5550);
  pano('frente', 5.0, 5.27, 2.83, 2.95, FV - 0.012, 'liso', 0x3f6a56);

  // ---------- rooftop room with sloping left shoulder ----------
  const PH = 0xc9c0a5, z0 = 3, z1 = 8;
  caja(1.7, 4.5, 8.2, 11.2, z0, z1, 'liso', PH);
  caja(1.65, 4.55, 11.2, 11.3, z0 - 0.06, z1 + 0.06, 'concreto', SUCIO);
  for (const z of [z0, z1])
    cuad([0.8, 8.2, z], [1.7, 8.2, z], [1.7, 11.2, z], [0.8, 10.1, z], 'liso', PH);
  pano('izq', z0, z1, 8.2, 10.1, 0.8, 'liso', PH);
  cuad([0.8, 10.1, z0], [1.7, 11.2, z0], [1.7, 11.2, z1], [0.8, 10.1, z1], 'concreto', SUCIO);
  ventana('frente', 3.1, 4.42, 9.1, 10.2, z0, {vidrio: 0x9db4b5, marco: 0xd0d0c6, nx: 2});
  ventana('der', 3.2, 5.2, 9.1, 10.2, 4.5, {vidrio: 0x9db4b5, marco: 0xd0d0c6, nx: 2});
  ventana('fondo', 2.2, 4.0, 9.1, 10.2, z1, {vidrio: 0x8b9a9c, marco: 0xd0d0c6, nx: 2});

  // low brick volume behind the parapet
  caja(5.6, 10.6, 8.2, 10.1, 6, 10, 'ladrillo', LADRILLO);
  caja(5.55, 10.65, 10.1, 10.2, 5.94, 10.06, 'concreto', SUCIO);

  // ---------- rear facade ----------
  const pisos = [[0.95, 2.3], [3.95, 5.4], [6.7, 7.85]];
  for (const [ya, yb] of pisos) {
    ventana('fondo', 0.8, 3.4, ya, yb, 16.0, {vidrio: 0x687276, marco: MARCO, nx: 3});
    ventana('fondo', 4.6, 7.2, ya, yb, 16.0, {vidrio: 0x687276, marco: MARCO, nx: 3});
    ventana('fondo', 9.3, 12.8, ya, yb, 18.2, {vidrio: 0x687276, marco: MARCO, nx: 4});
  }
}
