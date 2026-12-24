export const medidas = { ancho: 12, fondo: 8, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const HOR = 0x9c9a92, HOR2 = 0x86847c, OSC = 0x34363a, JUNTA = 0x74726b;
  const X0 = 3.2, X1 = 8.9, H = 5.4, T = 0.36, D = 3.95;
  const gx0 = X0 + T, gx1 = X1 - T;

  // ---------- main box: core, side slabs, lintel, parapets ----------
  caja(gx0, gx1, 0, 5.12, 0.3, D - 0.2, 'concreto', HOR2);
  caja(X0, gx0, 0, H, 0, D, 'concreto', HOR);
  caja(gx1, X1, 0, H, 0, D, 'concreto', HOR);
  caja(gx0, gx1, 5.05, H, 0.06, 0.34, 'concreto', 0x85837a);
  caja(gx0, gx1, 5.05, H, D - 0.3, D, 'concreto', HOR2);
  caja(gx0, gx1, 0, 0.12, 0.1, 0.32, 'concreto', 0x7c7a72);
  techo(gx0, gx1, 0.34, D - 0.3, 5.14, 'concreto', 0x6f6e69);

  // ---------- translucent glazed front: 6 tall panels ----------
  const n = 6, w = (gx1 - gx0) / n;
  const filas = [
    [0.12, 2.95, 0x8a897d],
    [2.95, 3.3, 0x65655d],
    [3.3, 4.55, 0x98978a],
    [4.55, 5.05, 0x75746b]
  ];
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * w, b = a + w;
    for (const f of filas) pano('frente', a, b, f[0], f[1], 0.28, 'vidrio', f[2]);
  }
  for (let i = 0; i <= n; i++) {
    const c = Math.min(gx1 - 0.02, Math.max(gx0 + 0.02, gx0 + i * w));
    caja(c - 0.018, c + 0.018, 0.12, 5.05, 0.235, 0.3, 'metal', 0xb9b8ae);
  }
  caja(gx0, gx1, 0.12, 0.17, 0.235, 0.3, 'metal', 0x8b8a82);
  caja(gx0, gx1, 5.0, 5.05, 0.235, 0.3, 'metal', 0x8b8a82);

  // ---------- parking sign ----------
  caja(5.42, 6.34, 4.38, 5.3, -0.1, 0.3, 'metal', 0x4f8fcb);
  pano('frente', 5.53, 6.23, 4.49, 5.19, -0.108, 'liso', 0xd4dde2);
  aviso('frente', 5.56, 6.2, 4.52, 5.16, -0.116, 'P', {fondo: 0xd4dde2, tinta: 0x101214});

  // ---------- graffiti on the front ----------
  const zg = 0.226;
  const trazo = (pts, g, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      const dx = q[0] - p[0], dy = q[1] - p[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const ux = -dy / l * g / 2, uy = dx / l * g / 2;
      cuad([p[0] + ux, p[1] + uy, zg], [q[0] + ux, q[1] + uy, zg],
           [q[0] - ux, q[1] - uy, zg], [p[0] - ux, p[1] - uy, zg], 'liso', col);
    }
  };
  const burbuja = (cx, cy, rx, ry, fase, col, g) => {
    const pts = [];
    for (let k = 0; k <= 14; k++) {
      const t = k / 14 * Math.PI * 2;
      const r = 1 + 0.16 * Math.sin(3 * t + fase);
      pts.push([cx + rx * r * Math.cos(t), cy + ry * r * Math.sin(t)]);
    }
    trazo(pts, g, col);
  };
  const NEG = 0x1d1d1f, TEAL = 0x3f8f88, AZ = 0x46607c;
  const letras = [[4.72, 1.5, 0.2, 0.3], [5.12, 1.55, 0.27, 0.42], [5.6, 1.48, 0.27, 0.38],
                  [6.05, 1.55, 0.26, 0.42], [6.5, 1.5, 0.26, 0.38], [6.93, 1.56, 0.24, 0.43]];
  letras.forEach((l, i) => {
    burbuja(l[0], l[1], l[2], l[3], i * 1.3, NEG, 0.045);
    burbuja(l[0] + 0.02, l[1] + 0.05, l[2] * 0.35, l[3] * 0.3, i, NEG, 0.03);
  });
  trazo([[7.3, 1.75], [7.42, 2.0], [7.5, 1.72], [7.62, 1.95], [7.7, 1.62], [7.85, 1.85], [7.95, 1.5]], 0.04, NEG);
  trazo([[7.4, 1.5], [7.6, 1.62], [7.78, 1.35], [8.0, 1.42]], 0.035, NEG);
  trazo([[5.7, 0.7], [6.2, 0.78]], 0.035, NEG);
  trazo([[5.95, 0.98], [5.95, 0.25]], 0.035, NEG);
  trazo([[5.68, 0.32], [5.95, 0.7], [6.2, 0.32]], 0.035, NEG);
  burbuja(6.42, 0.62, 0.2, 0.2, 0, NEG, 0.03);
  trazo([[7.05, 0.4], [7.15, 0.9], [7.2, 0.6], [7.4, 0.65], [7.35, 0.35], [7.45, 0.95]], 0.045, AZ);
  trazo([[7.55, 0.45], [7.65, 0.95], [7.85, 0.85], [7.65, 0.65], [7.95, 0.4], [8.1, 0.9], [8.25, 0.5]], 0.045, AZ);
  trazo([[3.65, 0.3], [3.85, 0.6], [3.95, 0.3], [4.15, 0.62], [4.3, 0.28], [4.5, 0.6], [4.65, 0.32], [4.95, 0.55], [5.2, 0.3]], 0.07, TEAL);
  trazo([[4.3, 0.8], [4.5, 1.0], [4.65, 0.78], [4.8, 0.95]], 0.06, 0x5fa3b5);
  trazo([[3.8, 1.0], [3.95, 1.2], [4.05, 1.0], [4.2, 1.18]], 0.025, NEG);
  trazo([[3.75, 1.7], [3.9, 1.85], [4.0, 1.65]], 0.025, NEG);

  // ---------- formwork joints on the side slabs ----------
  for (const y of [1.35, 2.7, 4.05]) {
    pano('izq', 0, D, y, y + 0.025, X0 - 0.006, 'liso', JUNTA);
    pano('der', 0, D, y, y + 0.025, X1 + 0.006, 'liso', JUNTA);
  }
  for (const z of [1.3, 2.62]) {
    pano('izq', z, z + 0.025, 0, H, X0 - 0.006, 'liso', JUNTA);
    pano('der', z, z + 0.025, 0, H, X1 + 0.006, 'liso', JUNTA);
  }

  // ---------- left walkway canopy ----------
  caja(0.02, X0, 2.4, 2.72, 2.5, D, 'concreto', 0x8f8d85);
  pano('frente', 0.02, X0, 2.4, 2.46, 2.494, 'liso', 0x5d5c57);
  caja(0.75, 0.93, 0, 2.4, 2.65, 2.85, 'metal', OSC);
  caja(1.1, 1.28, 0, 2.4, 3.6, 3.8, 'metal', OSC);

  // ---------- right gated entrance ----------
  const R = 11.8;
  caja(X1, R, 2.4, 2.72, 2.3, D, 'concreto', 0x8f8d85);
  pano('frente', X1, R, 2.4, 2.46, 2.294, 'liso', 0x5d5c57);
  caja(X1, X1 + 0.14, 0, 2.4, 2.45, 2.6, 'metal', OSC);
  caja(R - 0.3, R - 0.12, 0, 2.4, 2.45, 2.65, 'metal', OSC);
  caja(R - 0.3, R - 0.12, 0, 2.4, 3.7, 3.9, 'metal', OSC);
  caja(10.2, 10.3, 0, 2.4, 2.47, 2.57, 'metal', OSC);
  caja(X1, R - 0.12, 0, 0.1, 2.47, 2.57, 'metal', OSC);
  caja(X1, R - 0.12, 1.15, 1.21, 2.49, 2.55, 'metal', OSC);
  for (let x = X1 + 0.28; x < R - 0.35; x += 0.16)
    caja(x, x + 0.025, 0.1, 2.4, 2.505, 2.53, 'metal', 0x44474b);
  for (let z = 2.8; z < 3.7; z += 0.16)
    caja(R - 0.22, R - 0.195, 0, 2.4, z, z + 0.025, 'metal', 0x44474b);
  caja(X1, R - 0.3, 0, 2.4, 3.8, 3.9, 'concreto', 0x6d6c67);

  // ---------- rear face of the tall box ----------
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * w;
    ventana('fondo', a + 0.03, a + w - 0.03, 2.95, 4.95, D - 0.2,
      {vidrio: 0x85847a, marco: 0xa9a89f, grosor: 0.04, saliente: 0.04});
  }

  // ---------- low rear volume over the stair ----------
  const bx1 = 6.85, zf = 7.9;
  caja(X0, bx1, 0, 2.6, D - 0.2, zf, 'concreto', HOR);
  caja(X0 - 0.08, bx1 + 0.03, 2.6, 2.78, D, zf + 0.06, 'concreto', 0x85837b);
  techo(X0 + 0.1, bx1 - 0.1, D + 0.05, zf - 0.1, 2.788, 'concreto', 0x6f6e69);
  for (const z of [5.25, 6.6]) {
    pano('izq', z, z + 0.025, 0, 2.6, X0 - 0.006, 'liso', JUNTA);
    pano('der', z, z + 0.025, 0, 2.6, bx1 + 0.006, 'liso', JUNTA);
  }
  pano('fondo', 4.3, 5.75, 0, 2.2, zf + 0.012, 'metal', 0x4a4d50);
  caja(5.01, 5.04, 0, 2.2, zf, zf + 0.04, 'metal', 0x2c2e31);
}
