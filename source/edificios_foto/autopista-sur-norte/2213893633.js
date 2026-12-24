export const medidas = { ancho: 38.2, fondo: 27.7, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9c5b45, BRICK2 = 0x7d4636, WHITE = 0xdddcd8, RED = 0xa9473d,
        GLASS = 0x2f3a3c, BLIND = 0x8d8b76, DARK = 0x2a2a2b, ORANGE = 0xd9653a,
        BLACK = 0x231f20, GREY = 0xb9babb, ROOF = 0x85847f;

  // Local frames: u along the wall, y up, d outward from the wall
  const F = (u, y, d) => [u * 0.9909 + d * 0.1344, y, u * 0.1344 - d * 0.9909]; // oblique main facade
  const R = (u, y, d) => [37.2 + d, y, u];                                      // right side
  const S = 37.53;

  function rect(f, a0, a1, y0, y1, d, m, c){
    cuad(f(a0, y0, d), f(a1, y0, d), f(a1, y1, d), f(a0, y1, d), m, c);
  }
  function ob(f, a0, a1, y0, y1, d0, d1, m, c){
    rect(f, a0, a1, y0, y1, d1, m, c);
    rect(f, a1, a0, y0, y1, d0, m, c);
    cuad(f(a0, y1, d1), f(a1, y1, d1), f(a1, y1, d0), f(a0, y1, d0), m, c);
    cuad(f(a0, y0, d0), f(a1, y0, d0), f(a1, y0, d1), f(a0, y0, d1), m, c);
    cuad(f(a0, y0, d0), f(a0, y0, d1), f(a0, y1, d1), f(a0, y1, d0), m, c);
    cuad(f(a1, y0, d1), f(a1, y0, d0), f(a1, y1, d0), f(a1, y1, d1), m, c);
  }
  // Recessed glazing with mullions and transoms
  function glazing(f, a0, a1, y0, y1, n, transoms, color){
    rect(f, a0, a1, y0, y1, -0.31, 'liso', 0x1d2122);
    rect(f, a0, a1, y0, y1, -0.25, 'vidrio', color);
    for (let i = 0; i <= n; i++){
      const u = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      ob(f, u - 0.03, u + 0.03, y0, y1, -0.25, -0.18, 'metal', DARK);
    }
    for (const y of [y0 + 0.04, ...transoms, y1 - 0.04])
      ob(f, a0, a1, y - 0.035, y + 0.035, -0.25, -0.17, 'metal', DARK);
  }
  // Small high window
  function smallWin(f, a0, a1, y0, y1, frame, n){
    ob(f, a0, a1, y0, y1, -0.02, 0.05, 'metal', frame);
    const w = (a1 - a0 - 0.08) / n;
    for (let i = 0; i < n; i++)
      rect(f, a0 + 0.08 + i * w, a0 + i * w + w, y0 + 0.08, y1 - 0.08, 0.06, 'vidrio', 0x4a5557);
  }
  // Striped canvas awning
  function awning(f, a0, a1, yT, yB, d){
    let n = Math.round((a1 - a0) / 0.4);
    if (n % 2 === 0) n++;
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const u = a0 + i * w, v = u + w, m = (u + v) / 2, odd = i % 2 === 1;
      cuad(f(u, yB, d), f(v, yB, d), f(v, yT, 0), f(u, yT, 0), 'liso', odd ? BLACK : ORANGE);
      const c = odd ? 0xb9502d : ORANGE;
      cuad(f(u, yB - 0.13, d), f(m, yB - 0.2, d), f(m, yB, d), f(u, yB, d), 'liso', c);
      cuad(f(m, yB - 0.2, d), f(v, yB - 0.13, d), f(v, yB, d), f(m, yB, d), 'liso', c);
    }
    for (const u of [a0, a1])
      cuad(f(u, yB - 0.13, 0), f(u, yB - 0.13, d), f(u, yB, d), f(u, yT, 0), 'liso', ORANGE);
  }
  // Pill-shaped plate
  function pill(f, a0, a1, y0, y1, d, c){
    const r = (y1 - y0) / 2, yc = (y0 + y1) / 2, n = 14;
    for (let i = 0; i < n; i++){
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const e0 = r - r * Math.cos(t0), e1 = r - r * Math.cos(t1);
      const b0 = yc + r * Math.sin(t0), b1 = yc + r * Math.sin(t1);
      cuad(f(a0 + e0, b0, d), f(a1 - e0, b0, d), f(a1 - e1, b1, d), f(a0 + e1, b1, d), 'liso', c);
    }
  }
  // Bold lettering made of flat strokes
  const bx = (a, b, c, d) => [[a, b], [c, b], [c, d], [a, d]];
  const P = [bx(0, 0, .28, 1), bx(.28, .8, .86, 1), bx(.28, .36, .86, .56), bx(.72, .44, 1, .92)];
  const G = {
    P: P,
    R: [...P, [[.38, .4], [.68, .4], [1, 0], [.7, 0]]],
    A: [[[0, 0], [.28, 0], [.63, 1], [.36, 1]], [[.72, 0], [1, 0], [.64, 1], [.37, 1]], bx(.2, .2, .8, .38)],
    N: [bx(0, 0, .26, 1), bx(.74, 0, 1, 1), [[0, 1], [.3, 1], [1, 0], [.7, 0]]],
    M: [bx(0, 0, .22, 1), bx(.78, 0, 1, 1), [[0, 1], [.25, 1], [.6, 0], [.4, 0]], [[.75, 1], [1, 1], [.6, 0], [.4, 0]]],
    E: [bx(0, 0, .28, 1), bx(.28, .8, 1, 1), bx(.28, .41, .92, .6), bx(.28, 0, 1, .2)],
    I: [bx(0, 0, 1, 1)],
    C: [bx(0, .1, .28, .9), bx(.1, .8, .92, 1), bx(.1, 0, .92, .2), bx(.72, .64, 1, .92), bx(.72, .08, 1, .36)]
  };
  function lettering(f, a0, a1, y0, y1, d, c){
    const word = 'PANAMERICANA', gap = 0.13;
    const wid = ch => ch === 'M' ? 1.2 : ch === 'I' ? 0.3 : 1;
    let total = gap * (word.length - 1);
    for (const ch of word) total += wid(ch);
    const k = (a1 - a0) / total;
    let u = a0;
    for (const ch of word){
      const w = wid(ch) * k;
      for (const q of G[ch]){
        const p = q.map(t => f(u + t[0] * w, y0 + t[1] * (y1 - y0), d));
        cuad(p[0], p[1], p[2], p[3], 'liso', c);
      }
      u += w + gap * k;
    }
  }

  // ---------- MASSING ----------
  caja(1.3, 36.8, 0, 8.0, 5.5, 27.3, 'concreto', ROOF);
  cuad([0.12, 8.1, 0.15], [37.1, 8.1, 5.15], [37.2, 8.1, 27.4], [1.15, 8.1, 27.4], 'concreto', ROOF);
  // left party wall
  cuad([0.05, 0, 0.02], [1.15, 0, 27.6], [1.15, 8.7, 27.6], [0.05, 8.7, 0.02], 'ladrillo', BRICK);
  cuad([0.05, 8.7, 0.02], [1.15, 8.7, 27.6], [1.45, 8.7, 27.6], [0.35, 8.7, 0.06], 'concreto', BRICK2);
  cuad([0.35, 8.1, 0.06], [1.45, 8.1, 27.6], [1.45, 8.7, 27.6], [0.35, 8.7, 0.06], 'ladrillo', BRICK);
  // back wall
  caja(1.15, 37.7, 0, 8.7, 27.3, 27.6, 'ladrillo', BRICK);

  // ---------- MAIN FACADE, LEFT WING ----------
  ob(F, 0.06, 20.2, 4.15, 8.7, -0.35, 0, 'ladrillo', BRICK);
  ob(F, 0.06, 20.2, 8.7, 8.79, -0.4, 0.06, 'ladrillo', BRICK2);
  for (const p of [[0.06, 1.0], [7.6, 8.1], [13.5, 14.1], [19.7, 20.2]])
    ob(F, p[0], p[1], 0, 4.15, -0.35, 0.03, 'liso', WHITE);
  ob(F, 1.0, 7.6, 0, 0.3, -0.35, 0, 'concreto', 0x77706a);
  ob(F, 14.1, 19.7, 0, 0.3, -0.35, 0, 'concreto', 0x77706a);
  glazing(F, 1.0, 7.6, 0.3, 4.15, 5, [3.2], GLASS);
  glazing(F, 14.1, 19.7, 0.3, 4.15, 4, [3.2], GLASS);
  // entrance
  glazing(F, 8.1, 13.5, 0, 4.15, 6, [2.35], GLASS);
  ob(F, 8.1, 13.5, 3.42, 3.6, -0.28, -0.05, 'liso', WHITE);
  for (const u of [10.68, 10.92])
    ob(F, u - 0.02, u + 0.02, 0.8, 1.6, -0.2, -0.1, 'metal', 0xb0b2b3);

  // ---------- WHITE TOWER WITH ARCH ----------
  const ac = 23.37, ay = 3.1, ri = 1.65, ro = 1.98;
  ob(F, 20.2, ac - ri, 0, 2.9, -0.35, 0, 'liso', WHITE);
  ob(F, ac + ri, 26.5, 0, 2.9, -0.35, 0, 'liso', WHITE);
  ob(F, 20.2, 26.5, 2.9, 7.5, -0.35, 0, 'liso', WHITE);
  ob(F, 20.2, 26.5, 7.5, 9.35, -1.3, 0.02, 'concreto', WHITE);
  ob(F, 20.7, 26.05, 9.35, 9.68, -1.2, -0.02, 'concreto', WHITE);
  ob(F, 20.65, 26.1, 9.68, 9.75, -1.25, 0.03, 'concreto', 0xb9b8b3);
  ob(F, 20.2, 20.75, 0, 5.5, 0, 0.12, 'liso', WHITE);
  ob(F, 26.0, 26.5, 0, 5.5, 0, 0.12, 'liso', WHITE);
  ob(F, ac - ri, ac + ri, 0, 0.25, -0.35, 0, 'concreto', 0x77706a);
  glazing(F, ac - ri, ac + ri, 0.25, 2.9, 4, [2.2], GLASS);
  ob(F, ac - ro, ac - ri, 0, ay, 0, 0.15, 'liso', 0xe8e7e3);
  ob(F, ac + ri, ac + ro, 0, ay, 0, 0.15, 'liso', 0xe8e7e3);
  const NA = 18;
  for (let i = 0; i < NA; i++){
    const t0 = Math.PI * i / NA, t1 = Math.PI * (i + 1) / NA;
    const q = (r, t, d) => F(ac - r * Math.cos(t), ay + r * Math.sin(t) * 0.97, d);
    cuad(q(ri, t0, .15), q(ri, t1, .15), q(ro, t1, .15), q(ro, t0, .15), 'liso', 0xe8e7e3);
    cuad(q(ro, t0, 0), q(ro, t0, .15), q(ro, t1, .15), q(ro, t1, 0), 'liso', WHITE);
    cuad(q(ri, t0, 0), q(ri, t0, .15), q(ri, t1, .15), q(ri, t1, 0), 'liso', 0xc4c3bf);
  }

  // ---------- RED SIGN BAND ----------
  ob(F, 0.06, 26.95, 5.55, 7.55, 0, 0.4, 'liso', RED);
  ob(F, 0.06, 26.98, 7.55, 7.62, 0, 0.44, 'metal', 0x4a2723);
  ob(F, 0.06, 26.98, 5.47, 5.55, 0, 0.42, 'metal', 0x3a2422);
  pill(F, 7.4, 18.0, 5.92, 7.24, 0.43, 0x2b2c2e);
  pill(F, 7.5, 17.9, 6.02, 7.14, 0.45, GREY);
  lettering(F, 8.15, 17.25, 6.2, 6.96, 0.47, 0x222326);

  // ---------- MAIN FACADE, RIGHT WING ----------
  ob(F, 26.5, S, 6.45, 9.0, -0.35, 0, 'ladrillo', BRICK);
  ob(F, 26.5, S, 9.0, 9.09, -0.4, 0.06, 'ladrillo', BRICK2);
  ob(F, 26.5, S, 5.6, 6.45, -0.35, -0.02, 'liso', WHITE);
  ob(F, 26.5, S, 5.15, 5.6, -0.35, 0.14, 'ladrillo', BRICK);
  for (const w of [[27.6, 29.0], [29.5, 30.85], [31.4, 32.8], [33.3, 34.75], [35.25, 36.7]])
    smallWin(F, w[0], w[1], 5.72, 6.24, DARK, 2);
  for (const p of [[26.5, 27.0], [31.2, 31.85], [36.9, S]])
    ob(F, p[0], p[1], 0, 5.15, -0.35, 0.02, 'liso', WHITE);
  for (const b of [[27.0, 31.2, 4], [31.85, 36.9, 5]]){
    ob(F, b[0], b[1], 0, 0.3, -0.35, 0, 'concreto', 0x77706a);
    glazing(F, b[0], b[1], 0.3, 3.1, b[2], [2.3], GLASS);
    glazing(F, b[0], b[1], 3.1, 5.15, b[2], [4.2], BLIND);
  }

  // ---------- AWNINGS ----------
  awning(F, 1.0, 7.7, 3.2, 2.6, 0.95);
  awning(F, 7.95, 13.75, 3.45, 2.4, 1.9);
  awning(F, 14.1, 19.6, 3.2, 2.6, 0.95);
  awning(F, 20.3, 25.7, 3.2, 2.6, 0.95);
  awning(F, 26.75, 31.1, 3.2, 2.6, 0.95);
  awning(F, 31.95, 37.1, 3.2, 2.6, 0.95);

  // low brick planters attached to the facade
  for (const b of [[0.1, 7.6], [14.1, 37.4]]){
    ob(F, b[0], b[1], 0, 0.26, 0, 0.8, 'ladrillo', 0x8a4f3f);
    ob(F, b[0] + 0.1, b[1] - 0.1, 0.26, 0.42, 0.04, 0.68, 'concreto', 0x4c6235);
  }

  // ---------- RIGHT SIDE, FRONT PART ----------
  const Z0 = 5.12, Z1 = 14.3;
  ob(R, Z0, Z1, 6.45, 9.0, -0.35, 0, 'ladrillo', BRICK);
  ob(R, Z0, Z1, 9.0, 9.09, -0.4, 0.06, 'ladrillo', BRICK2);
  ob(R, Z0, Z1, 5.2, 6.45, -0.35, -0.02, 'liso', WHITE);
  for (let i = 0; i < 6; i++){
    const u = 5.5 + i * 1.46;
    smallWin(R, u, u + 1.18, 5.66, 6.22, DARK, 2);
  }
  for (const p of [[Z0, 5.6], [9.6, 10.1], [13.95, Z1]])
    ob(R, p[0], p[1], 0, 5.2, -0.35, 0.02, 'liso', WHITE);
  for (const b of [[5.6, 9.6], [10.1, 13.95]]){
    ob(R, b[0], b[1], 0, 0.3, -0.35, 0, 'concreto', 0x77706a);
    glazing(R, b[0], b[1], 0.3, 5.2, 4, [2.3, 3.3], GLASS);
  }
  ob(R, 5.6, 14.1, 3.4, 4.5, -0.2, 0.2, 'liso', RED);
  pill(R, 7.1, 12.3, 3.55, 4.35, 0.22, 0x2b2c2e);
  pill(R, 7.17, 12.23, 3.62, 4.28, 0.24, GREY);
  lettering(R, 7.55, 11.85, 3.74, 4.16, 0.26, 0x222326);
  awning(R, 5.5, 14.1, 3.3, 2.65, 0.75);
  ob(R, 5.6, 14.1, 0, 0.26, 0, 0.5, 'ladrillo', 0x8a4f3f);
  ob(R, 5.7, 14.0, 0.26, 0.4, 0.03, 0.4, 'concreto', 0x4c6235);

  // ---------- RIGHT SIDE, PROJECTING BRICK BLOCKS ----------
  caja(32.5, 37.75, 0, 9.0, 14.3, 20.6, 'ladrillo', BRICK);
  caja(32.45, 37.8, 9.0, 9.09, 14.25, 20.6, 'ladrillo', BRICK2);
  caja(32.5, 38.0, 0, 8.75, 20.6, 27.62, 'ladrillo', BRICK);
  caja(32.45, 38.05, 8.75, 8.84, 20.6, 27.66, 'ladrillo', BRICK2);
  const wo = { vidrio: 0x4a5557, marco: WHITE, grosor: 0.1, saliente: 0.07, nx: 2 };
  ventana('der', 15.7, 17.6, 5.1, 5.9, 37.75, wo);
  ventana('der', 18.0, 19.9, 5.1, 5.9, 37.75, wo);
  ventana('der', 22.0, 24.0, 4.85, 5.45, 38.0, wo);
  ventana('der', 24.6, 26.6, 4.85, 5.45, 38.0, wo);

  // ---------- BACK (inferred) ----------
  for (let i = 0; i < 7; i++){
    const u = 3 + i * 4.1;
    ventana('fondo', u, u + 2.2, 5.3, 6.1, 27.6, wo);
  }
  caja(6, 9.2, 0, 3.2, 27.58, 27.66, 'metal', 0x6d7072);
  caja(14, 15.1, 0, 2.2, 27.58, 27.66, 'metal', 0x55585a);

  // ---------- ROOF ----------
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 2; j++){
      const x = 4 + i * 5.4, z = 9.5 + j * 8;
      caja(x, x + 2.4, 8.05, 8.3, z, z + 4.5, 'metal', 0xa9aaa8);
      techo(x + 0.12, x + 2.28, z + 0.12, z + 4.38, 8.32, 'vidrio', 0x9fb0b5);
    }
  caja(28.5, 30.6, 8.05, 8.65, 21.5, 23.2, 'metal', 0x9b9d9c);
}
