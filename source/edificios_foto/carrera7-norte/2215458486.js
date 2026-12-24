export const medidas = { ancho: 10.3, fondo: 14.7, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcdb184, ROJO = 0x7d3a2e, LAD = 0xb96f50, LAD2 = 0xa86248;
  const CONC = 0x9c9283, GRIS = 0x8f8b82, MARCO = 0xd9d7cf, VID = 0x5d6b73, OSC = 0x2f2b29;
  const W = 10.24, D = 14.66, F = -0.7, YB = 5.2, YF = 6.1;
  const yt = z => YF - (z - F) * (YF - YB) / (D - F);

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.8, 0, D, 'ladrillo', LAD);
  caja(0, W, 2.8, 3.1, F, D, 'ladrillo', LAD);
  caja(0, W, 3.1, YB, 0.6, D, 'ladrillo', LAD);
  caja(0, 4.7, 3.1, YB, F, 0.6, 'ladrillo', LAD);
  caja(7.6, W, 3.1, YB, F, 0.6, 'ladrillo', LAD);
  caja(4.7, 7.6, 5.12, 5.3, F, 0.6, 'liso', CREMA);

  // sloping top of the party walls
  cuad([W, YB, F], [W, YB, D], [W, yt(D) + 0.01, D], [W, YF, F], 'ladrillo', LAD);
  cuad([0, YB, F], [0, YB, D], [0, yt(D) + 0.01, D], [0, YF, F], 'ladrillo', LAD);
  pano('frente', 0, W, YB, YF, F, 'liso', CREMA);

  // ---------- Plaster on the main facade ----------
  pano('frente', 0, W, 0, 2.8, -0.02, 'liso', CREMA);
  pano('frente', 0, 4.7, 3.1, YF, F - 0.02, 'liso', CREMA);
  pano('frente', 7.6, W, 3.1, YF, F - 0.02, 'liso', CREMA);
  pano('frente', 4.7, 7.6, 5.12, YF, F - 0.02, 'liso', CREMA);
  // recessed balcony
  pano('frente', 4.7, 7.6, 3.1, 5.12, 0.58, 'liso', CREMA);
  pano('der', F, 0.6, 3.1, 5.12, 4.72, 'liso', CREMA);
  pano('izq', F, 0.6, 3.1, 5.12, 7.58, 'liso', CREMA);
  techo(4.7, 7.6, F, 0.6, 3.12, 'liso', 0x8a5a48);

  // ---------- Oxide red trim ----------
  caja(0, W + 0.03, 2.78, 3.14, F - 0.08, F + 0.04, 'liso', ROJO);
  caja(W - 0.02, W + 0.05, 2.78, 3.14, F - 0.08, 0.1, 'liso', ROJO);
  caja(W - 0.22, W + 0.05, 3.1, YF - 0.02, F - 0.06, F + 0.12, 'liso', ROJO);
  caja(0, 0.16, 3.1, YF - 0.02, F - 0.05, F + 0.05, 'liso', ROJO);
  caja(4.58, 4.74, 3.1, 5.3, F - 0.05, F + 0.1, 'liso', ROJO);
  caja(7.56, 7.72, 3.1, 5.3, F - 0.05, F + 0.1, 'liso', ROJO);
  caja(W - 0.22, W + 0.05, 0, 2.8, -0.06, 0.12, 'liso', ROJO);
  caja(7.6, 7.78, 0, 2.8, -0.06, 0.05, 'liso', ROJO);
  caja(0, 0.16, 0, 2.8, -0.06, 0.05, 'liso', ROJO);
  caja(0.16, 4.85, 0, 0.3, -0.05, 0.05, 'concreto', GRIS);
  caja(6.2, W - 0.22, 0, 0.3, -0.05, 0.05, 'concreto', GRIS);

  // ---------- Ground floor openings ----------
  ventana('frente', 1.45, 3.75, 0.95, 2.35, -0.03, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(1.35, 3.85, 0.86, 0.95, -0.12, 0.02, 'concreto', CONC);
  ventana('frente', 8.1, 9.6, 0.9, 2.45, -0.03, {vidrio: 0x8b9190, marco: MARCO, nx: 2, ny: 1});
  caja(8.0, 9.7, 0.81, 0.9, -0.12, 0.02, 'concreto', CONC);
  // door with frame, panels and transom
  caja(4.92, 6.12, 0, 2.5, -0.07, 0.02, 'liso', 0x5a2c22);
  caja(5.02, 6.02, 0.06, 2.05, -0.1, -0.05, 'metal', 0x74402f);
  rejilla(5.08, 5.96, 0.15, 1.98, 2, 3, (a, b, c, d) => {
    pano('frente', a, b, c, d, -0.11, 'metal', 0x623426);
  }, {margenX: 0.05, margenY: 0.06});
  pano('frente', 5.04, 6.0, 2.12, 2.42, -0.08, 'vidrio', VID);
  caja(5.88, 5.94, 0.98, 1.12, -0.15, -0.09, 'metal', 0xb8b0a0);
  caja(4.85, 6.2, 0, 0.08, -0.35, 0.02, 'concreto', CONC);
  // small house number plate
  pano('frente', 6.5, 6.8, 1.75, 1.92, -0.035, 'liso', 0xe6e2d6);

  // ---------- Upper floor openings ----------
  ventana('frente', 1.4, 3.4, 3.85, 5.2, F - 0.03, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(1.3, 3.5, 3.76, 3.85, F - 0.1, F + 0.02, 'concreto', CONC);
  ventana('frente', 8.45, 9.65, 4.85, 5.3, F - 0.03, {vidrio: VID, marco: 0xb9a98a, nx: 3, ny: 1});
  // balcony door, side window and railing
  ventana('frente', 6.3, 7.25, 3.14, 5.0, 0.57, {vidrio: 0x4a5558, marco: 0x6a3a2c, nx: 2, ny: 3});
  ventana('frente', 4.95, 6.05, 3.95, 5.0, 0.57, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  baranda('frente', 4.74, 7.56, 3.12, F + 0.04, {alto: 0.95, color: OSC, cada: 0.14});

  // ---------- Right side: exposed brick with concrete frame ----------
  const cols = [0.75, 4.7, 10.3, 14.5];
  for (const z of cols) {
    caja(W - 0.05, W + 0.04, 0, yt(z) - 0.03, z - 0.15, z + 0.15, 'concreto', CONC);
  }
  // rough concrete / rendered base
  caja(W - 0.05, W + 0.025, 0, 0.9, 0.9, 4.55, 'concreto', GRIS);
  caja(W - 0.05, W + 0.025, 0, 1.25, 4.85, 10.15, 'concreto', GRIS);
  caja(W - 0.05, W + 0.025, 0, 1.0, 10.45, 14.35, 'concreto', GRIS);
  // thin floor joint and slightly darker brick patches
  caja(W - 0.05, W + 0.015, 2.86, 2.98, 0.9, 14.35, 'concreto', 0xa58673);
  pano('der', 1.4, 3.6, 1.5, 2.1, W + 0.008, 'ladrillo', LAD2);
  pano('der', 6.0, 9.2, 3.5, 4.2, W + 0.008, 'ladrillo', LAD2);
  pano('der', 11.0, 13.2, 1.6, 2.3, W + 0.008, 'ladrillo', LAD2);
  // window near the back
  ventana('der', 11.2, 13.7, 3.8, 4.8, W, {vidrio: 0x3f4a4e, marco: MARCO, nx: 3, ny: 1});
  // for-sale banner
  aviso('der', 11.6, 13.9, 2.35, 3.45, W + 0.04, 'SE VENDE CASA LOTE', {fondo: 0xeeeeea, tinta: 0xb5332c});

  // ---------- Left side: blank party wall ----------
  for (const z of [4.7, 10.3, 14.5]) {
    pano('izq', z - 0.15, z + 0.15, 0, yt(z) - 0.03, 0, 'concreto', CONC);
  }

  // ---------- Back (inferred) ----------
  for (const x of [0.15, 3.45, 6.8, W - 0.15]) {
    caja(x - 0.14, x + 0.14, 0, YB - 0.03, D - 0.05, D + 0.03, 'concreto', CONC);
  }
  pano('fondo', 0.3, W - 0.3, 2.82, 3.06, D + 0.01, 'concreto', CONC);
  ventana('fondo', 1.1, 2.5, 3.9, 4.8, D - 0.03, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.4, 5.8, 3.9, 4.8, D - 0.03, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.9, 9.1, 3.9, 4.8, D - 0.03, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Corrugated single-slope roof ----------
  const Z0 = -1.1, Z1 = 14.7;
  const ya = yt(Z0) + 0.05, yb = yt(Z1) + 0.05;
  cuad([0, ya, Z0], [10.3, ya, Z0], [10.3, yb, Z1], [0, yb, Z1], 'metal', 0x827a70);
  const n = 40, p = 10.3 / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * p, xm = x0 + p / 2, x1 = Math.min(10.3, x0 + p), h = 0.06;
    cuad([x0, ya, Z0], [xm, ya + h, Z0], [xm, yb + h, Z1], [x0, yb, Z1], 'metal', 0x8d857a);
    cuad([xm, ya + h, Z0], [x1, ya, Z0], [x1, yb, Z1], [xm, yb + h, Z1], 'metal', 0x776f66);
  }
  // eave board and rafter ends
  caja(0, 10.3, YF - 0.12, YF + 0.03, F - 0.09, F + 0.02, 'liso', ROJO);
  for (let i = 0; i < 9; i++) {
    const x = 0.2 + i * 1.22;
    caja(x, x + 0.08, YF - 0.05, YF + 0.06, Z0 + 0.08, F, 'liso', 0x5b4334);
  }
}
