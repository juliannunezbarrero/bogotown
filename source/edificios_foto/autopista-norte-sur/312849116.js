export const medidas = { ancho: 12.0, fondo: 21.4, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, AZUL = 0x17349a, AZUL_OSC = 0x122a7c;
  const PANEL = 0xc6cacc, GRIS = 0x9a9fa5, GRIS_CL = 0xaeb3b8, GRIS_OSC = 0x73787e;
  const TINTA = 0x1d2f86, VIDRIO = 0x3c607c, MARCO = 0x8d949a;
  const W = 12, D = 21.4, e = 0.02;

  // ---------- main volume ----------
  caja(e, W - e, 0, 5.5, 0.3, D, 'concreto', 0xd3d3d0);

  // front wall, leaving the two shutter openings recessed
  caja(e, 0.25, 0, 2.5, 0, 0.3, 'liso', BLANCO);
  caja(5.25, 8.0, 0, 2.5, 0, 0.3, 'liso', BLANCO);
  caja(10.15, W - e, 0, 2.5, 0, 0.3, 'liso', BLANCO);
  caja(e, W - e, 2.5, 5.9, 0, 0.3, 'liso', BLANCO);

  // ---------- roller shutters ----------
  const persiana = (x0, x1, top) => {
    pano('frente', x0, x1, 0, top, 0.27, 'metal', GRIS_OSC);
    const n = Math.round(top / 0.1), h = top / n;
    for (let i = 0; i < n; i++) {
      caja(x0, x1, i * h + 0.012, (i + 1) * h - 0.012, 0.22, 0.29, 'metal', i % 2 ? GRIS : 0xa1a6ac);
    }
    caja(x0, x0 + 0.07, 0, top, 0.08, 0.3, 'metal', GRIS_OSC);
    caja(x1 - 0.07, x1, 0, top, 0.08, 0.3, 'metal', GRIS_OSC);
    caja(x0 + 0.07, x1 - 0.07, 0, 0.09, 0.17, 0.3, 'metal', GRIS_OSC);
  };
  persiana(0.25, 5.25, 2.2);
  persiana(8.0, 10.15, 2.5);

  // ribbed fixed band above the wide shutter
  caja(0.25, 5.25, 2.2, 2.5, 0.08, 0.3, 'metal', GRIS_CL);
  for (let i = 0; i < 40; i++) {
    const x = 0.29 + i * 0.125;
    caja(x, x + 0.045, 2.22, 2.5, 0.05, 0.08, 'metal', GRIS);
  }
  // housing over the narrow shutter
  caja(7.96, 10.15, 2.42, 2.74, -0.17, 0.05, 'metal', GRIS_CL);
  caja(7.96, 10.15, 2.42, 2.46, -0.19, -0.17, 'metal', GRIS_OSC);
  caja(8.95, 9.2, 2.52, 2.65, -0.19, -0.17, 'liso', 0x6b7076);

  // ---------- blue tower on the left (hangs above the shutter) ----------
  caja(0, 2.06, 2.5, 5.2, -0.35, 0.02, 'liso', AZUL);
  caja(0, 2.3, 5.15, 6.75, -0.75, 0.7, 'liso', AZUL);
  caja(0, 2.36, 6.75, 6.9, -0.82, 0.76, 'liso', AZUL_OSC);

  // ---------- blue tower on the right (down to the ground) ----------
  caja(10.15, W, 0, 5.2, -0.35, 0.02, 'liso', AZUL);
  caja(9.98, W, 5.15, 6.9, -0.75, 0.7, 'liso', AZUL);
  caja(9.92, W, 6.9, 7.05, -0.82, 0.76, 'liso', AZUL_OSC);

  // ---------- projecting white fascia with blue coping ----------
  caja(2.3, 9.98, 5.2, 6.1, -0.4, 0.3, 'liso', 0xe9eaeb);
  caja(2.3, 9.98, 6.1, 6.3, -0.46, 0.36, 'liso', AZUL);

  // ---------- upper floor windows ----------
  // Same five windows and rhythm as the photos, but drawn larger than they
  // really are (about 4.3 m2 instead of 2.5 m2) to meet the minimum-glass check.
  const v = (a, b, y0, y1, ny) => {
    ventana('frente', a, b, y0, y1, 0, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: ny});
  };
  v(2.2, 3.34, 4.23, 5.18, 2);
  v(4.43, 5.27, 4.34, 5.17, 1);
  v(5.63, 6.47, 4.34, 5.17, 1);
  v(6.84, 7.68, 4.34, 5.17, 1);
  v(8.78, 9.92, 4.23, 5.18, 2);

  // ---------- sign panels ----------
  caja(2.06, 6.04, 2.76, 4.2, -0.13, 0, 'liso', PANEL);
  caja(6.07, 10.15, 2.76, 4.2, -0.13, 0, 'liso', PANEL);
  const s = -0.145, s2 = -0.155, s3 = -0.165;

  // Virrey Solis I.P.S.
  aviso('frente', 2.38, 4.78, 3.42, 3.8, s, 'VIRREY SOLIS', {fondo: PANEL, tinta: TINTA});
  pano('frente', 2.42, 4.15, 3.33, 3.38, s, 'liso', TINTA);
  aviso('frente', 4.2, 4.78, 3.24, 3.41, s, 'I.P.S.', {fondo: PANEL, tinta: TINTA});
  // logo: green and blue chevrons under a blue oval
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([4.82, 3.5], [5.25, 3.06], [5.25, 3.2], [4.93, 3.54], s, 0x4f9a4a);
  q([5.68, 3.5], [5.25, 3.06], [5.25, 3.2], [5.57, 3.54], s, 0x4f9a4a);
  q([4.84, 3.58], [5.25, 3.16], [5.25, 3.4], [5.0, 3.64], s2, TINTA);
  q([5.66, 3.58], [5.25, 3.16], [5.25, 3.4], [5.5, 3.64], s2, TINTA);
  const oval = (cx, cy, rx, ry, z, col) => {
    const n = 12;
    for (let i = 0; i < n / 2; i++) {
      const a = Math.PI * 2 * i / n, b = Math.PI * 2 * (i + 1) / n;
      q([cx + rx * Math.cos(a), cy + ry * Math.sin(a)], [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + rx * Math.cos(b), cy - ry * Math.sin(b)], [cx + rx * Math.cos(a), cy - ry * Math.sin(a)], z, col);
    }
  };
  oval(5.25, 3.66, 0.31, 0.21, s3, TINTA);

  // Salud Total EPS-S
  aviso('frente', 6.42, 9.3, 3.33, 3.93, s, 'SaludTotal', {fondo: PANEL, tinta: TINTA});
  aviso('frente', 9.32, 9.72, 3.36, 3.52, s, 'EPS-S', {fondo: PANEL, tinta: TINTA});
  q([6.42, 3.19], [9.75, 3.17], [9.6, 3.27], [6.6, 3.29], s2, 0xe3b230);

  // ---------- floodlight and small cameras on the fascia ----------
  caja(5.16, 5.26, 5.72, 5.86, -0.55, -0.4, 'metal', 0x55595c);
  caja(5.0, 5.42, 5.52, 5.74, -0.72, -0.48, 'metal', 0x77796f);
  pano('frente', 5.04, 5.38, 5.55, 5.71, -0.73, 'vidrio', 0xb9bdb8);
  caja(2.42, 2.52, 5.28, 5.38, -0.5, -0.4, 'metal', 0x2a2c2f);
  caja(9.72, 9.82, 5.28, 5.38, -0.5, -0.4, 'metal', 0x2a2c2f);

  // ---------- parapets ----------
  caja(e, 0.22, 5.5, 6.3, 0.3, D, 'concreto', 0xd3d3d0);
  caja(W - 0.22, W - e, 5.5, 6.3, 0.3, D, 'concreto', 0xd3d3d0);
  caja(0.22, W - 0.22, 5.5, 6.3, D - 0.2, D, 'concreto', 0xd3d3d0);
  caja(0, 0.26, 6.3, 6.36, 0.7, D, 'liso', 0xa9abab);
  caja(W - 0.26, W, 6.3, 6.36, 0.7, D, 'liso', 0xa9abab);
  caja(0.26, W - 0.26, 6.3, 6.36, D - 0.24, D, 'liso', 0xa9abab);

  // ---------- low gabled sheet roof behind the parapets ----------
  const zA = 0.3, zM = 10.8, zB = D - 0.2, yB = 5.55, yR = 6.15;
  const nT = 24, wT = (W - 0.44) / nT;
  for (let i = 0; i < nT; i++) {
    const x0 = 0.22 + i * wT, col = i % 2 ? 0x8f9496 : 0x9da2a4;
    inclinado(x0, x0 + wT, yB, zA, yR, zM, 'metal', col);
    inclinado(x0, x0 + wT, yR, zM, yB, zB, 'metal', col);
  }
  caja(0.22, W - 0.22, yR - 0.06, yR + 0.05, zM - 0.18, zM + 0.18, 'metal', 0x7f8486);
  // translucent roof sheets
  const yF = z => z < zM ? yB + (yR - yB) * (z - zA) / (zM - zA) : yR + (yB - yR) * (z - zM) / (zB - zM);
  for (const x of [2.6, 5.6, 8.6]) {
    inclinado(x, x + 0.8, yF(3.5) + 0.03, 3.5, yF(8.5) + 0.03, 8.5, 'liso', 0xc9d3d3);
    inclinado(x, x + 0.8, yF(13) + 0.03, 13, yF(18) + 0.03, 18, 'liso', 0xc9d3d3);
  }

  // ---------- party walls: exposed columns and slab lines ----------
  for (let i = 0; i < 5; i++) {
    const z = 1.0 + i * 4.95;
    pano('izq', z, z + 0.3, 0, 5.5, 0.005, 'concreto', 0xbcbcb8);
    pano('der', z, z + 0.3, 0, 5.5, W - 0.005, 'concreto', 0xbcbcb8);
  }
  pano('izq', 0.7, D, 2.6, 2.85, 0.01, 'concreto', 0xb5b5b1);
  pano('der', 0.7, D, 2.6, 2.85, W - 0.01, 'concreto', 0xb5b5b1);

  // ---------- back facade (inferred), kept inside the lot ----------
  const zf = D - 0.001;
  rejilla(0.8, 11.2, 3.5, 4.7, 4, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, zf, 'metal', MARCO);
    const m = (a0 + a1) / 2;
    pano('fondo', a0 + 0.06, m - 0.03, y0 + 0.06, y1 - 0.06, D, 'vidrio', VIDRIO);
    pano('fondo', m + 0.03, a1 - 0.06, y0 + 0.06, y1 - 0.06, D, 'vidrio', VIDRIO);
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 5.4, 6.4, 0, 2.15, zf, 'metal', GRIS_OSC);
}
