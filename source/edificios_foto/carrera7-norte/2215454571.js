export const medidas = { ancho: 13.5, fondo: 15.8, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdddf, BL2 = 0xe6e7e8, SUC = 0xb9b9b7, GRIS = 0x8b8883, HIE = 0x8d9193;
  const ZF = 0.3, ZM = 3.8, HM = 6.9;
  const HT = 7.5, YA = 7.55, YC = 7.9; // set-back wall top, eave and ridge

  // ---------- main masses ----------
  caja(0, 10.7, 0, HM, ZM, 8.8, 'concreto', BL);
  caja(10.2, 10.7, HM, 7.4, ZM, 4.9, 'concreto', BL2);
  caja(0, 10.7, HM, HT, 4.9, 8.8, 'concreto', GRIS);
  caja(10.7, 13.5, 0, HT, 5.0, 8.8, 'concreto', 0xb5b2ac);
  caja(6.65, 13.5, 0, 7.2, 8.8, 15.65, 'ladrillo', 0xa8745a);

  // ---------- corrugated roofs ----------
  inclinado(0, 13.5, YA, 4.6, YC, 8.8, 'metal', 0x85837e);
  inclinado(6.65, 13.5, YC, 8.8, 7.25, 15.65, 'metal', 0x85837e);
  caja(0, 13.5, YA - 0.08, YA, 4.6, 5.02, 'metal', 0x77736d);
  for (const x of [0.01, 13.49]) {
    cuad([x, HT, 5], [x, HT, 8.8], [x, YC, 8.8], [x, 7.58, 5], 'liso', GRIS);
  }
  for (const x of [6.66, 13.49]) {
    cuad([x, 7.2, 8.8], [x, 7.2, 15.65], [x, 7.25, 15.65], [x, YC, 8.8], 'liso', GRIS);
  }
  cuad([0, HT, 8.79], [6.65, HT, 8.79], [6.65, YC, 8.79], [0, YC, 8.79], 'liso', GRIS);
  for (let x = 0.15; x < 13.4; x += 0.3) {
    inclinado(x, x + 0.09, YA + 0.03, 4.6, YC + 0.03, 8.8, 'metal', 0xa09d97);
    if (x > 6.7) inclinado(x, x + 0.09, YC + 0.03, 8.8, 7.28, 15.65, 'metal', 0xa09d97);
  }

  // ---------- low street wall with its ramped step ----------
  caja(4, 9.9, 0, 3.1, ZF, 0.55, 'concreto', BL);
  caja(9.9, 12.2, 0, 4.2, ZF, 0.55, 'concreto', BL);
  caja(12.2, 12.8, 0, 5.1, ZF, 0.6, 'concreto', BL2);
  const perfil = [[8.2, 3.1], [9.05, 3.6], [9.2, 3.78], [9.65, 4.14], [9.9, 4.2]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    for (const z of [ZF, 0.55]) {
      cuad([xa, 3.08, z], [xb, 3.08, z], [xb, yb, z], [xa, ya, z], 'concreto', BL);
    }
    cuad([xa, ya, ZF], [xb, yb, ZF], [xb, yb, 0.55], [xa, ya, 0.55], 'concreto', BL2);
  }
  // slightly battered right end
  cuad([12.8, 0, ZF], [12.95, 0, ZF], [12.83, 5.1, ZF], [12.8, 5.1, ZF], 'concreto', BL2);
  cuad([12.95, 0, ZF], [12.95, 0, 0.6], [12.83, 5.1, 0.6], [12.83, 5.1, ZF], 'concreto', SUC);
  // damp stains at the base and drains
  pano('frente', 4, 11.5, 0, 0.12, ZF - 0.01, 'concreto', 0x9b9b91);
  pano('frente', 10.2, 11.4, 0.12, 0.5, ZF - 0.01, 'concreto', 0xc3c3bb);
  caja(6.78, 6.92, 0.68, 0.82, ZF - 0.02, ZF, 'liso', 0x3a3a30);

  // meter niche with white grille, bottom right
  pano('frente', 11.65, 12.55, 0.08, 0.95, ZF - 0.012, 'liso', 0x45433f);
  caja(11.95, 12.25, 0.3, 0.7, ZF - 0.05, ZF, 'metal', 0x8c8a84);
  for (let i = 0; i <= 6; i++) {
    const x = 11.65 + i * 0.145;
    caja(x, x + 0.025, 0.08, 0.95, ZF - 0.09, ZF, 'metal', 0xdadada);
  }
  for (let j = 0; j <= 4; j++) {
    const y = 0.08 + j * 0.211;
    caja(11.65, 12.545, y, y + 0.025, ZF - 0.095, ZF, 'metal', 0xdadada);
  }

  // ---------- stairs behind the street wall ----------
  for (let i = 0; i < 20; i++) {
    const x = 4 + i * 0.295;
    caja(x, x + 0.295, 0, 0.19 * (i + 1), 0.55, ZM, 'concreto', 0x8d8f7c);
  }
  caja(9.9, 12.2, 0, 3.8, 0.55, ZM, 'concreto', 0x85876f);
  for (let i = 0; i < 5; i++) {
    caja(10.7, 12.2, 3.8, 3.8 + 0.18 * (i + 1), 1.5 + i * 0.32, ZM, 'concreto', i % 2 ? 0x74775a : 0x7f8266);
  }
  caja(9.9, 10.7, 3.8, 4.2, 3.3, ZM, 'concreto', BL);
  caja(10.7, 12.2, 0, 4.7, ZM, 5, 'concreto', 0xa5a49c);

  // sloping side wall of the stair
  caja(12.2, 12.45, 0, 5.1, 0.6, 5, 'concreto', BL);
  for (const x of [12.2, 12.45]) {
    cuad([x, 5.08, 0.6], [x, 5.08, 3.8], [x, 6.8, 3.8], [x, 5.12, 0.6], 'concreto', BL);
  }
  cuad([12.2, 5.12, 0.6], [12.45, 5.12, 0.6], [12.45, 6.8, 3.8], [12.2, 6.8, 3.8], 'concreto', 0x77705c);
  caja(12.2, 12.45, 5.1, 6.8, 3.8, 5, 'concreto', BL);
  // white handrail
  cuad([12.15, 4.45, 0.7], [12.15, 5.6, 3.6], [12.15, 5.68, 3.6], [12.15, 4.53, 0.7], 'metal', 0xeeeeee);
  cuad([12.15, 4.53, 0.7], [12.15, 5.68, 3.6], [12.2, 5.68, 3.6], [12.2, 4.53, 0.7], 'metal', 0xeeeeee);

  // ---------- chain-link gate and glazed entrance behind it ----------
  ventana('frente', 10.76, 11.37, 4.74, 6.98, 5, {vidrio: 0x6f8fa3, marco: 0x9aa0a2, grosor: 0.04, ny: 2});
  ventana('frente', 11.4, 12.14, 6.22, 6.98, 5, {vidrio: 0x6f8fa3, marco: 0x9aa0a2, grosor: 0.04});
  caja(11.4, 12.1, 4.7, 6.2, 4.9, 5, 'liso', 0xd5d6d3);
  ventana('frente', 11.4, 12.1, 4.72, 6.2, 4.9, {vidrio: 0xd0d6d8, marco: 0xd5d6d3, grosor: 0.05, saliente: 0.03});
  caja(11.45, 11.75, 4.7, 5.15, 4.5, 4.8, 'metal', 0x2d5593);
  const gz0 = 3.84, gz1 = 3.89;
  caja(10.7, 10.76, 4.7, 7.15, gz0, gz1, 'metal', HIE);
  caja(12.14, 12.2, 4.7, 7.3, gz0, gz1, 'metal', HIE);
  for (const y of [4.72, 5.85, 7.05]) caja(10.7, 12.2, y, y + 0.05, gz0, gz1, 'metal', HIE);
  for (let i = 0; i < 9; i++) {
    const a = 10.76 + i * 0.153, m = 0.012;
    // crossing diagonals, clipped to the leaf
    const largo = Math.min(1.38, 12.14 - a), izqL = Math.min(1.38, a - 10.76 + 0.153);
    cuad([a, 4.75, 3.86], [a + m, 4.75, 3.86], [a + largo, 4.75 + largo * 1.65, 3.86], [a + largo - m, 4.75 + largo * 1.65, 3.86], 'metal', 0x9ea3a4);
    cuad([a + 0.153, 4.75, 3.87], [a + 0.153 - m, 4.75, 3.87], [a + 0.153 - izqL, 4.75 + izqL * 1.65, 3.87], [a + 0.153 - izqL + m, 4.75 + izqL * 1.65, 3.87], 'metal', 0x9ea3a4);
    cuad([a, 7.05, 3.865], [a + m, 7.05, 3.865], [a + largo, 7.05 - largo * 1.65, 3.865], [a + largo - m, 7.05 - largo * 1.65, 3.865], 'metal', 0x9ea3a4);
  }

  // ---------- upper wall details ----------
  aviso('frente', 7.8, 8.5, 6.2, 6.68, ZM - 0.03, 'CARRERA 7A N° 193-50', {fondo: 0xd2d1b0, tinta: 0x22251f});
  caja(7.8, 8.5, 6.2, 6.68, ZM - 0.02, ZM, 'liso', 0xc6c5a4);
  // white drain pipe
  caja(3.32, 3.44, 2.9, 5.2, ZM - 0.12, ZM, 'liso', 0xd9dadb);
  caja(3.32, 3.56, 5.1, 5.22, ZM - 0.12, ZM, 'liso', 0xd9dadb);
  // wall holes and small lamp
  caja(6.87, 7.0, 3.85, 3.98, ZM - 0.02, ZM, 'liso', 0x292827);
  caja(1.45, 1.57, 3.8, 3.92, ZM - 0.02, ZM, 'liso', 0x3c3a37);
  caja(1.95, 2.13, 5.38, 5.5, ZM - 0.14, ZM, 'liso', 0xc9c9c7);
  // electricity meter in white cage
  caja(9.22, 9.82, 4.02, 4.98, ZM - 0.12, ZM, 'metal', 0xc9c8bd);
  ventana('frente', 9.34, 9.7, 4.6, 4.9, ZM - 0.12, {vidrio: 0x45525c, marco: 0xb5b4aa, grosor: 0.03, saliente: 0.02, nx: 2, ny: 2});
  for (let i = 0; i <= 8; i++) {
    const x = 8.85 + i * 0.165;
    caja(x, x + 0.025, 3.95, 5.2, ZM - 0.25, ZM - 0.225, 'metal', 0xeeeeee);
  }
  for (let j = 0; j <= 5; j++) {
    const y = 3.95 + j * 0.245;
    caja(8.85, 10.195, y, y + 0.025, ZM - 0.25, ZM - 0.225, 'metal', 0xeeeeee);
  }
  for (const x of [8.85, 10.17]) for (const y of [3.95, 5.175]) {
    caja(x, x + 0.025, y, y + 0.025, ZM - 0.25, ZM, 'metal', 0xeeeeee);
  }

  // inferred clerestory band in the set-back grey wall, behind the fence
  for (let i = 0; i < 4; i++) {
    const x = 0.15 + i * 2.5;
    ventana('frente', x, x + 2.4, 6.92, 7.46, 4.9, {vidrio: 0x6d7475, marco: 0x8b8883, grosor: 0.03, saliente: 0.04, nx: 4});
  }

  // ---------- ornamental fence on the wall ----------
  baranda('frente', 0.03, 10.2, HM, 3.92, {alto: 1.1, color: HIE, cada: 0.17});
  baranda('izq', 3.92, 8.75, HM, 0.06, {alto: 1.1, color: HIE, cada: 0.17});
  caja(0.03, 10.2, 7.3, 7.33, 3.9, 3.94, 'metal', HIE);
  caja(0.04, 0.08, 7.3, 7.33, 3.92, 8.75, 'metal', HIE);
  for (let i = 0; i < 29; i++) {
    const cx = 0.25 + i * 0.34, cy = 7.42, r = 0.1, g = 0.075;
    for (let k = 0; k < 7; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 4, b = a + Math.PI / 4;
      const s = i % 2 ? 1 : -1;
      cuad([cx + s * r * Math.cos(a), cy + r * Math.sin(a), 3.89],
           [cx + s * r * Math.cos(b), cy + r * Math.sin(b), 3.89],
           [cx + s * g * Math.cos(b), cy + g * Math.sin(b), 3.89],
           [cx + s * g * Math.cos(a), cy + g * Math.sin(a), 3.89], 'metal', 0xb9bcbc);
    }
    caja(cx - 0.02, cx + 0.02, 7.3, 7.35, 3.88, 3.92, 'metal', 0xb9bcbc);
  }
  // tall service post beside the gate
  caja(9.98, 10.05, HM, 8.85, 3.95, 4.02, 'metal', 0xb4b7b8);
  caja(9.75, 10.0, 7.72, 7.8, 3.9, 4.0, 'liso', 0xe4e4e4);

  // ---------- Y-shaped barbed-wire posts ----------
  const yz = 8.0, postes = [0.4, 3.1, 5.8, 8.5, 11.2];
  for (const x of postes) {
    caja(x - 0.03, x + 0.03, 7.5, 8.5, yz - 0.03, yz + 0.03, 'metal', 0x9c8f77);
    for (const s of [-1, 1]) {
      cuad([x - 0.03, 8.46, yz], [x + 0.03, 8.46, yz], [x + s * 0.3 + 0.03, 8.88, yz], [x + s * 0.3 - 0.03, 8.88, yz], 'metal', 0x9c8f77);
    }
  }
  for (const y of [7.95, 8.2, 8.44, 8.65]) {
    caja(0.2, 11.4, y, y + 0.012, yz - 0.006, yz + 0.006, 'metal', 0x5d5b57);
  }

  // ---------- corrugated metal strip at the right end ----------
  caja(12.45, 12.95, 0, 6.3, 1.3, 5, 'liso', 0x4b443b);
  for (let j = 0; j < 9; j++) {
    caja(12.47, 12.95, 3.95 + j * 0.26, 4.15 + j * 0.26, 1.24, 1.3, 'liso', j % 2 ? 0x81796b : 0x6d665a);
  }
  caja(12.95, 13.5, 0, 3.9, 0.9, 5, 'metal', 0x7e868d);
  caja(12.95, 13.5, 3.9, 6.6, 0.75, 5, 'metal', 0x77756f);
  caja(12.8, 12.95, 0, 3.9, 0.85, 1.35, 'liso', 0x6f675a);
  for (let i = 0; i < 5; i++) {
    const x = 12.98 + i * 0.105;
    caja(x, x + 0.045, 0, 3.88, 0.86, 0.9, 'metal', 0x929aa1);
  }
  for (let j = 0; j < 18; j++) {
    const y = 3.95 + j * 0.145;
    caja(12.95, 13.5, y, y + 0.06, 0.71, 0.75, 'metal', 0x908e87);
  }
  inclinado(12.4, 13.5, 6.62, 0.5, 6.95, 5, 'metal', 0x6d625a);
  caja(12.4, 13.5, 6.56, 6.63, 0.5, 0.8, 'metal', 0x625850);
  cuad([13.49, 6.6, 0.75], [13.49, 6.6, 5], [13.49, 6.95, 5], [13.49, 6.64, 0.75], 'metal', 0x77756f);

  // ---------- inferred rear and inner side ----------
  rejilla(7.2, 13.0, 0.6, 6.6, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.8, y1 - 0.7, 15.65, {vidrio: 0x56646c, marco: 0xc8c8c4, nx: 2});
  });
  for (const y of [0, 3.3, 6.95]) {
    caja(6.65, 13.5, y, y + 0.22, 15.63, 15.69, 'concreto', 0xa39e94);
  }
  ventana('izq', 10.4, 11.8, 4.4, 5.7, 6.65, {vidrio: 0x56646c, marco: 0xc8c8c4, nx: 2});
  ventana('fondo', 1.8, 3.2, 4.4, 5.7, 8.8, {vidrio: 0x56646c, marco: 0xc8c8c4, nx: 2});
}
