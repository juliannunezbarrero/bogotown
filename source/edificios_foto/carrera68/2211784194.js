export const medidas = { ancho: 8.2, fondo: 3.9, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x213f9a, CREMA = 0xcfc3a4, CREMA2 = 0xc6bb9e, JUNTA = 0x9f967e;
  const BORDE = 0x57544f, VID = 0x55636b, MARCO = 0x8d8f8c, CLARO = 0xc4c5c0;
  const ROJO = 0xa8392f, PANEL = 0xd3cdbd, CUB = 0x8b8982;
  const B = 3.82; // back wall plane

  // ---------- GROUND FLOOR ----------
  // blue split-face block wall at the left, rising beside the fascia
  caja(0, 0.9, 0, 3.8, 0, B, 'ladrillo', AZUL);
  caja(0.9, 4.1, 0, 2.7, 0, B, 'ladrillo', AZUL);
  caja(6.7, 8.2, 0, 2.7, 0, B, 'ladrillo', AZUL);
  // back of the recessed entrance
  caja(4.1, 6.7, 0, 2.7, 1.1, B, 'liso', CREMA2);
  // cream band and its parapet
  caja(0.9, 8.2, 2.7, 3.9, 0, B, 'liso', CREMA);
  caja(0.9, 8.2, 2.7, 4.1, -0.12, 0, 'liso', CREMA);
  caja(0.9, 8.2, 3.9, 4.1, 0, 0.15, 'liso', CREMA);
  techo(0.92, 8.18, 0.16, B - 0.02, 3.915, 'concreto', CUB);

  // entrance recess: floor, ceiling, pale metal jambs
  caja(4.1, 6.7, 0, 0.04, 0, 1.1, 'concreto', 0x85847f);
  caja(4.0, 4.16, 0, 2.7, -0.05, 0.12, 'metal', CLARO);
  caja(6.62, 6.78, 0, 2.7, -0.05, 0.12, 'metal', CLARO);
  caja(4.16, 6.62, 2.6, 2.7, -0.03, 0.12, 'metal', CLARO);
  // side walls of the recess: glazed on the left, plain on the right
  pano('der', 0.12, 1.1, 0.04, 2.7, 4.11, 'liso', 0x8f918e);
  ventana('der', 0.2, 1.02, 0.95, 2.5, 4.11, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04});
  pano('izq', 0.12, 1.1, 0.04, 2.7, 6.69, 'liso', 0xaaa99f);
  // glass doors
  ventana('frente', 4.25, 4.95, 0.95, 2.55, 1.1, {vidrio: VID, marco: MARCO, grosor: 0.06});
  pano('frente', 4.25, 4.95, 0.04, 0.95, 1.085, 'liso', 0x8f918e);
  ventana('frente', 5.0, 6.6, 0.05, 2.55, 1.1, {vidrio: 0x46545c, marco: 0xa7aaa8, grosor: 0.08, nx: 2});
  caja(5.66, 5.7, 0.9, 1.5, 0.98, 1.06, 'metal', 0xd2d3d0);
  caja(5.9, 5.94, 0.9, 1.5, 0.98, 1.06, 'metal', 0xd2d3d0);
  // small plaques by the door
  caja(6.86, 7.06, 1.75, 1.9, -0.02, 0, 'liso', 0xd8d4c8);
  caja(7.0, 7.2, 2.42, 2.56, -0.02, 0, 'liso', 0x3b7a5c);

  // ---------- MAIN SIGN ----------
  caja(1.15, 7.3, 2.95, 3.85, -0.17, -0.12, 'metal', 0xa9a699);
  pano('frente', 1.2, 7.25, 3.0, 3.8, -0.175, 'liso', PANEL);
  aviso('frente', 1.95, 4.1, 3.1, 3.7, -0.182, 'eurofarma', {fondo: PANEL, tinta: 0x24408f});
  aviso('frente', 4.35, 6.85, 3.06, 3.76, -0.182, 'Genfar', {fondo: PANEL, tinta: 0xb3262e});
  // striped globe logo
  function globo(cx, cy, r, p){
    const n = 9;
    for (let i = 0; i < n; i++){
      const a = -r + 2 * r * i / n, b = -r + 2 * r * (i + 1) / n;
      const m = (a + b) / 2, w = Math.sqrt(r * r - m * m);
      pano('frente', cx - w, cx + w, cy + a, cy + b, p, 'liso', i % 2 ? 0xd2ae3c : 0x213c86);
    }
  }
  globo(1.65, 3.4, 0.27, -0.185);
  // registered-mark dot
  caja(6.93, 7.07, 3.12, 3.26, -0.2, -0.17, 'liso', 0xb3262e);

  // ---------- UPPER FLOOR: LEFT WING ----------
  caja(0, 2.2, 3.8, 6.5, 2.4, B, 'liso', CREMA2);
  caja(0, 2.2, 6.5, 6.57, 2.34, B, 'metal', BORDE);
  ventana('frente', 0.5, 2.0, 4.25, 5.55, 2.4, {vidrio: VID, marco: MARCO, nx: 2});
  for (const y of [5.75, 6.12]) pano('frente', 0.32, 2.2, y, y + 0.02, 2.39, 'liso', JUNTA);
  caja(0.1, 0.3, 3.8, 6.5, 2.26, 2.4, 'metal', 0x2b2c2e);
  baranda('frente', 0.05, 2.15, 6.57, 2.5, {alto: 0.5, color: 0x77787a, cada: 0.7});

  // ---------- UPPER FLOOR: FACETED TOWER ----------
  const Y0 = 3.8, Y1 = 7.6, ZF = 1.3, ZR = 2.4;
  caja(3.4, 5.6, Y0, Y1, ZF, B, 'liso', CREMA);
  caja(2.2, 3.4, Y0, Y1, ZR, B, 'liso', CREMA);
  caja(5.6, 6.8, Y0, Y1, ZR, B, 'liso', CREMA);

  // oblique facet, with a helper to lay rectangles on it
  function faceta(ax, az, bx, bz){
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    const nx = uz, nz = -ux; // outward, towards the street
    return function(u0, u1, y0, y1, d, mat, col){
      const p = (u, y) => [ax + ux * u + nx * d, y, az + uz * u + nz * d];
      cuad(p(u0, y0), p(u1, y0), p(u1, y1), p(u0, y1), mat, col);
    };
  }
  const LF = Math.hypot(1.2, 1.1);
  const izq = faceta(2.2, ZR, 3.4, ZF);
  const der = faceta(5.6, ZF, 6.8, ZR);
  izq(0, LF, Y0, Y1, 0, 'liso', CREMA2);
  der(0, LF, Y0, Y1, 0, 'liso', CREMA2);
  // roofs over the two triangular corners
  cuad([2.2, Y1, ZR], [2.8, Y1, 1.85], [3.4, Y1, ZF], [3.4, Y1, ZR], 'concreto', CUB);
  cuad([5.6, Y1, ZF], [6.2, Y1, 1.85], [6.8, Y1, ZR], [5.6, Y1, ZR], 'concreto', CUB);
  techo(3.42, 5.58, ZF + 0.02, B - 0.02, Y1 + 0.01, 'concreto', CUB);

  // window on the left facet, two panes
  izq(0.1, LF - 0.04, 4.05, 6.3, 0.015, 'metal', MARCO);
  izq(0.17, 0.77, 4.12, 6.23, 0.03, 'vidrio', VID);
  izq(0.84, LF - 0.1, 4.12, 6.23, 0.03, 'vidrio', VID);
  // large front window
  ventana('frente', 3.45, 5.25, 4.05, 6.3, ZF, {vidrio: VID, marco: MARCO, grosor: 0.07});

  // panel joints
  for (const y of [6.45, 7.0]){
    izq(0, LF, y, y + 0.02, 0.01, 'liso', JUNTA);
  }
  pano('frente', 3.4, 5.6, 6.45, 6.47, ZF - 0.01, 'liso', JUNTA);
  for (const x of [4.13, 4.87]) pano('frente', x, x + 0.015, 6.47, 6.72, ZF - 0.01, 'liso', JUNTA);
  for (const y of [4.7, 5.6, 6.45]) der(0, LF, y, y + 0.02, 0.01, 'liso', JUNTA);
  der(LF / 2, LF / 2 + 0.02, Y0, Y1, 0.01, 'liso', JUNTA);
  izq(LF / 2, LF / 2 + 0.02, 6.3, Y1, 0.01, 'liso', JUNTA);

  // dark coping
  caja(3.4, 5.6, Y1 - 0.02, 7.68, ZF - 0.05, ZF + 0.08, 'metal', BORDE);
  izq(0, LF, Y1 - 0.05, 7.68, 0.03, 'metal', BORDE);
  der(0, LF, Y1 - 0.05, 7.68, 0.03, 'metal', BORDE);
  caja(2.2, 2.28, Y1, 7.68, ZR, B, 'metal', BORDE);
  caja(6.72, 6.8, Y1, 7.68, ZR, B, 'metal', BORDE);
  caja(2.28, 6.72, Y1, 7.68, B - 0.08, B, 'metal', BORDE);

  // tower logo
  globo(3.68, 6.98, 0.19, ZF - 0.03);
  aviso('frente', 3.9, 5.45, 6.77, 7.19, ZF - 0.02, 'eurofarma', {fondo: CREMA, tinta: 0x24408f});
  // security camera at the right corner
  caja(5.5, 5.55, 7.05, 7.1, ZF - 0.25, ZF, 'metal', 0xd9d9d5);
  caja(5.46, 5.6, 6.96, 7.06, ZF - 0.4, ZF - 0.15, 'metal', 0xe4e4e0);

  // ---------- UPPER FLOOR: RIGHT WING ----------
  caja(6.8, 8.2, 3.9, 6.3, 2.7, B, 'liso', CREMA2);
  caja(6.8, 8.2, 6.3, 6.37, 2.64, B, 'metal', ROJO);
  ventana('frente', 7.2, 8.05, 4.3, 5.1, 2.7, {vidrio: VID, marco: 0x6b6a66, nx: 2});
  for (const y of [5.3, 5.8]) pano('frente', 6.8, 8.2, y, y + 0.02, 2.69, 'liso', JUNTA);
  caja(6.9, 6.97, 3.9, 6.3, 2.6, 2.7, 'metal', ROJO);
  baranda('frente', 6.85, 8.15, 6.37, 2.8, {alto: 0.4, color: 0xa9a8a2, cada: 0.6});

  // ---------- BACK (inferred) ----------
  rejilla(0.3, 7.9, 4.5, 5.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0.05});
  ventana('fondo', 1.4, 3.4, 1.0, 2.3, B, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.0, 6.0, 0, 2.2, B, B + 0.04, 'metal', 0x6f7274);
}
