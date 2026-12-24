export const medidas = { ancho: 9.7, fondo: 16.8, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x5f9a4c, VERDE2 = 0x538a43, AZUL = 0x4c8794, BLANCO = 0xe9e9e2;
  const REJA = 0xf0f0ec, OSCURO = 0x2b2523, VIDRIO = 0x39424a, TEJA = 0x99938a, TEJA2 = 0x7d776f;
  const W = 9.7, D = 9.2, H = 6.4, RX = 6.85, RZ = 1.1;

  // ---------- main volumes ----------
  caja(0, RX, 0, H, 0, D, 'liso', VERDE);
  caja(RX, W, 0, H, RZ, D, 'liso', VERDE);
  caja(9.5, W, 0, H, 0, RZ, 'liso', VERDE);
  caja(RX, 9.5, 6.12, H, 0, RZ, 'liso', VERDE);
  // balcony slab and the beam below it
  caja(RX, 9.5, 2.95, 3.25, 0, RZ, 'liso', VERDE);
  caja(RX, 9.55, 3.25, 3.4, -0.35, RZ, 'liso', VERDE2);

  // low rear volumes following the lot outline
  caja(8.1, 9.6, 0, 3, D, 12.8, 'liso', 0xd6d3c8);
  caja(4.8, 9.6, 0, 3, 12.8, 14.6, 'liso', 0xd6d3c8);
  caja(6.4, 9.6, 0, 3, 14.6, 16.75, 'liso', 0xd6d3c8);
  techo(8.1, 9.6, D, 12.8, 3.02, 'concreto', 0x8f8b84);
  techo(4.8, 9.6, 12.8, 14.6, 3.02, 'concreto', 0x8f8b84);
  techo(6.4, 9.6, 14.6, 16.75, 3.02, 'concreto', 0x8f8b84);

  // ---------- corrugated gable roof, ridge parallel to the street ----------
  const ZR = 4.6, YR = 8.4, YE = 6.35, ZF = -0.5, ZB = 9.2, YB = 6.5;
  const n = 38, dx = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * dx, m = a + dx / 2, b = a + dx, r = 0.07;
    cuad([a, YE, ZF], [m, YE + r, ZF], [m, YR + r, ZR], [a, YR, ZR], 'concreto', TEJA);
    cuad([m, YE + r, ZF], [b, YE, ZF], [b, YR, ZR], [m, YR + r, ZR], 'concreto', TEJA2);
    cuad([a, YB, ZB], [m, YB + r, ZB], [m, YR + r, ZR], [a, YR, ZR], 'concreto', TEJA);
    cuad([m, YB + r, ZB], [b, YB, ZB], [b, YR, ZR], [m, YR + r, ZR], 'concreto', TEJA2);
  }
  caja(0, W, YR - 0.04, YR + 0.12, ZR - 0.13, ZR + 0.13, 'concreto', 0x8b857c);
  // sheet overlap lines
  for (const t of [0.34, 0.67]) {
    const z = ZF + (ZR - ZF) * t, y = YE + (YR - YE) * t + 0.08;
    inclinado(0, W, y, z, y + 0.024, z + 0.06, 'concreto', 0x6f6a63);
  }
  // gable walls
  for (const [x, c] of [[0.01, 0xd9d8d0], [9.69, BLANCO]]) {
    cuad([x, H, 0], [x, H, ZR], [x, YR, ZR], [x, 6.55, 0], 'liso', c);
    cuad([x, H, ZR], [x, H, D], [x, YB, D], [x, YR, ZR], 'liso', c);
  }
  pano('fondo', 0, W, H, YB, D, 'liso', VERDE);
  // blue eaves
  caja(0, W, 6.08, 6.48, -0.12, 0, 'liso', AZUL);
  cuad([0, 6.31, -0.48], [W, 6.31, -0.48], [W, 6.4, 0], [0, 6.4, 0], 'liso', AZUL);
  caja(0, W, 6.25, 6.36, -0.52, -0.46, 'liso', 0x3f6f7b);

  // antennas
  caja(8.38, 8.43, 8.4, 10.8, 4.58, 4.63, 'metal', 0x6d6d6d);
  caja(8.0, 8.8, 9.9, 9.93, 4.59, 4.62, 'metal', 0x6d6d6d);
  caja(8.15, 8.65, 9.55, 9.58, 4.59, 4.62, 'metal', 0x6d6d6d);
  caja(8.2, 8.6, 10.3, 10.33, 4.59, 4.62, 'metal', 0x6d6d6d);
  caja(5.38, 5.42, 8.4, 9.4, 4.58, 4.62, 'metal', 0x777777);
  caja(5.1, 5.7, 9.25, 9.28, 4.58, 4.62, 'metal', 0x777777);

  // ---------- main facade: barred windows ----------
  const ventanaReja = (a, b, y0, y1, nb) => {
    ventana('frente', a, b, y0, y1, 0, { vidrio: VIDRIO, marco: 0x4b3a35, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1 });
    for (let i = 1; i < nb; i++) {
      const x = a + (b - a) * i / nb;
      caja(x - 0.012, x + 0.012, y0, y1, -0.1, 0, 'metal', 0x3b3231);
    }
    for (const t of [0.05, 0.35, 0.68, 0.95]) {
      const y = y0 + (y1 - y0) * t;
      caja(a, b, y - 0.012, y + 0.012, -0.11, 0, 'metal', 0x3b3231);
    }
    caja(a - 0.08, b + 0.08, y0 - 0.09, y0, -0.13, 0, 'liso', VERDE2);
  };
  ventanaReja(0.96, 2.9, 4.4, 5.48, 13);
  ventanaReja(4.2, 6.2, 4.42, 5.56, 13);
  ventanaReja(1.35, 3.0, 1.15, 2.4, 11);

  // moulding between storeys, small lamps
  caja(0, RX, 4.17, 4.25, -0.06, 0, 'liso', VERDE2);
  for (const x of [1.0, 2.75, 4.0, 5.6]) {
    caja(x - 0.05, x + 0.05, 4.02, 4.17, -0.16, 0, 'liso', 0x9a4b35);
  }
  // downpipe
  caja(0.2, 0.3, 0, 6.3, -0.1, 0, 'metal', 0x4e4037);

  // ---------- sign and leaf logo ----------
  aviso('frente', 3.85, 5.15, 3.3, 3.7, -0.03, 'AMANAT', { fondo: VERDE, tinta: 0xffffff });
  aviso('frente', 3.85, 5.15, 3.12, 3.27, -0.03, '· CAFÉ DE ESPECIALIDAD ·', { fondo: VERDE, tinta: 0xffffff });
  const hoja = (cx, cy, rx, ry, g) => {
    const N = 10;
    for (const s of [1, -1]) for (let i = 0; i < N; i++) {
      const p = k => {
        const u = -1 + 2 * k / N;
        return [cx + rx * u, cy + s * ry * (1 - u * u) + 0.08 * u];
      };
      const A = p(i), B = p(i + 1);
      cuad([A[0], A[1] - g, -0.03], [B[0], B[1] - g, -0.03], [B[0], B[1] + g, -0.03], [A[0], A[1] + g, -0.03], 'liso', 0xffffff);
    }
  };
  hoja(4.5, 3.92, 0.33, 0.14, 0.014);
  hoja(4.53, 3.9, 0.19, 0.07, 0.011);

  // ---------- entrance ----------
  pano('frente', 4.0, 5.2, 0, 2.4, -0.012, 'liso', 0x1d1817);
  caja(3.93, 4.02, 0, 2.47, -0.06, 0, 'liso', 0x3a2a25);
  caja(5.18, 5.27, 0, 2.47, -0.06, 0, 'liso', 0x3a2a25);
  caja(3.93, 5.27, 2.39, 2.48, -0.06, 0, 'liso', 0x3a2a25);
  caja(4.62, 5.18, 0.02, 2.39, -0.05, 0, 'liso', 0x4a2d27);
  ventana('frente', 4.72, 5.08, 1.2, 2.2, -0.05, { vidrio: VIDRIO, marco: 0x3a2a25, grosor: 0.04, saliente: 0.02 });
  caja(3.93, 5.27, 0, 0.08, -0.3, 0, 'concreto', 0x9b968c);
  aviso('frente', 4.4, 4.9, 2.55, 2.72, -0.03, '73-', { fondo: 0xe8e8e0, tinta: 0x222222 });

  // ---------- balcony, recessed white wall ----------
  pano('frente', RX, 9.5, 3.4, 6.12, RZ - 0.01, 'liso', BLANCO);
  pano('der', 0, RZ, 3.4, 6.12, RX + 0.01, 'liso', BLANCO);
  pano('izq', 0, RZ, 3.4, 6.12, 9.49, 'liso', VERDE2);
  // shuttered balcony door
  caja(7.4, 8.8, 3.4, 5.85, RZ - 0.07, RZ, 'liso', 0x35211d);
  for (const a of [7.47, 8.13]) {
    for (let k = 0; k < 14; k++) {
      caja(a, a + 0.6, 3.6 + k * 0.155, 3.69 + k * 0.155, RZ - 0.1, RZ - 0.06, 'liso', 0x553832);
    }
  }
  baranda('frente', RX, 9.55, 3.4, -0.3, { alto: 0.95, color: 0x2a2a2a, cada: 0.12 });
  baranda('izq', -0.3, 0, 3.4, RX + 0.03, { alto: 0.95, color: 0x2a2a2a, cada: 0.12 });
  baranda('der', -0.3, 0, 3.4, 9.52, { alto: 0.95, color: 0x2a2a2a, cada: 0.12 });
  // planting along the handrail
  const flores = [0x3f5a2e, 0x8c4a4a, 0x4d6b35, 0xb08a86, 0x36502a];
  for (let i = 0; i < 18; i++) {
    const x = RX + 0.02 + i * 0.148, h = 0.1 + 0.05 * ((i * 7) % 4);
    caja(x, x + 0.14, 4.35 - h, 4.4 + 0.03 * (i % 3), -0.36, -0.24, 'liso', flores[(i * 3) % 5]);
  }

  // ---------- ground floor below the balcony ----------
  caja(7.2, 8.15, 0, 2.3, RZ - 0.06, RZ, 'liso', 0x43302a);
  ventana('frente', 8.4, 9.35, 1.0, 2.3, RZ, { vidrio: VIDRIO, marco: 0x4b3a35, nx: 3, ny: 2 });

  // ---------- front garden walls and white ironwork ----------
  const F0 = -1.05, F1 = -1.0;
  // left fence
  caja(0, 2.15, 0, 0.4, -1.1, -0.95, 'liso', VERDE);
  for (let i = 0; i < 14; i++) {
    const x = 0.03 + i * 0.158;
    caja(x, x + 0.05, 0.4, 2.4, F0, F1, 'metal', REJA);
  }
  for (const y of [0.6, 2.05]) caja(0, 2.15, y, y + 0.05, F0 - 0.01, F1 + 0.01, 'metal', REJA);
  // return on the left boundary
  caja(0, 0.12, 0, 0.4, -1.0, 0, 'liso', VERDE);
  for (let i = 1; i < 7; i++) caja(0.03, 0.08, 0.4, 2.4, -1 + i * 0.15, -0.95 + i * 0.15, 'metal', REJA);
  for (const y of [0.6, 2.05]) caja(0.03, 0.08, y, y + 0.05, -1, 0, 'metal', REJA);
  // green piers
  caja(2.15, 2.75, 0, 2.15, -1.12, -0.92, 'liso', VERDE);
  caja(2.6, 2.75, 0, 1.0, -0.92, 0, 'liso', VERDE);
  caja(6.4, 7.0, 0, 2.3, -1.12, -0.92, 'liso', VERDE);

  // arched white panels
  const arco = (a, b, base, h0, sube, nb) => {
    const alt = x => { const u = (x - a) / (b - a) * 2 - 1; return h0 + sube * (1 - u * u); };
    for (let i = 0; i <= nb; i++) {
      const x = a + (b - a - 0.05) * i / nb;
      caja(x, x + 0.05, base, alt(x + 0.025), F0, F1, 'metal', REJA);
      if (i < nb) {
        const x2 = a + (b - a) * (i + 1) / nb, x1 = a + (b - a) * i / nb;
        cuad([x1, alt(x1) - 0.06, F0 - 0.01], [x2, alt(x2) - 0.06, F0 - 0.01], [x2, alt(x2) + 0.03, F0 - 0.01], [x1, alt(x1) + 0.03, F0 - 0.01], 'metal', REJA);
        cuad([x1, alt(x1) + 0.03, F0 - 0.01], [x2, alt(x2) + 0.03, F0 - 0.01], [x2, alt(x2) + 0.03, F1], [x1, alt(x1) + 0.03, F1], 'metal', REJA);
      }
    }
    for (const y of [base + 0.08, h0 - 0.25]) caja(a, b, y, y + 0.06, F0 - 0.01, F1 + 0.01, 'metal', REJA);
  };
  caja(4.6, 6.4, 0, 0.35, -1.1, -0.95, 'liso', VERDE);
  arco(4.6, 6.4, 0.35, 2.5, 0.28, 12);
  arco(7.0, 9.68, 0.03, 2.4, 0.4, 18);
  caja(8.3, 8.38, 0.03, 2.75, F0 - 0.02, F1 + 0.02, 'metal', REJA);
  // short fence stretch above the central pier
  for (let i = 0; i < 4; i++) caja(6.45 + i * 0.15, 6.5 + i * 0.15, 2.3, 2.6, F0, F1, 'metal', REJA);
  caja(6.4, 7.0, 2.45, 2.5, F0, F1, 'metal', REJA);
  // side return next to the entrance
  caja(4.6, 4.7, 0, 0.35, -0.95, -0.3, 'liso', VERDE);
  for (let i = 1; i < 7; i++) caja(4.62, 4.67, 0, 2.5, -1 + i * 0.14, -0.95 + i * 0.14, 'metal', REJA);
  caja(4.62, 4.67, 2.2, 2.26, -1.0, 0, 'metal', REJA);
  caja(4.62, 4.67, 0.45, 0.51, -1.0, 0, 'metal', REJA);

  // ---------- rear ----------
  rejilla(0.6, 7.8, 3.9, 5.7, 3, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0, y1, D, { vidrio: VIDRIO, marco: 0xd8d8d2, nx: 2 });
  }, { margenX: 0.45, margenY: 0.2 });
  ventana('fondo', 1.0, 3.0, 1.0, 2.3, D, { vidrio: VIDRIO, marco: 0xd8d8d2, nx: 2 });
  caja(4.2, 5.2, 0, 2.2, D, D + 0.05, 'liso', 0x4a2d27);
  ventana('izq', 10.2, 11.8, 1.0, 2.2, 8.1, { vidrio: VIDRIO, marco: 0xd8d8d2, nx: 2 });
  ventana('fondo', 7.2, 8.8, 1.0, 2.2, 16.72, { vidrio: VIDRIO, marco: 0xd8d8d2, nx: 2 });
}
