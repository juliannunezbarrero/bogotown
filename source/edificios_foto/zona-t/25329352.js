export const medidas = { ancho: 13.2, fondo: 27.5, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CORAL = 0xd9785f, CORAL2 = 0xc96a53, CREMA = 0xd8c8bb, HUECO = 0x3b3331;
  const MURO = 0xb9b2a8, GRIS = 0x8b8b88, OSC = 0x2b2826, MADERA = 0xb99468;
  const VID = 0x54605f, VOSC = 0x2c3434, TINTA = 0xf5ead8;

  // ---------- main massing ----------
  caja(0.1, 13.0, 0, 6.6, 1.0, 20.2, 'concreto', MURO);
  caja(3.12, 12.98, 0, 3.7, 20.2, 26.9, 'concreto', MURO);
  techo(0.3, 12.8, 1.2, 20.0, 6.62, 'concreto', GRIS);
  techo(3.3, 12.8, 20.2, 26.7, 3.72, 'concreto', GRIS);
  // parapets
  caja(0.1, 0.3, 6.6, 7.0, 1.0, 20.2, 'concreto', MURO);
  caja(12.8, 13.0, 6.6, 7.0, 1.0, 20.2, 'concreto', MURO);
  caja(0.3, 12.8, 6.6, 7.0, 20.0, 20.2, 'concreto', MURO);
  caja(3.12, 3.3, 3.7, 4.0, 20.2, 26.9, 'concreto', MURO);
  caja(12.8, 12.98, 3.7, 4.0, 20.2, 26.9, 'concreto', MURO);
  caja(3.3, 12.8, 3.7, 4.0, 26.7, 26.9, 'concreto', MURO);

  // ---------- coral portal: deep piers and lintel ----------
  const L = 2.9, R = 10.4, A0 = 4.4, A1 = 6.75, B0 = 8.05, B1 = 9.7, HT = 5.55;
  caja(L, R, HT, 7.4, 0, 1.0, 'liso', CORAL);
  caja(L, A0, 0, HT, 0, 1.0, 'liso', CORAL);
  caja(A1, B0, 0, HT, 0, 1.0, 'liso', CORAL);
  caja(B1, R, 0, HT, 0, 1.0, 'liso', CORAL);
  caja(L, R, 6.6, 7.4, 1.0, 1.35, 'liso', CORAL2);

  // main sign
  aviso('frente', 4.95, 8.35, 6.3, 6.95, -0.02, 'KUNA MYA', {fondo: CORAL, tinta: TINTA});

  // glazing inside the two tall openings
  const vano = (a0, a1, texto, nx, oscuro) => {
    const v = oscuro ? VOSC : VID;
    pano('frente', a0, a1, 0, HT, 0.985, 'liso', OSC);
    ventana('frente', a0 + 0.03, a1 - 0.03, 3.0, HT - 0.04, 0.97, {vidrio: v, marco: 0x4a3c32, nx: nx, ny: 2});
    caja(a0, a1, 2.72, 3.0, 0.82, 1.0, 'liso', 0x8c6f55);
    ventana('frente', a0 + 0.03, a1 - 0.03, 0.04, 2.72, 0.97, {vidrio: v, marco: 0x4a3c32, nx: nx, ny: 1});
    // hanging timber sign, fixed between the reveals
    caja(a0, a1, 4.8, 5.25, 0.42, 0.52, 'liso', MADERA);
    aviso('frente', a0 + 0.08, a1 - 0.08, 4.84, 5.21, 0.4, texto, {fondo: MADERA, tinta: TINTA});
  };
  vano(A0, A1, 'RESTAURANTE', 3, false);
  vano(B0, B1, 'MERCADO', 2, true);
  // door handles
  caja(5.98, 6.02, 0.95, 1.55, 0.86, 0.98, 'metal', 0xb8b4aa);
  caja(8.93, 8.97, 0.95, 1.55, 0.86, 0.98, 'metal', 0xb8b4aa);

  // ---------- openwork block wings ----------
  const ALA = 7.25, ZF = 0.55, ZB = 0.7;
  const ala = (x0, x1, w0, w1, texto) => {
    caja(x0, x1, 0, ALA - 0.02, ZB, 1.0, 'liso', HUECO);
    const top = 5.5;
    const n = 13, paso = (x1 - x0 - 0.09) / n;
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * paso;
      const dentro = x + 0.09 > w0 && x < w1;
      caja(x, x + 0.09, dentro ? top : 0, ALA - 0.01, ZF + 0.01, ZB, 'liso', CREMA);
    }
    const m = 32, py = (ALA - 0.09) / m;
    for (let j = 0; j <= m; j++) {
      const y = j * py;
      if (y >= top - 0.05) {
        caja(x0, x1, y, y + 0.09, ZF, ZB, 'liso', CREMA);
      } else if (w0 > x0 + 0.1) {
        caja(x0, w0, y, y + 0.09, ZF, ZB, 'liso', CREMA);
      } else {
        caja(w1, x1, y, y + 0.09, ZF, ZB, 'liso', CREMA);
      }
    }
    // capping behind the lattice
    caja(x0, x1, ALA - 0.1, ALA, ZB, 1.05, 'liso', CREMA);
    // upper display window
    ventana('frente', w0, w1, 3.15, 5.46, ZB - 0.01, {vidrio: VID, marco: 0x6b5a4c, grosor: 0.08, saliente: 0.12, nx: 2, ny: 1});
    caja(w0, w1, 4.98, 5.04, ZB - 0.07, ZB, 'metal', 0x6b5a4c);
    // pale slab band
    caja(w0, w1, 2.55, 3.15, ZF - 0.02, ZB, 'liso', 0xc9c8c2);
    // dark ground-floor shopfront
    ventana('frente', w0, w1, 0.45, 2.52, ZB - 0.01, {vidrio: VOSC, marco: OSC, nx: 3, ny: 1});
    caja(w0, w1, 0, 0.45, ZF + 0.03, ZB, 'liso', 0x4a4039);
    // rounded timber sign on the lattice
    const s0 = w0 + 0.1, s1 = w1 - 0.18;
    caja(s0, s1, 5.62, 6.0, ZF - 0.1, ZF + 0.02, 'liso', MADERA);
    caja(s0 - 0.05, s1 + 0.05, 5.68, 5.94, ZF - 0.09, ZF + 0.02, 'liso', MADERA);
    aviso('frente', s0 + 0.04, s1 - 0.04, 5.65, 5.97, ZF - 0.12, texto, {fondo: MADERA, tinta: TINTA});
  };
  ala(0.1, L, 1.2, L, 'ARTESANIAS');
  ala(R, 13.1, R, 12.0, 'PANADERIA');

  // ---------- roof: low skylights and equipment ----------
  for (let k = 0; k < 3; k++) {
    const z = 4.5 + k * 4.6;
    caja(4.6, 8.4, 6.6, 6.85, z, z + 2.2, 'metal', 0x9a9c9a);
    techo(4.7, 8.3, z + 0.1, z + 2.1, 6.87, 'vidrio', 0x7d9094);
    for (let i = 1; i < 4; i++) {
      caja(4.6 + i * 0.95 - 0.03, 4.6 + i * 0.95 + 0.03, 6.85, 6.9, z, z + 2.2, 'metal', 0x9a9c9a);
    }
  }
  caja(10.3, 11.5, 6.6, 7.25, 14.5, 15.7, 'metal', 0xa9aaa6);
  caja(1.4, 2.1, 6.6, 7.2, 10.5, 11.2, 'metal', 0xa9aaa6);
  caja(9.6, 10.8, 3.7, 4.5, 22.5, 23.5, 'metal', 0xa9aaa6);

  // ---------- back ----------
  rejilla(3.6, 12.6, 4.3, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 20.2, {vidrio: VID, marco: 0x5a5650, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  rejilla(5.2, 12.6, 1.0, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.9, {vidrio: VID, marco: 0x5a5650, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0.1});
  caja(3.7, 4.7, 0, 2.2, 26.88, 26.95, 'metal', 0x5b5d5c);
}
