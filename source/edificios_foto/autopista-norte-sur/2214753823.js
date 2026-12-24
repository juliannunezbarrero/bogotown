export const medidas = { ancho: 11.9, fondo: 143.1, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5c45, BR2 = 0x8a4f3b, BR3 = 0x7a4433;
  const GREEN = 0x41633a, GREEN2 = 0x35522f;
  const GLASS = 0x5d6b75, FRAME = 0x34312f, RAIL = 0x26211f, WHITE = 0xcfd2d0;
  const B = 1.0, H = 2.9;            // raised ground floor level, storey height
  const L5 = B + 4 * H;              // 12.6: level of the set-back top storey
  const EAVE = 15.9, RIDGE = 19.85;
  const ML = 143.0 / 3;
  // triangle drawn as a quad with a midpoint on its base
  const tri = (peak, a, b, mat, col) =>
    cuad(peak, a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b, mat, col);

  // bay sequence along the long facade of each module
  const segs = [['C', 5], ['A', 6], ['T', 3.6], ['B', 5], ['W', 8.467], ['B', 5], ['T', 3.6], ['A', 6], ['C', 5]];

  for (let m = 0; m < 3; m++) {
    const x0 = m === 0 ? 0.1 : 0.6;
    const F = m === 0 ? 10.9 : 11.4;
    const za = m * ML, zb = (m + 1) * ML;
    const cada = m === 0 ? 0.7 : 1.4;
    const near = m === 0;
    const XB = F - 2.4;              // top storey recessed wall
    const XW = F - 0.9;              // balcony recess wall

    // main volumes
    caja(x0, XB, 0, EAVE, za, zb, 'ladrillo', BR);
    caja(XB, XW, 0, L5, za, zb, 'ladrillo', BR);

    // stepped end walls
    for (const z of [za, zb - 0.35]) {
      caja(x0, F - 3, EAVE, 16.5, z, z + 0.35, 'ladrillo', BR);
      caja(F - 1.2, F, L5, 13.5, z, z + 0.35, 'ladrillo', BR);
    }
    caja(x0, x0 + 0.2, EAVE, 16.15, za + 0.35, zb - 0.35, 'ladrillo', BR2);

    // hipped green roof
    const xe = F - 2.2, xl = x0 + 0.2, xr = x0 + 4.1;
    const r0 = za + 0.35, r1 = zb - 0.35, h0 = za + 4.5, h1 = zb - 4.5;
    cuad([xe, EAVE, r0], [xe, EAVE, r1], [xr, RIDGE, h1], [xr, RIDGE, h0], 'liso', GREEN);
    cuad([xl, EAVE, r1], [xl, EAVE, r0], [xr, RIDGE, h0], [xr, RIDGE, h1], 'liso', GREEN);
    tri([xr, RIDGE, h0], [xl, EAVE, r0], [xe, EAVE, r0], 'liso', GREEN2);
    tri([xr, RIDGE, h1], [xe, EAVE, r1], [xl, EAVE, r1], 'liso', GREEN2);
    caja(xr - 0.12, xr + 0.12, RIDGE - 0.15, RIDGE + 0.08, h0, h1, 'liso', GREEN2);
    caja(XB, xe, EAVE - 0.15, EAVE, r0, r1, 'liso', GREEN2);

    // skylights lying on the street-side slope
    const slope = (RIDGE - EAVE) / (xe - xr);
    const sky = (zc, x) => {
      const y = X => EAVE + (xe - X) * slope + 0.05;
      const xa = x, xb = x - 0.8;
      cuad([xa, y(xa), zc], [xa, y(xa), zc + 0.9], [xb, y(xb), zc + 0.9], [xb, y(xb), zc], 'vidrio', 0xb9c6cc);
    };
    for (const f of [0.13, 0.19, 0.42, 0.45, 0.55, 0.58, 0.81, 0.87]) sky(za + ML * f, xe - 1.7);

    // long street-side facade
    let z = za, bi = 0;
    segs.forEach(([t, len], si) => {
      const z0 = z, z1 = si === segs.length - 1 ? zb : z + len, zc = (z0 + z1) / 2;
      z += len;

      if (t === 'C' || t === 'W') {
        caja(XW, F, 0, L5, z0, z1, 'ladrillo', BR);
        caja(XB, F - 1.2, L5, 15.6, z0, z1, 'ladrillo', BR);
        caja(F - 0.2, F, L5, L5 + 0.35, z0, z1, 'ladrillo', BR2);
        for (let f = 0; f < 5; f++) {
          const y = B + f * H, p = f === 4 ? F - 1.2 : F;
          const ya = y + (f === 4 ? 1.0 : 0.85), yb = y + 2.3;
          if (t === 'C') {
            const w = f === 0 ? 1.45 : (f === 4 ? 0.9 : 1.1);
            ventana('der', zc - w, zc + w, ya, yb, p, { vidrio: GLASS, marco: FRAME, nx: f === 0 ? 4 : (near ? 2 : 1) });
          } else {
            for (const s of [-1, 1]) {
              const c = zc + s * 2.1, w = f === 4 ? 0.65 : 0.8;
              ventana('der', c - w, c + w, ya, yb, p, { vidrio: GLASS, marco: near ? WHITE : FRAME, nx: near ? 2 : 1 });
            }
          }
        }
      } else if (t === 'T') {
        // projecting gabled tower
        const P = F + 0.3, ys = 15.6, yp = 17.6;
        caja(XB, P, 0, ys, z0, z1, 'ladrillo', BR);
        tri([P, yp, zc], [P, ys, z0], [P, ys, z1], 'ladrillo', BR);
        const xBack = xe - (yp - EAVE) / slope;
        cuad([P, yp, zc], [xBack, yp, zc], [XB, ys, z0], [P, ys, z0], 'liso', GREEN);
        cuad([P, yp, zc], [xBack, yp, zc], [XB, ys, z1], [P, ys, z1], 'liso', GREEN);
        for (let f = 0; f < 5; f++) {
          const y = B + f * H;
          ventana('der', zc - 0.7, zc + 0.7, y + 0.35, y + 2.55, P, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 2 });
        }
      } else {
        const entrance = t === 'B' && bi === 1;
        if (t === 'B') bi++;
        // top storey terrace
        caja(XW, F - 0.1, L5 - 0.4, L5, z0, z1, 'ladrillo', BR2);
        ventana('der', z0 + 0.6, z1 - 0.6, L5 + 0.15, L5 + 2.35, XB, { vidrio: GLASS, marco: FRAME, nx: near ? 3 : 2 });
        baranda('der', z0, z1, L5, F - 0.2, { alto: 0.95, color: RAIL, cada });

        for (let f = 0; f < 4; f++) {
          const y = B + f * H;
          const flush = t === 'A' && (f === 3 || f === 1);
          if (flush) {
            // shallow recess with large windows
            caja(XW, F - 0.4, y, y + H - 0.4, z0, z1, 'ladrillo', BR);
            ventana('der', z0 + 0.5, z1 - 0.5, y + 0.45, y + 2.35, F - 0.4, { vidrio: GLASS, marco: FRAME, nx: near ? 3 : 2 });
            caja(XW, F - 0.1, y - 0.35, y, z0, z1, 'ladrillo', BR2);
          } else if (f === 0) {
            if (entrance) {
              // entrance: steps, glazed doors and canopy
              for (let s = 0; s < 4; s++) {
                caja(XW, F + 0.4 - s * 0.3, s * 0.25, (s + 1) * 0.25, z0 + 0.9, z1 - 0.9, 'concreto', 0x9a8f85);
              }
              ventana('der', zc - 1.3, zc + 1.3, B, B + 2.2, XW, { vidrio: 0x3f4a50, marco: RAIL, nx: 2 });
              caja(XW, F + 0.3, B + 2.3, B + 2.5, z0 + 0.6, z1 - 0.6, 'ladrillo', BR3);
            } else {
              caja(XW, F - 0.1, 0, B, z0, z1, 'ladrillo', BR2);
              ventana('der', z0 + 0.6, z1 - 0.6, y + 0.1, y + 2.3, XW, { vidrio: GLASS, marco: FRAME, nx: near ? 3 : 2 });
              baranda('der', z0, z1, B, F - 0.2, { alto: 0.95, color: RAIL, cada });
            }
          } else {
            caja(XW, F - 0.1, y - 0.35, y, z0, z1, 'ladrillo', BR2);
            ventana('der', z0 + 0.6, z1 - 0.6, y + 0.1, y + 2.3, XW, { vidrio: GLASS, marco: FRAME, nx: near ? 3 : 2 });
            baranda('der', z0, z1, y, F - 0.2, { alto: 0.95, color: RAIL, cada });
          }
        }
      }
    });

    // opposite long side (not visible): regular, lightweight windows
    rejilla(za + 1.5, zb - 1.5, B, B + 5 * H, 9, 5, (a0, a1, y0, y1, i, j) => {
      const c = (a0 + a1) / 2, w = i % 3 === 1 ? 0.5 : 1.1;
      const ya = y0 + 0.9, yb = y0 + 2.3;
      pano('izq', c - w - 0.07, c + w + 0.07, ya - 0.07, yb + 0.07, x0 - 0.02, 'liso', FRAME);
      pano('izq', c - w, c + w, ya, yb, x0 - 0.04, 'vidrio', GLASS);
    }, { margenX: 0, margenY: 0 });
  }

  // ---- narrow main facade: nearly blind brick wall ----
  // projecting pinnacle with small gable
  const pa = 3.45, pb = 5.05, pc = 4.25, pz = -0.25;
  caja(pa, pb, 14.7, 16.6, pz, 0.35, 'ladrillo', BR);
  tri([pc, 17.5, pz], [pa, 16.6, pz], [pb, 16.6, pz], 'ladrillo', BR);
  tri([pc, 17.5, 0.35], [pa, 16.6, 0.35], [pb, 16.6, 0.35], 'ladrillo', BR);
  cuad([pc, 17.5, pz], [pc, 17.5, 0.35], [pa, 16.6, 0.35], [pa, 16.6, pz], 'ladrillo', BR2);
  cuad([pc, 17.5, pz], [pc, 17.5, 0.35], [pb, 16.6, 0.35], [pb, 16.6, pz], 'ladrillo', BR2);

  // brick louvre band under the pinnacle, with its small window
  pano('frente', pa, pb, 13.7, 14.7, -0.02, 'ladrillo', 0x5a3227);
  for (let i = 0; i < 5; i++) {
    const y = 13.7 + i * 0.2;
    caja(pa, 3.88, y, y + 0.11, -0.16, 0, 'ladrillo', BR2);
    caja(4.62, pb, y, y + 0.11, -0.16, 0, 'ladrillo', BR2);
  }
  caja(3.88, 4.62, 13.7, 13.86, -0.16, 0, 'ladrillo', BR2);
  ventana('frente', 3.9, 4.6, 13.92, 14.55, -0.03, { vidrio: 0x3d464c, marco: FRAME });

  // two columns of small square windows on the three storeys visible in the photos
  for (let f = 1; f < 4; f++) {
    const yc = 2.6 + f * H;
    for (const c of [4.47, 6.2]) {
      ventana('frente', c - 0.35, c + 0.35, yc - 0.33, yc + 0.33, 0, { vidrio: 0x46525a, marco: FRAME });
      caja(c - 0.4, c + 0.4, yc - 0.45, yc - 0.36, -0.08, 0, 'concreto', 0xb0a59a);
    }
  }

  // ground floor: INFERRED, not seen in any photo (hidden behind the hedge).
  // Larger windows are placed here to meet the glass minimum, so the
  // visible upper wall keeps its real, nearly blind pattern.
  for (const [a, b, n] of [[0.9, 3.3, 3], [3.9, 6.7, 4], [7.5, 9.9, 3]]) {
    ventana('frente', a, b, 0.8, 3.0, 0, { vidrio: GLASS, marco: FRAME, nx: n });
    caja(a - 0.05, b + 0.05, 0.63, 0.73, -0.08, 0, 'concreto', 0xb0a59a);
  }

  // copings following the stepped profile
  caja(0.1, pa, 16.5, 16.58, -0.05, 0.38, 'ladrillo', BR3);
  caja(pb, 7.9, 16.5, 16.58, -0.05, 0.38, 'ladrillo', BR3);
  caja(7.9, 9.7, 15.6, 15.68, -0.05, 0.38, 'ladrillo', BR3);
  caja(9.7, 10.9, 13.5, 13.58, -0.05, 0.38, 'ladrillo', BR3);

  // ---- back end wall: blind with small windows ----
  for (let f = 0; f < 5; f++) {
    const yc = 2.6 + f * H;
    for (const c of [4.7, 6.5]) {
      ventana('fondo', c - 0.35, c + 0.35, yc - 0.33, yc + 0.33, 143.0, { vidrio: 0x46525a, marco: FRAME });
    }
  }
}
