export const medidas = { ancho: 6.7, fondo: 6.7, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa89a84, BEIGE2 = 0x978a76, BLANCO = 0xd3d5d8, SALMON = 0xb8705c;
  const MARCO = 0x4a3830, VID = 0x5d6c7c, GRIS = 0x8b9094, OSC = 0x4b4a4a;
  const X0 = 0.08, X1 = 6.62, ZB = 6.55, ZV = -0.35;

  // Main volumes
  caja(X0, X1, 0, 2.75, 0, ZB, 'liso', SALMON);
  caja(X0, X1, 2.75, 5.3, 0, ZB, 'liso', BLANCO);
  caja(X0, X1, 5.3, 8.75, ZV, ZB, 'concreto', BEIGE);
  caja(X0 + 0.04, X1 - 0.04, 8.75, 10.2, ZV + 0.06, ZB - 0.04, 'liso', 0xb9b5ad);

  // Plinth, floor bands and sill
  caja(X0, X1, 0, 0.3, -0.04, 0, 'concreto', 0x7d6560);
  caja(X0, X1, 2.68, 2.82, -0.05, 0, 'liso', 0xc3c1be);
  caja(X0, X1, 5.3, 5.42, ZV - 0.04, ZV, 'concreto', BEIGE2);
  caja(X0, X1, 7.72, 7.82, ZV - 0.03, ZV, 'concreto', BEIGE2);
  caja(X0, X1, 8.68, 8.78, ZV - 0.06, ZV + 0.06, 'concreto', 0xb5a994);

  // Thin roof with projecting eave
  caja(0.02, 6.68, 10.2, 10.32, -0.65, 6.66, 'metal', OSC);
  inclinado(0.02, 6.68, 10.33, -0.65, 10.48, 3.0, 'metal', 0x85888a);
  inclinado(0.02, 6.68, 10.48, 3.0, 10.33, 6.66, 'metal', 0x7d8082);
  for (const x of [0.02, 6.68]) {
    cuad([x, 10.32, -0.65], [x, 10.32, 6.66], [x, 10.48, 3.0], [x, 10.33, -0.65], 'metal', OSC);
  }

  // Fourth floor: continuous ribbon glazing
  const cortes = [0.2, 1.08, 1.9, 2.72, 3.5, 4.15, 4.6, 5.75, 6.5];
  for (let i = 0; i < cortes.length - 1; i++) {
    ventana('frente', cortes[i], cortes[i + 1], 8.8, 10.13, ZV + 0.06,
      {vidrio: i % 3 === 1 ? 0x8fa0b2 : 0x7c8ea2, marco: i === 3 || i === 6 ? 0xc9cbca : 0x77736d, grosor: 0.06, saliente: 0.05});
  }

  // Third floor windows
  const tercero = [[0.95, 2.55], [3.95, 5.35]];
  for (const [a, b] of tercero) {
    ventana('frente', a, b, 6.05, 7.4, ZV, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
    caja(a - 0.06, b + 0.06, 5.97, 6.05, ZV - 0.09, ZV, 'concreto', BEIGE2);
  }
  // Open casement on the left window
  cuad([0.95, 6.1, ZV - 0.03], [0.62, 6.1, ZV - 0.48], [0.62, 7.35, ZV - 0.48], [0.95, 7.35, ZV - 0.03], 'vidrio', 0x718191);
  caja(0.6, 0.65, 6.06, 7.39, ZV - 0.51, ZV - 0.46, 'metal', MARCO);
  for (const y of [6.06, 7.33]) {
    cuad([0.95, y, ZV - 0.03], [0.62, y, ZV - 0.49], [0.62, y + 0.06, ZV - 0.49], [0.95, y + 0.06, ZV - 0.03], 'metal', MARCO);
  }

  // Second floor windows with security grilles
  const segundo = [[0.9, 2.65], [4.0, 5.85]];
  for (const [a, b] of segundo) {
    ventana('frente', a, b, 3.5, 4.85, 0, {vidrio: 0x8a745a, marco: MARCO, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
    caja(a - 0.06, b + 0.06, 3.42, 3.5, -0.1, 0, 'liso', 0xbcbdbe);
    const n = 10;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.011, x + 0.011, 3.5, 4.85, -0.1, -0.07, 'metal', 0x3a302b);
    }
    for (const y of [3.85, 4.45]) caja(a, b, y, y + 0.025, -0.1, -0.06, 'metal', 0x3a302b);
  }

  // Ground floor: entrance door
  caja(0.35, 1.3, 0, 2.2, -0.05, 0, 'metal', 0x6c4a40);
  pano('frente', 0.43, 1.22, 0.06, 2.12, -0.06, 'metal', 0x85594b);
  ventana('frente', 0.55, 1.1, 1.45, 2.0, -0.05, {vidrio: 0x56606a, marco: MARCO, grosor: 0.04, saliente: 0.03});

  // Ground floor: metal shopfront / garage door with glazed upper strip
  caja(3.75, 5.6, 0, 2.35, -0.05, 0, 'metal', 0x72777a);
  rejilla(3.82, 5.53, 0.05, 1.45, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.06, 'metal', GRIS);
  }, {margenX: 0.03, margenY: 0.03});
  ventana('frente', 3.85, 5.5, 1.5, 2.25, -0.05, {vidrio: 0x66727b, marco: 0x9b9fa0, grosor: 0.05, saliente: 0.04, nx: 4, ny: 1});

  // Graffiti, approximated with flat painted shapes
  const g = (pts, z, c) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  g([1.45, 0.45, 3.5, 0.4, 3.6, 1.85, 1.6, 2.1], -0.015, 0x5b4d50);
  for (let i = 0; i < 4; i++) {
    const x = 1.55 + i * 0.48;
    g([x, 0.55, x + 0.3, 0.5, x + 0.44, 1.75, x + 0.1, 1.95], -0.025, i % 2 ? 0xb9b2b0 : 0xd0cbc7);
    g([x + 0.13, 0.95, x + 0.27, 0.9, x + 0.32, 1.35, x + 0.18, 1.45], -0.035, 0x8a5a55);
  }
  for (let i = 0; i < 4; i++) {
    const x = 3.85 + i * 0.41;
    g([x, 0.35, x + 0.24, 0.3, x + 0.36, 1.2, x + 0.08, 1.35], -0.07, i % 2 ? 0xb39a45 : 0xc9ad4c);
    g([x + 0.1, 0.62, x + 0.2, 0.6, x + 0.24, 0.95, x + 0.14, 1.0], -0.08, 0x4b4038);
  }

  // Utility meter boxes and conduit
  caja(5.85, 6.15, 1.25, 1.85, -0.13, 0, 'metal', 0xd2d3d1);
  caja(6.22, 6.5, 1.25, 1.85, -0.13, 0, 'metal', 0xc2c4c3);
  pano('frente', 5.91, 6.09, 1.5, 1.75, -0.14, 'vidrio', 0x59636a);
  pano('frente', 6.28, 6.44, 1.5, 1.75, -0.14, 'vidrio', 0x59636a);
  caja(6.34, 6.38, 1.85, 5.3, -0.05, 0, 'metal', 0x77797a);

  // Blank party walls: exposed slab lines on both sides
  for (const y of [2.7, 5.25, 7.75]) {
    caja(0.04, X0, y, y + 0.14, 0, ZB, 'concreto', 0x92897b);
    caja(X1, 6.66, y, y + 0.14, 0, ZB, 'concreto', 0x92897b);
  }

  // Back facade (inferred)
  for (let f = 1; f < 4; f++) {
    const y = [0, 3.55, 6.1, 8.85][f];
    const p = f === 3 ? ZB - 0.04 : ZB;
    ventana('fondo', 0.9, 2.5, y, y + 1.15, p, {vidrio: VID, marco: 0x77736d, nx: 2, ny: 1});
    ventana('fondo', 4.1, 5.7, y, y + 1.15, p, {vidrio: VID, marco: 0x77736d, nx: 2, ny: 1});
  }
  caja(0.9, 1.8, 0, 2.1, ZB, ZB + 0.05, 'metal', 0x6d706f);
  ventana('fondo', 3.8, 5.4, 1.1, 2.2, ZB, {vidrio: VID, marco: 0x77736d, nx: 2, ny: 1});
}
