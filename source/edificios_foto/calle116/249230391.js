export const medidas = { ancho: 17, fondo: 25, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e2, PANEL = 0xf1efeb, LATERAL = 0xd9d9d6, JUNTA = 0xa9abab;
  const NEGRO = 0x17181a, ACERO = 0xa7adaf, VID = 0x66756f, VOSC = 0x2e3839, CUB = 0x8d8f8e;
  const XL = 0.15, XR = 12.9, ZF = 0.7, ZB = 24.9;
  const HB = 5.75, HT = 6.95, HR = 6.5;

  // ---------- main volumes ----------
  caja(XL, XR, 0, HR, ZF, ZB, 'liso', LATERAL);
  techo(XL, XR, ZF, ZB, HR + 0.01, 'concreto', CUB);
  // parapets
  caja(XL, XL + 0.2, HR, HT, 0.75, ZB, 'liso', BLANCO);
  caja(XR - 0.2, XR, HR, HT, 1.2, ZB, 'liso', BLANCO);
  caja(XL + 0.2, XR - 0.2, HR, HT, ZB - 0.2, ZB, 'liso', BLANCO);
  // lower rear wing on the wider part of the lot
  caja(XR, 16.9, 0, 3.4, 10.1, ZB, 'liso', LATERAL);
  techo(XR, 16.7, 10.3, ZB - 0.2, 3.41, 'concreto', CUB);
  caja(XR, 16.9, 3.4, 3.75, 10.1, 10.3, 'liso', BLANCO);
  caja(16.7, 16.9, 3.4, 3.75, 10.3, ZB, 'liso', BLANCO);
  caja(XR, 16.7, 3.4, 3.75, ZB - 0.2, ZB, 'liso', BLANCO);

  // ---------- white portal frame ----------
  caja(0.95, XR, HB, HT, 0, 1.2, 'liso', BLANCO);
  caja(11.85, XR, 0, HB, 0, 0.9, 'liso', BLANCO);
  // left pylon, taller and further forward
  caja(0.12, 0.97, 0, 7.7, -0.7, 0.8, 'liso', BLANCO);
  for (let k = 1; k <= 10; k++) {
    const y = k * 0.7;
    pano('frente', 0.12, 0.97, y, y + 0.02, -0.708, 'liso', JUNTA);
    pano('izq', -0.7, 0.8, y, y + 0.02, 0.112, 'liso', JUNTA);
    pano('der', -0.7, y > HB ? 0 : 0.69, y, y + 0.02, 0.978, 'liso', JUNTA);
  }
  // cladding joints of the fascia and right column
  for (const x of [4.1, 8.1, 11.85]) {
    pano('frente', x, x + 0.02, HB, HT, -0.008, 'liso', JUNTA);
  }
  pano('frente', 0.97, XR, HT - 0.05, HT, -0.009, 'liso', 0xc4c6c6);
  for (let k = 1; k <= 8; k++) {
    const y = k * 0.7;
    pano('frente', 11.85, XR, y, y + 0.02, -0.008, 'liso', JUNTA);
    pano('der', 0, 0.9, y, y + 0.02, XR + 0.008, 'liso', JUNTA);
  }

  // ---------- glazing ----------
  caja(0.97, 11.85, 0, 0.14, 0.45, 0.72, 'liso', 0xd2d3d1);
  // tall left window
  ventana('frente', 0.99, 2.6, 0.14, HB, ZF, {vidrio: 0x3f4c4a, marco: ACERO, grosor: 0.05});
  aviso('frente', 1.3, 2.2, 2.05, 2.5, 0.65, 'RR', {fondo: 0x303b3a, tinta: 0xb5d334});
  aviso('frente', 1.3, 2.4, 1.65, 2.02, 0.65, 'RER', {fondo: 0x303b3a, tinta: 0xdfe5d8});
  // large right shop window: clear above, dark film below
  ventana('frente', 6.1, 11.85, 2.55, HB, ZF, {vidrio: VID, marco: ACERO, grosor: 0.045, nx: 3});
  ventana('frente', 6.1, 11.85, 0.14, 2.55, ZF, {vidrio: VOSC, marco: 0x6f7778, grosor: 0.04, nx: 6});
  // striped colour displays behind the shop window
  const tonos = [0xb9566c, 0xc9c3bd, 0x4d8f9b, 0xd08a94, 0x6b5a86];
  for (const x of [6.75, 9.15]) {
    for (let k = 0; k < 15; k++) {
      pano('frente', x, x + 0.5, 0.45 + k * 0.13, 0.54 + k * 0.13, 0.65, 'liso', tonos[k % 5]);
    }
  }
  aviso('frente', 7.45, 8.75, 1.35, 1.85, 0.65, 'ARMOR', {fondo: 0x2e3839, tinta: 0xc23a48});

  // ---------- entrance under the logo panel ----------
  ventana('frente', 2.6, 3.42, 0.14, 2.92, ZF, {vidrio: 0x4b5856, marco: ACERO, grosor: 0.06});
  ventana('frente', 3.42, 3.9, 0.14, 2.92, ZF, {vidrio: 0x56635f, marco: ACERO, grosor: 0.05});
  ventana('frente', 3.9, 5.1, 0.14, 2.92, ZF, {vidrio: 0x1b2122, marco: 0x4d5354, grosor: 0.06, nx: 2});
  ventana('frente', 5.1, 6.1, 0.14, 2.92, ZF, {vidrio: 0x4b5856, marco: ACERO, grosor: 0.06});
  caja(4.4, 4.43, 0.9, 1.7, 0.58, 0.7, 'metal', 0xd0d4d5);
  caja(4.57, 4.6, 0.9, 1.7, 0.58, 0.7, 'metal', 0xd0d4d5);
  caja(3.8, 5.2, 0, 0.07, 0.2, 0.45, 'concreto', 0xb8b8b3);

  // ---------- white logo panel ----------
  caja(2.6, 6.1, 2.92, HB, 0.3, 0.72, 'liso', PANEL);
  const cx = 4.3;
  const escudo = (w, yt, yb, z, col) => {
    const h = yt - yb;
    const pts = [[1, 0], [1, 0.45], [0.87, 0.65], [0.55, 0.84], [0.04, 1]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([cx - w * a[0], yt - h * a[1], z], [cx + w * a[0], yt - h * a[1], z],
           [cx + w * b[0], yt - h * b[1], z], [cx - w * b[0], yt - h * b[1], z], 'liso', col);
    }
  };
  escudo(0.48, 5.42, 4.2, 0.29, NEGRO);
  escudo(0.435, 5.37, 4.26, 0.283, PANEL);
  escudo(0.405, 5.34, 4.3, 0.276, NEGRO);
  const zd = 0.268;
  pano('frente', cx - 0.4, cx + 0.4, 5.19, 5.21, zd, 'liso', PANEL);
  pano('frente', cx + 0.01, cx + 0.39, 4.87, 5.19, zd, 'liso', PANEL);
  pano('frente', cx - 0.4, cx + 0.4, 4.85, 4.87, zd, 'liso', PANEL);
  // fleur-de-lis (left) and lion (right), simplified
  const rombo = (x, y, w, h, z, col) =>
    cuad([x - w, y, z], [x, y + h, z], [x + w, y, z], [x, y - h, z], 'liso', col);
  rombo(cx - 0.2, 5.04, 0.045, 0.13, zd, PANEL);
  rombo(cx - 0.29, 5.04, 0.045, 0.07, zd, PANEL);
  rombo(cx - 0.11, 5.04, 0.045, 0.07, zd, PANEL);
  pano('frente', cx - 0.29, cx - 0.11, 4.97, 4.99, zd - 0.004, 'liso', PANEL);
  rombo(cx + 0.19, 5.03, 0.12, 0.06, 0.26, NEGRO);
  rombo(cx + 0.1, 5.09, 0.05, 0.06, 0.258, NEGRO);
  rombo(cx + 0.29, 5.08, 0.03, 0.08, 0.258, NEGRO);
  rombo(cx + 0.12, 4.95, 0.025, 0.06, 0.258, NEGRO);
  rombo(cx + 0.26, 4.95, 0.025, 0.06, 0.258, NEGRO);
  // crossed swords
  for (const s of [-1, 1]) {
    cuad([cx - s * 0.2, 4.51, zd], [cx - s * 0.17, 4.48, zd],
         [cx + s * 0.22, 4.79, zd], [cx + s * 0.2, 4.82, zd], 'liso', PANEL);
    cuad([cx - s * 0.17, 4.6, zd - 0.004], [cx - s * 0.15, 4.58, zd - 0.004],
         [cx - s * 0.08, 4.48, zd - 0.004], [cx - s * 0.1, 4.47, zd - 0.004], 'liso', PANEL);
  }
  // lettering
  aviso('frente', 3.3, 5.3, 3.7, 4.12, 0.285, 'Miguel Caballero', {fondo: PANEL, tinta: NEGRO});
  pano('frente', 3.35, 5.25, 3.63, 3.655, 0.285, 'liso', NEGRO);
  aviso('frente', 3.4, 5.2, 3.2, 3.58, 0.285, 'MC ARMOR', {fondo: PANEL, tinta: NEGRO});

  // ---------- left side: blank panelled party wall ----------
  for (let z = 3.8; z < 24.5; z += 3) {
    pano('izq', z, z + 0.025, 0, HT, XL - 0.01, 'liso', JUNTA);
  }
  for (const y of [2.3, 4.6]) pano('izq', 0.8, ZB, y, y + 0.025, XL - 0.01, 'liso', JUNTA);

  // ---------- right side ----------
  ventana('der', 1.3, 4.3, 0.2, 5.4, XR, {vidrio: VID, marco: ACERO, grosor: 0.05, nx: 2, ny: 2});
  for (const z of [5.2, 7.6]) {
    ventana('der', z, z + 1.6, 3.6, 5, XR, {vidrio: VID, marco: ACERO, nx: 2});
  }
  for (let z = 12; z < 24; z += 3) {
    ventana('der', z, z + 1.8, 4.5, 5.6, XR, {vidrio: VID, marco: ACERO, nx: 2});
    pano('der', z + 2.4, z + 2.425, 0, 3.75, 16.91, 'liso', JUNTA);
  }
  // rear wing front: metal service gate and window
  caja(13.4, 15.2, 0, 2.6, 10.03, 10.12, 'metal', 0x8b9192);
  for (let i = 1; i < 9; i++) {
    pano('frente', 13.4 + i * 0.2, 13.42 + i * 0.2, 0.1, 2.5, 10.022, 'metal', 0x5f6667);
  }
  ventana('frente', 15.5, 16.6, 1.2, 2.5, 10.1, {vidrio: VID, marco: ACERO, nx: 2});

  // ---------- back ----------
  rejilla(0.7, 12.4, 3.7, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: ACERO, nx: 2});
  }, {margenX: 0.5, margenY: 0.25});
  pano('fondo', 5.5, 6.6, 0, 2.3, ZB + 0.02, 'metal', 0x777d7e);
  ventana('fondo', 13.8, 16, 1.3, 2.5, ZB, {vidrio: VID, marco: ACERO, nx: 2});

  // ---------- roof details, below the parapet line ----------
  caja(3, 5.2, HR, 6.85, 9, 11.5, 'vidrio', 0x7f8f90);
  caja(7.5, 9.7, HR, 6.85, 9, 11.5, 'vidrio', 0x7f8f90);
  caja(4, 5.4, HR, 7.3, 18, 19.2, 'metal', 0xb4b8b8);
  caja(7.2, 8.6, HR, 7.3, 18, 19.2, 'metal', 0xb4b8b8);
}
