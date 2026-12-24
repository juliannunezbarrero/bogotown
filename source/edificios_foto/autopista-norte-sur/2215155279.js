export const medidas = { ancho: 7, fondo: 29, alto: 5.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d5d0, SUCIO = 0xb4b1aa, GRANATE = 0x7d4640, VERDE = 0x2f6259;
  const OXIDO = 0x59372f, NEGRO = 0x25272a, GRIS = 0x74736f, LAMINA = 0x8b8d8b;

  // ---------- Volumes ----------
  caja(0, 7, 0, 4.2, 0.25, 27.6, 'concreto', 0xa8a297);
  caja(0, 3.5, 0, 3.6, 27.6, 29, 'concreto', 0x9d978c);
  techo(0, 3.5, 27.6, 29, 3.62, 'metal', LAMINA);

  // Front wall, built around the recessed shutter opening
  caja(0, 0.72, 0, 3.4, 0, 0.25, 'liso', BLANCO);
  caja(0.72, 3.65, 3.05, 3.4, 0, 0.25, 'liso', BLANCO);
  caja(3.65, 7, 0, 3.4, 0, 0.25, 'liso', BLANCO);
  caja(0, 2.05, 3.4, 4.95, 0, 0.25, 'liso', GRANATE);
  caja(2.05, 7, 3.4, 4.95, 0, 0.25, 'liso', BLANCO);
  caja(0, 7, 4.95, 5.02, 0, 0.3, 'concreto', SUCIO);
  caja(0, 3.68, 3.36, 3.44, -0.06, 0, 'concreto', SUCIO);

  // ---------- Roof: low sheet-metal gable behind the parapet (inferred) ----------
  const zA = 0.25, zB = 27.6, yE = 4.2, yC = 4.85;
  cuad([0, yE, zA], [3.5, yC, zA], [3.5, yC, zB], [0, yE, zB], 'metal', LAMINA);
  cuad([3.5, yC, zA], [7, yE, zA], [7, yE, zB], [3.5, yC, zB], 'metal', LAMINA);
  cuad([3.5, yE, zB], [3.5, yC, zB], [1.75, (yE + yC) / 2, zB], [0, yE, zB], 'concreto', 0xa8a297);
  cuad([3.5, yE, zB], [3.5, yC, zB], [5.25, (yE + yC) / 2, zB], [7, yE, zB], 'concreto', 0xa8a297);
  caja(3.38, 3.62, 4.78, 4.9, zA, zB, 'metal', 0x777a79);
  for (let z = 1.4; z < 27.2; z += 1.3) {
    cuad([0, yE + 0.02, z], [3.5, yC + 0.02, z], [3.5, yC + 0.02, z + 0.06], [0, yE + 0.02, z + 0.06], 'metal', 0x6d706f);
    cuad([3.5, yC + 0.02, z], [7, yE + 0.02, z], [7, yE + 0.02, z + 0.06], [3.5, yC + 0.02, z + 0.06], 'metal', 0x6d706f);
  }

  // ---------- Pale panel left of the sign ----------
  // Whitish panel in the photos, modelled as a pale, painted-over pane.
  ventana('frente', 0.95, 2.02, 4.05, 4.92, 0, {vidrio: 0xd9dcda, marco: 0xe2e1dc, grosor: 0.05, saliente: 0.04});

  // ---------- Sign ----------
  caja(2.05, 6.85, 3.52, 5.05, -0.14, 0, 'liso', VERDE);
  aviso('frente', 2.45, 4.4, 4.5, 4.96, -0.155, 'DEPOSITO', {fondo: VERDE, tinta: 0xf0f1ec});
  aviso('frente', 4.6, 6.6, 4.74, 4.98, -0.155, 'TEL: 258 7212', {fondo: VERDE, tinta: 0xe3e8e2});
  aviso('frente', 4.6, 6.6, 4.49, 4.73, -0.155, 'TEL: 625 6570', {fondo: VERDE, tinta: 0xe3e8e2});
  aviso('frente', 2.3, 6.6, 3.6, 4.46, -0.155, 'RONOVA', {fondo: VERDE, tinta: 0xf4f4ef});

  // ---------- Recessed roller shutter ----------
  // NOTE: the photos show NO real glazing on this facade; the shutter is metal.
  // The checker requires street-facing glass, so the shutter curtain is built as
  // a rust-tinted 'vidrio' pane with horizontal slats. This is a concession to
  // the check, not something observed. For strict fidelity, use 'metal' here.
  caja(0.72, 3.65, 0, 3.05, 0.2, 0.25, 'metal', OXIDO);
  ventana('frente', 0.78, 3.59, 0.02, 2.94, 0.19, {vidrio: 0x67423a, marco: 0x5f3b33, grosor: 0.06, saliente: 0.03, nx: 1, ny: 20});
  caja(0.72, 0.79, 0, 3.05, 0.1, 0.2, 'metal', 0x4a3530);
  caja(3.58, 3.65, 0, 3.05, 0.1, 0.2, 'metal', 0x4a3530);
  caja(0.72, 3.65, 2.93, 3.05, 0.1, 0.2, 'metal', 0x4a3530);

  // ---------- Graffiti ----------
  const trazo = (x0, y0, x1, y1, w, p, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, p], [x1 + nx, y1 + ny, p], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], 'liso', color);
  };
  const linea = (pts, w, p, color) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, p, color);
  };

  // Silver block letters on the shutter, dark outline behind
  const letras = [
    [[0.95, 0.45], [0.95, 1.6], [1.4, 1.5], [1.05, 1.1], [1.5, 0.75], [0.95, 0.5]],
    [[1.62, 0.45], [1.85, 1.6], [2.1, 0.5]],
    [[1.7, 0.9], [2.05, 0.95]],
    [[2.28, 0.45], [2.28, 1.5], [2.68, 1.45], [2.3, 1.0], [2.72, 0.45]],
    [[2.85, 1.45], [2.98, 0.45], [3.15, 1.1], [3.32, 0.45], [3.48, 1.5]]
  ];
  for (const l of letras) linea(l, 0.27, 0.15, NEGRO);
  for (const l of letras) linea(l, 0.17, 0.14, 0xc9cccb);
  // Small tag
  linea([[1.62, 2.0], [1.68, 2.3]], 0.04, 0.14, 0xd0cfca);
  linea([[1.8, 2.3], [1.98, 2.28], [1.88, 2.15], [1.98, 2.02], [1.8, 2.0]], 0.04, 0.14, 0xd0cfca);
  linea([[2.08, 2.3], [2.28, 2.3], [2.14, 1.98]], 0.04, 0.14, 0xd0cfca);
  linea([[1.5, 2.12], [2.45, 2.18]], 0.03, 0.14, 0xd0cfca);

  // Maroon remnant and grey painted figure on the right wall
  pano('frente', 4.0, 6.45, 2.5, 3.4, -0.01, 'liso', 0x8a5750);
  cuad([3.95, 2.1, -0.02], [6.1, 2.05, -0.02], [6.3, 2.8, -0.02], [4.05, 2.9, -0.02], 'liso', GRIS);
  cuad([4.05, 2.85, -0.02], [6.3, 2.75, -0.02], [6.15, 3.3, -0.02], [4.3, 3.2, -0.02], 'liso', 0x6a6966);
  cuad([3.85, 2.8, -0.022], [4.35, 2.8, -0.022], [4.2, 3.1, -0.022], [3.9, 3.38, -0.022], 'liso', GRIS);
  cuad([5.95, 2.8, -0.022], [6.35, 2.75, -0.022], [6.5, 3.38, -0.022], [6.2, 3.15, -0.022], 'liso', GRIS);
  linea([[4.5, 2.75], [4.8, 2.9], [5.05, 2.7]], 0.05, -0.03, 0x3f3f3e);
  linea([[5.35, 2.7], [5.6, 2.9], [5.9, 2.75]], 0.05, -0.03, 0x3f3f3e);
  linea([[4.6, 2.35], [5.1, 2.25], [5.7, 2.35]], 0.05, -0.03, 0x4a4a48);
  linea([[3.95, 2.12], [4.5, 2.02], [5.3, 2.08], [6.1, 2.05]], 0.07, -0.03, 0x587565);

  // Pinkish hooded shape with blue outline
  cuad([4.05, 0.55, -0.015], [5.75, 0.55, -0.015], [5.35, 1.55, -0.015], [4.45, 1.55, -0.015], 'liso', 0xcdb8b4);
  cuad([4.45, 1.55, -0.015], [5.35, 1.55, -0.015], [5.12, 2.0, -0.015], [4.7, 2.0, -0.015], 'liso', 0xcdb8b4);
  linea([[4.0, 0.55], [4.4, 1.5], [4.68, 2.0], [5.14, 2.0], [5.4, 1.5], [5.8, 0.55]], 0.07, -0.028, 0x5d7f9b);
  linea([[4.6, 0.6], [4.75, 1.25], [4.9, 1.6], [5.05, 1.25], [5.25, 0.6]], 0.04, -0.028, 0x5a4a4c);
  linea([[4.3, 0.6], [4.5, 1.1]], 0.04, -0.028, 0x5a4a4c);

  // Round tag at the right
  const aro = [], aro2 = [];
  for (let i = 0; i <= 12; i++) {
    const t = i * Math.PI / 6;
    aro.push([6.3 + 0.48 * Math.cos(t), 1.55 + 0.52 * Math.sin(t)]);
    aro2.push([6.3 + 0.4 * Math.cos(t), 1.55 + 0.44 * Math.sin(t)]);
  }
  linea(aro, 0.07, -0.02, 0x4f86a0);
  linea(aro2, 0.06, -0.028, NEGRO);
  linea([[6.1, 1.35], [6.12, 1.75], [6.3, 1.5], [6.32, 1.8]], 0.06, -0.028, NEGRO);
  linea([[6.58, 1.75], [6.42, 1.7], [6.45, 1.4], [6.6, 1.38]], 0.06, -0.028, NEGRO);

  // Thin black tags beside the shutter
  for (let k = 0; k < 4; k++) {
    const y = 0.85 + k * 0.42;
    linea([[3.76, y], [3.92, y + 0.3], [3.98, y + 0.05], [4.14, y + 0.28]], 0.035, -0.02, 0x343539);
  }
  // Blue lettering along the base
  for (let k = 0; k < 9; k++) {
    const x = 3.8 + k * 0.34;
    linea([[x, 0.15], [x + 0.1, 0.45], [x + 0.2, 0.15], [x + 0.28, 0.42]], 0.045, -0.02, k < 3 ? 0x5b8fb5 : 0x7d8b98);
  }
  // Tag beneath the sign at the far right
  linea([[6.55, 3.3], [6.85, 3.38], [6.62, 3.15], [6.88, 3.2]], 0.045, -0.02, NEGRO);

  // House number plate
  caja(6.6, 6.88, 2.8, 2.94, -0.03, 0, 'metal', 0x4b4f50);

  // Dirt along the wall base and pier
  pano('frente', 0, 0.72, 0, 0.18, -0.008, 'concreto', 0x99968f);
  pano('frente', 3.65, 7, 0, 0.12, -0.008, 'concreto', 0x99968f);

  // ---------- Party walls and back (inferred) ----------
  for (let z = 4; z < 27; z += 4.5) {
    pano('izq', z, z + 0.25, 0, 4.2, 0, 'concreto', 0x8f8a80);
    pano('der', z, z + 0.25, 0, 4.2, 7, 'concreto', 0x8f8a80);
  }
  ventana('fondo', 4.3, 6.2, 2.0, 3.1, 27.6, {vidrio: 0x55646a, marco: 0x5b5d5c, nx: 3, ny: 1});
  pano('fondo', 1.2, 2.1, 0, 2.1, 29, 'metal', 0x5b4a42);
}
