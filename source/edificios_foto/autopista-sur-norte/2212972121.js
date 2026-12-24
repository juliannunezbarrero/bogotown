export const medidas = { ancho: 6.0, fondo: 13.6, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0745a, TEJA = 0xa65c40, TEJA2 = 0xbb7050, BLANCO = 0xe4dfd3;
  const CONC = 0xb5a898, VID = 0x59666a, MADERA = 0x5d3d29, OSC = 0x6b4130;
  const E = 5.0, ZC = 6.0, YC = 7.28;
  // roof profile: front slope and back slope meeting at the ridge
  const yr = z => z <= ZC ? E + 0.38 * z : YC - 0.3 * (z - ZC);

  // ---- masses, following the lot outline ----
  caja(0, 3.6, 0, E, 0, 2.9, 'ladrillo', LAD);
  caja(0, 6, 0, E, 2.9, 9.2, 'ladrillo', LAD);
  caja(0, 3.5, 0, E, 9.2, 9.8, 'ladrillo', LAD);
  caja(0, 5.9, 0, E, 9.8, 13.6, 'ladrillo', LAD);

  // ---- walls between the eaves level and the sloped roof ----
  const muro = (x, za, zb) => cuad([x, E, za], [x, E, zb], [x, yr(zb) + 0.04, zb], [x, yr(za) + 0.04, za], 'ladrillo', LAD);
  muro(0, 0, ZC);
  muro(0, ZC, 13.6);
  muro(3.6, 0, 2.9);
  muro(6, 2.9, ZC);
  muro(6, ZC, 9.2);
  muro(3.5, 9.2, 9.8);
  muro(5.9, 9.8, 13.6);
  pano('frente', 3.6, 6, E, yr(2.9) + 0.04, 2.9, 'ladrillo', LAD);
  pano('fondo', 3.5, 6, E, yr(9.2) + 0.04, 9.2, 'ladrillo', LAD);
  pano('frente', 3.5, 5.9, E, yr(9.8) + 0.04, 9.8, 'ladrillo', LAD);

  // ---- clay tile roof with raised tile rows ----
  const agua = (x0, x1, za, zb) => {
    const a = yr(za) + 0.06, b = yr(zb) + 0.06;
    cuad([x0, a, za], [x1, a, za], [x1, b, zb], [x0, b, zb], 'liso', TEJA);
    const n = Math.max(1, Math.round((x1 - x0) / 0.3)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const l = x0 + (i + 0.2) * w, m = x0 + (i + 0.5) * w, r = x0 + (i + 0.8) * w;
      cuad([l, a, za], [m, a + 0.07, za], [m, b + 0.07, zb], [l, b, zb], 'liso', TEJA2);
      cuad([m, a + 0.07, za], [r, a, za], [r, b, zb], [m, b + 0.07, zb], 'liso', TEJA);
    }
  };
  agua(0, 3.7, -0.4, ZC);
  agua(3.7, 6, 2.55, ZC);
  agua(0, 3.5, ZC, 13.6);
  agua(3.5, 6, ZC, 9.2);
  agua(3.5, 5.9, 9.8, 13.6);
  caja(0, 6, YC - 0.02, YC + 0.17, ZC - 0.12, ZC + 0.12, 'liso', TEJA2);

  // eaves boards and soffits
  caja(0, 3.7, yr(-0.4) - 0.1, yr(-0.4) + 0.06, -0.4, -0.33, 'liso', MADERA);
  cuad([0, yr(-0.35) - 0.02, -0.35], [3.7, yr(-0.35) - 0.02, -0.35], [3.7, yr(0) - 0.02, 0], [0, yr(0) - 0.02, 0], 'liso', MADERA);
  caja(3.7, 6, yr(2.55) - 0.1, yr(2.55) + 0.06, 2.55, 2.62, 'liso', MADERA);
  cuad([3.7, yr(2.6) - 0.02, 2.6], [6, yr(2.6) - 0.02, 2.6], [6, yr(2.9) - 0.02, 2.9], [3.7, yr(2.9) - 0.02, 2.9], 'liso', MADERA);

  // chimney
  caja(4.6, 5.3, 6.4, 7.88, 4.9, 5.6, 'ladrillo', LAD);
  caja(4.52, 5.38, 7.88, 8.0, 4.82, 5.68, 'concreto', CONC);

  // ---- plinth and floor band ----
  caja(0, 3.6, 0, 0.35, -0.05, 0, 'concreto', CONC);
  caja(0, 3.6, 2.5, 2.68, -0.06, 0, 'concreto', CONC);
  caja(3.6, 6, 2.5, 2.68, 2.84, 2.9, 'concreto', CONC);

  // ---- front volume: wide pale windows with vertical bars ----
  ventana('frente', 0.5, 3.1, 0.9, 2.3, 0, { vidrio: VID, marco: BLANCO, nx: 4, ny: 1 });
  caja(0.4, 3.2, 0.8, 0.9, -0.12, 0, 'concreto', CONC);
  for (let i = 0; i <= 13; i++) {
    const x = 0.5 + i * 0.2;
    caja(x - 0.015, x + 0.015, 0.88, 2.34, -0.11, -0.05, 'metal', BLANCO);
  }
  caja(0.45, 3.15, 2.3, 2.36, -0.12, 0, 'metal', BLANCO);

  ventana('frente', 0.5, 3.1, 3.2, 4.6, 0, { vidrio: VID, marco: BLANCO, nx: 5, ny: 1 });
  caja(0.4, 3.2, 3.1, 3.2, -0.12, 0, 'concreto', CONC);

  // side of the front volume, facing the entrance court
  ventana('der', 0.9, 2.1, 3.2, 4.5, 3.6, { vidrio: VID, marco: BLANCO, nx: 2, ny: 1 });

  // ---- recessed entrance ----
  caja(3.95, 4.95, 0, 2.2, 2.83, 2.9, 'liso', MADERA);
  for (let k = 0; k < 3; k++) {
    caja(4.07, 4.83, 0.2 + k * 0.66, 0.74 + k * 0.66, 2.8, 2.83, 'liso', OSC);
  }
  caja(4.84, 4.89, 1.0, 1.15, 2.77, 2.83, 'metal', 0xc0b48c);
  ventana('frente', 5.15, 5.75, 0.9, 2.2, 2.9, { vidrio: VID, marco: BLANCO, nx: 1, ny: 2 });
  caja(3.7, 6, 2.36, 2.5, 2.2, 2.9, 'concreto', CONC);
  caja(3.7, 6, 0, 0.12, 2.3, 2.9, 'concreto', CONC);
  ventana('frente', 4.1, 5.6, 3.2, 4.6, 2.9, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1 });
  caja(4.0, 5.7, 3.1, 3.2, 2.8, 2.9, 'concreto', CONC);

  // ---- small light well on the right side ----
  ventana('fondo', 4.2, 5.2, 3.3, 4.4, 9.2, { vidrio: VID, marco: BLANCO, nx: 2 });

  // ---- back facade (inferred) ----
  caja(0, 5.9, 2.5, 2.66, 13.57, 13.6, 'concreto', CONC);
  rejilla(0.3, 5.6, 3.1, 4.5, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.53, { vidrio: VID, marco: BLANCO, nx: 3, ny: 1, saliente: 0.06 });
    pano('fondo', a0, a1, y0, y1, 13.6, 'vidrio', VID);
  }, { margenX: 0.45, margenY: 0 });
  pano('fondo', 0.75, 2.5, 0.9, 2.2, 13.6, 'vidrio', VID);
  pano('fondo', 3.5, 5.1, 0, 2.2, 13.6, 'vidrio', VID);
}
