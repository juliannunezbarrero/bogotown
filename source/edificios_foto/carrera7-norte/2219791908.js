export const medidas = { ancho: 13.3, fondo: 17.6, alto: 8.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- oblique facade lines ----------
  const zA = x => 1.2 - 0.3 * x;                          // white house, x 0..4
  const zB = x => 2.1 - (1.4 / 9.3) * (x - 4);            // restaurant + Lucky Five, x 4..13.3
  const zK = x => 16.6 + (0.9 / 13.3) * x;                // back
  const BL = 0xe9e8e4, NG = 0x2b2b30, ROJO = 0xc4232b, AMA = 0xf2b84b, VERDE = 0x4fae38;

  // ---------- helpers ----------
  const mapa = (f, off) => (u, v) => [u, v, f(u) - off];
  // oblique slab: o = outward offset of the front, i = offset of its rear
  const pr = (x0, x1, y0, y1, f, o, i, mat, col) => {
    const a = (x, y) => [x, y, f(x) - o], b = (x, y) => [x, y, f(x) - i];
    cuad(a(x0, y0), a(x1, y0), a(x1, y1), a(x0, y1), mat, col);
    cuad(b(x0, y0), a(x0, y0), a(x0, y1), b(x0, y1), mat, col);
    cuad(a(x1, y0), b(x1, y0), b(x1, y1), a(x1, y1), mat, col);
    cuad(a(x0, y1), a(x1, y1), b(x1, y1), b(x0, y1), mat, col);
    cuad(b(x0, y0), b(x1, y0), a(x1, y0), a(x0, y0), mat, col);
  };
  const bloque = (x0, x1, y0, y1, f, o, mat, col, colTecho) => {
    const a = (x, y) => [x, y, f(x) - o], b = (x, y) => [x, y, zK(x)];
    cuad(a(x0, y0), a(x1, y0), a(x1, y1), a(x0, y1), mat, col);
    cuad(b(x1, y0), b(x0, y0), b(x0, y1), b(x1, y1), mat, col);
    cuad(b(x0, y0), a(x0, y0), a(x0, y1), b(x0, y1), mat, col);
    cuad(a(x1, y0), b(x1, y0), b(x1, y1), a(x1, y1), mat, col);
    cuad(a(x0, y1), a(x1, y1), b(x1, y1), b(x0, y1), 'concreto', colTecho);
    cuad(b(x0, y0), b(x1, y0), a(x1, y0), a(x0, y0), mat, col);
  };
  const rect = (m, u0, u1, v0, v1, mat, col) =>
    cuad(m(u0, v0), m(u1, v0), m(u1, v1), m(u0, v1), mat, col);
  const linea = (m, ua, va, ub, vb, t, mat, col) => {
    const du = ub - ua, dv = vb - va, l = Math.sqrt(du * du + dv * dv);
    if (l < 1e-6) return;
    const eu = du / l * t / 2, ev = dv / l * t / 2;
    cuad(m(ua - eu - ev, va - ev + eu), m(ua - eu + ev, va - ev - eu),
         m(ub + eu + ev, vb + ev - eu), m(ub + eu - ev, vb + ev + eu), mat, col);
  };
  const marco = (m, u0, u1, v0, v1, t, mat, col) => {
    rect(m, u0, u1, v0, v0 + t, mat, col);
    rect(m, u0, u1, v1 - t, v1, mat, col);
    rect(m, u0, u0 + t, v0 + t, v1 - t, mat, col);
    rect(m, u1 - t, u1, v0 + t, v1 - t, mat, col);
  };
  const disco = (m, u, v, ru, rv, n, col) => {
    const p = k => m(u + ru * Math.cos(k * Math.PI / n), v + rv * Math.sin(k * Math.PI / n));
    for (let k = 0; k < 2 * n; k += 2) cuad(m(u, v), p(k), p(k + 1), p(k + 2), 'liso', col);
  };
  // oblique window: glass, frame and mullions
  const vent = (x0, x1, y0, y1, f, o, vid, mc, nx, ny, g) => {
    rect(mapa(f, o), x0, x1, y0, y1, 'vidrio', vid);
    const s = f === zK ? -0.05 : 0.05;
    for (let i = 0; i <= nx; i++) {
      const c = x0 + (x1 - x0 - g) * i / nx;
      pr(c, c + g, y0, y1, f, o + s, o, 'metal', mc);
    }
    for (let j = 0; j <= ny; j++) {
      const c = y0 + (y1 - y0 - g) * j / ny;
      pr(x0, x1, c, c + g, f, o + s * 0.9, o, 'metal', mc);
    }
  };
  // stroke font on a 4 x 6 grid
  const F = {
    A: '002640 1232', B: '00063645443303 3342413000', C: '4536160501103041', D: '00062644422000',
    E: '46060040 0333', F: '460600 0333', G: '45361605011030414323', H: '0006 4046 0343', I: '0006',
    J: '4641301001', K: '0006 460340', L: '060040', M: '0006234640', N: '00064046',
    O: '103041453616050110', P: '00063645443303', R: '00063645443303 2340',
    S: '453616050413334241301001', T: '0646 2620', U: '060110304146', V: '062046',
    Y: '062346 2320', Z: '06460040',
    a: '143443401001021242', b: '06003041433404', d: '46401001031444', e: '024243341403011040',
    h: '0006 0314344340', j: '24211000 2526', l: '0006', n: '0004 0314344340', o: '103041433414030110',
    p: '00043443423101', r: '0004 031434', s: '4414031232413000', t: '16112030 0434',
    u: '0401103041 4440',
    '0': '103041453616050110', '1': '152620', '2': '05163645440040', '3': '05163645443313 334241301001',
    '4': '30360242', '5': '460603334241301001', '6': '3616050110304142331302', '7': '064610',
    '8': '13334241301001021304051636454433', '%': '0046 0506 4041'
  };
  const texto = (m, s, u0, u1, v0, v1, t, col) => {
    const an = [];
    let W = -1.6;
    for (const c of s) {
      let mx = 2;
      if (F[c]) {
        mx = 0;
        for (const q of F[c].split(' ')) for (let i = 0; i < q.length; i += 2) mx = Math.max(mx, +q[i]);
      }
      an.push(mx); W += mx + 1.6;
    }
    const su = (u1 - u0) / W, sv = (v1 - v0) / 6;
    let u = u0;
    for (let k = 0; k < s.length; k++) {
      if (F[s[k]]) for (const q of F[s[k]].split(' '))
        for (let i = 0; i + 3 < q.length; i += 2)
          linea(m, u + q[i] * su, v0 + q[i + 1] * sv, u + q[i + 2] * su, v0 + q[i + 3] * sv, t, 'liso', col);
      u += (an[k] + 1.6) * su;
    }
  };

  // ================= MASSING =================
  bloque(0.08, 4, 0, 6, zA, -0.3, 'liso', 0xdcdad4, 0x8b8882);
  bloque(4, 7.9, 0, 7, zB, -0.4, 'liso', 0x3a3a3f, 0x85837e);
  bloque(7.9, 13.3, 2.9, 7.3, zB, -0.3, 'liso', 0xdedcd6, 0x8e8c87);
  bloque(7.9, 13.3, 0, 2.9, zB, -1.8, 'liso', 0x55524d, 0x55524d);

  // ================= WHITE HOUSE (x 0..4) =================
  const A1 = 3.98;
  pr(0.08, A1, 5.55, 7.2, zA, 0, -0.3, 'liso', 0xf0efec);
  pr(0.08, 1.2, 0, 5.55, zA, -0.06, -0.3, 'liso', BL);
  pr(2.95, A1, 2.5, 5.55, zA, 0, -0.3, 'liso', 0xf0efec);
  pr(3.2, A1, 0, 2.5, zA, -0.06, -0.3, 'liso', BL);
  pr(1.2, 2.95, 2.5, 3.0, zA, -0.06, -0.3, 'liso', BL);
  pr(1.2, 3.2, 2.35, 2.5, zA, -0.06, -0.3, 'liso', BL);
  pr(1.2, 2.95, 5.4, 5.55, zA, -0.06, -0.3, 'liso', BL);
  pr(0.08, A1, 2.55, 2.8, zA, 0.35, -0.1, 'liso', 0xf2f1ee);
  pr(0.08, A1, 2.5, 2.55, zA, 0.3, -0.1, 'liso', 0x9b9994);
  // barred window
  vent(1.2, 2.95, 3.0, 5.4, zA, -0.24, 0x4a5257, 0xd8d8d4, 2, 1, 0.06);
  const mr = mapa(zA, -0.1);
  marco(mr, 1.2, 2.95, 3.0, 5.4, 0.05, 'metal', 0xe6e5e0);
  for (let i = 1; i < 11; i++) {
    const x = 1.2 + 1.75 * i / 11;
    linea(mr, x, 3.03, x, 5.37, 0.028, 'metal', 0xe6e5e0);
  }
  for (let i = 0; i < 11; i++) for (let j = 0; j < 4; j++) {
    const x = 1.2 + 1.75 * i / 11, y = 3.3 + j * 0.56 + (i % 3) * 0.16;
    linea(mr, x, y, x + 1.75 / 11, y, 0.026, 'metal', 0xe6e5e0);
  }
  // roller door
  rect(mapa(zA, -0.27), 1.2, 3.2, 0, 2.35, 'metal', 0x55565a);
  for (let j = 0; j < 15; j++)
    rect(mapa(zA, -0.25), 1.24, 3.16, 0.08 + j * 0.15, 0.17 + j * 0.15, 'metal', 0x6b6c70);
  // round projecting sign
  caja(0.28, 0.32, 3.42, 3.47, 0.1, 1.3, 'metal', 0x2a2a2a);
  caja(0.28, 0.32, 2.98, 3.44, 0.48, 0.52, 'metal', 0x2a2a2a);
  for (const x of [0.27, 0.33]) {
    const m = (u, v) => [x, v, u];
    const n = (u, v) => [x + (x > 0.3 ? 0.015 : -0.015), v, u];
    disco(m, 0.5, 3.08, 0.4, 0.36, 8, 0x26282a);
    disco(n, 0.5, 3.08, 0.31, 0.2, 8, 0xc9b98a);
  }
  // charcoal right flank with meter cabinet
  pano('der', 0.02, 2.1, 0, 6.05, 4, 'liso', NG);
  pano('der', 0.02, 0.32, 6.05, 7.2, 4, 'liso', 0x3a3a3f);
  caja(4, 4.1, 1.0, 2.35, 0.75, 1.65, 'metal', 0x8b8c8a);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++)
    pano('der', 0.81 + i * 0.28, 1.03 + i * 0.28, 1.07 + j * 0.31, 1.31 + j * 0.31, 4.115, 'liso', (i + j) % 2 ? 0x3c3d3e : 0xb9b9b4);
  // left flank: raised wall with green band
  caja(0.08, 0.28, 6, 7.2, 1.45, 6.4, 'liso', 0xe4e3de);
  pano('izq', 1.2, 6.4, 5.5, 7.2, 0.06, 'liso', VERDE);
  ventana('izq', 1.9, 3.7, 1.1, 2.4, 0.08, {vidrio: 0x3a4145, marco: 0xd5d5d0, saliente: 0.05, nx: 6, ny: 4});
  caja(0.02, 0.1, 3.45, 3.52, 1.5, 4.2, 'metal', 0xb9b8b3);
  caja(0.02, 0.1, 0, 0.35, 1.3, 6.4, 'liso', 0xa9a7a1);
  // corrugated lean-to roof
  cuad([0.28, 6.5, 1.45], [4, 6.05, 0.3], [4, 6.05, 16.8], [0.28, 6.5, 16.6], 'concreto', 0x77706a);
  cuad([0.28, 6, 16.6], [4, 6, 16.85], [4, 6.05, 16.85], [0.28, 6.5, 16.6], 'liso', 0xb5b2ab);
  cuad([0.28, 6, 1.6], [0.28, 6, 16.6], [0.28, 6.5, 16.6], [0.28, 6.5, 1.6], 'liso', 0xb5b2ab);
  for (let k = 0; k < 38; k++) {
    const z = 1.7 + k * 0.39;
    cuad([0.28, 6.52, z], [4, 6.08, z], [4, 6.08, z + 0.15], [0.28, 6.52, z + 0.15], 'concreto', 0x918a83);
  }

  // ================= EL SANTANDEREANO (x 4..7.9) =================
  pr(4, 7.9, 3.25, 7.8, zB, 0, -0.4, 'liso', NG);
  pr(4, 7.9, 7.74, 7.82, zB, 0.05, -0.42, 'metal', 0x47474c);
  pr(4, 4.25, 0, 3.25, zB, 0, -0.4, 'liso', NG);
  pr(7.66, 7.9, 0, 3.25, zB, 0.04, -0.4, 'metal', 0x9a9b9c);
  // glazed doors
  vent(4.25, 7.66, 0.05, 3.25, zB, -0.2, 0x39434a, 0x2c2d30, 4, 1, 0.07);
  pr(4.25, 7.66, 2.5, 2.58, zB, -0.14, -0.2, 'metal', 0x2c2d30);
  pr(4.25, 7.66, 0, 0.1, zB, -0.1, -0.4, 'concreto', 0x77746e);
  for (let i = 0; i < 4; i++) {
    const x = 4.4 + i * 0.84;
    rect(mapa(zB, -0.18), x, x + 0.58, 1.18, 1.22, 'liso', 0xc9cccc);
    rect(mapa(zB, -0.18), x, x + 0.58, 1.3, 1.33, 'liso', 0xc9cccc);
  }
  for (const x of [5.82, 6.06]) pr(x, x + 0.04, 0.85, 1.55, zB, -0.1, -0.2, 'metal', 0xd2d4d5);
  // sign
  pr(4.5, 7.15, 5.95, 7.42, zB, 0.1, 0, 'liso', 0x1d1c20);
  const ms = mapa(zB, 0.12);
  marco(ms, 4.5, 7.15, 5.95, 7.42, 0.055, 'liso', 0xe0303a);
  texto(ms, 'El', 4.72, 5.12, 6.86, 7.26, 0.07, 0xe8343e);
  texto(ms, 'Santandereano', 4.66, 7.0, 6.3, 6.74, 0.06, 0xe8343e);
  texto(ms, 'RESTAURANTE PARRILLA COMIDA COLOMBIANA', 4.62, 7.02, 6.09, 6.17, 0.014, 0xf2f2f2);
  linea(ms, 5.45, 7.2, 6.2, 7.2, 0.045, 'liso', 0xe8343e);
  for (let k = -1; k < 2; k++) linea(ms, 6.22, 7.2 + k * 0.05, 6.75, 7.2 + k * 0.05, 0.025, 'liso', 0xe8343e);
  linea(ms, 5.45, 6.95, 6.1, 6.95, 0.045, 'liso', 0xe8343e);
  linea(ms, 6.1, 6.96, 6.75, 6.98, 0.1, 'liso', 0xe8343e);
  // red awning
  const T0 = 4.02, T1 = 7.35, S = 1.3;
  const w = (x, y) => [x, y, zB(x)], q = (x, y) => [x, y, zB(x) - S];
  cuad(w(T0, 5.3), w(T1, 5.3), q(T1, 3.85), q(T0, 3.85), 'liso', 0xcf2a33);
  cuad(q(T0, 3.3), q(T1, 3.3), q(T1, 3.85), q(T0, 3.85), 'liso', 0xb81f29);
  for (const x of [T0, T1]) cuad(w(x, 3.3), q(x, 3.3), q(x, 3.85), w(x, 5.3), 'liso', 0xb01e28);
  const mv = mapa(zB, S + 0.02);
  texto(mv, 'DOMICILIOS', 4.2, 5.2, 3.6, 3.76, 0.03, 0xf0c040);
  texto(mv, 'SERVICIO A LA MESA', 4.2, 5.2, 3.42, 3.5, 0.015, 0xf0c040);
  texto(mv, '321 2278808', 5.5, 7.1, 3.62, 3.79, 0.032, 0xffffff);
  texto(mv, '601 4581623', 5.5, 7.1, 3.37, 3.54, 0.036, 0xffffff);
  const mf = (u, v) => [T1 + 0.015, v, zB(T1) - S + u];
  [['CARNES', 0.72, 1.22, 4.36], ['PESCADOS', 0.62, 1.22, 4.17], ['POLLO', 0.72, 1.12, 3.98],
   ['SOPAS', 0.72, 1.12, 3.79], ['PLATOS ESPECIALES', 0.12, 1.24, 3.6], ['ALMUERZOS', 0.4, 1.22, 3.41]]
    .forEach(t => texto(mf, t[0], t[1], t[2], t[3], t[3] + 0.11, 0.02, 0xf0b9b0));

  // ================= WHITE PIER + LUCKY FIVE (x 7.9..13.3) =================
  pr(7.9, 8.85, 2.9, 7.9, zB, 0, -0.3, 'liso', 0xeceae6);
  pr(8.85, 13.3, 2.9, 8.45, zB, 0, -0.3, 'liso', 0xe6e4df);
  pr(8.25, 8.5, 4.55, 4.85, zB, 0.16, 0, 'metal', 0x77787a);
  rect(mapa(zB, 0.175), 8.29, 8.46, 4.6, 4.8, 'vidrio', 0xc8d0d2);

  // projecting "24 horas" light box
  const hz0 = 0.3, hz1 = 1.6;
  caja(7.5, 7.78, 4.4, 6.2, hz0, hz1, 'metal', 0xb9bbbd);
  for (const lado of [1, -1]) {
    const px = lado > 0 ? 7.78 : 7.5;
    const cap = d => (u, v) => [px + lado * d, v, lado > 0 ? hz0 + u : hz1 - u];
    rect(cap(0.015), 0.06, 1.24, 4.46, 6.14, 'liso', AMA);
    const m2 = cap(0.03);
    cuad(m2(0.06, 5.5), m2(0.06, 5.95), m2(0.5, 6.14), m2(0.95, 6.14), 'liso', ROJO);
    cuad(m2(0.06, 4.6), m2(0.06, 5.05), m2(1.24, 5.95), m2(1.24, 5.5), 'liso', ROJO);
    cuad(m2(0.4, 4.46), m2(0.95, 4.46), m2(1.24, 4.68), m2(1.24, 5.1), 'liso', ROJO);
    disco(cap(0.045), 0.65, 5.3, 0.5, 0.56, 10, ROJO);
    disco(cap(0.06), 0.65, 5.3, 0.45, 0.51, 10, 0xf7efe6);
    texto(cap(0.075), '24', 0.36, 0.94, 5.2, 5.62, 0.085, ROJO);
    texto(cap(0.075), 'horas', 0.4, 0.9, 4.95, 5.12, 0.03, ROJO);
  }
  caja(7.6, 7.68, 6.2, 6.26, 0.9, 1.75, 'metal', 0x5b5c5e);

  // printed glazed panel
  const L0 = 8.87, L1 = 13.2, P0 = 4.08, P1 = 6.88;
  pr(L0, L1, P0, P1, zB, 0.06, 0, 'metal', 0x1a2320);
  rect(mapa(zB, 0.075), L0, L1, P0, P1, 'vidrio', 0x101c17);
  const mg = mapa(zB, 0.09), mh = mapa(zB, 0.105);
  const cx = (L0 + L1) / 2, cy = 5.46;
  for (const k of [0.94, 0.8, 0.66, 0.52, 0.4]) {
    const hx = 2.1 * k, hy = 1.36 * k;
    marco(mg, cx - hx, cx + hx, cy - hy, cy + hy, 0.085 * k + 0.02, 'liso', 0x3f9a4c);
    marco(mh, cx - hx + 0.03, cx + hx - 0.03, cy - hy + 0.03, cy + hy - 0.03, 0.035 * k + 0.01, 'liso', 0xa8f0a4);
  }
  for (const r of [[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0.35], [1, 0.35], [-1, -0.35], [1, -0.35], [-0.4, 1], [0.4, 1], [-0.4, -1], [0.4, -1]])
    linea(mg, cx + r[0] * 0.6, cy + r[1] * 0.4, cx + r[0] * 2.12, cy + r[1] * 1.36, 0.016, 'liso', 0x8fc797);
  for (let k = 0; k < 26; k++) {
    const u = L0 + 0.12 + ((k * 1.37) % 4.05), v = P0 + 0.1 + ((k * 0.83) % 2.6);
    rect(mg, u, u + 0.03, v, v + 0.03, 'liso', 0xe8fff0);
  }
  for (const x of [L0, 10.27, 11.72, L1 - 0.06]) pr(x, x + 0.06, P0, 7.2, zB, 0.13, 0, 'metal', 0xe3e5e4);
  pr(L0, L1, P0 - 0.06, P0, zB, 0.13, 0, 'metal', 0xd5d7d6);
  // leprechaun medallion
  const D = k => mapa(zB, 0.145 + k * 0.012);
  disco(D(0), cx, cy, 0.72, 0.72, 12, 0x8ccf83);
  disco(D(1), cx, cy, 0.66, 0.66, 12, 0xdcebd4);
  disco(D(2), cx, cy, 0.5, 0.5, 12, 0x9ed394);
  disco(D(3), cx, cy - 0.08, 0.31, 0.33, 8, 0xc8622a);
  disco(D(4), cx, cy + 0.03, 0.2, 0.17, 8, 0xe9b48c);
  rect(D(5), cx - 0.15, cx + 0.15, cy - 0.08, cy - 0.03, 'liso', 0xb5521f);
  rect(D(5), cx - 0.1, cx - 0.05, cy + 0.05, cy + 0.1, 'liso', 0x202020);
  rect(D(5), cx + 0.05, cx + 0.1, cy + 0.05, cy + 0.1, 'liso', 0x202020);
  rect(D(5), cx - 0.4, cx + 0.4, cy + 0.14, cy + 0.21, 'liso', 0x2c7a35);
  cuad(D(5)(cx - 0.24, cy + 0.2), D(5)(cx + 0.24, cy + 0.2), D(5)(cx + 0.29, cy + 0.54), D(5)(cx - 0.29, cy + 0.54), 'liso', 0x35923f);
  rect(D(6), cx - 0.25, cx + 0.25, cy + 0.21, cy + 0.29, 'liso', 0x1d2a1f);
  rect(D(7), cx - 0.06, cx + 0.06, cy + 0.2, cy + 0.3, 'liso', 0xe2b93b);
  texto(D(6), 'LUCKY FIVE', cx - 0.66, cx + 0.66, cy - 0.44, cy - 0.22, 0.085, 0x16301c);
  texto(D(7), 'LUCKY FIVE', cx - 0.66, cx + 0.66, cy - 0.44, cy - 0.22, 0.042, 0xffffff);

  // louvres
  rect(mapa(zB, 0.03), L0, L1, 6.88, 7.2, 'metal', 0x6c6f73);
  for (let j = 0; j < 5; j++) pr(L0, L1, 6.9 + j * 0.06, 6.93 + j * 0.06, zB, 0.09, 0, 'metal', 0xc3c6c9);
  // top charcoal fascia
  pr(8.85, 13.2, 7.2, 8.5, zB, 0.2, -0.3, 'liso', 0x37383e);
  pr(13.2, 13.3, 7.2, 8.53, zB, 0.2, -0.3, 'liso', 0xeeece8);
  pr(8.85, 13.2, 8.49, 8.53, zB, 0.22, -0.3, 'metal', 0x55565b);
  const t1 = mapa(zB, 0.22), t2 = mapa(zB, 0.27), t3 = mapa(zB, 0.285);
  for (const s of [['LUCKY', 9.35, 10.72], ['FIVE', 11.72, 12.72]]) {
    texto(t1, s[0], s[1] + 0.03, s[2] + 0.03, 7.57, 8.05, 0.15, 0x8f8a7c);
    texto(t2, s[0], s[1], s[2], 7.6, 8.08, 0.125, 0xf6f3ea);
  }
  // cannabis leaf
  const hoja = (m, e, col) => {
    const hx = 11.2, hy = 7.68;
    for (const h of [[90, 0.52], [58, 0.46], [122, 0.46], [26, 0.36], [154, 0.36], [-8, 0.22], [188, 0.22]]) {
      const a = h[0] * Math.PI / 180, l = h[1] + e, c = Math.cos(a), s = Math.sin(a), g = 0.06 + e;
      cuad(m(hx - c * e, hy - s * e), m(hx + c * l * 0.5 - s * g, hy + s * l * 0.5 + c * g),
           m(hx + c * l, hy + s * l), m(hx + c * l * 0.5 + s * g, hy + s * l * 0.5 - c * g), 'liso', col);
    }
    linea(m, hx, hy, hx + 0.02, hy - 0.16, 0.03 + e, 'liso', col);
  };
  hoja(t2, 0.035, 0xf2f5ec);
  hoja(t3, 0, 0x3fa24a);

  // ================= LA REBAJA PLUS sign =================
  const R0 = 7.3, R1 = 13.28, Y0 = 2.95, Y1 = 4.0;
  pr(R0, R1, Y0, Y1, zB, 0.32, 0, 'liso', AMA);
  const r1 = mapa(zB, 0.335), r2 = mapa(zB, 0.35), r3 = mapa(zB, 0.365);
  rect(r1, 8.3, 12.2, Y0 + 0.03, Y1 - 0.03, 'liso', 0xf6cf83);
  for (const x of [7.32, 7.98, 11.72, 12.3])
    cuad(r1(x, Y0), r1(x + 0.34, Y0), r1(x + 0.86, Y1), r1(x + 0.52, Y1), 'liso', 0xd42f2c);
  cuad(r1(12.88, Y0), r1(13.22, Y0), r1(13.27, 3.05), r1(13.27, 3.74), 'liso', 0xd42f2c);
  texto(r2, 'la rebaja', 8.35, 10.62, 3.3, 3.86, 0.17, 0xfff6ea);
  texto(r3, 'la rebaja', 8.35, 10.62, 3.3, 3.86, 0.095, 0xd3222a);
  texto(r2, 'plus', 10.92, 12.08, 3.3, 3.86, 0.13, 0xfff6ea);
  texto(r3, 'plus', 10.92, 12.08, 3.3, 3.86, 0.06, 0x2a2628);
  texto(r3, 'MINIMARKET DROGUERIA', 8.35, 12.1, 3.05, 3.17, 0.028, 0x2a2628);

  // ================= SHOP GROUND FLOOR =================
  pr(7.9, 8.05, 0, 2.9, zB, 0, -1.8, 'liso', 0xe8e6e1);
  pr(12.6, 13.3, 0, 2.9, zB, 0, -1.8, 'liso', 0xe8e6e1);
  pr(8.05, 12.6, 2.72, 2.9, zB, -0.02, -0.3, 'metal', 0xb9bab8);
  pr(8.05, 12.6, 0, 0.08, zB, 0, -1.8, 'concreto', 0xaaa59c);
  // promo panel on the left
  pr(8.05, 9.4, 0.08, 2.72, zB, -0.08, -0.25, 'liso', 0xe9e4de);
  const mp = mapa(zB, -0.06), mq = mapa(zB, -0.045);
  rect(mp, 8.12, 9.33, 2.5, 2.66, 'liso', 0xf0a63a);
  for (let i = 0; i < 7; i++)
    cuad(mq(8.14 + i * 0.17, 2.5), mq(8.21 + i * 0.17, 2.5), mq(8.27 + i * 0.17, 2.66), mq(8.2 + i * 0.17, 2.66), 'liso', 0x3a3030);
  rect(mp, 8.12, 9.33, 1.98, 2.48, 'liso', 0xd8493f);
  texto(mq, 'Aprovecha', 8.17, 8.7, 2.27, 2.38, 0.02, 0xffffff);
  texto(mq, 'nuestros', 8.17, 8.7, 2.1, 2.21, 0.02, 0xffffff);
  texto(mq, '30%', 8.8, 9.28, 2.1, 2.38, 0.05, 0xffffff);
  [0xf3d9d2, 0xe2655a, 0xf5efe8, 0x8ec6d8, 0xe8857a, 0x8a6fb0, 0xf1ece6, 0xd9564c]
    .forEach((c, i) => rect(mp, 8.12, 9.33, 1.75 - i * 0.22, 1.95 - i * 0.22, 'liso', c));
  texto(mq, 'REGALOS DEL MES', 8.2, 9.2, 0.7, 0.8, 0.02, 0xffffff);
  // recessed entrance: shelves and counter
  const me = mapa(zB, -1.77);
  rect(me, 9.4, 12.6, 0.08, 2.88, 'liso', 0x4a4540);
  const pal = [0xd9c27a, 0xb8443c, 0xe6e2da, 0x4f7fa8, 0x7ca35a, 0xe08a3c];
  for (let j = 0; j < 5; j++) {
    pr(9.5, 12.5, 0.45 + j * 0.45, 0.49 + j * 0.45, zB, -1.5, -1.8, 'liso', 0xd8d5ce);
    for (let i = 0; i < 14; i++)
      rect(mapa(zB, -1.6), 9.55 + i * 0.21, 9.71 + i * 0.21, 0.49 + j * 0.45, 0.74 + j * 0.45 + (i % 3) * 0.04, 'liso', pal[(i * 2 + j) % 6]);
  }
  pr(9.4, 10.5, 0.08, 1.0, zB, -0.95, -1.3, 'liso', 0xc93a35);
  pr(9.4, 10.55, 1.0, 1.06, zB, -0.9, -1.35, 'liso', 0xe9e6df);
  pr(9.4, 9.46, 0.08, 2.72, zB, -0.05, -0.3, 'metal', 0xc4c6c6);
  // shop window on the right
  vent(11.4, 12.6, 0.3, 2.72, zB, -0.15, 0x5a6a70, 0xc4c6c6, 2, 1, 0.06);
  pr(11.4, 12.6, 0.08, 0.3, zB, -0.08, -0.25, 'liso', 0xdedcd6);
  pr(11.46, 12.54, 1.42, 1.48, zB, -0.09, -0.15, 'metal', 0xc4c6c6);
  const mo = mapa(zB, -0.08), mo2 = mapa(zB, -0.065);
  rect(mo, 11.48, 12.54, 2.38, 2.64, 'liso', 0x1c2b4a);
  texto(mo2, 'OPTIMAPARA', 11.54, 12.48, 2.44, 2.58, 0.024, 0x57a8f0);
  rect(mo, 11.48, 11.94, 0.42, 1.38, 'liso', 0x5fae58);
  texto(mo2, '20%', 11.53, 11.89, 0.85, 1.1, 0.045, 0xf5e65a);
  rect(mo, 12.02, 12.52, 0.42, 1.38, 'liso', 0xeceae6);
  rect(mo2, 12.08, 12.46, 0.95, 1.3, 'liso', 0xd9b7a8);
  rect(mo2, 12.08, 12.3, 0.55, 0.8, 'liso', 0xcf4138);
  rect(mo, 11.5, 11.86, 1.75, 2.2, 'liso', 0xf3e6cf);
  disco(mo2, 11.68, 1.98, 0.13, 0.13, 6, ROJO);

  // ================= ROOF =================
  caja(4, 4.15, 7, 7.3, 2.6, 16.8, 'liso', 0xc9c6bf);
  caja(7.82, 7.98, 7, 7.6, 2.1, 17.0, 'liso', 0xd2cfc8);
  caja(13.14, 13.3, 7.3, 7.6, 1.1, 17.4, 'liso', 0xd2cfc8);
  pr(4, 7.9, 7, 7.3, zK, 0.15, 0, 'liso', 0xc9c6bf);
  pr(7.9, 13.3, 7.3, 7.6, zK, 0.15, 0, 'liso', 0xc9c6bf);
  // rear faces of the front parapets come from roof-side skins
  cuad([4, 7, 2.5], [7.9, 7, 1.914], [7.9, 7.82, 1.914], [4, 7.82, 2.5], 'liso', 0xb9b6af);
  cuad([7.9, 7.3, 1.815], [8.85, 7.3, 1.672], [8.85, 7.9, 1.672], [7.9, 7.9, 1.815], 'liso', 0xc9c6bf);
  cuad([8.85, 7.3, 1.672], [13.3, 7.3, 1.002], [13.3, 8.53, 1.002], [8.85, 8.53, 1.672], 'liso', 0xb9b6af);
  cuad([0.08, 6, 1.478], [3.98, 6, 0.308], [3.98, 7.2, 0.308], [0.08, 7.2, 1.478], 'liso', 0xcfccc5);
  for (let i = 0; i < 3; i++) {
    caja(5.2, 6.7, 7, 7.2, 5 + i * 3.6, 6.8 + i * 3.6, 'metal', 0x9a9c9c);
    techo(5.28, 6.62, 5.08 + i * 3.6, 6.72 + i * 3.6, 7.22, 'vidrio', 0x7d8f98);
  }
  caja(9.2, 10.6, 7.3, 7.5, 12.4, 13.8, 'concreto', 0x9c9890);
  caja(9.35, 10.45, 7.5, 8.4, 12.55, 13.65, 'liso', 0x2f3338);
  caja(11.2, 12.3, 7.3, 8.0, 7.0, 7.9, 'metal', 0xb5b8b9);

  // ================= BACK =================
  vent(0.9, 2.9, 3.5, 4.8, zK, 0, 0x55646c, 0xd5d5d0, 2, 1, 0.06);
  vent(4.8, 7.1, 4.2, 5.6, zK, 0, 0x55646c, 0x3a3a3e, 3, 1, 0.06);
  vent(8.6, 10.3, 4.3, 5.7, zK, 0, 0x55646c, 0xd5d5d0, 2, 1, 0.06);
  vent(11.0, 12.7, 4.3, 5.7, zK, 0, 0x55646c, 0xd5d5d0, 2, 1, 0.06);
  vent(8.8, 10.4, 1.2, 2.4, zK, 0, 0x55646c, 0xd5d5d0, 2, 1, 0.06);
  pr(1.3, 2.3, 0, 2.2, zK, -0.05, 0, 'metal', 0x5c5e61);
  pr(5.4, 6.4, 0, 2.2, zK, -0.05, 0, 'metal', 0x6b6d70);
}
