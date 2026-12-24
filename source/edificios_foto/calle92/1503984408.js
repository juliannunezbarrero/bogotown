export const medidas = { ancho: 14.2, fondo: 24.8, alto: 11.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfb67e, CLARO = 0xd9c48f, OSCURO = 0xb3965c, PANEL = 0xe3d3ab;
  const TEJA = 0x8c4131, MARCO = 0x25231f, VID = 0x6f7f86, GRIS = 0x8d877a;
  const X0 = 0.6, X1 = 12.4, W = X1 - X0, ZB = 23.9;
  const fx = f => X0 + W * f;

  // ---------- main volumes ----------
  caja(X0, fx(0.475), 0, 2.9, 0.15, ZB, 'liso', CLARO);
  caja(fx(0.475), X1, 0, 2.9, 0.4, ZB, 'liso', CLARO);
  caja(X0, X1, 2.9, 10.65, 0, ZB, 'liso', CREMA);
  // ground floor piers and plinth
  caja(fx(0.465), fx(0.487), 0, 2.9, 0, 0.45, 'liso', CLARO);
  caja(X1 - 0.3, X1, 0, 2.9, 0, 0.45, 'liso', CLARO);
  caja(X0, X0 + 0.16, 0, 2.9, 0, 0.2, 'liso', CLARO);
  caja(X0 + 0.16, fx(0.465), 0, 0.3, 0.09, 0.2, 'concreto', GRIS);
  caja(fx(0.487), X1 - 0.3, 0, 0.3, 0.34, 0.45, 'concreto', GRIS);

  // floor lines
  caja(X0, X1, 2.76, 2.94, -0.05, 0.42, 'concreto', 0xa0967f);
  caja(X0, X1, 5.5, 5.62, -0.04, 0.05, 'liso', OSCURO);
  caja(X0, X1, 8.13, 8.25, -0.04, 0.05, 'liso', OSCURO);
  caja(X0, X1, 10.42, 10.65, -0.04, 0.05, 'liso', OSCURO);

  // ---------- helpers ----------
  // front window with irregular mullions (facade fractions)
  const vent = (f0, f1, y0, y1, z, divs, transom) => {
    const a0 = fx(f0), a1 = fx(f1);
    ventana('frente', a0, a1, y0, y1, z, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06});
    for (const d of divs) {
      const m = a0 + (a1 - a0) * d;
      caja(m - 0.028, m + 0.028, y0, y1, z - 0.06, z + 0.02, 'metal', MARCO);
    }
    if (transom) caja(a0, a1, transom - 0.025, transom + 0.025, z - 0.055, z + 0.02, 'metal', MARCO);
  };
  const reja = (f0, f1, y0, y1, z, n) => {
    const a0 = fx(f0), a1 = fx(f1);
    for (let i = 1; i < n; i++) {
      const m = a0 + (a1 - a0) * i / n;
      caja(m - 0.01, m + 0.01, y0, y1, z - 0.085, z - 0.03, 'metal', 0x3a3732);
    }
  };
  // planter box: tapered front with a lip and soil on top
  const jardinera = (f0, f1, y0, y1, d) => {
    const a0 = fx(f0), a1 = fx(f1), b = d - 0.14;
    caja(a0 + 0.05, a1 - 0.05, y0, y1, -b, 0.02, 'liso', CREMA);
    inclinado(a0 + 0.05, a1 - 0.05, y0, -b, y1 - 0.1, -d, 'liso', CREMA);
    caja(a0, a1, y1 - 0.1, y1, -d, 0.02, 'liso', CLARO);
    techo(a0 + 0.08, a1 - 0.08, -d + 0.08, -0.08, y1 + 0.012, 'liso', 0x4b5632);
  };
  const teja = (f0, f1, y0, y1) =>
    caja(fx(f0), fx(f1), y0, y1, -0.08, 0.03, 'ladrillo', TEJA);
  // long projecting spandrel below ribbon windows
  const antepecho = (f1, y0, y1) => {
    caja(X0, fx(f1), y0, y1, -0.16, 0.02, 'liso', CREMA);
    caja(X0, fx(f1) + 0.02, y1 - 0.07, y1, -0.22, 0.02, 'liso', CLARO);
  };

  // ---------- 4th storey ----------
  antepecho(0.466, 8.3, 9.05);
  vent(0.017, 0.236, 9.05, 10.36, 0, [0.27, 0.73]);
  vent(0.247, 0.466, 9.05, 10.36, 0, [0.27, 0.73]);
  vent(0.494, 0.612, 9.02, 10.38, 0, [0.5]);
  jardinera(0.473, 0.629, 8.33, 9.0, 0.5);
  teja(0.616, 0.844, 8.25, 10.42);
  vent(0.848, 0.975, 9.02, 10.38, 0, [0.5]);
  jardinera(0.846, 1.0, 8.33, 9.0, 0.5);

  // ---------- 3rd storey ----------
  teja(0, 0.122, 5.64, 8.12);
  vent(0.128, 0.236, 6.9, 7.95, 0, [0.5]);
  vent(0.25, 0.354, 6.9, 7.95, 0, [0.5]);
  jardinera(0.105, 0.36, 6.33, 6.86, 0.5);
  teja(0.36, 0.614, 5.64, 8.12);
  vent(0.618, 0.84, 6.6, 8.08, 0, [0.25, 0.73]);
  jardinera(0.618, 0.86, 5.8, 6.55, 0.62);
  teja(0.844, 1, 5.64, 8.12);

  // ---------- 2nd storey ----------
  antepecho(0.47, 2.95, 4.08);
  vent(0.011, 0.235, 4.08, 5.42, 0, [0.27, 0.73]);
  vent(0.25, 0.468, 4.08, 5.42, 0, [0.27, 0.73]);
  vent(0.496, 0.612, 3.65, 5.46, 0, [0.5]);
  caja(fx(0.496), fx(0.554), 4.95, 5.0, -0.055, 0.02, 'metal', MARCO);
  jardinera(0.475, 0.627, 2.98, 3.6, 0.45);
  teja(0.616, 0.846, 2.96, 5.5);
  vent(0.85, 0.972, 3.65, 5.46, 0, [0.5]);
  jardinera(0.85, 1.0, 2.98, 3.6, 0.45);
  // small wall plaque
  caja(fx(0.012), fx(0.056), 3.18, 3.5, -0.19, -0.14, 'concreto', 0xa79f8c);
  pano('frente', fx(0.017), fx(0.051), 3.23, 3.45, -0.195, 'liso', 0xc5bda7);

  // ---------- ground floor ----------
  vent(0.021, 0.238, 1.38, 2.6, 0.15, [0.25, 0.5, 0.75], 2.25);
  reja(0.021, 0.238, 1.38, 2.6, 0.15, 16);
  caja(fx(0.015), fx(0.244), 1.3, 1.38, 0.04, 0.17, 'liso', CLARO);
  vent(0.358, 0.459, 1.38, 2.6, 0.15, [0.5], 2.25);
  reja(0.358, 0.459, 1.38, 2.6, 0.15, 9);
  caja(fx(0.352), fx(0.463), 1.3, 1.38, 0.04, 0.17, 'liso', CLARO);
  vent(0.605, 0.832, 0.9, 2.62, 0.4, [0.26, 0.7], 2.27);
  reja(0.605, 0.832, 0.9, 2.62, 0.4, 16);
  caja(fx(0.598), fx(0.839), 0.82, 0.9, 0.29, 0.42, 'liso', CLARO);

  // ---------- roof with wide eaves ----------
  caja(0.02, 13.1, 10.65, 10.9, -1.0, 24.75, 'liso', CLARO);
  caja(0, 13.12, 10.9, 10.98, -1.03, 24.78, 'concreto', 0x77725f);
  techo(0.15, 12.97, -0.88, 24.63, 10.99, 'concreto', 0x85827a);
  // brick chimney / vent housing by the right edge
  caja(10.9, 12.3, 10.95, 11.5, 4.3, 6.3, 'ladrillo', 0x8a6a48);
  for (let i = 0; i < 4; i++) {
    pano('der', 4.45 + i * 0.45, 4.8 + i * 0.45, 11.12, 11.42, 12.31, 'liso', 0x2c2924);
  }
  caja(10.75, 12.45, 11.5, 11.62, 4.15, 6.45, 'concreto', 0x5e5a50);
  caja(11.2, 12.0, 11.62, 11.75, 4.7, 5.9, 'concreto', 0x6b665b);
  // stair head further back
  caja(5.2, 7.8, 10.95, 11.7, 14, 17, 'liso', CREMA);

  // ---------- right side annex with terrace ----------
  const AX = 14.2, AZ = 1.5, AZ1 = 15;
  caja(X1 - 0.02, AX - 0.05, 0, 0.75, AZ, AZ1, 'concreto', 0xb9ab8a);
  caja(X1 - 0.02, AX - 0.05, 0.75, 3.05, AZ, AZ1, 'ladrillo', TEJA);
  caja(X1 - 0.02, AX, 3.05, 3.2, AZ - 0.06, AZ1, 'concreto', 0x77695a);
  ventana('frente', 12.75, 13.85, 1.35, 2.6, AZ, {vidrio: 0x9aa5a3, marco: MARCO, nx: 2, ny: 1});
  for (let i = 1; i < 7; i++) {
    caja(12.8, 13.8, 1.35 + i * 0.178, 1.37 + i * 0.178, AZ - 0.05, AZ + 0.01, 'metal', 0xcfcbbb);
  }
  caja(12.68, 13.92, 1.27, 1.35, AZ - 0.1, AZ + 0.02, 'liso', CLARO);
  ventana('frente', 12.6, 13.85, 0.25, 0.68, AZ, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(X1, AX, 0.74, 0.84, AZ - 0.08, AZ + 0.02, 'liso', CLARO);
  // tall security fence around the terrace
  baranda('frente', X1 + 0.03, AX - 0.06, 3.2, AZ + 0.06, {alto: 1.9, color: 0x3b2f28, cada: 0.14});
  baranda('der', AZ + 0.06, AZ1 - 0.1, 3.2, AX - 0.08, {alto: 1.9, color: 0x3b2f28, cada: 0.22});
  baranda('frente', X1 + 0.03, AX - 0.06, 4.1, AZ + 0.06, {alto: 0.05, color: 0x3b2f28, cada: 0.9});

  // ---------- right facade ----------
  // projecting full-height breast under the chimney
  caja(X1 - 0.02, 12.85, 3.2, 10.65, 3.7, 6.5, 'liso', CLARO);
  // pale recessed-looking panels either side, one per storey
  const pisos = [[3.35, 5.4], [5.75, 8.0], [8.4, 10.3]];
  for (const [y0, y1] of pisos) {
    caja(X1 - 0.02, X1 + 0.05, y0, y1, 1.75, 3.35, 'liso', PANEL);
    caja(X1 - 0.02, X1 + 0.05, y0, y1, 6.8, 8.2, 'liso', PANEL);
    const s = y0 + 0.75;
    for (const [z0, z1] of [[8.8, 10.5], [12, 13.7], [16, 17.7], [20, 21.7]]) {
      ventana('der', z0, z1, s, y1, X1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      caja(X1 - 0.02, X1 + 0.12, s - 0.08, s, z0 - 0.06, z1 + 0.06, 'liso', CLARO);
    }
  }
  for (const y of [5.5, 8.13]) {
    caja(X1 - 0.02, X1 + 0.035, y, y + 0.1, 0, 3.7, 'liso', OSCURO);
    caja(X1 - 0.02, X1 + 0.035, y, y + 0.1, 6.5, ZB, 'liso', OSCURO);
  }
  // downpipe
  caja(X1 - 0.01, X1 + 0.08, 0, 10.65, 0.75, 0.84, 'metal', 0xb9a679);
  ventana('der', 17, 18.6, 1.2, 2.4, X1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- left facade (inferred) ----------
  for (const y of [2.8, 5.5, 8.13]) {
    caja(X0 - 0.04, X0 + 0.02, y, y + 0.1, 0, ZB, 'liso', OSCURO);
  }
  for (const [y0, y1] of [[4.05, 5.35], [6.7, 8.0], [9.05, 10.35]]) {
    for (const [z0, z1] of [[4, 5.6], [8.5, 9.5], [12, 13.6], [16.5, 17.5], [20, 21.6]]) {
      ventana('izq', z0, z1, y0, y1, X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      caja(X0 - 0.12, X0 + 0.02, y0 - 0.08, y0, z0 - 0.06, z1 + 0.06, 'liso', CLARO);
    }
  }
  // side entrance
  ventana('izq', 8.3, 9.7, 0.05, 2.35, X0, {vidrio: 0x59656a, marco: MARCO, nx: 2, ny: 1});
  caja(0.05, X0 + 0.02, 2.45, 2.58, 8, 10, 'concreto', 0xa0967f);
  for (const [z0, z1] of [[4, 5.6], [12, 13.6], [16.5, 17.5]]) {
    ventana('izq', z0, z1, 1.3, 2.5, X0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- back facade (inferred) ----------
  for (const y of [2.8, 5.5, 8.13]) {
    caja(X0, X1, y, y + 0.1, ZB - 0.02, ZB + 0.04, 'liso', OSCURO);
  }
  for (const [y0, y1] of [[1.2, 2.5], [4.05, 5.35], [6.7, 8.0], [9.05, 10.35]]) {
    rejilla(X0 + 0.4, X1 - 0.4, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
      caja(a0 - 0.05, a1 + 0.05, b0 - 0.08, b0, ZB - 0.02, ZB + 0.12, 'liso', CLARO);
    }, {margenX: 0.35, margenY: 0});
  }
}
