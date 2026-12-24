export const medidas = { ancho: 10, fondo: 15.8, alto: 6.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xc9b284, cremaOsc = 0xb3945f, cremaClaro = 0xd6c39a;
  const negro = 0x1d1e21, negro2 = 0x2a2b2f, tubo = 0xd9d6cb, gris = 0x8b8a85;
  const T = 5.75, B = 15.4;

  // ---------- main volumes ----------
  caja(0, 2.9, 0, 5.3, 1.4, B, 'concreto', crema);
  caja(2.9, 10, 0, 5.3, 0.6, B, 'concreto', crema);

  // ---------- roof and parapets ----------
  techo(0.15, 9.85, 1.5, B - 0.15, 5.32, 'concreto', 0x85827b);
  caja(0, 0.15, 5.3, T, 1.4, B, 'concreto', crema);
  caja(9.85, 10, 5.3, T, 0.6, B, 'concreto', crema);
  caja(0.15, 9.85, 5.3, T, B - 0.15, B, 'concreto', crema);
  caja(4, 5.6, 5.3, 5.6, 8, 10, 'concreto', gris);
  techo(4.1, 5.5, 8.1, 9.9, 5.62, 'vidrio', 0x7d8d94);
  for (let i = 1; i < 6; i++) caja(0.15, 9.85, 5.3, 5.36, 1.5 + i * 2.3, 1.56 + i * 2.3, 'concreto', 0x74716a);

  // ---------- right body: piers and upper wall ----------
  caja(2.9, 3.35, 0, 2.7, 0.3, 0.6, 'concreto', crema);
  caja(6.75, 7.05, 0, 2.7, 0.3, 0.6, 'concreto', crema);
  caja(9.88, 10, 0, 2.7, 0.3, 0.6, 'liso', negro2);
  caja(2.9, 10, 2.7, T, 0.3, 0.6, 'concreto', crema);
  caja(2.9, 10, T, T + 0.06, 0.26, 0.64, 'concreto', cremaClaro);
  pano('frente', 2.9, 10, 3.2, 5.5, 0.285, 'liso', 0x9a855f);

  // ---------- garage gate, two leaves of black slats ----------
  pano('frente', 3.35, 6.75, 0, 2.7, 0.585, 'liso', 0x0d0e10);
  caja(3.35, 6.75, 0, 0.05, 0.3, 0.6, 'concreto', gris);
  const hojas = [[3.37, 5.04], [5.06, 6.73]];
  for (const h of hojas) {
    caja(h[0], h[0] + 0.07, 0.05, 2.7, 0.42, 0.6, 'metal', negro);
    caja(h[1] - 0.07, h[1], 0.05, 2.7, 0.42, 0.6, 'metal', negro);
    caja(h[0], h[1], 0.05, 0.13, 0.43, 0.6, 'metal', negro);
    caja(h[0], h[1], 2.62, 2.7, 0.43, 0.6, 'metal', negro);
    for (let i = 0; i < 23; i++) {
      const y = 0.17 + i * 0.106;
      caja(h[0] + 0.07, h[1] - 0.07, y, y + 0.06, 0.47, 0.6, 'metal', 0x34353a);
    }
  }

  // ---------- boutique shopfront ----------
  pano('frente', 7.05, 9.88, 0, 2.7, 0.59, 'liso', 0x241f1d);
  caja(7.05, 9.88, 0, 0.1, 0.35, 0.6, 'concreto', 0x77746e);
  ventana('frente', 7.15, 8.45, 0.1, 2.5, 0.58, {vidrio: 0x4a4540, marco: 0x1c1b1b, grosor: 0.06, saliente: 0.08});
  ventana('frente', 8.45, 9.85, 0.1, 2.5, 0.58, {vidrio: 0x4a4540, marco: 0x1c1b1b, grosor: 0.06, saliente: 0.08});
  caja(8.33, 8.36, 0.95, 1.5, 0.46, 0.6, 'metal', 0xb8b8b4);
  // downpipe between garage and boutique
  caja(7.06, 7.13, 0, 2.6, 0.32, 0.6, 'metal', 0xc9c9c4);
  // pink sign
  caja(7.08, 9.98, 2.45, 3.28, 0.12, 0.3, 'liso', 0xdf9fa5);
  aviso('frente', 7.1, 9.96, 2.8, 3.26, 0.1, 'LA VENIDOSA', {fondo: 0xe3a5aa, tinta: 0xa9762f});
  aviso('frente', 7.9, 9.2, 2.49, 2.79, 0.1, 'Boutique', {fondo: 0xe3a5aa, tinta: 0x8d5a4a});

  // ---------- horizontal tube screen ----------
  const n = 14, y0 = 3.28, paso = 0.172;
  const tramos = [[2.94, 6.88], [6.92, 9.98]];
  for (const t of tramos) {
    for (let i = 0; i < n; i++) {
      const y = y0 + i * paso;
      caja(t[0], t[1], y, y + 0.09, -0.08, -0.02, 'metal', tubo);
      caja(t[0], t[1], y + 0.018, y + 0.072, -0.1, 0.0, 'metal', tubo);
    }
  }
  for (const x of [3.0, 4.3, 5.6, 6.83, 6.95, 8.4, 9.9]) {
    caja(x, x + 0.05, y0, y0 + (n - 1) * paso + 0.09, -0.03, 0.05, 'metal', 0xa9a698);
    for (const y of [3.4, 4.4, 5.4]) caja(x, x + 0.05, y, y + 0.05, 0.03, 0.3, 'metal', 0x8f8c80);
  }

  // ---------- left recessed bay ----------
  caja(0, 2.9, 0, 0.12, 1.15, 1.4, 'concreto', 0xa19d95);
  caja(0, 0.2, 0.12, 3.75, 1.3, 1.4, 'liso', negro);
  caja(2.7, 2.9, 0.12, 3.75, 1.3, 1.4, 'liso', negro);
  caja(0.2, 2.7, 2.65, 3.75, 1.3, 1.4, 'liso', negro2);
  // roller shutter
  pano('frente', 0.2, 2.7, 0.12, 2.65, 1.39, 'metal', 0x17181a);
  for (let i = 0; i < 24; i++) {
    const y = 0.13 + i * 0.105;
    caja(0.2, 2.7, y, y + 0.082, 1.355, 1.4, 'metal', 0x303136);
  }
  caja(1.4, 1.5, 0.16, 0.27, 1.33, 1.4, 'metal', 0xa08a50);
  // folded awning
  inclinado(0.12, 2.75, 2.72, 0.98, 3.3, 1.3, 'liso', 0x3a3b40);
  caja(0.12, 2.75, 2.66, 2.74, 0.97, 1.3, 'liso', 0x2b2c30);
  cuad([0.12, 2.72, 0.98], [0.12, 2.72, 1.3], [0.12, 3.3, 1.3], [0.12, 3.3, 1.3], 'liso', negro2);
  cuad([2.75, 2.72, 0.98], [2.75, 2.72, 1.3], [2.75, 3.3, 1.3], [2.75, 3.3, 1.3], 'liso', negro2);
  // upper window and hexagonal logo
  ventana('frente', 0.22, 2.68, 3.78, 5.0, 1.39, {vidrio: 0x30353a, marco: 0x17181a, grosor: 0.08, saliente: 0.08});
  for (const x of [0.42, 2.42]) caja(x, x + 0.03, 3.8, 4.98, 1.33, 1.4, 'metal', 0x202124);
  const cx = 1.4, cy = 4.38, zl = 1.34;
  const ext = [[-0.4, 0.27], [0.27, 0.27], [0.4, 0.13], [0.4, -0.27], [-0.25, -0.27], [-0.4, -0.12]];
  const inn = [[-0.25, 0.15], [0.19, 0.15], [0.25, 0.08], [0.25, -0.15], [-0.18, -0.15], [-0.25, -0.08]];
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    cuad([cx + ext[i][0], cy + ext[i][1], zl], [cx + ext[j][0], cy + ext[j][1], zl],
         [cx + inn[j][0], cy + inn[j][1], zl], [cx + inn[i][0], cy + inn[i][1], zl], 'liso', 0xc3c7ca);
  }
  caja(cx - 0.36, cx - 0.32, cy - 0.04, cy + 0.04, zl, 1.4, 'metal', 0xb0b4b7);
  // overhanging slab and its parapet
  caja(0, 2.9, 5.05, 5.32, 0.5, 1.4, 'concreto', cremaOsc);
  caja(0, 2.9, 5.32, T, 0.62, 0.9, 'concreto', crema);
  caja(0, 2.9, T, T + 0.06, 0.58, 0.94, 'concreto', cremaClaro);
  techo(0, 2.9, 0.9, 1.5, 5.33, 'concreto', 0x85827b);
  // return wall of the projecting body
  pano('izq', 0.3, 1.4, 0, 3.75, 2.885, 'liso', negro);
  caja(2.84, 2.9, 1.25, 1.95, 0.55, 1.05, 'liso', 0x3a3b3e);
  for (let i = 0; i < 4; i++) pano('izq', 0.6 + i * 0.11, 0.66 + i * 0.11, 1.35, 1.85, 2.832, 'liso', 0xc8c8c4);
  pano('izq', 0.6, 1.0, 4.3, 4.7, 2.885, 'liso', 0xe2ddd0);
  // corner floodlight
  caja(2.86, 3.02, 5.5, 5.68, 0.14, 0.32, 'metal', 0x18191b);

  // ---------- coiled security wire on the front parapet ----------
  const alambre = (xa, xb, z, vueltas) => {
    const k = 8, total = vueltas * k, r = 0.15, yc = T + 0.05 + r;
    const pt = (i) => {
      const a = i / k * Math.PI * 2;
      return [xa + 0.13 + (xb - xa - 0.26) * i / total + 0.1 * Math.sin(a), yc - r * Math.cos(a), z + 0.09 * Math.sin(a)];
    };
    for (let i = 0; i < total; i++) {
      const p = pt(i), q = pt(i + 1);
      cuad(p, q, [q[0] + 0.012, q[1] + 0.012, q[2]], [p[0] + 0.012, p[1] + 0.012, p[2]], 'metal', 0x8d8c86);
    }
  };
  alambre(0, 2.9, 0.76, 12);
  alambre(2.9, 10, 0.45, 28);

  // ---------- back facade ----------
  rejilla(0.6, 9.4, 3.2, 4.7, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, B, {vidrio: 0x54626a, marco: 0x3a3a3a, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 1.2, 3.2, 1.0, 2.3, B, {vidrio: 0x54626a, marco: 0x3a3a3a, nx: 2});
  ventana('fondo', 6.6, 8.6, 1.0, 2.3, B, {vidrio: 0x54626a, marco: 0x3a3a3a, nx: 2});
  caja(4.5, 5.4, 0, 2.2, B, B + 0.05, 'metal', 0x3c3d40);
  pano('fondo', 0, 10, 2.75, 2.87, B + 0.012, 'concreto', cremaOsc);
}
