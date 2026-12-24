export const medidas = { ancho: 6.9, fondo: 9.5, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d8, SUCIO = 0xb9b8b4, LAD = 0xb87553, LAD2 = 0xa8654a;
  const CONC = 0xa89d90, GRIS = 0x8b8d8e, VID = 0x3c4448, MARCO = 0x5b4a40, OSC = 0x4a4744;
  const X0 = 0.4, XR = 6.8, H = 10;

  // ---------- Massing (side patio notch at z 3.5..5) ----------
  caja(X0, 5.7, 0, H, 0, 3.5, 'ladrillo', LAD);
  caja(5.7, XR, 0, H, 0.45, 3.5, 'ladrillo', LAD2);
  caja(X0, 4.8, 0, H, 3.5, 5, 'ladrillo', LAD);
  caja(X0, XR, 0, H, 5, 9.5, 'ladrillo', LAD);

  // ---------- Main street face: exposed brick with concrete frame ----------
  const c = 0.05;
  caja(X0, 0.62, 0, H, -c, 0.05, 'concreto', CONC);
  caja(3.1, 3.34, 0, H, -c, 0.05, 'concreto', CONC);
  caja(5.46, 5.7, 0, H, -c, 0.05, 'concreto', CONC);
  for (const y of [2.55, 5.15, 7.75]) {
    caja(X0, 5.7, y, y + 0.22, -0.04, 0.05, 'concreto', CONC);
    caja(5.7, XR, y, y + 0.22, 0.41, 0.5, 'concreto', CONC);
  }
  caja(X0, 5.7, 9.82, H, -0.04, 0.05, 'concreto', CONC);
  // greyish block and mortar patch
  pano('frente', 0.62, 3.1, 3.45, 5.15, -0.015, 'ladrillo', 0xa59786);
  pano('frente', 0.62, 3.1, 3.3, 3.5, -0.025, 'concreto', 0xb9afa2);
  // brick tone variation
  pano('frente', 3.34, 5.46, 5.37, 7.75, -0.015, 'ladrillo', 0xc07c58);
  pano('frente', 0.62, 3.1, 0, 2.55, -0.015, 'ladrillo', 0xa5674d);
  pano('frente', 3.34, 5.46, 2.77, 5.15, -0.015, 'ladrillo', 0xb27a5e);
  // small high window
  ventana('frente', 0.95, 2.25, 8.95, 9.72, 0, {vidrio: 0x56626a, marco: 0xb5b5b0, nx: 3, ny: 1});
  // recessed bay windows
  ventana('frente', 5.88, 6.6, 6.55, 7.6, 0.45, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 5.88, 6.6, 3.9, 4.95, 0.45, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 5.88, 6.6, 1.3, 2.35, 0.45, {vidrio: VID, marco: OSC, nx: 2, ny: 1});

  // ---------- Left face: white rendered window facade ----------
  const w = X0 - 0.06;
  caja(w, X0 + 0.02, 0, 7.85, 0, 9.5, 'liso', BLANCO);
  // white parapet band under the top-floor gallery
  caja(w - 0.1, X0 + 0.02, 7.55, 8.45, 1.35, 9.5, 'liso', 0xe2e2e0);
  pano('izq', 1.35, 9.5, 8.45, H, X0 - 0.02, 'liso', 0x8d8b88);
  // storey ledges
  for (const y of [2.55, 5.12]) {
    caja(w - 0.1, w + 0.02, y, y + 0.2, 0, 9.5, 'liso', SUCIO);
  }
  // weathered base
  caja(w - 0.03, w + 0.02, 0, 0.35, 0, 9.5, 'concreto', 0x8f8d88);

  const fila = (y0, y1, lista) => {
    for (const [a, b, nx, ny, v] of lista) {
      ventana('izq', a, b, y0, y1, w, {vidrio: v, marco: MARCO, nx, ny});
      caja(w - 0.09, w + 0.02, y0 - 0.1, y0 - 0.02, a - 0.06, b + 0.06, 'concreto', SUCIO);
    }
  };
  fila(5.95, 7.25, [[0.45, 4.0, 5, 1, 0x596064], [5.2, 7.0, 3, 1, 0x4c5356], [7.6, 9.1, 2, 1, 0x6b5442]]);
  fila(3.3, 4.75, [[1.9, 4.2, 3, 1, 0x4c5356], [5.45, 6.1, 1, 1, VID], [7.3, 9.0, 3, 1, 0x555c60]]);
  fila(0.6, 2.2, [[2.1, 4.3, 4, 1, VID], [6.2, 8.2, 4, 1, 0x4c5356]]);
  // entrance door
  caja(w - 0.04, w + 0.02, 0, 2.2, 4.75, 5.7, 'metal', 0x4b4038);
  ventana('izq', 4.87, 5.58, 1.4, 2.08, w - 0.04, {vidrio: VID, marco: 0x4b4038, grosor: 0.05, saliente: 0.03, nx: 2, ny: 1});

  // top-floor glazed gallery
  const gal = [[1.5, 2.8, 0x4b5052], [2.95, 4.3, 0x5e4a3c], [4.45, 5.9, 0x474d50], [6.05, 7.5, 0x6d7376], [7.65, 9.3, 0x7b8183]];
  for (const [a, b, v] of gal) {
    ventana('izq', a, b, 8.5, 9.75, X0 - 0.02, {vidrio: v, marco: MARCO, nx: 2, ny: 1});
  }
  for (const z of [1.35, 4.32, 7.52, 9.38]) {
    caja(X0 - 0.12, X0 + 0.02, 8.4, H, z, z + 0.12, 'liso', SUCIO);
  }
  // corner downpipe
  caja(w - 0.09, w + 0.01, 0, 9.95, 0.06, 0.16, 'metal', 0x55585a);

  // ---------- Right face and side patio ----------
  for (const y of [2.55, 5.15, 7.75]) {
    caja(XR - 0.05, XR + 0.03, y, y + 0.22, 0.45, 3.5, 'concreto', CONC);
    caja(XR - 0.05, XR + 0.03, y, y + 0.22, 5, 9.5, 'concreto', CONC);
  }
  for (const z of [0.45, 3.28, 5, 9.26]) {
    caja(XR - 0.05, XR + 0.03, 0, H, z, z + 0.22, 'concreto', CONC);
  }
  for (let i = 0; i < 4; i++) {
    const y = 1.0 + i * 2.58;
    ventana('der', 3.8, 4.7, y, y + 1.1, 4.8, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  }

  // ---------- Back: plain grey render ----------
  pano('fondo', X0, XR, 0, H, 9.5 - 0.0 + 0.01, 'liso', 0xa5a6a5);
  for (let i = 1; i < 4; i++) {
    const y = 0.8 + i * 2.58;
    ventana('fondo', 1.3, 2.7, y, y + 1.2, 9.5, {vidrio: VID, marco: OSC, saliente: 0.03, nx: 2, ny: 1});
    ventana('fondo', 4.4, 5.8, y, y + 1.2, 9.5, {vidrio: VID, marco: OSC, saliente: 0.03, nx: 2, ny: 1});
  }

  // ---------- Low-pitched corrugated metal roof ----------
  const yr = z => 10.08 + 0.042 * z;
  const tonos = [0x9b9fa1, 0x878b8d, 0xa9acac, 0x8f9191];
  const chapas = (x0, x1, z0, z1, n, k) => {
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      inclinado(x0 + i * d, x0 + (i + 1) * d, yr(z0), z0, yr(z1), z1, 'metal', tonos[(i + k) % 4]);
    }
  };
  chapas(0.15, 5.8, -0.15, 3.5, 8, 0);
  chapas(5.8, 6.85, 0.35, 3.5, 2, 1);
  chapas(0.15, 4.85, 3.5, 5, 7, 2);
  chapas(0.15, 6.85, 5, 9.5, 9, 1);

  // closures between wall heads and roof sheets
  const lado = (x, z0, z1, col) =>
    cuad([x, H - 0.02, z0], [x, H - 0.02, z1], [x, yr(z1), z1], [x, yr(z0), z0], 'liso', col);
  lado(X0, 0, 9.5, SUCIO);
  lado(XR, 0.45, 3.5, CONC);
  lado(4.8, 3.5, 5, CONC);
  lado(XR, 5, 9.5, CONC);
  pano('frente', X0, 5.7, H - 0.02, yr(0), 0, 'concreto', CONC);
  pano('frente', 5.7, XR, H - 0.02, yr(0.45), 0.45, 'concreto', CONC);
  pano('fondo', 4.8, XR, H - 0.02, yr(3.5), 3.5, 'concreto', CONC);
  pano('frente', 4.8, XR, H - 0.02, yr(5), 5, 'concreto', CONC);
  pano('fondo', X0, XR, H - 0.02, yr(9.5), 9.5, 'concreto', GRIS);

  // pale sheet edges / gutter along the street and left eaves
  caja(0.15, 5.8, 9.98, 10.09, -0.17, 0.02, 'metal', 0xc3c5c4);
  cuad([0.15, yr(-0.15) - 0.1, -0.15], [0.15, yr(9.5) - 0.1, 9.5], [0.15, yr(9.5), 9.5], [0.15, yr(-0.15), -0.15], 'metal', 0xc3c5c4);
  cuad([0.15, yr(0) - 0.1, 0], [X0, yr(0) - 0.1, 0], [X0, yr(9.5) - 0.1, 9.5], [0.15, yr(9.5) - 0.1, 9.5], 'metal', 0x777a7b);
}
