export const medidas = { ancho: 15, fondo: 35.5, alto: 23.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xa9674c, BD = 0x96573f, BS = 0x8a4d38, CR = 0xd8cfbd, MK = 0x2b2826, GL = 0x55636a, RF = 0x8b8780;
  const H = 20, HP = 20.7;
  const fy = k => 3.2 + 2.8 * (k - 1); // floor level of upper storey k = 1..6
  const op = (nx, ny) => ({ vidrio: GL, marco: MK, nx: nx || 1, ny: ny || 1 });

  // ---------- main volumes ----------
  caja(0, 15, 0, 3.2, 1.3, 8, 'ladrillo', BD);
  caja(0, 15, 3.2, H, 0.9, 8, 'ladrillo', B);
  caja(0.5, 15, 0, H, 8, 14, 'ladrillo', B);
  caja(0.2, 15, 0, H, 14, 17.5, 'ladrillo', B);
  caja(0.7, 15, 0, H, 17.5, 20, 'ladrillo', B);
  caja(0.7, 13.4, 0, H, 20, 22, 'ladrillo', BD);
  caja(0.7, 14.4, 0, 17.2, 22, 35.4, 'ladrillo', B);

  // ---------- projecting front pieces ----------
  caja(0, 5, 3.2, HP, 0.3, 0.9, 'ladrillo', B);
  caja(5, 8.4, 3.2, HP, 0.5, 0.9, 'ladrillo', B);
  caja(8.4, 10.4, 3.2, HP, 0, 0.9, 'ladrillo', B);
  cuad([10.4, 3.2, 0], [11.4, 3.2, 0.89], [11.4, HP, 0.89], [10.4, HP, 0], 'ladrillo', BD);
  cuad([10.4, HP, 0], [11.4, HP, 0.89], [11.4, HP, 0.9], [10.4, HP, 0.9], 'concreto', RF);
  caja(12, 14.4, 3.2, 17.3, 0.1, 0.9, 'ladrillo', B);
  caja(11.95, 14.45, 17.3, 17.42, 0.05, 0.9, 'concreto', CR);

  // soffits and pale line above the ground floor
  const sof = (x0, x1, z) => {
    cuad([x0, 3.19, z], [x1, 3.19, z], [x1, 3.19, 1.3], [x0, 3.19, 1.3], 'liso', CR);
    caja(x0, x1, 3.2, 3.36, z - 0.05, z + 0.02, 'concreto', 0xbfa892);
  };
  sof(0, 5, 0.3); sof(5, 8.4, 0.5); sof(8.4, 10.4, 0);
  sof(10.4, 12, 0.9); sof(12, 14.4, 0.1); sof(14.4, 15, 0.9);
  cuad([10.4, 3.19, 0], [11.4, 3.19, 0.89], [11.4, 3.19, 0.9], [10.4, 3.19, 0.9], 'liso', CR);

  // ---------- front: right-hand box bays with corner glass ----------
  for (let k = 1; k <= 5; k++) {
    const y = fy(k);
    ventana('frente', 12.1, 12.7, y + 0.8, y + 2.35, 0.1, op());
    ventana('frente', 12.7, 14.36, y + 0.8, y + 2.35, 0.1, { vidrio: 0x7d8a8e, marco: MK });
    ventana('der', 0.14, 0.86, y + 0.8, y + 2.35, 14.4, op());
    caja(12, 14.44, y + 0.66, y + 0.78, 0.04, 0.1, 'ladrillo', BS);
  }
  ventana('frente', 12.1, 14.3, fy(6) + 0.8, fy(6) + 2.2, 0.9, op(3));

  // ---------- front: central recessed windows ----------
  for (let k = 2; k <= 6; k++) {
    const y = fy(k);
    ventana('frente', 5.4, 8, y + 0.6, y + 2.3, 0.5, op(3));
    caja(5.3, 8.1, y + 0.46, y + 0.58, 0.42, 0.5, 'ladrillo', BS);
  }
  // arched window on the first upper floor
  {
    const cx = 6.7, cy = 4.55, r = 1.35, R = 1.62, n = 12, yb = 3.8;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, yb, 0.47], [cx + r * cb, yb, 0.47], [cx + r * cb, cy + r * sb, 0.47], [cx + r * ca, cy + r * sa, 0.47], 'vidrio', GL);
      cuad([cx + r * ca, cy + r * sa, 0.45], [cx + r * cb, cy + r * sb, 0.45], [cx + R * cb, cy + R * sb, 0.45], [cx + R * ca, cy + R * sa, 0.45], 'ladrillo', BS);
    }
    caja(cx - 0.48, cx - 0.42, yb, cy + 1.24, 0.42, 0.5, 'metal', MK);
    caja(cx + 0.42, cx + 0.48, yb, cy + 1.24, 0.42, 0.5, 'metal', MK);
    caja(cx - r, cx + r, cy - 0.03, cy + 0.03, 0.42, 0.5, 'metal', MK);
    caja(cx - R, cx + R, yb - 0.12, yb, 0.4, 0.5, 'ladrillo', BS);
  }

  // ---------- front: left windows and curved cream balconies ----------
  ventana('frente', 1.2, 4, fy(1) + 0.7, fy(1) + 2.3, 0.3, op(3));
  ventana('frente', 1.2, 4, fy(6) + 0.6, fy(6) + 2.3, 0.3, op(3));
  for (let k = 2; k <= 5; k++) {
    const y = fy(k), n = 10, x0 = 0.9, x1 = 4.3, zw = 0.3;
    ventana('frente', 1.2, 4, y + 0.1, y + 2.3, zw, op(3));
    const P = i => [x0 + (x1 - x0) * (1 - Math.cos(Math.PI * i / n)) / 2, zw - 0.3 - 0.8 * Math.sin(Math.PI * i / n)];
    const yb = y - 0.15, yt = y + 0.75;
    for (let i = 0; i < n; i++) {
      const [ax, az] = P(i), [bx, bz] = P(i + 1);
      cuad([ax, yb, az], [bx, yb, bz], [bx, yt, bz], [ax, yt, az], 'liso', CR);
      cuad([ax, yb, az], [bx, yb, bz], [bx, yb, zw], [ax, yb, zw], 'liso', CR);
      cuad([ax, y, az], [bx, y, bz], [bx, y, zw], [ax, y, zw], 'concreto', RF);
      cuad([ax, yt + 0.16, az], [bx, yt + 0.16, bz], [bx, yt + 0.22, bz], [ax, yt + 0.22, az], 'metal', MK);
      cuad([ax, yt, az], [ax + 0.04, yt, az], [ax + 0.04, yt + 0.2, az], [ax, yt + 0.2, az], 'metal', MK);
    }
    for (const x of [x0, x1]) {
      cuad([x, yb, 0], [x, yb, zw], [x, yt, zw], [x, yt, 0], 'liso', CR);
      cuad([x, yt + 0.16, 0], [x, yt + 0.16, zw], [x, yt + 0.22, zw], [x, yt + 0.22, 0], 'metal', MK);
    }
  }

  // ---------- round windows ----------
  const disco = (pt, r, mat, col) => {
    const A = [-75, -45, -15, 15, 45, 75].map(d => d * Math.PI / 180);
    for (let i = 0; i < 5; i++) {
      const c0 = r * Math.cos(A[i]), s0 = r * Math.sin(A[i]), c1 = r * Math.cos(A[i + 1]), s1 = r * Math.sin(A[i + 1]);
      cuad(pt(-c0, s0, mat), pt(c0, s0, mat), pt(c1, s1, mat), pt(-c1, s1, mat), mat, col);
    }
  };
  const oculo = (pt, r) => {
    disco(pt, r + 0.16, 'ladrillo', BS);
    disco(pt, r, 'vidrio', GL);
  };

  // ---------- ground floor ----------
  oculo((u, v, m) => [3.05 + u, 1.75 + v, m === 'vidrio' ? 1.25 : 1.275], 0.55);
  aviso('frente', 0.25, 2.15, 2.05, 2.6, 1.27, 'VIAMONTE', { fondo: BD, tinta: 0x1f1a18 });
  ventana('frente', 4.15, 5.65, 0.3, 2.65, 1.3, op(2));
  caja(3.95, 5.85, 0, 0.15, 0.5, 1.3, 'concreto', RF);
  caja(3.95, 5.85, 0.15, 0.3, 0.9, 1.3, 'concreto', RF);
  ventana('frente', 6.4, 8.5, 0.95, 2.65, 1.3, op(6, 2));
  ventana('frente', 11, 12.9, 0.95, 2.6, 1.3, op(6, 2));
  caja(6.3, 8.6, 0.82, 0.94, 1.22, 1.3, 'ladrillo', BS);
  caja(10.9, 13, 0.82, 0.94, 1.22, 1.3, 'ladrillo', BS);

  // ---------- left side ----------
  for (let k = 1; k <= 6; k++) {
    const y = fy(k);
    ventana('izq', 3.1, 4.7, y + 0.7, y + 2.25, 0, op(2));
    ventana('izq', 8.9, 9.7, y + 0.7, y + 2.2, 0.5, op());
    ventana('izq', 9.9, 10.7, y + 0.7, y + 2.2, 0.5, op());
    ventana('izq', 12.2, 12.9, y + 0.9, y + 2.1, 0.5, op());
    oculo((u, v, m) => [m === 'vidrio' ? 0.15 : 0.175, y + 1.3 + v, 15.75 + u], 0.5);
    ventana('izq', 18.3, 19.3, y + 0.7, y + 2.2, 0.7, op());
    if (k <= 5) {
      ventana('izq', 23.5, 24.9, y + 0.7, y + 2.2, 0.7, op(2));
      ventana('izq', 27.2, 28, y + 0.8, y + 2.1, 0.7, op());
      ventana('izq', 31, 32.4, y + 0.7, y + 2.2, 0.7, op(2));
    }
  }
  ventana('izq', 2.4, 3, 1.2, 2.5, 0, op());
  ventana('izq', 4.2, 4.9, 0.7, 2.6, 0, op());
  ventana('izq', 5.6, 6.3, 1.2, 2.5, 0, op());
  ventana('izq', 9, 10.6, 0.9, 2.5, 0.5, op(4));
  ventana('izq', 24, 25.6, 0.9, 2.5, 0.7, op(4));
  caja(-0, 0.12, 0, H, 8, 8.12, 'metal', 0x5b3a30);

  // ---------- right side ----------
  for (let k = 1; k <= 6; k++) {
    const y = fy(k);
    ventana('der', 5.2, 6.4, y + 0.7, y + 2.25, 15, op(2));
    ventana('der', 7.3, 8.5, y + 0.7, y + 2.25, 15, op(2));
    ventana('der', 11, 11.6, y + 0.9, y + 2.1, 15, op());
    ventana('der', 12.8, 14.8, y + 0.7, y + 2.25, 15, op(3));
    ventana('der', 17.4, 18, y + 0.8, y + 2.2, 15, op());
    ventana('der', 20.4, 21.6, y + 0.7, y + 2.2, 13.4, op(2));
    if (k <= 5) {
      ventana('der', 24, 25.1, y + 0.7, y + 2.2, 14.4, op(2));
      ventana('der', 26.2, 27.3, y + 0.7, y + 2.2, 14.4, op(2));
      ventana('der', 31, 32.4, y + 0.7, y + 2.2, 14.4, op(2));
    }
  }
  ventana('der', 2, 3, fy(6) + 0.7, fy(6) + 2.25, 15, op());
  ventana('der', 2.4, 3.2, 1, 2.6, 15, op(3));
  // reddish downpipe near the right corner
  caja(14.72, 14.84, 3.2, H, 0.79, 0.9, 'metal', 0x7c3b2e);

  // ---------- back ----------
  rejilla(1.4, 13.7, 3.2, 17.2, 4, 5, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.7, y0 + 2.25, 35.4, op(2));
  }, { margenX: 0, margenY: 0 });
  ventana('fondo', 3, 5, 0.9, 2.5, 35.4, op(3));
  ventana('fondo', 9.5, 10.6, 0.05, 2.4, 35.4, op());

  // ---------- roof, parapets ----------
  const par = (x0, x1, z0, z1, y) => {
    caja(x0, x1, y, y + 0.6, z0, z1, 'ladrillo', B);
    caja(x0, x1, y + 0.6, y + 0.7, z0, z1, 'concreto', CR);
  };
  techo(0.2, 14.8, 1.1, 8, H + 0.02, 'concreto', RF);
  techo(0.7, 14.8, 8, 14, H + 0.02, 'concreto', RF);
  techo(4.2, 14.8, 14, 17.5, H + 0.02, 'concreto', RF);
  techo(0.9, 14.8, 17.5, 19.8, H + 0.02, 'concreto', RF);
  techo(0.9, 14.2, 22, 35.2, 17.22, 'concreto', RF);
  par(11.4, 15, 0.9, 1.1, H);
  par(0, 0.2, 0.9, 8, H);
  par(0.5, 0.7, 8, 14, H);
  par(0.7, 0.9, 17.5, 21.8, H);
  par(14.8, 15, 1.1, 20, H);
  par(13.4, 14.8, 19.8, 20, H);
  par(13.2, 13.4, 20, 21.8, H);
  par(0.7, 13.4, 21.8, 22, H);
  par(0.7, 0.9, 22, 35.2, 17.2);
  par(14.2, 14.4, 22, 35.2, 17.2);
  par(0.7, 14.4, 35.2, 35.4, 17.2);
  // copings on the front pieces
  caja(0, 5, HP, HP + 0.1, 0.25, 0.9, 'concreto', CR);
  caja(5, 8.4, HP, HP + 0.1, 0.42, 0.9, 'concreto', CR);
  caja(8.4, 10.4, HP, HP + 0.1, -0.05, 0.9, 'concreto', CR);

  // stair tower rising above the roof
  caja(0.2, 4.2, H, 23.6, 14, 17.5, 'ladrillo', B);
  caja(0.15, 4.25, 23.6, 23.75, 13.95, 17.55, 'concreto', CR);
  for (let i = 0; i < 3; i++) ventana('izq', 14.5 + i * 0.95, 15.1 + i * 0.95, 22.2, 22.9, 0.2, op());
  ventana('frente', 1.6, 2.8, 21.6, 22.8, 14, op(2));
  // machine room
  caja(7, 10.5, H, 22.2, 12, 15.5, 'ladrillo', BD);
  caja(6.9, 10.6, 22.2, 22.35, 11.9, 15.6, 'concreto', RF);
}
