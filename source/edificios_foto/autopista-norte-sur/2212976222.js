export const medidas = { ancho: 95.5, fondo: 10.4, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa7654b, LAD2 = 0x91533d, LAD3 = 0xb06d51;
  const TEJA = 0x6f766c, OSC = 0x4a4642, MARCO = 0x6b645c, REJA = 0xb9b4aa;
  const VID = [0x59666c, 0x8d9698, 0x475258, 0xa3a7a3, 0x6d797d];
  const BASE = 1.9, PISO = 2.75, HV = 2.1, EAVE = 15.7, RIDGE = 17.2, ZR = 4.6;
  const PF = 0.4;    // front wall plane
  const PN = 0.75;   // recessed plane of the large windows
  const ZB = 10.2;   // back wall
  const U = 17;      // width of one apartment module
  const piso = (f) => BASE + f * PISO;

  // small gabled top with its ridge running front to back
  function frontis(x0, x1, y0, y1, z0, z1, col){
    const m = (x0 + x1) / 2;
    cuad([x0, y0, z0], [m, y0, z0], [x1, y0, z0], [m, y1, z0], 'ladrillo', col);
    cuad([x0, y0, z1], [m, y0, z1], [x1, y0, z1], [m, y1, z1], 'ladrillo', col);
    cuad([x0, y0, z0], [m, y1, z0], [m, y1, z1], [x0, y0, z1], 'ladrillo', LAD2);
    cuad([x1, y0, z0], [m, y1, z0], [m, y1, z1], [x1, y0, z1], 'ladrillo', LAD2);
  }

  // inexpensive window for the sides and the back
  function vent2(cara, a0, a1, y0, y1, p, d, col){
    pano(cara, a0, a1, y0, y1, p + d * 0.02, 'metal', MARCO);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + d * 0.04, 'vidrio', col);
  }

  function modulo(c, n, plano){
    // ---- central kitchen tower ----
    const k0 = c - 1.9, k1 = c + 1.9, y3 = piso(3) - 0.05;
    if (plano) {
      caja(k0, k1, 0, EAVE + 0.9, 0, 2, 'ladrillo', LAD);
    } else {
      caja(k0, k1, 0, y3, 0, PN, 'ladrillo', LAD);
      caja(k0, k0 + 0.42, y3, 15.1, 0, PN, 'ladrillo', LAD);
      caja(k1 - 0.42, k1, y3, 15.1, 0, PN, 'ladrillo', LAD);
      caja(k0 + 0.42, k1 - 0.42, y3, 15.1, PF, PN, 'ladrillo', LAD);
      caja(k0, k1, 15.1, EAVE + 0.9, 0, 2, 'ladrillo', LAD);
      caja(k0 - 0.03, k1 + 0.03, y3 - 0.15, y3, -0.05, 0.3, 'ladrillo', LAD2);
    }
    frontis(k0, k1, EAVE + 0.9, 17.8, 0, 2, LAD);
    for (let f = 0; f < 5; f++) {
      const y = piso(f);
      const p = (!plano && f > 2) ? PF : 0;
      for (let s = 0; s < 2; s++) {
        const a = s ? c + 0.07 : c - 1.45;
        ventana('frente', a, a + 1.38, y + 0.85, y + HV, p,
          { vidrio: VID[(f * 2 + s + n) % 5], marco: MARCO, nx: 2, ny: 1 });
      }
      if (f < 4 || plano) {
        pano('frente', c - 0.75, c - 0.53, y + 0.3, y + 0.52, p - 0.015, 'liso', 0x2b2522);
        pano('frente', c + 0.45, c + 0.67, y + 0.3, y + 0.52, p - 0.015, 'liso', 0x2b2522);
      }
    }

    // ---- mirrored living room and bedroom columns ----
    for (let s = -1; s <= 1; s += 2) {
      const r = (d0, d1) => s > 0 ? [c + d0, c + d1] : [c - d1, c - d0];
      const [g0, g1] = r(1.9, 5.05);
      const [w0, w1] = r(5.05, 8.5);
      const [b0, b1] = r(5.05, 6.75);
      const [v0, v1] = r(5.28, 6.52);

      // brick skin: blank panel plus bedroom column
      caja(w0, w1, 0, EAVE, PF, PN, 'ladrillo', LAD);
      const [c0, c1] = r(6.75, 8.5);
      caja(c0, c1, 15.25, EAVE, PF - 0.08, PF, 'ladrillo', LAD2);

      // spandrels between the recessed large windows
      caja(g0, g1, 0, BASE, PF, PN, 'ladrillo', LAD);
      for (let f = 0; f < 5; f++) {
        const top = f < 4 ? piso(f + 1) : EAVE;
        caja(g0, g1, piso(f) + HV, top, PF, PN, 'ladrillo', f < 4 ? LAD3 : LAD2);
      }

      // bedroom bay projecting from the third floor up
      caja(b0, b1, piso(2) - 0.1, EAVE, 0.12, PF, 'ladrillo', LAD);
      frontis(b0, b1, EAVE, EAVE + 0.65, 0.12, 1.8, LAD);

      for (let f = 0; f < 5; f++) {
        const y = piso(f);
        ventana('frente', g0 + 0.04, g1 - 0.04, y, y + HV, PN,
          { vidrio: VID[(f * 3 + n + s + 1) % 5], marco: MARCO, nx: 2, ny: 1 });
        // light balusters in front of the lower part of the window
        caja(g0, g1, y + 0.55, y + 0.62, PF + 0.04, PF + 0.12, 'metal', REJA);
        for (let i = 0; i < 12; i++) {
          const x = g0 + 0.13 + i * (g1 - g0 - 0.26) / 11;
          pano('frente', x - 0.03, x + 0.03, y, y + 0.56, PF + 0.07, 'metal', REJA);
        }
        ventana('frente', v0, v1, y + 0.65, y + HV, f > 1 ? 0.12 : PF,
          { vidrio: VID[(f + n * 2 + s + 2) % 5], marco: MARCO, nx: 2, ny: 1 });
      }

      // sloped ledge above the semi-basement
      const [e0, e1] = r(1.9, 8.0);
      cuad([e0, 1.8, PF], [e1, 1.8, PF], [e1, 1.55, -0.12], [e0, 1.55, -0.12], 'metal', OSC);
      // barred semi-basement window
      const [q0, q1] = r(2.4, 4.7);
      ventana('frente', q0, q1, 0.55, 1.25, PF,
        { vidrio: 0x24282a, marco: 0x3a3734, nx: 5, ny: 1 });
    }

    // ---- back facade ----
    for (let f = 0; f < 5; f++) {
      const y = piso(f);
      vent2('fondo', c - 6.4, c - 4.2, y + 0.65, y + HV, ZB, 1, VID[(f + n) % 5]);
      vent2('fondo', c - 0.8, c + 0.8, y + 0.85, y + HV, ZB, 1, VID[(f + n + 2) % 5]);
      vent2('fondo', c + 4.2, c + 6.4, y + 0.65, y + HV, ZB, 1, VID[(f + n + 3) % 5]);
    }
  }

  // gable end with its projecting bay and paired small windows
  function costado(x, d){
    const cara = d < 0 ? 'izq' : 'der';
    const e = 0.42, z0 = 4.3, z1 = 7.3, zm = (z0 + z1) / 2;
    const yb = piso(2) - 0.1, ys = 15.3, ya = 16.2;
    cuad([x, EAVE, PF], [x, RIDGE, ZR], [x, EAVE, ZB], [x, EAVE, 5], 'ladrillo', LAD);
    const xo = x + d * e;
    caja(Math.min(x, xo), Math.max(x, xo), yb, ys, z0, z1, 'ladrillo', LAD);
    cuad([xo, ys, z0], [xo, ya, zm], [xo, ys, z1], [xo, ys, zm], 'ladrillo', LAD);
    cuad([x, ys, z0], [xo, ys, z0], [xo, ya, zm], [x, ya, zm], 'ladrillo', LAD2);
    cuad([x, ys, z1], [xo, ys, z1], [xo, ya, zm], [x, ya, zm], 'ladrillo', LAD2);
    for (let f = 0; f < 5; f++) {
      const y = piso(f) + 1.3, p = f > 1 ? xo : x;
      vent2(cara, 4.95, 5.6, y, y + 0.65, p, d, 0x394347);
      vent2(cara, 6.0, 6.65, y, y + 0.65, p, d, 0x394347);
    }
  }

  function bloque(x0, n, base, planoUltimo){
    const x1 = x0 + n * U;
    caja(x0, x1, 0, EAVE, PN, ZB, 'ladrillo', LAD);
    // pitched roof, ridge parallel to the street
    cuad([x0, EAVE, PF - 0.1], [x1, EAVE, PF - 0.1], [x1, RIDGE + 0.04, ZR], [x0, RIDGE + 0.04, ZR], 'concreto', TEJA);
    cuad([x0, RIDGE + 0.04, ZR], [x1, RIDGE + 0.04, ZR], [x1, EAVE, 10.35], [x0, EAVE, 10.35], 'concreto', TEJA);
    caja(x0, x1, RIDGE - 0.08, RIDGE + 0.1, ZR - 0.12, ZR + 0.12, 'concreto', 0x7e8479);
    for (let i = 0; i < n; i++) {
      modulo(x0 + U * (i + 0.5), base + i, planoUltimo && i === n - 1);
    }
    costado(x0, -1);
    costado(x1, 1);
  }

  // two separate brick blocks: two modules on the left, three on the right
  bloque(0.5, 2, 0, false);
  bloque(44, 3, 2, true);

  // low wall and dark fence closing the passage between the blocks
  caja(34.5, 44, 0, 0.7, 1.0, 1.25, 'ladrillo', LAD2);
  baranda('frente', 34.5, 44, 0.7, 1.12, { alto: 1.6, color: 0x2c2b2b, cada: 0.45 });

  // green street plate on the left corner
  pano('frente', 0.75, 1.45, 4.5, 4.75, PF - 0.02, 'liso', 0x2f6b4a);
}
