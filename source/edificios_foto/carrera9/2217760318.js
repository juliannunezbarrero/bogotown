export const medidas = { ancho: 39.8, fondo: 4.0, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x8b9093, OSC = 0x3d4149, OSC2 = 0x33363d, NAR = 0xd18a24;
  const MARCO = 0x1d1f23, JUNTA = 0x777c80, JUNTA_OSC = 0x33373e;
  const VID = [0xb4bcc2, 0x59636c, 0xc6cbce, 0x87929a, 0xa5aeb5, 0x48525b, 0xbcc3c7];
  const H = 14.35, PISO = 2.7, S0 = 1.35;
  const vid = (n, j) => VID[(n * 3 + j * 5 + n * j) % VID.length];

  // ---------- main volumes ----------
  caja(0.5, 39.8, 0, H, 0.7, 3.9, 'liso', OSC);
  caja(0, 2.8, 0, H, 0, 1.1, 'liso', GRIS);          // left end panel
  caja(0.1, 0.5, 0, H, 2.3, 3.9, 'liso', OSC);       // rear left block, leaves a side recess
  caja(16.4, 23.4, 0, H, 0, 0.7, 'liso', GRIS);      // central panel
  caja(37, 39.8, 0, H, 0, 0.7, 'liso', OSC);         // right end panel
  pano('izq', 0, 1.1, 0, H, -0.005, 'liso', OSC);    // the side face is dark

  // horizontal siding joints
  const paneles = [[0, 2.8, JUNTA], [16.4, 23.4, JUNTA], [37, 39.8, JUNTA_OSC]];
  for (const [a, b, c] of paneles) {
    for (let y = 0.3; y < H - 0.1; y += 0.3) pano('frente', a, b, y, y + 0.03, -0.012, 'liso', c);
  }
  pano('frente', 19.88, 19.92, 0, H, -0.016, 'liso', 0x6d7276);

  // ---------- window bays: [x0, x1, recessed] ----------
  const bahias = [
    [2.8, 5.6, true], [5.6, 8.4, false],
    [10.6, 13.5, false], [13.5, 16.4, true],
    [23.4, 26.3, true], [26.3, 29.2, false],
    [31.4, 34.2, false], [34.2, 37, true]
  ];
  bahias.forEach(([x0, x1, hundida], n) => {
    const p = hundida ? 0.7 : 0.3;
    if (!hundida) caja(x0, x1, 0, H, 0.3, 0.7, 'liso', OSC);
    const a = x0 + 0.17, b = x1 - 0.17;
    for (let j = 0; j < 5; j++) {
      const s = S0 + j * PISO;
      if (j === 0 && n === 2) {
        // main entrance: glazed door, steps and small canopy
        ventana('frente', 10.9, 12.9, 0.45, 3.0, p, { vidrio: 0x59636c, marco: MARCO, nx: 3, ny: 1, grosor: 0.09 });
        caja(10.75, 13.05, 0, 0.15, -0.6, p, 'concreto', 0x85807a);
        caja(10.75, 13.05, 0.15, 0.3, -0.3, p, 'concreto', 0x85807a);
        caja(10.75, 13.05, 0.3, 0.45, 0, p, 'concreto', 0x85807a);
        caja(10.75, 13.05, 3.08, 3.2, -0.25, p, 'liso', OSC2);
        continue;
      }
      const v = vid(n, j);
      if (j === 0 && n >= 4) {
        // ground floor windows with white security bars
        ventana('frente', a, b, s, s + 1.85, p, { vidrio: 0x7d868c, marco: MARCO, nx: 3, ny: 1 });
        for (let k = 1; k < 12; k++) {
          const x = a + (b - a) * k / 12;
          caja(x - 0.015, x + 0.015, s, s + 1.85, p - 0.09, p, 'metal', 0xd4d5d2);
        }
      } else {
        ventana('frente', a, b, s + 0.42, s + 1.85, p, { vidrio: v, marco: MARCO, nx: 3, ny: 1 });
        ventana('frente', a, b, s, s + 0.45, p, { vidrio: v, marco: MARCO, nx: 4, ny: 1 });
      }
      // spandrels: orange on alternate floors, thin orange band at ground level
      if (j === 0) caja(x0 + 0.1, x1 - 0.1, 0.93, 1.27, p - 0.08, p, 'liso', NAR);
      else caja(x0 + 0.1, x1 - 0.1, s - 0.8, s - 0.04, p - 0.08, p, 'liso', j % 2 === 0 ? NAR : OSC);
    }
  });

  // dark vertical fins between bays and at the panel edges
  for (const x of [5.6, 13.5, 26.3, 34.2]) caja(x - 0.14, x + 0.14, 0, H, 0.04, 0.7, 'liso', OSC2);
  for (const x of [2.8, 16.25, 23.4, 36.85]) caja(x, x + 0.15, 0, H, 0.02, 0.7, 'liso', OSC2);

  // ---------- orange towers ----------
  for (const x of [8.4, 29.2]) {
    caja(x, x + 2.2, 0, 3.5, 0.3, 0.7, 'liso', OSC);
    for (let y = 0.3; y < 3.4; y += 0.3) pano('frente', x, x + 2.2, y, y + 0.03, 0.288, 'liso', JUNTA_OSC);
    caja(x, x + 2.2, 3.5, 16.1, -1.0, 1.3, 'liso', NAR);
    pano('frente', x + 0.6, x + 1.6, 15.35, 15.68, -1.012, 'liso', 0x17181a);
    caja(x + 0.45, x + 1.75, 15.68, 15.76, -1.12, -1.0, 'liso', 0xb87719);
    pano('fondo', x + 0.6, x + 1.6, 15.35, 15.68, 1.312, 'liso', 0x17181a);
  }

  // ---------- small windows in the plain panels ----------
  const chicas = [[1.3, 2.7], [16.5, 17.9], [21.9, 23.3], [37.1, 38.5]];
  chicas.forEach(([a, b], n) => {
    for (let j = 0; j < 5; j++) {
      const s = S0 + j * PISO;
      if (j === 0) {
        const a0 = n === 2 ? a - 0.7 : a;
        const b0 = n === 1 ? b + 0.7 : b;
        ventana('frente', a0, b0, s, s + 1.8, -0.02, { vidrio: 0xaeb6ba, marco: MARCO, nx: n === 1 || n === 2 ? 3 : 2, ny: 1 });
      } else {
        ventana('frente', a, b, s + 0.45, s + 1.85, -0.02, { vidrio: vid(n + 2, j), marco: MARCO, nx: 2, ny: 1 });
      }
    }
  });

  // ---------- left side: windows in the recess and small ones behind ----------
  for (let j = 0; j < 5; j++) {
    const s = S0 + j * PISO;
    ventana('izq', 1.2, 2.2, s + 0.4, s + 1.85, 0.5, { vidrio: vid(j, 2), marco: MARCO, nx: 2, ny: 1 });
    ventana('izq', 2.75, 3.45, s + 0.75, s + 1.7, 0.1, { vidrio: 0x66717a, marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- back (inferred, same rhythm) ----------
  const traseras = [[1.0, 2.6], [3.2, 5.4], [6.0, 8.2], [10.8, 13.2], [13.8, 16.1], [17.0, 18.6],
                    [21.2, 22.8], [23.7, 26.0], [26.6, 29.0], [31.6, 33.8], [34.4, 36.6], [37.2, 38.8]];
  traseras.forEach(([a, b], n) => {
    for (let j = 0; j < 5; j++) {
      const s = S0 + j * PISO;
      ventana('fondo', a, b, s + 0.4, s + 1.8, 3.9, { vidrio: vid(n, j + 1), marco: MARCO, nx: b - a > 2 ? 3 : 2, ny: 1 });
    }
  });
  for (let j = 1; j < 5; j++) {
    const y = j * PISO + 0.45;
    pano('fondo', 0.1, 39.8, y, y + 0.25, 3.912, 'liso', OSC2);
  }

  // ---------- roof ----------
  caja(0, 39.8, H, 14.7, -0.1, 4.0, 'liso', OSC2);
  techo(0.15, 39.65, 0.1, 3.85, 14.712, 'concreto', 0x64676a);
  caja(0, 39.8, 14.7, 14.8, -0.1, 0.08, 'metal', 0x2c2f35);
  caja(0, 39.8, 14.7, 14.8, 3.87, 4.0, 'metal', 0x2c2f35);
  // small roof vents
  for (const x of [13.0, 19.9, 26.8, 36.0]) {
    caja(x - 0.12, x + 0.12, 14.7, 15.0, 1.2, 1.44, 'metal', 0x4a4d52);
    caja(x - 0.2, x + 0.2, 15.0, 15.07, 1.12, 1.52, 'metal', 0x3a3d42);
  }
  // satellite dish near the left tower
  caja(6.0, 6.06, 14.7, 15.15, 0.5, 0.56, 'metal', 0x55585c);
  cuad([5.65, 15.05, 0.45], [6.4, 15.05, 0.45], [6.4, 15.4, 0.75], [5.65, 15.4, 0.75], 'metal', 0x9a9d9f);
}
