export const medidas = { ancho: 18.4, fondo: 34.8, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const P = 0.4, G = 0.95, R = 1.3, XL = 0.4, XR = 18.36;
  const TEAL = 0x2a93ab, TEALD = 0x17788f, LUZ = 0x63b9c9, ORO = 0xd9b04c, ROSA = 0xb8437c, AMAR = 0xe2b45a;
  const NEGRO = 0x17181a, OSC = 0x2b2c30, GRIS = 0x3a3c40, BLANCO = 0xe9e9e6, MURO = 0x8d8c88;
  const VID = 0x2c3a40, VID2 = 0x52646c;
  const Y1 = 2.85, YC = 8.47, YT = 9.0;

  // ---------- drawing helpers on frontal planes ----------
  const tri = (a, b, c, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z],
    [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, z], [c[0], c[1], z], 'liso', col);
  const poli = (pts, z, col) => { for (let i = 1; i < pts.length - 1; i++) tri(pts[0], pts[i], pts[i + 1], z, col); };
  const linea = (a, b, w, z, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z], [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', col);
  };
  const disco = (c, r, z, col) => {
    const pts = [];
    for (let i = 0; i < 10; i++) pts.push([c[0] + r * Math.cos(i * Math.PI / 5), c[1] + r * Math.sin(i * Math.PI / 5)]);
    poli(pts, z, col);
  };
  // photo 1 pixels -> facade metres
  const q = (px, py) => {
    const L = 140 - (py - 440) * 0.09, D = 985 + (py - 440) * 0.28;
    return [0.4 + (px - L) / ((D - L) / 18), 2.85 + (667 - py) * 0.02169];
  };

  // ---------- ground floor volumes ----------
  caja(XL, 1.0, 0, Y1, G, 10.45, 'concreto', 0x85898a);
  caja(1.0, 3.4, 0, Y1, 7.5, 10.45, 'liso', 0x26282b);
  caja(3.4, XR, 0, Y1, G, 10.45, 'liso', OSC);
  caja(3.8, XR, 0, YT, 10.45, 15.35, 'concreto', MURO);
  // garage passage
  techo(1.0, 3.4, G, 7.5, 0.02, 'concreto', 0x6d6c69);
  pano('der', G, 7.5, 0.02, Y1, 1.01, 'liso', 0x24262a);
  pano('izq', G, 7.5, 0.02, Y1, 3.39, 'liso', 0x2f8f8d);
  pano('izq', G, 7.5, 1.55, 1.65, 3.38, 'liso', 0xc98a45);
  pano('frente', 1.3, 3.1, 0.02, 2.4, 7.49, 'metal', 0x3b3f43);
  caja(1.0, 1.08, 0.02, 2.75, G, 3.2, 'metal', 0x1b1c1f);

  // ---------- upper volumes ----------
  caja(XL, 7.45, Y1, YT, P, 10.45, 'liso', TEAL);
  caja(7.45, 13.3, Y1, YT, R, 10.45, 'liso', ROSA);
  caja(13.3, XR, Y1, YT, P, 10.45, 'liso', TEAL);
  // soffits
  cuad([XL, Y1 - 0.005, P], [XR, Y1 - 0.005, P], [XR, Y1 - 0.005, G], [XL, Y1 - 0.005, G], 'liso', 0x33363a);
  cuad([1.0, Y1 - 0.01, G], [3.4, Y1 - 0.01, G], [3.4, Y1 - 0.01, 7.5], [1.0, Y1 - 0.01, 7.5], 'liso', 0x3a3d40);
  // recess: slabs, lintel soffit and coloured returns
  caja(7.45, 13.3, Y1, 3.05, P, R, 'liso', 0x3a3c40);
  caja(7.45, 13.3, 5.62, 5.85, P, R, 'liso', 0x3a3c40);
  cuad([7.45, 5.61, P], [13.3, 5.61, P], [13.3, 5.61, R], [7.45, 5.61, R], 'liso', 0x35373b);
  caja(7.45, 13.3, YC, YT, P, R, 'liso', TEALD);
  cuad([7.45, YC - 0.005, P], [13.3, YC - 0.005, P], [13.3, YC - 0.005, R], [7.45, YC - 0.005, R], 'liso', ROSA);
  pano('izq', P, R, 5.85, YC, 13.29, 'liso', ROSA);
  pano('der', P, R, 3.05, 5.61, 7.46, 'liso', ROSA);
  pano('frente', 7.45, 9.0, 6.4, YC, R - 0.012, 'liso', TEAL);
  tri([9.0, 7.6], [9.0, 6.4], [8.62, 6.4], R - 0.022, ORO);

  // ---------- cornice (three steps) ----------
  const pasos = [[8.47, 8.8, 0.32], [8.8, 9.1, 0.2], [9.1, 9.4, 0.08]];
  const bordeI = y => 9.2 + (y - YC) * 1.75, bordeD = y => 16.7 + (y - YC) * 1.45;
  pasos.forEach((s, i) => {
    const y0 = s[0], y1 = s[1], z = s[2];
    caja(XL, XR, y0, y1, z, P + 0.25, 'liso', i === 1 ? TEAL : TEALD);
    cuad([XL, y0 - 0.002, z], [XR, y0 - 0.002, z], [XR, y0 - 0.002, P], [XL, y0 - 0.002, P], 'liso', 0x105a6c);
    cuad([bordeI(y0), y0, z - 0.012], [bordeD(y0), y0, z - 0.012], [bordeD(y1), y1, z - 0.012], [bordeI(y1), y1, z - 0.012], 'liso', ROSA);
    linea([bordeI(y0), y0], [bordeI(y1), y1], 0.07, z - 0.02, BLANCO);
    linea([bordeD(y0), y0], [bordeD(y1), y1], 0.07, z - 0.02, BLANCO);
    // yellow fretwork
    for (let k = 0; k < 9; k++) {
      const a = 9.95 + k * 0.82 + i * 0.27;
      if (a < bordeI(y1) + 0.05 || a + 0.66 > bordeD(y0) - 0.05) continue;
      const alto = (k + i) % 2 === 0;
      const yb = alto ? y1 - 0.11 : y0 + 0.04;
      pano('frente', a, a + 0.66, yb, yb + 0.07, z - 0.025, 'liso', AMAR);
      pano('frente', a, a + 0.08, y0, y1, z - 0.025, 'liso', AMAR);
      pano('frente', a + 0.3, a + 0.66, y0 + 0.13, y0 + 0.2, z - 0.025, 'liso', AMAR);
    }
  });
  // roof and side / rear parapets
  techo(XL, XR, P, 10.45, YT + 0.01, 'concreto', 0x77787a);
  techo(3.8, XR, 10.45, 15.35, YT + 0.01, 'concreto', 0x77787a);
  caja(XL, XL + 0.18, YT, 9.4, P + 0.25, 10.45, 'liso', TEALD);
  caja(XR - 0.18, XR, YT, 9.4, P + 0.25, 15.35, 'liso', TEALD);
  caja(XL, 3.98, YT, 9.4, 10.27, 10.45, 'concreto', MURO);
  caja(3.8, 3.98, YT, 9.4, 10.45, 15.35, 'concreto', MURO);
  caja(3.8, XR, YT, 9.4, 15.17, 15.35, 'concreto', MURO);
  baranda('frente', XL + 0.1, XR - 0.1, 9.4, 0.5, {alto: 0.35, color: 0x202225, cada: 0.3});

  // ---------- facade windows ----------
  const vanos = [
    [1.3, 3.4, 7.42, 8.3, 3], [3.75, 5.85, 6.95, 8.38, 3],
    [1.1, 3.4, 3.44, 5.82, 2], [3.7, 5.95, 4.09, 5.82, 2],
    [14.88, 17.45, 7.05, 8.4, 3], [15.1, 17.85, 4.1, 5.95, 3]
  ];
  vanos.forEach((v, i) => ventana('frente', v[0], v[1], v[2], v[3], P,
    {vidrio: i === 4 ? VID2 : VID, marco: NEGRO, nx: v[4], ny: 1, grosor: 0.08, saliente: 0.07}));
  ventana('frente', 7.5, 8.62, 6.4, 8.3, R, {vidrio: VID2, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 9.05, 9.8, 6.4, 8.35, R, {vidrio: VID2, marco: NEGRO, nx: 1, ny: 1});
  ventana('frente', 9.8, 12.1, 6.4, 8.35, R, {vidrio: VID2, marco: NEGRO, nx: 1, ny: 1});
  ventana('frente', 12.1, 13.05, 6.4, 8.35, R, {vidrio: VID2, marco: NEGRO, nx: 1, ny: 1});
  ventana('frente', 7.6, 8.9, 3.6, 5.6, R, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 9.25, 13.15, 3.6, 5.6, R, {vidrio: VID, marco: NEGRO, nx: 5, ny: 1});
  pano('frente', 8.98, 9.08, 4.0, 5.5, R - 0.015, 'liso', AMAR);

  // ---------- tile mural ----------
  const libre = (x, y, x0, x1) => {
    if (x < x0 + 0.02 || x > x1 - 0.02 || y < Y1 + 0.02 || y > YC - 0.02) return false;
    for (const v of vanos) if (x > v[0] - 0.03 && x < v[1] + 0.03 && y > v[2] - 0.03 && y < v[3] + 0.03) return false;
    return true;
  };
  const enRosaI = (x, y) => y - Y1 < (x - 5.5) * 1.36;
  const enRosaD = (x, y) => x < 14.85 && x > 13.3 && y - 5.2 > (x - 13.3) * 0.9;
  const mosaico = (x0, x1, nx, enRosa) => {
    const d = (x1 - x0) / nx, ny = 8, e = (YC - Y1) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const cx = x0 + d * (i + 0.5), cy = Y1 + e * (j + 0.5);
      if (enRosa(cx, cy)) continue;
      const oro = (i + 2 * j) % 4 === 0, col = oro ? ORO : LUZ, r = 0.3;
      for (let k = 0; k < 8; k++) {
        const t = k * Math.PI / 4, u = t + Math.PI / 4;
        const a = [cx + r * Math.cos(t), cy + r * Math.sin(t)], b = [cx + r * Math.cos(u), cy + r * Math.sin(u)];
        if (libre(a[0], a[1], x0, x1) && libre(b[0], b[1], x0, x1)) linea(a, b, oro ? 0.06 : 0.04, P - 0.012, col);
      }
      for (let k = 0; k < 4; k++) {
        const t = k * Math.PI / 2 + (oro ? 0 : Math.PI / 4), c = Math.cos(t), s = Math.sin(t);
        const f = [cx + 0.25 * c, cy + 0.25 * s];
        if (libre(f[0], f[1], x0, x1) && libre(cx, cy, x0, x1))
          cuad([cx, cy, P - 0.012], [cx + 0.14 * c - 0.06 * s, cy + 0.14 * s + 0.06 * c, P - 0.012],
            [f[0], f[1], P - 0.012], [cx + 0.14 * c + 0.06 * s, cy + 0.14 * s - 0.06 * c, P - 0.012], 'liso', col);
      }
    }
  };
  mosaico(XL, 7.45, 10, enRosaI);
  mosaico(13.3, XR, 7, enRosaD);

  // pink torn areas with yellow maze
  tri([5.5, Y1], [7.45, Y1], [7.45, 5.5], P - 0.022, ROSA);
  linea([5.5, Y1], [6.4, 3.95], 0.12, P - 0.034, BLANCO);
  linea([6.4, 3.95], [6.85, 4.75], 0.09, P - 0.034, BLANCO);
  linea([6.85, 4.75], [7.42, 5.46], 0.12, P - 0.034, BLANCO);
  poli([[13.3, YC], [13.3, 5.2], [14.2, 6.0], [15.1, 6.7], [14.85, 7.0], [14.85, YC]], P - 0.022, ROSA);
  linea([13.33, 5.2], [14.2, 6.0], 0.11, P - 0.034, BLANCO);
  linea([14.2, 6.0], [15.08, 6.7], 0.11, P - 0.034, BLANCO);
  const laberinto = (x0, y0, nx, ny, c, dentro) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let k = 0; k < 3; k++) {
      const x = x0 + i * c, y = y0 + j * c, o = 0.03 + k * c / 3, w = 0.09;
      const b = (i + j) % 2 === 0 ? [x, x + c - 0.05, y + o, y + o + w] : [x + o, x + o + w, y, y + c - 0.05];
      if (dentro(b[0], b[3]) && dentro(b[1], b[3]) && dentro(b[0], b[2]) && dentro(b[1], b[2]))
        pano('frente', b[0], b[1], b[2], b[3], P - 0.034, 'liso', AMAR);
    }
  };
  laberinto(5.6, 2.9, 3, 4, 0.6, (x, y) => x < 7.43 && y - Y1 < (x - 5.62) * 1.36);
  laberinto(13.36, 5.45, 3, 6, 0.5, (x, y) => x < 14.84 && y < YC && y - 5.35 > (x - 13.3) * 0.9);

  // ---------- hummingbirds ----------
  const PL = 0xd8d8d4, TN = 0x26282c, zb = P - 0.045, zd = P - 0.058;
  const ql = (a, b, w) => linea(q(a[0], a[1]), q(b[0], b[1]), w, zd, TN);
  const pp = (pts, col, z) => poli(pts.map(p => q(p[0], p[1])), z, col);
  // left bird
  pp([[290, 524], [330, 499], [400, 484], [452, 476], [455, 485], [425, 513], [385, 528], [300, 530]], PL, zb);
  pp([[228, 490], [262, 470], [290, 482], [318, 502], [300, 528], [232, 528]], PL, zb - 0.002);
  pp([[276, 526], [290, 526], [289, 582], [277, 572]], PL, zb);
  pp([[281, 482], [291, 457], [297, 478], [311, 492], [300, 500]], 0xaeb0b0, zb);
  disco(q(246, 486), 0.46, zb - 0.004, PL);
  pp([[178, 462], [226, 468], [228, 480]], TN, zb - 0.004);
  disco(q(262, 484), 0.11, zd - 0.004, TN);
  [[450, 480], [445, 490], [434, 501], [420, 512], [400, 521], [378, 526]].forEach(t => ql([312, 520], t, 0.045));
  ql([330, 499], [452, 476], 0.05);
  ql([300, 530], [385, 528], 0.05);
  ql([318, 502], [300, 528], 0.05);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) ql([236 + i * 12 + j * 3, 503 + j * 9], [242 + i * 12 + j * 3, 507 + j * 9], 0.03);
  ql([283, 530], [283, 575], 0.035);
  // right bird
  pp([[846, 490], [868, 474], [895, 483], [918, 502], [926, 521], [862, 521]], PL, zb);
  pp([[753, 439], [846, 478], [842, 488]], TN, zb - 0.004);
  disco(q(872, 491), 0.09, zd - 0.004, TN);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) ql([868 + i * 12, 503 + j * 8], [875 + i * 12, 507 + j * 8], 0.03);
  pp([[858, 552], [776, 554], [780, 585], [790, 616], [838, 616], [866, 610]], PL, zb);
  [[778, 562], [780, 576], [783, 590], [788, 604], [798, 614], [815, 615], [835, 615]].forEach(t => ql([856, 556], t, 0.04));

  // ---------- timber-clad balconies ----------
  const balcon = (x0, x1, y0, y1) => {
    const z = -0.3;
    caja(x0, x1, y0, y1, z, P, 'liso', 0xb59263);
    cuad([x0, y0 - 0.003, z], [x1, y0 - 0.003, z], [x1, y0 - 0.003, P], [x0, y0 - 0.003, P], 'liso', 0x4a3d30);
    const n = Math.round((x1 - x0) / 0.17), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * d;
      pano('frente', a, a + 0.035, y0, y1, z - 0.01, 'liso', 0x6e5336);
      if (i % 3 !== 1) pano('frente', a + 0.035, a + d, y1 - 0.12 - 0.07 * (i * 7 % 4), y1, z - 0.01, 'liso', 0x9a6a3c);
      if (i % 4 === 2) pano('frente', a + 0.035, a + d, y0, y1 - 0.4, z - 0.008, 'liso', 0xc9ab7d);
    }
    caja(x0, x1, y1, y1 + 0.04, z - 0.02, P, 'metal', 0x5b4a38);
  };
  balcon(7.05, 13.95, 5.76, 6.84);
  balcon(7.05, 14.25, 2.57, 3.8);

  // ---------- logos ----------
  const zorro = (cx, cy, s, z, col, ojo) => {
    const m = (x, y) => [cx + x * s, cy + y * s];
    [-1, 1].forEach(k => {
      tri(m(-0.42 * k, 0.6), m(-0.5 * k, 0.12), m(-0.08 * k, 0.32), z, col);
      poli([m(-0.08 * k, 0.32), m(-0.5 * k, 0.12), m(-0.5 * k, -0.12), m(-0.34 * k, -0.28), m(-0.12 * k, -0.2)], z, col);
      tri(m(-0.34 * k, 0.06), m(-0.12 * k, -0.02), m(-0.2 * k, -0.1), z - 0.012, ojo);
    });
    poli([m(-0.13, 0.32), m(0.13, 0.32), m(0.14, -0.35), m(0, -0.6), m(-0.14, -0.35)], z, col);
  };
  const letrasFox = (x0, x1, y0, y1, z, g, col) => {
    const w = (x1 - x0) / 3.2, a = x0, b = x0 + w * 1.02, c = x0 + w * 2.15;
    pano('frente', a, a + g, y0, y1, z, 'liso', col);
    pano('frente', a + g, a + w * 0.88, y1 - g, y1, z, 'liso', col);
    pano('frente', a + g, a + w * 0.8, (y0 + y1) / 2 - g / 2, (y0 + y1) / 2 + g / 2, z, 'liso', col);
    const e = b + w, k = g * 0.7;
    const o = [[b + k, y0], [e - k, y0], [e, y0 + k], [e, y1 - k], [e - k, y1], [b + k, y1], [b, y1 - k], [b, y0 + k]];
    const mx = (b + e) / 2, my = (y0 + y1) / 2, fx = (w / 2 - g) / (w / 2), fy = ((y1 - y0) / 2 - g) / ((y1 - y0) / 2);
    for (let i = 0; i < 8; i++) {
      const p = o[i], r = o[(i + 1) % 8];
      cuad([p[0], p[1], z], [r[0], r[1], z], [mx + (r[0] - mx) * fx, my + (r[1] - my) * fy, z], [mx + (p[0] - mx) * fx, my + (p[1] - my) * fy, z], 'liso', col);
    }
    const h = g * 1.2;
    cuad([c, y0, z], [c + h, y0, z], [x1, y1, z], [x1 - h, y1, z], 'liso', col);
    cuad([c, y1, z - 0.004], [c + h, y1, z - 0.004], [x1, y0, z - 0.004], [x1 - h, y0, z - 0.004], 'liso', col);
  };
  zorro(2.28, 4.62, 1.05, P - 0.09, BLANCO, NEGRO);
  letrasFox(3.85, 5.82, 4.38, 5.45, P - 0.09, 0.2, BLANCO);

  // FOX shop fascia
  caja(14.3, XR, 2.8, 3.98, 0.0, P, 'liso', 0x3b3d42);
  cuad([14.3, 2.797, 0], [XR, 2.797, 0], [XR, 2.797, P], [14.3, 2.797, P], 'liso', NEGRO);
  for (let i = 1; i < 4; i++) pano('frente', 14.3 + i * 1.015, 14.32 + i * 1.015, 2.8, 3.98, -0.008, 'liso', 0x25272a);
  zorro(15.15, 3.4, 0.88, -0.03, BLANCO, NEGRO);
  letrasFox(16.1, 18.1, 3.0, 3.8, -0.03, 0.18, BLANCO);

  // CAP/CLUB sign, helmet and cap
  caja(10.0, 11.65, 2.74, 3.06, -0.38, -0.3, 'liso', NEGRO);
  aviso('frente', 10.02, 11.63, 2.76, 3.04, -0.39, 'CAP/CLUB', {fondo: 0x111214, tinta: 0xffffff});
  disco([9.65, 3.03], 0.25, -0.33, 0xe4ddd2);
  pano('frente', 9.5, 9.85, 2.85, 2.98, -0.345, 'liso', 0x8a4a3a);
  disco([12.0, 3.06], 0.19, -0.33, 0x27406b);
  pano('frente', 11.95, 12.35, 2.9, 2.98, -0.345, 'liso', 0x27406b);

  // ---------- ground floor front ----------
  aviso('frente', 0.45, 0.97, 1.85, 2.75, G - 0.03, 'SERVICIO DE PARQUEADERO', {fondo: 0x2c7d62, tinta: 0xffffff});
  pano('frente', 3.6, 4.65, 0, 2.5, G - 0.012, 'liso', 0x0f1012);
  caja(3.52, 3.6, 0, 2.58, G - 0.06, G, 'metal', 0x3a3b3f);
  caja(4.65, 4.73, 0, 2.58, G - 0.06, G, 'metal', 0x3a3b3f);
  caja(3.6, 4.65, 2.5, 2.58, G - 0.06, G, 'metal', 0x3a3b3f);
  const placas = [['+', 0x2f5f94], ['SUPERBA', 0x55585c], ['Just', 0x23569b], ['BOSEM', 0x55585c]];
  placas.forEach((t, i) => aviso('frente', 5.08, 5.58, 2.16 - i * 0.37, 2.48 - i * 0.37, G - 0.03, t[0], {fondo: 0xf0f0ec, tinta: t[1]}));
  // wellness shop
  ventana('frente', 5.72, 8.0, 0.12, 2.65, G, {vidrio: 0x3b4240, marco: NEGRO, nx: 1, ny: 1});
  pano('frente', 5.95, 7.85, 0.2, 0.85, G - 0.045, 'liso', 0xa9773f);
  ['BIENESTAR', 'BELLEZA', 'VIDA SANA', 'CRISTALES', 'COSMETICA NATURAL'].forEach((t, i) =>
    aviso('frente', 5.84, 6.68, 2.02 - i * 0.2, 2.19 - i * 0.2, G - 0.05, t, {fondo: 0x3b4240, tinta: 0xf2f2f2}));
  ventana('frente', 8.05, 9.1, 0.05, 2.65, G, {vidrio: 0x33403a, marco: NEGRO, nx: 2, ny: 1});
  caja(9.12, 9.42, 0, Y1, G - 0.2, G, 'liso', 0x3a3b40);
  // cap club shop
  ventana('frente', 9.45, 12.4, 0.12, 2.65, G, {vidrio: 0x39434a, marco: NEGRO, nx: 2, ny: 1});
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++)
    pano('frente', 9.7 + i * 0.4, 9.98 + i * 0.4, 0.6 + j * 0.36, 0.76 + j * 0.36, G - 0.045, 'liso', (i + j) % 2 ? 0xc9a04a : 0xb9b2a4);
  ventana('frente', 12.5, 13.75, 0.05, 2.65, G, {vidrio: 0x23292d, marco: NEGRO, nx: 2, ny: 1});
  caja(13.85, 14.12, 0, Y1, G - 0.2, G, 'liso', 0x3a3b40);
  // FOX shop
  ventana('frente', 14.15, 18.25, 0.15, 2.72, G, {vidrio: 0x303644, marco: NEGRO, nx: 3, ny: 1});
  aviso('frente', 14.4, 15.05, 1.2, 1.6, G - 0.05, 'GRAN SALE', {fondo: 0x2fa35a, tinta: 0xffffff});
  aviso('frente', 14.4, 15.15, 0.62, 1.1, G - 0.05, '50%', {fondo: 0x303644, tinta: 0xffffff});
  caja(5.6, XR, 0, 0.1, G - 0.25, G, 'concreto', 0x55524e);

  // ---------- penthouse ----------
  caja(1.6, 7.6, YT, 11.3, 2.6, 10.2, 'liso', GRIS);
  techo(1.6, 7.6, 2.6, 10.2, 11.31, 'concreto', 0x55575a);
  caja(1.5, 7.7, 11.3, 11.42, 2.5, 10.25, 'liso', 0x2c2e32);
  ventana('frente', 3.3, 4.6, 9.75, 10.75, 2.6, {vidrio: VID2, marco: 0x202225, nx: 2, ny: 1});
  ventana('frente', 5.45, 6.2, 9.75, 10.85, 2.6, {vidrio: 0x7f8f97, marco: 0x202225, nx: 2, ny: 2});
  for (let i = 0; i < 5; i++) caja(2.25, 2.75, 9.65 + i * 0.2, 9.69 + i * 0.2, 2.55, 2.6, 'metal', 0xb9bcbe);
  caja(4.82, 4.92, YT, 12.0, 2.48, 2.6, 'metal', 0x4a4c50);
  caja(7.6, 17.4, YT, 10.95, 3.8, 10.2, 'liso', 0x33353a);
  caja(7.7, 17.6, 10.95, 11.3, 2.4, 10.2, 'liso', 0x2a2c30);
  cuad([7.7, 10.945, 2.4], [17.6, 10.945, 2.4], [17.6, 10.945, 3.8], [7.7, 10.945, 3.8], 'liso', 0x232529);
  caja(17.42, 17.6, YT, 10.95, 2.4, 3.8, 'liso', 0x2a2c30);
  rejilla(8.0, 17.2, 9.2, 10.8, 5, 1, (a, b, c, d) =>
    ventana('frente', a, b, c, d, 3.8, {vidrio: VID, marco: 0x1c1e21, nx: 2, ny: 1}), {margenX: 0.12, margenY: 0.05});
  rejilla(2.2, 17.0, 9.6, 10.7, 6, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 10.2, {vidrio: VID, marco: 0x1c1e21, nx: 2, ny: 1}), {margenX: 0.5, margenY: 0.05});
  // aerial
  caja(11.28, 11.32, 11.3, 12.9, 4.0, 4.04, 'metal', 0x8a8c8e);
  caja(10.9, 11.7, 12.6, 12.63, 4.0, 4.04, 'metal', 0x8a8c8e);
  caja(11.05, 11.55, 12.35, 12.38, 4.0, 4.04, 'metal', 0x8a8c8e);

  // ---------- rear wing ----------
  caja(12.6, XR, 0, 6.0, 15.35, 34.7, 'concreto', MURO);
  techo(12.6, XR, 15.35, 34.7, 6.01, 'concreto', 0x737476);
  caja(12.6, 12.78, 6.0, 6.35, 15.35, 34.7, 'concreto', MURO);
  caja(XR - 0.18, XR, 6.0, 6.35, 15.35, 34.7, 'concreto', MURO);
  caja(12.6, XR, 6.0, 6.35, 34.52, 34.7, 'concreto', MURO);
  rejilla(16.2, 34.0, 0.4, 5.9, 5, 2, (a, b, c, d) =>
    ventana('izq', a, b, c, d, 12.6, {vidrio: VID, marco: 0x2a2c2f, nx: 3, ny: 1}), {margenX: 0.7, margenY: 0.6});
  rejilla(12.9, 18.1, 0.4, 5.9, 2, 2, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 34.7, {vidrio: VID, marco: 0x2a2c2f, nx: 2, ny: 1}), {margenX: 0.4, margenY: 0.6});

  // ---------- rear of the main block and party walls ----------
  rejilla(4.1, 12.3, 0.2, 8.9, 3, 3, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 15.35, {vidrio: VID, marco: 0x2a2c2f, nx: 3, ny: 1}), {margenX: 0.4, margenY: 0.7});
  ventana('fondo', 13.6, 17.4, 6.9, 8.3, 15.35, {vidrio: VID, marco: 0x2a2c2f, nx: 4, ny: 1});
  pano('fondo', XL, 3.8, Y1, YT, 10.46, 'concreto', MURO);
  ventana('fondo', 1.2, 3.0, 4.0, 5.4, 10.46, {vidrio: VID, marco: 0x2a2c2f, nx: 2, ny: 1});
  ventana('fondo', 1.2, 3.0, 6.9, 8.2, 10.46, {vidrio: VID, marco: 0x2a2c2f, nx: 2, ny: 1});
  pano('izq', P + 0.3, 10.45, Y1, YT, XL - 0.01, 'concreto', 0x7f8284);
}
