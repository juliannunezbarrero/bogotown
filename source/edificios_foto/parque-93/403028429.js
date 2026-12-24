export const medidas = { ancho: 30.8, fondo: 16.4, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LAD2 = 0x9a5d43, CON = 0x8b877a, OSC = 0x2f2a2b, MAR = 0x262524;
  const VID = 0x8b999e, VID2 = 0x5f6f70, MAD = 0xa8743f, SOF = 0x8d5a45;
  const XR = 25.94, ZB = 16.3;
  const S = 3.0, Y4 = 9.9, YT = 12.6;
  const P2 = [4.4, 5.95], P3 = [7.25, 8.8], P4 = [10.1, 11.5];

  // ---------- Main volumes ----------
  caja(0.25, 25.69, 0, S, 3.0, ZB, 'ladrillo', LAD);
  caja(0.25, 25.69, S, 12.0, 0.9, ZB, 'ladrillo', LAD);
  caja(0.8, 24.8, S, Y4, 0.3, 0.9, 'ladrillo', LAD);
  techo(0.25, 25.69, 0.9, ZB, 12.02, 'concreto', 0x77746c);
  // stepped right corner
  caja(24.8, 25.69, 0, 12.0, 0.8, 3.0, 'ladrillo', LAD);
  // stepped left corner
  caja(0.25, 0.8, 0, S, 0.9, 3.0, 'ladrillo', LAD);

  // ---------- Walls with recessed windows ----------
  // d(a0,a1,y0,y1): wall piece; sof(a0,a1,y): underside of the lintel
  function muro(a0, a1, y0, y1, filas, d, sof, v) {
    let y = y0;
    for (const f of filas) {
      d(a0, a1, y, f.y[0]);
      let a = a0;
      for (const w of f.w) {
        if (w[0] - a > 0.01) d(a, w[0], f.y[0], f.y[1]);
        sof(w[0], w[1], f.y[1]);
        v(w[0], w[1], f.y[0], f.y[1], w[2] || 2);
        a = w[1];
      }
      if (a1 - a > 0.01) d(a, a1, f.y[0], f.y[1]);
      y = f.y[1];
    }
    if (y1 - y > 0.01) d(a0, a1, y, y1);
  }

  // Main facade, floors 2 and 3: six columns
  const cols = [];
  for (let i = 0; i < 6; i++) cols.push([1.7 + 3.85 * i, 4.4 + 3.85 * i]);
  muro(0.8, 24.8, S, Y4, [{ y: P2, w: cols }, { y: P3, w: cols }],
    (a, b, c, e) => caja(a, b, c, e, 0, 0.3, 'ladrillo', LAD),
    (a, b, y) => cuad([a, y, 0], [b, y, 0], [b, y, 0.3], [a, y, 0.3], 'ladrillo', LAD2),
    (a, b, c, e, n) => ventana('frente', a, b, c, e, 0.3, { vidrio: c > 7 ? VID2 : VID, marco: MAR, nx: n }));

  // Right side: four columns; corner window on floor 3, small vents on floor 2
  const der = [[1.6, 4.2], [5.4, 7.9], [9.1, 11.6], [12.8, 15.3]];
  muro(0.8, ZB, 0, YT, [
    { y: P2, w: der.slice(1) },
    { y: P3, w: [[0.8, 4.2]].concat(der.slice(1)) },
    { y: P4, w: der }],
    (a, b, c, e) => caja(25.69, XR, c, e, a, b, 'ladrillo', LAD),
    (a, b, y) => cuad([25.69, y, a], [XR, y, a], [XR, y, b], [25.69, y, b], 'ladrillo', LAD2),
    (a, b, c, e, n) => ventana('der', a, b, c, e, 25.69, { vidrio: VID, marco: MAR, nx: n }));
  ventana('frente', 25.2, 25.69, P3[0], P3[1], 0.8, { vidrio: VID, marco: MAR, saliente: 0.04 });
  for (let i = 0; i < 3; i++) {
    const z = 1.3 + i * 1.1;
    ventana('der', z, z + 0.5, 5.45, 5.9, XR, { vidrio: VID2, marco: 0xd8d6cf, saliente: 0.05 });
  }

  // Left side
  const izq = [[2.2, 4.8], [5.8, 8.4], [9.4, 12.0], [13.0, 15.4]];
  muro(0.9, ZB, 0, YT, [
    { y: [0.7, 2.4], w: izq }, { y: P2, w: izq }, { y: P3, w: izq }, { y: P4, w: izq }],
    (a, b, c, e) => caja(0, 0.25, c, e, a, b, 'ladrillo', LAD),
    (a, b, y) => cuad([0, y, a], [0.25, y, a], [0.25, y, b], [0, y, b], 'ladrillo', LAD2),
    (a, b, c, e, n) => ventana('izq', a, b, c, e, 0.25, { vidrio: VID, marco: MAR, nx: n }));

  // Back
  for (const p of [P2, P3, P4]) for (const c of cols)
    ventana('fondo', c[0], c[1], p[0], p[1], ZB, { vidrio: VID, marco: MAR, nx: 2 });
  for (let i = 0; i < 6; i++) {
    if (i === 3) pano('fondo', 13.6, 14.8, 0, 2.3, ZB + 0.03, 'metal', 0x3b3b3a);
    else ventana('fondo', cols[i][0], cols[i][1], 1.0, 2.3, ZB, { vidrio: VID2, marco: MAR, nx: 2 });
  }

  // ---------- Fourth floor: continuous glazed strip with dark panels ----------
  caja(1.35, 24.0, Y4, 11.5, 0.2, 0.9, 'liso', OSC);
  for (let i = 0; i < 6; i++) {
    const a = i === 0 ? 1.4 : cols[i][0], b = i === 5 ? 23.95 : cols[i][1];
    ventana('frente', a, b, 9.98, 11.46, 0.2, { vidrio: VID, marco: MAR, nx: 2 });
    if (i < 5) {
      const g0 = cols[i][1], g1 = cols[i + 1][0];
      for (let k = 0; k < 5; k++) {
        const x = g0 + 0.1 + k * (g1 - g0 - 0.24) / 4;
        caja(x, x + 0.05, Y4, 11.5, 0.16, 0.2, 'liso', 0x41383a);
      }
    }
  }
  ventana('der', 0.24, 0.8, 9.98, 11.46, 24.0, { vidrio: VID, marco: MAR });
  ventana('izq', 0.24, 0.88, 9.98, 11.46, 1.35, { vidrio: VID, marco: MAR });
  // Concrete fascia
  caja(1.2, 24.15, 11.5, 12.25, 0.02, 1.15, 'concreto', CON);
  cuad([1.2, 11.5, 0.02], [24.15, 11.5, 0.02], [24.15, 11.5, 0.9], [1.2, 11.5, 0.9], 'concreto', 0x6f6c62);
  // Stepped brick ends rising above the fascia
  caja(24.15, 25.69, 12.0, YT, 0.8, 3.2, 'ladrillo', LAD);
  caja(24.0, 24.8, Y4, 12.0, 0.8, 0.9, 'ladrillo', LAD);
  caja(0.25, 1.2, 12.0, YT, 0.9, 3.2, 'ladrillo', LAD);

  // ---------- Roof ----------
  caja(0.25, 25.69, 12.0, YT, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(0, 0.3, YT, YT + 0.06, 0.9, ZB, 'concreto', CON);
  caja(25.64, XR, YT, YT + 0.06, 0.8, ZB, 'concreto', CON);
  caja(0.3, 25.64, YT, YT + 0.06, ZB - 0.3, ZB, 'concreto', CON);
  caja(11.2, 15.2, 12.0, 13.3, 9.5, 13.5, 'ladrillo', LAD2);
  caja(11.1, 15.3, 13.3, 13.4, 9.4, 13.6, 'concreto', CON);
  caja(5.0, 7.2, 12.0, 12.5, 8.0, 10.0, 'metal', 0x9a9d9c);
  caja(19.0, 20.6, 12.0, 12.7, 10.0, 11.4, 'metal', 0x9a9d9c);

  // ---------- Ground floor, set back under the overhang ----------
  cuad([0.8, 2.99, 0], [24.8, 2.99, 0], [24.8, 2.99, 3.0], [0.8, 2.99, 3.0], 'liso', SOF);
  const G = 0.7;
  caja(0.8, 2.2, 0, 2.98, G, 3.0, 'ladrillo', LAD);
  caja(9.2, 10.5, 0, 2.98, G, 3.0, 'ladrillo', LAD);
  caja(14.9, 16.8, 0, 2.98, G, 3.0, 'ladrillo', LAD);
  caja(23.6, 24.8, 0, 2.98, G, 3.0, 'ladrillo', LAD);

  // Left recess: timber slats and dark door
  pano('frente', 4.7, 9.2, 0, 2.75, 2.97, 'liso', 0x4a3524);
  for (let x = 4.75; x < 9.1; x += 0.17) {
    if (x > 6.05 && x < 7.8) continue;
    caja(x, x + 0.09, 0, 2.75, 2.88, 2.97, 'liso', MAD);
  }
  ventana('frente', 6.2, 7.75, 0.05, 2.7, 2.95, { vidrio: 0x3c4646, marco: MAR, nx: 2 });
  aviso('frente', 5.1, 5.95, 1.65, 1.9, 2.86, 'CONSULTORIOS', { fondo: 0xe8e8ee, tinta: 0x3a3a78 });
  aviso('frente', 1.0, 1.35, 2.25, 2.5, G - 0.02, '93', { fondo: 0x1f6b45, tinta: 0xffffff });

  // Main entrance: splayed brick cheeks, glass doors, concrete lintel
  caja(10.5, 14.9, 0, 2.98, 1.9, 3.0, 'ladrillo', LAD);
  cuad([10.5, 0, G], [11.05, 0, 1.9], [11.05, 2.98, 1.9], [10.5, 2.98, G], 'ladrillo', LAD2);
  cuad([14.9, 0, G], [14.35, 0, 1.9], [14.35, 2.98, 1.9], [14.9, 2.98, G], 'ladrillo', LAD2);
  caja(10.5, 14.9, 0, 0.15, 0.85, 1.9, 'concreto', 0xaaa79d);
  inclinado(11.2, 12.7, 0.0, 0.05, 0.16, 0.9, 'concreto', 0x9d9b93);
  ventana('frente', 11.2, 14.2, 0.16, 2.35, 1.9, { vidrio: 0x70827c, marco: MAR, nx: 4 });
  aviso('frente', 11.95, 12.2, 1.75, 2.0, 1.82, 'i', { fondo: 0xf2f2f2, tinta: 0x222222 });
  caja(10.5, 14.9, 2.5, 2.92, 0.58, 0.85, 'concreto', 0x9b978a);
  cuad([10.5, 2.5, 0.58], [14.9, 2.5, 0.58], [14.9, 2.5, 0.85], [10.5, 2.5, 0.85], 'concreto', 0x77746a);
  aviso('frente', 11.2, 14.2, 2.58, 2.84, 0.56, 'CENTRO PROFESIONAL     13-92', { fondo: 0x9b978a, tinta: 0x25231f });

  // Right recess: soldier-course lintel, barred shopfront, small window
  caja(16.8, 23.6, 2.65, 2.98, G, 1.0, 'ladrillo', LAD2);
  cuad([16.8, 2.65, G], [23.6, 2.65, G], [23.6, 2.65, 1.0], [16.8, 2.65, 1.0], 'ladrillo', LAD2);
  for (let x = 16.9; x < 23.5; x += 0.24)
    pano('frente', x, x + 0.025, 2.65, 2.98, G - 0.012, 'liso', 0x75503f);
  ventana('frente', 17.3, 17.9, 1.85, 2.45, 3.0, { vidrio: 0x20282a, marco: MAR });
  ventana('frente', 18.7, 22.6, 0.2, 2.4, 3.0, { vidrio: 0x45524f, marco: MAR });
  for (let i = 1; i < 20; i++) {
    const x = 18.7 + i * 0.195;
    caja(x - 0.012, x + 0.012, 0.25, 2.35, 2.93, 2.99, 'metal', 0x9a8a5c);
  }
  for (let i = 0; i < 19; i++) {
    const x = 18.7 + i * 0.195, y = 0.55 + ((i * 7) % 9) * 0.18;
    caja(x, x + 0.195, y, y + 0.025, 2.94, 2.99, 'metal', 0x9a8a5c);
  }
  aviso('frente', 20.35, 20.95, 2.43, 2.58, 2.97, '13-94', { fondo: LAD, tinta: 0x2a2522 });

  // ---------- Low side annex ----------
  caja(XR, 30.7, 0, 3.2, 5.25, ZB, 'ladrillo', LAD);
  techo(XR, 30.7, 5.25, ZB, 3.22, 'concreto', 0x7d7a72);
  caja(XR, 30.7, 3.2, 3.55, 5.25, 5.45, 'ladrillo', LAD2);
  caja(30.5, 30.7, 3.2, 3.55, 5.45, ZB, 'ladrillo', LAD2);
  caja(XR, 30.5, 3.2, 3.55, ZB - 0.2, ZB, 'ladrillo', LAD2);
  ventana('frente', 27.0, 29.6, 0.9, 2.2, 5.25, { vidrio: 0x303a3c, marco: MAR, nx: 4 });
}
