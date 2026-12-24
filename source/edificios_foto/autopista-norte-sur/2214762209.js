export const medidas = { ancho: 6.0, fondo: 14.1, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.0, D = 13.8, H = 5.1;
  const blanco = 0xdcdad2, zocalo = 0x8f8b84, teja = 0xa3654a, tejaOsc = 0x8a503a;
  const marco = 0xf0efea, vidrio = 0x39444a, madera = 0x5b3d2b, reja = 0xe6e5df;
  const zr = 7.0, yr = 6.7, ye = 5.05, zf = -0.5, zb = 14.1;

  // Main volume
  caja(0, W, 0, H, 0, D, 'liso', blanco);

  // Plinth and string course on the main facade
  caja(0, 3.0, 0, 0.45, -0.05, 0, 'concreto', zocalo);
  caja(4.0, W, 0, 0.45, -0.05, 0, 'concreto', zocalo);
  caja(0, W, 2.62, 2.74, -0.06, 0, 'liso', 0xc9c6bc);

  // Gable walls
  for (const x of [0.01, W - 0.01]) {
    cuad([x, H - 0.02, 0], [x, H - 0.02, D], [x, yr - 0.04, zr + 0.05], [x, yr - 0.04, zr - 0.05], 'liso', blanco);
  }

  // Clay tile roof, two slopes with soffits
  inclinado(0, W, ye, zf, yr, zr, 'ladrillo', teja);
  inclinado(0, W, ye, zb, yr, zr, 'ladrillo', teja);
  cuad([0, ye - 0.05, zf], [W, ye - 0.05, zf], [W, yr - 0.05, zr], [0, yr - 0.05, zr], 'liso', tejaOsc);
  cuad([0, ye - 0.05, zb], [W, ye - 0.05, zb], [W, yr - 0.05, zr], [0, yr - 0.05, zr], 'liso', tejaOsc);

  // Rows of curved tiles
  const n = 24, paso = W / n;
  for (let i = 0; i < n; i++) {
    const a = i * paso + 0.03, b = (i + 1) * paso - 0.03, m = (a + b) / 2;
    const c = i % 3 === 0 ? tejaOsc : (i % 3 === 1 ? teja : 0xb0725a);
    for (const z of [zf, zb]) {
      cuad([a, ye + 0.005, z], [m, ye + 0.075, z], [m, yr + 0.075, zr], [a, yr + 0.005, zr], 'liso', c);
      cuad([m, ye + 0.075, z], [b, ye + 0.005, z], [b, yr + 0.005, zr], [m, yr + 0.075, zr], 'liso', c);
    }
  }
  // Ridge cap, fascias and gutter
  caja(0, W, yr - 0.08, 6.85, zr - 0.13, zr + 0.13, 'liso', tejaOsc);
  caja(0, W, ye - 0.16, ye + 0.01, zf, zf + 0.08, 'liso', marco);
  caja(0, W, ye - 0.16, ye + 0.01, zb - 0.08, zb, 'liso', marco);
  // Rafter ends supporting the front eave
  for (let i = 0; i < 9; i++) {
    const x = 0.1 + i * 0.7125;
    caja(x, x + 0.1, ye - 0.15, ye - 0.03, zf + 0.06, 0.02, 'liso', madera);
  }

  // Window with sill and white vertical security bars
  function ventanaReja(a0, a1, y0, y1, nx) {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: vidrio, marco: marco, nx: nx, ny: 1 });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.1, y0, -0.16, 0, 'concreto', 0xc4c0b6);
    caja(a0, a1, y0, y0 + 0.04, -0.14, 0, 'metal', reja);
    caja(a0, a1, y1 - 0.04, y1, -0.14, 0, 'metal', reja);
    caja(a0, a1, (y0 + y1) / 2 - 0.02, (y0 + y1) / 2 + 0.02, -0.14, -0.11, 'metal', reja);
    const k = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= k; i++) {
      const x = a0 + (a1 - a0 - 0.025) * i / k;
      caja(x, x + 0.025, y0, y1, -0.14, -0.115, 'metal', reja);
    }
  }

  // Ground floor
  ventanaReja(0.5, 2.6, 0.95, 2.3, 3);
  ventanaReja(4.35, 5.55, 0.95, 2.3, 2);
  // Entrance door with surround, fanlight and step
  caja(3.0, 3.09, 0, 2.4, -0.1, 0, 'liso', marco);
  caja(3.91, 4.0, 0, 2.4, -0.1, 0, 'liso', marco);
  caja(3.0, 4.0, 2.31, 2.42, -0.1, 0, 'liso', marco);
  caja(3.09, 3.91, 0.1, 2.02, -0.03, 0, 'liso', madera);
  rejilla(3.15, 3.85, 0.2, 1.95, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.036, 'liso', 0x6e4b35);
  }, { margenX: 0.04, margenY: 0.05 });
  ventana('frente', 3.09, 3.91, 2.04, 2.31, 0, { vidrio: vidrio, marco: marco, grosor: 0.04 });
  caja(3.74, 3.79, 0.98, 1.12, -0.08, 0, 'metal', 0xb8b3a6);
  caja(2.95, 4.05, 0, 0.1, -0.35, 0, 'concreto', zocalo);

  // Upper floor
  ventanaReja(0.5, 2.6, 3.3, 4.55, 3);
  ventanaReja(3.4, 5.5, 3.3, 4.55, 3);

  // Downpipe
  caja(5.84, 5.92, 0.1, 4.95, -0.09, 0, 'metal', 0xc8c6c0);
  caja(5.84, 5.92, 4.87, 4.95, zf + 0.04, 0, 'metal', 0xc8c6c0);

  // Back facade (inferred)
  ventana('fondo', 0.6, 2.4, 3.3, 4.5, D, { vidrio: vidrio, marco: marco, nx: 2 });
  ventana('fondo', 3.6, 5.4, 3.3, 4.5, D, { vidrio: vidrio, marco: marco, nx: 2 });
  ventana('fondo', 0.6, 2.4, 0.95, 2.25, D, { vidrio: vidrio, marco: marco, nx: 2 });
  caja(3.9, 4.8, 0, 2.15, D, D + 0.05, 'metal', 0x8b8e8c);
  caja(0, W, 2.62, 2.74, D, D + 0.05, 'liso', 0xc9c6bc);

  // Blank party walls with a weathered base
  pano('izq', 0, D, 0, 0.45, -0.0, 'concreto', zocalo);
  pano('der', 0, D, 0, 0.45, W, 'concreto', zocalo);
}
