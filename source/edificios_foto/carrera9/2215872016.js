export const medidas = { ancho: 35.7, fondo: 16.9, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6d1bf, BLANCO = 0xe4e4e0, ZOCALO = 0x7b7767, TEJA = 0x7d7c7c;
  const TEJA2 = 0x8c8b8a, JUNTA = 0x5f5e5f, OSCURO = 0x2b3136, AZUL = 0x24386f, PISO = 0x9a968c;
  const ZC = 8.15, S = 2.5 / 8.75;

  // ---------- Walls ----------
  caja(3.7, 32.0, 0, 3.27, 0, 16.3, 'liso', CREMA);
  caja(0.3, 3.7, 0, 3.2, 0.7, 15.6, 'liso', CREMA);
  caja(32.0, 35.4, 0, 3.2, 0.7, 15.6, 'liso', CREMA);

  // Dark plinths
  caja(3.7, 32.0, 0, 0.35, -0.04, 0, 'concreto', ZOCALO);
  caja(3.7, 32.0, 0, 0.35, 16.3, 16.34, 'concreto', ZOCALO);
  for (const [a, b] of [[0.3, 3.7], [32.0, 35.4]]) {
    caja(a, b, 0, 0.35, 0.66, 0.7, 'concreto', ZOCALO);
    caja(a, b, 0, 0.35, 15.6, 15.64, 'concreto', ZOCALO);
  }
  caja(0.26, 0.3, 0, 0.35, 0.7, 15.6, 'concreto', ZOCALO);
  caja(35.4, 35.44, 0, 0.35, 0.7, 15.6, 'concreto', ZOCALO);

  // ---------- Gable walls ----------
  const hastial = (x, z0, z1, y, yr) => {
    const h = z => yr - Math.abs(z - ZC) * S - 0.01;
    cuad([x, y, z0], [x, y, ZC], [x, yr - 0.01, ZC], [x, Math.max(y + 0.005, h(z0)), z0], 'liso', CREMA);
    cuad([x, y, ZC], [x, y, z1], [x, Math.max(y + 0.005, h(z1)), z1], [x, yr - 0.01, ZC], 'liso', CREMA);
  };
  hastial(3.7, 0, 16.3, 3.27, 5.6);
  hastial(32.0, 0, 16.3, 3.27, 5.6);
  hastial(0.3, 0.7, 15.6, 3.2, 5.4);
  hastial(35.4, 0.7, 15.6, 3.2, 5.4);

  // ---------- Corrugated fibre-cement gable roofs ----------
  const tejado = (x0, x1, zf, zb, yr) => {
    const n = Math.round((x1 - x0) / 0.48), paso = (x1 - x0) / n;
    for (const ze of [zf, zb]) {
      const ye = yr - Math.abs(ze - ZC) * S;
      cuad([x0, ye, ze], [x1, ye, ze], [x1, yr, ZC], [x0, yr, ZC], 'concreto', TEJA);
      // raised corrugations
      for (let i = 0; i < n; i++) {
        const c = x0 + (i + 0.5) * paso, w = 0.12, h = 0.05;
        cuad([c - w, ye, ze], [c, ye + h, ze], [c, yr + h, ZC], [c - w, yr, ZC], 'concreto', TEJA2);
        cuad([c, ye + h, ze], [c + w, ye, ze], [c + w, yr, ZC], [c, yr + h, ZC], 'concreto', TEJA);
      }
      // overlaps between rows of sheets
      for (let k = 1; k < 5; k++) {
        const za = ze + (ZC - ze) * k / 5;
        const zz = za + (ZC > ze ? 0.07 : -0.07);
        const ya = yr - Math.abs(za - ZC) * S + 0.054;
        const yb = yr - Math.abs(zz - ZC) * S + 0.054;
        cuad([x0, ya, za], [x1, ya, za], [x1, yb, zz], [x0, yb, zz], 'concreto', JUNTA);
      }
      // eave fascia and gutter
      const d = ze < ZC ? 1 : -1;
      const zi = ze + d * 0.1;
      caja(x0, x1, ye - 0.16, ye + 0.01, Math.min(ze, zi), Math.max(ze, zi), 'metal', BLANCO);
      // rake boards
      for (const x of [x0, x1]) {
        cuad([x, ye - 0.16, ze], [x, ye + 0.02, ze], [x, yr + 0.02, ZC], [x, yr - 0.16, ZC], 'liso', BLANCO);
      }
    }
    caja(x0, x1, yr - 0.06, yr + 0.08, ZC - 0.16, ZC + 0.16, 'concreto', JUNTA);
  };
  tejado(3.6, 32.1, -0.6, 16.9, 5.6);
  tejado(0.0, 3.7, 0.1, 16.2, 5.4);
  tejado(32.0, 35.7, 0.1, 16.2, 5.4);

  // ---------- Front gallery: slab, posts and beam under the eave ----------
  caja(3.7, 32.0, 0, 0.12, -0.6, 0, 'concreto', PISO);
  const bays = 9, bw = 28.3 / bays;
  for (let i = 0; i <= bays; i++) {
    const x = Math.min(31.88, Math.max(3.82, 3.7 + i * bw));
    caja(x - 0.07, x + 0.07, 0.12, 3.12, -0.54, -0.4, 'metal', BLANCO);
    caja(x - 0.05, x + 0.05, 2.9, 3.02, -0.42, 0, 'metal', BLANCO);
    caja(x - 0.12, x + 0.12, 0.12, 3.2, -0.07, 0, 'liso', BLANCO);
  }
  caja(3.75, 31.95, 2.96, 3.1, -0.53, -0.41, 'metal', BLANCO);

  const puerta = (cara, a, b, p, out) => {
    const z0 = Math.min(p, p + out * 0.06), z1 = Math.max(p, p + out * 0.06);
    caja(a, b, 0.1, 2.3, z0, z1, 'metal', AZUL);
    const q = p + out * 0.07, m = (a + b) / 2;
    pano(cara, a + 0.12, m - 0.06, 1.15, 2.15, q, 'vidrio', OSCURO);
    pano(cara, m + 0.06, b - 0.12, 1.15, 2.15, q, 'vidrio', OSCURO);
    pano(cara, m - 0.015, m + 0.015, 0.15, 2.25, q, 'metal', 0x15244c);
  };

  // ---------- Front facade ----------
  for (let i = 0; i < bays; i++) {
    const a = 3.7 + i * bw + 0.22, b = 3.7 + (i + 1) * bw - 0.22;
    if (i === 1 || i === 4 || i === 7) {
      puerta('frente', a, a + 1.4, 0, -1);
      ventana('frente', a, a + 1.4, 2.4, 2.9, 0, { vidrio: OSCURO, marco: BLANCO, nx: 2, ny: 1 });
      ventana('frente', a + 1.55, b, 1.0, 2.9, 0, { vidrio: OSCURO, marco: BLANCO, nx: 2, ny: 2 });
    } else {
      ventana('frente', a, b, 1.0, 2.9, 0, { vidrio: OSCURO, marco: BLANCO, nx: 4, ny: 2 });
      caja(a - 0.05, b + 0.05, 0.92, 1.0, -0.1, 0, 'concreto', BLANCO);
    }
  }
  ventana('frente', 0.8, 3.2, 1.2, 2.7, 0.7, { vidrio: OSCURO, marco: BLANCO, nx: 3, ny: 2 });
  ventana('frente', 32.5, 34.9, 1.2, 2.7, 0.7, { vidrio: OSCURO, marco: BLANCO, nx: 3, ny: 2 });

  // ---------- Back facade ----------
  for (let i = 0; i < bays; i++) {
    const a = 3.7 + i * bw + 0.4, b = 3.7 + (i + 1) * bw - 0.4;
    if (i === 4) puerta('fondo', a + 0.3, b - 0.3, 16.3, 1);
    else ventana('fondo', a, b, 1.6, 2.8, 16.3, { vidrio: OSCURO, marco: BLANCO, nx: 3, ny: 1 });
  }
  ventana('fondo', 0.9, 3.1, 1.6, 2.7, 15.6, { vidrio: OSCURO, marco: BLANCO, nx: 2, ny: 1 });
  ventana('fondo', 32.6, 34.8, 1.6, 2.7, 15.6, { vidrio: OSCURO, marco: BLANCO, nx: 2, ny: 1 });

  // ---------- Gable ends: high strip windows and vents ----------
  for (const [cara, p] of [['izq', 0.3], ['der', 35.4]]) {
    for (let i = 0; i < 5; i++) {
      const a = 1.2 + i * 2.85;
      ventana(cara, a, a + 2.3, 1.7, 2.8, p, { vidrio: OSCURO, marco: BLANCO, nx: 3, ny: 1 });
    }
    const x0 = cara === 'izq' ? p - 0.05 : p, x1 = cara === 'izq' ? p : p + 0.05;
    caja(x0, x1, 3.9, 4.6, ZC - 0.7, ZC + 0.7, 'metal', 0x6c6c69);
    for (let k = 0; k < 4; k++) {
      const q = cara === 'izq' ? p - 0.06 : p + 0.06;
      pano(cara, ZC - 0.62, ZC + 0.62, 3.98 + k * 0.15, 4.05 + k * 0.15, q, 'metal', 0x3c3d3d);
    }
  }

  // ---------- Downpipes ----------
  for (const x of [3.95, 31.75]) {
    caja(x - 0.04, x + 0.04, 0, 3.2, 16.3, 16.4, 'metal', BLANCO);
  }
}
