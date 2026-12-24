export const medidas = { ancho: 13.0, fondo: 24.2, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc9a878, BR2 = 0xd0ae7c, BRD = 0xb08d62, GRIS = 0xc4c4be, BLANCO = 0xd9d6cc;
  const CONC = 0xa8a294, MET = 0xa9adb0, OSC = 0x3a3733, VID = 0x7f8685, VID2 = 0x4a5254, CLARO = 0xc9cbc6;
  const W = 0.8, M = 1.1, B = 0.2;

  // ---------- main volumes ----------
  caja(0, 13, 0, 7.4, M, 10.8, 'liso', GRIS);
  caja(3.4, 8.2, 0, 7.1, 10.8, 14.4, 'liso', GRIS);
  caja(0, 13, 0, 7.4, 14.4, 24.1, 'liso', GRIS);

  // brick skin of the main facade, with real recesses for door and basement
  caja(0, 2.9, 0, 7.4, W, M, 'ladrillo', BR);
  caja(2.9, 6.2, 1.75, 7.4, W, M, 'ladrillo', BR);
  caja(6.2, 8.15, 0, 1.8, W, M, 'concreto', BLANCO);
  caja(6.2, 8.15, 4.15, 7.4, W, M, 'ladrillo', BR);
  caja(8.15, 10.3, 0, 7.4, W, M, 'ladrillo', BR);
  caja(10.3, 12.1, 1.75, 7.4, W, M, 'ladrillo', BR);
  caja(12.1, 13, 0, 7.4, W, M, 'ladrillo', BR);

  // projecting upper bays at both ends
  caja(0, 3.2, 4.2, 7.0, B, W, 'ladrillo', BR2);
  caja(9.9, 13, 4.2, 7.0, B, W, 'ladrillo', BR2);
  caja(0.02, 3.18, 4.16, 4.2, B + 0.02, W, 'liso', BLANCO);
  caja(9.92, 12.98, 4.16, 4.2, B + 0.02, W, 'liso', BLANCO);

  // projecting brick parapet, pale soffit and dark coping
  const parapeto = (a, b, z) => {
    caja(a, b, 7.04, 7.88, z, M, 'ladrillo', BR);
    caja(a, b, 6.98, 7.04, z, W, 'liso', BLANCO);
    caja(a, b, 7.88, 7.95, z, M, 'concreto', 0x5c554c);
  };
  parapeto(0, 3.5, -0.15);
  parapeto(3.5, 9.7, 0.3);
  parapeto(9.7, 13, -0.15);

  // ---------- upper floor windows ----------
  // each window: narrow side casements with a wide central pane
  const triple = (a0, a1, y0, y1, p, l, r, v) => {
    ventana('frente', a0, a0 + l, y0, y1, p, {vidrio: VID2, marco: MET, grosor: 0.05});
    ventana('frente', a0 + l, a1 - r, y0, y1, p, {vidrio: v, marco: MET, grosor: 0.05});
    ventana('frente', a1 - r, a1, y0, y1, p, {vidrio: VID2, marco: MET, grosor: 0.05});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.06, y0, p - 0.1, p, 'liso', BLANCO);
  };
  triple(0.2, 3.05, 5.2, 6.93, B, 0.4, 0.48, VID);
  triple(3.4, 6.6, 5.2, 6.9, W, 0.35, 0.35, VID);
  triple(6.9, 9.6, 5.2, 6.9, W, 0.35, 0.35, VID);
  triple(10.2, 12.75, 5.2, 6.93, B, 0.35, 0.35, VID);

  // ---------- ground floor windows (raised) with security grilles ----------
  triple(0.35, 2.35, 2.4, 4.12, W, 0.35, 0.45, VID);
  triple(2.55, 6.05, 2.4, 4.12, W, 0.35, 0.4, VID);
  triple(8.35, 10.1, 2.4, 4.12, W, 0.3, 0.3, CLARO);
  triple(10.4, 11.95, 2.4, 4.12, W, 0.3, 0.3, CLARO);
  const reja = (a0, a1) => {
    const n = Math.round((a1 - a0) / 0.22);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.008, x + 0.008, 2.45, 4.07, W - 0.03, 'metal', 0x8f9493);
      for (let j = 0; j < 4; j++) {
        const y = 2.68 + j * 0.38;
        pano('frente', x - 0.018, x + 0.018, y, y + 0.09, W - 0.035, 'liso', 0xe2e2dc);
      }
    }
  };
  reja(0.72, 1.88);
  reja(2.92, 5.63);
  reja(8.67, 9.78);
  reja(10.72, 11.63);

  // yellow security stickers
  const sello = (x, y, p) => {
    pano('frente', x, x + 0.23, y, y + 0.22, p, 'liso', 0xe3c640);
    pano('frente', x + 0.04, x + 0.19, y + 0.07, y + 0.15, p - 0.005, 'liso', 0x2b2923);
  };
  sello(0.64, 5.27, B - 0.05);
  sello(3.82, 5.27, W - 0.05);
  sello(2.95, 3.12, W - 0.05);
  sello(8.4, 3.5, W - 0.05);

  // ---------- basement ----------
  pano('frente', 2.9, 6.2, 0, 1.12, M - 0.01, 'ladrillo', BRD);
  ventana('frente', 2.95, 4.55, 1.14, 1.7, M, {vidrio: 0x8b9190, marco: MET, grosor: 0.05});
  ventana('frente', 4.55, 6.15, 1.14, 1.7, M, {vidrio: 0x8b9190, marco: MET, grosor: 0.05});
  caja(2.9, 6.2, 1.06, 1.13, M - 0.12, M, 'concreto', BLANCO);
  caja(2.9, 6.2, 1.71, 1.77, W - 0.04, W + 0.02, 'liso', BLANCO);
  pano('frente', 10.3, 12.1, 0, 1.75, M - 0.01, 'liso', 0x2a2927);
  for (let i = 0; i <= 11; i++) {
    const x = 10.34 + i * 0.156;
    caja(x, x + 0.03, 0, 1.75, W + 0.12, W + 0.15, 'metal', 0x55585a);
  }
  caja(10.3, 12.1, 0.85, 0.9, W + 0.11, W + 0.16, 'metal', 0x55585a);

  // ---------- recessed entrance ----------
  pano('frente', 6.2, 8.15, 1.8, 4.15, M - 0.01, 'metal', MET);
  ventana('frente', 6.28, 6.85, 1.85, 4.05, M - 0.01, {vidrio: 0x2e2c29, marco: MET, grosor: 0.06, ny: 2});
  ventana('frente', 7.28, 8.05, 1.82, 3.85, M - 0.01, {vidrio: 0x596160, marco: 0xc0c3c4, grosor: 0.12, ny: 2});
  caja(6.96, 7.08, 3.1, 3.42, M - 0.08, M, 'liso', 0xe8e8e4);
  caja(7.33, 7.37, 2.75, 3.0, M - 0.13, M, 'metal', 0x55585a);
  pano('frente', 6.9, 7.2, 3.9, 4.05, M - 0.02, 'liso', OSC);
  caja(6.2, 6.27, 1.8, 4.15, W - 0.03, M, 'metal', MET);
  caja(8.08, 8.15, 1.8, 4.15, W - 0.03, M, 'metal', MET);
  sello(6.42, 3.68, M - 0.08);

  // entrance canopy
  caja(5.9, 8.75, 4.22, 4.38, 0.05, W, 'concreto', BLANCO);
  caja(5.9, 6.45, 4.38, 4.58, 0.0, W, 'ladrillo', BR);
  inclinado(6.45, 8.75, 4.4, 0.02, 4.62, W, 'ladrillo', BRD);
  caja(6.45, 8.75, 4.3, 4.4, 0.0, 0.08, 'ladrillo', BRD);

  // ---------- entrance stairs ----------
  caja(6.1, 8.25, 0, 1.8, 0.1, W, 'concreto', CONC);
  for (let i = 0; i < 4; i++) {
    const z = 0.1 - 0.2 * i;
    caja(6.9, 8.25, 0, 1.62 - 0.18 * i, z - 0.2, z, 'concreto', CONC);
    // white stepped cheek wall
    caja(6.78, 6.9, 0, 1.66 - 0.18 * i, z - 0.2, z, 'liso', BLANCO);
  }
  caja(6.9, 8.25, 0, 0.9, -1.45, -0.7, 'concreto', CONC);
  caja(8.25, 10.1, 0.7, 0.9, -1.45, 0.1, 'concreto', CONC);
  caja(8.25, 10.1, 0, 0.7, -0.15, 0.1, 'ladrillo', BRD);
  caja(8.25, 10.1, 0, 0.9, 0.1, W, 'ladrillo', BRD);
  caja(6.9, 10.1, 0.68, 0.86, -1.48, -1.45, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const x = 6.9 - 0.3 * i;
    caja(x - 0.3, x, 0, 0.72 - 0.18 * i, -1.45, -0.4, 'concreto', CONC);
    caja(x - 0.3, x, 0, 0.68 - 0.18 * i, -1.48, -1.45, 'liso', BLANCO);
  }
  caja(4.3, 5.7, 0, 0.14, -1.45, -0.4, 'concreto', 0xb5a78f);

  // ---------- steel railings ----------
  const TUB = 0xb4b8ba;
  const poste = (x, z, y0, y1) => caja(x - 0.02, x + 0.02, y0, y1, z - 0.02, z + 0.02, 'metal', TUB);
  const barra = (p, q) => {
    const t = 0.018;
    cuad([p[0], p[1] - t, p[2]], [q[0], q[1] - t, q[2]], [q[0], q[1] + t, q[2]], [p[0], p[1] + t, p[2]], 'metal', TUB);
    if (Math.abs(p[0] - q[0]) > Math.abs(p[2] - q[2])) {
      cuad([p[0], p[1], p[2] - t], [q[0], q[1], q[2] - t], [q[0], q[1], q[2] + t], [p[0], p[1], p[2] + t], 'metal', TUB);
    } else {
      cuad([p[0] - t, p[1], p[2]], [q[0] - t, q[1], q[2]], [q[0] + t, q[1], q[2]], [p[0] + t, p[1], p[2]], 'metal', TUB);
    }
  };
  const tramo = (p, q) => {
    poste(p[0], p[2], p[1], p[1] + 0.92);
    poste(q[0], q[2], q[1], q[1] + 0.92);
    for (let k = 0; k < 4; k++) {
      const h = 0.24 + k * 0.22;
      barra([p[0], p[1] + h, p[2]], [q[0], q[1] + h, q[2]]);
    }
  };
  // door landing
  tramo([6.15, 1.8, 0.72], [6.15, 1.8, 0.15]);
  tramo([6.15, 1.8, 0.15], [6.95, 1.8, 0.15]);
  // upper flight, both sides
  tramo([6.95, 1.8, 0.13], [6.95, 0.9, -0.74]);
  tramo([8.2, 1.8, 0.13], [8.2, 0.9, -0.74]);
  // intermediate platform
  tramo([6.95, 0.9, -1.41], [8.5, 0.9, -1.41]);
  tramo([8.5, 0.9, -1.41], [10.05, 0.9, -1.41]);
  tramo([10.05, 0.9, -1.41], [10.05, 0.9, 0.7]);
  // lower flight
  tramo([6.95, 0.9, -1.41], [5.75, 0.18, -1.41]);

  // ---------- roofs ----------
  techo(0.15, 12.85, M, 10.65, 7.42, 'concreto', 0x8f8b82);
  techo(3.5, 8.1, 10.8, 14.4, 7.12, 'concreto', 0x8f8b82);
  techo(0.15, 12.85, 14.55, 23.95, 7.42, 'concreto', 0x8f8b82);
  const murete = (x0, x1, z0, z1) => caja(x0, x1, 7.4, 7.75, z0, z1, 'liso', 0xb7b5ad);
  murete(0, 0.15, M, 10.8);
  murete(12.85, 13, M, 10.8);
  murete(0.15, 12.85, 10.65, 10.8);
  murete(0, 0.15, 14.4, 24.1);
  murete(12.85, 13, 14.4, 24.1);
  murete(0.15, 12.85, 14.4, 14.55);
  murete(0.15, 12.85, 23.95, 24.1);

  // ---------- courtyards and back (inferred) ----------
  const niveles = [[2.5, 4.0], [5.3, 6.8]];
  const op = {vidrio: VID, marco: MET, nx: 2};
  for (const [y0, y1] of niveles) {
    ventana('fondo', 0.7, 2.7, y0, y1, 10.8, op);
    ventana('fondo', 9.0, 12.2, y0, y1, 10.8, {vidrio: VID, marco: MET, nx: 3});
    ventana('frente', 0.7, 2.7, y0, y1, 14.4, op);
    ventana('frente', 9.0, 12.2, y0, y1, 14.4, {vidrio: VID, marco: MET, nx: 3});
    ventana('izq', 11.6, 13.6, y0, y1, 3.4, op);
    ventana('der', 11.6, 13.6, y0, y1, 8.2, op);
    rejilla(0.4, 12.6, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 24.1, {vidrio: VID, marco: MET, nx: 3});
      caja(a0, a1, b0 - 0.07, b0, 24.1, 24.17, 'concreto', BLANCO);
    }, {margenX: 0.3, margenY: 0});
  }
  pano('fondo', 0, 13, 4.45, 4.75, 24.11, 'ladrillo', BR);
  pano('fondo', 6.0, 7.0, 0, 2.1, 24.12, 'metal', 0x6e7274);
}
