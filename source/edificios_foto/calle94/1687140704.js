export const medidas = { ancho: 18, fondo: 36.5, alto: 8.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xecece8, BL2 = 0xdcdcd7, NEG = 0x1d1e20, GRIS = 0x8f8f8b;
  const VID = 0x2a3136, MAR = 0x2b2724, PERS = 0x5a5048;

  // ---- Ground floor: two wings and a recessed centre ----
  caja(0, 7, 0, 3.4, 3.6, 36.5, 'liso', BL);
  caja(11.1, 18, 0, 3.4, 3.6, 36.5, 'liso', BL);
  caja(7, 11.1, 0, 3.4, 7, 36.5, 'liso', BL);
  techo(0.2, 17.8, 17.2, 36.3, 3.42, 'concreto', GRIS);
  techo(0.2, 2.2, 3.8, 17.2, 3.42, 'concreto', GRIS);
  techo(15.7, 17.8, 3.8, 17.2, 3.42, 'concreto', GRIS);
  // low parapets on the ground-floor roof
  caja(0, 0.15, 3.4, 3.75, 5.6, 36.5, 'liso', BL2);
  caja(17.85, 18, 3.4, 3.75, 5.6, 36.5, 'liso', BL2);
  caja(0.15, 17.85, 3.4, 3.75, 36.35, 36.5, 'liso', BL2);

  // ---- Upper floor ----
  caja(2.3, 15.5, 3.4, 6.1, 5.6, 17, 'liso', BL);
  caja(2.1, 15.7, 6.0, 6.4, 5.3, 17.2, 'liso', 0xf3f3f0);
  techo(2.35, 15.45, 5.55, 16.95, 6.42, 'concreto', 0xa3a39e);
  cuad([2.1, 6.0, 5.3], [15.7, 6.0, 5.3], [15.7, 6.0, 5.6], [2.1, 6.0, 5.6], 'liso', BL2);

  // ---- Tall white fin beside the entrance ----
  caja(6.72, 7.03, 0, 7.3, 2.6, 5.75, 'liso', 0xe4e5e4);

  // ---- White dome on the roof ----
  const cx = 12.6, cz = 9.5, cy = 6.3, R = 2.5, N = 20, M = 6;
  const pt = (i, j) => {
    const a = (i % N) * 2 * Math.PI / N, b = j * Math.PI / 2 / M;
    return [cx + R * Math.cos(b) * Math.cos(a), cy + R * Math.sin(b), cz + R * Math.cos(b) * Math.sin(a)];
  };
  for (let j = 0; j < M; j++) {
    for (let i = 0; i < N; i++) {
      cuad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1), 'liso', 0xe6e5de);
    }
  }

  // ---- Upper floor windows, main facade ----
  const persiana = (a0, a1, y0, y1) => {
    const n = 11, h = (y1 - y0) / n;
    for (let k = 0; k < n; k++) {
      pano('frente', a0, a1, y0 + k * h + 0.03, y0 + (k + 1) * h - 0.03, 5.56, 'liso', PERS);
    }
  };
  ventana('frente', 3.1, 6.3, 3.85, 5.75, 5.6, {vidrio: 0x3a3430, marco: MAR, nx: 3, ny: 1});
  persiana(3.2, 4.08, 3.95, 5.65);
  persiana(5.32, 6.2, 3.95, 5.65);
  aviso('frente', 4.15, 5.25, 4.55, 5.45, 5.53, 'SE ARRIENDA', {fondo: 0xe9e2dc, tinta: 0xc0301f});
  ventana('frente', 7.9, 9.15, 3.95, 5.75, 5.6, {vidrio: 0x353433, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 11.2, 14.6, 3.85, 5.75, 5.6, {vidrio: 0x3a3430, marco: MAR, nx: 3, ny: 1});
  persiana(11.3, 12.25, 3.95, 5.65);
  persiana(13.55, 14.5, 3.95, 5.65);

  // ---- Central entrance: canopy, steps, dark glazing ----
  caja(7.03, 11.1, 3.0, 3.45, 5.15, 7, 'liso', 0xf3f3f0);
  cuad([7.03, 2.99, 5.15], [11.1, 2.99, 5.15], [11.1, 2.99, 7], [7.03, 2.99, 7], 'liso', BL2);
  caja(7.1, 11, 0, 0.15, 5.15, 7, 'concreto', 0x38383a);
  caja(7.1, 11, 0.15, 0.3, 5.55, 7, 'concreto', 0x38383a);
  ventana('frente', 7.15, 8.2, 0.3, 2.95, 7, {vidrio: VID, marco: NEG});
  ventana('frente', 8.2, 9.8, 0.3, 2.95, 7, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('frente', 9.8, 10.5, 0.3, 2.95, 7, {vidrio: VID, marco: NEG});
  caja(8.93, 8.97, 1.0, 1.7, 6.88, 7, 'metal', 0xb5b7b8);
  caja(9.03, 9.07, 1.0, 1.7, 6.88, 7, 'metal', 0xb5b7b8);
  caja(10.55, 10.95, 0, 3.0, 5.6, 6.0, 'liso', BL);
  // black planters
  caja(7.12, 7.52, 0.3, 1.05, 5.6, 6.0, 'liso', NEG);
  caja(10.08, 10.48, 0.3, 1.05, 5.6, 6.0, 'liso', NEG);

  // ---- Left wing shopfront ----
  pano('frente', 0.35, 2.85, 0, 2.75, 3.57, 'metal', NEG);
  for (let k = 1; k < 11; k++) {
    pano('frente', 0.38, 2.82, k * 0.25 - 0.015, k * 0.25 + 0.015, 3.55, 'metal', 0x37383a);
  }
  caja(2.9, 3.4, 0, 3.4, 3.45, 3.6, 'liso', 0xf2f2ef);
  ventana('frente', 3.45, 6.68, 0.15, 2.8, 3.6, {vidrio: 0x424a4d, marco: NEG, nx: 3, ny: 1});
  aviso('frente', 4.0, 4.45, 1.85, 2.25, 3.5, 'SE ARRIENDA', {fondo: 0xe9e2dc, tinta: 0xc0301f});
  aviso('frente', 5.6, 6.05, 1.85, 2.25, 3.5, 'SE ARRIENDA', {fondo: 0xe9e2dc, tinta: 0xc0301f});

  // ---- Right wing shopfront ----
  ventana('frente', 11.3, 14.2, 0.15, 2.8, 3.6, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
  caja(14.3, 14.65, 0, 3.4, 3.45, 3.6, 'liso', 0xf2f2ef);
  ventana('frente', 14.75, 17.75, 0.15, 2.8, 3.6, {vidrio: VID, marco: NEG, nx: 3, ny: 1});

  // ---- Corrugated awnings on dark steel posts ----
  const alero = (x0, x1, postes) => {
    const y0 = 3.0, y1 = 3.42, z0 = 0.12, z1 = 3.62;
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'metal', 0xd9dbda);
    const n = Math.round((x1 - x0) / 0.35), w = (x1 - x0) / n;
    for (let k = 0; k < n; k++) {
      const a = x0 + k * w + 0.04;
      cuad([a, y0 + 0.025, z0], [a + 0.09, y0 + 0.025, z0], [a + 0.09, y1 + 0.025, z1], [a, y1 + 0.025, z1], 'metal', 0xa4a8a8);
    }
    caja(x0, x1, y0 - 0.17, y0 + 0.01, z0, z0 + 0.08, 'metal', 0x3a3d3f);
    for (const x of postes) {
      caja(x, x + 0.09, 0, y0, z0 + 0.02, z0 + 0.11, 'metal', 0x25282a);
      cuad([x, y0 - 0.14, z0], [x, y0, z0], [x, y1, z1], [x, y1 - 0.14, z1], 'metal', 0x25282a);
      cuad([x + 0.09, y0 - 0.14, z0], [x + 0.09, y0, z0], [x + 0.09, y1, z1], [x + 0.09, y1 - 0.14, z1], 'metal', 0x25282a);
    }
  };
  alero(0.02, 7.0, [0.1, 3.4, 6.8]);
  alero(11.12, 17.98, [11.2, 14.5, 17.8]);

  // ---- Upper floor sides (inferred) ----
  for (const z of [8, 12.5]) {
    ventana('izq', z, z + 1.8, 4.2, 5.6, 2.3, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('der', z, z + 1.8, 4.2, 5.6, 15.5, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }

  // ---- Back (inferred) ----
  rejilla(2.8, 15, 4.1, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  rejilla(1, 17, 0.9, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 36.5, {vidrio: VID, marco: MAR, saliente: 0, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0});
}
