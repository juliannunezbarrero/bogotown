export const medidas = { ancho: 9.0, fondo: 18.4, alto: 11.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8caa4, CREMA2 = 0xcdbf9b, PIEDRA = 0x8c776b, PIEDRA2 = 0x7d675b;
  const BLANCO = 0xe6e6e0, GRIS = 0x8d8c86, OSCURO = 0x2b2927, REJA = 0xdcd8c8;
  const F = 0.3;      // main facade plane
  const H = 9.4;      // top of the third storey
  const T = 11.6;     // top of the penthouse glazing

  // ---------- MASSING ----------
  caja(0, 9, 2.65, H, F, 6.0, 'concreto', CREMA);
  // open garage behind the gates
  caja(0, 9, 0, 2.65, 4.2, 6.0, 'liso', 0x55504a);
  caja(0, 0.25, 0, 2.65, F, 4.2, 'concreto', CREMA);
  caja(8.75, 9, 0, 2.65, F, 4.2, 'concreto', CREMA);
  caja(0.25, 8.75, 0, 0.06, F, 4.2, 'concreto', 0xb5a78f);
  cuad([0.25, 2.64, F], [8.75, 2.64, F], [8.75, 2.64, 4.2], [0.25, 2.64, 4.2], 'liso', 0x77716a);
  pano('frente', 3.6, 4.6, 0.06, 2.15, 4.18, 'liso', 0x3d2d22);
  // link beside the light well, and rear body
  caja(6.1, 9, 0, H, 6.0, 8.4, 'concreto', CREMA2);
  caja(0, 7.0, 0, H, 8.4, 18.2, 'concreto', CREMA2);
  caja(7.0, 9, 0, H, 8.4, 14.9, 'concreto', CREMA2);

  // ---------- GROUND FLOOR: stone band and gates ----------
  caja(0, 9, 2.65, 3.2, F - 0.12, F, 'concreto', PIEDRA);
  for (let i = 1; i < 6; i++) {
    caja(i * 1.5 - 0.01, i * 1.5 + 0.01, 2.65, 3.2, F - 0.127, F - 0.12, 'liso', PIEDRA2);
  }
  caja(0, 0.25, 0, 2.65, F - 0.05, F, 'concreto', PIEDRA);
  caja(8.75, 9, 0, 2.65, F - 0.05, F, 'concreto', PIEDRA);

  const gz0 = F + 0.05, gz1 = F + 0.1, nP = 4, pw = 8.5 / nP;
  for (let k = 0; k < nP; k++) {
    const a = 0.25 + k * pw, b = a + pw;
    caja(a, a + 0.08, 0.06, 2.65, gz0 - 0.02, gz1 + 0.02, 'metal', REJA);
    caja(b - 0.08, b, 0.06, 2.65, gz0 - 0.02, gz1 + 0.02, 'metal', REJA);
    caja(a, b, 0.08, 0.2, gz0 - 0.01, gz1 + 0.01, 'metal', REJA);
    caja(a, b, 2.47, 2.56, gz0 - 0.01, gz1 + 0.01, 'metal', REJA);
    const n = 10, s = (pw - 0.16) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.08 + i * s;
      if (i > 0) caja(x - 0.016, x + 0.016, 0.2, 2.47, gz0, gz1, 'metal', REJA);
      // staggered short crossbars
      const off = [0.42, 0.72, 0.57][i % 3];
      for (let j = 0; j < 3; j++) {
        const y = off + j * 0.68;
        if (y < 2.4) caja(x, x + s, y - 0.016, y + 0.016, gz0 + 0.005, gz1 - 0.005, 'metal', REJA);
      }
    }
  }
  // small green house-number plate
  caja(5.35, 5.68, 2.5, 2.64, gz0 - 0.05, gz0 - 0.01, 'liso', 0x2f6b43);

  // ---------- MAIN FACADE WINDOWS ----------
  function ventanal(x0, x1, y0, y1, persiana, bajoOscuro) {
    const m = 0.24, z = F - 0.08;
    // stone surround
    caja(x0, x1, y1 - m, y1, z, F, 'concreto', PIEDRA);
    caja(x0, x1, y0, y0 + 0.17, z, F, 'concreto', PIEDRA);
    caja(x0, x0 + m, y0 + 0.17, y1 - m, z, F, 'concreto', PIEDRA);
    caja(x1 - m, x1, y0 + 0.17, y1 - m, z, F, 'concreto', PIEDRA);
    const a = x0 + m, b = x1 - m, c = y0 + 0.17, d = y1 - m, w = b - a;
    pano('frente', a, b, c, d, F - 0.01, 'vidrio', 0x8f9695);
    // pale striped blinds seen in the panes
    const n = 10, base = c + bajoOscuro, s = (d - base) / n;
    for (let i = 0; i < n; i++) {
      pano('frente', a, b, base + i * s + s * 0.3, base + (i + 1) * s, F - 0.018, 'liso', persiana);
    }
    // white aluminium frame: narrow / wide / narrow
    const f0 = F - 0.06;
    caja(a, b, c, c + 0.05, f0 - 0.03, F, 'metal', BLANCO);
    caja(a, b, d - 0.04, d, f0, F, 'metal', BLANCO);
    caja(a, a + 0.04, c, d, f0, F, 'metal', BLANCO);
    caja(b - 0.04, b, c, d, f0, F, 'metal', BLANCO);
    [0.16, 0.76].forEach(t => {
      caja(a + w * t - 0.035, a + w * t + 0.035, c, d, f0, F, 'metal', BLANCO);
    });
  }
  ventanal(0.9, 4.15, 4.1, 5.95, 0xc3c4bd, 0);
  ventanal(4.85, 8.1, 4.1, 5.95, 0xc3c4bd, 0.45);
  ventanal(0.9, 4.15, 6.85, 8.65, 0xd2d4cf, 0);
  ventanal(4.85, 8.1, 6.85, 8.65, 0xd2d4cf, 0);

  // vent plate and cables fixed to the wall
  caja(7.0, 7.25, 8.95, 9.12, F - 0.03, F, 'liso', 0xbcb29b);
  caja(0.5, 0.53, 3.4, 6.7, F - 0.03, F, 'liso', OSCURO);
  caja(0.58, 0.6, 3.5, 6.6, F - 0.03, F, 'liso', OSCURO);
  caja(0.46, 0.68, 6.55, 6.68, F - 0.06, F, 'liso', OSCURO);
  caja(0.48, 0.72, 3.38, 3.48, F - 0.05, F, 'liso', OSCURO);

  // ---------- GLAZED TOP STOREY ----------
  caja(0, 9, H, H + 0.12, F - 0.15, 6.0, 'concreto', GRIS);
  const P = F + 0.1, y0 = H + 0.12;
  caja(0.1, 8.95, y0, T, P, 5.95, 'liso', 0xd4d2c8);
  pano('frente', 0.1, 8.95, y0, T, P - 0.015, 'vidrio', 0xb4c6cb);
  const cortes = [0.1, 0.65, 1.85, 3.05, 3.75, 4.75, 5.85, 6.85, 7.45, 8.4, 8.95];
  pano('frente', 3.05, 3.75, y0, T, P - 0.022, 'vidrio', 0x7c8a89);
  pano('frente', 6.85, 7.45, y0, T, P - 0.022, 'vidrio', 0x8b9998);
  cortes.forEach((x, i) => {
    const g = (i === 3 || i === 6) ? 0.06 : 0.035;
    caja(Math.max(0.1, x - g), Math.min(8.95, x + g), y0, T, P - 0.07, P, 'metal', BLANCO);
  });
  caja(0.1, 8.95, y0, y0 + 0.07, P - 0.07, P, 'metal', BLANCO);
  caja(0.1, 8.95, T - 0.07, T, P - 0.07, P, 'metal', BLANCO);
  // glazing returns along the left side
  pano('izq', P, 3.6, y0, T, 0.085, 'vidrio', 0xa3b5bb);
  [P + 0.04, 1.2, 2.0, 2.8, 3.6].forEach(z => {
    caja(0.03, 0.1, y0, T, z - 0.035, z + 0.035, 'metal', BLANCO);
  });
  caja(0.03, 0.1, y0, y0 + 0.07, P, 3.6, 'metal', BLANCO);
  // doors and windows to the rear terrace
  ventana('fondo', 6.4, 8.4, y0 + 0.05, T - 0.25, 5.95, {vidrio: 0x93a5a9, marco: BLANCO, nx: 2});
  ventana('fondo', 0.8, 5.2, y0 + 0.9, T - 0.25, 5.95, {vidrio: 0x93a5a9, marco: BLANCO, nx: 4});

  // roof: white fascia with a thin grey fibre-cement sheet
  caja(0, 9, T, T + 0.2, F - 0.05, 6.0, 'liso', 0xdedbd0);
  caja(0, 9, T + 0.2, T + 0.27, F - 0.12, 6.0, 'concreto', GRIS);
  for (let i = 0; i < 30; i++) {
    const x = 0.05 + i * 0.3;
    caja(x, x + 0.12, T + 0.27, T + 0.32, F - 0.12, 6.0, 'concreto', 0x99978f);
  }

  // ---------- REAR TERRACE ROOF ----------
  techo(0.15, 6.9, 8.5, 18.1, H + 0.015, 'concreto', 0x9a8f82);
  techo(6.2, 8.9, 6.0, 14.8, H + 0.02, 'concreto', 0x9a8f82);
  const pt = H + 0.9;
  caja(0, 0.15, H, pt, 8.4, 18.2, 'concreto', CREMA2);
  caja(0.15, 6.1, H, pt, 8.4, 8.55, 'concreto', CREMA2);
  caja(6.1, 6.25, H, pt, 6.0, 8.55, 'concreto', CREMA2);
  caja(0.15, 7.0, H, pt, 18.05, 18.2, 'concreto', CREMA2);
  caja(6.85, 7.0, H, pt, 14.9, 18.05, 'concreto', CREMA2);
  caja(6.85, 9, H, pt, 14.75, 14.9, 'concreto', CREMA2);
  caja(8.85, 9, H, pt, 6.0, 14.75, 'concreto', CREMA2);

  // ---------- REAR AND LIGHT-WELL WINDOWS ----------
  const vb = {vidrio: 0x87959a, marco: BLANCO, nx: 3};
  [4.2, 6.95].forEach(y => {
    ventana('fondo', 0.8, 3.0, y, y + 1.45, 18.2, vb);
    ventana('fondo', 4.0, 6.2, y, y + 1.45, 18.2, vb);
    ventana('fondo', 7.5, 8.5, y, y + 1.2, 14.9, {vidrio: 0x87959a, marco: BLANCO, nx: 2});
    ventana('fondo', 1.2, 2.8, y, y + 1.4, 6.0, {vidrio: 0x87959a, marco: BLANCO, nx: 2});
    ventana('fondo', 3.8, 5.2, y, y + 1.4, 6.0, {vidrio: 0x87959a, marco: BLANCO, nx: 2});
    ventana('frente', 1.2, 2.8, y, y + 1.4, 8.4, {vidrio: 0x87959a, marco: BLANCO, nx: 2});
    ventana('frente', 3.8, 5.2, y, y + 1.4, 8.4, {vidrio: 0x87959a, marco: BLANCO, nx: 2});
  });
  ventana('fondo', 0.8, 3.0, 1.0, 2.4, 18.2, vb);
  pano('fondo', 4.4, 5.4, 0, 2.15, 18.215, 'metal', 0x6b6a66);
}
