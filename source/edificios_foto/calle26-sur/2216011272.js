export const medidas = { ancho: 54.3, fondo: 33.7, alto: 34.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa38f73, BR2 = 0x94805f, CO = 0xe2ddd1, SOF = 0xb9b3a6, NE = 0x1d1e20;
  const VI = 0x9aabb1, VO = 0x46525a, ES = 0xa9c2c1, GR = 0x8b8880, VERDE = 0x25432d;
  const TOP = 32.2, ZL = 0.65, ZR = 1.75, ZC = 3.3, ZSL = 2.6, ZSR = 4.0, HS = 20;
  const b = n => 6.8 + 2.6 * (n - 3);   // base of the tall windows on storey n
  const f = n => b(n) - 0.3;            // balcony floor on storey n
  const opt = { vidrio: VI, marco: NE };

  const sofito = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c || SOF);

  // Light bar railing between two plan points
  function reja(xa, za, xb, zb, y, h) {
    const L = Math.hypot(xb - xa, zb - za), ux = (xb - xa) / L, uz = (zb - za) / L;
    const n = Math.max(2, Math.round(L / 0.28)), w = 0.018;
    const fr = (y0, y1) => cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'metal', NE);
    fr(y + h - 0.06, y + h);
    fr(y + 0.06, y + 0.1);
    for (let i = 0; i <= n; i++) {
      const t = Math.min(L - w, Math.max(w, L * i / n));
      const x = xa + ux * t, z = za + uz * t;
      cuad([x - ux * w, y, z - uz * w], [x + ux * w, y, z + uz * w],
           [x + ux * w, y + h, z + uz * w], [x - ux * w, y + h, z - uz * w], 'metal', NE);
    }
  }

  // Low cost window for secondary faces
  function simple(cara, a0, a1, y0, y1, p) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a0, a1, y0, y1, p + s * 0.02, 'metal', NE);
    pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.04, 'vidrio', VI);
  }

  // ---------- MAIN VOLUMES ----------
  caja(0.8, 3.4, 0, HS, ZSL, 8.9, 'ladrillo', BR);
  caja(3.4, 5.6, 0, TOP, ZSL, 8.9, 'ladrillo', BR);
  caja(17.8, 30.4, 0, TOP, ZC, 8.9, 'ladrillo', BR);
  caja(47.8, 50, 0, TOP, ZSR, 12.4, 'ladrillo', BR);
  caja(39.1, 47.8, 0, TOP, 9.7, 12.4, 'ladrillo', BR);
  caja(12.3, 36, 0, TOP, 8.9, 23.3, 'ladrillo', BR);
  caja(0.4, 48.5, 0, TOP, 23.3, 31.5, 'ladrillo', BR);
  // lower right end, with its oblique party wall
  caja(50, 51.5, 0, HS, ZSR, 12.4, 'ladrillo', BR);
  cuad([51.5, 0, ZSR], [53.8, 0, ZSR], [53.8, HS, ZSR], [51.5, HS, ZSR], 'ladrillo', BR);
  cuad([53.8, 0, ZSR], [52, 0, 12.4], [52, HS, 12.4], [53.8, HS, ZSR], 'ladrillo', BR);
  cuad([52, 0, 12.4], [51.5, 0, 12.4], [51.5, HS, 12.4], [52, HS, 12.4], 'ladrillo', BR);
  cuad([51.5, HS, ZSR], [53.8, HS, ZSR], [52, HS, 12.4], [51.5, HS, 12.4], 'concreto', GR);

  // ---------- FRONT WINGS ----------
  function ala(x0, x1, bx0, bx1, z, zb, bahias, zw0, zw1) {
    // ground floor, set back under the concrete band
    caja(x0, x1, 0, 3, z + 0.6, zb, 'ladrillo', BR);
    caja(bx0, x0, 0, 3, z + 0.6, zw0, 'ladrillo', BR);
    caja(x1, bx1, 0, 3, z + 0.6, zw1, 'ladrillo', BR);
    // concrete band
    caja(x0, x1, 3, f(2), z - 0.1, zb, 'concreto', CO);
    caja(bx0, x0, 3, f(2), z - 0.1, zw0, 'concreto', CO);
    caja(x1, bx1, 3, f(2), z - 0.1, zw1, 'concreto', CO);
    sofito(bx0, bx1, z - 0.1, z + 0.6, 2.99);
    // brick body, interrupted by three recessed terrace storeys
    caja(x0, x1, 6.1, b(7), z, zb, 'ladrillo', BR);
    caja(x0, x1, 19.25, b(12), z, zb, 'ladrillo', BR);
    pano('frente', x0, x1, 6.1, 6.35, z - 0.015, 'ladrillo', BR2);
    const pisos = [[f(2), 6.1], [b(7), 19.25], [b(12), TOP]];
    for (let k = 0; k < 3; k++) {
      const y0 = pisos[k][0], y1 = pisos[k][1];
      caja(x0, x1, y0, y1, z + 1.4, zb, 'ladrillo', BR);
      sofito(x0, x1, z, z + 1.4, y1 - 0.01);
      caja(x0, x0 + 0.3, y0, y1, z, z + 1.4, 'ladrillo', BR);
      caja(x1 - 0.3, x1, y0, y1, z, z + 1.4, 'ladrillo', BR);
      for (let i = 0; i < bahias.length; i++) {
        const a0 = bahias[i][0], a1 = bahias[i][1], m = (a0 + a1) / 2;
        if (i > 0) caja(a0 - 0.35, a0, y0, y1, z, z + 0.4, 'ladrillo', BR);
        if (i === 0) {
          ventana('frente', a0 + 0.2, a0 + 1.4, y0 + 0.95, y1 - 0.15, z + 1.4, opt);
          ventana('frente', a0 + 1.8, a1 - 0.1, y0 + 0.05, y1 - 0.1, z + 1.4, { vidrio: VO, marco: NE, nx: 3 });
        } else {
          ventana('frente', a0 + 0.1, m - 0.15, y0 + 0.05, y1 - 0.1, z + 1.4, { vidrio: VI, marco: NE, nx: 2 });
          ventana('frente', m + 0.15, a1 - 0.1, y0 + 0.05, y1 - 0.1, z + 1.4, { vidrio: VI, marco: NE, nx: 2 });
        }
        reja(a0, z + 0.06, a1, z + 0.06, y0, 0.9);
      }
    }
    // roof slab
    caja(bx0 - 0.05, bx1 + 0.05, TOP, TOP + 0.6, z - 0.12, zb, 'concreto', 0xc9c2b4);
    sofito(bx0 - 0.05, bx1 + 0.05, z - 0.12, z + 3, TOP - 0.02);
    techo(bx0 + 0.2, bx1 - 0.2, z + 0.2, zb - 0.2, TOP + 0.62, 'concreto', GR);
  }
  ala(5.6, 17.8, 3.4, 20, ZL, 8.9, [[5.9, 11.1], [11.45, 17.5]], ZSL, ZC);
  ala(30.4, 47.8, 28.2, 50, ZR, 9.7, [[30.7, 35.7], [36.05, 41.6], [41.95, 47.5]], ZC, ZSR);

  // ground floor frosted glazing and brick piers
  function local(a0, a1, z, n) {
    const p = z + 0.6;
    pano('frente', a0, a1, 0.15, 3, p - 0.02, 'metal', NE);
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      pano('frente', a0 + i * w + 0.05, a0 + (i + 1) * w - 0.05, 0.25, 2.5, p - 0.04, 'vidrio', ES);
  }
  const pilar = (a0, a1, z) => caja(a0, a1, 0, 3, z + 0.1, z + 0.6, 'ladrillo', BR);
  local(3.5, 5.6, ZL, 2); local(6.1, 11.1, ZL, 4); local(11.6, 17.4, ZL, 4); local(17.9, 19.3, ZL, 2);
  pilar(5.6, 6.1, ZL); pilar(11.1, 11.6, ZL); pilar(17.4, 17.9, ZL); pilar(19.3, 20, ZL);
  local(28.7, 30.3, ZR, 2); local(30.8, 35.6, ZR, 4); local(36.1, 41.5, ZR, 4); local(42, 47.6, ZR, 4); local(48.1, 49.8, ZR, 2);
  pilar(28.2, 28.7, ZR); pilar(30.3, 30.8, ZR); pilar(35.6, 36.1, ZR); pilar(41.5, 42, ZR); pilar(47.6, 48.1, ZR);

  // ---------- WINDOWS OF THE WINGS ----------
  function normal(a0, a1, y, z, lado) {
    ventana('frente', a0, a1, y, y + 1.35, z, opt);
    const m = lado < 0 ? a0 + 0.33 : a1 - 0.33;
    pano('frente', m - 0.035, m + 0.035, y, y + 1.35, z - 0.065, 'metal', NE);
  }
  function doble(a0, a1, y, z, lado, n) {
    ventana('frente', a0, a1, y, y + 1.85, z, { vidrio: VI, marco: NE, nx: 2 });
    if (lado < 0) pano('frente', a0, a0 + 0.26, y, y + 1.85, z - 0.07, 'metal', NE);
    else pano('frente', a1 - 0.26, a1, y, y + 1.85, z - 0.07, 'metal', NE);
    // white panel linking one window with the next
    if (n !== 6 && n !== 11) pano('frente', a0, a1, y + 1.85, y + 2.55, z - 0.025, 'concreto', CO);
    caja(a0 - 0.1, a1 + 0.1, y - 0.05, y, z - 0.2, z, 'metal', NE);
    reja(a0 - 0.1, z - 0.18, a1 + 0.1, z - 0.18, y, 0.85);
  }
  const filas = [3, 4, 5, 6, 8, 9, 10, 11];
  for (let i = 0; i < filas.length; i++) {
    const n = filas[i], y = b(n), v = y + 0.7;
    ventana('frente', 6.2, 7.3, v, v + 0.98, ZL, opt);
    doble(7.9, 10.3, y, ZL, -1, n);
    normal(12.1, 13.5, v, ZL, -1);
    normal(14.9, 16.3, v, ZL, 1);
    ventana('frente', 31, 32, v, v + 0.98, ZR, opt);
    doble(32.4, 34.7, y, ZR, -1, n);
    normal(36.3, 37.6, v, ZR, -1);
    normal(38.8, 40.1, v, ZR, 1);
    doble(41.8, 44.4, y, ZR, 1, n);
    normal(45.3, 46.8, v, ZR, -1);
  }

  // ---------- CORNER BALCONIES ----------
  function balcones(x0, x1, z, zw, libre) {
    const xl = libre < 0 ? x0 + 0.04 : x1 - 0.04;
    for (let n = 2; n <= 12; n++) {
      const y = f(n);
      if (n > 2) {
        caja(x0, x1, y - 0.75, y, z - 0.1, zw, 'concreto', CO);
        sofito(x0, x1, z - 0.1, zw, y - 0.76);
      }
      const a0 = x0 + 0.2, a1 = x1 - 0.15, m = (a0 + a1) / 2;
      pano('frente', a0, a1, y, y + 1.8, zw - 0.02, 'metal', NE);
      pano('frente', a0 + 0.07, m - 0.03, y + 0.07, y + 1.73, zw - 0.04, 'vidrio', VO);
      pano('frente', m + 0.03, a1 - 0.07, y + 0.07, y + 1.73, zw - 0.04, 'vidrio', VO);
      reja(x0 + 0.04, z - 0.05, x1 - 0.02, z - 0.05, y, 0.88);
      reja(xl, z - 0.05, xl, zw, y, 0.88);
    }
  }
  balcones(3.4, 5.6, ZL, ZSL, -1);
  balcones(17.8, 20, ZL, ZC, 1);
  balcones(28.2, 30.4, ZR, ZC, -1);
  balcones(47.8, 50, ZR, ZSR, 1);
  // artificial hedge behind some railings
  pano('frente', 5.95, 11.05, f(2), f(2) + 0.78, ZL + 0.09, 'liso', VERDE);
  pano('frente', 11.5, 15, f(2), f(2) + 0.78, ZL + 0.09, 'liso', VERDE);
  pano('frente', 3.45, 5.55, f(3), f(3) + 0.78, ZL - 0.02, 'liso', VERDE);

  // ---------- CENTRE AND SET-BACK ENDS ----------
  for (let n = 2; n <= 11; n++) {
    const v = b(n) + 0.7;
    ventana('frente', 21.5, 22.9, v, v + 1.05, ZC, opt);
    ventana('frente', 25.1, 26.5, v, v + 1.05, ZC, opt);
  }
  for (let n = 2; n <= 7; n++) {
    const v = b(n) + 0.7;
    ventana('frente', 1.5, 2.6, v, v + 0.95, ZSL, opt);
    ventana('frente', 50.7, 51.9, v, v + 0.95, ZSR, opt);
  }

  // ---------- ENTRANCE ----------
  caja(20, 20.8, 0, 3.2, ZC - 0.9, ZC, 'ladrillo', BR);
  caja(22.6, 25.7, 0, 3.2, ZC - 0.9, ZC, 'ladrillo', BR);
  caja(27.5, 28.2, 0, 3.2, ZC - 0.9, ZC, 'ladrillo', BR);
  ventana('frente', 20.85, 22.55, 0.05, 3, ZC, { vidrio: VO, marco: NE, nx: 2, ny: 2 });
  ventana('frente', 25.75, 27.45, 0.05, 3, ZC, { vidrio: VO, marco: NE, nx: 2, ny: 2 });
  caja(20, 28.2, 3.2, 3.42, 1.25, ZC, 'metal', 0x25262a);
  sofito(20, 28.2, 1.25, ZC, 3.19, 0x34353a);
  aviso('frente', 22.5, 25.7, 3.95, 4.65, ZC - 0.03, 'GALILEO', { fondo: BR, tinta: 0xe6e4dc });
  aviso('frente', 23.3, 25, 2.1, 2.5, ZC - 0.93, 'AV. CALLE 24', { fondo: BR, tinta: 0xdedbd0 });

  // ---------- SIDES, COURTS AND BACK (inferred) ----------
  for (let n = 2; n <= 12; n++) {
    const v = b(n) + 0.6;
    for (let i = 0; i < 9; i++) {
      const x = 2.4 + i * 5.2;
      const ancho = i % 2 ? 2.3 : 1.4;
      simple('fondo', x, x + ancho, v, v + 1.25, 31.5);
    }
    simple('izq', 12.8, 14.2, v, v + 1.2, 12.3);
    simple('izq', 17.5, 18.9, v, v + 1.2, 12.3);
    simple('der', 14, 15.4, v, v + 1.2, 36);
    simple('der', 18, 19.4, v, v + 1.2, 36);
    simple('der', 26.5, 27.9, v, v + 1.2, 48.5);
    simple('fondo', 6.5, 8, v, v + 1.2, 8.9);
    simple('fondo', 42, 43.5, v, v + 1.2, 12.4);
    if (n >= 8) {
      simple('der', 7.6, 8.6, v, v + 1.2, 50);
      simple('izq', 5.2, 6.2, v, v + 1.2, 3.4);
    }
  }
  simple('fondo', 22, 25, 0.1, 2.5, 31.5);

  // ---------- ROOF ----------
  techo(12.5, 35.8, 9, 23.3, TOP + 0.03, 'concreto', GR);
  techo(20.2, 28, ZC + 0.2, 9, TOP + 0.03, 'concreto', GR);
  techo(0.6, 48.3, 23.3, 31.3, TOP + 0.03, 'concreto', GR);
  techo(39.2, 49.8, 9.7, 12.2, TOP + 0.03, 'concreto', GR);
  techo(0.9, 3.3, ZSL + 0.1, 8.8, HS + 0.03, 'concreto', GR);
  caja(20, 28.2, TOP, TOP + 0.6, ZC, ZC + 0.2, 'concreto', 0xc9c2b4);
  caja(0.4, 48.5, TOP, TOP + 0.6, 31.3, 31.5, 'concreto', 0xc9c2b4);
  caja(0.4, 0.6, TOP, TOP + 0.6, 23.3, 31.3, 'concreto', 0xc9c2b4);
  caja(48.3, 48.5, TOP, TOP + 0.6, 23.3, 31.3, 'concreto', 0xc9c2b4);
  caja(12.3, 12.5, TOP, TOP + 0.6, 8.9, 23.3, 'concreto', 0xc9c2b4);
  caja(35.8, 36, TOP, TOP + 0.6, 9.7, 23.3, 'concreto', 0xc9c2b4);
  // lift and stair housing
  caja(19.5, 28.5, TOP, 34.7, 12, 18.5, 'ladrillo', BR);
  caja(19.3, 28.7, 34.7, 34.9, 11.8, 18.7, 'concreto', 0xc9c2b4);
  simple('frente', 22.8, 24, TOP + 0.1, 34.2, 12);
}
