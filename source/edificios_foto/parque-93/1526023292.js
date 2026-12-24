export const medidas = { ancho: 38.6, fondo: 19.2, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, NEGRO2 = 0x33363b, MAD = 0x9a5a38, MADOSC = 0x4a2b1e;
  const LAD = 0x65493e, LADOSC = 0x4d3a34, LADBL = 0xb5b1aa, BEIGE = 0xa3968a;
  const ROJO = 0xb52f2a, VID = 0x3d4a4c, VIDV = 0x4b5f50, AZUL = 0x2b4279, AZULT = 0x2a50a8;
  const VERDE = 0x3f5a2c, TOLDO = 0x1d4a3b, GRIS = 0x85857f;

  // punto sobre un plano de fachada
  const pt = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
  const disco = (cara, a, y, r, p, col) => {
    const n = 16, q = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2;
      q.push(pt(cara, a + r * Math.cos(t), y + r * Math.sin(t), p));
    }
    const c = pt(cara, a, y, p);
    for (let i = 0; i < n; i += 2) cuad(c, q[i], q[i + 1], q[i + 2], 'liso', col);
  };
  // logo redondo; s = sentido lateral, d = hacia la calle
  const logo = (cara, a, y, r, p, s) => {
    disco(cara, a, y, r, p, ROJO);
    disco(cara, a - s * r * 0.35, y - r * 0.2, r * 0.42, p - 0.012, 0x8a3b22);
    disco(cara, a + s * r * 0.4, y + r * 0.12, r * 0.38, p - 0.016, 0xe0a83c);
    disco(cara, a - s * r * 0.02, y + r * 0.42, r * 0.36, p - 0.020, 0xe6b77a);
    disco(cara, a + s * r * 0.25, y - r * 0.5, r * 0.3, p - 0.024, 0xd2789a);
  };

  // ============ MIS CARNES PARRILLA (esquina) ============
  const X0 = 3, X1 = 17.5, Z0 = 5.3, Z1 = 15.8;
  caja(X0, X1, 0, 4.4, Z0, Z1, 'ladrillo', 0x4b4642);

  // bandas metalicas negras escalonadas bajo el antepecho
  for (let k = 0; k < 4; k++) {
    const y = 3.62 + k * 0.2, s = 0.03 + k * 0.03;
    caja(X0 - s, X1 + s, y, y + 0.16, Z0 - s, Z1 + s, 'metal', k % 2 ? NEGRO2 : NEGRO);
  }
  // antepecho de listones de madera
  const PB = 4.4, PT = 5.6;
  caja(X0, X1, PB, PT, Z0, Z0 + 0.15, 'liso', MADOSC);
  caja(X0, X1, PB, PT, Z1 - 0.15, Z1, 'liso', MADOSC);
  caja(X0, X0 + 0.15, PB, PT, Z0 + 0.15, Z1 - 0.15, 'liso', MADOSC);
  caja(X1 - 0.15, X1, PB, PT, Z0 + 0.15, Z1 - 0.15, 'liso', MADOSC);
  techo(X0 + 0.15, X1 - 0.15, Z0 + 0.15, Z1 - 0.15, 4.42, 'concreto', 0x6d6c69);
  const nx = 62, nz = 45;
  for (let i = 0; i < nx; i++) {
    const a = X0 + (X1 - X0) * i / nx, b = a + 0.14;
    const c = i % 3 === 0 ? 0x8d5033 : (i % 3 === 1 ? MAD : 0xa5633f);
    caja(a, b, PB, PT + 0.03, Z0 - 0.07, Z0, 'liso', c);
    caja(a, b, PB, PT + 0.03, Z1, Z1 + 0.07, 'liso', c);
  }
  for (let i = 0; i < nz; i++) {
    const a = Z0 + (Z1 - Z0) * i / nz, b = a + 0.14;
    const c = i % 3 === 0 ? 0x8d5033 : (i % 3 === 1 ? MAD : 0xa5633f);
    caja(X0 - 0.07, X0, PB, PT + 0.03, a, b, 'liso', c);
    caja(X1, X1 + 0.07, PB, PT + 0.03, a, b, 'liso', c);
  }
  // equipos en cubierta
  caja(9, 10.6, 4.4, 5.3, 11, 12.2, 'metal', 0x9a9c9c);
  caja(13, 13.6, 4.4, 5.8, 13, 13.6, 'metal', 0x77797a);

  // letrero frontal
  logo('frente', 10.9, 5.05, 0.72, 5.2, 1);
  aviso('frente', 11.75, 14.0, 4.98, 5.55, 5.21, 'mis Carnes', {fondo: MAD, tinta: 0x15110f});
  aviso('frente', 12.3, 14.0, 4.5, 4.95, 5.21, 'Parrilla', {fondo: MAD, tinta: 0xd8322a});
  disco('frente', 14.3, 4.72, 0.17, 5.2, 0xe9c65a);

  // fronton rojo sobre la carrera
  const gz = 9.2, gh = 2.4, gx = 2.88;
  cuad([gx, 4.4, gz - gh], [gx, 5.45, gz - gh], [gx, 6.25, gz], [gx, 4.4, gz], 'liso', 0x2a2422);
  cuad([gx, 4.4, gz + gh], [gx, 5.45, gz + gh], [gx, 6.25, gz], [gx, 4.4, gz], 'liso', 0x2a2422);
  for (const s of [-1, 1]) {
    const e = gz + s * gh, f = gx - 0.06;
    cuad([f, 5.2, e], [f, 5.45, e], [f, 6.28, gz], [f, 6.0, gz], 'liso', ROJO);
    cuad([f, 5.45, e], [X0 + 0.15, 5.45, e], [X0 + 0.15, 6.28, gz], [f, 6.28, gz], 'liso', ROJO);
    caja(f, X0, 4.4, 5.4, Math.min(e, e - s * 0.16), Math.max(e, e - s * 0.16), 'liso', ROJO);
  }
  caja(gx - 0.06, X0, 5.2, 5.32, gz - gh, gz + gh, 'liso', ROJO);
  caja(gx - 0.05, X0, 5.3, 6.1, gz - 0.05, gz + 0.05, 'liso', ROJO);
  logo('izq', gz + 1.35, 5.05, 0.72, 2.79, -1);
  aviso('izq', gz - 1.7, gz + 0.55, 4.95, 5.5, 2.8, 'mis Carnes', {fondo: 0x7c4a32, tinta: 0x15110f});
  aviso('izq', gz - 1.7, gz + 0.2, 4.48, 4.92, 2.8, 'Parrilla', {fondo: 0x7c4a32, tinta: 0xe0382e});

  // ---- terraza perimetral de la esquina ----
  caja(0.05, 9.95, 0, 0.16, 0.05, Z0, 'concreto', 0x55534f);
  caja(0.05, X0, 0, 0.16, Z0, 15.85, 'concreto', 0x55534f);
  // cubierta liviana inclinada
  const E = 3.2, R = 3.62;
  cuad([0.03, E, 0.03], [9.97, E, 0.03], [9.97, R, Z0], [X0, R, Z0], 'metal', 0x3b3d40);
  cuad([0.03, E, 0.03], [X0, R, Z0], [X0, R, 15.85], [0.03, E, 15.85], 'metal', 0x3b3d40);
  cuad([9.95, 3.05, 0.05], [9.95, 3.05, Z0], [9.95, R, Z0], [9.95, E, 0.05], 'metal', NEGRO);
  cuad([0.05, 3.05, 15.84], [X0, 3.05, 15.84], [X0, R, 15.84], [0.05, E, 15.84], 'metal', NEGRO);
  caja(0.03, 9.97, 3.04, 3.21, 0.03, 0.15, 'metal', NEGRO);
  caja(0.03, 0.15, 3.04, 3.21, 0.15, 15.85, 'metal', NEGRO);
  // postes, vidrios y jardineras
  const px = [0.1, 3.35, 6.6, 9.8], pz = [0.1, 3.25, 6.4, 9.55, 12.7, 15.7];
  for (const x of px) caja(x, x + 0.13, 0, 3.1, 0.08, 0.21, 'metal', NEGRO);
  for (let i = 1; i < pz.length; i++) caja(0.08, 0.21, 0, 3.1, pz[i], pz[i] + 0.13, 'metal', NEGRO);
  caja(9.8, 9.93, 0, 3.1, 5.1, 5.23, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) {
    const a = px[i] + 0.13, b = px[i + 1], w = (b - a) / 3;
    caja(a, b, 0.16, 0.62, 0.13, 0.55, 'concreto', 0x84867f);
    caja(a, b, 0.62, 1.95, 0.13, 0.17, 'vidrio', VIDV);
    caja(a, b, 1.95, 2.0, 0.11, 0.19, 'metal', NEGRO);
    for (let k = 1; k < 3; k++) caja(a + w * k - 0.02, a + w * k + 0.02, 0.16, 1.95, 0.1, 0.19, 'metal', NEGRO);
    for (let k = 0; k < 6; k++) {
      const q = a + (b - a) * k / 6;
      caja(q, q + (b - a) / 6, 0.62, 1.7 + ((k * 5 + i * 3) % 7) * 0.09, 0.22, 0.52, 'liso', k % 2 ? VERDE : 0x56733a);
    }
  }
  for (let i = 0; i < 4; i++) {
    const a = pz[i] + 0.13, b = pz[i + 1], w = (b - a) / 3;
    caja(0.13, 0.55, 0.16, 0.62, i ? a : 0.6, b, 'concreto', 0x84867f);
    caja(0.13, 0.17, 0.62, 1.95, a, b, 'vidrio', VIDV);
    caja(0.11, 0.19, 1.95, 2.0, a, b, 'metal', NEGRO);
    for (let k = 1; k < 3; k++) caja(0.1, 0.19, 0.16, 1.95, a + w * k - 0.02, a + w * k + 0.02, 'metal', NEGRO);
    for (let k = i ? 0 : 1; k < 6; k++) {
      const q = a + (b - a) * k / 6;
      caja(0.22, 0.52, 0.62, 1.7 + ((k * 3 + i * 4) % 7) * 0.09, q, q + (b - a) / 6, 'liso', k % 2 ? VERDE : 0x56733a);
    }
  }
  // acceso lateral por la carrera, con caseta blanca
  caja(0.1, 0.95, 0.16, 2.0, 14.75, 15.7, 'liso', 0xdcdad4);
  caja(0.06, 1.0, 2.0, 2.1, 14.7, 15.7, 'liso', 0xc4c2bc);
  baranda('izq', 12.85, 13.7, 0.16, 0.16, {alto: 1.1, color: NEGRO, cada: 0.14});
  // costado de la terraza hacia el acceso
  caja(9.45, 9.88, 0.16, 0.62, 0.6, 5.1, 'concreto', 0x84867f);
  caja(9.84, 9.88, 0.62, 1.95, 0.21, 5.1, 'vidrio', VIDV);
  caja(9.82, 9.9, 1.95, 2.0, 0.21, 5.1, 'metal', NEGRO);
  // carta con fotos
  aviso('frente', 1.0, 1.75, 0.7, 1.9, 0.08, 'MENU', {fondo: 0xc98a35, tinta: 0xffffff});
  cuad([1.0, 0.62, 0.12], [1.75, 0.62, 0.12], [1.75, 1.95, 0.12], [1.0, 1.95, 0.12], 'liso', NEGRO);

  // fachada interior bajo la terraza
  ventana('frente', 6.2, 8.6, 0.9, 2.7, Z0, {vidrio: VID, marco: NEGRO, nx: 4, ny: 2});
  ventana('frente', 3.4, 5.6, 0.9, 2.3, Z0, {vidrio: VID, marco: NEGRO, nx: 3});
  aviso('frente', 3.7, 5.3, 2.5, 3.1, 5.26, 'BAR', {fondo: 0x241f1d, tinta: 0xf0823a});
  for (let i = 0; i < 3; i++)
    ventana('izq', 6.0 + i * 3.1, 8.4 + i * 3.1, 0.5, 2.8, X0, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});

  // ---- acceso retranqueado: muro verde y puerta ----
  rejilla(10.0, 13.1, 0, 3.58, 9, 10, (a0, a1, y0, y1, i, j) => {
    const v = (i * 7 + j * 5 + i * j) % 5;
    caja(a0, a1, y0, y1, 5.15 + v * 0.02, Z0, 'liso', [0x2f4a22, 0x47682f, 0x3a5628, 0x5c7a38, 0x263d1f][v]);
  }, {margenX: 0, margenY: 0});
  caja(13.1, 15.95, 2.4, 3.6, 5.2, Z0, 'ladrillo', LADBL);
  caja(13.1, 13.3, 0, 2.4, 5.2, Z0, 'liso', NEGRO);
  caja(15.75, 15.95, 0, 2.4, 5.2, Z0, 'liso', NEGRO);
  ventana('frente', 13.35, 15.7, 0.05, 2.35, 5.27, {vidrio: 0x2b2a2a, marco: 0x1b1a1a, nx: 4});
  aviso('frente', 14.2, 15.3, 2.48, 2.66, 5.18, 'CLL 93A 13B-50', {fondo: LADBL, tinta: 0x333333});

  // ============ SEGUNDA TERRAZA ============
  const T0 = 16.05, T1 = 21.5;
  caja(X1, T1, 0, 3.95, Z0, 19.1, 'ladrillo', LADOSC);
  techo(X1 + 0.1, T1, Z0, 19.1, 3.97, 'concreto', 0x77736e);
  caja(T0, T1, 0, 0.15, 0.15, Z0, 'concreto', 0x6b6863);
  caja(T0, T1, 0.15, 3.3, 5.1, Z0, 'ladrillo', 0x77706b);
  caja(21.3, T1, 0, 3.1, 0.2, Z0, 'ladrillo', 0x8b8580);
  cuad([T0, 3.02, 0.12], [T1, 3.02, 0.12], [T1, 3.6, Z0], [T0, 3.6, Z0], 'metal', 0x9b9b97);
  caja(T0, T1, 2.9, 3.03, 0.12, 0.24, 'metal', NEGRO);
  cuad([21.48, 2.9, 0.2], [21.48, 2.9, Z0], [21.48, 3.6, Z0], [21.48, 3.02, 0.2], 'ladrillo', 0x8b8580);
  for (const x of [T0, 18.7, 21.36]) caja(x, x + 0.13, 0, 2.95, 0.13, 0.26, 'metal', NEGRO);
  caja(T0 + 0.13, 21.3, 0.15, 0.7, 0.2, 0.6, 'concreto', 0x8a8b86);
  caja(T0 + 0.13, 21.3, 0.7, 1.6, 0.2, 0.24, 'vidrio', VIDV);
  for (let k = 0; k < 11; k++) {
    const q = T0 + 0.15 + k * 0.467;
    caja(q, q + 0.467, 0.7, 1.45 + ((k * 5) % 7) * 0.07, 0.28, 0.6, 'liso', k % 2 ? VERDE : 0x587539);
    if (k % 2 === 0) caja(q, q + 0.04, 0.15, 1.62, 0.17, 0.25, 'metal', NEGRO2);
  }
  // cerramiento lateral de vidrio con marco inclinado
  caja(T0, T0 + 0.05, 0.15, 2.0, 0.26, 5.1, 'vidrio', 0x7f8d8c);
  cuad([T0, 2.0, 0.26], [T0, 2.0, 5.1], [T0, 3.5, 5.1], [T0, 2.12, 0.26], 'vidrio', 0x8a9694);
  cuad([T0 - 0.02, 2.0, 0.26], [T0 - 0.02, 2.12, 0.26], [T0 - 0.02, 3.55, 5.1], [T0 - 0.02, 3.42, 5.1], 'metal', 0xd2d3d0);
  caja(T0 - 0.02, T0 + 0.06, 1.98, 2.05, 0.26, 5.1, 'metal', 0xd2d3d0);
  aviso('frente', 16.8, 19.2, 2.4, 3.0, 5.06, 'hermanas', {fondo: 0x77706b, tinta: 0x2a2726});
  ventana('frente', 18.0, 20.4, 0.3, 2.3, 5.1, {vidrio: 0x2c2f30, marco: NEGRO, nx: 3});

  // ============ ESTANCIA CHICA ============
  const S0 = 21.5, S1 = 34.7;
  caja(S0, S1, 0, 4.05, 4.2, 19.1, 'ladrillo', LADOSC);
  techo(S0 + 0.1, S1 - 0.1, 4.5, 19.0, 4.08, 'metal', 0x9c9d9a);
  caja(S0, S1, 4.05, 4.25, 4.2, 4.45, 'ladrillo', LADOSC);
  caja(27.6, S1, 4.25, 4.33, 4.12, 4.5, 'metal', 0x8b8d8d);
  // muro alto de ladrillo
  caja(S0, 27.7, 0, 4.45, 2.0, 4.2, 'ladrillo', LAD);
  caja(S0, 27.74, 4.45, 4.53, 1.95, 4.25, 'ladrillo', LADOSC);
  // ducto y chimenea
  caja(26.3, 26.9, 4.05, 5.5, 4.6, 5.2, 'metal', NEGRO);
  caja(25.9, 26.15, 4.05, 5.1, 4.7, 4.95, 'metal', 0xa0a2a2);
  // puerta y toldo verde
  ventana('frente', 22.4, 23.9, 0.05, 2.25, 2.0, {vidrio: 0x3a2a20, marco: 0x6b3a22, grosor: 0.12, nx: 2, ny: 3});
  const A0 = 21.9, A1 = 24.4, zf = 0.25, yb = 2.95, rz = 1.75, ry = 0.85;
  cuad([A0, 2.3, zf], [A1, 2.3, zf], [A1, yb, zf], [A0, yb, zf], 'liso', TOLDO);
  const N = 8;
  for (let i = 0; i < N; i++) {
    const t0 = i / N * Math.PI / 2, t1 = (i + 1) / N * Math.PI / 2;
    const za = zf + rz * (1 - Math.cos(t0)), zb = zf + rz * (1 - Math.cos(t1));
    const ya = yb + ry * Math.sin(t0), yc = yb + ry * Math.sin(t1);
    cuad([A0, ya, za], [A1, ya, za], [A1, yc, zb], [A0, yc, zb], 'liso', i % 2 ? TOLDO : 0x205142);
    for (const x of [A0, A1]) cuad([x, 2.3, za], [x, 2.3, zb], [x, yc, zb], [x, ya, za], 'liso', 0x1a4234);
  }
  aviso('frente', A0 + 0.25, A1 - 0.25, 2.62, 2.98, zf - 0.02, 'Estancia Chica', {fondo: TOLDO, tinta: 0xe8ebe6});
  aviso('frente', A0 + 0.25, A1 - 0.25, 2.34, 2.58, zf - 0.02, 'CALLE 93A Nº 13B-50', {fondo: TOLDO, tinta: 0xe8ebe6});
  for (const x of [A0, A1 - 0.06]) caja(x, x + 0.06, 0, 2.35, zf + 0.02, zf + 0.08, 'metal', NEGRO);
  // jardinera baja de ladrillo
  caja(24.5, 25.9, 0, 0.45, 0.3, 2.0, 'ladrillo', LAD);
  for (let k = 0; k < 4; k++)
    caja(24.55 + k * 0.33, 24.88 + k * 0.33, 0.45, 0.95 + (k * 3 % 4) * 0.14, 0.5 + (k % 2) * 0.15, 1.95, 'liso', k % 2 ? VERDE : 0x5b7a3a);
  // porton metalico
  caja(25.9, 27.65, 0, 2.35, 0.6, 0.78, 'metal', NEGRO2);
  caja(25.9, 26.0, 0, 2.35, 0.78, 2.0, 'metal', NEGRO2);
  caja(25.86, 27.65, 2.35, 2.42, 0.55, 0.83, 'metal', NEGRO);
  for (let k = 0; k < 3; k++) caja(25.98, 26.85, 0.2 + k * 0.72, 0.86 + k * 0.72, 0.57, 0.6, 'metal', 0x3d4146);
  rejilla(26.93, 27.57, 0.15, 2.28, 3, 7, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.56, 0.6, 'metal', 0x41454a);
  }, {margenX: 0.03, margenY: 0.04});
  // andén de ladrillo del pabellon
  caja(27.6, 33.7, 0, 0.2, 0.15, 0.8, 'ladrillo', LAD);
  // pabellon acristalado
  caja(27.8, 33.5, 0, 2.8, 0.8, 4.2, 'liso', NEGRO);
  const vx = [28.1, 29.45, 30.8, 32.1];
  for (let i = 0; i < 3; i++) {
    ventana('frente', vx[i], vx[i + 1], 0.75, 2.65, 0.8, {vidrio: VID, marco: NEGRO, grosor: 0.05});
    aviso('frente', vx[i] + 0.05, vx[i + 1] - 0.05, 1.72, 1.98, 0.73, 'EC  Estancia Chica', {fondo: 0xb9bdbb, tinta: 0x33383a});
  }
  // puerta de servicio
  caja(32.15, 33.2, 0.2, 2.65, 0.72, 0.8, 'metal', NEGRO2);
  ventana('frente', 32.25, 33.1, 1.65, 2.5, 0.72, {vidrio: VID, marco: NEGRO});
  ventana('frente', 32.25, 33.1, 1.0, 1.58, 0.72, {vidrio: 0x5b686a, marco: NEGRO});
  aviso('frente', 32.33, 33.02, 1.85, 2.03, 0.65, 'EC', {fondo: 0xb9bdbb, tinta: 0x33383a});
  rejilla(32.25, 33.1, 0.27, 0.93, 4, 2, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.68, 0.72, 'metal', 0x43474c);
  }, {margenX: 0.03, margenY: 0.04});
  // costados del pabellon
  ventana('der', 1.0, 1.45, 0.9, 2.6, 33.5, {vidrio: VID, marco: NEGRO});
  // seto delantero
  for (let k = 0; k < 13; k++) {
    const q = 28.15 + k * 0.3;
    caja(q, q + 0.3, 0.2, 0.92 + (k * 5 % 4) * 0.04, 0.2 + (k % 3) * 0.03, 0.68, 'liso', [0x3c5426, 0x4b632e, 0x34491f][k % 3]);
  }
  // pilastras de ladrillo con columnas de hierro
  for (const x of [27.6, 33.22]) {
    caja(x, x + 0.48, 0, 1.25, 0.2, 0.7, 'ladrillo', 0x7a5a4c);
    caja(x - 0.03, x + 0.51, 1.25, 1.32, 0.17, 0.73, 'ladrillo', LAD);
    caja(x + 0.08, x + 0.4, 1.32, 1.5, 0.29, 0.61, 'metal', NEGRO);
    caja(x + 0.12, x + 0.36, 1.5, 1.75, 0.33, 0.57, 'metal', NEGRO2);
    caja(x + 0.17, x + 0.31, 1.75, 2.6, 0.38, 0.52, 'metal', NEGRO);
    caja(x + 0.09, x + 0.39, 2.6, 2.8, 0.3, 0.6, 'metal', NEGRO);
  }
  // cubierta metalica inclinada
  const cz0 = 0.12, cz1 = 4.2, cy0 = 2.88, cy1 = 3.75;
  cuad([27.4, cy0, cz0], [33.85, cy0, cz0], [33.85, cy1, cz1], [27.75, cy1, cz1], 'metal', 0x54585b);
  caja(27.4, 33.85, 2.76, 2.89, 0.1, 0.24, 'metal', NEGRO);
  cuad([33.83, 2.78, cz0], [33.83, 2.78, cz1], [33.83, cy1, cz1], [33.83, cy0, cz0], 'metal', NEGRO);
  cuad([27.42, 2.78, cz0], [27.75, 2.78, cz1], [27.75, cy1, cz1], [27.42, cy0, cz0], 'metal', NEGRO);
  cuad([27.4, 2.78, cz0], [33.85, 2.78, cz0], [33.85, 2.78, 0.85], [27.4, 2.78, 0.85], 'liso', NEGRO);
  for (let k = 0; k <= 6; k++) {
    const a = 27.45 + k * 1.05, b = 27.8 + k * 0.99;
    cuad([a, cy0 + 0.015, cz0], [a + 0.05, cy0 + 0.015, cz0], [b + 0.05, cy1 + 0.015, cz1], [b, cy1 + 0.015, cz1], 'metal', 0x2f3235);
  }
  // reflectores sobre el muro
  for (const x of [29.2, 31.0, 32.6]) caja(x, x + 0.16, 3.95, 4.08, 4.02, 4.2, 'metal', 0xc9cac8);
  // paño oscuro entre locales
  caja(33.5, S1, 0, 2.95, 1.5, 4.2, 'liso', 0x2b3036);

  // ============ RENATA (extremo derecho) ============
  const N0 = 34.7, N1 = 38.5;
  caja(N0, N1, 0, 3.05, 0.5, 19.1, 'liso', AZUL);
  cuad([N0, 3.1, 0.35], [N1, 3.1, 0.35], [N1, 3.9, 5], [N0, 3.9, 5], 'metal', 0x6d5b49);
  for (const x of [N0 + 0.01, N1])
    cuad([x, 3.0, 0.5], [x, 3.0, 5], [x, 3.9, 5], [x, 3.1, 0.5], 'liso', 0x34383f);
  caja(N0, N1, 3.05, 3.9, 5, 19.1, 'ladrillo', LADOSC);
  techo(N0, N1, 5, 19.1, 3.93, 'metal', 0x8a8c8b);
  caja(N0, N1, 3.0, 3.12, 0.33, 0.5, 'metal', 0x4a4038);
  caja(35.6, 36.5, 3.9, 4.8, 6, 6.9, 'metal', 0xa9acab);
  caja(35.5, 36.6, 4.8, 4.9, 5.9, 7.0, 'metal', 0x8d908f);
  // zocalo, vitrinas y postes
  caja(N0, N1, 0, 0.85, 0.4, 0.5, 'liso', 0x30487f);
  ventana('frente', 34.9, 36.6, 0.95, 2.5, 0.5, {vidrio: VID, marco: 0x1d2d57, nx: 2});
  ventana('frente', 36.75, 38.35, 0.95, 2.5, 0.5, {vidrio: VID, marco: 0x1d2d57, nx: 2});
  aviso('frente', 35.2, 36.3, 1.2, 1.75, 0.42, 'RENATA', {fondo: 0x323d42, tinta: 0xf2f2f0});
  ventana('frente', 35.6, 36.3, 0.2, 0.65, 0.4, {vidrio: 0x2a3036, marco: 0x1d2d57, nx: 3, ny: 2});
  for (const x of [N0, 36.62, N1 - 0.12]) caja(x, x + 0.12, 0, 3.0, 0.36, 0.5, 'liso', 0x1d2d57);
  // toldo azul con banderines
  cuad([N0, 2.98, 0.4], [N1, 2.98, 0.4], [N1, 2.85, -0.3], [N0, 2.85, -0.3], 'liso', AZULT);
  cuad([N0, 2.48, -0.3], [N1, 2.48, -0.3], [N1, 2.85, -0.3], [N0, 2.85, -0.3], 'liso', AZULT);
  for (const x of [N0 + 0.01, N1 - 0.01])
    cuad([x, 2.48, -0.3], [x, 2.48, 0.4], [x, 2.98, 0.4], [x, 2.85, -0.3], 'liso', AZULT);
  aviso('frente', 34.8, 36.55, 2.53, 2.81, -0.32, 'RENATA', {fondo: AZULT, tinta: 0xffffff});
  aviso('frente', 36.65, 38.4, 2.53, 2.81, -0.32, 'RENATA', {fondo: AZULT, tinta: 0xffffff});
  for (let k = 0; k < 16; k++) {
    const a = N0 + 0.02 + k * 0.235;
    cuad([a, 2.5, -0.31], [a + 0.21, 2.5, -0.31], [a + 0.115, 2.25, -0.31], [a + 0.095, 2.25, -0.31], 'liso', k % 2 ? 0xf0f0ee : 0x3565c0);
  }

  // ============ FACHADA POSTERIOR ============
  // muro de piedra beige junto a la carrera
  caja(0.1, 5.1, 0, 3.4, 15.85, 16.03, 'liso', BEIGE);
  caja(0.08, 5.1, 3.4, 3.47, 15.83, 16.06, 'liso', 0x8a7f75);
  // cuerpo de servicio
  caja(5.1, X1, 0, 3.4, 15.8, 19.05, 'liso', BEIGE);
  caja(5.08, X1, 3.4, 3.47, 15.88, 19.1, 'liso', 0x8a7f75);
  // juntas del enchape
  for (let k = 1; k < 4; k++) {
    pano('fondo', 0.1, 5.1, k * 0.85, k * 0.85 + 0.02, 16.04, 'liso', 0x7d736a);
    pano('fondo', 5.1, X1, k * 0.85, k * 0.85 + 0.02, 19.06, 'liso', 0x7d736a);
    pano('izq', 16.05, 19.05, k * 0.85, k * 0.85 + 0.02, 5.09, 'liso', 0x7d736a);
  }
  for (let k = 1; k < 4; k++) pano('fondo', k * 1.25, k * 1.25 + 0.02, 0, 3.4, 16.04, 'liso', 0x7d736a);
  for (let k = 1; k < 10; k++) pano('fondo', 5.1 + k * 1.24, 5.12 + k * 1.24, 0, 3.4, 19.06, 'liso', 0x7d736a);
  // caja de vidrio que asoma sobre el muro
  caja(14.6, X1, 3.47, 5.4, 16.0, 18.4, 'liso', 0x8f857b);
  ventana('fondo', 14.9, 17.2, 3.65, 5.2, 18.4, {vidrio: 0x587a66, marco: 0xb8b8b2, nx: 2});
  // puerta y ventanas de servicio
  caja(7.6, 8.7, 0, 2.2, 19.05, 19.1, 'metal', NEGRO2);
  ventana('fondo', 10.4, 12.4, 1.2, 2.5, 19.05, {vidrio: VID, marco: NEGRO, nx: 3});
  // traseras de Estancia Chica y Renata
  for (let k = 0; k < 5; k++)
    ventana('fondo', 19.0 + k * 3.1, 20.7 + k * 3.1, 1.3, 2.7, 19.1, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(33.0, 34.1, 0, 2.2, 19.1, 19.15, 'metal', NEGRO2);
  ventana('fondo', 35.4, 37.6, 1.2, 2.5, 19.1, {vidrio: VID, marco: 0x1d2d57, nx: 3});
}
