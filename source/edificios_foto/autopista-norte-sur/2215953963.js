export const medidas = { ancho: 10, fondo: 14.5, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdad3, SUCIO = 0xb9b5aa, GRIS = 0xa9adb0, TEJA = 0xa8452f, TEJA2 = 0x8c3626;
  const X0 = 0.8, X1 = 10, F = 0.6, Z1 = 1.1, B = 14.0;

  // ---------- Massing ----------
  caja(X0, X1, 0, 3.7, Z1, B, 'concreto', 0xc9c5bb);
  // front wall, built around the openings so that they are really recessed
  caja(X0, 0.92, 0, 3.1, F, Z1, 'liso', BLANCO);
  caja(5.15, 5.6, 0, 3.1, F, Z1, 'liso', BLANCO);
  caja(7.5, X1, 0, 3.1, F, Z1, 'liso', BLANCO);
  caja(5.6, 7.5, 2.95, 3.1, F, Z1, 'liso', BLANCO);
  caja(X0, X1, 3.1, 4.1, F, Z1, 'liso', BLANCO);
  // side and back parapets
  caja(X0, X0 + 0.15, 3.7, 4.1, Z1, B, 'ladrillo', 0x9a5f47);
  caja(X1 - 0.15, X1, 3.7, 4.1, Z1, B, 'liso', SUCIO);
  caja(X0 + 0.15, X1 - 0.15, 3.7, 3.85, B - 0.15, B, 'concreto', 0xb5b0a5);

  // ---------- Roof: corrugated sheets falling to the back ----------
  inclinado(X0 + 0.15, X1 - 0.15, 4.02, Z1, 3.75, B - 0.15, 'concreto', 0x8f8f8a);
  for (let i = 0; i < 29; i++) {
    const x = X0 + 0.3 + i * 0.305;
    cuad([x, 4.025, Z1], [x + 0.06, 4.065, Z1], [x + 0.06, 3.795, B - 0.15], [x, 3.755, B - 0.15], 'concreto', 0x9d9d97);
    cuad([x + 0.06, 4.065, Z1], [x + 0.12, 4.025, Z1], [x + 0.12, 3.755, B - 0.15], [x + 0.06, 3.795, B - 0.15], 'concreto', 0x7d7d78);
  }

  // ---------- Clay tile coping over the facade ----------
  const T0 = 1.12, T1 = 9.55, nT = 32, paso = (T1 - T0) / nT;
  caja(T0, T1, 4.1, 4.2, 0.42, Z1, 'liso', TEJA2);
  caja(T0, T1, 4.2, 4.38, 0.8, Z1, 'liso', TEJA2);
  inclinado(T0, T1, 4.13, 0.32, 4.43, 0.98, 'liso', TEJA2);
  cuad([T0, 4.13, 0.32], [T1, 4.13, 0.32], [T1, 4.1, 0.6], [T0, 4.1, 0.6], 'liso', TEJA2);
  for (const x of [T0, T1]) {
    cuad([x, 4.1, 0.42], [x, 4.13, 0.32], [x, 4.43, 0.98], [x, 4.1, 1.0], 'liso', TEJA2);
  }
  for (let i = 0; i < nT; i++) {
    const a = T0 + i * paso + 0.02, b = a + paso - 0.05;
    const m1 = a + (b - a) * 0.28, m2 = a + (b - a) * 0.72;
    const c = i % 5 === 2 ? 0xb95a41 : (i % 3 === 0 ? 0x9c3d2a : TEJA);
    const y0 = 4.13, y1 = 4.43, h = 0.08, za = 0.29, zb = 0.98;
    cuad([a, y0, za], [m1, y0 + h, za], [m1, y1 + h, zb], [a, y1, zb], 'liso', c);
    cuad([m1, y0 + h, za], [m2, y0 + h, za], [m2, y1 + h, zb], [m1, y1 + h, zb], 'liso', c);
    cuad([m2, y0 + h, za], [b, y0, za], [b, y1, zb], [m2, y1 + h, zb], 'liso', c);
    cuad([a, y0, za], [b, y0, za], [m2, y0 + h, za], [m1, y0 + h, za], 'liso', 0x6e2a1e);
  }
  caja(T0, T1, 4.38, 4.52, 0.94, Z1, 'liso', TEJA);

  // ---------- Shop sign: Jacuzzis de la Roca ----------
  const S0 = 0.86, S1 = 5.67;
  caja(S0, S1, 3.08, 4.04, 0.48, F, 'metal', 0x24396b);
  pano('frente', S0, S1, 3.08, 4.04, 0.474, 'liso', 0x2b4a86);
  pano('frente', S0, S1, 3.08, 3.26, 0.47, 'liso', 0x15233f);
  aviso('frente', 2.0, 5.6, 3.48, 4.0, 0.466, 'JACUZZIS DE LA ROCA', {fondo: 0x2b4a86, tinta: 0xdfeaf7});
  aviso('frente', 0.95, 5.6, 3.27, 3.46, 0.466, 'Jacuzzis - Tinas - Saunas - Turcos - Mantenimiento Accesorios y Equipos', {fondo: 0x2b4a86, tinta: 0xf0e9a0});
  aviso('frente', 0.95, 5.6, 3.09, 3.25, 0.464, '313 440 5978   www.jacuzzisytinas.com   jacuzzis.la roca', {fondo: 0x15233f, tinta: 0xffffff});
  // water-drop logo
  const gota = (cx, cy, r, col, z) => {
    cuad([cx, cy + r * 1.7, z], [cx + r * 0.8, cy + r * 0.3, z], [cx, cy, z], [cx - r * 0.8, cy + r * 0.3, z], 'liso', col);
    cuad([cx - r * 0.8, cy + r * 0.3, z], [cx + r * 0.8, cy + r * 0.3, z], [cx + r * 0.45, cy - r * 0.6, z], [cx - r * 0.45, cy - r * 0.6, z], 'liso', col);
  };
  gota(1.3, 3.65, 0.17, 0x9cc4e8, 0.465);
  gota(1.58, 3.61, 0.13, 0xd3e6f5, 0.462);
  gota(1.07, 3.6, 0.1, 0x6fa3d6, 0.462);

  // ---------- Recessed glazed shopfront ----------
  const V = Z1 - 0.02;
  pano('frente', 0.92, 5.15, 0, 3.1, V, 'liso', 0x33373a);
  techo(0.92, 5.15, F, Z1, 0.03, 'concreto', 0x8d8a83);
  ventana('frente', 0.95, 2.05, 0.08, 3.05, V - 0.02, {vidrio: 0x27323a, marco: 0xc4c8ca, grosor: 0.06});
  ventana('frente', 2.05, 3.45, 0.08, 2.5, V - 0.02, {vidrio: 0x2b373f, marco: 0xc4c8ca, grosor: 0.05});
  ventana('frente', 3.45, 4.35, 0.05, 2.5, V - 0.02, {vidrio: 0x35434b, marco: 0xc4c8ca, grosor: 0.05});
  ventana('frente', 4.35, 5.12, 0.05, 2.5, V - 0.02, {vidrio: 0x27323a, marco: 0xc4c8ca, grosor: 0.05});
  ventana('frente', 2.05, 5.12, 2.5, 3.05, V - 0.02, {vidrio: 0x202a31, marco: 0xc4c8ca, grosor: 0.05, nx: 3});
  // vertical door pulls
  caja(4.18, 4.22, 0.85, 1.75, 0.96, V, 'metal', 0xd5d8da);
  caja(4.48, 4.52, 0.85, 1.75, 0.96, V, 'metal', 0xd5d8da);

  // white folding security gates, gathered at each side
  const reja = (a, b, n) => {
    const z0 = 0.66, z1 = 0.7;
    for (const y of [0.05, 0.95, 1.95, 3.03]) caja(a, b, y, y + 0.05, z0, z1, 'metal', 0xe2e3e0);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.03) * i / n;
      caja(x, x + 0.03, 0, 3.1, z0 - 0.01, z1 + 0.01, 'metal', 0xe2e3e0);
    }
  };
  reja(0.92, 1.68, 8);
  reja(4.6, 5.15, 6);
  // solid lower plates of the gates
  caja(0.92, 1.68, 0.08, 0.5, 0.67, 0.69, 'metal', 0xd3d4d0);
  caja(4.6, 5.15, 0.08, 0.5, 0.67, 0.69, 'metal', 0xd3d4d0);
  // rolling-door guide under the sign
  caja(0.92, 5.15, 2.98, 3.1, 0.72, 0.86, 'metal', 0x9b9fa1);

  // ---------- Grey double metal door ----------
  const D = 0.74;
  caja(5.6, 7.5, 0, 2.95, D, Z1, 'metal', GRIS);
  caja(5.6, 5.68, 0, 2.95, 0.64, D, 'metal', 0x92979a);
  caja(7.42, 7.5, 0, 2.95, 0.64, D, 'metal', 0x92979a);
  caja(5.68, 7.42, 2.87, 2.95, 0.64, D, 'metal', 0x92979a);
  for (let h = 0; h < 2; h++) {
    const a = 5.7 + h * 0.86, b = a + 0.84;
    caja(a, b, 0.05, 0.13, 0.71, D, 'metal', 0xb7bbbd);
    caja(a, b, 2.76, 2.85, 0.71, D, 'metal', 0xb7bbbd);
    caja(a, b, 1.3, 1.38, 0.71, D, 'metal', 0xb7bbbd);
    for (let i = 0; i <= 5; i++) {
      const x = a + i * 0.162;
      caja(x, x + 0.03, 0.05, 2.85, 0.715, D, 'metal', 0xb9bdbf);
    }
  }
  pano('frente', 6.545, 6.56, 0.05, 2.85, 0.708, 'liso', 0x4d5154);
  caja(6.4, 6.52, 1.42, 1.62, 0.67, D, 'metal', 0x5d6163);
  // house number plate
  caja(6.42, 6.82, 2.98, 3.09, 0.58, F, 'liso', 0x3d4344);
  pano('frente', 6.45, 6.79, 3.0, 3.07, 0.576, 'liso', 0xe5e5df);

  // ---------- Painted wall: wear, vent, graffiti ----------
  const W = 0.59;
  pano('frente', 7.52, X1, 0, 0.16, W, 'concreto', 0xa5a198);
  pano('frente', 5.15, 5.6, 0, 0.2, W, 'concreto', 0xa5a198);
  const mancha = (x, y, w, h, col) => cuad([x, y + h * 0.3, W], [x + w * 0.4, y, W], [x + w, y + h * 0.45, W], [x + w * 0.65, y + h, W], 'concreto', col);
  mancha(8.95, 0.7, 0.85, 0.5, 0xb39b7c);
  mancha(9.3, 0.55, 0.5, 0.4, 0xa38f76);
  mancha(7.6, 0.15, 0.5, 0.3, 0xbdb7a9);
  mancha(9.1, 3.3, 0.7, 0.35, 0xc6c2b7);
  mancha(7.0, 3.35, 0.9, 0.25, 0xcbc7bd);
  mancha(5.9, 3.7, 0.8, 0.25, 0xc9c5ba);
  // damp streaks below the tiles
  for (let i = 0; i < 12; i++) {
    const x = 5.9 + i * 0.33, l = 0.15 + ((i * 7) % 5) * 0.07;
    pano('frente', x, x + 0.05, 4.1 - l, 4.1, 0.594, 'liso', 0xc2beb3);
  }
  // right edge joint
  pano('frente', 9.93, X1, 0, 4.1, 0.588, 'liso', 0xb0aca2);

  // vent grille
  caja(9.18, 9.72, 0.14, 0.54, 0.57, F, 'metal', 0x77726a);
  pano('frente', 9.23, 9.67, 0.18, 0.5, 0.566, 'liso', 0x1d1d1d);
  for (let i = 1; i < 6; i++) pano('frente', 9.23 + i * 0.073, 9.245 + i * 0.073, 0.18, 0.5, 0.562, 'metal', 0x8b867d);
  for (let i = 1; i < 4; i++) pano('frente', 9.23, 9.67, 0.18 + i * 0.08, 0.195 + i * 0.08, 0.56, 'metal', 0x8b867d);

  // graffiti: polylines traced with thin strokes
  const G = 0.582;
  const trazo = (pts, g) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya] = pts[i], [xb, yb] = pts[i + 1];
      const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([xa + nx, ya + ny, G], [xb + nx, yb + ny, G], [xb - nx, yb - ny, G], [xa - nx, ya - ny, G], 'liso', 0x1c1c1e);
    }
  };
  // upper tag
  trazo([[8.05, 3.45], [7.7, 3.3], [7.75, 3.05], [8.0, 3.1], [7.7, 2.9], [7.95, 2.75]], 0.045);
  trazo([[8.1, 3.4], [8.15, 2.95], [8.35, 2.9], [8.4, 3.35]], 0.045);
  trazo([[8.45, 2.85], [8.5, 3.35], [8.75, 2.9], [8.8, 3.4]], 0.045);
  trazo([[8.9, 3.45], [8.92, 2.95], [9.25, 2.9]], 0.045);
  trazo([[7.65, 3.15], [8.5, 3.02], [9.6, 3.12]], 0.03);
  trazo([[7.75, 2.85], [8.3, 2.55], [8.55, 2.3], [8.45, 2.75], [9.5, 2.95]], 0.03);
  const esp = [];
  for (let i = 0; i <= 18; i++) {
    const t = i * 0.55, r = 0.38 - i * 0.017;
    esp.push([8.95 + Math.cos(t) * r, 2.55 + Math.sin(t) * r]);
  }
  trazo(esp, 0.03);
  trazo([[8.6, 2.6], [8.45, 2.25]], 0.03);
  // lower tag
  trazo([[7.75, 1.85], [7.72, 1.45], [7.95, 1.4], [8.1, 1.8]], 0.05);
  trazo([[8.0, 1.62], [8.3, 1.65]], 0.045);
  trazo([[8.3, 1.88], [8.2, 1.35]], 0.05);
  trazo([[8.7, 1.8], [8.42, 1.75], [8.45, 1.55], [8.7, 1.5], [8.65, 1.3], [8.35, 1.32]], 0.05);
  trazo([[8.85, 1.75], [8.82, 1.35], [9.1, 1.4], [9.08, 1.7], [8.85, 1.75]], 0.045);
  trazo([[7.65, 1.3], [8.4, 1.22], [9.2, 1.32]], 0.03);

  // ---------- Party walls ----------
  pano('izq', Z1, B, 0, 3.7, X0 - 0.005, 'ladrillo', 0x9a5f47);
  pano('der', Z1, B, 0, 3.7, X1 - 0.001 + 0.001, 'concreto', 0xbdb8ac);

  // ---------- Back facade (inferred) ----------
  ventana('fondo', 1.6, 3.4, 1.1, 2.5, B, {vidrio: 0x3a474e, marco: 0xa9adb0, nx: 3});
  ventana('fondo', 7.2, 9.0, 1.1, 2.5, B, {vidrio: 0x3a474e, marco: 0xa9adb0, nx: 3});
  pano('fondo', 4.7, 5.7, 0, 2.2, B + 0.01, 'metal', 0x868b8d);
}
