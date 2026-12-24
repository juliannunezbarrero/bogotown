export const medidas = { ancho: 19.3, fondo: 21.2, alto: 15.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x8d7d63, CON2 = 0x7b6d58, LAD = 0xb27c5c, LAD2 = 0x96634a;
  const PINT = 0x614a42, PUERTA = 0x4b2f28, NEGRO = 0x262424, OSC = 0x3a3431;
  const VID = 0x59656e, ALU = 0xc9cbc8;

  // ---------- Main body, set back behind the front court ----------
  caja(0.4, 18.5, 0, 12.7, 6.3, 19.8, 'concreto', CON);
  caja(8.25, 15.65, 0, 12.7, 19.8, 21.05, 'ladrillo', LAD);
  // Top floor
  caja(0.4, 18.5, 12.7, 14.0, 7.0, 19.8, 'ladrillo', LAD);
  // Projecting top floor box
  caja(2.4, 16.6, 11.1, 14.0, 4.6, 7.0, 'ladrillo', LAD);
  pano('frente', 2.4, 16.6, 11.1, 11.2, 4.58, 'liso', OSC);

  // ---------- Roof ----------
  caja(0.4, 18.5, 14.0, 14.2, 6.9, 19.8, 'liso', OSC);
  caja(2.25, 16.75, 14.0, 14.2, 4.35, 6.9, 'liso', OSC);
  techo(0.6, 18.3, 7.1, 19.6, 14.22, 'concreto', 0x77716a);
  caja(7.2, 11.0, 14.2, 15.8, 11.5, 15.5, 'ladrillo', LAD2);
  caja(7.1, 11.1, 15.8, 15.9, 11.4, 15.6, 'concreto', CON2);
  ventana('frente', 8.0, 10.2, 14.7, 15.5, 11.5, {vidrio: VID, marco: NEGRO, nx: 3});

  // ---------- End pilasters ----------
  caja(0.12, 1.5, 0, 12.7, 5.2, 6.3, 'concreto', CON);
  caja(17.3, 18.75, 0, 12.7, 5.2, 6.3, 'concreto', CON);
  baranda('frente', 0.45, 2.3, 12.7, 5.6, {alto: 0.8, color: OSC, cada: 0.3});
  ventana('frente', 0.6, 2.3, 12.8, 13.9, 7.0, {vidrio: VID, marco: ALU, nx: 2});
  ventana('frente', 16.7, 18.4, 12.8, 13.9, 7.0, {vidrio: VID, marco: ALU, nx: 2});

  // ---------- Brick bands ----------
  for (const y of [5.5, 8.3]) {
    caja(1.5, 17.3, y, y + 1.4, 5.9, 6.3, 'ladrillo', LAD);
    pano('frente', 1.5, 17.3, y, y + 0.12, 5.88, 'liso', OSC);
  }

  // ---------- Stepped concrete corbels and window strips ----------
  const X0 = 3.2, PASO = 2.48;
  for (const y0 of [4.1, 6.9, 9.7]) {
    const y1 = y0 + 1.4;
    caja(1.5, 3.2, y0, y1, 5.2, 6.3, 'concreto', CON);
    caja(15.6, 17.3, y0, y1, 5.2, 6.3, 'concreto', CON);
    if (y0 > 5) {
      caja(1.5, 2.35, y0 - 0.65, y0, 5.2, 6.3, 'concreto', CON);
      caja(16.45, 17.3, y0 - 0.65, y0, 5.2, 6.3, 'concreto', CON);
    }
    pano('frente', 3.2, 15.6, y0, y1, 6.28, 'liso', NEGRO);
    for (let i = 0; i < 5; i++) {
      const a = X0 + i * PASO + 0.12;
      const o = {vidrio: VID, marco: NEGRO, grosor: 0.05};
      ventana('frente', a, a + 0.62, y0 + 0.03, y1 - 0.06, 6.27, {...o, nx: 2});
      ventana('frente', a + 0.62, a + 1.72, y0 + 0.03, y1 - 0.06, 6.27, o);
      ventana('frente', a + 1.72, a + 2.26, y0 + 0.03, y1 - 0.06, 6.27, {...o, nx: 2});
    }
  }

  // Top floor glazing: one narrow and two wide panes, repeated
  const m = 13.6 / 5;
  for (let i = 0; i < 5; i++) {
    const a = 2.7 + i * m;
    const o = {vidrio: 0x7f8f9b, marco: ALU, grosor: 0.05};
    ventana('frente', a, a + 0.38, 12.6, 13.95, 4.6, o);
    ventana('frente', a + 0.38, a + m, 12.6, 13.95, 4.6, {...o, nx: 2});
  }
  ventana('izq', 4.95, 6.8, 12.6, 13.95, 2.4, {vidrio: VID, marco: ALU, nx: 2});
  ventana('der', 4.95, 6.8, 12.6, 13.95, 16.6, {vidrio: VID, marco: ALU, nx: 2});

  // ---------- Street level: left garage ----------
  caja(0.1, 2.6, 0, 4.7, 0.4, 6.3, 'concreto', CON);
  caja(0.02, 2.6, 2.5, 4.7, 0, 0.4, 'concreto', CON);
  caja(2.15, 2.6, 0, 2.5, 0.08, 0.4, 'ladrillo', LAD);
  pano('frente', 0.1, 2.15, 0, 2.5, 0.38, 'liso', PUERTA);
  for (const x of [0.14, 1.75, 2.08]) caja(x, x + 0.05, 0, 2.5, 0.33, 0.4, 'liso', 0x3d2620);
  for (const y of [0.65, 1.3, 1.95]) pano('frente', 0.1, 2.15, y, y + 0.025, 0.36, 'liso', 0x35211c);
  aviso('frente', 0.2, 0.48, 1.75, 2.2, 0.32, 'GARAJE PROHIBIDO PARQUEAR', {fondo: 0xe8e8e4, tinta: 0x9c1f1f});

  // ---------- Concrete beam bridging the entrance court ----------
  caja(2.6, 12.2, 3.5, 4.7, 0, 0.9, 'concreto', CON);
  caja(2.6, 3.6, 3.5, 4.7, 0.9, 6.3, 'concreto', CON2);

  // ---------- Entrance court, back wall ----------
  caja(2.6, 12.2, 0, 3.2, 6.0, 6.3, 'ladrillo', LAD2);
  caja(3.6, 12.2, 3.0, 4.25, 4.9, 6.3, 'ladrillo', LAD);
  pano('frente', 3.6, 12.2, 3.0, 3.1, 4.88, 'liso', OSC);
  cuad([2.6, 3.5, 4.9], [3.6, 3.5, 4.9], [4.5, 3.0, 4.9], [3.6, 3.0, 4.9], 'concreto', CON2);
  // Second garage door
  pano('frente', 2.75, 5.85, 0, 2.35, 5.97, 'liso', PUERTA);
  for (const y of [0.55, 1.15, 1.75, 2.3]) caja(2.75, 5.85, y, y + 0.05, 5.92, 6.0, 'liso', 0x33201b);
  for (const x of [2.75, 4.27, 5.8]) caja(x, x + 0.05, 0, 2.35, 5.92, 6.0, 'liso', 0x33201b);
  aviso('frente', 4.0, 4.45, 1.85, 2.15, 5.9, 'GARAJE', {fondo: 0xc9c653, tinta: 0x333322});
  aviso('frente', 3.95, 4.4, 2.5, 2.78, 5.97, 'NO PARQUEAR', {fondo: 0xe4e4e0, tinta: 0x9c1f1f});
  // Pier with address plaque
  caja(5.95, 6.6, 0, 3.0, 5.6, 6.0, 'ladrillo', LAD);
  aviso('frente', 6.05, 6.5, 2.25, 2.6, 5.57, 'Cra 7', {fondo: 0x18181a, tinta: 0xf0f0f0});
  // Pedestrian entrance behind iron bars
  pano('frente', 6.65, 10.4, 0, 2.4, 5.97, 'liso', 0x2a2422);
  ventana('frente', 7.6, 9.4, 0.05, 2.3, 5.96, {vidrio: 0x39424a, marco: NEGRO, nx: 2});
  baranda('frente', 6.6, 10.4, 0, 5.75, {alto: 2.4, color: NEGRO, cada: 0.16});
  caja(10.4, 10.5, 0, 2.45, 5.7, 6.0, 'metal', NEGRO);
  // Brick planters built against the entrance
  caja(6.6, 8.5, 0, 0.75, 2.6, 5.0, 'ladrillo', LAD2);
  caja(6.6, 7.0, 0, 0.75, 5.0, 5.75, 'ladrillo', LAD2);
  techo(6.72, 8.38, 2.72, 4.9, 0.77, 'liso', 0x4c5a2c);
  caja(10.7, 12.2, 0, 1.1, 4.2, 6.0, 'ladrillo', LAD2);
  techo(10.8, 12.1, 4.3, 5.9, 1.12, 'liso', 0x4c5a2c);

  // ---------- Right podium with terrace ----------
  caja(12.2, 18.75, 0, 4.7, 0.05, 6.3, 'concreto', CON);
  pano('frente', 12.2, 18.75, 0, 2.35, 0.03, 'liso', PINT);
  pano('izq', 0.05, 6.0, 0, 3.45, 12.18, 'ladrillo', LAD);
  techo(12.4, 18.55, 0.25, 5.2, 4.72, 'concreto', 0x8a7f70);
  aviso('frente', 17.2, 18.1, 2.85, 3.2, 0.03, 'Carrera 7', {fondo: 0x26343f, tinta: 0xf2f2f2});

  // Battered base on the right side, its ledge climbing toward the back
  cuad([18.75, 0, 0.05], [18.95, 0, 0.05], [18.95, 2.1, 0.05], [18.75, 2.4, 0.05], 'liso', PINT);
  cuad([18.95, 0, 0.05], [19.2, 0, 0.4], [19.2, 2.2, 0.4], [18.95, 2.1, 0.05], 'liso', PINT);
  cuad([19.2, 0, 0.4], [19.0, 0, 6.3], [19.0, 3.4, 6.3], [19.2, 2.2, 0.4], 'liso', 0x79604f);
  cuad([19.2, 2.2, 0.4], [19.0, 3.4, 6.3], [18.75, 3.7, 6.3], [18.75, 2.5, 0.4], 'concreto', 0x9a8a70);
  cuad([18.95, 2.1, 0.05], [19.2, 2.2, 0.4], [18.75, 2.5, 0.4], [18.75, 2.4, 0.05], 'concreto', 0x9a8a70);
  cuad([18.75, 0, 6.3], [19.0, 0, 6.3], [19.0, 3.4, 6.3], [18.75, 3.7, 6.3], 'concreto', CON);
  aviso('der', 3.8, 4.6, 1.6, 2.15, 19.1, 'ENTRADA PRIVADA', {fondo: 0xe9e9e6, tinta: 0x333333});

  // Terrace railings and the hedge woven into the side one
  baranda('frente', 12.2, 18.7, 4.7, 0.15, {alto: 0.95, color: NEGRO, cada: 0.16});
  baranda('der', 0.15, 5.2, 4.7, 18.68, {alto: 0.95, color: NEGRO, cada: 0.16});
  caja(18.42, 18.6, 4.7, 5.55, 0.25, 5.2, 'liso', 0x68663a);
  for (let i = 0; i < 12; i++) {
    const z = 0.27 + i * 0.41;
    caja(18.38, 18.63, 5.5, 5.64 + (i % 3) * 0.05, z, z + 0.3, 'liso', i % 2 ? 0x77743f : 0x5c5c33);
  }

  // ---------- Rear facade (inferred) ----------
  pano('fondo', 0.4, 8.25, 0, 12.7, 19.82, 'ladrillo', LAD);
  pano('fondo', 15.65, 18.5, 0, 12.7, 19.82, 'ladrillo', LAD);
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 1.1 : 1.3 + f * 2.8;
    const o = {vidrio: VID, marco: NEGRO, nx: 3};
    const yt = f === 4 ? 13.85 : y + 1.4;
    const yb = f === 4 ? 12.8 : y;
    ventana('fondo', 1.2, 3.9, yb, yt, 19.82, o);
    ventana('fondo', 4.8, 7.5, yb, yt, 19.82, o);
    ventana('fondo', 16.1, 18.0, yb, yt, 19.82, {...o, nx: 2});
    if (f < 4) {
      ventana('fondo', 8.8, 11.5, yb, yt, 21.05, o);
      ventana('fondo', 12.4, 15.1, yb, yt, 21.05, o);
      pano('fondo', 8.25, 15.65, y + 1.6, y + 1.8, 21.07, 'concreto', CON);
    } else {
      ventana('fondo', 8.8, 15.1, yb, yt, 19.8, {...o, nx: 6});
    }
  }
  baranda('fondo', 8.3, 15.6, 12.7, 20.95, {alto: 0.95, color: NEGRO, cada: 0.3});
}
