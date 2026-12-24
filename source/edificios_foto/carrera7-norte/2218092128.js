export const medidas = { ancho: 7.3, fondo: 26.7, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Primax station: a long canopy on three pairs of columns, with three pump islands.
  // The photos show a continuous canopy. The bite in its right side follows the
  // cadastral outline, with the canopy projecting less than 1.2 m into it.
  const NAR = 0xe8703a, BLA = 0xeceae4, CIELO = 0xd9d6cc, AMA = 0xe29a24, BORDE = 0xe0a52c;
  const NEG = 0x2b2c2e, GRIS = 0x9b9ea0, MORADO = 0x5a4fa0, VERDE = 0x1f7a4a, ROJO = 0xc9482c;
  const X0 = 0.05, X1 = 7.25, Z0 = 0.12, Z1 = 26.55;
  const YB = 4.6, YL = 4.82, YR = 5.42, YT = 5.6;

  // ---------- Canopy: soffit, roof deck and perimeter fascia ----------
  const der = [
    [X1, Z0], [X1, 10.4], [4.6, 10.4], [3.9, 10.8], [3.65, 11.4],
    [3.8, 12.2], [4.2, 12.8], [4.8, 13.1], [X1, 13.6], [X1, Z1]
  ];
  for (let i = 0; i < der.length - 1; i++) {
    const a = der[i], b = der[i + 1];
    if (b[1] - a[1] > 0.01) {
      cuad([X0, YB, a[1]], [a[0], YB, a[1]], [b[0], YB, b[1]], [X0, YB, b[1]], 'liso', CIELO);
      cuad([X0, YR, a[1]], [a[0], YR, a[1]], [b[0], YR, b[1]], [X0, YR, b[1]], 'metal', 0xb9bab6);
    }
  }
  const faja = (a, b) => {
    cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [b[0], YL, b[1]], [a[0], YL, a[1]], 'liso', BLA);
    cuad([a[0], YL, a[1]], [b[0], YL, b[1]], [b[0], YT, b[1]], [a[0], YT, a[1]], 'liso', NAR);
  };
  for (let i = 0; i < der.length - 1; i++) faja(der[i], der[i + 1]);
  faja([X0, Z0], [X0, Z1]);
  faja([X0, Z1], [X1, Z1]);
  cuad([X0, YB, Z0], [X1, YB, Z0], [X1, YT, Z0], [X0, YT, Z0], 'liso', BLA);

  // Soffit panel joints and light fittings
  for (let i = 1; i < 7; i++) {
    const x = i * 1.03;
    if (x < 3.6) {
      caja(x - 0.015, x + 0.015, YB - 0.025, YB + 0.01, 0.2, 26.45, 'liso', 0xbdbab0);
    } else {
      caja(x - 0.015, x + 0.015, YB - 0.025, YB + 0.01, 0.2, 10.35, 'liso', 0xbdbab0);
      caja(x - 0.015, x + 0.015, YB - 0.025, YB + 0.01, 13.65, 26.45, 'liso', 0xbdbab0);
    }
  }
  [2, 6.8, 15, 18.2, 20.8, 25].forEach(z => {
    [1.6, 5.7].forEach(x => caja(x - 0.25, x + 0.25, YB - 0.06, YB + 0.01, z - 0.25, z + 0.25, 'liso', 0xf8f7ee));
  });

  // ---------- Front fascia: orange sweep, logo and lettering ----------
  const N = 8;
  const zf = Z0 - 0.02;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const ya = 4.68 + (YT - 4.68) * t0, yb = 4.68 + (YT - 4.68) * t1;
    const xa = 1.5 + 1.6 * t0 * t0, xb = 1.5 + 1.6 * t1 * t1;
    cuad([xa, ya, zf], [X1, ya, zf], [X1, yb, zf], [xb, yb, zf], 'liso', NAR);
    // White rounded end of the left side, next to the front
    const ys = YL + (YT - YL) * t0, yt = YL + (YT - YL) * t1;
    const za = 2.7 - 1.1 * t0 * t0, zb = 2.7 - 1.1 * t1 * t1;
    cuad([X0 - 0.02, ys, Z0], [X0 - 0.02, ys, za], [X0 - 0.02, yt, zb], [X0 - 0.02, yt, Z0], 'liso', BLA);
    // White rounded end of the right side, at the back
    const zc = 25.3 + 0.8 * t0 * t0, zd = 25.3 + 0.8 * t1 * t1;
    cuad([X1 + 0.02, ys, zc], [X1 + 0.02, ys, Z1], [X1 + 0.02, yt, Z1], [X1 + 0.02, yt, zd], 'liso', BLA);
  }
  // Flame-shaped emblem
  const zl = Z0 - 0.035;
  cuad([0.62, 5.05, zl], [0.95, 5.08, zl], [1.5, 5.48, zl], [0.95, 5.4, zl], 'liso', NAR);
  cuad([0.62, 5.05, zl], [0.8, 4.92, zl], [1.12, 5.02, zl], [0.95, 5.12, zl], 'liso', 0xf09a3c);
  cuad([1.0, 4.98, zl], [1.2, 4.76, zl], [1.3, 4.92, zl], [1.14, 5.16, zl], 'liso', ROJO);
  aviso('frente', 3.2, 6.35, 4.86, 5.46, Z0 - 0.05, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});

  // Purple banner hung below the front fascia
  caja(0.75, 6.6, 3.8, 4.64, Z0 - 0.02, Z0 + 0.02, 'liso', MORADO);
  aviso('frente', 0.85, 4.75, 4.22, 4.55, Z0 - 0.04, 'TANQUEA, AHORRA Y PUNTO', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 0.85, 4.75, 3.88, 4.2, Z0 - 0.04, 'Acumula y redime AQUÍ', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 4.9, 6.52, 3.88, 4.55, Z0 - 0.04, 'Puntos Colombia', {fondo: 0x40357f, tinta: 0xffffff});

  // ---------- Pump islands ----------
  const surtidor = (x0, x1, zc, num) => {
    const a = zc - 0.3, b = zc + 0.3, y = 0.15;
    caja(x0, x1, y, 2.2, a, b, 'metal', 0xd4d5d2);
    caja(x0 - 0.03, x1 + 0.03, 2.2, 2.34, a - 0.03, b + 0.03, 'liso', NEG);
    [['frente', a - 0.01, a - 0.02], ['fondo', b + 0.01, b + 0.02]].forEach(q => {
      const c = q[0], p = q[1], p2 = q[2];
      pano(c, x0 + 0.05, x1 - 0.05, 0.25, 0.92, p, 'liso', NAR);
      pano(c, x0 + 0.05, x1 - 0.05, 0.95, 1.3, p, 'liso', NEG);
      ventana(c, x0 + 0.08, x1 - 0.08, 1.36, 2.12, p, {vidrio: 0x36444c, marco: 0x55595c, grosor: 0.05, saliente: 0.04, nx: 2, ny: 2});
      aviso(c, x0 + 0.3, x1 - 0.3, 0.45, 0.8, p2, num, {fondo: NAR, tinta: 0xffffff});
      // Nozzles
      const s = c === 'frente' ? -1 : 1;
      for (let k = 0; k < 3; k++) {
        const xn = x0 + 0.18 + k * (x1 - x0 - 0.36) / 2;
        const zA = c === 'frente' ? a - 0.09 : b, zB = c === 'frente' ? a : b + 0.09;
        caja(xn - 0.035, xn + 0.035, 0.98, 1.25, zA, zB, 'liso', k === 1 ? VERDE : 0x17181a);
      }
      // Hoses at both ends
      [x0, x1].forEach((xe, k) => {
        const xh = k ? xe + 0.02 : xe - 0.02;
        const z1 = zc + s * 0.18, z2 = zc + s * 0.42;
        cuad([xh, 1.9, z1], [xh, 1.85, z1 + s * 0.05], [xh, 0.7, z2 + s * 0.05], [xh, 0.7, z2], 'liso', 0x151617);
        cuad([xh, 0.7, z2], [xh, 0.7, z2 + s * 0.05], [xh, 0.35, z1 + s * 0.05], [xh, 0.4, z1], 'liso', 0x151617);
      });
    });
  };

  const bandera = (xi, sentido, zc, color, texto, num) => {
    // Pointed fuel sign, fixed to the column
    const xm = xi + sentido * 0.85, xe = xi + sentido * 1.55, xt = xi + sentido * 1.85;
    const lo = Math.min, hi = Math.max;
    caja(lo(xi, xm), hi(xi, xm), 2.95, 3.6, zc - 0.05, zc + 0.05, 'liso', NAR);
    caja(lo(xm, xe), hi(xm, xe), 2.95, 3.6, zc - 0.05, zc + 0.05, 'liso', color);
    [zc - 0.05, zc + 0.05].forEach(z => {
      cuad([xe, 2.95, z], [xt, 3.25, z], [xt, 3.3, z], [xe, 3.6, z], 'liso', color);
    });
    cuad([xe, 3.6, zc - 0.05], [xt, 3.3, zc - 0.05], [xt, 3.3, zc + 0.05], [xe, 3.6, zc + 0.05], 'liso', color);
    cuad([xe, 2.95, zc - 0.05], [xt, 3.25, zc - 0.05], [xt, 3.25, zc + 0.05], [xe, 2.95, zc + 0.05], 'liso', color);
    [['frente', zc - 0.07], ['fondo', zc + 0.07]].forEach(q => {
      aviso(q[0], lo(xm, xe) + 0.03, hi(xm, xe) - 0.03, 3.12, 3.44, q[1], texto, {fondo: color, tinta: 0xffffff});
      aviso(q[0], lo(xi, xm) + 0.22, hi(xi, xm) - 0.22, 3.05, 3.5, q[1], num, {fondo: NAR, tinta: 0xffffff});
    });
  };

  const guarda = (x, zc) => {
    // Yellow tubular guard at the end of the island
    caja(x - 0.05, x + 0.05, 0, 1.0, zc - 0.5, zc - 0.4, 'metal', BORDE);
    caja(x - 0.05, x + 0.05, 0, 1.0, zc + 0.4, zc + 0.5, 'metal', BORDE);
    caja(x - 0.05, x + 0.05, 0.92, 1.02, zc - 0.5, zc + 0.5, 'metal', BORDE);
    caja(x - 0.04, x + 0.04, 0.5, 0.58, zc - 0.42, zc + 0.42, 'metal', BORDE);
  };

  [4.2, 15.6, 23.2].forEach((zc, i) => {
    // Kerb with yellow edge
    caja(0.45, 6.85, 0, 0.15, zc - 0.58, zc + 0.58, 'concreto', BORDE);
    techo(0.55, 6.75, zc - 0.48, zc + 0.48, 0.16, 'concreto', 0xa39f96);

    // Pair of columns
    [2.95, 4.15].forEach(x => {
      caja(x - 0.2, x + 0.2, 0, YB + 0.02, zc - 0.2, zc + 0.2, 'metal', AMA);
      caja(x - 0.25, x + 0.25, 0.1, 0.3, zc - 0.25, zc + 0.25, 'metal', 0xb97b1c);
    });

    surtidor(0.95, 1.9, zc, String(i * 2 + 2));
    surtidor(5.3, 6.25, zc, String(i * 2 + 1));
    bandera(2.75, -1, zc, i === 0 ? NEG : VERDE, i === 0 ? 'Max Pro' : 'Diesel', String(i * 2 + 2));
    bandera(4.35, 1, zc, i === 0 ? NEG : VERDE, i === 0 ? 'Max Pro' : 'Diesel', String(i * 2 + 1));

    // Glazed lubricant display
    caja(2.0, 2.7, 0.15, 1.95, zc - 0.25, zc + 0.25, 'metal', NEG);
    ventana('frente', 2.04, 2.66, 0.3, 1.88, zc - 0.25, {vidrio: 0x4d6470, marco: 0x1d1f21, grosor: 0.05, saliente: 0.04, nx: 1, ny: 4});
    ventana('fondo', 2.04, 2.66, 0.3, 1.88, zc + 0.25, {vidrio: 0x4d6470, marco: 0x1d1f21, grosor: 0.05, saliente: 0.04, nx: 1, ny: 4});

    // Grey service cabinet between columns, extinguisher and bin
    caja(3.2, 3.9, 0.15, 1.7, zc - 0.2, zc + 0.2, 'metal', GRIS);
    pano('frente', 3.28, 3.82, 1.0, 1.55, zc - 0.215, 'liso', 0xe6e4dd);
    pano('fondo', 3.28, 3.82, 1.0, 1.55, zc + 0.215, 'liso', 0xe6e4dd);
    caja(4.38, 4.6, 0.15, 0.85, zc - 0.12, zc + 0.12, 'liso', 0xc43222);
    caja(4.7, 5.15, 0.15, 1.05, zc - 0.22, zc + 0.22, 'liso', 0x34373a);

    // Payment and points sign on the columns
    [['frente', zc - 0.29, zc - 0.2, zc - 0.31], ['fondo', zc + 0.2, zc + 0.29, zc + 0.31]].forEach(q => {
      caja(3.78, 4.52, 3.0, 4.35, q[1], q[2], 'liso', ROJO);
      aviso(q[0], 3.83, 4.47, 3.88, 4.25, q[3], 'Paga', {fondo: ROJO, tinta: 0xffffff});
      aviso(q[0], 3.83, 4.47, 3.52, 3.82, q[3], 'con tus', {fondo: ROJO, tinta: 0xffffff});
      aviso(q[0], 3.83, 4.47, 3.08, 3.45, q[3], 'Puntos', {fondo: MORADO, tinta: 0xffffff});
    });

    // Advertising panel on the right end of the island
    caja(6.36, 6.44, 0.15, 2.3, zc - 0.45, zc + 0.45, 'liso', 0xf0eee8);
    aviso('der', zc - 0.4, zc + 0.4, 1.85, 2.15, 6.455, 'TANQUEA', {fondo: 0xf0eee8, tinta: MORADO});
    aviso('der', zc - 0.4, zc + 0.4, 1.52, 1.82, 6.455, 'AHORRA', {fondo: 0xf0eee8, tinta: MORADO});
    aviso('der', zc - 0.4, zc + 0.4, 1.19, 1.49, 6.455, 'Y PUNTO', {fondo: 0xf0eee8, tinta: MORADO});
    pano('der', zc - 0.4, zc + 0.4, 0.62, 1.1, 6.455, 'liso', NAR);
    pano('der', zc - 0.4, zc + 0.4, 0.22, 0.58, 6.455, 'liso', MORADO);

    guarda(0.6, zc);
    guarda(6.7, zc);
  });
}
