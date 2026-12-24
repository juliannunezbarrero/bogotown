export const medidas = { ancho: 31.1, fondo: 37.1, alto: 5.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeeeea, MURO = 0xe6e4dc, NEGRO = 0x2b2c2f, REJA = 0x26282b;
  const VID = 0x2c3338, MARCO = 0x4a4640, CESPED = 0x5f7f3a, TERRAZA = 0x8d6a54;
  const REMATE = 0xb9b7ae, JUNTA = 0x8a7a5c, CUB = 0x77787a;
  const P = 1.5;      // raised garden / floor level
  const S = 4.1;      // soffit
  const F = 4.72;     // top of white fascia
  const T = 4.85;     // top of dark roof edge

  // ---------- raised base (retaining walls) ----------
  caja(0, 23.3, 0, P, -1.3, 16.3, 'concreto', JUNTA);
  caja(0, 7.8, 0, P, 16.3, 18.2, 'concreto', JUNTA);
  caja(7.8, 31, 0, P, 16.35, 26.45, 'concreto', 0xa39c8c);
  caja(0, 7.8, 0, P, 20.6, 37, 'concreto', JUNTA);
  caja(7.8, 18.45, 0, P, 26.45, 37, 'concreto', 0xa39c8c);

  // garden and terrace surfaces
  techo(0.3, 23.2, -1, 0.5, P + 0.02, 'liso', CESPED);
  techo(0.3, 23.2, 0.5, 3.2, P + 0.02, 'ladrillo', TERRAZA);
  techo(0.3, 1.8, 3.2, 18.1, P + 0.02, 'liso', CESPED);
  techo(0.3, 7.8, 20.7, 26.4, P + 0.02, 'liso', CESPED);
  techo(0.3, 1.8, 26.4, 36.9, P + 0.02, 'liso', CESPED);

  // ---------- ashlar stone ----------
  const ocre = [0xc2a469, 0xb7985f, 0xcbb07a, 0xad9160, 0xbfa678, 0xa98a58, 0xc79a52];
  const gris = [0xb3a88f, 0xa89c82, 0xbdb299, 0x9f947c, 0xb5a582, 0xaa9f8a];
  const bajo = [0x857658, 0x78694f, 0x8f7e5e, 0x70634c];
  function piedra(cara, a0, a1, p, pal){
    const n = Math.max(1, Math.round((a1 - a0) / 0.62));
    const w = (a1 - a0) / n, h = P / 5;
    for (let j = 0; j < 5; j++) {
      const off = (j % 2) * w * 0.5;
      const m = n + (j % 2);
      for (let i = 0; i < m; i++) {
        const b0 = Math.max(a0, a0 + i * w - off) + 0.012;
        const b1 = Math.min(a1, a0 + (i + 1) * w - off) - 0.012;
        const lista = j === 0 ? bajo : pal;
        const c = lista[(i * 5 + j * 3 + ((i * i) % 7)) % lista.length];
        pano(cara, b0, b1, j * h + 0.012, (j + 1) * h - 0.012, p, 'concreto', c);
      }
    }
  }
  piedra('frente', 0, 23.3, -1.315, ocre);
  piedra('izq', -1.3, 18.2, -0.012, gris);
  piedra('izq', 20.6, 37, -0.012, gris);

  // coping
  caja(0, 23.3, P, P + 0.08, -1.35, -0.98, 'concreto', REMATE);
  caja(0, 0.36, P, P + 0.08, -0.98, 18.2, 'concreto', REMATE);
  caja(0, 0.36, P, P + 0.08, 20.6, 37, 'concreto', REMATE);

  // ---------- fence: front street ----------
  const Y = P + 0.08;
  const nf = 8, pasoF = (23.3 - 0.36) / nf;
  for (let i = 0; i <= nf; i++) {
    const x = i * pasoF;
    caja(x, x + 0.36, Y, Y + 1.05, -1.34, -1.0, 'liso', BLANCO);
    if (i < nf) {
      baranda('frente', x + 0.36, x + pasoF, Y, -1.17, { alto: 0.98, color: REJA, cada: 0.15 });
      caja(x + 0.36, x + pasoF, Y + 0.1, Y + 0.13, -1.19, -1.16, 'metal', REJA);
    }
  }

  // ---------- fence: left street ----------
  function rejaIzq(z0, z1, n, bajos){
    const paso = (z1 - z0 - 0.34) / n;
    for (let i = 0; i <= n; i++) {
      const z = z0 + i * paso;
      const h = i < bajos ? 1.05 : 1.55;
      if (!(bajos > 0 && i === 0)) caja(0.01, 0.35, Y, Y + h, z, z + 0.34, 'liso', BLANCO);
      if (i < n) {
        baranda('izq', z + 0.34, z + paso, Y, 0.18, { alto: h - 0.05, color: REJA, cada: 0.16 });
        caja(0.17, 0.2, Y + 0.1, Y + 0.13, z + 0.34, z + paso, 'metal', REJA);
        caja(0.17, 0.2, Y + h * 0.6, Y + h * 0.6 + 0.03, z + 0.34, z + paso, 'metal', REJA);
      }
    }
  }
  rejaIzq(-1.34, 18.2, 7, 2);
  rejaIzq(20.6, 36.98, 6, 0);

  // ---------- gate and entrance steps ----------
  caja(0.01, 0.4, 0, Y + 1.55, 18.2, 18.55, 'liso', BLANCO);
  caja(0.01, 0.4, 0, Y + 1.55, 20.25, 20.6, 'liso', BLANCO);
  caja(0.02, 0.5, 0, 0.12, 18.55, 20.25, 'concreto', 0xd0cec6);
  caja(0.14, 0.2, 0.12, 0.65, 18.55, 20.25, 'metal', 0x3a3d42);
  caja(0.13, 0.21, 2.2, 2.27, 18.55, 20.25, 'metal', 0x3a3d42);
  caja(0.13, 0.21, 1.35, 1.4, 18.55, 20.25, 'metal', 0x3a3d42);
  for (const z of [18.55, 19.0, 19.72, 20.18])
    caja(0.12, 0.22, 0.12, 2.27, z, z + 0.07, 'metal', 0x3a3d42);
  caja(0.1, 0.24, 1.15, 1.45, 19.64, 19.74, 'metal', 0x55585c);
  baranda('izq', 18.62, 20.18, 0.65, 0.17, { alto: 1.55, color: 0x3a3d42, cada: 0.2 });
  for (let k = 0; k < 8; k++) {
    const x0 = 0.5 + k * 0.4;
    const y1 = (k + 1) * P / 8;
    caja(x0, x0 + 0.4, 0, y1, 18.2, 20.6, 'concreto', 0xb0aa9e);
    caja(x0 - 0.02, x0 + 0.4, y1 - 0.05, y1 + 0.01, 18.5, 20.3, 'concreto', 0xdedbd2);
  }
  caja(3.7, 7.8, 0, P + 0.01, 18.2, 20.6, 'concreto', 0xcac6bb);
  caja(0.4, 3.7, 0, P + 0.1, 20.3, 20.6, 'concreto', 0xb3a88f);
  caja(0.4, 3.7, 0, P + 0.1, 18.2, 18.5, 'concreto', 0xb3a88f);

  // ---------- house walls ----------
  caja(1.8, 22.6, P, S, 3.2, 16.4, 'ladrillo', MURO);
  caja(16.5, 22.6, P, S, 2.2, 3.2, 'ladrillo', MURO);
  caja(1.8, 7.8, P, S, 16.4, 17.2, 'ladrillo', MURO);
  caja(7.8, 30.4, P, S, 16.4, 25.9, 'ladrillo', MURO);
  caja(7.8, 17.9, P, S, 25.9, 36.5, 'ladrillo', MURO);
  caja(1.8, 7.8, P, S, 26.4, 36.5, 'ladrillo', MURO);

  // ---------- main facade: piers and barred glazing ----------
  for (const [a, b] of [[1.8, 2.4], [5.6, 6.0], [9.4, 9.8], [12.8, 13.2]])
    caja(a, b, P, S, 2.0, 3.2, 'ladrillo', BLANCO);
  const vanos = [[2.4, 5.6], [6.0, 9.4], [9.8, 12.8], [13.2, 16.5]];
  vanos.forEach(([a, b], i) => {
    ventana('frente', a + 0.03, b - 0.03, P + 0.1, S - 0.12, 3.2,
      { vidrio: VID, marco: MARCO, grosor: 0.08, nx: 4, ny: 1 });
    caja(a, b, P, P + 0.1, 2.95, 3.2, 'ladrillo', 0x7a4a38);
    baranda('frente', a + 0.02, b - 0.02, P + 0.1, 2.98,
      { alto: S - P - 0.16, color: 0x918a7b, cada: 0.16 });
    caja(a, b, P + 1.55, P + 1.59, 2.96, 3.0, 'metal', 0x918a7b);
    if (i === 3) {
      // glazed door within the last bay
      caja(13.35, 13.42, P + 0.1, P + 2.25, 3.08, 3.2, 'metal', 0x33302c);
      caja(14.3, 14.37, P + 0.1, P + 2.25, 3.08, 3.2, 'metal', 0x33302c);
      caja(13.35, 14.37, P + 2.18, P + 2.25, 3.08, 3.2, 'metal', 0x33302c);
    }
  });
  caja(22.2, 22.65, P, S, 2.0, 2.4, 'ladrillo', BLANCO);

  // ---------- left side of the front wing: blank white walls ----------
  caja(1.7, 1.8, P, P + 0.35, 3.2, 17.2, 'liso', 0xd2cfc5);
  caja(1.6, 1.8, P, S, 9.6, 10.0, 'ladrillo', BLANCO);
  caja(1.6, 1.8, P, S, 16.8, 17.2, 'ladrillo', BLANCO);

  // ---------- entrance courtyard ----------
  // glazing of the front wing looking into the courtyard
  ventana('fondo', 2.6, 7.2, P + 0.9, S - 0.3, 17.2, { vidrio: VID, marco: BLANCO, nx: 5 });
  // entrance wall
  ventana('izq', 17.7, 21.4, P + 0.75, S - 0.25, 7.8, { vidrio: VID, marco: BLANCO, nx: 5 });
  caja(7.68, 7.8, P, S - 0.1, 22.0, 23.3, 'liso', 0x4a3024);
  caja(7.64, 7.7, P + 1.1, P + 1.2, 22.12, 22.18, 'metal', 0xb09a60);
  ventana('izq', 23.4, 25.5, P + 0.1, S - 0.15, 7.8, { vidrio: VID, marco: 0xe2e0d8, nx: 2 });
  // decorative white lattice
  for (let i = 0; i <= 7; i++) {
    const z = 23.45 + i * 0.28;
    caja(7.6, 7.64, P, S, z, z + 0.035, 'metal', 0xe8e6df);
  }
  for (let j = 0; j <= 8; j++) {
    const y = P + 0.1 + j * 0.29;
    caja(7.6, 7.64, y, y + 0.035, 23.45, 25.45, 'metal', 0xe8e6df);
  }
  ventana('frente', 2.6, 7.0, P + 1.3, S - 0.3, 26.4, { vidrio: VID, marco: BLANCO, nx: 4 });

  // ---------- rear wing, left street side ----------
  rejilla(26.8, 31.6, 2.95, 3.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.8, { vidrio: VID, marco: 0x5a554c, nx: 3 });
  }, { margenX: 0.08, margenY: 0 });
  caja(1.45, 1.8, 2.4, 2.88, 26.5, 31.8, 'liso', BLANCO);
  pano('izq', 26.6, 31.7, P + 0.02, 2.4, 1.78, 'liso', 0xa8a499);
  // red timber garage doors
  for (const z0 of [32.15, 34.35]) {
    caja(1.7, 1.8, P, 3.85, z0, z0 + 2.05, 'liso', 0x6e2c1f);
    for (let k = 0; k < 9; k++) {
      const z = z0 + 0.04 + k * 0.222;
      caja(1.66, 1.7, P + 0.05, 3.8, z, z + 0.185, 'liso', k % 2 ? 0x8c3a28 : 0x964230);
    }
    caja(1.63, 1.66, 2.65, 2.72, z0 + 0.9, z0 + 1.15, 'metal', 0xb8b2a4);
  }
  caja(1.55, 1.8, P, S, 31.8, 32.1, 'liso', BLANCO);

  // ---------- right side, set-back wing and back ----------
  ventana('der', 5.0, 7.4, P + 0.9, S - 0.4, 22.6, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('der', 10.0, 12.4, P + 0.9, S - 0.4, 22.6, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('frente', 24.0, 26.6, P + 0.15, S - 0.25, 16.4, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('frente', 27.2, 29.8, P + 0.9, S - 0.25, 16.4, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('fondo', 19.6, 22.6, P + 0.9, S - 0.4, 25.9, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('fondo', 25.0, 28.0, P + 0.9, S - 0.4, 25.9, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('der', 28.5, 31.0, P + 0.9, S - 0.4, 17.9, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('fondo', 4.0, 6.0, P + 1.3, S - 0.4, 36.5, { vidrio: VID, marco: BLANCO, nx: 2 });
  ventana('fondo', 11.0, 13.0, P + 1.3, S - 0.4, 36.5, { vidrio: VID, marco: BLANCO, nx: 2 });

  // ---------- flat roof: deep white fascia and thin dark edge ----------
  // white slabs, slightly set in from the dark edge
  caja(0.45, 23.2, S, F, 0.06, 16.35, 'liso', BLANCO);
  caja(0.45, 7.8, S, F, 16.35, 17.74, 'liso', BLANCO);
  caja(7.8, 30.94, S, F, 16.35, 26.4, 'liso', BLANCO);
  caja(0.45, 7.8, S, F, 25.86, 36.94, 'liso', BLANCO);
  caja(7.8, 18.4, S, F, 26.4, 36.94, 'liso', BLANCO);
  // fascia beam carried across the open courtyard
  caja(0.45, 1.5, S, F, 17.74, 25.86, 'liso', BLANCO);

  const cubiertas = [
    [0.38, 23.27, 0, 16.32],
    [0.38, 7.8, 16.32, 17.8],
    [7.74, 31, 16.32, 26.46],
    [0.38, 7.74, 25.8, 37],
    [7.74, 18.46, 26.46, 37],
    [0.38, 1.56, 17.8, 25.8]
  ];
  for (const [x0, x1, z0, z1] of cubiertas) {
    caja(x0, x1, F, T, z0, z1, 'liso', NEGRO);
    techo(x0 + 0.12, x1 - 0.12, z0 + 0.12, z1 - 0.12, T + 0.01, 'concreto', CUB);
  }

  // low skylights on the roof
  for (const [x, z] of [[11, 9], [15, 21], [10, 31]]) {
    caja(x, x + 1.4, T, T + 0.14, z, z + 1.4, 'concreto', 0xa5a49e);
    techo(x + 0.1, x + 1.3, z + 0.1, z + 1.3, T + 0.16, 'vidrio', 0x9fb4bf);
  }
}
