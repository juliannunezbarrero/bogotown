export const medidas = { ancho: 22.7, fondo: 13.7, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 22.4, D = 13.7, N = 13, B = W / N, ZG = 0.13, ZC = 0.15;
  const Y1 = 3.35, Y2 = 4.1, YF = 6.8, YT = 7.6;
  const GRIS = 0xb3aea6, ACERO = 0x8d9294, OSCURO = 0x33363b, JUNTA = 0x7f7b75;
  const VB = 0x29312f, VA = 0x46555a, BANDA = 0x97a093;
  const xBanda = 20.2;

  // ---------- main volume ----------
  caja(0, W, 0, YF, ZC, D, 'liso', 0x4a4d4c);
  // terrace slab / fascia, projecting to the front and right
  caja(0, 22.7, YF, YT, -0.35, D, 'liso', GRIS);
  // soffits
  cuad([0, YF, -0.35], [22.7, YF, -0.35], [22.7, YF, ZC], [0, YF, ZC], 'liso', 0x85837e);
  cuad([W, YF, ZC], [22.7, YF, ZC], [22.7, YF, D], [W, YF, D], 'liso', 0x85837e);
  techo(0.1, 22.6, -0.25, D - 0.1, YT + 0.01, 'concreto', 0x9a958c);

  // fascia panel joints
  for (let i = 1; i < N; i++) {
    pano('frente', i * B - 0.012, i * B + 0.012, YF, YT, -0.36, 'liso', JUNTA);
  }
  for (let i = 1; i < 8; i++) {
    const z = i * D / 8;
    pano('der', z - 0.012, z + 0.012, YF, YT, 22.71 - 0.012, 'liso', JUNTA);
  }

  // ---------- main glass facade ----------
  for (let i = 0; i < N; i++) {
    const a = i * B, b = a + B;
    const g = 0.012;
    // ground floor panes
    pano('frente', a + g, b - g, 0.1, 2.3 - g, ZG, 'vidrio', VB);
    pano('frente', a + g, b - g, 2.3 + g, Y1, ZG, 'vidrio', VB);
    // floor band seen behind the glass
    if (a < xBanda - 0.1) {
      const e = Math.min(b, xBanda);
      pano('frente', a, e, Y1, Y2, ZG, 'liso', BANDA);
      pano('frente', (a + e) / 2 - 0.008, (a + e) / 2 + 0.008, Y1, Y2, ZG - 0.01, 'liso', 0x828b7f);
      if (e < b) pano('frente', e, b - g, Y1, Y2, ZG, 'vidrio', VA);
    } else {
      pano('frente', a + g, b - g, Y1, Y2, ZG, 'vidrio', VA);
    }
    // upper floor panes
    pano('frente', a + g, b - g, Y2, 5.0 - g, ZG, 'vidrio', VA);
    pano('frente', a + g, b - g, 5.0 + g, YF, ZG, 'vidrio', VA);
  }
  // horizontal joints and base
  caja(0, W, 0, 0.1, 0.02, ZC, 'metal', 0x77797a);
  caja(0, W, 4.98, 5.02, 0.09, ZC, 'metal', 0xa3abab);
  caja(0, W, 2.285, 2.315, 0.1, ZC, 'metal', 0x6f7776);
  // slender steel posts with glass fittings
  for (let i = 1; i <= N; i++) {
    const x = i === N ? W - 0.035 : i * B;
    caja(x - 0.035, x + 0.035, 0, YF, 0.0, ZC, 'metal', ACERO);
    const hs = [0.9, 2.3, Y1, Y2, 5.0, 5.9];
    for (let k = 0; k < hs.length; k++) {
      caja(x - 0.1, Math.min(x + 0.1, W + 0.05), hs[k] - 0.025, hs[k] + 0.025, 0.04, ZC, 'metal', 0xb4b9b9);
    }
  }

  // ---------- right side: glazed double height ----------
  const NS = 8, BS = (D - ZC) / NS;
  for (let i = 0; i < NS; i++) {
    const a = ZC + i * BS, b = a + BS, g = 0.012;
    pano('der', a + g, b - g, 0.1, 2.3 - g, W + 0.02, 'vidrio', 0x34403f);
    pano('der', a + g, b - g, 2.3 + g, 5.0 - g, W + 0.02, 'vidrio', 0x3f4d4f);
    pano('der', a + g, b - g, 5.0 + g, YF, W + 0.02, 'vidrio', VA);
  }
  caja(W, W + 0.1, 0, 0.1, ZC, D, 'metal', 0x77797a);
  caja(W, W + 0.05, 2.285, 2.315, ZC, D, 'metal', 0x6f7776);
  caja(W, W + 0.05, 4.98, 5.02, ZC, D, 'metal', 0xa3abab);
  for (let i = 0; i <= NS; i++) {
    const z = Math.min(D - 0.035, ZC + 0.035 + i * BS);
    caja(W, W + 0.12, 0, YF, z - 0.035, z + 0.035, 'metal', ACERO);
    const hs = [0.9, 2.3, 3.7, 5.0, 5.9];
    for (let k = 0; k < hs.length; k++) {
      caja(W, W + 0.09, hs[k] - 0.025, hs[k] + 0.025, Math.max(ZC, z - 0.1), Math.min(D, z + 0.1), 'metal', 0xb4b9b9);
    }
  }

  // ---------- left pier and entrance portal ----------
  caja(0, 0.62, 3.2, YF, -0.05, ZC, 'liso', 0x8b8d8c);
  caja(0, 0.36, 0, 3.2, -0.35, ZC, 'liso', 0x9b9d9d);
  caja(1.78, 1.98, 0, 3.2, -0.35, ZC, 'liso', 0xa5a7a7);
  caja(0.36, 1.78, 2.85, 3.2, -0.35, ZC, 'liso', 0xa5a7a7);
  cuad([0.36, 2.85, -0.35], [1.78, 2.85, -0.35], [1.78, 2.85, ZC], [0.36, 2.85, ZC], 'liso', 0x6d6f6f);
  aviso('frente', 0.5, 1.5, 2.9, 3.15, -0.365, '108-55', { fondo: 0xa5a7a7, tinta: 0xdfe1e1 });
  // glass door
  ventana('frente', 0.38, 1.76, 0.1, 2.83, 0.09, { vidrio: 0x222928, marco: 0x5b5f60, grosor: 0.05, saliente: 0.04 });
  caja(1.0, 1.04, 0.8, 1.7, -0.02, 0.12, 'metal', 0xc4c8c8);

  // ---------- vertical lettering (reads bottom to top) ----------
  const F = {
    r: ['000', '000', '111', '100', '100', '100'],
    o: ['000', '000', '111', '101', '101', '111'],
    c: ['000', '000', '111', '100', '100', '111'],
    h: ['100', '100', '111', '101', '101', '101'],
    e: ['000', '000', '111', '111', '100', '111'],
    b: ['100', '100', '111', '101', '101', '111'],
    i: ['010', '000', '010', '010', '010', '010'],
    s: ['000', '000', '111', '110', '011', '111']
  };
  const vertical = (cara, a0, y0, p, s, color) => {
    const t = 'rochebobois';
    for (let n = 0; n < t.length; n++) {
      const m = F[t[n]];
      for (let r = 0; r < 6; r++) {
        let c = 0;
        while (c < 3) {
          if (m[r][c] === '1') {
            let e = c;
            while (e < 3 && m[r][e] === '1') e++;
            pano(cara, a0 + r * s, a0 + (r + 1) * s, y0 + (n * 4 + c) * s, y0 + (n * 4 + e) * s, p, 'liso', color);
            c = e;
          } else c++;
        }
      }
    }
  };
  // dark blade sign on the left edge
  caja(0, 0.55, 4.0, 7.0, -0.5, 0, 'liso', OSCURO);
  cuad([0, 4.0, -0.5], [0.55, 4.0, -0.5], [0.55, 4.0, 0], [0, 4.0, 0], 'liso', OSCURO);
  vertical('frente', 0.1, 4.28, -0.515, 0.056, 0xf0f0ee);
  // lettering on the ground floor glass
  vertical('frente', 5.6, 0.42, 0.115, 0.036, 0xe8e8e6);
  // dark sign at the rear of the right side
  caja(W, 22.66, 3.6, 6.7, 12.3, 12.95, 'liso', 0x1f2124);
  vertical('der', 12.45, 3.92, 22.675, 0.056, 0xf0f0ee);

  // ---------- main sign ----------
  caja(4.75, 8.45, 7.03, 7.85, -0.55, -0.3, 'liso', OSCURO);
  cuad([4.75, 7.03, -0.55], [8.45, 7.03, -0.55], [8.45, 7.03, -0.3], [4.75, 7.03, -0.3], 'liso', OSCURO);
  aviso('frente', 4.85, 7.8, 7.25, 7.8, -0.565, 'rochebobois', { fondo: OSCURO, tinta: 0xffffff });
  aviso('frente', 6.8, 7.75, 7.07, 7.23, -0.565, 'PARIS', { fondo: OSCURO, tinta: 0xffffff });

  // ---------- set-back top floor ----------
  const PX0 = 0.2, PX1 = 18.8, PZ = 3.3;
  caja(PX0, PX1, YT, 9.35, PZ, D, 'liso', 0x8f8b84);
  const nP = 10, bp = (PX1 - PX0 - 0.4) / nP;
  for (let i = 0; i < nP; i++) {
    const a = PX0 + 0.2 + i * bp;
    ventana('frente', a + 0.04, a + bp - 0.04, YT + 0.1, 9.25, PZ, { vidrio: 0x39423f, marco: 0x74787a, grosor: 0.05, saliente: 0.04 });
  }
  for (let i = 0; i < 4; i++) {
    const a = PZ + 0.5 + i * 2.4;
    ventana('der', a, a + 2.0, YT + 0.1, 9.2, PX1, { vidrio: 0x39423f, marco: 0x74787a, nx: 2 });
  }
  // deep pale roof band with overhang
  caja(PX0, 19.4, 9.35, 10.3, 2.7, D, 'liso', 0xcbc8c0);
  cuad([PX0, 9.35, 2.7], [19.4, 9.35, 2.7], [19.4, 9.35, PZ], [PX0, 9.35, PZ], 'liso', 0x7d7a74);
  cuad([PX1, 9.35, PZ], [19.4, 9.35, PZ], [19.4, 9.35, D], [PX1, 9.35, D], 'liso', 0x7d7a74);
  for (let i = 1; i < 9; i++) {
    const x = PX0 + i * 19.2 / 9;
    pano('frente', x - 0.012, x + 0.012, 9.35, 10.3, 2.69, 'liso', 0x9c9992);
  }
  // metal coping and roof surface
  caja(PX0, 19.4, 10.3, 10.36, 2.68, 2.85, 'metal', 0x9da0a0);
  caja(19.25, 19.4, 10.3, 10.36, 2.85, D, 'metal', 0x9da0a0);
  caja(PX0, PX0 + 0.15, 10.3, 10.36, 2.85, D, 'metal', 0x9da0a0);
  caja(PX0, 19.4, 10.3, 10.36, D - 0.15, D, 'metal', 0x9da0a0);
  techo(PX0 + 0.15, 19.25, 2.85, D - 0.15, 10.31, 'concreto', 0x8b8984);

  // ---------- terrace railing: posts and horizontal rails ----------
  const RH = 0.9, RC = 0xa9adae;
  for (let i = 0; i <= N; i++) {
    const x = 0.08 + i * (22.54 - 0.08) / N;
    caja(x - 0.025, x + 0.025, YT, YT + RH, -0.27, -0.22, 'metal', RC);
  }
  for (let i = 1; i <= 8; i++) {
    const z = -0.25 + i * (D - 0.1 + 0.25) / 8;
    caja(22.52, 22.57, YT, YT + RH, z - 0.025, z + 0.025, 'metal', RC);
  }
  caja(0.055, 0.105, YT, YT + RH, 1.3, 1.35, 'metal', RC);
  caja(0.055, 0.105, YT, YT + RH, 2.95, 3.0, 'metal', RC);
  for (let k = 1; k <= 6; k++) {
    const y = YT + k * RH / 6, t = k === 6 ? 0.025 : 0.009;
    caja(0.055, 22.57, y - t, y + t, -0.245 - t, -0.245 + t, 'metal', RC);
    caja(22.545 - t, 22.545 + t, y - t, y + t, -0.245, D - 0.08, 'metal', RC);
    caja(0.08 - t, 0.08 + t, y - t, y + t, -0.245, 3.3, 'metal', RC);
  }
  // back edge of the open terrace
  baranda('fondo', 19.4, 22.55, YT, D - 0.08, { alto: RH, color: RC, cada: 0.3 });

  // ---------- terrace planters with low planting ----------
  const verdes = [0x5d7043, 0x3f5630, 0x788457, 0x4c6238];
  const planta = (x, z, h, r, col) => {
    const y = YT + 0.38;
    for (let k = 0; k < 7; k++) {
      const an = k * Math.PI / 7 * 2 + 0.3;
      const dx = Math.cos(an) * r, dz = Math.sin(an) * r * 0.6;
      const hh = h * (0.75 + 0.25 * ((k * 3) % 4) / 3);
      cuad([x - 0.07, y, z], [x + 0.07, y, z],
           [x + dx + 0.03, y + hh, z + dz], [x + dx - 0.03, y + hh, z + dz], 'liso', col);
    }
  };
  for (let i = 0; i < 12; i++) {
    const x = 0.5 + i * 1.83;
    caja(x, x + 1.35, YT, YT + 0.42, 0.15, 0.65, 'concreto', 0x9c968b);
    caja(x + 0.08, x + 1.27, YT + 0.42, YT + 0.62 + 0.1 * (i % 3), 0.22, 0.58, 'liso', verdes[(i + 1) % 4]);
    planta(x + 0.35, 0.4, 0.9 + 0.2 * (i % 3), 0.42, verdes[i % 4]);
    planta(x + 0.95, 0.4, 0.75 + 0.25 * ((i + 1) % 3), 0.4, verdes[(i + 2) % 4]);
  }
  for (let i = 0; i < 5; i++) {
    const z = 1.8 + i * 2.3;
    caja(21.75, 22.25, YT, YT + 0.42, z, z + 1.4, 'concreto', 0x9c968b);
    caja(21.82, 22.18, YT + 0.42, YT + 0.8, z + 0.08, z + 1.32, 'liso', verdes[i % 4]);
    planta(22.0, z + 0.7, 1.0, 0.4, verdes[(i + 1) % 4]);
  }

  // ---------- left party wall ----------
  pano('izq', ZC, D, 0, YF, -0.0 + 0.0, 'concreto', 0xa9a7a1);

  // ---------- back facade ----------
  rejilla(0.8, 21.6, 0.9, 6.5, 6, 2, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 2) return;
    ventana('fondo', a0, a1, y0, y1, D - 0.07, { vidrio: 0x3b4749, marco: 0x74787a, nx: 2, saliente: 0.05 });
  }, { margenX: 0.6, margenY: 0.6 });
}
