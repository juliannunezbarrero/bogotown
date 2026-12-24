export const medidas = { ancho: 7.0, fondo: 13.6, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7, K = 1.6 / 7, H = 8.55, ZB = 1.95;
  const NEGRO = 0x1b1a1b, PIEDRA = 0x968e88, LADR = 0xb0694b, GRIS = 0x8b8881;
  // oblique facade: x along the street, d = projection towards the street
  const Z = (x, d) => x * K - d;
  const P = (x, y, d) => [x, y, Z(x, d)];
  const R = z => 9.0 - 0.03 * z;
  const q = (x0, x1, y0, y1, d, m, c) => cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), m, c);
  const poli = (a, b, c, e, d, m, col) => cuad(P(a[0], a[1], d), P(b[0], b[1], d), P(c[0], c[1], d), P(e[0], e[1], d), m, col);
  const obox = (x0, x1, y0, y1, d0, d1, m, c) => {
    q(x0, x1, y0, y1, d1, m, c);
    cuad(P(x0, y1, d1), P(x1, y1, d1), P(x1, y1, d0), P(x0, y1, d0), m, c);
    cuad(P(x0, y0, d0), P(x1, y0, d0), P(x1, y0, d1), P(x0, y0, d1), m, c);
    cuad(P(x0, y0, d0), P(x0, y0, d1), P(x0, y1, d1), P(x0, y1, d0), m, c);
    cuad(P(x1, y0, d1), P(x1, y0, d0), P(x1, y1, d0), P(x1, y1, d1), m, c);
  };
  const seg = (x1, y1, x2, y2, w, d, m, c) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    poli([x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x2 - nx, y2 - ny], [x2 + nx, y2 + ny], d, m, c);
  };

  // ---------- main volumes ----------
  caja(0, 6.99, 0, H, ZB, 10.2, 'ladrillo', LADR);
  caja(0, 5.4, 0, H, 10.2, 13.2, 'ladrillo', LADR);
  caja(5.4, 6.9, 0, H, 12.4, 13.2, 'ladrillo', LADR);
  pano('der', ZB, 10.2, 0, H, 7.0, 'concreto', GRIS);

  // oblique rear wall
  const zb = x => 13.2 + 0.4 * x / 7;
  cuad([6.9, 0, zb(6.9)], [0, 0, 13.2], [0, H, 13.2], [6.9, H, zb(6.9)], 'ladrillo', LADR);
  cuad([6.9, 0, 13.2], [6.9, 0, zb(6.9)], [6.9, H, zb(6.9)], [6.9, H, 13.2], 'ladrillo', LADR);
  cuad([0, H, 13.2], [6.9, H, 13.2], [6.9, H, zb(6.9)], [0, H, 13.2 + 0.001], 'concreto', GRIS);

  // oblique front, each storey slightly further out than the one below
  const D1 = -0.3, D2 = -0.06, D3 = 0;
  const Y1 = 2.5, Y2 = 5.05;
  const muro = (y0, y1, d) => {
    q(0, W, y0, y1, d, 'concreto', PIEDRA);
    cuad([0, y0, ZB], [0, y0, -d], [0, y1, -d], [0, y1, ZB], 'ladrillo', LADR);
    cuad([7, y0, 1.6 - d], [7, y0, ZB], [7, y1, ZB], [7, y1, 1.6 - d], 'concreto', GRIS);
    cuad([0, y0, -d], [7, y0, 1.6 - d], [7, y0, ZB], [0, y0, ZB], 'concreto', 0x6d6863);
    cuad([0, y1, -d], [7, y1, 1.6 - d], [7, y1, ZB], [0, y1, ZB], 'concreto', 0x77716b);
  };
  muro(0, Y1, D1);
  muro(Y1, Y2, D2);
  muro(Y2, H, D3);

  // ---------- split-stone cladding ----------
  const azar = n => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };
  const tonos = [0x5c5759, 0xc0b3a3, 0x6b6667, 0xb3a89c, 0x4f4b4e, 0xcbbfae];
  let sem = 1;
  const enchape = (y0, y1, d, huecos) => {
    for (let y = y0 + 0.03; y + 0.055 < y1; y += 0.108) {
      let x = 0.02 + azar(sem++) * 0.2;
      while (x < W - 0.12) {
        const l = 0.2 + azar(sem++) * 0.24;
        const x1 = Math.min(x + l, W - 0.01);
        const dy = azar(sem++) * 0.035;
        let libre = true;
        for (const h of huecos) {
          if (x1 > h[0] - 0.02 && x < h[1] + 0.02 && y + 0.1 > h[2] && y < h[3]) libre = false;
        }
        const c = tonos[Math.floor(azar(sem++) * 6) % 6];
        if (libre) q(x, x1, y + dy, Math.min(y + dy + 0.052, y1), d + 0.006, 'liso', c);
        x = x1 + 0.05 + azar(sem++) * 0.14;
      }
    }
  };
  enchape(0, Y1 - 0.06, D1, [[0.45, 3.6, 0, 2.38], [3.9, 5.5, 0.7, 2.36], [5.5, 6.1, 1.7, 2.36], [5.25, 6.05, 0.1, 0.65], [6.1, 7, 0, 2.36]]);
  enchape(Y1 + 0.02, Y2 - 0.05, D2, [[0.8, 3.4, 3.65, 4.85], [4.05, 6.55, 3.65, 4.85]]);
  enchape(Y2 + 0.02, H, D3, [[0.77, 3.3, 5.92, 7.1], [3.93, 6.45, 5.92, 7.1]]);

  // shadow lines / drip edges between storeys and the cable run
  obox(0, W, Y1 - 0.05, Y1 + 0.01, D1, D2 + 0.02, 'concreto', 0x4c4540);
  obox(0, W, Y2 - 0.045, Y2 + 0.01, D2, D3 + 0.02, 'concreto', 0x5a4d44);
  obox(0, W, 5.43, 5.455, D3, D3 + 0.025, 'liso', 0x252324);

  // ---------- upper windows ----------
  const vent = (x0, x1, y0, y1, d, cortes, cols) => {
    const g = 0.055, s = d + 0.06;
    obox(x0, x1, y1 - g, y1, d, s, 'metal', NEGRO);
    obox(x0 - 0.03, x1 + 0.03, y0 - 0.03, y0 + g, d, s + 0.03, 'metal', NEGRO);
    obox(x0, x0 + g, y0, y1, d, s, 'metal', NEGRO);
    obox(x1 - g, x1, y0, y1, d, s, 'metal', NEGRO);
    const b = [x0, ...cortes, x1];
    for (let i = 0; i < b.length - 1; i++) {
      q(b[i], b[i + 1], y0, y1, d + 0.015, 'vidrio', cols[i]);
      if (i > 0) obox(b[i] - 0.025, b[i] + 0.025, y0, y1, d, s - 0.01, 'metal', NEGRO);
    }
  };
  const OSC = 0x34383e, CLA = 0x9aa1ab, AZ = 0x2c5285;
  // third storey
  vent(0.8, 3.25, 5.97, 7.05, D3, [1.19, 1.98, 2.81], [0x4a4e53, OSC, OSC, OSC]);
  vent(3.97, 6.4, 5.97, 7.05, D3, [4.36, 5.13, 5.96], [0x4a4e53, OSC, OSC, OSC]);
  // second storey
  vent(0.85, 3.35, 3.7, 4.79, D2, [1.22, 2.08, 2.95], [0x6a6f78, CLA, CLA, 0x4d6078]);
  vent(4.1, 6.5, 3.7, 4.79, D2, [4.46, 5.31, 6.12], [AZ, 0x9b9ea3, 0xa5a7aa, 0x5d6570]);

  // tied white curtains
  const T = 0xd9dadb, dc = D3 + 0.022;
  const cortina = (a0, a1, c, yt, yb) => {
    poli([a0, 6.99], [a1, 6.99], [c + 0.07, yt], [c - 0.07, yt], dc, 'liso', T);
    poli([c - 0.07, yt], [c + 0.07, yt], [c + 0.12, yb], [c - 0.12, yb], dc, 'liso', 0xc6c8ca);
  };
  cortina(1.24, 1.76, 1.5, 6.25, 6.04);
  cortina(2.33, 2.77, 2.63, 6.5, 6.34);
  q(4.69, 5.08, 6.5, 6.99, dc, 'liso', 0xd2cbbd);
  q(4.86, 5.06, 6.07, 6.48, dc, 'liso', 0xbdb4a6);
  // blue curtains on the second storey
  poli([3.04, 4.73], [3.28, 4.73], [3.28, 3.77], [3.13, 3.77], D2 + 0.022, 'liso', 0x2f5a93);
  poli([4.13, 4.76], [4.32, 4.76], [4.42, 4.2], [4.12, 3.85], D2 + 0.065, 'liso', 0x2a5fa8);
  // open side leaf and hanging cloth bag
  obox(0.74, 0.77, 3.74, 4.84, D2, D2 + 0.12, 'metal', NEGRO);
  obox(0.74, 0.88, 4.81, 4.84, D2, D2 + 0.12, 'metal', NEGRO);
  obox(0.74, 0.88, 3.74, 3.77, D2, D2 + 0.12, 'metal', NEGRO);
  poli([1.0, 3.98], [1.05, 3.98], [1.19, 3.48], [0.88, 3.43], D2 + 0.1, 'liso', 0xa58d74);

  // ---------- ground floor ----------
  // garage door
  const cafe = 0x2b2320;
  q(0.5, 3.55, 0.04, 2.31, D1 + 0.012, 'metal', cafe);
  for (let i = 1; i < 22; i++) {
    const x = 0.5 + i * 3.05 / 22;
    obox(x - 0.012, x + 0.012, 0.05, 2.28, D1, D1 + 0.03, 'metal', i % 2 ? 0x1c1614 : 0x3a302b);
  }
  obox(0.45, 0.52, 0, 2.36, D1, D1 + 0.06, 'metal', 0x201b19);
  obox(3.53, 3.6, 0, 2.36, D1, D1 + 0.06, 'metal', 0x201b19);
  obox(0.45, 3.6, 2.29, 2.36, D1, D1 + 0.06, 'metal', 0x201b19);
  obox(1.99, 2.03, 0.04, 2.3, D1, D1 + 0.04, 'metal', 0x171210);
  obox(0.45, 3.6, 0, 0.05, D1, D1 + 0.08, 'concreto', 0x77706a);

  // shuttered shop opening with graffiti
  q(3.95, 5.45, 0.75, 2.3, D1 + 0.012, 'metal', 0x232122);
  for (let i = 1; i < 14; i++) {
    const y = 0.75 + i * 1.55 / 14;
    q(3.97, 5.43, y - 0.01, y + 0.01, D1 + 0.018, 'metal', 0x3a3737);
  }
  obox(3.91, 3.96, 0.72, 2.34, D1, D1 + 0.04, 'metal', NEGRO);
  obox(5.44, 5.49, 0.72, 2.34, D1, D1 + 0.04, 'metal', NEGRO);
  obox(3.91, 5.49, 2.3, 2.34, D1, D1 + 0.04, 'metal', NEGRO);
  obox(3.91, 5.49, 0.71, 0.76, D1, D1 + 0.05, 'concreto', 0x8a827b);
  const gx = p => 3.95 + (p - 615) / 76, gy = p => 2.3 - (p - 688) / 75.5;
  const trazo = (pts, w) => {
    for (let i = 0; i < pts.length - 1; i++)
      seg(gx(pts[i][0]), gy(pts[i][1]), gx(pts[i + 1][0]), gy(pts[i + 1][1]), w, D1 + 0.026, 'liso', 0xdedede);
  };
  trazo([[655, 716], [640, 718], [628, 713], [629, 703], [640, 702], [655, 707], [670, 699], [685, 703], [697, 720], [702, 743], [696, 763], [683, 777], [664, 782], [646, 776], [635, 761], [634, 744], [643, 732], [659, 727], [674, 731], [683, 743], [679, 755], [666, 758], [652, 751], [643, 741]], 0.05);
  trazo([[640, 752], [652, 766], [670, 770], [688, 758]], 0.035);
  trazo([[662, 737], [670, 741], [669, 748], [661, 748], [662, 737]], 0.035);

  // small barred windows
  const reja = (x0, x1, y0, y1, n) => {
    q(x0, x1, y0, y1, D1 + 0.012, 'vidrio', 0x3a3d40);
    obox(x0 - 0.03, x1 + 0.03, y1 - 0.02, y1 + 0.02, D1, D1 + 0.06, 'metal', NEGRO);
    obox(x0 - 0.03, x1 + 0.03, y0 - 0.02, y0 + 0.02, D1, D1 + 0.06, 'metal', NEGRO);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      obox(x - 0.012, x + 0.012, y0, y1, D1, D1 + 0.055, 'metal', NEGRO);
    }
    const ym = (y0 + y1) / 2;
    q(x0, x1, ym - 0.012, ym + 0.012, D1 + 0.057, 'metal', NEGRO);
  };
  reja(5.58, 6.03, 1.76, 2.3, 5);
  reja(5.33, 5.98, 0.16, 0.58, 6);

  // entrance door
  const PU = 0x988d7c;
  q(6.17, 6.93, 0.05, 2.3, D1 + 0.012, 'metal', PU);
  obox(6.13, 6.19, 0, 2.34, D1, D1 + 0.05, 'metal', 0x80766a);
  obox(6.91, 6.97, 0, 2.34, D1, D1 + 0.05, 'metal', 0x80766a);
  obox(6.13, 6.97, 2.28, 2.34, D1, D1 + 0.05, 'metal', 0x80766a);
  obox(6.13, 6.97, 0, 0.06, D1, D1 + 0.1, 'concreto', 0x8a837b);
  q(6.27, 6.83, 1.85, 2.2, D1 + 0.02, 'vidrio', 0x4b5054);
  for (let i = 0; i < 5; i++) {
    const x = 6.27 + i * 0.14;
    obox(x - 0.01, x + 0.01, 1.83, 2.22, D1, D1 + 0.04, 'metal', 0x6f665b);
    q(x - 0.008, x + 0.008, 0.12, 1.76, D1 + 0.018, 'metal', 0x746b5f);
  }
  obox(6.24, 6.28, 1.0, 1.14, D1, D1 + 0.06, 'metal', 0x3a3633);

  // meter boxes, conduit and waste pipe beside the garage
  obox(0.06, 0.22, 2.12, 2.38, D1, D1 + 0.1, 'metal', 0x292728);
  obox(0.26, 0.42, 2.12, 2.38, D1, D1 + 0.1, 'metal', 0x333032);
  obox(0.2, 0.225, 0.4, 2.12, D1, D1 + 0.03, 'metal', 0x8d8983);
  obox(0.12, 0.28, 0.05, 0.5, D1, D1 + 0.07, 'metal', 0x2a2a2c);

  // ---------- top: dark open strip under a light sheet roof ----------
  q(0, W, H, 8.95 - 0.02, -0.6, 'liso', 0x2c2522);
  for (let i = 0; i <= 5; i++) {
    const x = 0.02 + i * 1.376;
    obox(x, x + 0.08, H, 8.93, -0.12, -0.04, 'metal', 0x39322e);
  }
  obox(1.1, 3.6, H, 8.72, -0.4, -0.3, 'ladrillo', 0x7c4b38);
  // side infill up to the sloping roof
  cuad([0, H, 0.12], [0, H, 13.2], [0, R(13.2), 13.2], [0, R(0.12), 0.12], 'ladrillo', LADR);
  cuad([7, H, 1.72], [7, H, 10.2], [7, R(10.2), 10.2], [7, R(1.72), 1.72], 'ladrillo', LADR);
  cuad([5.4, H, 10.2], [7, H, 10.2], [7, R(10.2), 10.2], [5.4, R(10.2), 10.2], 'ladrillo', LADR);
  cuad([5.4, H, 10.2], [5.4, H, 13.2], [5.4, R(13.2), 13.2], [5.4, R(10.2), 10.2], 'ladrillo', LADR);
  cuad([0, H, 13.2], [5.4, H, 13.2], [5.4, R(13.2), 13.2], [0, R(13.2), 13.2], 'ladrillo', LADR);
  // roof sheets
  const TEJA = 0x8f9190;
  cuad([0, R(-0.15), -0.15], [7, R(1.45), 1.45], [7, R(10.2), 10.2], [0, R(10.2), 10.2], 'metal', TEJA);
  inclinado(0, 5.4, R(10.2), 10.2, R(13.2), 13.2, 'metal', TEJA);
  for (let i = 1; i < 18; i++) {
    const x = i * 7 / 18, z0 = Z(x, 0.13), z1 = x < 5.35 ? 13.18 : 10.18;
    cuad([x - 0.03, R(z0) + 0.015, z0], [x + 0.03, R(z0) + 0.015, z0], [x + 0.03, R(z1) + 0.015, z1], [x - 0.03, R(z1) + 0.015, z1], 'metal', 0x747675);
  }
  // front gutter follows the roof edge
  cuad([0, 8.87, -0.17], [7, 8.82, 1.43], [7, R(1.43) + 0.02, 1.43], [0, R(-0.17) + 0.02, -0.17], 'metal', 0xa3a7a7);
  cuad([0, 8.87, -0.17], [7, 8.82, 1.43], [7, 8.82, 1.65], [0, 8.87, 0.05], 'metal', 0x5f5650);

  // ---------- satellite dish ----------
  const cx = 0.82, cy = 9.08, rd = 0.29, dd = 0.16;
  obox(cx - 0.02, cx + 0.02, 8.32, 9.08, 0.09, 0.13, 'metal', 0x55565a);
  obox(cx - 0.05, cx + 0.05, 8.3, 8.42, 0, 0.13, 'metal', 0x55565a);
  obox(cx - 0.06, cx + 0.06, cy - 0.06, cy + 0.06, 0.1, dd, 'metal', 0x3f4044);
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + 0.12 + i * (Math.PI - 0.24) / 6, b = -Math.PI / 2 + 0.12 + (i + 1) * (Math.PI - 0.24) / 6;
    const ya = cy + rd * Math.sin(a), yb = cy + rd * Math.sin(b), xa = rd * Math.cos(a), xb = rd * Math.cos(b);
    poli([cx - xa, ya], [cx + xa, ya], [cx + xb, yb], [cx - xb, yb], dd, 'metal', 0x4a4b50);
  }
  seg(cx, cy - 0.26, cx + 0.12, cy - 0.02, 0.025, dd + 0.02, 'metal', 0x2c2c2f);

  // ---------- rear and light-well windows (inferred) ----------
  const atras = (x0, x1, y0, y1) => {
    const f = (a, b, c, e, o, m, col) => cuad([b, c, zb(b) + o], [a, c, zb(a) + o], [a, e, zb(a) + o], [b, e, zb(b) + o], m, col);
    f(x0 - 0.06, x1 + 0.06, y0 - 0.06, y1 + 0.06, 0.012, 'metal', NEGRO);
    const m = (x0 + x1) / 2;
    f(x0, m - 0.025, y0, y1, 0.024, 'vidrio', 0x454b52);
    f(m + 0.025, x1, y0, y1, 0.024, 'vidrio', 0x454b52);
  };
  for (const y of [3.7, 6.1]) {
    atras(0.8, 2.4, y, y + 1.05);
    atras(3.6, 5.2, y, y + 1.05);
    ventana('der', 10.65, 11.85, y, y + 1.05, 5.4, { vidrio: 0x454b52, marco: NEGRO, nx: 2, ny: 1 });
    ventana('fondo', 5.75, 6.65, y, y + 1.05, 10.2, { vidrio: 0x454b52, marco: NEGRO, nx: 2, ny: 1 });
  }
  atras(3.6, 5.2, 1.1, 2.1);
}
