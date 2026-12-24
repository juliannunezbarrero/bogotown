export const medidas = { ancho: 33.8, fondo: 15.1, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const V = 0x1f5c40, VO = 0x17452f, VC = 0x2b6b4c, B = 0xe4e0d8, OSC = 0x18201d;
  const GRIS = 0x77756c, GRISO = 0x5f5e57;
  const TEJAS = [0x9a4e38, 0x874231, 0xa65e45, 0x75392c, 0x93543f];
  const X0 = 1, X1 = 14.4, Z0 = 1.2, Z1 = 11.2, YE = 8.4;

  // box attached to a wall face, projecting "s" metres
  const bx = (cara, a0, a1, y0, y1, p, s, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, 'liso', col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, 'liso', col);
    else if (cara === 'izq') caja(p - s, p + 0.02, y0, y1, a0, a1, 'liso', col);
    else caja(p - 0.02, p + s, y0, y1, a0, a1, 'liso', col);
  };
  const tri = (a, b, c, mat, col) => {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    cuad(m, b, c, a, mat, col);
  };
  // green surround with ears, keystone and sill
  const marco = (cara, c, w, y0, y1, p, alfeizar) => {
    const h = w / 2;
    bx(cara, c - h - 0.12, c - h, y0, y1, p, 0.1, V);
    bx(cara, c + h, c + h + 0.12, y0, y1, p, 0.1, V);
    const ye = y1 - (y1 - y0) * 0.42;
    bx(cara, c - h - 0.3, c - h - 0.1, ye, y1, p, 0.12, V);
    bx(cara, c + h + 0.1, c + h + 0.3, ye, y1, p, 0.12, V);
    bx(cara, c - h - 0.3, c + h + 0.3, y1, y1 + 0.2, p, 0.12, V);
    bx(cara, c - 0.14, c + 0.14, y1 + 0.02, y1 + 0.36, p, 0.17, V);
    if (alfeizar) bx(cara, c - h - 0.38, c + h + 0.38, y0 - 0.13, y0, p, 0.2, V);
  };
  // two glazed leaves with solid lower panels
  const puertaVentana = (cara, c, w, y0, y1, p) => {
    const h = w / 2, yp = y0 + (y1 - y0) * 0.27;
    bx(cara, c - h, c + h, y0, yp, p, 0.05, VC);
    for (const s of [-1, 1]) {
      const a = s < 0 ? c - h : c, b = s < 0 ? c : c + h;
      bx(cara, a + 0.12, b - 0.12, y0 + 0.12, yp - 0.1, p, 0.075, V);
      ventana(cara, a, b, yp, y1, p, {vidrio: 0x5d7470, marco: VC, grosor: 0.1, saliente: 0.05, nx: 2, ny: 5});
    }
    marco(cara, c, w, y0, y1, p, true);
  };
  // clay barrel tiles: raised ribs; lim(x) = fraction of the slope covered
  const tejas = (x0, x1, n, filas, yA, zA, yB, zB, r, lim) => {
    const d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d, b = a + d, m = (a + b) / 2;
      const t = lim ? lim(m) : 1;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = Math.min((j + 1) / filas, t);
        if (t1 - t0 < 0.03) continue;
        const ya = yA + (yB - yA) * t0, yb = yA + (yB - yA) * t1;
        const za = zA + (zB - zA) * t0, zb = zA + (zB - zA) * t1;
        const col = TEJAS[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
        cuad([a, ya + 0.02, za], [m, ya + r + 0.03, za], [m, yb + r, zb], [a, yb + 0.01, zb], 'liso', col);
        cuad([m, ya + r + 0.03, za], [b, ya + 0.02, za], [b, yb + 0.01, zb], [m, yb + r, zb], 'liso', col);
      }
    }
  };

  // ---------- Main two-storey block ----------
  caja(X0, X1, 0, YE, Z0, Z1, 'liso', B);

  // quoins at the four corners
  for (const izq of [true, false]) for (const fr of [true, false]) {
    const q = (w, y0, y1, s) => {
      const a = izq ? X0 - s : X1 - w, b = izq ? X0 + w : X1 + s;
      const c = fr ? Z0 - s : Z1 - w, d = fr ? Z0 + w : Z1 + s;
      caja(a, b, y0, y1, c, d, 'concreto', V);
    };
    q(0.48, 0, 8.3, 0.05);
    for (let k = 0; k < 8; k++) q(0.82, k * 1.03 + 0.12, k * 1.03 + 0.68, 0.09);
  }

  // upper storey windows
  const ejes = [3.4, 7.6, 11.8];
  for (const c of ejes) puertaVentana('frente', c, 1.3, 5.42, 7.72, Z0);
  for (const c of ejes) puertaVentana('fondo', c, 1.3, 5.42, 7.72, Z1);
  for (const c of [4.2, 8.2]) {
    puertaVentana('izq', c, 1.3, 5.42, 7.72, X0);
    puertaVentana('der', c, 1.3, 5.42, 7.72, X1);
    puertaVentana('izq', c, 1.3, 0.95, 3.0, X0);
  }

  // ground floor: door, window, door
  const puerta = (cara, c, p) => {
    const w = 1.7, h = w / 2;
    pano(cara, c - h, c + h, 0, 3.05, cara === 'frente' ? p - 0.02 : p + 0.02, 'liso', OSC);
    bx(cara, c - h, c - 0.05, 0, 2.5, p, 0.08, VC);
    bx(cara, c - h + 0.13, c - 0.18, 0.2, 1.05, p, 0.11, V);
    bx(cara, c - h + 0.13, c - 0.18, 1.25, 2.35, p, 0.11, V);
    bx(cara, c - h, c + h, 2.45, 2.55, p, 0.09, V);
    ventana(cara, c - h, c + h, 2.55, 3.05, p, {vidrio: 0x3c4d49, marco: V, saliente: 0.06, nx: 4, ny: 1});
    bx(cara, c - h - 0.2, c - h, 0, 3.05, p, 0.12, V);
    bx(cara, c + h, c + h + 0.2, 0, 3.05, p, 0.12, V);
    bx(cara, c - h - 0.2, c + h + 0.2, 3.05, 3.27, p, 0.12, V);
  };
  puerta('frente', 3.2, Z0);
  puerta('frente', 11.9, Z0);
  puertaVentana('frente', 7.4, 1.5, 0.85, 3.02, Z0);
  puerta('fondo', 7.6, Z1);
  puertaVentana('fondo', 3.4, 1.4, 0.95, 3.0, Z1);
  puertaVentana('fondo', 11.8, 1.4, 0.95, 3.0, Z1);

  // green string course between ground floor openings
  for (const s of [[1.8, 2.15], [4.25, 6.35], [8.45, 9.1], [10.3, 10.85], [12.95, 13.6]])
    bx('frente', s[0], s[1], 2.1, 2.22, Z0, 0.05, V);

  // foundation sign
  bx('frente', 9.13, 10.27, 0.75, 3.05, Z0, 0.05, 0xe9ebe8);
  pano('frente', 9.18, 10.22, 1.98, 3.0, Z0 - 0.06, 'liso', 0x1d2a52);
  const arcos = [[0.42, 0xb8403a], [0.32, 0xd9a13c], [0.22, 0x4f9a62], [0.12, 0xe8e8e0]];
  arcos.forEach((q, k) => {
    const r = q[0], z = Z0 - 0.066 - k * 0.006;
    for (let i = 0; i < 4; i++) {
      const a = Math.PI * i / 4, b = Math.PI * (i + 1) / 4, m = (a + b) / 2;
      const P = t => [9.7 + r * Math.cos(t), 2.33 + r * Math.sin(t), z];
      cuad([9.7, 2.33, z], P(a), P(m), P(b), 'liso', q[1]);
    }
  });
  aviso('frente', 9.18, 10.22, 1.6, 1.93, Z0 - 0.06, 'Fundación', {fondo: 0xe9ebe8, tinta: 0x1d2333});
  aviso('frente', 9.18, 10.22, 1.22, 1.55, Z0 - 0.06, 'Manuela', {fondo: 0xe9ebe8, tinta: 0x1d2333});
  aviso('frente', 9.18, 10.22, 0.84, 1.17, Z0 - 0.06, 'Villamizar', {fondo: 0xe9ebe8, tinta: 0x1d2333});

  // station name board
  caja(5.45, 9.75, 4.5, 5.3, Z0 - 0.14, Z0 + 0.02, 'liso', V);
  aviso('frente', 5.62, 9.58, 4.68, 5.2, Z0 - 0.155, 'F.C. DEL NORDESTE', {fondo: 0xdde2da, tinta: 0x2a4538});
  for (const c of [5.4, 9.8]) {
    caja(c - 0.15, c + 0.15, 4.45, 5.48, Z0 - 0.24, Z0 + 0.02, 'liso', V);
    caja(c - 0.19, c + 0.19, 5.48, 5.55, Z0 - 0.28, Z0 + 0.02, 'liso', V);
    caja(c - 0.11, c + 0.11, 5.55, 5.67, Z0 - 0.21, Z0 + 0.02, 'liso', V);
    caja(c - 0.05, c + 0.05, 5.67, 5.78, Z0 - 0.15, Z0 + 0.02, 'liso', V);
  }

  // ---------- Tiled platform canopy with hipped ends ----------
  const cx0 = 0.4, cx1 = 14.95, cz = -1.0, cy = 3.55, ct = 4.6, hip = 2.2;
  cuad([cx0, cy, cz], [cx1, cy, cz], [cx1 - hip, ct, Z0], [cx0 + hip, ct, Z0], 'liso', 0x7d3d2e);
  tri([cx0, cy, cz], [cx0, cy, Z0], [cx0 + hip, ct, Z0], 'liso', 0x8d4834);
  tri([cx1, cy, cz], [cx1, cy, Z0], [cx1 - hip, ct, Z0], 'liso', 0x8d4834);
  tejas(cx0, cx1, 54, 5, cy, cz, ct, Z0, 0.08,
    x => Math.min(1, (x - cx0) / hip, (cx1 - x) / hip));
  // hip ridge tiles
  for (const s of [[cx0, 1], [cx1, -1]]) {
    const a = s[0], e = s[0] + s[1] * hip;
    cuad([a, cy + 0.03, cz], [a + s[1] * 0.2, cy + 0.11, cz], [e + s[1] * 0.1, ct + 0.09, Z0], [e - s[1] * 0.1, ct + 0.05, Z0], 'liso', 0xa65e45);
  }
  // fascia, soffit and struts
  caja(cx0, cx1, 3.36, 3.56, cz, cz + 0.1, 'liso', V);
  caja(cx0, cx0 + 0.1, 3.36, 3.56, cz, Z0, 'liso', V);
  caja(cx1 - 0.1, cx1, 3.36, 3.56, cz, Z0, 'liso', V);
  caja(cx0 + 0.05, cx1 - 0.05, 3.46, 3.52, cz + 0.05, Z0 + 0.02, 'liso', VO);
  for (const x of [1.45, 5.35, 10.55, 13.95]) {
    const e = 0.06;
    for (const k of [-e, e])
      cuad([x + k, 2.35, Z0], [x + k, 2.55, Z0], [x + k, 3.48, -0.6], [x + k, 3.48, -0.85], 'liso', V);
    cuad([x - e, 2.35, Z0], [x + e, 2.35, Z0], [x + e, 3.48, -0.85], [x - e, 3.48, -0.85], 'liso', V);
    caja(x - e, x + e, 3.36, 3.48, cz + 0.05, Z0 + 0.02, 'liso', V);
  }

  // ---------- Main roof: low hip with central front gable ----------
  const rx0 = 0.4, rx1 = 15.0, rz0 = 0.55, rz1 = 11.85, zr = 6.2, yr = 10.3;
  const g0 = 5.0, g1 = 10.2, gc = 7.6, ga = 10.25;
  // green eaves boards
  caja(rx0, g0 + 0.15, 8.24, 8.41, rz0, Z0 + 0.05, 'liso', V);
  caja(g1 - 0.15, rx1, 8.24, 8.41, rz0, Z0 + 0.05, 'liso', V);
  caja(rx0, X0 + 0.05, 8.24, 8.41, Z0, rz1, 'liso', V);
  caja(X1 - 0.05, rx1, 8.24, 8.41, Z0, rz1, 'liso', V);
  caja(rx0, rx1, 8.24, 8.41, Z1 - 0.05, rz1, 'liso', V);
  // slopes
  const yb = YE + 0.02;
  cuad([rx0, yb, rz0], [g0, yb, rz0], [g0, yr, zr], [4, yr, zr], 'concreto', GRIS);
  cuad([g1, yb, rz0], [rx1, yb, rz0], [11.4, yr, zr], [g1, yr, zr], 'concreto', GRIS);
  inclinado(g0, g1, 8.63, 1.25, yr, zr, 'concreto', GRIS);
  cuad([rx0, yb, rz1], [rx1, yb, rz1], [11.4, yr, zr], [4, yr, zr], 'concreto', GRIS);
  tri([rx0, yb, rz0], [rx0, yb, rz1], [4, yr, zr], 'concreto', GRIS);
  tri([rx1, yb, rz0], [rx1, yb, rz1], [11.4, yr, zr], 'concreto', GRIS);
  caja(4, 11.4, yr - 0.06, yr + 0.08, zr - 0.12, zr + 0.12, 'concreto', GRISO);
  // corrugated edge
  for (let i = 0; i < 48; i++) {
    const x = rx0 + 0.05 + i * 0.305;
    if (x + 0.15 > rx1) break;
    if (x + 0.15 < g0 || x > g1) caja(x, x + 0.15, 8.39, 8.49, rz0 - 0.05, rz0 + 0.2, 'concreto', i % 3 ? GRIS : GRISO);
    caja(x, x + 0.15, 8.39, 8.49, rz1 - 0.2, rz1 + 0.05, 'concreto', GRIS);
  }
  // front gable
  tri([g0 + 0.1, YE - 0.02, Z0], [g1 - 0.1, YE - 0.02, Z0], [gc, ga - 0.09, Z0], 'liso', B);
  const zf = 0.45;
  for (const e of [g0, g1]) {
    cuad([e, yb, zf], [gc, ga, zf], [gc, ga, 6.05], [e, yb, rz0], 'concreto', GRIS);
    // bargeboard and sloped soffit
    cuad([e, yb, zf], [gc, ga, zf], [gc, ga - 0.32, zf], [e, yb - 0.3, zf], 'liso', V);
    cuad([e, yb - 0.3, zf], [gc, ga - 0.32, zf], [gc, ga - 0.32, Z0], [e, yb - 0.3, Z0], 'liso', VO);
    cuad([e, yb, zf - 0.03], [gc, ga + 0.04, zf - 0.03], [gc, ga - 0.05, zf - 0.03], [e, yb - 0.08, zf - 0.03], 'liso', GRISO);
  }
  caja(gc - 0.1, gc + 0.1, ga - 0.08, ga + 0.09, zf - 0.04, 6.1, 'concreto', GRISO);
  caja(gc - 0.05, gc + 0.05, 9.05, ga - 0.1, zf + 0.02, zf + 0.12, 'liso', V);
  caja(gc - 0.95, gc + 0.95, 9.38, 9.47, zf + 0.02, zf + 0.12, 'liso', V);

  // gutter downpipes
  caja(X1 + 0.1, X1 + 0.2, 0, 8.3, Z0 + 0.95, Z0 + 1.05, 'metal', V);
  caja(X1 - 0.02, X1 + 0.15, 7.6, 7.7, Z0 + 0.95, Z0 + 1.05, 'metal', V);
  caja(X0 - 0.2, X0 - 0.1, 0, 8.3, Z0 + 0.95, Z0 + 1.05, 'metal', V);
  caja(X0 - 0.15, X0 + 0.02, 7.6, 7.7, Z0 + 0.95, Z0 + 1.05, 'metal', V);

  // ---------- Low link, set back, with sheet roof ----------
  caja(X1 - 0.05, 19.1, 0, 2.75, 5, 10.8, 'liso', B);
  caja(X1, 19.05, 2.7, 2.84, 4.6, 11.0, 'metal', 0x6d6a64);
  inclinado(X1, 19.05, 2.85, 4.6, 3.35, 11.0, 'metal', 0x85817a);
  caja(X1, 19.05, 2.8, 3.34, 10.9, 11.0, 'metal', 0x6d6a64);
  bx('frente', 15.6, 16.6, 0, 2.2, 5, 0.06, V);
  ventana('frente', 17.2, 18.4, 1.0, 2.1, 5, {vidrio: 0x5d7470, marco: V, nx: 3, ny: 2});
  ventana('fondo', 16.2, 17.4, 1.0, 2.1, 10.8, {vidrio: 0x5d7470, marco: V, nx: 3, ny: 2});

  // ---------- Single-storey tiled annex ----------
  const ax0 = 19, ax1 = 33.2, az0 = 1.2, az1 = 11.3, ar = 6.25;
  caja(ax0, ax1, 0, 2.95, az0, az1, 'liso', B);
  caja(ax0 - 0.02, ax1 + 0.03, 0, 0.45, az0 - 0.04, az1 + 0.04, 'liso', V);
  caja(ax0 - 0.2, ax1 + 0.3, 2.8, 2.97, az0 - 0.5, az1 + 0.5, 'liso', V);
  for (const x of [ax0, ax1])
    tri([x, 2.95, az0], [x, 2.95, az1], [x, 4.5, ar], 'liso', B);
  for (const z of [az0 - 0.5, az1 + 0.5]) {
    inclinado(ax0 - 0.2, ax1 + 0.3, 2.97, z, 4.65, ar, 'liso', 0x7d3d2e);
    tejas(ax0 - 0.2, ax1 + 0.3, 46, 5, 2.97, z, 4.65, ar, 0.08, null);
  }
  caja(ax0 - 0.2, ax1 + 0.3, 4.58, 4.8, ar - 0.13, ar + 0.13, 'liso', 0x93543f);
  for (const c of [20.8, 23.4, 28.8, 31.4]) for (const f of [['frente', az0], ['fondo', az1]]) {
    ventana(f[0], c - 0.65, c + 0.65, 0.95, 2.35, f[1], {vidrio: 0x5d7470, marco: V, grosor: 0.1, nx: 4, ny: 3});
    bx(f[0], c - 0.8, c + 0.8, 0.83, 0.95, f[1], 0.14, V);
    bx(f[0], c - 0.8, c + 0.8, 2.35, 2.5, f[1], 0.1, V);
  }
  for (const f of [['frente', az0], ['fondo', az1]]) {
    bx(f[0], 25.4, 26.8, 0, 2.5, f[1], 0.09, V);
    bx(f[0], 25.52, 26.06, 0.1, 2.36, f[1], 0.12, VC);
    bx(f[0], 26.14, 26.68, 0.1, 2.36, f[1], 0.12, VC);
  }
  ventana('der', 5.4, 7.0, 0.95, 2.35, ax1, {vidrio: 0x5d7470, marco: V, grosor: 0.1, nx: 4, ny: 3});
}
