export const medidas = { ancho: 25.1, fondo: 18.0, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 25.1, D = 18.0, X0 = 0.3, ZB = 17.8;
  const H = 5.2, HB = 4.72;
  const NEGRO = 0x26272b, FASCIA = 0x1b1c1f, JUNTA = 0x34353a, MARCO = 0x141517;
  const ORO = 0xc99a3a, VERDE = 0xa9c437, TIRA = 0x111113;
  const BLANCO = 0xc9d0cf, OSCURO = 0x2b3338;

  // ---------- Massing: one tall storey, with a recessed entrance at the right ----------
  const E0 = 20.0, E1 = 24.2, EH = 3.1, EZ = 1.3;
  caja(X0, E0, 0, HB, 0, ZB, 'liso', NEGRO);
  caja(E0, E1, 0, HB, EZ, ZB, 'liso', NEGRO);
  caja(E0, E1, EH, HB, 0, EZ, 'liso', NEGRO);
  caja(E1, W, 0, HB, 0, ZB, 'liso', NEGRO);

  // ---------- Projecting fascia / parapet ring and flat roof ----------
  caja(0, W, HB, H, -0.3, 0.25, 'liso', FASCIA);
  caja(0, W, HB, H, ZB - 0.25, D, 'liso', FASCIA);
  caja(0, 0.55, HB, H, 0.25, ZB - 0.25, 'liso', FASCIA);
  caja(W - 0.25, W, HB, H, 0.25, ZB - 0.25, 'liso', FASCIA);
  caja(0.55, W - 0.25, HB, HB + 0.1, 0.25, ZB - 0.25, 'concreto', 0x55565a);
  // metal coping
  caja(0, W, H, H + 0.03, -0.3, 0.25, 'metal', 0x303136);
  caja(0, 0.55, H, H + 0.03, 0.25, ZB - 0.25, 'metal', 0x303136);
  // rooftop units, set back from the street
  caja(15.5, 17.0, HB + 0.1, 5.65, 11.5, 12.7, 'metal', 0x777b7e);
  caja(18.2, 19.4, HB + 0.1, 5.6, 11.5, 12.6, 'metal', 0x6d7174);

  // ---------- Cladding joints ----------
  const jv = (cara, a, p, y0, y1) => pano(cara, a - 0.015, a + 0.015, y0, y1, p, 'liso', JUNTA);
  pano('frente', X0, W, 3.52, 3.55, -0.012, 'liso', JUNTA);
  pano('izq', 0, ZB, 3.52, 3.55, X0 - 0.012, 'liso', JUNTA);
  [1.2, 3.7].forEach(x => jv('frente', x, -0.012, 0.15, HB));
  [8.6, 10.6, 13.5, 15.3, 17.1, 18.8, 22.1].forEach(x => jv('frente', x, -0.012, 3.15, HB));
  [0.9, 14.9].forEach(z => jv('izq', z, X0 - 0.012, 0.15, HB));
  [3.9, 7.0, 10.0, 12.9].forEach(z => jv('izq', z, X0 - 0.012, 3.0, HB));

  // Base strip
  caja(X0, E0, 0, 0.14, -0.05, 0, 'concreto', 0x6d6e70);
  caja(E1, W, 0, 0.14, -0.05, 0, 'concreto', 0x6d6e70);
  caja(X0 - 0.05, X0, 0, 0.14, -0.05, ZB, 'concreto', 0x6d6e70);

  // ---------- Shop windows: frosted white below, dark clear glass above ----------
  function vitrina(cara, a0, a1, p, n) {
    ventana(cara, a0, a1, 0.16, 2.08, p, {vidrio: BLANCO, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: n, ny: 1});
    ventana(cara, a0, a1, 2.08, 2.92, p, {vidrio: OSCURO, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: n, ny: 1});
  }
  vitrina('frente', 6.75, 12.45, 0, 3);
  vitrina('izq', 1.2, 6.5, X0, 3);
  vitrina('izq', 7.4, 12.6, X0, 3);

  // ---------- Vertical sign strips ----------
  function tira(x0, x1, y0, y1, letras, tinta, cabeza) {
    caja(x0, x1, y0, y1, -0.07, 0, 'liso', TIRA);
    const p = -0.085, xm0 = x0 + 0.03, xm1 = x1 - 0.03;
    let top = y1 - 0.06;
    if (cabeza) {
      const h = Math.min(0.55, x1 - x0);
      aviso('frente', xm0, xm1, top - h, top, p, 'G', {fondo: TIRA, tinta: tinta});
      pano('frente', x0 + 0.08, x1 - 0.08, top - h - 0.07, top - h - 0.02, p, 'liso', tinta);
      top -= h + 0.2;
    }
    const paso = (top - y0 - 0.1) / letras.length;
    for (let i = 0; i < letras.length; i++) {
      const yt = top - i * paso;
      aviso('frente', xm0, xm1, yt - paso * 0.88, yt, p, letras[i], {fondo: TIRA, tinta: tinta});
    }
    pano('frente', x0 + 0.05, x1 - 0.05, y0 + 0.03, y0 + 0.06, p, 'liso', tinta);
  }
  tira(6.1, 6.68, 1.1, 4.6, 'OUTLET', ORO, true);
  tira(12.65, 13.15, 1.0, 4.5, 'GGGGGG', VERDE, false);
  tira(14.2, 14.7, 1.0, 4.45, 'OUTLET', ORO, true);
  tira(16.0, 16.5, 1.0, 4.45, 'GGGGGG', ORO, false);
  tira(17.7, 18.2, 1.0, 4.45, 'OUTLET', VERDE, true);
  tira(19.25, 19.75, 1.0, 4.45, 'GGGGGG', ORO, false);
  // small round-ish white decal between the strips
  aviso('frente', 16.75, 17.4, 1.2, 1.65, -0.015, 'Outlet', {fondo: NEGRO, tinta: 0xdfe6ea});

  // ---------- Recessed entrance ----------
  techo(E0, E1, 0, EZ, 0.03, 'concreto', 0x8a8a88);
  ventana('frente', E0 + 0.05, 21.3, 0.05, 2.95, EZ, {vidrio: OSCURO, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 21.3, 23.1, 0.05, 2.4, EZ, {vidrio: 0x59605f, marco: 0x3a3c40, nx: 2, ny: 1});
  ventana('frente', 21.3, 23.1, 2.4, 2.95, EZ, {vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 23.1, E1 - 0.05, 0.05, 2.95, EZ, {vidrio: OSCURO, marco: MARCO, nx: 1, ny: 1});
  caja(22.12, 22.16, 0.9, 1.4, EZ - 0.12, EZ, 'metal', 0xb8bcc0);
  caja(22.24, 22.28, 0.9, 1.4, EZ - 0.12, EZ, 'metal', 0xb8bcc0);
  // entrance frame and rolled shutter housing
  caja(E0 - 0.06, E0 + 0.06, 0, EH, -0.05, 0.1, 'metal', MARCO);
  caja(E1 - 0.06, E1 + 0.06, 0, EH, -0.05, 0.1, 'metal', MARCO);
  caja(E0, E1, EH - 0.25, EH, -0.05, 0.2, 'metal', 0x303136);
  // pink promotional poster at the left of the entrance
  caja(E0 + 0.06, 21.1, 0.03, 2.75, 0.02, 0.1, 'liso', 0xd9d4dc);
  aviso('frente', 20.1, 21.06, 1.75, 2.7, 0.005, 'ÚLTIMOS', {fondo: 0xd98fb0, tinta: 0xffffff});
  aviso('frente', 20.1, 21.06, 1.0, 1.75, 0.005, 'DÍAS', {fondo: 0x86b9d6, tinta: 0xb8325e});
  aviso('frente', 20.1, 21.06, 0.3, 1.0, 0.005, 'OUTLET', {fondo: 0xe6e2e6, tinta: 0x3a4a78});

  // ---------- Corner details: street plates, camera, floodlight ----------
  caja(0.5, 1.15, 2.85, 3.15, -0.03, 0, 'metal', 0x2f5f4c);
  aviso('frente', 0.52, 1.13, 2.87, 3.13, -0.04, 'Calle', {fondo: 0x2f5f4c, tinta: 0xe8efe9});
  caja(X0 - 0.03, X0, 2.85, 3.15, 0.25, 0.85, 'metal', 0x2f5f4c);
  aviso('izq', 0.27, 0.83, 2.87, 3.13, X0 - 0.04, 'Carrera', {fondo: 0x2f5f4c, tinta: 0xe8efe9});
  caja(0.36, 0.46, 4.3, 4.42, -0.28, 0, 'metal', 0xd8dadb);
  caja(0.3, 0.52, 4.2, 4.32, -0.29, -0.14, 'metal', 0xe4e6e7);

  caja(0.2, 0.26, H, 5.85, 0.1, 0.16, 'metal', 0x6f7376);
  cuad([0.2, 5.8, 0.1], [0.26, 5.8, 0.16], [0.26, 6.2, 0.6], [0.2, 6.2, 0.6], 'metal', 0x6f7376);
  cuad([0.23, 5.77, 0.13], [0.23, 5.85, 0.13], [0.23, 6.24, 0.6], [0.23, 6.16, 0.6], 'metal', 0x6f7376);
  caja(0.2, 0.26, 6.17, 6.23, 0.57, 1.2, 'metal', 0x6f7376);
  caja(0.05, 0.42, 6.02, 6.28, 1.1, 1.6, 'metal', 0x4b4e51);
  pano('izq', 1.14, 1.56, 6.05, 6.25, 0.04, 'liso', 0xd5d8d6);

  // small soffit spotlights under the fascia
  [3.0, 8.0, 13.0, 18.0, 22.5].forEach(x =>
    caja(x - 0.08, x + 0.08, HB - 0.1, HB, -0.24, -0.08, 'metal', 0xb9bcbd));
  [4.0, 9.5, 15.0].forEach(z =>
    caja(0.08, 0.22, HB - 0.1, HB, z - 0.08, z + 0.08, 'metal', 0xb9bcbd));

  // ---------- Back (inferred): service door and high windows ----------
  rejilla(3, 19, 2.9, 3.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.9, margenY: 0.1});
  caja(20.5, 21.7, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x4a4d51);
  // Right side: blank party wall with panel joints
  [4.5, 9, 13.5].forEach(z => pano('der', z - 0.015, z + 0.015, 0, HB, W - 0.001 + 0.001, 'liso', JUNTA));
}
