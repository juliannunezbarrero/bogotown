export const medidas = { ancho: 9.9, fondo: 19.6, alto: 10.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe8692a, NARP = 0xc9683f, BLA = 0xc3c7cc, GRIS = 0x8f939f;
  const PIED = 0x827b73, LAD = 0xb39d7c, MET = 0xa9adb0, OSC = 0x3b3d40;
  const JUNTA = 0x8e9398, VID = 0x4a5257;

  // ---------- main volume ----------
  caja(0.06, 9.84, 0, 9.4, 0.4, 19.54, 'concreto', 0xb5b1a8);
  // right party wall in brick, left party wall in plaster
  caja(9.7, 9.9, 0, 9.8, 0.4, 19.54, 'ladrillo', LAD);
  caja(0, 0.2, 0, 9.8, 0.4, 19.54, 'liso', 0xbfc1c2);
  caja(0.2, 9.7, 9.3, 9.8, 19.34, 19.54, 'concreto', 0xaaa69d);
  // copings
  caja(9.68, 9.9, 9.8, 9.86, 0.4, 19.54, 'metal', 0x77797b);
  caja(0, 0.22, 9.8, 9.86, 3.4, 19.54, 'metal', 0x77797b);
  caja(0.22, 9.68, 9.8, 9.86, 19.32, 19.54, 'metal', 0x77797b);

  // ---------- ground floor, front layer around the recess ----------
  caja(0, 2.5, 0, 2.75, 0, 0.4, 'liso', NAR);
  caja(9.35, 9.9, 0, 2.75, 0, 0.4, 'liso', NAR);
  caja(0, 9.9, 2.75, 3.95, 0, 0.4, 'liso', NAR);
  // stone plinth
  caja(0, 2.5, 0, 1.2, -0.04, 0.02, 'ladrillo', PIED);
  caja(9.35, 9.9, 0, 1.2, -0.04, 0.02, 'ladrillo', PIED);
  // back plane of the recess
  caja(2.5, 9.35, 0, 2.75, 0.36, 0.42, 'liso', NAR);
  caja(8.28, 8.5, 0, 1.2, 0.31, 0.38, 'ladrillo', PIED);

  // roller shutter
  caja(2.6, 5.95, 0, 2.68, 0.31, 0.37, 'metal', 0x9b9fa3);
  for (let i = 0; i < 22; i++) {
    const y = 0.08 + i * 0.118;
    caja(2.68, 5.87, y, y + 0.075, 0.285, 0.32, 'metal', 0xb6babd);
  }
  caja(2.56, 2.68, 0, 2.72, 0.26, 0.37, 'metal', MET);
  caja(5.87, 6.05, 0, 2.72, 0.26, 0.37, 'metal', MET);

  // double louvred door
  const puertaLamas = (a, b, h) => {
    caja(a, b, 0, h, 0.32, 0.37, 'metal', 0x6d7174);
    caja(a, a + 0.08, 0, h, 0.26, 0.33, 'metal', MET);
    caja(b - 0.08, b, 0, h, 0.26, 0.33, 'metal', MET);
    caja(a + 0.08, b - 0.08, h - 0.08, h, 0.26, 0.33, 'metal', MET);
    caja(a + 0.08, b - 0.08, 0.02, 0.14, 0.26, 0.33, 'metal', MET);
    const n = 21, paso = (h - 0.24) / n;
    for (let i = 0; i < n; i++) {
      const y = 0.15 + i * paso;
      caja(a + 0.08, b - 0.08, y, y + paso * 0.62, 0.28, 0.33, 'metal', 0xb0b4b7);
    }
  };
  puertaLamas(6.08, 7.17, 2.66);
  puertaLamas(7.19, 8.28, 2.66);
  caja(7.1, 7.14, 1.0, 1.3, 0.22, 0.27, 'metal', OSC);
  // small yellow warning plates
  pano('frente', 7.42, 7.64, 2.02, 2.22, 0.255, 'liso', 0xd9a02c);
  pano('frente', 7.86, 8.08, 2.02, 2.22, 0.255, 'liso', 0xd9a02c);

  // narrow glazed aluminium door
  caja(8.5, 9.33, 0, 2.48, 0.31, 0.37, 'metal', MET);
  ventana('frente', 8.53, 8.91, 0.06, 1.2, 0.31, {vidrio: 0x7d8583, marco: MET, grosor: 0.06, saliente: 0.04});
  ventana('frente', 8.92, 9.3, 0.06, 1.2, 0.31, {vidrio: 0x7d8583, marco: MET, grosor: 0.06, saliente: 0.04});
  ventana('frente', 8.53, 8.91, 1.2, 2.44, 0.31, {vidrio: 0x7d8583, marco: MET, grosor: 0.06, saliente: 0.04});
  ventana('frente', 8.92, 9.3, 1.2, 2.44, 0.31, {vidrio: 0x7d8583, marco: MET, grosor: 0.06, saliente: 0.04});

  // faint panel joints in the orange wall
  for (const x of [1.25, 3.7, 6.2, 8.6]) {
    pano('frente', x, x + 0.015, 2.76, 3.94, -0.006, 'liso', 0xbd5421);
  }

  // ---------- grey projecting band ----------
  caja(0, 9.9, 3.95, 4.75, -0.16, 0.4, 'liso', GRIS);
  caja(0, 9.9, 4.75, 4.79, -0.18, 0.4, 'metal', 0xa7abb3);
  for (let i = 1; i < 6; i++) {
    const x = i * 1.65;
    pano('frente', x, x + 0.015, 3.96, 4.74, -0.166, 'liso', 0x737782);
  }
  // floodlights under the band
  for (const x of [4.55, 7.8]) {
    caja(x + 0.08, x + 0.14, 3.86, 3.97, -0.1, 0.01, 'metal', OSC);
    caja(x, x + 0.22, 3.74, 3.88, -0.18, -0.04, 'metal', OSC);
  }

  // ---------- upper storey ----------
  const V0 = 1.0, V1 = 8.85, YA = 4.79, YB = 7.6, YC = 8.17;
  caja(0, V0, 4.75, YC, 0, 0.4, 'liso', BLA);
  caja(V1, 9.9, 4.75, YC, 0, 0.4, 'liso', BLA);
  caja(V0, V1, 4.75, YC, 0.16, 0.4, 'liso', 0x55595c);
  for (const y of [6.45]) {
    pano('frente', 0.01, V0, y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('frente', V1, 9.89, y, y + 0.02, -0.006, 'liso', JUNTA);
  }
  // small anchors on the right-hand panel
  for (const x of [9.2, 9.6]) for (const y of [6.85, 7.35]) {
    caja(x, x + 0.04, y, y + 0.04, -0.04, 0.01, 'metal', OSC);
  }
  // glazing: 6 bays x 2 panes
  rejilla(V0, V1, YA, YB, 6, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.16, {vidrio: VID, marco: 0x8d9396, grosor: 0.028, saliente: 0.04});
  }, {margenX: 0, margenY: 0});
  // louvre strip above the glass
  const paso = (V1 - V0) / 6;
  for (let i = 0; i < 6; i++) {
    const a = V0 + i * paso;
    for (let k = 0; k < 6; k++) {
      const y = YB + 0.05 + k * 0.086;
      caja(a + 0.04, a + paso - 0.04, y, y + 0.05, 0.07, 0.17, 'metal', 0xc6cacc);
    }
  }
  for (let i = 0; i <= 6; i++) {
    const x = Math.min(V1 - 0.05, Math.max(V0, V0 + i * paso - 0.025));
    caja(x, x + 0.05, YB, YC, 0.05, 0.17, 'metal', 0xaeb3b6);
  }
  caja(V0, V1, YB - 0.02, YB + 0.03, 0.05, 0.17, 'metal', 0xaeb3b6);

  // ---------- orange crown ----------
  caja(0, 9.9, YC, 10.5, -0.08, 0.4, 'liso', NARP);
  caja(0, 0.22, YC, 10.5, 0.4, 3.4, 'liso', NARP);
  for (let i = 1; i < 6; i++) {
    const x = i * 1.65;
    pano('frente', x, x + 0.018, YC + 0.01, 10.49, -0.086, 'liso', 0xa65230);
  }
  caja(0, 9.9, 10.5, 10.56, -0.1, 0.42, 'metal', 0x5b4a45);
  caja(0, 0.24, 10.5, 10.56, 0.42, 3.4, 'metal', 0x5b4a45);
  caja(0, 9.9, YC - 0.03, YC + 0.02, -0.09, 0.05, 'metal', 0x8b5a45);

  // ---------- roof ----------
  techo(0.2, 9.7, 0.4, 19.34, 9.42, 'metal', 0x92979a);
  for (let i = 1; i < 16; i++) {
    const x = 0.2 + i * 0.594;
    caja(x - 0.02, x + 0.02, 9.39, 9.47, 0.4, 19.34, 'metal', 0x84898c);
  }
  for (const z of [5, 9.5, 14]) {
    caja(2.0, 3.2, 9.39, 9.56, z, z + 2.2, 'vidrio', 0x9fb0b5);
    caja(6.7, 7.9, 9.39, 9.56, z, z + 2.2, 'vidrio', 0x9fb0b5);
  }

  // ---------- back facade (inferred) ----------
  for (const x of [1.2, 4.0, 6.8]) {
    ventana('fondo', x, x + 1.9, 5.6, 7.2, 19.54, {vidrio: VID, marco: 0x8d9396, grosor: 0.05, saliente: 0.04, nx: 2});
  }
  ventana('fondo', 5.6, 8.6, 1.3, 2.6, 19.54, {vidrio: VID, marco: 0x8d9396, grosor: 0.05, saliente: 0.04, nx: 3});
  caja(1.6, 2.6, 0, 2.2, 19.5, 19.58, 'metal', 0x74797c);
  caja(0.2, 9.7, 3.95, 4.1, 19.5, 19.58, 'concreto', 0x99958c);
}
