export const medidas = { ancho: 10.0, fondo: 24.3, alto: 10.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x7dbad3, AZUL2 = 0x71aec8, AZULOSC = 0x5c98b2;
  const MARRON = 0x35272a, NEGRO = 0x29272a, OXIDO = 0x7b4b36, POSTE = 0x70443a;
  const CREMA = 0xcfc6b4, BLANCO = 0xdeddd8, VID = 0x46505a, VIDOSC = 0x262b30;
  const ACERO = 0xb9bdc0, GRIS = 0x8b8a86;

  // ---------- Main two-storey volume ----------
  const F = 4.2;   // front face of the projecting blue bands
  const R = 4.38;  // recessed window plane
  const B = 23.95; // back
  caja(0, 10, 0, 6.95, R, B, 'liso', AZUL2);
  techo(0.2, 9.8, R + 0.2, B - 0.2, 6.97, 'concreto', GRIS);

  // Front relief: sill band, piers, tall parapet band
  caja(0, 10, 0, 4.55, F, R, 'liso', AZUL);
  caja(0, 10, 6.22, 7.6, F - 0.06, R + 0.12, 'liso', AZUL);
  caja(0, 0.85, 4.55, 6.22, F + 0.03, R, 'liso', AZUL);
  caja(3.9, 4.55, 4.55, 6.22, F + 0.03, R, 'liso', AZUL);
  caja(8.4, 10, 4.55, 6.22, F + 0.03, R, 'liso', AZUL);
  caja(0, 7.9, 7.6, 7.64, F - 0.08, R + 0.14, 'liso', 0x8fc5da);

  // Raised blocks at both ends of the parapet
  caja(0, 1.5, 6.95, 8.3, F + 0.2, 5.6, 'liso', AZUL);
  caja(7.9, 10, 6.22, 8.6, F - 0.09, 6.0, 'liso', AZUL);
  caja(7.87, 7.92, 6.6, 7.7, F - 0.1, F, 'liso', AZULOSC);

  // Side and rear parapets
  caja(0, 0.2, 6.95, 7.4, R, B, 'liso', AZUL2);
  caja(9.8, 10, 6.95, 7.4, R, B, 'liso', AZUL2);
  caja(0, 10, 6.95, 7.4, B - 0.2, B, 'liso', AZUL2);

  // ---------- Upper windows ----------
  ventana('frente', 0.87, 1.2, 4.57, 6.2, R, {vidrio: VIDOSC, marco: BLANCO, grosor: 0.06});
  ventana('frente', 1.2, 3.88, 4.57, 6.2, R, {vidrio: VID, marco: 0xa9aaa6, grosor: 0.05});
  ventana('frente', 4.57, 7.88, 4.57, 6.2, R, {vidrio: VID, marco: 0xc4c4bf, grosor: 0.05});
  ventana('frente', 7.88, 8.38, 4.57, 6.2, R, {vidrio: VIDOSC, marco: 0x8d8783, grosor: 0.05});
  caja(7.84, 7.92, 4.57, 6.2, R - 0.09, R, 'liso', BLANCO);
  caja(4.62, 7.84, 6.0, 6.15, R - 0.04, R, 'liso', 0xaebac0);
  caja(0.85, 3.9, 4.52, 4.57, F - 0.03, R, 'liso', 0x8fc5da);
  caja(4.55, 8.4, 4.52, 4.57, F - 0.03, R, 'liso', 0x8fc5da);

  // Sign
  aviso('frente', 1.3, 4.35, 6.68, 7.12, F - 0.075, 'ANTONINA CANAL', {fondo: AZUL, tinta: 0x2b3036});

  // Blue horizontal pipes and downpipe
  caja(7.3, 9.95, 6.5, 6.57, F - 0.19, F - 0.05, 'liso', AZUL2);
  caja(7.45, 9.95, 6.38, 6.44, F - 0.16, F - 0.05, 'liso', AZULOSC);
  caja(8.75, 8.82, 3.4, 6.4, F - 0.08, F + 0.04, 'liso', AZULOSC);
  // Camera on the left pier
  caja(0.3, 0.42, 5.95, 6.05, F - 0.15, F + 0.04, 'liso', 0xe6e6e2);
  caja(0.31, 0.41, 5.83, 5.95, F - 0.14, F - 0.04, 'liso', NEGRO);

  // ---------- Galvanised extraction duct ----------
  const dx0 = 9.05, dx1 = 9.65, dz0 = 3.55, dz1 = 4.12;
  caja(9.22, 9.48, 3.4, 4.0, 3.7, 3.98, 'metal', ACERO);
  const a = [[9.22, 3.7], [9.48, 3.7], [9.48, 3.98], [9.22, 3.98]];
  const b = [[dx0, dz0], [dx1, dz0], [dx1, dz1], [dx0, dz1]];
  for (let i = 0; i < 4; i++) {
    const k = (i + 1) % 4;
    cuad([a[i][0], 3.95, a[i][1]], [a[k][0], 3.95, a[k][1]], [b[k][0], 4.35, b[k][1]], [b[i][0], 4.35, b[i][1]], 'metal', 0xa2a6a9);
  }
  caja(dx0, dx1, 4.35, 9.85, dz0, dz1, 'metal', ACERO);
  for (const y of [4.35, 5.4, 6.9, 8.3, 9.45]) {
    caja(dx0 - 0.03, dx1 + 0.03, y, y + 0.06, dz0 - 0.03, dz1 + 0.03, 'metal', y > 8 ? 0x3b3d40 : 0x8f9396);
  }
  caja(9.2, 9.5, 4.6, 8.4, dz1 - 0.02, F + 0.05, 'metal', 0x777b7e);
  // Round turbine cap
  const cx = 9.35, cz = 3.83, N = 12;
  const perfil = [[9.85, 0.27], [9.98, 0.29], [10.05, 0.38], [10.22, 0.38], [10.36, 0.26], [10.43, 0.05]];
  for (let j = 0; j < perfil.length - 1; j++) {
    for (let i = 0; i < N; i++) {
      const t0 = i / N * Math.PI * 2, t1 = (i + 1) / N * Math.PI * 2;
      const [y0, r0] = perfil[j], [y1, r1] = perfil[j + 1];
      cuad([cx + r0 * Math.cos(t0), y0, cz + r0 * Math.sin(t0)],
           [cx + r0 * Math.cos(t1), y0, cz + r0 * Math.sin(t1)],
           [cx + r1 * Math.cos(t1), y1, cz + r1 * Math.sin(t1)],
           [cx + r1 * Math.cos(t0), y1, cz + r1 * Math.sin(t0)],
           'metal', i % 2 ? 0xc6cacc : 0xa4a8ab);
    }
  }

  // ---------- Front terrace ----------
  const T = 0.6; // terrace front
  // Floor and cream plinth
  caja(3.05, 9.95, 0, 0.25, T, F, 'concreto', CREMA);
  caja(0.02, 3.05, 0, 0.25, 3.56, F, 'concreto', CREMA);
  for (let x = 4.0; x < 8.1; x += 1.0) caja(x, x + 0.015, 0.02, 0.24, T - 0.008, T + 0.01, 'liso', 0x9b9283);

  // Corten planters
  const macX = (x0, x1, z0, z1, n) => {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) caja(x0 + i * w + 0.015, x0 + (i + 1) * w - 0.015, 0.25, 0.95, z0, z1, 'metal', i % 2 ? OXIDO : 0x85533b);
  };
  const macZ = (x0, x1, z0, z1, n) => {
    const w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) caja(x0, x1, 0.25, 0.95, z0 + i * w + 0.015, z0 + (i + 1) * w - 0.015, 'metal', i % 2 ? OXIDO : 0x85533b);
  };
  macX(3.12, 9.88, T + 0.08, T + 0.55, 5);
  macX(0.1, 3.0, 3.62, 4.18, 2);
  macZ(9.4, 9.88, T + 0.57, 4.15, 3);
  macZ(3.12, 3.55, T + 0.57, 4.15, 3);

  // Hedge: solid core with irregular leafy lumps
  const verdes = [0x33452a, 0x3e5230, 0x2a3a24, 0x4a5f38, 0x36492c];
  const seto = (eje, u0, u1, p, dir, fondo) => {
    const q0 = Math.min(p, p + dir * fondo), q1 = Math.max(p, p + dir * fondo);
    if (eje === 'x') caja(u0, u1, 0.93, 1.95, q0, q1, 'concreto', 0x2f4027);
    else caja(q0, q1, 0.93, 1.95, u0, u1, 'concreto', 0x2f4027);
    const n = Math.round((u1 - u0) / 0.24), w = (u1 - u0) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 5; j++) {
      const h = (i * 37 + j * 53 + i * j * 11) % 17;
      const s = 0.02 + h * 0.004;
      const y0 = 0.94 + j * 0.21, y1 = y0 + 0.17 + (j === 4 ? h * 0.012 : 0.02);
      const c = verdes[(h + i) % 5];
      const f0 = Math.min(p - dir * s, p + dir * 0.18), f1 = Math.max(p - dir * s, p + dir * 0.18);
      const m0 = u0 + i * w + 0.01, m1 = u0 + (i + 1) * w - 0.01;
      if (eje === 'x') caja(m0, m1, y0, y1, f0, f1, 'concreto', c);
      else caja(f0, f1, y0, y1, m0, m1, 'concreto', c);
    }
  };
  seto('x', 3.15, 9.85, T + 0.13, 1, 0.4);
  seto('x', 0.12, 2.98, 3.68, 1, 0.45);
  seto('z', T + 0.55, 4.1, 9.84, -1, 0.4);
  seto('z', T + 0.55, 4.1, 3.18, 1, 0.35);

  // Glazing above the hedge
  const vg = {vidrio: 0x2b2a2c, marco: NEGRO, grosor: 0.035, saliente: 0.03};
  const G = T + 0.26;
  const cortes = [3.12, 4.0, 5.5, 7.1, 8.75, 9.88];
  for (let i = 0; i < cortes.length - 1; i++) ventana('frente', cortes[i], cortes[i + 1], 1.9, 2.75, G, vg);
  ventana('frente', 0.1, 3.0, 1.9, 2.75, 3.8, {vidrio: 0x2b2a2c, marco: NEGRO, grosor: 0.035, saliente: 0.03, nx: 2});
  ventana('der', G, 4.18, 1.9, 2.75, 9.72, {vidrio: 0x2b2a2c, marco: NEGRO, grosor: 0.035, saliente: 0.03, nx: 3});
  ventana('izq', G, 4.18, 1.9, 2.75, 3.3, {vidrio: 0x2b2a2c, marco: NEGRO, grosor: 0.035, saliente: 0.03, nx: 3});

  // Onigiri outline on the glass
  const on = [[7.28, 2.16], [7.72, 2.16], [7.8, 2.27], [7.6, 2.61], [7.5, 2.67], [7.4, 2.61], [7.2, 2.27]];
  const linea = (p, q) => {
    const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.009, ny = dx / l * 0.009, z = G - 0.012;
    cuad([p[0] + nx, p[1] + ny, z], [q[0] + nx, q[1] + ny, z], [q[0] - nx, q[1] - ny, z], [p[0] - nx, p[1] - ny, z], 'liso', 0xb9b5ae);
  };
  for (let i = 0; i < on.length; i++) linea(on[i], on[(i + 1) % on.length]);
  linea([7.4, 2.16], [7.4, 2.34]);
  linea([7.4, 2.34], [7.6, 2.34]);
  linea([7.6, 2.34], [7.6, 2.16]);

  // Posts
  caja(3.05, 3.15, 0, 3.35, T, T + 0.1, 'metal', NEGRO);
  caja(3.95, 4.07, 0, 3.35, T - 0.03, T + 0.1, 'metal', 0x3a302d);
  caja(8.68, 8.84, 0, 3.0, T - 0.02, T + 0.13, 'metal', POSTE);
  caja(9.87, 9.95, 0, 3.35, T, T + 0.08, 'metal', NEGRO);
  caja(9.87, 9.95, 0, 3.35, 4.1, 4.2, 'metal', NEGRO);
  caja(0.02, 0.14, 0, 3.0, 3.56, 3.68, 'metal', POSTE);
  for (const x of [5.5, 7.1]) caja(x - 0.012, x + 0.012, 0.25, 2.75, T, T + 0.03, 'metal', NEGRO);

  // Brown fascia and thin dark roof
  caja(3.05, 9.95, 2.7, 3.36, T - 0.04, T + 0.06, 'liso', MARRON);
  caja(9.85, 9.95, 2.7, 3.36, T, F, 'liso', MARRON);
  caja(3.05, 3.15, 2.7, 3.36, T, F, 'liso', MARRON);
  caja(0.02, 3.1, 2.7, 3.36, 3.54, 3.64, 'liso', MARRON);
  caja(3.02, 9.99, 3.36, 3.43, T - 0.16, F + 0.05, 'metal', NEGRO);
  caja(0.01, 3.05, 3.36, 3.43, 3.51, F + 0.05, 'metal', NEGRO);
  for (let x = 3.4; x < 9.9; x += 1.05) caja(x, x + 0.05, 3.42, 3.48, T - 0.12, F, 'metal', 0x454348);
  for (const x of [0.4, 1.45, 2.5]) caja(x, x + 0.05, 3.42, 3.48, 3.54, F, 'metal', 0x454348);

  // Cream flower logo, on the front fascia and on the right side
  const flor = (pt) => {
    for (let i = 0; i < 8; i++) {
      const t = i / 8 * Math.PI * 2 + 0.2, c = Math.cos(t), s = Math.sin(t);
      const P = (r, w) => pt(r * c - w * s, r * s + w * c);
      cuad(P(0.11, 0), P(0.17, 0.045), P(0.23, 0.045), P(0.29, 0), 'liso', 0xe4dcc4);
      cuad(P(0.11, 0), P(0.17, -0.045), P(0.23, -0.045), P(0.29, 0), 'liso', 0xe4dcc4);
    }
  };
  flor((u, v) => [9.45, 3.03, T - 0.05].map((k, i) => k + (i === 0 ? u : i === 1 ? v : 0)));
  flor((u, v) => [9.96, 3.03 + v, 2.3 + u]);

  // Large rust-coloured box at the right front corner
  caja(8.1, 9.93, 0, 0.6, 0.34, T + 0.1, 'metal', 0x84452f);
  caja(8.07, 9.96, 0.6, 0.66, 0.32, T + 0.1, 'metal', 0x965540);

  // ---------- Roof elements ----------
  caja(6.7, 9.4, 6.95, 8.3, 9.0, 12.2, 'liso', 0xc9b588);
  caja(6.6, 9.5, 8.3, 8.42, 8.9, 12.3, 'concreto', 0x8a8378);
  ventana('frente', 7.2, 8.6, 7.4, 8.05, 9.0, {vidrio: VID, marco: 0x55585a, nx: 2});
  caja(5.95, 6.7, 6.95, 7.75, 10.0, 11.2, 'metal', 0x9fa3a5);
  for (let i = 0; i < 2; i++) {
    const z = 14.2 + i * 3.6;
    caja(2.2, 5.0, 6.95, 7.2, z, z + 1.9, 'concreto', 0xa5a29b);
    techo(2.3, 4.9, z + 0.1, z + 1.8, 7.22, 'vidrio', 0x6d7e88);
  }
  caja(7.4, 8.6, 6.95, 7.7, 15.5, 16.4, 'metal', 0xb5b8b9);
  // TV antenna
  caja(7.18, 7.21, 8.4, 9.35, 9.4, 9.43, 'metal', 0x55585a);
  caja(6.85, 7.55, 9.25, 9.28, 9.4, 9.43, 'metal', 0x55585a);
  for (let i = 0; i < 5; i++) caja(6.88 + i * 0.15, 6.9 + i * 0.15, 9.14, 9.39, 9.4, 9.43, 'metal', 0x55585a);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.6, 9.4, 4.2, 6.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.4, margenY: 0.15});
  ventana('fondo', 0.9, 3.6, 1.0, 2.6, B, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 6.2, 9.0, 1.0, 2.6, B, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(4.4, 5.4, 0, 2.3, B - 0.05, B + 0.05, 'metal', 0x4b4f52);
  caja(0, 10, 3.3, 3.45, B - 0.05, B + 0.04, 'liso', AZUL);
}
