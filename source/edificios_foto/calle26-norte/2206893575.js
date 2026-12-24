export const medidas = { ancho: 21.1, fondo: 58.8, alto: 19.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x2b2e32, REMATE = 0x1f2124, BASE = 2.6, TOP = 19.35;
  // Lot outline, walked front -> right -> back -> left
  const P = [[0, 1.4], [14.8, 0], [21.1, 17.1], [19.7, 44.6], [19.8, 58.8], [0, 58.8]];
  const filas = [[17.2, 19.2], [13.6, 17.2], [10, 13.6], [6.4, 10], [BASE, 6.4]];

  // Tool for drawing on an oblique wall: t along it, d outwards
  const pared = (A, B) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L;
    const pt = (t, y, d) => [A[0] + ux * t + uz * d, y, A[1] + uz * t - ux * d];
    return {
      L, pt,
      rect: (t0, t1, y0, y1, d, m, c) =>
        cuad(pt(t0, y0, d), pt(t1, y0, d), pt(t1, y1, d), pt(t0, y1, d), m, c)
    };
  };

  // Solid cores
  caja(0.3, 14.3, BASE, 18.4, 1.8, 58.5, 'liso', OSC);
  caja(14.3, 19.3, BASE, 18.4, 17.2, 58.5, 'liso', OSC);
  caja(0.75, 14.5, 0, BASE, 2.35, 57.9, 'liso', OSC);
  caja(14.5, 18.7, 0, BASE, 17.4, 57.9, 'liso', OSC);

  // Roof slab and soffit over the recessed base
  const losa = (y, m, c) => {
    cuad([0, y, 1.4], [14.8, y, 0], [21.1, y, 17.1], [0, y, 17.1], m, c);
    cuad([0, y, 17.1], [21.1, y, 17.1], [19.7, y, 44.6], [0, y, 44.6], m, c);
    cuad([0, y, 44.6], [19.7, y, 44.6], [19.8, y, 58.8], [0, y, 58.8], m, c);
  };
  losa(18.5, 'concreto', 0x85847f);
  losa(BASE, 'liso', 0x34363a);

  // Facade rows: [start, ...joints or [dark strip], end], measured on the photos
  const frente = [
    [50, 68, [84, 92], [117, 126], [150, 159], [177, 185], 219, [244, 253], 270, [296, 305], 340, 372],
    [48, [67, 76], 92, [109, 118], 152, 186, [203, 212], 246, [263, 273], 307, [341, 351], 375],
    [46, 60, [74, 83], 108, 143, [178, 187], 204, 239, 266, [284, 293], 309, [328, 338], 356, 378],
    [44, 63, [81, 90], 117, 134, [153, 162], 179, 214, 232, 260, [276, 288], 324, [343, 352], 381],
    [43, [70, 79], 120, 150, [171, 180], 208, 226, [262, 271], 300, [335, 344], 360, 383]
  ];
  const oblicua = [
    [295, 313, 335, [347, 353], 368, [385, 391], 405, [420, 427], 445, 470, 490, [508, 514], 523],
    [298, 310, [322, 329], 345, [361, 368], 382, [399, 405], 420, [443, 449], 470, [494, 500], 512, 525],
    [301, 313, [326, 333], 345, 362, [378, 385], 405, [430, 437], 460, [484, 490], 508, 528],
    [306, 318, [332, 339], [356, 362], 375, 392, [410, 417], 440, [464, 470], 482, [495, 501], 515, 530],
    [312, [328, 334], 345, [368, 375], 396, [420, 427], 450, [475, 482], 505, 532]
  ];

  // Same rhythm for the walls that are seen poorly or not at all
  const W = [1.5, 0.95, 1.25, 1.7, 1.1, 1.4, 0.9], C = [2, 1, 3, 2, 2, 1, 3, 2];
  const generar = (L, semilla) => filas.map((_, r) => {
    const s = [0];
    let t = 0, i = semilla + r * 3, g = semilla + r * 2, n = 0;
    for (let k = 0; k < 200; k++) {
      t += W[i++ % W.length];
      if (t > L - 1.5) break;
      n++;
      if (n >= C[g % C.length]) {
        s.push([t, t + 0.42]);
        t += 0.42;
        n = 0;
        g++;
      } else s.push(t);
    }
    s.push(L);
    return s;
  });

  const claros = [0x9a9791, 0x918e88, 0xa3a09a];
  const bronce = [0x75716b, 0x6c6863, 0x7e7a73];
  const medios = [0x8d8d8b, 0x858583, 0x969694];
  const oscuros = [0x5b5955, 0x53514e, 0x64615d];

  const muro = (A, B, datos, k, tonos) => {
    const w = pared(A, B), L = w.L, g = 0.025;
    // Dark backing: visible as recessed vertical strips and joints
    w.rect(0, L, BASE, 19.2, -0.12, 'metal', OSC);
    filas.forEach(([y0, y1], r) => {
      const s = datos[r], a = s[0], b = s[s.length - 1];
      const T = v => {
        const q = (v - a) / (b - a);
        return L * q * k / (1 - q * (1 - k)); // removes the photo perspective
      };
      const corte = y0 + (y1 - y0) * 0.33;
      const panel = (v0, v1, i) => {
        const t0 = T(v0) + (v0 === a ? 0 : g), t1 = T(v1) - (v1 === b ? 0 : g);
        if (t1 - t0 < 0.05) return;
        const c = tonos[(i * 2 + r) % 3];
        if (r === 0) {
          w.rect(t0, t1, y0 + 0.04, y1, 0, 'vidrio', c);
        } else {
          w.rect(t0, t1, y0 + 0.04, corte - 0.015, 0, 'vidrio', c);
          w.rect(t0, t1, corte + 0.015, y1 - 0.04, 0, 'vidrio', c);
        }
      };
      let prev = a;
      for (let i = 1; i < s.length; i++) {
        const e = s[i];
        if (Array.isArray(e)) {
          panel(prev, e[0], i);
          prev = e[1];
        } else {
          panel(prev, e, i);
          prev = e;
        }
      }
    });
    // Dark coping and parapet
    w.rect(0, L, 19.2, TOP, 0, 'metal', REMATE);
    w.rect(0, L, 18.5, TOP, -0.3, 'liso', 0x4a4c4f);
    cuad(w.pt(0, TOP, 0), w.pt(L, TOP, 0), w.pt(L, TOP, -0.3), w.pt(0, TOP, -0.3), 'metal', REMATE);
  };

  const largo = (i, j) => Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]);
  muro(P[0], P[1], frente, 1, claros);
  muro(P[1], P[2], oblicua, 0.79, bronce);
  muro(P[2], P[3], generar(largo(2, 3), 1), 1, medios);
  muro(P[3], P[4], generar(largo(3, 4), 4), 1, medios);
  muro(P[4], P[5], generar(largo(4, 5), 2), 1, medios);
  muro(P[5], P[0], generar(largo(5, 0), 3), 1, oscuros);

  // Recessed ground-floor base
  const Q = [[0.6, 2.2], [14.8, 2.2], [20.3, 17.2], [18.9, 44.6], [19, 58], [0.6, 58]];
  for (let i = 0; i < 6; i++) {
    const w = pared(Q[i], Q[(i + 1) % 6]);
    w.rect(0, w.L, 0, BASE, 0, 'liso', 0x303236);
    w.rect(0, w.L, 0, 0.35, 0.04, 'concreto', 0x77756f);
    if (i === 0) continue;
    const n = Math.round(w.L / 1.6), m = w.L / n;
    for (let j = 0; j < n; j++) {
      const puerta = i === 1 && (j === 6 || j === 7);
      w.rect(j * m + 0.05, (j + 1) * m - 0.05, puerta ? 0.04 : 0.4, 2.5, 0.06,
        'vidrio', puerta ? 0x7f8a8e : 0x3f4346);
      if (puerta) {
        const h = j === 6 ? (j + 1) * m - 0.2 : j * m + 0.14;
        w.rect(h, h + 0.06, 0.8, 1.7, 0.09, 'metal', 0xc4c6c8);
      }
    }
  }
  rejilla(0.7, 14.7, 0.4, 2.52, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.2, { vidrio: 0x454a4d, marco: 0x25272a, nx: 2, ny: 1 });
  }, { margenX: 0.04, margenY: 0 });

  // Low rooftop equipment, hidden behind the parapet
  caja(5, 9, 18.45, 19.25, 24, 28, 'metal', 0x9b9d9e);
  caja(11, 14, 18.45, 19.2, 25, 28, 'metal', 0x8c8f91);
  caja(5, 8, 18.45, 19.2, 40, 45, 'metal', 0x9b9d9e);
  caja(11, 15, 18.45, 19.3, 48, 53, 'concreto', 0x8a8984);
  for (let i = 0; i < 4; i++) {
    techo(5.3, 8.7, 24.3 + i * 0.9, 24.9 + i * 0.9, 19.27, 'metal', 0x4b4e51);
  }
}
