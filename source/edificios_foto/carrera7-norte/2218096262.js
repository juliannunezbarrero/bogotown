export const medidas = { ancho: 20.3, fondo: 22.0, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x213b36, JUNTA = 0x48625a, BLANCO = 0xe6e6e3, CREMA = 0xcdc5a9;
  const CORTINA = 0xa8977a, CORT2 = 0x7d6f58, AZUL = 0x223f8f, ROJO = 0xc02a35, NEGRO = 0x23262a;
  const VID = 0x2b3a42, MARCO = 0x4a4d4e, LADR = 0x9c5f43;

  // Oblique wall frame: u runs left to right seen from outside, o is outward
  function muro(ax, az, bx, bz){
    const L = Math.hypot(bx - ax, bz - az);
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    return { L: L, p: function(u, y, o){ return [ax + dx * u + dz * o, y, az + dz * u - dx * o]; } };
  }
  function plano(W, u0, u1, y0, y1, o, mat, col){
    cuad(W.p(u0, y0, o), W.p(u1, y0, o), W.p(u1, y1, o), W.p(u0, y1, o), mat, col);
  }
  function bloque(W, u0, u1, y0, y1, o0, o1, mat, col){
    plano(W, u0, u1, y0, y1, o1, mat, col);
    cuad(W.p(u0, y0, o0), W.p(u0, y0, o1), W.p(u0, y1, o1), W.p(u0, y1, o0), mat, col);
    cuad(W.p(u1, y0, o1), W.p(u1, y0, o0), W.p(u1, y1, o0), W.p(u1, y1, o1), mat, col);
    cuad(W.p(u0, y1, o1), W.p(u1, y1, o1), W.p(u1, y1, o0), W.p(u0, y1, o0), mat, col);
    cuad(W.p(u0, y0, o0), W.p(u1, y0, o0), W.p(u1, y0, o1), W.p(u0, y0, o1), mat, col);
  }
  function linea(W, ua, ya, ub, yb, o, g, col){
    const l = Math.hypot(ub - ua, yb - ya) || 1;
    const tx = (ub - ua) / l * g / 2, ty = (yb - ya) / l * g / 2;
    const a = ua - tx * 0.6, b = ya - ty * 0.6, c = ub + tx * 0.6, d = yb + ty * 0.6;
    cuad(W.p(a + ty, b - tx, o), W.p(c + ty, d - tx, o), W.p(c - ty, d + tx, o), W.p(a - ty, b + tx, o), 'liso', col);
  }
  const FU = {
    A: '00 03 14 23 20|02 22', B: '00 04 14 23 12 21 10 00|02 12', C: '23 14 03 01 10 21',
    D: '00 04 14 23 21 10 00', E: '24 04 00 20|02 12', G: '23 14 03 01 10 21 22 12',
    I: '10 14', L: '04 00 20', N: '00 04 20 24', O: '10 01 03 14 23 21 10',
    P: '00 04 14 23 12 02', R: '00 04 14 23 12 02|12 20', S: '23 14 03 21 10 01',
    T: '04 24|14 10', U: '04 01 10 21 24'
  };
  function texto(W, s, u0, u1, y0, y1, o, g, col){
    const paso = (u1 - u0) / s.length, w = paso * 0.66, h = y1 - y0;
    for (let i = 0; i < s.length; i++){
      const f = FU[s[i]];
      if (!f) continue;
      const b = u0 + paso * i + paso * 0.17;
      f.split('|').forEach(function(t){
        const q = t.split(' ');
        for (let k = 0; k + 1 < q.length; k++){
          linea(W, b + Number(q[k][0]) * w / 2, y0 + Number(q[k][1]) * h / 4,
            b + Number(q[k + 1][0]) * w / 2, y0 + Number(q[k + 1][1]) * h / 4, o, g, col);
        }
      });
    }
  }
  function elipse(W, u, y, ru, ry, o, col){
    const n = 8;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, m = a + Math.PI / n, b = a + 2 * Math.PI / n;
      cuad(W.p(u, y, o), W.p(u + ru * Math.cos(a), y + ry * Math.sin(a), o),
        W.p(u + ru * Math.cos(m), y + ry * Math.sin(m), o),
        W.p(u + ru * Math.cos(b), y + ry * Math.sin(b), o), 'liso', col);
    }
  }
  function pilar(W, u0, u1, y1, col, junta){
    plano(W, u0, u1, 0, y1, 0, 'liso', col);
    for (let y = 0.3; y < y1 - 0.05; y += 0.3) plano(W, u0, u1, y - 0.008, y + 0.008, 0.012, 'liso', junta);
    const n = Math.max(1, Math.round((u1 - u0) / 0.3));
    for (let i = 1; i < n; i++){
      const u = u0 + (u1 - u0) * i / n;
      plano(W, u - 0.008, u + 0.008, 0, y1, 0.012, 'liso', junta);
    }
  }
  function cortina(W, u0, u1, y0, y1){
    plano(W, u0, u1, y0, y1, -0.12, 'metal', CORTINA);
    for (let y = y0 + 0.12; y < y1; y += 0.12) plano(W, u0, u1, y - 0.012, y + 0.012, -0.105, 'liso', CORT2);
    bloque(W, u0, u1, y0, y0 + 0.06, -0.25, -0.08, 'metal', CORT2);
  }
  // Recessed opening: glass below ys, roller shutter above
  function vano(W, u0, u1, y0, y1, ys, nx){
    const r = -0.28;
    cuad(W.p(u0, y0, r), W.p(u0, y0, 0), W.p(u0, y1, 0), W.p(u0, y1, r), 'liso', VERDE);
    cuad(W.p(u1, y0, 0), W.p(u1, y0, r), W.p(u1, y1, r), W.p(u1, y1, 0), 'liso', VERDE);
    cuad(W.p(u0, y1, 0), W.p(u1, y1, 0), W.p(u1, y1, r), W.p(u0, y1, r), 'liso', 0x8b8b86);
    cuad(W.p(u0, y0, 0), W.p(u1, y0, 0), W.p(u1, y0, r), W.p(u0, y0, r), 'concreto', 0x8b8780);
    if (y0 > 0) plano(W, u0, u1, 0, y0, 0, 'concreto', 0x8b8780);
    if (ys > y0 + 0.1){
      plano(W, u0, u1, y0, ys, r, 'vidrio', VID);
      for (let i = 0; i <= nx; i++){
        const u = u0 + 0.03 + (u1 - u0 - 0.06) * i / nx;
        bloque(W, u - 0.03, u + 0.03, y0, ys, r, r + 0.06, 'metal', MARCO);
      }
      bloque(W, u0, u1, y0, y0 + 0.08, r, r + 0.06, 'metal', MARCO);
      bloque(W, u0, u1, ys - 0.06, ys, r, r + 0.06, 'metal', MARCO);
    }
    if (ys < y1 - 0.05) cortina(W, u0, u1, ys, y1);
  }
  function banner(W, u0, u1, y0, y1, o){
    bloque(W, u0, u1, y0, y1, o - 0.05, o, 'liso', AZUL);
    const c = (u0 + u1) / 2, w = u1 - u0, h = y1 - y0;
    plano(W, c - w * 0.27, c + w * 0.27, y1 - h * 0.27, y1 - h * 0.06, o + 0.012, 'liso', 0xf0f0f0);
    texto(W, 'S', c - w * 0.3, c + w * 0.3, y1 - h * 0.25, y1 - h * 0.08, o + 0.024, 0.035, AZUL);
    texto(W, 'SAN LUIS', u0 + 0.03, u1 - 0.03, y1 - h * 0.36, y1 - h * 0.31, o + 0.012, 0.014, 0xffffff);
    for (let i = 0; i < 3; i++)
      plano(W, u0 + w * 0.12, u1 - w * 0.12, y0 + h * (0.1 + i * 0.1), y0 + h * (0.14 + i * 0.1), o + 0.012, 'liso', 0xdfe6f5);
  }
  function sonrisa(W, u0, u1, y0, y1){
    const o = -0.17, c = (u0 + u1) / 2, m = y0 + (y1 - y0) * 0.45, w = u1 - u0, h = y1 - y0;
    bloque(W, u0, u1, y0, y1, -0.24, o, 'liso', 0xdba898);
    plano(W, u0, u1, y1 - h * 0.18, y1, o + 0.012, 'liso', 0xe9d3cb);
    elipse(W, c, m, w * 0.42, h * 0.27, o + 0.02, 0xc34a5c);
    elipse(W, c, m, w * 0.33, h * 0.18, o + 0.032, 0x5e1e28);
    plano(W, c - w * 0.24, c + w * 0.24, m + h * 0.01, m + h * 0.11, o + 0.044, 'liso', 0xfafafa);
    for (let i = 1; i < 6; i++){
      const u = c - w * 0.24 + w * 0.08 * i;
      plano(W, u - 0.006, u + 0.006, m + h * 0.01, m + h * 0.11, o + 0.055, 'liso', 0xbdb5b5);
    }
  }
  function avisoTodo(W, u0, u1, y0, y1){
    const m = u0 + (u1 - u0) * 0.58, h = y1 - y0;
    bloque(W, u0, u1, y0, y1, 0, 0.14, 'metal', 0x5b6066);
    plano(W, u0 + 0.04, m, y0 + 0.04, y1 - 0.04, 0.155, 'liso', ROJO);
    plano(W, m, u1 - 0.04, y0 + 0.04, y1 - 0.04, 0.155, 'liso', 0x24478f);
    texto(W, 'PAGA', u0 + 0.25, m - 0.25, y0 + h * 0.62, y0 + h * 0.8, 0.17, 0.035, 0xf4d44a);
    texto(W, 'TODO', u0 + 0.12, m - 0.1, y0 + h * 0.26, y0 + h * 0.54, 0.17, 0.06, 0xffffff);
    plano(W, u0 + 0.2, m - 0.2, y0 + h * 0.13, y0 + h * 0.18, 0.17, 'liso', 0xf4d44a);
    plano(W, m + 0.15, u1 - 0.18, y0 + h * 0.48, y0 + h * 0.62, 0.17, 'liso', 0xf0d060);
    plano(W, m + 0.2, u1 - 0.25, y0 + h * 0.3, y0 + h * 0.36, 0.17, 'liso', 0xe8eef8);
  }

  // Plan vertices, slightly inside the lot
  const F0 = [2.445, 8.264], B = [11.821, 3.375], C = [20.1, 0.391], D = [20.1, 20.927], L0 = [2.384, 9.757];
  const f1 = muro(F0[0], F0[1], B[0], B[1]);
  const f2 = muro(B[0], B[1], C[0], C[1]);
  const ch = muro(L0[0], L0[1], F0[0], F0[1]);
  const iz = muro(D[0], D[1], L0[0], L0[1]);
  const de = muro(C[0], C[1], D[0], D[1]);
  const YR = 3.6, HF = 4.65, HL = 4.0, LF = 2.95, LL = 2.8;

  // Massing core and flat roof
  caja(12, 20, 0, YR - 0.03, 4.5, 14, 'concreto', 0x8d8b86);
  function p3(v, y){ return [v[0], y, v[1]]; }
  cuad(p3(L0, YR), p3(F0, YR), p3(B, YR), p3(D, YR), 'concreto', 0x8f8e8a);
  cuad(p3(B, YR), p3(C, YR), p3(D, YR), p3(D, YR), 'concreto', 0x8f8e8a);

  // White upper walls with parapets
  function alto(W, y0, y1, col){
    bloque(W, 0, W.L, y0, y1, -0.2, 0, 'liso', col);
    bloque(W, 0, W.L, y1, y1 + 0.05, -0.2, 0.03, 'concreto', 0xbdbcb6);
  }
  alto(f1, LF, HF, BLANCO);
  alto(f2, LF, HF, BLANCO);
  alto(ch, LF, HL, BLANCO);
  alto(iz, LL, HL, BLANCO);
  // Party wall
  plano(de, 0, de.L, 0, YR, 0, 'ladrillo', LADR);
  bloque(de, 0, de.L, YR, 4.3, -0.2, 0, 'ladrillo', LADR);

  // ---------- Main facade, left stretch ----------
  [[0, 0.5], [2.1, 2.6], [4.6, 5.0], [7.2, 7.8], [10.0, f1.L]].forEach(function(q){ pilar(f1, q[0], q[1], LF, VERDE, JUNTA); });
  vano(f1, 0.5, 2.1, 0, LF, 2.3, 2);
  vano(f1, 2.6, 4.6, 0, LF, LF, 3);
  vano(f1, 5.0, 7.2, 0, LF, 2.55, 2);
  vano(f1, 7.8, 10.0, 0, LF, 2.2, 2);
  // Cash machine front in the first bay
  bloque(f1, 0.62, 1.2, 0.08, 1.9, -0.26, -0.12, 'metal', 0x9aa3a8);
  plano(f1, 0.72, 1.1, 1.15, 1.55, -0.105, 'liso', 0x2f5fa8);
  // Beige awning
  cuad(f1.p(2.5, 2.95, 0.02), f1.p(4.75, 2.95, 0.02), f1.p(4.75, 2.6, 0.65), f1.p(2.5, 2.6, 0.65), 'liso', 0xc9bea5);
  cuad(f1.p(2.5, 2.6, 0.65), f1.p(4.75, 2.6, 0.65), f1.p(4.75, 2.46, 0.65), f1.p(2.5, 2.46, 0.65), 'liso', 0xb3a78d);
  // Clinic entrance
  bloque(f1, 5.0, 7.2, 2.55, 2.93, -0.12, 0.05, 'liso', 0xe9e9e6);
  texto(f1, 'LABORATORIO CLINICO', 5.08, 7.12, 2.65, 2.83, 0.065, 0.025, AZUL);
  banner(f1, 6.5, 7.12, 0.25, 2.3, -0.15);
  sonrisa(f1, 7.9, 9.3, 0.35, 2.15);
  banner(f1, 9.4, 9.93, 0.35, 2.1, -0.15);

  // Signs
  avisoTodo(f1, 0.08, 2.3, 3.05, 4.2);
  bloque(f1, 2.36, 4.7, 3.05, 4.25, 0, 0.14, 'liso', NEGRO);
  elipse(f1, 3.5, 3.86, 0.2, 0.16, 0.155, 0xc7a545);
  plano(f1, 2.75, 4.3, 3.5, 3.62, 0.155, 'liso', 0xc7a545);
  plano(f1, 3.0, 4.05, 3.32, 3.38, 0.155, 'liso', 0xb9b3a0);
  bloque(f1, 4.78, 10.15, 3.02, 4.5, 0, 0.16, 'liso', 0xd5d8dc);
  plano(f1, 4.84, 10.09, 3.08, 4.44, 0.175, 'liso', AZUL);
  plano(f1, 4.98, 5.72, 3.42, 4.32, 0.187, 'liso', 0xf2f2f2);
  texto(f1, 'S', 5.05, 5.65, 3.52, 4.22, 0.2, 0.08, AZUL);
  linea(f1, 5.35, 3.47, 5.35, 4.27, 0.21, 0.035, 0x6d7685);
  texto(f1, 'SAN LUIS', 4.92, 5.8, 3.2, 3.33, 0.19, 0.025, 0xffffff);
  texto(f1, 'ODONTOLOGIA', 5.85, 10.02, 3.95, 4.33, 0.19, 0.075, 0xffffff);
  texto(f1, 'ORTODONCIA', 6.15, 9.75, 3.49, 3.83, 0.19, 0.07, 0xffffff);
  texto(f1, 'LABORATORIO CLINICO', 5.95, 9.95, 3.17, 3.37, 0.19, 0.045, 0xffffff);

  // ---------- Main facade, right stretch ----------
  [[0, 0.25], [3.4, 4.0], [6.1, 6.6], [8.4, f2.L]].forEach(function(q){ pilar(f2, q[0], q[1], LF, VERDE, JUNTA); });
  vano(f2, 0.25, 3.4, 0, LF, 2.25, 3);
  sonrisa(f2, 0.35, 2.4, 0.35, 2.2);
  plano(f2, 1.34, 1.4, 0.35, 2.2, -0.1, 'metal', MARCO);
  banner(f2, 2.6, 3.3, 0.35, 2.15, -0.15);
  vano(f2, 4.0, 6.1, 0, LF, 2.25, 2);
  vano(f2, 6.6, 8.4, 0, LF, 0, 1);

  // ---------- Chamfered corner, cream mosaic and graffiti ----------
  pilar(ch, 0, ch.L, LF, CREMA, 0xaaa389);
  [[0.15, 2.1, 0.4, 2.4], [0.4, 2.4, 0.5, 2.0], [0.5, 2.0, 0.75, 2.45], [0.75, 2.45, 0.8, 2.05],
   [0.8, 2.05, 1.1, 2.4], [1.1, 2.4, 1.3, 2.0], [0.2, 2.2, 1.35, 2.25],
   [0.25, 1.25, 0.4, 1.5], [0.4, 1.5, 0.5, 1.2], [0.5, 1.2, 0.7, 1.5], [0.7, 1.5, 0.85, 1.2], [0.85, 1.2, 1.2, 1.45],
   [0.3, 0.5, 0.45, 0.95], [0.45, 0.95, 0.65, 0.5], [0.65, 0.5, 0.8, 0.95], [0.8, 0.95, 1.0, 0.45],
   [1.0, 0.45, 1.25, 0.85], [0.25, 0.75, 1.3, 0.65]
  ].forEach(function(q){ linea(ch, q[0], q[1], q[2], q[3], 0.025, 0.045, 0x26262a); });
  plano(ch, 0.6, 0.9, 1.62, 1.9, 0.035, 'liso', 0xdde6ea);

  // ---------- Left street facade ----------
  [[0, 1.6], [3.4, 4.0], [6.0, 6.6], [8.2, 13.2], [15.2, 16.6], [19.6, iz.L]].forEach(function(q){ pilar(iz, q[0], q[1], LL, VERDE, JUNTA); });
  vano(iz, 1.6, 3.4, 0.45, LL, 0.45, 1);
  vano(iz, 4.0, 6.0, 0.45, LL, 2.3, 2);
  banner(iz, 4.08, 4.6, 0.6, 2.2, -0.15);
  vano(iz, 6.6, 8.2, 0.45, LL, 0.45, 1);
  vano(iz, 13.2, 15.2, 0.45, LL, 2.35, 2);
  bloque(iz, 13.2, 15.2, 0.45, 0.8, -0.26, -0.1, 'liso', 0xdededb);
  banner(iz, 13.75, 14.6, 0.85, 2.3, -0.15);
  vano(iz, 16.6, 19.6, 0.45, LL, 2.3, 3);
  bloque(iz, 18.5, 19.45, 0.5, 1.4, -0.26, -0.12, 'liso', 0x24478f);
  plano(iz, 18.5, 19.45, 1.28, 1.4, -0.1, 'liso', ROJO);

  // Brick steps along the side entrances
  for (let i = 0; i < 3; i++)
    bloque(iz, 0.4, 19.6, 0, 0.45 - i * 0.15, 0, 0.25 + i * 0.24, 'ladrillo', i % 2 ? 0x8f5a48 : 0x9b6550);

  avisoTodo(iz, 16.5, 19.8, 2.86, 3.86);
  const CEL = 0x3f93c4;
  bloque(iz, 8.6, 16.1, 2.84, 3.95, 0, 0.14, 'liso', 0xcfd9de);
  plano(iz, 8.65, 16.05, 2.88, 3.91, 0.155, 'liso', CEL);
  plano(iz, 8.8, 9.45, 3.15, 3.8, 0.167, 'liso', 0xf2f2f2);
  texto(iz, 'S', 8.86, 9.4, 3.22, 3.73, 0.18, 0.06, AZUL);
  texto(iz, 'ORTODONCIA', 9.6, 13.9, 3.4, 3.8, 0.17, 0.08, 0xffffff);
  texto(iz, 'ODONTOLOGIA GENERAL', 9.8, 13.7, 3.18, 3.31, 0.17, 0.03, 0x1c2f6b);
  texto(iz, 'LABORATORIO CLINICO', 9.8, 13.7, 2.95, 3.09, 0.17, 0.03, 0x1c2f6b);
  // Tooth artwork
  elipse(iz, 14.6, 3.45, 0.38, 0.32, 0.17, 0xf4f6f7);
  elipse(iz, 15.35, 3.4, 0.38, 0.32, 0.17, 0xe4edf1);
  linea(iz, 14.4, 3.3, 14.35, 3.0, 0.18, 0.14, 0xf4f6f7);
  linea(iz, 14.8, 3.3, 14.85, 3.0, 0.18, 0.14, 0xf4f6f7);
  linea(iz, 15.15, 3.25, 15.12, 2.99, 0.18, 0.14, 0xe4edf1);
  linea(iz, 15.55, 3.25, 15.58, 2.99, 0.18, 0.14, 0xe4edf1);
  // Small maroon sign over the side door
  bloque(iz, 4.1, 6.0, 2.95, 3.7, 0, 0.12, 'liso', 0x6e2a3a);
  texto(iz, 'SAN LUIS', 4.25, 5.85, 3.3, 3.52, 0.135, 0.035, 0xf0e6e0);
  plano(iz, 4.4, 5.7, 3.1, 3.16, 0.135, 'liso', 0xd8c8c0);

  // ---------- Roof: skylight sheets, antenna and thin posts ----------
  for (let i = 0; i < 3; i++){
    caja(12.8 + i * 2.4, 13.9 + i * 2.4, YR - 0.05, YR + 0.12, 7, 9.5, 'metal', 0xaeb4b4);
    techo(12.9 + i * 2.4, 13.8 + i * 2.4, 7.1, 9.4, YR + 0.135, 'vidrio', 0x8fa3a8);
  }
  caja(9.0, 9.05, YR - 0.05, 5.9, 10.5, 10.55, 'metal', 0x777a7c);
  caja(8.4, 9.65, 5.7, 5.73, 10.51, 10.54, 'metal', 0x8a8d8f);
  for (let i = 0; i < 5; i++)
    caja(8.45 + i * 0.28, 8.48 + i * 0.28, 5.7, 5.73, 10.2, 10.85, 'metal', 0x8a8d8f);
  caja(5.5, 5.55, YR - 0.05, 5.4, 8.6, 8.65, 'metal', 0x5e5a55);
  caja(14.5, 14.55, YR - 0.05, 5.5, 4.0, 4.05, 'metal', 0x5e5a55);
}
