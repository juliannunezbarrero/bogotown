export const medidas = { ancho: 17.7, fondo: 23.6, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9ba4ae, MURO2 = 0xb4bac0, REMATE = 0xc3c8cc, BLANCO = 0xe2e5e6;
  const REJA = 0x24262b, VIDRIO = 0x4a5963, CUBIERTA = 0x8b8f91;
  const PIEDRAS = [0x8d7c62, 0xa08c6c, 0x74695a, 0xb09c7c, 0x837561, 0x978872];
  const H = 3.3;
  const ruido = (n) => { const s = Math.sin(n * 12.9898) * 43758.5453; return s - Math.floor(s); };

  // ---------- Main massing ----------
  caja(0, 17.6, 0, 3.05, 6, 23.5, 'liso', MURO2);
  caja(5.2, 9.0, 0, H, 0.96, 6, 'liso', MURO);
  caja(9.0, 14.2, 0, H, 0.3, 6, 'liso', MURO);
  caja(14.2, 17.6, 0, 3.1, 1.96, 6, 'liso', BLANCO);

  // Covered carport behind the left arch
  caja(0, 0.2, 0, H, 2.5, 6, 'liso', MURO);
  caja(0.2, 5.2, 2.9, 3.05, 2.5, 6, 'liso', MURO2);
  caja(0.2, 5.2, 0, 0.04, 2.5, 6, 'concreto', 0x8a8986);
  ventana('frente', 0.7, 2.9, 0.9, 2.4, 6, {vidrio: VIDRIO, marco: BLANCO, nx: 3});
  ventana('frente', 3.5, 4.5, 0.05, 2.4, 6, {vidrio: VIDRIO, marco: BLANCO, ny: 2});

  // ---------- Front walls with barred, round-cornered openings ----------
  function muroArco(x0, x1, a0, a1, y0, y1, z0, z1){
    caja(x0, x1, 0, y0, z0, z1, 'liso', MURO);
    caja(x0, a0, y0, y1, z0, z1, 'liso', MURO);
    caja(a1, x1, y0, y1, z0, z1, 'liso', MURO);
    caja(x0, x1, y1, H, z0, z1, 'liso', MURO);
    const rx = 1.05, ry = 0.75, n = 8;
    const punto = (k) => {
      const t = (k / n) * Math.PI / 2;
      return [rx * (1 - Math.cos(t)), y1 - ry * (1 - Math.sin(t))];
    };
    for (const lado of [0, 1]) {
      const X = (d) => lado ? a1 - d : a0 + d;
      for (let k = 0; k < n; k++) {
        const p = punto(k), q = punto(k + 1);
        const topQ = Math.min(q[1], y1 - 0.002);
        cuad([X(p[0]), p[1], z0], [X(q[0]), topQ, z0], [X(q[0]), y1, z0], [X(p[0]), y1, z0], 'liso', MURO);
        cuad([X(p[0]), p[1], z0], [X(q[0]), topQ, z0], [X(q[0]), topQ, z1], [X(p[0]), p[1], z1], 'liso', MURO2);
      }
    }
    const alturaArco = (x) => {
      const d = Math.min(x - a0, a1 - x);
      if (d >= rx) return y1;
      const c = 1 - d / rx;
      return y1 - ry * (1 - Math.sqrt(Math.max(0, 1 - c * c)));
    };
    // sill and iron bars
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.07, y0, z0 - 0.04, z0 + 0.1, 'liso', REMATE);
    const zb = z0 + 0.07, m = Math.round((a1 - a0) / 0.17);
    for (let i = 1; i < m; i++) {
      const x = a0 + (a1 - a0) * i / m;
      caja(x - 0.02, x + 0.02, y0, alturaArco(x), zb, zb + 0.04, 'metal', REJA);
    }
    caja(a0, a1, y0 + 0.14, y0 + 0.19, zb - 0.01, zb + 0.05, 'metal', REJA);
    caja(a0, a1, y1 - 0.72, y1 - 0.67, zb - 0.01, zb + 0.05, 'metal', REJA);
  }
  muroArco(0, 5.2, 0.45, 4.75, 1.15, 2.8, 2.26, 2.5);
  muroArco(9.0, 14.2, 9.65, 13.45, 1.15, 2.8, 0.06, 0.3);
  ventana('frente', 9.67, 13.43, 1.17, 2.78, 0.3, {vidrio: 0x66747d, marco: BLANCO, nx: 4, saliente: 0.04});

  // Coping along the top of the front wall
  caja(0, 5.2, H, H + 0.08, 2.21, 2.55, 'liso', REMATE);
  caja(5.2, 9.0, H, H + 0.08, 0.91, 1.25, 'liso', REMATE);
  caja(9.0, 14.2, H, H + 0.08, 0.01, 0.35, 'liso', REMATE);

  // ---------- Irregular stone plinth ----------
  function zocalo(x0, x1, zMuro, semilla){
    const n = Math.round((x1 - x0) / 0.42), w = (x1 - x0) / n, z = zMuro - 0.035;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, b = a + w;
      const h = 0.62 + 0.2 * ruido(semilla + i);
      caja(a, b, 0, h, z, zMuro, 'concreto', 0x655c50);
      const f = 0.36 + 0.26 * ruido(semilla + i * 3 + 50);
      const filas = [[0.02, h * f - 0.015], [h * f + 0.015, h - 0.015]];
      for (let j = 0; j < 2; j++) {
        const s = semilla + i * 7 + j * 31;
        const [ya, yb] = filas[j];
        const d = (k) => 0.012 + 0.05 * ruido(s + k);
        const col = PIEDRAS[Math.floor(ruido(s + 9) * PIEDRAS.length) % PIEDRAS.length];
        cuad([a + d(1), ya + d(2) * 0.5, z - 0.008], [b - d(3), ya + d(4) * 0.5, z - 0.008],
             [b - d(5), yb - d(6) * 0.5, z - 0.008], [a + d(7), yb - d(8) * 0.5, z - 0.008], 'concreto', col);
      }
    }
  }
  zocalo(0, 5.2, 2.26, 1);
  zocalo(5.2, 9.0, 0.96, 101);
  zocalo(9.0, 14.2, 0.06, 201);

  // ---------- White entrance of the kindergarten ----------
  const ze = 1.96;
  caja(14.22, 17.6, 3.1, 3.18, 1.91, 2.3, 'liso', 0xf0f0ec);
  ventana('frente', 15.2, 16.75, 0.05, 2.45, ze, {vidrio: 0x5b6a62, marco: 0xe3c64a, grosor: 0.1, saliente: 0.05, nx: 2, ny: 2});
  caja(15.1, 16.85, 0, 0.05, 1.91, ze, 'concreto', 0x9a9892);
  // tricolour panel
  pano('frente', 14.4, 15.0, 1.75, 2.3, ze - 0.015, 'liso', 0xf2c81e);
  pano('frente', 14.4, 15.0, 1.48, 1.75, ze - 0.015, 'liso', 0x2447a0);
  pano('frente', 14.4, 15.0, 1.2, 1.48, ze - 0.015, 'liso', 0xc92f35);
  // coloured notice
  pano('frente', 16.98, 17.42, 1.3, 1.95, ze - 0.015, 'liso', 0xe6d070);
  pano('frente', 17.03, 17.37, 1.55, 1.88, ze - 0.02, 'liso', 0x5b9fc9);

  // Rainbow sign above the entrance
  const cx = 15.9, cy = 3.6;
  const bandas = [[1.0, 0.84, 0xf0ead0], [0.84, 0.68, 0xe5c65a], [0.68, 0.52, 0x8fbcd8], [0.52, 0.02, 0xf3f1e6]];
  const N = 14;
  for (const [r1, r0, col] of bandas) {
    for (let k = 0; k < N; k++) {
      const t0 = Math.PI * k / N, t1 = Math.PI * (k + 1) / N;
      cuad([cx + r1 * Math.cos(t0), cy + r1 * Math.sin(t0), 2.0],
           [cx + r1 * Math.cos(t1), cy + r1 * Math.sin(t1), 2.0],
           [cx + r0 * Math.cos(t1), cy + r0 * Math.sin(t1), 2.0],
           [cx + r0 * Math.cos(t0), cy + r0 * Math.sin(t0), 2.0], 'liso', col);
    }
  }
  for (let k = 0; k < N; k++) {
    const t0 = Math.PI * k / N, t1 = Math.PI * (k + 1) / N;
    cuad([cx + Math.cos(t0), cy + Math.sin(t0), 2.0], [cx + Math.cos(t1), cy + Math.sin(t1), 2.0],
         [cx + Math.cos(t1), cy + Math.sin(t1), 2.14], [cx + Math.cos(t0), cy + Math.sin(t0), 2.14], 'liso', 0xe8e0c0);
  }
  caja(14.6, 17.2, 3.18, 3.82, 1.97, 2.14, 'liso', 0xeadb9a);
  aviso('frente', 14.78, 17.02, 3.26, 3.78, 1.955, 'Dreams', {fondo: 0xf2e6b4, tinta: 0x2459b5});
  for (const x of [14.45, 17.15]) {
    caja(x, x + 0.2, 3.18, 4.02, 1.95, 2.15, 'liso', 0xf0ead8);
    caja(x - 0.03, x + 0.23, 4.02, 4.12, 1.93, 2.17, 'liso', 0xe3c64a);
  }

  // ---------- Perimeter parapets and flat roof ----------
  caja(0, 0.18, 3.05, H, 6, 23.5, 'liso', MURO2);
  caja(17.42, 17.6, 3.05, H, 6, 23.5, 'liso', MURO2);
  caja(0.18, 17.42, 3.05, H, 23.32, 23.5, 'liso', MURO2);
  techo(0.18, 17.42, 6, 23.32, 3.06, 'concreto', 0x85868a);
  techo(5.25, 14.15, 1.3, 6, H + 0.01, 'concreto', 0x85868a);

  // Set-back raised roof volume glimpsed over the front wall
  const ux0 = 0.6, ux1 = 13.6, uz0 = 6.8, uz1 = 19;
  caja(ux0, ux1, 3.05, 3.95, uz0, uz1, 'liso', 0xc9cdd0);
  rejilla(ux0 + 0.3, ux1 - 0.3, 3.36, 3.86, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, uz0, {vidrio: VIDRIO, marco: BLANCO, grosor: 0.05, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  caja(ux0 - 0.25, ux1 + 0.25, 3.95, 4.13, uz0 - 0.35, uz1 + 0.35, 'liso', BLANCO);
  const zc = (uz0 + uz1) / 2, r0 = uz0 - 0.3, r1 = uz1 + 0.3, yr = 4.5;
  inclinado(ux0 - 0.2, ux1 + 0.2, 4.13, r0, yr, zc, 'metal', CUBIERTA);
  inclinado(ux0 - 0.2, ux1 + 0.2, yr, zc, 4.13, r1, 'metal', CUBIERTA);
  for (const x of [ux0 - 0.2, ux1 + 0.2]) {
    cuad([x, 4.13, r0], [x, 4.13, r1], [x, yr, zc + 0.03], [x, yr, zc - 0.03], 'liso', 0xc9cdd0);
  }
  caja(ux0 - 0.2, ux1 + 0.2, yr - 0.05, yr + 0.04, zc - 0.12, zc + 0.12, 'metal', 0x777c80);

  // Skylight on the right-hand roof
  caja(14.6, 16.6, 3.05, 3.3, 9, 12, 'liso', BLANCO);
  techo(14.7, 16.5, 9.1, 11.9, 3.31, 'vidrio', 0x7d929c);

  // ---------- Rear facade (inferred) ----------
  for (const a of [1.2, 4.6, 11.2, 14.5]) {
    ventana('fondo', a, a + 1.9, 1.0, 2.4, 23.5, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  }
  ventana('fondo', 8.1, 9.6, 0.05, 2.4, 23.5, {vidrio: VIDRIO, marco: BLANCO, nx: 2, ny: 2});
}
