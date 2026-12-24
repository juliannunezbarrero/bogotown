export const medidas = { ancho: 15, fondo: 21.2, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NARANJA = 0xe8743b, BLANCO = 0xe6e6e2, AMARILLO = 0xe0a02c, AZUL = 0x2b3f8f;
  const GRIS = 0x9a9c9c, OSCURO = 0x2c2e31, CURVA = 0xf0b429, PLAFON = 0xc3c4c0;
  const YS = 4.7, YB = 4.95, YT = 5.9, YR = 5.6;

  // ---------- canopy outline (rounded front-left corner, cut back-right corner) ----------
  const x0 = 0.12, z0 = 0.1, r = 1.2;
  const P = [];
  for (let i = 0; i <= 4; i++) {
    const a = (Math.PI / 2) * (i / 4);
    P.push([x0 + r - r * Math.sin(a), z0 + r - r * Math.cos(a)]);
  }
  P.push([0.12, 21.05], [12.5, 20.25], [13.98, 19.2], [14.85, 17.35], [14.85, z0]);

  // fascia: white lower band and orange upper band
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length];
    cuad([a[0], YS, a[1]], [b[0], YS, b[1]], [b[0], YB, b[1]], [a[0], YB, a[1]], 'liso', BLANCO);
    cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [b[0], YT, b[1]], [a[0], YT, a[1]], 'liso', i < 4 ? BLANCO : NARANJA);
  }

  // soffit and roof deck
  const plano = (y, mat, col) => {
    for (let k = 1; k < 9; k += 2) {
      const q = [P[0], P[k], P[k + 1], P[k + 2]];
      cuad([q[0][0], y, q[0][1]], [q[1][0], y, q[1][1]], [q[2][0], y, q[2][1]], [q[3][0], y, q[3][1]], mat, col);
    }
  };
  plano(YS, 'metal', PLAFON);
  plano(YR, 'metal', 0xa9acab);
  caja(0.6, 14.6, YS + 0.03, YR - 0.03, 0.6, 17.2, 'metal', GRIS);

  // soffit slat joints
  for (let i = 0; i < 38; i++) {
    const z = 1.5 + i * 0.48;
    const xm = z < 17.2 ? 14.75 : 13.6;
    if (z > 19.3) break;
    cuad([0.2, YS - 0.012, z], [xm, YS - 0.012, z], [xm, YS - 0.012, z + 0.05], [0.2, YS - 0.012, z + 0.05], 'liso', 0x8d8f8d);
  }
  // roof ribs and central gutter
  for (let i = 0; i < 17; i++) {
    const x = 1.5 + i * 0.77;
    caja(x, x + 0.06, YR - 0.01, YR + 0.05, 1.4, 18.6, 'metal', 0x969998);
  }
  caja(1.5, 13.9, YR - 0.01, YR + 0.08, 9.85, 10.15, 'metal', 0x7f8382);

  // ---------- white slanted corner, logo and lettering ----------
  const zf = z0 - 0.02;
  cuad([1.3, YB, zf], [2.0, YB, zf], [2.45, YT, zf], [1.3, YT, zf], 'liso', BLANCO);
  const xi = x0 - 0.02;
  cuad([xi, YB, 1.28], [xi, YB, 3.0], [xi, YT, 2.0], [xi, YT, 1.28], 'liso', BLANCO);
  const zl = z0 - 0.04;
  cuad([1.28, 5.08, zl], [1.52, 5.08, zl], [1.8, 5.5, zl], [1.46, 5.5, zl], 'liso', 0xd6382c);
  cuad([1.46, 5.5, zl], [1.8, 5.5, zl], [2.2, 5.8, zl], [1.82, 5.8, zl], 'liso', 0xd6382c);
  cuad([1.68, 5.12, zl], [1.95, 5.12, zl], [2.06, 5.42, zl], [1.86, 5.42, zl], 'liso', 0xe8743b);
  aviso('frente', 2.5, 5.6, 5.02, 5.84, z0 - 0.03, 'PRIMAX', {fondo: NARANJA, tinta: 0xffffff});

  // purple banner hanging from the right edge
  caja(14.77, 14.8, 3.95, YS + 0.02, 0.5, 8.2, 'liso', 0x5b4a9c);
  aviso('der', 0.5, 8.2, 3.95, YS, 14.815, 'ACUMULA Y REDIME AQUI  Puntos Colombia', {fondo: 0x5b4a9c, tinta: 0xffffff});
  aviso('izq', 0.5, 8.2, 3.95, YS, 14.755, 'ACUMULA Y REDIME AQUI  Puntos Colombia', {fondo: 0x7d70b8, tinta: 0x2f2670});

  // ---------- forecourt slab, ties islands together ----------
  caja(1.2, 14.4, 0, 0.04, 1.5, 18.2, 'concreto', 0x77787a);

  // yellow hoop guard, spanning z
  const arco = (x, zc) => {
    const g = 0.05, h = 0.4;
    caja(x - g, x + g, 0, 0.92, zc - h, zc - h + 0.1, 'metal', CURVA);
    caja(x - g, x + g, 0, 0.92, zc + h - 0.1, zc + h, 'metal', CURVA);
    caja(x - g, x + g, 0.9, 1.02, zc - h + 0.05, zc + h - 0.05, 'metal', CURVA);
    caja(x - g, x + g, 1.0, 1.09, zc - h + 0.15, zc + h - 0.15, 'metal', CURVA);
  };

  // fuel dispenser
  const surtidor = (xc, zc) => {
    const a = xc - 0.48, b = xc + 0.48, f = zc - 0.27, t = zc + 0.27;
    caja(a, b, 0.15, 1.3, f, t, 'metal', 0xb9bcbc);
    caja(a + 0.06, b - 0.06, 1.28, 2.1, f + 0.04, t - 0.04, 'metal', 0xd4d6d4);
    caja(a - 0.03, b + 0.03, 2.08, 2.34, f - 0.03, t + 0.03, 'liso', 0xeeeeea);
    for (const s of [0, 1]) {
      const c = s ? 'fondo' : 'frente';
      const d = s ? 1 : -1;
      const p = s ? t : f, pu = s ? t - 0.04 : f + 0.04;
      pano(c, a + 0.12, b - 0.12, 0.3, 0.82, p + d * 0.012, 'liso', 0xf0a52e);
      pano(c, a + 0.12, b - 0.12, 0.84, 1.24, p + d * 0.012, 'liso', 0xe9e4d4);
      for (let k = 0; k < 3; k++)
        pano(c, a + 0.2 + k * 0.21, a + 0.33 + k * 0.21, 0.92, 1.14, p + d * 0.022, 'liso', [0x2b3f8f, 0xd6382c, 0x3b7d4a][k]);
      ventana(c, a + 0.12, b - 0.12, 1.4, 2.02, pu, {vidrio: 0x33424d, marco: 0xe2e2de, grosor: 0.05, saliente: 0.03, ny: 2});
      aviso(c, a + 0.1, b - 0.1, 2.12, 2.31, p + d * 0.045, 'PRIMAX', {fondo: 0xeeeeea, tinta: 0xd9572b});
    }
    // hoses and nozzles on both ends
    for (const s of [-1, 1]) {
      const h = s < 0 ? a : b;
      const lo = s < 0 ? h - 0.07 : h, hi = s < 0 ? h : h + 0.07;
      for (const dz of [-0.17, 0.12]) {
        caja(lo, hi, 0.3, 1.95, zc + dz, zc + dz + 0.05, 'liso', OSCURO);
        caja(lo, hi, 0.95, 1.2, zc + dz - 0.03, zc + dz + 0.08, 'liso', 0x454a4d);
      }
      caja(lo, hi, 0.26, 0.32, zc - 0.17, zc + 0.17, 'liso', OSCURO);
      caja(s < 0 ? lo : h - 0.1, s < 0 ? h + 0.1 : hi, 1.9, 1.96, zc - 0.17, zc + 0.17, 'liso', OSCURO);
    }
  };

  // arrow-shaped grade sign beside each column
  const flecha = (xa, zc, num, txt, c1, c2) => {
    const xb = xa + 1.95, y0 = 3.2, y1 = 3.85, ym = 3.525, xm = xa + 0.85;
    caja(xa - 0.05, xb - 0.35, ym - 0.05, ym + 0.05, zc - 0.03, zc + 0.03, 'metal', 0x6b6d70);
    for (const d of [-1, 1]) {
      const z = zc + d * 0.04, zt = zc + d * 0.055;
      cuad([xa, y0, z], [xm - 0.15, y0, z], [xm + 0.15, y1, z], [xa + 0.3, y1, z], 'liso', c1);
      cuad([xm - 0.15, y0, z], [xb - 0.32, y0, z], [xb, y1, z], [xm + 0.15, y1, z], 'liso', c2);
      const c = d < 0 ? 'frente' : 'fondo';
      aviso(c, xa + 0.34, xa + 0.66, y0 + 0.13, y1 - 0.13, zt, num, {fondo: c1, tinta: 0xffffff});
      aviso(c, xm + 0.17, xb - 0.34, y0 + 0.13, y1 - 0.13, zt, txt, {fondo: c2, tinta: 0xffffff});
    }
  };

  // ---------- 2 x 3 grid of columns, islands and dispensers ----------
  const colX = [3.4, 11.0], filaZ = [3.2, 10.0, 16.6];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) {
    const cx = colX[i], cz = filaZ[j];
    // island with yellow kerb
    caja(cx - 1.0, cx + 2.9, 0, 0.17, cz - 0.6, cz + 0.6, 'liso', CURVA);
    techo(cx - 0.88, cx + 2.78, cz - 0.48, cz + 0.48, 0.18, 'concreto', 0xa5a49e);
    // column
    caja(cx - 0.27, cx + 0.27, 0, YS + 0.05, cz - 0.2, cz + 0.2, 'metal', AMARILLO);
    caja(cx - 0.33, cx + 0.33, 0.15, 0.3, cz - 0.26, cz + 0.26, 'metal', 0xc78a22);
    for (const d of [-1, 1]) {
      const c = d < 0 ? 'frente' : 'fondo', p = cz + d * 0.212;
      aviso(c, cx - 0.22, cx + 0.22, 4.15, 4.5, p, '4.5 M', {fondo: AMARILLO, tinta: 0x3a3226});
      pano(c, cx - 0.17, cx + 0.17, 1.25, 1.95, p, 'liso', AZUL);
      pano(c, cx - 0.13, cx + 0.13, 1.62, 1.88, p + d * 0.01, 'liso', 0xe8e8e8);
    }
    // extinguisher box on the left face
    caja(cx - 0.41, cx - 0.26, 0.9, 1.4, cz - 0.12, cz + 0.12, 'liso', 0xc23a2c);
    surtidor(cx + 1.3, cz);
    const max = i === 0 && j > 0;
    flecha(cx + 0.27, cz, String(j * 4 + (i ? 1 : 3)), max ? 'Max Pro' : 'Extra G-Prix',
      max ? 0xa9562b : 0xe58a35, max ? 0x3a3432 : AZUL);
    arco(cx - 0.85, cz);
    arco(cx + 2.75, cz);
    // waste bin
    caja(cx + 2.15, cx + 2.5, 0.15, 1.0, cz - 0.2, cz + 0.2, 'metal', 0x8d9192);
    caja(cx + 2.13, cx + 2.52, 0.98, 1.06, cz - 0.22, cz + 0.22, 'liso', OSCURO);
  }

  // ---------- soffit luminaires ----------
  for (const lx of [2.2, 7.2, 12.4]) for (const lz of [1.8, 6.6, 13.3, 18.2]) {
    caja(lx - 0.3, lx + 0.3, YS - 0.07, YS + 0.02, lz - 0.3, lz + 0.3, 'liso', 0xf5f4ea);
  }

  // ---------- lubricant display cabinets ----------
  const vitrina = (a, zf2, txt, tinta) => {
    const b = a + 0.85, zb = zf2 + 0.5;
    caja(a, b, 0, 1.95, zf2, zb, 'metal', 0x8b9094);
    ventana('frente', a + 0.05, b - 0.05, 0.2, 1.65, zf2, {vidrio: 0x74858f, marco: 0xd0d3d3, grosor: 0.04, saliente: 0.05, ny: 5});
    ventana('fondo', a + 0.05, b - 0.05, 0.2, 1.65, zb, {vidrio: 0x74858f, marco: 0xd0d3d3, grosor: 0.04, saliente: 0.05, ny: 5});
    aviso('frente', a + 0.03, b - 0.03, 1.68, 1.93, zf2 - 0.015, txt, {fondo: 0xf0f0ee, tinta: tinta});
    // bottles, as small coloured labels just proud of the glass
    rejilla(a + 0.1, b - 0.1, 0.24, 1.62, 4, 5, (p, q, y0, y1, i, j) => {
      const col = [0xe9e9e6, 0xc8352c, 0x30343a, 0xe0a02c][(i + j * 3) % 4];
      pano('frente', p + 0.03, q - 0.03, y0 + 0.04, y0 + 0.19, zf2 - 0.03, 'liso', col);
    }, {margenX: 0, margenY: 0});
  };
  vitrina(6.95, 4.1, 'Mobil', 0x2b3f8f);
  vitrina(7.85, 4.1, 'Mobil', 0xc8352c);

  // second product rack, further back
  caja(6.9, 8.0, 0, 1.7, 9.7, 10.2, 'metal', 0x55595c);
  ventana('frente', 6.95, 7.95, 0.2, 1.4, 9.7, {vidrio: 0x5d6b72, marco: 0xe0a02c, grosor: 0.05, saliente: 0.04, ny: 4});
  aviso('frente', 6.95, 7.95, 1.43, 1.68, 9.685, 'PRIMAX', {fondo: 0xe0b02c, tinta: 0x2f6b3c});

  // attendant's counter next to island 1
  caja(9.0, 9.6, 0, 1.1, 3.6, 4.1, 'metal', 0xb4b7b6);
  caja(8.96, 9.64, 1.08, 1.14, 3.56, 4.14, 'liso', 0xd8dad8);

  // green service cabinet behind island 1
  caja(10.8, 11.3, 0, 1.75, 5.2, 5.6, 'liso', 0x1f6b4a);
  aviso('frente', 10.85, 11.25, 0.85, 1.35, 5.185, 'G', {fondo: 0x1f6b4a, tinta: 0xe8efe9});
}
