export const medidas = { ancho: 6.4, fondo: 12.7, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x967b66, BR2 = 0x8c715d, BRS = 0x84705f, CON = 0x8d877d, DARK = 0x4d4640;
  const FR = 0x6f665c, GL = 0x7d8c98, WHITE = 0xd6d8d6;

  // Oblique street facade: s along the wall, d outward
  const L = Math.hypot(6.4, 2.1);
  const ux = 6.4 / L, uz = -2.1 / L, nx = -2.1 / L, nz = -6.4 / L;
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const F = (s, y, d) => [lim(s * ux + d * nx, 0, 6.4), y, 2.1 + s * uz + d * nz];
  // Back wall, slightly oblique
  const LB = Math.hypot(6.3, 0.5);
  const B = (s, y, d) => [
    lim(6.3 - s * 6.3 / LB + d * 0.5 / LB, 0, 6.3), y,
    lim(12.1 + s * 0.5 / LB + d * 6.3 / LB, 0, 12.7)
  ];

  function bx(P, s0, s1, y0, y1, d0, d1, m, c){
    cuad(P(s0,y0,d1), P(s1,y0,d1), P(s1,y1,d1), P(s0,y1,d1), m, c);
    cuad(P(s0,y0,d0), P(s0,y0,d1), P(s0,y1,d1), P(s0,y1,d0), m, c);
    cuad(P(s1,y0,d1), P(s1,y0,d0), P(s1,y1,d0), P(s1,y1,d1), m, c);
    cuad(P(s0,y1,d1), P(s1,y1,d1), P(s1,y1,d0), P(s0,y1,d0), m, c);
    cuad(P(s0,y0,d0), P(s1,y0,d0), P(s1,y0,d1), P(s0,y0,d1), m, c);
  }
  function flat(P, s0, s1, y0, y1, d, m, c){
    cuad(P(s0,y0,d), P(s1,y0,d), P(s1,y1,d), P(s0,y1,d), m, c);
  }
  function win(P, s0, s1, y0, y1, d, splits, cols, marco){
    const g = 0.06, o = d + 0.06;
    const e = [0].concat(splits, [1]);
    for (let i = 0; i < e.length - 1; i++){
      flat(P, s0 + (s1 - s0) * e[i], s0 + (s1 - s0) * e[i+1], y0, y1, d + 0.02, 'vidrio', cols[i % cols.length]);
      if (i > 0){
        const m = s0 + (s1 - s0) * e[i];
        bx(P, m - 0.025, m + 0.025, y0, y1, d, d + 0.05, 'metal', marco);
      }
    }
    bx(P, s0, s1, y0, y0 + g, d, o, 'metal', marco);
    bx(P, s0, s1, y1 - g, y1, d, o, 'metal', marco);
    bx(P, s0, s0 + g, y0, y1, d, o, 'metal', marco);
    bx(P, s1 - g, s1, y0, y1, d, o, 'metal', marco);
    bx(P, s0 - 0.06, s1 + 0.06, y0 - 0.08, y0, d, d + 0.09, 'ladrillo', BR2);
  }
  function stroke(s0, y0, s1, y1, w, d, c){
    const l = Math.hypot(s1 - s0, y1 - y0) || 1;
    const a = -(y1 - y0) / l * w / 2, b = (s1 - s0) / l * w / 2;
    cuad(F(s0+a,y0+b,d), F(s1+a,y1+b,d), F(s1-a,y1-b,d), F(s0-a,y0-b,d), 'liso', c);
  }

  // ---- Massing ----
  const D1 = -0.25, D2 = -0.1, D3 = 0;
  const H = 8.15, S2 = 3.05, S3 = 5.7;
  caja(0.12, 6.18, 0, 8.0, 2.6, 12.0, 'ladrillo', BRS);

  // Ground floor wall around the shop opening
  bx(F, 0, 1.25, 0, S2, -0.75, D1, 'ladrillo', BR2);
  bx(F, 2.9, L, 0, S2, -0.75, D1, 'ladrillo', BR2);
  bx(F, 1.25, 2.9, 2.68, S2, -0.75, D1, 'ladrillo', BR2);
  bx(F, 1.25, 2.9, 0, 0.55, -0.75, D1, 'concreto', CON);
  // Upper floors, each one projecting slightly
  bx(F, 0, L, S2, S3, -0.75, D2, 'ladrillo', BR);
  bx(F, 0, L, S3, H, -0.75, D3, 'ladrillo', BR);

  // Side party walls and back wall
  const levels = [[0, S2, D1], [S2, S3, D2], [S3, H, D3]];
  for (const [y0, y1, d] of levels){
    cuad(F(0,y0,d), [0,y0,12.6], [0,y1,12.6], F(0,y1,d), 'ladrillo', BRS);
    cuad(F(L,y0,d), [6.3,y0,12.1], [6.3,y1,12.1], F(L,y1,d), 'ladrillo', BRS);
  }
  flat(B, 0, LB, 0, H, 0, 'ladrillo', BRS);
  bx(B, 0, LB, 2.9, 3.05, -0.1, 0.04, 'concreto', CON);
  bx(B, 0, LB, 5.6, 5.75, -0.1, 0.04, 'concreto', CON);

  // ---- Slab edges ----
  bx(F, 0, L, S3 - 0.14, S3 + 0.03, D2 - 0.1, 0.08, 'concreto', DARK);
  bx(F, 0, L, S3 + 0.03, S3 + 0.08, D2 - 0.1, 0.04, 'concreto', 0x6d6359);
  bx(F, 0, L, S2 - 0.08, S2 + 0.1, D1 - 0.1, 0.0, 'concreto', 0xaaa59b);

  // ---- Windows, 3rd floor ----
  win(F, 1.0, 2.8, 6.55, 7.75, D3, [0.42, 0.8], [GL, 0x74838f, 0x66747f], FR);
  win(F, 4.02, 5.86, 6.55, 7.75, D3, [0.32, 0.72], [GL, 0x82919c, GL], FR);
  // ---- Windows, 2nd floor ----
  win(F, 0.88, 2.68, 4.15, 5.3, D2, [0.25, 0.5, 0.76], [0xa65a62, 0xb0484f, 0xa65a62, 0x6c7178], FR);
  win(F, 3.93, 5.77, 4.15, 5.25, D2, [0.24, 0.5, 0.76], [GL, 0x8793a0, 0x7c8994, GL], FR);

  // ---- ALLIN shop sign ----
  bx(F, 0.36, 3.74, 3.12, 3.95, D2, 0.06, 'liso', 0x4c6d90);
  const ds = 0.07;
  flat(F, 2.65, 3.7, 3.16, 3.91, ds, 'liso', 0x7f9fb8);
  flat(F, 2.95, 3.3, 3.2, 3.75, ds + 0.01, 'liso', 0xb7a890);
  flat(F, 3.36, 3.62, 3.2, 3.62, ds + 0.01, 'liso', 0xa9bccb);
  const T = 0xeef0f0, dt = ds + 0.012, a = 3.2, b = 3.62, w = 0.075;
  // A L L I N
  stroke(0.82, a, 0.98, b, w, dt, T); stroke(1.14, a, 0.98, b, w, dt, T);
  stroke(0.88, 3.33, 1.08, 3.33, 0.06, dt + 0.002, T);
  for (const s of [1.27, 1.57]){
    stroke(s, a, s, b, w, dt, T);
    stroke(s - 0.037, a + 0.035, s + 0.2, a + 0.035, 0.07, dt + 0.002, T);
  }
  stroke(1.88, a, 1.88, b, w, dt, T);
  stroke(2.04, a, 2.04, b, w, dt, T);
  stroke(2.32, a, 2.32, b, w, dt, T);
  stroke(2.04, b - 0.03, 2.32, a + 0.03, w, dt + 0.002, T);
  // Small upper line in a 3x5 pixel font
  const font = {
    C: ['111','100','100','100','111'], I: ['111','010','010','010','111'],
    G: ['111','100','101','101','111'], A: ['010','101','111','101','101'],
    R: ['110','101','110','101','101'], E: ['111','100','110','100','111'],
    Y: ['101','101','010','010','010'], M: ['101','111','111','101','101'],
    S: ['111','100','111','001','111'], L: ['100','100','100','100','111'],
    N: ['110','101','101','101','101']
  };
  const txt = 'CIGARRERIA Y MISCELANEA', q = 0.024;
  for (let i = 0; i < txt.length; i++){
    const g = font[txt[i]];
    if (!g) continue;
    for (let r = 0; r < 5; r++){
      let c = 0;
      while (c < 3){
        if (g[r][c] === '1'){
          let e = c;
          while (e < 3 && g[r][e] === '1') e++;
          const s = 0.46 + i * 4 * q, y = 3.87 - r * 0.028;
          flat(F, s + c * q, s + e * q, y - 0.028, y, dt, 'liso', T);
          c = e;
        } else c++;
      }
    }
  }

  // ---- Ground floor ----
  // White metal side door
  bx(F, 0.1, 0.98, 0.1, 2.72, D1, D1 + 0.05, 'metal', 0x9a9c9b);
  for (let i = 0; i < 6; i++){
    bx(F, 0.16 + i * 0.128, 0.265 + i * 0.128, 0.16, 2.3, D1 + 0.05, D1 + 0.075, 'metal', WHITE);
  }
  flat(F, 0.16, 0.92, 2.36, 2.66, D1 + 0.06, 'vidrio', 0x59636b);

  // Shop entrance, recessed
  const DR = -0.62;
  flat(F, 1.25, 2.9, 0.55, 2.68, DR, 'liso', 0x25272a);
  flat(F, 1.3, 2.05, 0.6, 2.35, DR + 0.05, 'vidrio', 0x8b9a9c);
  flat(F, 2.1, 2.85, 0.6, 2.3, DR + 0.03, 'vidrio', 0x2c3236);
  bx(F, 1.25, 2.9, 2.36, 2.68, DR, D1 - 0.03, 'metal', 0xa7a79f);
  for (const s of [1.25, 1.62, 2.03, 2.83]){
    bx(F, s, s + 0.06, 0.55, 2.38, DR, DR + 0.1, 'metal', WHITE);
  }
  bx(F, 1.25, 2.09, 0.55, 0.63, DR, DR + 0.1, 'metal', WHITE);
  bx(F, 1.25, 2.09, 1.2, 1.25, DR, DR + 0.1, 'metal', WHITE);
  for (let i = 1; i < 6; i++){
    bx(F, 2.09 + i * 0.123, 2.105 + i * 0.123, 0.6, 2.3, DR + 0.03, DR + 0.06, 'metal', 0x54585a);
  }
  // Entrance steps
  bx(F, 1.2, 3.2, 0, 0.36, D1, D1 + 0.3, 'concreto', CON);
  bx(F, 1.2, 3.45, 0, 0.18, D1, D1 + 0.6, 'concreto', 0x969087);

  // Barred window
  win(F, 3.2, 5.15, 1.72, 2.82, D1, [0.33, 0.66], [0x7f8a8c, 0x8d9797], 0xb9b8b0);
  for (let i = 1; i < 14; i++){
    const s = 3.2 + i * 1.95 / 14;
    bx(F, s - 0.01, s + 0.01, 1.72, 2.82, D1 + 0.08, D1 + 0.1, 'metal', 0xcfcec6);
  }
  for (let i = 0; i < 5; i++){
    const y = 1.76 + i * 0.255;
    bx(F, 3.18, 5.17, y - 0.012, y + 0.012, D1, D1 + 0.11, 'metal', 0xcfcec6);
  }

  // Painted plinth
  bx(F, 3.0, L, 0, 0.68, D1, D1 + 0.03, 'liso', 0x9aa3af);
  // Utility meters
  bx(F, 5.42, 6.0, 1.05, 1.72, D1, D1 + 0.07, 'metal', 0x77736c);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++){
    flat(F, 5.47 + i * 0.27, 5.68 + i * 0.27, 1.1 + j * 0.31, 1.35 + j * 0.31, D1 + 0.08, 'liso', 0x96938b);
  }
  // Black graffiti
  const dg = D1 + 0.045, INK = 0x26262b;
  function ring(cs, cy, rs, ry, w, c, from, to){
    const n = 14;
    for (let i = 0; i < n; i++){
      const t0 = from + (to - from) * i / n, t1 = from + (to - from) * (i + 1) / n;
      stroke(cs + rs * Math.cos(t0), cy + ry * Math.sin(t0), cs + rs * Math.cos(t1), cy + ry * Math.sin(t1), w, dg, c);
    }
  }
  const TAU = Math.PI * 2;
  ring(3.85, 0.72, 0.48, 0.48, 0.09, INK, 0, TAU);
  ring(3.85, 0.72, 0.22, 0.26, 0.05, INK, 0, TAU);
  ring(4.72, 0.78, 0.46, 0.52, 0.09, INK, 0, TAU);
  ring(4.7, 0.8, 0.2, 0.28, 0.05, INK, 0, TAU);
  ring(3.75, 1.38, 0.5, 0.18, 0.09, INK, 0, TAU);
  ring(4.65, 1.4, 0.5, 0.16, 0.08, INK, 0, TAU);
  ring(5.18, 1.25, 0.18, 0.26, 0.07, INK, 0, TAU);
  stroke(3.55, 0.45, 4.15, 1.1, 0.06, dg + 0.004, INK);
  stroke(4.28, 0.35, 4.3, 1.4, 0.08, dg + 0.004, INK);
  stroke(4.4, 1.1, 5.05, 0.5, 0.06, dg + 0.004, INK);
  // Small blue tag
  const TAG = 0x4d5f91;
  ring(5.7, 0.34, 0.2, 0.2, 0.03, TAG, 0, TAU);
  stroke(5.45, 0.15, 5.75, 0.58, 0.03, dg + 0.004, TAG);
  stroke(5.75, 0.58, 5.9, 0.12, 0.03, dg + 0.004, TAG);
  stroke(5.9, 0.12, 6.1, 0.5, 0.03, dg + 0.004, TAG);

  // Downspout at the right end
  bx(F, L - 0.16, L - 0.07, 0, S3 - 0.14, D1, D2 + 0.08, 'metal', 0x77746e);
  bx(F, L - 0.16, L - 0.07, S3, H, D3, D3 + 0.08, 'metal', 0x77746e);

  // ---- Back windows ----
  for (let f = 0; f < 3; f++){
    const y = [1.1, 4.1, 6.6][f];
    win(B, 0.9, 2.4, y, y + 1.15, 0, [0.5], [GL, 0x71808b], FR);
    win(B, 3.9, 5.4, y, y + 1.15, 0, [0.5], [GL, 0x71808b], FR);
  }

  // ---- Corrugated pitched roof ----
  const YE = 8.2, YR = 8.95;
  const mix = (p, r, t) => [p[0]+(r[0]-p[0])*t, p[1]+(r[1]-p[1])*t, p[2]+(r[2]-p[2])*t];
  const e0 = F(0, YE, 0.14), e1 = F(L, YE, 0.14);
  const r0 = [0, YR, 8.0], r1 = [6.35, YR, 5.9];
  const k0 = [0, YE, 12.7], k1 = [6.3, YE, 12.2];
  const N = 26;
  for (let i = 0; i < N; i++){
    const t0 = i / N, t1 = (i + 1) / N, c = i % 2 ? 0x6b6862 : 0x7d7a73;
    cuad(mix(e0,e1,t0), mix(e0,e1,t1), mix(r0,r1,t1), mix(r0,r1,t0), 'concreto', c);
    cuad(mix(r0,r1,t0), mix(r0,r1,t1), mix(k0,k1,t1), mix(k0,k1,t0), 'concreto', c);
    // Wavy tile ends along the eave
    bx(F, t0 * L + 0.03, t0 * L + 0.17, YE - 0.05, YE + 0.05, -0.05, 0.15, 'concreto', 0x5b554e);
  }
  bx(F, 0, L, H - 0.1, YE, -0.1, 0.07, 'concreto', 0x5a5048);
  // Gable ends
  const gable = (p, r, k) => cuad(p, r, k, mix(p, k, 0.5), 'ladrillo', BRS);
  gable([0, H, 2.1], r0, [0, H, 12.6]);
  gable([6.4, H, 0], r1, [6.3, H, 12.1]);

  // ---- Rear rooftop shelter ----
  caja(3.95, 6.1, 8.0, 9.3, 7.0, 10.0, 'liso', 0x77756f);
  inclinado(3.8, 6.22, 9.28, 6.8, 9.7, 10.2, 'metal', 0x5c605f);
  for (const x of [3.95, 6.1]){
    cuad([x,9.29,7.0], [x,9.29,10.0], [x,9.67,10.0], [x,9.305,7.0], 'liso', 0x77756f);
  }
  pano('fondo', 3.95, 6.1, 9.28, 9.67, 10.0, 'liso', 0x77756f);
  ventana('frente', 4.3, 5.75, 8.92, 9.22, 7.0, {vidrio: 0x66727a, marco: 0x55524d, nx: 3, grosor: 0.04});
}
