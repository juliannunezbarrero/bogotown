export const medidas = { ancho: 24, fondo: 24, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xc9cbcc, BL2 = 0xb4b7b9, PIL = 0xa3abb1, JUN = 0x8b8e90, GRIS = 0x85878a;
  const LAD = 0x8a5140, PIEDRA = 0x4b4643, NEGRO = 0x17181a, MARCO = 0xb9bcbd, MARRON = 0x5a4636;
  const VID = [0x2c3236, 0x3a3e3f, 0x25292c, 0x55524a, 0x31383c, 0x454440];
  const XL = 3.4, XR = 20.6, ATR = 23.85;

  // ---------- main volumes ----------
  caja(0, 24, 0, 3, 1.2, ATR, 'ladrillo', LAD);
  caja(0, 24, 0, 3, 0.9, 1.2, 'liso', PIEDRA);
  caja(0, 24, 3, 16.4, 0.2, ATR, 'ladrillo', LAD);
  caja(XL, XR, 16.4, 21.4, 0.2, 22, 'ladrillo', LAD);
  techo(0, XL, 0.25, ATR, 16.42, 'concreto', 0x77756f);
  techo(XR, 24, 0.25, ATR, 16.42, 'concreto', 0x77756f);
  techo(XL, XR, 22, ATR, 16.42, 'concreto', 0x77756f);
  techo(XL, XR, 0.25, 22, 21.42, 'concreto', 0x7b7974);

  // ---------- slanted fascia over the ground floor ----------
  caja(0, 24, 3, 3.9, 0, 0.25, 'liso', GRIS);
  inclinado(0, 24, 3.0, 0, 3.9, -0.7, 'liso', GRIS);
  cuad([0, 3, 0], [24, 3, 0], [24, 3, 0.9], [0, 3, 0.9], 'liso', 0x56575a);
  for (const x of [0, 24]) cuad([x, 3, 0], [x, 3.9, 0], [x, 3.9, -0.7], [x, 3.45, -0.35], 'liso', GRIS);
  for (let i = 1; i < 16; i++) {
    const x = i * 1.5;
    cuad([x - 0.012, 3.0, -0.012], [x + 0.012, 3.0, -0.012], [x + 0.012, 3.89, -0.705], [x - 0.012, 3.89, -0.705], 'liso', 0x606265);
  }
  caja(0, 24, 3.9, 4.02, -0.72, 0.1, 'metal', BL2);

  // ---------- second floor ----------
  caja(0, 24, 3.9, 6.4, 0, 0.25, 'liso', 0xb5b6b4);
  const amarilla = (a, b) => {
    ventana('frente', a, b, 4.1, 6.2, 0, {vidrio: 0xa2a767, marco: 0x2b2d2e, grosor: 0.06});
    const w = b - a - 0.14, x = a + 0.07;
    for (let k = 0; k < 5; k++) {
      const y = 5.0 + k * 0.23;
      cuad([x, y, -0.056], [x + w, y - 0.6, -0.056], [x + w, y - 0.53, -0.056], [x, y + 0.09, -0.056],
        'liso', k % 2 ? 0xd9dcae : 0x4e5b35);
    }
  };
  for (const v of [[0.9, 1.95], [5.15, 6.1], [7.1, 8.05], [9.05, 10.05], [10.95, 11.8],
                   [12.8, 13.8], [14.5, 15.55], [16.4, 17.4], [21.0, 21.9]]) amarilla(v[0], v[1]);
  for (const v of [[3.0, 5.15], [18.4, 20.5]]) {
    ventana('frente', v[0], v[1], 4.1, 6.2, 0, {vidrio: 0x20252a, marco: 0x2b2d2e, nx: 2, ny: 1});
    baranda('frente', v[0], v[1], 4.02, -0.12, {alto: 0.85, color: 0xc5c8ca, cada: 0.7});
  }
  ventana('frente', 22.6, 23.5, 4.1, 6.2, 0, {vidrio: 0x8b8f8c, marco: 0x2b2d2e});
  for (const x of [0.45, 2.45, 6.6, 8.55, 10.5, 14.15, 15.97, 17.9, 20.75, 22.25])
    pano('frente', x - 0.012, x + 0.012, 4.02, 6.3, -0.01, 'liso', JUN);
  // long horizontal rails with their brackets
  caja(0, 24, 4.38, 4.56, -0.62, -0.48, 'metal', 0xb3b6b8);
  caja(0, 24, 5.78, 5.98, -0.62, -0.48, 'metal', 0xb3b6b8);
  for (const x of [0.05, 2.45, 6.6, 8.55, 10.5, 14.15, 15.97, 17.9, 20.75, 23.89]) {
    caja(x, x + 0.06, 4.42, 4.52, -0.5, 0.05, 'metal', GRIS);
    caja(x, x + 0.06, 5.83, 5.93, -0.5, 0.05, 'metal', GRIS);
  }
  caja(0, 24, 6.3, 6.46, -0.55, 0.1, 'metal', BL2);
  cuad([0, 6.3, -0.55], [24, 6.3, -0.55], [24, 6.3, 0], [0, 6.3, 0], 'liso', 0x6d6f71);
  inclinado(0, 24, 6.46, -0.55, 6.62, 0, 'metal', 0xbfc2c3);

  // ---------- white panel bands ----------
  const banda = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, 0, 0.25, 'liso', BL);
    caja(x0, x1, y1 - 0.07, y1, -0.05, 0.02, 'metal', BL2);
    pano('frente', x0, x1, y0, y0 + 0.05, -0.012, 'liso', 0x9b9ea0);
  };
  banda(0, 24, 6.4, 8.2);
  banda(0, 24, 9.4, 11.1);
  banda(0, 24, 12.3, 13.95);
  banda(0, 24, 15.15, 16.8);
  banda(XL, XR, 18.05, 19.75);
  banda(XL, XR, 20.95, 21.75);
  const PI = 11.5 / 8, PD = 11.3 / 8;
  for (const b of [[6.62, 8.13], [9.45, 11.03], [12.35, 13.88], [15.2, 16.73], [18.1, 19.68], [21.0, 21.68]]) {
    for (let i = 1; i < 8; i++) {
      const xi = 0.35 + i * PI, xd = 12.35 + i * PD;
      if (i % 2 === 1 && (b[0] < 17 || xi > XL)) pano('frente', xi - 0.012, xi + 0.012, b[0], b[1], -0.01, 'liso', JUN);
      if (i % 2 === 1 && (b[0] < 17 || xd < XR)) pano('frente', xd - 0.012, xd + 0.012, b[0], b[1], -0.01, 'liso', JUN);
    }
  }

  // ---------- recessed ribbon windows ----------
  const filas = [[8.2, 9.4], [11.1, 12.3], [13.95, 15.15], [16.8, 18.05], [19.75, 20.95]];
  filas.forEach((f, r) => {
    const alta = r > 2, y0 = f[0], y1 = f[1];
    const poner = (a, b, i) => ventana('frente', a, b, y0, y1, 0.2,
      {vidrio: VID[(i * 7 + r * 5 + (i >> 2)) % 6], marco: MARCO, grosor: 0.04, saliente: 0.05});
    for (let i = alta ? 3 : 0; i < 8; i++) {
      const a = 0.35 + i * PI;
      poner(a, a + PI, i);
      if (i % 2 === 1) caja(a + PI - 0.2, a + PI - 0.03, y0, y1, 0.1, 0.22, 'liso', MARRON);
    }
    for (let i = 0; i < (alta ? 5 : 8); i++) {
      const a = 12.35 + i * PD;
      poner(a, a + PD, i + 8);
      if (i % 2 === 1) caja(a + PD - 0.2, a + PD - 0.03, y0, y1, 0.1, 0.22, 'liso', MARRON);
    }
    if (alta) {
      poner(3.65, 0.35 + 3 * PI, 2);
      poner(12.35 + 5 * PD, 20.35, 14);
      caja(XL, 3.65, y0, y1, 0, 0.25, 'liso', BL);
      caja(20.35, XR, y0, y1, 0, 0.25, 'liso', BL);
    } else {
      caja(0, 0.35, y0, y1, 0, 0.25, 'liso', BL);
      caja(23.65, 24, y0, y1, 0, 0.25, 'liso', BL);
    }
  });

  // central pilaster
  caja(11.88, 12.32, 6.4, 21.75, -0.12, 0.22, 'liso', PIL);
  caja(11.88, 12.36, 3.9, 6.5, -0.74, 0.1, 'liso', PIL);

  // ---------- LAGOCENTRO raised letters ----------
  const trazo = (x1, y1, x2, y2, t) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * t / 2, ny = dx / L * t / 2, zf = -0.24, zb = 0;
    const p = [[x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]];
    cuad([p[0][0], p[0][1], zf], [p[1][0], p[1][1], zf], [p[2][0], p[2][1], zf], [p[3][0], p[3][1], zf], 'liso', NEGRO);
    for (let k = 0; k < 4; k++) {
      const a = p[k], b = p[(k + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0x0f1011);
    }
  };
  const O = [[0.3, 0, 0.7, 0], [0.7, 0, 1, 0.3], [1, 0.3, 1, 0.7], [1, 0.7, 0.7, 1], [0.7, 1, 0.3, 1], [0.3, 1, 0, 0.7], [0, 0.7, 0, 0.3], [0, 0.3, 0.3, 0]];
  const C = [[1, 0.25, 0.7, 0], [0.7, 0, 0.3, 0], [0.3, 0, 0, 0.3], [0, 0.3, 0, 0.7], [0, 0.7, 0.3, 1], [0.3, 1, 0.7, 1], [0.7, 1, 1, 0.75]];
  const glifos = {
    L: [[0.1, -0.12, 0.1, 1.12], [0.1, 0, 1, 0]],
    A: [[0, -0.12, 0.5, 1.1], [1, -0.12, 0.5, 1.1], [0.2, 0.25, 0.8, 0.25]],
    G: C.concat([[1, -0.05, 1, 0.48], [0.55, 0.42, 1.1, 0.42]]),
    O: O, C: C,
    E: [[0.1, -0.12, 0.1, 1.12], [0.1, 0, 1, 0], [0.1, 0.5, 0.9, 0.5], [0.1, 1, 1, 1]],
    N: [[0.05, -0.12, 0.05, 1.12], [0.95, -0.12, 0.95, 1.12], [0.05, 1, 0.95, 0]],
    T: [[0.5, -0.12, 0.5, 1], [-0.1, 1, 1.1, 1]],
    R: [[0.1, -0.12, 0.1, 1.12], [0.1, 1, 0.75, 1], [0.75, 1, 0.97, 0.75], [0.97, 0.75, 0.75, 0.47], [0.1, 0.47, 0.75, 0.47], [0.55, 0.47, 1, -0.1]]
  };
  'LAGOCENTRO'.split('').forEach((c, i) => {
    const x = 7.42 + i * 0.885, y = 6.98, w = 0.5, h = 0.74;
    for (const s of glifos[c]) trazo(x + s[0] * w, y + s[1] * h, x + s[2] * w, y + s[3] * h, 0.19);
  });

  // ---------- ground floor ----------
  const G = 0.9, MN = 0x2a2b2d;
  caja(0, 24, 2.72, 3, 0.8, 0.95, 'liso', 0x5d5a57);
  for (const x of [0, 3.15, 6.5, 11.25, 16.4, 19.0, 23.6])
    caja(x, x + 0.4, 0, 3, 0.7, 0.95, 'liso', 0x57514d);
  // technology shop
  ventana('frente', 0.55, 3.1, 0.55, 2.7, G, {vidrio: 0x22262a, marco: 0x9b9ea0, nx: 3});
  aviso('frente', 0.62, 2.35, 1.1, 2.6, 0.8, 'TECNOLOGY SOLUTION', {fondo: 0x15171a, tinta: 0xf0f0f0});
  aviso('frente', 0.62, 3.05, 0.65, 1.02, 0.8, 'REPARACION Y MANTENIMIENTO', {fondo: 0xe6e8ea, tinta: 0x1c2a44});
  // building entrance 79-69
  ventana('frente', 3.6, 5.05, 0, 2.7, G, {vidrio: 0x1b2221, marco: 0x8d9092, nx: 2});
  aviso('frente', 3.9, 4.9, 2.74, 2.98, 0.78, '79-69', {fondo: 0x85878a, tinta: 0x1c1c1c});
  ventana('frente', 5.15, 6.45, 0.5, 2.7, G, {vidrio: 0x2b2724, marco: MN, nx: 2});
  // screen window, door and display
  ventana('frente', 7.0, 8.65, 0.45, 2.65, G, {vidrio: 0x3f6a80, marco: 0xa5a8aa});
  cuad([7.1, 0.95, 0.83], [8.55, 1.5, 0.83], [8.55, 1.85, 0.83], [7.1, 1.15, 0.83], 'liso', 0x9fc3d6);
  ventana('frente', 8.72, 9.6, 0, 2.7, G, {vidrio: 0x1c1a19, marco: MN});
  ventana('frente', 9.68, 11.2, 0.6, 2.65, G, {vidrio: 0x35352f, marco: 0x77797a, ny: 3});
  // right-hand shops
  ventana('frente', 11.72, 13.0, 0.6, 2.7, G, {vidrio: 0x2b3033, marco: MN, nx: 2});
  pano('frente', 11.9, 12.25, 1.7, 2.15, 0.82, 'liso', 0xd9dadb);
  pano('frente', 12.5, 12.85, 1.7, 2.15, 0.82, 'liso', 0xd9dadb);
  ventana('frente', 13.08, 14.05, 0, 2.7, G, {vidrio: 0x3b4444, marco: 0xa9acad});
  pano('frente', 13.4, 13.75, 1.7, 2.15, 0.82, 'liso', 0xd9dadb);
  ventana('frente', 14.15, 16.35, 0.5, 2.7, G, {vidrio: 0x2c3a44, marco: MN, nx: 3});
  ventana('frente', 16.9, 18.9, 0, 2.7, G, {vidrio: 0x16181c, marco: MN, nx: 2});
  ventana('frente', 19.5, 21.5, 0.4, 2.7, G, {vidrio: 0x1f2329, marco: MN, nx: 2});
  ventana('frente', 21.6, 23.5, 0, 2.7, G, {vidrio: 0x20242a, marco: MN, nx: 2});

  // ---------- side terraces with set-back low volumes ----------
  for (const t of [[0.35, XL, 0.02, 0.17], [XR, 23.65, 23.83, 23.98]]) {
    caja(t[0], t[1], 16.4, 18.3, 1.6, 9, 'liso', BL2);
    ventana('frente', t[0] + 0.3, t[1] - 0.25, 16.85, 17.75, 1.6, {vidrio: 0x23272a, marco: GRIS, nx: 2});
    techo(t[0], t[1], 1.6, 9, 18.32, 'concreto', 0x7b7974);
    baranda('frente', t[0] + 0.05, t[1] - 0.05, 18.3, 1.75, {alto: 0.9, color: 0x9b9ea0, cada: 0.8});
    baranda(t[0] < 5 ? 'izq' : 'der', 1.75, 8.9, 18.3, t[0] < 5 ? t[0] + 0.08 : t[1] - 0.08, {alto: 0.9, color: 0x9b9ea0, cada: 0.9});
    caja(t[2], t[3], 16.4, 16.8, 0.25, ATR, 'ladrillo', LAD);
  }
  caja(0.17, 23.83, 16.4, 16.8, 23.68, ATR, 'concreto', 0xa09d96);

  // ---------- upper roof ----------
  caja(XL, XL + 0.18, 21.4, 21.75, 0.25, 22, 'ladrillo', LAD);
  caja(XR - 0.18, XR, 21.4, 21.75, 0.25, 22, 'ladrillo', LAD);
  caja(XL + 0.18, XR - 0.18, 21.4, 21.75, 21.82, 22, 'concreto', 0xa09d96);
  caja(10, 14, 21.4, 23.4, 12, 17, 'ladrillo', LAD);
  techo(9.95, 14.05, 11.95, 17.05, 23.42, 'concreto', 0x75736e);
  pano('frente', 11.5, 12.4, 21.42, 23.2, 11.98, 'metal', 0x65686a);
  caja(16.2, 17.8, 21.4, 22.4, 14, 15.4, 'metal', 0x9a9d9e);
  caja(6.8, 8, 21.4, 22.2, 9, 10.2, 'metal', 0x9a9d9e);
  caja(3.5, 3.62, 21.4, 22.7, 0.4, 0.52, 'metal', 0xb0b3b5);
  // telecom masts
  for (const m of [[4.4, 13], [4.8, 17], [5.6, 19.5]]) {
    caja(m[0] - 0.05, m[0] + 0.05, 21.4, 24.55, m[1] - 0.05, m[1] + 0.05, 'metal', 0x8d9092);
    caja(m[0] - 0.32, m[0] - 0.04, 22.9, 24.3, m[1] - 0.1, m[1] + 0.1, 'liso', 0xd3d6d7);
    caja(m[0] + 0.04, m[0] + 0.32, 22.7, 24.1, m[1] - 0.1, m[1] + 0.1, 'liso', 0xd3d6d7);
  }
  // sign floodlights on arms
  const foco = (x, y) => {
    caja(x - 0.025, x + 0.025, y, y + 0.05, -0.75, 0.02, 'metal', 0x55585a);
    caja(x - 0.4, x + 0.4, y - 0.02, y + 0.07, -0.85, -0.73, 'metal', 0x4b4e50);
  };
  for (const x of [6.1, 8.8, 11.6, 14.2, 16.9, 19.4]) foco(x, 21.35);
  for (const x of [2.9, 9.0, 15.0, 21.0]) foco(x, 8.05);

  // ---------- back facade ----------
  pano('fondo', 0, 24, 3, 16.4, ATR + 0.01, 'concreto', 0xa8a59d);
  pano('fondo', XL, XR, 16.42, 21.4, 22.01, 'concreto', 0xa8a59d);
  for (const y of [4.3, 8.2, 11.1, 13.95])
    rejilla(0.8, 23.2, y, y + 1.25, 8, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, ATR + 0.01, {vidrio: VID[(i * 5 + 1) % 6], marco: MARCO, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  for (const y of [17.0, 19.7])
    rejilla(XL + 0.4, XR - 0.4, y, y + 1.2, 6, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 22.01, {vidrio: VID[(i * 5 + 2) % 6], marco: MARCO, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  ventana('fondo', 10.8, 13.2, 0, 2.5, ATR, {vidrio: 0x2a2d2f, marco: 0x6d6f71, nx: 2});
  // small windows on the upper brick sides
  for (const z of [12, 16]) {
    ventana('izq', z, z + 1.4, 19.6, 20.8, XL, {vidrio: 0x2c3236, marco: MARCO, nx: 2});
    ventana('der', z, z + 1.4, 19.6, 20.8, XR, {vidrio: 0x2c3236, marco: MARCO, nx: 2});
  }
}
