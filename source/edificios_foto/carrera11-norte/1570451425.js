export const medidas = { ancho: 10, fondo: 13.7, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLOQUE = 0x9c907c, COLUMNA = 0xb3aa98, REMATE = 0x7d7466;
  const AMARILLO = 0xd9a62e, GRIS = 0x555a60, GRIS2 = 0x484d53;
  const TEJA = 0x9a948a, TEJA2 = 0x857f76, BLANCO = 0xd8d8d2, NEGRO = 0x1d1f22;
  const HM = 3.9;                       // perimeter wall height
  const X0 = 0.3, X1 = 9.85;            // shed
  const Z0 = 5.4, Z1 = 13.5, ZM = 9.45;
  const YA = 5.6, YC = 6.7;             // eave and ridge
  const m = (YC - YA) / (ZM - Z0);
  const yTecho = z => YC - Math.abs(z - ZM) * m;

  // ---------- Shed volume ----------
  caja(X0, X1, 0, YA, Z0, Z1, 'liso', GRIS);

  // Gables, left and right
  for (const x of [X0 - 0.02, X1 + 0.02]) {
    cuad([x, 0, Z0], [x, YA, Z0], [x, YC, ZM], [x, 0, ZM], 'metal', GRIS);
    cuad([x, 0, ZM], [x, YC, ZM], [x, YA, Z1], [x, 0, Z1], 'metal', GRIS);
  }
  // Vertical cladding ribs on the left gable
  for (let i = 0; i <= 26; i++) {
    const z = Z0 + 0.05 + i * (Z1 - Z0 - 0.15) / 26;
    caja(0.24, 0.3, 3.6, Math.min(yTecho(z), yTecho(z + 0.05)) - 0.02, z, z + 0.05, 'metal', GRIS2);
  }

  // ---------- Billboard on the gable ----------
  caja(0.1, 0.3, 4.1, 5.62, 6.7, 12.6, 'liso', NEGRO);
  // photograph half: grey mountains
  pano('izq', 6.8, 9.9, 4.18, 5.54, 0.09, 'liso', 0x8b9194);
  const xb = 0.08;
  cuad([xb, 4.18, 6.8], [xb, 5.2, 6.8], [xb, 4.75, 7.9], [xb, 4.18, 8.3], 'liso', 0x4c5250);
  cuad([xb, 4.18, 7.7], [xb, 4.8, 8.2], [xb, 5.35, 8.9], [xb, 4.18, 9.9], 'liso', 0x5e6462);
  cuad([0.07, 4.35, 8.0], [0.07, 5.05, 8.15], [0.07, 5.1, 8.35], [0.07, 4.35, 8.6], 'liso', 0x25282a);
  // two white logos with their caption lines
  pano('izq', 11.55, 12.15, 4.85, 5.0, 0.09, 'liso', 0xf0f0f0);
  cuad([0.09, 5.0, 11.5], [0.09, 5.3, 11.75], [0.09, 5.3, 11.95], [0.09, 5.0, 12.2], 'liso', 0xf0f0f0);
  pano('izq', 11.4, 12.3, 4.52, 4.64, 0.09, 'liso', 0xe4e4e4);
  cuad([0.09, 5.05, 10.45], [0.09, 5.32, 10.65], [0.09, 5.2, 10.95], [0.09, 5.0, 10.8], 'liso', 0xf0f0f0);
  cuad([0.09, 4.8, 10.6], [0.09, 5.02, 10.5], [0.09, 5.05, 10.75], [0.09, 4.85, 10.95], 'liso', 0xf0f0f0);
  pano('izq', 10.2, 11.1, 4.52, 4.64, 0.09, 'liso', 0xe4e4e4);

  // ---------- Yellow facade ----------
  caja(X0, X1, 0, YA - 0.1, Z0 - 0.06, Z0, 'liso', AMARILLO);
  const pf = Z0 - 0.06;
  // dark joints between facade panels
  for (const x of [X0, 3.95, 5.0, 7.45, X1 - 0.08])
    caja(x, x + 0.08, 0, YA - 0.1, pf - 0.04, pf, 'metal', 0x3d3d3a);
  // upper windows, visible above the perimeter wall
  ventana('frente', 1.5, 3.65, 3.85, 5.2, pf, {vidrio: 0xa9b3b5, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 5.3, 6.75, 3.85, 5.2, pf, {vidrio: 0x3f5a50, marco: 0x2f4038, nx: 5, ny: 3});
  ventana('frente', 7.8, 9.55, 3.85, 5.2, pf, {vidrio: 0xa9b3b5, marco: BLANCO, nx: 2, ny: 1});
  // ground floor facing the yard
  ventana('frente', 5.4, 7.0, 0.9, 2.3, pf, {vidrio: 0x77858a, marco: BLANCO, nx: 2, ny: 1});
  caja(7.8, 9.4, 0, 2.5, pf - 0.05, pf, 'metal', 0x5b5f62);

  // ---------- Pitched roof ----------
  const xa = 0.12, xb2 = 9.92, zf = 5.2, zt = 13.65;
  const yr = z => yTecho(z) + 0.03;
  cuad([xa, yr(zf), zf], [xb2, yr(zf), zf], [xb2, yr(ZM), ZM], [xa, yr(ZM), ZM], 'concreto', TEJA);
  cuad([xa, yr(ZM), ZM], [xb2, yr(ZM), ZM], [xb2, yr(zt), zt], [xa, yr(zt), zt], 'concreto', TEJA);
  // corrugation lines
  for (let i = 0; i < 24; i++) {
    const x = xa + 0.15 + i * 0.405;
    cuad([x, yr(zf) + 0.02, zf], [x + 0.1, yr(zf) + 0.02, zf], [x + 0.1, yr(ZM) + 0.02, ZM], [x, yr(ZM) + 0.02, ZM], 'concreto', TEJA2);
    cuad([x, yr(ZM) + 0.02, ZM], [x + 0.1, yr(ZM) + 0.02, ZM], [x + 0.1, yr(zt) + 0.02, zt], [x, yr(zt) + 0.02, zt], 'concreto', TEJA2);
  }
  // ridge cap
  caja(xa, xb2, YC - 0.02, YC + 0.1, ZM - 0.14, ZM + 0.14, 'concreto', TEJA2);
  // front gutter and rear eave
  caja(xa, xb2, yr(zf) - 0.17, yr(zf) + 0.01, zf, zf + 0.12, 'metal', BLANCO);
  caja(xa, xb2, yr(zt) - 0.17, yr(zt) + 0.01, zt - 0.15, zt, 'metal', 0x9c9c98);
  // rake flashings
  for (const x of [xa, xb2]) {
    cuad([x, yr(zf) - 0.16, zf], [x, yr(zf) + 0.03, zf], [x, yr(ZM) + 0.03, ZM], [x, yr(ZM) - 0.16, ZM], 'metal', 0xa5a7a6);
    cuad([x, yr(ZM) - 0.16, ZM], [x, yr(ZM) + 0.03, ZM], [x, yr(zt) + 0.03, zt], [x, yr(zt) - 0.16, zt], 'metal', 0xa5a7a6);
  }
  // rooftop tank
  caja(5.2, 6.0, 6.35, 7.28, 9.75, 10.55, 'concreto', 0x9b9b97);
  caja(5.15, 6.05, 7.28, 7.38, 9.7, 10.6, 'concreto', 0x86867f);

  // ---------- Block perimeter wall, following the lot ----------
  caja(4.96, 9.86, 0, HM, 0.06, 0.26, 'ladrillo', BLOQUE);     // street front
  caja(4.96, 5.16, 0, HM, 0.26, 5.15, 'ladrillo', BLOQUE);     // side of the notch
  caja(0.06, 4.96, 0, HM, 4.95, 5.15, 'ladrillo', BLOQUE);     // set-back front
  caja(0.06, 0.22, 0, HM, 5.15, 13.64, 'ladrillo', BLOQUE);    // left side
  caja(9.68, 9.86, 0, HM, 0.26, 5.36, 'ladrillo', BLOQUE);     // right side of yard
  caja(0.06, 9.86, 0, HM, 13.5, 13.64, 'ladrillo', BLOQUE);    // back
  // weathered top course
  caja(4.93, 9.88, HM, HM + 0.07, 0.03, 0.29, 'concreto', REMATE);
  caja(4.93, 5.19, HM, HM + 0.07, 0.29, 5.17, 'concreto', REMATE);
  caja(0.03, 4.93, HM, HM + 0.07, 4.93, 5.17, 'concreto', REMATE);
  caja(0.03, 0.23, HM, HM + 0.07, 5.17, 13.66, 'concreto', REMATE);
  caja(9.66, 9.88, HM, HM + 0.07, 0.29, 5.17, 'concreto', REMATE);
  // pale concrete tie columns
  for (const x of [7.3, 9.6]) caja(x, x + 0.2, 0, HM, 0.02, 0.06, 'concreto', COLUMNA);
  for (const x of [2.4]) caja(x, x + 0.2, 0, HM, 4.91, 4.95, 'concreto', COLUMNA);
  for (const z of [2.4]) caja(4.92, 4.96, 0, HM, z, z + 0.2, 'concreto', COLUMNA);
  for (const z of [7.6, 10.5, 13.3]) caja(0.02, 0.06, 0, HM, z, z + 0.2, 'concreto', COLUMNA);
  // damp stained base
  pano('frente', 4.96, 9.86, 0, 0.3, 0.045, 'concreto', 0x81786a);
  pano('frente', 0.06, 4.92, 0, 0.3, 4.935, 'concreto', 0x81786a);
  pano('izq', 0.06, 4.9, 0, 0.3, 4.945, 'concreto', 0x81786a);
  pano('izq', 4.95, 13.64, 0, 0.3, 0.045, 'concreto', 0x81786a);

  // yard paving
  caja(5.16, 9.68, 0, 0.05, 0.26, 5.34, 'concreto', 0x8c8981);
}
