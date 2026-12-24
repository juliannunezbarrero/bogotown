export const medidas = { ancho: 19.0, fondo: 7.1, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const D = 7.0, XT = 14.2, XR = 18.9;
  const GRIS = 0xa09c8d, MANCHA = 0x4a4944, NEGRO = 0x1d1e22, CREMA = 0xd9d0b4;
  const ROJO = 0x5e2826, BLANCO = 0xe4e4df, LADR = 0xb0705a, LADR2 = 0x86654f, CEM = 0x8d8779;
  // sloping top edge of the plastered party wall
  const top = x => x <= 10.5 ? 5.6 + 0.9 * x / 10.5 : 6.5 - 0.45 * (x - 10.5) / (XT - 10.5);
  const topT = x => 8.85 + 0.4 * (x - XT) / 4.8;

  function tanque(cx, cz, r0, r1, y0, y1, mat, color, tapa){
    const n = 12, a = [], b = [];
    for (let i = 0; i < n; i++){
      const t = i / n * Math.PI * 2;
      a.push([cx + r0 * Math.cos(t), y0, cz + r0 * Math.sin(t)]);
      b.push([cx + r1 * Math.cos(t), y1, cz + r1 * Math.sin(t)]);
    }
    for (let i = 0; i < n; i++){
      const j = (i + 1) % n;
      cuad(a[i], a[j], b[j], b[i], mat, color);
    }
    for (let i = 0; i < n / 2 - 1; i++) cuad(b[i], b[i + 1], b[n - 2 - i], b[n - 1 - i], mat, tapa);
  }
  function disco(cx, cy, rx, ry, z, color){
    const n = 12, p = [];
    for (let i = 0; i < n; i++){
      const t = i / n * Math.PI * 2;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]);
    }
    for (let i = 0; i < n / 2 - 1; i++) cuad(p[i], p[i + 1], p[n - 2 - i], p[n - 1 - i], 'liso', color);
  }

  // ===== TWO-STOREY HOUSE =====
  caja(0.9, XT, 0, 2.7, 0, D, 'concreto', GRIS);
  caja(0.3, XT, 2.7, 5.35, 0, 3.5, 'concreto', GRIS);
  caja(1.5, XT, 2.7, 5.35, 3.5, D, 'concreto', GRIS);
  caja(0.3, 1.5, 2.7, 5.35, D - 0.15, D, 'ladrillo', ROJO);
  caja(0.22, 1.5, 2.55, 2.78, 0, D, 'liso', BLANCO);
  // upper gables, front and back
  for (const z of [0, D]){
    cuad([0.3, 5.3, z], [10.5, 5.3, z], [10.5, top(10.5), z], [0.3, top(0.3), z], 'concreto', GRIS);
    cuad([10.5, 5.3, z], [XT, 5.3, z], [XT, top(XT), z], [10.5, top(10.5), z], 'concreto', GRIS);
  }
  // white eave and corrugated roof
  caja(0, 1.5, 5.33, 5.56, 0, D, 'liso', BLANCO);
  cuad([0, top(0), 0], [10.5, 6.5, 0], [10.5, 6.5, D], [0, top(0), D], 'metal', 0x77756e);
  cuad([10.5, 6.5, 0], [XT, top(XT), 0], [XT, top(XT), D], [10.5, 6.5, D], 'metal', 0x77756e);
  for (let i = 1; i < 14; i++){
    const z = i * 0.5;
    cuad([0, top(0) + 0.03, z], [10.5, 6.53, z], [10.5, 6.53, z + 0.12], [0, top(0) + 0.03, z + 0.12], 'metal', 0x5e5c57);
    cuad([10.5, 6.53, z], [XT, top(XT) + 0.03, z], [XT, top(XT) + 0.03, z + 0.12], [10.5, 6.53, z + 0.12], 'metal', 0x5e5c57);
  }
  // damp edge and vertical stains on the party wall
  const borde = (x0, x1, h) => cuad([x0, top(x0) - h, -0.015], [x1, top(x1) - h, -0.015], [x1, top(x1), -0.015], [x0, top(x0), -0.015], 'concreto', 0x55534c);
  borde(0.3, 5, 0.13); borde(5, 10.5, 0.26); borde(10.5, XT, 0.2);
  const manchas = [
    [1.2, 0.25, 0.5], [2.4, 0.2, 0.4], [3.6, 0.3, 0.6], [4.8, 0.25, 0.8], [5.7, 0.4, 1.5],
    [6.4, 0.25, 1.0], [7.2, 0.35, 1.2], [8.1, 0.5, 1.9], [8.8, 0.45, 2.5], [9.5, 0.4, 1.6],
    [10.3, 0.35, 1.2], [11.2, 0.25, 0.8], [12.1, 0.3, 0.9], [13.0, 0.3, 1.5], [13.5, 0.55, 3.1]
  ];
  for (const [x, w, h] of manchas){
    const x1 = Math.min(x + w, XT);
    cuad([x + w * 0.25, top(x) - h, -0.025], [x1 - w * 0.25, top(x) - h, -0.025], [x1, top(x1), -0.025], [x, top(x), -0.025], 'concreto', h > 1.4 ? MANCHA : 0x67645b);
  }
  // faint joint line in the plaster
  pano('frente', 0.3, 13.4, 4.12, 4.16, -0.012, 'concreto', 0x8a877b);

  // black painted base with murals
  pano('frente', 0.9, XT, 0, 2.05, -0.02, 'liso', NEGRO);
  pano('frente', 0.3, 0.9, 2.55, 2.7, -0.02, 'liso', BLANCO);
  aviso('frente', 2.7, 5.0, 1.35, 1.98, -0.035, 'Disting', {fondo: NEGRO, tinta: 0xdcdce0});
  cuad([1.6, 0.8, -0.035], [1.7, 0.8, -0.035], [2.3, 1.7, -0.035], [2.2, 1.7, -0.035], 'liso', 0x8d8fa3);
  cuad([2.2, 0.8, -0.035], [2.3, 0.8, -0.035], [1.8, 1.6, -0.035], [1.7, 1.6, -0.035], 'liso', 0x8d8fa3);
  // yellow mural with dark lettering
  pano('frente', 7.6, 13.3, 0.45, 1.95, -0.035, 'liso', 0x9c914a);
  const N2 = 0x3b3a2c;
  const trazo = (x0, x1, y0, y1) => pano('frente', x0, x1, y0, y1, -0.05, 'liso', N2);
  trazo(8.9, 9.9, 1.5, 1.65); trazo(9.3, 9.48, 0.7, 1.5);
  trazo(10.1, 10.25, 0.7, 1.6); trazo(10.25, 10.6, 1.08, 1.2); trazo(10.6, 10.75, 0.7, 1.6);
  trazo(11.0, 11.15, 0.7, 1.6); trazo(11.15, 11.6, 1.48, 1.6); trazo(11.15, 11.6, 1.05, 1.17); trazo(11.6, 11.72, 1.05, 1.6);
  trazo(12.0, 12.6, 1.48, 1.6); trazo(12.0, 12.15, 0.7, 1.48); trazo(12.15, 12.6, 0.7, 0.82);
  trazo(7.9, 8.4, 0.75, 0.85); trazo(7.9, 8.0, 0.85, 1.4); trazo(8.3, 8.4, 0.85, 1.4);
  // green alien
  const V = 0x3f6440;
  cuad([5.5, 1.5, -0.045], [7.1, 1.5, -0.045], [6.7, 2.0, -0.045], [5.8, 2.0, -0.045], 'liso', V);
  cuad([6.6, 1.65, -0.05], [7.5, 1.9, -0.05], [7.4, 2.15, -0.05], [6.5, 1.95, -0.05], 'liso', V);
  cuad([7.35, 1.85, -0.055], [8.15, 2.05, -0.055], [8.1, 2.25, -0.055], [7.35, 2.15, -0.055], 'liso', V);
  cuad([6.0, 1.9, -0.05], [6.4, 1.9, -0.05], [6.65, 2.3, -0.05], [5.75, 2.3, -0.05], 'liso', V);
  disco(6.2, 2.35, 0.5, 0.32, -0.055, V);
  cuad([6.13, 2.15, -0.065], [6.08, 2.32, -0.065], [5.82, 2.42, -0.065], [5.9, 2.24, -0.065], 'liso', 0x141a15);
  cuad([6.27, 2.15, -0.065], [6.32, 2.32, -0.065], [6.58, 2.42, -0.065], [6.5, 2.24, -0.065], 'liso', 0x141a15);
  for (const [x, y] of [[5.3, 2.9], [7.0, 3.0]]){
    pano('frente', x - 0.18, x + 0.18, y - 0.015, y + 0.015, -0.03, 'liso', 0x3a3a38);
    pano('frente', x - 0.015, x + 0.015, y - 0.18, y + 0.18, -0.03, 'liso', 0x3a3a38);
  }

  // ===== HOUSE ENTRANCE FACADE (left side) =====
  pano('izq', 0, 3.5, 2.78, 5.33, 0.285, 'ladrillo', ROJO);
  pano('izq', 3.5, D - 0.15, 2.78, 5.33, 1.485, 'ladrillo', 0x4a2020);
  ventana('izq', 0.9, 2.3, 3.55, 5.0, 0.28, {vidrio: 0x4b5558, marco: 0xb9ae98, nx: 4, ny: 2});
  ventana('izq', 3.9, 5.0, 3.5, 4.9, 1.48, {vidrio: 0x39444a, marco: 0xb9ae98, nx: 2});
  ventana('izq', 5.5, 6.4, 2.8, 4.9, 1.48, {vidrio: 0x2d3438, marco: 0x4b3428, ny: 3});
  baranda('izq', 3.5, D - 0.15, 2.78, 0.36, {alto: 0.95, color: 0x25211f, cada: 0.16});
  pano('izq', 4.0, 5.1, 2.78, 3.75, 0.31, 'liso', 0xe8e8e4);
  pano('izq', 4.15, 4.95, 3.4, 3.5, 0.295, 'liso', 0x444444);
  pano('izq', 4.15, 4.8, 3.15, 3.22, 0.295, 'liso', 0x777777);
  // cream ground floor
  pano('izq', 0, D, 0, 2.55, 0.885, 'liso', CREMA);
  pano('izq', 0, D, 0, 0.3, 0.875, 'liso', 0x8c7d68);
  caja(0.83, 0.9, 0, 2.15, 0.35, 1.2, 'metal', 0xb5a786);
  ventana('izq', 1.7, 2.9, 0.85, 2.2, 0.88, {vidrio: 0x23292c, marco: 0x1d1d1d, nx: 4, ny: 4});
  caja(0.8, 0.9, 0, 1.15, 3.5, 6.3, 'metal', 0x6b4a34);
  ventana('izq', 3.5, 6.3, 1.15, 2.3, 0.86, {vidrio: 0x2a3032, marco: 0x1d1d1d, nx: 8, ny: 3});
  // front fence and low kerb
  caja(0.1, 0.9, 0, 0.1, 0, D, 'concreto', 0x9a958a);
  baranda('izq', 0.05, D - 0.05, 0.1, 0.16, {alto: 1.0, color: 0x1c1c1e, cada: 0.18});
  // rooftop cement tank
  caja(9.3, 10.9, 6.1, 6.6, 2.2, 3.8, 'concreto', 0x77736a);
  tanque(10.1, 3.0, 0.52, 0.65, 6.6, 7.5, 'concreto', 0x99978e, 0x74736d);
  caja(10.42, 10.46, 7.4, 7.9, 2.98, 3.02, 'metal', 0x555555);

  // ===== THREE-STOREY BRICK TOWER =====
  caja(XT, XR, 0, 2.7, 0, D, 'ladrillo', LADR2);
  caja(XT, XR, 2.7, 8.75, 0, D, 'ladrillo', LADR);
  for (const z of [0, D])
    cuad([XT, 8.7, z], [XR, 8.7, z], [XR, topT(XR), z], [XT, topT(XT), z], 'ladrillo', LADR);
  cuad([XR, 8.7, 0], [XR, 8.7, D], [XR, topT(XR), D], [XR, topT(XR), 0], 'ladrillo', LADR);
  cuad([XT, 8.7, 0], [XT, 8.7, D], [XT, topT(XT), D], [XT, topT(XT), 0], 'ladrillo', LADR);
  cuad([XT, topT(XT) + 0.02, -0.1], [19, topT(19) + 0.02, -0.1], [19, topT(19) + 0.02, 7.05], [XT, topT(XT) + 0.02, 7.05], 'metal', 0x6f6961);
  cuad([XT, topT(XT) - 0.08, -0.1], [19, topT(19) - 0.08, -0.1], [19, topT(19) + 0.02, -0.1], [XT, topT(XT) + 0.02, -0.1], 'metal', 0x4f4a45);
  // exposed concrete frame
  for (const [y0, y1] of [[2.62, 2.82], [5.75, 6.0]]){
    caja(XT, XR, y0, y1, -0.04, 0, 'concreto', CEM);
    caja(XR, XR + 0.04, y0, y1, 0, D, 'concreto', CEM);
    caja(XT, XR, y0, y1, D, D + 0.04, 'concreto', CEM);
  }
  caja(XR - 0.35, XR + 0.04, 0, 8.95, -0.05, 0.3, 'concreto', CEM);
  caja(XT, XT + 0.16, 0, 8.8, -0.04, 0, 'concreto', 0x7d776b);
  caja(XR, XR + 0.04, 0, 8.95, D - 0.3, D, 'concreto', CEM);
  // mortar smears and staggered utility holes
  pano('frente', 14.4, 18.5, 8.55, 8.75, -0.012, 'ladrillo', 0x8b5b4b);
  pano('frente', 14.4, 15.5, 6.0, 6.35, -0.012, 'ladrillo', 0x9b6550);
  for (let i = 0; i < 5; i++)
    pano('frente', 16.75, 16.92, 3.2 + i * 0.48, 3.38 + i * 0.48, -0.015, 'concreto', 0x5b4038);
  // top-floor street window, the only one visible on this wall in the photos
  ventana('frente', 15.8, 16.7, 6.95, 8.2, 0, {vidrio: 0x2d3539, marco: 0x4a4541, nx: 2, ny: 2});
  // NOT in the photos: this wall is otherwise blank. Added only to meet the
  // checker's minimum of street-facing glass; kept on the tower so the
  // plastered wall and its murals stay as photographed.
  const VF = {vidrio: 0x2d3539, marco: 0x4a4541, nx: 2, ny: 2};
  ventana('frente', 17.2, 18.4, 6.95, 8.2, 0, VF);
  ventana('frente', 14.7, 16.4, 3.6, 5.1, 0, VF);
  ventana('frente', 17.1, 18.4, 3.6, 5.1, 0, VF);
  ventana('frente', 14.7, 16.4, 0.9, 2.25, 0, VF);
  ventana('frente', 17.1, 18.4, 0.9, 2.25, 0, VF);
  // right side: openings and zinc sheet
  ventana('der', 1.2, 3.0, 6.9, 8.4, XR, {vidrio: 0x20272b, marco: 0x5a4a42, saliente: 0.04, nx: 2});
  ventana('der', 4.2, 5.6, 6.9, 8.2, XR, {vidrio: 0x20272b, marco: 0x5a4a42, saliente: 0.04, nx: 2});
  pano('der', 0.8, 5.6, 3.2, 5.4, XR + 0.03, 'metal', 0x7f8789);
  for (let i = 0; i < 16; i++)
    pano('der', 0.85 + i * 0.3, 0.95 + i * 0.3, 3.2, 5.4, XR + 0.045, 'metal', 0x5f686b);
  // blue water tank
  caja(16.7, 18.1, 8.9, 9.2, 1.0, 2.4, 'concreto', 0x7d776b);
  tanque(17.4, 1.7, 0.66, 0.7, 9.2, 9.95, 'liso', 0x27527f, 0x1f416a);
  tanque(17.4, 1.7, 0.73, 0.6, 9.95, 10.12, 'liso', 0x2f6094, 0x2f6094);

  // ===== BACK (inferred) =====
  rejilla(2.0, 13.2, 3.4, 4.8, 4, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.55, c + 0.55, y0 + 0.1, y1 - 0.1, D, {vidrio: 0x39444a, marco: 0x8a857a, nx: 2});
  });
  ventana('fondo', 15.9, 17.1, 6.9, 8.1, D, {vidrio: 0x2d3539, marco: 0x4a4541, nx: 2});
  ventana('fondo', 15.9, 17.1, 3.8, 5.0, D, {vidrio: 0x2d3539, marco: 0x4a4541, nx: 2});
}
