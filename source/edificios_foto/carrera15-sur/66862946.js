export const medidas = { ancho: 9.8, fondo: 11.5, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x77716d, GRIS_CLARO = 0x8d8987, OSC = 0x2b292b, NEGRO = 0x1d1c1f;
  const LAMA = 0x5b5b5f, LAMA_OSC = 0x38373b, MEDIANERA = 0xb5b3af, VID = 0x5d6c6c, MARCO = 0x9a9b9b;

  // ---------- main volumes ----------
  caja(0, 9.8, 0, 3.0, 0.5, 11.5, 'concreto', GRIS_CLARO);
  caja(0, 9.8, 3.0, 6.4, 0, 11.5, 'concreto', GRIS);
  // projecting glazed box, right three quarters
  caja(2.5, 9.8, 3.3, 6.0, -0.6, 0, 'concreto', GRIS);
  // light rendered party walls
  pano('izq', 0.5, 11.5, 0, 6.4, 0, 'liso', MEDIANERA);
  pano('der', 0.5, 11.5, 0, 6.4, 9.8, 'liso', MEDIANERA);

  // ---------- ground floor: piers and lintel ----------
  const piers = [[0, 0.3], [2.3, 2.55], [3.6, 3.85], [5.65, 5.95], [9.55, 9.8]];
  for (const q of piers) caja(q[0], q[1], 0, 3.0, 0, 0.5, 'liso', OSC);
  caja(0.3, 9.55, 2.72, 3.0, 0.02, 0.5, 'metal', NEGRO);

  // roller shutters with real slats
  function persiana(a0, a1, color, y1) {
    caja(a0, a1, 0, y1, 0.2, 0.5, 'metal', NEGRO);
    const n = 20, h = (y1 - 0.1) / n;
    for (let i = 0; i < n; i++) {
      const y = 0.06 + i * h;
      caja(a0 + 0.05, a1 - 0.05, y, y + h * 0.66, 0.15, 0.2, 'metal', color);
    }
    caja(a0, a0 + 0.05, 0, y1, 0.11, 0.2, 'metal', OSC);
    caja(a1 - 0.05, a1, 0, y1, 0.11, 0.2, 'metal', OSC);
  }
  persiana(0.3, 1.02, LAMA, 2.72);
  persiana(1.02, 2.3, LAMA, 2.72);
  persiana(2.55, 3.6, LAMA, 2.72);
  persiana(3.85, 4.42, LAMA, 2.72);
  persiana(5.95, 7.12, LAMA_OSC, 2.72);
  persiana(7.12, 7.95, LAMA_OSC, 2.72);
  persiana(7.95, 8.75, 0x302f33, 2.72);
  persiana(8.75, 9.55, 0x302f33, 2.72);

  // recessed entrance: glass over a solid lower panel
  ventana('frente', 4.42, 5.65, 1.1, 2.72, 0.5, {vidrio: 0x59605f, marco: NEGRO, grosor: 0.07});
  caja(4.42, 5.65, 0, 1.1, 0.42, 0.5, 'metal', 0x65615e);
  caja(4.42, 5.65, 1.08, 1.15, 0.38, 0.5, 'metal', NEGRO);
  caja(5.52, 5.58, 0.9, 1.6, 0.36, 0.42, 'metal', 0xa5a5a5);

  // small traffic sign on the garage shutter
  pano('frente', 7.35, 7.7, 1.55, 1.9, 0.14, 'liso', 0x8a3b38);
  pano('frente', 7.41, 7.64, 1.61, 1.84, 0.13, 'liso', 0xb9b0aa);

  // graffiti strokes on the right hand pier
  for (let i = 0; i < 6; i++) {
    const y = 0.7 + i * 0.27, s = i % 2 ? 0.1 : 0;
    cuad([9.59 + s, y, -0.01], [9.63 + s, y, -0.01], [9.72 - s, y + 0.2, -0.01], [9.68 - s, y + 0.2, -0.01], 'liso', 0xa8a6a4);
  }

  // ---------- dark sign band ----------
  caja(0, 9.8, 3.0, 3.3, -0.62, 0, 'metal', OSC);
  caja(0, 9.8, 2.94, 3.0, -0.66, 0.02, 'metal', NEGRO);
  aviso('frente', 1.3, 2.15, 3.03, 3.27, -0.64, 'LC 201', {fondo: OSC, tinta: 0xd0cdc8});
  aviso('frente', 5.5, 6.4, 3.03, 3.27, -0.64, '75-53', {fondo: OSC, tinta: 0xe0ddd8});

  // ---------- first floor, recessed left bay ----------
  caja(0, 0.35, 3.3, 6.0, -0.12, 0, 'liso', OSC);
  ventana('frente', 0.35, 2.45, 3.4, 5.55, 0, {vidrio: 0x46524f, marco: OSC, grosor: 0.06, nx: 3});
  caja(0.35, 2.5, 5.55, 6.0, -0.06, 0, 'metal', NEGRO);
  for (let i = 0; i < 4; i++) caja(0.35, 2.5, 5.58 + i * 0.105, 5.64 + i * 0.105, -0.11, -0.06, 'metal', 0x454246);

  // ---------- first floor, projecting shop window ----------
  const zs = -0.6;
  const cortes = [2.8, 4.1, 5.45, 6.8, 8.1, 9.5];
  for (let i = 0; i < cortes.length - 1; i++) {
    ventana('frente', cortes[i], cortes[i + 1], 3.5, 5.58, zs, {vidrio: VID, marco: MARCO, grosor: 0.03, saliente: 0.03});
  }
  // additional joints of the sliding panes
  for (const x of [6.98, 9.25]) caja(x, x + 0.04, 3.5, 5.58, zs - 0.03, zs, 'metal', MARCO);
  // projecting grey surround
  caja(2.5, 2.8, 3.3, 6.0, -0.78, zs, 'liso', GRIS_CLARO);
  caja(9.5, 9.8, 3.3, 6.0, -0.78, zs, 'liso', 0x6d696a);
  caja(2.8, 9.5, 3.3, 3.5, -0.78, zs, 'liso', GRIS_CLARO);
  // dark louvre above the glass
  caja(2.8, 9.5, 5.58, 6.0, -0.65, zs, 'metal', NEGRO);
  for (let i = 0; i < 4; i++) caja(2.8, 9.5, 5.6 + i * 0.1, 5.66 + i * 0.1, -0.72, -0.65, 'metal', 0x48454a);

  // ---------- solid terrace parapet, stepped in plan ----------
  caja(0, 2.5, 6.0, 7.35, -0.2, 0.05, 'concreto', GRIS);
  caja(2.5, 9.8, 6.0, 7.4, -0.8, -0.55, 'concreto', GRIS);
  caja(2.5, 2.75, 6.0, 7.4, -0.55, 0.05, 'concreto', GRIS);
  caja(9.55, 9.8, 6.0, 7.4, -0.55, 0.05, 'concreto', GRIS);
  caja(2.75, 9.55, 6.0, 6.4, -0.55, 0, 'concreto', GRIS);
  caja(0, 2.5, 7.35, 7.4, -0.23, 0.08, 'liso', GRIS_CLARO);
  caja(2.5, 9.8, 7.4, 7.45, -0.83, -0.52, 'liso', GRIS_CLARO);
  // side parapets
  caja(0, 0.18, 6.4, 7.35, 0.05, 1.8, 'concreto', GRIS);
  caja(9.62, 9.8, 6.4, 7.4, 0.05, 1.8, 'concreto', GRIS);
  // raking wall rising to the penthouse on the left
  cuad([0.18, 7.35, 0.3], [0.18, 7.35, 1.8], [0.18, 8.5, 1.8], [0.18, 8.0, 0.9], 'liso', GRIS);
  techo(0.18, 9.62, 0.05, 1.8, 6.41, 'concreto', 0x6d6965);

  // parapet spotlights
  for (const q of [[0.95, -0.2], [4.2, -0.8], [8.3, -0.8]]) {
    caja(q[0], q[0] + 0.14, 6.72, 6.84, q[1] - 0.12, q[1], 'metal', NEGRO);
    pano('frente', q[0] + 0.03, q[0] + 0.11, 6.74, 6.82, q[1] - 0.13, 'liso', 0xe8d9b0);
  }

  // ---------- set back top storey ----------
  caja(0, 9.8, 6.4, 8.75, 1.8, 11.5, 'concreto', GRIS_CLARO);
  pano('izq', 1.8, 11.5, 6.4, 8.75, 0, 'liso', MEDIANERA);
  pano('der', 1.8, 11.5, 6.4, 8.75, 9.8, 'liso', MEDIANERA);
  const altas = [[0.6, 2.0], [2.2, 3.6], [4.6, 6.8], [7.05, 9.25]];
  for (const q of altas) {
    ventana('frente', q[0], q[1], 6.75, 8.15, 1.8, {vidrio: 0x454c50, marco: 0x4b484a, grosor: 0.07, nx: 2});
  }
  caja(0.2, 9.6, 8.3, 8.38, 1.72, 1.8, 'liso', 0x5e5b5b);
  // roof slab with pale blue-green metal edge
  caja(0, 9.8, 8.75, 8.87, 1.5, 11.5, 'metal', 0x7f9698);
  techo(0.15, 9.65, 1.65, 11.35, 8.88, 'concreto', 0x8b8984);
  // square flue in front of the top storey
  caja(3.9, 4.18, 6.4, 9.38, 1.24, 1.5, 'metal', 0x4a4546);
  caja(3.86, 4.22, 9.38, 9.45, 1.2, 1.54, 'metal', 0x3a3638);
  caja(3.96, 4.12, 8.0, 8.1, 1.5, 1.8, 'metal', 0x4a4546);
  // roof hatch
  caja(6.6, 8.0, 8.87, 9.2, 7.6, 9.0, 'concreto', GRIS_CLARO);
  techo(6.7, 7.9, 7.7, 8.9, 9.21, 'metal', 0x9a9c9c);

  // ---------- back facade ----------
  rejilla(0.6, 9.2, 3.4, 8.6, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.4, 11.5, {vidrio: 0x56636a, marco: 0x4b484a, nx: 2});
  }, {margenX: 0.3, margenY: 0.1});
  pano('fondo', 1.0, 2.0, 0, 2.2, 11.52, 'metal', 0x4a4848);
  ventana('fondo', 3.4, 5.4, 1.0, 2.3, 11.5, {vidrio: 0x56636a, marco: 0x4b484a, nx: 2});
  ventana('fondo', 6.4, 8.4, 1.0, 2.3, 11.5, {vidrio: 0x56636a, marco: 0x4b484a, nx: 2});
}
