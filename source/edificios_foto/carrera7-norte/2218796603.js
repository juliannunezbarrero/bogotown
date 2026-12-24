export const medidas = { ancho: 37.7, fondo: 18.9, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8705a, BR2 = 0x966150, RED = 0x8c493f, CAP = 0xb98a74;
  const GRIS = 0x8b8782, BLANCO = 0xe2ded5, OSC = 0x3a3431, VID = 0x46525a;
  const H = 8.4, P = 2.8, F = 0.9, TOP = 11.2;
  const vent = (c, a0, a1, y0, y1, p, nx = 2, ny = 1, marco = OSC) => {
    ventana(c, a0, a1, y0, y1, p, {vidrio: VID, marco, nx, ny});
  };

  // Main volumes: front wing, narrower centre and rear wing
  caja(0.1, 37.4, 0, H, F, 5.9, 'ladrillo', BR);
  caja(3.2, 35.4, 0, H, 5.8, 13.1, 'ladrillo', BR2);
  caja(0.7, 37.0, 0, H, 13.0, 18.8, 'ladrillo', BR);
  techo(0.1, 37.4, F, 5.9, H + 0.02, 'concreto', GRIS);
  techo(0.7, 37.0, 13.0, 18.8, H + 0.02, 'concreto', GRIS);

  // Parapets
  const parap = (x0, x1, z0, z1) => {
    caja(x0, x1, H, H + 0.4, z0, z1, 'ladrillo', BR);
    caja(x0, x1, H + 0.4, H + 0.48, z0, z1, 'concreto', CAP);
  };
  parap(0.1, 37.4, F, F + 0.2);
  parap(0.7, 37.0, 18.6, 18.8);
  parap(0.1, 0.3, F + 0.2, 5.9);
  parap(37.2, 37.4, F + 0.2, 5.9);
  parap(0.7, 0.9, 13.0, 18.6);
  parap(36.8, 37.0, 13.0, 18.6);
  parap(0.3, 3.2, 5.7, 5.9);
  parap(35.4, 37.2, 5.7, 5.9);
  parap(0.9, 3.2, 13.0, 13.2);
  parap(35.4, 36.8, 13.0, 13.2);

  // Red mansard attic
  caja(3.2, 35.4, H, TOP, 3.4, 15.5, 'liso', RED);
  techo(3.2, 35.4, 3.4, 15.5, TOP + 0.02, 'concreto', GRIS);
  cuad([3.2, H, 1.9], [35.4, H, 1.9], [35.4, TOP, 3.4], [3.2, TOP, 3.4], 'liso', RED);
  cuad([35.4, H, 17], [3.2, H, 17], [3.2, TOP, 15.5], [35.4, TOP, 15.5], 'liso', RED);
  for (const x of [3.2, 35.4]) {
    cuad([x, H, 1.9], [x, H, 3.4], [x, TOP, 3.4], [x, (H + TOP) / 2, 2.65], 'liso', RED);
    cuad([x, H, 17], [x, H, 15.5], [x, TOP, 15.5], [x, (H + TOP) / 2, 16.25], 'liso', RED);
  }
  caja(3.1, 35.5, TOP - 0.08, TOP + 0.12, 3.25, 3.5, 'liso', 0x7a3d35);
  caja(3.1, 35.5, TOP - 0.08, TOP + 0.12, 15.4, 15.65, 'liso', 0x7a3d35);

  // Projecting brick bays with sloping tops
  const bays = [[0.7, 4.7], [10.2, 13.6], [17.1, 20.4], [23.9, 27.3], [32.8, 36.8]];
  bays.forEach(([a, b], i) => {
    caja(a, b, 0, H, 0, F + 0.05, 'ladrillo', BR);
    const y0 = 8.9, y1 = 10.3, zb = 2.7;
    pano('frente', a, b, H, y0, 0, 'ladrillo', BR);
    pano('fondo', a, b, H, y1, zb, 'ladrillo', BR);
    for (const x of [a, b])
      cuad([x, H, 0], [x, H, zb], [x, y1, zb], [x, y0, 0], 'ladrillo', BR);
    cuad([a, y0, 0], [b, y0, 0], [b, y1, zb], [a, y1, zb], 'liso', RED);
    caja(a, b, y0 - 0.1, y0 + 0.04, -0.06, 0.1, 'concreto', CAP);
    const m = (a + b) / 2;
    for (let f = 0; f < 3; f++) {
      const y = f * P;
      if (i === 2 && f === 0) continue;
      if (i === 0 || i === 4) {
        vent('frente', m - 1.3, m - 0.1, y + 0.9, y + 2.3, 0);
        vent('frente', m + 0.65, m + 1.2, y + 0.6, y + 2.3, 0, 1, 2);
      } else {
        vent('frente', m - 0.85, m + 0.85, y + 0.9, y + 2.3, 0);
      }
      caja(m - 1.4, m + 1.4, y + 0.42, y + 0.52, -0.05, 0.02, 'ladrillo', BR2);
    }
  });

  // Chamfered front corners
  for (const [xa, xb, xm] of [[0.7, 0.1, 0.7], [36.8, 37.4, 36.8]]) {
    cuad([xa, 0, 0], [xb, 0, F], [xb, H, F], [xa, H, 0], 'ladrillo', BR);
    cuad([xa, H, 0], [xb, H, F], [xm, H, F], [xm, H, F / 2], 'concreto', CAP);
  }

  // Entrance in the central bay
  caja(17.7, 19.8, 0, 2.5, -0.06, 0.03, 'concreto', 0xb5a797);
  ventana('frente', 17.9, 19.6, 0.05, 2.3, -0.06, {vidrio: 0x30383c, marco: OSC, nx: 2, ny: 1});
  caja(17.3, 20.2, 2.55, 2.75, -0.9, 0.05, 'concreto', 0xb5a797);

  // Recessed facade between bays, with balconies and dormers
  const recesos = [[4.7, 10.2], [13.6, 17.1], [20.4, 23.9], [27.3, 32.8]];
  recesos.forEach(([a, b], i) => {
    const ancho = i === 0 || i === 3;
    const n = ancho ? 2 : 1;
    rejilla(a + 0.25, b - 0.25, 0, H, n, 3, (x0, x1, y0, y1, c, f) => {
      const m = (x0 + x1) / 2;
      const low = f > 0 && !ancho ? 0.15 : 0.8;
      vent('frente', m - 0.95, m + 0.95, y0 + low, y0 + 2.35, F, ancho ? 2 : 3);
      caja(m - 1.05, m + 1.05, y0 + 2.42, y0 + 2.56, F - 0.06, F + 0.02, 'concreto', CAP);
    });
    if (!ancho) for (let f = 1; f < 3; f++) {
      caja(a, b, f * P - 0.12, f * P + 0.06, 0.05, F + 0.02, 'concreto', CAP);
      baranda('frente', a, b, f * P + 0.06, 0.1, {alto: 0.95, color: OSC, cada: 0.2});
    }
    rejilla(a + 0.2, b - 0.2, 0, 1, n, 1, (x0, x1) => {
      const m = (x0 + x1) / 2;
      caja(m - 0.9, m + 0.9, H, 10.65, 1.75, 3.5, 'liso', RED);
      caja(m - 1.02, m + 1.02, 10.65, 10.8, 1.6, 3.5, 'liso', 0x7a3d35);
      vent('frente', m - 0.72, m + 0.72, 9.2, 10.5, 1.75, 2, 1, BLANCO);
    });
  });

  // Rear facade and rear dormers
  rejilla(1.4, 36.3, 0, H, 10, 3, (x0, x1, y0, y1, i) => {
    const m = (x0 + x1) / 2, w = i % 3 === 1 ? 0.5 : 0.85;
    vent('fondo', m - w, m + w, y0 + 0.9, y0 + 2.3, 18.8, w > 0.6 ? 2 : 1);
  });
  rejilla(4, 34.6, 0, 1, 6, 1, (x0, x1) => {
    const m = (x0 + x1) / 2;
    caja(m - 0.9, m + 0.9, H, 10.65, 15.4, 17.1, 'liso', RED);
    caja(m - 1.02, m + 1.02, 10.65, 10.8, 15.4, 17.25, 'liso', 0x7a3d35);
    vent('fondo', m - 0.72, m + 0.72, 9.2, 10.5, 17.1, 2, 1, BLANCO);
  });

  // Side facades and side courts
  for (let f = 0; f < 3; f++) {
    const y = f * P;
    for (const [c, p1, p2, p3] of [['izq', 0.1, 3.2, 0.7], ['der', 37.4, 35.4, 37.0]]) {
      vent(c, 1.6, 2.9, y + 0.9, y + 2.3, p1);
      vent(c, 4.0, 4.7, y + 0.9, y + 2.3, p1, 1);
      vent(c, 7.0, 8.6, y + 0.9, y + 2.3, p2);
      vent(c, 10.2, 11.8, y + 0.9, y + 2.3, p2);
      vent(c, 14.0, 15.3, y + 0.9, y + 2.3, p3);
      vent(c, 16.6, 17.5, y + 0.9, y + 2.3, p3, 1);
    }
  }
  for (const [c, p] of [['izq', 3.2], ['der', 35.4]]) {
    vent(c, 5.2, 6.6, 9.3, 10.6, p, 2, 1, BLANCO);
    vent(c, 8.7, 10.1, 9.3, 10.6, p, 2, 1, BLANCO);
    vent(c, 12.2, 13.6, 9.3, 10.6, p, 2, 1, BLANCO);
  }

  // Brick chimneys and rooftop stair volume
  for (const x of [7.5, 14.6, 22.2, 30.2]) {
    caja(x, x + 0.9, TOP, 12.05, 6.2, 7.0, 'ladrillo', BR);
    caja(x - 0.08, x + 0.98, 12.05, 12.2, 6.12, 7.08, 'concreto', CAP);
  }
  caja(17.2, 20.4, TOP, 12.1, 9.0, 12.2, 'ladrillo', BR2);
  techo(17.2, 20.4, 9.0, 12.2, 12.12, 'concreto', GRIS);
}
