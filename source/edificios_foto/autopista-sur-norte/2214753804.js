export const medidas = { ancho: 8.1, fondo: 24.4, alto: 7.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.1, D = 24.4;
  const muro = 0xcbc4b5, muroOsc = 0xaaa294, blanco = 0xdedfda, vid = 0x4d5a58, vidOsc = 0x20282a;
  const amarillo = 0xc9982c, negro = 0x241d18, teja = 0x827d74, lado = 0xaaa59a;

  // ---------- massing ----------
  caja(0, W, 0, 5.9, 0.2, D, 'concreto', lado);
  // raised shed on the right, behind the parapet
  caja(4.6, W, 5.9, 6.45, 2, D, 'concreto', lado);
  cuad([4.6, 6.45, 2], [W, 6.45, 2], [W, 7.2, 2], [4.6, 7.2, 2], 'liso', 0x777168);
  cuad([4.6, 6.45, 2], [4.6, 6.45, D], [4.6, 6.5, D], [4.6, 7.2, 2], 'concreto', lado);
  cuad([W, 6.45, 2], [W, 6.45, D], [W, 6.5, D], [W, 7.2, 2], 'concreto', lado);

  // corrugated roofs
  function corrugado(x0, x1, z0, yA, z1, yB, n) {
    const s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s, b = i === n - 1 ? x1 : a + s;
      const ha = i % 2 ? 0.1 : 0, hb = i % 2 ? 0 : 0.1;
      cuad([a, yA + ha, z0], [b, yA + hb, z0], [b, yB + hb, z1], [a, yB + ha, z1], 'concreto', i % 2 ? teja : 0x6f6a62);
    }
  }
  corrugado(4.5, W, 1.8, 7.21, D, 6.51, 30);
  corrugado(0, 4.6, 0.2, 6.1, D, 5.92, 36);
  corrugado(4.6, W, 0.2, 5.95, 2, 5.92, 28);

  // ---------- facade frame (openings recessed 20 cm) ----------
  caja(0, 0.32, 0, 6.4, 0, 0.2, 'concreto', muro);
  caja(3.4, 4.2, 0, 4.82, 0, 0.2, 'concreto', muro);
  caja(7.68, W, 0, 6.4, 0, 0.2, 'concreto', muro);
  caja(0.32, 7.68, 4.82, 6.4, 0, 0.2, 'concreto', muro);
  caja(4.2, 7.68, 2.15, 2.95, 0, 0.2, 'concreto', muro);
  caja(0.32, 3.4, 0, 0.1, 0, 0.2, 'concreto', muroOsc);
  // parapet coping and side returns
  caja(0, W, 6.4, 6.47, -0.05, 0.3, 'concreto', 0x918b80);
  caja(0, 0.15, 5.9, 6.4, 0.2, 2, 'concreto', muroOsc);
  caja(W - 0.15, W, 5.9, 6.4, 0.2, 2, 'concreto', muroOsc);

  // ---------- glass ----------
  pano('frente', 0.32, 3.4, 0.1, 4.82, 0.18, 'vidrio', vid);
  pano('frente', 4.2, 7.68, 2.95, 4.82, 0.18, 'vidrio', 0x65736f);

  // white security grille: verticals plus staggered short links
  function reja(a0, a1, y0, y1, nx, ny, z) {
    const s = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i <= nx; i++) {
      const x = Math.min(a1 - 0.035, Math.max(a0, a0 + i * s - 0.0175));
      caja(x, x + 0.035, y0, y1, z, z + 0.035, 'metal', blanco);
    }
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const y = y0 + (j + (i % 2 ? 0.72 : 0.25)) * h;
        pano('frente', a0 + i * s, a0 + (i + 1) * s, y - 0.02, y + 0.02, z + 0.005, 'metal', blanco);
      }
    }
    caja(a0, a1, y0, y0 + 0.05, z, z + 0.04, 'metal', blanco);
    caja(a0, a1, y1 - 0.05, y1, z, z + 0.04, 'metal', blanco);
  }
  reja(0.32, 3.4, 0.1, 2.38, 13, 5, 0.05);
  reja(0.32, 3.4, 2.46, 4.82, 13, 5, 0.05);
  caja(0.32, 3.4, 2.36, 2.48, 0.03, 0.2, 'metal', blanco);
  reja(4.2, 7.68, 2.95, 4.82, 15, 4, 0.05);

  // ---------- right ground floor: entrance and shop window ----------
  pano('frente', 4.2, 5.56, 0, 2.15, 0.18, 'vidrio', vidOsc);
  caja(5.0, 5.5, 0, 2.15, 0.1, 0.2, 'liso', 0x211f1e);
  caja(4.2, 4.27, 0, 2.15, 0.04, 0.2, 'metal', blanco);
  caja(5.52, 5.6, 0, 2.15, 0.04, 0.2, 'metal', blanco);
  ventana('frente', 5.6, 7.68, 0.05, 2.15, 0.17, {vidrio: 0x34413f, marco: blanco, grosor: 0.06, saliente: 0.05});
  caja(5.6, 7.68, 0, 0.07, 0.04, 0.2, 'metal', blanco);
  reja(6.85, 7.68, 0.07, 2.15, 4, 4, 0.04);
  // open gate leaf folded against the central pier
  reja(3.44, 4.24, 0.04, 2.1, 5, 5, -0.06);
  caja(3.44, 3.49, 0.04, 2.1, -0.06, 0, 'metal', blanco);
  caja(4.15, 4.2, 0.04, 2.1, -0.06, 0, 'metal', blanco);
  // small notice on the pier
  caja(3.66, 3.92, 2.18, 2.4, -0.02, 0, 'liso', 0x3a3024);
  pano('frente', 3.7, 3.88, 2.23, 2.35, -0.025, 'liso', 0xc39a35);

  // roller shutter housing above the entrance
  caja(4.18, 7.72, 2.15, 2.38, -0.16, 0, 'metal', 0xc9c8c1);
  caja(4.18, 7.72, 2.13, 2.17, -0.18, 0, 'metal', 0x77756f);

  // ---------- PARQUEADERO CLIENTES sign ----------
  caja(4.2, 7.7, 2.44, 2.76, -0.07, 0, 'liso', 0xd8cba8);
  for (let i = 0; i < 3; i++) {
    for (const b of [4.22, 7.0]) {
      const x = b + i * 0.21;
      cuad([x, 2.45, -0.078], [x + 0.11, 2.45, -0.078], [x + 0.23, 2.75, -0.078], [x + 0.12, 2.75, -0.078], 'liso', 0x1d1b19);
    }
  }
  for (let i = 0; i < 8; i++) {
    const x = 4.92 + i * 0.26;
    cuad([x, 2.7, -0.078], [x + 0.13, 2.7, -0.078], [x + 0.16, 2.75, -0.078], [x + 0.03, 2.75, -0.078], 'liso', 0x1d1b19);
  }
  aviso('frente', 4.9, 6.98, 2.47, 2.69, -0.082, 'PARQUEADERO CLIENTES', {fondo: 0xd8cba8, tinta: 0x1d1b19});
  // lamp over the sign
  caja(5.75, 5.97, 2.78, 2.9, -0.14, 0, 'metal', 0x5d5f60);

  // ---------- main yellow signs ----------
  function letrero(a0, a1, arriba, abajo) {
    caja(a0, a1, 4.86, 6.12, -0.14, 0, 'metal', negro);
    pano('frente', a0 + 0.05, a1 - 0.05, 4.91, 6.07, -0.147, 'liso', amarillo);
    const n = 22, s = (a1 - a0 - 0.1) / n;
    for (let i = 1; i < n; i++) {
      const x = a0 + 0.05 + i * s;
      pano('frente', x - 0.012, x + 0.012, 4.91, 6.07, -0.151, 'liso', 0x8c661f);
    }
    aviso('frente', a0 + 0.3, a1 - 0.3, 5.69, 6.02, -0.156, arriba, {fondo: amarillo, tinta: 0x3b2514});
    aviso('frente', a0 + 0.08, a1 - 0.08, 4.97, 5.65, -0.156, abajo, {fondo: amarillo, tinta: negro});
  }
  letrero(0.12, 3.74, 'ROMANOFANTICA', 'MARIN');
  letrero(3.78, 7.68, 'COLCHONES', 'PICOESLIN');

  // ---------- weathering, cable and graffiti on the right pier ----------
  caja(7.98, 8.02, 1.5, 6.3, -0.03, 0, 'metal', 0x79756d);
  pano('frente', 0, 0.32, 0, 0.35, -0.004, 'concreto', muroOsc);
  pano('frente', 7.68, W, 0, 0.3, -0.004, 'concreto', muroOsc);
  for (let i = 0; i < 4; i++) {
    const y = 0.42 + i * 0.25;
    cuad([7.74, y, -0.008], [7.79, y, -0.008], [7.82, y + 0.2, -0.008], [7.77, y + 0.2, -0.008], 'liso', 0x2b2b2d);
    cuad([7.77, y + 0.08, -0.008], [7.94, y + 0.13, -0.008], [7.94, y + 0.18, -0.008], [7.77, y + 0.13, -0.008], 'liso', 0x2b2b2d);
    cuad([7.9, y, -0.008], [7.94, y, -0.008], [7.94, y + 0.18, -0.008], [7.9, y + 0.18, -0.008], 'liso', 0x2b2b2d);
  }
  // antenna stub at the parapet
  caja(7.8, 7.84, 6.47, 7.0, 0.05, 0.09, 'metal', 0x5b5b59);

  // ---------- back facade (inferred) ----------
  // plinth and floor band flush on the rear wall
  pano('fondo', 0, W, 0, 0.4, D - 0.001, 'concreto', muroOsc);
  ventana('fondo', 0.8, 2.6, 3.6, 4.7, D - 0.07, {vidrio: vid, marco: blanco, nx: 3});
  ventana('fondo', 5.4, 7.2, 3.6, 4.7, D - 0.07, {vidrio: vid, marco: blanco, nx: 3});
}
