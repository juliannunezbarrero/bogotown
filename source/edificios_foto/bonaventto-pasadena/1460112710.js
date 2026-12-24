export const medidas = { ancho: 12, fondo: 15.3, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcd9d2, BL2 = 0xe6e3dc, GR = 0x9a988e, GR2 = 0xb0aea3, MA = 0x4c342a, MA2 = 0x5f4335;
  const OSC = 0x2c2320, CORT = 0x8f8a7e, LOSA = 0x85837c;

  // ribbed grey fascia
  const cenefa = (x0, x1, y0, y1, zf, zb, paso) => {
    caja(x0, x1, y0, y1, zf + 0.04, zb, 'concreto', GR);
    const n = Math.round((x1 - x0) / paso);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.2;
      caja(a, a + w * 0.6, y0, y1 - 0.04, zf, zf + 0.05, 'concreto', GR2);
    }
    caja(x0, x1, y1 - 0.05, y1, zf, zb, 'concreto', GR2);
  };

  // ---------- LEFT VOLUME (lower, further forward) ----------
  caja(0, 5.6, 0, 6.3, 0.5, 13.2, 'concreto', BL);
  caja(0, 3.3, 0, 3.0, 13.2, 15.1, 'concreto', BL);
  techo(0, 3.3, 13.2, 15.1, 3.01, 'concreto', LOSA);
  techo(0, 5.6, 0.5, 13.2, 6.31, 'concreto', LOSA);
  caja(0, 0.15, 6.3, 6.4, 0.5, 13.2, 'concreto', BL);
  caja(0.15, 5.6, 6.3, 6.4, 13.05, 13.2, 'concreto', BL);
  cenefa(0, 5.6, 5.8, 6.4, -0.1, 0.65, 0.2);
  pano('frente', 0.2, 5.4, 5.47, 5.8, 0.49, 'liso', OSC);
  caja(0, 5.6, 5.74, 5.8, -0.04, 0.5, 'liso', MA);
  // blind white projecting box between the windows
  caja(0.6, 3.55, 3.5, 5.5, 0.1, 0.5, 'concreto', BL2);
  caja(0.58, 3.6, 5.5, 5.55, 0.06, 0.5, 'concreto', GR2);
  // windows and sills
  ventana('frente', 0.15, 0.58, 4.15, 5.45, 0.5, {vidrio: CORT, marco: MA});
  ventana('frente', 3.65, 4.3, 4.15, 5.45, 0.5, {vidrio: CORT, marco: MA});
  ventana('frente', 4.3, 4.65, 4.15, 5.45, 0.5, {vidrio: 0x777268, marco: MA, ny: 2});
  ventana('frente', 4.65, 5.3, 4.15, 5.45, 0.5, {vidrio: CORT, marco: MA});
  caja(0, 0.6, 4.05, 4.15, 0.35, 0.5, 'concreto', BL2);
  caja(3.55, 5.6, 4.05, 4.15, 0.35, 0.5, 'concreto', BL2);
  // wooden garage doors
  caja(0.25, 5.3, 0, 2.5, 0.44, 0.5, 'liso', MA);
  for (let i = 0; i < 30; i++) {
    const a = 0.32 + i * 0.165;
    caja(a, a + 0.09, 0.08, 2.4, 0.41, 0.45, 'liso', MA2);
  }
  caja(0.25, 5.3, 1.75, 1.83, 0.39, 0.45, 'liso', MA);
  caja(2.7, 2.82, 0, 2.5, 0.38, 0.45, 'liso', OSC);

  // ---------- RIGHT VOLUME (taller, set back) ----------
  caja(5.6, 12, 0, 3.7, 2.4, 13.2, 'concreto', BL);
  caja(5.6, 12, 3.7, 7.0, 1.2, 13.2, 'concreto', BL);
  caja(11.75, 12, 0, 3.7, 1.2, 2.4, 'concreto', BL);
  techo(5.6, 12, 1.2, 13.2, 7.01, 'concreto', LOSA);
  caja(5.6, 5.75, 7.0, 7.08, 1.2, 13.2, 'concreto', BL);
  caja(11.85, 12, 7.0, 7.08, 1.2, 13.2, 'concreto', BL);
  caja(5.75, 11.85, 7.0, 7.08, 13.05, 13.2, 'concreto', BL);
  cenefa(5.6, 12, 6.45, 7.08, 0.6, 1.35, 0.2);
  caja(5.6, 12, 6.39, 6.45, 0.66, 1.2, 'liso', MA);
  cenefa(5.6, 12, 3.7, 4.12, 0.75, 1.2, 0.2);
  pano('frente', 5.62, 9.52, 4.66, 6.39, 1.19, 'liso', MA);
  // irregular window rhythm
  const V = [
    [5.65, 6.28, CORT, 1], [6.28, 6.67, 0x777268, 2], [6.67, 7.35, CORT, 1],
    [7.35, 7.74, 0x777268, 2], [7.74, 8.4, 0x9b5a50, 1]
  ];
  for (const v of V) ventana('frente', v[0], v[1], 4.72, 6.28, 1.19, {vidrio: v[2], marco: MA, ny: v[3]});
  caja(8.4, 8.7, 4.7, 6.3, 1.12, 1.2, 'liso', MA2);
  ventana('frente', 8.7, 9.5, 4.72, 5.75, 1.19, {vidrio: CORT, marco: MA});
  ventana('frente', 8.7, 9.5, 5.75, 6.28, 1.19, {vidrio: CORT, marco: MA});
  caja(5.6, 9.55, 4.6, 4.7, 1.08, 1.2, 'liso', MA);
  // for-sale sign
  aviso('frente', 6.63, 7.43, 5.2, 5.5, 1.1, 'SE VENDE', {fondo: 0xd9c9c6, tinta: 0xc8324a});
  aviso('frente', 6.63, 7.43, 4.92, 5.2, 1.1, '3114703165', {fondo: 0xe4e2de, tinta: 0x1c1c1c});
  // blind panel and vertical slot window
  caja(9.55, 11.22, 4.12, 6.39, 1.02, 1.2, 'concreto', BL2);
  ventana('frente', 11.25, 11.6, 4.7, 6.35, 1.2, {vidrio: 0x3a3c3e, marco: OSC, grosor: 0.05});
  caja(11.68, 12, 4.12, 6.39, 1.02, 1.2, 'concreto', BL);

  // recessed ground floor: stairs, entrance, living-room window
  for (let i = 0; i < 5; i++) {
    caja(6.2, 8.0, 0, 0.24 * (i + 1), 0.9 + i * 0.3, 2.4, 'concreto', 0xb9a994);
  }
  caja(6.35, 7.35, 1.2, 3.4, 2.33, 2.4, 'liso', MA);
  caja(6.45, 6.85, 1.35, 3.25, 2.3, 2.34, 'liso', MA2);
  caja(6.89, 7.27, 1.35, 3.25, 2.3, 2.34, 'liso', MA2);
  ventana('frente', 7.38, 7.95, 1.25, 3.4, 2.4, {vidrio: 0x4a4e50, marco: MA, ny: 2});
  ventana('frente', 8.3, 11.6, 1.5, 3.5, 2.4, {vidrio: 0x55585a, marco: MA, nx: 4});
  for (let i = 0; i < 20; i++) {
    const a = 8.42 + i * 0.162;
    caja(a, a + 0.025, 1.5, 3.5, 2.3, 2.34, 'metal', OSC);
  }
  caja(8.3, 11.6, 1.45, 1.52, 2.28, 2.4, 'metal', OSC);
  caja(8.3, 11.6, 3.45, 3.52, 2.28, 2.4, 'metal', OSC);
  caja(8.1, 11.75, 0, 0.55, 1.9, 2.4, 'concreto', 0xb5b0a4);
  techo(8.15, 11.7, 1.95, 2.35, 0.56, 'liso', 0x4b6636);

  // ---------- FRONT ENCLOSURE ----------
  const F0 = -0.7, F1 = -0.45;
  caja(0, 8.1, 0, 0.04, F0, 0.5, 'ladrillo', 0x9a5850);
  caja(5.6, 8.1, 0, 0.04, 0.5, 2.4, 'ladrillo', 0x9a5850);
  caja(8.1, 12, 0, 0.05, F1, 2.4, 'liso', 0x55703d);
  // pillars
  const P = [[0, 0.4], [3.3, 3.7], [6.65, 7.0], [8.02, 8.85], [11.6, 12]];
  for (const p of P) caja(p[0], p[1], 0, 2.6, F0, F1, 'concreto', BL2);
  caja(8.02, 8.4, 0, 2.58, F0 - 0.05, F0, 'concreto', BL2);
  // continuous ribbed canopy
  cenefa(0, 12, 2.58, 2.9, -0.86, -0.2, 0.2);
  caja(0, 12, 2.9, 2.95, -0.88, -0.18, 'concreto', 0xc4c1b8);
  // side returns
  caja(0, 0.18, 0, 2.58, F1, 0.5, 'concreto', BL);
  caja(11.82, 12, 0, 0.9, F1, 1.2, 'concreto', BL);
  for (let i = 0; i < 11; i++) {
    const z = -0.36 + i * 0.145;
    caja(11.89, 11.93, 0.9, 2.45, z, z + 0.04, 'metal', MA);
  }
  caja(11.88, 11.94, 2.25, 2.32, F1, 1.2, 'metal', MA);

  // barred gates
  const reja = (a, b, paso, medios) => {
    caja(a, a + 0.09, 0.04, 2.58, -0.62, -0.54, 'metal', MA);
    caja(b - 0.09, b, 0.04, 2.58, -0.62, -0.54, 'metal', MA);
    caja(a, b, 2.42, 2.58, -0.62, -0.54, 'metal', MA);
    caja(a, b, 0.04, 0.16, -0.62, -0.54, 'metal', MA);
    for (const y of medios) caja(a, b, y, y + 0.06, -0.61, -0.55, 'metal', MA);
    const n = Math.round((b - a - 0.18) / paso);
    const w = (b - a - 0.18) / n;
    for (let i = 1; i < n; i++) {
      const x = a + 0.09 + i * w;
      caja(x - 0.018, x + 0.018, 0.1, 2.5, -0.65, -0.6, 'metal', MA2);
    }
  };
  reja(0.4, 3.3, 0.13, [0.6, 1.35]);
  reja(3.7, 6.65, 0.13, [0.6, 1.35]);
  reja(7.0, 8.02, 0.13, [0.85, 2.0]);
  caja(7.04, 7.12, 1.15, 1.35, -0.67, -0.6, 'metal', OSC);

  // garden wall with railing
  caja(8.85, 11.6, 0, 0.75, F0, F1, 'concreto', BL2);
  caja(8.85, 11.6, 0.75, 1.0, F0 + 0.08, F1, 'concreto', 0x9b9080);
  for (let i = 0; i < 20; i++) {
    const x = 8.94 + i * 0.136;
    caja(x - 0.02, x + 0.02, 0.98, 2.5, -0.66, -0.62, 'metal', MA2);
  }
  caja(8.85, 11.6, 1.08, 1.17, -0.63, -0.57, 'metal', MA);
  caja(8.85, 11.6, 2.25, 2.34, -0.63, -0.57, 'metal', MA);
  caja(8.9, 9.2, 1.13, 1.5, -0.69, -0.57, 'metal', MA2);

  // no-parking sign, intercom and house number
  pano('frente', 6.67, 6.98, 2.12, 2.54, F0 - 0.01, 'liso', 0x1d1a18);
  aviso('frente', 6.68, 6.97, 2.44, 2.53, F0 - 0.02, 'RESPETE MI GARAJE', {fondo: 0x1d1a18, tinta: 0xe8d9a8});
  aviso('frente', 6.7, 6.95, 2.22, 2.43, F0 - 0.02, 'P', {fondo: 0xe6d3a4, tinta: 0xc23a2c});
  aviso('frente', 6.68, 6.97, 2.13, 2.21, F0 - 0.02, 'Y YO RESPETO SU CARRO', {fondo: 0x1d1a18, tinta: 0xe8d9a8});
  caja(6.76, 6.89, 1.45, 1.72, F0 - 0.04, F0, 'metal', 0xb9b8b3);
  aviso('frente', 7.34, 7.68, 2.65, 2.79, -0.875, '106 - 14', {fondo: 0x3f5650, tinta: 0xe8e8e0});

  // ---------- BACK FACADE ----------
  ventana('fondo', 0.8, 2.6, 0.9, 2.3, 15.1, {vidrio: 0x56606a, marco: MA, nx: 2});
  ventana('fondo', 0.7, 2.5, 4.1, 5.4, 13.2, {vidrio: 0x56606a, marco: MA, nx: 2});
  ventana('fondo', 3.6, 5.1, 4.1, 5.4, 13.2, {vidrio: 0x56606a, marco: MA, nx: 2});
  ventana('fondo', 3.7, 5.2, 0.1, 2.3, 13.2, {vidrio: 0x56606a, marco: MA, nx: 2});
  ventana('fondo', 6.2, 8.4, 4.7, 6.2, 13.2, {vidrio: 0x56606a, marco: MA, nx: 3});
  ventana('fondo', 9.2, 11.4, 4.7, 6.2, 13.2, {vidrio: 0x56606a, marco: MA, nx: 3});
  ventana('fondo', 6.2, 9.0, 0.1, 2.5, 13.2, {vidrio: 0x56606a, marco: MA, nx: 4});
  ventana('fondo', 9.8, 11.2, 1.1, 2.5, 13.2, {vidrio: 0x56606a, marco: MA, nx: 2});

  // ---------- ROOFTOP ----------
  caja(5.05, 5.6, 6.3, 7.05, 0.7, 1.6, 'concreto', 0xbab5a6);
  caja(4.36, 4.44, 6.3, 6.75, 1.2, 1.28, 'metal', 0x6d6b66);
  caja(4.32, 4.48, 6.75, 6.81, 1.16, 1.32, 'metal', 0x6d6b66);
  caja(11.6, 11.8, 7.0, 7.16, 1.4, 1.6, 'concreto', 0x55514a);
  caja(8.2, 9.4, 7.0, 7.25, 6.5, 7.7, 'concreto', BL);
  techo(8.3, 9.3, 6.6, 7.6, 7.26, 'vidrio', 0x7d8b92);
  // satellite dish
  caja(4.78, 4.84, 6.3, 7.1, 1.0, 1.06, 'metal', 0x8b8b88);
  const q = [];
  for (let k = 0; k < 8; k++) {
    const a = (k + 0.5) * Math.PI / 4;
    q.push([4.81 + 0.35 * Math.cos(a), 7.08 + 0.315 * Math.sin(a), 1.0 + 0.14 * Math.sin(a)]);
  }
  cuad(q[0], q[1], q[2], q[3], 'metal', 0xc9c9c5);
  cuad(q[7], q[0], q[3], q[4], 'metal', 0xc9c9c5);
  cuad(q[4], q[5], q[6], q[7], 'metal', 0xc9c9c5);
  caja(4.8, 4.82, 7.06, 7.09, 0.72, 1.02, 'metal', 0x6d6b66);
}
