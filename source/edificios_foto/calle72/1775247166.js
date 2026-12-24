export const medidas = { ancho: 25.6, fondo: 46.1, alto: 41.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CONC = 0x9c9a90, CONC2 = 0x85837b, BRICK = 0x8a5a44, BRICK2 = 0x7a4c3b;
  const NEGRO = 0x15161b, SPAN = 0x1b2030, MADERA = 0x45261f, MADERA2 = 0x321b17, ROOF = 0x77756f;
  const FH = 3.3, B0 = 6.4, B1 = 7.8;
  const T0 = 3.95, T1 = 16.45, TOP = B1 + 9 * FH, WTOP = B1 + 4 * FH;
  const vidrios = [0x4b505c, 0x3c424f, 0x59595f, 0x8a7f78, 0x444a58, 0x6d6764, 0x353b48, 0x50586a];

  // box lying on a facade plane, from p outwards to p + d
  function barra(cara, a0, a1, y0, y1, p, d, mat, col){
    const q0 = Math.min(p, p + d), q1 = Math.max(p, p + d);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  }

  // curtain wall: dark spandrels, lighter window strips, thin mullions
  function cortina(cara, a0, a1, p, n, yb, pisos, extra, semilla, abiertas){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const w = (a1 - a0) / n, yt = yb + pisos * FH + extra;
    for (let j = 0; j < pisos; j++){
      const y = yb + j * FH, v0 = y + 0.25, v1 = y + 2.1;
      pano(cara, a0, a1, y, v0, p + s * 0.03, 'vidrio', SPAN);
      const finSp = j === pisos - 1 ? yt : y + FH;
      pano(cara, a0, a1, v1, finSp, p + s * 0.03, 'vidrio', SPAN);
      for (let i = 0; i < n; i++){
        const h = (i * 7 + j * 5 + i * j * 3 + semilla) % 11;
        const col = vidrios[h % vidrios.length];
        const c0 = a0 + i * w, c1 = c0 + w;
        pano(cara, c0, c1, v0, v1, p + s * 0.03, 'vidrio', col);
        if (abiertas.indexOf(i) >= 0){
          ventana(cara, c0 + 0.04, c1 - 0.04, v0 + 0.85, v1 - 0.03, p + s * 0.04,
            {vidrio: j === 1 ? 0xa9adb0 : (j % 2 ? 0x5b606a : 0x20232b), marco: 0x2c2d33, grosor: 0.05, saliente: 0.05, nx: 2});
        }
      }
      barra(cara, a0, a1, v0 - 0.03, v0 + 0.03, p, s * 0.07, 'metal', NEGRO);
      barra(cara, a0, a1, v1 - 0.03, v1 + 0.03, p, s * 0.07, 'metal', NEGRO);
    }
    for (let i = 0; i <= n; i++){
      const c = Math.min(a1 - 0.03, Math.max(a0 + 0.03, a0 + i * w));
      barra(cara, c - 0.03, c + 0.03, yb, yt, p, s * 0.09, 'metal', NEGRO);
    }
    barra(cara, a0, a1, yt - 0.08, yt, p, s * 0.09, 'metal', NEGRO);
  }

  // ===== GROUND FLOOR AND PODIUM =====
  caja(T0, T1, 0, B0, 6.0, 32.85, 'concreto', CONC2);
  caja(0.05, T0, 0, B0, 5.6, 32.85, 'concreto', CONC2);
  caja(T1, 25.35, 0, B0, 5.6, 32.85, 'concreto', CONC2);
  // concrete band
  caja(0.05, 25.35, B0, B1, 4.15, 32.85, 'concreto', CONC);
  caja(3.92, 16.5, B0, B1 - 0.01, -0.05, 14, 'concreto', CONC);
  techo(0.1, 25.3, 24, 32.8, B1 + 0.02, 'concreto', ROOF);
  // rear bodies following the lot
  caja(0.05, 6.95, 0, 4.5, 32.85, 46.0, 'ladrillo', BRICK2);
  techo(0.1, 6.9, 32.9, 45.95, 4.52, 'concreto', ROOF);
  caja(16.6, 25.3, 0, B1, 32.85, 37.1, 'ladrillo', BRICK2);
  techo(16.65, 25.25, 32.9, 37.05, B1 + 0.02, 'concreto', ROOF);

  // brick platform and steps
  caja(T0, 16.5, 0, 0.8, 0, 6.0, 'ladrillo', 0x7d6055);
  techo(T0, 16.5, 0, 6.0, 0.81, 'concreto', 0x7b6f69);
  for (let k = 0; k < 4; k++){
    const y = 0.16 * (k + 1);
    caja(T0, 16.5, 0, y, -1.45 + k * 0.36, 0, 'ladrillo', k % 2 ? 0x7d5a4e : 0x86645a);
    caja(1.5, T0, 0, y, 4.15 + k * 0.28, 5.6, 'ladrillo', k % 2 ? 0x7d5a4e : 0x86645a);
    caja(16.5, 24.1, 0, y, 4.15 + k * 0.28, 5.6, 'ladrillo', k % 2 ? 0x7d5a4e : 0x86645a);
  }
  caja(1.5, T0, 0, 0.8, 5.27, 5.6, 'ladrillo', 0x7d6055);
  caja(16.5, 24.1, 0, 0.8, 5.27, 5.6, 'ladrillo', 0x7d6055);
  baranda('izq', 0.1, 4.0, 0.8, 4.02, {alto: 0.95, color: 0x3b2c28, cada: 0.6});

  // concrete blade columns
  caja(4.0, 4.7, 0.8, B0, 1.0, 3.1, 'concreto', CONC);
  caja(15.7, 16.4, 0.8, B0, 1.0, 3.1, 'concreto', CONC);

  // slatted timber soffit: flat at the front, sloping down to the shopfront
  cuad([3.92, B0 - 0.01, -0.05], [16.5, B0 - 0.01, -0.05], [16.5, B0 - 0.01, 2.4], [3.92, B0 - 0.01, 2.4], 'liso', MADERA2);
  for (let k = 0; k < 12; k++){
    const z0 = 2.4 + k * 0.3, z1 = z0 + 0.3;
    const y0 = B0 - 0.01 - k * 0.115, y1 = y0 - 0.115;
    cuad([T0, y0, z0], [T1, y0, z0], [T1, y1, z1], [T0, y1, z1], 'liso', k % 2 ? MADERA : 0x54302a);
  }
  for (const x of [T0, T1]){
    cuad([x, B0, 2.4], [x, B0, 6.0], [x, 5.02, 6.0], [x, B0 - 0.02, 2.4], 'liso', MADERA2);
  }
  for (let k = 0; k < 4; k++){
    const x = 5.8 + k * 2.6;
    cuad([x, B0 - 0.03, 1.1], [x + 1.2, B0 - 0.03, 1.1], [x + 1.2, B0 - 0.03, 1.3], [x, B0 - 0.03, 1.3], 'liso', 0x8c857a);
  }
  // side soffits
  cuad([0.05, B0 - 0.01, 4.15], [T0, B0 - 0.01, 4.15], [T0, B0 - 0.01, 5.6], [0.05, B0 - 0.01, 5.6], 'liso', MADERA2);
  cuad([T1, B0 - 0.01, 4.15], [25.35, B0 - 0.01, 4.15], [25.35, B0 - 0.01, 5.6], [T1, B0 - 0.01, 5.6], 'liso', MADERA2);

  // two-tier shopfronts with timber transom
  function local(x0, x1, p, n, yAlto, col){
    rejilla(x0, x1, 0.85, 3.2, n, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, p, {vidrio: col, marco: 0x24201f, grosor: 0.06});
    }, {margenX: 0.01, margenY: 0});
    caja(x0, x1, 3.2, 3.7, p - 0.12, p, 'liso', MADERA);
    rejilla(x0, x1, 3.7, yAlto, n, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, p, {vidrio: 0x46525a, marco: 0x24201f, grosor: 0.06});
    }, {margenX: 0.01, margenY: 0});
  }
  // centre
  local(4.0, 5.6, 6.0, 1, 5.0, 0x5d6a6e);
  local(5.6, 10.2, 6.0, 3, 5.0, 0x7b8a8c);
  local(12.9, 16.4, 6.0, 3, 5.0, 0x5d6a6e);
  ventana('frente', 10.2, 12.9, 3.75, 5.0, 6.0, {vidrio: 0x46525a, marco: 0x24201f, nx: 2});
  // entrance portal
  caja(10.2, 12.9, 3.0, 3.75, 5.45, 6.0, 'liso', 0x17171a);
  caja(10.2, 10.45, 0.8, 3.0, 5.45, 6.0, 'liso', 0x17171a);
  caja(12.65, 12.9, 0.8, 3.0, 5.45, 6.0, 'liso', 0x17171a);
  ventana('frente', 10.45, 12.65, 0.82, 3.0, 5.98, {vidrio: 0x2b3236, marco: 0x111113, nx: 2});
  aviso('frente', 10.3, 12.8, 3.08, 3.68, 5.43, 'DigitalWare', {fondo: 0x17171a, tinta: 0xe8e8ea});
  aviso('frente', 5.95, 9.75, 3.85, 4.85, 5.9, 'ARRIENDO LOCAL 311-240-1198', {fondo: 0x4a4585, tinta: 0xf2f0fa});
  aviso('frente', 7.2, 8.6, 2.0, 3.0, 5.9, 'ARRIENDO LOCAL', {fondo: 0xe6e4ea, tinta: 0x37325f});

  // left shop
  local(1.5, T0, 5.6, 2, 5.2, 0x56635f);
  caja(1.5, T0, 5.2, B0, 5.42, 5.6, 'liso', MADERA);
  // right shop
  local(T1 + 0.05, 24.1, 5.6, 5, 5.2, 0x5b6a6c);
  caja(T1, 18.0, 5.2, B0, 5.5, 5.6, 'liso', NEGRO);
  caja(18.0, 24.1, 5.2, B0, 5.2, 5.6, 'liso', MADERA);
  for (let k = 1; k < 4; k++){
    caja(18.0, 24.1, 5.2 + k * 0.3 - 0.02, 5.2 + k * 0.3 + 0.02, 5.17, 5.2, 'liso', MADERA2);
  }
  aviso('frente', 20.0, 23.2, 4.2, 5.1, 5.5, 'RV 314 4474791', {fondo: 0xdfe3ea, tinta: 0x2a56a0});
  aviso('frente', 20.0, 23.2, 3.72, 4.2, 5.5, 'ARRIENDA', {fondo: 0xb8463e, tinta: 0xffffff});

  // ===== BRICK END WALLS =====
  caja(0.03, 1.5, 0, 9.0, 4.13, 14, 'ladrillo', BRICK);
  caja(24.1, 25.37, 0, WTOP + 0.9, 4.13, 24, 'ladrillo', BRICK);
  caja(24.05, 25.4, WTOP + 0.9, WTOP + 1.0, 4.13, 24, 'concreto', CONC2);

  // ===== TOWER =====
  caja(T0, T1, B1 - 0.02, TOP, 0.1, 14, 'liso', NEGRO);
  techo(T0 + 0.2, T1 - 0.2, 0.3, 13.8, TOP + 0.02, 'concreto', ROOF);
  caja(T0, T1, TOP, TOP + 0.7, 0.1, 0.3, 'liso', NEGRO);
  caja(T0, T1, TOP, TOP + 0.7, 13.8, 14, 'liso', NEGRO);
  caja(T0, T0 + 0.2, TOP, TOP + 0.7, 0.3, 13.8, 'liso', NEGRO);
  caja(T1 - 0.2, T1, TOP, TOP + 0.7, 0.3, 13.8, 'liso', NEGRO);
  cortina('frente', T0, T1, 0.1, 10, B1, 9, 0.7, 2, [2, 7]);
  cortina('der', 0.1, 4.2, T1, 3, B1, 4, 0, 5, [1]);
  cortina('der', 0.1, 14, T1, 11, WTOP, 5, 0.7, 4, [3, 7]);
  cortina('izq', 0.1, 8, T0, 6, B1, 9, 0.7, 1, [2]);
  for (let j = 4; j < 9; j++){
    rejilla(4.4, 13.8, B1 + j * FH + 0.6, B1 + j * FH + 2.2, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 14, {vidrio: 0x3c424f, marco: 0x24252a, nx: 2});
    }, {margenX: 0.15, margenY: 0});
  }

  // rooftop logo with blue swoosh
  aviso('frente', 4.9, 13.9, TOP - 0.95, TOP + 0.6, -0.02, 'DigitalWare', {fondo: 0x20263a, tinta: 0xdfe3ea});
  const N = 10;
  for (let k = 0; k < N; k++){
    const f = (t) => {
      const x = 8.6 + 5.6 * t;
      const y = TOP + 0.55 + 0.75 * Math.sin(Math.PI * (0.05 + 0.8 * t));
      return [x, y, 0.08 + 0.34 * Math.sin(Math.PI * t) * 0.3];
    };
    const a = f(k / N), b = f((k + 1) / N);
    const ga = 0.08 + 0.3 * Math.sin(Math.PI * k / N), gb = 0.08 + 0.3 * Math.sin(Math.PI * (k + 1) / N);
    cuad([a[0], a[1] - ga, a[2]], [b[0], b[1] - gb, b[2]], b, a, 'liso', 0x24489a);
  }
  for (const x of [9.6, 11.4, 13.2]) caja(x, x + 0.08, TOP + 0.5, TOP + 1.05, 0.2, 0.28, 'metal', 0x50545c);

  // left brick shaft with narrow dark slit
  caja(2.3, T0 + 0.05, B1 - 0.02, TOP + 0.7, 8, 14, 'ladrillo', BRICK2);
  pano('frente', 3.0, 3.4, B1 + 2.4, TOP - 0.4, 7.97, 'vidrio', 0x232833);
  for (let j = 1; j < 9; j++){
    ventana('izq', 10.4, 11.6, B1 + j * FH + 0.6, B1 + j * FH + 2.0, 2.3, {vidrio: 0x3c424f, marco: 0x2a2a2e});
  }

  // main brick core, taller than the tower and overlapping the right wing
  caja(14.2, 22.8, WTOP - 0.02, 41.3, 14, 20, 'ladrillo', 0x94664e);
  caja(14.15, 22.85, 41.3, 41.45, 13.95, 20.05, 'concreto', CONC2);
  for (let j = 4; j < 10; j++){
    ventana('der', 16.6, 17.4, B1 + j * FH + 0.3, B1 + j * FH + 2.7, 22.8, {vidrio: 0x2b303b, marco: 0x3a3634});
  }

  // ===== RIGHT WING AND REAR BODY (4 floors) =====
  caja(T1, 24.1, B1 - 0.02, WTOP, 4.22, 24, 'liso', NEGRO);
  caja(T0, T1, B1 - 0.02, WTOP, 14, 24, 'ladrillo', BRICK2);
  techo(T1, 24.1, 4.4, 24, WTOP + 0.02, 'concreto', ROOF);
  techo(T0, T1, 14, 24, WTOP + 0.02, 'concreto', ROOF);
  caja(T1, 24.1, WTOP, WTOP + 0.6, 4.22, 4.42, 'liso', NEGRO);
  cortina('frente', T1 + 0.1, 24.1, 4.22, 6, B1, 4, 0.6, 6, [2]);
  baranda('frente', T1 + 0.1, 24.1, WTOP + 0.6, 4.32, {alto: 0.7, color: 0x9aa3a5, vidrio: 0x9fb0b4});
  aviso('frente', 20.3, 21.4, B1 + 2 * FH + 1.0, B1 + 2 * FH + 1.6, 4.12, 'SE ARRIENDA', {fondo: 0xd8d2d2, tinta: 0xa83a36});
  // rear parapet
  caja(T0, 24.1, WTOP, WTOP + 0.6, 23.8, 24, 'ladrillo', BRICK2);
  caja(T0, T0 + 0.2, WTOP, WTOP + 0.6, 14, 23.8, 'ladrillo', BRICK2);
  // roof plant
  caja(17.5, 20.5, WTOP, WTOP + 1.5, 21, 23, 'metal', 0x8d9194);
  caja(6.0, 9.0, TOP, TOP + 1.6, 9, 12, 'metal', 0x80858a);
  // rear and left windows
  for (let j = 0; j < 4; j++){
    const y = B1 + j * FH;
    rejilla(4.4, 23.7, y + 0.6, y + 2.2, 8, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 24, {vidrio: 0x3c424f, marco: 0x24252a, nx: 2});
    }, {margenX: 0.2, margenY: 0});
    rejilla(14.6, 23.6, y + 0.6, y + 2.2, 4, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, T0, {vidrio: 0x3c424f, marco: 0x24252a, nx: 2});
    }, {margenX: 0.25, margenY: 0});
  }
  rejilla(7.4, 16.1, 1.2, 3.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.85, {vidrio: 0x465058, marco: 0x24252a, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  rejilla(17, 25, 1.2, 3.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 37.1, {vidrio: 0x465058, marco: 0x24252a, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  rejilla(0.5, 6.5, 1.2, 3.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 46.0, {vidrio: 0x465058, marco: 0x24252a, nx: 2});
  }, {margenX: 0.3, margenY: 0});

  // ===== LEFT TERRACE =====
  baranda('frente', 1.5, T0 - 0.1, B1, 4.3, {alto: 1.0, color: 0x3a3b3f, cada: 0.2});
  caja(1.5, T0 - 0.1, B1 - 0.02, B1 + 1.7, 5.8, 8, 'liso', 0x2a2c31);
  ventana('frente', 1.5, T0 - 0.1, B1 + 0.05, B1 + 1.7, 5.8, {vidrio: 0x5a646c, marco: 0x2a2c31, nx: 4, ny: 2});
  inclinado(1.5, T0 - 0.1, B1 + 1.71, 5.8, B1 + 2.4, 8, 'vidrio', 0x59636b);
}
