export const medidas = { ancho: 13.1, fondo: 6.7, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x24478f, AZUL_OSC = 0x18305f, BLANCO = 0xe4e8ec;
  const LADR = 0xa8674a, CREMA = 0xcfc3ae, GRIS = 0x9a968c, TEJA = 0x858783, MARCO = 0xe2dfd6;
  const H = 3.05;

  // ---------- Ground floor: painted front wall and body ----------
  caja(0.5, 13.1, 0, H, 0, 0.25, 'liso', AZUL);
  caja(0.5, 13.1, 0, 2.95, 0.25, 4.8, 'ladrillo', LADR);
  caja(0.5, 4.8, 0, 2.95, 4.8, 6.6, 'ladrillo', LADR);
  caja(7.0, 13.1, 0, 2.95, 4.8, 6.6, 'ladrillo', LADR);

  // Oblique left side of the lot
  cuad([0.5, 0, 0], [0.01, 0, 6.6], [0.01, 2.95, 6.6], [0.5, 2.95, 0], 'ladrillo', LADR);
  cuad([0.5, 2.95, 0], [0.01, 2.95, 6.6], [0.5, 2.95, 6.6], [0.5, 2.95, 0.01], 'concreto', GRIS);
  pano('fondo', 0.01, 0.5, 0, 2.95, 6.6, 'ladrillo', LADR);

  // Coping and dark base of the mural wall
  caja(0.5, 13.1, H, H + 0.09, -0.05, 0.3, 'concreto', 0xb3b0a7);
  caja(0.5, 13.1, 0, 0.3, -0.04, 0, 'liso', AZUL_OSC);

  // Slim pilasters framing the mural
  for (const x of [0.5, 12.92]) caja(x, x + 0.18, 0.3, H, -0.05, 0, 'liso', AZUL_OSC);

  // ---------- Mural: large white lettering on blue ----------
  aviso('frente', 0.8, 5.35, 1.0, 2.8, -0.025, 'BANDA', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 7.25, 12.8, 1.0, 2.8, -0.025, 'DEL NORTE', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 0.8, 5.35, 0.4, 0.95, -0.025, 'LOCURA Y PASION', {fondo: AZUL, tinta: BLANCO});
  aviso('frente', 7.25, 12.8, 0.4, 0.95, -0.025, 'DELIRIO POR VERTE', {fondo: AZUL, tinta: BLANCO});

  // Painted football shield between the words
  const escudo = (cx, w, yb, ym, yt, z, col) => {
    cuad([cx - w, ym, z], [cx + w, ym, z], [cx + w, yt, z], [cx - w, yt, z], 'liso', col);
    cuad([cx - w * 0.6, yb + (ym - yb) * 0.4, z], [cx + w * 0.6, yb + (ym - yb) * 0.4, z],
         [cx + w, ym, z], [cx - w, ym, z], 'liso', col);
    cuad([cx - 0.02, yb, z], [cx + 0.02, yb, z],
         [cx + w * 0.6, yb + (ym - yb) * 0.4, z], [cx - w * 0.6, yb + (ym - yb) * 0.4, z], 'liso', col);
  };
  escudo(6.3, 0.75, 0.55, 1.45, 2.75, -0.02, BLANCO);
  escudo(6.3, 0.64, 0.7, 1.47, 2.64, -0.032, 0x1c3f8c);
  // Letter M on the shield
  const zm = -0.044;
  pano('frente', 5.84, 5.98, 1.4, 2.35, zm, 'liso', BLANCO);
  pano('frente', 6.62, 6.76, 1.4, 2.35, zm, 'liso', BLANCO);
  cuad([5.98, 2.35, zm], [5.98, 2.08, zm], [6.3, 1.58, zm], [6.3, 1.85, zm], 'liso', BLANCO);
  cuad([6.62, 2.35, zm], [6.62, 2.08, zm], [6.3, 1.58, zm], [6.3, 1.85, zm], 'liso', BLANCO);

  // ---------- Low upper storey, set back behind the mural wall ----------
  const Z1 = 1.0, Z2 = 4.8, Y1 = 2.95, Y2 = 5.2;
  caja(0.5, 13.1, Y1, Y2, Z1, Z2, 'ladrillo', LADR);
  techo(0.5, 13.1, 0.3, Z1, 2.97, 'concreto', GRIS);

  // Concrete frame: lintel band and columns
  caja(0.5, 13.1, 4.92, Y2, Z1 - 0.06, Z1, 'concreto', CREMA);
  for (let i = 0; i <= 5; i++) {
    const x = 0.5 + i * (12.6 - 0.22) / 5;
    caja(x, x + 0.22, Y1, 4.92, Z1 - 0.06, Z1, 'concreto', CREMA);
  }

  // Front windows, one per bay
  rejilla(0.61, 12.99, 3.45, 4.8, 5, 1, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('frente', c - 0.8, c + 0.8, y0, y1, Z1, {vidrio: 0x4a5a66, marco: MARCO, nx: 3, ny: 1});
    caja(c - 0.88, c + 0.88, y0 - 0.08, y0, Z1 - 0.1, Z1, 'concreto', CREMA);
  }, {margenX: 0, margenY: 0});

  // Shallow corrugated roof draining to the back
  const R1 = 5.62, R2 = 5.28;
  inclinado(0.5, 13.1, R1, 0.85, R2, 4.95, 'metal', TEJA);
  caja(0.5, 13.1, Y2, R1, 0.85, 1.0, 'liso', 0xb9b2a4);
  caja(0.5, 13.1, Y2, R2, 4.8, 4.95, 'metal', 0x74766f);
  for (const x of [0.5, 13.1]) {
    cuad([x, Y2, 1.0], [x, Y2, 4.95], [x, R2, 4.95], [x, R1, 1.0], 'ladrillo', LADR);
  }
  for (let i = 0; i <= 28; i++) {
    const x = 0.5 + i * 12.54 / 28;
    cuad([x, R1 + 0.035, 0.85], [x + 0.06, R1 + 0.035, 0.85],
         [x + 0.06, R2 + 0.035, 4.95], [x, R2 + 0.035, 4.95], 'metal', 0x9b9d98);
  }

  // ---------- Back: terraces, parapets, windows and doors ----------
  const alas = [[0.5, 4.8], [7.0, 13.1]];
  for (const [a, b] of alas) {
    techo(a, b, 4.95, 6.6, 2.97, 'concreto', GRIS);
    caja(a, b, 2.95, 3.3, 6.48, 6.6, 'ladrillo', LADR);
    caja(a, a + 0.12, 2.95, 3.3, 4.95, 6.48, 'ladrillo', LADR);
    caja(b - 0.12, b, 2.95, 3.3, 4.95, 6.48, 'ladrillo', LADR);
  }
  ventana('fondo', 1.7, 3.3, 1.1, 2.3, 6.6, {vidrio: 0x4a5a66, marco: MARCO, nx: 2});
  ventana('fondo', 7.8, 9.2, 1.1, 2.3, 6.6, {vidrio: 0x4a5a66, marco: MARCO, nx: 2});
  ventana('fondo', 10.9, 12.3, 1.1, 2.3, 6.6, {vidrio: 0x4a5a66, marco: MARCO, nx: 2});
  caja(5.4, 6.35, 0, 2.15, 4.8, 4.86, 'metal', 0x4d5355);
  for (const x of [1.6, 5.2, 8.0, 11.0]) {
    ventana('fondo', x, x + 1.3, 3.65, 4.75, Z2, {vidrio: 0x4a5a66, marco: MARCO, nx: 2});
  }

  // Exposed concrete floor band on the right party wall
  pano('der', Z1, Z2, 2.85, 3.05, 13.1, 'concreto', CREMA);
}
