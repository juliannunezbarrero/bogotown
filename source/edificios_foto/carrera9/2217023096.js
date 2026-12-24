export const medidas = { ancho: 12.5, fondo: 6.2, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x94897a, ZOCALO = 0x82776a, TEJA = 0xa9705a, TEJA2 = 0x8c5745;
  const LAD = 0xb0593c, LAD2 = 0xbb7860, CREMA = 0xb9a684, GRIS = 0x8a8780;
  const LAMINA = 0x6d6e6b, OSC = 0x24231f, BRONCE = 0x6b5b43, BLANCO = 0xd6d6d0;

  // ---------- volumes ----------
  caja(0, 12.5, 0, 3.3, 0, 3.2, 'concreto', MURO);            // front single-storey house
  caja(0, 4.6, 0, 5.05, 2.2, 6.1, 'ladrillo', LAD);           // set-back brick storey, left
  caja(4.6, 7.4, 0, 7.2, 3.2, 6.1, 'concreto', GRIS);         // body under the covered terrace
  caja(7.4, 12.5, 0, 8.0, 3.2, 6.1, 'liso', CREMA);           // tall cream body, right
  caja(7.4, 10.2, 8.0, 8.92, 3.7, 6.1, 'ladrillo', LAD2);     // rooftop brick room

  // ---------- front wall base ----------
  caja(0, 3.18, 0, 0.35, -0.03, 0.02, 'concreto', ZOCALO);
  caja(4.08, 12.5, 0, 0.35, -0.03, 0.02, 'concreto', ZOCALO);

  // ---------- clay tile roof ----------
  const yr = z => 3.34 + 0.15 * (z + 0.35);
  const tejado = (x0, x1, zf, n) => {
    const zi = -0.35;
    cuad([x0, yr(zi), zi], [x1, yr(zi), zi], [x1, yr(zf), zf], [x0, yr(zf), zf], 'liso', TEJA2);
    const w = (x1 - x0) / n, h = 0.09;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m1 = a + w * 0.3, m2 = a + w * 0.6, b = a + w * 0.9;
      const col = i % 3 === 0 ? 0xb58068 : (i % 3 === 1 ? TEJA : 0x9c6650);
      cuad([a, yr(zi), zi], [m1, yr(zi) + h, zi], [m1, yr(zf) + h, zf], [a, yr(zf), zf], 'liso', col);
      cuad([m1, yr(zi) + h, zi], [m2, yr(zi) + h, zi], [m2, yr(zf) + h, zf], [m1, yr(zf) + h, zf], 'liso', col);
      cuad([m2, yr(zi) + h, zi], [b, yr(zi), zi], [b, yr(zf), zf], [m2, yr(zf) + h, zf], 'liso', col);
      cuad([a, yr(zi), zi], [m1, yr(zi) + h, zi], [m2, yr(zi) + h, zi], [b, yr(zi), zi], 'liso', 0x6e4638);
    }
  };
  tejado(0, 4.6, 2.2, 20);
  tejado(4.6, 12.5, 3.2, 34);
  cuad([0, 3.3, 0], [0, 3.3, 2.2], [0, yr(2.2), 2.2], [0, yr(0), 0], 'concreto', MURO);
  cuad([12.5, 3.3, 0], [12.5, 3.3, 3.2], [12.5, yr(3.2), 3.2], [12.5, yr(0), 0], 'concreto', MURO);
  caja(0, 12.5, 3.26, 3.4, -0.06, 0.05, 'concreto', 0x7d7265);

  // ---------- grilles ----------
  const reja = (a0, a1, y0, y1, n, col) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.025) * i / n;
      caja(x, x + 0.025, y0, y1, -0.1, -0.05, 'metal', col);
    }
    caja(a0, a1, y0, y0 + 0.04, -0.1, 0, 'metal', col);
    caja(a0, a1, y1 - 0.04, y1, -0.1, 0, 'metal', col);
    caja(a0, a1, (y0 + y1) / 2 - 0.015, (y0 + y1) / 2 + 0.015, -0.1, -0.05, 'metal', col);
  };
  const aspa = (a0, a1, y0, y1, z, col) => {
    const t = 0.025;
    cuad([a0, y0, z], [a0 + t, y0, z], [a1, y1, z], [a1 - t, y1, z], 'metal', col);
    cuad([a1 - t, y0, z], [a1, y0, z], [a0 + t, y1, z], [a0, y1, z], 'metal', col);
  };

  // wide bronze window next to the door
  ventana('frente', 1.3, 3.16, 1.1, 2.42, 0, { vidrio: 0x4a463c, marco: BRONCE, nx: 4, ny: 2 });
  rejilla(1.36, 3.1, 1.16, 2.36, 4, 2, (a0, a1, y0, y1) => aspa(a0, a1, y0, y1, -0.075, 0x7d6c50));
  caja(1.25, 3.18, 1.02, 1.1, -0.08, 0, 'concreto', 0x857a6b);

  // metal door
  caja(3.18, 4.08, 0, 2.4, -0.05, 0.02, 'metal', 0x5e4f39);
  pano('frente', 3.25, 4.01, 0.05, 1.05, -0.06, 'metal', 0x8a7657);
  for (let i = 0; i < 6; i++) {
    const x = 3.29 + i * 0.12;
    caja(x, x + 0.04, 0.1, 1.0, -0.08, -0.05, 'metal', 0x766449);
  }
  ventana('frente', 3.27, 3.99, 1.1, 2.3, -0.05, { vidrio: 0x35322b, marco: 0x7d6a4c, grosor: 0.05, saliente: 0.03 });
  rejilla(3.32, 3.94, 1.15, 2.25, 2, 3, (a0, a1, y0, y1) => aspa(a0, a1, y0, y1, -0.09, 0x8a7657));
  caja(3.88, 3.94, 0.98, 1.1, -0.11, -0.05, 'metal', 0x2f2b25);
  caja(3.15, 4.12, 0, 0.05, -0.15, 0, 'concreto', 0x9b9589);

  // white corrugated canopy above the door
  for (let i = 0; i < 10; i++) {
    const a = 2.55 + i * 0.145, m = a + 0.0725, b = a + 0.145;
    cuad([a, 3.16, 0], [m, 3.2, 0], [m, 2.96, -0.65], [a, 2.92, -0.65], 'metal', 0xe4e6e6);
    cuad([m, 3.2, 0], [b, 3.16, 0], [b, 2.92, -0.65], [m, 2.96, -0.65], 'metal', 0xc3c7c8);
  }
  caja(2.6, 2.63, 2.9, 2.94, -0.6, 0, 'metal', 0x777777);
  caja(3.92, 3.95, 2.9, 2.94, -0.6, 0, 'metal', 0x777777);

  // drain pipe with elbow
  caja(0.95, 1.07, 0, 2.42, -0.15, -0.03, 'liso', 0xb5a98d);
  caja(0.93, 1.09, 2.36, 2.54, -0.17, 0, 'liso', 0xb5a98d);
  caja(0.93, 1.09, 1.2, 1.27, -0.17, 0, 'liso', 0x9c9178);
  caja(0.93, 1.09, 0.3, 0.37, -0.17, 0, 'liso', 0x9c9178);

  // small meter boxes
  caja(2.08, 2.2, 0.88, 1.02, -0.08, 0, 'liso', 0xd2cec4);
  caja(2.52, 2.64, 0.86, 1.0, -0.08, 0, 'liso', 0xd2cec4);

  // low dark window, centre-right
  ventana('frente', 8.05, 8.97, 0.15, 0.9, 0, { vidrio: 0x25272a, marco: 0x302d29, nx: 2 });
  reja(8.1, 8.92, 0.2, 0.85, 6, 0x4a4742);

  // white barred window, right end
  ventana('frente', 11.05, 12.4, 1.0, 2.7, 0, { vidrio: 0x7d8488, marco: BLANCO, nx: 3 });
  reja(11.08, 12.37, 1.05, 2.65, 11, BLANCO);
  caja(11.0, 12.45, 0.92, 1.0, -0.1, 0, 'concreto', 0x9c9284);

  // ---------- set-back brick storey, left ----------
  caja(0.05, 0.25, 3.5, 5.0, 2.16, 2.25, 'concreto', 0x9a9185);
  caja(1.15, 1.33, 3.5, 4.55, 2.16, 2.25, 'concreto', 0x9a9185);
  caja(3.4, 3.6, 3.5, 5.0, 2.16, 2.25, 'concreto', 0x9a9185);
  caja(0, 4.6, 5.05, 5.12, 2.05, 6.15, 'metal', LAMINA);
  for (let i = 0; i < 23; i++) {
    caja(i * 0.2 + 0.04, i * 0.2 + 0.12, 5.12, 5.15, 2.05, 6.15, 'metal', 0x7b7b77);
  }

  // ---------- covered terrace ----------
  caja(4.6, 4.85, 7.2, 8.2, 3.2, 6.1, 'concreto', 0xa39c8d);
  caja(4.85, 7.4, 7.2, 8.2, 5.0, 6.1, 'liso', OSC);
  caja(4.85, 7.4, 7.2, 7.5, 3.2, 3.32, 'concreto', GRIS);
  caja(6.1, 6.22, 7.5, 8.2, 3.2, 3.32, 'concreto', 0x8f897d);
  caja(7.28, 7.4, 7.5, 8.2, 3.2, 3.32, 'concreto', 0x8f897d);
  caja(4.6, 6.15, 8.2, 8.29, 2.9, 6.15, 'metal', 0x585b58);
  caja(6.0, 7.45, 8.27, 8.37, 2.9, 6.15, 'metal', 0x666a66);
  caja(7.33, 7.4, 8.0, 8.27, 3.25, 6.1, 'concreto', GRIS);
  ventana('frente', 5.1, 6.7, 5.3, 6.6, 3.2, { vidrio: 0x3c4448, marco: 0x4a4a46, nx: 3 });

  // ---------- cream upper body ----------
  ventana('frente', 8.2, 9.65, 6.15, 7.68, 3.2, { vidrio: 0x3f484d, marco: 0x4b4a45, nx: 2 });
  ventana('frente', 10.2, 12.2, 6.15, 7.68, 3.2, { vidrio: 0x3f484d, marco: 0x4b4a45, nx: 3 });
  caja(8.1, 12.3, 6.05, 6.15, 3.1, 3.2, 'concreto', 0xa39c8d);
  caja(7.4, 12.5, 4.95, 5.12, 3.12, 3.2, 'concreto', 0xa09783);
  caja(12.36, 12.46, 3.9, 7.85, 3.08, 3.2, 'liso', 0xc9c7bf);   // downpipe

  // corrugated roof with pale fascia
  caja(7.4, 12.5, 7.84, 8.0, 2.9, 3.2, 'liso', 0xa9adab);
  caja(7.4, 12.5, 8.0, 8.05, 2.85, 6.15, 'metal', LAMINA);
  for (let i = 0; i < 25; i++) {
    const x = 7.42 + i * 0.203;
    caja(x, x + 0.1, 8.05, 8.09, 2.85, x < 10.15 ? 3.7 : 6.15, 'metal', 0x565a59);
  }

  // rooftop brick room
  caja(8.7, 9.38, 8.42, 8.86, 3.67, 3.72, 'liso', OSC);
  caja(8.64, 9.44, 8.36, 8.42, 3.64, 3.72, 'concreto', 0x9a8f80);
  caja(7.35, 10.3, 8.92, 9.0, 3.5, 6.15, 'metal', 0x5b5f58);
  caja(10.2, 10.3, 8.05, 8.92, 3.72, 3.82, 'metal', 0x9a9c9a);
  caja(9.85, 9.88, 9.0, 9.1, 3.9, 3.93, 'metal', 0x777777);

  // ---------- rear ----------
  ventana('fondo', 0.8, 2.0, 1.1, 2.4, 6.1, { vidrio: 0x4b5357, marco: 0x5a5852, nx: 2 });
  ventana('fondo', 2.8, 4.0, 3.5, 4.6, 6.1, { vidrio: 0x4b5357, marco: 0x5a5852, nx: 2 });
  for (let f = 0; f < 3; f++) {
    const y = 1.1 + f * 2.5;
    ventana('fondo', 5.3, 6.7, y, y + 1.25, 6.1, { vidrio: 0x4b5357, marco: 0x5a5852, nx: 2 });
    ventana('fondo', 8.2, 9.6, y, y + 1.25, 6.1, { vidrio: 0x4b5357, marco: 0x5a5852, nx: 2 });
    ventana('fondo', 10.4, 11.8, y, y + 1.25, 6.1, { vidrio: 0x4b5357, marco: 0x5a5852, nx: 2 });
  }
}
