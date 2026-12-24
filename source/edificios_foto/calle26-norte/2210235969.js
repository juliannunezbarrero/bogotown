export const medidas = { ancho: 24.8, fondo: 44.1, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xbda27c, RIB = 0xa88d68, TRIM = 0xcbb591, DARK = 0x2b2a29, ROOF = 0x7b7f80, SEAM = 0x676b6d;
  const NAVY = 0x1f2a55, GLASS = 0x39434c, FRAME = 0xd2c6ae, VENT = 0xa39172, ORANGE = 0xe0532f;
  const X0 = 0.15, X1 = 24.65, XA = 7.5, XB = 17.2;
  const Z0 = 0.15, ZA = 7.5, ZB = 36.55, Z1 = 43.9, ZM = (ZA + ZB) / 2;
  const YB = 2.7, YE = 9.4, YR = 11.1, YF = 8.55;

  // roof height at a given depth
  const topZ = (z) => {
    if (z < ZA) return YF + (YE - YF) * (z - Z0) / (ZA - Z0);
    if (z <= ZM) return YE + (YR - YE) * (z - ZA) / (ZM - ZA);
    if (z <= ZB) return YE + (YR - YE) * (ZB - z) / (ZB - ZM);
    return YF + (YE - YF) * (Z1 - z) / (Z1 - ZB);
  };
  const out = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // vertical ribs of the metal cladding, interrupted at openings
  const ribs = (cara, a0, a1, p, y0, top, holes) => {
    const n = Math.round((a1 - a0) / 0.55), s = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const a = a0 + i * s, end = top(a) - 0.12;
      const hs = holes.filter(h => a > h[0] - 0.12 && a < h[1] + 0.12).sort((q, r) => q[2] - r[2]);
      let y = y0;
      for (const h of hs) {
        if (h[2] - 0.08 > y + 0.05) pano(cara, a - 0.05, a + 0.05, y, h[2] - 0.08, out(cara, p, 0.02), 'liso', RIB);
        y = Math.max(y, h[3] + 0.08);
      }
      if (end > y + 0.05) pano(cara, a - 0.05, a + 0.05, y, end, out(cara, p, 0.02), 'liso', RIB);
    }
  };

  // PriceSmart sign: navy panel, lettering and sunburst
  const sign = (cara, a0, a1, y0, y1, p) => {
    const h = y1 - y0, w = a1 - a0;
    pano(cara, a0, a1, y0, y1, out(cara, p, 0.05), 'liso', NAVY);
    aviso(cara, a0 + 0.1, a1 - 0.1, y0 + h * 0.06, y0 + h * 0.62, out(cara, p, 0.07), 'PriceSmart', { fondo: NAVY, tinta: 0xffffff });
    const c = cara === 'izq' ? a1 - w * 0.28 : a0 + w * 0.28, cy = y0 + h * 0.76;
    const star = (r, d, col, k) => {
      for (let j = 0; j < k; j++) {
        const q = [];
        for (let m = 0; m < 4; m++) {
          const t = j * Math.PI / (2 * k) + m * Math.PI / 2;
          const a = c + r * Math.cos(t), y = cy + r * Math.sin(t), pp = out(cara, p, d);
          q.push(cara === 'izq' ? [pp, y, a] : [a, y, pp]);
        }
        cuad(q[0], q[1], q[2], q[3], 'liso', col);
      }
    };
    star(h * 0.22, 0.09, ORANGE, 3);
    star(h * 0.09, 0.105, NAVY, 2);
  };

  // ---------- volumes ----------
  caja(X0, X1, YB, YE, ZA, ZB, 'liso', TAN);
  caja(XA, X1, 0, YB, ZA, ZB, 'liso', TAN);
  caja(XA, XB, YB, YF, Z0, ZA, 'liso', TAN);
  caja(XA, XB, 0, YF, ZB, Z1, 'liso', TAN);

  // gable ends and sloping side tops of the projecting wings
  for (const x of [X0, X1]) {
    cuad([x, YE, ZA], [x, YE, ZB], [x, YR, ZM + 0.02], [x, YR, ZM - 0.02], 'liso', TAN);
  }
  for (const x of [XA, XB]) {
    cuad([x, YF - 0.05, Z0], [x, YF, Z0], [x, YE, ZA], [x, YF - 0.05, ZA], 'liso', TAN);
    cuad([x, YF - 0.05, Z1], [x, YF, Z1], [x, YE, ZB], [x, YF - 0.05, ZB], 'liso', TAN);
  }

  // ---------- roof ----------
  const R = 0.03;
  inclinado(X0, X1, YE + R, ZA, YR + R, ZM, 'metal', ROOF);
  inclinado(X0, X1, YR + R, ZM, YE + R, ZB, 'metal', ROOF);
  inclinado(XA, XB, YF + R, Z0, YE + R, ZA, 'metal', ROOF);
  inclinado(XA, XB, YE + R, ZB, YF + R, Z1, 'metal', ROOF);
  for (let i = 1; i < 25; i++) {
    const x = X0 + i * (X1 - X0) / 25;
    inclinado(x - 0.05, x + 0.05, YE + 0.06, ZA, YR + 0.06, ZM, 'metal', SEAM);
    inclinado(x - 0.05, x + 0.05, YR + 0.06, ZM, YE + 0.06, ZB, 'metal', SEAM);
    if (x > XA + 0.2 && x < XB - 0.2) {
      inclinado(x - 0.05, x + 0.05, YF + 0.06, Z0, YE + 0.06, ZA, 'metal', SEAM);
      inclinado(x - 0.05, x + 0.05, YE + 0.06, ZB, YF + 0.06, Z1, 'metal', SEAM);
    }
  }

  // roof edge trims
  const rake = (x, za, zb) => {
    const ya = topZ(za), yb = topZ(zb);
    cuad([x, ya - 0.14, za], [x, ya + 0.07, za], [x, yb + 0.07, zb], [x, yb - 0.14, zb], 'metal', TRIM);
  };
  rake(X0 - 0.05, ZA, ZM); rake(X0 - 0.05, ZM, ZB);
  rake(X1 + 0.05, ZA, ZM); rake(X1 + 0.05, ZM, ZB);
  rake(XA - 0.05, Z0, ZA); rake(XB + 0.05, Z0, ZA);
  rake(XA - 0.05, ZB, Z1); rake(XB + 0.05, ZB, Z1);
  caja(X0, XA, YE - 0.14, YE + 0.07, ZA - 0.07, ZA + 0.05, 'metal', TRIM);
  caja(XB, X1, YE - 0.14, YE + 0.07, ZA - 0.07, ZA + 0.05, 'metal', TRIM);
  caja(X0, XA, YE - 0.14, YE + 0.07, ZB - 0.05, ZB + 0.07, 'metal', TRIM);
  caja(XB, X1, YE - 0.14, YE + 0.07, ZB - 0.05, ZB + 0.07, 'metal', TRIM);
  caja(XA, XB, YF - 0.14, YF + 0.07, Z0 - 0.07, Z0 + 0.05, 'metal', TRIM);
  caja(XA, XB, YF - 0.14, YF + 0.07, Z1 - 0.05, Z1 + 0.07, 'metal', TRIM);

  // raised clerestory on the ridge
  const MX0 = 5.6, MX1 = 19.2, MZ0 = 17, MZ1 = 27;
  caja(MX0, MX1, 9.6, 12.25, MZ0, MZ1, 'liso', TAN);
  caja(MX0 - 0.2, MX1 + 0.2, 12.2, 12.42, MZ0 - 0.25, MZ1 + 0.25, 'metal', TRIM);
  techo(MX0 - 0.15, MX1 + 0.15, MZ0 - 0.2, MZ1 + 0.2, 12.45, 'metal', ROOF);
  ventana('frente', MX0 + 0.4, MX1 - 0.4, 10.95, 11.85, MZ0, { vidrio: 0x75838a, marco: FRAME, nx: 12 });
  ventana('fondo', MX0 + 0.4, MX1 - 0.4, 10.95, 11.85, MZ1, { vidrio: 0x75838a, marco: FRAME, nx: 12 });

  // ---------- long gabled side facades ----------
  const dist = [6.76, 8.84, 12.0, 14.3, 17.6, 19.8, 23.2, 26.6];
  const sideHoles = [];
  for (const s of dist) {
    const z = 36.6 - s;
    sideHoles.push([z - 0.62, z + 0.62, 6.85, 8.2], [z - 0.62, z + 0.62, 3.95, 5.3]);
  }
  const side = (cara, p, withSign, y0) => {
    const holes = sideHoles.slice();
    for (const h of sideHoles) {
      ventana(cara, h[0], h[1], h[2], h[3], p, { vidrio: GLASS, marco: FRAME, grosor: 0.08 });
      const v = [h[0] + 0.05, h[1] - 0.05, h[3] + 0.22, h[3] + 0.44];
      pano(cara, v[0], v[1], v[2], v[3], out(cara, p, 0.035), 'metal', VENT);
      pano(cara, v[0], v[1], v[2] + 0.09, v[2] + 0.13, out(cara, p, 0.05), 'metal', 0x786a53);
    }
    for (const y of [8.3, 5.4]) {
      pano(cara, 32.4, 33.6, y, y + 0.24, out(cara, p, 0.035), 'metal', VENT);
      pano(cara, 32.4, 33.6, y + 0.1, y + 0.14, out(cara, p, 0.05), 'metal', 0x786a53);
    }
    if (withSign) {
      sign(cara, 18.7, 25.5, 8.86, 10.4, p);
      holes.push([18.7, 25.5, 8.86, 10.4]);
      for (let i = 0; i < 4; i++) {
        const z = 19.6 + i * 1.67;
        caja(p - 0.12, p, 8.7, 8.82, z - 0.12, z + 0.12, 'metal', DARK);
      }
    }
    ribs(cara, ZA, ZB, p, y0, topZ, holes);
  };
  side('izq', X0, true, YB + 0.15);
  side('der', X1, false, 0.5);

  // ---------- front, set-back wall with the main sign ----------
  const flat = (h) => () => h;
  const fh = [[0.9, 1.9, 6.95, 8.2], [0.9, 1.9, 3.95, 5.27]];
  for (const h of fh) ventana('frente', h[0], h[1], h[2], h[3], ZA, { vidrio: GLASS, marco: FRAME, grosor: 0.08 });
  sign('frente', 2.35, 7.15, 6.76, 8.42, ZA);
  for (const x of [3.35, 4.7, 6.05]) {
    caja(x - 0.12, x + 0.12, 6.45, 6.6, ZA - 0.13, ZA, 'metal', DARK);
    caja(x - 0.04, x + 0.04, 6.2, 6.5, ZA - 0.09, ZA, 'metal', DARK);
  }
  ribs('frente', X0, XA, ZA, YB + 0.15, flat(YE), fh.concat([[2.35, 7.15, 6.76, 8.42]]));

  // right-hand set-back wall
  const rh = [];
  for (const x of [19.3, 22.6]) rh.push([x - 0.6, x + 0.6, 6.95, 8.2], [x - 0.6, x + 0.6, 3.95, 5.27]);
  for (const h of rh) ventana('frente', h[0], h[1], h[2], h[3], ZA, { vidrio: GLASS, marco: FRAME, grosor: 0.08 });
  ribs('frente', XB, X1, ZA, 0.5, flat(YE), rh);

  // ---------- projecting front wing ----------
  const OA = 10.7, OB = 16.5;
  caja(XA, OA, 0, YB, Z0, ZA, 'liso', TAN);
  caja(OB, XB, 0, YB, Z0, ZA, 'liso', TAN);
  pano('frente', OA, OB, 0, YB, ZA - 0.03, 'liso', DARK);
  pano('der', Z0 + 0.1, ZA, 0, YB, OA + 0.02, 'liso', 0x5d5140);
  pano('izq', Z0 + 0.1, ZA, 0, YB, OB - 0.02, 'liso', 0x5d5140);
  cuad([OA, YB - 0.01, Z0], [OB, YB - 0.01, Z0], [OB, YB - 0.01, ZA], [OA, YB - 0.01, ZA], 'liso', 0x4a443b);
  caja(13.4, 13.75, 0, YB, Z0 + 0.1, Z0 + 0.45, 'concreto', 0xd5cfbf);
  caja(13.37, 13.78, 0, 0.9, Z0 + 0.07, Z0 + 0.48, 'liso', 0xd2ad3b);
  ribs('frente', XA, XB, Z0, YB + 0.15, flat(YF), []);
  ribs('izq', Z0, ZA, XA, 0.5, topZ, []);
  ribs('der', Z0, ZA, XB, 0.5, topZ, []);
  // beige service shutter and horizontal flashing
  pano('frente', XA + 0.35, OA - 0.25, 0.45, 2.35, Z0 - 0.03, 'metal', 0xc8b084);
  for (let i = 1; i < 6; i++) pano('frente', XA + 0.35, OA - 0.25, 0.45 + i * 0.32, 0.48 + i * 0.32, Z0 - 0.045, 'metal', 0x9c865f);
  caja(XA, XB, YB - 0.05, YB + 0.13, Z0 - 0.06, Z0 + 0.04, 'metal', TRIM);
  // grey-blue plinths
  const PL = 0x74807d;
  pano('frente', XA, OA, 0, 0.42, Z0 - 0.04, 'concreto', PL);
  pano('frente', OB, XB, 0, 0.42, Z0 - 0.04, 'concreto', PL);
  pano('izq', Z0, ZA, 0, 0.42, XA - 0.04, 'concreto', PL);
  pano('der', Z0, ZA, 0, 0.42, XB + 0.04, 'concreto', PL);
  pano('frente', XB, X1, 0, 0.42, ZA - 0.04, 'concreto', PL);
  pano('der', ZA, ZB, 0, 0.42, X1 + 0.04, 'concreto', PL);

  // ---------- open parking level under the left volume ----------
  pano('izq', ZA + 0.05, ZB, 0, YB, XA - 0.03, 'liso', DARK);
  cuad([X0, YB - 0.01, ZA], [XA, YB - 0.01, ZA], [XA, YB - 0.01, ZB], [X0, YB - 0.01, ZB], 'liso', 0x4a443b);
  caja(X0, XA, 0, YB, ZB - 0.2, ZB, 'liso', TAN);
  for (const z of [7.65, 15.1, 23.2, 30.6, 35.9]) {
    for (const x of [0.3, 4.4]) {
      caja(x, x + 0.42, 0, YB, z, z + 0.42, 'concreto', 0xd9d3c4);
      caja(x - 0.03, x + 0.45, 0, 0.8, z - 0.03, z + 0.45, 'liso', 0xd2ad3b);
    }
    caja(X0 + 0.1, XA, YB - 0.28, YB, z + 0.08, z + 0.34, 'metal', 0x77705f);
  }
  caja(X0 + 0.15, XA, YB - 0.3, YB - 0.12, ZA + 0.03, ZA + 0.15, 'metal', 0xd2ad3b);
  caja(X0 - 0.06, X0 + 0.05, YB - 0.05, YB + 0.13, ZA, ZB, 'metal', TRIM);
  caja(X0, XA, YB - 0.05, YB + 0.13, ZA - 0.06, ZA + 0.05, 'metal', TRIM);

  // ---------- back ----------
  const bh = [];
  for (const x of [2.2, 5.3, 19.4, 22.5]) bh.push([x - 0.6, x + 0.6, 6.95, 8.2], [x - 0.6, x + 0.6, 3.95, 5.27]);
  for (const h of bh) ventana('fondo', h[0], h[1], h[2], h[3], ZB, { vidrio: GLASS, marco: FRAME, grosor: 0.08 });
  ribs('fondo', X0, XA, ZB, 0.5, flat(YE), bh);
  ribs('fondo', XB, X1, ZB, 0.5, flat(YE), bh);
  const door = [10.2, 14.5, 0, 3.3];
  pano('fondo', door[0], door[1], 0, door[3], Z1 + 0.04, 'metal', 0x8b8f8f);
  for (let i = 1; i < 8; i++) pano('fondo', door[0], door[1], i * 0.41, i * 0.41 + 0.04, Z1 + 0.055, 'metal', 0x6b6f70);
  ribs('fondo', XA, XB, Z1, 0.05, flat(YF), [door]);
  ribs('izq', ZB, Z1, XA, 0.05, topZ, []);
  ribs('der', ZB, Z1, XB, 0.05, topZ, []);

  // ---------- corner flashings ----------
  const corner = (x, z, y0, y1) => caja(x - 0.08, x + 0.08, y0, y1, z - 0.08, z + 0.08, 'metal', TRIM);
  corner(X0, ZA, YB, YE); corner(X0, ZB, 0, YE);
  corner(X1, ZA, 0, YE); corner(X1, ZB, 0, YE);
  corner(XA, Z0, 0, YF); corner(XB, Z0, 0, YF);
  corner(XA, Z1, 0, YF); corner(XB, Z1, 0, YF);
  // downpipe where the front wing meets the set-back wall
  caja(XA - 0.2, XA - 0.06, 0, YE - 0.1, ZA - 0.09, ZA + 0.03, 'metal', TRIM);
}
