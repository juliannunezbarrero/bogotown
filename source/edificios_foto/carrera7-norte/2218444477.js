export const medidas = { ancho: 8.0, fondo: 18.4, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x4468ae, NEGRO = 0x24232a, GRIS = 0x9ea4b2, BLANCO = 0xd6d7da;
  const MARRON = 0x5a3c33, PARDO = 0x75675a, LADR = 0x9c5a42, BEIGE = 0xb9ae93;
  const AMAR = 0xd8d432, PANEL = 0x1d1e23, CREMA = 0xcfc3b0;
  const ZB = 18.3;

  // ---------- LEFT: yard, gate and rear shed ----------
  caja(0, 2.9, 0, 0.05, 0.05, 6.2, 'concreto', 0x8d8a84);
  caja(0, 0.15, 0, 3.0, 0.3, 6.2, 'liso', 0xc9cacb);
  caja(0, 2.9, 0, 3.1, 6, ZB, 'liso', 0xc4c5c6);
  pano('frente', 0.5, 2.5, 0.05, 2.5, 5.97, 'metal', 0x4a4b4f);
  // lean-to roof over the yard with pale beams
  inclinado(0, 2.9, 3.3, 3.6, 3.62, 6.3, 'metal', 0x6a6864);
  caja(0, 2.9, 3.12, 3.3, 3.6, 3.72, 'metal', 0xcac5b8);
  caja(0, 0.12, 3.0, 3.3, 3.6, 6.2, 'metal', 0xcac5b8);
  caja(2.78, 2.9, 3.0, 3.3, 3.6, 6.2, 'metal', 0xcac5b8);
  for (let i = 0; i < 4; i++) {
    const x = 0.12 + i * 0.68;
    cuad([x, 3.14, 3.59], [x + 0.08, 3.14, 3.59], [x + 0.62, 3.3, 3.59], [x + 0.54, 3.3, 3.59], 'metal', 0xcac5b8);
  }
  caja(0, 2.9, 3.1, 3.62, 6.2, 6.35, 'liso', 0xc4c5c6);
  inclinado(0, 2.9, 3.62, 6.3, 3.15, ZB, 'metal', 0x92928e);
  caja(0.9, 1.5, 3.1, 4.1, 7, 7.6, 'liso', 0x25262a); // water tank

  // blue pillars
  for (const [a, b] of [[0, 0.27], [2.65, 2.9]]) {
    caja(a, b, 0, 3.6, 0, 0.35, 'concreto', AZUL);
    caja(a, b, 3.6, 3.76, 0.02, 0.33, 'ladrillo', 0x8c6f60);
  }
  // black ribbed gate, two leaves
  caja(0.27, 2.65, 0.04, 3.36, 0.16, 0.22, 'metal', NEGRO);
  for (let i = 0; i <= 22; i++) {
    const x = 0.29 + i * 0.105;
    caja(x, x + 0.04, 0.08, 3.34, 0.125, 0.165, 'metal', 0x302e36);
  }
  for (const y of [0.05, 1.22, 2.28, 3.28]) caja(0.27, 2.65, y, y + 0.08, 0.1, 0.17, 'metal', 0x2b2930);
  for (const x of [0.27, 0.8, 1.36, 1.46, 2.02, 2.58]) caja(x, x + 0.07, 0.05, 3.36, 0.1, 0.17, 'metal', 0x2b2930);
  pano('frente', 1.425, 1.465, 0.05, 3.36, 0.095, 'metal', 0x0e0e11);
  caja(1.62, 1.95, 1.12, 1.17, 0.06, 0.13, 'metal', 0x55535a);
  // lattice beam above the gate
  caja(0, 2.9, 3.74, 3.78, 0.14, 0.2, 'metal', 0x1d1c1f);
  caja(0, 2.9, 3.88, 3.92, 0.14, 0.2, 'metal', 0x1d1c1f);
  for (let i = 0; i < 14; i++) {
    const x = 0.02 + i * 0.204, u = i % 2 ? 3.9 : 3.76, v = i % 2 ? 3.76 : 3.9;
    cuad([x, u - 0.012, 0.17], [x + 0.204, v - 0.012, 0.17], [x + 0.204, v + 0.012, 0.17], [x, u + 0.012, 0.17], 'metal', 0x1d1c1f);
  }
  // antenna mast and service pipe
  caja(2.76, 2.79, 3.7, 5.85, 0.2, 0.23, 'metal', 0x57585a);
  caja(3.06, 3.11, 3.4, 4.35, 0.3, 0.35, 'metal', 0x3a3b3e);
  caja(2.76, 3.11, 4.31, 4.36, 0.2, 0.35, 'metal', 0x3a3b3e);

  // ---------- GROUND FLOOR SHOP ----------
  caja(2.9, 8, 0, 3.4, 0.42, ZB, 'concreto', 0xb4b5b8);
  caja(2.9, 4.4, 0, 3.5, 0, 0.42, 'liso', GRIS);
  caja(4.4, 6.05, 2.08, 3.5, 0, 0.42, 'liso', GRIS);
  caja(6.05, 7.22, 0, 3.5, 0, 0.42, 'liso', GRIS);
  caja(7.22, 8, 0, 3.5, 0, 0.42, 'liso', BLANCO);
  caja(2.9, 8, 3.5, 3.55, -0.05, 0.44, 'concreto', 0x85868a);
  // recessed glazed entrance
  caja(4.4, 6.05, 0, 0.06, 0.02, 0.42, 'concreto', 0x77716a);
  ventana('frente', 4.44, 6.01, 0.06, 2.06, 0.41, {vidrio: 0x262b30, marco: 0x4c4e53, grosor: 0.06, nx: 3, ny: 1});
  caja(4.35, 4.41, 0, 2.12, -0.03, 0.1, 'metal', 0x55575d);
  caja(6.04, 6.1, 0, 2.12, -0.03, 0.1, 'metal', 0x55575d);
  caja(4.35, 6.1, 2.07, 2.13, -0.03, 0.1, 'metal', 0x55575d);
  // yellow poster at the doorway
  caja(4.42, 4.64, 0.75, 1.8, 0.1, 0.13, 'liso', 0xb9c72f);
  pano('frente', 4.44, 4.62, 1.15, 1.6, 0.09, 'liso', PANEL);
  aviso('frente', 5.2, 5.5, 2.16, 2.27, -0.02, '155-75', {fondo: 0x35564f, tinta: 0xffffff});

  // main sign
  caja(2.92, 6.6, 2.33, 3.28, -0.09, 0, 'metal', PANEL);
  aviso('frente', 3.62, 5.68, 3.04, 3.23, -0.1, 'ASETRANS COLOMBIA', {fondo: PANEL, tinta: 0xf2f2f2});
  aviso('frente', 3.75, 5.55, 2.96, 3.03, -0.1, 'EFECTIVIDAD A SU SERVICIO', {fondo: PANEL, tinta: 0xa9aaac});
  const serv = ['· TRASPASOS', '· IMPRONTAS', '· EXAMEN MÉDICO', '· ASESORÍAS EN TRÁNSITO', '· CURSOS DE CONDUCCIÓN'];
  for (let i = 0; i < 5; i++)
    aviso('frente', 4.05, 5.3, 2.84 - i * 0.098, 2.93 - i * 0.098, -0.1, serv[i], {fondo: PANEL, tinta: 0xe9e9e9});
  // Asetrans yellow logo
  cuad([3.0, 2.88, -0.1], [3.36, 2.86, -0.1], [3.42, 3.08, -0.1], [3.1, 3.1, -0.1], 'liso', AMAR);
  cuad([3.16, 3.06, -0.102], [3.46, 3.03, -0.102], [3.5, 3.19, -0.102], [3.2, 3.2, -0.102], 'liso', AMAR);
  cuad([3.12, 2.985, -0.104], [3.42, 2.965, -0.104], [3.42, 2.98, -0.104], [3.12, 3.0, -0.104], 'liso', PANEL);
  cuad([3.24, 2.87, -0.104], [3.255, 2.87, -0.104], [3.31, 3.18, -0.104], [3.295, 3.18, -0.104], 'liso', PANEL);
  aviso('frente', 3.02, 3.5, 2.74, 2.83, -0.1, 'ASETRANS', {fondo: PANEL, tinta: 0xffffff});
  aviso('frente', 3.02, 3.55, 2.63, 2.71, -0.1, '312 5404976', {fondo: PANEL, tinta: 0xffffff});
  aviso('frente', 3.02, 3.55, 2.54, 2.62, -0.1, '314 4185376', {fondo: PANEL, tinta: 0xffffff});
  aviso('frente', 2.98, 3.9, 2.38, 2.5, -0.1, 'carrera 7 # 155 - 75', {fondo: PANEL, tinta: 0xffffff});
  // Moviltramites logo
  pano('frente', 5.76, 6.55, 3.03, 3.22, -0.1, 'liso', 0xc3c43c);
  for (let i = 0; i < 3; i++) pano('frente', 5.86 + i * 0.25, 5.96 + i * 0.25, 3.08, 3.17, -0.104, 'liso', 0xf0efdc);
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, b = (i + 1) * Math.PI / 8, cx = 6.17, cy = 2.79;
    const q = (t, r) => [cx + Math.cos(t) * r, cy + Math.sin(t) * r, -0.102];
    cuad(q(a, 0.155), q(b, 0.155), q(b, 0.19), q(a, 0.19), 'liso', AMAR);
  }
  cuad([6.0, 2.8, -0.103], [6.08, 2.7, -0.103], [6.26, 2.7, -0.103], [6.34, 2.8, -0.103], 'liso', AMAR);
  aviso('frente', 5.8, 6.55, 2.42, 2.57, -0.104, 'MOVILTRAMITES', {fondo: PANEL, tinta: AMAR});

  // vertical banners beside the entrance
  const vertical = (x0, x1, y0, y1, z, txt) => {
    const h = (y1 - y0) / txt.length;
    for (let i = 0; i < txt.length; i++)
      aviso('frente', x0, x1, y1 - (i + 1) * h, y1 - i * h, z, txt[i], {fondo: PANEL, tinta: 0xf0f0f0});
  };
  caja(3.74, 4.02, 0.72, 2.07, -0.1, 0, 'liso', PANEL);
  vertical(3.8, 3.96, 0.85, 1.85, -0.11, 'TRASPASOS');
  pano('frente', 3.76, 4.0, 1.9, 2.03, -0.11, 'liso', AMAR);
  caja(6.5, 6.84, 0.22, 2.1, -0.14, 0, 'liso', PANEL);
  vertical(6.53, 6.66, 0.7, 1.65, -0.15, 'EXAMEN');
  vertical(6.68, 6.81, 0.7, 1.65, -0.15, 'MÉDICO');
  pano('frente', 6.56, 6.78, 1.78, 1.98, -0.15, 'liso', AMAR);
  pano('frente', 6.56, 6.78, 0.3, 0.5, -0.15, 'liso', AMAR);

  // standing banner by the pillar
  caja(2.55, 3.28, 0, 1.86, -0.12, 0, 'liso', PANEL);
  aviso('frente', 2.6, 3.23, 1.46, 1.57, -0.13, 'MOVILTRAMITES', {fondo: PANEL, tinta: 0xf0f0f0});
  cuad([2.78, 1.68, -0.13], [2.86, 1.6, -0.13], [2.98, 1.6, -0.13], [3.06, 1.68, -0.13], 'liso', AMAR);
  cuad([2.84, 1.7, -0.13], [3.0, 1.7, -0.13], [2.97, 1.78, -0.13], [2.87, 1.78, -0.13], 'liso', AMAR);
  const lin = ['Traspasos', 'Licencias', 'de Conducción', 'Asesorías', 'en Tránsito', 'Exámenes', 'Médicos'];
  const ly = [1.28, 1.08, 0.95, 0.77, 0.64, 0.46, 0.33];
  for (let i = 0; i < 7; i++)
    aviso('frente', 2.62, 3.21, ly[i], ly[i] + 0.12, -0.13, lin[i], {fondo: PANEL, tinta: AMAR});
  // white rail, meter box and vent
  caja(2.6, 3.4, 1.93, 1.97, -0.08, -0.04, 'metal', 0xe2e2e2);
  caja(3.36, 3.4, 0, 1.97, -0.08, 0, 'metal', 0xe2e2e2);
  for (let i = 0; i < 6; i++) caja(2.62 + i * 0.13, 2.64 + i * 0.13, 1.84, 1.95, -0.08, -0.04, 'metal', 0xe2e2e2);
  caja(3.44, 3.65, 1.12, 1.92, -0.07, 0, 'metal', 0x9b9d9c);
  pano('frente', 3.49, 3.6, 1.62, 1.8, -0.075, 'vidrio', 0x3a4246);
  pano('frente', 3.49, 3.6, 1.25, 1.42, -0.075, 'vidrio', 0x3a4246);
  pano('frente', 3.44, 3.64, 0.28, 0.6, -0.01, 'metal', 0x34363a);
  for (let i = 0; i < 4; i++) pano('frente', 3.44, 3.64, 0.32 + i * 0.075, 0.345 + i * 0.075, -0.015, 'metal', 0xd0d0d0);

  // white strip: garage door and rental sign
  caja(7.36, 8, 0.02, 2.1, -0.03, 0, 'metal', 0xc3c4c6);
  for (let i = 0; i < 5; i++) caja(7.41 + i * 0.12, 7.5 + i * 0.12, 0.08, 1.68, -0.05, -0.03, 'metal', 0xdedfe0);
  ventana('frente', 7.41, 7.96, 1.74, 2.05, -0.03, {vidrio: 0x4b5257, marco: 0xd5d6d7, grosor: 0.035, saliente: 0.03});
  for (let i = 1; i < 6; i++) {
    const t = i * Math.PI / 6, cx = 7.685, x = cx + Math.cos(t) * 0.25, y = 1.77 + Math.sin(t) * 0.24;
    cuad([cx - 0.008, 1.77, -0.05], [cx + 0.008, 1.77, -0.05], [x + 0.008, y, -0.05], [x - 0.008, y, -0.05], 'metal', 0xdedfe0);
  }
  caja(7.29, 7.97, 2.27, 2.95, -0.02, 0, 'liso', 0xd9d04c);
  aviso('frente', 7.31, 7.95, 2.72, 2.93, -0.03, 'ARRIENDO', {fondo: 0xd9d04c, tinta: 0xc23a35});
  aviso('frente', 7.31, 7.95, 2.5, 2.7, -0.03, '321 2737102', {fondo: 0xd9d04c, tinta: 0x1c1c1c});
  aviso('frente', 7.31, 7.95, 2.29, 2.49, -0.03, '(601) 6532047', {fondo: 0xd9d04c, tinta: 0x1c1c1c});

  // white corrugated canopy on top of the wall
  caja(4.2, 6.15, 3.5, 3.62, 0.05, 0.4, 'metal', 0x8a8a88);
  for (let i = 0; i < 28; i++) {
    const x = 4.1 + i * 0.077, u = i % 2 ? 0.05 : 0, v = i % 2 ? 0 : 0.05;
    cuad([x, 3.5 + u, -0.45], [x + 0.077, 3.5 + v, -0.45], [x + 0.077, 3.74 + v, 0.55], [x, 3.74 + u, 0.55], 'liso', i % 2 ? 0xe4e4e0 : 0xcfcfca);
  }
  // wire fence along the parapet
  for (const x of [3.3, 6.5, 7.2, 7.94]) caja(x, x + 0.025, 3.5, 3.9, 0.3, 0.325, 'metal', 0x6e6e6e);
  for (const y of [3.68, 3.86]) caja(6.5, 7.96, y, y + 0.012, 0.305, 0.317, 'metal', 0x7c7c7c);

  // ---------- SET-BACK UPPER LEVEL ----------
  const X0 = 3.7, Z0 = 2.5, Z1 = 10;
  caja(X0, 8, 3.4, 4.5, Z0, Z1, 'concreto', PARDO);
  caja(X0 - 0.1, 8, 4.5, 4.66, Z0 - 0.2, Z1, 'concreto', 0x51463f);
  ventana('frente', 6.55, 7.75, 3.72, 4.2, Z0, {vidrio: 0x22272b, marco: 0x4a4038, nx: 3});
  ventana('frente', 5.75, 6.3, 3.72, 4.2, Z0, {vidrio: 0x9aa09c, marco: 0x8b8071, nx: 2});
  ventana('frente', 4.2, 5.3, 3.72, 4.2, Z0, {vidrio: 0x30363a, marco: 0x4a4038, nx: 3});
  ventana('izq', 4.2, 5.4, 3.65, 4.25, X0, {vidrio: 0x30363a, marco: 0x4a4038, nx: 2});
  ventana('izq', 7, 8.2, 3.65, 4.25, X0, {vidrio: 0x30363a, marco: 0x4a4038, nx: 2});

  // brick piers
  const pier = (x, z, h) => {
    caja(x, x + 0.24, 4.66, h, z, z + 0.24, 'ladrillo', LADR);
    caja(x - 0.02, x + 0.26, h, h + 0.05, z - 0.02, z + 0.26, 'ladrillo', 0xa9674c);
  };
  pier(3.78, Z0, 5.42);
  pier(6.35, Z0, 5.54);
  pier(7.74, Z0, 5.42);
  pier(3.78, 6, 5.42);
  pier(3.78, Z1 - 0.26, 5.42);

  // open breeze-block parapet
  const calado = (cara, a0, a1, p) => {
    const n = Math.max(1, Math.round((a1 - a0) / 0.23)), w = (a1 - a0) / n, y0 = 4.66, h = 0.23;
    const bar = (a, b, c, d) => cara === 'frente'
      ? caja(a, b, c, d, p, p + 0.09, 'concreto', BEIGE)
      : caja(p, p + 0.09, c, d, a, b, 'concreto', BEIGE);
    const P = (a, y) => cara === 'frente' ? [a, y, p + 0.03] : [p + 0.03, y, a];
    for (let j = 0; j <= 3; j++) bar(a0, a1, y0 + j * h, y0 + j * h + 0.035);
    for (let i = 0; i <= n; i++) {
      const c = a0 + i * w;
      bar(Math.max(a0, c - 0.017), Math.min(a1, c + 0.017), y0, y0 + 3 * h);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const cx = a0 + (i + 0.5) * w, cy = y0 + (j + 0.5) * h + 0.017;
      const R = [[w / 2, 0], [0, h / 2], [-w / 2, 0], [0, -h / 2]];
      for (let k = 0; k < 4; k++) {
        const a = R[k], b = R[(k + 1) % 4], s = 0.62;
        cuad(P(cx + a[0], cy + a[1]), P(cx + b[0], cy + b[1]), P(cx + b[0] * s, cy + b[1] * s), P(cx + a[0] * s, cy + a[1] * s), 'concreto', 0xc6bb9f);
      }
    }
  };
  calado('frente', 4.02, 6.35, Z0 + 0.06);
  calado('frente', 6.59, 7.74, Z0 + 0.06);
  calado('izq', Z0 + 0.24, 6, 3.84);
  calado('izq', 6.24, Z1 - 0.26, 3.84);
  // back and right-hand walls of the terrace
  caja(4.02, 8, 4.66, 5.4, Z1 - 0.16, Z1, 'ladrillo', LADR);
  caja(7.86, 8, 4.66, 5.4, Z0 + 0.24, Z1, 'ladrillo', LADR);

  // rental banner
  caja(4.0, 5.94, 4.68, 5.4, Z0 - 0.04, Z0 + 0.07, 'liso', 0xe8e8e8);
  aviso('frente', 4.02, 4.66, 5.06, 5.38, Z0 - 0.05, 'ARRIENDO', {fondo: 0xc93440, tinta: 0xffffff});
  aviso('frente', 4.66, 5.28, 5.06, 5.38, Z0 - 0.05, 'BODEGA', {fondo: 0xe0d63e, tinta: 0x1a1a1a});
  aviso('frente', 5.28, 5.92, 5.06, 5.38, Z0 - 0.05, 'DE 470 M2', {fondo: 0xc93440, tinta: 0xffffff});
  aviso('frente', 4.02, 5.92, 4.7, 5.05, Z0 - 0.05, 'INFO. 311 527 60 77', {fondo: 0xeeeeee, tinta: 0x17171a});

  // posts, beams and corrugated terrace roof
  const RZ0 = 2.05, RZ1 = 10.2, yR = z => 6.62 - (z - RZ0) * 0.035;
  for (const z of [Z0 + 0.09, 6.1, Z1 - 0.15])
    for (const x of [3.87, 5.1, 6.44, 7.86]) caja(x, x + 0.07, 4.66, yR(z) - 0.03, z, z + 0.07, 'metal', MARRON);
  for (const z of [Z0 + 0.09, 4.3, 6.1, 8, Z1 - 0.15])
    caja(3.65, 8, yR(z) - 0.17, yR(z) - 0.04, z, z + 0.07, 'metal', 0x4b332d);
  for (const x of [3.87, 5.1, 6.44, 7.86])
    cuad([x, yR(RZ0) - 0.12, RZ0], [x, yR(RZ1) - 0.12, RZ1], [x, yR(RZ1), RZ1], [x, yR(RZ0), RZ0], 'metal', 0x4b332d);
  const nR = 44, wR = (8 - 3.6) / nR;
  for (let i = 0; i < nR; i++) {
    const x = 3.6 + i * wR, u = i % 2 ? 0.05 : 0, v = i % 2 ? 0 : 0.05;
    cuad([x, yR(RZ0) + u, RZ0], [x + wR, yR(RZ0) + v, RZ0], [x + wR, yR(RZ1) + v, RZ1], [x, yR(RZ1) + u, RZ1], 'metal', i % 2 ? 0x77716d : 0x67625f);
  }
  caja(3.55, 8, 6.5, 6.7, RZ0 - 0.06, RZ0 + 0.02, 'metal', 0x6b4438);
  caja(3.55, 8, 6.46, 6.51, RZ0 - 0.12, RZ0 + 0.04, 'metal', 0x4b332d);
  cuad([3.59, yR(RZ0) - 0.12, RZ0], [3.59, yR(RZ1) - 0.12, RZ1], [3.59, yR(RZ1) + 0.07, RZ1], [3.59, yR(RZ0) + 0.07, RZ0], 'metal', 0x6b4438);
  caja(3.55, 8, yR(RZ1) - 0.12, yR(RZ1) + 0.06, RZ1 - 0.03, RZ1 + 0.03, 'metal', 0x6b4438);
  // downpipes
  caja(3.63, 3.71, 4.6, 6.5, 2.32, 2.4, 'liso', CREMA);
  caja(7.84, 7.93, 4.72, 6.5, 2.34, 2.43, 'liso', CREMA);
  caja(7.55, 7.93, 4.66, 4.75, 2.34, 2.43, 'liso', CREMA);

  // ---------- REAR WAREHOUSE ROOF AND BACK ----------
  caja(2.9, 8, 3.4, 3.55, ZB - 0.15, ZB, 'concreto', 0xa3a3a2);
  caja(2.9, 3.05, 3.4, 3.55, 0.42, ZB, 'concreto', 0xa3a3a2);
  caja(7.86, 8, 3.4, 3.9, Z1, ZB, 'concreto', 0xa3a3a2);
  for (let i = 0; i < 24; i++) {
    const w = 4.81 / 24, x = 3.05 + i * w, u = i % 2 ? 0.05 : 0, v = i % 2 ? 0 : 0.05;
    cuad([x, 3.8 + u, Z1], [x + w, 3.8 + v, Z1], [x + w, 3.44 + v, ZB - 0.15], [x, 3.44 + u, ZB - 0.15], 'concreto', i % 2 ? 0x9b9a95 : 0x8b8a86);
  }
  caja(3.05, 7.86, 3.4, 3.8, Z1, Z1 + 0.1, 'concreto', 0xa3a3a2);
  rejilla(3.3, 7.7, 1.5, 2.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x3c464c, marco: 0x55575a, nx: 3, ny: 2});
  }, {margenX: 0.25, margenY: 0.1});
  pano('fondo', 1.0, 1.95, 0, 2.1, ZB + 0.02, 'metal', 0x4b4d52);
}
