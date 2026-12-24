export const medidas = { ancho: 12.1, fondo: 25.6, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcda, BL2 = 0xc9c9c6, NEG = 0x1d1e22, NEG2 = 0x2a2b30;
  const TEJ = [0xa8745a, 0xb98468, 0x97664f, 0xb07a5c, 0xa06a50];
  const VID = 0x3c464e, AMA = 0xf0d21c;

  // Clay tile roof: base plane plus raised barrel ribs running down the slope
  function teja(x0, x1, ya, za, yb, zb, seg) {
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', 0x84563f);
    const n = Math.max(1, Math.round((x1 - x0) / 0.27));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w * 0.5, b = a + w * 0.94;
      for (let s = 0; s < seg; s++) {
        const t0 = s / seg, t1 = (s + 1) / seg;
        const y0 = ya + (yb - ya) * t0, y1 = ya + (yb - ya) * t1;
        const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
        const c = TEJ[(i * 3 + s * 7 + ((i * s) % 4)) % 5];
        cuad([a, y0, z0], [m, y0 + 0.09, z0], [m, y1 + 0.09, z1], [a, y1, z1], 'liso', c);
        cuad([m, y0 + 0.09, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.09, z1], 'liso', c);
      }
    }
  }

  // Security grille over a window on a front-facing wall
  function reja(a0, a1, y0, y1, p) {
    const n = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.012, x + 0.012, y0, y1, p - 0.09, 'metal', NEG);
    }
    for (let j = 0; j <= 3; j++) {
      const y = y0 + (y1 - y0) * j / 3;
      caja(a0 - 0.02, a1 + 0.02, y - 0.015, y + 0.015, p - 0.09, p, 'metal', NEG);
    }
  }

  // ---------- GROUND INSIDE THE LOT ----------
  caja(0, 6.4, 0, 0.05, 0.3, 4.5, 'liso', 0x5f7a3c);
  caja(2.3, 5.2, 0.05, 0.08, 0.3, 4.5, 'ladrillo', 0xa9735c);
  caja(6.4, 11.95, 0, 0.05, 3.95, 8.6, 'concreto', 0xa9a69e);

  // ---------- MAIN VOLUMES ----------
  caja(0, 7, 0, 3.0, 4.5, 15.3, 'liso', BL);
  caja(3.2, 11.95, 0, 4.9, 8.6, 15.3, 'liso', BL);
  caja(8.0, 11.95, 0, 4.4, 15.3, 25.5, 'liso', BL2);

  // Gables and raised wall strips
  cuad([7, 3, 4.5], [7, 3, 8.6], [7, 5.3, 8.6], [7, 3.13, 4.5], 'liso', BL);
  cuad([0.01, 3, 4.5], [0.01, 3, 15.3], [0.01, 5.3, 8.6], [0.01, 3.13, 4.5], 'liso', BL2);
  for (const x of [3.2, 11.95]) {
    cuad([x, 4.9, 8.6], [x, 4.9, 15.3], [x, 6.85, 11.5], [x, 5.3, 8.6], 'liso', BL2);
  }
  pano('frente', 7, 11.95, 4.9, 5.3, 8.6, 'liso', BL);
  pano('frente', 0, 7, 3.0, 3.13, 4.5, 'liso', BL);

  // ---------- TILE ROOFS ----------
  teja(0, 3.2, 3.0, 4.2, 5.33, 8.6, 6);
  teja(0, 3.2, 5.33, 8.6, 3.0, 15.3, 4);
  teja(3.2, 7.1, 3.0, 4.2, 6.87, 11.5, 9);
  teja(7.1, 11.98, 5.07, 8.1, 6.87, 11.5, 5);
  teja(3.2, 11.98, 6.87, 11.5, 4.9, 15.3, 4);
  // Ridge caps
  caja(0, 3.2, 5.28, 5.45, 8.5, 8.7, 'liso', TEJ[2]);
  caja(3.2, 11.98, 6.82, 7.0, 11.4, 11.6, 'liso', TEJ[2]);
  // Eaves and verge boards
  caja(0, 7.1, 2.88, 3.0, 4.2, 4.5, 'liso', BL2);
  caja(7.1, 11.95, 4.95, 5.07, 8.1, 8.6, 'liso', BL2);
  cuad([7.1, 2.86, 4.2], [7.1, 4.93, 8.1], [7.1, 5.1, 8.1], [7.1, 3.03, 4.2], 'liso', 0xe6e6e3);

  // Rear wing gable roof, ridge running towards the back
  cuad([8.0, 4.4, 15.3], [9.97, 5.4, 15.3], [9.97, 5.4, 25.5], [8.0, 4.4, 25.5], 'liso', TEJ[0]);
  cuad([11.95, 4.4, 15.3], [9.97, 5.4, 15.3], [9.97, 5.4, 25.5], [11.95, 4.4, 25.5], 'liso', TEJ[3]);
  cuad([8.0, 4.4, 25.5], [9.97, 4.4, 25.5], [11.95, 4.4, 25.5], [9.97, 5.4, 25.5], 'liso', BL2);
  caja(9.87, 10.07, 5.32, 5.48, 15.3, 25.5, 'liso', TEJ[2]);

  // ---------- HOUSE FRONT BEHIND THE GARDEN ----------
  ventana('frente', 2.3, 5.9, 0.75, 2.3, 4.5, {vidrio: VID, marco: 0xe2e2df, nx: 4, ny: 1});
  reja(2.3, 5.9, 0.75, 2.3, 4.5);
  caja(2.2, 6.0, 0.63, 0.75, 4.36, 4.5, 'concreto', 0xb5b1a8);
  ventana('frente', 0.5, 1.6, 0.05, 2.3, 4.5, {vidrio: VID, marco: NEG, nx: 2, ny: 3});
  // Planters under the window
  for (let i = 0; i < 6; i++) {
    const x = 2.5 + i * 0.58;
    caja(x, x + 0.3, 0.05, 0.32, 4.1, 4.38, 'liso', 0x9a5a40);
    caja(x - 0.03, x + 0.33, 0.32, 0.58, 4.07, 4.41, 'liso', i % 2 ? 0x466332 : 0x58743c);
  }

  // ---------- UPPER STOREY ABOVE THE DRIVEWAY ----------
  ventana('frente', 7.4, 8.8, 3.8, 4.8, 8.6, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 9.4, 11.6, 3.65, 4.85, 8.6, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  reja(9.4, 11.6, 3.65, 4.85, 8.6);
  // Yellow notices (lettering not legible in the photos)
  caja(8.0, 8.75, 4.2, 4.65, 8.48, 8.6, 'liso', AMA);
  pano('frente', 8.1, 8.65, 4.46, 4.54, 8.47, 'liso', NEG);
  pano('frente', 8.1, 8.5, 4.31, 4.37, 8.47, 'liso', NEG);
  caja(8.9, 9.2, 3.75, 4.05, 8.55, 8.6, 'liso', AMA);

  // Entrance porch with its small tile roof
  teja(7.0, 10.0, 2.85, 6.8, 3.55, 8.6, 3);
  caja(7.0, 10.0, 2.68, 2.85, 6.8, 7.0, 'liso', BL);
  caja(9.8, 10.0, 2.68, 2.85, 7.0, 8.6, 'liso', BL);
  cuad([10, 2.85, 6.8], [10, 2.85, 8.6], [10, 3.2, 8.6], [10, 3.55, 8.6], 'liso', BL);
  caja(9.75, 10.0, 0, 2.68, 6.8, 7.05, 'liso', BL);
  // Ground floor openings
  caja(7.4, 8.4, 0.05, 2.3, 8.52, 8.6, 'liso', 0x4a3428);
  ventana('frente', 8.6, 9.6, 0.6, 2.3, 8.6, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 10.2, 11.6, 0.6, 2.3, 8.6, {vidrio: VID, marco: NEG, nx: 3, ny: 1});

  // ---------- STREET WALL ----------
  caja(0, 0.55, 0, 2.7, 0.02, 0.32, 'liso', BL);
  caja(1.55, 2.0, 0, 2.7, 0.02, 0.32, 'liso', BL);
  caja(6.0, 6.4, 0, 2.7, 0.1, 0.4, 'liso', BL);
  caja(0.55, 1.55, 2.35, 2.7, 0.02, 0.32, 'liso', BL);
  caja(2.0, 6.0, 2.35, 2.7, 0.02, 0.32, 'liso', BL);
  // Side walls of the garden and driveway
  caja(0, 0.15, 0, 2.7, 0.32, 4.5, 'liso', BL2);
  caja(6.2, 6.4, 0, 2.6, 0.4, 4.5, 'liso', BL);
  caja(11.8, 11.95, 0, 2.6, 4.05, 8.6, 'liso', BL2);
  // Tile coping
  teja(0, 6.4, 2.68, -0.35, 3.1, 0.2, 2);
  teja(0, 6.4, 3.1, 0.2, 2.68, 0.75, 1);
  caja(0, 6.4, 3.05, 3.2, 0.12, 0.28, 'liso', TEJ[2]);
  caja(0, 6.4, 2.6, 2.68, -0.3, 0.7, 'liso', 0x8b6350);
  // House number plate and meter box
  caja(1.62, 1.92, 2.43, 2.55, 0, 0.02, 'liso', NEG2);
  caja(0.14, 0.42, 1.25, 1.8, -0.02, 0.02, 'metal', 0x6d7074);

  // Barred gates
  function porton(a0, a1, hojas) {
    const L = (a1 - a0) / hojas;
    for (let h = 0; h < hojas; h++) {
      const x0 = a0 + h * L, x1 = x0 + L;
      caja(x0, x0 + 0.08, 0, 2.35, 0.12, 0.2, 'metal', NEG);
      caja(x1 - 0.08, x1, 0, 2.35, 0.12, 0.2, 'metal', NEG);
      for (const y of [0.06, 0.75, 1.65, 2.27]) {
        caja(x0, x1, y, y + 0.06, 0.12, 0.2, 'metal', NEG);
      }
      const n = Math.round((L - 0.16) / 0.14);
      for (let i = 1; i < n; i++) {
        const x = x0 + 0.08 + (L - 0.16) * i / n;
        caja(x - 0.012, x + 0.012, 0.06, 2.3, 0.145, 0.17, 'metal', NEG);
      }
    }
  }
  porton(0.55, 1.55, 1);
  porton(2.0, 6.0, 2);
  caja(3.86, 4.14, 0, 2.35, 0.11, 0.21, 'metal', NEG);

  // ---------- BLACK SLATTED DRIVEWAY GATE ----------
  const zg = 3.97;
  caja(6.4, 6.7, 0, 2.7, zg, zg + 0.2, 'metal', NEG);
  caja(11.8, 12.0, 0, 2.7, zg, zg + 0.2, 'metal', NEG);
  caja(6.4, 12.0, 2.55, 2.72, zg, zg + 0.22, 'metal', NEG);
  caja(6.7, 11.8, 0.03, 0.17, zg + 0.03, zg + 0.13, 'metal', NEG);
  for (let i = 0; i < 18; i++) {
    const y = 0.24 + i * 0.128;
    caja(6.7, 11.8, y, y + 0.068, zg + 0.04, zg + 0.08, 'metal', NEG2);
  }
  for (const x of [6.75, 8.4, 10.1, 11.72]) {
    caja(x - 0.04, x + 0.04, 0.03, 2.55, zg + 0.02, zg + 0.12, 'metal', NEG);
  }
  // Yellow notice on the gate
  caja(8.25, 8.75, 1.8, 2.1, zg, zg + 0.05, 'liso', AMA);
  for (let i = 0; i < 3; i++) {
    pano('frente', 8.31, 8.69, 1.86 + i * 0.075, 1.89 + i * 0.075, zg - 0.01, 'liso', NEG);
  }

  // ---------- ELECTRIC FENCE ----------
  for (const x of [0.08, 6.3]) {
    caja(x - 0.035, x + 0.035, 2.6, 4.15, 0.3, 0.37, 'metal', NEG);
  }
  for (let i = 0; i < 5; i++) {
    const y = 3.3 + i * 0.19;
    caja(0.08, 6.3, y, y + 0.012, 0.33, 0.342, 'metal', 0x55585c);
  }

  // ---------- BACK AND COURTYARD SIDES ----------
  ventana('fondo', 0.8, 2.6, 0.9, 2.2, 15.3, {vidrio: VID, marco: 0xe2e2df, nx: 2, ny: 1});
  ventana('fondo', 4.0, 6.8, 0.1, 2.3, 15.3, {vidrio: VID, marco: 0xe2e2df, nx: 4, ny: 1});
  ventana('fondo', 4.2, 6.6, 3.2, 4.4, 15.3, {vidrio: VID, marco: 0xe2e2df, nx: 3, ny: 1});
  for (let i = 0; i < 3; i++) {
    const z = 16.4 + i * 3.0;
    ventana('izq', z, z + 1.7, 0.9, 2.1, 8.0, {vidrio: VID, marco: 0xe2e2df, nx: 2, ny: 1});
    ventana('izq', z, z + 1.7, 2.95, 4.0, 8.0, {vidrio: VID, marco: 0xe2e2df, nx: 2, ny: 1});
  }
  ventana('fondo', 9.0, 11.0, 0.9, 2.1, 25.5, {vidrio: VID, marco: 0xe2e2df, nx: 2, ny: 1, saliente: 0.05});
  ventana('fondo', 9.0, 11.0, 2.95, 4.0, 25.5, {vidrio: VID, marco: 0xe2e2df, nx: 2, ny: 1, saliente: 0.05});
}
