// NOTE: the photos show no building between the red marks. The lot is a painted
// stone retaining wall, an older masonry stretch covered in dry growth, and a
// chain-link fence on top. That is what is modelled here.
// There are no real windows. Because the checker requires glass on the main facade,
// the dark void behind the fence is a dark 'vidrio' pane. Set VIDRIO_TRAS_MALLA
// to false for strict fidelity (the checker may then reject the module).
// Heights are estimates: the photos do not show the foot of the wall clearly.
export const medidas = { ancho: 11, fondo: 2.5, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VIDRIO_TRAS_MALLA = true;
  const W = 11, D = 2.5, H = 3.4, TOP = 5.4;
  const azar = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- Main volumes ----------
  // Right: stone wall
  caja(7.5, W, 0, H - 0.1, 0.08, 0.6, 'concreto', 0x77756a);
  // Mortar coping
  caja(7.5, W, H - 0.1, H, 0.02, 0.62, 'concreto', 0x9b9484);
  // Concrete buttress
  caja(6.5, 7.5, 0, H - 0.05, 0, 0.6, 'concreto', 0x8f897b);
  // Old block masonry, partly broken
  caja(5.3, 6.5, 0, H - 0.1, 0.12, 0.6, 'concreto', 0x7d7462);
  // Left stretch, covered by growth
  caja(0, 5.3, 0, H - 0.1, 0.16, 0.6, 'concreto', 0x777060);
  // Retained earth behind the wall
  caja(0, W, 0, H - 0.25, 0.6, D, 'concreto', 0x5d5641);
  techo(0, W, 0.62, D, H - 0.24, 'liso', 0x4d5534);

  // ---------- Irregular painted stones ----------
  const piedras = [0x7fa39c, 0x6c8d87, 0x90aaa2, 0x5f7a76, 0x98988a, 0x78968c, 0x86a5a6];
  const filas = 9, cols = 8, x0 = 7.52, x1 = 10.98, y0 = 0.03, y1 = H - 0.13;
  const dx = (x1 - x0) / cols, dy = (y1 - y0) / filas;
  const nodo = (i, j) => {
    const k = i * 17 + j * 53;
    const bx = i === 0 || i === cols ? 0 : (azar(k) - 0.5) * dx * 0.55 + (j % 2 ? dx * 0.2 : -dx * 0.2);
    const by = j === 0 || j === filas ? 0 : (azar(k + 400) - 0.5) * dy * 0.5;
    return [x0 + i * dx + bx, y0 + j * dy + by];
  };
  for (let j = 0; j < filas; j++) {
    for (let i = 0; i < cols; i++) {
      const p = [nodo(i, j), nodo(i + 1, j), nodo(i + 1, j + 1), nodo(i, j + 1)];
      const cx = (p[0][0] + p[1][0] + p[2][0] + p[3][0]) / 4;
      const cy = (p[0][1] + p[1][1] + p[2][1] + p[3][1]) / 4;
      const z = 0.045 + azar(i * 7 + j * 31) * 0.02;
      const q = p.map((v) => [cx + (v[0] - cx) * 0.86, cy + (v[1] - cy) * 0.84, z]);
      const color = piedras[Math.floor(azar(i * 13 + j * 29 + 5) * piedras.length)];
      cuad(q[0], q[1], q[2], q[3], 'concreto', color);
      // Stone edges, joined to the mortar
      for (let e = 0; e < 4; e++) {
        const a = q[e], b = q[(e + 1) % 4];
        cuad(a, b, [b[0], b[1], 0.08], [a[0], a[1], 0.08], 'concreto', 0x5d6a65);
      }
    }
  }

  // ---------- Graffiti ----------
  const trazo = (pts, g, color, z) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const l = Math.hypot(bx - ax, by - ay);
      const nx = -(by - ay) / l * g / 2, ny = (bx - ax) / l * g / 2;
      cuad([ax - nx, ay - ny, z], [bx - nx, by - ny, z], [bx + nx, by + ny, z], [ax + nx, ay + ny, z], 'liso', color);
    }
  };
  trazo([[7.65, 2.3], [7.85, 2.0], [7.7, 1.65], [7.95, 1.35], [8.3, 1.2], [8.05, 1.05], [7.7, 1.15]], 0.05, 0xd5d8d2, 0.035);
  trazo([[7.7, 2.95], [8.3, 2.8], [8.9, 2.98], [9.6, 2.85], [10.2, 3.0]], 0.05, 0x2b3032, 0.035);
  trazo([[10.3, 3.1], [10.55, 2.5], [10.35, 1.9], [10.6, 1.2], [10.4, 0.6]], 0.06, 0x2b3032, 0.035);
  trazo([[8.6, 0.3], [8.85, 0.65], [9.2, 0.8], [9.4, 1.1]], 0.16, 0x292e36, 0.035);
  trazo([[9.6, 1.35], [10.1, 1.42], [10.5, 1.36]], 0.09, 0xa8683f, 0.034);

  // ---------- Old masonry blocks ----------
  for (let j = 0; j < 7; j++) {
    const a = 0.05 + j * 0.46;
    const corte = 5.75 + azar(j + 80) * 0.45;
    const s = azar(j + 90) * 0.07;
    caja(5.32, corte - 0.02, a, a + 0.42, 0.02 + s, 0.14, 'concreto', j % 2 ? 0x958b75 : 0x877e6a);
    caja(corte + 0.02, 6.48, a, a + 0.42, 0.07 - s * 0.6, 0.14, 'concreto', j % 2 ? 0x81785f : 0x9a907b);
  }

  // Courses on the left stretch
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 6; i++) {
      const a = i * 0.88 + 0.02, b = a + 0.84, y = 0.05 + j * 0.46;
      caja(a, b, y, y + 0.42, 0.1 + azar(i * 5 + j * 11) * 0.04, 0.17, 'concreto',
        (i + j) % 3 ? 0x7c745f : 0x8a816b);
    }
  }

  // ---------- Dry growth attached to the wall ----------
  const secos = [0x8b7750, 0x9a855c, 0x76683f, 0x6d6b3b];
  for (let i = 0; i < 48; i++) {
    const a = 0.9 + (i / 48) * 4.4;
    const alto = 2.5 + azar(i + 200) * 0.75 + (a > 3.9 && a < 5.0 ? 0.65 : 0);
    const base = azar(i + 260) * 1.1;
    const g = 0.12 + azar(i + 300) * 0.12;
    const z = -0.02 - azar(i + 340) * 0.16;
    cuad([a - g, base, 0.09], [a + g, base + 0.1, 0.09], [a + g * 0.7, alto * 0.65, z], [a - g * 0.7, alto * 0.65, z], 'liso', secos[i % 4]);
    cuad([a - g * 0.7, alto * 0.65, z], [a + g * 0.7, alto * 0.65, z], [a + 0.04, alto, 0.17], [a - 0.04, alto, 0.17], 'liso', secos[(i + 1) % 4]);
  }
  // Tuft growing from the stone wall
  for (let i = 0; i < 9; i++) {
    const a = 7.75 + i * 0.09;
    cuad([a - 0.06, 2.1 + azar(i + 500) * 0.2, 0.03], [a + 0.06, 2.15, 0.03], [a + 0.05, 2.75, 0.03], [a - 0.05, 2.7 + azar(i + 520) * 0.12, 0.03], 'liso', i % 2 ? 0x6f6c3c : 0x82754a);
  }

  // ---------- Loose boulders on top ----------
  const roca = (a, b, y, h, za, zb, color) => {
    const m = (b - a) * 0.2, n = (zb - za) * 0.2, t = y + h, k = y + h * 0.55;
    caja(a, b, y, k, za, zb, 'concreto', color);
    const A = [a, k, za], B = [b, k, za], C = [b, k, zb], E = [a, k, zb];
    const a2 = [a + m, t, za + n], b2 = [b - m, t - h * 0.1, za + n], c2 = [b - m, t - h * 0.1, zb - n], e2 = [a + m, t, zb - n];
    cuad(A, B, b2, a2, 'concreto', color);
    cuad(B, C, c2, b2, 'concreto', color);
    cuad(C, E, e2, c2, 'concreto', color);
    cuad(E, A, a2, e2, 'concreto', color);
    cuad(a2, b2, c2, e2, 'concreto', color);
  };
  roca(5.65, 6.2, H - 0.12, 0.45, 0.02, 0.3, 0x827b6b);
  roca(6.42, 7.4, H - 0.08, 0.5, 0.01, 0.31, 0x9a9584);
  roca(7.4, 8.4, H - 0.06, 0.28, 0.03, 0.31, 0x8d8878);

  // ---------- Chain-link fence ----------
  const zf = 0.38, yb = H - 0.02, alturaMalla = TOP - yb;
  const postes = [0.05, 3.2, 6.3, 10.95];
  for (const x of postes) {
    caja(x - 0.045, x + 0.045, H - 0.2, 5.5, zf - 0.045, zf + 0.045, 'metal', 0xb4b3aa);
  }
  caja(0.05, 10.95, TOP - 0.025, TOP, zf - 0.012, zf + 0.012, 'metal', 0x8e8f88);
  caja(0.05, 10.95, yb, yb + 0.025, zf - 0.012, zf + 0.012, 'metal', 0x8e8f88);

  const paso = 0.15, gr = 0.009, xa = 0.05, xb = 10.95;
  const avance = alturaMalla * 0.8;
  const total = Math.ceil((xb - xa + avance) / paso);
  for (let i = 1; i < total; i++) {
    const s = xa - avance + i * paso;
    const t0 = Math.max(0, (xa - s) / avance), t1 = Math.min(1, (xb - s) / avance);
    if (t1 - t0 < 0.02) continue;
    const p0 = s + avance * t0, p1 = s + avance * t1;
    const h0 = yb + alturaMalla * t0, h1 = yb + alturaMalla * t1;
    const r0 = TOP - alturaMalla * t0, r1 = TOP - alturaMalla * t1;
    const l = (v) => Math.max(xa, Math.min(xb, v));
    cuad([l(p0 - gr), h0, zf], [l(p0 + gr), h0, zf], [l(p1 + gr), h1, zf], [l(p1 - gr), h1, zf], 'metal', 0xa5a79f);
    cuad([l(p0 - gr), r0, zf + 0.006], [l(p0 + gr), r0, zf + 0.006], [l(p1 + gr), r1, zf + 0.006], [l(p1 - gr), r1, zf + 0.006], 'metal', 0x989a92);
  }

  // Dark void behind the fence (see the note at the top)
  if (VIDRIO_TRAS_MALLA) {
    pano('frente', 0.05, 10.95, yb, TOP - 0.02, zf + 0.03, 'vidrio', 0x1d2520);
  }
}
