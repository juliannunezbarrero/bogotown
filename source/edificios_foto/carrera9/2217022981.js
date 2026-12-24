export const medidas = { ancho: 2.9, fondo: 12.1, alto: 3.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 2.9, D = 12.1, X0 = 0.5, F = 0.1;
  const BLANCO = 0xd6d3ca, SUCIO = 0xb9b4a8, GRIS = 0x8d8a84, NEGRO = 0x25262a;
  const OXIDO = 0x8a5f45, ZINC = 0xa9aaa8, LADRILLO = 0x9c5f48, MARCO = 0xe2dfd6;
  const H = 2.62, YF = 2.68, YB = 3.1, ZF = -0.25;
  const yR = z => YF + (YB - YF) * (z - ZF) / (D - ZF);
  const xL = z => z <= F ? X0 : X0 * (1 - (z - F) / (D - F));

  // Main single-storey volume
  caja(X0, W, 0, H, F, D, 'liso', BLANCO);

  // Oblique left party wall, following the lot outline
  cuad([X0, 0, F], [0, 0, D], [0, yR(D), D], [X0, yR(F), F], 'ladrillo', LADRILLO);
  // Back wall
  cuad([0, 0, D], [W, 0, D], [W, yR(D), D], [0, yR(D), D], 'ladrillo', LADRILLO);
  // Right wall: upper strip up to the sloping roof
  cuad([W, H, F], [W, H, D], [W, yR(D), D], [W, yR(F), F], 'liso', SUCIO);
  // Strip between front wall and roof
  cuad([X0, H, F], [W, H, F], [W, yR(F), F], [X0, yR(F), F], 'liso', SUCIO);

  // Corrugated sheet roof with a small front eave
  cuad([X0, YF, ZF], [W, YF, ZF], [W, YB, D], [0, YB, D], 'metal', ZINC);
  const n = 14;
  for (let i = 0; i < n; i++) {
    const f0 = i / n, fm = (i + 0.5) / n, f1 = (i + 1) / n;
    const a = f => X0 + (W - X0) * f, b = f => W * f;
    const c = i % 5 === 2 ? 0x9a8474 : ZINC;
    cuad([a(f0), YF, ZF], [a(fm), YF + 0.05, ZF], [b(fm), YB + 0.05, D], [b(f0), YB, D], 'metal', c);
    cuad([a(fm), YF + 0.05, ZF], [a(f1), YF, ZF], [b(f1), YB, D], [b(fm), YB + 0.05, D], 'metal', 0x969795);
  }
  // Eave beam and brackets
  caja(X0, W, 2.54, 2.68, 0.0, F, 'metal', GRIS);
  for (const x of [X0, 1.68, W - 0.06]) caja(x, x + 0.06, 2.6, 2.68, ZF, F, 'metal', GRIS);

  // Concrete plinth, either side of the door
  caja(X0, 1.28, 0, 0.18, 0.03, F, 'concreto', GRIS);
  caja(2.42, W, 0, 0.18, 0.03, F, 'concreto', GRIS);
  caja(1.28, 2.42, 0, 0.08, 0.0, F, 'concreto', 0x9b968c);

  // White painted metal sheets with vertical ribs
  for (let i = 0; i <= 5; i++) {
    const x = X0 + i * 0.14;
    caja(x, x + 0.03, 0.18, 2.54, 0.065, F, 'metal', i % 2 ? SUCIO : BLANCO);
  }
  for (let i = 0; i < 3; i++) {
    const x = 2.47 + i * 0.15;
    caja(x, x + 0.03, 0.18, 2.54, 0.065, F, 'metal', BLANCO);
  }
  // Rust and dirt stains
  pano('frente', 0.54, 0.63, 0.18, 0.62, 0.095, 'liso', OXIDO);
  pano('frente', 0.82, 0.91, 0.18, 0.42, 0.095, 'liso', 0xa28972);
  pano('frente', 1.1, 1.19, 1.9, 2.5, 0.095, 'liso', 0xb59f88);
  pano('frente', 2.66, 2.76, 0.18, 0.5, 0.095, 'liso', OXIDO);

  // Door frame
  caja(1.28, 1.36, 0.08, 2.42, 0.02, F, 'metal', MARCO);
  caja(2.34, 2.42, 0.08, 2.42, 0.02, F, 'metal', MARCO);
  caja(1.28, 2.42, 2.36, 2.44, 0.02, F, 'metal', MARCO);

  // Dark barred door: glass upper part, solid lower panel
  ventana('frente', 1.36, 2.34, 0.62, 2.36, 0.09, {vidrio: 0x23282d, marco: NEGRO, grosor: 0.06, saliente: 0.03, nx: 2, ny: 3});
  caja(1.36, 2.34, 0.08, 0.62, 0.055, F, 'metal', NEGRO);
  for (let i = 1; i < 9; i++) {
    const x = 1.36 + i * 0.98 / 9;
    caja(x - 0.009, x + 0.009, 0.62, 2.36, 0.035, 0.06, 'metal', 0x34353a);
  }
  caja(1.36, 2.34, 1.2, 1.26, 0.03, 0.06, 'metal', NEGRO);
  caja(2.2, 2.28, 1.05, 1.2, 0.02, 0.06, 'metal', 0x8b8b88);

  // Graffiti strokes on the door and the sheet
  const trazo = (x0, y0, x1, y1, z, g, c) =>
    cuad([x0, y0, z], [x0 + g, y0, z], [x1 + g, y1, z], [x1, y1, z], 'liso', c);
  const T = 0xb9bcc0;
  trazo(1.46, 0.95, 1.62, 1.5, 0.028, 0.035, T);
  trazo(1.62, 1.5, 1.72, 1.0, 0.028, 0.035, T);
  trazo(1.72, 1.0, 1.9, 1.55, 0.028, 0.035, T);
  trazo(1.9, 1.55, 1.98, 1.05, 0.028, 0.035, T);
  trazo(0.62, 1.35, 0.76, 1.75, 0.06, 0.025, 0x3a3a3e);
  trazo(0.76, 1.75, 0.86, 1.3, 0.06, 0.025, 0x3a3a3e);
  trazo(0.86, 1.3, 1.02, 1.7, 0.06, 0.025, 0x3a3a3e);

  // Right party wall: blank, with concrete posts and weathered base
  pano('der', F, D, 0, 0.5, W, 'concreto', GRIS);
}
