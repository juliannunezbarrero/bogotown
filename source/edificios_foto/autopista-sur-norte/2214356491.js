export const medidas = { ancho: 17.3, fondo: 18.4, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x92969c, CLARO = 0xb9bdc2, JUNTA = 0x6d7177, MURO = 0x85878a, PERFIL = 0xc3c7ca;
  const H = 14.6, SOF = 12.1, ZG = 1.3, ZW = 1.1, ZP = 2.6, HB = 13.2;
  // slightly oblique side and rear boundaries
  const L = z => 0.03 + 1.7 * z / 18.4;
  const R = z => 17.27 - 1.1 * z / 17.2;
  const B = x => 18.34 - 1.2 * (x - 1.7) / 14.5;

  // vertical prism on a four-point plan [x, z]
  function prisma(p, y0, y1, mat, col, colDer) {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]],
        mat, i === 1 && colDer ? colDer : col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  const franja = (z0, z1) => [[L(z0), z0], [R(z0), z0], [R(z1), z1], [L(z1), z1]];

  // ---------- MASSING ----------
  prisma(franja(ZG, ZP), 0, H, 'liso', GRIS, CLARO);
  const xi = L(18.2), xd = R(17.1);
  const atras = [[L(ZP), ZP], [R(ZP), ZP], [xd, B(xd)], [xi, B(xi)]];
  prisma(atras, 0, 12.8, 'concreto', MURO);
  // rear parapet
  for (let i = 1; i < 4; i++) {
    const a = atras[i], b = atras[(i + 1) % 4];
    cuad([a[0], 12.8, a[1]], [b[0], 12.8, b[1]], [b[0], HB, b[1]], [a[0], HB, a[1]], 'concreto', MURO);
  }
  // roof access hatch
  caja(7.6, 9.4, 12.8, 13.15, 11, 12.6, 'metal', 0x9da0a2);

  // projecting upper fascia, left pier, lower band
  prisma(franja(0, ZG), SOF, H, 'liso', GRIS, CLARO);
  prisma([[L(0), 0], [1.3, 0], [1.3, ZG], [L(ZG), ZG]], 3.55, SOF, 'liso', GRIS);
  prisma(franja(0, ZG), 2.9, 3.55, 'liso', GRIS, CLARO);
  // recessed ground floor
  const ZB = 0.5;
  prisma(franja(ZB, ZG), 0, 2.9, 'liso', 0x6c7177);

  // ---------- SLANTED RIGHT WALL ----------
  const borde = y => 14.9 - 1.5 * (y - 3.55) / (SOF - 3.55);
  cuad([borde(3.55), 3.55, ZW], [R(ZW), 3.55, ZW], [R(ZW), SOF, ZW], [borde(SOF), SOF, ZW], 'liso', 0x8b8f95);
  cuad([R(ZW), 3.55, ZW], [R(ZG), 3.55, ZG], [R(ZG), SOF, ZG], [R(ZW), SOF, ZW], 'liso', CLARO);
  cuad([borde(3.55), 3.55, ZW], [borde(3.55), 3.55, ZG], [borde(SOF), SOF, ZG], [borde(SOF), SOF, ZW], 'metal', PERFIL);
  cuad([borde(3.55) - 0.07, 3.55, ZW - 0.02], [borde(3.55) + 0.03, 3.55, ZW - 0.02],
    [borde(SOF) + 0.03, SOF, ZW - 0.02], [borde(SOF) - 0.07, SOF, ZW - 0.02], 'metal', PERFIL);

  // ---------- PANEL JOINTS ----------
  const j = 0.012;
  for (let i = 1; i < 10; i++) {
    const x = i * 1.73;
    pano('frente', x - j, x + j, SOF, H, -0.012, 'liso', JUNTA);
  }
  pano('frente', L(0), R(0), 13.34, 13.36, -0.012, 'liso', JUNTA);
  for (let i = 1; i < 6; i++) {
    const y = 3.55 + i * 1.425;
    pano('frente', L(0), 1.3, y - j, y + j, -0.012, 'liso', JUNTA);
    pano('frente', borde(y) + 0.03, R(ZW), y - j, y + j, ZW - 0.012, 'liso', JUNTA);
  }
  pano('frente', 15.7 - j, 15.7 + j, 3.55, SOF, ZW - 0.012, 'liso', JUNTA);
  for (let i = 0; i < 8; i++) {
    const y = 3.55 + i * 1.425;
    const zr = y > SOF ? 0 : ZW;
    cuad([R(zr) + 0.012, y - j, zr], [R(ZP) + 0.012, y - j, ZP], [R(ZP) + 0.012, y + j, ZP], [R(zr) + 0.012, y + j, zr], 'liso', 0x92969a);
    cuad([L(0) - 0.012, y - j, 0], [L(ZP) - 0.012, y - j, ZP], [L(ZP) - 0.012, y + j, ZP], [L(0) - 0.012, y + j, 0], 'liso', JUNTA);
  }
  cuad([R(ZG) + 0.012, 3.55, ZG - j], [R(ZG) + 0.012, 3.55, ZG + j], [R(ZG) + 0.012, H, ZG + j], [R(ZG) + 0.012, H, ZG - j], 'liso', 0x92969a);
  cuad([L(ZG) - 0.012, 3.55, ZG - j], [L(ZG) - 0.012, 3.55, ZG + j], [L(ZG) - 0.012, H, ZG + j], [L(ZG) - 0.012, H, ZG - j], 'liso', JUNTA);

  // ---------- CURTAIN WALL, THREE STOREYS ----------
  const OSC = 0x46525a, MED = 0x69757a, CLA = 0xb4bab6;
  const pisos = [[3.55, 6.52], [6.66, 9.57], [9.71, 12.1]];
  const tonos = [
    [1, 0, 2, 2, 0, 0, 2, 2, 0, 2, 0],
    [0, 2, 0, 2, 2, 0, 2, 0, 2, 1, 0],
    [1, 2, 0, 2, 0, 0, 2, 0, 2, 0, 1]
  ];
  const col = [OSC, MED, CLA];
  for (let f = 0; f < 3; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    const yt = y0 + (y1 - y0) * 0.31;
    for (let i = 0; i < 11; i++) {
      const a = i === 0 ? 1.3 : 1.9 + (i - 1) * 1.31;
      const b = i === 0 ? 1.9 : a + 1.31;
      if (a > borde(y0)) continue;
      const t = tonos[f][i];
      ventana('frente', a, b, y0, yt, ZG - 0.02, {vidrio: t === 2 ? MED : OSC, marco: PERFIL, grosor: 0.045, saliente: 0.05});
      ventana('frente', a, b, yt, y1, ZG - 0.02, {vidrio: col[t], marco: PERFIL, grosor: 0.045, saliente: 0.05});
      if (i % 2 === 1 && a < borde(y1)) caja(a - 0.045, a + 0.045, y0, y1, ZG - 0.16, ZG, 'metal', PERFIL);
    }
  }
  // projecting horizontal sunshades
  const aleros = [[6.52, 14.85], [9.57, 14.35]];
  for (let k = 0; k < 2; k++) {
    const y = aleros[k][0], x1 = aleros[k][1];
    caja(1.3, x1, y, y + 0.14, 0.75, ZG, 'metal', 0xaeb2b5);
    caja(1.3, x1, y + 0.02, y + 0.12, 0.56, 0.68, 'metal', PERFIL);
    caja(1.3, x1, y + 0.02, y + 0.12, 0.37, 0.49, 'metal', PERFIL);
    for (let i = 0; i < 6; i++) {
      const x = 1.9 + i * 2.45;
      caja(x - 0.03, x + 0.03, y, y + 0.05, 0.37, 0.8, 'metal', 0x9b9fa3);
    }
  }

  // ---------- GROUND FLOOR ----------
  const vitrinas = [[1.0, 3.9, 3], [4.15, 5.8, 2], [5.85, 7.25, 2], [7.3, 8.4, 1], [8.65, 10.1, 2]];
  const alturas = [0.35, 0.62, 0.8, 1.12, 1.38, 1.55, 1.86, 2.1, 2.38];
  for (let v = 0; v < vitrinas.length; v++) {
    const a = vitrinas[v][0], b = vitrinas[v][1], n = vitrinas[v][2];
    ventana('frente', a, b, 0.08, 2.75, ZB, {vidrio: 0x586168, marco: 0xa5a9ac, grosor: 0.06, saliente: 0.06, nx: n, ny: 1});
    // broken frosted stripes
    for (let i = 0; i < alturas.length; i++) {
      const w = b - a - 0.16, s = ((i * 3 + v * 2) % 5) / 5;
      const m = a + 0.08 + w * (0.2 + 0.6 * s);
      pano('frente', a + 0.08, m - 0.06, alturas[i], alturas[i] + 0.035, ZB - 0.035, 'liso', 0xa4aaac);
      pano('frente', m + 0.06, b - 0.08, alturas[i] + 0.09, alturas[i] + 0.125, ZB - 0.035, 'liso', 0xa4aaac);
    }
  }
  // columns between shopfronts
  caja(3.92, 4.13, 0, 2.9, 0.38, ZB, 'liso', 0x9a9ea2);
  caja(8.42, 8.63, 0, 2.9, 0.38, ZB, 'liso', 0x9a9ea2);
  // entrance door handles and notice
  caja(6.45, 6.49, 0.8, 1.5, 0.4, ZB, 'metal', 0xd0d3d5);
  caja(6.61, 6.65, 0.8, 1.5, 0.4, ZB, 'metal', 0xd0d3d5);
  pano('frente', 5.0, 5.3, 1.45, 1.9, ZB - 0.07, 'liso', 0xe6e6e1);
  // utility meter cabinet
  caja(0.2, 0.75, 1.2, 1.95, 0.42, ZB, 'metal', 0xb9b8b0);
  pano('frente', 0.28, 0.45, 1.58, 1.85, 0.41, 'liso', 0x6a6c6c);
  pano('frente', 0.5, 0.67, 1.58, 1.85, 0.41, 'liso', 0x6a6c6c);

  // photographic poster, simplified into colour shapes
  caja(10.18, 11.92, 0.08, 2.78, 0.44, ZB, 'metal', 0xb5b9ba);
  pano('frente', 10.23, 11.87, 0.13, 2.73, 0.43, 'liso', 0x86a18f);
  pano('frente', 10.23, 11.87, 0.13, 0.8, 0.424, 'liso', 0x6f8a68);
  const q = (pts, c, z) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  q([10.6, 0.13, 11.75, 0.13, 11.45, 1.55, 10.85, 1.6], 0xd5cfaa, 0.416);
  q([10.25, 2.15, 10.4, 2.3, 11.0, 1.5, 10.85, 1.25], 0xd8b08c, 0.41);
  q([11.0, 1.5, 11.42, 1.5, 11.46, 2.08, 11.02, 2.12], 0xd9ab86, 0.404);
  q([10.92, 1.85, 11.5, 1.85, 11.42, 2.3, 11.02, 2.32], 0xc3a267, 0.398);
  q([11.04, 1.6, 11.37, 1.6, 11.38, 2.05, 11.06, 2.05], 0xe0b591, 0.392);

  // horizontal slatted garage shutter
  pano('frente', 12.05, 16.05, 0.05, 2.78, ZB - 0.01, 'metal', 0x42474d);
  for (let i = 0; i < 13; i++) {
    const y = 0.09 + i * 0.205;
    caja(12.1, 16.0, y, y + 0.145, 0.43, ZB, 'metal', 0x9ca1a8);
  }
  caja(12.0, 12.1, 0, 2.85, 0.4, ZB, 'metal', 0x747a80);
  caja(16.0, 16.1, 0, 2.85, 0.4, ZB, 'metal', 0x747a80);
  pano('frente', 14.35, 14.65, 1.98, 2.12, 0.42, 'liso', 0xe2e4e4);

  // ---------- CASA DE JUSTICIA SIGN ----------
  caja(3.7, 11.6, 2.93, 3.53, -0.06, 0, 'liso', 0xe9e9e6);
  pano('frente', 3.7, 4.2, 2.93, 3.53, -0.07, 'liso', 0xe9a43a);
  pano('frente', 11.1, 11.6, 2.93, 3.53, -0.07, 'liso', 0xe9a43a);
  pano('frente', 11.27, 11.43, 3.03, 3.32, -0.08, 'liso', 0xf6e6c4);
  pano('frente', 11.31, 11.39, 3.35, 3.44, -0.08, 'liso', 0xf6e6c4);
  aviso('frente', 4.8, 8.1, 2.98, 3.48, -0.07, 'CASA DE JUSTICIA', {fondo: 0xe9e9e6, tinta: 0xc9302c});
  pano('frente', 8.45, 8.75, 3.22, 3.42, -0.07, 'liso', 0xe5b52c);
  pano('frente', 8.45, 8.75, 3.06, 3.22, -0.07, 'liso', 0xb83a2e);
  pano('frente', 9.15, 9.4, 3.12, 3.42, -0.07, 'liso', 0x55585c);
  pano('frente', 9.2, 9.35, 3.2, 3.34, -0.08, 'liso', 0xd9b440);
  aviso('frente', 9.75, 10.85, 3.06, 3.4, -0.07, 'BOGOTÁ', {fondo: 0xe9e9e6, tinta: 0xc9302c});

  // small security camera on left pier
  caja(0.55, 0.67, 4.35, 4.47, -0.14, 0, 'liso', 0xe4e5e5);

  // ---------- REAR FACADE ----------
  function vanoFondo(a, b, y0, y1) {
    const p = (x, y, d) => [x, y, B(x) + d];
    cuad(p(a - 0.07, y0 - 0.07, 0.015), p(b + 0.07, y0 - 0.07, 0.015), p(b + 0.07, y1 + 0.07, 0.015), p(a - 0.07, y1 + 0.07, 0.015), 'metal', 0xa9adb0);
    const m = (a + b) / 2;
    cuad(p(a, y0, 0.03), p(m - 0.03, y0, 0.03), p(m - 0.03, y1, 0.03), p(a, y1, 0.03), 'vidrio', OSC);
    cuad(p(m + 0.03, y0, 0.03), p(b, y0, 0.03), p(b, y1, 0.03), p(m + 0.03, y1, 0.03), 'vidrio', OSC);
  }
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < 4; i++) {
      const x = 3.0 + i * 3.2;
      vanoFondo(x, x + 1.9, 4.5 + f * 3.05, 6.0 + f * 3.05);
    }
  }
}
