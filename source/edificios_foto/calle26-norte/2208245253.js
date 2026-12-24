export const medidas = { ancho: 28, fondo: 2.9, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x292b2d, PILAR = 0x1f2123, CORN = 0x3b3c3b, LOSA = 0x64625d;
  const MALLA = 0x92958f, MARCO = 0x54575a, HIERRO = 0x514a40;
  const BANNER = 0x35344a, BLANCO = 0xd9dade, H = 3.0, F = 0.15;
  const HM = 2.8, XM = 24.3;
  const zb = x => 2.9 - 0.6 * x / 28;

  // polyline drawn as flat strokes on a plane facing the street
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      if (l < 0.001) continue;
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', color);
    }
  };
  const arco = (cx, cy, rx, ry, g0, g1, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      r.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return r;
  };

  // ---------- main volumes ----------
  caja(0, XM, 0, H, F, 2.3, 'concreto', NEGRO);
  caja(XM, 28, 0, HM, 0.06, 2.3, 'liso', 0x202225);
  // oblique back strip following the lot
  const zx = zb(XM);
  cuad([0, 0, 2.9], [XM, 0, zx], [XM, H, zx], [0, H, 2.9], 'concreto', 0x55544f);
  cuad([XM, 0, zx], [28, 0, 2.3], [28, HM, 2.3], [XM, HM, zx], 'concreto', 0x55544f);
  cuad([0, 0, 2.3], [0, 0, 2.9], [0, H, 2.9], [0, H, 2.3], 'concreto', NEGRO);
  cuad([XM, HM, 2.3], [XM, HM, zx], [XM, H, zx], [XM, H, 2.3], 'concreto', NEGRO);
  cuad([0, H, 2.3], [XM, H, 2.3], [XM, H, zx], [0, H, 2.9], 'concreto', LOSA);
  cuad([XM, HM, 2.3], [28, HM, 2.3], [28, HM, 2.3], [XM, HM, zx], 'concreto', LOSA);
  techo(0, XM, F, 2.3, H + 0.01, 'concreto', LOSA);
  // slab edge, lintel and plinth
  caja(0, XM, 2.82, H + 0.03, -0.08, 0.3, 'concreto', CORN);
  caja(0, XM, 2.6, 2.82, 0.04, F, 'concreto', 0x303232);
  caja(0, XM, 0, 0.32, 0.06, F, 'concreto', 0x343534);
  caja(XM, 28, HM - 0.07, HM + 0.02, 0.02, 0.16, 'metal', 0x353638);

  // ---------- bays ----------
  const ejes = [0, 1.9, 5.1, 8.3, 11.5, 14.7, 17.9, 21.1, 24.3];
  for (let i = 0; i < ejes.length; i++) {
    const a = i === 0 ? 0 : ejes[i] - 0.13;
    caja(a, a + 0.26, 0, 2.82, 0, F, 'concreto', PILAR);
  }
  for (let i = 0; i < 8; i++) {
    if (i === 5) continue;
    const a = ejes[i] + (i === 0 ? 0.3 : 0.2), b = ejes[i + 1] - 0.2;
    ventana('frente', a, b, 0.52, 2.46, F, {
      vidrio: i > 5 ? 0x8b9091 : MALLA, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: i === 0 ? 3 : 5, ny: 1
    });
    caja(a - 0.03, b + 0.03, 0.44, 0.53, 0.03, F, 'concreto', 0x3d3f3f);
  }

  // blue parking banner
  caja(2.12, 4.88, 0.55, 2.5, 0.05, F, 'liso', 0x4b568f);
  trazo([[2.5, 1.12], [2.5, 2.2]], 0.2, 0.035, BLANCO);
  trazo([[2.5, 2.12], [2.85, 2.12], [3.05, 1.97], [3.05, 1.77], [2.85, 1.62], [2.5, 1.62]], 0.17, 0.034, BLANCO);
  trazo([[2.27, 0.98], [3.32, 0.98], [3.32, 2.36], [2.27, 2.36], [2.27, 0.98]], 0.04, 0.033, BLANCO);
  aviso('frente', 2.3, 4.7, 0.62, 0.88, 0.035, 'CARGA Y SERVICIO', {fondo: 0x4b568f, tinta: 0xe4e6ee});

  // aeroplane pictogram
  const avion = (cx, cy, s, z, c) => {
    const q = (p) => cuad(...p.map(v => [cx + v[0] * s, cy + v[1] * s, z]), 'liso', c);
    q([[-0.07, -0.42], [0.07, -0.42], [0.07, 0.38], [-0.07, 0.38]]);
    q([[-0.07, 0.38], [0.07, 0.38], [0.02, 0.48], [-0.02, 0.48]]);
    q([[-0.06, 0.16], [-0.06, -0.06], [-0.45, -0.2], [-0.45, -0.1]]);
    q([[0.06, 0.16], [0.06, -0.06], [0.45, -0.2], [0.45, -0.1]]);
    q([[-0.05, -0.26], [-0.05, -0.38], [-0.2, -0.46], [-0.2, -0.38]]);
    q([[0.05, -0.26], [0.05, -0.38], [0.2, -0.46], [0.2, -0.38]]);
  };
  avion(4.08, 1.68, 1.15, 0.035, BLANCO);

  // taxi sign over the mesh
  caja(5.7, 7.35, 1.3, 2.4, 0.06, F, 'liso', 0xc9cbca);
  aviso('frente', 5.78, 7.27, 1.55, 2.05, 0.045, 'TAXISTA', {fondo: 0xc9cbca, tinta: 0x2b2c30});
  trazo([[5.9, 2.1], [6.15, 2.3], [6.9, 2.3], [7.15, 2.1]], 0.05, 0.045, 0x2b2c30);
  trazo([[5.85, 1.45], [7.2, 1.45]], 0.05, 0.045, 0x2b2c30);

  // yellow notice
  caja(11.72, 12.75, 0.56, 2.44, 0.06, F, 'liso', 0xaaa062);
  for (let k = 0; k < 6; k++) {
    const y = 2.2 - k * 0.24, r = 0.32 + (k % 3) * 0.05;
    trazo([[12.23 - r, y], [12.23 + r, y]], k === 0 ? 0.12 : 0.05, 0.045, 0x5e5936);
  }

  // ---------- graffiti ----------
  const G = 0x747b7e, zg = 0.13;
  trazo(arco(15.4, 1.5, 0.42, 0.75, 20, 340, 14), 0.06, zg, G);
  trazo(arco(15.42, 1.5, 0.2, 0.45, 40, 320, 10), 0.04, zg, G);
  trazo([[15.95, 2.25], [15.88, 1.1], [16.1, 0.75], [16.4, 0.9], [16.45, 2.2]], 0.06, zg, G);
  trazo([[16.15, 2.1], [16.12, 1.2], [16.25, 1.15], [16.27, 2.1]], 0.04, zg, G);
  trazo(arco(17.05, 1.85, 0.4, 0.42, -60, 250, 11), 0.06, zg, G);
  trazo(arco(17.1, 1.03, 0.45, 0.45, -230, 110, 12), 0.06, zg, G);
  trazo([[14.95, 0.55], [15.6, 0.45], [16.4, 0.55], [17.6, 0.43]], 0.04, zg, G);
  // small tags on the two right-hand panels
  const zt = 0.075;
  trazo([[19.6, 1.8], [19.9, 2.05], [20.0, 1.75], [20.25, 2.0], [20.35, 1.7], [20.65, 1.98]], 0.035, zt, 0x97605c);
  trazo([[19.8, 1.45], [20.4, 1.5]], 0.03, zt, 0x97605c);
  for (let k = 0; k < 7; k++) {
    const x = 21.5 + k * 0.34;
    trazo([[x, 0.8], [x + 0.08, 1.25 + (k % 2) * 0.15], [x + 0.2, 0.85], [x + 0.3, 1.15]], 0.03, zt, 0x5a5d62);
  }
  trazo([[22.0, 1.9], [22.4, 2.1], [22.7, 1.8], [23.1, 2.0]], 0.03, zt, 0x5f7f9c);

  // black wall on the right: panel joints and murals
  for (let k = 1; k < 4; k++) pano('frente', XM + k * 0.93, XM + k * 0.93 + 0.025, 0, HM - 0.07, 0.05, 'liso', 0x34373a);
  const W = 0xb9c0c3, zw = 0.035;
  trazo([[24.6, 1.6], [24.65, 2.5], [24.9, 2.05], [25.15, 2.6], [25.2, 2.05], [25.6, 2.2], [25.3, 1.75], [25.4, 1.45], [24.95, 1.6], [24.6, 1.6]], 0.065, zw, W);
  cuad([24.75, 1.72, 0.04], [25.2, 1.72, 0.04], [25.15, 2.1, 0.04], [24.75, 2.15, 0.04], 'liso', 0x7d878b);
  trazo([[24.75, 1.35], [25.0, 1.5], [25.2, 1.25], [25.45, 1.35]], 0.05, zw, W);
  cuad([25.85, 0.75, 0.042], [26.5, 0.65, 0.042], [26.8, 1.8, 0.042], [25.7, 1.8, 0.042], 'liso', 0x415960);
  cuad([25.7, 1.8, 0.042], [26.8, 1.8, 0.042], [26.55, 2.12, 0.042], [25.95, 2.12, 0.042], 'liso', 0x415960);
  trazo([[25.85, 0.75], [25.7, 1.25], [25.6, 1.8], [25.95, 2.14], [26.55, 2.14], [26.88, 1.8], [26.7, 1.2], [26.5, 0.65], [25.85, 0.75]], 0.06, zw, 0x91a6ac);
  trazo(arco(26.2, 1.45, 0.28, 0.35, 0, 300, 9), 0.045, zw, 0x91a6ac);
  for (let k = 0; k < 3; k++) {
    trazo(arco(27.15 + k * 0.25, 1.0 + k * 0.42, 0.24, 0.3, 0, 360, 10), 0.05, zw, W);
  }
  trazo([[26.95, 0.5], [27.25, 0.75], [27.4, 0.5], [27.7, 0.9], [27.85, 0.55]], 0.05, zw, W);
  trazo([[27.05, 1.9], [27.3, 2.3], [27.5, 2.1], [27.85, 2.45]], 0.055, zw, W);

  // ---------- roof-deck railing ----------
  const yB = H, yT = H + 1.12;
  const nP = 17;
  for (let i = 0; i <= nP; i++) {
    const x = (XM - 0.06) * i / nP;
    caja(x, x + 0.06, yB, yT, 0.08, 0.14, 'metal', HIERRO);
  }
  caja(0, XM, yT - 0.05, yT, 0.075, 0.145, 'metal', HIERRO);
  caja(0, XM, yB + 0.56, yB + 0.6, 0.085, 0.135, 'metal', HIERRO);
  // razor-wire loops
  for (let k = 0; k < 40; k++) {
    trazo(arco(0.4 + k * 0.6, yB, 0.34, 0.58, 0, 180, 7), 0.02, 0.11, 0x77756e);
  }
  baranda('izq', 0.14, 2.3, yB, 0.05, {alto: 1.12, color: HIERRO, cada: 0.7});
  baranda('der', 0.14, 2.25, yB, XM - 0.05, {alto: 1.12, color: HIERRO, cada: 0.7});
  baranda('fondo', 0, XM, yB, 2.25, {alto: 1.12, color: HIERRO, cada: 1.4});
  // tall post at the junction and short railing over the black wall
  caja(XM - 0.05, XM + 0.05, HM, 4.6, 0.07, 0.17, 'metal', 0x2d2d2c);
  baranda('frente', XM + 0.05, 26.1, HM, 0.12, {alto: 1.2, color: HIERRO, cada: 0.6});

  // ---------- rooftop billboard ----------
  const X1 = 14.1, b0 = 4.3, b1 = 7.0, zp = 1.2;
  caja(0, X1, b0, b1, zp, zp + 0.12, 'liso', BANNER);
  for (let i = 0; i <= 5; i++) {
    const x = (X1 - 0.12) * i / 5;
    caja(x, x + 0.12, H, 7.1, zp + 0.12, zp + 0.24, 'metal', 0x38383a);
    cuad([x + 0.02, H, 2.2], [x + 0.1, H, 2.2], [x + 0.1, 6.2, zp + 0.22], [x + 0.02, 6.2, zp + 0.22], 'metal', 0x38383a);
  }
  for (const y of [b0 + 0.2, 5.6, b1 - 0.2]) caja(0, X1, y, y + 0.08, zp + 0.12, zp + 0.2, 'metal', 0x444446);
  caja(X1 - 0.07, X1, b0 - 0.05, 7.1, zp - 0.04, zp + 0.14, 'metal', 0x2c2c2e);
  // hazard stripes along both edges
  const z1 = zp - 0.02;
  pano('frente', 0, X1 - 0.07, b1 - 0.2, b1, zp - 0.01, 'liso', 0x1f1f24);
  pano('frente', 0, X1 - 0.07, b0, b0 + 0.2, zp - 0.01, 'liso', 0x1f1f24);
  for (let k = 0; k < 38; k++) {
    const x = 0.05 + k * 0.36;
    cuad([x, b1 - 0.19, z1], [x + 0.17, b1 - 0.19, z1], [x + 0.32, b1 - 0.01, z1], [x + 0.15, b1 - 0.01, z1], 'liso', 0xc4c3ba);
    cuad([x + 0.15, b0 + 0.01, z1], [x + 0.32, b0 + 0.01, z1], [x + 0.17, b0 + 0.19, z1], [x, b0 + 0.19, z1], 'liso', 0xc4c3ba);
  }
  const cuadro = (x0, x1, y0, y1) => trazo([[x0 + 0.12, y0], [x1 - 0.12, y0], [x1, y0 + 0.12], [x1, y1 - 0.12], [x1 - 0.12, y1], [x0 + 0.12, y1], [x0, y1 - 0.12], [x0, y0 + 0.12], [x0 + 0.12, y0]], 0.05, z1, BLANCO);
  cuadro(0.12, 1.5, 4.95, 6.35);
  avion(0.81, 5.65, 1.15, z1, BLANCO);
  aviso('frente', 1.7, 8.9, 4.75, 6.55, z1, 'PARQUEADERO', {fondo: BANNER, tinta: 0xe2e3e8});
  cuadro(9.1, 10.4, 4.95, 6.35);
  avion(9.75, 5.65, 1.08, z1, BLANCO);
  cuadro(10.55, 11.85, 4.95, 6.35);
  // bus pictogram
  pano('frente', 10.83, 11.57, 5.25, 6.12, z1, 'liso', BLANCO);
  pano('frente', 10.92, 11.48, 5.62, 5.98, z1 - 0.015, 'liso', BANNER);
  pano('frente', 10.9, 11.05, 5.12, 5.25, z1, 'liso', BLANCO);
  pano('frente', 11.35, 11.5, 5.12, 5.25, z1, 'liso', BLANCO);
  pano('frente', 10.91, 11.04, 5.36, 5.47, z1 - 0.015, 'liso', BANNER);
  pano('frente', 11.36, 11.49, 5.36, 5.47, z1 - 0.015, 'liso', BANNER);
  // clock and 24 HORAS
  trazo(arco(12.5, 5.65, 0.46, 0.65, 50, 330, 14), 0.07, z1, BLANCO);
  trazo([[12.5, 6.0], [12.5, 5.6], [12.75, 5.6]], 0.05, z1, BLANCO);
  aviso('frente', 12.82, 13.95, 5.55, 6.4, z1 - 0.01, '24', {fondo: BANNER, tinta: 0xe2e3e8});
  aviso('frente', 12.82, 13.95, 5.0, 5.45, z1 - 0.01, 'HORAS', {fondo: BANNER, tinta: 0xe2e3e8});
}
