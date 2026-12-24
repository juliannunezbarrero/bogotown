export const medidas = { ancho: 30, fondo: 27.7, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xd9dbdc, CON = 0xc9c9c5, DK = 0x2b2d30, FR = 0x3a4046;
  const BR = 0x80564a, BR2 = 0x6b463d, STEP = 0xa98a5c, GREEN = 0x55753a, ROOF = 0x8d8c88;
  const BEI = 0xa8a48f, GD = 0x35383a, GM = 0x6d7678, GL = 0xb4bab8, SP = 0x5a5046, SPG = 0x737a80;
  const TOP = 16.2;
  const F = [6.2, 8.8, 11.4, 14.0]; // window sills, floors 2 to 5
  const H = 1.65;

  // strip of panes; f = fractions, c = colours
  function tira(cara, a0, a1, y0, y1, p, f, c){
    let s = 0, t = 0;
    for (const v of f) t += v;
    for (let i = 0; i < f.length; i++){
      const b0 = a0 + (a1 - a0) * s / t;
      s += f[i];
      const b1 = a0 + (a1 - a0) * s / t;
      ventana(cara, b0, b1, y0, y1, p, {vidrio: c[i % c.length], marco: DK, grosor: 0.06, saliente: 0.05});
    }
  }

  // ---------- MASSING ----------
  // ground floor, slightly recessed below the upper floors
  caja(5.6, 13.4, 0, 5.3, 1.45, 11.1, 'liso', W);
  caja(16.4, 26.2, 0, 5.3, 1.45, 11.05, 'liso', W);
  caja(13.4, 16.4, 0, 5.3, 3.5, 11.05, 'liso', W2);
  // main block
  caja(5.6, 26.2, 5.3, TOP, 1.1, 11.05, 'liso', W);
  // rear body
  caja(4.3, 24.75, 0, TOP, 11.05, 27.6, 'liso', W2);
  // low side wings with terraces
  caja(0.05, 2.2, 0, 5.5, 1.6, 11.1, 'liso', W2);
  caja(2.2, 5.6, 0, 5.5, 1.1, 11.1, 'liso', W);
  caja(26.2, 29.85, 0, 5.5, 1.15, 11.05, 'liso', W);
  // set-back second floor on the wings
  caja(0.05, 5.6, 5.5, 8.4, 4.4, 11.1, 'liso', W);
  caja(26.2, 29.85, 5.5, 8.4, 4.4, 11.05, 'liso', W);
  techo(0.05, 5.6, 4.4, 11.1, 8.42, 'concreto', ROOF);
  techo(26.2, 29.85, 4.4, 11.05, 8.42, 'concreto', ROOF);
  techo(0.05, 5.6, 1.6, 4.4, 5.52, 'concreto', ROOF);
  techo(26.2, 29.85, 1.15, 4.4, 5.52, 'concreto', ROOF);

  // terrace parapets and white railings
  caja(0.05, 2.2, 5.5, 6.1, 1.6, 1.75, 'liso', W2);
  caja(2.2, 5.6, 5.5, 6.1, 1.1, 1.25, 'liso', W);
  caja(0.05, 0.2, 5.5, 6.1, 1.75, 4.4, 'liso', W);
  caja(26.2, 29.85, 5.5, 6.1, 1.15, 1.3, 'liso', W);
  caja(29.7, 29.85, 5.5, 6.1, 1.3, 4.4, 'liso', W);
  baranda('frente', 0.05, 2.2, 6.1, 1.68, {alto: 0.95, color: 0xf0f0f0, cada: 0.16});
  baranda('frente', 2.2, 5.6, 6.1, 1.18, {alto: 0.95, color: 0xf0f0f0, cada: 0.16});
  baranda('frente', 26.2, 29.85, 6.1, 1.23, {alto: 0.95, color: 0xf0f0f0, cada: 0.16});
  baranda('der', 1.3, 4.4, 6.1, 29.78, {alto: 0.95, color: 0xf0f0f0, cada: 0.16});
  baranda('izq', 1.75, 4.4, 6.1, 0.12, {alto: 0.95, color: 0xf0f0f0, cada: 0.16});
  tira('frente', 0.5, 5.3, 5.7, 7.85, 4.4, [1, 1.4, 1.4, 1], [GM, BEI, GD, BEI]);
  tira('frente', 26.6, 29.5, 5.7, 7.85, 4.4, [1, 1.3, 1], [GD, GM, BEI]);

  // white downpipes at the joint of the left wing
  for (const x of [1.62, 1.82, 2.02]) caja(x, x + 0.1, 0, 5.5, 1.48, 1.6, 'liso', 0xe2e3e2);

  // ---------- ROOF ----------
  techo(5.6, 26.2, 1.1, 11.05, TOP + 0.02, 'concreto', ROOF);
  techo(4.3, 24.75, 11.05, 27.6, TOP + 0.02, 'concreto', ROOF);
  const pt = TOP + 0.5;
  caja(5.6, 26.2, TOP, pt, 1.1, 1.3, 'liso', W);
  caja(5.6, 5.8, TOP, pt, 1.3, 11.05, 'liso', W);
  caja(26.0, 26.2, TOP, pt, 1.3, 11.05, 'liso', W);
  caja(24.75, 26.2, TOP, pt, 10.85, 11.05, 'liso', W);
  caja(4.3, 5.8, TOP, pt, 11.05, 11.25, 'liso', W);
  caja(4.3, 4.5, TOP, pt, 11.25, 27.6, 'liso', W2);
  caja(24.55, 24.75, TOP, pt, 11.05, 27.6, 'liso', W2);
  caja(4.5, 24.55, TOP, pt, 27.4, 27.6, 'liso', W2);
  // lift and stair housing
  caja(13.6, 18.4, TOP, 18.5, 11, 15.5, 'liso', W2);
  techo(13.6, 18.4, 11, 15.5, 18.52, 'concreto', ROOF);
  ventana('fondo', 15, 17, 16.9, 17.8, 15.5, {vidrio: GM, marco: DK, nx: 2});

  // ---------- FACETED GLASS BAYS ----------
  function mirador(a, b, cortina){
    const zf = 0.15, zw = 1.1, c = 0.55, l = a + c, r = b - c, y0 = 5.3, yT = 15.65;
    const m1 = l + (r - l) * 0.41, m2 = l + (r - l) * 0.6;
    const xs = [l, m1, m2, r];
    // underside
    cuad([a, y0, zw], [l, y0, zf], [r, y0, zf], [b, y0, zw], 'liso', FR);
    const fila = (ya, yb, cols, lado) => {
      for (let i = 0; i < 3; i++) pano('frente', xs[i], xs[i + 1], ya, yb, zf, 'vidrio', cols[i]);
      cuad([a, ya, zw], [l, ya, zf], [l, yb, zf], [a, yb, zw], 'vidrio', lado);
      cuad([r, ya, zf], [b, ya, zw], [b, yb, zw], [r, yb, zf], 'vidrio', lado);
    };
    const barra = (y) => {
      caja(l, r, y - 0.05, y + 0.05, zf - 0.06, zf + 0.04, 'metal', FR);
      for (const s of [0, 1]){
        const p = s ? [b, zw] : [a, zw], q = s ? [r, zf] : [l, zf];
        cuad([p[0] + (s ? 0.04 : -0.04), y - 0.05, p[1] - 0.03], [q[0] + (s ? 0.04 : -0.04), y - 0.05, q[1] - 0.03],
             [q[0] + (s ? 0.04 : -0.04), y + 0.05, q[1] - 0.03], [p[0] + (s ? 0.04 : -0.04), y + 0.05, p[1] - 0.03], 'metal', FR);
      }
    };
    for (let k = 0; k < 4; k++){
      const base = k === 0 ? y0 : F[k - 1] + H + 0.05;
      const sp = k < 2 ? SP : SPG;
      fila(base, F[k], [sp, sp, sp], k < 1 ? SP : SPG);
      fila(F[k], F[k] + H + 0.05, k === 0 ? [cortina, GD, GD] : k === 1 ? [GL, GM, GL] : [GL, GL, GL], k === 0 ? BEI : GL);
      barra(base + 0.03);
      barra(F[k]);
      // security grille in the narrow pane
      if (k === 1){
        for (let j = 1; j < 4; j++){
          const x = m1 + (m2 - m1) * j / 4;
          caja(x - 0.012, x + 0.012, F[k], F[k] + H, zf - 0.03, zf, 'metal', 0xe5e5e5);
        }
        for (let j = 1; j < 7; j++) caja(m1, m2, F[k] + H * j / 7 - 0.012, F[k] + H * j / 7 + 0.012, zf - 0.03, zf, 'metal', 0xe5e5e5);
      }
    }
    for (const x of xs) caja(x - 0.05, x + 0.05, y0, yT + 0.05, zf - 0.08, zf + 0.04, 'metal', FR);
    caja(a - 0.05, a + 0.05, y0, yT + 0.05, zw - 0.08, zw, 'metal', FR);
    caja(b - 0.05, b + 0.05, y0, yT + 0.05, zw - 0.08, zw, 'metal', FR);
    // concrete crown
    const A = a - 0.15, B = b + 0.15, L = l - 0.08, R = r + 0.08, z = zf - 0.15, yb = yT, yt = 17;
    cuad([L, yb, z], [R, yb, z], [R, yt, z], [L, yt, z], 'concreto', W);
    cuad([A, yb, zw], [L, yb, z], [L, yt, z], [A, yt, zw], 'concreto', W2);
    cuad([R, yb, z], [B, yb, zw], [B, yt, zw], [R, yt, z], 'concreto', W2);
    cuad([A, yb, zw], [L, yb, z], [R, yb, z], [B, yb, zw], 'concreto', CON);
    cuad([A, yt, zw], [L, yt, z], [R, yt, z], [B, yt, zw], 'concreto', CON);
    caja(A, B, TOP, yt, zw, zw + 0.7, 'concreto', W);
  }
  mirador(9.2, 13.2, GL);
  mirador(18.9, 22.8, GM);

  // ---------- UPPER FRONT WINDOWS ----------
  for (let k = 0; k < 4; k++){
    const y0 = F[k] + 0.08, y1 = F[k] + H - 0.05;
    tira('frente', 5.65, 8.3, y0, y1, 1.1, [1.1, 2.4, 0.6], [GM, BEI, BEI]);
    tira('izq', 1.15, 3.4, y0, y1, 5.6, [1, 1], [GM, BEI]);
    tira('frente', 14.3, 18.25, y0, y1, 1.1, [0.35, 1.5, 0.8, 0.8, 1.1], k % 2 ? [GM, GM, GD, GM, GM] : [BEI, BEI, GD, 0x453a34, BEI]);
    tira('frente', 23.5, 26.15, y0, y1, 1.1, [0.6, 2.2, 1.1], [BEI, GM, BEI]);
    tira('der', 1.15, 3.4, y0, y1, 26.2, [1, 1], [BEI, GM]);
    if (k > 0){
      tira('izq', 6, 8.6, y0, y1, 5.6, [1, 1.5], [GM, BEI]);
      tira('der', 6, 8.6, y0, y1, 26.2, [1.5, 1], [BEI, GM]);
    }
  }

  // ---------- GROUND FLOOR WINDOWS ----------
  const g0 = 3.85, g1 = 5.15;
  tira('frente', 0.25, 1.5, g0, g1, 1.6, [1, 1], [0x8d8370, 0x7b7262]);
  tira('frente', 2.5, 5.4, g0, g1, 1.1, [2.2, 1], [0x9a8f77, BEI]);
  tira('frente', 5.8, 12.75, g0, g1, 1.45, [1.15, 1.45, 0.4, 1.2, 1.25, 0.4, 1.3], [GD, 0x7c725f, GD, 0x8a806c, 0x6d6455, GL, GD]);
  tira('frente', 16.55, 18.6, 2.95, g1, 1.45, [1.7, 0.5], [GM, GD]);
  tira('frente', 18.75, 22.1, g0, g1, 1.45, [0.8, 0.5, 1.6], [GD, GD, 0x6e5f4f]);
  tira('frente', 22.45, 26.0, g0, g1, 1.45, [0.8, 1, 1, 0.8], [GL, GD, GD, 0x594a40]);
  tira('frente', 26.55, 29.55, g0, g1, 1.15, [0.7, 1.4, 0.7], [GL, GD, GL]);

  // ---------- ENTRANCE ----------
  caja(13.4, 16.4, 0, 2.9, 2.1, 3.5, 'concreto', STEP);
  tira('frente', 13.5, 16.3, 2.9, 5.2, 3.5, [0.8, 1, 1, 0.8], [GD, 0x2a2725, 0x2a2725, GD]);
  caja(14.86, 14.9, 3.5, 4.5, 3.38, 3.46, 'metal', 0xb79a5a);
  caja(15.0, 15.04, 3.5, 4.5, 3.38, 3.46, 'metal', 0xb79a5a);
  const n = 14, sz = -1.4, dz = 0.25;
  for (let i = 0; i < n; i++){
    caja(13.8, 16.3, 0, 2.9 * (i + 1) / n, sz + dz * i, sz + dz * (i + 1), 'concreto', i % 2 ? STEP : 0xb39667);
  }
  // sloped handrails with balusters
  for (const x of [13.88, 16.22]){
    const ya = 1.1, yb = 3.85, za = -1.35, zb = 2.05;
    cuad([x - 0.04, ya, za], [x + 0.04, ya, za], [x + 0.04, yb, zb], [x - 0.04, yb, zb], 'metal', 0xa88c55);
    cuad([x, ya - 0.08, za], [x, yb - 0.08, zb], [x, yb, zb], [x, ya, za], 'metal', DK);
    for (let i = 0; i < n; i++){
      const z = sz + dz * (i + 0.5);
      const t = (z - za) / (zb - za);
      caja(x - 0.015, x + 0.015, 2.9 * (i + 1) / n, ya + (yb - ya) * t, z - 0.015, z + 0.015, 'metal', DK);
    }
  }
  // canopy with sign
  caja(13.25, 18.7, 5.55, 6.15, -0.75, 1.1, 'concreto', 0xd8d9d8);
  caja(13.85, 18.15, 5.25, 5.55, -0.6, 1.1, 'concreto', CON);
  cuad([13.25, 5.55, -0.75], [13.85, 5.25, -0.75], [18.15, 5.25, -0.75], [18.7, 5.55, -0.75], 'concreto', 0xd8d9d8);
  cuad([13.85, 5.25, -0.75], [18.15, 5.25, -0.75], [18.15, 5.25, -0.6], [13.85, 5.25, -0.6], 'concreto', CON);
  aviso('frente', 15.1, 16.95, 5.56, 5.98, -0.77, 'ALPADI 3', {fondo: 0xd8d9d8, tinta: 0x222222});
  for (const x of [14.3, 17.6]) caja(x - 0.13, x + 0.13, 5.02, 5.25, -0.25, 0.01, 'liso', 0xb9b5a8);
  aviso('frente', 12.87, 13.35, 4.05, 4.3, 1.43, '118-67', {fondo: 0x25272a, tinta: 0xffffff});
  aviso('frente', 12.95, 13.27, 4.5, 4.75, 1.43, 'CCTV', {fondo: 0xd8b830, tinta: 0x222222});

  // ---------- GARAGE ----------
  caja(9.2, 12.4, 2.4, 2.95, 1.2, 1.45, 'liso', W);
  caja(9.2, 12.4, 2.95, 3.03, 1.1, 1.45, 'liso', W2);
  pano('frente', 9.2, 12.4, 0, 2.4, 1.42, 'liso', 0xdfe1e4);
  rejilla(9.25, 12.35, 0.05, 2.35, 4, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.37, 1.45, 'liso', 0xeef0f2);
  }, {margenX: 0.07, margenY: 0.07});
  caja(11.1, 11.3, 2.65, 2.8, 1.08, 1.2, 'metal', DK);

  // ---------- BRICK BASE WITH PLANTERS ----------
  function jardinera(x0, x1, h, z0, z1){
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BR);
    caja(x0, x1, h, h + 0.08, z0, z0 + 0.22, 'ladrillo', BR2);
    techo(x0, x1, z0 + 0.22, z1, h + 0.03, 'liso', GREEN);
  }
  jardinera(0.05, 2.2, 1.9, -1.2, 1.6);
  jardinera(2.2, 5.6, 1.9, -1.2, 1.1);
  jardinera(5.6, 9.2, 1.9, -1.2, 1.45);
  jardinera(12.4, 13.8, 2.5, -0.5, 1.45);
  jardinera(12.7, 13.8, 1.7, -1.2, -0.5);
  jardinera(16.3, 17.6, 2.4, -0.3, 1.45);
  jardinera(16.3, 17.6, 1.6, -1.2, -0.3);
  jardinera(17.6, 26.2, 1.7, -1.2, 1.45);
  jardinera(26.2, 29.85, 1.7, -1.2, 1.15);
  // basement ventilation louvres
  for (const x of [19.3, 21.6, 23.6, 25.4, 27.6]){
    caja(x, x + 1.05, 0.55, 1.2, -1.24, -1.2, 'metal', DK);
    for (let j = 0; j < 5; j++) caja(x + 0.05, x + 1, 0.61 + j * 0.12, 0.66 + j * 0.12, -1.28, -1.24, 'metal', 0x565a5c);
  }

  // ---------- SIDES AND BACK ----------
  for (let k = 0; k < 4; k++){
    const y0 = F[k] + 0.1, y1 = F[k] + H - 0.1;
    for (const z of [13, 17.5, 22.5]){
      ventana('izq', z, z + 2, y0, y1, 4.3, {vidrio: GM, marco: DK, nx: 2});
      ventana('der', z, z + 2, y0, y1, 24.75, {vidrio: GM, marco: DK, nx: 2});
    }
  }
  const pisos = [3.6].concat(F);
  for (const y of pisos){
    for (const x of [5.4, 9.3, 16.3, 20.6]){
      ventana('fondo', x, x + 2.9, y + 0.05, y + 1.5, 27.6, {vidrio: GM, marco: DK, nx: 3});
    }
    ventana('fondo', 13.6, 14.9, y + 0.5, y + 1.4, 27.6, {vidrio: GL, marco: DK});
  }
  ventana('fondo', 13.5, 15, 0, 2.3, 27.6, {vidrio: GD, marco: DK, nx: 2});
}
