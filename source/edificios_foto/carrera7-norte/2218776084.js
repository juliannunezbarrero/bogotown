export const medidas = { ancho: 54.2, fondo: 70.2, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xb6b8ba, OSCURO = 0x4b505a, OSC2 = 0x545a65, BASE = 0x9b9c9a;
  const JUNTA = 0x7d8083, JOSC = 0x343840, MARCO = 0xb9bcbc, VID = 0x46545a, PALIDO = 0xbccac6;
  const ROJO = 0xc4202f, LETRA = 0x5c6664, PLATA = 0xe2e4e5;
  const SILL = 2.2, TRAV = 5.6, DINTEL = 6.7, BANDA = 7.9, MEDIA = 9.0, TOPE = 10.0;
  const X0 = 0.4, XS = 26.1, XC = 29.0, X1 = 53.3, F = 0.1, G = 0.3;

  // ---------- front volume ----------
  caja(0.6, 53.1, 0, 9.0, G, 14.9, 'liso', OSCURO);
  caja(35.6, 53.1, 0, 9.0, 14.9, 18, 'liso', OSCURO);
  techo(0.7, 53, 0.4, 14.8, 9.02, 'concreto', 0x8b8c8b);
  techo(35.7, 53, 14.8, 17.9, 9.02, 'concreto', 0x8b8c8b);

  // left party wall and rear parapet
  caja(X0, 0.6, 0, TOPE, F, 14.9, 'liso', BLANCO);
  caja(0.6, 35.6, 9.0, 9.4, 14.7, 14.9, 'liso', BLANCO);
  for (let i = 1; i < 6; i++) pano('izq', i * 2.5 - 0.02, i * 2.5 + 0.02, 0, TOPE, X0 - 0.01, 'liso', JUNTA);
  pano('izq', F, 14.9, MEDIA - 0.02, MEDIA + 0.02, X0 - 0.01, 'liso', JUNTA);

  // left (used cars) half
  caja(0.6, XS, 0, SILL, F, G, 'concreto', BASE);
  caja(0.6, XS, DINTEL, TOPE, F, G, 'liso', BLANCO);
  // right (Nissan) half
  caja(XS, X1, 0, SILL, F, G, 'liso', OSCURO);
  caja(XS, XC, SILL - 0.1, DINTEL, -0.05, G, 'liso', OSC2);
  caja(XS, X1, DINTEL, BANDA, -0.05, G, 'liso', OSC2);
  caja(XS, X1, BANDA, TOPE, F, G, 'liso', BLANCO);

  // cladding joints
  const paso = (XS - X0) / 10, pasoD = (X1 - XS) / 11;
  for (let i = 1; i <= 10; i++) {
    const x = X0 + i * paso;
    pano('frente', x - 0.025, x + 0.025, i === 10 ? BANDA : DINTEL, TOPE, F - 0.012, 'liso', JUNTA);
    if (i % 2 === 0 && i < 10) pano('frente', x - 0.015, x + 0.015, 0, SILL, F - 0.012, 'liso', 0x858684);
  }
  for (let i = 1; i < 11; i++) {
    const x = XS + i * pasoD;
    pano('frente', x - 0.025, x + 0.025, BANDA, TOPE, F - 0.012, 'liso', JUNTA);
    pano('frente', x - 0.02, x + 0.02, DINTEL, BANDA, -0.062, 'liso', JOSC);
    pano('frente', x - 0.015, x + 0.015, 0, SILL - 0.1, F - 0.012, 'liso', JOSC);
  }
  pano('frente', X0, X1, MEDIA - 0.02, MEDIA + 0.02, F - 0.012, 'liso', JUNTA);
  pano('frente', XS - 1.5, XS, BANDA - 0.02, BANDA + 0.02, F - 0.012, 'liso', JUNTA);
  for (const y of [3.65, 5.2, 6.7]) pano('frente', XS, XC, y - 0.02, y + 0.02, -0.062, 'liso', JOSC);
  // coping
  caja(X0, X1, TOPE, TOPE + 0.06, F - 0.03, G + 0.03, 'metal', 0xa4a7aa);
  caja(X1 - 0.23, X1 + 0.03, TOPE, TOPE + 0.06, G, 9.2, 'metal', 0xa4a7aa);
  caja(X0, 0.63, TOPE, TOPE + 0.06, G, 14.9, 'metal', 0xa4a7aa);

  // ---------- main glazing ----------
  const vano = (a, b) => {
    ventana('frente', a, b, SILL + 0.08, TRAV, G, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.08});
    ventana('frente', a, b, TRAV, DINTEL, G, {vidrio: 0x56666b, marco: MARCO, grosor: 0.06, saliente: 0.08});
    const n = 4, w = (b - a) / n;
    for (let k = 1; k < n; k++)
      pano('frente', a + k * w - 0.012, a + k * w + 0.012, SILL + 0.15, DINTEL - 0.06, G - 0.02, 'liso', 0x6f7e82);
  };
  const izq = [0.6, 4.7, 8.9, 13.0, 17.2, 21.9, XS];
  const der = [XC, 32.8, 36.7, 40.8, 45.0, 49.2, 53.1];
  for (const v of [izq, der]) for (let i = 0; i < 6; i++) vano(v[i], v[i + 1]);
  const franja = (a, b) => {
    pano('frente', a, b, SILL + 0.15, TRAV - 0.07, G - 0.035, 'liso', PALIDO);
    pano('frente', a, b, TRAV + 0.06, DINTEL - 0.06, G - 0.035, 'liso', PALIDO);
  };
  for (const x of [8.9, 17.2, 36.7, 45.0]) {
    franja(x - 0.55, x - 0.07);
    franja(x + 0.07, x + 0.65);
  }
  franja(52.2, 53.03);
  caja(0.6, XS, SILL, SILL + 0.08, 0.03, G, 'metal', MARCO);
  caja(XC, X1, SILL, SILL + 0.08, 0.03, G, 'metal', MARCO);
  aviso('frente', 17.95, 21.5, 5.75, 6.55, G - 0.05, 'USADOS', {fondo: 0x4c5a5f, tinta: 0xb8232e});

  // ---------- louvred sunshade ----------
  const L1 = 24.6;
  pano('frente', X0, L1, 6.65, 8.3, F - 0.03, 'liso', 0x3d3b3b);
  for (let i = 0; i < 8; i++) {
    const y = 6.62 + i * 0.225;
    caja(X0, L1, y, y + 0.07, -0.42, -0.08, 'metal', i % 2 ? 0x777575 : 0x686565);
  }
  for (let i = 0; i <= 12; i++) {
    const x = X0 + i * (L1 - X0 - 0.07) / 12;
    caja(x, x + 0.07, 6.55, 8.32, -0.48, F, 'metal', 0xa7a8a8);
  }

  // ---------- 3D lettering ----------
  // r = rectangles, d = diagonals [xBottom, xTop, y0, y1, width], in unit cells; w = width / height
  const S = {w: 1.5, r: [[0, 1.5, 0, .2], [0, 1.5, .4, .6], [0, 1.5, .8, 1], [0, .22, .6, .8], [1.28, 1.5, .2, .4]], d: []};
  const N = {w: 1.35, r: [[0, .2, 0, 1], [1.15, 1.35, 0, 1]], d: [[1.05, .1, 0, 1, .25]]};
  const letras = {
    N, S,
    I: {w: .2, r: [[0, .2, 0, 1]], d: []},
    A: {w: 1.45, r: [[.35, 1.1, .2, .37]], d: [[0, .6, 0, 1, .24], [1.21, .61, 0, 1, .24]]},
    D: {w: .8, r: [[0, .15, 0, 1], [.15, .68, 0, .14], [.15, .68, .86, 1], [.65, .8, .1, .9]], d: []},
    i: {w: .15, r: [[0, .15, 0, .7], [0, .15, .83, .97]], d: []},
    n: {w: .6, r: [[0, .15, 0, .7], [.15, .55, .56, .7], [.45, .6, 0, .62]], d: []},
    s: {w: .55, r: [[0, .55, 0, .13], [0, .55, .29, .42], [0, .55, .57, .7], [0, .14, .42, .57], [.41, .55, .13, .29]], d: []},
    a: {w: .58, r: [[.43, .58, 0, .7], [.04, .43, .57, .7], [0, .43, 0, .13], [0, .43, .29, .42], [0, .14, .13, .29]], d: []}
  };
  const rotulo = (texto, x0, x1, y, h, z0, z1, color) => {
    let total = 0;
    for (const c of texto) total += letras[c].w;
    const n = texto.length, esp = n === 6 ? 0.36 : 0.17;
    total += esp * (n - 1);
    const sx = (x1 - x0) / total;
    let x = x0;
    for (const c of texto) {
      const l = letras[c];
      for (const r of l.r) caja(x + r[0] * sx, x + r[1] * sx, y + r[2] * h, y + r[3] * h, z0, z1, 'metal', color);
      for (const d of l.d) {
        const a = x + d[0] * sx, b = x + d[1] * sx, w = d[4] * sx, ya = y + d[2] * h, yb = y + d[3] * h;
        cuad([a, ya, z0], [a + w, ya, z0], [b + w, yb, z0], [b, yb, z0], 'metal', color);
        cuad([a, ya, z0], [a, ya, z1], [b, yb, z1], [b, yb, z0], 'metal', color);
        cuad([a + w, ya, z0], [a + w, ya, z1], [b + w, yb, z1], [b + w, yb, z0], 'metal', color);
      }
      x += (l.w + esp) * sx;
    }
  };
  rotulo('NISSAN', 28.1, 38.3, 8.55, 1.15, -0.12, F, LETRA);
  rotulo('Dinissan', 47.7, 52.3, 8.45, 1.15, -0.1, F, 0x737b7c);

  // ---------- red sign block ----------
  const RZ = -0.55;
  caja(40.7, 45.05, 5.75, 10.18, RZ, F, 'liso', ROJO);
  for (const y of [6.85, 7.95, 9.05]) pano('frente', 40.7, 45.05, y - 0.012, y + 0.012, RZ - 0.01, 'liso', 0x9d1926);
  const cx = 42.87, cy = 8.0, re = 1.36, ri = 1.2, zl = RZ - 0.12;
  for (const s of [1, -1]) {
    const n = 16, a0 = 0.33, a1 = Math.PI - 0.33;
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      const p = (r, t, z) => [cx + r * Math.cos(t), cy + s * r * Math.sin(t), z];
      cuad(p(ri, a, zl), p(re, a, zl), p(re, b, zl), p(ri, b, zl), 'liso', PLATA);
      cuad(p(re, a, zl), p(re, a, RZ), p(re, b, RZ), p(re, b, zl), 'liso', 0xb9bcbe);
      cuad(p(ri, a, zl), p(ri, a, RZ), p(ri, b, RZ), p(ri, b, zl), 'liso', 0xb9bcbe);
    }
    const yb = cy + s * 0.44;
    caja(cx - 1.48, cx - 1.12, yb - 0.05, yb + 0.05, zl, RZ, 'liso', PLATA);
    caja(cx + 1.12, cx + 1.48, yb - 0.05, yb + 0.05, zl, RZ, 'liso', PLATA);
  }
  rotulo('NISSAN', cx - 1.5, cx + 1.5, cy - 0.19, 0.38, zl, RZ, PLATA);

  // ---------- right side of front volume ----------
  const ZG = 6.5, ZB = 9.2, D = 53.1;
  caja(D, X1, 0, SILL, G, 18, 'liso', OSCURO);
  caja(D, X1, SILL, DINTEL, ZG, 18, 'liso', OSCURO);
  caja(D, X1, DINTEL, BANDA, G, ZB, 'liso', OSC2);
  caja(D, X1, DINTEL, MEDIA, ZB, 18, 'liso', OSCURO);
  caja(D, X1, BANDA, TOPE, G, ZB, 'liso', BLANCO);
  caja(D - 3, D, 9.0, TOPE, ZB - 0.2, ZB, 'liso', BLANCO);
  caja(D, X1, SILL, SILL + 0.08, G, ZG, 'metal', MARCO);
  for (const t of [[G, 3.2], [3.2, ZG]]) {
    ventana('der', t[0], t[1], SILL + 0.08, TRAV, D, {vidrio: VID, marco: MARCO, saliente: 0.08});
    ventana('der', t[0], t[1], TRAV, DINTEL, D, {vidrio: 0x56666b, marco: MARCO, grosor: 0.06, saliente: 0.08});
  }
  pano('der', G + 0.07, 1.1, SILL + 0.15, TRAV - 0.07, D + 0.035, 'liso', PALIDO);
  pano('der', G + 0.07, 1.1, TRAV + 0.06, DINTEL - 0.06, D + 0.035, 'liso', PALIDO);
  for (const z of [2.4, 4.7, 7.0]) {
    pano('der', z - 0.025, z + 0.025, BANDA, TOPE, X1 + 0.012, 'liso', JUNTA);
    pano('der', z - 0.02, z + 0.02, DINTEL, BANDA, X1 + 0.012, 'liso', JOSC);
  }
  pano('der', F, ZB, MEDIA - 0.02, MEDIA + 0.02, X1 + 0.012, 'liso', JUNTA);
  for (const z of [11.4, 13.6, 15.8]) pano('der', z - 0.015, z + 0.015, 0, MEDIA, X1 + 0.012, 'liso', JOSC);

  // courtyard face of the front volume
  rejilla(2, 34, 3.0, 5.4, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.9, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // ---------- connector with car park entrance ----------
  caja(35.6, 50.6, 0, 7.5, 18, 28.2, 'liso', OSC2);
  techo(35.7, 50.5, 18, 28.2, 7.52, 'concreto', 0x858685);
  pano('der', 20.6, 26.4, 0, 4.7, 50.62, 'metal', 0x9ea2a4);
  for (let i = 1; i < 12; i++) pano('der', 20.6, 26.4, i * 0.39, i * 0.39 + 0.03, 50.635, 'metal', 0x7b8083);
  caja(50.6, 50.72, 4.7, 4.95, 20.4, 26.6, 'metal', 0xb8babb);
  aviso('der', 21.2, 25.8, 5.5, 6.4, 50.66, 'PARQUEADERO', {fondo: 0xc9cbcb, tinta: 0x33373d});
  rejilla(19, 27.5, 3.2, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 35.6, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // ---------- rear warehouse with gabled roof ----------
  const WX0 = 2.1, WX1 = 54.1, Z0 = 28.2, Z1 = 61.2, ZM = 44.7, AL = 10.3, CU = 14.5;
  caja(WX0, WX1, 0, AL, Z0, Z1, 'liso', 0x566071);
  for (const x of [WX0, WX1])
    cuad([x, AL, ZM], [x, AL, Z1], [x, CU, ZM], [x, AL, Z0], 'liso', 0x566071);
  cuad([WX0, AL, Z0], [WX1, AL, Z0], [WX1, CU, ZM], [WX0, CU, ZM], 'metal', 0xd3d6d6);
  cuad([WX0, CU, ZM], [WX1, CU, ZM], [WX1, AL, Z1], [WX0, AL, Z1], 'metal', 0xc8cccc);
  caja(WX0, WX1, CU - 0.08, CU + 0.1, ZM - 0.25, ZM + 0.25, 'metal', 0xbfc3c3);
  // roof sheet seams on the visible slope
  for (let i = 1; i < 26; i++) {
    const x = WX0 + i * 2;
    cuad([x, AL + 0.03, Z0], [x + 0.07, AL + 0.03, Z0], [x + 0.07, CU + 0.03, ZM], [x, CU + 0.03, ZM], 'metal', 0xb3b8b9);
  }
  // green verge line on the street-visible gable
  cuad([54.13, AL - 0.3, Z0], [54.13, AL, Z0], [54.13, CU, ZM], [54.13, CU - 0.3, ZM], 'liso', 0x829c72);
  cuad([54.13, AL - 0.3, Z1], [54.13, AL, Z1], [54.13, CU, ZM], [54.13, CU - 0.3, ZM], 'liso', 0x829c72);
  // clerestory above the lower roofs
  pano('frente', WX0, 50.6, 7.5, AL, Z0 - 0.02, 'liso', 0xb9bbb7);
  rejilla(3, 50, 8.4, 9.8, 14, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z0 - 0.03, {vidrio: 0x4e5859, marco: 0xc6c8c4, nx: 4, ny: 2});
  }, {margenX: 0.25, margenY: 0});
  // right-hand gable wall
  for (const z of [33.6, 37.6]) ventana('der', z, z + 1.5, 6.0, 8.0, WX1, {vidrio: 0x2f383d, marco: 0x8b9298, saliente: 0.05});
  pano('der', 36.5, 48, 0, 4.6, WX1 + 0.02, 'ladrillo', 0xa99576);
  pano('der', Z0 + 0.2, 35.8, 5.3, 5.6, WX1 + 0.03, 'liso', 0xc9cbca);
  pano('der', 28.7, 31.9, 2.6, 5.2, WX1 + 0.03, 'liso', 0xa98b78);
  pano('der', 32.1, 35.5, 2.6, 5.2, WX1 + 0.03, 'liso', 0xb56a91);
  pano('der', 50.5, 55.5, 0, 4.5, WX1 + 0.03, 'metal', 0x8f9496);
  // left wall
  rejilla(29.5, 60, 7.4, 8.9, 8, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, WX0, {vidrio: 0x4e5859, marco: 0xa9adae, nx: 3});
  }, {margenX: 0.6, margenY: 0});

  // ---------- lower rear annex, following the oblique boundary ----------
  const H = 8.0, GR = 0x767c84;
  caja(WX0, 42.6, 0, H, Z1, 70.1, 'concreto', GR);
  cuad([54.1, 0, Z1], [52.6, 0, 63.6], [52.6, H, 63.6], [54.1, H, Z1], 'concreto', GR);
  cuad([52.6, 0, 63.6], [42.6, 0, 70.1], [42.6, H, 70.1], [52.6, H, 63.6], 'concreto', GR);
  cuad([42.6, H, Z1], [54.1, H, Z1], [52.6, H, 63.6], [42.6, H, 70.1], 'concreto', 0x8b8c8b);
  rejilla(3, 42, 5.0, 6.6, 9, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 70.1, {vidrio: 0x4e5859, marco: 0xa9adae, nx: 3});
  }, {margenX: 0.8, margenY: 0});
}
