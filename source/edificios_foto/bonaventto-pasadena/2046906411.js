export const medidas = { ancho: 23.7, fondo: 8.9, alto: 9.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 23.7, D = 8.9;
  const BL = 0xe9eaea, LAD = 0xa8694f, MARCO = 0x77706a, REJA = 0x8d8468;
  const TEJA = 0x73716f, PISO = 0x91503f, OSC = 0x4a4744;
  const x0 = 0.08, x1 = W - 0.08;

  // ---------- massing ----------
  caja(x0, x1, 2.95, 8.35, 0, D - 0.05, 'concreto', BL);           // upper floors
  caja(x0, 11.2, 0, 2.95, 4.9, D - 0.05, 'concreto', 0xcfcdc8);    // behind left garage
  caja(11.2, x1, 0, 2.95, 2.3, D - 0.05, 'concreto', BL);          // behind right garage
  caja(x0, 0.35, 0, 2.95, 0, 4.9, 'concreto', BL);                 // left party wall
  caja(11.2, 12.1, 0, 2.95, 0, 2.3, 'concreto', BL);               // central pier
  caja(11.2, 11.4, 0, 2.95, 2.3, 4.9, 'concreto', BL);
  caja(x1 - 0.5, x1, 0, 2.95, 0, 0.5, 'ladrillo', LAD);            // corner pillar
  caja(0, W, 0, 0.08, -1.2, 4.9, 'liso', PISO);                    // tiled forecourt

  // ---------- brick bands and white ledges ----------
  const banda = (y, h) => {
    caja(0, W, y, y + h, -0.12, 0.05, 'ladrillo', LAD);
    caja(0, W, y - 0.12, y, -0.09, 0.05, 'liso', 0xf3f3f1);
    caja(W - 0.1, W, y, y + h, 0.05, D - 0.05, 'ladrillo', LAD);
    caja(0, 0.1, y, y + h, 0.05, D - 0.05, 'ladrillo', LAD);
  };
  banda(2.95, 0.26);
  banda(5.72, 0.26);
  banda(8.3, 0.28);
  caja(0, W, 8.3, 8.58, D - 0.1, D, 'ladrillo', LAD);
  // brick edge of the right corner
  caja(x1 - 0.32, W - 0.02, 3.21, 5.6, -0.04, 0.6, 'ladrillo', LAD);
  caja(x1 - 0.16, W - 0.02, 5.98, 8.18, -0.04, 0.6, 'ladrillo', LAD);

  // ---------- tiled gable roof ----------
  const zc = D / 2, yr = 9.45, ye = 8.56;
  inclinado(0, W, ye, -0.1, yr, zc, 'liso', TEJA);
  inclinado(0, W, ye, D, yr, zc, 'liso', TEJA);
  for (const x of [0.06, W - 0.06]) {
    caja(x - 0.05, x + 0.05, 8.3, 8.57, 0, D - 0.05, 'concreto', BL);
    cuad([x, 8.5, zc], [x, 8.5, D - 0.05], [x, yr, zc], [x, 8.5, -0.05], 'concreto', BL);
  }
  caja(0, W, yr - 0.06, yr + 0.08, zc - 0.13, zc + 0.13, 'liso', 0x62605e);
  for (let i = 0; i <= 58; i++) {
    const a = 0.03 + i * (W - 0.14) / 58, b = a + 0.08;
    cuad([a, ye + 0.04, -0.1], [b, ye + 0.04, -0.1], [b, yr + 0.04, zc], [a, yr + 0.04, zc], 'liso', 0x8c8a87);
  }

  // ---------- facade windows ----------
  const lamas = (a0, a1, y0, y1, n, color) => {
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, y0 + i * h + h * 0.2, y0 + i * h + h * 0.75, -0.035, 0.02, 'liso', color);
  };
  const cortina = (a0, a1, y0, y1, paso, color) => {
    const n = Math.round((a1 - a0) / paso), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      caja(a0 + i * w + w * 0.2, a0 + i * w + w * 0.75, y0, y1, -0.035, 0.02, 'liso', color);
  };
  // third floor
  ventana('frente', 1.6, 10.0, 6.45, 8.0, 0, {vidrio: 0x77817f, marco: MARCO, nx: 4, ny: 1, saliente: 0.08});
  lamas(1.7, 9.9, 6.53, 7.92, 9, 0xa4aba8);
  ventana('frente', 13.7, 23.0, 6.4, 8.0, 0, {vidrio: 0x8493a2, marco: MARCO, nx: 4, ny: 1, saliente: 0.08});
  cortina(13.8, 22.9, 6.48, 7.92, 0.24, 0xb3bdc8);
  // second floor
  ventana('frente', 1.7, 10.2, 3.8, 5.3, 0, {vidrio: 0x5d6787, marco: MARCO, nx: 1, ny: 1, saliente: 0.08});
  caja(1.78, 10.12, 4.68, 5.22, -0.035, 0.02, 'liso', 0xc3c9cd);
  cortina(1.78, 10.12, 3.88, 4.62, 0.26, 0x8f98bd);
  for (const x of [3.2, 8.2]) caja(x - 0.04, x + 0.04, 3.8, 5.3, -0.08, 0.02, 'metal', MARCO);
  caja(1.7, 10.2, 4.62, 4.68, -0.07, 0.02, 'metal', MARCO);
  caja(1.5, 10.4, 3.68, 3.8, -0.16, 0.02, 'liso', 0xf4f4f2);
  ventana('frente', 13.0, 18.7, 3.8, 5.3, 0, {vidrio: 0x7d8686, marco: MARCO, nx: 1, ny: 1, saliente: 0.08});
  lamas(13.08, 18.62, 3.88, 5.22, 8, 0xc6cccc);
  for (const x of [14.2, 17.4]) caja(x - 0.04, x + 0.04, 3.8, 5.3, -0.08, 0.02, 'metal', MARCO);
  caja(12.8, 18.9, 3.68, 3.8, -0.16, 0.02, 'liso', 0xf4f4f2);
  ventana('frente', 20.4, 21.8, 4.55, 5.25, 0, {vidrio: 0x454c50, marco: MARCO, nx: 2, ny: 1});

  // ---------- left garage and entrance (recessed) ----------
  pano('frente', 0.35, 11.2, 0.08, 2.95, 4.88, 'liso', 0x99948c);
  ventana('frente', 1.2, 6.4, 1.2, 2.5, 4.87, {vidrio: 0x30373b, marco: MARCO, nx: 4, ny: 1});
  caja(7.9, 11.2, 0.08, 0.24, 3.0, 4.9, 'ladrillo', LAD);
  caja(7.9, 11.2, 0.24, 0.4, 3.4, 4.9, 'ladrillo', LAD);
  caja(8.6, 9.8, 0.4, 2.55, 4.8, 4.9, 'liso', 0x594436);
  ventana('frente', 9.9, 10.9, 0.4, 2.55, 4.87, {vidrio: 0x3b4347, marco: MARCO, nx: 2, ny: 3});
  caja(7.6, 7.85, 0.08, 2.95, 2.9, 3.15, 'concreto', BL);

  // ---------- right garage: white wall with high strip glazing ----------
  ventana('frente', 12.3, 22.9, 2.3, 2.85, 2.3, {vidrio: 0x2e3436, marco: 0x6b5a4c, nx: 5, ny: 1});
  caja(12.1, x1, 2.18, 2.3, 2.2, 2.32, 'liso', 0xf3f3f1);
  caja(14.2, 14.5, 0.55, 0.85, 2.26, 2.32, 'liso', 0xb9b5aa);

  // green plate and round lamp on the central pier
  aviso('frente', 11.32, 11.98, 2.2, 2.7, -0.02, 'GARAJE', {fondo: 0x3f9273, tinta: 0xffffff});
  caja(12.1, 12.2, 2.32, 2.42, -0.2, 0.2, 'metal', OSC);
  caja(12.0, 12.4, 2.2, 2.55, -0.32, -0.18, 'metal', 0xc9c9c4);

  // ---------- front fence ----------
  const zf = -1.15, H = 2.15;
  const postes = [0.08, 7.9, 11.6, W - 0.1];
  for (const x of postes) caja(x - 0.08, x + 0.08, 0, H + 0.05, zf - 0.05, zf + 0.09, 'metal', REJA);
  caja(0, W, H - 0.16, H, zf - 0.04, zf + 0.08, 'metal', REJA);
  caja(0, W, 0.14, 0.26, zf - 0.03, zf + 0.06, 'metal', REJA);
  for (let i = 1; i < 125; i++) {
    const x = 0.1 + i * (W - 0.2) / 125;
    caja(x - 0.025, x + 0.025, 0.2, H - 0.1, zf, zf + 0.04, 'metal', 0x9a9174);
  }
  // side returns joining the fence to the building
  for (const x of [0.02, W - 0.08]) {
    caja(x, x + 0.06, H - 0.16, H, zf, 0.05, 'metal', REJA);
    caja(x, x + 0.06, 0.14, 0.26, zf, 0.05, 'metal', REJA);
    for (let k = 1; k < 6; k++) {
      const z = zf + k * 0.19;
      caja(x + 0.01, x + 0.05, 0.2, H - 0.1, z, z + 0.04, 'metal', 0x9a9174);
    }
  }

  // ---------- floodlights on the parapet, satellite dish ----------
  for (const x of [8.2, 17.6]) {
    caja(x - 0.03, x + 0.03, 8.5, 8.68, -0.08, 0, 'metal', OSC);
    caja(x - 0.16, x + 0.16, 8.64, 8.8, -0.2, 0.02, 'metal', OSC);
  }
  caja(22.95, 23.01, 8.5, 9.2, 0.4, 0.46, 'metal', 0x8b8b88);
  cuad([22.62, 9.1, 0.36], [23.34, 9.1, 0.36], [23.26, 9.42, 0.5], [22.7, 9.42, 0.5], 'metal', 0xdededb);

  // ---------- rear facade ----------
  const zb = D - 0.05;
  for (const y of [3.95, 6.6]) {
    for (const x of [2.0, 7.2, 12.6, 18.2]) {
      ventana('fondo', x, x + 3.2, y, y + 1.3, zb, {vidrio: 0x65727a, marco: MARCO, nx: 3, ny: 1, saliente: 0.04});
    }
  }
  ventana('fondo', 3.0, 6.0, 1.1, 2.4, zb, {vidrio: 0x56636a, marco: MARCO, nx: 3, ny: 1, saliente: 0.04});
  ventana('fondo', 15.0, 18.0, 1.1, 2.4, zb, {vidrio: 0x56636a, marco: MARCO, nx: 3, ny: 1, saliente: 0.04});
  caja(10.4, 11.4, 0, 2.2, zb - 0.02, D, 'metal', 0x6d675c);

  // ---------- right side: small openings; left side stays a blank party wall ----------
  for (const y of [4.3, 7.0]) {
    ventana('der', 4.0, 5.2, y, y + 0.8, x1, {vidrio: 0x56636a, marco: MARCO, nx: 2, ny: 1});
  }
}
