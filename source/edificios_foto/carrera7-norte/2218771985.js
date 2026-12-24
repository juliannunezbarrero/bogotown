export const medidas = { ancho: 46.4, fondo: 9.0, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xecebe6, CREMA = 0xddd5b2, HUESO = 0xe9e6da, MARCO = 0xf4f4f0;
  const TEJA = 0xa4664b, TEJA2 = 0xb87a5c, PIEDRA = 0x94805f, LADR = 0x9a4f3c;
  const VID = 0x46525c, OSC = 0x292725;
  const ZB = 8.7, V = 0.3;

  // triangle as a quad with an extra point on one edge
  function tri(a, b, c, mat, col){
    cuad(a, b, c, [(a[0]+c[0])/2, (a[1]+c[1])/2, (a[2]+c[2])/2], mat, col);
  }
  // raised roll tile running from b (eave) to t (ridge)
  function rollo(b, t, dx, dz){
    const h = 0.07;
    const bu = [b[0], b[1]+h, b[2]], tu = [t[0], t[1]+h, t[2]];
    cuad([b[0]-dx, b[1], b[2]-dz], [t[0]-dx, t[1], t[2]-dz], tu, bu, 'liso', TEJA2);
    cuad(bu, tu, [t[0]+dx, t[1], t[2]+dz], [b[0]+dx, b[1], b[2]+dz], 'liso', TEJA);
  }
  // wing with its ridge parallel to the street
  function ala(x0, x1, z0, h, cumbre, col, rx0, rx1){
    caja(x0, x1, 0, h, z0, ZB, 'liso', col);
    const zm = (z0 + ZB) / 2, m = (cumbre - h) / (zm - z0), ye = h - m * V;
    tri([x0, h, z0], [x0, h, ZB], [x0, cumbre, zm], 'liso', col);
    tri([x1, h, z0], [x1, h, ZB], [x1, cumbre, zm], 'liso', col);
    const y = 0.03;
    inclinado(rx0, rx1, ye + y, z0 - V, cumbre + y, zm, 'liso', TEJA);
    cuad([rx0, ye + y, ZB + V], [rx1, ye + y, ZB + V], [rx1, cumbre + y, zm], [rx0, cumbre + y, zm], 'liso', TEJA);
    const n = Math.floor((rx1 - rx0) / 0.32), p = (rx1 - rx0) / n;
    for (let i = 0; i < n; i++){
      const x = rx0 + (i + 0.5) * p;
      rollo([x, ye + y, z0 - V], [x, cumbre + y, zm], 0.09, 0);
      rollo([x, ye + y, ZB + V], [x, cumbre + y, zm], 0.09, 0);
    }
    caja(rx0, rx1, cumbre - 0.05, cumbre + 0.14, zm - 0.12, zm + 0.12, 'liso', TEJA2);
    caja(x0, x1, h - 0.36, h - 0.07, z0 - 0.15, z0, 'liso', MARCO);
    caja(x0, x1, h - 0.36, h - 0.07, ZB, ZB + 0.15, 'liso', MARCO);
  }

  const ZA = 0.4;
  ala(0.2, 10.4, ZA, 5.1, 6.8, CREMA, 0.02, 10.4);
  ala(20.4, 32.9, ZA, 5.65, 7.4, BLANCO, 20.4, 33.1);
  ala(32.9, 44.5, ZA, 4.9, 6.6, CREMA, 32.9, 44.75);

  // small rear volume at the right end
  caja(44.5, 46.2, 0, 2.9, 6.2, ZB, 'liso', CREMA);
  cuad([44.5, 3.4, 6.1], [44.5, 3.4, 8.9], [46.35, 2.88, 8.9], [46.35, 2.88, 6.1], 'liso', TEJA);
  tri([44.5, 2.9, 6.2], [46.2, 2.9, 6.2], [44.5, 3.38, 6.2], 'liso', CREMA);
  tri([44.5, 2.9, ZB], [46.2, 2.9, ZB], [44.5, 3.38, ZB], 'liso', CREMA);

  // ---------- central gabled volume ----------
  const G0 = 10.4, G1 = 20.4, GC = 15.4, GH = 5.4, GA = 7.9, ZG = 0.1, ZR = 0.5;
  const D0 = 14.8, D1 = 16.0, R = 0.6, YP = 0.6, YA = 3.1, YT = 3.75;
  caja(G0, G1, 0, GH, ZR, ZB, 'liso', HUESO);
  caja(G0, D0, 0, GH, ZG, ZR, 'liso', HUESO);
  caja(D1, G1, 0, GH, ZG, ZR, 'liso', HUESO);
  caja(D0, D1, YT, GH, ZG, ZR, 'liso', HUESO);
  caja(D0, D1, 0, YP, ZG, ZR, 'ladrillo', LADR);
  tri([G0, GH, ZG], [G1, GH, ZG], [GC, GA, ZG], 'liso', HUESO);
  tri([G0, GH, ZB], [G1, GH, ZB], [GC, GA, ZB], 'liso', HUESO);

  // gable roof
  const gm = (GA - GH) / (GC - G0), ge = GH - gm * V, zf = -0.3, zt = 9.0;
  [[G0 - V, 1], [G1 + V, -1]].forEach(function(e){
    const xe = e[0], s = e[1], y = 0.03;
    cuad([xe, ge + y, zf], [xe, ge + y, zt], [GC, GA + y, zt], [GC, GA + y, zf], 'liso', TEJA);
    const n = 28, p = (zt - zf) / n;
    for (let i = 0; i < n; i++){
      const z = zf + (i + 0.5) * p;
      rollo([xe, ge + y, z], [GC, GA + y, z], 0, 0.09);
    }
    // raking cornice, stepped in two mouldings
    cuad([xe, ge + 0.02, zf], [GC, GA + 0.02, zf], [GC, GA - 0.24, zf], [xe, ge - 0.24, zf], 'liso', MARCO);
    cuad([xe, ge - 0.24, zf], [GC, GA - 0.24, zf], [GC, GA - 0.24, ZG], [xe, ge - 0.24, ZG], 'liso', 0xd9d7ce);
    const xi = s > 0 ? G0 : G1;
    cuad([xi, GH - 0.24, 0], [GC, GA - 0.24, 0], [GC, GA - 0.5, 0], [xi, GH - 0.5, 0], 'liso', MARCO);
    cuad([xi, GH - 0.5, 0], [GC, GA - 0.5, 0], [GC, GA - 0.5, ZG], [xi, GH - 0.5, ZG], 'liso', 0xd0cec4);
    // rear verge
    cuad([xe, ge + 0.02, zt], [GC, GA + 0.02, zt], [GC, GA - 0.2, zt], [xe, ge - 0.2, zt], 'liso', MARCO);
    // eave return
    const a = s > 0 ? xe : G1 - 0.45, b = s > 0 ? G0 + 0.45 : xe;
    caja(a, b, ge - 0.24, ge - 0.02, -0.25, ZG, 'liso', MARCO);
  });
  caja(GC - 0.12, GC + 0.12, GA - 0.05, GA + 0.15, zf, zt, 'liso', TEJA2);
  // finial
  caja(GC - 0.16, GC + 0.16, GA + 0.1, GA + 0.24, -0.28, 0.04, 'concreto', 0xb9b5a8);
  caja(GC - 0.08, GC + 0.08, GA + 0.24, GA + 0.38, -0.2, -0.04, 'concreto', 0xb9b5a8);
  caja(GC - 0.13, GC + 0.13, GA + 0.38, GA + 0.48, -0.25, 0.01, 'concreto', 0xb9b5a8);

  // relief lettering
  aviso('frente', 14.5, 16.3, 6.4, 6.75, ZG - 0.02, 'ESCUELA', {fondo: HUESO, tinta: 0xbdb8a6});
  aviso('frente', 13.1, 17.7, 5.7, 6.12, ZG - 0.02, '"AGUSTIN FERNANDEZ"', {fondo: HUESO, tinta: 0xbdb8a6});

  // recessed entrance with a semicircular fanlight
  const DC = (D0 + D1) / 2;
  pano('frente', D0, D1, YP, YA, ZR - 0.02, 'liso', OSC);
  const N = 10;
  for (let i = 0; i < N; i++){
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const ax = DC - R * Math.cos(t0), ay = YA + R * Math.sin(t0);
    const bx = DC - R * Math.cos(t1), by = YA + R * Math.sin(t1);
    cuad([ax, ay, ZG], [bx, by, ZG], [bx, YT, ZG], [ax, YT, ZG], 'liso', HUESO);
    cuad([ax, ay, ZG], [bx, by, ZG], [bx, by, ZR], [ax, ay, ZR], 'liso', MARCO);
    tri([DC, YA, 0.32], [ax, ay, 0.32], [bx, by, 0.32], 'vidrio', 0x2f383e);
    // projecting archivolt
    const k = 1.17;
    cuad([ax, ay, ZG - 0.04], [bx, by, ZG - 0.04],
         [DC + (bx - DC) * k, YA + (by - YA) * k, ZG - 0.04],
         [DC + (ax - DC) * k, YA + (ay - YA) * k, ZG - 0.04], 'liso', MARCO);
    cuad([DC + (ax - DC) * k, YA + (ay - YA) * k, ZG - 0.04],
         [DC + (bx - DC) * k, YA + (by - YA) * k, ZG - 0.04],
         [DC + (bx - DC) * k, YA + (by - YA) * k, ZG],
         [DC + (ax - DC) * k, YA + (ay - YA) * k, ZG], 'liso', MARCO);
  }
  for (let i = 1; i < 7; i++){
    const t = Math.PI * i / 7, c = -Math.cos(t), s = Math.sin(t), w = 0.018;
    cuad([DC - s * w, YA + c * w, 0.3], [DC + s * w, YA - c * w, 0.3],
         [DC + c * R + s * w, YA + s * R - c * w, 0.3], [DC + c * R - s * w, YA + s * R + c * w, 0.3], 'liso', MARCO);
  }
  caja(D0, D1, YA - 0.05, YA + 0.05, 0.26, ZR, 'liso', MARCO);
  caja(D0 - 0.1, D0, YP, YA, ZG - 0.04, ZG, 'liso', MARCO);
  caja(D1, D1 + 0.1, YP, YA, ZG - 0.04, ZG, 'liso', MARCO);
  // half-open white leaf
  caja(D0, D0 + 0.55, YP, YA - 0.05, 0.3, 0.37, 'liso', MARCO);
  ventana('frente', D0 + 0.08, D0 + 0.47, 1.6, 2.95, 0.3, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.03, nx: 2, ny: 4});
  caja(D0 + 0.1, D0 + 0.45, 0.8, 1.45, 0.27, 0.3, 'liso', 0xdcdbd5);

  // brick entrance steps
  for (let i = 0; i < 4; i++){
    caja(DC - 1.5 - i * 0.08, DC + 1.5 + i * 0.08, 0, 0.6 - i * 0.15, -0.35 - i * 0.35, i ? -i * 0.35 : ZG, 'ladrillo', LADR);
  }

  // gable windows with projecting white grilles
  function reja(a0, a1, y0, y1, p, n){
    const z = p - 0.16;
    for (let i = 0; i <= n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, z, z + 0.025, 'metal', MARCO);
    }
    for (let j = 0; j < 4; j++){
      const y = y0 + (y1 - y0) * (0.04 + 0.92 * j / 3);
      caja(a0 - 0.02, a1 + 0.02, y - 0.015, y + 0.015, z, z + 0.025, 'metal', MARCO);
      caja(a0 - 0.02, a0 + 0.01, y - 0.015, y + 0.015, z, p, 'metal', MARCO);
      caja(a1 - 0.01, a1 + 0.02, y - 0.015, y + 0.015, z, p, 'metal', MARCO);
    }
  }
  ventana('frente', 11.6, 12.85, 2.05, 4.1, ZG, {vidrio: VID, marco: MARCO, grosor: 0.1, nx: 4, ny: 5});
  reja(11.58, 12.87, 2.05, 4.15, ZG, 9);
  caja(11.45, 13.0, 1.9, 2.03, ZG - 0.18, ZG, 'liso', MARCO);
  ventana('frente', 17.7, 18.75, 2.75, 4.2, ZG, {vidrio: VID, marco: MARCO, grosor: 0.07, nx: 4, ny: 4});
  reja(17.65, 18.8, 2.7, 4.25, ZG, 8);
  caja(17.3, 19.0, 1.95, 2.05, ZG - 0.1, ZG, 'liso', MARCO);
  caja(19.4, 19.55, 1.75, 1.92, ZG - 0.05, ZG, 'metal', 0x6c6c68);

  // ---------- left wing ----------
  caja(0.2, G0, 0, 1.85, ZA - 0.04, ZA, 'liso', BLANCO);
  [1.9, 5.2, 8.5].forEach(function(c){
    ventana('frente', c - 0.8, c + 0.8, 2.0, 4.45, ZA, {vidrio: VID, marco: MARCO, grosor: 0.1, nx: 4, ny: 6});
    caja(c - 0.045, c + 0.045, 2.0, 4.45, ZA - 0.08, ZA, 'liso', MARCO);
    caja(c - 0.8, c + 0.8, 3.78, 3.88, ZA - 0.08, ZA, 'liso', MARCO);
    caja(c - 0.95, c + 0.95, 1.85, 1.99, ZA - 0.15, ZA, 'liso', MARCO);
  });

  // ---------- middle wing ----------
  caja(G1, 32.9, 0, 0.75, ZA - 0.1, ZA, 'concreto', PIEDRA);
  for (let i = 0; i < 16; i++){
    const x = 20.45 + i * 0.77, h = 0.28 + 0.1 * ((i * 7) % 4);
    caja(x, x + 0.7, 0.03, h, ZA - 0.14, ZA - 0.1, 'concreto', i % 3 ? 0xa18c69 : 0x857457);
  }
  [22.5, 26.1, 29.7].forEach(function(c){
    const a = c - 0.95, b = c + 0.95;
    ventana('frente', a, b, 2.3, 4.75, ZA, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 9, ny: 6});
    for (let k = 1; k < 3; k++){
      const x = a + (b - a) * k / 3;
      caja(x - 0.06, x + 0.06, 2.3, 4.75, ZA - 0.08, ZA, 'liso', MARCO);
    }
    caja(a, b, 4.28, 4.4, ZA - 0.09, ZA, 'liso', MARCO);
    caja(a - 0.08, b + 0.08, 4.75, 4.85, ZA - 0.1, ZA, 'liso', MARCO);
  });
  caja(20.9, 32.3, 1.92, 2.03, ZA - 0.12, ZA, 'liso', 0xd8d7d1);

  // ---------- right wing ----------
  caja(32.9, 44.5, 0, 1.65, ZA - 0.04, ZA, 'liso', BLANCO);
  // casement window with solid lower panels
  caja(34.4, 36.2, 1.7, 3.95, ZA - 0.05, ZA, 'liso', MARCO);
  [34.55, 35.33].forEach(function(a){
    ventana('frente', a, a + 0.72, 2.5, 3.8, ZA - 0.05, {vidrio: 0x64766f, marco: MARCO, grosor: 0.07, saliente: 0.04, nx: 2, ny: 3});
    caja(a + 0.08, a + 0.64, 1.85, 2.4, ZA - 0.08, ZA - 0.05, 'liso', 0xdfded8);
  });
  caja(34.25, 36.35, 1.6, 1.72, ZA - 0.17, ZA, 'liso', MARCO);
  // dark plate between window and door
  caja(37.3, 38.8, 2.65, 3.25, ZA - 0.05, ZA, 'liso', 0x4c4d48);
  caja(37.38, 38.72, 2.72, 3.18, ZA - 0.06, ZA - 0.05, 'liso', 0x74766c);
  // white glazed door
  caja(39.95, 41.35, 0.6, 3.95, ZA - 0.06, ZA, 'liso', MARCO);
  caja(40.08, 41.22, 0.65, 3.8, ZA - 0.08, ZA - 0.06, 'liso', 0xe2e1db);
  [40.15, 40.7].forEach(function(a){
    ventana('frente', a, a + 0.46, 1.9, 3.7, ZA - 0.08, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 2, ny: 4});
    caja(a + 0.05, a + 0.41, 0.8, 1.7, ZA - 0.1, ZA - 0.08, 'liso', MARCO);
  });
  // landing, steps and railings
  caja(39.6, 41.8, 0, 0.6, -0.6, ZA, 'ladrillo', LADR);
  caja(39.6, 41.8, 0, 0.4, -0.95, -0.6, 'ladrillo', LADR);
  caja(39.6, 41.8, 0, 0.2, -1.3, -0.95, 'ladrillo', LADR);
  baranda('izq', -0.55, 0.35, 0.6, 39.68, {alto: 0.9, color: 0xe4e4e0, cada: 0.3});
  baranda('der', -0.55, 0.35, 0.6, 41.72, {alto: 0.9, color: 0xe4e4e0, cada: 0.3});

  // ---------- rear facade (inferred) ----------
  [1.9, 5.2, 8.5, 12.2, 18.4, 22.5, 26.1, 29.7, 35.3, 38.2, 42.6].forEach(function(c){
    ventana('fondo', c - 0.75, c + 0.75, 2.0, 4.1, ZB, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 4, ny: 4});
    caja(c - 0.88, c + 0.88, 1.88, 1.99, ZB, ZB + 0.12, 'liso', MARCO);
  });
  caja(14.7, 16.1, 0, 2.9, ZB, ZB + 0.06, 'liso', MARCO);
  pano('fondo', 14.82, 15.98, 0.05, 2.78, ZB + 0.075, 'liso', 0xd5d4cd);

  // ---------- side facades (inferred) ----------
  ventana('der', 2.2, 3.7, 2.0, 4.0, 44.5, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 4, ny: 4});
  caja(44.5, 44.6, 1.88, 1.99, 2.05, 3.85, 'liso', MARCO);
  ventana('izq', 3.8, 5.3, 2.0, 4.1, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.09, nx: 4, ny: 4});
  caja(0.1, 0.2, 1.88, 1.99, 3.65, 5.45, 'liso', MARCO);
}
