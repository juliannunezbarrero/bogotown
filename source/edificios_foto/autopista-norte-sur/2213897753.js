export const medidas = { ancho: 7.4, fondo: 18.1, alto: 10.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9e5b46, LADO = 0xa9684f, BANDA = 0x77625b, REMATE = 0xb9b6ae;
  const VID = 0x2b3136, MARCO = 0x1d1c1c, VERDE = 0x2f7a35, VERDE2 = 0x25602b;
  const X0 = 0.04, X1 = 7.36, F = -1.2, R = -0.6;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 2.8, 0.3, 11.8, 'ladrillo', LADO);
  caja(X0, X1, 2.8, 9.6, 0, 11.8, 'ladrillo', LADO);
  caja(X0, X1, 0, 8.6, 11.8, 18.0, 'ladrillo', LADO);

  // Third floor, overhanging the sidewalk
  caja(X0, X1, 6.85, 9.6, F, 0, 'ladrillo', LAD);
  // Second floor: projecting bays and recessed bays
  caja(X0, 1.77, 2.5, 6.85, F, 0, 'ladrillo', LAD);
  caja(5.8, X1, 2.5, 6.85, F, 0, 'ladrillo', LAD);
  caja(1.77, 5.8, 2.8, 6.85, R, 0, 'ladrillo', LAD);
  caja(3.1, 4.6, 2.72, 6.85, F, R, 'ladrillo', LAD);

  // ---------- Parapets and roof ----------
  caja(X0, X1, 9.6, 10.2, F, -1.0, 'ladrillo', BANDA);
  pano('frente', X0, X1, 9.4, 10.2, -1.225, 'ladrillo', BANDA);
  caja(0, 7.4, 10.2, 10.32, -1.28, -0.96, 'concreto', REMATE);
  for (const [a, b] of [[X0, 0.22], [7.18, X1]]) {
    caja(a, b, 9.6, 10.14, -1.0, 11.8, 'ladrillo', LADO);
    caja(a - 0.04, b + 0.04, 10.14, 10.2, -0.96, 11.8, 'metal', 0x9a9c9b);
    caja(a, b, 8.6, 8.95, 11.8, 18.0, 'ladrillo', LADO);
    caja(a - 0.04, b + 0.04, 8.95, 9.0, 11.8, 18.04, 'metal', 0x9a9c9b);
  }
  caja(0.22, 7.18, 9.6, 10.14, 11.62, 11.8, 'ladrillo', LADO);
  caja(0.22, 7.18, 8.6, 8.95, 17.82, 18.0, 'ladrillo', LADO);
  techo(0.22, 7.18, -1.0, 11.62, 9.62, 'concreto', 0x85827c);
  techo(0.22, 7.18, 11.8, 17.82, 8.62, 'concreto', 0x7c7a75);

  // ---------- Third-floor windows ----------
  for (const [a, b] of [[0.7, 3.1], [4.4, 6.75]]) {
    ventana('frente', a, b, 7.55, 9.05, F, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    caja(a, b, 8.7, 8.75, F - 0.05, F, 'metal', MARCO);
    caja(a - 0.05, b + 0.05, 7.47, 7.55, F - 0.06, F, 'ladrillo', 0x874b3a);
  }

  // ---------- Second-floor windows ----------
  const Y0 = 4.7, Y1 = 6.75;
  const op = (nx) => ({vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
  for (const [a, b, n] of [[0.63, 1.75, 2], [3.12, 4.58, 2], [5.82, 6.75, 2]]) {
    ventana('frente', a, b, Y0, Y1, F, op(n));
    caja(a, b, 5.38, 5.43, F - 0.05, F, 'metal', MARCO);
  }
  for (const [a, b] of [[1.83, 3.04], [4.66, 5.74]]) {
    ventana('frente', a, b, Y0, Y1, R, op(2));
    caja(a, b, 5.38, 5.43, R - 0.05, R, 'metal', MARCO);
  }
  // Glazed returns of the projecting bays
  ventana('der', -1.17, -0.66, Y0, Y1, 1.77, op(1));
  ventana('izq', -1.17, -0.66, Y0, Y1, 3.1, op(1));
  ventana('der', -1.17, -0.66, Y0, Y1, 4.6, op(1));
  ventana('izq', -1.17, -0.66, Y0, Y1, 5.8, op(1));

  // ---------- Ground floor ----------
  // Brick piers
  caja(X0, 0.18, 0, 2.8, 0, 0.3, 'ladrillo', LAD);
  caja(1.3, 1.77, 0, 2.8, 0, 0.3, 'ladrillo', LAD);
  caja(7.0, X1, 0, 2.8, 0, 0.3, 'ladrillo', LAD);
  // Green lintels
  caja(0.18, 1.3, 2.5, 2.8, 0.08, 0.3, 'liso', VERDE2);
  caja(1.77, 7.0, 2.62, 2.8, 0.08, 0.3, 'metal', VERDE2);

  // Left green door with barred glazing
  pano('frente', 0.18, 1.3, 0, 2.5, 0.28, 'liso', VERDE);
  ventana('frente', 0.28, 1.2, 0.95, 2.4, 0.28, {vidrio: 0x2c3a31, marco: VERDE2, grosor: 0.05, saliente: 0.05, nx: 4, ny: 4});
  caja(0.28, 1.2, 0.12, 0.82, 0.24, 0.3, 'metal', VERDE2);

  // Main shopfront: dark grille on the left
  ventana('frente', 1.77, 3.75, 0.05, 2.62, 0.3, {vidrio: 0x20262a, marco: 0x1f3b25, grosor: 0.07, saliente: 0.08, nx: 2, ny: 1});
  for (let i = 1; i < 14; i++) {
    const x = 1.77 + i * 1.98 / 14;
    caja(x - 0.012, x + 0.012, 0.05, 2.62, 0.2, 0.3, 'metal', 0x252b28);
  }
  for (const y of [0.7, 1.4, 2.1]) caja(1.8, 3.72, y, y + 0.04, 0.19, 0.3, 'metal', 0x252b28);

  // Green sheet gate with glazed top on the right
  ventana('frente', 3.75, 5.6, 1.9, 2.62, 0.3, {vidrio: 0x28332f, marco: VERDE2, grosor: 0.06, saliente: 0.08, nx: 4, ny: 1});
  pano('frente', 3.75, 5.6, 0, 1.9, 0.27, 'metal', VERDE);
  for (let i = 0; i <= 12; i++) {
    const x = 3.78 + i * 1.79 / 12;
    caja(x - 0.015, x + 0.015, 0.03, 1.9, 0.22, 0.3, 'metal', VERDE2);
  }
  caja(3.7, 3.8, 0, 2.62, 0.14, 0.3, 'metal', VERDE2);
  caja(3.75, 5.6, 0.95, 1.02, 0.21, 0.3, 'metal', VERDE2);
  pano('frente', 2.95, 3.2, 1.35, 1.65, 0.18, 'liso', 0xe4e2da);
  pano('frente', 4.75, 5.15, 1.55, 1.85, 0.2, 'liso', 0xd8dccf);

  // Green panel with graffiti
  caja(5.6, 7.0, 0, 2.62, 0.12, 0.3, 'liso', VERDE);
  caja(5.6, 5.68, 0, 2.62, 0.08, 0.3, 'metal', VERDE2);
  const trazo = (pts, g, z, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / L * g, ny = (bx - ax) / L * g;
      cuad([ax - nx, ay - ny, z], [bx - nx, by - ny, z], [bx + nx, by + ny, z], [ax + nx, ay + ny, z], 'liso', c);
    }
  };
  trazo([[6.75, 1.65], [6.4, 1.8], [6.1, 1.5], [6.25, 1.15], [6.65, 1.1], [6.7, 0.75], [6.35, 0.5], [6.0, 0.65]], 0.05, 0.1, 0xdfe3dc);
  trazo([[6.05, 1.0], [6.4, 1.35], [6.8, 1.3]], 0.03, 0.095, 0x1c2a1e);
  trazo([[1.68, 1.85], [1.42, 1.65], [1.62, 1.3], [1.42, 1.0], [1.64, 0.65], [1.42, 0.4]], 0.04, -0.02, 0xd9d3dc);
  trazo([[1.6, 1.7], [1.5, 1.5], [1.68, 1.15], [1.5, 0.8]], 0.025, -0.03, 0x6d4f95);

  // ---------- Small signs on the overhang ----------
  pano('frente', 6.35, 7.28, 2.55, 3.05, -1.225, 'liso', 0x7c211b);
  pano('frente', 6.42, 6.78, 2.6, 2.82, -1.235, 'liso', 0xc9502c);
  pano('frente', 6.85, 7.2, 2.78, 2.98, -1.235, 'liso', 0xe2c8a0);
  pano('frente', 6.85, 7.2, 2.62, 2.7, -1.235, 'liso', 0xd9a441);
  const carteles = [
    [-1.1, -0.72, 2.62, 3.12, 0x3a2d28], [-0.66, -0.28, 2.62, 3.12, 0x8c3a2a],
    [-0.22, 0.2, 2.62, 3.12, 0x4a4038], [-0.8, -0.42, 3.18, 3.62, 0xb59a6a],
    [-0.36, 0.04, 3.18, 3.55, 0x54453c]
  ];
  for (const [a, b, y0, y1, c] of carteles) {
    pano('der', a, b, y0, y1, 7.375, 'liso', c);
    pano('der', a + 0.07, b - 0.07, y0 + 0.2, y1 - 0.07, 7.385, 'liso', 0xc7b08a);
  }

  // Electrical box, conduit and lamp on the left bay
  caja(0.22, 0.42, 3.95, 4.2, -1.3, F, 'metal', 0x4a4743);
  caja(0.3, 0.33, 3.3, 3.95, -1.23, F, 'metal', 0x2c2a29);
  caja(0.18, 0.4, 3.22, 3.32, -1.36, F, 'metal', 0xcfcfca);

  // ---------- Left party wall: peeling paint ----------
  const manchas = [
    [0.3, 7.2, 0.5, 1.1], [0.9, 7.7, 0.4, 1.2], [1.5, 7.1, 0.6, 0.8], [1.9, 8.1, 0.35, 0.8],
    [2.5, 7.3, 0.5, 0.9], [3.1, 7.0, 0.7, 0.45], [3.6, 7.8, 0.3, 0.6], [4.4, 7.1, 0.5, 0.4],
    [0.5, 6.7, 0.8, 0.35], [2.1, 6.8, 0.6, 0.3], [5.3, 7.2, 0.4, 0.3]
  ];
  manchas.forEach(([z, y, w, h], i) => {
    const s = (i % 3) * 0.06;
    cuad([0.025, y + s, z], [0.025, y, z + w * 0.8], [0.025, y + h * 0.75, z + w], [0.025, y + h, z + w * 0.3], 'liso', i % 2 ? 0xcfc3b9 : 0xc2ab9d);
  });

  // Floor-slab lines on the right party wall
  for (const y of [3.75, 6.85]) caja(7.34, 7.385, y, y + 0.07, 0, 18.0, 'ladrillo', 0x8b503e);

  // ---------- Back facade (inferred) ----------
  for (const y of [3.7, 6.5]) {
    rejilla(0.6, 6.8, y, y + 1.4, 2, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 18.0, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  }
  pano('fondo', 1.0, 2.0, 0, 2.2, 18.02, 'metal', 0x4b4d4b);
  ventana('fondo', 3.6, 6.2, 1.0, 2.3, 18.0, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
}
