export const medidas = { ancho: 31.7, fondo: 16.8, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8704f, BR2 = 0x8c5a41, CO = 0xa39d90, CO2 = 0x8b867b;
  const MA = 0x2b2826, VI = 0x55636b, CL = 0xa9aca0, OS = 0x2c3338;
  const PF = 0, PD = 31.65, G = 0.25;

  // Wall skin with real openings; the glass sits on the core, G behind the face
  function muro(cara, a0, a1, y0, y1, huecos) {
    const b = (u0, u1, v0, v1) => {
      if (u1 - u0 < 0.01 || v1 - v0 < 0.01) return;
      if (cara === 'frente') caja(u0, u1, v0, v1, PF, PF + G, 'ladrillo', BR);
      else caja(PD - G, PD, v0, v1, u0, u1, 'ladrillo', BR);
    };
    let u = a0;
    for (const h of huecos) {
      b(u, h[0], y0, y1);
      b(h[0], h[1], y0, h[2]);
      b(h[0], h[1], h[3], y1);
      u = h[1];
      if (h[4]) {
        ventana(cara, h[0], h[1], h[2], h[3], cara === 'frente' ? PF + G : PD - G,
          { vidrio: h[5] || VI, marco: MA, nx: h[4], ny: 1, grosor: 0.06 });
      }
    }
    b(u, a1, y0, y1);
  }

  // ---------- GROUND FLOOR VOLUMES ----------
  caja(4.3, 29.3, 0, 2.8, 0.6, 16.7, 'ladrillo', BR);
  caja(29.3, 31.1, 0, 2.8, 1.3, 12.7, 'ladrillo', BR);
  caja(29.3, 30.5, 0, 2.8, 12.7, 16.7, 'concreto', CO2);

  // ---------- UPPER CORES ----------
  caja(4.1, 29, 2.8, 12.1, 1.3, 16.7, 'ladrillo', BR);
  caja(4.1, 17.2, 2.8, 12.1, G, 1.3, 'ladrillo', BR);
  caja(19.5, 29, 2.8, 12.1, G, 1.3, 'ladrillo', BR);
  caja(29, PD - G, 2.8, 12.1, 3.3, 12.7, 'ladrillo', BR);

  // ---------- LEFT SET-BACK VOLUME ----------
  caja(0.3, 4.1, 0, 12.1, 3, 16.7, 'ladrillo', BR);
  caja(0.3, 4.1, 12.1, 12.5, 3, 3.25, 'ladrillo', BR);
  ventana('frente', 0.8, 3.6, 0.1, 2.3, 3, { vidrio: OS, marco: MA, nx: 3 });
  caja(0.7, 3.7, 2.35, 2.8, 2.8, 3, 'liso', 0x3a3a40);
  for (const y of [3.65, 6.6, 9.4]) {
    ventana('frente', 1.0, 3.4, y, y + 1.6, 3, { vidrio: VI, marco: MA, nx: 3 });
    caja(0.9, 3.5, y - 0.12, y, 2.9, 3, 'concreto', CO);
  }

  // ---------- MAIN FACADE (long side) ----------
  const nivel = [
    [2.8, 5.6, 3.65, 5.45],
    [5.6, 8.4, 6.7, 8.2],
    [8.4, 12.5, 9.45, 10.95]
  ];
  nivel.forEach((n, k) => {
    const s = n[2], t = n[3], c = k === 0 ? CL : VI;
    const h = [
      [5.4, 6.9, s, t, 2, c], [8.4, 9.9, s, t, 2, c],
      [11.9, 13.4, s, t, 2, c], [14.4, 15.9, s, t, 2, c],
      [17.2, 19.5, s - 0.1, t + 0.05, 0],
      [21, 22.5, s, t, 2, c], [23.6, 25.1, s, t, 2, c]
    ];
    if (k !== 1) h.push([26.7, 27.2, t - 0.95, t - 0.45, 1, OS]);
    muro('frente', 4.1, 29, n[0], n[1], h);
    ventana('frente', 17.4, 19.3, s - 0.1, t, 1.3, { vidrio: OS, marco: MA, nx: 3 });
    baranda('frente', 17.2, 19.5, s - 0.1, 0.12, { alto: 0.45, color: MA, cada: 0.4 });
  });
  // slabs of the recessed central loggias
  caja(17.2, 19.5, 2.8, 3.4, G, 1.3, 'concreto', CO);
  caja(17.2, 19.5, 5.5, 6.5, G, 1.3, 'concreto', CO);
  caja(17.2, 19.5, 8.25, 9.25, G, 1.3, 'concreto', CO);
  caja(17.2, 19.5, 11, 12.1, G, 1.3, 'concreto', CO);

  // ---------- RIGHT FACADE (side street) ----------
  muro('der', 3.3, 12.7, 2.8, 5.6, [
    [4.4, 5.85, 3.65, 5.45, 1, CL], [6.8, 7.28, 4.45, 4.92, 1, OS],
    [8.15, 9.65, 3.65, 5.45, 2, CL], [10.8, 12.3, 3.65, 5.45, 2, OS]
  ]);
  muro('der', 3.3, 12.7, 5.6, 8.4, [
    [4.4, 5.85, 6.7, 8.2, 2, VI], [8.1, 9.6, 6.7, 8.2, 2, VI],
    [10.75, 12.2, 6.7, 8.2, 2, 0x35507c]
  ]);
  muro('der', 3.3, 12.7, 8.4, 12.5, [
    [4.4, 5.85, 9.45, 10.95, 2, VI], [8.1, 11.95, 9.45, 10.95, 3, 0x83939a]
  ]);
  // low transoms of the second-floor windows
  for (const w of [[4.4, 5.85], [8.15, 9.65], [10.8, 12.3]])
    caja(31.4, 31.48, 3.98, 4.04, w[0], w[1], 'metal', MA);
  // rental notices
  aviso('der', 10.95, 12.0, 7.5, 7.95, 31.48, 'SE ARRIENDA', { fondo: 0xe6e9ee, tinta: 0x2c4a8c });
  aviso('der', 10.95, 11.85, 4.6, 5.2, 31.48, 'ARRIENDO', { fondo: 0xd9583a, tinta: 0xffffff });

  // ---------- OPEN CORNER ----------
  // second-floor terrace: slab and brick parapet
  caja(29, PD, 2.8, 3.0, 0, 3.3, 'concreto', CO);
  caja(29, PD, 3.0, 3.65, 0, 0.2, 'ladrillo', BR);
  caja(PD - 0.2, PD, 3.0, 3.65, 0.2, 3.3, 'ladrillo', BR);
  pano('frente', 29, PD, 2.8, 3.0, -0.005, 'ladrillo', BR);
  pano('der', 0, 3.3, 2.8, 3.0, PD + 0.005, 'ladrillo', BR);
  baranda('frente', 29, 31.55, 3.65, 0.1, { alto: 0.35, color: MA, cada: 1.2 });
  baranda('der', 0.1, 3.3, 3.65, 31.55, { alto: 0.35, color: MA, cada: 1.2 });
  // glazed core behind the terrace, floors 2 and 3
  caja(29, 30.9, 3.0, 8.4, 0.8, 3.3, 'concreto', CO);
  caja(29, 31.05, 5.6, 6.2, 0.65, 3.3, 'concreto', CO);
  ventana('der', 1.4, 3.25, 3.1, 5.55, 30.9, { vidrio: CL, marco: MA, nx: 2 });
  ventana('frente', 29.05, 30.35, 3.1, 5.55, 0.8, { vidrio: CL, marco: MA, nx: 2 });
  ventana('der', 1.4, 3.25, 6.2, 8.3, 30.9, { vidrio: OS, marco: MA, nx: 2 });
  ventana('frente', 29.05, 30.35, 6.2, 8.3, 0.8, { vidrio: OS, marco: MA, nx: 2 });
  baranda('der', 1.3, 3.3, 6.2, 31.0, { alto: 0.6, color: MA, cada: 0.5 });
  baranda('frente', 29, 30.4, 6.2, 0.7, { alto: 0.6, color: MA, cada: 0.5 });
  // round concrete column
  function columna(cx, cz, r, y0, y1) {
    const N = 12;
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', CO);
    }
  }
  columna(30.85, 0.85, 0.43, 0, 2.8);
  columna(30.85, 0.85, 0.43, 3.0, 8.4);
  // fourth floor: projecting brick box with a corner balcony
  caja(29, PD, 8.4, 9.3, 0, 3.3, 'ladrillo', BR);
  caja(29.02, PD - 0.03, 8.35, 8.4, 0.03, 3.28, 'concreto', CO);
  caja(PD - 0.35, PD, 9.3, 10.95, 0, 0.35, 'ladrillo', BR);
  caja(29, PD, 10.95, 12.1, 0, 3.3, 'ladrillo', BR);
  caja(29, PD, 12.1, 12.5, 0, G, 'ladrillo', BR);
  caja(PD - G, PD, 12.1, 12.5, G, 3.3, 'ladrillo', BR);
  caja(29, 30.4, 9.3, 10.95, 1.2, 3.3, 'liso', 0xd6d3ca);
  ventana('der', 1.3, 3.25, 9.32, 10.9, 30.4, { vidrio: VI, marco: MA, nx: 3 });
  ventana('frente', 29.05, 30.3, 9.32, 10.9, 1.2, { vidrio: VI, marco: MA, nx: 2 });
  baranda('der', 0.35, 3.3, 9.3, 31.5, { alto: 0.5, color: MA, cada: 0.6 });
  baranda('frente', 29, 31.3, 9.3, 0.15, { alto: 0.5, color: MA, cada: 0.6 });

  // ---------- STAIR / BALCONY STRIP, right rear ----------
  caja(29, 29.8, 2.8, 11.3, 12.7, 16.7, 'ladrillo', BR);
  caja(29.8, 30.8, 0, 11.3, 14.9, 16.3, 'ladrillo', BR);
  caja(29.8, 30.8, 0, 11.3, 16.3, 16.7, 'concreto', 0x7f8578);
  for (const y of [2.8, 5.6, 8.4]) {
    caja(29.8, 30.8, y, y + 0.2, 12.7, 14.9, 'concreto', CO);
    caja(30.65, 30.8, y + 0.2, y + 1.1, 12.7, 14.9, 'concreto', CO);
    ventana('der', 12.9, 14.8, y + 0.2, y + 2.35, 29.8, { vidrio: OS, marco: MA, nx: 2 });
  }
  caja(29.8, 30.8, 11.05, 11.3, 12.7, 14.9, 'concreto', CO);
  aviso('der', 13.1, 14.3, 4.15, 4.7, 29.88, 'ARRIENDO', { fondo: 0xc9502f, tinta: 0xffffff });
  pano('der', 12.8, 14.8, 0.05, 2.5, 30.52, 'metal', 0x777773);
  cuad([30.54, 1.25, 13.0], [30.54, 1.6, 13.0], [30.54, 2.3, 13.9], [30.54, 1.95, 13.9], 'liso', 0xc9c9c4);
  cuad([30.54, 1.25, 13.0], [30.54, 1.6, 13.0], [30.54, 0.9, 13.9], [30.54, 0.55, 13.9], 'liso', 0xc9c9c4);

  // ---------- GROUND FLOOR, SIDE STREET ----------
  const D = 31.1;
  caja(D, D + 0.08, 0, 0.12, 1.5, 12.7, 'concreto', CO2);
  // Linea Estetica
  ventana('der', 1.5, 2.85, 0.12, 2.3, D, { vidrio: 0x5d6870, marco: 0x77797c, nx: 2 });
  ventana('frente', 29.45, 30.95, 0.12, 2.3, 1.3, { vidrio: 0x5d6870, marco: 0x77797c, nx: 2 });
  ventana('der', 3.7, 5.2, 0.12, 2.3, D, { vidrio: 0x5d6870, marco: 0x77797c, nx: 2 });
  // perforated brick pier
  rejilla(2.95, 3.62, 0.25, 2.25, 3, 12, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 2 === 0) pano('der', a0, a1, y0, y1, D + 0.012, 'ladrillo', 0x4a2d22);
  }, { margenX: 0.03, margenY: 0.03 });
  caja(D, 31.42, 2.32, 2.8, 1.4, 3.0, 'liso', 0x55555c);
  aviso('der', 1.45, 2.95, 2.38, 2.74, 31.43, 'LÍNEA ESTÉTICA', { fondo: 0x55555c, tinta: 0xe8e2f4 });
  caja(D, 31.42, 2.32, 2.8, 3.55, 6.95, 'liso', 0x55555c);
  aviso('der', 4.2, 6.8, 2.36, 2.76, 31.43, 'LÍNEA ESTÉTICA', { fondo: 0x55555c, tinta: 0xcfc4ee });
  // violet flower logo
  pano('der', 3.8, 4.06, 2.43, 2.69, 31.435, 'liso', 0x8f7fd0);
  cuad([31.44, 2.38, 3.93], [31.44, 2.56, 4.11], [31.44, 2.74, 3.93], [31.44, 2.56, 3.75], 'liso', 0x8f7fd0);
  pano('der', 3.88, 3.98, 2.51, 2.61, 31.445, 'liso', 0xffffff);
  // white marks on the glass
  for (const z of [1.75, 4.95])
    cuad([31.18, 0.85, z], [31.18, 1.03, z + 0.18], [31.18, 1.21, z], [31.18, 1.03, z - 0.18], 'liso', 0xdfe6e4);
  // CeraVe poster
  caja(D, D + 0.08, 0.2, 2.27, 5.3, 6.95, 'metal', 0xc9ccd2);
  pano('der', 5.36, 6.89, 0.26, 2.21, D + 0.09, 'liso', 0xe9eff7);
  pano('der', 5.36, 6.89, 0.26, 0.62, D + 0.1, 'liso', 0x2a5fb8);
  aviso('der', 6.1, 6.82, 1.92, 2.16, D + 0.1, 'CeraVe', { fondo: 0xe9eff7, tinta: 0x1f4f9c });
  aviso('der', 5.42, 5.95, 2.0, 2.16, D + 0.1, 'NUEVA', { fondo: 0xc93545, tinta: 0xffffff });
  pano('der', 5.72, 5.95, 0.72, 1.35, D + 0.1, 'liso', 0x5f8fd0);
  pano('der', 6.12, 6.36, 0.72, 1.3, D + 0.1, 'liso', 0x7fc0cf);
  pano('der', 6.42, 6.64, 0.72, 1.3, D + 0.1, 'liso', 0xffffff);
  // Drogueria Colsubsidio
  ventana('der', 8.45, 10.0, 0.12, 2.3, D, { vidrio: 0x4a5358, marco: MA, nx: 3 });
  ventana('der', 10.0, 11.4, 0.12, 2.3, D, { vidrio: OS, marco: MA, nx: 2 });
  aviso('der', 9.75, 10.3, 0.2, 2.1, D + 0.1, '10%', { fondo: 0xd9d3e6, tinta: 0x4b2a78 });
  caja(D, 31.42, 2.3, 2.8, 8.3, 12.7, 'liso', 0x4b2459);
  pano('der', 8.3, 9.5, 2.3, 2.8, 31.43, 'liso', 0xdda02c);
  cuad([31.43, 2.3, 9.5], [31.43, 2.8, 9.5], [31.43, 2.8, 9.85], [31.43, 2.3, 9.5], 'liso', 0xdda02c);
  aviso('der', 8.6, 9.15, 2.4, 2.72, 31.44, 'CD', { fondo: 0xf0e6cf, tinta: 0x4b2459 });
  aviso('der', 10.3, 12.5, 2.36, 2.74, 31.44, 'Droguería Colsubsidio', { fondo: 0x4b2459, tinta: 0xf0b23a });
  pano('der', 11.75, 11.95, 1.4, 1.9, D + 0.02, 'liso', 0x2d2b2b);
  pano('der', 12.2, 12.5, 1.3, 2.0, D + 0.02, 'liso', 0xe4e2dc);

  // ---------- GROUND FLOOR, MAIN STREET ----------
  caja(29.3, 30.4, 2.32, 2.8, 1.0, 1.3, 'liso', 0x55555c);
  aviso('frente', 29.33, 30.38, 2.38, 2.74, 0.99, 'ESTÉTICA', { fondo: 0x55555c, tinta: 0xe8e2f4 });
  const tonos = [0x3b3b42, 0x5a4636, 0x2f4a45, 0x3b3b42, 0x55555c, 0x2f3d5a, 0x4a3b34, 0x33343a];
  rejilla(4.4, 29.2, 0.12, 2.3, 8, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.6, { vidrio: i % 2 ? OS : 0x4d585e, marco: MA, nx: i === 4 ? 2 : 3 });
    caja(a0 - 0.05, a1 + 0.05, 2.35, 2.8, 0.32, 0.6, 'liso', tonos[i]);
    pano('frente', a0 + 0.5, a1 - 0.5, 2.5, 2.66, 0.31, 'liso', 0xd8d5cb);
    caja(a0, a1, 0, 0.12, 0.5, 0.6, 'concreto', CO2);
  }, { margenX: 0.32, margenY: 0 });

  // ---------- BACK ----------
  for (let k = 0; k < 3; k++) {
    const s = nivel[k][2], t = nivel[k][3];
    for (let i = 0; i < 8; i++) {
      const a = 2 + i * 3.35;
      ventana('fondo', a, a + 1.5, s, t, 16.7, { vidrio: VI, marco: MA, nx: 2 });
    }
  }
  for (const a of [6, 14, 22]) pano('fondo', a, a + 1.1, 0, 2.2, 16.72, 'metal', 0x55585a);

  // ---------- ROOF ----------
  caja(0.3, 29, 12.1, 12.5, 16.45, 16.7, 'ladrillo', BR);
  caja(0.3, 0.55, 12.1, 12.5, 3.25, 16.45, 'ladrillo', BR);
  caja(4.1, 4.35, 12.1, 12.5, G, 3.25, 'ladrillo', BR);
  caja(28.75, 29, 12.1, 12.5, 12.7, 16.45, 'ladrillo', BR);
  caja(29, PD - G, 12.1, 12.5, 12.45, 12.7, 'ladrillo', BR);
  techo(0.55, 28.75, 3.25, 16.45, 12.12, 'concreto', 0x77746d);
  techo(4.35, 31.4, G, 3.25, 12.12, 'concreto', 0x77746d);
  techo(28.75, 31.4, 3.25, 12.45, 12.12, 'concreto', 0x77746d);
  // dark coping
  caja(4.1, PD, 12.5, 12.55, 0, G, 'ladrillo', BR2);
  caja(PD - G, PD, 12.5, 12.55, G, 12.7, 'ladrillo', BR2);
  // stair head, set well back
  caja(16.5, 20.5, 12.1, 13.6, 9, 13, 'ladrillo', BR);
  caja(16.4, 20.6, 13.6, 13.7, 8.9, 13.1, 'concreto', CO);
  // cellular antennas
  caja(29.2, 29.3, 12.1, 14.6, 2.6, 2.7, 'metal', 0x9a9c9c);
  caja(29.3, 29.55, 12.9, 14.6, 2.5, 2.8, 'liso', 0xd2d4d2);
  caja(28.95, 29.2, 12.7, 14.3, 2.5, 2.8, 'liso', 0xc4c7c6);
  caja(29.2, 29.3, 12.8, 14.2, 2.25, 2.6, 'metal', 0x8b8e8f);
  caja(29.5, 29.57, 12.1, 15.2, 7.8, 7.87, 'metal', 0x6f7274);
  caja(29.46, 29.62, 12.7, 14.1, 7.87, 8.12, 'liso', 0xc4c7c6);
  caja(29.46, 29.62, 12.1, 13.5, 8.12, 8.34, 'liso', 0xd2d4d2);
}
