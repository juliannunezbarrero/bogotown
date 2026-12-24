export const medidas = { ancho: 10, fondo: 12.2, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1f23, PIER = 0x2b2f37, CONC = 0xa39782, CONC2 = 0x8d8270, BLANCO = 0xd3d4d0;
  const ACERO = 0x1f2125, GRIS = 0x5d6670, OSC = 0x2a2927, LONA = 0x54575b, LONA2 = 0x686b70;
  const VID = 0x1c232b, BLA = 0xd9dcde;

  // ---------- main body ----------
  caja(0.08, 9.92, 0, 15.6, 1.4, 12.1, 'liso', BLANCO);
  techo(0.08, 9.92, 1.4, 12.1, 15.62, 'concreto', 0x85868a);
  caja(0.08, 0.28, 15.6, 15.95, 1.4, 12.1, 'liso', PIER);
  caja(9.72, 9.92, 15.6, 15.95, 1.4, 12.1, 'liso', PIER);
  caja(0.28, 9.72, 15.6, 15.95, 11.9, 12.1, 'liso', PIER);
  for (let i = 0; i < 3; i++) caja(0.28, 9.72, 15.6, 15.78, 3.8 + i * 2.6, 3.95 + i * 2.6, 'metal', ACERO);

  // ---------- black side piers ----------
  caja(0, 0.55, 0, 16.7, 0, 1.4, 'liso', PIER);
  caja(8.9, 10, 0, 16.9, 0, 1.4, 'liso', PIER);

  // ---------- black double-height ground floor ----------
  caja(0.55, 8.9, 0, 6.0, 0.5, 1.4, 'liso', NEGRO);
  caja(0.55, 8.9, 0, 0.14, 0.1, 0.5, 'concreto', 0x8f8b84);
  const cortes = [0.65, 2.65, 4.65, 6.05, 7.25, 8.8];
  for (let i = 0; i < 5; i++) {
    const a = cortes[i], b = cortes[i + 1];
    if (i === 2) {
      ventana('frente', a + 0.04, b - 0.04, 0.14, 2.75, 0.5, {vidrio: 0x11161b, marco: 0x3a3d42, nx: 2, ny: 1});
      caja((a + b) / 2 - 0.13, (a + b) / 2 - 0.09, 0.9, 1.7, 0.38, 0.5, 'metal', 0xb5b8ba);
      caja((a + b) / 2 + 0.09, (a + b) / 2 + 0.13, 0.9, 1.7, 0.38, 0.5, 'metal', 0xb5b8ba);
    } else {
      ventana('frente', a + 0.04, b - 0.04, 0.14, 2.75, 0.5, {vidrio: VID, marco: 0x3a3d42, nx: 1, ny: 2});
    }
    ventana('frente', a + 0.04, b - 0.04, 2.85, 5.75, 0.5, {vidrio: 0x171b22, marco: 0x15171a, grosor: 0.05, nx: 1, ny: 2});
  }
  aviso('frente', 2.6, 7.0, 4.0, 4.95, 0.42, 'luxehouse', {fondo: 0x17191d, tinta: 0x9a8c90});
  caja(1.3, 3.9, 1.85, 3.15, 0.41, 0.5, 'liso', 0xe4e2dc);
  aviso('frente', 1.3, 3.9, 2.5, 3.15, 0.4, 'ARRIENDO', {fondo: 0xe8e6e0, tinta: 0xc0282c});
  aviso('frente', 1.3, 3.9, 1.85, 2.5, 0.4, '(314) 652', {fondo: 0xe8e6e0, tinta: 0x25262a});

  // ---------- provisional protective canopy ----------
  const nC = 8;
  for (let i = 0; i < nC; i++) {
    const a = 0.1 + i * 9.8 / nC, b = 0.1 + (i + 1) * 9.8 / nC;
    const ya = 5.72 + (i % 2) * 0.09, yb = 5.72 + ((i + 1) % 2) * 0.09;
    cuad([a, ya, -1.42], [b, yb, -1.42], [b, 6.05, 0], [a, 6.05, 0], 'metal', i % 3 === 1 ? 0x5b554d : 0x49453f);
  }
  caja(0.1, 9.9, 5.66, 5.76, -1.45, -1.37, 'metal', 0x3a3835);
  for (const x of [0.25, 3.3, 6.5, 9.65]) {
    cuad([x, 5.66, -1.42], [x, 5.76, -1.42], [x, 6.05, 0.02], [x, 5.93, 0.02], 'metal', ACERO);
    const zb = (x < 0.55 || x > 8.9) ? 0.02 : 0.5;
    cuad([x - 0.05, 5.7, -1.4], [x + 0.05, 5.7, -1.4], [x + 0.05, 3.7, zb], [x - 0.05, 3.7, zb], 'metal', ACERO);
    cuad([x, 5.75, -1.4], [x, 5.63, -1.4], [x, 3.63, zb], [x, 3.75, zb], 'metal', ACERO);
  }

  // ---------- raw concrete facade ----------
  caja(0.55, 8.9, 6.0, 6.55, -0.08, 1.4, 'concreto', CONC2);
  caja(0.55, 9.6, 6.0, 6.2, -0.14, -0.08, 'concreto', 0x55514b);
  caja(7.1, 8.3, 6.2, 6.5, -0.12, -0.08, 'liso', 0x7a5148);
  const vanos = [[1.15, 2.65], [3.9, 5.4], [6.75, 8.25]];
  const piso = (y0, y1, fondo) => {
    let x = 0.55;
    for (const [a, b] of vanos) {
      caja(x, a, y0, y1, 0, 1.4, 'concreto', CONC);
      pano('frente', a, b, y0, y1, 1.38, 'liso', fondo);
      pano('frente', a, a + 0.55, y0, y1, 1.36, 'liso', 0xaaa9a2);
      caja(a, b, y1 - 0.42, y1 - 0.24, 0.85, 1.4, 'metal', ACERO);
      x = b;
    }
    caja(x, 8.9, y0, y1, 0, 1.4, 'concreto', CONC);
  };
  // third storey: three tall openings
  piso(6.55, 9.3, 0x55534e);
  for (const [a, b] of vanos) {
    caja(a - 0.16, a, 6.55, 9.3, -0.07, 0, 'concreto', 0xb0a48e);
    caja(b, b + 0.16, 6.55, 9.3, -0.07, 0, 'concreto', 0xb0a48e);
  }
  caja(0.55, 8.9, 9.3, 9.85, -0.08, 1.4, 'concreto', CONC);
  // fourth storey: three lower openings
  piso(9.85, 11.85, 0x3b3a37);
  for (const x of [3.25, 6.05]) {
    pano('frente', x - 0.25, x + 0.25, 9.95, 10.45, -0.01, 'liso', OSC);
  }
  caja(0.55, 8.9, 11.85, 12.5, -0.06, 1.4, 'concreto', CONC2);
  // fifth storey: one wide opening
  caja(0.55, 0.95, 12.5, 14.8, 0, 1.4, 'concreto', CONC);
  caja(8.35, 8.9, 12.5, 14.8, 0, 1.4, 'concreto', CONC);
  pano('frente', 0.95, 8.35, 12.5, 14.8, 1.38, 'liso', 0x6b6a66);
  pano('frente', 0.95, 8.35, 13.9, 14.8, 1.36, 'liso', OSC);
  caja(0.95, 8.35, 14.45, 14.65, 0.5, 0.7, 'metal', ACERO);
  caja(0.95, 8.35, 13.75, 13.9, 1.15, 1.35, 'metal', ACERO);
  for (const x of [3.3, 5.9]) caja(x, x + 0.14, 12.5, 14.8, 1.15, 1.35, 'metal', ACERO);
  // brick strip, red beam
  caja(0.55, 8.9, 14.8, 15.0, -0.05, 1.4, 'concreto', CONC);
  caja(0.55, 8.9, 15.0, 15.75, 0, 1.4, 'ladrillo', 0xa8694c);
  for (const x of [2.6, 4.7, 6.8]) caja(x, x + 0.2, 15.0, 15.75, -0.03, 0, 'concreto', CONC);
  caja(0.55, 8.9, 15.75, 16.4, 0, 1.4, 'liso', 0x6e2a26);
  caja(0.55, 8.9, 16.4, 16.7, 0, 1.4, 'liso', 0x4a4644);

  // ---------- wrinkled tarpaulin over the top ----------
  const cr = [16.8, 16.95, 16.82, 17.05, 16.9, 17.12, 16.95, 17.05, 17.2, 17.0, 17.15, 17.28, 17.1, 17.38, 17.3, 17.0];
  const bj = [16.1, 16.3, 16.42, 16.2, 16.4, 16.5, 16.25, 16.42, 16.3, 16.5, 16.35, 16.2, 16.45, 16.5, 16.35, 16.2];
  const nL = cr.length - 1;
  for (let i = 0; i < nL; i++) {
    const a = i * 10 / nL, b = (i + 1) * 10 / nL;
    const za = -0.08 - (i % 2) * 0.14, zb = -0.08 - ((i + 1) % 2) * 0.14;
    const c = i % 2 ? LONA : LONA2;
    cuad([a, bj[i], za], [b, bj[i + 1], zb], [b, cr[i + 1], 0.25], [a, cr[i], 0.25], 'liso', c);
    cuad([a, cr[i], 0.25], [b, cr[i + 1], 0.25], [b, 16.93, 1.45], [a, 16.93, 1.45], 'liso', i % 2 ? LONA2 : LONA);
    cuad([a, 16.93, 1.45], [b, 16.93, 1.45], [b, 16.0, 1.5], [a, 16.0, 1.5], 'liso', LONA);
  }
  cuad([0, 16.1, -0.08], [0, 16.8, 0.25], [0, 16.93, 1.45], [0, 16.3, 1.45], 'liso', LONA);
  cuad([10, 16.2, -0.22], [10, 17.0, 0.25], [10, 16.93, 1.45], [10, 16.4, 1.45], 'liso', LONA);

  // ---------- hanging work platforms ----------
  for (let i = 0; i < 4; i++) {
    const a = 0.05 + i * 2.42, b = a + 2.36, y = 9.5 + i * 0.06;
    caja(a, b, y, y + 0.1, -1.05, 0, 'metal', 0x8d8c88);
    caja(a, b, y - 0.12, y, -1.05, -0.98, 'metal', BLA);
    baranda('frente', a, b, y + 0.1, -1.02, {alto: 1.0, color: BLA, cada: 0.59});
    caja(a, b, y + 0.55, y + 0.6, -1.05, -1.0, 'metal', BLA);
    for (const x of [a, b - 0.05]) {
      caja(x, x + 0.05, y + 0.1, y + 1.1, -0.4, -0.35, 'metal', BLA);
      caja(x, x + 0.05, y + 1.05, y + 1.1, -1.05, -0.35, 'metal', BLA);
      caja(x, x + 0.05, y + 0.55, y + 0.6, -1.05, -0.35, 'metal', BLA);
    }
    // suspension cable and its outrigger
    const xc = (a + b) / 2;
    caja(xc - 0.012, xc + 0.012, y + 0.1, 16.6, -0.6, -0.576, 'metal', 0x3a3b3d);
    caja(xc - 0.04, xc + 0.04, 16.55, 16.65, -0.65, 0.1, 'metal', ACERO);
  }

  // ---------- left side: white panels in a steel frame ----------
  const niveles = [3.1, 6.2, 9.3, 12.3, 15.3];
  for (const y of niveles) {
    caja(0.01, 0.08, y, y + 0.2, 1.4, 12.1, 'metal', ACERO);
    caja(9.92, 9.99, y, y + 0.2, 1.4, 12.1, 'metal', ACERO);
  }
  caja(0, 0.08, 0, 15.95, 3.5, 3.85, 'metal', GRIS);
  for (const z of [6.5, 9.2, 11.85]) caja(0.01, 0.08, 0, 15.6, z, z + 0.18, 'metal', ACERO);
  for (const z of [4.8, 8.4, 11.85]) caja(9.92, 9.99, 0, 15.6, z, z + 0.18, 'metal', ACERO);
  // glazed upper bay and darker open bay beside the front pier
  pano('izq', 1.42, 3.5, 12.5, 15.3, 0.06, 'vidrio', 0x8fa6a8);
  pano('izq', 1.42, 2.3, 9.5, 12.3, 0.06, 'liso', 0x34363a);
  pano('izq', 1.42, 2.0, 6.4, 9.3, 0.06, 'liso', 0x34363a);
  // small panel joints
  for (const y of [1.6, 4.7, 7.8, 10.9, 13.9]) {
    pano('izq', 3.85, 12.1, y, y + 0.03, 0.07, 'liso', 0xa9aba9);
    pano('der', 1.4, 12.1, y, y + 0.03, 9.93, 'liso', 0xa9aba9);
  }

  // ---------- back ----------
  for (const y of niveles) caja(0.08, 9.92, y, y + 0.2, 12.1, 12.17, 'metal', ACERO);
  rejilla(0.5, 9.5, 3.3, 15.3, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.95, y1 - 0.5, 12.1, {vidrio: 0x3a4751, marco: ACERO, nx: 2, ny: 1});
  });
  pano('fondo', 4.2, 5.4, 0, 2.3, 12.12, 'metal', 0x4a4d52);
}
