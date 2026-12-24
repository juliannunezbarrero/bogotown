export const medidas = { ancho: 10, fondo: 13.4, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e2, BL2 = 0xd6d7d6, CON = 0xa3a29c, CON2 = 0x8e8d87;
  const NEG = 0x1d1f23, NEG2 = 0x2b2e34, MAD = 0xb98d5f, MAD2 = 0x94693f;
  const VID = 0x7f9296, VOS = 0x39454a, MAR = 0x3b4247, JUN = 0xb4b5b4;

  // ---------- main volumes ----------
  caja(0, 10, 0, 4.4, 1.0, 13.4, 'liso', BL);
  caja(0, 10, 4.4, 8.1, 0.12, 13.4, 'liso', BL);
  // ground floor front: piers and recessed shopfronts
  caja(0, 1.5, 0, 4.4, 0, 1.0, 'liso', BL);
  caja(2.6, 3.1, 0, 4.4, 0, 1.0, 'liso', BL);
  caja(3.1, 6.1, 0, 4.4, 0.25, 1.0, 'liso', BL2);
  caja(6.1, 9.6, 0, 4.4, 0.25, 1.0, 'liso', NEG);
  // tall right party fin
  caja(9.6, 10, 0, 9.3, 0, 2.6, 'liso', BL);

  // panel joints on the white cladding
  for (const y of [1.1, 2.2, 3.3]) {
    pano('frente', 0, 1.5, y, y + 0.025, -0.006, 'liso', JUN);
    pano('frente', 2.6, 3.1, y, y + 0.025, -0.006, 'liso', JUN);
    pano('frente', 9.6, 10, y, y + 0.025, -0.006, 'liso', JUN);
  }

  // ---------- towers above the left bay ----------
  caja(0, 1.35, 4.4, 8.9, 0, 3.0, 'liso', BL);
  caja(1.35, 2.5, 8.1, 8.8, 0.12, 3.0, 'liso', NEG);
  caja(2.5, 2.88, 4.4, 9.0, 0, 3.0, 'liso', BL);
  pano('frente', 1.35, 2.5, 4.75, 8.8, 0.11, 'metal', NEG);
  for (let y = 4.8; y < 8.75; y += 0.13) {
    caja(1.35, 2.5, y, y + 0.055, 0.03, 0.12, 'metal', NEG2);
  }
  for (const y of [5.9, 7.1, 8.2]) {
    pano('frente', 0, 1.35, y, y + 0.025, -0.006, 'liso', JUN);
  }

  // ---------- parapets, clerestory and roof ----------
  pano('frente', 2.88, 9.6, 7.92, 8.12, 0.11, 'vidrio', VOS);
  caja(2.88, 9.6, 8.1, 8.7, 0.12, 0.34, 'liso', BL);
  caja(2.88, 9.6, 8.7, 8.76, 0.09, 0.38, 'liso', BL2);
  caja(0, 0.2, 8.1, 8.6, 3.0, 13.4, 'liso', BL);
  caja(9.8, 10, 8.1, 8.6, 2.6, 13.4, 'liso', BL);
  caja(0.2, 9.8, 8.1, 8.6, 13.2, 13.4, 'liso', BL);
  techo(0.2, 9.8, 3.0, 13.2, 8.12, 'concreto', 0x8b8c8a);
  techo(2.88, 9.6, 0.34, 3.0, 8.12, 'concreto', 0x8b8c8a);
  caja(3.8, 6.2, 8.1, 8.45, 6.0, 8.0, 'metal', 0x9a9fa1);
  techo(3.9, 6.1, 6.1, 7.9, 8.47, 'vidrio', VID);
  caja(7.4, 8.5, 8.1, 8.9, 9.6, 10.5, 'metal', 0xb9bcbc);

  // ---------- projecting concrete frame ----------
  const F = -1.0;
  // floor slab
  caja(0.1, 9.75, 4.4, 4.75, F, 0.12, 'concreto', CON);
  cuad([0.1, 4.4, F], [9.75, 4.4, F], [9.75, 4.4, 0.25], [0.1, 4.4, 0.25], 'concreto', CON2);
  // left post and open beam over the balcony
  caja(0.1, 0.42, 4.75, 7.6, F, -0.68, 'concreto', CON);
  caja(0.1, 0.42, 4.75, 5.62, -0.68, 0, 'concreto', CON);
  caja(0.1, 9.75, 7.6, 7.92, F, -0.68, 'concreto', CON);
  cuad([0.1, 7.6, F], [9.75, 7.6, F], [9.75, 7.6, -0.68], [0.1, 7.6, -0.68], 'concreto', CON2);
  caja(0.1, 0.42, 7.6, 7.92, -0.68, 0, 'concreto', CON);
  cuad([0.1, 7.6, -0.68], [0.42, 7.6, -0.68], [0.42, 7.6, 0], [0.1, 7.6, 0], 'concreto', CON2);
  // roof of the glass box and right side wall
  caja(2.7, 9.75, 7.6, 7.9, -0.68, 0.12, 'concreto', CON);
  caja(9.42, 9.75, 4.75, 7.6, F, 0.12, 'concreto', CON);

  // ---------- balcony ----------
  caja(0.42, 2.7, 4.75, 5.6, -0.93, -0.82, 'liso', MAD);
  for (let x = 0.46; x < 2.66; x += 0.1) {
    caja(x, x + 0.05, 4.75, 5.6, -0.97, -0.93, 'liso', 0xc89c6c);
  }
  caja(0.42, 2.7, 5.6, 5.64, -0.98, -0.8, 'metal', 0xc9c4b8);
  // dark balcony door beside the louvres
  ventana('frente', 1.98, 2.68, 4.75, 7.45, 0.0, {vidrio: 0x56646b, marco: MAR, grosor: 0.08, nx: 1, ny: 3});

  // ---------- upper glass box ----------
  caja(2.7, 9.42, 4.75, 7.6, -0.88, 0.12, 'liso', 0x4b5558);
  ventana('frente', 2.7, 9.42, 4.75, 7.6, -0.89, {vidrio: VID, marco: MAR, grosor: 0.08, saliente: 0.06, nx: 7, ny: 1});
  ventana('izq', -0.85, -0.02, 4.75, 7.6, 2.69, {vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.04});
  pano('frente', 2.78, 9.34, 4.98, 5.02, -0.93, 'metal', MAR);

  // ---------- entrance ----------
  caja(1.5, 2.6, 3.4, 4.4, 0.12, 1.0, 'liso', NEG);
  cuad([1.5, 3.4, 0.12], [2.6, 3.4, 0.12], [2.6, 3.4, 1.0], [1.5, 3.4, 1.0], 'liso', NEG);
  for (let y = 3.42; y < 4.36; y += 0.12) {
    caja(1.5, 2.6, y, y + 0.055, 0.04, 0.12, 'metal', NEG2);
  }
  ventana('frente', 1.5, 2.6, 0, 3.4, 0.98, {vidrio: 0x5d696c, marco: NEG, grosor: 0.08, nx: 2, ny: 1});
  // open louvred leaf
  caja(2.4, 2.6, 0, 3.4, 0.12, 0.2, 'metal', NEG);
  for (let y = 0.1; y < 3.35; y += 0.16) {
    caja(2.4, 2.6, y, y + 0.06, 0.07, 0.12, 'metal', NEG2);
  }
  caja(1.5, 1.56, 0, 3.4, 0.05, 0.2, 'metal', NEG);
  aviso('frente', 0.72, 1.32, 3.62, 3.84, -0.012, '79-09', {fondo: BL, tinta: 0xa9abab});
  aviso('frente', 9.64, 9.97, 3.0, 3.18, -0.012, '79-11', {fondo: BL, tinta: 0x77797a});

  // ---------- MOON Capilar ----------
  caja(3.1, 6.1, 3.25, 4.4, 0.06, 0.25, 'liso', MAD2);
  for (let x = 3.12; x < 6.06; x += 0.1) {
    caja(x, x + 0.06, 3.25, 4.4, 0.02, 0.06, 'liso', MAD);
  }
  aviso('frente', 3.4, 5.8, 3.58, 4.08, 0.0, 'MOON Capilar', {fondo: 0xa87c50, tinta: 0xffffff});
  ventana('frente', 3.1, 4.4, 0, 3.25, 0.24, {vidrio: 0x74848a, marco: 0xd9dcdc, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 4.4, 6.1, 0, 3.25, 0.24, {vidrio: 0x74848a, marco: 0xd9dcdc, grosor: 0.06});
  caja(4.27, 4.31, 0.9, 2.0, 0.16, 0.24, 'metal', 0xc8cccc);
  const T = {fondo: 0x74848a, tinta: 0xffffff};
  aviso('frente', 4.55, 5.98, 2.68, 2.9, 0.215, 'RECUPERA Y ALISA', T);
  aviso('frente', 4.8, 5.75, 2.44, 2.66, 0.215, 'TU CABELLO', T);
  aviso('frente', 4.95, 5.6, 1.5, 1.66, 0.215, 'SERVICIOS', T);
  aviso('frente', 4.9, 5.65, 0.8, 0.94, 0.215, 'AGENDA TU CITA', T);

  // ---------- Mary & George ----------
  caja(6.1, 9.6, 3.25, 4.4, 0.04, 0.25, 'liso', 0x18181c);
  aviso('frente', 6.5, 9.2, 3.74, 4.2, 0.02, 'Mary & George', {fondo: 0x18181c, tinta: 0xf4f1ee});
  aviso('frente', 7.15, 8.55, 3.48, 3.64, 0.02, 'THE GELATO SOCIETY', {fondo: 0x18181c, tinta: 0xd8d5d2});
  ventana('frente', 6.1, 8.35, 0, 3.25, 0.24, {vidrio: VOS, marco: NEG, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 8.35, 9.6, 0, 3.25, 0.24, {vidrio: VOS, marco: NEG, grosor: 0.08, nx: 2, ny: 1});
  caja(8.86, 8.9, 0.9, 2.0, 0.14, 0.24, 'metal', 0x8b9092);
  // mint round logo with dripping edge
  const cx = 7.68, cy = 1.95, r = 0.43, z = 0.17, M = 0x86cfb4;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4;
    cuad([cx, cy, z], [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
         [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
         [cx + r * Math.cos(c), cy + r * Math.sin(c), z], 'liso', M);
  }
  pano('frente', 7.45, 7.54, 1.38, 1.7, z, 'liso', M);
  pano('frente', 7.64, 7.73, 1.26, 1.6, z, 'liso', M);
  pano('frente', 7.83, 7.91, 1.42, 1.7, z, 'liso', M);
  aviso('frente', 7.4, 7.96, 1.98, 2.16, z - 0.015, 'Mary &', {fondo: M, tinta: 0xffffff});
  aviso('frente', 7.4, 7.96, 1.78, 1.96, z - 0.015, 'George', {fondo: M, tinta: 0xffffff});

  // small spotlights fixed under the slab
  for (const x of [0.35, 3.9, 5.3, 7.0, 8.7]) {
    caja(x, x + 0.14, 4.27, 4.4, -0.75, -0.6, 'metal', NEG);
  }

  // ---------- party walls: joints only ----------
  for (const y of [4.4, 6.2]) {
    pano('izq', 0.2, 13.4, y, y + 0.03, -0.0, 'liso', JUN);
    pano('der', 2.7, 13.4, y, y + 0.03, 10, 'liso', JUN);
  }

  // ---------- back ----------
  rejilla(0.8, 9.2, 5.2, 7.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0, y1, 13.34, {vidrio: VOS, marco: MAR, nx: 2, ny: 1, saliente: 0.05});
    pano('fondo', a0 + 0.27, a1 - 0.27, y0 + 0.07, y1 - 0.07, 13.4, 'vidrio', VOS);
  });
  rejilla(3.0, 9.2, 1.0, 3.0, 3, 1, (a0, a1, y0, y1) => {
    pano('fondo', a0 + 0.2, a1 - 0.2, y0, y1, 13.4, 'vidrio', VOS);
  });
  pano('fondo', 1.0, 2.0, 0, 2.3, 13.4, 'metal', MAR);
}
