export const medidas = { ancho: 19.8, fondo: 20.6, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8624a, LAD2 = 0x9c5842, OSC = 0x6e3d2e, CONC = 0x8f8a82;
  const MARCO = 0x35302d, NEG = 0x20242a, CORT = 0x8f9290, MEDIO = 0x5d646a, AZUL = 0x1f2937;
  const B = 4.1, P = 2.65, N = 6, ROOF = 20.6, TOP = 21.0;
  const wy0 = i => B + 1.2 + i * P;
  const wy1 = i => wy0(i) + 1.4;

  // ---------- main volumes ----------
  caja(0, 19.4, 0, B, 2.4, 19.6, 'ladrillo', LAD2);
  caja(0, 19.4, B, ROOF, 0.9, 19.6, 'ladrillo', LAD);
  // soffit of the overhanging upper floors
  cuad([0, B, 0.5], [19.6, B, 0.5], [19.6, B, 2.4], [0, B, 2.4], 'concreto', 0x76706a);
  cuad([19.4, B, 2.4], [19.6, B, 2.4], [19.6, B, 19.6], [19.4, B, 19.6], 'concreto', 0x76706a);

  // horizontal brick bands between window rows
  const bandas = fn => {
    for (let i = 0; i <= N; i++) {
      const y0 = i === 0 ? B : wy1(i - 1);
      const y1 = i === N ? TOP : wy0(i);
      fn(y0, y1, i);
    }
  };

  // ---------- left section ----------
  caja(0, 0.95, B, TOP, 0.5, 0.9, 'ladrillo', LAD);
  caja(3.45, 4.0, B, TOP, 0.5, 0.9, 'ladrillo', LAD);
  bandas((y0, y1) => caja(0.95, 3.45, y0, y1, 0.5, 0.9, 'ladrillo', LAD));
  const vIzq = [CORT, MEDIO, CORT, CORT, CORT, AZUL];
  for (let i = 0; i < N; i++) {
    ventana('frente', 0.95, 3.45, wy0(i), wy1(i), 0.9, {vidrio: vIzq[i], marco: MARCO, nx: i % 2 ? 3 : 2, ny: 1});
    pano('frente', 0.95, 3.45, wy0(i) - 0.07, wy0(i), 0.48, 'ladrillo', OSC);
  }

  // ---------- central section: ribbon windows ----------
  const X0 = 5.5, X1 = 15.8, M = (X1 - X0) / 4;
  bandas((y0, y1, i) => {
    caja(X0, X1, y0, y1, 0.4, 0.9, 'ladrillo', LAD);
    if (i < N) pano('frente', X0, X1, y1 - 0.08, y1, 0.38, 'ladrillo', OSC);
    if (i > 0) pano('frente', X0, X1, y0, y0 + 0.08, 0.38, 'ladrillo', OSC);
    cuad([X0, y0 + 0.005, 0.4], [X1, y0 + 0.005, 0.4], [X1, y0 + 0.005, 0.9], [X0, y0 + 0.005, 0.9], 'ladrillo', OSC);
  });
  const vCen = [
    [CORT, CORT, MEDIO, NEG],
    [CORT, CORT, CORT, CORT],
    [NEG, NEG, CORT, NEG],
    [MEDIO, CORT, CORT, MEDIO],
    [CORT, CORT, CORT, CORT],
    [AZUL, AZUL, AZUL, MEDIO]
  ];
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 4; k++) {
      ventana('frente', X0 + k * M + 0.04, X0 + (k + 1) * M - 0.04, wy0(i), wy1(i), 0.9,
        {vidrio: vCen[i][k], marco: MARCO, nx: 2, ny: 1});
      if (k > 0) caja(X0 + k * M - 0.07, X0 + k * M + 0.07, wy0(i), wy1(i), 0.76, 0.9, 'metal', 0x4a342b);
    }
  }
  // small notice in the lowest flat's window
  pano('frente', 14.5, 15.2, wy0(0) + 0.45, wy0(0) + 1.0, 0.8, 'liso', 0xd8d6d0);

  // ---------- right corner section, front ----------
  bandas((y0, y1, i) => {
    caja(17.3, 19.6, y0, y1, 0.65, 0.9, 'ladrillo', LAD);
    caja(19.4, 19.6, y0, y1, 0.9, 19.6, 'ladrillo', LAD);
    if (i < N) {
      pano('frente', 17.3, 19.6, y1 - 0.08, y1, 0.63, 'ladrillo', OSC);
      pano('der', 0.65, 19.6, y1 - 0.08, y1, 19.62, 'ladrillo', OSC);
    }
  });
  const vDer = [NEG, CORT, CORT, NEG, CORT, MEDIO];
  for (let i = 0; i < N; i++) {
    ventana('frente', 17.35, 19.38, wy0(i), wy1(i), 0.9, {vidrio: vDer[i], marco: MARCO, nx: 3, ny: 1});
  }

  // ---------- right side facade ----------
  const pilares = [[1.9, 2.5], [6.0, 8.0], [11.2, 13.6], [18.2, 19.6]];
  for (const q of pilares) caja(19.4, 19.6, B, TOP, q[0], q[1], 'ladrillo', LAD);
  for (let i = 0; i < N; i++) {
    ventana('der', 0.95, 1.9, wy0(i), wy1(i), 19.4, {vidrio: NEG, marco: MARCO});
    ventana('der', 2.5, 6.0, wy0(i), wy1(i), 19.4, {vidrio: vDer[(i + 1) % N], marco: MARCO, nx: 3, ny: 1});
    ventana('der', 8.0, 11.2, wy0(i), wy1(i), 19.4, {vidrio: vDer[(i + 3) % N], marco: MARCO, nx: 3, ny: 1});
    ventana('der', 13.6, 18.2, wy0(i), wy1(i), 19.4, {vidrio: vDer[(i + 2) % N], marco: MARCO, nx: 4, ny: 1});
  }
  // side chimney shafts
  for (const q of [[6.3, 7.6], [11.9, 13.2]]) {
    caja(19.4, 19.78, 0, 22.0, q[0], q[1], 'ladrillo', LAD2);
    caja(18.5, 19.4, ROOF, 22.0, q[0], q[1], 'ladrillo', LAD2);
    caja(18.45, 19.8, 22.0, 22.2, q[0] - 0.05, q[1] + 0.05, 'concreto', 0x7d675b);
    pano('der', q[0] + 0.3, q[1] - 0.3, 21.55, 21.85, 19.79, 'liso', 0x2a201c);
    pano('izq', q[0] + 0.3, q[1] - 0.3, 21.55, 21.85, 18.49, 'liso', 0x2a201c);
  }

  // ---------- front chimney shafts with toothed brick edges ----------
  for (const a of [4.0, 15.8]) {
    const b = a + 1.5;
    caja(a, b, B, 22.0, 0.3, 0.9, 'ladrillo', LAD);
    caja(a + 0.25, b - 0.25, B, 22.0, 0, 0.3, 'ladrillo', LAD);
    caja(a, b, ROOF, 22.0, 0.9, 1.6, 'ladrillo', LAD);
    cuad([a + 0.25, B, 0], [b - 0.25, B, 0], [b - 0.25, B, 0.5], [a + 0.25, B, 0.5], 'ladrillo', OSC);
    caja(a - 0.04, b + 0.04, 22.0, 22.22, -0.04, 1.65, 'concreto', 0x7d675b);
    pano('frente', a + 0.42, b - 0.42, 21.55, 21.85, -0.01, 'liso', 0x2a201c);
    pano('izq', 0.6, 1.3, 21.55, 21.85, a - 0.01, 'liso', 0x2a201c);
    pano('der', 0.6, 1.3, 21.55, 21.85, b + 0.01, 'liso', 0x2a201c);
    for (let y = B + 0.1; y < 21.4; y += 0.32) {
      pano('frente', a + 0.06, a + 0.25, y, y + 0.15, 0.285, 'ladrillo', OSC);
      pano('frente', b - 0.25, b - 0.06, y, y + 0.15, 0.285, 'ladrillo', OSC);
    }
  }

  // ---------- back facade ----------
  for (let i = 0; i < N; i++) {
    rejilla(0.6, 18.8, wy0(i), wy1(i), 5, 1, (a0, a1, y0, y1, k) => {
      ventana('fondo', a0, a1, y0, y1, 19.6, {vidrio: (i + k) % 3 ? CORT : NEG, marco: MARCO, nx: 3, ny: 1});
    }, {margenX: 0.55, margenY: 0});
    pano('fondo', 0, 19.4, wy0(i) - 0.1, wy0(i) - 0.02, 19.62, 'ladrillo', OSC);
  }
  rejilla(0.6, 18.8, 1.6, 3.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.6, {vidrio: MEDIO, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.8, margenY: 0});

  // ---------- roof ----------
  techo(0.2, 19.4, 0.9, 19.4, ROOF + 0.02, 'concreto', CONC);
  caja(0, 0.2, ROOF, TOP, 0.9, 19.6, 'ladrillo', LAD);
  caja(0.2, 19.4, ROOF, TOP, 19.4, 19.6, 'ladrillo', LAD);
  // copings
  caja(0, 4.0, TOP, TOP + 0.06, 0.46, 0.92, 'ladrillo', OSC);
  caja(5.5, 15.8, TOP, TOP + 0.06, 0.36, 0.92, 'ladrillo', OSC);
  caja(17.3, 19.63, TOP, TOP + 0.06, 0.61, 0.92, 'ladrillo', OSC);
  caja(19.37, 19.63, TOP, TOP + 0.06, 0.92, 19.6, 'ladrillo', OSC);
  caja(0, 0.22, TOP, TOP + 0.06, 0.92, 19.6, 'ladrillo', OSC);
  caja(0.22, 19.37, TOP, TOP + 0.06, 19.38, 19.6, 'ladrillo', OSC);
  // lift and stair tower
  caja(9.5, 13.7, ROOF, 23.5, 6.0, 10.6, 'ladrillo', LAD);
  caja(9.45, 13.75, 23.5, 23.6, 5.95, 10.65, 'ladrillo', OSC);
  ventana('der', 7.4, 8.6, 21.9, 22.8, 13.7, {vidrio: MEDIO, marco: MARCO, nx: 2});
  pano('fondo', 11, 12, ROOF, 22.7, 10.62, 'metal', 0x5a5550);
  // roof ladder
  for (const x of [11.9, 12.35]) caja(x, x + 0.05, ROOF, 24.4, 5.9, 5.98, 'metal', 0x3a3a3a);
  for (let y = 20.9; y < 24.4; y += 0.35) caja(11.9, 12.4, y, y + 0.04, 5.91, 5.97, 'metal', 0x3a3a3a);
  // aerials
  caja(10.0, 10.05, 23.6, 25.4, 6.5, 6.55, 'metal', 0x55585a);
  caja(9.2, 10.9, 25.1, 25.14, 6.5, 6.54, 'metal', 0x55585a);
  caja(9.4, 10.7, 24.4, 24.44, 6.5, 6.54, 'metal', 0x55585a);
  for (let k = 0; k < 5; k++) caja(9.3 + k * 0.36, 9.33 + k * 0.36, 25.1, 25.13, 6.25, 6.8, 'metal', 0x55585a);
  caja(13.3, 13.35, 23.6, 24.7, 8.5, 8.55, 'metal', 0x55585a);
  caja(12.8, 14.1, 24.5, 24.54, 8.5, 8.54, 'metal', 0x55585a);

  // ---------- ground floor ----------
  // diagonal slatted garage doors
  const porton = (a0, a1, y0, y1, p) => {
    pano('frente', a0, a1, y0, y1, p - 0.02, 'metal', 0x3a221b);
    const h = y1 - y0;
    for (let c = a0 - h + 0.1; c < a1 - 0.1; c += 0.28) {
      const t0 = Math.max(0, a0 - c), t1 = Math.min(h - 0.12, a1 - c);
      if (t1 - t0 < 0.05) continue;
      cuad([c + t0, y0 + t0, p - 0.05], [c + t1, y0 + t1, p - 0.05],
        [c + t1, y0 + t1 + 0.12, p - 0.05], [c + t0, y0 + t0 + 0.12, p - 0.05], 'metal', 0x8a4a35);
    }
    caja(a0 - 0.08, a0, y0, y1, p - 0.08, p, 'metal', 0x4a2a20);
    caja(a1, a1 + 0.08, y0, y1, p - 0.08, p, 'metal', 0x4a2a20);
    caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.08, p - 0.08, p, 'metal', 0x4a2a20);
  };
  // left brick wall, lower garage and building name
  caja(0, 5.5, 0, B, 1.2, 2.4, 'ladrillo', LAD2);
  porton(0.8, 2.9, 0, 2.2, 1.2);
  aviso('frente', 1.4, 3.6, 3.35, 3.7, 1.17, 'GUADALAIR', {fondo: 0x8f523e, tinta: 0x2a1a15});

  // access ramp and its door
  inclinado(5.5, 9.4, 0.02, -1.4, 1.1, 2.4, 'concreto', 0x8d8a85);
  porton(5.7, 9.3, 1.1, 3.85, 2.4);
  // brick planters on both sides of the ramp
  caja(4.0, 5.5, 0, 1.0, -1.3, 1.2, 'ladrillo', LAD);
  caja(4.0, 5.5, 1.0, 1.5, -0.3, 1.2, 'ladrillo', LAD);
  caja(4.2, 5.3, 1.0, 1.35, -1.1, -0.3, 'liso', 0x4c6632);
  caja(4.2, 5.3, 1.5, 1.95, -0.1, 1.0, 'liso', 0x55703a);
  caja(9.4, 10.4, 0, 1.6, -1.3, 2.4, 'ladrillo', LAD);
  caja(9.6, 10.2, 1.6, 2.1, -1.0, 2.1, 'liso', 0x4c6632);

  // raised terrace and entrance steps
  caja(10.4, 19.6, 0, 1.1, 0.7, 2.4, 'ladrillo', LAD2);
  caja(15.0, 19.6, 0, 1.1, -0.8, 0.7, 'ladrillo', LAD2);
  techo(10.4, 19.6, 0.7, 2.4, 1.115, 'concreto', 0x94705f);
  techo(15.0, 19.6, -0.8, 0.7, 1.115, 'concreto', 0x94705f);
  for (let s = 0; s < 7; s++) {
    const y = (s + 1) * 1.1 / 7, z = -1.4 + s * 0.3;
    caja(10.4, 15.0, 0, y, z, 0.7, 'ladrillo', s % 2 ? 0xa06a55 : 0x96604c);
    pano('frente', 10.4, 15.0, y - 0.04, y, z - 0.01, 'concreto', 0xb08a78);
  }
  // steel handrails on the steps
  for (const x of [14.5, 14.85]) {
    caja(x, x + 0.05, 0.1, 1.05, -1.35, -1.3, 'metal', 0xb5b8ba);
    caja(x, x + 0.05, 0.5, 1.6, -0.35, -0.3, 'metal', 0xb5b8ba);
    caja(x, x + 0.05, 1.0, 2.1, 0.65, 0.7, 'metal', 0xb5b8ba);
    for (const d of [0, 0.45]) {
      cuad([x + 0.02, 1.0 - d, -1.35], [x + 0.02, 2.05 - d, 0.7], [x + 0.02, 2.11 - d, 0.7], [x + 0.02, 1.06 - d, -1.35], 'metal', 0xb5b8ba);
    }
  }

  // lobby entrance
  ventana('frente', 10.6, 12.9, 1.12, 3.75, 2.4, {vidrio: NEG, marco: 0x2b2624, nx: 3, ny: 1, grosor: 0.09});
  caja(11.95, 12.0, 1.9, 2.6, 2.28, 2.4, 'metal', 0xb5b8ba);
  caja(12.95, 13.5, 1.1, B, 1.9, 2.4, 'ladrillo', LAD);
  // shopfront
  ventana('frente', 13.6, 16.2, 1.15, 3.6, 2.4, {vidrio: 0x39434a, marco: 0x2b2624, nx: 2, ny: 1});
  ventana('frente', 16.3, 18.85, 1.15, 3.6, 2.4, {vidrio: 0x39434a, marco: 0x2b2624, nx: 2, ny: 1});
  ventana('der', 2.6, 6.0, 1.15, 3.6, 19.4, {vidrio: 0x39434a, marco: 0x2b2624, nx: 3, ny: 1});
  ventana('der', 8.2, 11.0, 1.5, 3.2, 19.4, {vidrio: MEDIO, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 13.8, 18.0, 1.5, 3.2, 19.4, {vidrio: MEDIO, marco: MARCO, nx: 4, ny: 1});
  // corner pier
  caja(18.95, 19.6, 1.1, B, 0.7, 1.4, 'ladrillo', LAD);
  // navy awnings
  for (const q of [[13.55, 16.15], [16.3, 18.9]]) {
    cuad([q[0], 3.95, 2.38], [q[1], 3.95, 2.38], [q[1], 3.45, 1.0], [q[0], 3.45, 1.0], 'liso', 0x1c2536);
    cuad([q[0], 3.45, 1.0], [q[1], 3.45, 1.0], [q[1], 3.2, 1.0], [q[0], 3.2, 1.0], 'liso', 0x232e42);
    for (const x of q) cuad([x, 3.95, 2.38], [x, 3.45, 1.0], [x, 3.2, 1.0], [x, 3.45, 2.38], 'liso', 0x1c2536);
  }
}
