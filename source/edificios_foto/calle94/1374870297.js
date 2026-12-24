export const medidas = { ancho: 29.4, fondo: 13.7, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc6b087, BRC = 0xd6c6a6, BRS = 0xb9a27a, CON = 0xa39b8b, SILL = 0xcfc3a8;
  const MARCO = 0x3a3129, OSC = 0x24211f;
  const VID = [0x3b444a, 0x4a4f50, 0x6d6a60, 0x343a3f, 0x7c776a, 0x54504a];
  const G = 2.95, TOP = 19.6, PISO = 2.72, NP = 6;
  const Z2 = 1.15, XF = 26.0;

  // ---------- upper volumes ----------
  caja(0.4, 11, G, TOP, 0, 9.65, 'ladrillo', BR);
  caja(11, 21.85, G, TOP, 0, 13.5, 'ladrillo', BR);
  caja(21.85, XF, G, TOP, Z2, 13.5, 'ladrillo', BRS);
  // light central panel, slightly proud of the facade
  caja(10.1, 14.65, G, 20.2, -0.12, 0.3, 'ladrillo', BRC);
  // soffits over the recessed ground floor
  cuad([0.4, G, 0], [21.85, G, 0], [21.85, G, 0.7], [0.4, G, 0.7], 'liso', 0x8f8470);
  cuad([21.85, G, Z2], [XF, G, Z2], [XF, G, 1.7], [21.85, G, 1.7], 'liso', 0x8f8470);
  // construction joint and brown downpipe
  caja(10.0, 10.1, G, TOP, -0.06, 0.05, 'metal', 0x4a3527);
  caja(14.67, 14.8, G, 20.0, -0.14, 0.02, 'metal', 0x6b3a22);

  // ---------- ground floor ----------
  caja(0.4, 11, 0, G, 0.6, 9.65, 'liso', 0x4a443c);
  caja(11, 21.85, 0, G, 0.6, 13.5, 'liso', 0x4a443c);
  caja(21.85, XF, 0, G, 1.65, 13.5, 'liso', 0x3a3733);
  caja(0.4, 21.85, 2.3, G, 0.02, 0.6, 'liso', 0x3b3833);
  caja(21.85, XF, 2.2, G, Z2 + 0.02, 1.65, 'liso', 0x1a1a1b);
  for (const c of [[0.4, 0.75], [4.35, 4.7], [8.75, 9.1], [12.8, 13.15], [17.6, 17.95]])
    caja(c[0], c[1], 0, 2.3, 0.02, 0.6, 'ladrillo', BR);
  caja(21.5, 21.85, 0, 2.3, 0.02, 1.65, 'ladrillo', BR);

  // Cruz Verde pharmacy
  aviso('frente', 0.45, 4.4, 2.33, 2.92, -0.02, 'Cruz Verde', { fondo: 0x0d5a3c, tinta: 0xffffff });
  ventana('frente', 0.8, 3.1, 0.15, 2.25, 0.6, { vidrio: 0x3f5a50, marco: 0x14503a, nx: 3 });
  ventana('frente', 3.15, 4.3, 0.02, 2.25, 0.6, { vidrio: 0x32443e, marco: 0x14503a, nx: 2 });
  // optician
  aviso('frente', 4.6, 8.85, 2.33, 2.92, -0.02, 'OPTICA EUROPEA', { fondo: 0x1d4a3a, tinta: 0xe9e6d8 });
  ventana('frente', 4.75, 7.5, 0.35, 2.25, 0.6, { vidrio: 0x47584f, marco: 0x2b4a3c, nx: 3, ny: 2 });
  ventana('frente', 7.55, 8.7, 0.02, 2.25, 0.6, { vidrio: 0x34403b, marco: 0x2b4a3c });
  // orange shop with striped awning
  pano('frente', 9.1, 12.8, 0, 2.3, 0.57, 'liso', 0xc4532a);
  ventana('frente', 9.35, 10.9, 0.8, 2.15, 0.56, { vidrio: 0x5a3d30, marco: 0xa33a1e, nx: 2 });
  ventana('frente', 11.2, 12.5, 0.02, 2.15, 0.56, { vidrio: 0x2c2522, marco: 0xa33a1e, nx: 2 });
  const nS = 18, aw = 3.95 / nS;
  for (let i = 0; i < nS; i++) {
    const a = 8.9 + i * aw, col = i % 2 ? 0xf0e8dc : 0xb8382a;
    inclinado(a, a + aw, 2.45, -1.05, 2.9, 0.02, 'liso', col);
    cuad([a, 2.22, -1.05], [a + aw, 2.22, -1.05], [a + aw, 2.45, -1.05], [a, 2.45, -1.05], 'liso', col);
  }
  // dark shop
  pano('frente', 12.9, 17.75, 2.3, 2.94, 0.0, 'liso', 0x1d1b1a);
  ventana('frente', 13.2, 15.3, 0.1, 2.25, 0.6, { vidrio: 0x23272a, marco: OSC, nx: 2 });
  ventana('frente', 15.35, 17.55, 0.1, 2.25, 0.6, { vidrio: 0x2a2f33, marco: OSC, nx: 3 });
  // bookshop
  aviso('frente', 17.8, 21.83, 2.3, 2.93, -0.02, 'LIBRERIA CENTRAL', { fondo: 0xd9d4ca, tinta: 0xa51f24 });
  ventana('frente', 18.0, 20.1, 0.3, 2.25, 0.6, { vidrio: 0x5b4a42, marco: 0x5a2420, nx: 3, ny: 2 });
  ventana('frente', 20.15, 21.45, 0.02, 2.25, 0.6, { vidrio: 0x302b2a, marco: 0x5a2420, nx: 2 });

  // ---------- two-storey annex on the right ----------
  caja(XF, 29.3, 0, G, 1.65, 13.5, 'liso', 0x3a3733);
  caja(XF, 29.3, G, 5.95, Z2 + 0.02, 13.5, 'ladrillo', BRS);
  caja(XF, 29.3, 2.2, G, Z2 + 0.02, 1.65, 'liso', 0x1a1a1b);
  cuad([XF, 2.2, Z2 + 0.02], [29.3, 2.2, Z2 + 0.02], [29.3, 2.2, 1.65], [XF, 2.2, 1.65], 'liso', 0x1a1a1b);
  caja(29.0, 29.3, 0, 2.2, Z2 + 0.02, 1.65, 'liso', 0x222120);
  caja(25.2, 25.45, 0, 2.2, Z2 + 0.02, 1.65, 'liso', 0x222120);
  aviso('frente', 21.9, 29.28, 2.2, 2.93, Z2 - 0.01, 'RAFITT', { fondo: 0x121213, tinta: 0xf2f2f2 });
  ventana('frente', 21.95, 25.15, 0.1, 2.15, 1.65, { vidrio: 0x2a2e31, marco: OSC, nx: 3 });
  ventana('frente', 25.5, 27.3, 0.02, 2.15, 1.65, { vidrio: 0x23272a, marco: OSC, nx: 2 });
  ventana('frente', 27.35, 28.95, 0.1, 2.15, 1.65, { vidrio: 0x2a2e31, marco: OSC, nx: 2 });
  ventana('frente', 26.1, 29.2, 3.55, 5.6, Z2 + 0.02, { vidrio: 0x2f3437, marco: OSC, nx: 5, ny: 2 });
  baranda('frente', 26.05, 29.25, 3.5, Z2 - 0.03, { alto: 0.95, color: OSC, cada: 0.2 });
  caja(26.02, 29.28, 3.4, 3.52, Z2 - 0.05, Z2 + 0.1, 'concreto', CON);
  caja(XF, 29.32, 5.95, 6.15, Z2, 13.52, 'concreto', 0x6f6a62);

  // ---------- main facade windows ----------
  // [x0, x1, plane, large?, railing?]
  const cols = [
    [0.95, 3.5, 0, 1, 0], [4.45, 7.05, 0, 1, 1], [7.65, 9.65, 0, 0, 0],
    [11.45, 13.55, -0.12, 0, 0],
    [15.2, 17.5, 0, 1, 1], [18.75, 21.35, 0, 1, 0],
    [22.4, 25.0, Z2, 1, 0]
  ];
  for (let f = 0; f < NP; f++) {
    const yb = 3.6 + f * PISO, yt = yb + 2.1;
    for (let c = 0; c < cols.length; c++) {
      const [a, b, p, big, rail] = cols[c];
      const v = f === 0 && c > 2 && c < 5 ? 0x6a4c38 : VID[(f * 5 + c * 7 + f * c) % 6];
      if (big) {
        ventana('frente', a, b, yb + 0.62, yt, p, { vidrio: v, marco: MARCO, nx: 2 });
        ventana('frente', a, b, yb, yb + 0.62, p, { vidrio: 0x3a3d3d, marco: MARCO, nx: 2 });
        caja(a - 0.12, b + 0.12, yb - 0.14, yb, p - 0.1, p + 0.05, 'concreto', SILL);
        if (rail) baranda('frente', a + 0.03, b - 0.03, yb, p - 0.08, { alto: 0.68, color: 0x2a2522, cada: 0.22 });
      } else {
        ventana('frente', a, b, yt - 1.35, yt, p, { vidrio: v, marco: MARCO, nx: c === 3 ? 3 : 2 });
        caja(a - 0.06, b + 0.06, yt - 1.43, yt - 1.35, p - 0.08, p + 0.05, 'concreto', SILL);
      }
    }

    // left side: shallow projecting bays
    for (const z of [[0.7, 3.3], [5.6, 8.2]]) {
      caja(0.2, 0.42, yb - 0.15, yt + 0.1, z[0] - 0.1, z[1] + 0.1, 'ladrillo', BRC);
      ventana('izq', z[0], z[1], yb, yt, 0.2, { vidrio: VID[(f + 2) % 6], marco: MARCO, nx: 3, ny: 2, saliente: 0.05 });
    }

    // right side (above the annex)
    if (f > 0) {
      const zs = [[2.1, 4.5, 1], [6.2, 8.0, 0], [9.9, 12.3, 1]];
      for (let k = 0; k < 3; k++) {
        const y0 = zs[k][2] ? yb : yt - 1.35;
        ventana('der', zs[k][0], zs[k][1], y0, yt, XF, { vidrio: VID[(f * 3 + k) % 6], marco: MARCO, nx: 2 });
        caja(XF - 0.05, XF + 0.09, y0 - 0.1, y0, zs[k][0] - 0.08, zs[k][1] + 0.08, 'concreto', SILL);
      }
    }

    // back
    for (const w of [[1.4, 3.8, 9.65], [5.0, 6.6, 9.65], [7.8, 10.0, 9.65], [12.2, 14.4, 13.5], [15.8, 17.4, 13.5], [18.8, 21.0, 13.5], [22.6, 24.8, 13.5]])
      ventana('fondo', w[0], w[1], yt - 1.45, yt, w[2], { vidrio: VID[(f + 1) % 6], marco: MARCO, nx: 2 });
  }
  // back doors
  ventana('fondo', 2.0, 3.0, 0.02, 2.2, 9.65, { vidrio: 0x33383a, marco: MARCO });
  ventana('fondo', 16.0, 18.0, 0.02, 2.2, 13.5, { vidrio: 0x33383a, marco: MARCO, nx: 2 });

  // ---------- cornices and parapets ----------
  const H = 20.1;
  caja(0.15, 10.1, TOP, H, -0.2, 0.2, 'concreto', CON);
  caja(0.15, 0.55, TOP, H, 0.2, 9.68, 'concreto', CON);
  caja(0.55, 11.0, TOP, H, 9.4, 9.68, 'concreto', CON);
  caja(10.05, 14.7, 20.2, 20.32, -0.18, 0.34, 'concreto', 0x8f887a);
  caja(14.65, 21.88, TOP, 20.3, -0.2, 0.2, 'concreto', CON);
  caja(14.65, 21.88, 20.3, 20.38, -0.24, 0.24, 'concreto', 0x8a8377);
  caja(21.6, 21.88, TOP, 20.3, 0.2, 1.4, 'concreto', CON);
  caja(21.88, 26.18, TOP, H, 1.05, 1.4, 'concreto', CON);
  caja(25.85, 26.18, TOP, H, 1.4, 13.55, 'concreto', CON);
  caja(10.95, 26.18, TOP, H, 13.25, 13.55, 'concreto', CON);
  caja(10.95, 11.2, TOP, H, 9.4, 13.3, 'concreto', CON);

  // ---------- roof ----------
  techo(0.5, 11, 0.2, 9.45, TOP + 0.03, 'concreto', 0x77736b);
  techo(11, 21.7, 0.3, 13.3, TOP + 0.03, 'concreto', 0x77736b);
  techo(21.7, 25.9, 1.35, 13.3, TOP + 0.03, 'concreto', 0x77736b);
  baranda('frente', 0.3, 10.0, H, 0, { alto: 0.85, color: 0x59636b, cada: 0.3 });
  baranda('izq', 0.05, 9.5, H, 0.32, { alto: 0.85, color: 0x59636b, cada: 0.4 });

  // stair / lift housing
  caja(14.6, 18.8, TOP, 21.5, 6.2, 10.0, 'ladrillo', BR);
  caja(14.5, 18.9, 21.5, 21.65, 6.1, 10.1, 'concreto', CON);
  ventana('izq', 7.4, 8.4, TOP + 0.05, 21.4, 14.6, { vidrio: 0x3b444a, marco: MARCO });

  // black water tank on its plinth
  caja(11.6, 13.8, TOP, 20.35, 1.3, 3.5, 'concreto', 0x8c867a);
  const cx = 12.7, cz = 2.4, N = 12;
  for (let i = 0; i < N; i++) {
    const t0 = i / N * Math.PI * 2, t1 = (i + 1) / N * Math.PI * 2;
    const P = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(P(0.95, t0, 20.35), P(0.95, t1, 20.35), P(0.9, t1, 21.15), P(0.9, t0, 21.15), 'liso', 0x1c1d1f);
    cuad(P(0.9, t0, 21.15), P(0.9, t1, 21.15), P(0.3, t1, 21.45), P(0.3, t0, 21.45), 'liso', 0x26282a);
  }
  techo(cx - 0.29, cx + 0.29, cz - 0.29, cz + 0.29, 21.44, 'liso', 0x26282a);

  // antenna
  caja(13.6, 13.65, 20.3, 22.4, 1.4, 1.45, 'metal', 0x6d7072);
  caja(13.15, 14.1, 22.1, 22.14, 1.4, 1.44, 'metal', 0x6d7072);
  caja(13.3, 13.95, 21.8, 21.84, 1.4, 1.44, 'metal', 0x6d7072);
}
