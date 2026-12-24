export const medidas = { ancho: 19.0, fondo: 29.4, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xdcdddb, CAP = 0x6d6e6e, ROOF = 0x9b9a95, PL = 0x2a2d31;
  const BR = 0x5d554b, BR2 = 0x494239, GR = 0x858c91, GR2 = 0x5f666b, WOOD = 0x65472f;
  const GL = 0x59666d, FR = 0xd9dbda, DK = 0x26282a;

  // Volume with a flat roof, parapet and thin coping
  function bloque(x0, x1, z0, z1, h, col){
    const t = 0.2, r = h - 0.3;
    caja(x0, x1, 0, r, z0, z1, 'liso', col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', ROOF);
    const m = [[x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
               [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]];
    for (const q of m){
      caja(q[0], q[1], r, h - 0.05, q[2], q[3], 'liso', col);
      caja(q[0], q[1], h - 0.05, h, q[2], q[3], 'metal', CAP);
    }
  }

  // ---------- MASSING ----------
  bloque(0.02, 5.0, 0.22, 7.1, 5.3, W);          // left garage pavilion
  bloque(6.6, 13.0, 0.35, 9.0, 6.3, W);          // two-storey main block
  bloque(0.02, 6.6, 7.1, 15.3, 4.6, W);          // middle body, left
  caja(6.6, 10.95, 0, 4.4, 9.0, 15.3, 'liso', W); // middle body, right
  bloque(0.02, 10.95, 15.3, 22.5, 3.6, W);       // rear body
  bloque(0.02, 9.35, 22.5, 29.25, 3.4, W);       // back wing

  // Sloped roof descending from the main block to the back
  inclinado(6.6, 10.95, 6.1, 9.0, 4.6, 15.3, 'concreto', ROOF);
  for (const x of [6.6, 10.95])
    cuad([x, 4.4, 9.0], [x, 4.4, 15.3], [x, 4.6, 15.3], [x, 6.1, 9.0], 'liso', W);
  cuad([6.6, 4.4, 15.3], [10.95, 4.4, 15.3], [10.95, 4.6, 15.3], [6.6, 4.6, 15.3], 'liso', W);

  // Window slot with a pale frame, used on all the metal gates
  function ranura(a0, a1, y0, y1, p){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: 0x6f7470, marco: 0xe2e2de, grosor: 0.04, saliente: 0.03});
  }
  function pernos(x0, x1, y0, y1, nx, ny, p){
    rejilla(x0, x1, y0, y1, nx, ny, (a0, a1, b0, b1) => {
      const cx = (a0 + a1) / 2, cy = (b0 + b1) / 2;
      pano('frente', cx - 0.018, cx + 0.018, cy - 0.018, cy + 0.018, p - 0.006, 'metal', GR2);
    }, {margenX: 0, margenY: 0});
  }

  // ---------- LEFT PAVILION FRONT ----------
  caja(0.02, 4.86, 2.88, 5.27, 0.12, 0.22, 'metal', BR);
  caja(0.02, 5.0, 5.25, 5.32, 0.11, 0.24, 'metal', BR2);
  caja(0.02, 4.86, 2.84, 2.89, 0.11, 0.22, 'metal', BR2);
  caja(4.86, 5.0, 0, 5.25, 0.12, 0.22, 'liso', W);
  for (let i = 1; i < 6; i++){
    const x = 0.02 + i * 0.807;
    pano('frente', x - 0.012, x + 0.012, 2.89, 5.25, 0.113, 'metal', BR2);
  }
  // Raised metal lettering in slightly climbing, right-aligned lines
  const lineas = [[1.5, 4.6, 3.05], [2.0, 4.65, 3.32], [2.5, 4.7, 3.59], [3.7, 4.7, 3.88], [4.1, 4.7, 4.15]];
  lineas.forEach((l, k) => {
    const n = Math.floor((l[1] - l[0]) / 0.19);
    for (let i = 0; i < n; i++){
      const t = (i * 5 + k * 3) % 7;
      if (t === 6) continue;
      const x = l[0] + i * 0.19, y = l[2] + i * 0.012;
      caja(x, x + 0.03, y, y + 0.17, 0.08, 0.125, 'metal', 0x857a6b);
      if (t !== 1) caja(x + 0.03, x + 0.12, y + (t % 2 ? 0.14 : 0), y + (t % 2 ? 0.17 : 0.03), 0.08, 0.125, 'metal', 0x857a6b);
      if (t > 2) caja(x + 0.09, x + 0.12, y + 0.03, y + 0.14, 0.08, 0.125, 'metal', 0x857a6b);
    }
  });
  // Grey metal gate and brown pedestrian door
  caja(0.08, 3.58, 0.05, 2.84, 0.16, 0.22, 'metal', GR);
  caja(3.6, 4.86, 0.05, 2.84, 0.15, 0.22, 'metal', WOOD);
  pano('frente', 3.57, 3.61, 0.05, 2.84, 0.145, 'metal', DK);
  pano('frente', 0.08, 3.57, 1.98, 1.995, 0.154, 'metal', GR2);
  pano('frente', 0.08, 3.57, 1.1, 1.115, 0.154, 'metal', GR2);
  pernos(0.1, 3.55, 0.1, 2.8, 7, 4, 0.16);
  ranura(1.4, 2.35, 2.28, 2.55, 0.15);
  ranura(0.52, 1.46, 1.38, 1.65, 0.15);
  ranura(2.4, 3.35, 1.38, 1.65, 0.15);
  ranura(0.16, 0.42, 0.85, 2.05, 0.15);
  ranura(1.65, 1.92, 0.2, 1.3, 0.15);
  ranura(4.28, 4.54, 1.4, 2.62, 0.14);
  ranura(3.82, 4.08, 0.28, 1.55, 0.14);
  pano('der', 0.22, 7.1, 0, 0.28, 5.01, 'liso', PL);

  // ---------- RECESSED PASSAGE (entrance) ----------
  caja(5.0, 6.6, 0, 0.08, 0.3, 7.1, 'concreto', 0x9a9a96);
  caja(5.3, 6.3, 0.08, 2.35, 7.04, 7.12, 'metal', 0x4b4f52);
  ventana('frente', 5.45, 6.15, 1.2, 2.2, 7.04, {vidrio: GL, marco: FR, grosor: 0.05});
  pano('izq', 0.35, 7.1, 0, 0.28, 6.59, 'liso', PL);

  // ---------- MAIN BLOCK FRONT ----------
  const z0 = 0.15, z1 = 0.36;
  caja(6.6, 13.0, 2.75, 3.9, z0, z1, 'liso', W);
  caja(6.6, 13.0, 5.75, 6.25, z0, z1, 'liso', W);
  caja(6.6, 13.0, 6.25, 6.32, 0.11, 0.4, 'metal', CAP);
  caja(6.6, 6.8, 3.9, 5.75, z0, z1, 'liso', W);
  caja(12.75, 13.0, 3.9, 5.75, z0, z1, 'liso', W);
  caja(6.75, 12.8, 3.86, 3.92, 0.11, 0.36, 'liso', W2);
  // Upper ribbon window: three bays, each with a transom light
  const bays = [[6.8, 8.2], [8.2, 11.4], [11.4, 12.75]];
  bays.forEach((b, i) => {
    ventana('frente', b[0], b[1], 3.92, 5.27, 0.34, {vidrio: 0x3f4a4d, marco: FR, grosor: 0.05});
    ventana('frente', b[0], b[1], 5.27, 5.75, 0.34, {vidrio: i === 1 ? 0x59605f : 0x8a9594, marco: FR, grosor: 0.05});
  });
  // Ground floor: shallow recess with two windows and a blank panel
  caja(6.6, 7.05, 0, 2.75, z0, z1, 'liso', W);
  caja(11.7, 13.0, 0, 2.75, z0, z1, 'liso', W);
  ventana('frente', 7.08, 8.3, 1.62, 2.72, 0.34, {vidrio: 0x7b858a, marco: FR, grosor: 0.05});
  ventana('frente', 8.55, 10.3, 1.62, 2.72, 0.34, {vidrio: 0x7b858a, marco: FR, grosor: 0.05});
  pano('frente', 10.33, 10.35, 0.3, 2.75, 0.345, 'liso', 0xc6c8c7);
  ventana('frente', 12.08, 12.7, 2.22, 2.73, 0.15, {vidrio: 0x4b4744, marco: 0xf2f2f0, grosor: 0.06});
  // Dark plinth
  caja(6.6, 7.05, 0, 0.3, 0.13, 0.16, 'liso', PL);
  caja(7.05, 11.7, 0, 0.3, 0.32, 0.36, 'liso', PL);
  caja(11.7, 13.0, 0, 0.3, 0.13, 0.16, 'liso', PL);
  // House number plates, floodlight and camera
  caja(6.92, 7.2, 3.36, 3.46, 0.12, 0.16, 'metal', 0x1f4a3c);
  caja(6.92, 7.2, 3.14, 3.24, 0.12, 0.16, 'metal', 0x1f4a3c);
  caja(6.66, 6.86, 3.38, 3.54, 0.03, 0.16, 'metal', 0x3a3c3e);
  caja(6.7, 6.84, 2.9, 3.02, 0.05, 0.16, 'metal', DK);

  // ---------- RIGHT GATE WALL ----------
  caja(13.0, 18.98, 2.75, 3.86, 0.15, 0.4, 'liso', W);
  caja(13.0, 18.98, 3.86, 3.93, 0.12, 0.43, 'metal', 0x4c4a48);
  caja(18.76, 18.98, 0, 2.75, 0.15, 0.4, 'liso', W);
  caja(18.76, 18.98, 0, 0.3, 0.13, 0.16, 'liso', PL);
  caja(13.0, 13.06, 0, 2.75, 0.18, 0.4, 'metal', GR2);
  caja(13.06, 15.87, 0.06, 2.75, 0.24, 0.32, 'metal', GR);
  caja(15.91, 18.76, 0.06, 2.75, 0.24, 0.32, 'metal', GR);
  caja(15.87, 15.91, 0.06, 2.75, 0.26, 0.32, 'metal', DK);
  caja(13.0, 18.8, 0, 0.06, 0.24, 0.4, 'metal', DK);
  for (const y of [1.1, 1.98])
    pano('frente', 13.06, 18.76, y, y + 0.015, 0.234, 'metal', GR2);
  pernos(13.1, 15.85, 0.1, 2.72, 6, 4, 0.24);
  pernos(15.95, 18.72, 0.1, 2.72, 6, 4, 0.24);
  ranura(14.1, 14.88, 2.16, 2.43, 0.23);
  ranura(13.33, 13.58, 1.0, 1.9, 0.23);
  ranura(14.92, 15.74, 1.3, 1.58, 0.23);
  ranura(14.48, 14.74, 0.2, 1.1, 0.23);
  ranura(17.0, 17.76, 2.16, 2.43, 0.23);
  ranura(16.28, 17.06, 1.3, 1.58, 0.23);
  ranura(17.46, 17.72, 0.2, 1.1, 0.23);
  ranura(18.38, 18.63, 1.0, 1.9, 0.23);
  // Security camera and intercom
  caja(18.1, 18.24, 3.42, 3.56, 0.03, 0.16, 'metal', 0x4a4c4e);
  caja(18.81, 18.93, 1.4, 1.72, 0.11, 0.16, 'metal', 0x8f9496);
  // Security wires above the wall
  for (let i = 0; i < 5; i++){
    const x = 13.1 + i * 1.44;
    caja(x, x + 0.03, 3.9, 4.5, 0.27, 0.3, 'metal', 0x3a3a3a);
  }
  for (let j = 0; j < 4; j++)
    caja(13.0, 18.89, 4.05 + j * 0.13, 4.062 + j * 0.13, 0.28, 0.292, 'metal', 0x3a3a3a);

  // ---------- OPEN PATIO BEHIND THE GATE ----------
  caja(13.0, 18.98, 0, 0.05, 0.4, 7.0, 'concreto', 0x85857f);
  caja(13.0, 18.98, 0, 0.05, 7.0, 15.3, 'liso', 0x5c7040);
  caja(10.95, 13.0, 0, 0.05, 9.0, 15.3, 'concreto', 0x9a978e);
  caja(18.78, 18.98, 0, 3.0, 0.4, 15.3, 'liso', W2);
  caja(10.95, 18.78, 0, 3.0, 15.1, 15.3, 'liso', W2);
  caja(18.75, 18.98, 3.0, 3.06, 0.43, 15.3, 'metal', CAP);
  caja(10.95, 18.75, 3.0, 3.06, 15.08, 15.3, 'metal', CAP);

  // Main block and body, windows facing the patio
  ventana('der', 1.6, 3.8, 4.0, 5.4, 13.0, {vidrio: GL, marco: FR, nx: 2});
  ventana('der', 5.2, 7.8, 4.0, 5.4, 13.0, {vidrio: GL, marco: FR, nx: 2});
  ventana('der', 1.6, 3.8, 1.1, 2.5, 13.0, {vidrio: GL, marco: FR, nx: 2});
  ventana('der', 5.2, 7.8, 0.1, 2.5, 13.0, {vidrio: GL, marco: FR, nx: 3});
  ventana('der', 9.6, 14.6, 0.1, 2.6, 10.95, {vidrio: GL, marco: FR, nx: 4});
  ventana('fondo', 11.3, 12.7, 4.0, 5.3, 9.0, {vidrio: GL, marco: FR});

  // ---------- BACK ----------
  rejilla(0.5, 8.9, 0.9, 2.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29.25, {vidrio: GL, marco: FR, nx: 2});
  }, {margenX: 0.4, margenY: 0});
  ventana('der', 24.0, 27.8, 0.1, 2.5, 9.35, {vidrio: GL, marco: FR, nx: 3});
  ventana('fondo', 9.65, 10.7, 0.9, 2.4, 22.5, {vidrio: GL, marco: FR});

  // ---------- ROOF DETAILS ----------
  caja(8.0, 9.4, 5.98, 6.24, 5.5, 6.9, 'metal', 0xb4b8ba);
  techo(8.1, 9.3, 5.6, 6.8, 6.25, 'vidrio', GL);
  caja(2.0, 3.6, 3.28, 3.6, 18.0, 20.0, 'metal', 0xb4b8ba);
  techo(2.1, 3.5, 18.1, 19.9, 3.61, 'vidrio', GL);
  caja(3.2, 4.0, 4.28, 4.9, 10.5, 11.3, 'metal', 0xa7abad);
}
