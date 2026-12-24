export const medidas = { ancho: 6.3, fondo: 16.0, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.3, D = 16;
  const roofY = z => 4.9 - 0.05 * (z + 0.7);
  const OSC = 0x2b2928, VIGA = 0xa39f95, VIGA2 = 0x55504a;

  // ---------- interior floor and enclosed rear part of the shed ----------
  caja(0.05, 6.25, 0, 0.04, 0.05, 3.3, 'concreto', 0x6b6660);
  caja(0.08, 6.22, 0, 4.0, 3.2, 15.92, 'metal', 0x3a3735);
  // dark glazed strip in the shadow under the roof
  rejilla(0.2, 6.1, 3.0, 3.92, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: 0x2a3230, marco: 0x3d3833, grosor: 0.06, nx: 3, ny: 1});
  }, {margenX: 0.05, margenY: 0.02});

  // ---------- corrugated front fence ----------
  // tops: function of t (0..1) giving the height
  function lamina(x0, x1, top, z, cols, paso) {
    const n = Math.max(2, Math.round((x1 - x0) / paso)) * 2;
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      const za = i % 2 ? z - 0.04 : z, zb = i % 2 ? z : z - 0.04;
      const ha = top(i / n), hb = top((i + 1) / n);
      cuad([a, 0, za], [b, 0, zb], [b, hb, zb], [a, ha, za], 'metal', cols[i % cols.length]);
    }
  }
  const BLANCO = [0xc6cacb, 0xb6bbbd], GRIS = [0x8f9695, 0x7f8685];
  const OXIDO = [0x6a4034, 0x5a352b], RAYA = [0xb0aa9c, 0x8a6a56, 0x74503f, 0xa39c8e];
  lamina(0, 1.5, t => 3.0 + 0.05 * Math.sin(t * 3.1) - (t > 0.93 ? 0.06 : 0), 0, BLANCO, 0.12);
  lamina(1.45, 2.85, t => t < 0.6 ? 2.95 - 0.05 * t : 2.92 - (t - 0.6) * 2.1, 0.02, GRIS, 0.12);
  lamina(2.8, 3.2, t => 2.95 - 0.12 * Math.abs(t - 0.4), 0.03, [0x9da2a1, 0x747a79], 0.13);
  lamina(3.15, 4.75, t => 2.93 + 0.04 * Math.sin(t * 9) - (t < 0.06 || t > 0.94 ? 0.1 : 0), 0, OXIDO, 0.11);
  lamina(4.7, 6.3, t => 2.97 - 0.06 * t + 0.02 * Math.sin(t * 14), 0.01, RAYA, 0.11);
  // horizontal timber rails and stakes behind the sheets
  caja(0.05, 6.25, 0.6, 0.7, 0.03, 0.1, 'liso', 0x5b4636);
  caja(0.05, 6.25, 2.0, 2.1, 0.03, 0.1, 'liso', 0x5b4636);
  for (const x of [0.75, 1.42, 2.0, 2.75, 3.2, 4.68, 5.5]) caja(x, x + 0.07, 0, x < 2.5 ? 3.04 : 2.85, 0.05, 0.12, 'liso', 0x6e4b38);
  // rusted top of grey sheet, white scraps on striped sheet, hinges, torn seam
  pano('frente', 1.5, 2.1, 2.8, 2.89, -0.024, 'metal', 0x7d6252);
  pano('frente', 4.76, 5.3, 2.62, 2.93, -0.034, 'metal', 0xb9bcb8);
  pano('frente', 5.88, 6.28, 2.5, 2.88, -0.034, 'metal', 0xb0b4b1);
  caja(1.32, 1.52, 1.93, 1.98, -0.06, 0.03, 'metal', 0x37322e);
  caja(4.62, 4.78, 1.4, 1.45, -0.06, 0.03, 'metal', 0x37322e);
  cuad([2.72, 1.55, -0.03], [2.86, 1.5, -0.03], [2.84, 2.35, -0.03], [2.76, 2.2, -0.03], 'liso', 0x1f1d1b);
  cuad([2.8, 0, -0.03], [2.85, 0, -0.03], [2.84, 1.5, -0.03], [2.81, 1.5, -0.03], 'liso', 0x2c2a28);

  // ---------- graffiti ----------
  function trazo(pts, g, z, col) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const L = Math.hypot(bx - ax, by - ay) || 1;
      const nx = -(by - ay) / L * g / 2, ny = (bx - ax) / L * g / 2;
      cuad([ax - nx, ay - ny, z], [bx - nx, by - ny, z], [bx + nx, by + ny, z], [ax + nx, ay + ny, z], 'liso', col);
    }
  }
  function aro(cx, cy, rx, ry, g, z, col) {
    const p = [];
    for (let i = 0; i <= 12; i++) p.push([cx + rx * Math.cos(i * Math.PI / 6), cy + ry * Math.sin(i * Math.PI / 6)]);
    trazo(p, g, z, col);
  }
  const MOR = 0x40337f, NEG = 0x2b2c2e, BLA = 0xc9b9a0, AZU = 0x41608f;
  // purple bubble letters
  aro(0.25, 1.28, 0.2, 0.09, 0.045, -0.045, MOR);
  trazo([[0.08, 0.3], [0.08, 1.05], [0.35, 1.08], [0.38, 0.3], [0.08, 0.3]], 0.05, -0.045, MOR);
  trazo([[0.45, 0.3], [0.5, 1.0], [0.7, 1.12], [0.95, 1.0], [1.0, 0.3], [0.82, 0.28], [0.75, 0.75], [0.65, 0.3], [0.45, 0.3]], 0.05, -0.045, MOR);
  trazo([[1.1, 0.2], [1.1, 1.05], [1.5, 1.12], [1.75, 0.95], [1.7, 0.7], [1.85, 0.5], [1.8, 0.22], [1.5, 0.12], [1.1, 0.2]], 0.05, -0.045, MOR);
  aro(1.4, 0.83, 0.11, 0.12, 0.04, -0.045, MOR);
  aro(1.45, 0.42, 0.13, 0.12, 0.04, -0.045, MOR);
  // black tag
  for (let k = 0; k < 5; k++) {
    const y = 0.22 + k * 0.2;
    trazo([[2.02, y], [2.65, y + 0.1], [2.1, y + 0.13], [2.68, y - 0.02]], 0.05, -0.035, NEG);
  }
  trazo([[2.2, 1.3], [2.5, 1.5], [2.32, 1.3], [2.62, 1.36]], 0.05, -0.035, NEG);
  // pale tag on the rusted sheet
  trazo([[3.75, 0.75], [3.55, 0.85], [3.72, 1.0], [3.58, 1.12]], 0.04, -0.045, BLA);
  trazo([[3.75, 1.05], [3.72, 1.35], [3.95, 1.12], [3.92, 1.42]], 0.04, -0.045, BLA);
  trazo([[3.98, 1.3], [4.0, 1.65], [4.18, 1.6], [4.02, 1.47]], 0.04, -0.045, BLA);
  trazo([[4.08, 1.7], [4.18, 1.92], [4.28, 1.72]], 0.04, -0.045, BLA);
  aro(4.15, 0.62, 0.32, 0.32, 0.04, -0.045, BLA);
  trazo([[3.95, 0.45], [4.3, 0.8]], 0.035, -0.045, BLA);
  // blue tag on the striped sheet
  trazo([[5.05, 0.65], [5.3, 1.1], [5.32, 0.5]], 0.055, -0.035, AZU);
  aro(5.62, 1.12, 0.17, 0.22, 0.055, -0.035, AZU);
  trazo([[5.48, 1.05], [5.42, 0.6]], 0.055, -0.035, AZU);

  // ---------- corrugated side walls ----------
  const TONOS = [0x8b908f, 0x7a5a4b, 0x9ea3a2, 0x6f7473, 0x80685a, 0x959a98];
  for (const lado of [0, 1]) {
    const xo = lado ? W : 0, xi = lado ? W - 0.05 : 0.05;
    const n = 128;
    for (let i = 0; i < n; i++) {
      const a = D * i / n, b = D * (i + 1) / n;
      const h = Math.floor(i / 8);
      const c = TONOS[(h * 5 + lado * 2 + (h % 3)) % 6];
      const alta = a >= 3.2 - 0.01;
      const ta = alta ? roofY(a) : 2.9 + 0.06 * (h % 2);
      const tb = alta ? roofY(b) : ta;
      const pa = i % 2 ? xo : xi, pb = i % 2 ? xi : xo;
      cuad([pa, 0, a], [pb, 0, b], [pb, tb, b], [pa, ta, a], 'metal', c);
    }
    const x0 = lado ? 6.17 : 0.05;
    caja(x0, x0 + 0.08, 1.9, 2.0, 0.05, 3.2, 'liso', 0x5b4636);
    caja(x0, x0 + 0.08, 0.6, 0.7, 0.05, 3.2, 'liso', 0x5b4636);
    caja(x0, x0 + 0.08, 0, roofY(1.6), 1.55, 1.63, 'metal', 0x45403c);
  }

  // ---------- corrugated back wall ----------
  for (let i = 0; i < 60; i++) {
    const a = W * i / 60, b = W * (i + 1) / 60;
    const za = i % 2 ? D : D - 0.06, zb = i % 2 ? D - 0.06 : D;
    cuad([a, 0, za], [b, 0, zb], [b, roofY(D), zb], [a, roofY(D), za], 'metal', TONOS[Math.floor(i / 10)]);
  }

  // ---------- posts, pipe and beams ----------
  caja(6.08, 6.2, 0, roofY(0.1), 0.06, 0.18, 'metal', 0x4b4744);
  caja(0.05, 0.17, 0, roofY(0.1), 0.06, 0.18, 'metal', 0x4b4744);
  caja(0, W, roofY(0.1) - 0.32, roofY(0.1) - 0.23, 0.07, 0.16, 'metal', 0x77777a);
  const vigas = [[-0.35, VIGA], [0.75, VIGA2], [1.6, VIGA], [2.4, VIGA2], [3.0, VIGA]];
  for (const [z, c] of vigas) {
    const y = roofY(z);
    // the front beam is pale up to the right post, then darker
    if (z < 0) {
      caja(0, 5.7, y - 0.24, y - 0.01, z, z + 0.12, 'concreto', c);
      caja(5.7, W, y - 0.22, y - 0.01, z, z + 0.12, 'metal', 0x5e5752);
    } else caja(0.02, W - 0.02, y - 0.2, y - 0.01, z, z + 0.1, 'concreto', c);
  }
  // rafters at both ends tying the overhang to the posts
  for (const x of [0.06, 6.1]) {
    for (const dx of [0, 0.08]) {
      cuad([x + dx, roofY(-0.6) - 0.14, -0.6], [x + dx, roofY(3.2) - 0.14, 3.2], [x + dx, roofY(3.2), 3.2], [x + dx, roofY(-0.6), -0.6], 'metal', 0x4a4541);
    }
  }
  // diagonal braces
  cuad([6.1, 3.95, 0.12], [6.1, 4.03, 0.12], [5.1, roofY(0.1) - 0.23, 0.12], [5.02, roofY(0.1) - 0.3, 0.12], 'metal', 0x57524e);
  cuad([6.14, 3.9, 0.08], [6.14, 4.0, 0.08], [6.14, roofY(-0.3) - 0.1, -0.3], [6.14, roofY(-0.3) - 0.2, -0.3], 'metal', 0x57524e);
  // small round dish on the right post
  caja(6.04, 6.1, 4.07, 4.13, -0.06, 0.12, 'metal', 0x6a6a6a);
  for (let i = 0; i < 6; i++) {
    const p = k => [6.07 + 0.2 * Math.cos(k * Math.PI / 6), 4.1 + 0.2 * Math.sin(k * Math.PI / 6), -0.06];
    cuad([6.07, 4.1, -0.05], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'metal', 0x9a9a98);
  }
  // hanging cable
  caja(2.95, 2.965, 2.9, roofY(0.1) - 0.23, 0.1, 0.115, 'liso', 0x8a8780);

  // ---------- corrugated roof: wavy front edge, slight fall to the back ----------
  const m = 84, tramos = [-0.7, 2.6, 6.0, 9.4, 12.8, D];
  const TC = [0x55514e, 0x625a54, 0x6c625a, 0x5b5754, 0x67574d];
  for (let i = 0; i < m; i++) {
    const a = W * i / m, b = W * (i + 1) / m;
    const ya = i % 2 ? 0.03 : -0.02, yb = i % 2 ? -0.02 : 0.03;
    for (let s = 0; s < 5; s++) {
      const z0 = tramos[s], z1 = tramos[s + 1];
      const c = TC[(s * 2 + Math.floor(i / 12)) % 5];
      cuad([a, roofY(z0) + ya, z0], [b, roofY(z0) + yb, z0], [b, roofY(z1) + yb, z1], [a, roofY(z1) + ya, z1], 'metal', c);
    }
  }
}
