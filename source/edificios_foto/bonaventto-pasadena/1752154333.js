export const medidas = { ancho: 12.6, fondo: 29.7, alto: 5.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.6;
  const NEGRO = 0x25272b, PANEL = 0x303236, MARCO = 0x1d1f23;
  const LAMA = 0x6e3a2b, TEJA = 0x6b3034, TEJA2 = 0x7a393b;
  const CREMA = 0xb9b5a8, FIBRO = 0xd2d0c6, MURO = 0xd6d3ca, VID = 0x5b6b78;
  const F = 0.2; // facade plane
  const HZ = 5.5; // front of the house behind the carport

  // ---------- House behind the carport (inferred, hidden from the street) ----------
  caja(0, W, 0, 4.6, HZ, 16.5, 'liso', MURO);
  caja(0, W, 0, 3.6, 16.5, 24.85, 'liso', MURO);
  caja(8.75, W, 0, 3.0, 24.85, 29.65, 'liso', MURO);
  inclinado(0, W, 4.6, HZ, 5.6, 11, 'liso', 0x8a4a38);
  cuad([0, 5.6, 11], [W, 5.6, 11], [W, 4.6, 16.5], [0, 4.6, 16.5], 'liso', 0x8a4a38);
  for (const x of [0, W]) {
    cuad([x, 4.55, HZ], [x, 4.6, HZ], [x, 5.6, 11], [x, 4.55, 11], 'liso', MURO);
    cuad([x, 4.55, 11], [x, 5.6, 11], [x, 4.6, 16.5], [x, 4.55, 16.5], 'liso', MURO);
  }
  caja(0, W, 5.56, 5.65, 10.9, 11.1, 'liso', 0x7a4032);
  techo(0.15, W - 0.15, 16.6, 24.7, 3.62, 'concreto', 0x9a978f);
  techo(8.9, W - 0.15, 24.9, 29.5, 3.02, 'concreto', 0x9a978f);
  // parapet of the rear volume
  caja(0, 0.15, 3.6, 3.85, 16.5, 24.85, 'liso', MURO);
  caja(W - 0.15, W, 3.6, 3.85, 16.5, 24.85, 'liso', MURO);
  caja(0, W, 3.6, 3.85, 24.7, 24.85, 'liso', MURO);
  // house front, inside the carport
  rejilla(0.4, W - 0.4, 3.05, 3.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, HZ, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.2, margenY: 0 });
  ventana('frente', 0.8, 3.8, 0.9, 2.4, HZ, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 8.4, 11.6, 0.9, 2.4, HZ, { vidrio: VID, marco: MARCO, nx: 3 });
  caja(5.4, 6.5, 0, 2.3, HZ - 0.06, HZ + 0.02, 'liso', 0x4a2e22);
  // back
  ventana('fondo', 1.0, 3.2, 1.0, 2.4, 24.85, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 5.0, 7.4, 0.1, 2.4, 24.85, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 9.7, 11.6, 1.0, 2.3, 29.65, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- Carport side walls ----------
  caja(0, 0.15, 0, 3.45, F, HZ, 'liso', MURO);
  caja(W - 0.15, W, 0, 3.45, F, HZ, 'liso', MURO);

  // ---------- Street enclosure ----------
  // left: two large black sheet-metal leaves over a low brick kerb
  caja(0, 4.8, 0, 0.17, F - 0.03, F + 0.12, 'ladrillo', 0x8f5341);
  caja(0, 4.8, 0.17, 3.05, F, F + 0.1, 'liso', PANEL);
  for (const [a, b] of [[0, 0.13], [2.28, 2.42], [4.62, 4.8]])
    caja(a, b, 0.0, 3.05, F - 0.07, F + 0.05, 'metal', NEGRO);
  for (const y of [0.17, 1.55, 2.93])
    caja(0.1, 4.7, y, y + 0.09, F - 0.05, F + 0.05, 'metal', NEGRO);

  // slatted gates
  const porton = (cols) => {
    const a = cols[0][0], b = cols[cols.length - 1][1];
    caja(a - 0.05, b + 0.05, 0, 2.5, F + 0.04, F + 0.12, 'liso', 0x17181a);
    caja(a - 0.05, b + 0.05, 2.46, 2.56, F - 0.05, F + 0.1, 'metal', NEGRO);
    caja(a - 0.05, b + 0.05, 0, 0.08, F - 0.04, F + 0.1, 'metal', NEGRO);
    cols.forEach(([c0, c1], i) => {
      for (let k = 0; k < 17; k++) {
        const y = 0.1 + k * 0.138;
        caja(c0, c1, y, y + 0.105, F - 0.01, F + 0.05, 'liso', k % 3 === 1 ? 0x77412f : LAMA);
      }
      if (i > 0) caja(cols[i - 1][1], c0, 0, 2.5, F - 0.05, F + 0.08, 'metal', NEGRO);
    });
  };
  porton([[4.93, 6.58], [6.69, 7.5], [7.61, 8.42]]);
  porton([[8.96, 10.05], [10.16, 11.25], [11.36, 12.42]]);
  // black panels above the first gate
  caja(4.75, 8.5, 2.52, 3.05, F, F + 0.1, 'liso', PANEL);
  caja(6.55, 6.67, 2.5, 3.05, F - 0.05, F + 0.05, 'metal', NEGRO);
  // pillar with house number
  caja(8.47, 8.9, 0, 3.05, F - 0.07, F + 0.13, 'metal', NEGRO);
  caja(W - 0.13, W, 0, 3.05, F - 0.07, F + 0.13, 'metal', NEGRO);
  // light strip above the second gate
  caja(8.85, 12.5, 2.93, 3.05, F, F + 0.1, 'metal', NEGRO);
  ventana('frente', 8.92, 12.45, 2.56, 2.94, F + 0.04, { vidrio: 0x9fb0ba, marco: NEGRO, nx: 3, grosor: 0.05 });
  // number plaque with its little carriage ornament
  caja(8.42, 8.84, 2.48, 2.64, F - 0.11, F - 0.06, 'liso', 0xd8d4c6);
  aviso('frente', 8.43, 8.83, 2.49, 2.63, F - 0.115, '106 A 61', { fondo: 0xd8d4c6, tinta: 0x222222 });
  caja(8.45, 8.6, 2.63, 2.71, F - 0.1, F - 0.06, 'liso', 0xc9c5b8);
  caja(8.63, 8.79, 2.63, 2.75, F - 0.1, F - 0.06, 'liso', 0xc9c5b8);
  // lock and doorbell
  caja(7.7, 7.88, 1.22, 1.4, F - 0.05, F + 0.02, 'metal', 0x77706a);
  caja(8.64, 8.76, 1.6, 1.72, F - 0.1, F - 0.06, 'metal', 0x55585c);
  caja(8.65, 8.74, 1.42, 1.5, F - 0.09, F - 0.06, 'liso', 0xd5d5d5);

  // ---------- Tiled eave over the pavement ----------
  caja(0, W, 2.98, 3.06, -0.55, F + 0.15, 'liso', CREMA);
  caja(0, W, 3.05, 3.5, F, F + 0.12, 'liso', NEGRO);
  const N = 42, d = W / N;
  const hilada = (y0, z0, y1, z1, col, col2) => {
    for (let i = 0; i < N; i++) {
      const x = i * d, h = 0.065;
      const xs = [x, x + d * 0.4, x + d * 0.55, x + d * 0.85, x + d];
      const hs = [0, 0, h, h, 0];
      for (let k = 0; k < 4; k++) {
        const xa = Math.min(W, xs[k]), xb = Math.min(W, xs[k + 1]);
        cuad([xa, y0 + hs[k], z0], [xb, y0 + hs[k + 1], z0],
             [xb, y1 + hs[k + 1], z1], [xa, y1 + hs[k], z1],
             'liso', k === 2 ? col2 : col);
      }
    }
  };
  hilada(3.06, -0.62, 3.28, -0.2, TEJA, TEJA2);
  hilada(3.31, -0.24, 3.53, F + 0.12, TEJA, TEJA2);
  for (const x of [0, W])
    cuad([x, 3.03, -0.55], [x, 3.09, -0.55], [x, 3.5, F + 0.1], [x, 3.03, F + 0.1], 'liso', TEJA);

  // ---------- Black railing carrying the light roof ----------
  const rz0 = F + 0.02, rz1 = F + 0.11;
  caja(0, W, 3.49, 3.55, rz0, rz1, 'metal', NEGRO);
  caja(0, W, 4.06, 4.17, rz0 - 0.03, rz1 + 0.02, 'metal', NEGRO);
  const postes = [0, 2.25, 4.45, 7.9, 10.2, W - 0.13];
  for (const x of postes) {
    caja(x, x + 0.13, 3.45, 4.1, rz0 - 0.02, rz1 + 0.02, 'metal', NEGRO);
    // rafters running back to the house
    caja(x + 0.02, x + 0.1, 4.0, 4.1, rz1, HZ + 0.02, 'metal', NEGRO);
  }
  for (let x = 0.27; x < W - 0.2; x += 0.165)
    caja(x, x + 0.022, 3.52, 4.08, rz0 + 0.03, rz0 + 0.055, 'metal', NEGRO);
  // diagonal braces
  for (let i = 0; i < postes.length - 1; i++) {
    const a = postes[i] + 0.1, b = Math.min(a + 1.4, postes[i + 1]);
    cuad([a, 4.0, rz1], [a, 4.09, rz1], [b, 4.09, 2.6], [b, 4.0, 2.6], 'metal', NEGRO);
  }
  caja(0, W, 4.0, 4.1, 2.55, 2.65, 'metal', NEGRO);
  // open sides
  for (const x of [0.03, W - 0.07]) {
    for (let z = 0.6; z < HZ - 0.1; z += 0.33)
      caja(x, x + 0.03, 3.43, 4.05, z, z + 0.03, 'metal', NEGRO);
  }

  // ---------- Corrugated fibre-cement roof ----------
  const ondas = 60, seg = 4, n = ondas * seg, amp = 0.035;
  const Y0 = 4.2, Y1 = 4.48, Z0 = -0.12, Z1 = HZ + 0.03;
  for (let i = 0; i < n; i++) {
    const xa = W * i / n, xb = W * (i + 1) / n;
    const ha = amp * Math.sin(i * Math.PI * 2 / seg + Math.PI / 4);
    const hb = amp * Math.sin((i + 1) * Math.PI * 2 / seg + Math.PI / 4);
    cuad([xa, Y0 + ha, Z0], [xb, Y0 + hb, Z0], [xb, Y1 + hb, Z1], [xa, Y1 + ha, Z1],
         'liso', i % seg === 2 ? 0xbdbbb1 : FIBRO);
  }
}
