export const medidas = { ancho: 22.5, fondo: 9.0, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d6d0, CREMA = 0xddd5c0, MADERA = 0x5a2a1e, PANEL = 0x6e2f22;
  const OSCURO = 0x2e211c, PORTON = 0x8a3a28, VIDRIO = 0x8b9194, MARCO = 0x4a2a20;
  const ROSA = [0xb9705c, 0xad6552, 0xc07a65];
  const OCRE = [0xb57d58, 0xa8704c, 0xc08a62];

  // Clay-tile slope: raised ribs running down the slope
  function tejas(x0, x1, y0, z0, y1, z1, segs, cols){
    const n = Math.max(1, Math.round((x1 - x0) / 0.3));
    const w = (x1 - x0) / n, h = 0.07;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      for (let s = 0; s < segs; s++){
        const t0 = s / segs, t1 = (s + 1) / segs;
        const ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1;
        const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
        const c = (i * 7 + s * 5 + ((i * s) % 3)) % 3;
        cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', cols[c]);
        cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', cols[(c + 1) % 3]);
      }
    }
  }

  function gablete(x, zf, zr, yr, color){
    cuad([x, 5.15, zr], [x, 5.15, zf], [x, yr, zr], [x, 5.15, 8.9], 'liso', color);
  }

  // One bay of the house: ground floor, recessed upper floor, eaves and roof
  function cuerpo(x0, x1, wx0, wx1, f, zr, yr, muro, cols){
    const zu = f + 0.5;
    caja(wx0, wx1, 0, 5.2, zu, 8.85, 'liso', muro);
    // eaves
    caja(x0, x1, 5.08, 5.2, f + 0.06, zu + 0.05, 'liso', OSCURO);
    caja(x0, x1, 5.08, 5.2, 8.8, 8.96, 'liso', OSCURO);
    const n = Math.round((x1 - x0) / 0.6);
    for (let i = 0; i < n; i++){
      const c = x0 + (i + 0.5) * (x1 - x0) / n;
      caja(c - 0.05, c + 0.05, 4.98, 5.1, f + 0.1, zu + 0.02, 'liso', MADERA);
    }
    // roof
    tejas(x0, x1, 5.2, f, yr, zr, 3, cols);
    tejas(x0, x1, 5.2, 8.98, yr, zr, 1, cols);
    caja(x0, x1, yr - 0.06, yr + 0.12, zr - 0.12, zr + 0.12, 'liso', cols[1]);
    gablete(wx0 + 0.01, f + 0.05, zr, yr, muro);
    gablete(wx1 - 0.01, f + 0.05, zr, yr, muro);
    // tiled canopy over the ground floor
    tejas(x0, x1, 2.68, f, 2.96, zu + 0.01, 1, cols);
  }

  // Wooden window band with panelled apron
  function banda(a0, a1, zu, nx){
    const p = zu - 0.14;
    caja(a0, a1, 2.9, 4.98, p, zu + 0.02, 'liso', MADERA);
    ventana('frente', a0 + 0.08, a1 - 0.08, 3.68, 4.9, p, {vidrio: VIDRIO, marco: MARCO, nx: nx, ny: 1, grosor: 0.08});
    const n = nx * 2, w = (a1 - a0 - 0.16) / n;
    for (let i = 0; i < n; i++){
      const a = a0 + 0.08 + i * w;
      caja(a + 0.04, a + w - 0.04, 3.05, 3.55, p - 0.03, p + 0.01, 'liso', PANEL);
    }
    caja(a0, a1, 3.58, 3.66, p - 0.06, p + 0.01, 'liso', MARCO);
  }

  // Slatted timber gate
  function porton(a0, a1, f){
    const zu = f + 0.5;
    caja(a0, a1, 0, 2.4, f + 0.3, zu + 0.02, 'liso', 0x3d1a13);
    const n = Math.round((a1 - a0) / 0.2), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const a = a0 + i * w;
      caja(a + 0.025, a + w - 0.025, 0.08, 2.32, f + 0.24, f + 0.31, 'liso', i % 3 === 1 ? 0x7d3324 : PORTON);
    }
    const m = a0 + (a1 - a0) * 0.4;
    caja(m - 0.06, m + 0.06, 0, 2.4, f + 0.2, f + 0.32, 'liso', OSCURO);
    caja(a0, a1, 2.4, 2.68, f + 0.08, zu + 0.02, 'metal', 0x25221f);
    caja(a0, a1, 2.36, 2.42, f + 0.06, f + 0.3, 'liso', 0xd8d4ca);
  }

  function chimenea(x, z, y0, y1){
    caja(x - 0.34, x + 0.34, y0, y1 - 0.42, z - 0.3, z + 0.3, 'liso', 0xd9d3c8);
    caja(x - 0.42, x + 0.42, y1 - 0.42, y1 - 0.32, z - 0.38, z + 0.38, 'liso', 0xc4b8a8);
    caja(x - 0.3, x + 0.3, y1 - 0.32, y1 - 0.12, z - 0.26, z + 0.26, 'ladrillo', 0x9c5a45);
    caja(x - 0.42, x + 0.42, y1 - 0.12, y1, z - 0.38, z + 0.38, 'liso', 0xb06a52);
  }

  // Massing
  const fA = 0.12, fB = 2.12, fC = 5.92;
  cuerpo(5.6, 10.1, 5.7, 10.1, fA, 6, 7.1, BLANCO, ROSA);
  cuerpo(10.1, 17.4, 10.1, 17.3, fB, 6, 7.1, BLANCO, ROSA);
  cuerpo(0.02, 5.7, 0.04, 5.7, fC, 7.5, 6.3, CREMA, ROSA);
  cuerpo(17.3, 22.48, 17.3, 22.46, fC, 7.5, 6.3, CREMA, OCRE);

  // Rough white ground-floor walls with a grey plinth
  caja(5.65, 10.1, 0, 2.7, fA + 0.08, fA + 0.6, 'concreto', 0xd2d3cf);
  caja(10.1, 17.35, 0, 2.7, fB + 0.08, fB + 0.6, 'concreto', 0xd2d3cf);
  caja(5.64, 10.1, 0, 0.22, fA + 0.04, fA + 0.1, 'concreto', 0x9b9b95);
  caja(10.1, 17.36, 0, 0.22, fB + 0.04, fB + 0.1, 'concreto', 0x9b9b95);

  // Meter box and drainpipe on the white wall
  caja(14.9, 15.3, 1.2, 1.55, fB + 0.04, fB + 0.1, 'metal', 0x34363a);
  caja(17.05, 17.13, 0, 2.66, fB + 0.02, fB + 0.1, 'metal', 0x3a3a3a);

  // Upper-floor window bands
  banda(6.1, 9.7, fA + 0.5, 4);
  banda(10.7, 15.7, fB + 0.5, 6);
  ventana('frente', 16.2, 17.0, 3.7, 4.85, fB + 0.5, {vidrio: VIDRIO, marco: MARCO, nx: 1, ny: 1});

  // Set-back wings: gates, posts and upper windows
  porton(0.35, 5.55, fC);
  porton(17.5, 22.1, fC);
  caja(0.03, 0.35, 0, 2.68, fC + 0.06, fC + 0.55, 'liso', 0xdedbd2);
  caja(22.1, 22.47, 0, 2.68, fC + 0.06, fC + 0.55, 'liso', 0xdedbd2);

  ventana('frente', 1.1, 3.1, 3.65, 4.85, fC + 0.5, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1, grosor: 0.09});
  ventana('frente', 19.2, 21.4, 3.65, 4.85, fC + 0.5, {vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1, grosor: 0.09});
  caja(1.0, 3.2, 3.55, 3.65, fC + 0.38, fC + 0.52, 'liso', MADERA);
  caja(19.1, 21.5, 3.55, 3.65, fC + 0.38, fC + 0.52, 'liso', MADERA);

  // Exposed side returns
  ventana('der', 3.7, 5.1, 3.7, 4.85, 17.3, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 2.4, 3.8, 3.7, 4.85, 5.7, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});

  // Back facade
  const xs = [1.6, 6.8, 11.0, 14.4, 18.8];
  for (let i = 0; i < xs.length; i++){
    ventana('fondo', xs[i], xs[i] + 1.8, 3.6, 4.8, 8.85, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', xs[i], xs[i] + 1.8, 0.95, 2.2, 8.85, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
  }

  // Chimneys
  chimenea(14.9, 5.3, 6.3, 8.25);
  chimenea(20.9, 7.5, 5.9, 7.6);
}
