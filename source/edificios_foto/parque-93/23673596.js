export const medidas = { ancho: 18.0, fondo: 34.1, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9e6350, PIE = 0xc4aa78, PIE2 = 0xa99b7c, TAPA = 0x6e6655;
  const BLA = 0xeeeeec, HIE = 0x1d1d1f, VID = 0x4a5054, VID2 = 0x8b9294, CUB = 0x8a8378;
  const zf = 0.8, X0 = 4.25, X1 = 13.3;

  // ---------- main two-storey block (L-shaped at the back) ----------
  caja(X0, X1, 0, 6.4, zf, 18.0, 'ladrillo', LAD);
  caja(X0, 8.45, 0, 6.4, 18.0, 21.6, 'ladrillo', LAD);
  techo(X0, X1, zf, 18.0, 6.42, 'concreto', CUB);
  techo(X0, 8.45, 18.0, 21.6, 6.42, 'concreto', CUB);

  // stone plinth
  caja(X0 - 0.06, X1, 0, 0.72, zf - 0.07, zf + 0.1, 'concreto', PIE2);
  caja(X0 - 0.06, X0 + 0.1, 0, 0.72, zf + 0.1, 9.3, 'concreto', PIE2);

  // stone cornice band, moulding and dark coping all around
  const cornisa = (x0, x1, z0, z1) => {
    caja(x0, x1, 6.08, 6.62, z0, z1, 'concreto', PIE);
  };
  cornisa(4.17, 13.38, 0.71, 1.05);
  cornisa(4.17, 4.5, 1.05, 21.68);
  cornisa(13.05, 13.38, 1.05, 18.08);
  cornisa(8.2, 13.05, 17.75, 18.08);
  cornisa(4.5, 8.53, 21.35, 21.68);
  cornisa(8.2, 8.53, 18.08, 21.35);
  const remate = (x0, x1, z0, z1) => {
    caja(x0, x1, 6.62, 6.82, z0, z1, 'concreto', 0xb79c69);
    caja(x0, x1, 6.82, 6.9, z0, z1, 'concreto', TAPA);
  };
  remate(4.11, 13.46, 0.6, 1.1);
  remate(4.11, 4.55, 1.1, 21.74);
  remate(13.0, 13.46, 1.1, 18.14);
  remate(8.15, 13.0, 17.7, 18.14);
  remate(4.55, 8.57, 21.3, 21.74);
  remate(8.15, 8.57, 18.14, 21.3);

  // French windows: stone surround, white leaves, security grille, iron balconet
  const ventanal = (a0, a1, y0, y1, alta) => {
    const g = 0.16, zs = zf - 0.17;
    caja(a0, a0 + g, y0, y1, zs, zf + 0.02, 'concreto', PIE);
    caja(a1 - g, a1, y0, y1, zs, zf + 0.02, 'concreto', PIE);
    caja(a0 + g, a1 - g, y1 - g, y1, zs, zf + 0.02, 'concreto', PIE);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.06, y0 + 0.12, zs - 0.08, zf + 0.02, 'concreto', PIE);
    const b0 = a0 + g, b1 = a1 - g, c0 = y0 + 0.12, c1 = y1 - g, m = (b0 + b1) / 2;
    ventana('frente', b0, m, c0, c1, zf, { vidrio: alta ? VID2 : VID, marco: BLA, grosor: 0.09, saliente: 0.05 });
    ventana('frente', m, b1, c0, c1, zf, { vidrio: alta ? VID2 : VID, marco: BLA, grosor: 0.09, saliente: 0.05 });
    const reja = alta ? 0xc9c6bb : 0xa39a80;
    for (let h = 0; h < 2; h++) {
      const p0 = (h ? m : b0) + 0.09, p1 = (h ? b1 : m) - 0.09;
      for (let k = 1; k <= 4; k++) {
        const x = p0 + (p1 - p0) * k / 5;
        caja(x - 0.008, x + 0.008, c0 + 0.05, c1 - 0.05, zf - 0.03, zf, 'metal', reja);
      }
      for (let k = 1; k <= 4; k++) {
        const y = c0 + (c1 - c0) * k / 5;
        const q0 = p0 + (p1 - p0) * (k % 2 ? 0 : 0.2), q1 = p0 + (p1 - p0) * (k % 2 ? 0.8 : 1);
        caja(q0, q1, y - 0.008, y + 0.008, zf - 0.035, zf, 'metal', reja);
      }
    }
    // balconet with scroll-like ornament
    const zb = zs - 0.02, alto = 0.62;
    baranda('frente', b0 - 0.04, b1 + 0.04, c0, zb, { alto: alto, color: HIE, cada: 0.14 });
    caja(b0 - 0.04, b1 + 0.04, c0 + 0.44, c0 + 0.465, zb - 0.015, zb + 0.015, 'metal', HIE);
    const n = 4, w = (b1 - b0) / n;
    for (let i = 0; i < n; i++) {
      const cx = b0 + w * (i + 0.5), cy = c0 + 0.24, r = 0.14, t = 0.022;
      for (let k = 0; k < 8; k++) {
        const u = k * Math.PI / 4, v = (k + 1) * Math.PI / 4;
        cuad([cx + r * Math.cos(u), cy + r * Math.sin(u), zb - 0.01],
             [cx + r * Math.cos(v), cy + r * Math.sin(v), zb - 0.01],
             [cx + (r - t) * Math.cos(v), cy + (r - t) * Math.sin(v), zb - 0.01],
             [cx + (r - t) * Math.cos(u), cy + (r - t) * Math.sin(u), zb - 0.01], 'metal', HIE);
      }
    }
  };
  const ejes = [[5.85, 7.45], [7.7, 9.3], [9.6, 11.2]];
  for (const [a, b] of ejes) {
    ventanal(a, b, 0.78, 3.35, false);
    ventanal(a, b, 3.8, 5.92, true);
  }

  // downpipe beside the garage and on the left side
  caja(13.14, 13.22, 0.72, 6.08, zf - 0.08, zf, 'metal', 0x8d5c4b);
  caja(X0 - 0.08, X0, 0.72, 6.08, 2.2, 2.28, 'metal', 0x8d5c4b);

  // left side (upper floor) and back windows
  for (const z of [11.5, 15.0, 18.5]) {
    ventana('izq', z, z + 1.4, 4.3, 5.7, X0, { vidrio: VID, marco: PIE, grosor: 0.12, nx: 2 });
  }
  for (const y of [0.9, 3.9]) {
    ventana('fondo', 5.0, 6.3, y, y + 1.9, 21.6, { vidrio: VID, marco: BLA, nx: 2 });
    ventana('fondo', 6.7, 8.0, y, y + 1.9, 21.6, { vidrio: VID, marco: BLA, nx: 2 });
    ventana('fondo', 9.1, 10.7, y, y + 1.9, 18.0, { vidrio: VID, marco: BLA, nx: 2 });
    ventana('fondo', 11.3, 12.9, y, y + 1.9, 18.0, { vidrio: VID, marco: BLA, nx: 2 });
  }
  ventana('der', 8.5, 10.0, 5.05, 5.95, X1, { vidrio: VID, marco: BLA, nx: 2 });
  ventana('der', 13.0, 14.5, 5.05, 5.95, X1, { vidrio: VID, marco: BLA, nx: 2 });

  // ---------- garage, projecting in front of the main block ----------
  const gz = 0.12, gx1 = 17.92, d0 = 13.85, d1 = 17.62, dh = 3.02;
  caja(X1, gx1, 0, 3.75, 0.45, 18.0, 'ladrillo', LAD);
  caja(X1, d0, 0, 3.2, gz, 0.45, 'ladrillo', LAD);
  caja(d1, gx1, 0, 3.2, gz, 0.45, 'ladrillo', LAD);
  caja(X1 - 0.04, d0, 0, 0.72, gz - 0.05, 0.4, 'concreto', PIE2);
  caja(d0, d1, dh, 3.2, gz + 0.03, 0.45, 'liso', 0xd9d8d2);
  caja(X1 - 0.06, 17.96, 3.2, 3.82, 0.06, 0.6, 'concreto', PIE);
  caja(X1 - 0.12, 18.0, 3.82, 3.94, 0.0, 0.66, 'concreto', 0xb79c69);
  caja(X1 - 0.12, 18.0, 3.94, 4.0, 0.0, 0.66, 'concreto', TAPA);
  caja(X1 - 0.06, X1 + 0.1, 3.2, 3.82, 0.6, zf, 'concreto', PIE);
  caja(17.7, 17.96, 3.75, 4.0, 0.66, 18.0, 'concreto', TAPA);
  techo(X1, gx1, 0.6, 18.0, 3.77, 'concreto', CUB);

  // white panelled door
  caja(d0, d1, 0, dh, 0.34, 0.45, 'liso', 0xe4e5e6);
  caja(d0, d0 + 0.09, 0, dh, 0.24, 0.36, 'liso', BLA);
  caja(d1 - 0.09, d1, 0, dh, 0.24, 0.36, 'liso', BLA);
  caja(d0 + 0.09, d1 - 0.09, dh - 0.36, dh, 0.28, 0.36, 'liso', BLA);
  rejilla(d0 + 0.13, d1 - 0.13, 0.06, dh - 0.4, 6, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.31, 0.35, 'liso', 0xf4f4f3);
    pano('frente', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 0.305, 'liso', 0xe6e7e8);
  }, { margenX: 0.03, margenY: 0.03 });
  aviso('frente', 15.3, 16.1, dh - 0.29, dh - 0.07, 0.27, '93 42', { fondo: BLA, tinta: 0x222222 });
  // doorbell and small meter grille
  caja(13.52, 13.62, 1.35, 1.55, gz - 0.03, gz, 'metal', HIE);
  caja(12.85, 13.24, 0.1, 0.65, zf - 0.13, zf, 'metal', 0x34332f);

  // set-back clerestory volume above the garage wing
  caja(X1, 17.7, 3.7, 4.75, 7.0, 18.0, 'liso', 0xc9c4b6);
  caja(X1, 17.8, 4.75, 4.9, 6.85, 18.0, 'concreto', 0x8f8b80);
  for (let i = 0; i < 3; i++) {
    ventana('frente', 13.6 + i * 1.32, 14.8 + i * 1.32, 4.0, 4.65, 7.0, { vidrio: VID2, marco: BLA });
  }

  // rear service wing, along the right boundary
  caja(13.8, 17.92, 0, 3.75, 18.0, 33.95, 'ladrillo', LAD);
  techo(13.8, 17.92, 18.0, 33.95, 3.77, 'concreto', CUB);
  caja(13.76, 13.98, 3.5, 4.0, 18.0, 34.02, 'concreto', PIE);
  caja(17.74, 17.97, 3.5, 4.0, 18.0, 34.02, 'concreto', PIE);
  caja(13.98, 17.74, 3.5, 4.0, 33.8, 34.02, 'concreto', PIE);
  for (let z = 19.5; z < 32; z += 3) {
    ventana('izq', z, z + 1.8, 0.8, 2.8, 13.8, { vidrio: VID, marco: BLA, nx: 2 });
  }
  ventana('fondo', 14.8, 16.9, 0.8, 2.8, 33.95, { vidrio: VID, marco: BLA, nx: 3 });

  // ---------- left entrance wing, set back ----------
  caja(0.2, X0, 0, 3.6, 10.6, 21.6, 'ladrillo', LAD);
  caja(0.2, 1.75, 0, 2.75, 9.25, 10.6, 'ladrillo', LAD);
  caja(3.75, X0, 0, 2.75, 9.25, 10.6, 'ladrillo', LAD);
  caja(1.75, 3.75, 0, 0.15, 9.1, 10.6, 'concreto', PIE2);
  caja(1.75, 3.75, 0.15, 0.3, 9.45, 10.6, 'concreto', PIE2);
  caja(0.14, X0, 2.75, 3.3, 9.1, 10.65, 'concreto', PIE);
  caja(0.12, X0, 3.3, 3.42, 9.03, 10.7, 'concreto', 0xb79c69);
  caja(0.12, X0, 3.42, 3.48, 9.03, 10.7, 'concreto', TAPA);
  // timber door with side light
  caja(2.0, 3.05, 0.3, 2.6, 10.52, 10.6, 'liso', 0x4b2e20);
  pano('frente', 2.12, 2.93, 0.42, 1.35, 10.51, 'liso', 0x5b3928);
  pano('frente', 2.12, 2.93, 1.5, 2.48, 10.51, 'liso', 0x5b3928);
  caja(2.9, 2.95, 1.25, 1.5, 10.46, 10.52, 'metal', 0xb99b55);
  ventana('frente', 3.1, 3.65, 0.3, 2.6, 10.6, { vidrio: VID, marco: 0x4b2e20 });
  // grilled window
  ventana('frente', 0.5, 1.5, 0.8, 2.4, 9.25, { vidrio: VID, marco: PIE, grosor: 0.1 });
  for (let k = 1; k < 8; k++) {
    const x = 0.5 + k / 8;
    caja(x - 0.01, x + 0.01, 0.85, 2.35, 9.17, 9.25, 'metal', HIE);
  }
  // roof, brick coping and terrace rail
  techo(0.2, X0, 10.6, 21.6, 3.62, 'concreto', CUB);
  caja(0.15, 0.4, 3.55, 3.85, 10.7, 21.65, 'ladrillo', 0x8a4f40);
  caja(0.4, X0, 3.55, 3.85, 21.4, 21.65, 'ladrillo', 0x8a4f40);
  caja(0.4, X0, 3.55, 3.85, 10.7, 10.95, 'ladrillo', 0x8a4f40);
  baranda('frente', 0.3, 4.15, 3.85, 10.82, { alto: 0.6, color: HIE, cada: 0.35 });
  ventana('fondo', 1.2, 3.2, 0.8, 2.8, 21.6, { vidrio: VID, marco: BLA, nx: 3 });
}
