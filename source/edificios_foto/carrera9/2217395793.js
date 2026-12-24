export const medidas = { ancho: 6.3, fondo: 48.4, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0765c, BR2 = 0xa66d54, CO = 0x9b9c95, CO2 = 0x858780;
  const VI = 0x5f6d75, MA = 0xd2d3ce, MO = 0x4a4d4d, RO = 0x8d857b;
  const XR = 6.0, YB = 7.0;
  const h = x => 7.1 + 0.1 * x; // single-pitch roof, higher on the right

  // ---- Main volumes, following the stepped left outline ----
  const vols = [
    [1.5, 0, 2.5], [0.3, 2.5, 9.5], [1.4, 9.5, 14.6], [0.3, 14.6, 21.3],
    [1.4, 21.3, 26.5], [0.2, 26.5, 45.4], [1.3, 45.4, 48.4]
  ];
  for (const [x, z0, z1] of vols) caja(x, XR, 0, YB, z0, z1, 'ladrillo', BR);

  // oblique corners
  cuad([1.5, 0, 0], [0.3, 0, 2.5], [0.3, YB, 2.5], [1.5, YB, 0], 'ladrillo', BR);
  cuad([0.2, 0, 45.4], [1.3, 0, 48.4], [1.3, YB, 48.4], [0.2, YB, 45.4], 'ladrillo', BR);

  // top of the walls up to the sloping roof
  const pts = [
    [1.5, 0], [0.3, 2.5], [0.3, 9.5], [1.4, 9.5], [1.4, 14.6], [0.3, 14.6],
    [0.3, 21.3], [1.4, 21.3], [1.4, 26.5], [0.2, 26.5], [0.2, 45.4],
    [1.3, 48.4], [XR, 48.4], [XR, 0]
  ];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [b[0], h(b[0]), b[1]], [a[0], h(a[0]), a[1]], 'ladrillo', BR);
  }

  // roof planes: [left x at z0, left x at z1, z0, z1]
  const cub = [
    [1.5, 0.3, 0, 2.5], [0.3, 0.3, 2.5, 9.5], [1.4, 1.4, 9.5, 14.6], [0.3, 0.3, 14.6, 21.3],
    [1.4, 1.4, 21.3, 26.5], [0.2, 0.2, 26.5, 45.4], [0.2, 1.3, 45.4, 48.4]
  ];
  for (const [xa, xb, z0, z1] of cub) {
    cuad([xa, h(xa), z0], [XR, h(XR), z0], [XR, h(XR), z1], [xb, h(xb), z1], 'concreto', RO);
  }

  // thin sloping flashing on the front and back
  cuad([1.5, h(1.5) - 0.1, -0.02], [XR, h(XR) - 0.1, -0.02], [XR, h(XR) + 0.02, -0.02], [1.5, h(1.5) + 0.02, -0.02], 'concreto', CO2);
  cuad([1.3, h(1.3) - 0.1, 48.39], [XR, h(XR) - 0.1, 48.39], [XR, h(XR) + 0.02, 48.39], [1.3, h(1.3) + 0.02, 48.39], 'concreto', CO2);

  // concrete fascia along the right eave
  caja(5.85, 6.2, 7.22, 7.82, 0, 48.4, 'concreto', CO);
  // slim coping on the left eaves
  for (const [x, z0, z1] of vols.slice(1, 6)) caja(x - 0.05, x + 0.18, 7.04, 7.27, z0, z1, 'concreto', CO2);

  // ---- Chimneys ----
  const chD = [6.4, 13.3, 20.2, 27.1, 34.0, 40.9];
  for (const z of chD) {
    caja(5.35, 6.3, 0, 8.4, z, z + 1.25, 'ladrillo', BR2);
    caja(5.35, 6.3, 8.4, 8.5, z, z + 1.25, 'concreto', CO2);
  }
  const chI = [[0.2, 8.3], [0.22, 14.65], [0.2, 20.1], [0.08, 26.6], [0.08, 33.2], [0.08, 39.8]];
  for (const [x, z] of chI) {
    caja(x, x + 0.95, 0, 8.3, z, z + 1.15, 'ladrillo', BR2);
    caja(x, x + 0.95, 8.3, 8.4, z, z + 1.15, 'concreto', CO2);
  }

  // ---- Main facade: mostly blank brick, vertical window strip at the right ----
  pano('frente', 4.8, 5.5, 0, 6.35, -0.02, 'concreto', CO);
  ventana('frente', 4.85, 5.45, 4.3, 6.3, -0.02, {vidrio: VI, marco: MA, ny: 2});
  ventana('frente', 4.85, 5.45, 0.9, 2.4, -0.02, {vidrio: VI, marco: MA, ny: 2});
  pano('frente', 2.2, 2.9, 4.4, 6.45, -0.02, 'concreto', CO);
  ventana('frente', 2.25, 2.85, 5.1, 6.4, -0.02, {vidrio: VI, marco: MA});

  // ---- Right side: strip windows with concrete panels between chimneys ----
  const vertD = (a, b) => {
    pano('der', a, b, 0, 6.6, XR + 0.02, 'concreto', CO);
    ventana('der', a + 0.05, b - 0.05, 4.3, 6.5, XR + 0.02, {vidrio: VI, marco: MA, ny: 2});
    ventana('der', a + 0.05, b - 0.05, 0.9, 2.4, XR + 0.02, {vidrio: VI, marco: MA});
  };
  vertD(2.9, 3.8);
  for (const z of chD) {
    vertD(z + 1.4, z + 2.2);
    ventana('der', z + 3.6, z + 5.0, 4.4, 6.0, XR, {vidrio: VI, marco: MA, nx: 2});
    ventana('der', z + 3.6, z + 5.0, 1.0, 2.4, XR, {vidrio: VI, marco: MA, nx: 2});
  }

  // ---- Left side ----
  const parI = (a, b, x) => {
    ventana('izq', a, b, 4.2, 5.9, x, {vidrio: VI, marco: MA, nx: 2});
    ventana('izq', a, b, 1.0, 2.4, x, {vidrio: VI, marco: MA, nx: 2});
  };
  parI(3.2, 5.0, 0.3);
  parI(5.9, 7.5, 0.3);
  parI(16.6, 17.7, 0.3);
  parI(18.4, 19.5, 0.3);
  for (const z of [28.6, 35.2, 41.8]) {
    parI(z, z + 1.1, 0.2);
    parI(z + 1.9, z + 3.0, 0.2);
  }
  // recessed courts: vertical strip, entrance door and canopy
  for (const z of [9.5, 21.3]) {
    pano('izq', z + 0.4, z + 1.3, 0, 6.5, 1.38, 'concreto', CO);
    ventana('izq', z + 0.45, z + 1.25, 4.2, 6.4, 1.38, {vidrio: VI, marco: MA, ny: 2});
    ventana('izq', z + 0.45, z + 1.25, 0.9, 2.4, 1.38, {vidrio: VI, marco: MA});
    ventana('izq', z + 2.4, z + 4.0, 4.2, 5.9, 1.4, {vidrio: VI, marco: MA, nx: 2});
    caja(1.34, 1.42, 0, 2.2, z + 2.6, z + 3.6, 'liso', 0x5b4032);
    caja(0.7, 1.42, 2.4, 2.55, z + 2.2, z + 4.0, 'concreto', CO);
  }

  // ---- Back ----
  for (const [a, b] of [[1.9, 3.3], [4.1, 5.5]]) {
    ventana('fondo', a, b, 4.3, 5.9, 48.32 + 0.02, {vidrio: VI, marco: MO, nx: 2, saliente: 0.05});
    pano('fondo', a + 0.07, b - 0.07, 4.37, 5.83, 48.4, 'vidrio', VI);
    pano('fondo', a + 0.07, b - 0.07, 1.0, 2.3, 48.4, 'vidrio', VI);
  }
}
