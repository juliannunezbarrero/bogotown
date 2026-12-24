export const medidas = { ancho: 15.2, fondo: 35.4, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb3aea6, CON2 = 0xa8a39b, CONL = 0xbdb8b0, BRI = 0x9a5f45, BRI2 = 0x87503a;
  const COP = 0x5d5c60, GL = 0x2b3641, GL2 = 0x3c4a54, MAR = 0x6e6553, NEG = 0x24211f;
  const H = 14.5, TOP = 14.95, COR = 15.1;

  // ---------- main brick volumes ----------
  caja(3.8, 13.6, 0, H, 0.6, 30.5, 'ladrillo', BRI);
  caja(0, 3.8, 0, H, 0.6, 13.6, 'ladrillo', BRI);
  caja(0, 3.8, 0, H, 16.6, 30.5, 'ladrillo', BRI);
  caja(13.6, 14.6, 0, H, 0.6, 13.4, 'ladrillo', BRI);
  caja(13.6, 14.6, 0, H, 17.7, 30.5, 'ladrillo', BRI);
  caja(0, 4.9, 0, H, 30.5, 35.25, 'ladrillo', BRI);

  // ---------- roof and parapets ----------
  techo(3.8, 14.4, 0.8, 30.3, H + 0.03, 'concreto', 0x85827d);
  techo(0.2, 3.8, 0.8, 13.4, H + 0.03, 'concreto', 0x85827d);
  techo(0.2, 3.8, 16.8, 30.3, H + 0.03, 'concreto', 0x85827d);
  techo(0.2, 4.7, 30.3, 35.05, H + 0.03, 'concreto', 0x85827d);
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, 15.0, z0, z1, 'ladrillo', BRI);
    caja(x0, x1, 15.0, COR, z0, z1, 'metal', COP);
  };
  par(0, 14.6, 0.6, 0.8);
  par(14.4, 14.6, 0.8, 13.4);
  par(14.4, 14.6, 17.7, 30.3);
  par(4.9, 14.6, 30.3, 30.5);
  par(0, 0.2, 0.8, 13.4);
  par(0, 3.8, 13.4, 13.6);
  par(3.8, 4.0, 13.4, 16.8);
  par(0, 3.8, 16.6, 16.8);
  par(0, 0.2, 16.8, 35.05);
  par(4.7, 4.9, 30.5, 35.05);
  par(0, 4.9, 35.05, 35.25);
  // raised coping near the corners
  caja(9.6, 14.6, COR, 15.3, 0.6, 0.85, 'metal', COP);
  caja(14.35, 14.6, COR, 15.3, 0.85, 4.8, 'metal', COP);
  caja(14.35, 14.6, COR, 15.3, 26.2, 30.5, 'metal', COP);
  // low stair and lift housing, set well back
  caja(5.5, 9, H, 15.8, 14, 17.5, 'concreto', CON2);
  caja(5.4, 9.1, 15.8, 15.9, 13.9, 17.6, 'metal', COP);

  // ---------- face-local helpers: u along the face, d inward depth ----------
  const PF = 0, PD = 15.2, PB = 31.05;
  const B = (c, u0, u1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(u0, u1, y0, y1, PF + d0, PF + d1, m, col);
    else if (c === 'der') caja(PD - d1, PD - d0, y0, y1, u0, u1, m, col);
    else caja(u0, u1, y0, y1, PB - d1, PB - d0, m, col);
  };
  const Q = (c, u, y, d) => c === 'frente' ? [u, y, PF + d] : c === 'der' ? [PD - d, y, u] : [u, y, PB - d];
  const P = (c, d) => c === 'frente' ? PF + d : c === 'der' ? PD - d : PB - d;

  const SILL = [5.1, 8.2, 11.3], WH = 1.65;

  // projecting concrete bay with pilasters, recessed windows and glazed corners
  function cuerpo(c, U0, U1, wins, c0, c1) {
    B(c, U0, U1, 3.4, TOP, 0.4, 0.6, 'concreto', CON2);
    B(c, U0 + 0.12, U1 - 0.12, 3.3, 3.55, 0.2, 0.6, 'concreto', CONL);
    B(c, U0, U1, 3.55, 4.85, 0, 0.4, 'concreto', CON);
    B(c, U0, U1, SILL[0] + WH, SILL[1], 0.12, 0.4, 'concreto', CON);
    B(c, U0, U1, SILL[1] + WH, SILL[2], 0.12, 0.4, 'concreto', CON);
    B(c, U0, U1, 13.15, TOP, 0, 0.4, 'concreto', CON);
    B(c, U0, U1, TOP, COR, 0, 0.6, 'metal', COP);
    const n = wins.length;
    for (let i = 0; i < n; i++) {
      const a = wins[i][0], b = wins[i][1];
      const esq = (i === 0 && c0) || (i === n - 1 && c1);
      cuad(Q(c, a, 4.85, 0), Q(c, b, 4.85, 0), Q(c, b, 5.1, 0.38), Q(c, a, 5.1, 0.38), 'concreto', CONL);
      cuad(Q(c, a, 13.15, 0), Q(c, b, 13.15, 0), Q(c, b, 12.95, 0.38), Q(c, a, 12.95, 0.38), 'concreto', CON2);
      for (let f = 0; f < 3; f++) {
        const y0 = SILL[f], y1 = y0 + WH;
        if (esq) {
          if (f === 0) B(c, a, b, 4.85, y0, 0.14, 0.4, 'concreto', CON);
          if (f === 2) B(c, a, b, y1, 13.15, 0.14, 0.4, 'concreto', CON);
          B(c, a, b, y0, y1, 0.17, 0.4, 'vidrio', GL2);
          ventana(c, a, b, y0, y1, P(c, 0.16), { vidrio: GL2, marco: MAR, grosor: 0.05, saliente: 0.03 });
        } else {
          const g = (i + f) % 3 === 1 ? GL2 : GL;
          ventana(c, a, b, y0, y1, P(c, 0.38), { vidrio: g, marco: MAR, grosor: 0.09, saliente: 0.1 });
          // sliding sash upright
          const s = (i % 2) ? a + 0.17 : b - 0.21;
          B(c, s, s + 0.04, y0 + 0.08, y1 - 0.08, 0.32, 0.4, 'metal', MAR);
          if (f === 0) B(c, a - 0.03, b + 0.03, 5.06, 5.11, 0.2, 0.4, 'concreto', 0xd0ccc4);
        }
      }
    }
    const pil = (a, b) => {
      const k = Math.min(0.2, (b - a) * 0.3);
      B(c, a, b, 4.85, 13.15, 0.11, 0.4, 'concreto', CON);
      cuad(Q(c, a + k, 4.85, 0), Q(c, b - k, 4.85, 0), Q(c, b - k, 13.15, 0), Q(c, a + k, 13.15, 0), 'concreto', CONL);
      cuad(Q(c, a, 4.85, 0.11), Q(c, a + k, 4.85, 0), Q(c, a + k, 13.15, 0), Q(c, a, 13.15, 0.11), 'concreto', CON2);
      cuad(Q(c, b - k, 4.85, 0), Q(c, b, 4.85, 0.11), Q(c, b, 13.15, 0.11), Q(c, b - k, 13.15, 0), 'concreto', CON2);
    };
    if (!c0) pil(U0, wins[0][0]);
    for (let i = 0; i < n - 1; i++) pil(wins[i][1], wins[i + 1][0]);
    if (!c1) pil(wins[n - 1][1], U1);
  }

  cuerpo('frente', 0.9, 14.0, [[0.9, 2.0], [2.75, 4.4], [5.2, 6.9], [7.7, 9.4], [10.25, 12.0], [12.8, 14.0]], true, true);
  const wA = [[1.4, 2.6], [3.4, 5.1], [5.9, 7.6], [8.4, 10.1], [10.9, 12.6]];
  cuerpo('der', 1.4, 13.4, wA, true, false);
  const wB = wA.map(w => [31.1 - w[1], 31.1 - w[0]]).reverse();
  cuerpo('der', 17.7, 29.7, wB, false, true);
  cuerpo('fondo', 5.2, 14.0, [[5.8, 7.0], [7.8, 9.5], [10.3, 12.0], [12.8, 14.0]], false, true);

  // ---------- central entrance recess on the side street ----------
  const D = 'der';
  B(D, 13.4, 13.6, 0, TOP, 0.3, 1.6, 'concreto', CON);
  B(D, 17.5, 17.7, 0, TOP, 0.3, 1.6, 'concreto', CON);
  B(D, 13.6, 17.5, 0, 13.6, 1.57, 1.7, 'concreto', CON2);
  B(D, 13.4, 17.7, 13.5, TOP, 0.02, 1.6, 'concreto', CON);
  B(D, 13.4, 17.7, TOP, COR, 0, 1.6, 'metal', COP);
  // upper arch
  const N = 12;
  const arco = (t, base, alto) => base + alto * Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2)));
  for (let i = 0; i < N; i++) {
    const u0 = 13.4 + 4.3 * i / N, u1 = 13.4 + 4.3 * (i + 1) / N;
    const y0 = arco(i / N, 12.75, 0.7), y1 = arco((i + 1) / N, 12.75, 0.7);
    cuad(Q(D, u0, y0, 0.02), Q(D, u1, y1, 0.02), Q(D, u1, 13.5, 0.02), Q(D, u0, 13.5, 0.02), 'concreto', CON);
    cuad(Q(D, u0, y0, 0.02), Q(D, u1, y1, 0.02), Q(D, u1, y1, 1.57), Q(D, u0, y0, 1.57), 'concreto', CON2);
  }
  // recessed glazing
  ventana(D, 13.62, 17.48, 4.9, 7.1, P(D, 1.54), { vidrio: GL2, marco: MAR, nx: 2 });
  ventana(D, 13.62, 17.48, 8.2, 9.95, P(D, 1.54), { vidrio: GL, marco: MAR, nx: 4 });
  ventana(D, 13.62, 17.48, 11.3, 12.9, P(D, 1.54), { vidrio: GL, marco: MAR, nx: 3 });
  // solid balconies, splayed in plan
  for (const y of [7.1, 10.05]) {
    const y1 = y + 1.2;
    B(D, 13.6, 17.5, y, y1, 0.6, 1.57, 'concreto', CON);
    const f0 = 13.95, f1 = 17.15, df = 0.15;
    cuad(Q(D, f0, y, df), Q(D, f1, y, df), Q(D, f1, y1, df), Q(D, f0, y1, df), 'concreto', CONL);
    cuad(Q(D, 13.6, y, 0.6), Q(D, f0, y, df), Q(D, f0, y1, df), Q(D, 13.6, y1, 0.6), 'concreto', CON);
    cuad(Q(D, f1, y, df), Q(D, 17.5, y, 0.6), Q(D, 17.5, y1, 0.6), Q(D, f1, y1, df), 'concreto', CON);
    for (const yy of [y, y1])
      cuad(Q(D, f0, yy, df), Q(D, f1, yy, df), Q(D, 17.5, yy, 0.6), Q(D, 13.6, yy, 0.6), 'concreto', CON2);
  }
  // arched entrance portal
  B(D, 13.6, 14.1, 0, 4.45, 0.4, 1.57, 'concreto', CONL);
  B(D, 17.0, 17.5, 0, 4.45, 0.4, 1.57, 'concreto', CONL);
  B(D, 14.1, 17.0, 3.5, 4.45, 0.4, 1.57, 'concreto', CONL);
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const u0 = 13.6 + 3.9 * t0, u1 = 13.6 + 3.9 * t1;
    const y0 = 4.47 + 1.7 * t0 * (1 - t0), y1 = 4.47 + 1.7 * t1 * (1 - t1);
    cuad(Q(D, u0, 4.45, 0.4), Q(D, u1, 4.45, 0.4), Q(D, u1, y1, 0.4), Q(D, u0, y0, 0.4), 'concreto', CONL);
    cuad(Q(D, u0, y0, 0.4), Q(D, u1, y1, 0.4), Q(D, u1, y1, 1.57), Q(D, u0, y0, 1.57), 'concreto', CONL);
  }
  B(D, 14.1, 17.0, 0, 3.5, 0.95, 1.57, 'vidrio', GL);
  ventana(D, 14.1, 17.0, 0.02, 2.3, P(D, 0.93), { vidrio: GL, marco: MAR, nx: 3 });
  ventana(D, 14.1, 17.0, 2.3, 3.5, P(D, 0.93), { vidrio: GL2, marco: MAR, nx: 1 });
  aviso(D, 17.03, 17.47, 2.65, 2.9, P(D, 0.38), '93-19', { fondo: CONL, tinta: 0x222222 });

  // ---------- ground floor, main facade ----------
  const G = 0.58;
  caja(0.2, 4.75, 3.05, 3.3, 0.5, 0.6, 'concreto', CON2);
  ventana('frente', 0.3, 4.7, 0.05, 3.05, G, { vidrio: 0x4a5254, marco: 0x8d8f8e, nx: 4 });
  for (let i = 0; i <= 26; i++) {
    const x = 0.34 + i * 4.3 / 26;
    caja(x - 0.012, x + 0.012, 0.03, 3.05, 0.47, 0.5, 'metal', 0xb9bbb9);
  }
  for (let j = 0; j <= 12; j++) {
    const y = 0.08 + j * 0.24;
    caja(0.3, 4.7, y - 0.012, y + 0.012, 0.47, 0.6, 'metal', 0xb9bbb9);
  }
  // Don Sujeto, front
  caja(5.8, 13.4, 2.52, 3.04, 0.5, 0.6, 'liso', 0xd8d5cf);
  aviso('frente', 5.8, 13.4, 2.52, 3.04, 0.48, '· DON SUJETO ·', { fondo: 0xd8d5cf, tinta: 0x1c1c1c });
  ventana('frente', 6.75, 13.4, 0.35, 2.5, G, { vidrio: 0x20252a, marco: NEG, nx: 3 });
  aviso('frente', 8.6, 11.6, 0.45, 0.65, 0.5, 'PERDIMOS LA CABEZA PERO NO EL SOMBRERO', { fondo: 0x20252a, tinta: 0xd8b04a });
  // round logo beside the display
  const disco = (cx, cy, r, z, m, col) => {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx - r * Math.cos(a), cy - r * Math.sin(a), z], [cx - r * Math.cos(b), cy - r * Math.sin(b), z], m, col);
    }
  };
  caja(6.13, 6.37, 1.98, 2.22, 0.56, 0.6, 'metal', NEG);
  disco(6.25, 2.1, 0.23, 0.555, 'liso', 0x1f1d1b);
  disco(6.25, 2.1, 0.15, 0.545, 'liso', 0xc79a3c);
  // hanging blade sign on the corner pier
  caja(14.6, 15.1, 2.98, 3.02, 0.92, 0.96, 'metal', NEG);
  caja(14.72, 15.12, 2.58, 2.98, 0.91, 0.97, 'liso', 0xb98a45);

  // soldier-course bands and plinths
  caja(4.8, 14.6, 3.1, 3.3, 0.55, 0.6, 'ladrillo', BRI2);
  caja(4.8, 14.6, 0, 0.3, 0.55, 0.6, 'ladrillo', BRI2);
  const X = 14.6;
  for (const s of [[0.6, 13.4], [17.7, 30.5]]) {
    caja(X, X + 0.05, 3.1, 3.3, s[0], s[1], 'ladrillo', BRI2);
    caja(X, X + 0.05, 0, 0.25, s[0], s[1], 'ladrillo', BRI2);
  }

  // ---------- ground floor, side street ----------
  const xs = X + 0.02;
  const letrero = (z0, z1, txt, fondo, tinta) => {
    caja(X, X + 0.1, 2.55, 3.05, z0, z1, 'liso', fondo);
    aviso(D, z0, z1, 2.55, 3.05, X + 0.12, txt, { fondo, tinta });
  };
  // Don Sujeto
  letrero(1.65, 7.4, '· DON SUJETO ·   93-11', 0xd8d5cf, 0x1c1c1c);
  ventana(D, 1.65, 6.45, 0.3, 2.53, xs, { vidrio: 0x20262b, marco: NEG, nx: 2 });
  ventana(D, 6.5, 7.4, 0.02, 2.53, X + 0.055, { vidrio: 0x15181b, marco: NEG });
  aviso(D, 2.9, 5.6, 0.42, 0.62, X + 0.1, 'A GRAN CABEZA GRAN SOMBRERO', { fondo: 0x20262b, tinta: 0xd8b04a });
  // Healing Foods
  letrero(8.2, 12.1, 'HEALING FOODS', 0xdcdad2, 0xd9962e);
  ventana(D, 8.2, 9.3, 0.02, 2.53, X + 0.055, { vidrio: 0x1b1c1c, marco: NEG });
  ventana(D, 9.35, 12.1, 0.3, 2.53, xs, { vidrio: 0x353c3b, marco: MAR, nx: 2 });
  // Amaralia
  letrero(18.6, 22.5, 'AMARALIA', 0xb98d84, 0xe8d8d0);
  ventana(D, 18.6, 21.45, 0.3, 2.53, xs, { vidrio: 0x3a3d3e, marco: MAR, nx: 2 });
  ventana(D, 21.5, 22.5, 0.02, 2.53, X + 0.055, { vidrio: 0x1d1b1a, marco: MAR });
  // Aviatur
  letrero(23.3, 29.1, 'AVIATUR | ROYAL CARIBBEAN', 0x1c2560, 0xffffff);
  ventana(D, 23.3, 24.3, 0.02, 2.53, X + 0.055, { vidrio: 0x2a3034, marco: 0x9b8a55 });
  ventana(D, 24.35, 29.1, 0.3, 2.53, xs, { vidrio: 0x283038, marco: MAR, nx: 3 });
  caja(X, X + 0.09, 0.38, 2.46, 27.35, 29.0, 'liso', 0x2f6fb0);
  pano(D, 27.35, 29.0, 0.38, 1.1, X + 0.1, 'liso', 0x1c4f86);
  cuad([X + 0.11, 1.0, 27.6], [X + 0.11, 0.85, 28.6], [X + 0.11, 1.3, 28.85], [X + 0.11, 1.35, 27.55], 'liso', 0xe9edf0);
  caja(X, X + 0.11, 1.35, 1.5, 27.7, 28.6, 'liso', 0xd6dde2);
  rejilla(24.55, 25.35, 0.5, 1.9, 2, 5, (a0, a1, y0, y1) => {
    pano(D, a0, a1, y0, y1, X + 0.095, 'liso', 0x2c5fa8);
  }, { margenX: 0.05, margenY: 0.04 });
  // security cameras under the bays
  caja(14.85, 14.95, 3.18, 3.3, 1.7, 1.95, 'liso', 0xe6e6e6);
  caja(13.4, 13.6, 3.18, 3.3, 0.3, 0.42, 'liso', 0xe6e6e6);

  // ---------- light well, rear wing and back (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = SILL[f];
    ventana('izq', 14.2, 16.0, y, y + WH, 3.78, { vidrio: GL, marco: MAR, nx: 2 });
    ventana('fondo', 0.9, 2.2, y, y + WH, 35.27, { vidrio: GL, marco: MAR });
    ventana('fondo', 2.8, 4.1, y, y + WH, 35.27, { vidrio: GL, marco: MAR });
    ventana('der', 32.0, 33.8, y, y + WH, 4.92, { vidrio: GL, marco: MAR, nx: 2 });
    caja(0.8, 4.2, y - 0.12, y, 35.25, 35.33, 'concreto', CON);
  }
  ventana('fondo', 6.2, 8.2, 0.9, 2.5, 30.52, { vidrio: GL, marco: MAR, nx: 2 });
  ventana('fondo', 10.8, 12.8, 0.9, 2.5, 30.52, { vidrio: GL, marco: MAR, nx: 2 });
  caja(9.0, 10.0, 0, 2.3, 30.5, 30.56, 'metal', 0x5a5650);
}
