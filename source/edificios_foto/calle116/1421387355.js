export const medidas = { ancho: 10.3, fondo: 21.5, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.05, R = 10.25, B = 21.4;
  const PANEL = 0xcfcfca, PANEL2 = 0xbdbdb8, JUNTA = 0x858682;
  const BEIGE = 0xb5ac98, OSC = 0x25272a, MARCO = 0x3a3d40, VID = 0x39424a;
  const ZF = 1.6;            // plane of the recessed shopfront
  const PI = 1.0, PD = 9.05; // inner edges of the pillars
  const TOP = 11.5, BANDA = 9.45;

  // ---------- main volumes ----------
  caja(L, R, 0, 9.4, ZF, B, 'concreto', BEIGE);
  // upper part of the side walls, falling towards the back
  cuad([L, 9.4, ZF], [L, 9.4, B], [L, 9.7, B], [L, 10.9, ZF], 'concreto', BEIGE);
  cuad([R, 9.4, ZF], [R, 9.4, B], [R, 9.7, B], [R, 10.9, ZF], 'concreto', BEIGE);
  pano('fondo', L, R, 9.4, 9.7, B, 'concreto', BEIGE);
  inclinado(L, R, 10.9, ZF, 9.7, B, 'metal', 0x8d9192);
  for (let i = 1; i < 12; i++) {
    const x = L + i * (R - L) / 12;
    inclinado(x - 0.03, x + 0.03, 10.93, ZF, 9.73, B, 'metal', 0x747879);
  }

  // ---------- light panelled portal ----------
  caja(L, PI, 0, BANDA, 0, ZF, 'liso', PANEL);
  caja(PD, R, 0, BANDA, 0, ZF, 'liso', PANEL);
  caja(L, R, BANDA, TOP, 0, ZF + 0.2, 'liso', PANEL);
  caja(L, R, TOP, TOP + 0.05, 0, ZF + 0.2, 'metal', PANEL2);

  // panel joints
  const js = [1.35, 2.7, 4.05, 5.4, 6.75, 8.1, 9.45];
  for (const y of js) {
    pano('frente', L, PI, y - 0.02, y + 0.02, -0.01, 'liso', JUNTA);
    pano('frente', PD, R, y - 0.02, y + 0.02, -0.01, 'liso', JUNTA);
    pano('izq', 0, ZF, y - 0.02, y + 0.02, L - 0.01, 'liso', JUNTA);
    pano('der', 0, ZF, y - 0.02, y + 0.02, R + 0.01, 'liso', JUNTA);
  }
  pano('frente', L, R, 10.48, 10.52, -0.01, 'liso', JUNTA);
  pano('izq', 0, ZF + 0.2, 10.48, 10.52, L - 0.01, 'liso', JUNTA);
  pano('der', 0, ZF + 0.2, 10.48, 10.52, R + 0.01, 'liso', JUNTA);
  for (const x of [PI, 3.0, 5.02, 7.04, PD]) {
    pano('frente', x - 0.02, x + 0.02, BANDA, TOP, -0.01, 'liso', JUNTA);
  }

  // ---------- recessed upper glazing ----------
  const ZG = 0.7;
  caja(PI, PD, 3.15, BANDA, ZG, ZF, 'liso', OSC);
  // projecting light ledge below the top band
  caja(PI - 0.1, PD + 0.1, 9.27, 9.45, -0.5, ZG, 'metal', 0xd9d9d4);
  pano('frente', PI, PD, 8.75, 9.27, ZG - 0.02, 'liso', 0x1c1e20);
  ventana('frente', PI + 0.05, PD - 0.05, 4.75, 8.72, ZG - 0.02,
    {vidrio: 0x46484a, marco: MARCO, grosor: 0.09, saliente: 0.08, nx: 6, ny: 4});

  // muted vinyl graphic printed on the glazing
  const zv = ZG - 0.05, V1 = 0x77716a, V2 = 0x625d57, V3 = 0x8a8279;
  cuad([4.25, 4.95, zv], [5.75, 4.95, zv], [6.0, 7.1, zv], [4.0, 7.1, zv], 'liso', V1);
  cuad([4.7, 7.1, zv], [5.3, 7.1, zv], [5.35, 7.9, zv], [4.65, 7.9, zv], 'liso', V3);
  cuad([3.2, 5.4, zv], [3.7, 5.2, zv], [4.2, 7.0, zv], [3.7, 7.0, zv], 'liso', V2);
  cuad([6.3, 5.2, zv], [6.8, 5.4, zv], [6.3, 7.0, zv], [5.8, 7.0, zv], 'liso', V2);
  cuad([1.6, 5.0, zv], [2.6, 5.0, zv], [2.4, 6.9, zv], [1.8, 6.9, zv], 'liso', 0x55524e);
  cuad([7.4, 5.0, zv], [8.4, 5.0, zv], [8.2, 6.9, zv], [7.6, 6.9, zv], 'liso', 0x55524e);
  aviso('frente', 4.2, 5.8, 6.4, 6.8, ZG - 0.12, 'WARRIOR', {fondo: 0x4b4845, tinta: 0xd0cbc2});

  // ---------- main sign ----------
  const SY0 = 3.15, SY1 = 4.65, ZS = -0.25;
  caja(1.5, PD, SY0, SY1, ZS, ZG, 'liso', 0x17181a);
  cuad([1.05, SY0, ZS - 0.01], [PD, SY0, ZS - 0.01], [PD, SY1, ZS - 0.01], [1.5, SY1, ZS - 0.01], 'liso', 0xd6d6d6);
  cuad([1.15, SY0 + 0.06, ZS - 0.03], [PD - 0.06, SY0 + 0.06, ZS - 0.03], [PD - 0.06, SY1 - 0.06, ZS - 0.03], [1.55, SY1 - 0.06, ZS - 0.03], 'liso', 0x17181a);
  cuad([1.05, SY0, ZS - 0.01], [1.05, SY0, ZG], [1.5, SY1, ZG], [1.5, SY1, ZS - 0.01], 'liso', 0x17181a);
  cuad([1.05, SY0, ZS - 0.01], [1.5, SY0, ZS - 0.01], [1.5, SY0, ZG], [1.05, SY0, ZG], 'liso', 0x17181a);
  aviso('frente', 1.65, 3.0, 3.95, 4.42, ZS - 0.05, 'Autos', {fondo: 0x17181a, tinta: 0xd8232a});
  aviso('frente', 3.0, 7.55, 3.78, 4.48, ZS - 0.05, 'CASADIEGO', {fondo: 0x17181a, tinta: 0xf4f4f4});
  aviso('frente', 5.0, 7.5, 3.3, 3.72, ZS - 0.05, 'Exclusive', {fondo: 0x17181a, tinta: 0xd8232a});
  for (let i = 0; i < 3; i++) {
    const x = 7.68 + i * 0.4;
    cuad([x, 3.88, ZS - 0.05], [x + 0.28, 3.88, ZS - 0.05], [x + 0.42, 4.4, ZS - 0.05], [x + 0.14, 4.4, ZS - 0.05], 'liso', 0xeeeeee);
  }

  // ---------- recessed ground floor ----------
  pano('frente', PI, PD, 0, 3.15, ZF - 0.02, 'liso', OSC);
  const zp = ZF - 0.03;
  // left display windows
  ventana('frente', 1.08, 3.85, 0.15, 2.95, zp, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  // wide central vehicle entrance with sliding glass doors
  ventana('frente', 3.98, 7.0, 0.04, 2.6, zp, {vidrio: 0x23292e, marco: 0x55595c, nx: 4});
  ventana('frente', 3.98, 7.0, 2.65, 2.98, zp, {vidrio: VID, marco: MARCO, nx: 4});
  // right display windows
  ventana('frente', 7.13, 8.97, 0.15, 2.95, zp, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  caja(3.86, 3.97, 0, 3.15, ZF - 0.18, ZF, 'metal', 0x8b8e90);
  caja(7.01, 7.12, 0, 3.15, ZF - 0.18, ZF, 'metal', 0x8b8e90);
  for (const x of [5.4, 5.58]) {
    caja(x - 0.02, x + 0.02, 0.95, 1.5, ZF - 0.14, ZF, 'metal', 0xc8cacc);
  }
  caja(PI, PD, 0, 0.04, 0, ZF, 'concreto', 0x9a9893);

  // small dark sign on the left pillar
  caja(0.28, 0.72, 2.95, 4.15, -0.22, 0, 'liso', 0x1b1c1e);
  caja(0.36, 0.64, 2.8, 4.3, -0.17, 0, 'liso', 0x1b1c1e);
  // pillar bases
  caja(L, PI, 0, 0.18, -0.03, 0, 'concreto', 0x7d7d79);
  caja(PD, R, 0, 0.18, -0.03, 0, 'concreto', 0x7d7d79);

  // ---------- blank party walls: subtle slab lines ----------
  for (const y of [3.15, 6.3, 9.4]) {
    pano('izq', ZF, B, y - 0.04, y + 0.04, L - 0.01, 'concreto', 0xa0978a);
    pano('der', ZF, B, y - 0.04, y + 0.04, R + 0.01, 'concreto', 0xa0978a);
  }

  // ---------- back ----------
  rejilla(0.6, 9.7, 3.6, 9.0, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.4, margenY: 0.55});
  pano('fondo', 1.2, 2.3, 0, 2.2, B + 0.02, 'metal', 0x55585a);
  ventana('fondo', 3.4, 5.4, 1.2, 2.5, B, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.6, 8.6, 1.2, 2.5, B, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- set-back rooftop volume and antennas ----------
  caja(5.2, 9.8, 9.4, 11.85, 11, 16, 'concreto', 0xb9b8b3);
  caja(5.1, 9.9, 11.85, 11.97, 10.9, 16.1, 'concreto', 0xa3a29d);
  ventana('fondo', 6.4, 8.4, 10.4, 11.4, 16, {vidrio: VID, marco: MARCO, nx: 2});
  for (let i = 0; i < 3; i++) {
    const x = 5.8 + i * 0.6;
    caja(x - 0.03, x + 0.03, 11.97, 13.35, 11.57, 11.63, 'metal', 0x8a8d8f);
    caja(x - 0.09, x + 0.09, 12.4, 13.25, 11.47, 11.57, 'liso', 0xc9cbca);
  }
  caja(5.75, 7.05, 12.3, 12.36, 11.57, 11.63, 'metal', 0x8a8d8f);
  caja(9.27, 9.31, 11.97, 13.4, 12.3, 12.34, 'metal', 0x8a8d8f);
}
