export const medidas = { ancho: 12.1, fondo: 24.7, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.1;
  const BLANCO = 0xd6d4cc, JUNTA = 0xb9b7af, NEGRO = 0x1d1c1d, OSCURO = 0x2d2a29;
  const TEJA = 0x85878a, GRIS = 0x9b9c9b, LAD = 0x8f5542, LAD2 = 0x74412f;
  const VID = 0x27313a, VERDE = 0x4d6a2c;
  const ZF = 5, ZR = 0.85;

  // ---------- front yard ----------
  caja(0, W, 0, 0.06, 0, ZF, 'concreto', 0x8f8c85);

  // ---------- main single-storey house ----------
  caja(0, W, 0, 3.0, ZF, 17, 'liso', BLANCO);
  // eaves: soffit and dark fascia
  caja(0, W, 2.8, 2.96, 4.3, ZF, 'liso', 0x4a4644);
  caja(0, W, 2.72, 3.0, 4.2, 4.3, 'liso', OSCURO);
  caja(0, W, 2.98, 3.05, 4.15, 4.3, 'metal', 0xc3c5c5);
  // low pitched grey roof
  inclinado(0, W, 3.02, 4.2, 3.65, 10.5, 'concreto', TEJA);
  inclinado(0, W, 3.65, 10.5, 3.2, 17, 'concreto', TEJA);
  for (const x of [0, W]) {
    cuad([x, 3.0, 4.2], [x, 3.0, 17], [x, 3.2, 17], [x, 3.65, 10.5], 'liso', BLANCO);
  }
  // roof sheet ribs
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    inclinado(x - 0.03, x + 0.03, 3.04, 4.2, 3.67, 10.5, 'metal', 0x6d6f72);
    inclinado(x - 0.03, x + 0.03, 3.67, 10.5, 3.22, 17, 'metal', 0x6d6f72);
  }
  caja(0, W, 3.6, 3.7, 10.4, 10.6, 'concreto', 0x74767a);

  // ---------- white brick piers ----------
  const pilares = [[0, 1.3], [5.3, 7.2], [10.5, W]];
  for (const [a, b] of pilares) {
    caja(a, b, 0.06, 2.8, 4.8, ZF, 'ladrillo', BLANCO);
    for (let y = 0.3; y < 2.75; y += 0.25) {
      pano('frente', a, b, y, y + 0.018, 4.79, 'liso', JUNTA);
    }
  }

  // ---------- left bay: wide window ----------
  caja(1.3, 5.3, 0.06, 0.65, 4.9, ZF, 'ladrillo', BLANCO);
  ventana('frente', 1.3, 5.3, 0.65, 2.55, 4.97, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1});
  caja(1.3, 5.3, 2.55, 2.8, 4.88, ZF, 'liso', OSCURO);

  // ---------- right bay: entrance and window ----------
  caja(7.2, 8.3, 0.06, 2.3, 4.93, ZF, 'liso', 0x3a2820);
  for (let i = 0; i < 4; i++) {
    pano('frente', 7.3, 8.2, 0.22 + i * 0.52, 0.64 + i * 0.52, 4.92, 'liso', 0x4c352a);
  }
  caja(8.08, 8.14, 1.0, 1.3, 4.87, 4.94, 'metal', 0xb8b4a8);
  ventana('frente', 8.4, 10.5, 0.5, 2.3, 4.97, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  caja(7.2, 10.5, 2.3, 2.8, 4.88, ZF, 'liso', OSCURO);
  caja(7.2, 8.3, 0.06, 0.18, 4.4, ZF, 'concreto', 0x9a968e);
  // dark lower canopy over the entrance
  caja(7.0, W, 2.42, 2.7, 3.6, 4.85, 'liso', OSCURO);
  techo(7.0, W, 3.6, 4.85, 2.71, 'concreto', 0x5b5a5a);
  caja(11.9, 12.05, 0.06, 2.42, 3.65, 3.8, 'metal', NEGRO);
  // small pale plate on the right pier
  caja(10.9, 11.5, 1.95, 2.25, 4.76, 4.8, 'liso', 0xeeeeea);

  // ---------- rear volume ----------
  caja(0, W, 0, 4.2, 17, 24.5, 'concreto', GRIS);
  techo(0.15, W - 0.15, 17.15, 24.35, 4.22, 'concreto', 0x77787a);
  caja(0, W, 4.2, 4.38, 17, 17.18, 'concreto', 0xadaeac);
  caja(0, W, 4.2, 4.38, 24.32, 24.5, 'concreto', 0xadaeac);
  caja(0, 0.18, 4.2, 4.38, 17.18, 24.32, 'concreto', 0xadaeac);
  caja(W - 0.18, W, 4.2, 4.38, 17.18, 24.32, 'concreto', 0xadaeac);
  ventana('fondo', 1.2, 3.8, 1.0, 2.5, 24.5, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1});
  ventana('fondo', 8.2, 10.8, 1.0, 2.5, 24.5, {vidrio: VID, marco: OSCURO, nx: 3, ny: 1});
  caja(5.5, 6.5, 0, 2.2, 24.5, 24.55, 'metal', 0x4a4644);

  // ---------- brick planter on the right of the front ----------
  const PX = 6.4, PH = 1.15;
  caja(PX, W, 0, PH - 0.16, 0, 1.0, 'ladrillo', LAD);
  caja(PX, W, PH - 0.16, PH, 0, 0.16, 'ladrillo', LAD2);
  caja(PX, W, PH - 0.16, PH, 0.78, 1.0, 'ladrillo', LAD2);
  caja(PX, PX + 0.16, PH - 0.16, PH, 0.16, 0.78, 'ladrillo', LAD2);
  caja(W - 0.16, W, PH - 0.16, PH, 0.16, 0.78, 'ladrillo', LAD2);
  techo(PX + 0.16, W - 0.16, 0.16, 0.78, PH - 0.03, 'liso', 0x4a3b2b);
  // soldier course joints
  for (let x = PX + 0.12; x < W - 0.05; x += 0.12) {
    pano('frente', x, x + 0.012, PH - 0.16, PH, -0.005, 'liso', 0x5b3427);
  }
  // clipped low planting inside the planter
  for (let i = 0; i < 14; i++) {
    const x = PX + 0.2 + i * 0.38;
    const h = 0.16 + 0.05 * ((i * 3) % 4);
    caja(x, x + 0.34, PH - 0.05, PH + h, 0.22, 0.7, 'liso', i % 2 ? VERDE : 0x5d7a35);
  }

  // ---------- black iron fence with tips bent to the street ----------
  const TOP = 2.15;
  const barra = (x, y0) => {
    caja(x - 0.016, x + 0.016, y0, TOP, ZR - 0.016, ZR + 0.016, 'metal', NEGRO);
    cuad([x - 0.022, TOP - 0.01, ZR], [x + 0.022, TOP - 0.01, ZR],
         [x + 0.014, TOP + 0.24, ZR - 0.2], [x - 0.014, TOP + 0.24, ZR - 0.2], 'metal', NEGRO);
  };
  for (let x = 0.1; x < PX - 0.05; x += 0.15) barra(x, 0.12);
  for (let x = PX + 0.08; x < W - 0.03; x += 0.15) barra(x, PH - 0.02);
  // rails
  for (const y of [0.12, 0.95, 1.95]) {
    caja(0, PX, y, y + 0.05, ZR - 0.025, ZR + 0.025, 'metal', NEGRO);
  }
  for (const y of [PH + 0.1, 1.95]) {
    caja(PX, W, y, y + 0.05, ZR - 0.025, ZR + 0.025, 'metal', NEGRO);
  }
  // posts, including the gate leaves
  for (const x of [0.04, 1.5, 3.0, 4.5, PX - 0.05]) {
    caja(x - 0.04, x + 0.04, 0, TOP + 0.05, ZR - 0.04, ZR + 0.04, 'metal', NEGRO);
  }
  // gate lower grid and lock
  for (const y of [0.33, 0.54, 0.75]) {
    caja(1.5, 4.5, y, y + 0.03, ZR - 0.015, ZR + 0.015, 'metal', NEGRO);
  }
  caja(2.86, 3.14, 1.0, 1.22, ZR - 0.05, ZR + 0.05, 'metal', 0x2a2a2b);

  // left side return of the fence
  for (let z = ZR + 0.15; z < 4.75; z += 0.15) {
    caja(0.03, 0.06, 0.06, TOP, z - 0.015, z + 0.015, 'metal', NEGRO);
  }
  for (const y of [0.12, 0.95, 1.95]) {
    caja(0.02, 0.07, y, y + 0.05, ZR, 4.85, 'metal', NEGRO);
  }

  // ---------- satellite dish on the right of the roof ----------
  const cx = 11.2, cy = 3.72, cz = 5.5, r = 0.36;
  caja(cx - 0.025, cx + 0.025, 3.0, cy + 0.03, cz, cz + 0.05, 'metal', 0x77797b);
  const pt = (k) => {
    const a = k * Math.PI / 4 + Math.PI / 8;
    const u = Math.cos(a) * r, v = Math.sin(a) * r;
    return [cx + u, cy + v * 0.94, cz - 0.01 + v * 0.34];
  };
  cuad(pt(0), pt(1), pt(2), pt(3), 'metal', 0xb9bcbe);
  cuad(pt(0), pt(3), pt(4), pt(7), 'metal', 0xb9bcbe);
  cuad(pt(4), pt(5), pt(6), pt(7), 'metal', 0xb9bcbe);
  caja(cx - 0.015, cx + 0.015, cy - 0.03, cy, cz - 0.35, cz + 0.02, 'metal', 0x55585a);
  caja(cx - 0.04, cx + 0.04, cy - 0.05, cy + 0.04, cz - 0.4, cz - 0.33, 'metal', 0x55585a);
}
