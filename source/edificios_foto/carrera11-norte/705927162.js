export const medidas = { ancho: 29.8, fondo: 27.8, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694e, BR2 = 0x9a5d45, SOL = 0xb5765a, CRE = 0xd8d1bc, CON = 0x8d8175,
        MAR = 0x77736b, VID = 0x8fa3ab, VOS = 0x4a555c, MAD = 0xb5733a, MAD2 = 0x9a5c2a, SOF = 0x8a7a6c;
  const W = 29.8, PISO = 2.7, Y0 = 2.6, YT = 14.0, YP = 14.4, ZB = 27.5;
  const L = 'ladrillo';

  // ---------- main masses ----------
  caja(0.5, 29.3, 0, Y0, 2.1, ZB, L, BR2);
  caja(0.1, 29.7, Y0, YT, 1.2, ZB, L, BR);
  techo(0.3, 29.5, 1.4, ZB - 0.2, YT + 0.02, 'concreto', 0x77726c);
  const sof = (x0, x1, z0, z1) =>
    cuad([x0, Y0, z0], [x1, Y0, z0], [x1, Y0, z1], [x0, Y0, z1], 'concreto', SOF);
  sof(0.1, 29.7, 1.0, 2.1);
  sof(0.1, 0.5, 2.1, ZB);
  sof(29.3, 29.7, 2.1, ZB);

  // parapets
  caja(0.1, 0.32, YT, YP, 4, ZB, L, BR);
  caja(29.48, 29.7, YT, YP, 4, ZB, L, BR);
  caja(0.1, 29.7, YT, YP, ZB - 0.22, ZB, L, BR);
  caja(0.08, 0.36, YP, YP + 0.08, 4, ZB, 'concreto', CON);
  caja(29.44, 29.72, YP, YP + 0.08, 4, ZB, 'concreto', CON);
  caja(0.1, 29.7, YP, YP + 0.08, ZB - 0.26, ZB + 0.02, 'concreto', CON);

  // gable with thick concrete coping; zc = front of coping, zf = brick face
  const gable = (x0, x1, yE, yP, zc, zf, zb, ov) => {
    const xm = (x0 + x1) / 2, t = 0.32;
    for (const z of [zf, zb]) {
      cuad([x0, yE, z], [xm, yE, z], [xm, yP, z], [(x0 + xm) / 2, (yE + yP) / 2, z], L, BR);
      cuad([x1, yE, z], [xm, yE, z], [xm, yP, z], [(x1 + xm) / 2, (yE + yP) / 2, z], L, BR);
    }
    for (const xo of [x0 - ov, x1 + ov]) {
      cuad([xo, yE + t, zc], [xm, yP + t, zc], [xm, yP + t, zb], [xo, yE + t, zb], 'concreto', CON);
      cuad([xo, yE, zc], [xm, yP, zc], [xm, yP, zb], [xo, yE, zb], 'concreto', SOF);
      cuad([xo, yE, zc], [xm, yP, zc], [xm, yP + t, zc], [xo, yE + t, zc], 'concreto', 0x9b8f82);
      cuad([xo, yE, zb], [xm, yP, zb], [xm, yP + t, zb], [xo, yE + t, zb], 'concreto', CON);
      cuad([xo, yE, zc], [xo, yE, zb], [xo, yE + t, zb], [xo, yE + t, zc], 'concreto', CON);
    }
  };

  // ---------- symmetric wings and end bays ----------
  for (const der of [false, true]) {
    const M = (a, b) => der ? [W - b, W - a] : [a, b];
    const box = (a, b, y0, y1, z0, z1, m, c) => { const [p, q] = M(a, b); caja(p, q, y0, y1, z0, z1, m, c); };
    const win = (a, b, y0, y1, z, o) => { const [p, q] = M(a, b); ventana('frente', p, q, y0, y1, z, o); };

    // End bay: projecting piers, recessed window column, deep top-floor opening
    box(0.1, 0.95, Y0, YP, 0.15, 1.2, L, BR);
    box(3.35, 4.2, Y0, YP, 0.15, 1.2, L, BR);
    box(0.95, 3.35, Y0, 11.75, 0.35, 1.2, L, BR);
    box(0.95, 3.35, 13.55, YP, 0.15, 1.2, L, BR);
    box(0.1, 4.2, YT, YP, 1.2, 4, L, BR);
    box(0.95, 3.35, Y0, 3.65, 0.22, 0.35, L, BR);
    box(0.95, 3.35, 3.52, 3.68, 0.17, 0.35, L, SOL);
    box(0.1, 4.2, Y0, 2.84, 0.12, 0.35, L, SOL);
    { const [p, q] = M(0.1, 4.2); sof(p, q, 0.12, 1.0); }
    for (let k = 0; k < 4; k++) {
      const y = k * PISO;
      if (k > 0) box(0.95, 3.35, 2.62 + y, 3.65 + y, 0.23, 0.35, 'concreto', CRE);
      win(0.97, 3.33, 3.68 + y, (k === 3 ? 5.42 : 5.3) + y, k === 3 ? 1.2 : 0.35,
        { vidrio: k % 2 ? 0xa3b2b7 : VID, marco: MAR, nx: 2 });
    }
    { const [p, q] = M(0.1, 4.2); gable(p, q, YP, 15.45, 0.02, 0.15, 4, 0.08); }

    // Wing: brick layer around the three window columns
    box(4.2, 4.9, Y0, YP, 1.0, 1.2, L, BR);
    box(5.35, 6.15, Y0, YP, 1.0, 1.2, L, BR);
    box(8.1, 8.8, Y0, YP, 1.0, 1.2, L, BR);
    box(10.65, 11.3, Y0, YP, 1.0, 1.2, L, BR);
    box(4.9, 5.35, Y0, 4.2, 1.0, 1.2, L, BR);
    box(6.15, 8.1, 13.4, YP, 1.0, 1.2, L, BR);
    box(8.8, 10.65, 13.6, YP, 1.0, 1.2, L, BR);
    box(4.2, 11.3, YT, YP, 1.0, 1.4, L, BR);
    box(4.2, 11.3, YP, YP + 0.1, 0.96, 1.44, L, BR2);
    // soldier course at the bottom edge (interrupted by the pale column)
    box(4.2, 6.15, Y0, 2.84, 0.97, 1.2, L, SOL);
    box(8.1, 11.3, Y0, 2.84, 0.97, 1.2, L, SOL);
    for (let k = 0; k < 4; k++) {
      const y = k * PISO;
      // narrow window
      win(4.92, 5.33, 4.2 + y, 5.25 + y, 1.2, { vidrio: VOS, marco: MAR, grosor: 0.05 });
      box(4.9, 5.35, 5.25 + y, k === 3 ? YP : 6.9 + y, 1.0, 1.2, L, BR);
      box(4.85, 5.4, 5.25 + y, 5.47 + y, 0.985, 1.2, L, SOL);
      // pale concrete spandrels and window
      box(6.15, 8.1, k ? 2.62 + y : Y0, 3.68 + y, 1.04, 1.2, 'concreto', CRE);
      win(6.17, 8.08, 3.7 + y, 5.3 + y, 1.2, { vidrio: k === 1 ? 0xb4bfc2 : VID, marco: MAR, nx: 2 });
      // window with brick spandrels
      win(8.92, 10.53, 3.75 + y, 5.3 + y, 1.2, { vidrio: k === 1 ? VOS : VID, marco: MAR, nx: 2 });
      box(8.8, 10.65, 5.32 + y, 5.54 + y, 1.14, 1.2, L, SOL);
      box(8.8, 10.65, 3.55 + y, 3.73 + y, 1.12, 1.2, L, SOL);
    }

    // Broad chimney beside the central gable
    box(10.5, 11.4, YT, 16.6, 1.6, 3.2, L, BR);
    box(10.44, 11.46, 16.6, 16.8, 1.54, 3.26, 'concreto', CON);
    box(10.6, 11.3, 16.15, 16.4, 1.57, 1.6, 'metal', 0x3c3733);
    // Chimney on the side wall
    box(0.12, 0.85, YT, 16.1, 9, 10.1, L, BR);
    box(0.08, 0.9, 16.1, 16.25, 8.95, 10.15, 'concreto', CON);

    // Side facade: blank brick with one window column towards the back
    const cara = der ? 'der' : 'izq', px = der ? 29.7 : 0.1;
    for (let k = 0; k < 4; k++) {
      const y = k * PISO, pp = der ? px + 0.02 : px - 0.02;
      pano(cara, 19, 21.4, k ? 2.62 + y : Y0, 3.7 + y, pp, 'concreto', CRE);
      ventana(cara, 19, 21.4, 3.7 + y, 5.3 + y, px, { vidrio: VID, marco: MAR, nx: 2 });
    }
  }

  // ---------- central bay ----------
  const CX0 = 11.3, CX1 = 18.6, CE = 14.6, CP = 16.15, xm = (CX0 + CX1) / 2;
  for (const [a, b] of [[CX0, 12.5], [17.4, CX1]]) {
    caja(a, b, Y0, CE, 0.2, 1.2, L, BR);
    caja(a, b, Y0, 2.84, 0.17, 1.2, L, SOL);
    sof(a, b, 0.17, 1.0);
  }
  caja(CX0, CX1, YT, CE, 1.2, 8, L, BR);
  caja(12.5, 17.4, 13.5, CE, 1.0, 1.2, L, BR);
  gable(CX0, CX1, CE, CP, 0.05, 1.0, 8, 0.12);
  // pier tops running up to the coping
  const yG = x => CE + (CP - CE) * (1 - Math.abs(x - xm) / (xm - CX0));
  for (const [e, i] of [[CX0, 12.5], [CX1, 17.4]]) {
    const m = (e + i) / 2;
    cuad([e, CE, 0.2], [i, CE, 0.2], [i, yG(i), 0.2], [m, yG(m), 0.2], L, BR);
    cuad([i, CE, 0.2], [i, CE, 1.0], [i, yG(i), 1.0], [i, yG(i), 0.2], L, BR);
  }
  // triangular attic window
  for (const s of [-1, 1]) {
    cuad([xm, 14.72, 0.97], [xm + s * 2.2, 14.72, 0.97], [xm + s * 1.1, 15.24, 0.97], [xm, 15.76, 0.97], 'metal', MAR);
    cuad([xm + s * 0.04, 14.8, 0.94], [xm + s * 1.9, 14.8, 0.94], [xm + s * 0.97, 15.22, 0.94], [xm + s * 0.04, 15.64, 0.94], 'vidrio', VOS);
  }
  for (let k = 0; k < 4; k++) {
    const y = k * PISO;
    caja(12.5, 17.4, k ? 2.7 + y : Y0, 3.35 + y, 1.03, 1.2, 'concreto', CRE);
    caja(12.5, 17.4, 3.31 + y, 3.38 + y, 0.99, 1.2, 'metal', 0x5d5a54);
    for (const [a, b] of [[12.52, 14.87], [15.03, 17.38]]) {
      ventana('frente', a, b, 3.8 + y, 5.4 + y, 1.2, { vidrio: k === 1 ? VOS : (k === 2 ? 0xa9bccb : VID), marco: MAR, nx: 2 });
      ventana('frente', a, b, 3.38 + y, 3.8 + y, 1.2, { vidrio: VID, marco: MAR, nx: 2, grosor: 0.05 });
    }
    caja(14.86, 15.04, 3.38 + y, 5.4 + y, 1.08, 1.2, 'metal', 0x858178);
  }

  // for-sale / rental signs behind the glass
  aviso('frente', 12.6, 13.55, 4.2, 5.2, 1.12, 'ARRIENDO VENDO', { fondo: 0xf0eeea, tinta: 0xb03030 });
  aviso('frente', 2.3, 3.2, 4.45, 5.1, 0.27, 'SE VENDE SE ARRIENDA', { fondo: 0xeeeeee, tinta: 0xa04040 });
  aviso('frente', 22.35, 23.0, 4.6, 5.0, 1.12, 'VENTA', { fondo: 0xc22a2a, tinta: 0xffffff });

  // ---------- ground floor ----------
  const ZG = 2.1;
  const reja = (x0, x1, y0, y1) => {
    ventana('frente', x0, x1, y0, y1, ZG, { vidrio: 0x9aa5a6, marco: 0x55534e, nx: 2 });
    caja(x0 - 0.08, x1 + 0.08, y0 - 0.14, y0, ZG - 0.08, ZG, L, SOL);
    const w = x1 - x0, h = y1 - y0, r = 0.75, z = ZG - 0.05, g = 0.014;
    for (let c = -h * r + 0.15; c < w - 0.05; c += 0.3) {
      const v0 = Math.max(0, -c / r), v1 = Math.min(h, (w - c) / r);
      if (v1 - v0 < 0.08) continue;
      const u0 = c + v0 * r, u1 = c + v1 * r;
      for (const f of [u => x0 + u, u => x1 - u]) {
        const a = f(u0), b = f(u1);
        cuad([a - g, y0 + v0, z], [a + g, y0 + v0, z], [b + g, y0 + v1, z], [b - g, y0 + v1, z], 'metal', 0x4a4a47);
      }
    }
  };
  reja(5.8, 7.2, 0.75, 2.2);
  reja(7.7, 10.15, 0.75, 2.2);
  reja(18.9, 21.2, 0.75, 2.3);
  reja(25.5, 27.6, 0.75, 2.3);
  ventana('frente', 10.6, 11.65, 0.3, 2.3, ZG, { vidrio: 0x3f474b, marco: 0x55534e });
  ventana('frente', 22.7, 23.1, 1.1, 2.2, ZG, { vidrio: VOS, marco: MAR });
  // brick supports
  caja(11.75, 12.5, 0, Y0, 1.2, ZG, L, BR2);
  caja(23.6, 24.5, 0, Y0, 1.15, ZG, L, BR);
  caja(28.5, 29.3, 0, Y0, 1.3, ZG, L, BR);

  // entrance: cream surround, timber double door and side lights
  caja(12.5, 15.95, 0, 0.1, 1.2, ZG, L, BR2);
  caja(12.5, 15.95, 0, Y0, 1.95, ZG, 'liso', CRE);
  caja(12.96, 13.14, 0.1, 2.25, 1.8, 1.95, 'liso', 0xe2dccb);
  caja(15.26, 15.44, 0.1, 2.25, 1.8, 1.95, 'liso', 0xe2dccb);
  caja(13.14, 15.26, 0.1, 2.22, 1.88, 1.95, 'liso', MAD2);
  for (const a of [13.22, 14.22]) {
    const b = a + 0.96;
    caja(a, b, 0.1, 2.14, 1.84, 1.88, 'liso', MAD);
    ventana('frente', a + 0.12, b - 0.12, 1.08, 2.02, 1.84, { vidrio: 0x33302b, marco: MAD, nx: 3, ny: 3, saliente: 0.03, grosor: 0.05 });
    caja(a + 0.12, a + 0.45, 0.28, 0.92, 1.815, 1.84, 'liso', 0xc3814a);
    caja(a + 0.51, b - 0.12, 0.28, 0.92, 1.815, 1.84, 'liso', 0xc3814a);
  }
  caja(14.1, 14.14, 0.95, 1.2, 1.79, 1.84, 'metal', 0xc0a860);
  caja(14.26, 14.3, 0.95, 1.2, 1.79, 1.84, 'metal', 0xc0a860);
  for (const [a, b] of [[12.54, 12.94], [15.47, 15.87]]) {
    caja(a, b, 0.1, 2.2, 1.9, 1.95, 'liso', MAD);
    ventana('frente', a + 0.05, b - 0.05, 0.55, 2.1, 1.9, { vidrio: 0x3a3630, marco: MAD, nx: 2, ny: 5, saliente: 0.03, grosor: 0.05 });
  }
  caja(14.05, 14.37, 2.3, 2.56, 1.92, 1.95, 'metal', 0x3d4a3f);
  // building name
  aviso('frente', 16.5, 17.95, 1.75, 2.1, ZG - 0.02, 'LA HACIENDA', { fondo: BR2, tinta: 0x2c2420 });
  caja(17.05, 17.4, 2.15, 2.4, ZG - 0.04, ZG, 'metal', 0x2c2420);
  caja(16.08, 16.25, 1.2, 1.5, ZG - 0.05, ZG, 'metal', 0x6d7072);

  // ---------- rear facade (inferred, same rhythm) ----------
  for (let k = 0; k < 4; k++) {
    const y = k * PISO;
    for (const [a, b, claro] of [[1.2, 3.8, 1], [5.6, 7.4, 0], [9, 11.4, 1], [12.8, 14.4, 0], [15.4, 17, 0], [18.4, 20.8, 1], [22.4, 24.2, 0], [26, 28.6, 1]]) {
      if (claro) pano('fondo', a, b, k ? 2.62 + y : Y0, 3.7 + y, ZB + 0.02, 'concreto', CRE);
      ventana('fondo', a, b, 3.7 + y, 5.3 + y, ZB, { vidrio: VID, marco: MAR, nx: 2 });
    }
  }
  for (const a of [2, 7, 12, 17, 22, 26])
    ventana('fondo', a, a + 1.9, 0.8, 2.2, ZB, { vidrio: VOS, marco: MAR, nx: 2 });

  // ---------- roof: glazed skylight and service volume ----------
  caja(12.4, 17.4, YT, 14.4, 9, 14, L, BR);
  inclinado(12.4, 17.4, 14.4, 9, 15.3, 11.5, 'vidrio', 0x9db4c0);
  inclinado(12.4, 17.4, 15.3, 11.5, 14.4, 14, 'vidrio', 0x9db4c0);
  for (const x of [12.4, 17.4])
    cuad([x, 14.4, 9], [x, 14.4, 11.5], [x, 15.3, 11.5], [x, 14.85, 10.25], 'metal', MAR);
  for (const x of [12.4, 17.4])
    cuad([x, 14.4, 14], [x, 14.4, 11.5], [x, 15.3, 11.5], [x, 14.85, 12.75], 'metal', MAR);
  caja(13, 16.8, YT, 16, 17, 21, L, BR);
  caja(12.9, 16.9, 16, 16.15, 16.9, 21.1, 'concreto', CON);
}
