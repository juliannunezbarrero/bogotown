export const medidas = { ancho: 21.5, fondo: 30.1, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9705a, CONC = 0x9d978b, GRIS = 0x8f9296, AMAR = 0xe0a526;
  const CREMA = 0xc4b48e, NEGRO = 0x1d1d1c, LAMINA = 0xc6c9c1, BEIGE = 0xa89878;
  const ZF = 20.7;      // front plane of the rear vaulted hall
  const YB = 6.3;       // springing line of the vaults
  const XR = 21.45;
  const zBack = x => 30.0 - (x - 3.15) * (2.75 / 18.3);

  // ---------- rear hall: walls ----------
  caja(3.15, 21.4, 0, YB - 0.02, ZF + 0.02, 27.15, 'ladrillo', BRICK);
  pano('frente', 2.25, XR, 0, YB, ZF, 'ladrillo', BRICK);
  cuad([2.25, 0, ZF], [3.15, 0, 30.0], [3.15, YB, 30.0], [2.25, YB, ZF], 'ladrillo', BRICK);
  cuad([3.15, 0, 30.0], [XR, 0, zBack(XR)], [XR, YB, zBack(XR)], [3.15, YB, 30.0], 'ladrillo', BRICK);
  cuad([XR, 0, ZF], [XR, 0, zBack(XR)], [XR, YB, zBack(XR)], [XR, YB, ZF], 'ladrillo', BRICK);

  // concrete frame on the hall front
  caja(2.25, XR, 6.12, YB, ZF - 0.07, ZF + 0.03, 'concreto', CONC);
  caja(2.25, XR, 5.3, 5.44, ZF - 0.05, ZF + 0.03, 'concreto', CONC);
  const cols = [2.25, 6.75, 11.65, 16.35, 21.15];
  for (const c of cols) caja(c, c + 0.3, 0, 6.14, ZF - 0.07, ZF + 0.03, 'concreto', CONC);

  // dark clerestory band below the vaults
  for (let i = 0; i < 4; i++) {
    ventana('frente', cols[i] + 0.35, cols[i + 1] - 0.05, 5.46, 6.11, ZF,
      { vidrio: 0x262b2d, marco: 0x77766f, grosor: 0.05, saliente: 0.04, nx: 4 });
  }

  // ---------- two barrel vaults ----------
  const N = 18;
  function boveda(f0, f1, b0, b1, h) {
    const w = f1 - f0, R = (w * w / 4 + h * h) / (2 * h);
    const alt = t => {
      const d = (t - 0.5) * w;
      return YB + Math.max(0, Math.sqrt(Math.max(0, R * R - d * d)) - (R - h));
    };
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const x0 = f0 + w * t0, x1 = f0 + w * t1;
      const q0 = b0 + (b1 - b0) * t0, q1 = b0 + (b1 - b0) * t1;
      const y0 = alt(t0), y1 = alt(t1), z0 = zBack(q0), z1 = zBack(q1);
      // roof skin, in sheets of alternating tone
      const S = 6;
      for (let k = 0; k < S; k++) {
        const a = k / S, b = (k + 1) / S;
        const P = (xf, xb, y, zb, s) => [xf + (xb - xf) * s, y, ZF + (zb - ZF) * s];
        cuad(P(x0, q0, y0, z0, a), P(x1, q1, y1, z1, a), P(x1, q1, y1, z1, b), P(x0, q0, y0, z0, b),
          'metal', k % 2 ? 0xb4b9b5 : 0xc2c6c1);
      }
      // front and rear end panels
      cuad([x0, YB, ZF], [x1, YB, ZF], [x1, y1, ZF], [x0, y0, ZF], 'liso', LAMINA);
      cuad([q0, YB, z0], [q1, YB, z1], [q1, y1, z1], [q0, y0, z0], 'liso', LAMINA);
      // arched rim
      cuad([x0, Math.max(YB, y0 - 0.16), ZF - 0.05], [x1, Math.max(YB, y1 - 0.16), ZF - 0.05],
        [x1, y1, ZF - 0.05], [x0, y0, ZF - 0.05], 'metal', 0xdadcd5);
      cuad([x0, y0, ZF - 0.05], [x1, y1, ZF - 0.05], [x1, y1, ZF], [x0, y0, ZF], 'metal', 0xdadcd5);
    }
    // vertical corrugation
    for (let i = 1; i < 30; i++) {
      const t = i / 30, x = f0 + w * t;
      pano('frente', x - 0.035, x + 0.035, YB, alt(t) - 0.08, ZF - 0.025, 'liso', 0x9fa39c);
    }
  }
  boveda(2.25, 11.8, 3.15, 11.8, 3.4);
  boveda(11.8, XR, 11.8, XR, 3.6);
  // valley gutter
  caja(11.68, 11.92, YB - 0.05, YB + 0.12, ZF - 0.06, 28.6, 'metal', 0x858985);

  // ---------- striped gate helper ----------
  function porton(a0, a1, h, p, n, dosTonos) {
    caja(a0, a1, 0, h, p - 0.03, p + 0.03, 'metal', NEGRO);
    const s = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x0 = a0 + s * (i + 0.28), x1 = a0 + s * (i + 0.72);
      if (dosTonos) {
        pano('frente', x0, x1, 0.1, h * 0.5, p - 0.05, 'metal', 0xb9b9b3);
        pano('frente', x0, x1, h * 0.54, h - 0.12, p - 0.05, 'metal', 0xc79a2e);
      } else {
        pano('frente', x0, x1, 0.15, h - 0.15, p - 0.05, 'metal', 0xdcb440);
      }
    }
    const m = (a0 + a1) / 2;
    caja(m - 0.05, m + 0.05, 0, h, p - 0.07, p, 'metal', NEGRO);
    caja(a0, a1, h - 0.1, h, p - 0.07, p, 'metal', NEGRO);
  }

  // graffiti: overlapping angular strokes, attached to the wall
  function grafiti(a0, a1, y0, y1, p, n) {
    const s = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + s * i, u = ((i * 7) % 5) / 5, v = ((i * 3) % 4) / 4;
      const b = y0 + (y1 - y0) * 0.3 * u, t = y1 - (y1 - y0) * 0.35 * v;
      cuad([x, b, p - 0.012], [x + s * 0.85, b + 0.1, p - 0.012],
        [x + s * 0.95, t, p - 0.012], [x + s * 0.12, t - 0.15, p - 0.012], 'liso', 0x33353a);
      cuad([x + s * 0.14, b + 0.12, p - 0.022], [x + s * 0.7, b + 0.2, p - 0.022],
        [x + s * 0.78, t - 0.14, p - 0.022], [x + s * 0.24, t - 0.26, p - 0.022], 'liso', 0xd5d7d8);
      cuad([x + s * 0.3, b + 0.35, p - 0.032], [x + s * 0.5, b + 0.3, p - 0.032],
        [x + s * 0.62, t - 0.4, p - 0.032], [x + s * 0.44, t - 0.45, p - 0.032], 'liso', 0x565a60);
    }
  }

  // ---------- central grey wall and gate, on the set-back front ----------
  caja(5.9, 6.75, 0, 3.1, ZF - 0.08, ZF + 0.02, 'liso', GRIS);
  porton(6.75, 10.3, 3.0, ZF - 0.04, 15, true);
  caja(10.3, 16.3, 0, 3.1, ZF - 0.08, ZF + 0.02, 'liso', GRIS);
  caja(10.3, 16.3, 3.1, 3.18, ZF - 0.1, ZF + 0.02, 'concreto', 0x777a7c);
  grafiti(10.8, 12.9, 0.5, 2.0, ZF - 0.08, 5);
  grafiti(13.4, 15.7, 0.8, 2.4, ZF - 0.08, 5);

  // ---------- left wing: low shed behind the grey wall ----------
  caja(0, 3.15, 0, 3.1, 0.55, 11.1, 'liso', GRIS);
  caja(0, 5.9, 0, 3.1, 11.1, 20.68, 'liso', 0x8b8a84);
  caja(0, 3.15, 3.1, 3.2, 0.55, 0.75, 'concreto', 0x777a7c);
  grafiti(0.25, 2.95, 0.4, 2.0, 0.55, 6);
  // dark, slightly pitched sheet roof
  function cubierta(x1, z0, z1) {
    const ya = 3.55, yb = 3.15;
    cuad([0, ya, z0], [x1, yb, z0], [x1, yb, z1], [0, ya, z1], 'metal', 0x5c6163);
    cuad([0, 3.1, z0], [x1, 3.1, z0], [x1, yb, z0], [0, ya, z0], 'metal', 0x4a4e50);
    cuad([0, 3.1, z1], [x1, 3.1, z1], [x1, yb, z1], [0, ya, z1], 'metal', 0x4a4e50);
    cuad([0, 3.1, z0], [0, 3.1, z1], [0, ya, z1], [0, ya, z0], 'metal', 0x4a4e50);
    cuad([x1, 3.1, z0], [x1, 3.1, z1], [x1, yb, z1], [x1, yb, z0], 'metal', 0x4a4e50);
    for (let z = z0 + 0.8; z < z1 - 0.2; z += 0.9)
      cuad([0, ya + 0.02, z], [x1, yb + 0.02, z], [x1, yb + 0.02, z + 0.1], [0, ya + 0.02, z + 0.1], 'metal', 0x7b8082);
  }
  cubierta(3.15, 0.8, 11.1);
  cubierta(5.9, 11.1, 20.68);
  // yard-side openings
  ventana('der', 3.0, 5.0, 1.1, 2.3, 3.15, { vidrio: 0x36444a, marco: 0x55585a, nx: 3 });
  ventana('der', 7.0, 9.0, 1.1, 2.3, 3.15, { vidrio: 0x36444a, marco: 0x55585a, nx: 3 });
  caja(5.88, 5.94, 0, 2.5, 13.0, 15.4, 'metal', 0x4b4f51);
  ventana('der', 16.4, 18.6, 1.1, 2.3, 5.9, { vidrio: 0x36444a, marco: 0x55585a, nx: 3 });

  // ---------- right wing: yellow and cream front with striped gate ----------
  const X0 = 16.3;
  caja(X0, XR, 0, 3.6, 0.22, 20.68, 'liso', CREMA);
  caja(X0, 17.55, 0, 3.45, 0.16, 0.24, 'liso', AMAR);
  caja(21.1, XR, 0, 2.9, 0.16, 0.24, 'liso', AMAR);
  porton(17.65, 20.95, 2.95, 0.19, 11, false);
  caja(17.55, 21.1, 2.95, 3.07, 0.14, 0.24, 'concreto', 0xa8966e);
  caja(X0, XR, 3.52, 3.65, 0.14, 0.45, 'concreto', 0x8d8068);
  // small worn painted lettering, illegible in the photos
  for (let i = 0; i < 5; i++)
    pano('frente', 16.6 + i * 0.16, 16.7 + i * 0.16, 3.16, 3.3, 0.145, 'liso', 0x2c2a26);
  for (let i = 0; i < 12; i++)
    pano('frente', 17.95 + i * 0.24, 18.09 + i * 0.24, 3.2, 3.32, 0.2, 'liso', 0x6c604a);

  // raised beige wall behind the front, climbing to the right
  const zg = 2.4, yl = 4.1, yr = 5.3, ze = 20.68;
  cuad([X0, 3.6, zg], [XR, 3.6, zg], [XR, yr, zg], [X0, yl, zg], 'concreto', BEIGE);
  cuad([X0, 3.6, zg], [X0, 3.6, ze], [X0, yl, ze], [X0, yl, zg], 'ladrillo', BRICK);
  cuad([XR, 3.6, zg], [XR, 3.6, ze], [XR, yr, ze], [XR, yr, zg], 'concreto', BEIGE);
  cuad([X0, 3.6, ze], [XR, 3.6, ze], [XR, yr, ze], [X0, yl, ze], 'concreto', BEIGE);
  cuad([X0, yl, zg], [XR, yr, zg], [XR, yr, ze], [X0, yl, ze], 'metal', 0x92958f);
  cuad([X0, yl - 0.14, zg - 0.03], [XR, yr - 0.14, zg - 0.03], [XR, yr + 0.02, zg - 0.03], [X0, yl + 0.02, zg - 0.03],
    'concreto', 0x7d725e);
  for (let z = zg + 1; z < ze - 0.3; z += 1.1)
    cuad([X0, yl + 0.02, z], [XR, yr + 0.02, z], [XR, yr + 0.02, z + 0.1], [X0, yl + 0.02, z + 0.1], 'metal', 0xb0b3ad);
  // yard-side openings
  for (let i = 0; i < 4; i++)
    ventana('izq', 3.6 + i * 4.2, 5.6 + i * 4.2, 1.2, 2.5, X0, { vidrio: 0x36444a, marco: 0x55585a, nx: 3 });
}
