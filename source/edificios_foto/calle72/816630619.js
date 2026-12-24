export const medidas = { ancho: 29.3, fondo: 26.8, alto: 50 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcbbb9b, PIEDRA2 = 0xc2b18f, OSCURO = 0x2b2927, VID = 0x2c343b, MARCO = 0x25211f;
  const CONC = 0xa9a294, NEGRO = 0x1d1c1e;
  const Y0 = 4.3, PASO = 3.2, HB = 1.55, N = 9;
  const yb = k => Y0 + PASO * k;
  const YC = yb(N);          // underside of the crown
  const YR = YC + 0.95;      // roof slab
  const YT = YC + 1.6;       // top of the parapet
  const tonos = [0xd6c8aa, 0xc6b083, 0xd0bd94, 0xbfae8e, 0xdacfb6];

  // stone cladding panels, deterministic tint variation
  function losas(cara, a0, a1, y0, y1, p, s){
    const n = Math.max(1, Math.round((a1 - a0) / 0.95)), w = (a1 - a0) / n;
    const q = (cara === 'frente' || cara === 'izq') ? p - 0.015 : p + 0.015;
    for (let i = 0; i < n; i++){
      const h = (i * 7 + s * 5 + i * i * 3) % 9;
      if (h < 5) pano(cara, a0 + i * w + 0.015, a0 + (i + 1) * w - 0.015, y0 + 0.03, y1 - 0.03, q, 'liso', tonos[h]);
    }
  }
  function vent(cara, a0, a1, k, p, nx){
    ventana(cara, a0, a1, yb(k) + HB, yb(k + 1), p, {vidrio: VID, marco: MARCO, nx: nx, ny: 1});
  }

  // ---------- recessed bodies (window planes) ----------
  caja(16.6, 26.2, 0, YC, 1.0, 20.1, 'liso', OSCURO);
  caja(14.0, 16.6, 0, YC, 4.1, 20.1, 'liso', OSCURO);
  caja(26.2, 28.8, 0, YC, 3.5, 20.1, 'liso', OSCURO);
  caja(1.8, 10.5, 0, YC, 12.9, 26.4, 'liso', OSCURO);
  caja(0.6, 1.8, 0, YC, 14.2, 26.4, 'liso', OSCURO);
  // stone core at the inner corner
  caja(10.5, 13.2, 0, YC, 13.4, 26.6, 'concreto', PIEDRA2);
  caja(13.2, 14.0, 0, YC, 13.4, 20.3, 'concreto', PIEDRA2);
  // stone side walls
  caja(0.15, 1.8, 0, YC, 17.0, 26.5, 'concreto', PIEDRA2);
  caja(28.0, 29.1, 0, YC, 9.5, 20.2, 'concreto', PIEDRA2);

  // ---------- diagonal wall linking both wings ----------
  const A = [11.6, 13.4], B = [14.0, 10.6];
  const dl = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const nxD = (B[1] - A[1]) / dl, nzD = -(B[0] - A[0]) / dl;
  const D = (t, y, o) => [A[0] + (B[0] - A[0]) * t + nxD * o, y, A[1] + (B[1] - A[1]) * t + nzD * o];
  function diag(t0, t1, y0, y1, o, m, c){
    cuad(D(t0, y0, o), D(t1, y0, o), D(t1, y1, o), D(t0, y1, o), m, c);
  }
  diag(0, 1, Y0, YC, 0, 'concreto', PIEDRA);
  diag(0, 1, 0, Y0, 0, 'vidrio', 0x39444b);
  for (let i = 0; i <= 4; i++) diag(Math.max(0, i / 4 - 0.012), Math.min(1, i / 4 + 0.012), 0.4, 3.4, 0.04, 'metal', 0x55524e);
  diag(0, 1, 3.3, 3.45, 0.04, 'metal', 0x55524e);
  for (let k = 0; k < N; k++){
    diag(0.27, 0.87, yb(k) + HB - 0.05, yb(k + 1) + 0.05, 0.02, 'liso', MARCO);
    diag(0.31, 0.83, yb(k) + HB + 0.02, yb(k + 1) - 0.02, 0.05, 'vidrio', VID);
    if (k > 0) ventana('frente', 10.85, 11.45, yb(k) + 0.55, yb(k) + 0.95, 13.4, {vidrio: VID, marco: MARCO});
  }
  // continuous oblique band on the first floor and at the crown
  function bandaDiag(y0, y1){
    const a = [10.8, 12.0], b = [13.2, 10.2];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'concreto', PIEDRA);
  }
  function tapaDiag(y, m, c){
    cuad([10.8, y, 12.0], [13.2, y, 10.2], [14.0, y, 10.6], [14.0, y, 13.4], m, c);
    cuad([10.8, y, 12.0], [14.0, y, 13.4], [12.0, y, 13.4], [10.8, y, 13.4], m, c);
  }
  bandaDiag(Y0, Y0 + HB);
  tapaDiag(Y0, 'liso', 0x6b6257);
  tapaDiag(Y0 + HB, 'concreto', PIEDRA2);
  bandaDiag(YC, YT);
  tapaDiag(YC, 'liso', 0x4a443d);
  tapaDiag(YR, 'concreto', 0x8b8780);

  // ---------- projecting stone bands ----------
  for (let k = 0; k < N; k++){
    const y0 = yb(k), y1 = y0 + HB;
    // right wing
    caja(16.0, 26.6, y0, y1, 0, 20.5, 'concreto', PIEDRA);
    losas('frente', 16.0, 26.6, y0, y1, 0, k);
    const zm = k === 8 ? 0 : 3.2;
    caja(13.2, 16.0, y0, y1, zm, 10.6, 'concreto', PIEDRA);
    caja(14.0, 16.0, y0, y1, 10.6, 20.5, 'concreto', PIEDRA);
    losas('frente', 13.2, 16.0, y0, y1, zm, k + 3);
    losas('izq', zm, 10.4, y0, y1, 13.2, k + 1);
    if (k < 8) losas('izq', 0, 3.2, y0, y1, 16.0, k + 2);
    caja(26.6, 29.3, y0, y1, 2.7, 20.5, 'concreto', PIEDRA);
    losas('frente', 26.6, 29.3, y0, y1, 2.7, k + 4);
    losas('der', 2.7, 9.5, y0, y1, 29.3, k + 2);
    // left wing
    caja(1.6, 10.8, y0, y1, 12.0, 26.8, 'concreto', PIEDRA);
    losas('frente', 1.6, 10.8, y0, y1, 12.0, k + 2);
    caja(0, 1.6, y0, y1, 13.4, 17.4, 'concreto', PIEDRA);
    losas('frente', 0, 1.6, y0, y1, 13.4, k);
    losas('izq', 13.4, 17.4, y0, y1, 0, k + 3);

    // ---------- windows ----------
    vent('frente', 16.9, 26.1, k, 1.0, 8);
    vent('frente', 14.1, 15.85, k, 4.1, 2);
    vent('izq', 4.2, 10.5, k, 14.0, 5);
    vent('frente', 26.7, 28.7, k, 3.5, 2);
    vent('der', 1.1, 3.4, k, 26.2, 1);
    vent('der', 3.6, 9.4, k, 28.8, 4);
    vent('frente', 1.9, 10.4, k, 12.9, 7);
    vent('frente', 0.7, 1.75, k, 14.2, 1);
    vent('izq', 14.3, 16.9, k, 0.6, 2);
    // small square windows on the stone sides
    for (const z of [19.0, 21.8, 24.4])
      ventana('izq', z, z + 0.9, yb(k) + HB + 0.1, yb(k + 1) - 0.4, 0.15, {vidrio: VID, marco: MARCO});
    for (const z of [12.0, 16.0])
      ventana('der', z, z + 1.1, yb(k) + HB + 0.1, yb(k + 1) - 0.4, 29.1, {vidrio: VID, marco: MARCO});
    ventana('der', 22.8, 24.2, yb(k) + HB, yb(k + 1) - 0.2, 13.2, {vidrio: VID, marco: MARCO, nx: 2});
    // rear
    vent('fondo', 14.4, 27.8, k, 20.1, 8);
    vent('fondo', 2.0, 10.3, k, 26.4, 6);
  }

  // vertical stone piers between bays
  caja(15.9, 16.75, 0, yb(8), 0.75, 4.4, 'concreto', 0xb9b09c);
  caja(26.1, 26.75, 0, YC, 1.6, 3.8, 'concreto', 0xb9b09c);

  // ---------- crown and roof ----------
  caja(13.2, 29.3, YC, YR, 0.7, 10.6, 'concreto', PIEDRA);
  caja(14.0, 29.3, YC, YR, 10.6, 20.5, 'concreto', PIEDRA);
  caja(0, 10.8, YC, YR, 12.0, 26.8, 'concreto', PIEDRA);
  caja(10.8, 14.0, YC, YR, 13.4, 20.5, 'concreto', PIEDRA);
  caja(10.8, 13.2, YC, YR, 20.5, 26.8, 'concreto', PIEDRA);
  techo(13.5, 29.0, 1.0, 10.6, YR + 0.02, 'concreto', 0x8b8780);
  techo(14.0, 29.0, 10.6, 20.2, YR + 0.02, 'concreto', 0x8b8780);
  techo(0.3, 10.8, 12.3, 26.5, YR + 0.02, 'concreto', 0x8b8780);
  techo(10.8, 14.0, 13.4, 20.4, YR + 0.02, 'concreto', 0x8b8780);
  const par = (x0, x1, z0, z1) => caja(x0, x1, YR, YT, z0, z1, 'concreto', PIEDRA);
  par(13.2, 29.3, 0.7, 1.0);
  par(13.2, 13.5, 1.0, 10.4);
  par(29.0, 29.3, 1.0, 20.5);
  par(13.2, 29.0, 20.2, 20.5);
  par(12.9, 13.2, 20.2, 26.8);
  par(0, 12.9, 26.5, 26.8);
  par(0, 0.3, 12.0, 26.5);
  par(0.3, 10.8, 12.0, 12.3);
  losas('frente', 13.2, 29.3, YC, YT, 0.7, 2);
  losas('izq', 0.7, 10.4, YC, YT, 13.2, 5);
  losas('frente', 0, 10.8, YC, YT, 12.0, 4);
  losas('izq', 12.0, 26.8, YC, YT, 0, 1);
  losas('der', 0.7, 20.5, YC, YT, 29.3, 3);
  aviso('frente', 16.6, 26.4, YC + 0.35, YC + 1.35, 0.66, 'suramericana', {fondo: 0xc9baa0, tinta: 0x66625c});
  // rooftop plant and lift housing
  caja(17.5, 23.5, YR, YR + 2.3, 11.5, 17.5, 'concreto', 0xb3a78f);
  caja(24.5, 27.0, YR, YR + 1.3, 12.0, 15.0, 'metal', 0x9a9c9c);
  caja(7.5, 11.5, YR, YR + 2.0, 19.0, 24.0, 'concreto', 0xb3a78f);
  for (let i = 0; i < 4; i++) caja(20 + i * 0.7, 20.08 + i * 0.7, YR, YR + 3.6 + (i % 2) * 0.6, 8, 8.08, 'metal', 0xc9cbcc);

  // ---------- red and white lattice mast ----------
  const cx = 3.6, cz = 18.5, TB = YR, TT = 49.2, S = 9;
  caja(cx - 1.6, cx + 1.6, YR, YR + 0.2, cz - 1.6, cz + 1.6, 'concreto', 0x8f8b84);
  caja(cx - 0.05, cx + 0.05, YR, 50, cz - 0.05, cz + 0.05, 'metal', 0xb9b4b0);
  const esq = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const med = t => 1.4 - 1.12 * t;
  const pt = (e, t) => [cx + esq[e][0] * med(t), TB + (TT - TB) * t, cz + esq[e][1] * med(t)];
  function barra(p, q, dx, dy, dz, c){
    cuad(p, q, [q[0] + dx, q[1] + dy, q[2] + dz], [p[0] + dx, p[1] + dy, p[2] + dz], 'metal', c);
  }
  for (let s = 0; s < S; s++){
    const t0 = s / S, t1 = (s + 1) / S, c = s % 2 ? 0xe2dedb : 0xb5483f;
    for (let e = 0; e < 4; e++){
      const f = (e + 1) % 4, enX = e % 2 === 0;
      const p = pt(e, t0), q = pt(e, t1), r = pt(f, t0), u = pt(f, t1);
      barra(p, q, -esq[e][0] * 0.1, 0, 0, c);
      barra(p, q, 0, 0, -esq[e][1] * 0.1, c);
      barra(q, u, 0, -0.07, 0, c);
      barra(p, u, enX ? 0.06 : 0, 0, enX ? 0 : 0.06, c);
      barra(r, q, enX ? 0.06 : 0, 0, enX ? 0 : 0.06, c);
    }
  }

  // ---------- ground floor ----------
  // coloured wave decals on the bank windows
  const COL = [0xe8743b, 0x8a5bb5, 0xc9cf4a, 0x79b7dc, 0xe58fb0, 0x5fb36a, 0xf0c63c];
  function cintas(cara, a0, a1, y, p, s){
    const L = a1 - a0, P = (u, v) => cara === 'frente' ? [u, v, p] : [p, v, u];
    const m = Math.max(3, Math.round(L / 1.15));
    for (let i = 0; i < m; i++){
      for (let j = 0; j < 2; j++){
        const u0 = a0 + (i + j * 0.35) * L / (m + 0.8), w = Math.min(1.35, a1 - u0);
        const base = y + j * 0.42 + ((i + j) % 2) * 0.16, c = COL[(i * 2 + j * 3 + s) % 7];
        const g = v => base + 0.13 * Math.sin((v / 1.35) * 5 + i);
        for (let n = 0; n < 4; n++){
          const v0 = w * n / 4, v1 = w * (n + 1) / 4;
          cuad(P(u0 + v0, g(v0)), P(u0 + v1, g(v1)), P(u0 + v1, g(v1) + 0.2), P(u0 + v0, g(v0) + 0.2), 'liso', c);
        }
      }
    }
  }
  // main bank front
  caja(16.75, 26.1, 0, 0.85, 0.75, 1.1, 'concreto', 0xb8ad97);
  ventana('frente', 16.85, 26.05, 0.85, 3.45, 1.0, {vidrio: 0x222a2c, marco: NEGRO, nx: 6});
  cintas('frente', 17.0, 25.95, 1.15, 0.9, 0);
  caja(16.75, 26.2, 3.45, Y0, 0.7, 1.1, 'liso', NEGRO);
  pano('frente', 16.75, 26.2, 3.45, 3.53, 0.68, 'liso', 0xe9b92f);
  aviso('frente', 17.0, 20.4, 3.6, 4.2, 0.67, 'Bancolombia', {fondo: NEGRO, tinta: 0xffffff});
  // bank side facing the forecourt
  caja(13.85, 14.1, 0, 0.8, 4.1, 10.5, 'concreto', 0xb8ad97);
  ventana('izq', 4.3, 10.3, 0.8, 3.4, 14.0, {vidrio: 0x222a2c, marco: NEGRO, nx: 5});
  cintas('izq', 4.5, 10.1, 1.1, 13.9, 3);
  caja(13.75, 14.1, 3.4, Y0, 4.1, 10.5, 'liso', NEGRO);
  pano('izq', 4.1, 10.5, 3.4, 3.48, 13.73, 'liso', 0xe9b92f);
  aviso('izq', 4.6, 7.4, 3.6, 4.15, 13.72, 'Bancolombia', {fondo: NEGRO, tinta: 0xffffff});
  ventana('frente', 14.2, 15.8, 0.8, 3.4, 4.1, {vidrio: 0x222a2c, marco: NEGRO, nx: 2});
  // right bay
  caja(26.7, 29.0, 0, Y0, 3.3, 9.5, 'concreto', 0xb0a793);
  ventana('frente', 27.0, 28.0, 0.05, 2.5, 3.3, {vidrio: 0x353d40, marco: 0xd9d9d5});
  ventana('der', 4.4, 8.6, 1.1, 3.2, 29.0, {vidrio: VID, marco: MARCO, nx: 4});

  // left wing: sura office and lobby
  ventana('frente', 4.6, 10.3, 0.5, 3.3, 12.9, {vidrio: 0x35424a, marco: 0x3a3937, nx: 5});
  caja(4.5, 10.4, 3.3, Y0, 12.65, 12.95, 'liso', 0x17418f);
  aviso('frente', 7.8, 10.2, 3.42, 4.18, 12.62, 'sura', {fondo: 0x17418f, tinta: 0xffffff});
  ventana('frente', 10.65, 11.5, 0.5, 3.4, 13.4, {vidrio: 0x35424a, marco: 0x55524e});
  caja(0.3, 1.8, 0, Y0, 13.9, 17.0, 'concreto', 0xa79d8a);
  // low black bank pavilion in front of the left wing
  caja(0, 4.4, 0, 3.6, 8.6, 12.95, 'liso', NEGRO);
  ventana('frente', 0.2, 4.1, 0.6, 2.75, 8.6, {vidrio: 0x46525a, marco: NEGRO, nx: 3});
  cintas('frente', 0.3, 4.0, 0.95, 8.5, 2);
  pano('frente', 0, 4.4, 2.82, 2.9, 8.57, 'liso', 0xe9b92f);
  aviso('frente', 0.4, 2.9, 2.97, 3.48, 8.56, 'Bancolombia', {fondo: NEGRO, tinta: 0xffffff});
  ventana('der', 9.0, 12.2, 0.6, 2.75, 4.4, {vidrio: 0x46525a, marco: NEGRO, nx: 3});
  techo(0.1, 4.3, 8.7, 12.0, 3.62, 'concreto', 0x55534f);
  // entrance steps and landing
  caja(4.4, 14.0, 0, 0.15, 7.4, 13.4, 'concreto', 0xa9805a);
  caja(4.4, 14.0, 0.15, 0.3, 7.8, 13.4, 'concreto', 0xb48a62);
  caja(4.4, 14.0, 0.3, 0.45, 8.2, 13.4, 'concreto', 0xb7a78c);
  baranda('izq', 8.3, 10.4, 0.45, 13.5, {alto: 0.95, color: 0xb5b7b8, cada: 0.7});

  // rear and side service openings
  ventana('fondo', 15.0, 18.0, 1.0, 3.2, 20.1, {vidrio: VID, marco: MARCO, nx: 3});
  pano('fondo', 21.0, 25.0, 0, 3.2, 20.13, 'metal', 0x6f7274);
  ventana('fondo', 3.0, 9.0, 1.0, 3.2, 26.4, {vidrio: VID, marco: MARCO, nx: 5});
}
