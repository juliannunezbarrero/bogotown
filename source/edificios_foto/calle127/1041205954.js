export const medidas = { ancho: 28.3, fondo: 48.2, alto: 21.2 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xa8a498, C2 = 0x9c988c, CL = 0xb1ada1, J = 0x7d796f, SILL = 0x5d564d;
  const M = 0x5b544b, ROOF = 0x85827a, DARK = 0x2c2e30, GL = 0x6d7f88;
  const cur = [0x9496b8, 0x9db3bc, 0x8f979d];
  const curIzq = [0x94867f, 0x93abb5, 0x8c949a];

  // vertical joints of the concrete panels
  function junta(cara, a0, a1, y0, y1, p, paso) {
    const s = (cara === 'frente' || cara === 'izq') ? -0.012 : 0.012;
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.014, a + 0.014, y0, y1, p + s, 'liso', J);
    }
  }
  function v(cara, a0, a1, y0, y1, p, vidrio, nx, ny) {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: vidrio, marco: M, grosor: 0.07, saliente: 0.05, nx: nx || 1, ny: ny || 1 });
  }
  const bandas = [[5.0, 6.6], [8.1, 9.6], [11.1, 12.6], [14.1, 15.6]];

  // ---------- main masses ----------
  caja(0.3, 27.9, 0, 15.6, 2.6, 18.6, 'concreto', C);
  caja(0.3, 27.0, 0, 15.6, 18.6, 28.9, 'concreto', C);
  caja(0.3, 27.9, 0, 15.6, 28.9, 44.4, 'concreto', C);
  caja(0.3, 11.0, 0, 15.6, 44.4, 47.8, 'concreto', C);
  caja(17.8, 27.9, 0, 15.6, 44.4, 47.8, 'concreto', C);
  techo(0.3, 27.0, 2.6, 44.4, 15.62, 'liso', ROOF);

  // ---------- street level: solid base, recessed shops, planter band ----------
  caja(0.05, 11.5, 0, 1.6, 0.7, 2.6, 'concreto', C2);
  caja(26.3, 28.15, 0, 1.6, 0.7, 2.6, 'concreto', C2);
  caja(0.05, 28.15, 1.6, 3.0, 0.5, 2.6, 'concreto', CL);
  junta('frente', 0.05, 28.15, 1.6, 3.0, 0.5, 0.95);
  baranda('frente', 0.1, 28.1, 3.0, 0.6, { alto: 0.45, color: 0x5a5147, cada: 0.35 });
  pano('frente', 11.5, 26.3, 0, 1.6, 2.58, 'liso', DARK);
  v('frente', 11.7, 14.3, 0.05, 1.55, 2.56, 0x4c5a60, 3, 2);
  v('frente', 14.5, 15.5, 0.05, 1.55, 2.56, 0x39444a, 1, 1);
  caja(15.6, 16.4, 0, 1.6, 2.3, 2.6, 'concreto', C2);
  v('frente', 16.5, 20.6, 0.05, 1.55, 2.56, 0x4a5358, 4, 1);
  v('frente', 20.8, 24.0, 0.05, 1.55, 2.56, 0x4a5358, 3, 1);
  v('frente', 24.2, 26.2, 0.05, 1.55, 2.56, 0x56646a, 2, 1);
  // wall lamps under the planter band
  [4.2, 12.0, 18.5, 25.0].forEach(function (x) {
    caja(x - 0.1, x + 0.1, 2.0, 2.18, 0.32, 0.5, 'metal', DARK);
  });

  // ---------- first floor, set back behind the planter ----------
  caja(0.3, 27.9, 3.0, 5.0, 2.3, 2.6, 'concreto', 0x89857b);
  [[0.7, 3.9, 3], [4.3, 7.1, 2], [8.0, 10.7, 2], [11.0, 14.3, 3], [14.5, 16.3, 2],
   [16.6, 19.0, 3], [19.2, 22.6, 4], [25.0, 26.2, 1], [26.4, 27.8, 1]].forEach(function (w, i) {
    v('frente', w[0], w[1], 3.15, 4.9, 2.3, i < 4 ? 0x89a3a3 : 0x5b666a, w[2], 1);
  });

  // ---------- left section ----------
  caja(0.3, 3.6, 5.0, 15.6, 2.2, 2.6, 'concreto', C);
  caja(2.9, 3.6, 5.0, 16.9, 1.9, 2.2, 'concreto', C);
  bandas.forEach(function (b) {
    caja(0.05, 2.9, b[0], b[1], 1.9, 2.2, 'concreto', C);
    junta('frente', 0.05, 2.9, b[0], b[1], 1.9, 0.95);
    caja(0.05, 2.95, b[1] - 0.07, b[1] + 0.01, 1.82, 1.9, 'liso', SILL);
  });
  for (let k = 0; k < 3; k++) {
    const y = 6.6 + 3 * k;
    v('frente', 0.35, 2.4, y + 0.03, y + 1.47, 2.2, curIzq[k]);
    v('frente', 2.4, 2.88, y + 0.03, y + 1.47, 2.2, curIzq[k]);
  }

  // ---------- large projecting left volume ----------
  caja(3.5, 14.1, 5.0, 15.6, 1.5, 2.6, 'concreto', 0x8d897f);
  caja(12.9, 14.1, 5.0, 15.6, 0.9, 1.5, 'concreto', C);
  junta('frente', 12.9, 14.1, 5.0, 15.6, 0.9, 0.6);
  bandas.forEach(function (b, i) {
    caja(3.5, 12.9, b[0], b[1], 0.9, 1.5, 'concreto', C);
    junta('frente', 3.5, 12.9, b[0], b[1], 0.9, 0.94);
    if (i < 3) caja(3.44, 12.95, b[1] - 0.07, b[1] + 0.02, 0.82, 0.9, 'liso', SILL);
    // horizontal joint across the end pier
    pano('frente', 12.9, 14.1, b[0] - 0.015, b[0] + 0.015, 0.886, 'liso', J);
  });
  for (let k = 0; k < 3; k++) {
    const y0 = 6.63 + 3 * k, y1 = 8.07 + 3 * k;
    [[3.65, 5.95], [5.95, 6.4], [7.3, 7.75], [7.75, 9.95], [9.95, 12.05], [12.05, 12.5]].forEach(function (w) {
      v('frente', w[0], w[1], y0, y1, 1.5, cur[k]);
    });
  }

  // ---------- recessed middle strip ----------
  for (let k = 0; k < 3; k++) {
    const y = 6.85 + 3 * k;
    v('frente', 14.4, 15.0, y, y + 1.25, 2.6, GL);
    v('frente', 15.0, 16.0, y, y + 1.25, 2.6, 0x4b5458, 1, 5);
    v('frente', 16.0, 17.0, y, y + 1.25, 2.6, GL);
    caja(14.3, 17.1, y - 0.08, y, 2.48, 2.6, 'liso', SILL);
    caja(15.6, 15.82, y - 0.85, y - 0.63, 2.55, 2.6, 'metal', 0x5a4c3c);
    pano('frente', 14.1, 17.5, y + 1.6, y + 1.63, 2.588, 'liso', J);
  }
  caja(17.25, 17.45, 3.0, 15.6, 2.4, 2.6, 'metal', DARK); // downpipe
  caja(15.4, 15.58, 3.0, 5.5, 2.12, 2.3, 'metal', 0x3a3836); // flue
  caja(15.32, 15.66, 5.5, 5.62, 2.04, 2.6, 'metal', 0x3a3836);

  // ---------- projecting right volume ----------
  caja(17.5, 23.2, 5.0, 15.6, 1.3, 2.6, 'concreto', C2);
  caja(17.5, 18.5, 5.0, 15.6, 0.9, 1.3, 'concreto', C);
  caja(22.3, 23.2, 5.0, 15.6, 0.9, 1.3, 'concreto', C);
  bandas.forEach(function (b, i) {
    caja(18.5, 22.3, b[0], b[1], 0.9, 1.3, 'concreto', C);
    junta('frente', 17.5, 23.2, b[0], b[1], 0.9, 0.95);
    if (i < 3) caja(18.45, 22.35, b[1] - 0.06, b[1] + 0.02, 0.84, 0.9, 'liso', SILL);
    pano('frente', 17.5, 18.5, b[0] - 0.015, b[0] + 0.015, 0.886, 'liso', J);
  });
  for (let k = 0; k < 3; k++) {
    const y0 = 6.63 + 3 * k, y1 = 8.07 + 3 * k;
    v('frente', 18.55, 20.7, y0, y1, 1.3, 0xa3b0b2);
    v('frente', 20.7, 21.4, y0, y1, 1.3, GL);
    v('frente', 21.4, 22.25, y0, y1, 1.3, 0x7f8c90);
  }

  // ---------- right corner section ----------
  caja(23.2, 27.9, 5.0, 15.6, 1.9, 2.6, 'concreto', C2);
  caja(23.2, 24.2, 5.0, 15.6, 1.5, 1.9, 'concreto', C);
  bandas.forEach(function (b, i) {
    caja(24.2, 28.15, b[0], b[1], 1.5, 1.9, 'concreto', C);
    junta('frente', 23.2, 28.15, b[0], b[1], 1.5, 0.95);
    if (i < 3) caja(24.15, 28.18, b[1] - 0.06, b[1] + 0.02, 1.43, 1.5, 'liso', SILL);
  });
  for (let k = 0; k < 3; k++) {
    const y0 = 6.63 + 3 * k, y1 = 8.07 + 3 * k;
    v('frente', 24.25, 26.0, y0, y1, 1.9, 0xa3b0ae);
    v('frente', 26.0, 27.2, y0, y1, 1.9, 0xa3b0ae);
    v('frente', 27.2, 27.85, y0, y1, 1.9, GL);
  }

  // ---------- side facades: bands and piers in front of the glass plane ----------
  function lado(cara, pc, po, z0, z1, grupos) {
    const xa = Math.min(pc, po), xb = Math.max(pc, po);
    bandas.forEach(function (b) {
      caja(xa, xb, b[0], b[1], z0, z1, 'concreto', C);
      junta(cara, z0, z1, b[0], b[1], po, 1.25);
    });
    let z = z0;
    for (let g = 0; g <= grupos.length; g++) {
      const fin = g < grupos.length ? grupos[g][0] : z1;
      if (fin - z > 0.05) {
        for (let k = 0; k < 3; k++) caja(xa, xb, 8.1 + 3 * k - 1.5, 8.1 + 3 * k, z, fin, 'concreto', C);
      }
      if (g < grupos.length) z = grupos[g][1];
    }
    grupos.forEach(function (w, g) {
      for (let k = 0; k < 3; k++) {
        const y = 6.6 + 3 * k;
        v(cara, w[0] + 0.04, w[1] - 0.04, y + 0.03, y + 1.47, pc, (g + k) % 2 ? GL : curIzq[k], w[1] - w[0] > 3.2 ? 3 : 2, 1);
      }
      v(cara, w[0] + 0.04, w[1] - 0.04, 3.2, 4.8, pc, GL, 2, 1);
    });
  }
  lado('izq', 0.3, 0.05, 2.2, 47.8, [[2.25, 6.0], [8.6, 11.4], [15.0, 18.8], [22.0, 24.8], [29.0, 32.8], [36.2, 39.0], [42.6, 46.4]]);
  lado('der', 27.9, 28.15, 1.9, 18.55, [[2.0, 5.6], [8.4, 11.2], [13.8, 17.2]]);
  lado('der', 27.0, 27.25, 18.6, 28.9, [[20.0, 22.8], [24.8, 27.6]]);
  lado('der', 27.9, 28.15, 28.95, 47.8, [[31.0, 34.4], [37.4, 40.2], [43.4, 46.6]]);

  // ---------- back facade ----------
  function atras(a0, a1, p, n) {
    for (let k = 0; k < 4; k++) {
      const y = 3.6 + 3 * k;
      rejilla(a0, a1, y, y + 1.5, n, 1, function (x0, x1, y0, y1) {
        v('fondo', x0, x1, y0, y1, p, k % 2 ? GL : 0x8f9a9e, 2, 1);
      }, { margenX: 0.5, margenY: 0 });
      pano('fondo', a0, a1, y - 0.12, y - 0.06, p + 0.012, 'liso', J);
    }
  }
  atras(0.6, 10.8, 47.8, 3);
  atras(18.0, 27.6, 47.8, 3);
  atras(11.3, 17.6, 44.4, 2);

  // ---------- attic storey, set back under a continuous parapet ----------
  caja(0.3, 25.8, 15.6, 16.9, 2.8, 38.0, 'concreto', C2);
  caja(0.3, 3.6, 15.6, 16.9, 2.2, 2.8, 'concreto', C2);
  v('frente', 0.4, 2.3, 15.68, 16.85, 2.2, 0x93a5ab);
  v('frente', 2.3, 2.85, 15.68, 16.85, 2.2, 0x93a5ab);
  [[3.9, 8.2, 4], [8.8, 13.6, 4], [14.3, 17.0, 3], [17.5, 18.6, 1], [19.0, 25.4, 6]].forEach(function (w) {
    v('frente', w[0], w[1], 15.68, 16.85, 2.8, 0x65767d, w[2], 1);
  });
  [[2.4, 6.0], [8.6, 11.4], [15.0, 18.8], [22.0, 24.8], [29.0, 32.8]].forEach(function (w) {
    v('izq', w[0], w[1], 15.7, 16.8, 0.3, GL, 2, 1);
  });
  [[4.0, 8.0], [10.0, 14.0], [17.0, 21.0], [24.0, 28.0], [31.0, 35.0]].forEach(function (w) {
    v('der', w[0], w[1], 15.7, 16.8, 25.8, GL, 3, 1);
  });
  // roof slab and parapet
  caja(0.05, 26.2, 16.9, 17.6, 1.9, 38.2, 'concreto', C);
  techo(0.3, 25.95, 2.15, 37.95, 17.62, 'liso', ROOF);
  caja(0.05, 26.2, 17.6, 18.2, 1.9, 2.15, 'concreto', C);
  caja(0.05, 26.2, 17.6, 18.2, 37.95, 38.2, 'concreto', C);
  caja(0.05, 0.3, 17.6, 18.2, 2.15, 37.95, 'concreto', C);
  caja(25.95, 26.2, 17.6, 18.2, 2.15, 37.95, 'concreto', C);
  junta('frente', 0.05, 26.2, 16.9, 18.2, 1.9, 0.95);
  junta('izq', 1.9, 38.2, 16.9, 18.2, 0.05, 1.25);
  junta('der', 1.9, 38.2, 16.9, 18.2, 26.2, 1.25);
  caja(8.3, 8.5, 17.35, 17.55, 1.7, 1.9, 'metal', DARK); // camera on the parapet

  // terrace railings beside the attic
  baranda('frente', 23.3, 28.1, 15.6, 1.6, { alto: 0.7, color: 0x6a645a, cada: 0.4 });
  baranda('der', 1.6, 18.5, 15.6, 28.05, { alto: 0.7, color: 0x6a645a, cada: 0.6 });

  // lower rear roof parapet
  caja(0.05, 0.3, 15.6, 16.4, 38.2, 47.8, 'concreto', C);
  caja(27.65, 27.9, 15.6, 16.4, 28.9, 47.8, 'concreto', C);
  caja(0.3, 11.0, 15.6, 16.4, 47.55, 47.8, 'concreto', C);
  caja(17.8, 27.65, 15.6, 16.4, 47.55, 47.8, 'concreto', C);
  caja(11.0, 17.8, 15.6, 16.4, 44.15, 44.4, 'concreto', C);
  caja(10.75, 11.0, 15.6, 16.4, 44.4, 47.55, 'concreto', C);
  caja(17.8, 18.05, 15.6, 16.4, 44.4, 47.55, 'concreto', C);

  // ---------- stepped rooftop volumes ----------
  caja(6.2, 12.2, 17.6, 21.2, 7.0, 13.5, 'concreto', C);
  caja(12.2, 16.2, 17.6, 19.9, 7.0, 13.5, 'concreto', C);
  junta('frente', 6.2, 12.2, 17.6, 21.2, 7.0, 0.95);
  junta('frente', 12.2, 16.2, 17.6, 19.9, 7.0, 0.95);
  junta('izq', 7.0, 13.5, 17.6, 21.2, 6.2, 1.25);
  techo(6.4, 12.0, 7.2, 13.3, 21.195, 'liso', ROOF);
  caja(7.0, 11.0, 17.6, 19.6, 27.0, 32.0, 'concreto', C2);
}
