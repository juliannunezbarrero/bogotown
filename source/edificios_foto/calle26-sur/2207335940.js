export const medidas = { ancho: 67.2, fondo: 21.2, alto: 37.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb99c87, OSC = 0x393336, LOSA = 0x5a5652, NUC = 0x4b4745, GRIS = 0x8f8b84;
  const AZUL = 0x23457f, AZUL2 = 0x2b5491, VERDE = 0x2f8048, HUECO = 0x1d1f24, MARCO = 0x2b2d33;
  const N = 12, H = 2.6, PB = 3.4, YT = 35.0, YP = 34.1;
  const fy = i => PB + i * H;

  // ---------- Main volumes ----------
  caja(4.8, 17.8, 0, YT, 2.05, 18.2, 'concreto', NUC);
  caja(8, 17.8, 0, YT, 18.2, 21.0, 'concreto', NUC);
  caja(17.8, 65.3, 0, YT, 2.65, 21.0, 'concreto', NUC);
  caja(1.4, 4.8, 0, YT, 1.25, 9.5, 'concreto', OSC);
  caja(65.3, 67.1, 0, YT, 2.65, 9.0, 'concreto', OSC);
  caja(10.9, 17.9, 0, YT, 0.4, 2.1, 'concreto', NUC);

  // Oblique rear corners
  const muro = (x0, z0, x1, z1, c) =>
    cuad([x0, 0, z0], [x1, 0, z1], [x1, 35.8, z1], [x0, 35.8, z0], 'concreto', c);
  muro(1.4, 9.5, 2.3, 14.2, OSC);
  muro(2.3, 14.2, 4.7, 18.2, OSC);
  muro(4.7, 18.2, 4.8, 18.2, OSC);
  cuad([1.4, YT, 9.5], [2.3, YT, 14.2], [4.7, YT, 18.2], [4.8, YT, 9.5], 'concreto', GRIS);
  muro(67.1, 9.0, 67.1, 10.2, OSC);
  muro(67.1, 10.2, 65.3, 21.0, OSC);
  cuad([65.3, YT, 9], [67.1, YT, 9], [67.1, YT, 10.2], [65.3, YT, 21], 'concreto', GRIS);

  // Roof finish
  techo(4.8, 17.8, 2.6, 18.2, YT + 0.02, 'concreto', GRIS);
  techo(8, 17.8, 18.2, 20.9, YT + 0.02, 'concreto', GRIS);
  techo(17.8, 65.3, 2.9, 20.9, YT + 0.02, 'concreto', GRIS);

  // ---------- Front: slab edges ----------
  const F1 = 0.9, F2 = 1.7, F3 = 0.05, F4 = 2.3;
  const tramos = [[1.4, 4.8, F1], [4.8, 10.9, F2], [10.95, 17.85, F3], [17.9, 37.0, F4], [37.35, 67.1, F4]];
  for (const [a, b, f] of tramos) {
    for (let i = 0; i < N; i++) {
      caja(a, b, fy(i) - 0.5, fy(i) + 0.3, f + 0.14, f + 0.4, 'concreto', i === 0 ? GRIS : LOSA);
    }
  }

  // ---------- Front: parapets ----------
  caja(1.3, 4.9, YP, 36.3, F1, 3.2, 'concreto', BEIGE);
  caja(4.9, 10.9, YP, 35.8, F2, F2 + 0.6, 'concreto', BEIGE);
  caja(10.9, 17.9, YP, 36.6, F3, 2.9, 'concreto', BEIGE);
  caja(17.9, 37.0, YP, 35.8, F4, F4 + 0.6, 'concreto', BEIGE);
  caja(37.35, 65.0, YP, 35.75, F4, F4 + 0.6, 'concreto', BEIGE);
  caja(65.0, 67.2, YP, 36.4, F4, F4 + 1.6, 'concreto', OSC);
  // metal copings
  caja(17.9, 37.0, 35.8, 35.86, F4, F4 + 0.6, 'metal', 0x77716b);
  caja(37.35, 65.0, 35.75, 35.81, F4, F4 + 0.6, 'metal', 0x77716b);

  // ---------- Front: full-height pilasters ----------
  const pil = (a, b, f, osc) =>
    caja(a, b, 0, osc ? 36.4 : YP, osc ? f - 0.08 : f, f + (osc ? 0.75 : 0.5), 'concreto', osc ? OSC : BEIGE);
  pil(3.1, 4.9, F1, false);
  pil(7.1, 9.5, F2 + 0.08, true);
  pil(12.95, 15.45, F3, false);
  pil(26.15, 28.55, F4, false);
  pil(37.35, 39.0, F4, false);
  pil(49.5, 52.2, F4, false);
  pil(62.4, 65.0, F4, false);
  const oscuros = [[19.8, 22.2], [32.4, 34.8], [42.9, 45.2], [56.1, 58.4]];
  for (const [a, b] of oscuros) pil(a, b, F4 + 0.08, true);
  // thin edge columns
  caja(1.3, 1.5, 0, YP, F1, F1 + 0.5, 'concreto', OSC);
  caja(10.9, 11.05, 0, YP, F3, F3 + 0.5, 'concreto', OSC);
  caja(17.75, 17.9, 0, YP, F3, F3 + 0.5, 'concreto', OSC);
  caja(36.85, 37.0, 0, YP, F4, F4 + 0.5, 'concreto', OSC);
  caja(67.0, 67.2, 0, YP, F4, F4 + 0.5, 'concreto', OSC);
  // expansion joint
  pano('frente', 37.0, 37.35, 0, YT, 2.63, 'liso', 0x171618);
  // wall lights on the dark pilasters
  for (const [a, b] of oscuros) {
    const m = (a + b) / 2;
    caja(m - 0.15, m + 0.15, 4.5, 4.75, F4 - 0.12, F4 + 0.05, 'liso', 0xf4f6f2);
  }

  // ---------- Front: windows ----------
  const col = (c, j) => c === 'G' ? VERDE : (j % 3 === 1 ? AZUL2 : AZUL);
  const TODO = 'BBBBBBBBBBBB';
  // colour strings run from the top storey down
  const simple = (a, b, f, s, der) => {
    const p = f + 0.35;
    for (let j = 0; j < N; j++) {
      const y = fy(N - 1 - j);
      ventana('frente', a, b, y + 0.3, y + 2.1, p, {vidrio: col(s[j], j), marco: MARCO});
      const m = der ? b - 0.5 : a + 0.5;
      pano('frente', m - 0.04, m + 0.04, y + 0.34, y + 2.06, p - 0.05, 'metal', MARCO);
    }
  };
  const doble = (a, b, f, s, t) => {
    const p = f + 0.35, m = (a + b) / 2;
    for (let j = 0; j < N; j++) {
      const y = fy(N - 1 - j);
      ventana('frente', a, m, y + 0.3, y + 2.1, p, {vidrio: col(s[j], j), marco: MARCO});
      ventana('frente', m, b, y + 0.3, y + 2.1, p, {vidrio: col(t[j], j + 1), marco: MARCO});
      pano('frente', m - 0.5, m - 0.43, y + 0.34, y + 2.06, p - 0.05, 'metal', MARCO);
      pano('frente', m + 0.43, m + 0.5, y + 0.34, y + 2.06, p - 0.05, 'metal', MARCO);
    }
  };
  // still-open bays: dark opening with a narrow filmed sash at one side
  const abierto = (a, b, f, s, der) => {
    const p = f + 0.35;
    for (let j = 0; j < N; j++) {
      const y = fy(N - 1 - j);
      ventana('frente', a, b, y + 0.3, y + 2.1, p, {vidrio: HUECO, marco: MARCO, grosor: 0.05});
      const x0 = der ? b - 0.45 : a + 0.06, x1 = der ? b - 0.06 : a + 0.45;
      pano('frente', x0, x1, y + 0.36, y + 2.04, p - 0.05, 'vidrio', col(s[j], j));
    }
  };
  abierto(1.5, 3.1, F1, 'BBBBBBGGBBGB', false);
  abierto(4.95, 7.1, F2, 'BBBGBBGGGGGG', false);
  abierto(9.5, 10.88, F2, 'BBGGBBBGBBGG', true);
  abierto(11.05, 12.95, F3, 'BBGGBBBGBGGG', false);
  abierto(15.45, 17.75, F3, 'BBBBBBGBBBGB', true);
  simple(17.95, 19.8, F4, 'GGBBBBGBGGGG', true);
  doble(22.2, 26.15, F4, 'GGBBBBGBGGGG', 'BGBBBBBGGBGB');
  doble(28.55, 32.4, F4, 'GGBBBBBGGGBB', 'GGBBBBGGGGGB');
  simple(34.8, 36.85, F4, 'GGBGBBGGGBGG', true);
  doble(39.0, 42.9, F4, TODO, TODO);
  doble(45.2, 49.5, F4, TODO, TODO);
  doble(52.2, 56.1, F4, TODO, TODO);
  doble(58.4, 62.4, F4, TODO, TODO);
  simple(65.0, 67.0, F4, TODO, false);

  // ---------- Front: ground floor ----------
  const bajos = [
    [1.5, 3.1, F1, 1], [4.95, 7.1, F2, 2], [9.5, 10.88, F2, 1], [11.05, 12.95, F3, 2], [15.45, 17.75, F3, 2],
    [17.95, 19.8, F4, 2], [22.2, 26.15, F4, 4], [34.8, 36.85, F4, 2],
    [39.0, 42.9, F4, 4], [45.2, 49.5, F4, 4], [52.2, 56.1, F4, 4], [58.4, 62.4, F4, 4], [65.0, 67.0, F4, 2]
  ];
  for (const [a, b, f, nx] of bajos) {
    caja(a, b, 0, 0.3, f + 0.2, f + 0.4, 'concreto', GRIS);
    ventana('frente', a, b, 0.3, 2.85, f + 0.35, {vidrio: 0x293a4c, marco: MARCO, nx: nx});
  }
  // entrance bay with a slim canopy
  ventana('frente', 28.6, 29.7, 0, 2.85, F4 + 0.35, {vidrio: 0x31404b, marco: MARCO});
  ventana('frente', 29.7, 31.3, 0, 2.85, F4 + 0.35, {vidrio: 0x3a4a55, marco: 0x77797b, nx: 2});
  ventana('frente', 31.3, 32.35, 0, 2.85, F4 + 0.35, {vidrio: 0x31404b, marco: MARCO});
  caja(28.55, 32.4, 2.9, 3.08, F4 - 0.05, F4 + 0.4, 'concreto', 0xb5b1a9);

  // ---------- Left side: beige strip with slit windows ----------
  caja(1.34, 1.5, 0, 35.8, 3.6, 5.3, 'concreto', BEIGE);
  for (let i = 0; i < N; i++) {
    ventana('izq', 3.75, 4.2, fy(i) + 0.4, fy(i) + 1.9, 1.34, {vidrio: 0x27303b, marco: MARCO, grosor: 0.05, saliente: 0.03});
  }
  caja(1.4, 1.7, YT, 35.8, 3.2, 9.5, 'concreto', OSC);

  // ---------- Right side: same treatment ----------
  caja(67.0, 67.16, 0, 35.8, 5.2, 6.9, 'concreto', BEIGE);
  for (let i = 0; i < N; i++) {
    ventana('der', 5.4, 5.85, fy(i) + 0.4, fy(i) + 1.9, 67.16, {vidrio: 0x27303b, marco: MARCO, grosor: 0.05, saliente: 0.03});
  }
  caja(66.8, 67.1, YT, 35.8, 3.9, 9.0, 'concreto', OSC);

  // ---------- Back: same alternating rhythm ----------
  caja(8, 65.3, YP, 35.8, 20.7, 21.15, 'concreto', BEIGE);
  caja(4.8, 8, YT, 35.8, 17.9, 18.2, 'concreto', OSC);
  caja(8, 8.3, YT, 35.8, 17.9, 20.7, 'concreto', OSC);
  const nb = 9, paso = (65.3 - 8) / nb;
  for (let k = 0; k <= nb; k++) {
    const c = 8 + k * paso;
    const a = Math.max(8, c - 1.15), b = Math.min(65.3, c + 1.15);
    const osc = k % 2 === 1;
    caja(a, b, 0, osc ? 36.4 : YP, 20.6, 21.2, 'concreto', osc ? OSC : BEIGE);
  }
  for (let k = 0; k < nb; k++) {
    const a = 8 + k * paso + 1.15, b = 8 + (k + 1) * paso - 1.15, m = (a + b) / 2;
    for (let i = 0; i < N; i++) {
      const y = fy(i);
      pano('fondo', a, b, y + 0.3, y + 2.1, 21.03, 'metal', MARCO);
      pano('fondo', a + 0.07, m - 0.04, y + 0.37, y + 2.03, 21.06, 'vidrio', AZUL);
      pano('fondo', m + 0.04, b - 0.07, y + 0.37, y + 2.03, 21.06, 'vidrio', AZUL2);
    }
    pano('fondo', a, b, 0.3, 2.8, 21.03, 'metal', MARCO);
    pano('fondo', a + 0.08, b - 0.08, 0.38, 2.72, 21.06, 'vidrio', 0x293a4c);
    caja(a, b, 2.9, 3.4, 20.95, 21.12, 'concreto', GRIS);
  }

  // ---------- Roof structures ----------
  caja(5.6, 10.2, YT, 37.5, 7.5, 12, 'concreto', 0x9b978e);
  caja(5.5, 10.3, 37.4, 37.6, 7.4, 12.1, 'concreto', 0x86827a);
  caja(30, 35.5, YT, 37.3, 10, 14.5, 'concreto', 0x9b978e);
  caja(51, 56, YT, 37.3, 10, 14.5, 'concreto', 0x9b978e);
  pano('frente', 31, 32, YT, 37.0, 9.97, 'metal', 0x5b5d5f);
  pano('frente', 52, 53, YT, 37.0, 9.97, 'metal', 0x5b5d5f);
  caja(34.3, 34.36, 36.3, 37.5, 2.6, 2.66, 'metal', 0x55575a);
}
