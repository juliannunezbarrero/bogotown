export const medidas = { ancho: 16.3, fondo: 7.8, alto: 30.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17191c, MARCO = 0x1b1e22, CLARO = 0x8da0ad, OSCURO = 0x363742, MEDIO = 0x66747f;
  const PIEDRA = 0x3d4345, HORM = 0xa39c8c, BLANCO = 0xe8e8e4;
  const YB = 4.05, PISO = 3.5, NP = 7, YT = YB + PISO * NP; // 28.55

  // horizontal lines of the curtain wall: short, tall, tall in every storey
  const ys = [YB];
  for (let n = 0; n < NP; n++) {
    const b = YB + n * PISO;
    ys.push(b + 0.75, b + 2.125, b + 3.5);
  }
  const ysBahia = [3.3].concat(ys);

  // ---------- massing ----------
  caja(0.5, 9.4, 0, YB, 1.0, 7.7, 'liso', NEGRO);
  caja(9.4, 12.4, 0, 3.3, 1.0, 7.7, 'liso', NEGRO);
  caja(12.4, 13.3, 0, 3.3, 1.7, 7.7, 'liso', NEGRO);
  caja(13.3, 15.75, 0, 3.3, 1.7, 2.0, 'liso', NEGRO);
  caja(0.08, 9.4, YB, YT, 0.5, 3.8, 'liso', MARCO);
  caja(0.45, 9.4, YB, YT, 3.8, 7.7, 'liso', MARCO);
  caja(9.4, 12.4, 3.3, YT, 0, 7.7, 'liso', MARCO);
  caja(12.4, 13.3, 3.3, YT, 0.1, 7.7, 'concreto', PIEDRA);
  caja(12.4, 15.75, 3.3, 29.1, 0.1, 2.0, 'liso', 0x101214);
  caja(15.75, 16.28, 0, 29.2, 0, 2.0, 'concreto', PIEDRA);

  // ---------- curtain walls ----------
  function muro(cara, a0, a1, filas, p, n, patron) {
    const w = (a1 - a0) / n;
    for (let j = 0; j < filas.length - 1; j++) {
      const fila = patron[j % patron.length];
      for (let i = 0; i < n; i++) {
        const c = fila[i % fila.length];
        pano(cara, a0 + i * w, a0 + (i + 1) * w, filas[j], filas[j + 1], p - 0.02, 'vidrio',
          c === 'L' ? CLARO : c === 'M' ? MEDIO : OSCURO);
      }
    }
    const barra = (u0, u1, y0, y1) => {
      if (cara === 'frente') caja(u0, u1, y0, y1, p - 0.06, p, 'metal', MARCO);
      else caja(p - 0.06, p, y0, y1, u0, u1, 'metal', MARCO);
    };
    const y0 = filas[0], y1 = filas[filas.length - 1];
    for (let i = 0; i <= n; i++) {
      const a = Math.min(a1 - 0.03, Math.max(a0 + 0.03, a0 + i * w));
      barra(a - 0.03, a + 0.03, y0, y1);
    }
    for (let j = 0; j < filas.length; j++) {
      const y = Math.min(y1 - 0.03, Math.max(y0 + 0.03, filas[j]));
      barra(a0, a1, y - 0.03, y + 0.03);
    }
  }

  muro('frente', 0.08, 9.4, ys, 0.5, 9, [
    'MLLLLLLLL', 'MLLLLLLLL', 'MDLDDLDDD',
    'LLLDLLLLL', 'MLDDDLDDL', 'DDLLDDLLD',
    'LLLLLDDDD', 'MDLLLLDDL', 'LDDLLDLLD',
    'LLDLLLLDL', 'DLLDDLDLL', 'MDLLDDLDD',
    'LLLLDLLLL', 'DLDDLLDDL', 'LDLLDLLDD',
    'LLLDLLDLL', 'MDDLLDLLD', 'DLLDLDDLL',
    'LLLLLLDLL', 'LDLDDLLDL', 'MLDLLDLLD'
  ]);
  muro('frente', 9.4, 12.4, ysBahia, 0, 2, [
    'DD', 'DD', 'DL', 'LD', 'LL', 'DL', 'DD', 'DD', 'LL', 'DL', 'DD',
    'DD', 'LL', 'LD', 'LD', 'DL', 'LL', 'DD', 'DL', 'LD', 'LL', 'DL'
  ]);
  // left return of the projecting bay
  for (let j = 0; j < ysBahia.length - 1; j++) {
    pano('izq', 0.03, 0.44, ysBahia[j] + 0.03, ysBahia[j + 1] - 0.03, 9.38, 'vidrio', j % 3 === 1 ? OSCURO : CLARO);
  }
  // side street: projecting corner, then the staircase glazing
  muro('izq', 0.5, 3.8, ys, 0.08, 3, [
    'LDD', 'LLD', 'DDD', 'LLL', 'DDD', 'DDD', 'LLL',
    'DDD', 'DDD', 'LLL', 'DDD', 'DDD', 'LLL', 'DDD',
    'DLD', 'LLL', 'DDD', 'DDD', 'LLL', 'DDD', 'DDD'
  ]);
  muro('izq', 3.8, 7.7, ys, 0.45, 4, [
    'LLLL', 'MLLM', 'LMLL', 'LLLL', 'LLML', 'MLLL', 'LLML', 'LLLL', 'LMLM'
  ]);

  // lower edge of the overhang
  caja(0.04, 9.4, 3.93, 4.07, 0.42, 3.8, 'metal', NEGRO);
  caja(0.4, 9.4, 3.93, 4.07, 3.8, 7.7, 'metal', NEGRO);
  caja(9.38, 15.75, 3.22, 3.34, -0.06, 1.8, 'metal', NEGRO);

  // ---------- louvred panel ----------
  const PASO = 0.13, NL = 197;
  for (let k = 0; k < NL; k++) {
    const y = 3.4 + k * PASO;
    caja(12.42, 15.73, y, y + 0.065, 0, 0.11, 'metal', 0x363a40);
    pano('frente', 13.48, 13.54, y, y + 0.065, -0.008, 'metal', 0x9a9fa5);
    pano('frente', 14.62, 14.68, y, y + 0.065, -0.008, 'metal', 0x9a9fa5);
  }
  caja(12.38, 12.44, 3.3, 29.1, -0.03, 0.12, 'metal', NEGRO);
  caja(15.71, 15.77, 3.3, 29.1, -0.03, 0.12, 'metal', NEGRO);

  // joints of the concrete pier and party walls
  for (let n = 0; n <= NP; n++) {
    const y = YB + n * PISO;
    pano('frente', 15.77, 16.28, y, y + 0.03, -0.01, 'liso', 0x24282a);
    pano('der', 0, 2.0, y, y + 0.03, 16.29, 'liso', 0x24282a);
    pano('der', 2.0, 7.7, y, y + 0.03, 13.31, 'liso', 0x24282a);
  }
  pano('der', 0.95, 0.98, 0, 29.2, 16.29, 'liso', 0x24282a);

  // ---------- back: party wall with a few windows ----------
  pano('fondo', 0.45, 13.3, YB, YT, 7.71, 'concreto', 0x50565a);
  for (let n = 0; n < NP; n++) {
    const b = YB + n * PISO;
    pano('fondo', 0.45, 13.3, b, b + 0.04, 7.72, 'liso', 0x2a2e31);
    for (let i = 0; i < 4; i++) {
      const a = 1.5 + i * 2.9;
      ventana('fondo', a, a + 1.7, b + 1.0, b + 2.5, 7.71, {vidrio: MEDIO, marco: MARCO, nx: 2, saliente: 0.05});
    }
  }

  // ---------- line helper for logos and the graffiti ----------
  function seg(cara, p, a, y, b, yb, w, color) {
    const L = Math.sqrt((b - a) * (b - a) + (yb - y) * (yb - y));
    const da = -(yb - y) / L * w / 2, dy = (b - a) / L * w / 2;
    const q = (u, v) => cara === 'frente' ? [u, v, p] : [p, v, u];
    cuad(q(a + da, y + dy), q(b + da, yb + dy), q(b - da, yb - dy), q(a - da, y - dy), 'liso', color);
  }
  function trazo(cara, p, pts, w, color) {
    for (let i = 0; i < pts.length - 1; i++) seg(cara, p, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, color);
  }
  function logo(cara, p, c, y, s) {
    trazo(cara, p, [[c - 0.18 * s, y + 0.18 * s], [c - 0.34 * s, y], [c - 0.18 * s, y - 0.2 * s], [c + 0.18 * s, y - 0.2 * s],
      [c + 0.34 * s, y], [c + 0.18 * s, y + 0.18 * s], [c, y + 0.06 * s], [c - 0.18 * s, y + 0.18 * s]], 0.08 * s, BLANCO);
    pano(cara, c - 0.23 * s, c - 0.09 * s, y + 0.27 * s, y + 0.41 * s, p, 'liso', BLANCO);
    pano(cara, c + 0.09 * s, c + 0.23 * s, y + 0.27 * s, y + 0.41 * s, p, 'liso', BLANCO);
  }

  // ---------- ground floor, main street ----------
  logo('frente', 0.97, 1.2, 3.05, 0.8);
  aviso('frente', 0.58, 1.84, 2.56, 2.72, 0.97, 'FUNDACIÓN COSME Y DAMIÁN', {fondo: NEGRO, tinta: 0xf2f2ee});
  aviso('frente', 0.62, 1.8, 2.4, 2.54, 0.97, 'BANCO DE HUESOS Y TEJIDOS', {fondo: NEGRO, tinta: 0xf2f2ee});

  // glass block wall
  const gx0 = 1.95, gx1 = 7.65, gy0 = 0.35, gy1 = 3.9;
  pano('frente', gx0, gx1, gy0, gy1, 0.97, 'vidrio', 0x7f8f88);
  for (let i = 0; i <= 26; i++) {
    const x = gx0 + 0.015 + i * (gx1 - gx0 - 0.03) / 26;
    pano('frente', x - 0.015, x + 0.015, gy0, gy1, 0.95, 'liso', 0xb4bdb3);
  }
  for (let j = 0; j <= 16; j++) {
    const y = gy0 + 0.015 + j * (gy1 - gy0 - 0.03) / 16;
    pano('frente', gx0, gx1, y - 0.015, y + 0.015, 0.945, 'liso', 0xb4bdb3);
  }
  // polished dark panels under the projecting bay
  ventana('frente', 7.8, 9.35, 0.4, 3.8, 1.0, {vidrio: 0x23272a, marco: NEGRO, ny: 3});
  ventana('frente', 9.45, 12.3, 0.4, 3.18, 1.0, {vidrio: 0x23272a, marco: NEGRO, nx: 2, ny: 3});

  // service recess below the louvres
  pano('frente', 12.6, 13.7, 0.35, 2.85, 1.68, 'metal', 0x73756f);
  pano('frente', 13.85, 14.2, 2.75, 2.95, 1.68, 'liso', 0x4f9a68);
  caja(14.6, 15.55, 0.3, 0.75, 0.3, 1.6, 'metal', 0x4d5254);
  caja(14.55, 15.6, 0.75, 1.85, 0.2, 1.65, 'metal', 0x9aa1a3);
  caja(14.95, 15.65, 1.85, 3.3, 0.8, 1.7, 'metal', 0xaeb3b2);
  inclinado(14.95, 15.65, 1.85, 0.3, 2.6, 0.8, 'metal', 0xb8bcbb);

  // black service cabinet with its graffiti
  caja(12.5, 14.5, 0, 2.4, -1.0, 0.6, 'liso', 0x22262b);
  caja(12.46, 14.54, 2.4, 2.45, -1.04, 0.64, 'concreto', 0x716b61);
  const gp = -1.015;
  trazo('frente', gp, [[12.95, 1.35], [12.75, 1.65], [12.85, 1.95], [13.15, 2.15], [13.6, 2.12], [13.95, 2.22],
    [14.1, 2.1], [13.95, 1.95], [13.6, 1.93], [13.2, 1.9], [13.0, 1.7], [13.0, 1.1], [13.85, 1.05], [13.85, 1.9]], 0.04, BLANCO);
  trazo('frente', gp, [[13.15, 1.3], [13.15, 1.7], [13.28, 1.8], [13.4, 1.7], [13.4, 1.3], [13.28, 1.2], [13.15, 1.3]], 0.035, BLANCO);
  trazo('frente', gp, [[13.5, 1.3], [13.5, 1.7], [13.62, 1.8], [13.75, 1.7], [13.75, 1.3], [13.62, 1.2], [13.5, 1.3]], 0.035, BLANCO);
  trazo('frente', gp, [[12.95, 1.05], [13.95, 0.98], [13.75, 0.6], [13.05, 0.62], [12.95, 1.05], [13.4, 0.75], [13.95, 0.98]], 0.035, BLANCO);

  // ---------- ground floor, side street ----------
  logo('izq', 0.47, 2.1, 3.1, 1.0);
  aviso('izq', 1.15, 3.05, 2.55, 2.76, 0.47, 'FUNDACIÓN COSME Y DAMIÁN', {fondo: NEGRO, tinta: 0xf2f2ee});
  aviso('izq', 1.3, 2.9, 2.34, 2.52, 0.47, 'BANCO DE HUESOS Y TEJIDOS', {fondo: NEGRO, tinta: 0xf2f2ee});
  ventana('izq', 3.35, 5.75, 0.3, 3.0, 0.5, {vidrio: 0xa9b6b4, marco: MARCO, nx: 3});
  pano('izq', 5.95, 5.98, 0, 3.9, 0.485, 'liso', 0x34383b);
  aviso('izq', 6.2, 7.5, 1.35, 1.7, 0.47, 'BANCO DE TEJIDOS', {fondo: 0x8f9290, tinta: 0x202224});
  caja(0.1, 0.5, 0, 0.15, 3.3, 5.8, 'concreto', HORM);
  caja(0.28, 0.5, 0.15, 0.3, 3.3, 5.8, 'concreto', HORM);

  // ---------- raised gravel bed and its concrete walls ----------
  caja(0.2, 15.75, 0, 0.33, -1.15, 1.7, 'concreto', 0x54555a);
  caja(0.05, 10.6, 0, 0.9, -1.3, -1.12, 'concreto', HORM);
  caja(0.05, 0.23, 0, 0.9, -1.12, 1.0, 'concreto', HORM);
  caja(10.5, 15.75, 0, 0.75, -1.45, -1.12, 'concreto', 0xaaa290);
  caja(15.75, 16.28, 0, 0.9, -1.45, 0, 'liso', 0x26292c);

  // ---------- roof and parapets ----------
  const RY = YT + 0.01, PT = 28.95, GRAVA = 0x777672;
  techo(0.08, 9.4, 0.5, 3.8, RY, 'concreto', GRAVA);
  techo(0.45, 9.4, 3.8, 7.7, RY, 'concreto', GRAVA);
  techo(9.4, 12.4, 0, 7.7, RY, 'concreto', GRAVA);
  techo(12.4, 13.3, 2.0, 7.7, RY, 'concreto', GRAVA);
  caja(0.04, 9.4, YT, PT, 0.45, 0.65, 'metal', MARCO);
  caja(0.04, 0.24, YT, PT, 0.65, 3.8, 'metal', MARCO);
  caja(0.04, 0.6, YT, PT, 3.65, 3.8, 'metal', MARCO);
  caja(0.41, 0.6, YT, PT, 3.8, 7.7, 'metal', MARCO);
  caja(9.38, 12.4, YT, PT, -0.05, 0.15, 'metal', MARCO);
  caja(9.38, 9.55, YT, PT, 0.15, 0.65, 'metal', MARCO);
  caja(0.6, 13.3, YT, PT, 7.52, 7.7, 'concreto', PIEDRA);
  caja(13.12, 13.3, YT, PT, 2.0, 7.52, 'concreto', PIEDRA);
  caja(12.4, 15.77, 29.1, 29.2, -0.03, 2.0, 'metal', MARCO);
  // lift machine room, set back from the street
  caja(8.6, 12.2, YT, 30.2, 3.6, 6.9, 'concreto', 0x5a5f61);
  caja(8.5, 12.3, 30.2, 30.3, 3.5, 7.0, 'concreto', 0x4a4f51);
  pano('izq', 4.6, 5.5, YT, 30.05, 8.58, 'metal', 0x2c3033);
  caja(3.0, 4.6, YT, 29.4, 4.6, 5.9, 'metal', 0x8b9092);
}
