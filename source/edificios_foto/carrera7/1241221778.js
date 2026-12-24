export const medidas = { ancho: 92, fondo: 43.2, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xc9bda3, C2 = 0xbfb294, JUNTA = 0xa99c80, OSC = 0x2a2622, LOUV = 0x4a2f27;
  const VID = 0x2f383e, NEGRO = 0x17171a, PLATA = 0xc3c5c5, ROOF = 0x8d8a83, SOF = 0xb0a68f;
  const H1 = 3.2, H2 = 4.7, H3 = 6.3, H4 = 7.9, H5 = 9.5, HR = 10.4, HT = 11.2;
  const W = { vidrio: VID, marco: OSC, grosor: 0.07, saliente: 0.05 };
  const vent = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, { ...W, nx: nx || 1, ny: ny || 1 });
  const sof = (x0, x1, z0, z1, y) =>
    cuad([x0, y - 0.01, z0], [x1, y - 0.01, z0], [x1, y - 0.01, z1], [x0, y - 0.01, z1], 'liso', SOF);
  const fuera = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;

  // continuous window strip: glazed bays separated by brown louvred panels
  function franja(c, a0, a1, y0, y1, p, bays) {
    const lv = 0.55, w = (a1 - a0 - lv * (bays.length - 1)) / bays.length;
    for (let i = 0; i < bays.length; i++) {
      const s = a0 + i * (w + lv);
      vent(c, s, s + w, y0 + 0.04, y1 - 0.04, p, bays[i]);
      if (i < bays.length - 1) {
        pano(c, s + w, s + w + lv, y0, y1, fuera(c, p, 0.02), 'liso', LOUV);
        for (let k = 1; k < 7; k++) {
          const y = y0 + (y1 - y0) * k / 7;
          pano(c, s + w + 0.04, s + w + lv - 0.04, y - 0.03, y + 0.03, fuera(c, p, 0.035), 'liso', 0x2b1b17);
        }
      }
    }
  }

  // street wing: recessed ground floor, stone bands, recessed window strips
  function ala(x0, x1, f, zb, envuelveDer, bays2, bays3) {
    const gx1 = envuelveDer ? x1 - 0.6 : x1;
    caja(x0 + 0.6, gx1, 0, H1, f + 1.6, zb, 'concreto', C2);
    caja(x0, x1, H1, H2, f, zb, 'concreto', C);
    sof(x0, x1, f, zb, H1);
    // second floor: opening framed by solid ends
    caja(x0, x0 + 1.5, H2, H3, f, zb, 'concreto', C);
    caja(x1 - 1.5, x1, H2, H3, f, zb, 'concreto', C);
    caja(x0 + 1.5, x1 - 1.5, H2, H3, f + 0.6, zb, 'liso', OSC);
    sof(x0 + 1.5, x1 - 1.5, f, f + 0.6, H3);
    franja('frente', x0 + 1.55, x1 - 1.55, H2, H3, f + 0.6, bays2);
    caja(x0, x1, H3, H4, f, zb, 'concreto', C);
    // third floor: strip set back and turning the corner
    const xa = x0 + 1.1, xb = envuelveDer ? x1 - 1.1 : x1 - 1.5;
    caja(xa, xb, H4, H5, f + 0.9, zb, 'liso', OSC);
    if (!envuelveDer) caja(x1 - 1.5, x1, H4, H5, f, zb, 'concreto', C);
    sof(x0, x1, f, zb, H5);
    franja('frente', xa + 0.05, xb - 0.05, H4, H5, f + 0.9, bays3);
    vent('izq', f + 1.0, zb - 0.1, H4 + 0.04, H5 - 0.04, xa, 3);
    if (envuelveDer) vent('der', f + 1.0, zb - 0.1, H4 + 0.04, H5 - 0.04, xb, 3);
    caja(x0, x1, H5, HR, f, zb, 'concreto', C);
    // stone cladding joints
    const n = Math.round((x1 - x0) / 1.25);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      pano('frente', x - 0.012, x + 0.012, H1, H2, f - 0.015, 'liso', JUNTA);
      pano('frente', x - 0.012, x + 0.012, H3, H4, f - 0.015, 'liso', JUNTA);
      pano('frente', x - 0.012, x + 0.012, H5, HT, f - 0.015, 'liso', JUNTA);
    }
  }

  // ---------- Massing ----------
  const LX0 = 6.7, LX1 = 37.9, LF = 5.9, RX0 = 44, RX1 = 79.1, RF = 1.0, ZM = 11.1, ZB = 43.1;
  ala(LX0, LX1, LF, ZM, true, [4, 4, 5, 4, 4], [4, 4, 5, 4, 4]);
  ala(RX0, RX1, RF, 5.7, false, [4, 4, 4, 4, 4, 4], [4, 5, 4, 4, 5, 4]);
  caja(46.1, RX1, 0, HR, 5.7, ZM, 'concreto', C);
  caja(8.2, RX1, 0, HR, ZM, 30, 'concreto', C);
  caja(8.2, 70, 0, HR, 30, ZB, 'concreto', C);
  caja(70, RX1, 0, 6, 30, ZB, 'concreto', C);
  // roof descending towards the back on the ramp side
  inclinado(70, RX1, HT, 30, 6.4, 41, 'concreto', C2);
  for (const x of [70, RX1])
    cuad([x, 6, 30], [x, HT, 30], [x, 6.4, 41], [x, 6, 41], 'concreto', C);
  pano('fondo', 70, RX1, 6, 6.4, 41, 'concreto', C);
  // lower rear-left block
  caja(1.3, 8.2, 0, H4, 22.7, ZB, 'concreto', C2);
  techo(1.5, 8.1, 22.9, 42.9, H4 + 0.02, 'concreto', ROOF);

  // ---------- Entrance between the wings ----------
  const EZ = 8.2;
  caja(LX1, 46.1, 0, H5, EZ, ZM, 'concreto', C2);
  caja(LX1, 46.1, H5, HR, 6.7, ZM, 'concreto', C);
  sof(LX1, 46.1, 5.7, EZ, H5);
  techo(44, 46.1, 5.7, 6.7, HR, 'concreto', ROOF);
  cuad([44, 0, 5.7], [46.1, 0, 7.8], [46.1, H5, 7.8], [44, H5, 5.7], 'concreto', 0xb89f86);
  const E0 = 38.1, E1 = 45.9;
  vent('frente', E0, E1, 0.05, 2.5, EZ, 5);
  pano('frente', E0, E1, 1.0, 1.12, EZ - 0.08, 'metal', PLATA);
  caja(E0, E1, 2.5, 2.98, EZ - 0.14, EZ, 'metal', PLATA);
  aviso('frente', 41.2, 42.8, 2.56, 2.92, EZ - 0.17, '72-64', { fondo: PLATA, tinta: 0x3a3a3a });
  vent('frente', E0, E1, 2.98, 5.6, EZ, 5);
  caja(E0, E1, 5.6, 5.95, EZ - 0.12, EZ, 'metal', PLATA);
  for (let i = 0; i <= 5; i++) {
    const x = E0 + (E1 - E0) * i / 5;
    caja(x - 0.05, x + 0.05, 0, 5.6, EZ - 0.1, EZ, 'metal', 0x8f9294);
  }
  vent('frente', E0, E1, 7.5, 9.35, EZ, 5);

  // ---------- Parapets with dark coping ----------
  const muro = (x0, x1, z0, z1, y0) => {
    caja(x0, x1, y0 || HR, HT, z0, z1, 'concreto', C);
    caja(x0, x1, HT, HT + 0.06, z0, z1, 'metal', 0x6b655a);
  };
  muro(LX0, LX1, LF, LF + 0.3);
  muro(LX0, LX0 + 0.3, LF + 0.3, ZM);
  muro(LX0 + 0.3, 8.5, ZM - 0.3, ZM);
  muro(8.2, 8.5, ZM, ZB);
  muro(LX1 - 0.3, LX1, LF + 0.3, 7.0);
  muro(LX1, 44, 6.7, 7.0);
  muro(44, 44.3, RF + 0.3, 5.7);
  muro(44, 44.3, 5.7, 6.7, H5);
  muro(44, RX1, RF, RF + 0.3);
  muro(RX1 - 0.3, RX1, RF + 0.3, 30);
  muro(8.5, 69.7, ZB - 0.3, ZB);
  muro(69.7, 70, 30, ZB);
  // roof deck surfaces
  techo(7.0, 37.6, 6.2, 10.8, HR + 0.02, 'concreto', ROOF);
  techo(44.3, 78.8, 1.3, ZM, HR + 0.02, 'concreto', ROOF);
  techo(8.5, 78.8, ZM, 30, HR + 0.02, 'concreto', ROOF);
  techo(8.5, 69.7, 30, 42.8, HR + 0.02, 'concreto', ROOF);

  // ---------- Set-back rooftop volume ----------
  caja(36, 75, HR, 13.4, 18, 29, 'concreto', C);
  caja(36, 75, 13.4, 13.47, 18, 29, 'metal', 0x77716a);
  for (let i = 1; i < 16; i++) {
    const x = 36 + 39 * i / 16;
    pano('frente', x - 0.015, x + 0.015, HR, 13.4, 17.98, 'liso', JUNTA);
  }
  pano('frente', 43, 44.4, 12.2, 12.9, 17.97, 'liso', LOUV);
  vent('fondo', 40, 48, 11.4, 12.8, 29, 5);
  vent('fondo', 58, 66, 11.4, 12.8, 29, 5);
  for (let i = 0; i < 3; i++) {
    const x = 60 + i * 1.6;
    caja(x - 0.06, x + 0.06, 13.4, 15.8 + (i % 2) * 0.6, 24, 24.12, 'metal', 0x8a8d90);
    caja(x - 0.16, x + 0.16, 14.3, 15.6, 23.85, 24.0, 'metal', 0xb5b8ba);
  }

  // ---------- Facade lettering ----------
  aviso('frente', 15.8, 29.4, 6.7, 7.6, LF - 0.04, 'CENTRO COMERCIAL EL CASTILLO', { fondo: C, tinta: 0x1b1b1d });
  caja(13.9, 15.3, 6.7, 7.55, LF - 0.05, LF, 'liso', 0xd9d3c0);
  aviso('frente', 33.2, 34.8, 5.3, 5.95, LF + 0.5, 'Britije', { fondo: 0x201c1e, tinta: 0xff4a3c });

  // ---------- Shopfronts ----------
  function local(a0, a1, p, o) {
    const puerta = o.puerta ? 1.1 : 0;
    const y1 = 2.6;
    caja(a0, a1, y1, H1 - 0.02, p - 0.16, p, 'liso', o.color);
    if (o.texto) {
      const m = o.t0 === undefined ? 0.4 : o.t0;
      aviso('frente', a0 + m, a1 - (o.t1 === undefined ? 0.4 : o.t1), y1 + 0.05, H1 - 0.08, p - 0.19, o.texto,
        { fondo: o.color, tinta: o.tinta || 0xf2f0ea });
    }
    caja(a0, a1 - puerta, 0, 0.35, p - 0.08, p, 'liso', o.base || 0x2a2725);
    ventana('frente', a0 + 0.05, a1 - puerta - 0.05, 0.35, y1, p,
      { vidrio: VID, marco: o.marco || 0x1c1b1b, grosor: 0.08, saliente: 0.07, nx: o.nx || 3 });
    if (puerta) {
      ventana('frente', a1 - puerta, a1 - 0.05, 0.03, y1, p,
        { vidrio: 0x262d32, marco: o.marco || 0x1c1b1b, grosor: 0.12, saliente: 0.09 });
      caja(a1 - puerta + 0.17, a1 - puerta + 0.21, 0.9, 1.5, p - 0.15, p, 'metal', PLATA);
    }
  }
  const LG = LF + 1.6, RG = RF + 1.6;
  local(7.6, 12.0, LG, { color: 0x2b2a35, nx: 3, puerta: true });
  local(12.4, 16.7, LG, { color: NEGRO, nx: 3, puerta: true });
  local(17.1, 21.2, LG, { color: 0x2a211d, nx: 3, puerta: true });
  local(21.6, 25.4, LG, { color: NEGRO, nx: 3, puerta: true, texto: 'BUENAS MIGAS', t0: 0.5, t1: 1.3, tinta: 0xe8d9a8 });
  local(25.8, 28.2, LG, { color: 0x3a2c24, nx: 2, marco: 0x4b382c });
  local(28.4, 30.8, LG, { color: 0x3a2c24, nx: 1, puerta: true, marco: 0x4b382c });
  local(31.2, 36.0, LG, { color: NEGRO, nx: 4 });
  aviso('frente', 31.4, 33.3, 2.72, 3.05, LG - 0.19, 'PASTELERÍA', { fondo: NEGRO, tinta: 0xf2f0ea });
  aviso('frente', 33.7, 35.7, 2.64, 3.15, LG - 0.19, 'Britije', { fondo: NEGRO, tinta: 0xffffff });
  ventana('frente', 36.15, 37.15, 0.03, 2.6, LG, { vidrio: 0x262d32, marco: 0x1c1b1b, grosor: 0.12 });
  for (const x of [12.2, 16.9, 21.4, 25.6, 31.0])
    caja(x - 0.16, x + 0.16, 0, H1 - 0.02, LG - 0.25, LG, 'concreto', C);

  const rs = [
    { color: NEGRO, nx: 3, puerta: true },
    { color: 0x33302c, nx: 4, puerta: true },
    { color: NEGRO, nx: 3, puerta: true },
    { color: 0x2b2a2e, nx: 4, puerta: true },
    { color: 0x1f4f9c, nx: 3, puerta: true },
    { color: 0xa92d2a, nx: 5, texto: '24 HORAS', t0: 1.2, t1: 1.2 },
    { color: C2, nx: 3, puerta: true, marco: 0x26262a }
  ];
  const r0 = 46.4, rw = (78.6 - r0) / rs.length;
  for (let i = 0; i < rs.length; i++) {
    const a = r0 + i * rw;
    local(a + 0.2, a + rw - 0.2, RG, rs[i]);
    caja(a - 0.18, a + 0.18, 0, H1 - 0.02, RG - 0.28, RG, 'concreto', C);
  }
  aviso('frente', 75.0, 76.5, 1.5, 2.2, RG - 0.1, 'SE ARRIENDA', { fondo: 0xf0eeea, tinta: 0xc22a2a });

  // ---------- Right side, small high windows ----------
  vent('der', 4.0, 5.1, 8.2, 9.5, RX1, 1);
  vent('der', 6.6, 7.8, 8.2, 9.5, RX1, 1);
  vent('der', 14.4, 15.2, 8.2, 9.3, RX1, 1);
  for (const y of [H1, H2 + 1.6, H4])
    pano('der', RF, 30, y - 0.015, y + 0.015, RX1 + 0.012, 'liso', JUNTA);

  // ---------- Left side and back ----------
  franja('izq', 12.0, 22.0, H2, H3, 8.2, [4, 4]);
  franja('izq', 12.0, 22.0, H4, H5, 8.2, [4, 4]);
  vent('izq', 7.6, 10.2, H2 + 0.1, H3 - 0.1, LX0, 2);
  franja('izq', 24.5, 41.5, H2, H3, 1.3, [4, 4, 4]);
  vent('frente', 2.3, 7.2, H2, H3, 22.7, 4);
  franja('fondo', 11, 67, H2, H3, ZB, [4, 4, 4, 4, 4, 4, 4]);
  franja('fondo', 11, 67, H4, H5, ZB, [4, 4, 4, 4, 4, 4, 4]);
  for (let i = 0; i < 6; i++) {
    const x = 13 + i * 9.2;
    if (i % 2) vent('fondo', x, x + 3, 0.9, 2.5, ZB, 3);
    else pano('fondo', x, x + 2.4, 0, 2.5, ZB + 0.02, 'metal', 0x6d6a64);
  }
  vent('fondo', 72, 77, H2 - 0.6, H3 - 0.8, ZB, 4);

  // ---------- Parking: covered access, ramp and booth ----------
  caja(RX1, 83, 0, 5, 22, ZB, 'concreto', C);
  pano('frente', 79.5, 82.8, 0, 2.9, 21.97, 'liso', 0x1d1c1b);
  caja(RX1, 83, 5, 5.7, 22, 22.3, 'concreto', C);
  const Z0 = 17.4, Z1 = 37, YR = 5;
  inclinado(83, 91.7, 0.03, Z0, YR, Z1, 'concreto', 0x68686a);
  caja(83, 91.7, 0, YR, Z1, ZB, 'concreto', 0x77756f);
  const pretil = (x0, x1, color) => {
    for (const x of [x0, x1])
      cuad([x, 0, Z0], [x, 0.9, Z0], [x, YR + 0.9, Z1], [x, 0, Z1], color === C ? 'concreto' : 'ladrillo', color);
    pano('frente', x0, x1, 0, 0.9, Z0, 'concreto', C);
    inclinado(x0, x1, 0.9, Z0, YR + 0.9, Z1, 'concreto', C);
    caja(x0, x1, 0, YR + 0.9, Z1, ZB, 'concreto', C);
  };
  pretil(83, 83.3, C);
  pretil(91.4, 91.7, 0x8e5c48);
  caja(83.3, 91.4, YR, YR + 0.9, ZB - 0.3, ZB, 'concreto', C);
  const yr = z => 0.03 + (YR - 0.03) * (z - Z0) / (Z1 - Z0);
  for (let i = 0; i < 5; i++) {
    const z = 19 + i * 3.6;
    inclinado(87.28, 87.42, yr(z) + 0.02, z, yr(z + 1.6) + 0.02, z + 1.6, 'liso', 0xe4e2d8);
  }
  // booth
  caja(RX1, 82.4, 0, 2.6, 17.1, 19.8, 'concreto', C);
  caja(RX1, 82.5, 2.6, 3.5, 17.0, 19.9, 'liso', NEGRO);
  aviso('frente', 79.4, 82.4, 2.68, 3.42, 16.97, 'CENTRO COMERCIAL EL CASTILLO', { fondo: NEGRO, tinta: 0xffffff });
  aviso('der', 17.1, 19.8, 2.68, 3.42, 82.53, 'P PARQUEADERO PÚBLICO', { fondo: NEGRO, tinta: 0xffffff });
  vent('frente', 79.7, 81.9, 1.0, 2.35, 17.1, 2);
  vent('der', 17.4, 18.4, 1.0, 2.35, 82.4, 1);
  pano('der', 18.7, 19.5, 0.9, 1.7, 82.42, 'liso', 0x2f8a56);
  // yellow and black gates
  for (const g of [[82.4, 87.0], [87.05, 91.6]]) {
    caja(g[0], g[1], 0, 1.1, 17.2, 17.3, 'metal', 0xe0b21f);
    const n = 9, w = (g[1] - g[0]) / n;
    for (let i = 0; i < n; i++) {
      const x = g[0] + i * w;
      cuad([x, 0.1, 17.18], [x + w * 0.45, 0.1, 17.18], [x + w * 0.95, 1.0, 17.18], [x + w * 0.5, 1.0, 17.18], 'liso', NEGRO);
    }
  }
}
