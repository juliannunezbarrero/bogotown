export const medidas = { ancho: 10.1, fondo: 31.2, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 31.2;
  const NEGRO = 0x25272b, NEGRO2 = 0x2f3237, PERSIANA = 0x2b2e34, LAMA = 0x363a41;
  const BEIGE = 0xb9b3a8, LATERAL = 0x34363a, ZINC = 0x8d928f, FONDO = 0x8a857c;

  // ---------- Main warehouse volume ----------
  caja(0, W, 0, 6.2, 0.25, D, 'concreto', LATERAL);

  // ---------- Low gabled roof, ridge running front to back ----------
  const zr0 = 0.35, zr1 = D - 0.2, ye = 6.22, yr = 6.72, xm = W / 2;
  cuad([0.15, ye, zr0], [xm, yr, zr0], [xm, yr, zr1], [0.15, ye, zr1], 'metal', ZINC);
  cuad([W - 0.15, ye, zr0], [xm, yr, zr0], [xm, yr, zr1], [W - 0.15, ye, zr1], 'metal', ZINC);
  caja(xm - 0.15, xm + 0.15, yr - 0.06, yr + 0.04, zr0, zr1, 'metal', 0x7b807e);
  // side copings
  caja(0, 0.15, 6.2, 6.36, 0.35, D, 'liso', NEGRO);
  caja(W - 0.15, W, 6.2, 6.36, 0.35, D, 'liso', NEGRO);
  // back parapet closing the gable
  caja(0, W, 6.2, 6.8, D - 0.2, D, 'concreto', FONDO);
  // translucent roof sheets and sheet joints
  const h = (x) => ye + (yr - ye) * (1 - Math.abs(x - xm) / (xm - 0.15));
  for (let i = 0; i < 5; i++) {
    const z0 = 3.5 + i * 5.4, z1 = z0 + 2.6;
    for (const [a, b] of [[1.6, 2.5], [7.6, 8.5]]) {
      cuad([a, h(a) + 0.025, z0], [b, h(b) + 0.025, z0],
           [b, h(b) + 0.025, z1], [a, h(a) + 0.025, z1], 'liso', 0xc3cac6);
    }
  }

  // ---------- Top fascia: black vertical corrugated cladding ----------
  caja(0, W, 5.92, 6.88, -0.06, 0.35, 'metal', NEGRO);
  const nr = 44;
  for (let i = 0; i < nr; i++) {
    const x = 0.06 + i * (W - 0.12) / nr;
    caja(x, x + 0.1, 5.96, 6.86, -0.1, -0.06, 'metal', NEGRO2);
  }
  caja(0, W, 6.88, 6.95, -0.1, 0.38, 'metal', 0x747976);
  caja(0, W, 5.86, 5.94, -0.11, 0.25, 'metal', 0x1b1d20);

  // ---------- Upper window strip: five panes + beige blind panel ----------
  caja(0, 0.22, 4.5, 5.9, 0, 0.25, 'liso', NEGRO);
  caja(W - 0.18, W, 4.5, 5.9, 0, 0.25, 'liso', NEGRO);
  const wx0 = 0.22, wx1 = 7.65, n = 5, paso = (wx1 - wx0) / n;
  const vidrios = [0x6d7274, 0x666b6e, 0x72767a, 0x696e70, 0x747879];
  for (let i = 0; i < n; i++) {
    const a = wx0 + i * paso;
    ventana('frente', a + 0.03, a + paso - 0.03, 4.56, 5.86, 0.22,
      { vidrio: vidrios[i], marco: 0x1f2124, grosor: 0.06, saliente: 0.07 });
    if (i > 0) caja(a - 0.04, a + 0.04, 4.5, 5.9, 0.08, 0.25, 'metal', 0x1f2124);
  }
  caja(wx1, W - 0.18, 4.5, 5.9, 0.06, 0.25, 'liso', BEIGE);
  caja(wx1 - 0.04, wx1 + 0.05, 4.5, 5.9, 0.03, 0.25, 'metal', 0x1f2124);

  // ---------- Projecting lintel over the shutters ----------
  caja(0, W, 4.2, 4.5, -0.12, 0.25, 'metal', NEGRO);
  caja(0, W, 4.48, 4.54, -0.18, 0.25, 'metal', 0x3b3e43);
  for (let i = 0; i < nr; i++) {
    const x = 0.06 + i * (W - 0.12) / nr;
    caja(x, x + 0.1, 4.22, 4.46, -0.15, -0.12, 'metal', NEGRO2);
  }

  // ---------- Ground floor frame ----------
  caja(0, 0.36, 0, 4.2, 0, 0.25, 'liso', NEGRO);
  caja(W - 0.22, W, 0, 4.2, 0, 0.25, 'liso', NEGRO);
  caja(8.08, 8.34, 0, 4.2, 0.02, 0.25, 'metal', NEGRO);
  caja(0.36, W - 0.22, 0, 0.08, 0.02, 0.25, 'concreto', 0x5b5a57);

  // ---------- Roller shutters with horizontal slats ----------
  const cortinas = [[0.36, 4.5], [4.58, 8.08], [8.34, W - 0.22]];
  const ns = 28, y0 = 0.1, dy = (4.2 - y0) / ns;
  for (const [a, b] of cortinas) {
    pano('frente', a, b, 0.08, 4.2, 0.2, 'metal', PERSIANA);
    for (let j = 0; j < ns; j++) {
      const y = y0 + j * dy;
      caja(a, b, y, y + dy * 0.68, 0.15, 0.25, 'metal', j % 7 === 3 ? 0x32363d : LAMA);
    }
    caja(a, b, 0.08, 0.2, 0.11, 0.25, 'metal', 0x202226);
  }
  // guide rail between the two wide shutters
  caja(4.5, 4.58, 0.08, 4.2, 0.1, 0.25, 'metal', NEGRO);

  // Pedestrian door set in the second shutter
  caja(6.98, 7.04, 0.08, 2.25, 0.1, 0.25, 'metal', 0x1c1e21);
  caja(7.92, 7.98, 0.08, 2.25, 0.1, 0.25, 'metal', 0x1c1e21);
  caja(6.98, 7.98, 2.25, 2.32, 0.1, 0.25, 'metal', 0x1c1e21);
  caja(7.78, 7.84, 1.0, 1.16, 0.09, 0.25, 'metal', 0x9a9c9c);
  // small yellow notice and shutter locks
  caja(7.62, 7.88, 2.45, 2.67, 0.12, 0.25, 'liso', 0xc9a63a);
  caja(2.3, 2.5, 0.22, 0.32, 0.1, 0.25, 'metal', 0x85888a);
  caja(5.7, 5.9, 0.22, 0.32, 0.1, 0.25, 'metal', 0x85888a);
  // lamp below the lintel, right end
  caja(8.6, 8.85, 4.08, 4.2, -0.04, 0.2, 'liso', 0xb8bab8);

  // ---------- Back facade: plain wall with high windows and service door ----------
  rejilla(0.8, W - 0.8, 4.2, 5.4, 4, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, D - 0.0,
      { vidrio: 0x687074, marco: 0x3a3c3f, saliente: 0, nx: 2, ny: 1 });
  }, { margenX: 0.3, margenY: 0.1 });
  pano('fondo', 4.4, 5.6, 0, 2.3, D, 'metal', 0x45494d);
}
