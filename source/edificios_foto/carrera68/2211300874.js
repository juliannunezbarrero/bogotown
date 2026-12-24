export const medidas = { ancho: 18.2, fondo: 29.3, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9a9488, BLOQUE = 0x8f877a, CONC = 0xa9a59b, CLARO = 0xb8b4a9;
  const TEJA = 0x7f8080, TEJA2 = 0x747676, OSC = 0x2b2c2d, VID = 0x3d474d, MARCO = 0xb9bab5;
  const X0 = 0.1, X1 = 18.1, ZF = 10, B1 = 24.15, B2 = 29.15;

  // ---- Volumes ----
  caja(X0, X1, 0, 5.1, 0, ZF, 'ladrillo', BLOQUE);
  caja(X0, 12.35, 0, 4.3, ZF, B1, 'ladrillo', MURO);
  caja(12.35, X1, 0, 4.3, ZF, B2, 'ladrillo', MURO);

  // ---- Front gable roof, ridge parallel to the street ----
  inclinado(0, 18.2, 4.95, -0.9, 6.2, 5, 'concreto', TEJA);
  inclinado(0, 18.2, 6.2, 5, 5.15, ZF, 'concreto', TEJA2);
  for (const x of [X0, X1]) {
    cuad([x, 6.18, 5], [x, 5.1, ZF], [x, 5.1, 5], [x, 5.1, 0], 'ladrillo', BLOQUE);
  }
  caja(0, 18.2, 4.8, 4.95, -0.9, 0, 'concreto', CONC);
  caja(0, 18.2, 6.14, 6.27, 4.85, 5.15, 'concreto', 0x8c8d8b);
  // corrugated sheet joints
  for (let i = 1; i < 18; i++) {
    const x = i * 18.2 / 18;
    inclinado(x - 0.03, x + 0.03, 4.98, -0.9, 6.23, 5, 'concreto', 0x686a6a);
  }

  // ---- Rear shed roofs ----
  const zonas = [[0, 12.35, B1], [12.35, 18.2, B2]];
  for (const [a, b, z] of zonas) {
    inclinado(a, b, 5.1, ZF, 4.35, z, 'concreto', TEJA);
    caja(a, b, 4.2, 4.35, z - 0.12, z + 0.1, 'concreto', CONC);
  }
  cuad([X0, 4.3, ZF], [X0, 5.1, ZF], [X0, 4.36, B1], [X0, 4.3, B1], 'ladrillo', MURO);
  cuad([X1, 4.3, ZF], [X1, 5.1, ZF], [X1, 4.36, B2], [X1, 4.3, B2], 'ladrillo', MURO);
  cuad([12.35, 4.3, ZF], [12.35, 5.1, ZF], [12.35, 4.36, B2], [12.35, 4.3, B2], 'ladrillo', MURO);

  // ---- Raised roof volume behind the ridge ----
  caja(11.4, 16.4, 4.3, 6.55, 6.5, 12.5, 'concreto', CLARO);
  cuad([11.2, 6.5, 6.3], [13.9, 7.2, 6.3], [13.9, 7.2, 12.7], [11.2, 6.5, 12.7], 'concreto', TEJA);
  cuad([16.6, 6.5, 6.3], [13.9, 7.2, 6.3], [13.9, 7.2, 12.7], [16.6, 6.5, 12.7], 'concreto', TEJA2);
  for (const z of [6.5, 12.5]) {
    cuad([13.9, 7.18, z], [16.4, 6.54, z], [13.9, 6.54, z], [11.4, 6.54, z], 'concreto', CLARO);
  }

  // ---- Main facade: concrete frame ----
  const n = 6, paso = (X1 - X0) / n;
  caja(X0, X1, 0, 0.3, -0.08, 0, 'concreto', 0x77736b);
  caja(X0, X1, 2.5, 2.75, -0.55, 0, 'concreto', CLARO);
  caja(X0, X1, 4.6, 4.8, -0.12, 0, 'concreto', CONC);
  for (let i = 0; i <= n; i++) {
    const c = Math.min(X1 - 0.15, Math.max(X0 + 0.15, X0 + i * paso));
    caja(c - 0.15, c + 0.15, 0, 4.8, -0.18, 0, 'concreto', CONC);
    caja(c - 0.08, c + 0.08, 4.6, 4.8, -0.8, 0, 'concreto', CONC);
  }

  // Upper storey: continuous strip of windows over a light parapet
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso + 0.2, b = X0 + (i + 1) * paso - 0.2;
    pano('frente', a, b, 2.75, 3.5, -0.02, 'concreto', i < 2 ? CLARO : MURO);
    caja(a, b, 3.44, 3.52, -0.14, 0, 'concreto', CLARO);
    ventana('frente', a, b, 3.52, 4.58, 0,
      {vidrio: VID, marco: MARCO, nx: 4, ny: 2, grosor: 0.06});
  }

  // Ground floor: scattered openings and dark entrance
  const bajos = [[0.8, 2.3, 2], [3.7, 5.3, 2], [10.0, 11.5, 2], [12.7, 14.6, 3], [15.5, 17.6, 3]];
  for (const [a, b, nx] of bajos) {
    ventana('frente', a, b, 1.05, 2.15, 0, {vidrio: VID, marco: MARCO, nx, ny: 2});
    caja(a - 0.1, b + 0.1, 0.95, 1.05, -0.14, 0, 'concreto', CLARO);
  }
  caja(6.55, 8.25, 0, 2.4, -0.07, 0, 'concreto', CONC);
  pano('frente', 6.7, 8.1, 0, 2.28, -0.09, 'metal', OSC);
  caja(7.38, 7.42, 0, 2.28, -0.12, -0.07, 'metal', 0x55585a);

  // ---- Side facades ----
  for (const cara of ['izq', 'der']) {
    const p = cara === 'izq' ? X0 : X1;
    const e0 = cara === 'izq' ? 0.02 : X1, e1 = cara === 'izq' ? X0 : 18.18;
    const zf = cara === 'izq' ? B1 : B2;
    caja(e0, e1, 2.5, 2.75, 0, ZF, 'concreto', CLARO);
    for (const z of [0, 3.2, 6.5, 9.7]) {
      caja(e0, e1, 0, 5.1, z, z + 0.3, 'concreto', CONC);
    }
    for (const z of [0.7, 3.9, 7.1]) {
      ventana(cara, z, z + 2.1, 3.5, 4.55, p, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
    }
    ventana(cara, 4.1, 5.8, 1.05, 2.15, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    const m = cara === 'izq' ? 4 : 5, dz = (zf - ZF) / m;
    for (let i = 0; i < m; i++) {
      const a = ZF + i * dz;
      caja(e0, e1, 0, 4.3, a + dz - 0.3, a + dz, 'concreto', CONC);
      ventana(cara, a + 0.7, a + dz - 0.8, 3.0, 3.8, p,
        {vidrio: VID, marco: MARCO, nx: 3});
    }
  }

  // ---- Back facades ----
  rejilla(0.5, 12, 2.9, 3.8, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B1, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.4, margenY: 0});
  pano('fondo', 4.6, 7.8, 0, 2.6, B1 + 0.03, 'metal', 0x62686b);
  ventana('fondo', 13.2, 14.9, 2.9, 3.8, B2, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 15.6, 17.3, 2.9, 3.8, B2, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 14.7, 15.7, 0, 2.2, B2 + 0.03, 'metal', 0x50565a);
}
