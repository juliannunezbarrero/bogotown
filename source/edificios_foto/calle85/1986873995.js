export const medidas = { ancho: 16.1, fondo: 22.5, alto: 14.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xbfb194, BANDA = 0xd0c7b1, PANEL = 0x77716a, OSC = 0x2b2a2a;
  const BLANCO = 0xdedcd5, VID = 0x5d6a70, MARCO = 0xcfcabd, GRIS = 0x8d8a83;
  const PB = 3.2, H = 2.85, TOP = 11.75;
  const XD = 15.9, ZF = 0.15;
  const piso = i => PB + i * H;

  // ---------- Main volumes ----------
  // recessed ground floor
  caja(4.7, XD, 0, PB, 0.6, 19.0, 'liso', 0xb5a88e);
  caja(4.1, 4.7, 0, PB, 0.6, 7.5, 'liso', 0xb5a88e);
  caja(0.25, 4.1, 0, PB, 1.4, 7.5, 'liso', 0xb5a88e);
  // upper floors
  caja(4.7, XD, PB, TOP, ZF, 19.0, 'liso', CREMA);
  caja(4.1, 4.7, PB, TOP, ZF, 7.5, 'liso', CREMA);
  caja(0.25, 4.1, PB, TOP, 1.1, 7.5, 'liso', CREMA);
  // projecting corner bay
  caja(11.6, XD, PB - 0.1, TOP + 0.1, -0.45, ZF, 'liso', CREMA);
  // low rear body
  caja(0.2, 14.0, 0, 6.05, 19.0, 22.35, 'liso', 0xb9ad95);
  caja(0.15, 14.05, 6.05, 6.25, 19.0, 22.42, 'concreto', GRIS);

  // ---------- Slab bands ----------
  for (let i = 0; i < 3; i++) {
    const y = piso(i);
    caja(4.1, 11.6, y - 0.12, y + 0.14, ZF - 0.08, ZF, 'liso', BANDA);
    caja(0.25, 4.1, y - 0.12, y + 0.14, 1.02, 1.1, 'liso', BANDA);
    caja(11.6, XD, y - 0.12, y + 0.14, -0.53, -0.45, 'liso', BANDA);
    caja(XD, XD + 0.06, y - 0.12, y + 0.14, -0.45, 19.0, 'liso', BANDA);
  }

  // ---------- Roof edge, thin overhanging slab ----------
  caja(4.0, 11.6, TOP, TOP + 0.28, -0.15, 7.55, 'concreto', BANDA);
  caja(0.22, 4.0, TOP, TOP + 0.28, 1.0, 7.55, 'concreto', BANDA);
  caja(11.45, 16.05, TOP + 0.1, TOP + 0.4, -0.75, 7.55, 'concreto', BANDA);
  caja(4.72, 16.05, TOP, TOP + 0.28, 7.55, 19.05, 'concreto', BANDA);
  techo(4.3, 11.3, 0.3, 7.4, TOP + 0.3, 'concreto', 0x8b8780);
  techo(0.5, 4.0, 1.3, 7.4, TOP + 0.3, 'concreto', 0x8b8780);
  techo(11.7, 15.8, -0.5, 7.4, TOP + 0.42, 'concreto', 0x8b8780);
  techo(4.95, 15.8, 7.7, 18.8, TOP + 0.3, 'concreto', 0x8b8780);

  // ---------- Main facade windows ----------
  for (let i = 0; i < 3; i++) {
    const y = piso(i), a = y + 0.95, b = y + 2.4;
    // recessed left wing: wide window
    ventana('frente', 1.0, 3.5, a, b, 1.1, {vidrio: VID, marco: MARCO, nx: 3});
    // central run: narrow, medium, medium, medium
    ventana('frente', 4.9, 5.65, a + 0.25, b, ZF, {vidrio: VID, marco: MARCO});
    ventana('frente', 5.95, 7.1, a, b, ZF, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 7.45, 8.75, a, b, ZF, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 9.5, 10.8, a, b, ZF, {vidrio: VID, marco: MARCO, nx: 2});
    caja(0.9, 3.6, a - 0.1, a, 1.0, 1.1, 'liso', BANDA);
    caja(4.8, 10.9, a - 0.1, a, ZF - 0.1, ZF, 'liso', BANDA);
    // corner bay: almost full-width window
    ventana('frente', 11.85, 15.65, y + 0.8, y + 2.5, -0.45,
      {vidrio: VID, marco: 0xd8d3c6, grosor: 0.1, saliente: 0.08, nx: 5});
    pano('frente', 11.85, 15.65, y + 0.2, y + 0.72, -0.462, 'liso', 0xa99c82);
  }

  // ---------- Right side facade: three vertical window strips ----------
  const tiras = [[4.4, 6.9], [10.6, 13.0], [14.8, 17.2]];
  for (const [z0, z1] of tiras) {
    for (let i = 0; i < 3; i++) {
      const y = piso(i);
      caja(XD, XD + 0.05, y + 0.14, y + 0.95, z0, z1, 'liso', PANEL);
      ventana('der', z0, z1, y + 0.95, y + 2.45, XD, {vidrio: VID, marco: 0x9b968b, saliente: 0.08, nx: 3});
    }
    caja(XD, XD + 0.13, PB + 0.14, TOP, z0 - 0.12, z0, 'liso', BANDA);
    caja(XD, XD + 0.13, PB + 0.14, TOP, z1, z1 + 0.12, 'liso', BANDA);
  }

  // ---------- Front ground floor ----------
  // left wing shopfront
  pano('frente', 0.3, 4.05, 0, PB - 0.1, 1.385, 'liso', OSC);
  ventana('frente', 0.45, 3.9, 0.3, 2.65, 1.38, {vidrio: 0x2f383c, marco: 0x3a3a3a, nx: 3});
  // central shopfront
  pano('frente', 4.2, 11.4, 0, PB - 0.1, 0.585, 'liso', OSC);
  ventana('frente', 4.5, 6.9, 0.3, 2.6, 0.58, {vidrio: 0x2f383c, marco: 0x3a3a3a, nx: 2});
  ventana('frente', 7.2, 8.4, 0.03, 2.6, 0.58, {vidrio: 0x37444a, marco: 0x55514b, nx: 2});
  ventana('frente', 8.7, 11.1, 0.3, 2.6, 0.58, {vidrio: 0x2f383c, marco: 0x3a3a3a, nx: 2});
  // white columns
  caja(4.1, 4.4, 0, PB, 0.17, 0.6, 'liso', BLANCO);
  caja(7.0, 7.17, 0, PB, 0.3, 0.6, 'liso', BLANCO);
  caja(11.35, 11.7, 0, PB, 0.17, 0.6, 'liso', BLANCO);
  caja(15.55, XD, 0, PB, 0.17, 0.6, 'liso', BLANCO);
  // dark corner wall with white circular motifs
  pano('frente', 11.7, 15.55, 0, PB - 0.1, 0.585, 'liso', 0x353433);
  const discoF = (cx, cy, r) => {
    const z = 0.57, n = 8;
    for (let k = 0; k < n; k += 2) {
      const p = j => [cx + r * Math.cos(j * 2 * Math.PI / n), cy + r * Math.sin(j * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', 0xd6d3ca);
    }
  };
  discoF(12.3, 1.9, 0.22);
  discoF(13.0, 1.2, 0.28);
  discoF(13.6, 2.2, 0.17);
  discoF(14.3, 1.5, 0.25);
  discoF(15.0, 2.1, 0.2);

  // ---------- Side ground floor ----------
  caja(XD, XD + 0.04, 0, PB - 0.12, 0.6, 5.6, 'liso', 0x3a3937);
  ventana('der', 1.2, 4.8, 0.9, 2.5, XD + 0.04, {vidrio: 0x2f383c, marco: 0x55514b, nx: 3});
  ventana('der', 6.1, 7.2, 0.03, 2.4, XD, {vidrio: 0x37444a, marco: 0x6a665f});
  // long white garage doors
  for (let g = 0; g < 3; g++) {
    const z0 = 7.7 + g * 3.65, z1 = z0 + 3.45;
    caja(XD, XD + 0.05, 0, 2.7, z0, z1, 'liso', BLANCO);
    for (let k = 1; k < 9; k++)
      pano('der', z0 + 0.05, z1 - 0.05, k * 0.3 - 0.015, k * 0.3 + 0.015, XD + 0.06, 'liso', 0xb3b1aa);
    for (let k = 1; k < 6; k++)
      pano('der', z0 + k * 0.575 - 0.015, z0 + k * 0.575 + 0.015, 0.05, 2.65, XD + 0.063, 'liso', 0xb9b7b0);
  }

  // ---------- Courtyard and rear windows ----------
  for (let i = 0; i < 3; i++) {
    const y = piso(i);
    ventana('izq', 9.0, 10.6, y + 0.95, y + 2.3, 4.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 12.4, 14.0, y + 0.95, y + 2.3, 4.7, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 1.2, 3.2, y + 0.95, y + 2.3, 7.5, {vidrio: VID, marco: MARCO, nx: 2});
    if (i > 0) {
      for (let k = 0; k < 3; k++) {
        const x = 5.8 + k * 3.4;
        ventana('fondo', x, x + 2.0, y + 0.95, y + 2.3, 19.0, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
  }
  rejilla(0.8, 13.4, 0.4, 5.9, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0 + 0.7, y1 - 0.45, 22.35, {vidrio: VID, marco: MARCO, nx: 2});
  });

  // ---------- Rooftop: white box with three blue tanks ----------
  const YB = 13.2;
  caja(9.6, 15.3, TOP + 0.2, YB, 9.2, 15.4, 'liso', BLANCO);
  caja(9.5, 15.4, YB, YB + 0.1, 9.1, 15.5, 'concreto', 0xc9c6be);
  pano('izq', 11.4, 12.3, TOP + 0.28, YB - 0.05, 9.58, 'metal', 0x6d6c68);
  const tanque = (cx, cz) => {
    const n = 12, r = 0.72, y0 = YB + 0.1, y1 = y0 + 1.1, y2 = y1 + 0.22, r2 = 0.35;
    const p = (j, rad, y) => [cx + rad * Math.cos(j * 2 * Math.PI / n), y, cz + rad * Math.sin(j * 2 * Math.PI / n)];
    for (let k = 0; k < n; k++) {
      cuad(p(k, r, y0), p(k + 1, r, y0), p(k + 1, r, y1), p(k, r, y1), 'liso', k % 2 ? 0x2650b4 : 0x2249a6);
      cuad(p(k, r, y1), p(k + 1, r, y1), p(k + 1, r2, y2), p(k, r2, y2), 'liso', 0x2f5cc4);
    }
    caja(cx - 0.3, cx + 0.3, y2 - 0.08, y2 + 0.08, cz - 0.3, cz + 0.3, 'liso', 0x1d3f94);
  };
  tanque(14.4, 10.2);
  tanque(14.4, 12.2);
  tanque(14.4, 14.2);
}
