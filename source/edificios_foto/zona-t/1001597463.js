export const medidas = { ancho: 14, fondo: 16, alto: 14.7 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdedb, GRIS = 0x9a9d9b, GRISOSC = 0x6d7173, NEGRO = 0x24272a;
  const VID = 0x7d96a8, VIDOSC = 0x37444b, VIDTECHO = 0x74828a;
  const L = 2.6, R = 14, B = 15.9;           // main volume
  const AX = 6.3, AY = 14.5, EL = 9, ER = 10.8; // apex and eaves
  const mL = (AY - EL) / (AX - L), mR = (AY - ER) / (R - AX);
  const yTecho = x => x < AX ? EL + mL * (x - L) : AY - mR * (x - AX);

  // bar lying in the front plane, from p to q ([x,y]), width w, depth z0..z1
  const barra = (p, q, w, z0, z1, col) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.sqrt(dx * dx + dy * dy);
    if (d < 0.02) return;
    const nx = -dy / d * w / 2, ny = dx / d * w / 2;
    const a = [p[0] + nx, p[1] + ny], b = [q[0] + nx, q[1] + ny];
    const c = [q[0] - nx, q[1] - ny], e = [p[0] - nx, p[1] - ny];
    cuad([a[0], a[1], z0], [b[0], b[1], z0], [c[0], c[1], z0], [e[0], e[1], z0], 'metal', col);
    cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'metal', col);
    cuad([e[0], e[1], z0], [c[0], c[1], z0], [c[0], c[1], z1], [e[0], e[1], z1], 'metal', col);
  };
  // rib running down a roof slope, between z0 and z1, raised h
  const costilla = (p, q, z0, z1, h, col) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / d * h, ny = dx / d * h;
    const a = [p[0] + nx, p[1] + ny], b = [q[0] + nx, q[1] + ny];
    cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'metal', col);
    cuad([p[0], p[1], z0], [q[0], q[1], z0], [b[0], b[1], z0], [a[0], a[1], z0], 'metal', col);
    cuad([p[0], p[1], z1], [q[0], q[1], z1], [b[0], b[1], z1], [a[0], a[1], z1], 'metal', col);
    cuad([p[0], p[1], z0], [a[0], a[1], z0], [a[0], a[1], z1], [p[0], p[1], z1], 'metal', col);
  };

  // ---------- base and main volume ----------
  caja(0, 14, 0, 0.12, -1.5, 16, 'concreto', 0xa39c90);
  caja(L, R, 0, EL, 0.25, B, 'concreto', GRIS);
  pano('der', 0.25, B, EL, ER, R, 'concreto', GRIS);

  // back gable
  const mx = (L + AX) / 2, my = (EL + AY) / 2;
  cuad([L, EL, B], [AX, EL, B], [AX, AY, B], [mx, my, B], 'concreto', GRIS);
  cuad([AX, EL, B], [R, EL, B], [R, ER, B], [AX, AY, B], 'concreto', GRIS);
  rejilla(3.4, 13.2, 1, 8.6, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VIDOSC, marco: BLANCO, nx: 2, ny: 2});
  }, {margenX: 0.35, margenY: 0.7});

  // front gable glass
  const G = 0.2;
  pano('frente', 3.1, 13.45, 8.35, EL, G, 'vidrio', VID);
  cuad([L, EL, G], [AX, EL, G], [AX, AY, G], [mx, my, G], 'vidrio', VID);
  cuad([AX, EL, G], [R, EL, G], [R, ER, G], [AX, AY, G], 'vidrio', VID);

  // ---------- roof ----------
  const E0 = [2.4, EL - mL * 0.2], E1 = [AX, AY];
  cuad([E0[0], E0[1], 0], [E1[0], E1[1], 0], [E1[0], E1[1], 16], [E0[0], E0[1], 16], 'vidrio', VIDTECHO);
  cuad([AX, AY, 0], [R, ER, 0], [R, ER, 16], [AX, AY, 16], 'metal', 0x8f9493);
  for (let b = 0; b < 4; b++) {
    for (let k = 0; k < 5; k++) {
      const z = b * 4 + k * 0.8;
      const w = k === 0 ? 0.24 : 0.08;
      costilla(E0, E1, z, z + w, k === 0 ? 0.16 : 0.08, k === 0 ? BLANCO : 0xb9bdbc);
    }
  }
  costilla(E0, E1, 15.76, 16, 0.16, BLANCO);
  for (const t of [0.33, 0.66]) {
    const x = E0[0] + (E1[0] - E0[0]) * t, y = E0[1] + (E1[1] - E0[1]) * t;
    costilla([x, y], [x + 0.05, y + 0.05 * mL], 0, 16, 0.07, 0xb9bdbc);
  }
  for (let k = 0; k <= 16; k++) {
    const z = Math.min(k, 15.92);
    costilla([AX, AY], [13.9, yTecho(13.9)], z, z + 0.08, 0.07, 0xa9adac);
  }
  caja(AX - 0.2, AX + 0.2, AY - 0.25, 14.7, 0, 16, 'metal', BLANCO);
  caja(2.32, 2.66, 8.55, 8.85, 0, 16, 'metal', BLANCO);
  caja(13.75, 14, 10.55, 10.85, 0, 16, 'metal', BLANCO);

  // ---------- front facade: white structure ----------
  caja(L, 3.15, 0, EL, -0.1, 0.3, 'liso', BLANCO);
  caja(13.4, 14, 0, ER, -0.1, 0.3, 'liso', BLANCO);
  barra([2.75, yTecho(2.75) - 0.2], [AX, AY - 0.25], 0.36, -0.12, 0.25, BLANCO);
  barra([AX, AY - 0.2], [13.85, yTecho(13.85) - 0.2], 0.36, -0.12, 0.25, BLANCO);
  barra([3.0, yTecho(3.0) - 0.75], [AX, AY - 0.85], 0.07, 0.05, 0.2, BLANCO);
  // perforated squares at the top of the left pillar
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++)
    pano('frente', 2.7 + i * 0.1, 2.75 + i * 0.1, 7.5 + j * 0.16, 7.57 + j * 0.16, -0.11, 'liso', 0x4b5053);

  // second floor glazing
  ventana('frente', 3.15, 3.95, 5, 8.35, 0.25, {vidrio: VID, marco: BLANCO, saliente: 0.12, nx: 1, ny: 3});
  ventana('frente', 4.25, 9.45, 5, 8.35, 0.25, {vidrio: 0x56676f, marco: BLANCO, saliente: 0.12, nx: 5, ny: 2});
  ventana('frente', 9.75, 13.4, 5, 8.35, 0.25, {vidrio: 0x56676f, marco: BLANCO, saliente: 0.12, nx: 3, ny: 2});
  caja(3.15, 13.4, 8.29, 8.41, 0.05, 0.27, 'metal', BLANCO);

  // big arch
  const CX = 6.85, CY = 8.35, RX = 2.9, RY = 3.5, T = 0.3, zA = -0.06;
  caja(CX - RX, CX - RX + T, 5, CY, zA, 0.27, 'liso', BLANCO);
  caja(CX + RX - T, CX + RX, 5, CY, zA, 0.27, 'liso', BLANCO);
  const N = 24;
  const pt = (rx, ry, a) => [CX + rx * Math.cos(a), CY + ry * Math.sin(a)];
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const o0 = pt(RX, RY, a), o1 = pt(RX, RY, b), n0 = pt(RX - T, RY - T, a), n1 = pt(RX - T, RY - T, b);
    cuad([...o0, zA], [...o1, zA], [...n1, zA], [...n0, zA], 'liso', BLANCO);
    cuad([...o0, zA], [...o1, zA], [...o1, G], [...o0, G], 'liso', BLANCO);
    cuad([...n0, zA], [...n1, zA], [...n1, G], [...n0, G], 'liso', BLANCO);
  }
  // rivets
  const remache = (x, y) => caja(x - 0.05, x + 0.05, y - 0.05, y + 0.05, zA - 0.05, zA + 0.01, 'metal', 0x8a8f91);
  for (let i = 0; i <= 36; i++) {
    const p = pt(RX - T / 2, RY - T / 2, Math.PI * i / 36);
    remache(p[0], p[1]);
  }
  for (let i = 0; i < 10; i++) {
    remache(CX - RX + T / 2, 5.2 + i * 0.31);
    remache(CX + RX - T / 2, 5.2 + i * 0.31);
  }
  // concentric glazing bars inside the arch
  for (const f of [0.3, 0.65]) {
    for (let i = 0; i < 14; i++) {
      barra(pt((RX - T) * f, (RY - T) * f, Math.PI * i / 14), pt((RX - T) * f, (RY - T) * f, Math.PI * (i + 1) / 14), 0.06, 0.08, G, BLANCO);
    }
  }
  // radial bars: inside the arch and out to the gable edge
  for (let i = 1; i < 14; i++) {
    const a = Math.PI * i / 14;
    barra(pt((RX - T) * 0.3, (RY - T) * 0.3, a), pt(RX - T, RY - T, a), 0.06, 0.08, G, BLANCO);
    const p = pt(RX, RY, a);
    const vx = p[0] - CX, vy = p[1] - CY;
    let t = 1;
    while (t < 3) {
      const x = CX + vx * (t + 0.02), y = CY + vy * (t + 0.02);
      if (x < 3.0 || x > 10.1 || y > yTecho(x) - 0.3) break;
      t += 0.02;
    }
    barra(p, [CX + vx * t, CY + vy * t], 0.07, 0.06, G, BLANCO);
  }
  // upper right grid
  for (const x of [10.1, 11.2, 12.3]) caja(x - 0.05, x + 0.05, CY, yTecho(x) - 0.2, 0.06, 0.22, 'metal', BLANCO);
  caja(10.1, 13.4, 9.85, 9.93, 0.06, 0.22, 'metal', BLANCO);

  // ---------- sign band ----------
  caja(L, R, 4.2, 5, -0.2, 0.3, 'liso', 0xcfd2d0);
  caja(L, R, 4.92, 5.02, -0.28, 0.3, 'metal', BLANCO);
  caja(L, R, 4.2, 4.28, -0.26, 0.3, 'metal', GRISOSC);
  caja(4.2, 6.4, 5, 5.55, -0.16, -0.1, 'liso', 0x4b575e);
  caja(7.4, 10, 5, 5.55, -0.16, -0.1, 'liso', 0x4b575e);
  aviso('frente', 4.2, 6.4, 5.02, 5.55, -0.17, 'BITES', {fondo: 0x4b575e, tinta: 0xf6f6f2});
  aviso('frente', 7.4, 10, 5.02, 5.55, -0.17, 'ARTOIS', {fondo: 0x4b575e, tinta: 0xf6f6f2});
  // chalice emblem
  cuad([6.75, 4.6, -0.29], [7.05, 4.6, -0.29], [7.3, 5.15, -0.29], [6.5, 5.15, -0.29], 'liso', 0xf3f1ea);
  cuad([6.6, 5.12, -0.29], [7.2, 5.12, -0.29], [7.32, 5.7, -0.29], [6.48, 5.7, -0.29], 'liso', 0xd9bd86);
  pano('frente', 6.8, 7.0, 4.78, 4.98, -0.3, 'liso', 0xb3262b);
  caja(6.84, 6.96, 4.4, 5.3, -0.285, -0.18, 'metal', BLANCO);

  // ---------- ground floor front ----------
  ventana('frente', 3.15, 5.7, 0.12, 4.2, 0.25, {vidrio: VIDOSC, marco: BLANCO, nx: 3, ny: 3});
  ventana('frente', 8.0, 10.4, 0.12, 4.2, 0.25, {vidrio: VIDOSC, marco: BLANCO, nx: 3, ny: 3});
  ventana('frente', 10.7, 13.4, 0.12, 4.2, 0.25, {vidrio: VIDOSC, marco: BLANCO, nx: 3, ny: 3});
  ventana('frente', 6.0, 7.7, 3.05, 4.2, 0.25, {vidrio: VIDOSC, marco: BLANCO, nx: 4, ny: 1});
  ventana('frente', 6.0, 7.7, 0.12, 2.9, 0.25, {vidrio: 0x20282c, marco: NEGRO, grosor: 0.1, nx: 2, ny: 1});
  for (const x of [5.7, 7.7, 10.4]) caja(x, x + 0.3, 0, 4.2, -0.12, 0.3, 'liso', BLANCO);
  // entrance canopy
  caja(5.6, 8.1, 2.95, 3.08, -0.9, 0.27, 'metal', BLANCO);
  cuad([5.6, 3.08, -0.9], [8.1, 3.08, -0.9], [7.4, 3.6, -0.9], [6.3, 3.6, -0.9], 'metal', BLANCO);
  cuad([5.6, 3.08, -0.9], [6.3, 3.6, -0.9], [6.3, 3.6, 0.2], [5.6, 3.08, 0.2], 'metal', 0xc6cac9);
  cuad([8.1, 3.08, -0.9], [7.4, 3.6, -0.9], [7.4, 3.6, 0.2], [8.1, 3.08, 0.2], 'metal', 0xc6cac9);
  cuad([6.3, 3.6, -0.9], [7.4, 3.6, -0.9], [7.4, 3.6, 0.2], [6.3, 3.6, 0.2], 'metal', 0xc6cac9);

  // ---------- left side facade ----------
  caja(2.45, L, 4.2, 5.4, 0.25, B, 'concreto', 0xa6a9a7);
  caja(2.4, L, 5.36, 5.5, 0.25, B, 'metal', BLANCO);
  caja(2.4, L, 8.3, 8.6, 0.25, B, 'metal', 0xb9bdbc);
  for (let b = 0; b <= 4; b++) {
    const z = b === 0 ? 0 : Math.min(b * 4 - 0.2, B - 0.4);
    caja(2.36, L + 0.02, 0, 8.6, z, z + 0.4, 'liso', b === 0 ? BLANCO : 0xb4b7b5);
  }
  for (let b = 0; b < 4; b++) {
    const z0 = b * 4 + 0.42, z1 = Math.min(b * 4 + 3.78, 15.48);
    const n = 5, w = (z1 - z0) / n;
    for (let k = 0; k < n; k++) {
      const a = z0 + k * w;
      ventana('izq', a + 0.09, a + w - 0.09, 5.5, 8.2, L, {vidrio: VIDOSC, marco: 0xb9bdbc, grosor: 0.06, nx: 1, ny: 2});
      // chamfered corners that give the panes their arched heads
      const y = 8.17, x = L - 0.07, q = a + 0.12, r = a + w - 0.12;
      cuad([x, y, q], [x, y, q + 0.17], [x, y - 0.12, q + 0.06], [x, y - 0.3, q], 'liso', 0xb9bdbc);
      cuad([x, y, r], [x, y, r - 0.17], [x, y - 0.12, r - 0.06], [x, y - 0.3, r], 'liso', 0xb9bdbc);
      if (k > 0) caja(2.48, L, 5.5, 8.3, a - 0.05, a + 0.05, 'metal', 0xa9adac);
    }
    if (b > 0) ventana('izq', z0, z1, 0.3, 3.7, L, {vidrio: VIDOSC, marco: GRISOSC, nx: 4, ny: 2});
  }

  // black awnings over the side terrace
  for (let b = 0; b < 4; b++) {
    const z0 = 3.7 + b * 3.07, z1 = z0 + 2.95;
    cuad([L, 3.95, z0], [L, 3.95, z1], [0.15, 2.95, z1], [0.15, 2.95, z0], 'liso', 0x35393c);
    cuad([0.15, 2.95, z0], [0.15, 2.95, z1], [0.15, 2.72, z1], [0.15, 2.72, z0], 'liso', NEGRO);
    for (const z of [z0, z1 - 0.07]) {
      caja(0.15, 0.22, 0, 2.95, z, z + 0.07, 'metal', GRISOSC);
      cuad([L, 3.93, z], [0.15, 2.93, z], [0.15, 2.83, z], [L, 3.83, z], 'metal', GRISOSC);
    }
  }

  // ---------- white curved-bar conservatory at the left of the facade ----------
  caja(0.55, L, 0, 3.4, 0.6, 3.4, 'vidrio', 0x65767d);
  caja(0.5, L, 3.4, 3.5, 0.55, 3.45, 'metal', BLANCO);
  const perfil = [[0.05, 2.7], [0.12, 3.15], [0.35, 3.5], [0.75, 3.7], [1.4, 3.75]];
  for (let i = 0; i <= 8; i++) {
    const x = 0.3 + i * 0.27;
    caja(x, x + 0.06, 0, 2.7, 0.05, 0.11, 'metal', BLANCO);
    for (let k = 0; k < 4; k++) {
      const p = perfil[k], q = perfil[k + 1];
      cuad([x, p[1], p[0]], [x + 0.06, p[1], p[0]], [x + 0.06, q[1], q[0]], [x, q[1], q[0]], 'metal', BLANCO);
      cuad([x, p[1], p[0]], [x, q[1], q[0]], [x, q[1] - 0.07, q[0] + 0.03], [x, p[1] - 0.03, p[0] + 0.07], 'metal', BLANCO);
    }
    caja(x, x + 0.06, 3.69, 3.75, 1.4, 3.4, 'metal', BLANCO);
  }
  for (let i = 0; i <= 8; i++) {
    const z = 0.3 + i * 0.37;
    caja(0.24, 0.3, 0, 3.5, z, z + 0.06, 'metal', BLANCO);
    cuad([0.24, 3.5, z], [0.24, 3.5, z + 0.06], [0.6, 3.75, z + 0.06], [0.6, 3.75, z], 'metal', BLANCO);
    caja(0.6, L, 3.69, 3.75, z, z + 0.06, 'metal', BLANCO);
  }
  for (const y of [0.9, 1.8, 2.65]) {
    caja(0.24, L, y, y + 0.06, 0.04, 0.12, 'metal', BLANCO);
    caja(0.23, 0.31, y, y + 0.06, 0.05, 3.4, 'metal', BLANCO);
  }
  caja(0.3, L, 3.47, 3.53, 0.32, 0.4, 'metal', BLANCO);
  caja(0.3, L, 3.66, 3.72, 0.72, 0.8, 'metal', BLANCO);

  // ---------- terrace enclosure: concrete plinth, black panels, hedge ----------
  const verdes = [0x4c6b2f, 0x587a36, 0x3f5c2a, 0x64843d];
  caja(0, 11.2, 0, 0.45, -1.5, -1.05, 'concreto', 0xb7b2a5);
  caja(0, 11.2, 0.45, 1.0, -1.46, -1.1, 'metal', NEGRO);
  for (let i = 0; i < 28; i++) {
    const x = i * 0.4, h = 1.62 + 0.13 * Math.sin(i * 2.3) + 0.06 * Math.sin(i * 5.1);
    const d = 0.03 * Math.sin(i * 3.7);
    caja(x, x + 0.4, 0.95, h, -1.41 + d, -1.12 + d, 'liso', verdes[(i * 7 + (i >> 1)) % 4]);
    pano('frente', x + 0.08, x + 0.26, 0.72 + 0.1 * Math.sin(i * 1.9), 1.0, -1.47, 'liso', verdes[(i * 3) % 4]);
  }
  for (let i = 0; i <= 7; i++) {
    const x = Math.min(i * 1.6, 11.14);
    caja(x, x + 0.06, 0.4, 1.8, -1.49, -1.42, 'metal', NEGRO);
  }
  // side run, along the left street
  caja(0, 0.42, 0, 0.45, -1.05, 16, 'concreto', 0xb7b2a5);
  caja(0.03, 0.14, 0.45, 1.0, -1.1, 16, 'metal', NEGRO);
  for (let i = 0; i < 34; i++) {
    const z = -1.1 + i * 0.5, h = 1.6 + 0.12 * Math.sin(i * 2.1) + 0.06 * Math.sin(i * 4.7);
    caja(0.05, 0.22, 0.95, h, z, z + 0.5, 'liso', verdes[(i * 5 + (i >> 1)) % 4]);
  }
  for (let i = 0; i <= 10; i++) {
    const z = Math.min(-1.05 + i * 1.7, 15.9);
    caja(0, 0.06, 0.4, 1.8, z, z + 0.06, 'metal', NEGRO);
  }
}
