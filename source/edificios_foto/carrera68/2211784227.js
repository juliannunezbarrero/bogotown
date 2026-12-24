export const medidas = { ancho: 10.1, fondo: 14.2, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AMA = 0xd2ab2c, NAR = 0xcf6a2c, AZU = 0x2f5f9c, AZO = 0x24497a;
  const BLA = 0xc9cac4, VER = 0x3f7f45, GRI = 0x85837d, OSC = 0x4a4b4c;
  const VID = 0x56636b, MAR = 0xb9bbb7;
  const W = 10.1, D = 14.2, M = 5.6, ZM = D / 2;
  const HB = 3.9, RB = 5.3, HA = 6.3, RA = 7.4;

  // ---------- main volumes ----------
  caja(0, M, 0, HB, 0, D, 'liso', BLA);
  caja(M, W, 0, HA, 0, D, 'liso', AMA);

  // gable ends
  const hastial = (x, y, r, color) =>
    cuad([x, r, ZM], [x, y, D], [x, y, ZM], [x, y, 0], 'liso', color);
  hastial(0.02, HB, RB, BLA);
  hastial(M + 0.02, HA, RA, AMA);
  hastial(W - 0.02, HA, RA, AMA);

  // ---------- pitched corrugated roofs ----------
  const cubierta = (x0, x1, y, r, n, tonos) => {
    const paso = (x1 - x0) / n;
    const e = 0.03;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * paso, b = a + paso;
      for (let k = 0; k < 4; k++) {
        const t0 = k / 4, t1 = (k + 1) / 4;
        const c0 = tonos[(i * 3 + k * 5) % tonos.length];
        const c1 = tonos[(i * 5 + k * 3 + 2) % tonos.length];
        inclinado(a, b, y + e + (r - y) * t0, ZM * t0, y + e + (r - y) * t1, ZM * t1, 'concreto', c0);
        inclinado(a, b, r + e - (r - y) * t0, ZM + ZM * t0, r + e - (r - y) * t1, ZM + ZM * t1, 'concreto', c1);
      }
      // raised corrugation ribs
      const q = a + paso * 0.4, s = a + paso * 0.6;
      inclinado(q, s, y + e + 0.03, 0, r + e + 0.03, ZM, 'concreto', 0x6d6b67);
      inclinado(q, s, r + e + 0.03, ZM, y + e + 0.03, D, 'concreto', 0x6d6b67);
    }
    caja(x0, x1, r - 0.06, r + 0.09, ZM - 0.14, ZM + 0.14, 'concreto', 0x74726d);
  };
  cubierta(0, M, HB, RB, 14, [0x85827c, 0x77746f, 0x918d85, 0x6c6965, 0x85827c, 0xaaa79d, 0x7d7a74]);
  cubierta(M, W, HA, RA, 11, [0x8b8e90, 0x858889, 0x919496]);

  // ---------- low building: front ----------
  caja(0, M, HB - 0.1, HB + 0.06, -0.45, 0.1, 'concreto', 0x77746f);
  caja(0, M, 3.25, HB - 0.1, -0.3, 0, 'liso', VER);
  caja(0, M, 3.17, 3.25, -0.33, 0, 'liso', 0xd8d8cf);
  caja(0, M, 0, 0.45, -0.04, 0, 'liso', 0x6d7370);
  for (const x of [0, 1.8, 3.65, M - 0.2]) {
    caja(x, x + 0.2, 0, 3.17, -0.1, 0, 'liso', 0xdadbd5);
  }
  ventana('frente', 0.35, 1.65, 1.1, 2.75, -0.02, {vidrio: VID, marco: MAR, nx: 3, ny: 2});
  // roller shutter
  pano('frente', 2.1, 3.55, 0.05, 2.8, -0.06, 'metal', 0x9a9e9f);
  for (let i = 0; i < 11; i++) {
    caja(2.1, 3.55, 0.12 + i * 0.24, 0.16 + i * 0.24, -0.09, 0, 'metal', 0x7f8485);
  }
  caja(2.05, 3.6, 2.8, 3.05, -0.16, 0, 'metal', 0x858a8b);
  // glazed door and side window
  ventana('frente', 3.95, 4.75, 0.08, 2.6, -0.05, {vidrio: VID, marco: VER, nx: 1, ny: 2});
  ventana('frente', 4.82, 5.35, 1.1, 2.6, -0.02, {vidrio: VID, marco: MAR, nx: 1, ny: 2});

  // ---------- yellow warehouse: front ----------
  caja(M, W, 0, 0.6, -0.05, 0, 'liso', AZO);
  caja(M, W, 0.6, 2.75, -0.03, 0, 'liso', AZU);
  caja(M, W, 2.75, 3.25, -0.12, 0, 'liso', AZU);
  caja(M, W, 3.25, 4.5, -0.03, 0, 'liso', NAR);
  caja(M, W, 4.5, 4.62, -0.09, 0, 'liso', 0xb98f22);
  // pilasters following the painted colour bands
  const pil = [M, 7.68, W - 0.28];
  for (const x of pil) {
    caja(x, x + 0.28, 0, 3.25, -0.2, 0, 'liso', AZO);
    caja(x, x + 0.28, 3.25, 4.5, -0.2, 0, 'liso', 0xb95a24);
    caja(x, x + 0.28, 4.5, HA - 0.12, -0.2, 0, 'liso', 0xc79f25);
  }
  // eave and gutter
  caja(M, W, HA - 0.12, HA + 0.05, -0.45, 0.1, 'metal', 0x777b7d);
  caja(M, W, HA - 0.3, HA - 0.12, -0.22, 0, 'liso', 0xb98f22);

  const vanos = [[M + 0.28, 7.68], [7.96, W - 0.28]];
  for (const [a, b] of vanos) {
    // high industrial windows
    ventana('frente', a + 0.2, b - 0.2, 4.8, 5.75, -0.02, {vidrio: 0x87908f, marco: 0xb5b3a7, nx: 5, ny: 3, grosor: 0.06});
    caja(a + 0.12, b - 0.12, 4.68, 4.78, -0.14, 0, 'concreto', 0xa9a28d);
    // orange metal doors
    pano('frente', a + 0.15, b - 0.15, 0.05, 2.6, -0.07, 'metal', 0xb9582a);
    const n = 4, p = (b - a - 0.3) / n;
    for (let i = 0; i <= n; i++) {
      const x = a + 0.15 + i * p;
      caja(x - 0.03, x + 0.03, 0.05, 2.6, -0.11, 0, 'metal', 0x8c4422);
    }
    caja(a + 0.12, b - 0.12, 2.55, 2.65, -0.12, 0, 'metal', 0x8c4422);
    caja(a + 0.15, b - 0.15, 1.25, 1.32, -0.1, 0, 'metal', 0x8c4422);
  }

  // graffiti on the left bay
  const graf = (x, y, s, c) => {
    cuad([x, y, -0.045], [x + 0.2 * s, y + 0.6 * s, -0.045], [x + 0.36 * s, y + 0.55 * s, -0.045], [x + 0.18 * s, y - 0.05 * s, -0.045], 'liso', c);
    cuad([x + 0.18 * s, y, -0.045], [x + 0.4 * s, y + 0.12 * s, -0.045], [x + 0.48 * s, y + 0.42 * s, -0.045], [x + 0.36 * s, y + 0.4 * s, -0.045], 'liso', c);
  };
  graf(5.98, 3.45, 1.1, 0xd9d3dc);
  graf(6.45, 3.6, 1.0, 0x8b6b9d);
  graf(6.88, 3.4, 1.2, 0xe0dde2);

  // ---------- left side of the yellow volume, above the low roof ----------
  for (const z of [0, 3.4, 6.95, 10.5, D - 0.28]) {
    caja(M - 0.08, M, HB, HA, z, z + 0.28, 'liso', 0xc79f25);
  }
  ventana('izq', 1.0, 2.7, 5.0, 5.8, M, {vidrio: 0x87908f, marco: 0xb5b3a7, nx: 4, ny: 2});
  ventana('izq', 11.5, 13.2, 5.0, 5.8, M, {vidrio: 0x87908f, marco: 0xb5b3a7, nx: 4, ny: 2});

  // ---------- left side of the low building ----------
  pano('izq', 0, D, 0, 0.45, -0 + 0.0, 'liso', 0x6d7370);
  pano('izq', 0, D, 3.35, HB, 0, 'liso', VER);

  // ---------- right side: painted party wall ----------
  pano('der', 0, D, 0, 2.75, W, 'liso', AZU);
  pano('der', 0, D, 2.75, 4.5, W, 'liso', NAR);

  // ---------- back ----------
  pano('fondo', M, W, 0, 2.75, D, 'liso', AZU);
  pano('fondo', 0, M, 0, 0.45, D, 'liso', 0x6d7370);
  pano('fondo', 1.0, 2.0, 0.05, 2.3, D, 'metal', GRI);
  pano('fondo', 7.0, 8.8, 0.05, 2.6, D, 'metal', OSC);
}
