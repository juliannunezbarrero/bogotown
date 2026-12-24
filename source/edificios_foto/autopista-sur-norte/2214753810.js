export const medidas = { ancho: 8.0, fondo: 17.3, alto: 6.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x25289a, AZUL_CLARO = 0x3444a8, AZUL_OSC = 0x1b1d73;
  const BLANCO = 0xf2f2f4, REJA = 0xc3c5c8, MURO = 0xcfc6ba;
  const TEJA = 0xa8694e, TEJA_OSC = 0x8a503b, VIDRIO = 0x39434d;
  const W = 8.0, D = 17.3;

  // ---------- main volume ----------
  const zb = 0.9, alero = 5.0, zc = 9.1, cumbre = 6.2;
  caja(0, W, 0, alero, zb, D, 'concreto', MURO);

  // ---------- clay tile gable roof, hidden behind the fascia ----------
  inclinado(0, W, alero, zb, cumbre, zc, 'ladrillo', TEJA);
  inclinado(0, W, alero, D, cumbre, zc, 'ladrillo', TEJA);
  for (const x of [0, W]) {
    cuad([x, alero, zb], [x, alero, zc], [x, alero, D], [x, cumbre, zc], 'concreto', MURO);
  }
  for (let i = 0; i < 26; i++) {
    const x = 0.12 + i * 0.3;
    inclinado(x, x + 0.13, alero + 0.03, zb, cumbre + 0.03, zc, 'liso', TEJA_OSC);
    inclinado(x, x + 0.13, alero + 0.03, D, cumbre + 0.03, zc, 'liso', TEJA_OSC);
  }
  caja(0, W, cumbre - 0.08, 6.3, zc - 0.13, zc + 0.13, 'liso', TEJA_OSC);

  // ---------- big blue sign fascia, overhanging the shopfront ----------
  const zf = 0.08;
  caja(0, W, 2.75, 5.3, zf, zb, 'liso', AZUL);
  caja(0, W, 5.3, 5.7, 0.03, zb, 'liso', AZUL_CLARO);
  // horizontal cladding joints and lower edge
  for (const y of [3.32, 3.9, 4.67, 5.15]) {
    pano('frente', 0, W, y, y + 0.018, zf - 0.006, 'liso', AZUL_OSC);
  }
  caja(0, W, 2.7, 2.78, 0.05, zb, 'liso', AZUL_OSC);

  // lettering
  aviso('frente', 3.05, 5.35, 4.7, 5.12, zf - 0.015, 'Colchones', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 1.9, 6.4, 3.5, 4.68, zf - 0.015, 'Rambler', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 1.8, 6.4, 2.9, 3.27, zf - 0.015, 'Colchones | Ropa Hogar | Mobiliario', {fondo: AZUL, tinta: BLANCO});

  // white swoosh of the logo: [x, y centre, half thickness]
  const trazo = [
    [1.65, 3.36, 0.015], [2.0, 3.5, 0.035], [2.5, 3.56, 0.05], [3.1, 3.53, 0.06],
    [3.8, 3.46, 0.07], [4.5, 3.42, 0.075], [5.2, 3.43, 0.07], [5.8, 3.5, 0.05],
    [6.25, 3.6, 0.03], [6.5, 3.7, 0.01]
  ];
  for (let i = 0; i < trazo.length - 1; i++) {
    const a = trazo[i], b = trazo[i + 1], z = zf - 0.03;
    cuad([a[0], a[1] - a[2], z], [b[0], b[1] - b[2], z],
         [b[0], b[1] + b[2], z], [a[0], a[1] + a[2], z], 'liso', BLANCO);
  }
  // upper left flourish of the R
  const rizo = [[1.65, 4.08, 0.015], [1.85, 4.32, 0.045], [2.2, 4.5, 0.05], [2.65, 4.58, 0.02]];
  for (let i = 0; i < rizo.length - 1; i++) {
    const a = rizo[i], b = rizo[i + 1], z = zf - 0.03;
    cuad([a[0], a[1] - a[2], z], [b[0], b[1] - b[2], z],
         [b[0], b[1] + b[2], z], [a[0], a[1] + a[2], z], 'liso', BLANCO);
  }

  // ---------- ground floor: blue piers, recessed glazing, grilles ----------
  const zp = 0.4;
  caja(0, 0.18, 0, 2.75, zp, zb, 'liso', AZUL);
  caja(4.05, 4.4, 0, 2.75, zp, zb, 'liso', AZUL);
  caja(7.3, W, 0, 2.75, zp, zb, 'liso', AZUL);
  caja(0.18, 7.3, 0, 0.08, zp + 0.05, zb, 'concreto', 0x8c4a3c);

  // small meter box and plate on the right pier
  caja(7.52, 7.78, 1.25, 1.65, zp - 0.05, zp, 'metal', 0x8d93a8);
  pano('frente', 7.56, 7.74, 1.85, 1.97, zp - 0.01, 'liso', BLANCO);

  // shop windows
  ventana('frente', 0.18, 4.05, 0.08, 2.7, zb - 0.02, {vidrio: VIDRIO, marco: 0x9a9da2, nx: 3, ny: 1});
  ventana('frente', 4.4, 7.3, 0.08, 2.7, zb - 0.02, {vidrio: VIDRIO, marco: 0x9a9da2, nx: 2, ny: 1});
  // poster on the left bay's glass
  pano('frente', 1.85, 2.65, 1.1, 2.35, zb - 0.1, 'liso', 0xd9dde0);
  pano('frente', 1.95, 2.55, 1.2, 1.7, zb - 0.11, 'liso', 0x8fa3b5);

  // security grilles
  const reja = (x0, x1, hojas) => {
    const z0 = 0.5, z1 = 0.53;
    const n = Math.round((x1 - x0) / 0.145);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.012, x + 0.012, 0.08, 2.7, z0, z1, 'metal', REJA);
    }
    for (const y of [0.1, 0.58, 1.1, 1.62, 2.14, 2.62]) {
      caja(x0, x1, y, y + 0.04, z0 - 0.01, z1 + 0.01, 'metal', REJA);
    }
    for (let i = 0; i <= hojas; i++) {
      const x = x0 + 0.03 + (x1 - x0 - 0.06) * i / hojas;
      caja(x - 0.03, x + 0.03, 0.05, 2.72, z0 - 0.02, z1 + 0.02, 'metal', 0xa9acb1);
    }
    // small decorative plates staggered between the bars
    for (let i = 0; i < n; i += 2) {
      const xa = x0 + (x1 - x0) * i / n, xb = x0 + (x1 - x0) * (i + 1) / n;
      const y = (i % 4 === 0) ? 0.82 : 1.86;
      caja(xa, xb, y, y + 0.035, z0, z1, 'metal', REJA);
    }
    // lock box
    const xm = x0 + (x1 - x0) / 2;
    caja(xm - 0.09, xm + 0.09, 1.0, 1.22, z0 - 0.04, z1 + 0.02, 'metal', 0x7d8086);
  };
  reja(0.18, 4.05, 4);
  reja(4.4, 7.3, 3);

  // ---------- back facade (inferred) ----------
  rejilla(0.6, 7.4, 3.05, 4.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VIDRIO, marco: 0xe4e1da, saliente: 0.05, nx: 2, ny: 1});
    pano('fondo', a0, a1, y0, y1, D + 0.0, 'vidrio', VIDRIO);
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 0.95, 3.0, 1.0, 2.2, D, 'vidrio', VIDRIO);
  pano('fondo', 5.2, 6.2, 0, 2.2, D, 'metal', 0x4b4f58);
}
