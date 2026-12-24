export const medidas = { ancho: 27.4, fondo: 12.5, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272b, BRONCE = 0x716a60, PIEDRA = 0xcbc4b2, BLANCO = 0xdcd9cf;
  const OSC = 0x15181b, OSC2 = 0x20242a, BEIGE = 0x71685a, GRISV = 0x4a4843;
  const filas = [3.9, 4.3, 6.1, 7.35, 9.05, 10.15, 11.45];

  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- MASSING ----------
  // ground floor, set back under the upper storeys
  caja(2.95, 26.1, 0, 3.1, 0.9, 8.2, 'liso', 0x34353a);
  caja(0.05, 2.95, 0, 3.1, 1.9, 8.2, 'liso', 0x34353a);
  caja(0.05, 15.25, 0, 3.1, 8.2, 12.4, 'concreto', 0xb5ae9f);
  caja(15.25, 18.7, 0, 3.1, 8.2, 9.4, 'concreto', 0xb5ae9f);
  caja(18.7, 26.1, 0, 3.1, 8.2, 12.4, 'concreto', 0x77756f);
  // upper storeys 2 to 4
  caja(2.95, 27.0, 3.1, 11.6, 0.1, 8.2, 'concreto', PIEDRA);
  caja(0.05, 2.95, 3.1, 11.6, 1.5, 8.2, 'concreto', PIEDRA);
  caja(0.05, 15.25, 3.1, 11.6, 8.2, 12.4, 'concreto', PIEDRA);
  caja(15.25, 18.7, 3.1, 11.6, 8.2, 9.4, 'concreto', PIEDRA);
  caja(18.7, 26.1, 3.1, 11.6, 8.2, 12.4, 'concreto', PIEDRA);
  // underside of the overhang
  soffit(2.95, 27.0, -0.15, 0.95, 3.1, 0x1f2023);
  soffit(0.05, 2.95, 1.4, 1.95, 3.1, 0x1f2023);
  soffit(26.05, 27.08, 0.9, 8.2, 3.1, 0x1f2023);

  // black band above the ground floor
  caja(2.9, 27.08, 3.1, 3.9, -0.15, 0.12, 'liso', NEGRO);
  caja(0.05, 2.95, 3.1, 3.9, 1.4, 1.52, 'liso', NEGRO);
  caja(26.98, 27.08, 3.1, 3.75, 0.1, 8.2, 'liso', NEGRO);
  caja(26.08, 26.18, 3.1, 3.75, 8.35, 12.4, 'liso', NEGRO);
  // black crown at terrace level
  caja(2.9, 27.08, 11.4, 11.85, -0.12, 0.25, 'liso', NEGRO);
  caja(0.05, 2.95, 11.4, 11.85, 1.4, 1.7, 'liso', NEGRO);
  caja(26.85, 27.08, 11.4, 11.85, 0.25, 8.2, 'liso', NEGRO);
  caja(25.95, 26.18, 11.4, 11.85, 8.35, 12.4, 'liso', NEGRO);
  caja(0.05, 0.25, 11.5, 11.85, 1.7, 12.4, 'concreto', PIEDRA);
  caja(0.05, 15.25, 11.5, 11.85, 12.2, 12.4, 'concreto', PIEDRA);
  caja(18.7, 26.1, 11.5, 11.85, 12.2, 12.4, 'concreto', PIEDRA);
  // dark return of the left step
  pano('izq', 0.1, 1.5, 3.1, 11.6, 2.93, 'liso', NEGRO);

  // ---------- CURTAIN WALL ----------
  function montante(cara, a, w, y0, y1, p, s, col) {
    if (cara === 'frente') caja(a - w / 2, a + w / 2, y0, y1, p - s, p + 0.02, 'metal', col);
    else caja(p - 0.02, p + s, y0, y1, a - w / 2, a + w / 2, 'metal', col);
  }
  function travesano(cara, a0, a1, y, w, p, s, col) {
    if (cara === 'frente') caja(a0, a1, y - w / 2, y + w / 2, p - s, p + 0.02, 'metal', col);
    else caja(p - 0.02, p + s, y - w / 2, y + w / 2, a0, a1, 'metal', col);
  }
  function muro(cara, xs, p, sem, claro) {
    const g = cara === 'frente' ? p - 0.02 : p + 0.02;
    const n = xs.length - 1;
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < 6; j++) {
        let c = (i + j + sem) % 2 ? OSC : OSC2;
        const alta = j === 1 || j === 3 || j === 5;
        if (alta && (i * 3 + j * 5 + sem * 7) % 5 < claro) c = (i + sem) % 2 ? BEIGE : GRISV;
        pano(cara, xs[i], xs[i + 1], filas[j], filas[j + 1], g, 'vidrio', c);
      }
    }
    for (let i = 0; i <= n; i++) {
      const borde = i === 0 || i === n;
      const a = i === 0 ? xs[0] + 0.04 : i === n ? xs[n] - 0.04 : xs[i];
      montante(cara, a, borde ? 0.08 : 0.05, 3.9, 11.45, p, 0.075, borde ? 0x4b4742 : BRONCE);
    }
    for (let j = 1; j < 6; j++) travesano(cara, xs[0], xs[n], filas[j], 0.05, p, 0.06, BRONCE);
  }
  // main facade: narrow / wide / wide / narrow rhythm in every bay
  const inicios = [4.15, 7.4, 10.65, 13.9, 17.15, 20.4];
  inicios.forEach((m, k) => {
    muro('frente', [m, m + 0.32, m + 1.62, m + 2.93, m + 3.25], 0.1, k, k === 5 ? 1 : 3);
  });
  muro('frente', [2.95, 3.3, 4.15], 0.1, 2, 2);
  muro('frente', [23.8, 24.1, 25.35, 26.6, 27.0], 0.1, 4, 1);
  muro('frente', [0.05, 1.45, 2.95], 1.5, 1, 2);
  // large projecting black column
  caja(23.55, 23.83, 3.6, 11.6, -0.22, 0.12, 'liso', 0x2c2f36);
  // top-hung window standing open on the third floor
  cuad([23.35, 7.45, 0.03], [22.75, 7.45, -0.42], [22.75, 8.95, -0.42], [23.35, 8.95, 0.03], 'vidrio', GRISV);
  cuad([22.8, 7.4, -0.41], [22.72, 7.4, -0.45], [22.72, 9.0, -0.45], [22.8, 9.0, -0.41], 'metal', BRONCE);
  // lettering on the glass
  aviso('frente', 20.8, 21.95, 10.85, 11.15, 0.05, 'FELIPE', { fondo: OSC, tinta: 0xd8d8d4 });
  aviso('frente', 22.1, 23.25, 10.85, 11.15, 0.05, 'ARANGO', { fondo: OSC, tinta: 0xd8d8d4 });
  aviso('frente', 24.2, 25.25, 10.85, 11.15, 0.05, 'FELIPE', { fondo: OSC, tinta: 0xd8d8d4 });
  aviso('frente', 25.45, 26.5, 10.85, 11.15, 0.05, 'ARANGO', { fondo: OSC, tinta: 0xd8d8d4 });
  aviso('frente', 14.3, 15.4, 10.4, 11.05, 0.05, 'SE VENDE', { fondo: 0xb9b09c, tinta: 0x25231f });

  // ---------- RIGHT SIDE ----------
  // blank stone wall: fine slab joints
  for (let j = 1; j < 10; j++)
    pano('der', 0.12, 5.5, 3.9 + j * 0.75, 3.915 + j * 0.75, 27.008, 'liso', 0xb5ad9b);
  caja(26.98, 27.09, 3.75, 11.45, 5.5, 5.65, 'liso', NEGRO);
  muro('der', [5.65, 6.3, 7.25, 8.2], 27.0, 3, 2);
  muro('der', [8.45, 9.6, 11.0, 12.3], 26.1, 1, 2);
  pano('fondo', 26.1, 27.0, 3.1, 11.6, 8.215, 'liso', 0x4a4a4a);

  // ---------- PENTHOUSE ----------
  const PY0 = 11.6, PY1 = 13.9;
  caja(1.2, 25.2, PY0, PY1, 2.2, 8.2, 'liso', BLANCO);
  caja(1.2, 15.0, PY0, PY1, 8.2, 11.6, 'liso', BLANCO);
  caja(15.0, 18.9, PY0, PY1, 8.2, 9.2, 'liso', BLANCO);
  caja(18.9, 25.4, PY0, PY1, 8.2, 11.8, 'liso', BLANCO);
  for (let k = 0; k < 8; k++) {
    const a = 1.45 + k * 2.97;
    ventana('frente', a, a + 2.7, 11.7, 13.75, 2.2, { vidrio: k % 3 === 1 ? 0x3d4247 : 0x24292e, marco: 0x3a3a3a, nx: 3, ny: 1 });
  }
  ventana('der', 2.4, 5.2, 11.7, 13.75, 25.2, { vidrio: 0x22272c, marco: 0x333333, nx: 3, ny: 1 });
  ventana('der', 5.3, 8.1, 11.7, 13.75, 25.2, { vidrio: 0x22272c, marco: 0x333333, nx: 3, ny: 1 });
  ventana('der', 8.5, 11.5, 11.8, 13.6, 25.4, { vidrio: 0x2b3035, marco: 0x333333, nx: 3, ny: 1 });
  // slender supports under the overhanging roof
  caja(25.7, 25.95, PY0, PY1, 1.0, 1.25, 'liso', BLANCO);
  caja(13.6, 13.85, PY0, PY1, 1.0, 1.25, 'liso', BLANCO);

  // overhanging white roof slab
  const losas = [
    [2.95, 26.75, 0.25, 8.2, 14.7],
    [0.1, 2.95, 1.5, 8.2, 14.7],
    [0.1, 15.25, 8.2, 12.35, 14.45],
    [15.25, 18.7, 8.2, 9.4, 14.45],
    [18.7, 26.0, 8.35, 12.35, 14.4]
  ];
  losas.forEach(l => {
    caja(l[0], l[1], 13.88, l[4], l[2], l[3], 'liso', BLANCO);
    soffit(l[0], l[1], l[2], l[3], 13.88, 0xb9b6ad);
    techo(l[0] + 0.2, l[1] - 0.2, l[2] + 0.2, l[3] - 0.1, l[4] + 0.015, 'concreto', 0x8f8d87);
  });
  caja(18.7, 25.95, 13.88, 14.4, 8.15, 8.4, 'liso', BLANCO);
  // roof machine room
  caja(19.6, 22.8, 14.5, 15.8, 5.4, 8.1, 'concreto', 0xc4c1b8);
  caja(19.5, 22.9, 15.75, 15.9, 5.3, 8.15, 'concreto', 0xaaa79f);
  pano('frente', 20.0, 20.9, 14.75, 15.65, 5.38, 'metal', 0x6c6e70);

  // terrace railings
  baranda('frente', 2.95, 27.0, 11.85, 0.03, { alto: 0.5, color: 0x25262a, cada: 0.3 });
  baranda('der', 0.1, 8.2, 11.85, 26.97, { alto: 0.5, color: 0x25262a, cada: 0.3 });
  baranda('der', 8.45, 12.3, 11.85, 26.07, { alto: 0.5, color: 0x25262a, cada: 0.4 });
  baranda('frente', 0.1, 2.9, 11.85, 1.55, { alto: 0.5, color: 0x25262a, cada: 0.4 });
  // terrace planters
  for (let k = 0; k < 5; k++) {
    const a = 6.2 + k * 2.6;
    caja(a, a + 1.3, 11.6, 12.0, 0.4, 0.8, 'concreto', 0x8d8574);
    caja(a + 0.08, a + 1.22, 12.0, 12.35, 0.46, 0.74, 'liso', 0x5d6b3f);
  }

  // ---------- GROUND FLOOR: LA REBAJA ----------
  caja(20.5, 26.1, 0, 3.1, 0.25, 0.95, 'liso', 0xe6e6e3);
  caja(20.45, 26.15, 2.5, 3.1, 0.08, 0.3, 'liso', 0xf0c02c);
  soffit(20.45, 26.15, 0.08, 0.3, 2.5, 0xb98f20);
  const franja = (x) => cuad([x, 2.52, 0.065], [x + 0.38, 2.52, 0.065], [x + 0.6, 3.08, 0.065], [x + 0.22, 3.08, 0.065], 'liso', 0xc2262c);
  [20.5, 21.25, 24.45, 25.2].forEach(franja);
  aviso('frente', 22.15, 24.4, 2.54, 3.07, 0.06, 'la rebaja plus', { fondo: 0xf0c02c, tinta: 0xc2262c });
  function reja(a0, a1) {
    pano('frente', a0, a1, 0.45, 2.4, 0.235, 'vidrio', 0x53595c);
    const n = Math.round((a1 - a0) / 0.13);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      pano('frente', x, x + 0.03, 0.45, 2.4, 0.2, 'metal', 0xf2f2f0);
    }
    for (let j = 0; j < 5; j++) {
      const y = 0.45 + j * 0.48;
      caja(a0, a1, y, y + 0.04, 0.19, 0.26, 'metal', 0xf2f2f0);
    }
  }
  reja(20.75, 21.85);
  reja(21.95, 23.1);
  reja(24.45, 25.75);
  pano('frente', 23.25, 24.32, 0.03, 2.42, 0.235, 'vidrio', 0x17191b);
  caja(23.17, 23.27, 0, 2.5, 0.17, 0.27, 'metal', 0xf0f0ee);
  caja(24.3, 24.4, 0, 2.5, 0.17, 0.27, 'metal', 0xf0f0ee);
  aviso('frente', 20.95, 21.7, 1.0, 1.45, 0.18, 'OFERTAS', { fondo: 0xd8483b, tinta: 0xffffff });
  aviso('frente', 22.2, 22.85, 0.65, 1.0, 0.18, 'Plus', { fondo: 0xc9302f, tinta: 0xffffff });

  // right side: blue-grey tile wall and Lopido shop
  rejilla(0.3, 4.2, 0.02, 2.5, 9, 6, (a0, a1, y0, y1, i, j) => {
    pano('der', a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, 26.115, 'liso', (i * 3 + j * 5) % 4 === 0 ? 0x6b757f : 0x7a838c);
  });
  caja(26.08, 26.2, 2.5, 3.1, 0.25, 2.2, 'liso', 0xf0c02c);
  aviso('der', 0.75, 2.15, 2.54, 3.07, 26.215, 'la rebaja', { fondo: 0xf0c02c, tinta: 0xc2262c });
  pano('der', 0.28, 0.7, 2.52, 3.08, 26.215, 'liso', 0xc2262c);
  pano('der', 4.35, 7.2, 0.1, 2.95, 26.12, 'liso', 0x3f9748);
  cuad([26.13, 0.1, 4.35], [26.13, 0.1, 5.5], [26.13, 1.3, 4.95], [26.13, 1.9, 4.35], 'liso', 0xe5792b);
  aviso('der', 5.2, 6.9, 1.25, 1.85, 26.145, 'Lopido', { fondo: 0xc8252c, tinta: 0xffffff });
  aviso('der', 4.7, 7.0, 2.4, 2.7, 26.145, 'Pide todo lo que quieras', { fondo: 0x3f9748, tinta: 0xffffff });
  rejilla(7.3, 8.2, 0.02, 2.95, 2, 6, (a0, a1, y0, y1) => {
    pano('der', a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, 26.115, 'liso', 0x737c85);
  });
  ventana('der', 8.6, 10.2, 0.1, 2.7, 26.1, { vidrio: 0x1b1e20, marco: 0x2b2b2b, nx: 2, ny: 1 });
  ventana('der', 10.4, 12.2, 0.5, 2.7, 26.1, { vidrio: 0x1b1e20, marco: 0x2b2b2b, nx: 2, ny: 1 });

  // ---------- GROUND FLOOR: DROGAS LA ECONOMIA ----------
  caja(14.55, 20.4, 2.2, 3.1, 0.2, 0.95, 'liso', 0xe9e9ec);
  soffit(14.55, 20.4, 0.2, 0.95, 2.2, 0x55585a);
  aviso('frente', 14.58, 20.37, 2.47, 3.07, 0.18, 'DROGAS LA ECONOMIA', { fondo: 0xe9e9f0, tinta: 0x4a2f96 });
  aviso('frente', 14.58, 20.37, 2.21, 2.46, 0.18, 'SUPER BARATAS  -  DROGUERIA  -  SUPER BARATAS', { fondo: 0x2c8a4c, tinta: 0xf3e34a });
  caja(14.55, 14.8, 0, 2.2, 0.35, 0.95, 'liso', 0x2d4a94);
  caja(20.0, 20.5, 0, 2.2, 0.35, 0.95, 'liso', 0xd5d6da);
  pano('frente', 20.0, 20.5, 0, 0.65, 0.335, 'liso', 0x2d4a94);
  aviso('frente', 20.05, 20.45, 1.1, 1.8, 0.33, 'PROMO', { fondo: 0xf2efe6, tinta: 0xb43232 });
  caja(15.2, 16.1, 0, 2.2, 0.75, 0.95, 'liso', 0xb8742e);
  pano('frente', 16.15, 19.95, 0.05, 2.2, 0.87, 'vidrio', 0x2a3336);
  // display counters
  caja(17.6, 19.95, 0, 0.95, 0.55, 0.92, 'metal', 0x9aa3a6);
  pano('frente', 17.65, 19.9, 0.1, 0.88, 0.535, 'vidrio', 0x63777c);
  const prod = [0xd9dcdd, 0x6f93b5, 0xc9b56a, 0xb75a4c, 0x87a886];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 12; i++) {
    const x = 16.3 + i * 0.3;
    pano('frente', x, x + 0.24, 1.08 + j * 0.36, 1.3 + j * 0.36, 0.85, 'liso', prod[(i * 2 + j * 3) % 5]);
  }

  // ---------- GROUND FLOOR: BUILDING ENTRANCE GATE ----------
  pano('frente', 11.85, 14.45, 0.02, 3.05, 0.88, 'vidrio', 0x121315);
  for (let i = 0; i <= 16; i++) {
    const x = 11.85 + i * 0.16;
    caja(x, x + 0.045, 0, 3.1, 0.74, 0.8, 'metal', 0x2b2c2f);
  }
  caja(11.85, 14.5, 2.25, 2.35, 0.73, 0.92, 'metal', 0x2b2c2f);
  caja(11.85, 14.5, 0.05, 0.13, 0.73, 0.92, 'metal', 0x2b2c2f);
  caja(11.45, 11.85, 0, 3.1, 0.4, 0.95, 'liso', 0x2b2b2e);

  // ---------- GROUND FLOOR: LEFT RESTAURANT ----------
  caja(3.0, 11.3, 2.45, 3.1, 0.25, 0.95, 'liso', 0x3b2822);
  soffit(3.0, 11.3, 0.25, 0.95, 2.45, 0x1c1a19);
  aviso('frente', 3.05, 5.7, 2.5, 3.05, 0.235, 'RESTAURANTE', { fondo: 0x3d5a47, tinta: 0xd9d2bd });
  aviso('frente', 5.8, 11.2, 2.5, 3.05, 0.235, 'del COUNTRY', { fondo: 0x54291f, tinta: 0xd8c6a6 });
  ventana('frente', 3.2, 5.3, 0.3, 2.35, 0.9, { vidrio: 0x1d2a26, marco: 0x1d1d1f, nx: 2, ny: 1 });
  ventana('frente', 5.6, 6.8, 0.05, 2.35, 0.9, { vidrio: 0x18191b, marco: 0x3a2a22, nx: 2, ny: 1 });
  ventana('frente', 7.1, 8.8, 0.3, 2.35, 0.9, { vidrio: 0x1b1c1e, marco: 0x1d1d1f });
  ventana('frente', 9.1, 11.2, 0.3, 2.35, 0.9, { vidrio: 0x26241f, marco: 0x1d1d1f });
  function disco(cx, cy, r, z, col) {
    const n = 12, pt = k => [cx + r * Math.cos(k * Math.PI * 2 / n), cy + r * Math.sin(k * Math.PI * 2 / n), z];
    for (let k = 0; k < n / 2 - 1; k++) cuad(pt(k), pt(k + 1), pt(n - 2 - k), pt(n - 1 - k), 'liso', col);
    cuad(pt(n - 1), pt(0), pt(0), pt(n - 2), 'liso', col);
  }
  disco(7.95, 1.4, 0.5, 0.83, 0x8f2a24);
  disco(10.15, 1.3, 0.75, 0.83, 0xb9a45e);
  disco(10.15, 1.3, 0.55, 0.815, 0x9c2f29);
  // recessed left end
  ventana('frente', 0.25, 2.8, 0.15, 2.8, 1.9, { vidrio: 0x24282a, marco: 0x1d1d1f, nx: 4, ny: 2 });

  // ---------- BACK ----------
  const pisos = [4.8, 7.4, 9.9];
  pisos.forEach((y, f) => {
    for (let k = 0; k < 5; k++) {
      const a = 0.8 + k * 2.9;
      ventana('fondo', a, a + 2.1, y, y + 1.35, 12.4, { vidrio: (k + f) % 3 ? 0x2a2f33 : GRISV, marco: 0x4b4742, nx: 2, ny: 1 });
    }
    for (let k = 0; k < 2; k++) {
      const a = 19.3 + k * 3.4;
      ventana('fondo', a, a + 2.6, y, y + 1.35, 12.4, { vidrio: 0x2a2f33, marco: 0x4b4742, nx: 3, ny: 1 });
    }
    ventana('fondo', 16.2, 17.7, y, y + 1.2, 9.4, { vidrio: 0x3a4044, marco: 0x4b4742, nx: 2, ny: 1 });
  });
  ventana('fondo', 2.0, 5.2, 11.9, 13.6, 11.6, { vidrio: 0x2a2f33, marco: 0x3a3a3a, nx: 3, ny: 1 });
  ventana('fondo', 8.0, 11.2, 11.9, 13.6, 11.6, { vidrio: 0x2a2f33, marco: 0x3a3a3a, nx: 3, ny: 1 });
  ventana('fondo', 20.2, 23.8, 11.9, 13.6, 11.8, { vidrio: 0x2a2f33, marco: 0x3a3a3a, nx: 3, ny: 1 });
  pano('fondo', 16.4, 17.5, 0.02, 2.2, 9.415, 'metal', 0x55585a);
  pano('fondo', 21.0, 22.2, 0.02, 2.2, 12.415, 'metal', 0x55585a);
}
