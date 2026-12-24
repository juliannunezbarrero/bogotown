export const medidas = { ancho: 51.3, fondo: 23.5, alto: 37.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ST = 0xa8998a, ST2 = 0xb3a596, STD = 0x978878, JOINT = 0x7d7064;
  const DARK = 0x24272b, GL = 0x56646e, GLS = 0x8c9fb0, BLUE = 0x56646f;
  const L = 0.1, R = 51.2, B = 23.4, FX = 2.5;
  const G = 4.7, T0 = 8.7, P = 3.2, N = 9, H = 35.3, RF = 34.6;
  const X = k => 3.2 + 2.36 * k;
  const top = i => T0 + P * i;
  const bot = i => i === 0 ? 5.9 : top(i - 1) + 0.65;

  // ---------- main volumes ----------
  caja(FX, R, 0, T0, 2.4, B, 'concreto', ST);
  caja(FX, R, T0, RF, 0.9, B, 'concreto', ST);
  caja(L, FX, 0, RF, 1.8, 19, 'concreto', ST);
  caja(L + 0.5, FX, 0, RF, 19, B, 'concreto', STD);

  // solid stretches between the double-height recesses
  const A1 = X(7) + 0.3, C0 = X(10) - 0.3, C1 = X(17) + 0.3, E0 = X(20) - 0.3;
  const tramos = [[FX, A1], [C0, C1], [E0, R]];
  for (const [a, b] of tramos) {
    caja(a, b, G, T0, 0.9, 2.4, 'concreto', ST);
    caja(a, b, G, 5.9, 0, 0.9, 'concreto', ST2);
    cuad([a, G, 0], [b, G, 0], [b, G, 2.4], [a, G, 2.4], 'liso', 0x7b7066);
  }
  // ceilings of the double-height recesses
  cuad([A1, T0 - 0.01, 0.03], [C0, T0 - 0.01, 0.03], [C0, T0 - 0.01, 2.4], [A1, T0 - 0.01, 2.4], 'liso', 0x7b7066);
  cuad([C1, T0 - 0.01, 0.03], [E0, T0 - 0.01, 0.03], [E0, T0 - 0.01, 2.4], [C1, T0 - 0.01, 2.4], 'liso', 0x7b7066);

  // ---------- deep stone grid of the main facade ----------
  for (let k = 0; k <= 20; k++) {
    const a = k === 0 ? FX : X(k) - 0.3;
    const b = k === 20 ? R : X(k) + 0.3;
    const libre = k === 8 || k === 9 || k === 18 || k === 19;
    caja(a, b, libre ? T0 : 5.9, H - 0.02, 0, 0.9, 'concreto', ST2);
  }
  for (let i = 0; i < N; i++) {
    const y1 = i === N - 1 ? H : bot(i + 1);
    caja(FX + 0.03, R - 0.03, top(i), y1, 0.03, 0.9, 'concreto', ST2);
    cuad([FX + 0.03, top(i), 0.03], [R - 0.03, top(i), 0.03], [R - 0.03, top(i), 0.9], [FX + 0.03, top(i), 0.9], 'liso', 0x85796d);
    const s = i === 0 ? 0.5 : 0.25;
    if (i === 0) {
      inclinado(FX + 0.03, A1 - 0.03, bot(0), 0.03, bot(0) + s, 0.9, 'concreto', ST2);
      inclinado(C0 + 0.03, C1 - 0.03, bot(0), 0.03, bot(0) + s, 0.9, 'concreto', ST2);
    } else {
      inclinado(FX + 0.03, R - 0.03, bot(i), 0.03, bot(i) + s, 0.9, 'concreto', ST2);
    }
    for (let j = 0; j < 20; j++) {
      if (i === 0 && ((j >= 7 && j <= 9) || j >= 17)) continue;
      ventana('frente', X(j) + 0.3, X(j + 1) - 0.3, bot(i) + s, top(i), 0.9,
        { vidrio: (i * 3 + j) % 4 === 0 ? 0x65747e : GL, marco: DARK, grosor: 0.07, saliente: 0.05 });
    }
  }

  // ---------- side facades: square punched windows ----------
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < 5; j++) {
      const z = 3.3 + 4.1 * j, y0 = top(i) - 2.3, y1 = top(i) - 0.1;
      const o = { vidrio: GLS, marco: 0x393b3d, grosor: 0.07, saliente: 0.04 };
      ventana('izq', z, z + 2.3, y0, y1, j === 4 ? L + 0.5 : L, o);
      ventana('der', z, z + 2.3, y0, y1, R, o);
    }
  }
  // stone panel joints
  for (let i = 0; i < N; i++) {
    for (const y of [top(i) + 0.15, top(i) + 0.75]) {
      pano('izq', 1.8, 19, y, y + 0.025, L - 0.01, 'liso', JOINT);
      pano('frente', L, FX, y, y + 0.025, 1.79, 'liso', JOINT);
    }
  }
  for (const z of [2.6, 6.5, 10.6, 14.7, 18.5]) {
    pano('izq', z, z + 0.025, G, RF, L - 0.01, 'liso', JOINT);
  }
  pano('frente', 1.3, 1.325, 0, RF, 1.79, 'liso', JOINT);
  for (const y of [1.2, 2.4, 3.6, 4.8]) pano('frente', L, FX, y, y + 0.025, 1.79, 'liso', JOINT);

  // side ground floors
  ventana('izq', 4.6, 11, 0.2, 3.9, L, { vidrio: 0x39444a, marco: DARK, saliente: 0.05, nx: 4, ny: 2 });
  ventana('izq', 12, 18, 0.2, 3.9, L, { vidrio: 0x39444a, marco: DARK, saliente: 0.05, nx: 4, ny: 2 });
  ventana('der', 3.4, 11, 0.2, 4.1, R, { vidrio: 0x46545b, marco: DARK, saliente: 0.05, nx: 4, ny: 2 });

  // ---------- back ----------
  rejilla(2.5, 49.5, T0 - 2.4, T0 - 2.4 + P * N, 10, N, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 1.3, c + 1.3, y0 + 0.1, y0 + 2.3, B, { vidrio: GL, marco: DARK, saliente: 0.04 });
  }, { margenX: 0, margenY: 0 });
  pano('fondo', 8, 14, 0, 3.4, B + 0.02, 'metal', 0x4a4d50);
  ventana('fondo', 18, 30, 0.8, 3.6, B, { vidrio: GL, marco: DARK, saliente: 0.04, nx: 5 });

  // ---------- ground floor: Pibank ----------
  caja(FX, A1, 0, G, 1.8, 2.4, 'liso', 0x2b2d30);
  const YE = 0xc29a18;
  const pb = [2.6, 3.8, 7.0, 9.6, 12.2, 12.8, 15.2, 17.6, 19.9];
  for (let k = 0; k < pb.length - 1; k++) {
    if (k === 4) { caja(pb[4], pb[5], 0, G, 1.62, 1.8, 'metal', 0x3b3f43); continue; }
    const a = pb[k] + 0.04, b = pb[k + 1] - 0.04;
    const puerta = k === 2 || k === 7;
    ventana('frente', a, b, 0.08, 3.25, 1.8, { vidrio: k === 0 ? 0x8d7420 : (k === 7 ? 0x3a4246 : 0x625d42), marco: DARK, nx: puerta ? 2 : 1 });
    pano('frente', a, b, 3.32, 4.6, 1.77, 'liso', k === 7 ? 0x3a3c3c : YE);
  }
  aviso('frente', 4.2, 7.9, 3.5, 4.45, 1.74, 'pibank', { fondo: YE, tinta: 0x1a20c8 });
  aviso('frente', 13.0, 17.3, 3.5, 4.45, 1.74, 'pibank', { fondo: YE, tinta: 0x1a20c8 });
  aviso('frente', 4.3, 6.5, 2.1, 2.95, 1.72, 'Cuenta Pibank', { fondo: 0x4d4a35, tinta: 0xf0d43a });
  aviso('frente', 4.2, 6.6, 1.1, 2.0, 1.72, '10% E.A.', { fondo: 0xf2dc3c, tinta: 0x1c1c1c });
  aviso('frente', 10.3, 11.6, 0.9, 2.8, 1.72, 'Pibank', { fondo: 0xe3d27a, tinta: 0x2a3fc0 });
  aviso('frente', 15.8, 16.9, 0.9, 2.8, 1.72, 'Pibank', { fondo: 0xe8c02a, tinta: 0x222222 });

  // ---------- main entrance, double height ----------
  caja(A1, C0, 0, 0.18, 1.0, 2.4, 'concreto', 0x77736d);
  caja(A1, C0, 0.18, 0.36, 1.5, 2.4, 'concreto', 0x85817a);
  ventana('frente', A1 + 0.05, C0 - 0.05, 0.36, 3.6, 2.4, { vidrio: 0x353f46, marco: DARK, grosor: 0.1, nx: 5 });
  caja(A1, C0, 3.62, 4.6, 2.25, 2.4, 'metal', 0x353c42);
  aviso('frente', C0 - 2.4, C0 - 0.5, 3.75, 4.45, 2.22, '79 35', { fondo: 0x353c42, tinta: 0xe8e8e8 });
  ventana('frente', A1 + 0.05, C0 - 0.05, 4.65, T0 - 0.05, 2.4, { vidrio: 0x4a5961, marco: DARK, grosor: 0.1, nx: 3 });

  // ---------- ground floor: Universidad Europea ----------
  const W = C0 + 3.0;
  caja(C0, W, 0, G, 1.0, 2.4, 'concreto', ST);
  for (const y of [0.95, 1.9, 2.85, 3.8]) pano('frente', C0, W, y, y + 0.025, 0.99, 'liso', JOINT);
  for (const x of [C0 + 1, C0 + 2]) pano('frente', x, x + 0.025, 0, G, 0.99, 'liso', JOINT);
  caja(W, C1, 0, G, 1.8, 2.4, 'liso', 0x2b2f33);
  const S = (W + C1) / 2 - 0.6;
  caja(S, S + 0.7, 0, G, 1.55, 1.8, 'metal', BLUE);
  caja(C1 - 1.2, C1, 0, G, 1.55, 1.8, 'metal', BLUE);
  const ue = (a, b, n) => {
    const w = (b - a) / n;
    for (let k = 0; k < n; k++) {
      ventana('frente', a + k * w + 0.03, a + (k + 1) * w - 0.03, 0.08, 3.4, 1.8, { vidrio: 0x5d686b, marco: DARK });
      ventana('frente', a + k * w + 0.03, a + (k + 1) * w - 0.03, 3.45, 4.6, 1.8, { vidrio: 0x2c3438, marco: DARK });
    }
  };
  ue(W + 0.1, S, 2);
  ue(S + 0.7, C1 - 1.2, 3);
  for (const x of [S - 2.4, S + 3.1]) {
    aviso('frente', x, x + 0.65, 3.65, 4.35, 1.71, 'ue', { fondo: 0xd8262f, tinta: 0xffffff });
    aviso('frente', x + 0.65, x + 2.3, 3.65, 4.35, 1.71, 'Universidad Europea', { fondo: 0x1d2023, tinta: 0xffffff });
  }
  aviso('frente', W + 0.6, W + 1.9, 0.9, 2.6, 1.71, 'ue', { fondo: 0xc4cdd3, tinta: 0xd8262f });
  aviso('frente', S - 1.9, S - 0.6, 0.9, 2.6, 1.71, 'Universidad Europea', { fondo: 0xe2ddd3, tinta: 0xd8262f });
  aviso('frente', S + 3.0, S + 4.3, 0.5, 2.8, 1.71, 'Universidad Europea', { fondo: 0xb3222b, tinta: 0xffffff });
  aviso('frente', C1 - 2.6, C1 - 1.4, 0.9, 2.6, 1.71, 'ue', { fondo: 0x8b9cc9, tinta: 0xffffff });

  // ---------- right double-height glazed corner ----------
  caja(E0 - 0.6, R, 0, G, 0.7, 2.4, 'metal', BLUE);
  cuad([E0 - 0.6, G, 0.7], [E0, G, 0.7], [E0, G, 2.4], [E0 - 0.6, G, 2.4], 'metal', BLUE);
  ventana('frente', C1 + 0.05, E0 - 0.65, 0.08, 3.3, 2.4, { vidrio: 0x6d6a55, marco: DARK, nx: 3 });
  ventana('frente', C1 + 0.05, E0 - 0.65, 3.35, 4.6, 2.4, { vidrio: 0xb4c3c1, marco: 0x59666a, nx: 3 });
  ventana('frente', C1 + 0.05, E0 - 0.05, 4.7, T0 - 0.05, 2.4, { vidrio: 0x5d7779, marco: 0x3a4448, nx: 4, ny: 2 });

  // ---------- rooftop sign ----------
  aviso('frente', 3.0, 9.2, H - 0.92, H - 0.08, -0.03, 'HubSpot', { fondo: ST2, tinta: 0x3b3a3a });

  // ---------- roof: parapets, slab, plant room ----------
  caja(L, FX, RF, H, 1.8, 2.1, 'concreto', ST);
  caja(L, L + 0.3, RF, H, 2.1, 19, 'concreto', ST);
  caja(L, L + 0.8, RF, H, 18.7, 19, 'concreto', ST);
  caja(L + 0.5, L + 0.8, RF, H, 19, B, 'concreto', STD);
  caja(L + 0.8, R, RF, H, B - 0.3, B, 'concreto', ST);
  caja(R - 0.3, R, RF, H, 0.9, B - 0.3, 'concreto', ST);
  techo(FX, R - 0.3, 0.9, B - 0.3, RF + 0.02, 'concreto', 0x7f7d79);
  techo(L + 0.8, FX, 2.1, B - 0.3, RF + 0.02, 'concreto', 0x7f7d79);
  caja(12, 38, RF, 37.4, 9.5, 19, 'liso', 0x55585b);
  caja(20, 28, 37.4, 37.9, 11.5, 17, 'concreto', 0x807c76);
  for (let k = 0; k < 6; k++) {
    pano('frente', 13 + k * 4.1, 16 + k * 4.1, 35.2, 37, 9.47, 'metal', 0x3f4346);
  }
  caja(41, 43.5, RF, 36.1, 11, 13.5, 'metal', 0x9a9d9f);
  caja(45, 47.5, RF, 36.1, 11, 13.5, 'metal', 0x9a9d9f);
}
