export const medidas = { ancho: 15.1, fondo: 19.1, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x96604a, BR2 = 0x87533f, OSC = 0x2b2d31, GL = 0xb4c2c8, GD = 0x3a444b;
  const TEJA = 0x7d5444, GRIS = 0x8b8580, COP = 0x7a4b3a;
  const XR = 14.5, ZB = 18.9, H = 7.3, HL = 6.8, XC = 10, ZC = 4.5;

  // ---- Massing ----
  caja(0, 3, 0, HL, 0.8, ZB, 'ladrillo', BR);          // recessed left wing
  caja(3, XC, 0, H, 0, ZB, 'ladrillo', BR);            // main body
  caja(XC, XR, 0, H, ZC, ZB, 'ladrillo', BR);          // right wing, behind the corner
  caja(XC, XR, 0, 5.5, 0, ZC, 'ladrillo', BR);         // low corner

  // ---- Stepped parapets going down to the street corner ----
  const n = 6, w = (XR - XC) / n, d = ZC / n;
  for (let i = 0; i < n; i++) {
    const top = H - 0.25 * (i + 1);
    const a = XC + i * w;
    caja(a, a + w, 5.5, top, 0, 0.3, 'ladrillo', BR);
    caja(a, a + w, top, top + 0.06, -0.04, 0.34, 'ladrillo', COP);
    const zb = ZC - i * d;
    const za = i === n - 1 ? 0.3 : zb - d;
    caja(XR - 0.3, XR, 5.5, top, za, zb, 'ladrillo', BR);
    caja(XR - 0.34, XR + 0.04, top, top + 0.06, za, zb, 'ladrillo', COP);
  }

  // ---- Tiled roof planes over the corner ----
  const xe = XR - 0.3, ze = 0.3, yl = 5.55, yh = 7.05;
  cuad([xe, yl, ze], [XC, yh, ze], [XC, yh, (ze + ZC) / 2], [XC, yh, ZC], 'ladrillo', TEJA);
  cuad([xe, yl, ze], [XC, yh, ZC], [(XC + xe) / 2, yh, ZC], [xe, yh, ZC], 'ladrillo', TEJA);

  // ---- Flat roofs, copings and rooftop elements ----
  techo(0.25, 2.95, 1.05, ZB - 0.25, HL + 0.02, 'concreto', GRIS);
  techo(3.25, XR - 0.25, ZC + 0.25, ZB - 0.25, H + 0.02, 'concreto', GRIS);
  techo(3.25, XC - 0.25, 0.25, ZC + 0.25, H + 0.02, 'concreto', GRIS);
  caja(3, XC, H, H + 0.2, -0.04, 0.25, 'ladrillo', COP);
  caja(3, 3.25, H, H + 0.2, 0.25, ZB, 'ladrillo', COP);
  caja(XC - 0.25, XC, H, H + 0.2, 0.25, ZC, 'ladrillo', COP);
  caja(XC - 0.25, XR, H, H + 0.2, ZC, ZC + 0.25, 'ladrillo', COP);
  caja(XR - 0.25, XR + 0.04, H, H + 0.2, ZC + 0.25, ZB, 'ladrillo', COP);
  caja(3.25, XR - 0.25, H, H + 0.2, ZB - 0.25, ZB, 'ladrillo', COP);
  caja(0, 3, HL, HL + 0.18, 0.76, 1.05, 'ladrillo', COP);
  caja(0, 0.25, HL, HL + 0.18, 1.05, ZB, 'ladrillo', COP);
  caja(0.25, 3, HL, HL + 0.18, ZB - 0.25, ZB, 'ladrillo', COP);
  // chimney
  caja(11.6, 12.7, H, 8.1, 9.6, 10.5, 'ladrillo', BR2);
  caja(11.5, 12.8, 8.1, 8.2, 9.5, 10.6, 'liso', OSC);
  // skylight
  caja(5.4, 8, H, H + 0.25, 8, 11, 'liso', OSC);
  inclinado(5.5, 7.9, H + 0.28, 8.1, H + 0.75, 10.9, 'vidrio', GL);
  cuad([5.5, H + 0.25, 10.9], [7.9, H + 0.25, 10.9], [7.9, H + 0.75, 10.9], [5.5, H + 0.75, 10.9], 'liso', OSC);
  cuad([5.5, H + 0.25, 8.1], [5.5, H + 0.25, 10.9], [5.5, H + 0.75, 10.9], [5.5, H + 0.28, 8.1], 'liso', OSC);
  cuad([7.9, H + 0.25, 8.1], [7.9, H + 0.25, 10.9], [7.9, H + 0.75, 10.9], [7.9, H + 0.28, 8.1], 'liso', OSC);

  // ---- Greenhouse bay windows with slanted glass tops ----
  function bayFrente(a0, a1, y0, y1, y2, zw, s, nx, vid) {
    const zf = zw - s;
    caja(a0, a1, 0, y0, zf, zw, 'ladrillo', BR2);
    caja(a0, a1, y0, y1, zf, zw, 'liso', OSC);
    ventana('frente', a0, a1, y0, y1, zf, {vidrio: vid, marco: OSC, grosor: 0.1, nx: nx, ny: 2});
    ventana('izq', zf, zw, y0, y1, a0, {vidrio: vid, marco: OSC, saliente: 0.03});
    ventana('der', zf, zw, y0, y1, a1, {vidrio: vid, marco: OSC, saliente: 0.03});
    inclinado(a0, a1, y1, zf, y2, zw, 'vidrio', vid);
    for (const x of [a0, a1]) {
      cuad([x, y1, zf], [x, y1, zw], [x, y2, zw], [x, (y1 + y2) / 2, (zf + zw) / 2], 'liso', OSC);
    }
    for (let i = 0; i <= nx; i++) {
      const x = Math.min(a1 - 0.08, Math.max(a0, a0 + (a1 - a0) * i / nx - 0.04));
      inclinado(x, x + 0.08, y1 + 0.03, zf, y2 + 0.03, zw, 'liso', OSC);
    }
  }
  function bayDer(a0, a1, y0, y1, y2, s, nz) {
    const xf = XR + s, m = 0.04;
    caja(XR, xf, 0, y0, a0, a1, 'ladrillo', BR2);
    caja(XR, xf, y0, y1, a0, a1, 'liso', OSC);
    ventana('der', a0, a1, y0, y1, xf, {vidrio: GL, marco: OSC, grosor: 0.1, saliente: 0.05, nx: nz, ny: 2});
    ventana('frente', XR, xf, y0, y1, a0, {vidrio: GL, marco: OSC, saliente: 0.03});
    ventana('fondo', XR, xf, y0, y1, a1, {vidrio: GL, marco: OSC, saliente: 0.03});
    cuad([xf, y1, a0], [xf, y1, a1], [XR, y2, a1], [XR, y2, a0], 'vidrio', GL);
    for (const z of [a0, a1]) {
      cuad([xf, y1, z], [XR, y1, z], [XR, y2, z], [(XR + xf) / 2, (y1 + y2) / 2, z], 'liso', OSC);
    }
    for (let i = 0; i <= nz; i++) {
      const z = Math.min(a1 - m, Math.max(a0 + m, a0 + (a1 - a0) * i / nz));
      cuad([xf, y1 + 0.03, z - m], [xf, y1 + 0.03, z + m], [XR, y2 + 0.03, z + m], [XR, y2 + 0.03, z - m], 'liso', OSC);
    }
  }

  // ---- Main facade ----
  // left recessed wing
  bayFrente(0.3, 2.75, 1.5, 3.5, 4.05, 0.8, 0.6, 3, GD);
  caja(0.3, 2.75, 4.05, 4.6, 0.74, 0.8, 'liso', OSC);
  ventana('frente', 0.3, 2.75, 4.6, 6.1, 0.8, {vidrio: GL, marco: OSC, grosor: 0.1, nx: 2});
  // two narrow dark openings (entrance and sidelight) with the brick pier between
  caja(3.6, 5.8, 0, 0.12, -0.5, 0, 'concreto', GRIS);
  ventana('frente', 3.65, 4.5, 0.12, 3.95, 0, {vidrio: GD, marco: OSC, grosor: 0.12, ny: 3});
  ventana('frente', 4.9, 5.75, 0.12, 3.95, 0, {vidrio: GD, marco: OSC, grosor: 0.12, ny: 3});
  caja(4.6, 4.8, 0.12, H, -0.1, 0, 'ladrillo', BR2);
  // large window group: slanted bay below, tall window above
  bayFrente(6.2, 9.8, 1.5, 3.8, 4.6, 0, 0.8, 3, GL);
  caja(6.5, 9.8, 4.6, 4.8, -0.08, 0, 'liso', OSC);
  ventana('frente', 6.7, 9.8, 4.8, 6.55, 0, {vidrio: GL, marco: OSC, grosor: 0.13, saliente: 0.08, nx: 2});
  caja(6.5, 9.8, 6.55, 6.95, -0.08, 0, 'liso', OSC);
  caja(6.5, 6.7, 4.8, 6.55, -0.08, 0, 'liso', OSC);

  // ---- Right side facade: same window family ----
  for (const z of [6, 12.8]) {
    bayDer(z, z + 3, 1.5, 3.8, 4.5, 0.5, 3);
    caja(XR, XR + 0.08, 4.5, 4.8, z, z + 3, 'liso', OSC);
    ventana('der', z, z + 3, 4.8, 6.5, XR, {vidrio: GL, marco: OSC, grosor: 0.12, saliente: 0.08, nx: 2});
    caja(XR, XR + 0.08, 6.5, 6.9, z, z + 3, 'liso', OSC);
    ventana('der', z + 3.6, z + 4.3, 0.9, 3.9, XR, {vidrio: GD, marco: OSC, grosor: 0.1, ny: 3});
    ventana('der', z + 4.7, z + 5.4, 0.9, 3.9, XR, {vidrio: GD, marco: OSC, grosor: 0.1, ny: 3});
  }

  // ---- Back facade (inferred) ----
  for (const x of [3.8, 7.4, 11]) {
    ventana('fondo', x, x + 2.4, 4.5, 6.2, ZB, {vidrio: GL, marco: OSC, grosor: 0.1, nx: 2});
    ventana('fondo', x, x + 2.4, 0.15, 2.7, ZB, {vidrio: GD, marco: OSC, grosor: 0.1, nx: 3});
  }
  ventana('fondo', 0.8, 2.2, 4.6, 5.9, ZB, {vidrio: GL, marco: OSC, nx: 2});
  ventana('fondo', 0.9, 1.9, 0.05, 2.3, ZB, {vidrio: GD, marco: OSC, grosor: 0.12});
}
