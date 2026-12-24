export const medidas = { ancho: 10.6, fondo: 19.1, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 10.4;
  const CON = 0xab8769, CON2 = 0x9f7c60, JUNTA = 0x876750, MARCO = 0x15191d;
  const OSC = 0x1d252b, CLARO = 0x5b6873, MEDIO = 0x343f48;
  // Outline, slightly inset so that every detail stays inside the lot
  const A = [0.8, 1.8], B = [4.0, 0.2], C = [4.0, 5.16], D = [10.5, 1.96], E = [10.5, 18.92], F = [0.12, 18.92];

  const largo = (P, Q) => Math.sqrt((Q[0]-P[0])*(Q[0]-P[0]) + (Q[1]-P[1])*(Q[1]-P[1]));
  // Point on wall P-Q at s metres, height y, offset outward by o
  const pt = (P, Q, s, y, o) => {
    const L = largo(P, Q), dx = (Q[0]-P[0])/L, dz = (Q[1]-P[1])/L;
    return [P[0] + dx*s + dz*o, y, P[1] + dz*s - dx*o];
  };
  const panel = (P, Q, s0, s1, y0, y1, o, mat, col) =>
    cuad(pt(P,Q,s0,y0,o), pt(P,Q,s1,y0,o), pt(P,Q,s1,y1,o), pt(P,Q,s0,y1,o), mat, col);

  // Glazing with irregular columns and rows
  const vidriera = (P, Q, cols, rows, o, color) => {
    const g = 0.035, n = cols.length - 1, m = rows.length - 1;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++)
      panel(P, Q, cols[i], cols[i+1], rows[j], rows[j+1], o, 'vidrio', color(i, j));
    for (let i = 0; i <= n; i++) {
      const s = Math.min(Math.max(cols[i], cols[0] + g), cols[n] - g);
      panel(P, Q, s - g, s + g, rows[0], rows[m], o + 0.03, 'metal', MARCO);
    }
    for (let j = 0; j <= m; j++) {
      const y = Math.min(Math.max(rows[j], rows[0] + g), rows[m] - g);
      panel(P, Q, cols[0], cols[n], y - g, y + g, o + 0.035, 'metal', MARCO);
    }
  };

  // Board-marked concrete: vertical grooves and horizontal pour joints
  const vetas = (P, Q, s0, s1, y0, y1) => {
    const n = Math.max(1, Math.round((s1 - s0) / 0.6));
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      panel(P, Q, s - 0.012, s + 0.012, y0, y1, 0.012, 'liso', i % 3 === 0 ? JUNTA : CON2);
    }
    [3.2, 6.9].forEach(y => {
      if (y > y0 && y < y1) panel(P, Q, s0, s1, y - 0.025, y + 0.025, 0.014, 'liso', JUNTA);
    });
  };

  // Inner solid and roof terrace
  caja(1.6, 10.4, 0, H - 0.1, 5.7, 18.8, 'concreto', CON);
  const p3 = (p, y) => [p[0], y, p[1]];
  cuad(p3(A,H), p3(F,H), p3(C,H), p3(B,H), 'concreto', 0x8d8a82);
  cuad(p3(C,H), p3(F,H), p3(E,H), p3(D,H), 'concreto', 0x8d8a82);

  // ---- Left side facade, running from the back (s = 0) to the glazed corner
  const LI = largo(F, A), g0 = 2.45, g1 = 11.65, gy = 4.5, R = 0.45;
  panel(F, A, 0, g0, 0, gy, 0, 'concreto', CON);
  panel(F, A, g1, LI, 0, gy, 0, 'concreto', CON);
  panel(F, A, 0, LI, gy, H, 0, 'concreto', CON);
  vetas(F, A, 0, g0, 0, gy);
  vetas(F, A, g1, LI, 0, gy);
  vetas(F, A, 0, LI, gy, H);
  // Recessed ground floor glazing with its reveals
  [g0, g1].forEach(s => cuad(pt(F,A,s,0,0), pt(F,A,s,0,-R), pt(F,A,s,gy,-R), pt(F,A,s,gy,0), 'concreto', CON2));
  cuad(pt(F,A,g0,gy,0), pt(F,A,g1,gy,0), pt(F,A,g1,gy,-R), pt(F,A,g0,gy,-R), 'concreto', CON2);
  const colsPB = [];
  for (let i = 0; i <= 8; i++) colsPB.push(g0 + (g1 - g0) * i / 8);
  vidriera(F, A, colsPB, [0, 2.7, gy], -R, () => OSC);
  // Upper window, reaching the roof edge
  const colsS = [];
  for (let i = 0; i <= 5; i++) colsS.push(3.65 + 5.8 * i / 5);
  vidriera(F, A, colsS, [5.9, 7.3, 9.7, H - 0.05], 0.03, (i, j) => j === 1 ? CLARO : (j === 0 ? MEDIO : OSC));
  // Side part of the glazed corner
  const filas = [3.35, 4.75, 5.95, 7.4, 9.7, H - 0.05];
  const tono = (i, j) => j === 3 ? CLARO : (j === 4 ? MEDIO : (j === 2 && i % 2 === 0 ? MEDIO : OSC));
  vidriera(F, A, [LI - 3.1, LI - 2.05, LI - 1.0, LI], filas, 0.03, tono);

  // ---- Oblique front with the large glazed bay
  const LF = largo(A, B);
  panel(A, B, 0, LF, 0, H, 0, 'concreto', CON);
  vetas(A, B, 0, LF, 0, 3.35);
  vidriera(A, B, [0, 0.5, 1.55, 2.58, LF], filas, 0.03, tono);

  // ---- Return of the setback
  const LR = largo(B, C);
  panel(B, C, 0, LR, 0, H, 0, 'concreto', CON);
  vetas(B, C, 0, LR, 0, H);

  // ---- Oblique concrete front on the right, with dark entrance
  const LD = largo(C, D);
  panel(C, D, 0, LD, 0, H, 0, 'concreto', CON);
  vetas(C, D, 0, LD, 0, H);
  panel(C, D, 2.6, 5.2, 8.45, H - 0.1, 0.009, 'concreto', 0x99694d);
  vidriera(C, D, [5.5, 6.3, 7.1], [0, 2.6, 4.0], 0.03, () => OSC);

  // ---- Right party wall and back
  const LP = largo(D, E);
  panel(D, E, 0, LP, 0, H, 0, 'concreto', CON);
  [3.2, 6.9].forEach(y => panel(D, E, 0, LP, y - 0.025, y + 0.025, 0.014, 'liso', JUNTA));
  const LB = largo(E, F);
  panel(E, F, 0, LB, 0, H, 0, 'concreto', CON);
  vetas(E, F, 0, LB, 0, H);
  for (let k = 0; k < 2; k++) {
    const y = 4.3 + k * 3.1;
    ventana('fondo', 1.4, 4.4, y, y + 1.9, 18.92, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', 6.2, 9.2, y, y + 1.9, 18.92, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 4.8, 5.9, 0, 2.4, 18.92, {vidrio: OSC, marco: MARCO, nx: 1, ny: 1});

  // ---- Dark coping and continuous glass balustrade
  [[A,B],[B,C],[C,D],[D,E],[E,F],[F,A]].forEach(([P, Q]) => {
    const L = largo(P, Q);
    panel(P, Q, 0, L, H - 0.06, H + 0.06, 0.07, 'metal', 0x2b2f31);
    cuad(pt(P,Q,0,H+0.06,0.07), pt(P,Q,L,H+0.06,0.07), pt(P,Q,L,H+0.06,-0.12), pt(P,Q,0,H+0.06,-0.12), 'metal', 0x2b2f31);
    panel(P, Q, 0, L, H, H + 1.1, 0, 'vidrio', 0x9db8b2);
    panel(P, Q, 0, L, H + 1.08, H + 1.13, 0.01, 'metal', 0x5d6b69);
    const n = Math.max(1, Math.round(L / 1.5));
    for (let i = 0; i <= n; i++) {
      const s = Math.min(Math.max(L * i / n, 0.02), L - 0.02);
      panel(P, Q, s - 0.015, s + 0.015, H, H + 1.1, 0.012, 'metal', 0x6f7f7c);
    }
  });

  // ---- Set-back upper volume at the rear
  const tx0 = 6.3, tx1 = 10.4, tz0 = 12.5, tz1 = 18.8, ty = 13.4, top = 15.9;
  caja(tx0, tx1, H - 0.1, ty, tz0, tz1, 'concreto', CON);
  caja(5.3, tx0, H - 0.1, ty - 0.1, 13.2, tz1 - 0.1, 'vidrio', OSC);
  for (let i = 0; i <= 4; i++) {
    const z = 13.2 + 5.4 * i / 4;
    caja(5.26, 5.32, H, ty - 0.1, z, z + 0.06, 'metal', MARCO);
  }
  caja(tx0 - 0.1, tx1 + 0.05, ty, top, tz0 - 0.1, tz1 + 0.05, 'concreto', 0x4b4038);
  // Vertical boarding of the dark crown
  for (let i = 1; i < 11; i++) {
    const x = tx0 - 0.1 + 4.25 * i / 11;
    pano('frente', x - 0.015, x + 0.015, ty, top, tz0 - 0.115, 'liso', 0x332b26);
  }
  for (let i = 1; i < 16; i++) {
    const z = tz0 - 0.1 + 6.45 * i / 16;
    pano('izq', z - 0.015, z + 0.015, ty, top, tx0 - 0.115, 'liso', 0x332b26);
  }
  ventana('frente', 7.0, 8.6, H + 0.1, 12.0, tz0, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 8.9, 10.3, H + 0.1, ty - 0.05, tz0, {vidrio: OSC, marco: MARCO, nx: 2, ny: 3});
  ventana('fondo', 7.0, 9.6, 11.2, 12.8, tz1, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
}
