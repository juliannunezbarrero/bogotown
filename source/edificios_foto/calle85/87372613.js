export const medidas = { ancho: 16.3, fondo: 22.6, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const beige = 0xb5a78e, claro = 0xc4b69c, sombra = 0x8f836e, alero = 0x6b5c4b;
  const negro = 0x1d1d1f, marco = 0x3a322c, vid = 0x2c3338, rojizo = 0x5c3a38;

  // ---------- MASSING ----------
  caja(0.5, 16.3, 0, 3.75, 0.5, 16.3, 'concreto', sombra);        // ground floor
  caja(1.85, 16.3, 0, 7.0, 16.3, 22.35, 'concreto', 0xa39780);    // lower rear volume
  caja(0.1, 16.3, 3.7, 4.0, -0.3, 16.35, 'concreto', claro);      // first floor slab
  caja(0.5, 16.3, 4.0, 7.1, 2.2, 16.3, 'concreto', beige);        // second storey, set back
  caja(0.5, 2.8, 4.0, 7.1, 0.4, 2.2, 'concreto', beige);          // corner bay
  caja(14.3, 16.3, 4.0, 7.1, 0.4, 2.2, 'concreto', beige);        // right bay
  caja(0.3, 16.3, 7.1, 10.1, 0, 16.3, 'concreto', beige);         // third storey

  // ---------- ROOF ----------
  caja(0.0, 16.3, 10.1, 10.42, -0.7, 16.35, 'concreto', alero);
  caja(0.05, 16.3, 10.0, 10.1, -0.6, 16.33, 'concreto', claro);
  techo(0.25, 16.1, -0.45, 16.1, 10.44, 'concreto', 0x77736b);
  caja(5.0, 5.75, 10.4, 11.75, 5.5, 6.25, 'concreto', 0x7d6c58);
  caja(4.9, 5.85, 11.75, 11.9, 5.4, 6.35, 'concreto', 0x5c5248);
  caja(9.5, 12.5, 10.4, 11.2, 9.5, 12.5, 'concreto', 0x96907f);
  caja(3.0, 4.2, 10.4, 11.3, 13.4, 14.6, 'metal', 0x9a9d9e);
  // rear low roof with parapet
  techo(2.0, 16.2, 16.4, 22.2, 7.02, 'concreto', 0x77736b);
  caja(1.85, 2.05, 7.0, 7.45, 16.36, 22.35, 'concreto', claro);
  caja(2.05, 16.3, 7.0, 7.45, 22.15, 22.35, 'concreto', claro);
  caja(16.1, 16.3, 7.0, 7.45, 16.36, 22.15, 'concreto', claro);

  // ---------- THIRD STOREY, FRONT ----------
  const altas = [[0.6, 3.9], [7.6, 10.9], [12.3, 15.6]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 8.05, 9.75, 0, {vidrio: vid, marco: marco, nx: 3, ny: 1, grosor: 0.08});
    caja(a - 0.1, b + 0.1, 7.9, 8.03, -0.14, 0, 'concreto', claro);
  }
  for (const x of [4.6, 5.75, 6.9, 11.6]) {
    pano('frente', x - 0.025, x + 0.025, 7.4, 10.0, -0.012, 'liso', sombra);
  }
  caja(0.2, 16.3, 7.0, 7.3, -0.12, 16.33, 'concreto', claro);
  // projecting slab above the balcony
  caja(2.8, 14.6, 6.78, 7.06, -0.85, 0.5, 'concreto', claro);

  // ---------- SECOND STOREY, FRONT: deep balcony ----------
  caja(2.8, 14.3, 3.62, 3.97, -0.95, 0.6, 'concreto', sombra);
  techo(2.8, 14.3, -0.7, 2.2, 4.02, 'concreto', 0x857b6b);
  caja(2.8, 14.3, 3.65, 5.2, -1.0, -0.78, 'concreto', claro);
  caja(2.8, 3.0, 3.9, 5.2, -0.78, 0.45, 'concreto', claro);
  caja(14.1, 14.3, 3.9, 5.2, -0.78, 0.45, 'concreto', claro);
  caja(2.75, 14.35, 5.2, 5.28, -1.05, -0.73, 'concreto', sombra);
  rejilla(3.0, 14.1, 4.15, 6.65, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.2, {vidrio: vid, marco: marco, nx: 3, ny: 1});
  }, {margenX: 0.12, margenY: 0});
  for (const x of [5.7, 8.5, 11.3]) {
    caja(x - 0.14, x + 0.14, 4.0, 7.1, 0.12, 0.4, 'concreto', beige);
  }
  // corner bay with white railing
  ventana('frente', 0.75, 2.6, 4.15, 6.65, 0.4, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  baranda('frente', 0.2, 2.75, 4.0, -0.2, {alto: 0.95, color: 0xe6e4de, cada: 0.16});
  baranda('izq', -0.2, 0.9, 4.0, 0.2, {alto: 0.95, color: 0xe6e4de, cada: 0.16});
  ventana('frente', 14.55, 16.05, 4.9, 6.6, 0.4, {vidrio: vid, marco: marco, nx: 2, ny: 1});

  // ---------- GROUND FLOOR, FRONT ----------
  caja(0.25, 16.3, 2.95, 3.7, 0.15, 0.5, 'liso', negro);
  aviso('frente', 0.7, 4.3, 3.05, 3.6, 0.13, 'Bancolombia', {fondo: negro, tinta: 0xffffff});
  for (const x of [0.5, 3.7, 6.7, 9.6, 12.5, 14.8, 15.98]) {
    caja(x, x + 0.32, 0, 2.95, 0.2, 0.5, 'concreto', beige);
  }
  const bajos = [[0.82, 3.7, 3], [4.02, 6.7, 2], [7.02, 9.6, 3], [9.92, 12.5, 3], [12.82, 14.8, 2]];
  bajos.forEach(([a, b, n], i) => {
    if (i !== 1) caja(a, b, 0, 0.35, 0.38, 0.5, 'concreto', 0x5a544b);
    ventana('frente', a + 0.03, b - 0.03, i === 1 ? 0.05 : 0.38, 2.9, 0.5,
      {vidrio: i < 2 ? 0x27333a : 0x34423c, marco: 0x25272a, nx: n, ny: 1});
  });
  // bank entrance handles and coloured poster
  caja(5.2, 5.25, 0.9, 1.7, 0.39, 0.5, 'metal', 0xc8cacc);
  caja(5.47, 5.52, 0.9, 1.7, 0.39, 0.5, 'metal', 0xc8cacc);
  pano('frente', 1.0, 1.75, 0.7, 2.1, 0.42, 'liso', 0xe8c53a);
  // brown service door at the right end
  caja(15.12, 15.98, 0, 2.95, 0.4, 0.5, 'liso', 0x4a3930);
  pano('frente', 15.53, 15.56, 0.1, 2.7, 0.385, 'liso', 0x2b211c);

  // ---------- LEFT FACADE (side street) ----------
  // third storey: blank concrete with panel joints
  for (let i = 1; i < 9; i++) {
    const z = i * 16.3 / 9;
    pano('izq', z - 0.025, z + 0.025, 7.32, 10.0, 0.285, 'liso', sombra);
  }
  // second storey: long window band
  rejilla(1.3, 16.0, 4.45, 6.75, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: i < 4 ? rojizo : vid, marco: marco, nx: 2, ny: 2});
  }, {margenX: 0.13, margenY: 0});
  for (let i = 0; i <= 6; i++) {
    const z = 1.3 + i * 14.7 / 6;
    caja(0.32, 0.5, 4.0, 7.05, z - 0.1, z + 0.1, 'concreto', beige);
  }
  // ground floor
  caja(0.25, 0.5, 2.95, 3.7, 0.5, 9.5, 'liso', negro);
  caja(0.3, 0.5, 2.95, 3.7, 9.5, 16.3, 'concreto', beige);
  aviso('izq', 1.0, 4.6, 3.05, 3.6, 0.23, 'Bancolombia', {fondo: negro, tinta: 0xffffff});
  for (let i = 0; i <= 5; i++) {
    const z = 0.5 + i * 3.09;
    caja(0.3, 0.5, 0, 2.95, z, z + 0.35, 'concreto', beige);
    if (i < 3) {
      caja(0.4, 0.5, 0, 0.4, z + 0.35, z + 3.09, 'concreto', 0x5a544b);
      ventana('izq', z + 0.4, z + 3.04, 0.43, 2.9, 0.5, {vidrio: 0x27333a, marco: 0x25272a, nx: 2, ny: 1});
    } else if (i === 3) {
      ventana('izq', z + 0.4, z + 3.04, 1.7, 2.8, 0.5, {vidrio: vid, marco: marco, nx: 3, ny: 1});
    } else if (i === 4) {
      caja(0.42, 0.5, 0, 2.7, z + 0.5, z + 2.9, 'metal', 0x55504a);
      for (let k = 1; k < 8; k++) {
        pano('izq', z + 0.5, z + 2.9, k * 0.33, k * 0.33 + 0.03, 0.405, 'liso', 0x35312d);
      }
    }
  }
  // rear volume, side
  rejilla(16.8, 22.0, 4.5, 6.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.85, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  caja(1.75, 1.85, 3.7, 3.95, 16.42, 22.35, 'concreto', claro);

  // ---------- BACK ----------
  rejilla(2.3, 16.0, 0, 7.0, 4, 2, (a0, a1, y0, y1, i, j) => {
    if (y0 < 1 && i === 0) {
      caja(a0 + 0.6, a0 + 1.7, 0, 2.3, 22.35, 22.39, 'metal', 0x55504a);
    } else {
      ventana('fondo', a0, a1, y0 + 1.2, y0 + 2.7, 22.35, {vidrio: vid, marco: marco, nx: 2, ny: 1, saliente: 0.04});
    }
  }, {margenX: 0.6, margenY: 0});
  rejilla(2.3, 16.0, 8.1, 9.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.3, {vidrio: vid, marco: marco, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0});
  // Right side: blank party wall formed by the volumes themselves
}
