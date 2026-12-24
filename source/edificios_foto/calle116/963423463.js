export const medidas = { ancho: 20.1, fondo: 38.1, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc8ba97, BEIGE2 = 0xbdb08f, BRICK = 0x9a523c, BRICK2 = 0x86452f;
  const DARK = 0x2a2725, WHITE = 0xd6d4cb, ROOF = 0x8c8478, TILE = 0x94553f;
  const GL = 0x3b4650, GL2 = 0x55626b, CURT = 0xb4bab8;

  // ---- Main volumes, following the lot with its left light well ----
  const H = 15.0, P = 15.5;
  caja(0, 20, 0, H, 0, 12, 'liso', BEIGE);
  caja(3.85, 20, 0, H, 11.9, 27.9, 'liso', BEIGE2);
  caja(0.1, 20, 0, H, 27.8, 38, 'liso', BEIGE2);
  techo(0.2, 19.8, 0.2, 11.8, H + 0.02, 'concreto', ROOF);
  techo(4.05, 19.8, 11.8, 28, H + 0.02, 'concreto', ROOF);
  techo(0.3, 19.8, 28, 37.8, H + 0.02, 'concreto', ROOF);

  // Parapets
  caja(0, 17, H, P, 0, 0.2, 'liso', BEIGE);
  caja(0, 0.2, H, P, 0.2, 12, 'liso', BEIGE);
  caja(0.2, 3.85, H, P, 11.8, 12, 'liso', BEIGE);
  caja(3.85, 4.05, H, P, 11.8, 27.9, 'liso', BEIGE2);
  caja(0.1, 3.85, H, P, 27.8, 28, 'liso', BEIGE2);
  caja(0.1, 0.3, H, P, 28, 38, 'liso', BEIGE2);
  caja(0.3, 20, H, P, 37.8, 38, 'liso', BEIGE2);
  caja(19.8, 20, H, P, 0.2, 37.8, 'liso', BEIGE2);
  // Thin coping on the front bays
  caja(1.9, 9.7, P, P + 0.06, -0.05, 0.22, 'concreto', 0xa89c80);
  caja(11.85, 14.85, P, P + 0.06, -0.05, 0.22, 'concreto', 0xa89c80);
  baranda('frente', 1.9, 9.7, P + 0.06, 0.1, {alto: 0.45, color: DARK, cada: 0.3});
  baranda('frente', 11.85, 14.85, P + 0.06, 0.1, {alto: 0.45, color: DARK, cada: 0.3});

  // ---- Brick piers ----
  // left
  caja(0, 1.9, 0, 15.9, -0.8, 0.5, 'ladrillo', BRICK);
  caja(0.3, 1.9, 15.9, 16.2, -0.8, 0.5, 'ladrillo', BRICK);
  // two tall central piers with dark caps
  for (const [a, b] of [[9.7, 11.85], [14.85, 16.95]]) {
    caja(a, b, 0, 17.1, -0.9, 0.7, 'ladrillo', BRICK);
    caja(a + 0.12, b - 0.12, 17.1, 17.32, -0.8, 0.6, 'concreto', 0x38332f);
  }
  // right
  caja(18.95, 20, 0, 16.2, -0.7, 0.5, 'ladrillo', BRICK);
  caja(18.95, 19.7, 16.2, 16.5, -0.7, 0.5, 'ladrillo', BRICK);

  // ---- Front windows: 5 storeys, bays A B C | D | E ----
  const lightA = [0, 1, 0, 1, 0], lightE = [1, 0, 0, 1, 1], lightD = [1, 0, 0, 1, 1];
  for (let f = 0; f < 5; f++) {
    const top = 4.3 + f * 2.6;
    const low = f === 0 ? top - 1.75 : top - 1.25;
    const full = f === 0 ? top - 2.0 : top - 1.62;
    // A and B: living room windows, one large pane and one narrow pane
    ventana('frente', 1.98, 3.75, low, top, 0, {vidrio: lightA[f] ? CURT : GL, marco: DARK});
    pano('frente', 3.22, 3.28, low, top, -0.05, 'metal', DARK);
    ventana('frente', 4.7, 6.65, low, top, 0, {vidrio: f === 1 ? GL2 : GL, marco: DARK});
    pano('frente', 5.15, 5.21, low, top, -0.05, 'metal', DARK);
    // C: taller, with a fixed lower light
    const mid = full + 0.5;
    ventana('frente', 7.6, 9.66, mid, top, 0, {vidrio: f === 2 ? GL2 : GL, marco: DARK, nx: 2});
    ventana('frente', 7.6, 9.66, full, mid, 0, {vidrio: GL, marco: DARK, nx: 2});
    // D: full-width window between the central piers
    const mD = f === 4 ? WHITE : DARK;
    ventana('frente', 11.9, 14.82, mid, top, 0, {vidrio: lightD[f] ? CURT : GL2, marco: mD, nx: f === 4 ? 4 : 3});
    ventana('frente', 11.9, 14.82, full, mid, 0, {vidrio: lightD[f] ? 0x9da6a6 : GL, marco: mD, nx: f === 4 ? 4 : 3});
    if (f === 3) pano('frente', 13.5, 14.2, mid, top - 0.08, -0.04, 'vidrio', 0x34435a);
    // E: between the second central pier and the right pier
    ventana('frente', 17.0, 18.92, low, top, 0, {vidrio: lightE[f] ? CURT : GL2, marco: f === 4 ? WHITE : DARK, nx: 2});
    if (f > 0) pano('frente', 17.0, 18.92, full + 0.1, low, -0.02, 'metal', 0x4a4640);
  }

  // ---- Sixth-floor volume at the right end ----
  caja(16.9, 19.7, H, 17.0, 0, 8, 'liso', BEIGE);
  caja(16.9, 19.75, 17.0, 17.1, -0.08, 8.05, 'concreto', 0x9d927b);
  ventana('frente', 17.0, 18.9, 15.6, 16.75, 0, {vidrio: GL, marco: DARK, nx: 2});
  baranda('frente', 17.0, 18.9, 15.5, -0.1, {alto: 0.35, color: DARK, cada: 0.25});
  caja(17.0, 18.92, 15.4, 15.5, -0.14, 0, 'concreto', 0xa89c80);

  // ---- Setback penthouse with a low clay-tile roof ----
  caja(1.9, 16.9, H, 16.75, 2, 11.5, 'liso', BEIGE2);
  caja(1.9, 16.9, 16.6, 16.75, 1.7, 2, 'liso', 0x6d4032);
  inclinado(1.9, 16.9, 16.75, 1.7, 17.55, 6.5, 'ladrillo', TILE);
  techo(1.9, 16.9, 6.5, 7, 17.55, 'ladrillo', TILE);
  inclinado(1.9, 16.9, 17.55, 7, 16.7, 11.7, 'ladrillo', TILE);
  for (const x of [1.9, 16.9]) {
    cuad([x, 16.7, 1.7], [x, 17.55, 6.5], [x, 17.55, 7], [x, 16.7, 11.7], 'liso', BEIGE2);
  }
  rejilla(2.3, 16.5, 15.1, 16.55, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2, {vidrio: GL, marco: DARK, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});

  // White chimneys with dark cowls
  for (const [x, z] of [[3.4, 5], [7.0, 4.5], [13.2, 5.5]]) {
    caja(x - 0.35, x + 0.35, 16.5, 17.95, z - 0.35, z + 0.35, 'liso', WHITE);
    caja(x - 0.25, x + 0.25, 17.95, 18.12, z - 0.25, z + 0.25, 'metal', DARK);
    caja(x - 0.42, x + 0.42, 18.12, 18.3, z - 0.42, z + 0.42, 'metal', 0x45413d);
  }

  // Stair and lift housing, rear rooftop
  caja(9, 13.5, H, 17.3, 17, 22, 'liso', BEIGE2);
  caja(8.9, 13.6, 17.3, 17.42, 16.9, 22.1, 'concreto', ROOF);
  pano('frente', 10.6, 11.5, H + 0.05, 17.05, 16.98, 'metal', 0x5b574f);

  // ---- Reddish planter wall along the front ----
  caja(0, 20, 0, 0.95, -1.4, -1.2, 'liso', 0x79382e);
  caja(0, 20, 0, 0.75, -1.2, 0, 'concreto', 0x4b4033);
  caja(0, 20, 0.95, 1.02, -1.44, -1.16, 'concreto', 0x8a493c);

  // ---- Light well on the left side (inferred) ----
  for (let f = 0; f < 5; f++) {
    const top = 4.3 + f * 2.6;
    for (let k = 0; k < 4; k++) {
      const z = 13.4 + k * 3.6;
      ventana('izq', z, z + 1.8, top - 1.25, top, 3.85, {vidrio: k % 2 ? GL2 : GL, marco: DARK, nx: 2});
    }
    ventana('fondo', 1.0, 2.8, top - 1.25, top, 12, {vidrio: GL, marco: DARK, nx: 2});
    ventana('frente', 1.0, 2.8, top - 1.25, top, 27.8, {vidrio: GL, marco: DARK, nx: 2});
  }

  // ---- Back facade (inferred, same storeys and rhythm) ----
  const back = [[1.2, 3.2], [4.5, 6.5], [7.8, 9.4], [10.7, 12.3], [13.6, 15.6], [16.9, 18.9]];
  for (let f = 0; f < 5; f++) {
    const top = 4.3 + f * 2.6;
    back.forEach(([a, b], i) => {
      ventana('fondo', a, b, top - 1.3, top, 38, {vidrio: (i + f) % 3 === 0 ? CURT : GL, marco: DARK, nx: 2});
    });
    if (f > 0) pano('fondo', 0.1, 20, top - 1.95, top - 1.8, 38.03, 'liso', 0xa99c7d);
  }
  pano('fondo', 9.5, 10.6, 0, 2.2, 38.03, 'metal', 0x4d4840);

  // Brick band returns on the visible outer edges of the end piers
  pano('izq', -0.8, 0.5, 15.6, 15.9, -0.0, 'ladrillo', BRICK2);
}
