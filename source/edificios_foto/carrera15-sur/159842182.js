export const medidas = { ancho: 16.1, fondo: 14.7, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.1, BLANCO = 0xe9e9e6, LADO = 0xd3d0c8, OCRE = 0xd99a35, MARCO = 0xd9dad6;
  const VID = 0x59666b, NEGRO = 0x1d1e20, ZC = 0.5, ZB = 14.6;

  // ---------- main volume ----------
  caja(0, W, 0, 10.05, ZC, ZB, 'liso', LADO);

  // ---------- facade bays: piers, spandrels and recessed openings ----------
  // x0,x1 = bay, a,b = openings, p = wall plane, h = openings in height
  const bays = [
    { x0: 0,     x1: 3.0,   a: 0.55, b: 2.7,   p: 0.3, h: [[0, 2.75], [3.95, 6.0], [6.95, 8.85]] },
    { x0: 3.0,   x1: 6.45,  a: 3.3,  b: 6.1,   p: 0,   h: [[0, 2.75], [3.95, 6.0], [6.95, 8.85]] },
    { x0: 6.45,  x1: 9.15,  a: 6.75, b: 8.85,  p: 0,   h: [[0, 2.85], [3.95, 6.0], [6.95, 7.65], [8.2, 8.85]] },
    { x0: 9.15,  x1: 12.75, a: 9.5,  b: 12.4,  p: 0,   h: [[0, 2.75], [3.95, 6.05], [7.05, 8.9]] },
    { x0: 12.75, x1: W,     a: 13.1, b: 15.45, p: 0.3, h: [[0, 2.75], [3.95, 6.05], [7.05, 8.9]] }
  ];
  const R = 0.15;
  for (const v of bays) {
    caja(v.x0, v.x1, 0, 9.1, v.p + R, ZC, 'liso', BLANCO);
    caja(v.x0, v.a, 0, 9.1, v.p, v.p + R, 'liso', BLANCO);
    caja(v.b, v.x1, 0, 9.1, v.p, v.p + R, 'liso', BLANCO);
    let y = 0;
    for (const [h0, h1] of v.h) {
      if (h0 > y) caja(v.a, v.b, y, h0, v.p, v.p + R, 'liso', BLANCO);
      y = h1;
    }
    caja(v.a, v.b, y, 9.1, v.p, v.p + R, 'liso', BLANCO);
    // sills
    for (const [h0] of v.h) {
      if (h0 > 1) caja(v.a - 0.05, v.b + 0.05, h0 - 0.07, h0, v.p - 0.06, v.p + R, 'liso', 0xdcdcd8);
    }
  }

  // ---------- window helpers ----------
  const win = (a, b, y0, y1, q, nx, ny, vidrio) =>
    ventana('frente', a, b, y0, y1, q, { vidrio: vidrio || VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx, ny });
  const rejas = (a, b, y0, y1, q) => {
    const n = Math.max(2, Math.round((b - a) / 0.14));
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      pano('frente', x - 0.012, x + 0.012, y0, y1, q - 0.07, 'metal', 0xe4e4e0);
    }
    for (let j = 1; j < 5; j++) {
      const y = y0 + (y1 - y0) * j / 5;
      pano('frente', a, b, y - 0.012, y + 0.012, q - 0.072, 'metal', 0xe4e4e0);
    }
  };
  const louver = (a, b, y0, y1, q) => {
    caja(a, b, y0, y1, q - 0.07, q, 'metal', 0xe2e3e0);
    for (let j = 1; j < 6; j++) {
      const y = y0 + (y1 - y0) * j / 6;
      pano('frente', a + 0.05, b - 0.05, y - 0.015, y + 0.015, q - 0.078, 'liso', 0x85898a);
    }
  };

  const qs = 0.3 + R, qc = R; // glazing planes: side bays / central bays

  // ---------- third floor ----------
  win(0.55, 2.7, 6.95, 8.2, qs, 3, 1);
  win(0.55, 2.7, 8.2, 8.85, qs, 3, 1);
  win(3.3, 6.1, 6.95, 7.4, qc, 4, 1);
  win(3.3, 6.1, 7.4, 8.85, qc, 4, 1);
  aviso('frente', 4.35, 5.45, 7.5, 8.45, qc - 0.07, 'SE ARRIENDA', { fondo: 0xe8efea, tinta: 0x1f6a55 });
  win(6.75, 8.85, 6.95, 7.65, qc, 2, 1, 0x87979a);
  win(6.75, 8.85, 8.2, 8.85, qc, 2, 1, 0x87979a);
  win(9.5, 12.4, 7.05, 8.35, qc, 4, 1, 0xa3a39c);
  win(9.5, 12.4, 8.35, 8.9, qc, 4, 1, 0x8d918e);
  win(13.1, 15.45, 7.05, 8.35, qs, 3, 1, 0x92948f);
  win(13.1, 15.45, 8.35, 8.9, qs, 3, 1, 0x7f8683);

  // ---------- second floor ----------
  win(0.55, 2.7, 3.95, 6.0, qs, 3, 1);
  rejas(0.55, 1.15, 3.95, 6.0, qs);
  rejas(2.1, 2.7, 3.95, 6.0, qs);
  win(3.3, 6.1, 3.95, 6.0, qc, 4, 1);
  rejas(3.3, 4.0, 3.95, 6.0, qc);
  rejas(5.35, 6.1, 3.95, 6.0, qc);
  caja(4.0, 5.35, 3.98, 5.95, qc - 0.09, qc, 'liso', 0xe3a3c6);
  aviso('frente', 4.1, 5.25, 5.35, 5.85, qc - 0.1, 'Spa', { fondo: 0xf0cade, tinta: 0x9a3277 });
  pano('frente', 4.75, 5.2, 4.75, 5.25, qc - 0.1, 'liso', 0xf0ddd2);
  pano('frente', 4.6, 5.05, 4.15, 4.65, qc - 0.1, 'liso', 0xc8879c);
  pano('frente', 4.12, 4.55, 4.75, 5.2, qc - 0.1, 'liso', 0xc65b98);
  win(6.75, 8.85, 3.95, 6.0, qc, 4, 1);
  rejas(6.75, 7.15, 3.95, 6.0, qc);
  rejas(8.35, 8.85, 3.95, 6.0, qc);
  caja(7.15, 8.35, 3.98, 5.95, qc - 0.09, qc, 'liso', 0x6d4598);
  aviso('frente', 7.22, 8.28, 5.45, 5.88, qc - 0.1, 'Tu Estilo', { fondo: 0x6d4598, tinta: 0xffffff });
  for (let i = 0; i < 3; i++) {
    pano('frente', 7.78, 8.24, 4.12 + i * 0.44, 4.46 + i * 0.44, qc - 0.1, 'liso', [0xd9b7a8, 0xe5d5dc, 0xc99a8c][i]);
    pano('frente', 7.28, 7.68, 4.22 + i * 0.44, 4.3 + i * 0.44, qc - 0.1, 'liso', 0xe8dcf2);
  }
  win(9.5, 12.4, 3.95, 6.05, qc, 3, 1, 0x46545a);
  louver(9.5, 10.3, 5.6, 6.05, qc);
  win(13.1, 15.45, 3.95, 6.05, qs, 3, 1, 0x65706f);
  louver(13.1, 13.85, 5.55, 6.05, qs);

  // ---------- signs between floors ----------
  const letrero = (a, b, y0, y1, zf, zw, txt, fondo, tinta) => {
    caja(a, b, y0, y1, zf, zw, 'liso', fondo);
    aviso('frente', a + 0.04, b - 0.04, y0 + 0.04, y1 - 0.04, zf - 0.012, txt, { fondo, tinta });
  };
  letrero(0.7, 2.85, 6.05, 6.8, 0.2, 0.3, 'Barberia', 0xe6e7e8, 0x24262b);
  // barber pole
  caja(0.3, 0.46, 6.05, 6.85, 0.14, 0.3, 'liso', 0xf2f2f2);
  for (let i = 0; i < 4; i++) {
    const y = 6.1 + i * 0.18, c = i % 2 ? 0x2d5ca6 : 0xc8342f;
    cuad([0.3, y, 0.13], [0.46, y + 0.08, 0.13], [0.46, y + 0.17, 0.13], [0.3, y + 0.09, 0.13], 'liso', c);
  }
  letrero(3.2, 6.05, 6.05, 6.82, -0.12, 0, 'Spa', 0xe9b3cd, 0xa62a6c);
  letrero(6.5, 9.1, 6.05, 6.85, -0.25, 0, 'Peluqueria', 0xa783bd, 0x3c1b57);
  letrero(9.45, 12.6, 3.98, 4.9, -0.2, qc, 'PRASSCA', 0x79bccb, 0xffffff);
  pano('frente', 9.5, 12.55, 4.0, 4.12, -0.225, 'liso', 0x2c7f9c);

  // ---------- ground floor ----------
  const persiana = (a, b, y1, q, color) => {
    pano('frente', a, b, 0, y1, q - 0.015, 'metal', color);
    const n = Math.floor(y1 / 0.17);
    for (let i = 1; i < n; i++) {
      pano('frente', a, b, i * 0.17, i * 0.17 + 0.025, q - 0.022, 'metal', 0x393b3e);
    }
    caja(a, a + 0.06, 0, y1, q - 0.06, q, 'metal', 0x2d2f31);
    caja(b - 0.06, b, 0, y1, q - 0.06, q, 'metal', 0x2d2f31);
  };
  const trazo = (pts, z, g, color) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const L = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / L * g / 2, ny = (xb - xa) / L * g / 2;
      cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', color);
    }
  };
  // letters A T A K drawn as spray strokes
  const atak = (x, y, s, z, c) => {
    const A = o => {
      trazo([[x + o, y], [x + o + 0.2 * s, y + 0.5 * s], [x + o + 0.36 * s, y]], z, 0.06, c);
      trazo([[x + o + 0.08 * s, y + 0.18 * s], [x + o + 0.32 * s, y + 0.2 * s]], z, 0.05, c);
    };
    A(0);
    trazo([[x + 0.38 * s, y + 0.5 * s], [x + 0.8 * s, y + 0.53 * s]], z, 0.06, c);
    trazo([[x + 0.59 * s, y + 0.5 * s], [x + 0.57 * s, y]], z, 0.06, c);
    A(0.76 * s);
    trazo([[x + 1.22 * s, y], [x + 1.24 * s, y + 0.53 * s]], z, 0.06, c);
    trazo([[x + 1.52 * s, y + 0.55 * s], [x + 1.24 * s, y + 0.25 * s], [x + 1.55 * s, y]], z, 0.06, c);
  };

  // bay 1: shutter and maroon awning
  persiana(0.55, 2.7, 2.75, qs, NEGRO);
  atak(0.95, 1.95, 0.95, qs - 0.03, 0xb48f55);
  inclinado(0.2, 2.9, 2.8, -0.5, 3.2, 0.3, 'liso', 0x8c2f38);
  pano('frente', 0.2, 2.9, 2.66, 2.8, -0.5, 'liso', 0x7a2630);
  for (const x of [0.2, 2.9]) cuad([x, 2.8, -0.5], [x, 3.2, 0.3], [x, 2.8, 0.3], [x, 2.8, 0.0], 'liso', 0x7a2630);

  // bay 2: black sign and shutter with orange graffiti
  persiana(3.3, 6.1, 2.75, qc, NEGRO);
  caja(3.05, 6.3, 2.75, 3.72, -0.14, 0, 'liso', 0x17161a);
  aviso('frente', 3.15, 6.2, 3.1, 3.68, -0.155, 'MAMBO', { fondo: 0x17161a, tinta: 0xc9a45c });
  aviso('frente', 3.15, 6.2, 2.8, 3.08, -0.155, 'BAR AND CULTURAL CLUB', { fondo: 0x17161a, tinta: 0xb59a62 });
  const zg = qc - 0.03, NAR = 0xd8573a;
  trazo([[3.45, 0.75], [3.6, 1.75], [3.95, 1.2], [4.2, 1.85], [4.3, 0.7]], zg, 0.09, NAR);
  trazo([[3.4, 1.55], [3.95, 1.95], [4.6, 1.75], [4.45, 1.2], [4.75, 0.75]], zg - 0.003, 0.08, NAR);
  trazo([[4.75, 1.85], [4.85, 0.8], [5.2, 1.3], [5.5, 0.75], [5.4, 1.85]], zg, 0.09, NAR);
  trazo([[5.95, 1.8], [5.55, 1.65], [5.6, 1.25], [5.95, 1.2], [5.9, 0.8], [5.45, 0.7]], zg - 0.003, 0.09, NAR);
  trazo([[3.5, 0.6], [4.6, 0.55], [5.7, 0.62]], zg, 0.06, NAR);

  // bay 3: building entrance
  caja(6.5, 9.1, 2.95, 3.65, -0.12, 0, 'liso', 0xb9b24e);
  aviso('frente', 6.55, 9.05, 3.0, 3.6, -0.135, '2000', { fondo: 0xb9b24e, tinta: 0x2b2d1c });
  pano('frente', 6.75, 8.85, 0, 2.85, qc - 0.01, 'liso', 0x24211f);
  caja(6.45, 6.75, 0, 2.85, -0.03, 0, 'concreto', 0xc9b99c);
  caja(8.85, 9.15, 0, 2.85, -0.03, 0, 'concreto', 0xc9b99c);
  caja(6.8, 7.8, 0, 2.4, qc - 0.08, qc, 'metal', 0xe3e4e1);
  for (let i = 1; i < 7; i++) {
    const x = 6.8 + i / 7;
    pano('frente', x - 0.012, x + 0.012, 0.15, 2.25, qc - 0.09, 'liso', 0xa7aaa9);
  }
  caja(7.8, 7.88, 0, 2.4, qc - 0.1, qc, 'metal', 0xd6d7d4);
  caja(6.75, 8.85, 2.4, 2.48, qc - 0.1, qc, 'metal', 0xd6d7d4);
  ventana('frente', 6.8, 8.8, 2.48, 2.83, qc - 0.01, { vidrio: 0x3a4245, marco: MARCO, grosor: 0.04, saliente: 0.05, nx: 3 });

  // bay 4: shutter with graffiti and little round logo above
  persiana(9.5, 12.4, 2.75, qc, NEGRO);
  atak(11.15, 2.1, 0.75, qc - 0.03, 0xc6a052);
  trazo([[10.5, 1.55], [10.8, 1.95], [11.15, 1.6], [11.45, 1.9], [11.6, 1.45], [11.0, 1.3], [10.5, 1.55]], qc - 0.03, 0.07, 0x9fa6b4);
  caja(10.75, 11.15, 2.98, 3.38, -0.05, 0, 'liso', 0x25272a);
  pano('frente', 10.8, 11.1, 3.1, 3.14, -0.06, 'liso', 0xe8e8e8);
  pano('frente', 10.93, 10.97, 3.14, 3.32, -0.06, 'liso', 0xe8e8e8);

  // bay 5: dark gridded shopfront
  pano('frente', 13.1, 15.45, 0, 2.75, qs - 0.01, 'metal', 0x202326);
  ventana('frente', 13.15, 15.4, 1.15, 2.7, qs - 0.01, { vidrio: 0x2c3438, marco: 0x33373a, grosor: 0.05, saliente: 0.05, nx: 4, ny: 3 });
  persiana(13.1, 15.45, 1.1, qs - 0.01, 0x232528);
  trazo([[13.5, 0.4], [13.65, 0.95], [13.85, 0.45], [14.0, 0.98], [14.15, 0.45], [14.4, 0.9]], qs - 0.075, 0.035, 0xb7a5c4);
  trazo([[14.55, 0.5], [14.7, 0.95], [14.9, 0.55], [15.2, 0.9]], qs - 0.075, 0.035, 0xb7a5c4);
  trazo([[14.0, 2.35], [14.4, 2.45], [14.8, 2.3]], qs - 0.08, 0.03, 0xc9ccce);
  caja(15.6, 15.95, 0.5, 1.05, 0.2, 0.3, 'metal', 0x8d9290); // meter box

  // thin blue-grey canopy over the two right-hand shops
  caja(9.15, 12.75, 3.74, 3.84, -0.45, 0, 'metal', 0x60717d);
  caja(12.75, W, 3.74, 3.84, -0.25, 0.3, 'metal', 0x60717d);

  // stained base of the piers
  for (const [a, b, p] of [[0, 0.55, 0.3], [2.7, 3.0, 0.3], [3.0, 3.3, 0], [6.1, 6.45, 0], [9.15, 9.5, 0], [12.4, 12.75, 0], [12.75, 13.1, 0.3], [15.45, W, 0.3]]) {
    pano('frente', a, b, 0, 0.22, p - 0.012, 'concreto', 0xb1afa8);
  }
  // downpipe and small vents at the right end
  caja(15.8, 15.88, 1.1, 9.1, 0.22, 0.3, 'metal', 0xc9cac7);
  caja(15.52, 15.74, 6.1, 6.32, 0.25, 0.3, 'metal', 0x8b8e8e);

  // ---------- ochre fascia ----------
  caja(0, W, 9.1, 10.05, -0.7, ZC, 'liso', OCRE);
  caja(0, W, 9.06, 9.1, -0.66, ZC, 'liso', 0xe3dfd3);
  caja(0, W, 10.0, 10.08, -0.74, -0.6, 'metal', 0xb98534);
  // peeling paint
  const manchas = [[3.4, 0.25, 0.4], [4.5, 0.3, 0.55], [5.7, 0.4, 0.45], [7.2, 0.15, 0.3], [9.2, 0.3, 0.6], [10.1, 0.2, 0.45], [10.9, 0.3, 0.6], [12.0, 0.35, 0.55], [14.2, 0.2, 0.3]];
  manchas.forEach(([x, w, h], i) => {
    const y = 9.2 + (i % 3) * 0.08;
    cuad([x, y, -0.712], [x + w * 0.8, y + 0.05, -0.712], [x + w, y + h, -0.712], [x + w * 0.2, y + h * 0.85, -0.712], 'liso', 0xd9d2c0);
    cuad([x + w, y + 0.1, -0.712], [x + w * 1.4, y + 0.04, -0.712], [x + w * 1.3, y + h * 0.6, -0.712], [x + w * 1.05, y + h * 0.5, -0.712], 'liso', 0xcfc3a6);
  });
  for (let i = 1; i < 6; i++) pano('frente', i * W / 6 - 0.01, i * W / 6 + 0.01, 9.1, 10.0, -0.71, 'liso', 0xb47d2a);

  // ---------- dark corrugated gable roof ----------
  const TEJA = 0x40393a, zf = -0.65, zr = 7, yr = 11.2, ye = 10.07;
  inclinado(0, W, ye, zf, yr, zr, 'metal', TEJA);
  inclinado(0, W, yr, zr, ye, ZB, 'metal', TEJA);
  const N = 54;
  for (let i = 0; i < N; i++) {
    const x = (i + 0.25) * W / N;
    inclinado(x, x + 0.12, ye + 0.02, zf, yr + 0.02, zr, 'metal', 0x574d4a);
    inclinado(x, x + 0.12, yr + 0.02, zr, ye + 0.02, ZB, 'metal', 0x574d4a);
  }
  caja(0, W, yr - 0.05, yr + 0.07, zr - 0.15, zr + 0.15, 'metal', 0x352f2f);
  for (const x of [0, W]) cuad([x, 10.05, zf], [x, yr, zr], [x, 10.05, ZB], [x, 10.05, zr], 'liso', LADO);

  // ---------- inferred back facade ----------
  for (let f = 0; f < 3; f++) {
    const y0 = [1.0, 4.5, 7.3][f], y1 = [2.5, 6.0, 8.8][f];
    rejilla(0.4, W - 0.4, y0, y1, 5, 1, (a0, a1, b0, b1, i) => {
      if (f === 0 && i === 2) {
        caja(a0 + 0.9, a1 - 0.9, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x6c7072);
        return;
      }
      ventana('fondo', a0, a1, b0, b1, ZB, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
  }
  for (const y of [3.7, 6.7]) pano('fondo', 0, W, y, y + 0.12, ZB + 0.012, 'liso', 0xbcb9b1);
}
