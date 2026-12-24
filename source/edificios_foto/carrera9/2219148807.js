export const medidas = { ancho: 14.0, fondo: 24.1, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a40, LAD2 = 0x8a4c36, LADC = 0xa8644a, CON = 0xc9bda4, CON2 = 0xb3a78f;
  const NEG = 0x1d1c1c, MARCO = 0x5d5648, MAD = 0x5e3323, MAD2 = 0x7a4326, TEJA = 0x8a3f2c;
  const VERDE = 0x46592f, VERDE2 = 0x5c7038;
  const H = 2.6, B0 = 2.75, N = 6, ZB = 20, ZG = 0.9, ZV = 0.6, TOP = B0 + H * N;

  // ---------- main volumes ----------
  caja(0.1, 13.9, 0, B0, ZG, 24.0, 'ladrillo', LAD);
  caja(0.1, 13.9, B0, TOP, ZV, ZB, 'ladrillo', LAD);
  caja(0.1, 3.55, B0, TOP, 0, ZV, 'ladrillo', LAD);
  caja(10.45, 13.2, B0, TOP, 0, ZV, 'ladrillo', LAD);
  caja(13.2, 13.9, B0, TOP, 0.2, ZV, 'ladrillo', LAD);
  caja(6.78, 7.22, B0, 19.25, -1.1, ZV, 'ladrillo', LAD);
  // undersides of the overhang
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  bajo(0.1, 3.55, 0, ZG, B0, 'concreto', CON2);
  bajo(10.45, 13.2, 0, ZG, B0, 'concreto', CON2);
  bajo(13.2, 13.9, 0.2, ZG, B0, 'concreto', CON2);
  bajo(3.55, 10.45, ZV, ZG, B0, 'concreto', CON2);
  bajo(6.78, 7.22, -1.1, ZV, B0, 'ladrillo', LAD2);
  // soldier course at the base of the upper floors
  caja(0.1, 3.55, B0, B0 + 0.24, -0.04, 0, 'ladrillo', LAD2);
  caja(10.45, 13.2, B0, B0 + 0.24, -0.04, 0, 'ladrillo', LAD2);

  // ---------- curved balconies ----------
  const arco = x => -0.92 * (1 - Math.pow((x - 7) / 3.45, 2));
  const SEG = 6;
  const losa = (x0, x1, y0, y1, dz, zi) => {
    for (let i = 0; i < SEG; i++) {
      const a = x0 + (x1 - x0) * i / SEG, b = x0 + (x1 - x0) * (i + 1) / SEG;
      const za = arco(a) - dz, zb = arco(b) - dz;
      cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'concreto', CON);
      cuad([a, y1, za], [b, y1, zb], [b, y1, zi], [a, y1, zi], 'concreto', CON2);
      cuad([a, y0, za], [b, y0, zb], [b, y0, zi], [a, y0, zi], 'concreto', CON2);
    }
  };
  const barandaCurva = (x0, x1, y) => {
    for (let i = 0; i < SEG; i++) {
      const a = x0 + (x1 - x0) * i / SEG, b = x0 + (x1 - x0) * (i + 1) / SEG;
      const za = arco(a) + 0.04, zb = arco(b) + 0.04;
      const riel = (h0, h1) =>
        cuad([a, y + h0, za], [b, y + h0, zb], [b, y + h1, zb], [a, y + h1, za], 'metal', NEG);
      riel(0.05, 0.1);
      riel(0.5, 0.54);
      riel(0.76, 0.79);
      riel(0.9, 0.96);
      cuad([a, y + 0.96, za - 0.03], [b, y + 0.96, zb - 0.03], [b, y + 0.96, zb + 0.04], [a, y + 0.96, za + 0.04], 'metal', NEG);
    }
    const n = 24;
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.03 + (x1 - x0 - 0.06) * i / n, z = arco(x) + 0.04;
      caja(x - 0.012, x + 0.012, y, y + 0.92, z - 0.012, z + 0.012, 'metal', NEG);
    }
  };
  const balcones = [[3.55, 6.78], [7.22, 10.45]];
  const vidB = [
    [0xb9bfba, 0x8b9292], [0x8d989e, 0x59646b], [0x8c9594, 0xb4bab2],
    [0x6d777a, 0xb0b5ae], [0x7c878b, 0x8b9596], [0xa3acad, 0xb0b8b8]
  ];
  for (let f = 0; f < N; f++) {
    const b = B0 + H * f;
    for (let k = 0; k < 2; k++) {
      const x0 = balcones[k][0], x1 = balcones[k][1];
      losa(x0, x1, b, b + 0.5, 0, ZV);
      ventana('frente', x0 + 0.03, x1 - 0.03, b + 0.5, b + H - 0.02, ZV,
        { vidrio: vidB[f][k], marco: MARCO, nx: 2, ny: 1 });
      barandaCurva(x0, x1, b + 0.5);
    }
  }

  // ---------- side bays: windows and brick planters ----------
  const vidS = [
    [0xc3c6bf, 0xb3b5b0], [0x8f9aa0, 0x7f8b90], [0x59646a, 0x56636b],
    [0x5f6a6e, 0xc2c4bd], [0x707b7f, 0x8a9496], [0xc6cccd, 0xd0d4d2]
  ];
  const vanos = [[1.3, 2.8], [11.2, 12.7]];
  for (let f = 0; f < N; f++) {
    const b = B0 + H * f;
    for (let k = 0; k < 2; k++) {
      const a0 = vanos[k][0], a1 = vanos[k][1];
      const sal = f === 0 ? 0.12 : 0.45;
      const y0 = b + (f === 0 ? 0 : 0.16), y1 = b + 0.98;
      const p0 = a0 - 0.18, p1 = a1 + 0.18;
      caja(p0, p1, y0, y1, -sal, 0, 'ladrillo', LADC);
      bajo(p0, p1, -sal, 0, y0, 'ladrillo', LAD2);
      if (f > 0) caja(p0 - 0.03, p1 + 0.03, y0 + 0.02, y0 + 0.12, -sal - 0.03, 0, 'ladrillo', LAD2);
      // perforated course
      for (let i = 0; i < 9; i++) {
        const x = p0 + 0.12 + i * (p1 - p0 - 0.24 - 0.1) / 8;
        pano('frente', x, x + 0.1, y1 - 0.2, y1 - 0.11, -sal - 0.01, 'liso', 0x3a211a);
      }
      if (f < N - 1) {
        ventana('frente', a0, a1, b + 1.0, b + H + 0.06, 0,
          { vidrio: vidS[f][k], marco: MARCO, nx: 2, ny: 1 });
      } else {
        // continuous light glazing on the top floor
        const w0 = k === 0 ? 0.2 : 10.5, w1 = k === 0 ? 3.5 : 13.18;
        ventana('frente', w0, w1, b + 0.95, TOP - 0.02, 0,
          { vidrio: vidS[f][k], marco: 0xa9a89f, grosor: 0.05, nx: 4, ny: 1 });
      }
    }
  }
  ventana('frente', 13.24, 13.86, TOP - 1.65, TOP - 0.02, 0.2,
    { vidrio: 0xd0d4d2, marco: 0xa9a89f, grosor: 0.05 });

  // ---------- flowers in the planters ----------
  const y5 = B0 + H * 3 + 0.98;
  caja(1.05, 3.05, y5 - 0.45, y5 + 0.4, -0.62, -0.05, 'liso', VERDE);
  caja(1.3, 2.75, y5 + 0.4, y5 + 0.6, -0.5, -0.08, 'liso', VERDE2);
  caja(2.4, 3.1, y5 - 0.8, y5 - 0.4, -0.58, -0.02, 'liso', VERDE);
  for (let i = 0; i < 40; i++) {
    const x = 1.1 + ((i * 7) % 20) * 0.093, y = y5 - 0.38 + ((i * 11) % 8) * 0.095;
    pano('frente', x, x + 0.08, y, y + 0.08, -0.63, 'liso', i % 3 ? 0xd9a0b4 : 0xe9c6d0);
  }
  caja(11.1, 12.8, y5, y5 + 0.2, -0.4, -0.08, 'liso', VERDE);
  for (let i = 0; i < 16; i++) {
    const x = 11.12 + i * 0.1, y = y5 + 0.03 + ((i * 5) % 4) * 0.04;
    pano('frente', x, x + 0.08, y, y + 0.08, -0.41, 'liso', i % 2 ? 0xb8324a : 0xcf5a74);
  }
  caja(1.3, 2.7, B0 + H * 4 + 0.98, B0 + H * 4 + 1.12, -0.38, -0.1, 'liso', VERDE2);
  // pots on the fifth floor balconies
  for (let i = 0; i < 6; i++) {
    const y = B0 + H * 3 + 0.5;
    const xr = 7.5 + i * 0.45, zr = arco(xr) + 0.12;
    caja(xr, xr + 0.24, y, y + 0.28, zr, zr + 0.24, 'liso', 0x9a5238);
    caja(xr - 0.04, xr + 0.28, y + 0.28, y + 0.65, zr, zr + 0.28, 'liso', i % 2 ? VERDE : VERDE2);
    if (i < 4) {
      const xl = 4.5 + i * 0.52, zl = arco(xl) + 0.12;
      caja(xl, xl + 0.26, y, y + 0.35, zl, zl + 0.24, 'liso', 0x7d4a35);
      caja(xl - 0.08, xl + 0.34, y + 0.35, y + 0.95, zl, zl + 0.3, 'liso', i % 2 ? VERDE2 : VERDE);
    }
  }

  // ---------- cornice and roof ----------
  caja(0, 3.55, TOP, TOP + 0.5, -0.12, 1.0, 'concreto', CON);
  caja(10.45, 14.0, TOP, TOP + 0.5, -0.12, 1.0, 'concreto', CON);
  bajo(0, 3.55, -0.12, 0, TOP, 'concreto', CON2);
  bajo(10.45, 14.0, -0.12, 0.2, TOP, 'concreto', CON2);
  losa(3.55, 6.78, TOP, TOP + 0.5, 0.12, 1.0);
  losa(7.22, 10.45, TOP, TOP + 0.5, 0.12, 1.0);
  pano('fondo', 3.55, 10.45, TOP, TOP + 0.5, 1.0, 'concreto', CON2);
  caja(0.1, 0.28, TOP, TOP + 0.4, 1.0, ZB, 'concreto', CON);
  caja(13.72, 13.9, TOP, TOP + 0.4, 1.0, ZB, 'concreto', CON);
  caja(0.28, 13.72, TOP, TOP + 0.4, ZB - 0.18, ZB, 'concreto', CON);
  techo(0.28, 13.72, 1.0, ZB - 0.18, TOP + 0.02, 'concreto', 0x8d8478);

  // tiled gabled attics
  const buhardilla = (xc) => {
    const w = 1.3, z0 = 1.6, z1 = 9, ye = TOP + 0.75, yr = TOP + 2.0;
    caja(xc - w, xc + w, TOP, ye, z0, z1, 'ladrillo', LAD);
    for (const z of [z0, z1])
      cuad([xc - w, ye, z], [xc, ye, z], [xc + w, ye, z], [xc, yr, z], 'ladrillo', LAD2);
    cuad([xc - 0.6, ye + 0.05, z0 - 0.02], [xc, ye + 0.05, z0 - 0.02], [xc + 0.6, ye + 0.05, z0 - 0.02], [xc, ye + 0.7, z0 - 0.02], 'vidrio', 0x87939a);
    for (const s of [-1, 1]) {
      cuad([xc + s * (w + 0.15), ye - 0.12, z0 - 0.25], [xc, yr + 0.03, z0 - 0.25],
        [xc, yr + 0.03, z1 + 0.15], [xc + s * (w + 0.15), ye - 0.12, z1 + 0.15], 'liso', TEJA);
      cuad([xc + s * (w + 0.15), ye - 0.24, z0 - 0.25], [xc, yr - 0.09, z0 - 0.25],
        [xc, yr + 0.03, z0 - 0.25], [xc + s * (w + 0.15), ye - 0.12, z0 - 0.25], 'liso', 0x6b2f22);
    }
    caja(xc - 0.07, xc + 0.07, yr - 0.04, yr + 0.1, z0 - 0.25, z1 + 0.15, 'liso', 0x6b2f22);
  };
  buhardilla(3.7);
  buhardilla(10.3);
  // stair and lift housing
  caja(5.4, 8.6, TOP, TOP + 1.95, 10.5, 14.5, 'ladrillo', LAD);
  caja(5.3, 8.7, TOP + 1.95, TOP + 2.08, 10.4, 14.6, 'concreto', CON2);
  pano('fondo', 6.5, 7.4, TOP + 0.02, TOP + 1.8, 14.52, 'metal', 0x55524c);

  // ---------- ground floor ----------
  const garaje = (x0, x1) => {
    pano('frente', x0, x1, 0, 2.62, ZG - 0.02, 'liso', 0x160f0c);
    caja(x0, x1, 1.98, 2.45, ZG - 0.08, ZG, 'metal', 0x201e1e);
    const n = 17, paso = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      caja(x0 + i * paso + 0.02, x0 + (i + 1) * paso - 0.03, 0.05, 1.98, ZG - 0.07, ZG, 'liso', MAD);
      pano('frente', x0 + i * paso + 0.03, x0 + (i + 1) * paso - 0.05, 2.47, 2.62, ZG - 0.03, 'liso', MAD);
    }
    for (let i = 0; i < 8; i++) {
      const c = x0 + (x1 - x0) * (i + 0.5) / 8;
      pano('frente', c - 0.12, c + 0.12, 2.14, 2.28, ZG - 0.09, 'metal', 0x34302e);
    }
    caja(x0 - 0.06, x0, 0, 2.62, ZG - 0.1, ZG, 'metal', NEG);
    caja(x1, x1 + 0.06, 0, 2.62, ZG - 0.1, ZG, 'metal', NEG);
  };
  garaje(0.95, 4.4);
  garaje(10.95, 13.55);
  // brick piers framing the ground floor
  caja(10.35, 10.86, 0, B0, 0.7, ZG, 'ladrillo', LADC);
  caja(7.15, 7.65, 0, B0, 0.7, ZG, 'ladrillo', LADC);
  caja(13.5 + 0.13, 13.9, 0, 0.7, 0.3, ZG, 'ladrillo', LADC);

  // name on the wall
  aviso('frente', 4.55, 5.3, 2.3, 2.48, ZG - 0.02, 'BALCONES', { fondo: 0x8f533c, tinta: 0x2a1a15 });
  aviso('frente', 4.75, 5.1, 2.13, 2.28, ZG - 0.02, 'DE', { fondo: 0x8f533c, tinta: 0x2a1a15 });
  aviso('frente', 4.55, 5.3, 1.9, 2.11, ZG - 0.02, 'BELLA', { fondo: 0x8f533c, tinta: 0x2a1a15 });
  aviso('frente', 4.55, 5.3, 1.67, 1.88, ZG - 0.02, 'SUIZA', { fondo: 0x8f533c, tinta: 0x2a1a15 });

  // barred windows
  const reja = (x0, x1, y0, y1, n) => {
    ventana('frente', x0, x1, y0, y1, ZG, { vidrio: 0x3b4144, marco: 0x2b2725, nx: 2, ny: 1 });
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.02 + (x1 - x0 - 0.04) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, ZG - 0.13, ZG - 0.1, 'metal', NEG);
    }
    for (const y of [y0, y0 + (y1 - y0) * 0.35, y0 + (y1 - y0) * 0.75, y1 - 0.04])
      caja(x0, x1, y, y + 0.04, ZG - 0.14, ZG, 'metal', NEG);
  };
  reja(5.4, 7.08, 0.98, 2.5, 13);
  reja(9.78, 10.32, 0.98, 2.5, 5);

  // entrance: wooden door with sidelights
  const YP = 0.5;
  pano('frente', 7.68, 9.2, YP, 2.58, ZG - 0.02, 'liso', 0x3b2218);
  ventana('frente', 7.7, 7.92, YP + 0.05, 2.52, ZG - 0.02, { vidrio: 0x4b5254, marco: 0x4a291b, grosor: 0.05 });
  ventana('frente', 8.98, 9.19, YP + 0.05, 2.52, ZG - 0.02, { vidrio: 0x4b5254, marco: 0x4a291b, grosor: 0.05 });
  caja(7.96, 8.94, YP, 2.5, ZG - 0.09, ZG, 'liso', MAD2);
  for (const x of [8.04, 8.62]) {
    caja(x, x + 0.24, YP + 0.12, YP + 0.62, ZG - 0.11, ZG - 0.09, 'liso', 0x8a5030);
    caja(x, x + 0.24, YP + 0.78, YP + 1.72, ZG - 0.11, ZG - 0.09, 'liso', 0x8a5030);
  }
  caja(8.34, 8.56, YP + 0.12, YP + 0.62, ZG - 0.11, ZG - 0.09, 'liso', 0x8a5030);
  pano('frente', 8.36, 8.54, YP + 0.8, YP + 1.6, ZG - 0.1, 'vidrio', 0x2d3335);
  caja(8.86, 8.9, YP + 0.85, YP + 1.1, ZG - 0.14, ZG - 0.09, 'metal', 0xb09a62);
  caja(9.45, 9.57, 1.85, 2.08, ZG - 0.04, ZG, 'metal', 0xb8b8b0);
  pano('frente', 9.33, 9.6, 2.4, 2.5, ZG - 0.02, 'liso', 0x2f6b4c);

  // landing and steps
  caja(7.2, 9.0, 0, YP, 0.2, ZG, 'concreto', 0x8a8172);
  caja(7.2, 9.0, 0, 0.375, -0.12, 0.2, 'concreto', 0x91887a);
  caja(7.2, 9.0, 0, 0.25, -0.44, -0.12, 'concreto', 0x8a8172);
  caja(7.2, 9.0, 0, 0.125, -0.76, -0.44, 'concreto', 0x91887a);

  // brick entrance planters with greenery
  const jardinera = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', LADC);
    caja(x0 - 0.02, x1 + 0.02, h - 0.1, h, z0 - 0.03, z1, 'ladrillo', LAD2);
    caja(x0 + 0.12, x1 - 0.12, h, h + 0.16, z0 + 0.12, z1 - 0.05, 'liso', VERDE);
  };
  jardinera(4.5, 7.15, 0.1, ZG, 0.78);
  jardinera(5.5, 7.15, -1.15, 0.1, 0.55);
  jardinera(9.05, 10.6, -1.15, ZG, 0.55);
  caja(6.3, 6.9, 0.9, 1.2, 0.25, 0.7, 'liso', VERDE2);
  caja(5.8, 6.7, 0.7, 0.88, -0.9, -0.2, 'liso', VERDE2);
  caja(9.3, 10.3, 0.7, 1.45, -0.55, 0.4, 'liso', VERDE);
  caja(9.45, 10.15, 1.45, 1.8, -0.4, 0.3, 'liso', VERDE2);

  // ---------- side walls ----------
  // rendered rear stretch of the left party wall, brick towards the street
  pano('izq', 6.0, ZB, B0, TOP, 0.08, 'liso', 0xb57a3c);
  // thin slab joints on the exposed right wall
  for (let f = 1; f < N; f++)
    pano('der', 0.6, ZB, B0 + H * f, B0 + H * f + 0.05, 13.92, 'ladrillo', LAD2);

  // ---------- back ----------
  for (let f = 0; f < N; f++) {
    const b = B0 + H * f;
    caja(0.1, 13.9, b, b + 0.18, ZB, ZB + 0.05, 'concreto', CON2);
    ventana('fondo', 1.2, 2.7, b + 1.0, b + 2.35, ZB, { vidrio: 0x7d898e, marco: MARCO, nx: 2 });
    ventana('fondo', 3.9, 6.1, b + 0.7, b + 2.35, ZB, { vidrio: 0x8a9599, marco: MARCO, nx: 3 });
    ventana('fondo', 6.7, 7.3, b + 1.5, b + 2.3, ZB, { vidrio: 0x9aa3a3, marco: MARCO });
    ventana('fondo', 7.9, 10.1, b + 0.7, b + 2.35, ZB, { vidrio: 0x7d898e, marco: MARCO, nx: 3 });
    ventana('fondo', 11.3, 12.8, b + 1.0, b + 2.35, ZB, { vidrio: 0x8a9599, marco: MARCO, nx: 2 });
  }
  // rear terrace over the ground floor
  caja(0.1, 13.9, B0, B0 + 0.9, 23.85, 24.0, 'ladrillo', LAD);
  caja(0.1, 0.25, B0, B0 + 0.9, ZB, 23.85, 'ladrillo', LAD);
  caja(13.75, 13.9, B0, B0 + 0.9, ZB, 23.85, 'ladrillo', LAD);
  ventana('fondo', 2.0, 4.5, 1.0, 2.2, 24.0, { vidrio: 0x7d898e, marco: MARCO, nx: 3 });
  ventana('fondo', 9.5, 12.0, 1.0, 2.2, 24.0, { vidrio: 0x7d898e, marco: MARCO, nx: 3 });
  pano('fondo', 6.4, 7.5, 0, 2.15, 24.02, 'metal', 0x4a4540);
}
