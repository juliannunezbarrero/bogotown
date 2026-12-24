export const medidas = { ancho: 6.1, fondo: 21.1, alto: 6.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.1, D = 21.1;
  const NAR = 0xd9683a, BLA = 0xe4e4e0, GRIS = 0xc6c8c6, AMA = 0xdb9a2c;
  const AZUL = 0x26305e, OSC = 0x33363a, PIEDRA = 0x8b8b87;
  const yb = 4.85, yt = 6.0;

  // forecourt slab
  caja(0.05, W - 0.05, 0, 0.1, 0.1, D - 0.05, 'concreto', 0x8f9090);
  for (const z of [4.9, 9.5, 14.0]) {
    techo(0.3, W - 0.3, z - 0.75, z + 0.75, 0.115, 'liso', 0x5f86a8);
    techo(0.5, W - 0.5, z - 0.6, z + 0.6, 0.13, 'concreto', 0x969797);
  }

  // canopy: core, soffit and fascias
  caja(0.2, W - 0.2, yb + 0.06, 5.8, 0.2, D - 0.2, 'metal', 0xd2d4d2);
  caja(0.06, W - 0.06, yb, yt, 0.06, 0.22, 'liso', BLA);
  caja(0.06, W - 0.06, yb, yt, D - 0.22, D - 0.06, 'liso', BLA);
  caja(0.06, 0.22, yb, yt, 0.22, D - 0.22, 'liso', BLA);
  caja(W - 0.22, W - 0.06, yb, yt, 0.22, D - 0.22, 'liso', BLA);
  // metal coping
  caja(0.04, W - 0.04, yt, yt + 0.05, 0.04, 0.24, 'metal', GRIS);
  caja(0.04, W - 0.04, yt, yt + 0.05, D - 0.24, D - 0.04, 'metal', GRIS);
  caja(0.04, 0.24, yt, yt + 0.05, 0.24, D - 0.24, 'metal', GRIS);
  caja(W - 0.24, W - 0.04, yt, yt + 0.05, 0.24, D - 0.24, 'metal', GRIS);
  // roof sheet ribs
  for (let z = 1.2; z < D - 0.6; z += 1.2) {
    caja(0.24, W - 0.24, 5.8, 5.84, z, z + 0.06, 'metal', 0xb4b7b7);
  }
  // soffit joints and lights
  for (let z = 1.5; z < D - 1; z += 1.5) {
    caja(0.22, W - 0.22, yb + 0.03, yb + 0.07, z, z + 0.04, 'metal', 0xb2b5b5);
  }
  for (const z of [2.0, 4.9, 9.5, 14.0, 17.3]) {
    for (const x of [1.7, 4.4]) {
      caja(x - 0.25, x + 0.25, yb - 0.02, yb + 0.08, z - 0.25, z + 0.25, 'liso', 0xf8f8ee);
    }
  }

  // orange fascia bands above the white lower strip
  const o0 = yb + 0.2, o1 = yt - 0.03;
  pano('der', 0.06, D - 0.06, o0, o1, W - 0.04, 'liso', NAR);
  pano('fondo', 0.06, W - 0.06, o0, o1, D - 0.04, 'liso', NAR);
  pano('izq', 3.6, D - 0.06, o0, o1, 0.04, 'liso', NAR);
  // curved start of the orange field, front and left side
  const N = 10;
  const curva = t => o0 + (o1 - o0) * Math.sin(t * Math.PI / 2);
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const xa = 1.65 + 1.3 * t0, xb = 1.65 + 1.3 * t1;
    cuad([xa, o0, 0.04], [xb, o0, 0.04], [xb, curva(t1), 0.04], [xa, curva(t0), 0.04], 'liso', NAR);
    const za = 1.9 + 1.7 * t0, zb = 1.9 + 1.7 * t1;
    cuad([0.04, o0, za], [0.04, o0, zb], [0.04, curva(t1), zb], [0.04, curva(t0), za], 'liso', NAR);
  }
  pano('frente', 2.95, W - 0.06, o0, o1, 0.04, 'liso', NAR);
  // flame logo on the front corner
  const f = 0.035;
  cuad([0.6, 5.3, f], [0.98, 5.36, f], [1.25, 5.66, f], [0.88, 5.66, f], 'liso', NAR);
  cuad([0.88, 5.66, f], [1.25, 5.66, f], [1.62, 5.93, f], [1.3, 5.87, f], 'liso', NAR);
  cuad([1.0, 5.2, f], [1.1, 5.04, f], [1.22, 5.12, f], [1.16, 5.36, f], 'liso', NAR);
  // flame logo on the left side corner
  cuad([f, 5.3, 1.6], [f, 5.36, 1.2], [f, 5.66, 0.9], [f, 5.66, 1.3], 'liso', NAR);
  cuad([f, 5.66, 1.3], [f, 5.66, 0.9], [f, 5.93, 0.45], [f, 5.87, 0.8], 'liso', NAR);
  aviso('frente', 2.95, 5.75, 5.16, 5.88, 0.03, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});

  // pump islands with paired yellow columns
  const islas = [2.6, 7.2, 11.8, 16.2];
  islas.forEach((z, k) => {
    caja(0.75, 5.35, 0.1, 0.28, z - 0.5, z + 0.5, 'concreto', 0xb5b5ae);
    caja(0.72, 0.95, 0.1, 0.3, z - 0.52, z + 0.52, 'liso', AMA);
    caja(5.15, 5.38, 0.1, 0.3, z - 0.52, z + 0.52, 'liso', AMA);
    for (const x of [1.35, 4.75]) {
      caja(x - 0.2, x + 0.2, 0.28, yb + 0.08, z - 0.2, z + 0.2, 'liso', AMA);
      caja(x - 0.25, x + 0.25, 0.28, 0.5, z - 0.25, z + 0.25, 'liso', 0xc4841f);
      // round-style info plate on the columns
      caja(x - 0.24, x + 0.24, 2.45, 2.95, z - 0.24, z + 0.24, 'liso', AZUL);
      pano('frente', x - 0.14, x + 0.14, 2.56, 2.84, z - 0.25, 'liso', 0xf0f0ee);
    }
    // two dispensers per island
    for (const x of [2.4, 3.7]) {
      caja(x - 0.42, x + 0.42, 0.28, 1.25, z - 0.27, z + 0.27, 'metal', 0xd5d8d8);
      caja(x - 0.42, x + 0.42, 1.25, 2.1, z - 0.22, z + 0.22, 'liso', 0xe6e7e5);
      caja(x - 0.46, x + 0.46, 2.1, 2.35, z - 0.28, z + 0.28, 'liso', NAR);
      for (const s of [-1, 1]) {
        const c = s < 0 ? 'frente' : 'fondo';
        pano(c, x - 0.3, x + 0.3, 1.5, 1.95, z + s * 0.23, 'vidrio', 0x2c3a44);
        pano(c, x - 0.36, x + 0.36, 0.4, 0.8, z + s * 0.28, 'liso', AZUL);
        for (const h of [-0.24, 0, 0.24]) {
          const a = z + s * 0.26, b = z + s * 0.36;
          caja(x + h - 0.04, x + h + 0.04, 0.9, 1.35, Math.min(a, b), Math.max(a, b), 'liso', OSC);
        }
      }
    }
    // orange and white header between columns
    caja(1.55, 4.55, 3.15, 3.7, z - 0.06, z + 0.06, 'liso', k % 2 ? AZUL : BLA);
    if (k % 2) {
      aviso('frente', 1.75, 4.35, 3.2, 3.65, z - 0.08, 'Puntos', {fondo: AZUL, tinta: 0xffffff});
    } else {
      cuad([1.55, 3.15, z - 0.08], [4.55, 3.15, z - 0.08], [4.55, 3.62, z - 0.08], [2.6, 3.4, z - 0.08], 'liso', NAR);
      aviso('fondo', 1.75, 4.35, 3.2, 3.65, z + 0.08, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
    }
    // yellow protection bollards
    for (const x of [0.85, 5.25]) {
      for (const s of [-0.38, 0.38]) {
        caja(x - 0.05, x + 0.05, 0.28, 1.05, z + s - 0.05, z + s + 0.05, 'metal', 0xe0ab35);
      }
    }
  });

  // orange price board on the first island, facing the street
  caja(0.98, 1.72, 0.5, 2.35, 2.3, 2.42, 'liso', NAR);
  aviso('frente', 1.02, 1.68, 1.95, 2.3, 2.28, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  rejilla(1.04, 1.66, 0.65, 1.9, 1, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 2.28, 'liso', 0x40302c);
  }, {margenX: 0.03, margenY: 0.05});

  // low service shop at the back: grey block piers, white parapet
  const z0 = 18.1, z1 = D - 0.25, x0 = 0.25, x1 = W - 0.25;
  caja(x0, x1, 0.1, 2.75, z0, z1, 'concreto', PIEDRA);
  caja(x0 - 0.08, x1 + 0.08, 2.75, 3.45, z0 - 0.12, z1 + 0.08, 'liso', 0xdcdcd7);
  caja(x0 - 0.12, x1 + 0.12, 3.45, 3.52, z0 - 0.16, z1 + 0.12, 'metal', 0xa9acab);
  // block courses on the piers and side walls
  for (let y = 0.5; y < 2.7; y += 0.4) {
    pano('frente', x0, x1, y, y + 0.025, z0 - 0.01, 'liso', 0x6d6d6a);
    pano('izq', z0, z1, y, y + 0.025, x0 - 0.01, 'liso', 0x6d6d6a);
    pano('der', z0, z1, y, y + 0.025, x1 + 0.01, 'liso', 0x6d6d6a);
  }
  ventana('frente', 0.75, 2.35, 0.55, 2.55, z0 - 0.02, {vidrio: 0x3c4c56, marco: 0xd8dad8, nx: 2, ny: 1});
  ventana('frente', 2.5, 3.6, 0.12, 2.55, z0 - 0.02, {vidrio: 0x33434d, marco: 0xd8dad8, nx: 2, ny: 1});
  ventana('frente', 3.75, 5.35, 0.55, 2.55, z0 - 0.02, {vidrio: 0x3c4c56, marco: 0xd8dad8, nx: 2, ny: 1});
  aviso('frente', 2.05, 4.05, 2.88, 3.32, z0 - 0.14, 'PRIMAX', {fondo: NAR, tinta: 0xffffff});
  ventana('izq', 18.8, 20.2, 1.2, 2.4, x0 - 0.02, {vidrio: 0x3c4c56, marco: 0xd8dad8, nx: 2});
  ventana('der', 18.8, 20.2, 1.2, 2.4, x1 + 0.02, {vidrio: 0x3c4c56, marco: 0xd8dad8, nx: 2});
  // service door and high window on the back
  pano('fondo', 0.9, 1.8, 0.1, 2.2, z1 + 0.015, 'metal', 0x73787a);
  ventana('fondo', 3.2, 4.8, 1.6, 2.4, z1 + 0.02, {vidrio: 0x3c4c56, marco: 0xd8dad8, nx: 2});
  // rear posts carrying the canopy above the shop
  for (const x of [1.35, 4.75]) {
    caja(x - 0.2, x + 0.2, 3.5, yb + 0.08, 19.6, 20.0, 'liso', AMA);
  }
}
