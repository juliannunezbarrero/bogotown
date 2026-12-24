export const medidas = { ancho: 18, fondo: 29.7, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc3c5c3, JUNTA = 0x8b8e8f, REMATE = 0x85898b, OSCURO = 0x2b2d30;
  const BEIGE = 0xc9b996, BEIGE2 = 0xb7a682, VID = 0x46525a, VIDTOP = 0x4a4b57, LATERAL = 0xa9aaa6;
  const ZF = 22, ZR = 29.55, Y1 = 3.05, YT = 11.0;
  // curved top of the facade
  const T = x => 13.9 - 0.0165 * (x - 9.8) * (x - 9.8);
  const segs = [[0, 4.55], [5.15, 12.85], [13.4, 18]];
  const slots = [[4.55, 5.15], [12.85, 13.4]];
  const wins = [
    [[0.5, 1.95], [2.7, 4.1]],
    [[5.9, 7.3], [8.4, 9.8], [10.8, 12.2]],
    [[13.9, 15.25], [16.0, 17.45]]
  ];
  const floors = [[4.5, 6.4], [7.8, 9.6]];

  // ---------- main volumes ----------
  caja(0, 18, 0, YT, 1, ZF, 'concreto', LATERAL);
  caja(0, 18, 0, 10.2, ZF, ZR, 'concreto', LATERAL);
  caja(0, 18, 0, Y1, 0.6, 1, 'liso', BEIGE2);

  // ---------- white stone facade ----------
  const hl = (a, b, y) => pano('frente', a, b, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
  const vl = (x, a, b) => pano('frente', x - 0.01, x + 0.01, a, b, -0.008, 'liso', JUNTA);
  const diag = (xa, ya, xb, yb) => cuad([xa - 0.011, ya, -0.009], [xa + 0.011, ya, -0.009],
    [xb + 0.011, yb, -0.009], [xb - 0.011, yb, -0.009], 'liso', JUNTA);
  const bands = [[Y1, 4.5], [6.4, 7.8], [9.6, YT]];

  segs.forEach((s, k) => {
    const a = s[0], b = s[1];
    caja(a, b, Y1, YT, 0.15, 1, 'concreto', BLANCO);
    bands.forEach(bd => {
      caja(a, b, bd[0], bd[1], 0, 0.15, 'concreto', BLANCO);
      const h = (bd[1] - bd[0]) / 3;
      for (let i = 0; i <= 3; i++) {
        if (i === 0 && bd[0] === Y1) continue;
        hl(a, b, bd[0] + h * i + (i === 0 ? 0.013 : i === 3 ? -0.013 : 0));
      }
      wins[k].forEach(w => {
        diag(w[0] + 0.1, bd[0] + 0.02, w[0] - 0.17, bd[0] + h);
        diag(w[1] - 0.1, bd[0] + 0.02, w[1] + 0.17, bd[0] + h);
        vl((w[0] + w[1]) / 2, bd[0] + h, bd[0] + 2 * h);
        vl(w[0], bd[0] + 2 * h, bd[1]);
        vl(w[1], bd[0] + 2 * h, bd[1]);
      });
    });
    floors.forEach((f, fi) => {
      let x = a;
      const cortes = wins[k].concat([[b, b]]);
      cortes.forEach(w => {
        caja(x, w[0], f[0], f[1], 0, 0.15, 'concreto', BLANCO);
        for (let i = 1; i < 4; i++) hl(x, w[0], f[0] + (f[1] - f[0]) * i / 4);
        x = w[1];
      });
      wins[k].forEach((w, wi) => {
        ventana('frente', w[0], w[1], f[0], f[1], 0.15, {vidrio: VID, marco: OSCURO, grosor: 0.07, saliente: 0.07});
        caja(w[0], w[1], f[1] - 0.48, f[1] - 0.42, 0.07, 0.15, 'metal', OSCURO);
        caja(w[0], w[1], f[0] + 0.42, f[0] + 0.48, 0.07, 0.15, 'metal', OSCURO);
        if (fi === 1 && k === 1 && wi === 1) {
          // open awning sash
          const yh = f[1] - 0.45, yl = f[1] - 0.95;
          cuad([w[0] + 0.05, yh, 0.07], [w[1] - 0.05, yh, 0.07], [w[1] - 0.05, yl, -0.35], [w[0] + 0.05, yl, -0.35], 'vidrio', 0x9aa6ac);
          caja(w[0] + 0.03, w[1] - 0.03, yl - 0.03, yl + 0.03, -0.38, -0.33, 'metal', OSCURO);
          [w[0] + 0.03, w[1] - 0.09].forEach(q =>
            cuad([q, yh, 0.06], [q + 0.06, yh, 0.06], [q + 0.06, yl, -0.36], [q, yl, -0.36], 'metal', OSCURO));
        }
      });
    });
  });

  // dark vertical slots
  slots.forEach(s => {
    caja(s[0], s[1], Y1, Math.min(T(s[0]), T(s[1])) - 0.3, 0.55, 1, 'metal', 0x4b4a4b);
    caja(s[0] + 0.2, s[0] + 0.32, Y1, Math.min(T(s[0]), T(s[1])) - 0.35, 0.43, 0.55, 'metal', 0x353537);
  });

  // ---------- top floor: glazing under the arch ----------
  const topWins = [[[0.5, 4.5]], [[5.2, 7.9], [8.65, 12.8]], [[13.45, 17.5]]];
  segs.forEach((s, k) => {
    let x = s[0];
    topWins[k].concat([[s[1], s[1]]]).forEach(w => {
      const top = Math.min(T(x), T(w[0])) - 0.12;
      caja(x, w[0], YT, top, 0, 0.3, 'concreto', BLANCO);
      if (w[0] - x > 0.3) for (let y = YT + 0.48; y < top - 0.3; y += 0.48) hl(x, w[0], y);
      x = w[1];
    });
    topWins[k].forEach(w => {
      const n = Math.round((w[1] - w[0]) / 0.45), d = (w[1] - w[0]) / n;
      for (let i = 0; i < n; i++) {
        const p = w[0] + i * d, q = p + d;
        cuad([p, YT, 0.15], [q, YT, 0.15], [q, T(q) - 0.12, 0.15], [p, T(p) - 0.12, 0.15], 'vidrio', VIDTOP);
      }
      const alto = x0 => T(x0) - 0.3 - YT;
      const main = [0, Math.round(n * 0.37), Math.round(n * 0.55), n];
      for (let i = 0; i <= n; i++) {
        const c = Math.min(w[1] - 0.035, Math.max(w[0] + 0.035, w[0] + i * d));
        const entero = main.indexOf(i) >= 0;
        const y0 = entero ? YT : YT + alto(c) * 0.52;
        const g = entero ? 0.035 : 0.02;
        caja(c - g, c + g, y0, T(c) - 0.2, 0.07, 0.15, 'metal', OSCURO);
      }
      caja(w[0], w[1], YT, YT + 0.07, 0.05, 0.15, 'metal', OSCURO);
      // stepped transoms of the opening sashes
      for (let m = 0; m < 3; m++) {
        const p = w[0] + main[m] * d, q = w[0] + main[m + 1] * d;
        const h = Math.min(alto(p), alto(q));
        const yt = YT + h * 0.52;
        caja(p, q, yt - 0.03, yt + 0.03, 0.06, 0.15, 'metal', OSCURO);
        if (m !== 1) caja(p, q, YT + h * 0.2 - 0.025, YT + h * 0.2 + 0.025, 0.06, 0.15, 'metal', OSCURO);
      }
    });
    // slot cheeks
    [s[0], s[1]].forEach(e => {
      if (e > 0 && e < 18)
        cuad([e, YT, 0], [e, YT, 1], [e, T(e), 1], [e, T(e), 0], 'concreto', 0x9b9d9c);
    });
  });

  // ---------- vaulted roof, fascia and rear wall ----------
  const br = [0, 0.9, 1.8, 2.7, 3.6, 4.55, 5.15, 6, 6.9, 7.9, 8.9, 9.8, 10.8, 11.8, 12.85, 13.4, 14.3, 15.2, 16.1, 17, 18];
  for (let i = 0; i < br.length - 1; i++) {
    const a = br[i], b = br[i + 1], ta = T(a), tb = T(b);
    const hueco = a === 4.55 || a === 12.85;
    const z0 = hueco ? 0.55 : -0.08;
    cuad([a, ta, z0], [b, tb, z0], [b, tb, ZF], [a, ta, ZF], 'metal', 0x7d8285);
    cuad([a, ta - 0.35, z0], [b, tb - 0.35, z0], [b, tb, z0], [a, ta, z0], 'concreto', hueco ? 0x4b4a4b : REMATE);
    if (!hueco) cuad([a, ta - 0.35, z0], [b, tb - 0.35, z0], [b, tb - 0.35, 0.2], [a, ta - 0.35, 0.2], 'liso', 0x63676a);
    cuad([a, 10.2, ZF], [b, 10.2, ZF], [b, tb, ZF], [a, ta, ZF], 'concreto', LATERAL);
  }
  segs.forEach(s => s.forEach(e =>
    cuad([e, T(e) - 0.35, -0.08], [e, T(e) - 0.35, 0.02], [e, T(e), 0.02], [e, T(e), -0.08], 'concreto', REMATE)));
  [0, 18].forEach(x =>
    cuad([x, YT, 0], [x, YT, ZF], [x, T(x), ZF], [x, T(x), 0], 'concreto', LATERAL));

  // ---------- ground floor ----------
  cuad([0, Y1 - 0.01, 0], [18, Y1 - 0.01, 0], [18, Y1 - 0.01, 0.62], [0, Y1 - 0.01, 0.62], 'liso', BEIGE);
  slots.forEach(s => caja(s[0], s[1], Y1 - 0.01, Y1 + 0.12, 0, 0.6, 'concreto', BLANCO));
  [[0, 0.8], [3.3, 4.1], [6.65, 7.15], [8.3, 8.7], [10.7, 11.05], [15.7, 16.1], [17.25, 18]].forEach(p => {
    caja(p[0], p[1], 0, Y1, 0.05, 0.6, 'concreto', BEIGE);
    pano('frente', p[0], p[1], 1.0, 1.02, 0.042, 'liso', 0x9c8d6d);
    pano('frente', p[0], p[1], 2.05, 2.07, 0.042, 'liso', 0x9c8d6d);
  });
  // flared base of the end pier
  cuad([17.1, 0, 0.0], [18, 0, 0.0], [18, 1.2, 0.045], [17.25, 1.2, 0.045], 'concreto', BEIGE);
  // stone lintels
  caja(0.8, 3.3, 2.45, Y1, 0.05, 0.6, 'concreto', BEIGE);
  caja(8.7, 10.7, 2.35, Y1, 0.12, 0.6, 'concreto', BEIGE);
  caja(16.1, 17.25, 2.35, Y1, 0.12, 0.6, 'concreto', BEIGE);
  aviso('frente', 9.5, 9.9, 2.6, 2.78, 0.11, 'L-2', {fondo: BEIGE, tinta: 0x2a2620});
  aviso('frente', 16.5, 16.9, 2.6, 2.78, 0.11, 'L-1', {fondo: BEIGE, tinta: 0x2a2620});

  // left roller shutter
  pano('frente', 0.8, 3.3, 0, 2.45, 0.59, 'metal', 0x3b332e);
  for (let y = 0.15; y < 2.4; y += 0.2) caja(0.8, 3.3, y, y + 0.04, 0.55, 0.59, 'metal', 0x51473f);

  // left shop
  caja(4.1, 6.65, 0, 0.45, 0.35, 0.6, 'concreto', BEIGE);
  ventana('frente', 4.1, 6.65, 0.45, 2.98, 0.6, {vidrio: 0x3a3d40, marco: OSCURO, nx: 2, ny: 1});

  // display window beside L-2
  caja(7.15, 8.3, 0, 0.5, 0.35, 0.6, 'concreto', BEIGE);
  ventana('frente', 7.15, 8.3, 0.5, 2.98, 0.6, {vidrio: 0x6a3c3a, marco: OSCURO});
  pano('frente', 7.22, 8.23, 2.35, 2.9, 0.57, 'liso', 0x25222a);

  // L-2 entrance
  ventana('frente', 8.7, 9.75, 0, 2.35, 0.6, {vidrio: 0x24302c, marco: 0x151617, grosor: 0.09});
  pano('frente', 9.1, 9.58, 0.4, 2.2, 0.56, 'liso', 0xd673bd);
  for (let i = 0; i < 9; i++) pano('frente', 9.18, 9.5, 0.75 + i * 0.14, 0.79 + i * 0.14, 0.552, 'liso', 0x8a3f78);
  aviso('frente', 9.13, 9.55, 2.02, 2.15, 0.55, 'SEXOSENTIDO', {fondo: 0xd673bd, tinta: 0x4a1840});
  pano('frente', 9.75, 10.7, 0, 2.35, 0.585, 'liso', 0xd9d7d3);
  aviso('frente', 9.82, 10.65, 1.35, 1.62, 0.575, 'sexosentido', {fondo: 0xd9d7d3, tinta: 0x8a2030});
  pano('frente', 10.17, 10.3, 1.68, 1.82, 0.575, 'liso', 0x8a2030);
  caja(8.7, 10.7, 0, 0.06, 0.2, 0.6, 'concreto', 0x9a7a62);

  // large dark shopfront
  caja(11.05, 15.7, 0, 0.4, 0.35, 0.6, 'concreto', BEIGE2);
  ventana('frente', 11.05, 15.7, 0.4, 2.5, 0.6, {vidrio: 0x2f383a, marco: 0x17191a, nx: 4, ny: 1});
  caja(11.05, 15.7, 2.5, Y1 - 0.02, 0.4, 0.6, 'liso', 0x1d2524);
  aviso('frente', 14.1, 15.6, 2.56, 2.98, 0.385, 'RIEZ', {fondo: 0x1d2524, tinta: 0xb9c9c2});
  // QR panel
  pano('frente', 11.13, 11.5, 1.85, 2.2, 0.56, 'liso', 0xe6e6e6);
  rejilla(11.16, 11.47, 1.88, 2.17, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, 0.552, 'liso', 0x1c1c1c);
  }, {margenX: 0.005, margenY: 0.005});

  // L-1 dark entrance
  ventana('frente', 16.1, 17.25, 0, 2.35, 0.6, {vidrio: 0x2a2522, marco: 0x1b1a19, nx: 2, ny: 1});
  caja(16.62, 16.66, 0.9, 1.4, 0.48, 0.56, 'metal', 0x9a9a98);

  // projecting white blade sign
  caja(17.76, 17.84, 2.68, 3.16, -0.62, -0.1, 'liso', 0xe9e9e6);
  caja(17.78, 17.82, 2.9, 2.95, -0.12, 0.06, 'metal', OSCURO);
  aviso('izq', -0.58, -0.14, 2.82, 3.02, 17.75, 'L-1', {fondo: 0xe9e9e6, tinta: 0x3a4446});
  aviso('der', -0.58, -0.14, 2.82, 3.02, 17.85, 'L-1', {fondo: 0xe9e9e6, tinta: 0x3a4446});

  // ---------- rear (inferred) ----------
  techo(0.2, 17.8, ZF, ZR - 0.2, 10.22, 'concreto', 0x85857f);
  caja(0, 0.2, 10.2, 10.7, ZF, ZR, 'concreto', LATERAL);
  caja(17.8, 18, 10.2, 10.7, ZF, ZR, 'concreto', LATERAL);
  caja(0.2, 17.8, 10.2, 10.7, ZR - 0.2, ZR, 'concreto', LATERAL);
  rejilla(0.6, 17.4, 3.6, 10.0, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZR, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.7});
  rejilla(0.6, 17.4, 0.9, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZR, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  }, {margenX: 0.8, margenY: 0});
  rejilla(2.5, 16.5, 10.85, 12.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: OSCURO, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
}
