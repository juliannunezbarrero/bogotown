export const medidas = { ancho: 12.4, fondo: 18.2, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DARK = 0x2c2f37, BLACK = 0x15171a, STONE = 0x958d86, GLASS = 0x34414a, WHITE = 0xf1f1ee, PINK = 0xe0709c;
  const tones = [0x2c2f37, 0x30343c, 0x282b32, 0x343841, 0x2a2d35];
  const hash = (a, b, c) => ((a * 73 + b * 151 + c * 37 + a * b * 19 + b * b * 7) % 97) / 97;

  // ---------- massing ----------
  caja(0.4, 8.6, 0, 5.05, 0.2, 10.4, 'liso', DARK);
  caja(0.2, 8.6, 5.05, 6.55, 0, 10.4, 'liso', DARK);
  caja(6.5, 8.6, 0, 5.05, 0, 0.2, 'liso', DARK);
  caja(0.2, 0.4, 0, 5.05, 5.8, 10.4, 'liso', DARK);
  caja(1.0, 12.4, 0, 6.3, 10.4, 18.0, 'liso', DARK);
  caja(8.6, 12.4, 0, 5.4, 3.0, 10.4, 'liso', 0x33363d);

  // parapets of the corner volume
  caja(0.2, 8.6, 6.55, 7.0, 0, 0.25, 'liso', DARK);
  caja(0.2, 8.6, 6.55, 7.0, 10.15, 10.4, 'liso', DARK);
  caja(0.2, 0.45, 6.55, 7.0, 0.25, 10.15, 'liso', DARK);
  caja(8.35, 8.6, 6.55, 7.0, 0.25, 10.15, 'liso', DARK);
  // parapets of the rear volume
  caja(1.0, 12.4, 6.3, 6.7, 17.75, 18.0, 'liso', DARK);
  caja(1.0, 1.25, 6.3, 6.7, 10.4, 17.75, 'liso', DARK);
  caja(12.15, 12.4, 6.3, 6.7, 10.4, 17.75, 'liso', DARK);
  caja(8.6, 12.4, 6.3, 6.7, 10.4, 10.65, 'liso', DARK);
  // parapets of the low side volume
  caja(8.6, 12.4, 5.4, 5.75, 3.0, 3.2, 'liso', DARK);
  caja(12.2, 12.4, 5.4, 5.75, 3.2, 10.4, 'liso', DARK);
  // roofs
  techo(0.45, 8.35, 0.25, 10.15, 6.57, 'concreto', 0x6d6e70);
  techo(1.25, 12.15, 10.65, 17.75, 6.32, 'concreto', 0x6d6e70);
  techo(8.6, 12.2, 3.2, 10.4, 5.42, 'concreto', 0x6d6e70);
  // dark stepped roof boxes at the rear
  caja(1.6, 5.4, 6.3, 8.3, 14.6, 17.6, 'liso', 0x2b2e34);
  caja(1.6, 4.6, 6.3, 7.4, 12.6, 14.6, 'liso', 0x30333a);
  for (let i = 1; i < 3; i++) {
    pano('izq', 14.6 + i - 0.015, 14.6 + i + 0.015, 6.7, 8.3, 1.59, 'liso', BLACK);
  }
  pano('izq', 14.6, 17.6, 7.48, 7.51, 1.59, 'liso', BLACK);
  // rooftop equipment
  caja(5.6, 7.0, 6.55, 7.35, 6.6, 7.8, 'metal', 0x8b8e90);
  caja(3.4, 4.6, 6.55, 7.2, 7.0, 8.0, 'metal', 0x9a9c9d);
  caja(8.6, 10.0, 6.3, 7.1, 13.4, 14.6, 'metal', 0x8b8e90);

  // ---------- staggered block cladding ----------
  function clad(cara, a0, a1, y0, y1, p, seed, dots) {
    const rows = Math.max(1, Math.round((y1 - y0) / 0.34));
    const h = (y1 - y0) / rows;
    for (let r = 0; r < rows; r++) {
      let a = a0, k = 0;
      const b0 = y0 + r * h + 0.008, b1 = y0 + (r + 1) * h - 0.008;
      while (a < a1 - 0.01) {
        let len = 0.75 + 1.15 * hash(r + 1, k + 2, seed);
        if (k === 0) len *= 0.55 + 0.45 * (r % 2);
        let e = a + len;
        if (e > a1 - 0.35) e = a1;
        const d = 0.025 + 0.075 * hash(r + 3, k + 5, seed + 4);
        const col = tones[(r * 3 + k * 2 + seed) % 5];
        const s0 = a + 0.006, s1 = e - 0.006;
        if (cara === 'frente') caja(s0, s1, b0, b1, p - d, p, 'liso', col);
        else if (cara === 'fondo') caja(s0, s1, b0, b1, p, p + d, 'liso', col);
        else caja(p - d, p, b0, b1, s0, s1, 'liso', col);
        if (dots && (r + k) % 4 !== 3 && e - a > 0.5) {
          const q = cara === 'fondo' ? p + d + 0.005 : p - d - 0.005;
          for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
            const c = s0 + (s1 - s0) * (0.2 + 0.3 * i);
            const yy = b0 + (b1 - b0) * (0.3 + 0.4 * j);
            pano(cara, c - 0.017, c + 0.017, yy - 0.017, yy + 0.017, q, 'liso', 0x0c0d10);
          }
        }
        a = e;
        k++;
      }
    }
  }
  clad('frente', 0.2, 8.6, 5.05, 7.0, 0, 1, true);
  clad('frente', 6.5, 8.6, 0, 5.05, 0, 2, true);
  clad('izq', 0, 5.8, 5.05, 7.0, 0.2, 3, true);
  clad('izq', 5.8, 10.4, 0, 7.0, 0.2, 6, true);
  clad('fondo', 0.2, 1.0, 0, 7.0, 10.4, 5, false);
  clad('izq', 10.5, 18.0, 0, 6.7, 1.0, 8, false);
  clad('fondo', 1.0, 12.4, 0, 6.7, 18.0, 9, false);

  // ---------- front shopfront (82-11) ----------
  caja(0.3, 6.5, 4.1, 5.05, 0.08, 0.2, 'concreto', STONE);
  for (let i = 1; i < 6; i++) {
    const x = 0.3 + i * 6.2 / 6;
    pano('frente', x - 0.012, x + 0.012, 4.1, 5.05, 0.07, 'liso', 0x55504c);
  }
  caja(0.3, 6.5, 0, 0.15, 0.08, 0.2, 'metal', BLACK);
  const fx = [0.45, 2.45, 4.47, 6.45];
  for (let i = 0; i < 3; i++) {
    ventana('frente', fx[i], fx[i + 1], 0.15, 3.25, 0.2, {vidrio: GLASS, marco: BLACK, grosor: 0.06, saliente: 0.08});
    ventana('frente', fx[i], fx[i + 1], 3.25, 4.1, 0.2, {vidrio: GLASS, marco: BLACK, grosor: 0.06, saliente: 0.08});
  }
  aviso('frente', 5.4, 6.3, 3.5, 3.86, 0.13, '82-11', {fondo: GLASS, tinta: 0xf1f1ee});

  // corner post
  caja(0.3, 0.46, 0, 4.1, 0.08, 0.26, 'metal', BLACK);

  // ---------- left street shopfront (13-16) ----------
  caja(0.28, 0.4, 4.1, 5.05, 0.08, 5.8, 'concreto', STONE);
  for (let i = 1; i < 6; i++) {
    const z = 0.08 + i * 5.72 / 6;
    pano('izq', z - 0.012, z + 0.012, 4.1, 5.05, 0.27, 'liso', 0x55504c);
  }
  caja(0.28, 0.4, 0, 0.15, 0.2, 5.8, 'metal', BLACK);
  const sz = [0.26, 1.5, 2.8, 3.85, 5.78];
  for (let i = 0; i < 4; i++) {
    const door = i === 2;
    ventana('izq', sz[i], sz[i + 1], 0.15, 3.25, 0.4, {vidrio: GLASS, marco: BLACK, grosor: door ? 0.11 : 0.06, saliente: door ? 0.1 : 0.08});
    ventana('izq', sz[i], sz[i + 1], 3.25, 4.1, 0.4, {vidrio: GLASS, marco: BLACK, grosor: 0.06, saliente: 0.08});
  }
  caja(0.25, 0.4, 0.95, 1.75, 2.93, 2.97, 'metal', 0xa5a8aa);
  aviso('izq', 4.75, 5.65, 3.5, 3.86, 0.33, '13-16', {fondo: GLASS, tinta: 0xf1f1ee});

  // ---------- lettering ----------
  const sign = {fondo: DARK, tinta: 0xf4f4f1};
  aviso('frente', 0.8, 2.85, 5.62, 6.32, -0.12, 'Psycho', sign);
  aviso('frente', 4.45, 6.5, 5.62, 6.32, -0.12, 'Bunny', sign);
  aviso('izq', 3.75, 5.55, 5.65, 6.3, 0.08, 'Psycho', sign);
  aviso('izq', 0.4, 2.2, 5.65, 6.3, 0.08, 'Bunny', sign);

  // ---------- bunny skull logo ----------
  // u: to the right as seen from the street, v: up
  function mapper(cara, c, y, s, p) {
    return (u, v, o) => cara === 'frente'
      ? [c + u * s, y + v * s, p - o]
      : [p - o, y + v * s, c - u * s];
  }
  function oval(P, cu, cv, ru, rv, o, col) {
    const q = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      q.push(P(cu + ru * Math.cos(t), cv + rv * Math.sin(t), o));
    }
    for (let i = 1; i < 11; i += 2) cuad(q[0], q[i], q[i + 1], q[(i + 2) % 12], 'liso', col);
  }
  function stroke(P, u0, v0, u1, v1, w, o, col) {
    const l = Math.hypot(u1 - u0, v1 - v0);
    const nu = -(v1 - v0) / l * w / 2, nv = (u1 - u0) / l * w / 2;
    cuad(P(u0 + nu, v0 + nv, o), P(u1 + nu, v1 + nv, o), P(u1 - nu, v1 - nv, o), P(u0 - nu, v0 - nv, o), 'liso', col);
  }
  function logo(cara, c, y, s, p) {
    const P = mapper(cara, c, y, s, p);
    for (const m of [-1, 1]) {
      stroke(P, -0.4 * m, 0.1, 0.4 * m, 0.4, 0.09, 0, WHITE);
      for (const n of [-1, 1]) {
        const v = n * m > 0 ? 0.4 : 0.1;
        oval(P, 0.42 * n, v + 0.055, 0.075, 0.07, 0.004, WHITE);
        oval(P, 0.44 * n, v - 0.045, 0.075, 0.07, 0.006, WHITE);
      }
      oval(P, 0.15 * m, 1.08, 0.115, 0.34, 0.008, WHITE);
      oval(P, 0.15 * m, 1.09, 0.065, 0.25, 0.014, PINK);
    }
    oval(P, 0, 0.67, 0.27, 0.22, 0.02, WHITE);
    cuad(P(-0.15, 0.36, 0.022), P(0.15, 0.36, 0.022), P(0.17, 0.58, 0.022), P(-0.17, 0.58, 0.022), 'liso', WHITE);
    for (const m of [-1, 1]) oval(P, 0.115 * m, 0.655, 0.075, 0.07, 0.03, BLACK);
    cuad(P(0, 0.58, 0.03), P(0.04, 0.52, 0.03), P(0, 0.535, 0.03), P(-0.04, 0.52, 0.03), 'liso', BLACK);
    stroke(P, -0.12, 0.47, 0.12, 0.47, 0.018, 0.03, BLACK);
    stroke(P, 0, 0.37, 0, 0.47, 0.018, 0.03, BLACK);
  }
  logo('frente', 3.65, 5.25, 1.12, -0.115);
  logo('izq', 2.98, 5.3, 1.0, 0.085);

  // large thin-line bunny on the clad wall
  {
    const P = mapper('izq', 8.05, 2.55, 2.05, 0.09);
    const W = 0.014, C = 0xdfe2e4;
    const ring = (cu, cv, ru, rv, n) => {
      for (let i = 0; i < n; i++) {
        const t = i * 2 * Math.PI / n, w = (i + 1) * 2 * Math.PI / n;
        stroke(P, cu + ru * Math.cos(t), cv + rv * Math.sin(t), cu + ru * Math.cos(w), cv + rv * Math.sin(w), W, 0, C);
      }
    };
    for (const m of [-1, 1]) {
      ring(0.16 * m, 1.12, 0.12, 0.3, 16);
      ring(0.16 * m, 1.1, 0.065, 0.22, 14);
      ring(0.12 * m, 0.655, 0.08, 0.07, 10);
      stroke(P, -0.38 * m, 0.14, 0.38 * m, 0.44, W, 0, C);
      stroke(P, -0.38 * m, 0.06, 0.38 * m, 0.36, W, 0, C);
      for (const n of [-1, 1]) {
        const v = n * m > 0 ? 0.4 : 0.1;
        ring(0.42 * n, v + 0.055, 0.06, 0.055, 8);
        ring(0.44 * n, v - 0.05, 0.06, 0.055, 8);
      }
      stroke(P, 0.15 * m, 0.42, 0.18 * m, 0.52, W, 0, C);
      stroke(P, 0, 0.59, 0.045 * m, 0.53, W, 0, C);
    }
    ring(0, 0.68, 0.28, 0.2, 18);
    stroke(P, -0.15, 0.42, 0.15, 0.42, W, 0, C);
    stroke(P, -0.07, 0.42, -0.07, 0.49, W, 0, C);
    stroke(P, 0, 0.42, 0, 0.49, W, 0, C);
    stroke(P, 0.07, 0.42, 0.07, 0.49, W, 0, C);
    stroke(P, -0.07, 0.49, 0.07, 0.49, W, 0, C);
  }

  // ---------- planter in the recess ----------
  caja(0.2, 1.0, 0, 1.05, 10.4, 14.6, 'liso', DARK);
  clad('izq', 10.4, 14.6, 0, 1.05, 0.2, 12, true);
  techo(0.28, 0.9, 10.55, 14.5, 1.06, 'liso', 0x3a3027);
  caja(0.35, 0.8, 1.05, 1.5, 12.42, 12.58, 'liso', BLACK);
  const greens = [0x7f8a3c, 0x9a9c4a, 0x5f7034, 0xb0ab5c];
  for (let i = 0; i < 90; i++) {
    const z = 10.6 + i * 0.042;
    if (z > 12.35 && z < 12.65) continue;
    const x = 0.34 + 0.13 * (i % 4);
    const h = 0.5 + 0.35 * hash(i, 3, 2);
    const t = 0.12 * (hash(i, 7, 5) - 0.5);
    cuad([x, 1.05, z - 0.035], [x, 1.05, z + 0.035], [x + t / 2, 1.05 + h, z + t + 0.008], [x + t / 2, 1.05 + h, z + t - 0.008], 'liso', greens[(i * 3 + (i >> 2)) % 4]);
  }

  // ---------- blank party wall on the right ----------
  pano('der', 3.0, 10.4, 0, 5.4, 12.4, 'concreto', 0x55575b);
  pano('der', 10.4, 18.0, 0, 6.3, 12.4, 'concreto', 0x55575b);
}
