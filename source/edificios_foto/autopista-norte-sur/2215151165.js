export const medidas = { ancho: 16.9, fondo: 12.7, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, NEGRO2 = 0x27282c, ORO = 0xd9b45f, LAMA = 0xa8956b, FONDO_LAMA = 0x5a4d35;
  const VID = 0x55656c, VID2 = 0x6d808a, MARCO = 0xd3d7d8, BLANCO = 0xf2f2ee, MURO = 0x86837d;

  // Oblique faces following the real lot outline. u = along face, e = offset from lot line (negative = inwards)
  const mk = (ax, az, bx, bz) => {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    return { ax, az, dx, dz, nx: dz, nz: -dx, L };
  };
  const F = mk(0, 0, 16.9, 2.0);
  const S = mk(16.9, 2.0, 16.7, 12.7);
  const K = 0.9055;
  const finF = e => F.L + K * e;   // corner position on the front face
  const iniS = e => -K * e;        // corner position on the side face
  const SF = S.L - 0.08;
  const P = (f, u, y, e) => [
    Math.min(16.9, Math.max(0, f.ax + f.dx * u + f.nx * e)), y,
    Math.min(12.7, f.az + f.dz * u + f.nz * e)
  ];
  const q = (f, u0, u1, y0, y1, e, m, c) =>
    cuad(P(f, u0, y0, e), P(f, u1, y0, e), P(f, u1, y1, e), P(f, u0, y1, e), m, c);
  const bloque = (f, u0, u1, y0, y1, e0, e1, m, c) => {
    q(f, u0, u1, y0, y1, e1, m, c);
    cuad(P(f, u0, y1, e1), P(f, u1, y1, e1), P(f, u1, y1, e0), P(f, u0, y1, e0), m, c);
    cuad(P(f, u0, y0, e1), P(f, u1, y0, e1), P(f, u1, y0, e0), P(f, u0, y0, e0), m, c);
    cuad(P(f, u0, y0, e0), P(f, u0, y0, e1), P(f, u0, y1, e1), P(f, u0, y1, e0), m, c);
    cuad(P(f, u1, y0, e0), P(f, u1, y0, e1), P(f, u1, y1, e1), P(f, u1, y1, e0), m, c);
  };
  const trazo = (f, x0, y0, x1, y1, t, e, c) => {
    const l = Math.sqrt((x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0));
    if (l < 0.001) return;
    const tx = (x1 - x0) / l * t / 2, ty = (y1 - y0) / l * t / 2;
    const a = x0 - tx * 0.6, b = y0 - ty * 0.6, g = x1 + tx * 0.6, h = y1 + ty * 0.6;
    cuad(P(f, a + ty, b - tx, e), P(f, g + ty, h - tx, e), P(f, g - ty, h + tx, e), P(f, a - ty, b + tx, e), 'liso', c);
  };

  // ---------- MASSING ----------
  const B = -0.55, R = -1.25;
  caja(0.2, 15.3, 0, 11.3, 2.5, 12.5, 'concreto', MURO);
  caja(0, 0.2, 0, 11.65, 0.56, 12.6, 'concreto', MURO);
  caja(0, 16.2, 0, 11.65, 12.4, 12.6, 'concreto', MURO);
  q(F, 0.06, finF(B), 0, 11.7, B, 'liso', NEGRO);
  q(S, iniS(B), SF, 3.3, 11.7, B, 'liso', NEGRO);
  q(S, iniS(B), 3.5, 0, 3.3, B, 'liso', NEGRO);
  q(S, 8, SF, 0, 3.3, B, 'liso', NEGRO);
  // recessed side entrance
  q(S, 3.5, 8, 0, 3.3, R, 'liso', NEGRO);
  for (const v of [3.5, 8])
    cuad(P(S, v, 0, R), P(S, v, 0, B), P(S, v, 3.3, B), P(S, v, 3.3, R), 'liso', NEGRO);
  cuad(P(S, 3.5, 3.3, R), P(S, 8, 3.3, R), P(S, 8, 3.3, B), P(S, 3.5, 3.3, B), 'liso', NEGRO2);
  cuad(P(S, 3.5, 0.05, R), P(S, 8, 0.05, R), P(S, 8, 0.05, B), P(S, 3.5, 0.05, B), 'concreto', 0x55534f);

  // roof and parapet
  cuad([0.1, 11.32, 0.58], P(F, finF(B), 11.32, B), P(S, SF, 11.32, B), [0.1, 11.32, 12.6], 'concreto', 0x77787a);
  bloque(F, 0.08, finF(-0.36), 11.62, 11.8, -0.65, -0.36, 'metal', NEGRO2);
  bloque(S, iniS(-0.36), SF, 11.62, 11.8, -0.65, -0.36, 'metal', NEGRO2);
  caja(0, 0.28, 11.6, 11.8, 0.6, 12.6, 'metal', NEGRO2);
  caja(0, 16.2, 11.6, 11.8, 12.35, 12.6, 'metal', NEGRO2);
  caja(4, 5.4, 11.25, 11.7, 8, 9.4, 'metal', 0x9b9e9f);
  caja(9.5, 11.5, 11.25, 11.6, 8.5, 9.7, 'metal', 0x8b8e90);

  // black upper cladding
  bloque(F, 0.08, finF(-0.4), 6.6, 11.65, B, -0.4, 'liso', NEGRO);
  bloque(S, iniS(-0.4), SF, 6.6, 11.65, B, -0.4, 'liso', NEGRO);
  bloque(F, 11.3, finF(-0.4), 3.3, 6.6, B, -0.4, 'liso', NEGRO);
  bloque(S, iniS(-0.4), SF, 3.3, 6.6, B, -0.4, 'liso', NEGRO);

  // plinth
  bloque(F, 0.08, 6.8, 0, 0.25, B, -0.38, 'liso', NEGRO2);
  bloque(F, 6.8, 9.3, 0, 0.08, B, -0.38, 'liso', NEGRO2);
  bloque(F, 9.3, finF(-0.38), 0, 0.25, B, -0.38, 'liso', NEGRO2);
  bloque(S, iniS(-0.38), 3.5, 0, 0.25, B, -0.38, 'liso', NEGRO2);
  bloque(S, 8, SF, 0, 0.25, B, -0.38, 'liso', NEGRO2);

  // pillars
  bloque(F, 0.08, 0.38, 0, 6.95, B, -0.33, 'liso', NEGRO2);
  bloque(F, 5.5, 5.9, 0, 6.95, B, -0.33, 'liso', NEGRO2);
  bloque(F, 10.9, 11.3, 0, 6.95, B, -0.33, 'liso', NEGRO2);
  bloque(F, 16.3, finF(-0.33), 0, 6.95, B, -0.33, 'liso', NEGRO2);
  bloque(S, iniS(-0.33), 0.92, 0, 6.95, B, -0.33, 'liso', NEGRO2);
  bloque(S, 3.1, 3.5, 0, 3.3, B, -0.36, 'liso', NEGRO2);
  bloque(S, 4.15, 4.6, 3.3, 6.95, B, -0.33, 'liso', NEGRO2);
  bloque(S, 7.95, 8.35, 0, 6.95, B, -0.33, 'liso', NEGRO2);
  bloque(S, SF - 0.35, SF, 0, 6.95, B, -0.33, 'liso', NEGRO2);

  // ---------- GLAZING ----------
  const vidriera = (f, u0, u1, y0, y1, cols, filas, e, vid) => {
    q(f, u0, u1, y0, y1, e + 0.02, 'vidrio', vid);
    for (let i = 0; i <= cols; i++) {
      const g = (i === 0 || i === cols) ? 0.035 : 0.028;
      const c = Math.min(u1 - g, Math.max(u0 + g, u0 + (u1 - u0) * i / cols));
      bloque(f, c - g, c + g, y0, y1, e, e + 0.1, 'metal', MARCO);
    }
    for (const [y, g] of [[y0 + 0.035, 0.035], [y1 - 0.035, 0.035]].concat(filas))
      bloque(f, u0, u1, y - g, y + g, e, e + 0.105, 'metal', MARCO);
  };
  // left bay: double height
  vidriera(F, 0.38, 5.5, 0.25, 6.6, 4, [[3.1, 0.025], [3.9, 0.07], [5.25, 0.03]], B, VID);
  // centre bay: upper glazing, entrance, side panes
  vidriera(F, 5.9, 10.9, 3.9, 6.6, 4, [[5.25, 0.03]], B, VID);
  vidriera(F, 5.9, 6.8, 0.25, 3.9, 1, [[2.5, 0.03], [3.1, 0.025]], B, VID);
  vidriera(F, 6.8, 9.3, 2.5, 3.9, 3, [[3.1, 0.025]], B, VID);
  vidriera(F, 6.8, 9.3, 0.08, 2.5, 3, [], B, 0x48565c);
  vidriera(F, 9.3, 10.9, 0.25, 3.3, 2, [[2.5, 0.025]], B, VID);
  // door pulls and exit sign
  for (const u of [7.75, 8.34]) bloque(F, u - 0.02, u + 0.02, 0.8, 1.6, -0.5, -0.4, 'metal', 0x9a9c9d);
  q(F, 7.9, 8.25, 2.62, 2.8, -0.43, 'liso', 0x2f9a62);
  // right bay shopfront
  vidriera(F, 11.3, 16.3, 0.25, 3.3, 5, [], B, VID);
  // side street shopfront and recessed doors
  vidriera(S, 0.92, 3.1, 0.25, 3.3, 3, [], B, VID);
  vidriera(S, 3.52, 4.35, 0.08, 3.25, 1, [], R, VID);
  bloque(S, 4.35, 4.65, 0, 3.3, R, R + 0.25, 'liso', NEGRO2);
  vidriera(S, 4.65, 7.95, 0.08, 3.25, 4, [[2.5, 0.03]], R, VID);

  // black fascia over right part of the entrance and the right bay
  bloque(F, 9.25, finF(-0.27), 3.3, 3.92, B, -0.27, 'liso', NEGRO);
  bloque(S, iniS(-0.27), SF, 3.3, 3.92, B, -0.27, 'liso', NEGRO);
  // tiny gold contact lettering (illegible in the photos)
  for (let i = 0; i < 22; i++) {
    if (i % 7 !== 6) q(F, 12.3 + i * 0.13, 12.39 + i * 0.13, 3.68, 3.77, -0.25, 'liso', ORO);
    q(F, 12.0 + i * 0.16, 12.11 + i * 0.16, 3.46, 3.55, -0.25, 'liso', ORO);
  }

  // ---------- PHOTO BILLBOARDS ----------
  const valla = (f, u0, u1, y0, y1, n, k) => {
    bloque(f, u0, u1, y0, y1, -0.45, -0.32, 'liso', 0xcbd8e3);
    const w = (u1 - u0) / n, h = y1 - y0;
    for (let i = 0; i < n; i++) {
      const a = u0 + i * w, t = (i + k) % 3;
      const r = (x0, x1, b0, b1, e, c) => q(f, a + x0 * w, a + x1 * w, y0 + b0 * h, y0 + b1 * h, e, 'liso', c);
      r(0.02, 0.98, 0.02, 0.32, -0.31, [0xaebfce, 0xb9c6d2, 0xb5b3ae][t]);
      r(0.02, 0.98, 0.86, 0.98, -0.31, 0xe4ebf0);
      if (t === 0) {
        r(0.1, 0.34, 0.4, 0.82, -0.31, 0x8fa9bf);
        r(0.42, 0.9, 0.45, 0.8, -0.31, 0xa9bccb);
        r(0.12, 0.88, 0.2, 0.34, -0.3, 0xf0f2f3);
        for (let j = 0; j < 4; j++) r(0.14 + j * 0.19, 0.27 + j * 0.19, 0.08, 0.44, -0.29, j % 2 ? 0xdfe5ea : 0x9aabb9);
      } else if (t === 1) {
        r(0.05, 0.2, 0.32, 0.86, -0.31, 0x9db1c2);
        r(0.8, 0.95, 0.32, 0.86, -0.31, 0x9db1c2);
        r(0.32, 0.68, 0.34, 0.84, -0.31, 0xe9edf0);
        r(0.4, 0.6, 0.4, 0.76, -0.3, 0xb8c6d1);
        r(0.1, 0.9, 0.12, 0.38, -0.3, 0xf3f4f4);
        r(0.2, 0.42, 0.24, 0.44, -0.29, 0xd3dce4);
        r(0.58, 0.8, 0.24, 0.44, -0.29, 0xd3dce4);
      } else {
        r(0.08, 0.5, 0.42, 0.84, -0.31, 0xd9d3c6);
        r(0.14, 0.44, 0.48, 0.78, -0.3, 0x8c8a84);
        r(0.62, 0.92, 0.36, 0.84, -0.31, 0xa3b0ba);
        r(0.15, 0.92, 0.1, 0.34, -0.3, 0xeeeeeb);
        r(0.3, 0.62, 0.3, 0.42, -0.29, 0xc3b89f);
      }
      if (i > 0) q(f, a - 0.015, a + 0.015, y0, y1, -0.28, 'metal', 0x8b98a3);
    }
  };
  valla(F, 11.4, 16.2, 4.05, 6.4, 3, 0);
  q(F, 12.35, 12.65, 4.55, 4.7, -0.275, 'liso', 0xc8272d);
  q(F, 12.8, 13.05, 4.58, 4.72, -0.275, 'liso', 0xc8272d);
  valla(S, 1.0, 4.08, 4.05, 6.4, 2, 0);
  valla(S, 4.68, 7.85, 4.05, 6.4, 2, 1);

  // ---------- GOLD LOUVRE BAND ----------
  const banda = (f, a, b) => {
    bloque(f, a(-0.35), b(-0.35), 6.95, 9.05, B, -0.35, 'liso', FONDO_LAMA);
    const n = 16, paso = 2.1 / n;
    for (let i = 0; i < n; i++)
      bloque(f, a(-0.25), b(-0.25), 6.95 + i * paso + 0.02, 6.95 + (i + 1) * paso - 0.025, -0.36, -0.25, 'metal', LAMA);
  };
  banda(F, () => 0.08, e => finF(e));
  banda(S, e => iniS(e), () => SF);
  for (let i = 1; i < 7; i++) q(F, i * 2.4 - 0.015, i * 2.4 + 0.015, 6.97, 9.03, -0.24, 'metal', 0x7d6d4a);
  for (let i = 1; i < 5; i++) q(S, i * 2.3 - 0.015, i * 2.3 + 0.015, 6.97, 9.03, -0.24, 'metal', 0x7d6d4a);

  // ---------- STROKE LETTERING ----------
  // each glyph: [width, polylines]; points are digit pairs xy, baseline y=2, cap height y=9
  const BLOQUE = {
    C: [6, '6859290704225263'], A: [6, '023962|1454'], S: [6, '685919080615556463521203'],
    B: [6, '02094958574606|4664635202'], O: [6, '294967644222040729'], N: [6, '02096269'],
    I: [0, '0209'], T: [6, '0969|3932'], D: [6, '02093967643202'], E: [6, '69090262|0646'],
    M: [6, '0209356962'], '#': [6, '02076267|1959'], '&': [6, '6217293814224264']
  };
  const SCRIPT = {
    P: [6, '1229|07194968664515'], i: [2, '06031223|0809'], o: [4, '26050322434526'],
    n: [5, '0602|0426464352'], e: [4, '0444452605032243'], r: [3, '0602|042636'],
    s: [3, '36160534332202'], E: [6, '5839181736|361503224263'], M: [7, '021934696273'],
    b: [4, '09023244452604'], l: [2, '09031223'], a: [5, '46160403123245|464352'],
    D: [6, '19123264674909|0212'], L: [6, '49281302|13325263'], u: [5, '0603123246|464352'],
    j: [2, '161100|1819']
  };
  const texto = (f, dic, str, u0, u1, y, alto, t, e, c, inc) => {
    const gap = 1.7, esp = 3.2;
    let total = -gap;
    for (const ch of str) total += ch === ' ' ? esp : dic[ch][0] + gap;
    const sx = (u1 - u0) / total, sy = alto / 7;
    let x = 0;
    for (const ch of str) {
      if (ch === ' ') { x += esp; continue; }
      const [w, s] = dic[ch];
      for (const pl of s.split('|')) {
        for (let i = 0; i + 3 < pl.length; i += 2) {
          const ax = +pl[i], ay = +pl[i + 1] - 2, bx = +pl[i + 2], by = +pl[i + 3] - 2;
          trazo(f, u0 + (x + ax) * sx + ay * sy * inc, y + ay * sy,
            u0 + (x + bx) * sx + by * sy * inc, y + by * sy, t, e, c);
        }
      }
      x += w + gap;
    }
  };
  texto(F, SCRIPT, 'Pioneros En Mobiliario De Lujo', 1.1, 15.7, 10.05, 1.15, 0.095, -0.37, ORO, 0.25);

  // five stars under "Lujo"
  for (let k = 0; k < 5; k++) {
    const cx = 14.0 + k * 0.44, cy = 9.42, a = 0.19, b = 0.08;
    for (let i = 0; i < 5; i++) {
      const t = Math.PI / 2 + i * Math.PI * 2 / 5, d = Math.PI / 5;
      cuad(P(F, cx, cy, -0.37), P(F, cx + b * Math.cos(t - d), cy + b * Math.sin(t - d), -0.37),
        P(F, cx + a * Math.cos(t), cy + a * Math.sin(t), -0.37),
        P(F, cx + b * Math.cos(t + d), cy + b * Math.sin(t + d), -0.37), 'liso', ORO);
    }
  }

  // ---------- ROUND CASA BONITA LOGOS ----------
  const medallon = (f, cu, cy) => {
    const N = 40, R0 = 1.9, e0 = -0.4, e1 = -0.06, e2 = -0.04, e3 = -0.025;
    const pt = (r, i, e) => {
      const t = i * Math.PI * 2 / N;
      return P(f, cu + r * Math.cos(t), cy + r * Math.sin(t), e);
    };
    for (let i = 0; i < N; i += 2)
      cuad(P(f, cu, cy, e1), pt(R0, i, e1), pt(R0, i + 1, e1), pt(R0, i + 2, e1), 'liso', 0x202126);
    for (let i = 0; i < N; i++) {
      cuad(pt(R0, i, e0), pt(R0, i + 1, e0), pt(R0, i + 1, e1), pt(R0, i, e1), 'liso', NEGRO2);
      cuad(pt(1.8, i, e2), pt(1.8, i + 1, e2), pt(1.86, i + 1, e2), pt(1.86, i, e2), 'liso', ORO);
      cuad(pt(1.36, i, e2), pt(1.36, i + 1, e2), pt(1.4, i + 1, e2), pt(1.4, i, e2), 'liso', ORO);
    }
    // interlaced gold scrollwork
    const M = 96;
    for (const s of [1, -1]) {
      for (let i = 0; i < M; i++) {
        const t0 = i * Math.PI * 2 / M, t1 = (i + 1) * Math.PI * 2 / M;
        const r0 = 1.6 + s * 0.13 * Math.sin(12 * t0), r1 = 1.6 + s * 0.13 * Math.sin(12 * t1);
        trazo(f, cu + r0 * Math.cos(t0), cy + r0 * Math.sin(t0),
          cu + r1 * Math.cos(t1), cy + r1 * Math.sin(t1), 0.04, e2, ORO);
      }
    }
    // white house roof with chimney
    trazo(f, cu - 1.08, cy + 0.2, cu, cy + 1.14, 0.13, e3, BLANCO);
    trazo(f, cu, cy + 1.14, cu + 1.08, cy + 0.2, 0.13, e3, BLANCO);
    q(f, cu + 0.6, cu + 0.78, cy + 0.52, cy + 1.0, e3, 'liso', BLANCO);
    texto(f, BLOQUE, 'CASA', cu - 0.62, cu + 0.62, cy + 0.1, 0.4, 0.065, e3, BLANCO, 0);
    texto(f, BLOQUE, 'BONITA', cu - 1.08, cu + 1.08, cy - 0.5, 0.44, 0.07, e3, BLANCO, 0);
    texto(f, BLOQUE, 'DISE#O & MODA', cu - 0.9, cu + 0.9, cy - 0.86, 0.17, 0.03, e3, BLANCO, 0);
  };
  medallon(F, 8.55, 7.75);
  medallon(S, 4.7, 7.75);

  // ---------- BACK (inferred) ----------
  for (const y of [1.2, 4.6])
    for (let i = 0; i < 4; i++)
      ventana('fondo', 1.8 + i * 3.6, 3.6 + i * 3.6, y, y + 1.4, 12.6, { vidrio: VID2, marco: 0x3a3b3e, nx: 2, ny: 1 });
}
