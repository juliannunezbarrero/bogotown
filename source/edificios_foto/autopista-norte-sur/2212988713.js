export const medidas = { ancho: 107.7, fondo: 31.6, alto: 50 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb7afa3, GRIS = 0x74777d, GRISC = 0x8b8e94, OSC = 0x393b40, NEGRO = 0x2a2c30;
  const CREMA = 0xcbbfae, MARCO = 0xd9dad8, V1 = 0x55636f, V2 = 0xb4bcc0, V3 = 0x3e4a55;
  const N = 18, H = 47.94, HP = 49.2, D = 17;
  const Y = k => k === 0 ? 0 : 3.4 + (k - 1) * 2.62;
  const vid = s => { const r = s % 7; return r === 0 || r === 3 ? V2 : (r === 5 ? V3 : V1); };
  const sg = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // narrow window: light frame, glass, horizontal rail
  const win = (c, a0, a1, y0, y1, p, s) => {
    const d = sg(c);
    pano(c, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + d * 0.02, 'liso', MARCO);
    pano(c, a0, a1, y0, y1, p + d * 0.04, 'vidrio', vid(s));
    pano(c, a0, a1, y0 + 0.48, y0 + 0.57, p + d * 0.06, 'liso', MARCO);
  };
  // wide glazing with a light rail
  const glz = (c, a0, a1, y0, y1, p, s) => {
    const d = sg(c);
    pano(c, a0, a1, y0, y1, p + d * 0.03, 'vidrio', vid(s));
    pano(c, a0, a1, y0 + 0.7, y0 + 0.8, p + d * 0.05, 'liso', MARCO);
  };
  // balcony on the front
  const balF = (x0, x1, y, z0, z1) => {
    const b = Math.max(0, y - 0.3), t = y + 1.05;
    caja(x0, x1, b, y + 0.22, z0, z1, 'liso', NEGRO);
    caja(x0, x1, t - 0.09, t, z0, z0 + 0.08, 'metal', NEGRO);
    for (let i = 0; i < 3; i++) {
      const x = x0 + (x1 - x0) * (i + 1) / 4;
      pano('frente', x - 0.12, x + 0.12, y + 0.2, t - 0.05, z0 + 0.02, 'metal', NEGRO);
    }
    for (const x of [x0 + 0.02, x1 - 0.02])
      cuad([x, y + 0.2, z0], [x, y + 0.2, z1], [x, t, z1], [x, t, z0], 'metal', NEGRO);
  };
  // balcony on the right side
  const balD = (z0, z1, y, x0, x1) => {
    const t = y + 1.05;
    caja(x0, x1, y - 0.3, y + 0.22, z0, z1, 'liso', NEGRO);
    caja(x1 - 0.08, x1, t - 0.09, t, z0, z1, 'metal', NEGRO);
    for (let i = 0; i < 3; i++) {
      const z = z0 + (z1 - z0) * (i + 1) / 4;
      pano('der', z - 0.12, z + 0.12, y + 0.2, t - 0.05, x1 - 0.02, 'metal', NEGRO);
    }
    for (const z of [z0 + 0.02, z1 - 0.02])
      cuad([x0, y + 0.2, z], [x1, y + 0.2, z], [x1, t, z], [x0, t, z], 'metal', NEGRO);
  };

  // ---------- three repeated modules ----------
  const PA = 6.6, BA = 13.2, PB = 6.8, GA = 3.2, PASO = PA + BA + PB + GA;
  const cw = BA / 4;
  for (let m = 0; m < 3; m++) {
    const x0 = 1 + m * PASO, xb = x0 + PA, xc = xb + BA, xg = xc + PB, xe = xg + GA;
    const local = m === 2; // shops on the ground floor
    caja(x0, xb, 0, HP, 0, D, 'concreto', BEIGE);
    caja(xb, xc, 0, H, 1.2, D - 0.7, 'liso', GRIS);
    caja(xc, xg, 0, HP, 0, D, 'concreto', BEIGE);
    caja(xg, xe, 0, H, 4.5, D - 1.5, 'liso', GRISC);
    // grey ribs between balcony columns
    for (let i = 1; i < 4; i++) {
      const x = xb + i * cw;
      caja(x - 0.2, x + 0.2, local ? 3.3 : 0, H + 0.25, 0.8, 1.25, 'liso', GRISC);
    }
    caja(xb, xc, H - 0.25, H + 0.2, 0.75, 1.3, 'liso', GRIS);
    baranda('frente', xb, xc, H + 0.15, 1.1, { alto: 0.95, color: 0x9a9da0, cada: 2.2 });
    baranda('frente', xg, xe, H, 4.6, { alto: 0.95, color: 0x9a9da0, cada: 1.6 });
    // stair and lift housing
    caja(xg - 2.5, xe, H - 0.1, 49.9, 9, 14, 'concreto', BEIGE);

    for (let k = 0; k < N; k++) {
      const y = Y(k);
      if (!(local && k === 0)) {
        const cols = [x0 + 1.2, x0 + 4.3, xc + 1.4, xc + 4.4];
        for (let i = 0; i < 4; i++)
          win('frente', cols[i], cols[i] + 1.05, y + 0.55, y + 2.25, 0, k * 5 + i * 3 + m * 2);
        for (let i = 0; i < 4; i++) {
          const a = xb + i * cw;
          glz('frente', a + 0.32, a + cw - 0.32, y + 0.25, y + 2.3, 1.2, k * 3 + i * 5 + m);
          // staggered: columns 1 and 3 on one storey, 2 and 4 on the next
          if ((k + i) % 2 === 1) balF(a + 0.25, a + cw - 0.25, y, -0.5, 1.22);
        }
        pano('frente', xg + 0.35, xe - 0.35, y + 0.6, y + 2.25, 4.46, 'vidrio', vid(k * 3 + m));
      }
      // back
      pano('fondo', x0 + 2.2, x0 + 4.4, y + 0.7, y + 2.2, D + 0.03, 'vidrio', vid(k * 2 + m));
      pano('fondo', xc + 2.2, xc + 4.4, y + 0.7, y + 2.2, D + 0.03, 'vidrio', vid(k * 4 + m));
      pano('fondo', xb + 1, xb + 5.8, y + 0.4, y + 2.25, D - 0.67, 'vidrio', vid(k * 3 + 1));
      pano('fondo', xb + 7.4, xb + 12.2, y + 0.4, y + 2.25, D - 0.67, 'vidrio', vid(k * 5 + 2));
    }
  }

  // ---------- left side: a dark balcony on every storey ----------
  for (let k = 0; k < N; k++) {
    const y = Y(k);
    for (const z of [2.6, 10.4]) {
      caja(0.05, 1.05, y, y + 1.05, z, z + 3.6, 'liso', OSC);
      pano('izq', z + 0.2, z + 3.4, y + 1.05, y + 2.35, 0.96, 'vidrio', vid(k * 3 + (z > 5 ? 1 : 0)));
    }
  }

  // ---------- right end tower ----------
  const E = 1 + 3 * PASO, E1 = E + 7, E2 = E1 + 3.6, XR = 107.2, XI = 105.8;
  caja(E, E1, 0, HP, 0, D, 'concreto', BEIGE);
  caja(E + 0.2, XI, 2.8, H, 1.4, 26.5, 'concreto', BEIGE);
  caja(E2, XR, 2.8, 50, 0, 6, 'liso', OSC);
  caja(E2, XR, 2.8, 49.6, 20.4, 27, 'liso', OSC);
  caja(E2 + 2, 106.9, 2.8, 49, 10.4, 16, 'concreto', BEIGE);
  caja(E2 + 2, 107.15, 2.8, 49.3, 9.6, 10.6, 'liso', GRISC);
  caja(E2 + 2, 107.15, 2.8, 49.3, 15.8, 16.8, 'liso', GRISC);
  baranda('frente', E1, E2, H, 1.5, { alto: 0.95, color: 0x9a9da0, cada: 1.8 });
  baranda('der', 16.8, 20.4, H, XI - 0.1, { alto: 0.95, color: 0x9a9da0, cada: 1.8 });
  baranda('der', 6, 9.6, H, XI - 0.1, { alto: 0.95, color: 0x9a9da0, cada: 1.8 });
  for (let k = 1; k < N; k++) {
    const y = Y(k);
    win('frente', E + 1.3, E + 2.35, y + 0.55, y + 2.25, 0, k * 5 + 1);
    win('frente', E + 4.6, E + 5.65, y + 0.55, y + 2.25, 0, k * 3 + 2);
    glz('frente', E1 + 0.4, E2 - 0.3, y + 0.25, y + 2.3, 1.4, k * 4 + 1);
    ventana('frente', E2 + 1.3, XR - 1.3, y + 0.45, y + 2.25, 0,
      { vidrio: vid(k * 3 + 2), marco: MARCO, grosor: 0.08, ny: 2 });
    ventana('der', 2.2, 4.6, y + 0.45, y + 2.25, XR,
      { vidrio: vid(k * 5 + 3), marco: MARCO, grosor: 0.08, ny: 2 });
    win('der', 22.4, 25, y + 0.45, y + 2.25, XR, k * 2 + 3);
    win('der', 11.4, 15, y + 0.75, y + 2.2, 106.9, k * 4 + 2);
    pano('der', 6.7, 9, y + 0.2, y + 2.25, XI + 0.03, 'vidrio', vid(k * 3 + 1));
    pano('der', 17.4, 19.8, y + 0.2, y + 2.25, XI + 0.03, 'vidrio', vid(k * 5 + 1));
    if (k % 2 === 1) {
      balF(E1 + 0.05, E2 - 0.05, y, -0.5, 1.42);
      balD(6.05, 9.55, y, XI - 0.02, 107.68);
      balD(16.85, 20.35, y, XI - 0.02, 107.68);
    }
    // back and inner side of the wing
    pano('fondo', E + 1.5, E + 4.5, y + 0.6, y + 2.2, 26.53, 'vidrio', vid(k * 3));
    pano('fondo', E2 + 1.5, XR - 1.5, y + 0.6, y + 2.2, 27.03, 'vidrio', vid(k * 4 + 3));
    pano('izq', 19.5, 23.5, y + 0.6, y + 2.2, E + 0.17, 'vidrio', vid(k * 5 + 2));
  }

  // ---------- commercial podium ----------
  const M3 = 1 + 2 * PASO;
  caja(M3 + PA, M3 + PA + BA, 0, 2.9, 0.3, 1.3, 'liso', CREMA);
  caja(M3 + PA + BA + PB, E, 0, 2.9, 0.3, 4.6, 'liso', CREMA);
  caja(E1, XR, 0, 2.85, 0.3, 31.4, 'liso', CREMA);
  caja(E, E1 + 0.1, 0, 2.85, D - 0.1, 31.4, 'liso', CREMA);
  // continuous dark fascia, turning the corner
  caja(M3, 107.65, 2.75, 3.4, -0.6, 4.6, 'liso', OSC);
  caja(E, 107.65, 2.75, 3.4, 4.5, 31.5, 'liso', OSC);

  const shop = (a0, a1, p, nx, franja) => {
    ventana('frente', a0, a1, 0.15, 2.2, p, { vidrio: V1, marco: MARCO, grosor: 0.08, nx: nx });
    if (franja !== null) pano('frente', a0, a1, 2.28, 2.7, p - 0.05, 'liso', franja);
  };
  shop(M3 + 0.6, M3 + 3, 0, 2, 0xe4e2dc);
  shop(M3 + 3.6, M3 + 6, 0, 2, 0x2b4f8c);
  shop(M3 + PA + 0.5, M3 + PA + 4, 0.3, 3, 0x2b4f8c);
  shop(M3 + PA + 4.8, M3 + PA + 8.4, 0.3, 3, 0xe4e2dc);
  shop(M3 + PA + 9.2, M3 + PA + 12.7, 0.3, 3, 0x2f6f9c);
  const q = M3 + PA + BA;
  shop(q + 0.7, q + 6.1, 0, 4, 0xe4e2dc);
  shop(q + PB + 0.4, E - 0.4, 0.3, 2, null);
  // red-fronted shop
  pano('frente', E + 0.2, E1 - 0.2, 0, 2.72, -0.02, 'liso', 0xa8382c);
  ventana('frente', E + 0.6, E + 3, 0.15, 2.05, -0.02, { vidrio: V1, marco: MARCO, nx: 2 });
  ventana('frente', E + 3.6, E + 6.4, 0.05, 2.05, -0.02, { vidrio: V3, marco: MARCO, nx: 2 });
  aviso('frente', E + 0.5, E1 - 0.5, 2.15, 2.68, -0.1, 'DROGUERIA', { fondo: 0xc23a26, tinta: 0xffffff });
  shop(E1 + 0.3, E2 - 0.2, 0.3, 2, 0xe4e2dc);
  shop(E2 + 0.4, XR - 0.5, 0.3, 4, 0x3b4a42);
  // shops along the right side
  for (let i = 0; i < 6; i++) {
    const z = 1.2 + i * 5;
    ventana('der', z, z + 4, 0.15, 2.2, XR, { vidrio: V1, marco: MARCO, grosor: 0.08, nx: 3 });
    pano('der', z, z + 4, 2.28, 2.7, XR + 0.04, 'liso', i % 2 ? 0x2f7a55 : 0xe4e2dc);
  }
  // service doors at the back
  pano('fondo', E + 2, E + 5, 0, 2.4, 31.43, 'metal', 0x6b6e72);
  ventana('fondo', E + 7, E + 13, 0.9, 2.2, 31.4, { vidrio: V1, marco: MARCO, nx: 4 });
}
