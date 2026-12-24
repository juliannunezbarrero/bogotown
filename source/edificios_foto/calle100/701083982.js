export const medidas = { ancho: 42.7, fondo: 41.0, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e2de, PIZARRA = 0x3d444b, JUNTA = 0x2c3238, GRIS = 0x8b8e8e;
  const VIDRIO = 0x9dbab5, MARCO = 0xc9cecb, OSCURO = 0x2f3a40, CUBIERTA = 0x8f9496;

  // vertical walls following a closed outline of [x, z] points
  function muros(pts, y0, y1, mat, col){
    for (let i = 0; i < pts.length; i++){
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  }
  function losa(a, b, c, d, y, mat, col){
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
  }

  // ---------- main showroom ----------
  const P = 0.7; // white wall, recessed under the slate fascia
  const cuerpo = [[0.3, P], [42.3, P], [39.9, 18.6], [0.3, 18.6]];
  const banda = [[0, 0], [42.7, 0], [40.3, 18.6], [0, 18.6]];
  muros(cuerpo, 0, 5.1, 'liso', BLANCO);
  muros(banda, 5.1, 6.9, 'liso', PIZARRA);
  losa(banda[0], banda[1], banda[2], banda[3], 5.1, 'liso', 0xd2d3d0);
  losa(banda[0], banda[1], banda[2], banda[3], 6.55, 'concreto', CUBIERTA);

  // parapet coping
  caja(0, 42.65, 6.86, 6.95, 0, 0.25, 'metal', 0x596067);
  caja(0, 0.25, 6.86, 6.95, 0.25, 18.6, 'metal', 0x596067);

  // lower slate box at the left end
  caja(0, 1.9, 4.1, 5.12, 0, 6, 'liso', PIZARRA);
  losa([0, 0], [1.9, 0], [1.9, 6], [0, 6], 4.1, 'liso', PIZARRA);

  // slate cladding joints
  for (const y of [5.55, 6.0, 6.45]) pano('frente', 0, 42.7, y, y + 0.025, -0.012, 'liso', JUNTA);
  for (let r = 0; r < 4; r++){
    const y0 = 5.1 + r * 0.45;
    for (let x = 1.2 + (r % 2) * 1.2; x < 42.4; x += 2.4)
      pano('frente', x, x + 0.025, y0, Math.min(y0 + 0.45, 6.86), -0.012, 'liso', JUNTA);
  }

  // ---------- raised slate roof volume with its off-centre peak ----------
  const zf = 2.6, zb = 18.3, yb = 6.55;
  const perfil = [[0.8, 7.0], [6.4, 8.9], [8.6, 8.8], [28.8, 7.1]];
  for (let i = 0; i < perfil.length - 1; i++){
    const a = perfil[i], b = perfil[i + 1];
    for (const z of [zf, zb])
      cuad([a[0], yb, z], [b[0], yb, z], [b[0], b[1], z], [a[0], a[1], z], 'liso', PIZARRA);
    cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'metal', i === 0 ? 0x747b80 : CUBIERTA);
  }
  cuad([0.8, yb, zf], [0.8, yb, zb], [0.8, 7.0, zb], [0.8, 7.0, zf], 'liso', PIZARRA);
  cuad([28.8, yb, zf], [28.8, yb, zb], [28.8, 7.1, zb], [28.8, 7.1, zf], 'liso', PIZARRA);
  // pale strip visible between parapet and upper volume
  pano('frente', 9, 12.4, 6.95, 7.2, zf - 0.02, 'liso', 0xc9cdcc);
  // sloping joints on the upper slate face
  for (let k = 1; k <= 3; k++){
    const f = k / 4, f1 = yb + (8.8 - yb) * f, f2 = yb + (7.1 - yb) * f;
    cuad([8.6, f1, zf - 0.015], [28.8, f2, zf - 0.015], [28.8, f2 + 0.02, zf - 0.015], [8.6, f1 + 0.025, zf - 0.015], 'liso', JUNTA);
  }
  // flue
  caja(15.9, 16.15, 7.8, 8.85, 4, 4.25, 'metal', 0x8d8a78);
  // rooftop equipment on the flat right part
  caja(32, 34, 6.55, 7.3, 10, 12, 'metal', 0xa5a9aa);
  caja(35.5, 37, 6.55, 7.2, 10, 11.5, 'metal', 0xa5a9aa);

  // ---------- main facade ----------
  pano('frente', 0.3, 17, 0, 0.5, P - 0.02, 'concreto', GRIS);
  pano('frente', 25.1, 33.4, 0, 0.5, P - 0.02, 'concreto', GRIS);
  pano('frente', 0.3, 42.3, 2.62, 2.7, P - 0.025, 'liso', 0x9a9f9f);
  for (const x of [3.3, 8.7, 13, 25.1, 27.2, 33.4])
    pano('frente', x, x + 0.04, 0.5, 5.1, P - 0.02, 'liso', 0xb3b6b4);

  // two small window groups at the left
  ventana('frente', 0.8, 2.6, 1.85, 2.58, P, {vidrio: 0x56666c, marco: 0xdadcd9, nx: 3, ny: 1});
  ventana('frente', 4.0, 6.2, 1.85, 2.58, P, {vidrio: 0x56666c, marco: 0xdadcd9, nx: 3, ny: 1});
  // downpipe
  caja(3.55, 3.63, 0, 5.1, P - 0.1, P, 'metal', 0x8f9494);

  // long frosted clerestory
  ventana('frente', 8.8, 16.9, 2.75, 4.45, P, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});

  // full-height glazed bay
  ventana('frente', 17.1, 25.0, 2.75, 4.45, P, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 17.1, 21.0, 0.08, 2.6, P, {vidrio: VIDRIO, marco: 0x7d8686, nx: 2, ny: 1});
  ventana('frente', 21.1, 25.0, 0.08, 2.6, P, {vidrio: VIDRIO, marco: 0x7d8686, nx: 2, ny: 1});
  caja(16.95, 17.08, 0, 5.1, P - 0.1, P, 'metal', 0x6f7777);

  // right-hand bays (mostly hidden by the tree and truck)
  ventana('frente', 27.4, 33.2, 2.75, 4.45, P, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 33.6, 41.9, 2.75, 4.45, P, {vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 33.6, 36.3, 0.08, 2.6, P, {vidrio: OSCURO, marco: 0x6f7777, nx: 2, ny: 1});
  ventana('frente', 36.4, 39.1, 0.08, 2.6, P, {vidrio: OSCURO, marco: 0x4a5257, nx: 2, ny: 1});
  ventana('frente', 39.2, 41.9, 0.08, 2.6, P, {vidrio: OSCURO, marco: 0x6f7777, nx: 2, ny: 1});
  // door handles
  caja(37.6, 37.65, 0.9, 1.5, P - 0.12, P, 'metal', 0xc8cccc);
  caja(37.85, 37.9, 0.9, 1.5, P - 0.12, P, 'metal', 0xc8cccc);

  // ---------- right side, oblique ----------
  function lado(t0, t1, y0, y1, sal, mat, col){
    const X = t => 42.3 - 2.4 * t + sal, Z = t => P + 17.9 * t;
    cuad([X(t0), y0, Z(t0)], [X(t1), y0, Z(t1)], [X(t1), y1, Z(t1)], [X(t0), y1, Z(t0)], mat, col);
  }
  lado(0, 1, 0, 0.5, 0.02, 'concreto', GRIS);
  lado(0, 1, 2.62, 2.7, 0.025, 'liso', 0x9a9f9f);
  for (let i = 0; i < 5; i++){
    const t = 0.03 + i * 0.194;
    lado(t, t + 0.165, 2.75, 4.45, 0.03, 'liso', MARCO);
    lado(t + 0.005, t + 0.08, 2.82, 4.38, 0.05, 'vidrio', VIDRIO);
    lado(t + 0.085, t + 0.16, 2.82, 4.38, 0.05, 'vidrio', VIDRIO);
  }

  // ---------- left side ----------
  pano('izq', P, 18.6, 0, 0.5, 0.28, 'concreto', GRIS);
  pano('izq', P, 18.6, 2.62, 2.7, 0.275, 'liso', 0x9a9f9f);
  for (let i = 0; i < 3; i++)
    ventana('izq', 3 + i * 5, 5.2 + i * 5, 1.85, 2.58, 0.3, {vidrio: 0x56666c, marco: 0xdadcd9, nx: 3, ny: 1});

  // ---------- rear warehouse following the irregular lot ----------
  const tras = [[10.15, 18.55], [10.1, 25.85], [10.8, 26.55], [27.25, 40.8], [32.9, 40.9], [35.8, 18.55]];
  muros(tras, 0, 5.4, 'liso', 0xd3d4cf);
  muros(tras, 5.4, 6.7, 'liso', 0x596168);
  losa(tras[0], tras[1], tras[2], tras[3], 6.4, 'metal', CUBIERTA);
  losa(tras[0], tras[3], tras[4], tras[5], 6.4, 'metal', CUBIERTA);
  // skylights on the rear roof
  for (let i = 0; i < 4; i++)
    caja(18 + i * 3.8, 19.4 + i * 3.8, 6.4, 6.6, 21, 29, 'liso', 0xc5d0d0);

  // back faces of the front block
  ventana('fondo', 2, 4.4, 2.75, 4.2, 18.6, {vidrio: 0x6d7f83, marco: MARCO, nx: 2, saliente: 0.04});
  ventana('fondo', 6, 8.4, 2.75, 4.2, 18.6, {vidrio: 0x6d7f83, marco: MARCO, nx: 2, saliente: 0.04});
  pano('fondo', 37, 38.2, 0, 2.2, 18.63, 'metal', 0x5d6569);
}
