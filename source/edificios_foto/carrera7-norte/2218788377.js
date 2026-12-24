export const medidas = { ancho: 21.6, fondo: 33.0, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, PARAPETO = 0x2a2c30, LAMA = 0x232427, FONDO = 0x101113, TUBO = 0x3a4244;
  const BLANCO = 0xeeeeea;
  const W = -0.25; // wall plane, measured inward from the lot line
  const Y1 = 3.2, Y2 = 4.75, Y3 = 6.0, FLECHA = 1.7;

  // Oblique facades: u = distance from the left end, d = outward offset
  function cara(ax, az, bx, bz){
    const L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L;
    const f = (u, y, d) => [
      Math.max(0, Math.min(21.6, ax + tx * u + tz * d)), y,
      Math.min(33, az + tz * u - tx * d)];
    f.L = L;
    return f;
  }
  const F = cara(0.5, 2, 21.6, 0);
  const R = cara(21.6, 0, 21.6, 30.5);
  const B = cara(21.6, 30.5, 0, 33);
  const I = cara(0, 33, 0.5, 2);

  const q = (f, u0, u1, y0, y1, d, m, c) =>
    cuad(f(u0, y0, d), f(u1, y0, d), f(u1, y1, d), f(u0, y1, d), m, c);
  function bloque(f, u0, u1, y0, y1, d0, d1, m, c){
    q(f, u0, u1, y0, y1, d1, m, c);
    cuad(f(u0, y1, d1), f(u1, y1, d1), f(u1, y1, d0), f(u0, y1, d0), m, c);
    cuad(f(u0, y0, d0), f(u1, y0, d0), f(u1, y0, d1), f(u0, y0, d1), m, c);
    cuad(f(u0, y0, d0), f(u0, y0, d1), f(u0, y1, d1), f(u0, y1, d0), m, c);
    cuad(f(u1, y0, d1), f(u1, y0, d0), f(u1, y1, d0), f(u1, y1, d1), m, c);
  }
  function trazo(f, u0, y0, u1, y1, g, d, m, c){
    const l = Math.hypot(u1 - u0, y1 - y0) || 1;
    const a = (u1 - u0) / l * g / 2, b = (y1 - y0) / l * g / 2;
    cuad(f(u0 - b, y0 + a, d), f(u0 + b, y0 - a, d), f(u1 + b, y1 - a, d), f(u1 - b, y1 + a, d), m, c);
  }
  function disco(f, u, y, r, d, m, c){
    const p = k => f(u + r * Math.cos(k * Math.PI / 8), y + r * Math.sin(k * Math.PI / 8), d);
    for (let k = 0; k < 16; k += 2) cuad(f(u, y, d), p(k), p(k + 1), p(k + 2), m, c);
  }
  function botella(f, u, y, h, w, d, c, etiqueta){
    q(f, u - w / 2, u + w / 2, y, y + h * 0.6, d, 'liso', c);
    cuad(f(u - w / 2, y + h * 0.6, d), f(u + w / 2, y + h * 0.6, d),
      f(u + w * 0.17, y + h * 0.74, d), f(u - w * 0.17, y + h * 0.74, d), 'liso', c);
    q(f, u - w * 0.17, u + w * 0.17, y + h * 0.74, y + h, d, 'liso', c);
    q(f, u - w * 0.42, u + w * 0.42, y + h * 0.15, y + h * 0.42, d + 0.01, 'liso', etiqueta);
  }

  // Raised letters
  const LETRAS = {
    D: [0.55, [[0,0],[0,1],[0.35,1],[0.55,0.8],[0.55,0.2],[0.35,0],[0,0]]],
    I: [0, [[0,0],[0,1]]],
    S: [0.55, [[0.55,0.78],[0.4,1],[0.15,1],[0,0.8],[0,0.62],[0.55,0.38],[0.55,0.2],[0.4,0],[0.15,0],[0,0.22]]],
    L: [0.48, [[0,1],[0,0],[0.48,0]]],
    C: [0.55, [[0.55,0.74],[0.4,1],[0.15,1],[0,0.8],[0,0.2],[0.15,0],[0.4,0],[0.55,0.26]]],
    O: [0.55, [[0.15,0],[0,0.2],[0,0.8],[0.15,1],[0.4,1],[0.55,0.8],[0.55,0.2],[0.4,0],[0.15,0]]],
    R: [0.55, [[0,0],[0,1],[0.4,1],[0.55,0.85],[0.55,0.62],[0.4,0.48],[0,0.48]], [[0.28,0.48],[0.55,0]]],
    E: [0.48, [[0.48,1],[0,1],[0,0],[0.48,0]], [[0,0.5],[0.42,0.5]]],
    T: [0.55, [[0,1],[0.55,1]], [[0.275,1],[0.275,0]]]
  };
  function rotulo(f, texto, centro, y, h, g, sep, d, c){
    let ancho = -sep;
    for (const l of texto) ancho += LETRAS[l][0] * h + sep;
    let u = centro - ancho / 2;
    for (const l of texto){
      const def = LETRAS[l];
      for (let k = 1; k < def.length; k++){
        const s = def[k];
        for (let i = 0; i + 1 < s.length; i++){
          const dx = s[i + 1][0] - s[i][0], dy = s[i + 1][1] - s[i][1];
          const n = Math.hypot(dx, dy), ex = dx / n * g * 0.35, ey = dy / n * g * 0.35;
          trazo(f, u + s[i][0] * h - ex, y + s[i][1] * h - ey,
            u + s[i + 1][0] * h + ex, y + s[i + 1][1] * h + ey, g, d, 'liso', c);
        }
      }
      u += def[0] * h + sep;
    }
  }

  // ---------- Massing ----------
  caja(0.85, 21.3, 0, 5.95, 2.4, 30.2, 'liso', NEGRO);
  for (const f of [F, R, B, I]){
    q(f, 0.25, f.L - 0.25, 0, Y3 + 0.05, W, 'liso', NEGRO);
    bloque(f, 0.2, f.L - 0.2, 0, 0.18, W, W + 0.08, 'concreto', 0x55565a);
    // Parapet with panel joints
    bloque(f, 0.12, f.L - 0.12, Y2, Y3, W, W + 0.14, 'liso', PARAPETO);
    const n = Math.round(f.L / 2.6);
    for (let i = 1; i < n; i++){
      const u = f.L * i / n;
      q(f, u - 0.015, u + 0.015, Y2, Y3, W + 0.15, 'liso', 0x15161a);
    }
    // Gutter and lower trim
    bloque(f, 0.05, f.L - 0.05, Y3, Y3 + 0.17, W, W + 0.23, 'metal', TUBO);
    bloque(f, 0.15, f.L - 0.15, Y1, Y1 + 0.08, W, W + 0.15, 'metal', 0x18191b);
  }
  // Louvre bands
  for (const f of [F, R, I]){
    q(f, 0.25, f.L - 0.25, Y1, Y2, W + 0.01, 'liso', FONDO);
    for (let i = 0; i < 11; i++){
      const y = Y1 + 0.1 + i * 0.132;
      cuad(f(0.22, y, W + 0.12), f(f.L - 0.22, y, W + 0.12),
        f(f.L - 0.22, y + 0.09, W + 0.03), f(0.22, y + 0.09, W + 0.03), 'metal', LAMA + (i % 2) * 0x060606);
    }
  }

  // ---------- Curved roof ----------
  const N = 16;
  const izqA = F(0.1, 0, -0.1), izqB = B(B.L - 0.1, 0, -0.1);
  const derA = F(F.L - 0.1, 0, -0.1), derB = B(0.1, 0, -0.1);
  const arco = s => Y3 + 0.05 + FLECHA * 4 * s * (1 - s);
  const pt = (t, s, e) => {
    const x0 = izqA[0] + (izqB[0] - izqA[0]) * s, z0 = izqA[2] + (izqB[2] - izqA[2]) * s;
    const x1 = derA[0] + (derB[0] - derA[0]) * s, z1 = derA[2] + (derB[2] - derA[2]) * s;
    return [x0 + (x1 - x0) * t, arco(s) + e, z0 + (z1 - z0) * t];
  };
  for (let i = 0; i < N; i++){
    const a = i / N, b = (i + 1) / N;
    cuad(pt(0, a, 0), pt(1, a, 0), pt(1, b, 0), pt(0, b, 0), 'metal', 0x34383b);
    for (let k = 0; k <= 10; k++){
      const t = k / 10 * 0.994;
      cuad(pt(t, a, 0.03), pt(t + 0.006, a, 0.03), pt(t + 0.006, b, 0.03), pt(t, b, 0.03), 'metal', 0x25282a);
    }
  }
  // Arched ends; exposed truss on the right side
  for (const f of [R, I]){
    const l = f.L - 0.4, U = s => 0.2 + l * s;
    for (let i = 0; i < N; i++){
      const a = i / N, b = (i + 1) / N;
      cuad(f(U(a), Y3, W), f(U(b), Y3, W), f(U(b), arco(b), W), f(U(a), arco(a), W), 'liso', f === R ? 0x15171a : NEGRO);
      trazo(f, U(a), arco(a) - 0.08, U(b), arco(b) - 0.08, 0.17, W + 0.1, 'metal', TUBO);
      if (f === R){
        trazo(f, U(b), Y3 + 0.1, U(b), arco(b) - 0.06, 0.07, W + 0.05, 'metal', 0x5a6265);
        if (i % 2 === 0) trazo(f, U(a), Y3 + 0.15, U(b), arco(b) - 0.08, 0.07, W + 0.06, 'metal', 0x5a6265);
        else trazo(f, U(a), arco(a) - 0.08, U(b), Y3 + 0.15, 0.07, W + 0.06, 'metal', 0x5a6265);
      }
    }
    trazo(f, U(0), Y3 + 0.2, U(1), Y3 + 0.2, 0.1, W + 0.07, 'metal', 0x4a5255);
  }

  // ---------- Main facade: shop windows ----------
  const D = W + 0.03, E = W + 0.05, G = W + 0.07, b0 = 0.2, b1 = Y1;
  const av = (u0, u1, y0, y1, txt, fondo, tinta) => {
    const a = F(u0, 0, E), b = F(u1, 0, E);
    aviso('frente', a[0], b[0], y0, y1, Math.min(a[2], b[2]), txt, {fondo, tinta});
  };
  // Blue strip
  q(F, 0.4, 0.95, b0, b1, D, 'liso', 0x24458c);
  av(0.47, 0.88, 2.65, 2.95, '1890', 0x24458c, BLANCO);
  for (let i = 0; i < 4; i++) q(F, 0.6, 0.75, 0.7 + i * 0.45, 0.95 + i * 0.45, E, 'liso', 0x8fa6d0);
  // Flor de Cana
  q(F, 0.95, 3.6, b0, b1, D, 'liso', 0xd6cfba);
  q(F, 0.95, 3.6, b0, 0.55, E, 'liso', 0x284c96);
  av(1.5, 3.05, 2.65, 3.08, 'Flor de Caña', 0xd6cfba, 0x25323a);
  for (let i = 0; i < 3; i++){
    const u = 1.15 + i * 0.83;
    q(F, u, u + 0.6, 1.7, 2.4, E, 'liso', 0x4a3a2c);
    q(F, u + 0.06, u + 0.54, 1.76, 2.34, G, 'liso', i === 1 ? 0x3f8fc9 : 0x8b7c66);
  }
  cuad(F(2.05, 1.77, G + 0.01), F(2.51, 1.77, G + 0.01), F(2.32, 2.1, G + 0.01), F(2.24, 2.1, G + 0.01), 'liso', 0x2f5f46);
  q(F, 1.75, 2.15, 0.55, 1.05, E, 'liso', 0xc79a4e);
  q(F, 2.2, 2.6, 0.55, 1.25, E, 'liso', 0xb98a42);
  q(F, 2.95, 3.3, 0.55, 0.9, E, 'liso', 0x2c4a78);
  for (let i = -2; i <= 2; i++) trazo(F, 3.12, 0.9, 3.12 + i * 0.13, 1.5 - Math.abs(i) * 0.1, 0.09, G, 'liso', 0x3d6b35);
  // Maestro Dobel
  q(F, 3.6, 6.9, b0, b1, D, 'liso', 0x302a29);
  for (let i = -7; i <= 7; i++){
    const a = i * 0.19, r = 1.5 - Math.abs(i) * 0.03;
    trazo(F, 5.55 + Math.sin(a) * 0.15, 0.95, 5.55 + Math.sin(a) * r * 0.85, 0.95 + Math.cos(a) * r, 0.07, E, 'liso', i % 2 ? 0x6fa3a5 : 0x9cc4c2);
  }
  q(F, 4.65, 6.5, 0.5, 0.82, E, 'liso', 0x57504d);
  q(F, 4.65, 6.5, 0.78, 0.86, G, 'liso', 0x7b736f);
  botella(F, 5.55, 0.86, 1.95, 0.38, G, 0xc9d3d4, 0x59666a);
  av(3.8, 4.75, 1.5, 1.8, 'DOBEL', 0x302a29, BLANCO);
  av(3.9, 4.65, 1.84, 1.98, 'MAESTRO', 0x302a29, 0xc8c3bd);
  q(F, 3.6, 6.9, b0, 0.35, E, 'liso', 0x191617);
  // Wine
  q(F, 6.9, 8.2, b0, b1, D, 'liso', 0xd9d4c4);
  botella(F, 7.55, 0.6, 1.9, 0.42, E, 0x211a1d, 0xe8e2d2);
  av(7.3, 7.8, 2.7, 2.98, 'M', 0xd9d4c4, 0xa58c4c);
  // Red / orange
  q(F, 8.42, 10.1, b0, b1, D, 'vidrio', 0x8e2f1c);
  disco(F, 9.26, 1.8, 0.62, E, 'liso', 0xd9772c);
  disco(F, 9.26, 1.8, 0.4, G, 'liso', 0xe9c98d);
  q(F, 8.6, 9.9, 0.4, 0.95, E, 'liso', 0x5d1a14);
  // Tequila on blue
  q(F, 10.15, 12.0, b0, b1, D, 'vidrio', 0x1c2c5c);
  disco(F, 11.08, 1.75, 0.72, E, 'liso', 0x2f4f96);
  botella(F, 11.08, 0.65, 2.2, 0.62, G, 0xb87a2c, 0xe0c27a);
  q(F, 10.5, 11.65, 0.45, 0.65, G, 'liso', 0x6b4424);
  // Veuve Clicquot
  q(F, 12.05, 13.7, b0, b1, D, 'vidrio', 0x3a1717);
  disco(F, 12.88, 1.3, 0.75, E, 'liso', 0xc6431f);
  disco(F, 12.88, 1.3, 0.5, G, 'liso', 0xf0a032);
  botella(F, 12.88, 0.55, 1.65, 0.38, G + 0.01, 0x17201a, 0xeaa22e);
  av(12.2, 13.55, 2.6, 2.95, 'Veuve Clicquot', 0x241314, BLANCO);
  // Green window
  q(F, 13.78, 15.9, b0, b1, D, 'vidrio', 0x123f22);
  disco(F, 14.85, 1.75, 0.8, E, 'liso', 0x141a16);
  disco(F, 14.85, 1.75, 0.55, G, 'liso', 0xc22a2a);
  for (let i = 0; i < 5; i++) trazo(F, 13.95 + i * 0.42, 0.3, 14.1 + i * 0.4, 0.85, 0.08, E, 'liso', 0x3f8f45);
  // Entrance: glazed doors and transom
  q(F, 15.95, 18.2, 0.05, b1, D, 'liso', 0x141518);
  const vn = (u0, u1, y0, y1, op) => {
    const a = F(u0, 0, E), b = F(u1, 0, E);
    ventana('frente', a[0], b[0], y0, y1, Math.min(a[2], b[2]), op);
  };
  vn(16.02, 16.62, 0.12, 2.42, {vidrio: 0x2a2f33, marco: 0x202225, grosor: 0.06});
  vn(16.62, 17.4, 0.12, 2.42, {vidrio: 0x3b322b, marco: 0x202225, grosor: 0.07});
  vn(17.4, 18.14, 0.12, 2.42, {vidrio: 0x353a3d, marco: 0xc9cccb, grosor: 0.07});
  vn(16.02, 17.08, 2.5, 3.15, {vidrio: 0x22272b, marco: 0x202225, grosor: 0.06});
  vn(17.08, 18.14, 2.5, 3.15, {vidrio: 0x22272b, marco: 0x202225, grosor: 0.06});
  trazo(F, 17.33, 0.9, 17.33, 1.5, 0.05, W + 0.2, 'metal', 0xb8bcbc);
  // Summer's looking up
  q(F, 18.25, 20.88, b0, b1, D, 'liso', 0x9dba5c);
  av(18.5, 19.75, 2.35, 2.65, "SUMMER'S", 0x9dba5c, 0x23402a);
  av(18.5, 19.75, 2.02, 2.32, 'LOOKING UP', 0x9dba5c, 0x23402a);
  av(18.55, 19.7, 1.78, 1.94, 'GLENMORANGIE', 0x9dba5c, 0x23402a);
  botella(F, 20.25, 0.6, 2.0, 0.46, E, 0xc9632a, 0xf0d9a8);
  disco(F, 19.3, 0.75, 0.38, E, 'liso', 0xe08a35);
  for (let i = 0; i < 5; i++) trazo(F, 18.4, 0.3, 18.5 + i * 0.16, 1.2 - i * 0.16, 0.07, E, 'liso', 0x4f8440);

  // Mullions between windows
  for (const u of [0.38, 3.6, 6.9, 10.12, 12.03, 13.74, 15.93, 18.22, 20.92])
    bloque(F, u - 0.035, u + 0.035, 0.1, Y1, W, W + 0.11, 'metal', 0x1a1b1d);
  bloque(F, 8.2, 8.42, 0, Y1, W, W + 0.13, 'metal', 0x8d9192);
  bloque(F, 8.28, 8.34, Y1, Y2, W, W + 0.17, 'metal', 0x606466);
  bloque(F, 13.71, 13.77, Y1, Y2, W, W + 0.17, 'metal', 0x606466);
  // Warm lamps under the louvres
  for (const u of [1.6, 4.7, 7.6, 10.3, 13.0, 15.2, 19.6]){
    bloque(F, u - 0.17, u + 0.17, Y1 + 0.12, Y1 + 0.3, W, W + 0.2, 'metal', 0x3a332a);
    q(F, u - 0.14, u + 0.14, Y1 + 0.13, Y1 + 0.23, W + 0.21, 'liso', 0xffd58a);
  }
  // Main sign
  rotulo(F, 'DISLICORES', 17.2, 3.88, 0.8, 0.15, 0.23, W + 0.15, BLANCO);
  rotulo(F, 'STORE', 17.2, 3.42, 0.27, 0.06, 0.08, W + 0.17, BLANCO);
  for (const u of [16.52, 17.88]) disco(F, u, 3.555, 0.06, W + 0.17, 'liso', BLANCO);

  // ---------- Right side ----------
  const xr = 21.6 + W;
  rotulo(R, 'DISLICORES', 4.2, 3.88, 0.8, 0.15, 0.23, W + 0.15, BLANCO);
  rotulo(R, 'STORE', 4.2, 3.42, 0.27, 0.06, 0.08, W + 0.17, BLANCO);
  for (const u of [3.52, 4.88]) disco(R, u, 3.555, 0.06, W + 0.17, 'liso', BLANCO);
  q(R, 0.7, 9.2, b0, b1, D, 'liso', 0x514a58);
  aviso('der', 1.0, 3.6, 2.45, 2.95, xr + 0.05, 'DESPUÉS', {fondo: 0x514a58, tinta: 0xe6e2e4});
  aviso('der', 1.0, 6.2, 1.8, 2.3, xr + 0.05, 'DE TUS LÍMITES ESTÁ UN', {fondo: 0x514a58, tinta: 0xe6e2e4});
  aviso('der', 1.0, 4.0, 0.6, 1.6, xr + 0.05, '1800', {fondo: 0x514a58, tinta: 0xf2eeee});
  botella(R, 7.8, 0.45, 2.4, 0.75, E, 0x8f2f2a, 0xd9b26a);
  for (const u of [0.66, 9.24]) bloque(R, u - 0.04, u + 0.04, 0.1, Y1, W, W + 0.11, 'metal', 0x1a1b1d);
  for (let i = 0; i < 4; i++)
    ventana('der', 10 + i * 2.6, 12.3 + i * 2.6, 0.3, 3.05, xr, {vidrio: 0x23292e, marco: 0x202225, nx: 2, ny: 1});
  bloque(R, 21.4, 23.4, 0.05, 2.6, W, W + 0.08, 'metal', 0x3a3d40);
  q(R, 22.38, 22.42, 0.05, 2.6, W + 0.09, 'liso', 0x141518);
  for (let i = 0; i < 4; i++)
    bloque(R, 24.2 + i * 1.6, 24.28 + i * 1.6, 0.1, Y1, W, W + 0.08, 'metal', 0x2b2d30);

  // ---------- Left side: dark ribbed cladding ----------
  for (let i = 0; i < 13; i++)
    q(I, 0.3, I.L - 0.3, 0.35 + i * 0.22, 0.38 + i * 0.22, D, 'liso', 0x34363a);
  for (let i = 0; i <= 8; i++){
    const u = 0.4 + (I.L - 0.8) * i / 8;
    bloque(I, u - 0.06, u + 0.06, 0, Y2, W, W + 0.13, 'metal', 0x26282b);
  }
  bloque(I, 22.0, 23.1, 0.05, 2.3, W, W + 0.09, 'metal', 0x45484b);

  // ---------- Back: service wall ----------
  for (let i = 0; i <= 6; i++){
    const u = 0.4 + (B.L - 0.8) * i / 6;
    bloque(B, u - 0.08, u + 0.08, 0, Y2, W, W + 0.12, 'metal', 0x2b2d30);
  }
  bloque(B, 8.2, 10.6, 0.05, 2.9, W, W + 0.08, 'metal', 0x4a4d50);
  for (let i = 0; i < 8; i++) q(B, 8.25, 10.55, 0.35 + i * 0.32, 0.38 + i * 0.32, W + 0.09, 'liso', 0x2a2c2e);
  bloque(B, 12.2, 13.2, 0.05, 2.2, W, W + 0.08, 'metal', 0x3c3f42);
  for (const u of [1.4, 4.8, 15.3, 18.6]){
    q(B, u, u + 1.6, 3.6, 4.4, D, 'vidrio', 0x2a3035);
    bloque(B, u - 0.06, u + 1.66, 3.52, 3.6, W, W + 0.09, 'metal', 0x4a4d50);
    bloque(B, u - 0.06, u + 1.66, 4.4, 4.48, W, W + 0.09, 'metal', 0x4a4d50);
  }
}
