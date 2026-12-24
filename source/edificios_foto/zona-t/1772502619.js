export const medidas = { ancho: 10, fondo: 24.4, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8a5440, BRICK2 = 0x6e4335, WHITE = 0xd3d2cc, GREY = 0x8d8f8e;
  const DARK = 0x24282b, FRAME = 0x2b3134, GLASS = 0x3c484c, SKY = 0x8ba0a8;
  const TOLDO = 0xaaa39e, BEIGE = 0xb9ad98, LETRA = 0xe6e4dc, NEGRO = 0x17181b;
  const ZF = 3.0;      // brick facade plane, behind the terrace
  const YT = 3.55;     // terrace roof
  const YB = 7.1;      // top of the brick facade
  const YG = 9.55;     // top of the glass pavilion

  // ---------- MAIN VOLUMES ----------
  caja(0, 10, 0, YB, ZF + 0.35, 24.2, 'liso', WHITE);
  caja(0, 10, YB, 9.3, 7.5, 24.2, 'liso', WHITE);
  // parapets of the rear volume
  caja(0, 0.2, 9.3, 9.7, 7.5, 24.2, 'concreto', GREY);
  caja(9.8, 10, 9.3, 9.7, 7.5, 24.2, 'concreto', GREY);
  caja(0.2, 9.8, 9.3, 9.7, 24.0, 24.2, 'concreto', GREY);
  caja(0.2, 9.8, 9.3, 9.7, 7.5, 7.7, 'concreto', GREY);
  techo(0.2, 9.8, 7.7, 24.0, 9.32, 'concreto', 0x7b7c79);
  // side walls flanking the pavilion
  caja(0, 0.2, YB, 9.6, 4.1, 7.5, 'liso', WHITE);
  caja(9.8, 10, YB, 9.6, 4.1, 7.5, 'liso', WHITE);
  // roof equipment and skylights
  caja(1.5, 3.1, 9.3, 9.68, 11, 13, 'metal', 0x9a9fa1);
  caja(6.2, 8.2, 9.3, 9.6, 10.5, 13.5, 'metal', FRAME);
  techo(6.3, 8.1, 10.6, 13.4, 9.62, 'vidrio', SKY);
  caja(4.2, 5.2, 9.3, 9.7, 18, 19.2, 'metal', 0x8b9092);

  // ---------- SECOND FLOOR: BRICK FACADE ----------
  const piers = [[0, 0.65], [3.45, 4.15], [5.75, 6.45], [9.2, 10]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 6.0, ZF, ZF + 0.36, 'ladrillo', BRICK);
  }
  caja(0, 10, 6.0, YB, ZF, ZF + 0.36, 'ladrillo', BRICK2);
  const huecos = [[0.65, 3.45, 2], [4.15, 5.75, 1], [6.45, 9.2, 2]];
  for (const [a, b, n] of huecos) {
    caja(a, b, 3.3, 3.7, ZF + 0.1, ZF + 0.36, 'concreto', BEIGE);
    caja(a, b, 5.84, 6.0, ZF + 0.03, ZF + 0.36, 'concreto', BEIGE);
    ventana('frente', a, b, 3.7, 5.84, ZF + 0.35, { vidrio: 0x2c3639, marco: FRAME, grosor: 0.08, nx: n, ny: 1 });
  }
  caja(0, 10, YB - 0.06, YB + 0.08, ZF - 0.05, ZF + 0.4, 'metal', DARK);

  // ---------- SIGN: RAISED LETTERS ----------
  const L0 = 6.13, L1 = 6.94, H = L1 - L0, T = 0.17, zl = ZF - 0.13;
  const bl = (a, b, c, d) => caja(a, b, c, d, zl, ZF + 0.02, 'liso', LETRA);
  const dg = (xa, ya, xb, yb, w) => cuad([xa, ya, zl], [xa + w, ya, zl], [xb + w, yb, zl], [xb, yb, zl], 'liso', LETRA);
  const W = { E: 0.5, L: 0.46, M: 0.86, O: 0.6, N: 0.66, B: 0.6, A: 0.66, D: 0.6, I: 0.2, ' ': 0.24 };
  const texto = 'EL MONO BANDIDO';
  let total = -0.08;
  for (const c of texto) total += W[c] + 0.08;
  const k = 8.75 / total;
  let cx = 0.52;
  for (const c of texto) {
    const w = W[c] * k, a = cx, b = cx + w, m = (L0 + L1) / 2, h = 0.15;
    if (c === 'E') {
      bl(a, a + T, L0, L1);
      bl(a + T, b, L0, L0 + h); bl(a + T, b - 0.04, m - h / 2, m + h / 2); bl(a + T, b, L1 - h, L1);
    } else if (c === 'L') {
      bl(a, a + T, L0, L1); bl(a + T, b, L0, L0 + h);
    } else if (c === 'I') {
      bl(a, b, L0, L1);
    } else if (c === 'M') {
      bl(a, a + T, L0, L1); bl(b - T, b, L0, L1);
      const mid = (a + b) / 2 - T / 2;
      dg(a + 0.02, L1, mid, L0 + 0.12, T); dg(b - T - 0.02, L1, mid, L0 + 0.12, T);
    } else if (c === 'N') {
      bl(a, a + T, L0, L1); bl(b - T, b, L0, L1);
      dg(a, L1, b - T, L0, T);
    } else if (c === 'O') {
      bl(a, a + T, L0 + 0.06, L1 - 0.06); bl(b - T, b, L0 + 0.06, L1 - 0.06);
      bl(a + 0.06, b - 0.06, L0, L0 + h); bl(a + 0.06, b - 0.06, L1 - h, L1);
    } else if (c === 'D') {
      bl(a, a + T, L0, L1); bl(b - T, b, L0 + 0.09, L1 - 0.09);
      bl(a + T, b - 0.07, L0, L0 + h); bl(a + T, b - 0.07, L1 - h, L1);
    } else if (c === 'B') {
      bl(a, a + T, L0, L1);
      bl(a + T, b - 0.06, L0, L0 + h); bl(a + T, b - 0.08, m - h / 2, m + h / 2); bl(a + T, b - 0.06, L1 - h, L1);
      bl(b - T, b, L0 + 0.06, m - 0.03); bl(b - T, b - 0.02, m + 0.03, L1 - 0.06);
    } else if (c === 'A') {
      const mid = (a + b) / 2;
      dg(a, L0, mid - T / 2 - 0.03, L1, T + 0.02); dg(b - T - 0.02, L0, mid - T / 2 + 0.01, L1, T + 0.02);
      bl(a + 0.16, b - 0.16, L0 + 0.17, L0 + 0.3);
    }
    cx = b + 0.08 * k;
  }

  // ---------- THIRD FLOOR: GLASS PAVILION ----------
  const gx0 = 0.15, gx1 = 9.85, gz = ZF + 0.12;
  caja(gx0, gx1, YB, YG, gz, 7.5, 'vidrio', SKY);
  const paso = (gx1 - gx0) / 7;
  for (let i = 0; i <= 7; i++) {
    const x = Math.min(gx1 - 0.05, Math.max(gx0 + 0.05, gx0 + i * paso));
    caja(x - 0.05, x + 0.05, YB, YG, gz - 0.08, gz + 0.04, 'metal', FRAME);
    caja(x - 0.05, x + 0.05, YG - 0.04, YG + 0.1, gz - 0.08, 7.5, 'metal', FRAME);
  }
  caja(gx0, gx1, YB + 0.05, YB + 0.17, gz - 0.07, gz + 0.04, 'metal', FRAME);
  caja(gx0, gx1, YG - 0.08, YG + 0.04, gz - 0.09, gz + 0.04, 'metal', FRAME);
  caja(gx0, gx1, YG + 0.1, YG + 0.14, gz - 0.09, gz - 0.03, 'metal', FRAME);
  caja(gx0, gx1, YG - 0.02, YG + 0.07, 5.2, 5.3, 'metal', FRAME);
  caja(gx0, gx1, YG - 0.02, 9.75, 7.38, 7.52, 'metal', FRAME);
  for (const x of [gx0 - 0.04, gx1 - 0.04]) {
    caja(x, x + 0.08, YB, YG, 4.02, 4.12, 'metal', FRAME);
    caja(x, x + 0.08, YG - 0.08, YG + 0.04, gz, 4.1, 'metal', FRAME);
    caja(x, x + 0.08, YB + 0.05, YB + 0.17, gz, 4.1, 'metal', FRAME);
  }

  // ---------- GROUND FLOOR: FRONT TERRACE ----------
  const zt = 0.12, e0 = 5.05, e1 = 7.35;
  caja(0.1, e0, 0, 3.4, zt, ZF + 0.02, 'liso', 0x33383a);
  caja(e1, 9.9, 0, 3.4, zt, ZF + 0.02, 'liso', 0x33383a);
  caja(e0, e1, 0, 3.4, 1.5, ZF + 0.02, 'liso', 0x33383a);
  caja(0, 10, 3.38, YT, 0, ZF + 0.02, 'metal', DARK);
  techo(0.08, 9.92, 0.08, ZF - 0.02, YT + 0.01, 'concreto', 0x55585a);
  // plinth, opaque lower band and glazing
  const tramos = [[0.1, e0, 4], [e1, 9.9, 2]];
  for (const [a, b, n] of tramos) {
    caja(a, b, 0, 0.22, 0, zt + 0.02, 'concreto', 0x9a8d7b);
    caja(a, b, 0.22, 0.95, 0.05, zt + 0.02, 'metal', 0x41494d);
    ventana('frente', a, b, 0.95, 3.38, zt, { vidrio: GLASS, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: n, ny: 1 });
    const s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      for (const f of [0.12, 0.88]) {
        const x = a + s * (i + f);
        caja(x - 0.025, x + 0.025, 0.76, 0.81, 0.02, 0.06, 'metal', 0xb5babb);
      }
    }
  }
  // posts
  for (const x of [0.1, e0 - 0.1, e1, 9.8]) caja(x, x + 0.1, 0, 3.4, 0.01, 0.16, 'metal', DARK);
  // recessed entrance with tiled floor
  caja(e0, e1, 0, 0.05, 0.02, 1.5, 'concreto', 0xb5b2aa);
  const tw = (e1 - e0) / 8, td = 1.44 / 5;
  for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) {
    if ((i + j) % 2 === 0) techo(e0 + i * tw, e0 + (i + 1) * tw, 0.04 + j * td, 0.04 + (j + 1) * td, 0.06, 'liso', 0x4c4f50);
  }
  ventana('frente', e0 + 0.1, e1 - 0.1, 0.06, 2.45, 1.5, { vidrio: 0x2f3a3d, marco: FRAME, grosor: 0.08, nx: 2, ny: 1 });
  ventana('frente', e0 + 0.1, e1 - 0.1, 2.5, 3.32, 1.5, { vidrio: 0x2f3a3d, marco: FRAME, nx: 2, ny: 1 });
  ventana('der', 0.25, 1.42, 0.95, 3.3, e0, { vidrio: GLASS, marco: FRAME });
  ventana('izq', 0.25, 1.42, 0.95, 3.3, e1, { vidrio: GLASS, marco: FRAME });
  // terrace sides
  for (const c of ['izq', 'der']) {
    const p = c === 'izq' ? 0.1 : 9.9;
    ventana(c, 0.25, 2.9, 0.95, 2.4, p, { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 });
    pano(c, 0.15, 2.95, 2.4, 3.38, c === 'izq' ? 0.06 : 9.94, 'liso', TOLDO);
  }
  // three vinyl awnings hanging from the roof edge
  const toldos = [[0.2, 4.92], [5.05, 7.36], [7.5, 9.88]];
  for (const [a, b] of toldos) {
    cuad([a, 3.44, -0.01], [b, 3.44, -0.01], [b - 0.03, 2.38, -0.22], [a + 0.03, 2.38, -0.22], 'liso', TOLDO);
    caja(a + 0.03, b - 0.03, 2.35, 2.4, -0.25, -0.2, 'metal', 0x8b8784);
    caja(a, b, 3.4, 3.49, -0.07, 0.02, 'metal', DARK);
    const n = Math.round((b - a) / 1.2);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      cuad([x, 3.4, -0.024], [x + 0.025, 3.4, -0.024], [x + 0.025, 2.38, -0.226], [x, 2.38, -0.226], 'liso', 0x918b87);
    }
  }

  // climbing plants attached to the terrace glazing
  const verdes = [0x39512c, 0x4b6635, 0x2c4124, 0x5c7a3e];
  const matas = [[0.25, 1.9, 0.95, 2.6, 95], [3.75, 4.95, 0.9, 2.55, 60], [7.45, 8.35, 0.95, 2.5, 42], [8.9, 9.75, 1.0, 2.5, 36]];
  for (const [a, b, c, d, n] of matas) {
    for (let i = 0; i < n; i++) {
      const u = (i * 0.6180339) % 1, v = (i * 0.7548777 + 0.13) % 1;
      const s = 0.1 + 0.07 * ((i * 0.37) % 1);
      const x = a + s + (b - a - 2 * s) * u, y = c + s + (d - c - 2 * s) * v;
      const t = ((i * 0.43) % 1 - 0.5) * 0.14;
      cuad([x - s, y + t, 0.13], [x, y + s, 0.03], [x + s, y - t, -0.07], [x, y - s, 0.03], 'liso', verdes[i % 4]);
    }
  }

  // ---------- GORILLA SCULPTURE ON THE TERRACE ROOF ----------
  // ellipsoid stretched between points A and B with radius r
  const bola = (A, B, r, col) => {
    const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]];
    const len = Math.hypot(d[0], d[1], d[2]);
    const w = [d[0] / len, d[1] / len, d[2] / len];
    const ref = Math.abs(w[2]) < 0.8 ? [0, 0, 1] : [1, 0, 0];
    let u = [w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0]];
    const lu = Math.hypot(u[0], u[1], u[2]);
    u = [u[0] / lu, u[1] / lu, u[2] / lu];
    const v = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
    const N = 10, M = 6, lim = 1.36;
    const P = (i, j) => {
      const la = -lim + 2 * lim * j / M, an = 2 * Math.PI * (i % N) / N;
      const q = r * Math.cos(la), s = Math.sin(la) * len / 2;
      const cu = q * Math.cos(an), cv = q * Math.sin(an);
      return [0, 1, 2].map(n => (A[n] + B[n]) / 2 + w[n] * s + u[n] * cu + v[n] * cv);
    };
    for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
      cuad(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1), 'liso', col);
    }
  };
  const G2 = 0x202226;
  bola([6.45, 3.45, 1.75], [6.3, 5.75, 1.45], 0.68, NEGRO);   // torso
  bola([5.65, 5.2, 1.35], [7.2, 5.25, 1.35], 0.5, G2);        // shoulders
  bola([6.42, 5.3, 1.2], [6.5, 6.4, 1.15], 0.42, NEGRO);      // head
  bola([6.35, 5.75, 0.95], [7.05, 5.8, 0.85], 0.24, G2);      // muzzle
  bola([6.25, 6.08, 0.88], [6.92, 6.08, 0.84], 0.13, G2);     // brow
  bola([5.95, 5.5, 1.15], [5.6, 4.2, 0.95], 0.33, NEGRO);     // left arm
  bola([5.7, 4.6, 0.95], [5.6, 3.5, 0.8], 0.28, G2);
  bola([5.2, 3.68, 0.7], [5.95, 3.68, 0.75], 0.2, NEGRO);     // left hand
  bola([6.8, 5.5, 1.15], [7.4, 4.2, 0.9], 0.34, NEGRO);       // right arm
  bola([7.25, 4.6, 0.9], [7.4, 3.5, 0.75], 0.29, G2);
  bola([7.05, 3.7, 0.65], [7.8, 3.68, 0.65], 0.21, NEGRO);    // right hand
  bola([5.4, 3.85, 1.6], [6.6, 4.1, 1.7], 0.42, NEGRO);       // haunches
  bola([6.6, 4.1, 1.7], [7.9, 3.8, 1.5], 0.42, NEGRO);
  bola([7.5, 3.7, 1.35], [8.35, 3.75, 1.2], 0.23, G2);        // foot

  // ---------- BACK FACADE (inferred) ----------
  for (const y of [3.4, 6.95]) caja(0, 10, y, y + 0.14, 24.15, 24.28, 'concreto', GREY);
  rejilla(0.4, 9.6, 3.6, 9.2, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.2, { vidrio: 0x47565c, marco: FRAME, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0.6 });
  ventana('fondo', 0.8, 3.2, 1.0, 2.6, 24.2, { vidrio: 0x47565c, marco: FRAME, nx: 2 });
  ventana('fondo', 6.8, 9.2, 1.0, 2.6, 24.2, { vidrio: 0x47565c, marco: FRAME, nx: 2 });
  caja(4.4, 5.6, 0, 2.3, 24.15, 24.26, 'metal', 0x4a4f52);
}
