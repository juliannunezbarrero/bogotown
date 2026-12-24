// Dollarcity: single-storey store set back at the end of the lot, with a raised sign block
// and the grey side wall (with its own sign) that runs out to the street on the left.
export const medidas = { ancho: 10, fondo: 20.2, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 12, G = 12.7, B = 20.2;
  const BEIGE = 0x9f978a, BEIGE2 = 0x8b8172, COL = 0xa39884, GRIS = 0x9b9a9d;
  const VERDE = 0x123a29, VERDE2 = 0x0c2b1f, AMAR = 0xf2c414, OSC = 0x2b2c2e;

  // ---------- Store massing ----------
  caja(0, 10, 0, 2.9, G, B, 'concreto', BEIGE);
  caja(0, 2.25, 2.9, 4.5, F, B, 'concreto', BEIGE);
  caja(2.25, 10, 2.9, 6.95, F, B, 'concreto', BEIGE);
  techo(0.2, 2.25, F + 0.2, B - 0.2, 4.52, 'concreto', 0x77756f);
  techo(2.45, 9.8, F + 0.2, B - 0.2, 6.97, 'concreto', 0x74726d);

  // Parapets
  caja(0, 2.25, 4.5, 4.8, F, F + 0.2, 'concreto', BEIGE);
  caja(0, 0.2, 4.5, 4.8, F + 0.2, B, 'concreto', BEIGE);
  caja(0.2, 2.25, 4.5, 4.8, B - 0.2, B, 'concreto', BEIGE);
  caja(2.25, 10, 6.95, 7.2, F, F + 0.2, 'concreto', BEIGE);
  caja(2.25, 10, 6.95, 7.2, B - 0.2, B, 'concreto', BEIGE);
  caja(2.25, 2.45, 6.95, 7.2, F + 0.2, B - 0.2, 'concreto', BEIGE);
  caja(9.8, 10, 6.95, 7.2, F + 0.2, B - 0.2, 'concreto', BEIGE);

  // Continuous fascia over the shopfront
  caja(0, 10, 2.9, 3.42, F - 0.14, F, 'liso', BEIGE2);
  caja(0, 10, 3.42, 3.48, F - 0.18, F, 'metal', 0x5e574c);

  // Panel joints
  for (let i = 1; i < 6; i++) {
    const x = 2.25 + i * 7.75 / 6;
    pano('frente', x - 0.012, x + 0.012, 5.95, 7.18, F - 0.01, 'liso', 0x7d766b);
  }
  pano('frente', 1.4, 1.425, 3.5, 4.78, F - 0.01, 'liso', 0x7d766b);
  pano('frente', 0.6, 2.25, 4.1, 4.125, F - 0.01, 'liso', 0x7d766b);
  for (let i = 1; i < 5; i++) {
    const z = F + i * (B - F) / 5;
    pano('der', z - 0.012, z + 0.012, 0, 7.18, 10, 'liso', 0x7d766b);
    pano('izq', z - 0.012, z + 0.012, 4.8, 7.18, 2.24, 'liso', 0x7d766b);
  }

  // ---------- Main sign: ribbed dark green panel ----------
  caja(2.5, 9.7, 3.48, 5.85, F - 0.16, F, 'metal', VERDE);
  for (let i = 0; i <= 30; i++) {
    const x = 2.52 + i * 7.1 / 30;
    caja(x, x + 0.06, 3.48, 5.85, F - 0.2, F - 0.16, 'metal', VERDE2);
  }
  aviso('frente', 2.68, 9.52, 3.9, 5.5, F - 0.22, 'Dollarcity', {fondo: VERDE, tinta: AMAR});
  // Floodlights on the parapet
  for (const x of [2.6, 6.1, 9.6]) {
    caja(x - 0.03, x + 0.03, 6.98, 7.04, F - 0.3, F, 'metal', OSC);
    caja(x - 0.11, x + 0.11, 6.92, 7.08, F - 0.4, F - 0.28, 'metal', OSC);
  }

  // ---------- Recessed shopfront ----------
  const cols = [[0.6, 0.78], [2.02, 2.5], [4.55, 5.0], [7.1, 7.6], [9.55, 10]];
  for (const c of cols) {
    caja(c[0], c[1], 0, 2.9, F, G, 'liso', COL);
    caja(c[0], c[1], 0, 0.18, F - 0.02, F, 'liso', 0x6d6558);
  }
  const bahias = [[0.78, 2.02], [2.5, 4.55], [5.0, 7.1]];
  for (const b of bahias) {
    caja(b[0], b[1], 0, 0.3, G - 0.15, G, 'liso', 0x5f594f);
    ventana('frente', b[0], b[1], 0.3, 2.88, G, {vidrio: 0x34424a, marco: 0x3a3a3a, nx: 2, ny: 1});
  }

  const PZ = 12.61;
  function lamina(a0, a1, color) {
    caja(a0, a1, 0.42, 2.62, PZ, G, 'liso', color);
  }
  function disco(cx, cy, rx, ry, color, capa) {
    const z = PZ - 0.006 * capa, n = 5;
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1);
      const h0 = cy + ry * Math.sin(t0), h1 = cy + ry * Math.sin(t1);
      cuad([cx - w0, h0, z], [cx + w0, h0, z], [cx + w1, h1, z], [cx - w1, h1, z], 'liso', color);
    }
  }
  function torso(cx, w, y1, color, capa) {
    const z = PZ - 0.006 * capa;
    cuad([cx - w, 0.44, z], [cx + w, 0.44, z], [cx + w * 0.55, y1, z], [cx - w * 0.55, y1, z], 'liso', color);
  }
  // Poster 1: woman in red
  lamina(0.88, 1.92, 0xb9aaa6);
  disco(1.45, 1.92, 0.33, 0.42, 0x2d1d18, 1);
  torso(1.42, 0.45, 1.6, 0xb5252d, 2);
  disco(1.42, 1.9, 0.19, 0.27, 0xc58e70, 3);
  pano('frente', 1.33, 1.51, 1.76, 1.81, PZ - 0.024, 'liso', 0xf4eeee);
  // Poster 2: woman with phone, green top
  lamina(2.6, 4.45, 0x9b9da8);
  disco(3.55, 1.8, 0.48, 0.62, 0x35221b, 1);
  torso(3.55, 0.65, 1.45, 0x49a878, 2);
  disco(3.55, 1.88, 0.24, 0.33, 0xb97f60, 3);
  pano('frente', 3.44, 3.66, 1.71, 1.77, PZ - 0.024, 'liso', 0xf4eeee);
  pano('frente', 2.98, 3.17, 1.72, 2.08, PZ - 0.024, 'liso', 0xc92f45);
  cuad([2.72, 0.9, PZ - 0.018], [2.92, 0.82, PZ - 0.018], [3.16, 1.72, PZ - 0.018], [3.01, 1.76, PZ - 0.018], 'liso', 0xb97f60);
  // Poster 3: couple in yellow and orange
  lamina(5.1, 7.0, 0xb5a9a0);
  disco(5.65, 2.0, 0.3, 0.38, 0x2b1b16, 1);
  disco(6.45, 1.95, 0.38, 0.45, 0x2b1b16, 1);
  torso(5.65, 0.5, 1.62, 0xe3b02c, 2);
  torso(6.45, 0.5, 1.55, 0xd96827, 3);
  disco(5.65, 1.94, 0.19, 0.27, 0x94603f, 4);
  disco(6.45, 1.88, 0.2, 0.28, 0x885537, 4);
  pano('frente', 5.57, 5.73, 1.8, 1.85, PZ - 0.03, 'liso', 0xf4eeee);
  pano('frente', 6.37, 6.53, 1.74, 1.79, PZ - 0.03, 'liso', 0xf4eeee);
  pano('frente', 5.85, 6.25, 0.8, 1.15, PZ - 0.03, 'liso', 0x39788c);

  // Entrance: glazed doors with transom
  ventana('frente', 7.6, 9.55, 2.35, 2.88, G, {vidrio: 0x56636a, marco: 0x3a3a3a, nx: 2});
  ventana('frente', 7.6, 8.575, 0.03, 2.35, G, {vidrio: 0x2a3439, marco: 0x3a3a3a, nx: 2});
  ventana('frente', 8.575, 9.55, 0.03, 2.35, G, {vidrio: 0x2a3439, marco: 0x3a3a3a, nx: 2});
  caja(8.46, 8.5, 0.9, 1.4, G - 0.12, G, 'metal', 0xc4c4c4);
  caja(8.65, 8.69, 0.9, 1.4, G - 0.12, G, 'metal', 0xc4c4c4);

  // ---------- Left side wall running to the street ----------
  caja(0, 0.6, 0, 4.1, 0, G, 'concreto', GRIS);
  caja(0, 0.66, 4.1, 4.2, 0, F, 'metal', 0x4b4d50);
  caja(0, 0.9, 0, 4.1, 0, 0.35, 'concreto', 0xa6a5a7);
  caja(0, 0.95, 4.1, 4.22, 0, 0.4, 'concreto', 0x858487);
  caja(0.6, 0.64, 0, 0.25, 0.35, F, 'concreto', 0x7d7c7e);
  // Utility meter cabinets
  for (const x of [0.14, 0.48]) {
    caja(x, x + 0.3, 1.05, 1.75, -0.06, 0, 'metal', 0x77797a);
    pano('frente', x + 0.05, x + 0.25, 1.42, 1.65, -0.07, 'liso', 0x3c4144);
  }
  // Side sign
  caja(0.6, 0.68, 1.15, 3.35, 1.1, 11.2, 'metal', VERDE);
  aviso('der', 1.3, 11.0, 1.3, 3.2, 0.7, 'Dollarcity', {fondo: VERDE, tinta: AMAR});
  // Posts and wires on top of the wall
  for (let i = 0; i <= 8; i++) {
    const z = 0.5 + i * 1.4;
    caja(0.28, 0.32, 4.2, 4.7, z, z + 0.04, 'metal', OSC);
  }
  for (const y of [4.4, 4.65]) caja(0.29, 0.31, y, y + 0.02, 0.5, F, 'metal', OSC);

  // ---------- Dark canopy above the left wing ----------
  caja(0.25, 2.25, 4.5, 5.2, 14.3, 18, 'liso', 0x615b55);
  caja(0.05, 2.25, 5.2, 5.38, 13.4, 18.3, 'metal', 0x3a332f);
  for (const x of [0.25, 2.1]) caja(x, x + 0.08, 4.5, 5.2, 13.5, 13.58, 'metal', 0x3a332f);
  ventana('frente', 0.5, 2.0, 4.65, 5.12, 14.3, {vidrio: 0x3b474d, marco: OSC, nx: 3});

  // ---------- Roof details, low behind the parapet ----------
  for (const x of [3.4, 6.6]) {
    caja(x, x + 1.4, 6.95, 7.17, 15.2, 16.5, 'metal', 0xa7aaab);
    rejilla(x + 0.1, x + 1.3, 15.3, 16.4, 4, 1, (a0, a1, z0, z1) => {
      techo(a0, a1, z0, z1, 7.18, 'metal', 0x54585a);
    }, {margenX: 0.04, margenY: 0.04});
  }

  // ---------- Inferred back ----------
  pano('fondo', 1.0, 2.1, 0.02, 2.2, B, 'metal', 0x5c6164);
  pano('fondo', 6.6, 9.2, 0.02, 2.7, B, 'metal', 0x7c8082);
  for (let i = 1; i < 9; i++) pano('fondo', 6.6, 9.2, i * 0.3, i * 0.3 + 0.025, B, 'metal', 0x55595b);
}
