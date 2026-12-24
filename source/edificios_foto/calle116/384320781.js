export const medidas = { ancho: 19.2, fondo: 36.4, alto: 25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb06c4c, BR2 = 0xa36145, LED = 0x6b4334, COP = 0x5e4237;
  const MAR = 0x2b2a29, DARK = 0x2a211e, ROOF = 0x8d8a84;
  const VID = [0xb4bec1, 0x9aa7ad, 0xc3c9c8, 0x87959c, 0xadb8bb];
  const xL = 4.4, xR = 19.0, P = 0.7, C = 0.586, ZB = 30.9;
  const Y0 = 3.0, YR = 22.7, YP = 23.2, NF = 7, PITCH = 2.7, S0 = 4.5, WH = 1.4;
  const zc = P + C;
  const vid = (i, k) => VID[(i * 3 + k * 2) % VID.length];

  // ---------- main volumes ----------
  caja(xL, xR, Y0, YR, zc, ZB, 'ladrillo', BR);
  caja(xL + C, xR - C, Y0, YR, P, zc, 'ladrillo', BR);
  caja(0.3, 8.0, 0, YR, 24.4, 36.0, 'ladrillo', BR);
  // ground floor, set back at the front and at the right corner
  caja(xL, 17.4, 0, Y0, 2.2, 9, 'ladrillo', BR2);
  caja(xL, xR, 0, Y0, 9, ZB, 'ladrillo', BR2);

  // chamfered front corners with toothed brick edges
  const corner = (xe, s) => {
    const xi = xe + s * C, xm = xe + s * C / 2, zm = P + C / 2;
    cuad([xe, Y0, zc], [xi, Y0, P], [xi, YR, P], [xe, YR, zc], 'ladrillo', BR);
    cuad([xe, Y0, zc], [xm, Y0, zm], [xi, Y0, P], [xi, Y0, zc], 'ladrillo', BR2);
    for (let y = Y0 + 0.1; y < YR - 0.2; y += 0.36) {
      caja(xi - 0.07, xi + 0.07, y, y + 0.17, P - 0.05, P + 0.08, 'ladrillo', BR2);
      const a = xe - s * 0.05, b = xe + s * 0.08;
      caja(Math.min(a, b), Math.max(a, b), y, y + 0.17, zc - 0.07, zc + 0.07, 'ladrillo', BR2);
    }
  };
  corner(xL, 1);
  corner(xR, -1);

  // soffits of the overhang
  const soffit = (x0, x1, z0, z1) =>
    cuad([x0, Y0, z0], [x1, Y0, z0], [x1, Y0, z1], [x0, Y0, z1], 'ladrillo', BR2);
  soffit(xL + C, xR - C, P, zc);
  soffit(xL, xR, zc, 2.2);
  soffit(17.4, xR, 2.2, 9);

  // ---------- main facade: two projecting bays and recessed centre ----------
  const bays = [[5.7, 9.8, 3], [13.8, 17.5, 2]];
  const TOPW = S0 + (NF - 1) * PITCH + WH;
  bays.forEach(([a, b, n], k) => {
    caja(a, b, Y0, TOPW, 0, P, 'ladrillo', BR);
    soffit(a, b, 0, P);
    for (let i = 0; i < NF; i++) {
      const s = S0 + i * PITCH, t = s + WH, v = vid(i, k);
      ventana('frente', a + 0.04, a + 0.64, s, t, 0, { vidrio: v, marco: MAR, grosor: 0.06 });
      ventana('frente', a + 0.64, b - 0.64, s, t, 0, { vidrio: v, marco: MAR, grosor: 0.06, nx: n });
      ventana('frente', b - 0.64, b - 0.04, s, t, 0, { vidrio: v, marco: MAR, grosor: 0.06 });
      ventana('izq', 0.04, P - 0.05, s, t, a, { vidrio: v, marco: MAR, grosor: 0.06 });
      ventana('der', 0.04, P - 0.05, s, t, b, { vidrio: v, marco: MAR, grosor: 0.06 });
      caja(a - 0.1, b + 0.1, s - 0.16, s, -0.12, P + 0.02, 'ladrillo', LED);
      caja(a - 0.05, b + 0.05, s - 0.26, s - 0.16, -0.06, P + 0.02, 'ladrillo', BR2);
    }
  });
  for (let i = 0; i < NF; i++) {
    const s = S0 + i * PITCH, t = s + WH;
    ventana('frente', 9.9, 11.8, s, t, P, { vidrio: vid(i, 3), marco: MAR, nx: 2 });
    ventana('frente', 11.8, 13.7, s, t, P, { vidrio: vid(i, 4), marco: MAR, nx: 2 });
    caja(9.8, 13.8, s - 0.16, s, P - 0.13, P + 0.02, 'ladrillo', LED);
    // small ventilation openings
    pano('frente', 10.2, 10.4, s - 0.85, s - 0.65, P - 0.015, 'liso', DARK);
    pano('frente', 12.7, 12.9, s - 0.85, s - 0.65, P - 0.015, 'liso', DARK);
  }

  // continuous top band across bays and centre
  caja(5.7, 17.5, TOPW, YP, 0, P + 0.02, 'ladrillo', BR);
  soffit2();
  function soffit2() {
    cuad([9.8, TOPW, 0], [13.8, TOPW, 0], [13.8, TOPW, P], [9.8, TOPW, P], 'ladrillo', BR2);
  }
  caja(5.6, 17.6, YP - 0.14, YP + 0.04, -0.13, P + 0.1, 'ladrillo', COP);
  caja(5.65, 17.55, YP - 0.26, YP - 0.14, -0.06, P + 0.02, 'ladrillo', BR2);

  // ---------- side facades ----------
  const lateral = (cara, p, a, b, n, k) => {
    for (let i = 0; i < NF; i++) {
      const s = S0 + i * PITCH;
      ventana(cara, a, b, s, s + WH, p, { vidrio: vid(i, k), marco: MAR, nx: n });
      const o = 0.11;
      if (cara === 'izq') caja(p - o, p + 0.02, s - 0.16, s, a - 0.12, b + 0.12, 'ladrillo', LED);
      else if (cara === 'der') caja(p - 0.02, p + o, s - 0.16, s, a - 0.12, b + 0.12, 'ladrillo', LED);
      else if (cara === 'frente') caja(a - 0.12, b + 0.12, s - 0.16, s, p - o, p + 0.02, 'ladrillo', LED);
      else caja(a - 0.12, b + 0.12, s - 0.16, s, p - 0.02, p + o, 'ladrillo', LED);
    }
  };
  lateral('izq', xL, 3.0, 9.4, 5, 0);
  lateral('izq', xL, 11.0, 13.6, 2, 1);
  lateral('izq', xL, 16.0, 18.6, 2, 2);
  lateral('izq', xL, 20.6, 23.0, 2, 4);
  lateral('frente', 24.4, 1.1, 3.5, 2, 3);

  lateral('der', xR, 2.8, 8.4, 4, 1);
  lateral('der', xR, 9.8, 15.4, 4, 2);
  lateral('der', xR, 18.2, 22.6, 3, 0);
  lateral('der', xR, 24.8, 28.8, 3, 3);
  caja(xR - 0.02, xR + 0.13, 0, YP, 16.2, 17.4, 'ladrillo', BR2);
  caja(xR - 0.02, xR + 0.13, 0, YP, 29.7, ZB, 'ladrillo', BR2);

  // ---------- back ----------
  lateral('fondo', ZB, 9.2, 12.6, 3, 2);
  lateral('fondo', ZB, 14.4, 17.8, 3, 4);
  lateral('fondo', 36.0, 1.2, 3.6, 2, 1);
  lateral('fondo', 36.0, 4.7, 7.1, 2, 3);

  // ---------- parapets and roof ----------
  techo(xL + 0.2, xR - 0.2, 1.5, ZB - 0.2, YR + 0.02, 'concreto', ROOF);
  techo(0.5, 7.8, 24.6, 35.8, YR + 0.03, 'concreto', ROOF);
  const T = 0.25;
  const parapet = (x0, x1, z0, z1) => {
    caja(x0, x1, YR, YP, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.1, x1 + 0.1, YP - 0.14, YP + 0.04, z0 - 0.1, z1 + 0.1, 'ladrillo', COP);
  };
  parapet(xL, xL + T, 2.2, 24.4);
  parapet(xR - T, xR, 2.2, ZB);
  parapet(8.0, xR - T, ZB - T, ZB);
  parapet(0.3, xL, 24.4, 24.4 + T);
  parapet(0.3, 0.3 + T, 24.4 + T, 36.0);
  parapet(0.3 + T, 8.0, 36.0 - T, 36.0);
  parapet(8.0 - T, 8.0, ZB - T, 36.0 - T);

  // octagonal corner turrets
  const oct = (cx, cz, r, y0, y1, mat, col) => {
    const k = r * 0.41421;
    const v = [[-k, -r], [k, -r], [r, -k], [r, k], [k, r], [-k, r], [-r, k], [-r, -k]]
      .map(q => [cx + q[0], cz + q[1]]);
    for (let i = 0; i < 8; i++) {
      const a = v[i], b = v[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    [y0, y1].forEach(y => {
      [[0, 1, 2, 7], [7, 2, 3, 6], [6, 3, 4, 5]].forEach(f => {
        cuad(...f.map(n => [v[n][0], y, v[n][1]]), mat, col);
      });
    });
    return v;
  };
  [xL + 1, xR - 1].forEach(cx => {
    const cz = P + 1;
    oct(cx, cz, 1.0, YR, 23.75, 'ladrillo', BR);
    oct(cx, cz, 1.09, 23.0, 23.14, 'ladrillo', LED);
    oct(cx, cz, 1.12, 23.7, 23.92, 'ladrillo', COP);
    // dark openings on every face of the crown
    const r = 1.012, k = r * 0.41421;
    const v = [[-k, -r], [k, -r], [r, -k], [r, k], [k, r], [-k, r], [-r, k], [-r, -k]];
    for (let i = 0; i < 8; i++) {
      const a = v[i], b = v[(i + 1) % 8];
      [[0.16, 0.44], [0.56, 0.84]].forEach(([f, g]) => {
        const p = h => [cx + a[0] + (b[0] - a[0]) * h, cz + a[1] + (b[1] - a[1]) * h];
        const m = p(f), n = p(g);
        cuad([m[0], 23.32, m[1]], [n[0], 23.32, n[1]], [n[0], 23.58, n[1]], [m[0], 23.58, m[1]], 'liso', DARK);
      });
    }
  });

  // stair and lift housing, well back from the street
  caja(9.6, 13.8, YR, 24.85, 15, 20, 'ladrillo', BR2);
  caja(9.5, 13.9, 24.85, 25, 14.9, 20.1, 'concreto', 0x77706a);
  pano('frente', 11.2, 12.1, YR + 0.05, 24.7, 14.98, 'metal', 0x55504c);

  // ---------- ground floor ----------
  caja(xL - 0.04, 17.45, 0, 0.3, 2.14, 2.24, 'concreto', 0x81685a);
  // long high strip under the overhang
  ventana('frente', 5.2, 10.8, 2.4, 2.88, 2.2, { vidrio: 0x4d5659, marco: MAR, nx: 6 });
  // barred window under the right bay
  ventana('frente', 13.2, 16.5, 0.75, 2.75, 2.2, { vidrio: 0x7d898d, marco: MAR, nx: 4 });
  for (let i = 1; i < 14; i++) {
    const x = 13.2 + i * 3.3 / 14;
    caja(x - 0.012, x + 0.012, 0.75, 2.75, 2.08, 2.2, 'metal', 0x3a3330);
  }
  caja(13.1, 16.6, 0.62, 0.75, 2.06, 2.22, 'ladrillo', LED);
  // entrance side
  ventana('der', 3.0, 5.2, 0.75, 2.7, 17.4, { vidrio: 0x7d898d, marco: MAR, nx: 3 });
  ventana('der', 6.2, 8.2, 0.05, 2.6, 17.4, { vidrio: 0x66757b, marco: MAR, nx: 2 });
  ventana('frente', 17.6, 18.8, 0.05, 2.6, 9, { vidrio: 0x66757b, marco: MAR, nx: 2 });
  ventana('der', 10.2, 15.0, 1.2, 2.5, xR, { vidrio: 0x7d898d, marco: MAR, nx: 4 });
  ventana('der', 18.6, 22.2, 1.2, 2.5, xR, { vidrio: 0x7d898d, marco: MAR, nx: 3 });
  // left side
  ventana('izq', 11.0, 13.6, 1.4, 2.5, xL, { vidrio: 0x7d898d, marco: MAR, nx: 2 });
  ventana('izq', 16.0, 18.6, 1.4, 2.5, xL, { vidrio: 0x7d898d, marco: MAR, nx: 2 });
  // garage door in the rear wing
  caja(0.7, 4.1, 0, 2.5, 24.32, 24.42, 'metal', 0xa4512f);
  for (let i = 1; i < 6; i++) {
    pano('frente', 0.75, 4.05, i * 0.42 - 0.015, i * 0.42 + 0.015, 24.31, 'metal', 0x6e3521);
  }
  // back doors and windows
  ventana('fondo', 9.4, 12.4, 1.0, 2.5, ZB, { vidrio: 0x7d898d, marco: MAR, nx: 3 });
  ventana('fondo', 14.6, 17.6, 1.0, 2.5, ZB, { vidrio: 0x7d898d, marco: MAR, nx: 3 });
  pano('fondo', 3.7, 4.7, 0, 2.2, 36.015, 'metal', 0x55504c);
}
