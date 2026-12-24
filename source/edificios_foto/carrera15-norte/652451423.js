export const medidas = { ancho: 18, fondo: 23.6, alto: 19.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e8, W2 = 0xd6d6d8, GRIS = 0x8f8f8d, MARCO = 0x4b4644, BLANCO = 0xeeeeee;
  const NEGRO = 0x1c1b1d, ROJO = 0xc3202f, ACERO = 0xa9adb0;
  const H = 13.2; // terrace level

  // ---------- Massing (H-shaped plan with two light wells) ----------
  caja(4.7, 18, 0, 3.4, 0.9, 8.9, 'liso', W);
  caja(0, 4.7, 0, 3.4, 4.2, 8.9, 'liso', W);
  caja(0, 0.25, 0, 3.4, 0.1, 4.2, 'liso', W);
  caja(0, 18, 3.4, H, 0.5, 8.9, 'liso', W);
  caja(5.6, 13, 0, 15.2, 8.8, 13.3, 'liso', W2);
  caja(0, 18, 0, H, 13.2, 23.5, 'liso', W2);

  // ---------- Main facade: projecting white bands ----------
  caja(0, 18, 3.4, 4.8, 0, 0.5, 'liso', W);
  caja(0, 18, 6.4, 7.6, 0, 0.5, 'liso', W);
  caja(0, 18, 9.1, 10.4, 0, 0.5, 'liso', W);
  caja(0, 18, 11.8, H, -0.6, 0.5, 'liso', W);

  const pisos = [[4.8, 6.4], [7.6, 9.1], [10.4, 11.8]];
  const vanos = [[0.5, 3.6], [3.95, 6.33], [6.38, 8.62], [8.8, 11.2], [11.25, 13.65], [14.0, 17.4]];
  const vidrios = [
    [0x4a4541, 0x3b3a3b, 0x453d38, 0x77664f, 0x7b694f, 0x77674f],
    [0x6b645b, 0x6b645b, 0x6b645b, 0x504a4b, 0x504a4b, 0x534d4d],
    [0x625b56, 0x57504d, 0x57504d, 0x474345, 0x474345, 0x4b4648]
  ];
  pisos.forEach(([y0, y1], f) => {
    caja(0, 0.5, y0, y1, 0.1, 0.5, 'liso', W);
    caja(17.4, 18, y0, y1, 0.1, 0.5, 'liso', W);
    caja(3.6, 3.95, y0, y1, 0.15, 0.5, 'liso', W);
    caja(13.65, 14.0, y0, y1, 0.15, 0.5, 'liso', W);
    caja(8.62, 8.8, y0, y1, 0.38, 0.5, 'metal', 0x353235);
    vanos.forEach(([a, b], i) => {
      ventana('frente', a, b, y0, y1, 0.5, { vidrio: vidrios[f][i], marco: MARCO, grosor: 0.06 });
      // slim white aluminium uprights beside the narrow sashes
      const barras = i === 0 ? [a + 0.25, b - 0.3] : i === 5 ? [a + 0.25, b - 0.25]
        : i === 2 ? [a + 0.12, b - 0.2] : [a + 0.18, b - 0.12];
      barras.forEach(x => caja(x - 0.03, x + 0.03, y0, y1, 0.41, 0.5, 'metal', BLANCO));
      // horizontal blinds on the third storey
      if (f === 1 && i < 3) {
        for (let k = 1; k < 10; k++) {
          const y = y0 + k * (y1 - y0) / 10;
          pano('frente', a + 0.3, b - 0.33, y, y + 0.035, 0.45, 'liso', 0x8d857a);
        }
      }
    });
    // sill
    caja(0.5, 17.4, y0, y0 + 0.04, 0.03, 0.5, 'metal', 0xb9b9ba);
  });
  // rental notices
  aviso('frente', 9.45, 10.5, 7.8, 8.4, 0.43, 'SE ARRIENDA', { fondo: 0xd9d3c4, tinta: 0x3a3a3a });
  aviso('frente', 12.0, 12.9, 7.85, 8.35, 0.43, 'SE ARRIENDA', { fondo: 0xc9a9a2, tinta: 0x9a2a2a });
  aviso('frente', 15.2, 16.4, 7.8, 8.4, 0.43, 'SE ARRIENDA', { fondo: 0xdedbd2, tinta: 0x3a3a3a });

  // ---------- Ground floor: piers ----------
  [[4.7, 5.15], [8.5, 8.9], [12.2, 12.6]].forEach(([a, b]) => caja(a, b, 0, 3.4, 0.6, 0.9, 'liso', W));
  caja(17.4, 18, 0, 3.4, 0.1, 0.9, 'liso', W);

  // Garage + lobby entrance (deep recess at the left)
  pano('frente', 0.25, 2.2, 0, 1.2, 4.17, 'liso', 0x161617);
  caja(0.25, 2.2, 1.2, 1.38, 4.0, 4.2, 'liso', W);
  ventana('frente', 0.3, 2.35, 1.4, 3.3, 4.2, { vidrio: 0x2b2c30, marco: NEGRO, nx: 2 });
  caja(2.4, 4.7, 0, 0.9, 2.6, 4.2, 'concreto', 0x9c9890);
  for (let k = 0; k < 5; k++) {
    caja(2.4, 4.7, 0, 0.15 * (k + 1), 1.2 + k * 0.28, 2.6, 'concreto', 0x9c9890);
  }
  ventana('frente', 2.5, 4.6, 0.9, 3.3, 4.2, { vidrio: 0x2b2c30, marco: NEGRO, nx: 3 });
  caja(2.2, 2.4, 0, 1.0, 1.0, 4.2, 'liso', W);
  baranda('izq', 1.0, 4.2, 1.0, 2.3, { alto: 0.8, color: ACERO, cada: 0.6 });
  caja(0.25, 4.7, 3.25, 3.4, 0.5, 4.2, 'liso', 0xbdbdbd);

  // Shop 1: Pan Factory
  caja(5.15, 8.5, 2.5, 3.35, 0.7, 0.9, 'liso', 0x33232a);
  aviso('frente', 5.2, 7.75, 2.55, 3.3, 0.68, 'PAN FACTORY', { fondo: 0x33232a, tinta: 0xe9dfdc });
  pano('frente', 7.72, 7.78, 2.55, 3.3, 0.67, 'liso', 0xc8553a);
  aviso('frente', 7.8, 8.45, 2.55, 3.3, 0.68, 'CAFÉ', { fondo: 0x241a1e, tinta: 0xe08040 });
  ventana('frente', 5.2, 6.1, 0, 2.5, 0.9, { vidrio: 0x3f3b39, marco: NEGRO });
  ventana('frente', 6.1, 8.45, 0, 2.5, 0.9, { vidrio: 0x242326, marco: NEGRO, nx: 3 });
  caja(6.1, 8.45, 2.05, 2.11, 0.82, 0.9, 'metal', NEGRO);

  // Shop 2: Latin Top barbers
  caja(8.9, 12.2, 2.5, 3.35, 0.7, 0.9, 'liso', 0x2b2530);
  aviso('frente', 9.5, 11.6, 2.53, 3.32, 0.68, 'Latin Top BARBERS', { fondo: 0x2b2530, tinta: 0xefeaf0 });
  for (let k = 0; k < 5; k++) { // barber-pole stripes
    const y = 2.6 + k * 0.13;
    pano('frente', 11.75, 11.92, y, y + 0.13, 0.68, 'liso', [0xf0f0f0, ROJO, 0xf0f0f0, 0x2c4a90, 0xf0f0f0][k]);
  }
  ventana('frente', 8.95, 10.9, 0, 2.5, 0.9, { vidrio: 0x232226, marco: NEGRO, nx: 2 });
  ventana('frente', 10.9, 12.15, 0, 2.5, 0.9, { vidrio: 0x2c2a30, marco: NEGRO });
  aviso('frente', 11.15, 11.95, 1.75, 2.15, 0.82, 'Barbería', { fondo: 0x1b1a20, tinta: 0xffffff });
  caja(8.95, 9.4, 0, 0.42, 0.45, 0.9, 'liso', ROJO);
  caja(11.7, 12.15, 0, 0.42, 0.45, 0.9, 'liso', ROJO);

  // Shop 3: D1
  caja(12.6, 17.4, 2.4, 3.38, 0.65, 0.9, 'liso', ROJO);
  aviso('frente', 14.55, 15.4, 2.45, 3.33, 0.63, 'D1', { fondo: 0xf4f0ee, tinta: ROJO });
  pano('frente', 12.6, 13.55, 0, 2.4, 0.87, 'liso', 0xd8d8d8);
  aviso('frente', 12.7, 13.4, 1.3, 2.1, 0.85, 'D1', { fondo: ROJO, tinta: 0xffffff });
  ventana('frente', 13.55, 15.4, 0, 2.4, 0.9, { vidrio: 0x5d666b, marco: BLANCO, nx: 2 });
  ventana('frente', 15.4, 17.35, 0, 2.4, 0.9, { vidrio: 0x566066, marco: BLANCO, nx: 2 });
  pano('frente', 13.75, 14.3, 1.1, 1.8, 0.82, 'liso', 0xe6c43a);
  pano('frente', 14.65, 15.2, 1.1, 1.8, 0.82, 'liso', 0xe6c43a);
  pano('frente', 15.6, 16.25, 1.3, 2.1, 0.82, 'liso', 0x3a62a0);
  pano('frente', 16.55, 17.2, 1.3, 2.1, 0.82, 'liso', 0xe9e5da);
  // trolley corral and striped kerb
  baranda('frente', 15.3, 17.4, 0, 0.45, { alto: 1.15, color: ACERO, cada: 0.22 });
  for (let k = 0; k < 10; k++) {
    caja(15.3 + k * 0.21, 15.3 + (k + 1) * 0.21, 0, 0.2, 0.25, 0.42, 'liso', k % 2 ? NEGRO : 0xe3b51f);
  }

  // ---------- Glazed terrace with curved translucent canopy ----------
  const perfil = [[-0.45, 14.5], [0.1, 14.88], [1.0, 15.15], [2.6, 15.3]];
  caja(0, 18, H, 15.3, 2.6, 8.9, 'liso', W2);
  pano('frente', 0, 18, H, 14.5, -0.45, 'vidrio', 0x77736f);
  caja(0, 18, H, H + 0.07, -0.5, -0.4, 'metal', 0x6d6a68);
  caja(0, 18, 14.45, 14.52, -0.52, -0.4, 'metal', 0xb8b5ae);
  caja(0, 18, 14.0, 14.04, -0.49, -0.42, 'metal', 0x8b8884);
  const n = 18;
  for (let i = 0; i <= n; i++) {
    const x = Math.min(17.94, Math.max(0.06, i * 18 / n));
    caja(x - 0.03, x + 0.03, H, 14.5, -0.5, -0.4, 'metal', 0x8b8884);
    for (let s = 0; s < 3; s++) {
      const p = perfil[s], q = perfil[s + 1];
      inclinado(x - 0.05, x + 0.05, p[1] + 0.03, p[0], q[1] + 0.03, q[0], 'metal', 0x7d766c);
    }
  }
  for (let s = 0; s < 3; s++) {
    const p = perfil[s], q = perfil[s + 1];
    inclinado(0, 18, p[1], p[0], q[1], q[0], 'liso', 0xcfc6b0);
    [0.01, 17.99].forEach(x =>
      cuad([x, H, p[0]], [x, H, q[0]], [x, q[1], q[0]], [x, p[1], p[0]], 'vidrio', 0x77736f));
  }

  // ---------- Roofs ----------
  techo(0.1, 17.9, 2.7, 8.8, 15.32, 'concreto', GRIS);
  techo(0.2, 17.8, 13.4, 23.3, H + 0.02, 'concreto', GRIS);
  caja(0, 18, H, H + 0.6, 23.3, 23.5, 'liso', W2);
  caja(0, 0.2, H, H + 0.6, 13.2, 23.3, 'liso', W2);
  caja(17.8, 18, H, H + 0.6, 13.2, 23.3, 'liso', W2);
  caja(0.2, 5.6, H, H + 0.6, 13.2, 13.4, 'liso', W2);
  caja(13, 17.8, H, H + 0.6, 13.2, 13.4, 'liso', W2);

  // Stair / water-tank block
  caja(6.4, 13, 15.2, 17.2, 8.9, 13.2, 'liso', W);
  techo(6.5, 12.9, 9, 13.1, 17.22, 'concreto', GRIS);
  ventana('fondo', 8.8, 9.8, 13.3, 15.1, 13.3, { vidrio: 0x3a3a3c, marco: GRIS });
  for (let t = 0; t < 5; t++) {
    const cx = 7.2 + t * 1.25, cz = 9.8, r = 0.5, y0 = 17.2, y1 = 18.05;
    const P = [];
    for (let k = 0; k < 8; k++) {
      const a = (k + 0.5) * Math.PI / 4;
      P.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
    }
    for (let k = 0; k < 8; k++) {
      const a = P[k], b = P[(k + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', NEGRO);
    }
    [[0, 1, 2, 3], [0, 3, 4, 7], [4, 5, 6, 7]].forEach(q =>
      cuad(...q.map(k => [P[k][0], y1, P[k][1]]), 'liso', 0x29282a));
  }
  // antenna
  caja(8.18, 8.22, 17.2, 19.2, 11.18, 11.22, 'metal', 0x77797b);
  caja(7.5, 8.9, 18.9, 18.93, 11.18, 11.22, 'metal', 0x77797b);
  for (let k = 0; k < 5; k++) {
    const x = 7.55 + k * 0.32;
    caja(x, x + 0.03, 18.9, 18.93, 10.85, 11.55, 'metal', 0x77797b);
  }

  // ---------- Light wells and back ----------
  const niveles = [[1.1, 2.5], [4.8, 6.3], [7.6, 9.1], [10.4, 11.8]];
  const op = { vidrio: 0x55524f, marco: MARCO, nx: 2 };
  niveles.forEach(([y0, y1]) => {
    [[1.2, 4.4], [13.8, 17.0]].forEach(([a, b]) => {
      ventana('fondo', a, b, y0, y1, 8.9, op);
      ventana('frente', a, b, y0, y1, 13.2, op);
    });
    ventana('izq', 10.2, 11.8, y0, y1, 5.6, op);
    ventana('der', 10.2, 11.8, y0, y1, 13, op);
  });
  niveles.slice(1).forEach(([y0, y1]) => {
    vanos.forEach(([a, b]) => ventana('fondo', a, b, y0, y1, 23.5, op));
  });
  ventana('fondo', 1, 5, 0.9, 2.6, 23.5, op);
  ventana('fondo', 7.5, 10.5, 0, 2.6, 23.5, { vidrio: 0x45474a, marco: MARCO, nx: 3 });
  ventana('fondo', 13, 17, 0.9, 2.6, 23.5, op);
  // terrace-level rear openings
  ventana('fondo', 1.2, 4.6, 13.7, 14.9, 8.9, op);
  ventana('fondo', 13.8, 17, 13.7, 14.9, 8.9, op);
}
