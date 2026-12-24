export const medidas = { ancho: 17, fondo: 33, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TILE = 0x93a3c2, AZUL = 0x3d559c, CLARO = 0xd9dee8, COBALTO = 0x2632a6;
  const LAD = 0xa9714f, LADC = 0xb98560, MADERA = 0x7a4a28, OSCURO = 0x1d2126;
  const CEL = 0x7488b4, BLANCO = 0xe6e8ea, TECHO = 0x85807a;
  const ZB = 7.9, ZC = 6.9, HW = 5.2, HC = 7.5, CX = 8.6;

  // Facade frames: origin, direction along the wall, outward normal
  const FC = { o: [0, ZC], d: [1, 0], n: [0, -1] };
  const FI = { o: [-0.282, 0.207], d: [0.591, 0.807], n: [0.807, -0.591] };
  const FD = { o: [13.386, 5.702], d: [0.578, -0.816], n: [-0.816, -0.578] };
  const P = (F, s, y, o) => [F.o[0] + F.d[0] * s + F.n[0] * o, y, F.o[1] + F.d[1] * s + F.n[1] * o];
  const plano = (F, s0, s1, y0, y1, o, m, c) =>
    cuad(P(F, s0, y0, o), P(F, s1, y0, o), P(F, s1, y1, o), P(F, s0, y1, o), m, c);
  const barra = (F, s0, s1, y0, y1, o0, o1, m, c) => {
    plano(F, s0, s1, y0, y1, o1, m, c);
    cuad(P(F, s0, y1, o0), P(F, s1, y1, o0), P(F, s1, y1, o1), P(F, s0, y1, o1), m, c);
    cuad(P(F, s0, y0, o0), P(F, s1, y0, o0), P(F, s1, y0, o1), P(F, s0, y0, o1), m, c);
    cuad(P(F, s0, y0, o0), P(F, s0, y0, o1), P(F, s0, y1, o1), P(F, s0, y1, o0), m, c);
    cuad(P(F, s1, y0, o0), P(F, s1, y0, o1), P(F, s1, y1, o1), P(F, s1, y1, o0), m, c);
  };
  const perfil = (t, redondo) => {
    const k = Math.min(1, Math.abs(t));
    const e = Math.sqrt(Math.max(0, 1 - k * k));
    return redondo ? e : 0.8 * e + 0.2 * (1 - k);
  };
  const puntos = (c, w, ys, yt, redondo) => {
    const r = [], N = 12;
    for (let i = 0; i <= N; i++) {
      const t = Math.sin((i / N - 0.5) * Math.PI);
      r.push([c + t * w / 2, ys + (yt - ys) * perfil(t, redondo)]);
    }
    return r;
  };
  const arco = (F, c, w, y0, ys, yt, o, m, col, redondo) => {
    const p = puntos(c, w, ys, yt, redondo);
    for (let i = 0; i < p.length - 1; i++) {
      cuad(P(F, p[i][0], y0, o), P(F, p[i + 1][0], y0, o),
        P(F, p[i + 1][0], p[i + 1][1], o), P(F, p[i][0], p[i][1], o), m, col);
    }
  };
  const anillo = (F, c, w, g, y0, ys, yt, o0, o1, m, col, redondo) => {
    const a = puntos(c, w, ys, yt, redondo), b = puntos(c, w + 2 * g, ys, yt + g, redondo);
    for (let i = 0; i < a.length - 1; i++) {
      const j = i + 1;
      cuad(P(F, a[i][0], a[i][1], o1), P(F, a[j][0], a[j][1], o1),
        P(F, b[j][0], b[j][1], o1), P(F, b[i][0], b[i][1], o1), m, col);
      cuad(P(F, a[i][0], a[i][1], o0), P(F, a[j][0], a[j][1], o0),
        P(F, a[j][0], a[j][1], o1), P(F, a[i][0], a[i][1], o1), m, col);
      cuad(P(F, b[i][0], b[i][1], o0), P(F, b[j][0], b[j][1], o0),
        P(F, b[j][0], b[j][1], o1), P(F, b[i][0], b[i][1], o1), m, col);
    }
    if (y0 < ys) {
      barra(F, c - w / 2 - g, c - w / 2, y0, ys, o0, o1, m, col);
      barra(F, c + w / 2, c + w / 2 + g, y0, ys, o0, o1, m, col);
    }
  };
  const dentro = (s, y, c, w, ys, yt, mg) => {
    const h = w / 2 + mg, t = (s - c) / h;
    return Math.abs(t) < 1 && y < ys + (yt + mg - ys) * perfil(t, false);
  };
  // Ceramic pattern: alternating diamonds
  const azulejo = (F, s0, s1, y0, y1, o, paso, omite) => {
    const nx = Math.max(1, Math.round((s1 - s0) / paso)), ny = Math.max(1, Math.round((y1 - y0) / paso));
    const a = (s1 - s0) / nx, b = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const s = s0 + (i + 0.5) * a, y = y0 + (j + 0.5) * b;
      if (omite && omite(s, y)) continue;
      const u = a * 0.42, v = b * 0.42;
      cuad(P(F, s - u, y, o), P(F, s, y - v, o), P(F, s + u, y, o), P(F, s, y + v, o),
        'liso', (i + j) % 2 ? CLARO : AZUL);
    }
  };
  const prisma = (cx, cz, r0, r1, y0, y1, m, color, tapa) => {
    const v = (i, r, y) => {
      const a = (i + 0.5) * Math.PI / 4;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    };
    for (let i = 0; i < 8; i++) {
      const c = typeof color === 'function' ? color(i) : color;
      cuad(v(i, r0, y0), v(i + 1, r0, y0), v(i + 1, r1, y1), v(i, r1, y1), m, c);
    }
    if (tapa) {
      for (const [r, y] of [[r1, y1], [r0, y0]]) {
        cuad(v(0, r, y), v(1, r, y), v(2, r, y), v(3, r, y), m, color);
        cuad(v(0, r, y), v(3, r, y), v(4, r, y), v(7, r, y), m, color);
        cuad(v(4, r, y), v(5, r, y), v(6, r, y), v(7, r, y), m, color);
      }
    }
  };
  const fuste = (cx, cz, r, y0, y1, paso) => {
    const n = Math.round((y1 - y0) / paso), h = (y1 - y0) / n;
    for (let j = 0; j < n; j++) {
      prisma(cx, cz, r, r, y0 + j * h, y0 + (j + 1) * h, 'liso', i => {
        const k = (i + j) % 4;
        return k === 0 ? AZUL : k === 2 ? CLARO : TILE;
      }, false);
    }
  };

  // ---------- Massing ----------
  caja(0, 17, 0, HW, ZB, 32.8, 'ladrillo', LAD);
  caja(4.6, 12.6, HW, 7.4, ZB, 20, 'ladrillo', LAD);
  techo(0.25, 16.75, 20, 32.6, HW + 0.03, 'concreto', TECHO);
  techo(0.25, 4.6, ZB, 20, HW + 0.03, 'concreto', TECHO);
  techo(12.6, 16.75, ZB, 20, HW + 0.03, 'concreto', TECHO);
  techo(4.85, 12.35, ZB, 19.8, 7.43, 'concreto', TECHO);
  // parapets
  caja(0, 0.22, HW, 5.6, ZB, 32.8, 'ladrillo', LAD);
  caja(16.78, 17, HW, 5.6, ZB, 32.8, 'ladrillo', LAD);
  caja(0.22, 16.78, HW, 5.6, 32.58, 32.8, 'ladrillo', LAD);
  caja(4.6, 4.8, 7.4, 7.7, ZB, 20, 'ladrillo', LADC);
  caja(12.4, 12.6, 7.4, 7.7, ZB, 20, 'ladrillo', LADC);
  caja(4.8, 12.4, 7.4, 7.7, 19.8, 20, 'ladrillo', LADC);
  // skylights
  for (let i = 0; i < 3; i++) {
    const z = 10.5 + i * 3;
    caja(7.4, 9.8, 7.4, 7.7, z, z + 1.6, 'metal', 0x6b6e70);
    techo(7.5, 9.7, z + 0.1, z + 1.5, 7.72, 'vidrio', 0x8fa6b4);
  }
  for (let i = 0; i < 2; i++) {
    const z = 22.5 + i * 4.5;
    caja(6.2, 10.8, HW, 5.6, z, z + 2, 'metal', 0x6b6e70);
    techo(6.3, 10.7, z + 0.1, z + 1.9, 5.62, 'vidrio', 0x8fa6b4);
  }
  // clerestory windows on the higher hall
  for (let i = 0; i < 4; i++) {
    const z = 9.3 + i * 2.7;
    ventana('izq', z, z + 1.5, 6.1, 7, 4.6, { vidrio: 0x3a4650, marco: 0x5a4636, nx: 2 });
    ventana('der', z, z + 1.5, 6.1, 7, 12.6, { vidrio: 0x3a4650, marco: 0x5a4636, nx: 2 });
  }
  // rear facade
  rejilla(1, 16, 0.3, 5, 5, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 2) {
      pano('fondo', a0 + 0.3, a1 - 0.3, 0, 2.5, 32.84, 'metal', 0x4c4a47);
    } else {
      ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.7, y1 - 0.3, 32.8, { vidrio: 0x3a4650, marco: 0x5a4636, nx: 2 });
    }
  }, { margenX: 0, margenY: 0 });

  // ---------- Splayed wings ----------
  const ala = (F, sPil, sCen, cVent, xLado, cara, xPil, xFin, sPanA, sPanB) => {
    const sa = Math.min(sPil, sCen), sb = Math.max(sPil, sCen);
    const e = P(F, sPil, 0, 0), f = P(F, sCen, 0, 0), xm = (xLado + xFin) / 2;
    plano(F, sa, sb, 0, HW, 0, 'liso', TILE);
    pano(cara, 1.6, ZB, 0, HW, xLado, 'ladrillo', LAD);
    cuad([xLado, 0, 1.6], [e[0], 0, e[2]], [e[0], HW, e[2]], [xLado, HW, 1.6], 'ladrillo', LAD);
    cuad([xLado, HW, 1.6], [e[0], HW, e[2]], [f[0], HW, f[2]], [xLado, HW, ZB], 'concreto', TECHO);
    cuad([f[0], HW, f[2]], [xFin, HW, ZB], [xm, HW, ZB], [xLado, HW, ZB], 'concreto', TECHO);
    // plinth and cornice
    barra(F, sa, sb, 0, 0.6, 0, 0.12, 'ladrillo', LAD);
    barra(F, sa, sb, 4.95, 5.12, 0, 0.12, 'liso', COBALTO);
    barra(F, sa, sb, 5.12, 5.38, -0.2, 0.2, 'ladrillo', LADC);
    // large pointed-arch window
    const w = 2.9, ys = 2.6, yt = 4.15;
    arco(F, cVent, w, 0.6, ys, yt, 0.05, 'vidrio', 0x29323a);
    anillo(F, cVent, w, 0.17, 0.6, ys, yt, 0, 0.17, 'ladrillo', LADC);
    for (const k of [-0.5, 0.5]) barra(F, cVent + k - 0.03, cVent + k + 0.03, 0.6, 3.85, 0.05, 0.1, 'liso', MADERA);
    barra(F, cVent - w / 2, cVent + w / 2, ys - 0.04, ys + 0.04, 0.05, 0.1, 'liso', MADERA);
    azulejo(F, sa + 0.35, sb - 0.3, 0.7, 4.9, 0.02, 0.42,
      (s, y) => dentro(s, y, cVent, w, ys, yt, 0.32));
    // cobalt strips framing the narrow panel beside the centre
    for (const s of [sPanA, sPanB]) barra(F, s - 0.07, s + 0.07, 0.6, 4.95, 0, 0.08, 'liso', COBALTO);
    // end pillar with stepped brick capital
    prisma(xPil, 1.6, 0.44, 0.44, 0, 0.6, 'ladrillo', LAD, true);
    fuste(xPil, 1.6, 0.36, 0.6, 5.1, 0.5);
    prisma(xPil, 1.6, 0.37, 0.46, 5.1, 5.35, 'ladrillo', LADC, true);
    prisma(xPil, 1.6, 0.39, 0.39, 5.35, 5.85, 'ladrillo', LAD, true);
    prisma(xPil, 1.6, 0.4, 0.46, 5.85, 6.05, 'ladrillo', LADC, true);
    prisma(xPil, 1.6, 0.46, 0.46, 6.05, 6.25, 'ladrillo', LAD, true);
  };
  ala(FI, 1.57, 8.29, 4.2, 0, 'izq', 0.47, 4.6, 6.15, 7.65);
  ala(FD, 5.16, -1.47, 2.6, 17, 'der', 16.53, 12.6, 0.65, -0.85);

  // ---------- Central body: steps ----------
  caja(4.75, 12.45, 0, 0.2, 5.7, ZB, 'ladrillo', 0xa8644a);
  caja(4.75, 12.45, 0.2, 0.4, 5.98, ZB, 'ladrillo', 0xb06c50);
  caja(4.75, 12.45, 0.4, 0.6, 6.26, ZB, 'ladrillo', 0xa8644a);

  // ---------- Side bays ----------
  for (const [x0, x1, c] of [[4.6, 6.75, 5.55], [10.45, 12.6, 11.65]]) {
    caja(x0, x1, 0, HC, ZC, ZB, 'liso', TILE);
    caja(x0, x1, HC, HC + 0.22, ZC - 0.15, ZB, 'ladrillo', LADC);
    barra(FC, c - 0.75, c + 0.75, 0.6, 0.85, 0, 0.12, 'ladrillo', LAD);
    // lower arched window
    pano('frente', c - 0.45, c + 0.45, 0.85, 2.9, ZC - 0.05, 'vidrio', 0x29323a);
    arco(FC, c, 0.9, 2.9, 2.9, 3.6, 0.05, 'vidrio', 0x29323a);
    anillo(FC, c, 0.9, 0.13, 0.85, 2.9, 3.6, 0, 0.16, 'ladrillo', LADC);
    barra(FC, c - 0.45, c + 0.45, 2.86, 2.93, 0.05, 0.1, 'liso', MADERA);
    // moulding between levels
    barra(FC, c - 0.72, c + 0.72, 4.15, 4.3, 0, 0.1, 'ladrillo', LADC);
    // upper white niche with blue calligraphy
    arco(FC, c, 0.8, 4.7, 6.2, 6.85, 0.04, 'liso', BLANCO);
    anillo(FC, c, 0.8, 0.11, 4.7, 6.2, 6.85, 0, 0.13, 'ladrillo', LADC);
    barra(FC, c - 0.51, c + 0.51, 4.58, 4.7, 0, 0.15, 'ladrillo', LADC);
    for (let k = 0; k < 4; k++) {
      const y = 5 + k * 0.38;
      cuad(P(FC, c - 0.2, y, 0.06), P(FC, c, y - 0.13, 0.06), P(FC, c + 0.2, y, 0.06), P(FC, c, y + 0.13, 0.06), 'liso', CEL);
    }
    azulejo(FC, c - 0.72, c + 0.72, 0.9, 7.4, 0.02, 0.29, (s, y) =>
      dentro(s, y, c, 0.9, 2.9, 3.6, 0.24) || (y > 4 && y < 4.7) ||
      (y > 4.5 && dentro(s, y, c, 0.8, 6.2, 6.85, 0.22)));
  }

  // ---------- Entrance portal (deep iwan) ----------
  const W = 2.9, YS = 4.7, YT = 7, ZP = 6.6;
  caja(6.75, 7.15, 0, 8.5, ZP, ZB, 'liso', TILE);
  caja(10.05, 10.45, 0, 8.5, ZP, ZB, 'liso', TILE);
  caja(7.15, 10.05, YT, 8.5, ZP, ZB, 'liso', TILE);
  const pa = puntos(CX, W, YS, YT, false);
  for (let i = 0; i < pa.length - 1; i++) {
    const a = pa[i], b = pa[i + 1];
    cuad([a[0], a[1], ZP], [b[0], b[1], ZP], [b[0], YT, ZP], [a[0], YT, ZP], 'liso', TILE);
    cuad([a[0], a[1], ZP], [b[0], b[1], ZP], [b[0], b[1], ZB], [a[0], a[1], ZB], 'liso', i % 2 ? CEL : TILE);
  }
  anillo(FC, CX, W, 0.16, YS, YS, YT, 0.3, 0.42, 'liso', COBALTO);
  for (const s of [7.1, 10.1]) barra(FC, s - 0.05, s + 0.05, 0.6, YS, 0.3, 0.38, 'ladrillo', LADC);
  azulejo(FC, 6.78, 7.04, 0.7, 7.3, 0.32, 0.27);
  azulejo(FC, 10.16, 10.42, 0.7, 7.3, 0.32, 0.27);
  azulejo(FC, 7.1, 10.1, 4.8, 7.3, 0.32, 0.27, (s, y) => dentro(s, y, CX, W, YS, YT, 0.27));
  // inscription frieze
  barra(FC, 6.78, 10.42, 7.38, 7.46, 0.3, 0.38, 'ladrillo', LADC);
  plano(FC, 6.8, 10.4, 7.46, 8.22, 0.32, 'liso', CLARO);
  azulejo(FC, 6.85, 10.35, 7.5, 8.18, 0.34, 0.34, (s, y) => false);
  barra(FC, 6.78, 10.42, 8.22, 8.3, 0.3, 0.38, 'liso', COBALTO);
  caja(6.7, 10.5, 8.5, 8.7, ZP - 0.15, ZB, 'ladrillo', LADC);

  // recess back wall: tiles, timber arch and glazed door
  const FR = { o: [0, ZB], d: [1, 0], n: [0, -1] };
  plano(FR, 7.15, 10.05, 0.6, YS, 0.02, 'liso', TILE);
  arco(FR, CX, W, YS, YS, YT, 0.02, 'liso', TILE);
  azulejo(FR, 7.2, 10, 0.7, 6.9, 0.04, 0.3, (s, y) =>
    dentro(s, y, CX, 2.2, 3.8, 5.4, 0.2) || (y > YS && !dentro(s, y, CX, W, YS, YT, -0.18)));
  arco(FR, CX, 2.2, 3.55, 3.8, 5.4, 0.06, 'liso', 0x3a2517);
  anillo(FR, CX, 2.2, 0.14, 0.6, 3.8, 5.4, 0.02, 0.24, 'liso', MADERA);
  ventana('frente', CX - 1.1, CX + 1.1, 0.6, 3.5, ZB - 0.06, { vidrio: OSCURO, marco: MADERA, grosor: 0.1, nx: 4, ny: 1 });
  barra(FR, CX - 1.1, CX + 1.1, 3.45, 3.62, 0.04, 0.2, 'liso', MADERA);
  // timber lattice in the tympanum
  for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) {
    const s = CX - 0.9 + i * 0.3, y = 3.8 + j * 0.27;
    if (!dentro(s, y, CX, 2.2, 3.8, 5.4, -0.14)) continue;
    cuad(P(FR, s - 0.12, y, 0.09), P(FR, s, y - 0.11, 0.09), P(FR, s + 0.12, y, 0.09), P(FR, s, y + 0.11, 0.09), 'liso', 0xa87143);
  }

  // ---------- Crowning lunette ----------
  const FL = { o: [0, 7.4], d: [1, 0], n: [0, -1] };
  caja(6.95, 10.25, 8.7, 9, 7.1, 7.7, 'ladrillo', LAD);
  arco(FL, CX, 2.4, 9, 9, 10.2, 0, 'liso', BLANCO, true);
  anillo(FL, CX, 2.4, 0.2, 9, 9, 10.2, -0.2, 0.2, 'ladrillo', LADC, true);
  anillo(FL, CX, 1.3, 0.06, 9, 9, 9.65, 0, 0.06, 'liso', 0xb9c2cc, true);
  for (const k of [-0.6, 0, 0.6]) barra(FL, CX + k - 0.03, CX + k + 0.03, 9, k === 0 ? 10.15 : 9.95, 0, 0.05, 'liso', 0xb9c2cc);
  caja(6.95, 7.2, 9, 9.3, 7.2, 7.6, 'ladrillo', LADC);
  caja(10, 10.25, 9, 9.3, 7.2, 7.6, 'ladrillo', LADC);

  // ---------- Four minarets ----------
  const minarete = (x, z, r, top) => {
    const b = top - 2.3;
    prisma(x, z, r + 0.08, r + 0.08, 0, 0.9, 'ladrillo', LAD, true);
    fuste(x, z, r, 0.9, b, 0.46);
    prisma(x, z, r, r + 0.14, b, b + 0.2, 'liso', CEL, true);
    prisma(x, z, r + 0.14, r + 0.14, b + 0.2, b + 0.38, 'ladrillo', LADC, true);
    fuste(x, z, r - 0.05, b + 0.38, b + 1.3, 0.3);
    prisma(x, z, r - 0.05, r + 0.09, b + 1.3, b + 1.46, 'liso', CEL, true);
    prisma(x, z, r + 0.09, r + 0.09, b + 1.46, b + 1.58, 'ladrillo', LADC, true);
    prisma(x, z, r - 0.06, r - 0.04, b + 1.58, b + 1.85, 'liso', AZUL, true);
    prisma(x, z, r - 0.04, 0.12, b + 1.85, b + 2.1, 'liso', CEL, true);
    prisma(x, z, 0.12, 0.02, b + 2.1, top, 'liso', CEL, true);
  };
  minarete(6.5, 6.7, 0.28, 11.9);
  minarete(10.7, 6.7, 0.28, 11.9);
  minarete(4.65, 6.75, 0.28, 10.4);
  minarete(12.55, 6.75, 0.28, 10.4);
}
