export const medidas = { ancho: 26.6, fondo: 20.3, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', B = 0x9f5d47, B2 = 0xa9614a, BD = 0x874b39;
  const N = 0x24272a, G = 0x3a464e, GC = 0xaebabd, V = 0x3d4c29, C = 0x9a948a;
  const T = 14.6;
  const FL = [1.1, 3.8, 6.5, 9.2, 11.9];
  const box = (a, b, c, d, e, f, col) => caja(a, b, c, d, e, f, L, col === undefined ? B : col);

  // ---------- MASSING ----------
  box(1.9, 26.1, 0, T, 3.5, 16);
  box(1.9, 20, 0, T, 15.9, 18.8);
  // front left block: cantilevered over the ground floor
  box(0.7, 8.8, 0, 3.8, 0.9, 4.8);
  box(0.7, 1.0, 0, 3.8, 0, 0.95);
  box(0.7, 8.8, 3.8, 11.9, 0, 4.8);
  box(0.7, 4.4, 11.9, T, 1.5, 4.8);
  box(0.7, 1.0, 11.9, T, 0, 1.55);
  box(4.4, 8.8, 11.9, T, 0, 4.8);
  // front right block
  box(11.5, 26.1, 0, 3.8, 0.9, 3.6);
  box(11.5, 26.1, 3.8, 11.9, 0, 3.6);
  box(11.5, 22.2, 11.9, T, 0, 3.6);
  box(22.2, 26.1, 11.9, T, 1.6, 3.6);
  // low wing at the right end
  box(26.05, 26.6, 0, 4.6, 1.5, 10);
  // left side: recesses, bay and rear tower
  box(1.7, 3, 0, T, 4.7, 7.3);
  box(0.8, 3, 0, T, 7.2, 10.6);
  box(1.2, 3, 0, T, 10.5, 13.6);
  box(0.7, 6, 0, T, 16.1, 20.3);

  // ---------- ROOF AND PARAPETS ----------
  techo(1.9, 26.0, 3.5, 15.9, T + 0.03, 'concreto', C);
  techo(1.9, 19.9, 15.9, 18.7, T + 0.03, 'concreto', C);
  techo(0.8, 8.7, 1.6, 3.5, T + 0.03, 'concreto', C);
  techo(11.6, 26, 1.7, 3.5, T + 0.03, 'concreto', C);
  techo(1.0, 4.4, 0.1, 1.5, 11.93, 'concreto', C);
  techo(22.2, 26.0, 0.1, 1.6, 11.93, 'concreto', C);
  const PY = 15.05;
  const par = (a, b, c, d) => box(a, b, T, PY, c, d, BD);
  par(0.7, 0.9, 0, 4.8);
  par(0.9, 4.4, 1.5, 1.7);
  par(4.4, 8.8, 0, 0.2);
  par(8.6, 8.8, 0.2, 3.5);
  par(8.8, 11.5, 3.5, 3.7);
  par(11.5, 22.2, 0, 0.2);
  par(11.5, 11.7, 0.2, 3.5);
  par(22.2, 26.1, 1.6, 1.8);
  par(25.9, 26.1, 1.8, 16);
  par(20, 25.9, 15.8, 16);
  par(6, 20, 18.6, 18.8);
  par(0.8, 1.0, 7.2, 10.6);
  par(1.2, 1.4, 10.6, 13.6);
  par(1.9, 2.1, 13.6, 16.1);
  par(1.7, 1.9, 4.8, 7.2);
  baranda('izq', 0.1, 4.7, PY, 0.8, { alto: 0.7, color: N, cada: 0.9 });
  baranda('frente', 0.9, 4.4, PY, 1.6, { alto: 0.7, color: N, cada: 0.9 });
  baranda('frente', 4.4, 8.7, PY, 0.1, { alto: 0.5, color: N, cada: 0.9 });
  baranda('frente', 22.3, 26, PY, 1.7, { alto: 0.7, color: N, cada: 0.9 });
  baranda('izq', 4.9, 7.1, PY, 1.8, { alto: 0.7, color: N, cada: 0.8 });

  // fifth-floor corner terraces
  box(1.0, 4.4, 11.9, 12.35, 0, 0.16);
  baranda('frente', 1.0, 4.4, 12.35, 0.08, { alto: 0.6, color: N, cada: 0.6 });
  box(22.2, 26.1, 11.9, 12.35, 0, 0.16);
  box(25.94, 26.1, 11.9, 12.35, 0.16, 1.6);
  baranda('frente', 22.25, 26.05, 12.35, 0.08, { alto: 0.6, color: N, cada: 0.6 });
  baranda('der', 0.1, 1.6, 12.35, 26.02, { alto: 0.6, color: N, cada: 0.6 });
  ventana('frente', 1.4, 4.0, 12.05, 14.1, 1.5, { vidrio: G, marco: N, nx: 3 });
  ventana('frente', 22.7, 25.7, 12.05, 14.1, 1.6, { vidrio: G, marco: N, nx: 3 });

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  for (let f = 1; f < 5; f++) {
    const y0 = FL[f] + 0.85, y1 = FL[f] + 2.2;
    const gv = f === 1 ? 0xa3aeb0 : GC;
    // left block
    if (f < 4) {
      ventana('frente', 0.95, 3.7, y0, y1, 0, { vidrio: gv, marco: N, nx: 3 });
      ventana('frente', 4.35, 5.05, y0, y1, 0, { vidrio: G, marco: N });
    }
    ventana('frente', 5.75, 8.74, y0, y1, 0, { vidrio: gv, marco: N, nx: 3 });
    ventana('der', 0.06, 1.1, y0, y1, 8.8, { vidrio: gv, marco: N });
    // recessed centre
    ventana('frente', 9.45, 10.75, y0, y1, 3.5, { vidrio: G, marco: N, nx: 2 });
    // right block
    ventana('frente', 11.56, 14.3, y0, y1, 0, { vidrio: gv, marco: N, nx: 3 });
    ventana('izq', 0.06, 1.3, y0, y1, 11.5, { vidrio: gv, marco: N });
    ventana('frente', 15.1, 15.8, y0, y1, 0, { vidrio: G, marco: N });
    ventana('frente', 16.7, 19.5, y0, y1, 0, { vidrio: gv, marco: N, nx: 3 });
    ventana('frente', 20.5, 21.2, y0, y1, 0, { vidrio: G, marco: N });
    if (f < 4) {
      const gr = f === 1 ? G : GC;
      ventana('frente', 22.7, 26.04, y0, y1, 0, { vidrio: gr, marco: N, nx: 3 });
      ventana('der', 0.06, 1.4, y0, y1, 26.1, { vidrio: gr, marco: N });
    }
  }
  // brick courses marking the cantilever and lintels
  for (const [a, b] of [[0.7, 8.8], [11.5, 26.1]]) {
    box(a, b, 3.8, 3.98, -0.03, 0.02, BD);
    for (let f = 1; f < 4; f++) box(a, b, FL[f] + 2.27, FL[f] + 2.45, -0.025, 0.02, BD);
  }

  // ---------- GROUND FLOOR, FRONT ----------
  const g0 = 1.75, g1 = 3.25;
  ventana('frente', 1.4, 3.7, g0, g1, 0.9, { vidrio: G, marco: N, nx: 3 });
  ventana('frente', 4.4, 5.1, g0, g1, 0.9, { vidrio: G, marco: N });
  ventana('frente', 5.8, 8.2, g0, g1, 0.9, { vidrio: G, marco: N, nx: 3 });
  ventana('frente', 13.6, 14.4, g0, g1, 0.9, { vidrio: 0x9fb0b8, marco: N });
  ventana('frente', 15.8, 18.1, g0, g1, 0.9, { vidrio: 0x8b9a9f, marco: N, nx: 3 });
  ventana('frente', 19.7, 20.5, g0, g1, 0.9, { vidrio: G, marco: N });
  ventana('frente', 22.5, 24.9, g0, g1, 0.9, { vidrio: G, marco: N, nx: 3 });

  // entrance: stairs, door, brick portico
  for (let i = 0; i < 6; i++) {
    const z = -0.7 + i * 0.34;
    box(8.8, 11.5, 0, 1.1 * (i + 1) / 6, z, i === 5 ? 3.5 : z + 0.36, i % 2 ? 0x8a4f40 : 0x925545);
  }
  ventana('frente', 9.2, 11.1, 1.12, 3.4, 3.5, { vidrio: 0x20282c, marco: N, nx: 4, ny: 2, grosor: 0.09 });
  box(8.75, 11.55, 3.55, 4.5, 0.2, 3.5);
  box(8.75, 11.55, 4.5, 4.6, 0.12, 3.5, BD);
  box(11.1, 11.55, 0, 3.6, 0.25, 0.95);
  baranda('izq', 0.95, 3.3, 1.1, 8.95, { alto: 0.9, color: N, cada: 0.5 });

  // raised garden strips, brick planters and hedges
  const jardin = (a, b) => {
    caja(a, b, 0, 0.9, -0.1, 0.95, 'concreto', 0x6d6a50);
    box(a, b, 0, 0.85, -0.75, -0.05, B2);
    box(a, b, 0.85, 0.95, -0.79, -0.03, BD);
    caja(a + 0.05, b - 0.05, 0.9, 1.6, -0.7, -0.08, 'liso', V);
  };
  jardin(0.7, 8.78);
  jardin(11.52, 26.55);
  box(0, 0.62, 0, 0.85, 0, 16, B2);
  box(0, 0.66, 0.85, 0.95, 0, 16, BD);
  caja(0.05, 0.6, 0.9, 1.6, 0.05, 15.9, 'liso', V);
  caja(0.55, 1.95, 0, 0.9, 4.8, 16.1, 'concreto', 0x6d6a50);
  cuad([0, 0, 0], [0.7, 0, -0.75], [0.7, 0.95, -0.75], [0, 0.95, 0], L, B2);
  cuad([0.05, 0.95, 0.02], [0.72, 0.95, -0.7], [0.72, 1.6, -0.7], [0.05, 1.6, 0.02], 'liso', V);
  cuad([0.05, 1.6, 0.05], [0.72, 1.6, -0.7], [0.72, 1.6, -0.3], [0.72, 1.6, 0.05], 'liso', V);
  // bench by the right garden wall
  caja(18.6, 21.6, 0.9, 1.35, 0.55, 0.88, 'liso', 0x3a2b24);

  // ---------- LEFT SIDE ----------
  for (let f = 0; f < 5; f++) {
    const y = FL[f];
    // tall windows with railings beside the blank front wall
    ventana('izq', 4.95, 7.0, y + 0.25, y + 2.25, 1.7, { vidrio: f ? G : 0x8d9291, marco: N, nx: 3 });
    // tall windows in the rear recess
    ventana('izq', 13.9, 15.8, y + (f ? 0.25 : 0.9), y + 2.25, 1.9, { vidrio: G, marco: N, nx: 2 });
    if (f) {
      baranda('izq', 4.95, 7.0, y + 0.2, 1.62, { alto: 0.8, color: N, cada: 0.3 });
      baranda('izq', 13.9, 15.8, y + 0.2, 1.82, { alto: 0.8, color: N, cada: 0.35 });
    }
    // bay with wrap-around corner window
    ventana('izq', 7.26, 9.8, y + 1.15, y + 2.15, 0.8, { vidrio: f % 2 ? G : 0x6f7d83, marco: N, nx: f ? 3 : 7 });
    ventana('frente', 0.86, 1.65, y + 1.15, y + 2.15, 7.2, { vidrio: G, marco: N });
    // small service windows
    ventana('izq', 11.9, 13.4, y + 1.2, y + 2.1, 1.2, { vidrio: f % 2 ? 0x88969b : G, marco: N, nx: 2 });
  }
  caja(1.08, 1.21, 0.8, 14.5, 11.1, 11.23, 'metal', 0x3b3230);

  // ---------- REAR AND RIGHT SIDE (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const y0 = FL[f] + 0.85, y1 = FL[f] + 2.2;
    ventana('fondo', 7, 9.4, y0, y1, 18.8, { vidrio: G, marco: N, nx: 3 });
    ventana('fondo', 10.6, 11.4, y0, y1, 18.8, { vidrio: G, marco: N });
    ventana('fondo', 12.6, 15, y0, y1, 18.8, { vidrio: G, marco: N, nx: 3 });
    ventana('fondo', 16.4, 18.8, y0, y1, 18.8, { vidrio: G, marco: N, nx: 3 });
    ventana('fondo', 21.4, 24.4, y0, y1, 16, { vidrio: G, marco: N, nx: 3 });
    ventana('fondo', 2.4, 4.2, y0, y1, 20.24, { vidrio: G, marco: N, nx: 2, saliente: 0.05 });
    if (f > 1) {
      ventana('der', 5, 6.2, y0, y1, 26.1, { vidrio: G, marco: N });
      ventana('der', 10.6, 12.6, y0, y1, 26.1, { vidrio: G, marco: N, nx: 2 });
    }
  }

  // ---------- PENTHOUSE: SLANTED GLAZING, RIGHT BLOCK ----------
  const X0 = 11.9, X1 = 21.6, Z0 = 1.0, Z1 = 2.7, Y0 = 15.2, Y1 = 17;
  caja(X0, X1, T, Y1, Z1, 9, 'liso', 0x6e5a50);
  caja(X0, X1, T, Y0, Z0, Z1, 'liso', N);
  inclinado(X0, X1, Y0, Z0, Y1, Z1, 'vidrio', 0x65757d);
  for (let i = 0; i <= 9; i++) {
    const x = X0 + (X1 - X0 - 0.09) * i / 9;
    inclinado(x, x + 0.09, Y0 + 0.03, Z0 - 0.02, Y1 + 0.03, Z1 - 0.02, 'metal', N);
  }
  for (const x of [X0, X1])
    cuad([x, Y0, Z0], [x, Y0, Z1], [x, Y1, Z1], [x, (Y0 + Y1) / 2, (Z0 + Z1) / 2], 'vidrio', 0x65757d);
  caja(X0 - 0.05, X1 + 0.05, Y1, Y1 + 0.1, Z1 - 0.08, 9.05, 'metal', N);
  ventana('izq', 2.8, 8.8, 15.1, 16.85, X0, { vidrio: 0x65757d, marco: N, nx: 6 });
  ventana('der', 2.8, 8.8, 15.1, 16.85, X1, { vidrio: 0x65757d, marco: N, nx: 6 });
  // small light-coloured attic above the entrance
  caja(8.9, 11.4, T, 16.6, 4.6, 8.5, 'liso', 0xc9c8c2);
  caja(8.8, 11.5, 16.6, 16.72, 4.45, 8.6, 'metal', N);
  ventana('frente', 9.0, 11.3, 15.1, 16.5, 4.6, { vidrio: GC, marco: N, nx: 3 });

  // ---------- GLAZED ROOF TERRACES, LEFT SIDE ----------
  caja(2.4, 5.6, T, 16.3, 7.5, 13.4, 'liso', 0x6e5a50);
  cuad([1.4, 15.0, 7.5], [1.4, 15.0, 13.4], [2.4, 16.3, 13.4], [2.4, 16.3, 7.5], 'vidrio', 0x71808a);
  caja(1.38, 2.4, T, 15.0, 7.5, 13.4, 'liso', N);
  for (let i = 0; i <= 6; i++) {
    const z = 7.5 + 5.82 * i / 6;
    cuad([1.38, 15.03, z], [1.38, 15.03, z + 0.08], [2.4, 16.34, z + 0.08], [2.4, 16.34, z], 'metal', N);
  }
  caja(0.95, 5.6, T, 16.1, 16.4, 20.05, 'vidrio', 0x71808a);
  caja(0.85, 5.7, 16.1, 16.2, 16.3, 20.15, 'metal', N);
  ventana('izq', 16.4, 20.05, T, 16.1, 0.95, { vidrio: 0x71808a, marco: N, nx: 5, ny: 2 });
  ventana('frente', 0.95, 5.6, T, 16.1, 16.4, { vidrio: 0x71808a, marco: N, nx: 5, ny: 2 });
  ventana('fondo', 0.95, 5.6, T, 16.1, 20.05, { vidrio: 0x71808a, marco: N, nx: 5, ny: 2 });

  // ---------- BRICK CHIMNEYS ----------
  const chimenea = (x, z) => {
    box(x, x + 1.0, T, 16.5, z, z + 1.0);
    box(x - 0.1, x + 1.1, 16.5, 16.65, z - 0.1, z + 1.1, BD);
    box(x - 0.2, x + 1.2, 16.65, 17.6, z - 0.2, z + 1.2);
    box(x - 0.15, x + 1.15, 17.6, 17.7, z - 0.15, z + 1.15, BD);
    for (let i = 0; i < 2; i++) {
      const o = 0.08 + i * 0.5;
      pano('frente', x + o, x + o + 0.32, 16.95, 17.3, z - 0.22, 'liso', 0x1d1715);
      pano('fondo', x + o, x + o + 0.32, 16.95, 17.3, z + 1.22, 'liso', 0x1d1715);
      pano('izq', z + o, z + o + 0.32, 16.95, 17.3, x - 0.22, 'liso', 0x1d1715);
      pano('der', z + o, z + o + 0.32, 16.95, 17.3, x + 1.22, 'liso', 0x1d1715);
    }
  };
  chimenea(1.5, 3.3);
  chimenea(2.6, 14.4);
}
