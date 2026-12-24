export const medidas = { ancho: 12.1, fondo: 28.0, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x94694f, BR2 = 0x7d5642, WH = 0xdcdcda, GR = 0x9b9d9d, GR2 = 0x868989;
  const RED = 0x8a3b2b, DK = 0x24272a, GL = 0x4a5a63, ROOF = 0x77736d, COP = 0xa89a8c;
  const X0 = 0.1, X1 = 11.95, F = 0.1, B = 1.3, T = 14.2, P = 14.9;

  // ---------- main volumes ----------
  caja(X0, X1, 3.0, T, B, 9.3, 'ladrillo', BR);
  caja(3.15, 8.85, 0, T, 9.3, 13.45, 'ladrillo', BR);
  caja(X0, X1, 0, T, 13.45, 27.95, 'ladrillo', BR);
  // ground floor of the front block
  caja(X0, 7.0, 0, 3.0, 5.0, 9.3, 'liso', WH);
  caja(7.0, 8.5, 0, 3.0, 2.6, 9.3, 'liso', WH);
  caja(8.5, 10.9, 0, 3.0, 1.0, 9.3, 'liso', WH);
  caja(10.9, X1, 0, 3.0, 1.3, 9.3, 'ladrillo', BR);

  // ---------- carport ----------
  caja(X0, 0.35, 0, 3.0, 0.3, 5.0, 'liso', WH);
  caja(0.35, 0.42, 0, 1.15, 0.3, 5.0, 'ladrillo', BR2);
  caja(6.7, 7.0, 0, 3.0, 1.1, 5.0, 'liso', WH);
  caja(6.2, 7.0, 0, 3.0, 0.25, 1.1, 'ladrillo', BR);
  caja(0.42, 6.7, 0, 1.15, 4.92, 5.0, 'ladrillo', BR2);
  caja(3.2, 3.5, 0, 3.0, 3.9, 5.0, 'liso', WH);
  ventana('frente', 1.2, 2.4, 1.3, 2.6, 5.0, {vidrio: GL, marco: 0xe8e8e4, nx: 4, ny: 3});
  caja(1.15, 2.45, 1.16, 1.3, 4.7, 5.0, 'ladrillo', RED);
  ventana('frente', 4.3, 5.9, 1.3, 2.7, 5.0, {vidrio: GL, marco: DK, nx: 4, ny: 1});

  // ---------- entrance stairs and door ----------
  for (let i = 0; i < 6; i++) {
    caja(7.0, 8.5, i * 0.17, (i + 1) * 0.17, 0.2 + i * 0.3, 2.6, 'liso', i % 2 ? RED : 0x964331);
  }
  ventana('frente', 7.25, 8.35, 1.04, 2.9, 2.6, {vidrio: 0x7d8a8e, marco: 0xf0f0ec, nx: 5, ny: 5, grosor: 0.08});
  // sloped white stair cheek
  cuad([7.03, 0, 0.2], [7.03, 0, 2.6], [7.03, 1.75, 2.6], [7.03, 0.55, 0.2], 'liso', WH);
  // white base and barred window beside the entrance
  caja(8.5, 10.9, 0, 1.6, 0.8, 1.0, 'liso', WH);
  ventana('frente', 8.6, 10.85, 1.65, 2.95, 1.0, {vidrio: 0x2f3a40, marco: DK, nx: 3, ny: 1});
  for (let i = 0; i <= 14; i++) {
    const x = 8.62 + i * 0.156;
    caja(x, x + 0.025, 1.6, 3.0, 0.84, 0.87, 'metal', DK);
  }
  caja(8.6, 10.86, 2.25, 2.28, 0.84, 0.88, 'metal', DK);
  pano('frente', 10.1, 10.65, 1.85, 2.15, 0.82, 'liso', 0xe6dedb);
  caja(10.08, 10.67, 1.83, 2.17, 0.825, 0.87, 'liso', 0xb9524a);

  // ---------- right brick pier, corbelled over the ground floor ----------
  caja(10.9, X1, 3.2, P, 0.0, B, 'ladrillo', BR);
  caja(11.25, X1, 0, 2.3, 0.25, B, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) {
    caja(11.2 - i * 0.06, X1, 2.3 + i * 0.15, 2.45 + i * 0.15, 0.22 - i * 0.04, B, 'ladrillo', i % 2 ? BR : BR2);
  }

  // ---------- left brick pier with corbelled foot ----------
  caja(X0, 0.7, 3.0, 5.2, F, B, 'liso', WH);
  caja(X0, 0.7, 5.2, P, -0.3, B, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) {
    caja(X0, 0.7, 4.3 + i * 0.15, 4.45 + i * 0.15, 0.05 - i * 0.06, B, 'ladrillo', i % 2 ? BR : BR2);
  }

  // ---------- grey section: balconies on floors 2 and 4, walls on 3 and 5 ----------
  const L0 = 0.7, L1 = 6.4;
  caja(L0, L1, 2.85, 3.3, F, B, 'concreto', GR);
  caja(L0, L1, 5.75, 8.7, F, B, 'concreto', GR);
  caja(L0, L1, 11.15, T, F, B, 'concreto', GR);
  for (const y of [3.3, 8.7]) {
    const top = y === 3.3 ? 5.75 : 11.15;
    pano('frente', L0, L1, y, top, 1.28, 'liso', WH);
    caja(3.55, 3.75, y, top, F, B, 'liso', GR);
    caja(L1 - 0.2, L1, y, top, F, B, 'concreto', GR);
    caja(L0, L0 + 0.12, y, top, F, B, 'liso', WH);
    for (const [a, b] of [[L0 + 0.12, 3.55], [3.75, L1 - 0.2]]) {
      caja(a, b, y, y + 0.55, F + 0.02, F + 0.17, 'ladrillo', BR);
      baranda('frente', a, b, y + 0.55, F + 0.09, {alto: 0.5, color: DK, cada: 0.13});
      ventana('frente', a + 0.9, b - 0.1, y + 0.05, y + 2.15, 1.28, {vidrio: GL, marco: DK, nx: 3, ny: 1});
    }
    // balcony plants
    for (let i = 0; i < 5; i++) {
      caja(1.1 + i * 0.36, 1.38 + i * 0.36, y + 0.55, y + 0.78 + (i % 3) * 0.08, 0.28, 0.5, 'liso', i % 2 ? 0x3f5a30 : 0x4c6b38);
      caja(1.1 + i * 0.36, 1.38 + i * 0.36, y, y + 0.55, 0.28, 0.5, 'liso', RED);
    }
  }
  for (const y of [6.9, 12.35]) {
    ventana('frente', 1.0, 1.75, y, y + 1.3, F, {vidrio: GL, marco: DK, nx: 1, ny: 1});
    ventana('frente', 2.75, 5.5, y, y + 1.3, F, {vidrio: GL, marco: DK, nx: 3, ny: 1});
  }
  caja(L0, L1, 5.75, 5.83, F - 0.03, F + 0.05, 'concreto', GR2);
  caja(L0, L1, 11.15, 11.23, F - 0.03, F + 0.05, 'concreto', GR2);

  // ---------- brick strip between grey section and white bay ----------
  caja(L1, 7.4, 3.0, 5.2, 0.9, B, 'liso', WH);
  caja(L1, 7.4, 5.2, T, 0.3, B, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) {
    caja(L1, 7.4, 4.3 + i * 0.15, 4.45 + i * 0.15, 0.82 - i * 0.09, B, 'ladrillo', i % 2 ? BR : BR2);
  }

  // ---------- white bay, floors 2 and 3, with chamfered left side ----------
  const Z = -0.12;
  caja(7.8, 10.9, 3.0, 8.5, Z, B, 'liso', WH);
  cuad([7.3, 3.0, 0.9], [7.8, 3.0, Z], [7.8, 8.5, Z], [7.3, 8.5, 0.9], 'liso', WH);
  cuad([7.3, 3.0, 0.9], [7.8, 3.0, Z], [7.8, 3.0, 1.3], [7.3, 3.0, 1.3], 'liso', WH);
  cuad([7.3, 8.5, 0.9], [7.8, 8.5, Z], [7.8, 8.5, 1.3], [7.3, 8.5, 1.3], 'liso', WH);
  const wb = {vidrio: 0x5b6a70, marco: DK, nx: 1, ny: 1};
  for (const y of [4.65, 7.2]) {
    ventana('frente', 7.9, 8.45, y, y + 1.25, Z, wb);
    ventana('frente', 8.45, 10.85, y, y + 1.25, Z, wb);
  }
  aviso('frente', 8.35, 10.45, 3.85, 4.4, Z - 0.02, 'Jhamfloflop', {fondo: WH, tinta: 0x17181c});
  aviso('frente', 8.35, 10.55, 3.52, 3.8, Z - 0.02, 'Cra 50 No 104E104B-11', {fondo: WH, tinta: 0x17181c});

  // ---------- upper bay in brick, floors 4 and 5 ----------
  caja(7.4, 10.9, 8.5, T, F, B, 'ladrillo', BR);
  caja(8.0, 10.85, 11.1, 12.5, F - 0.06, B, 'liso', WH);
  for (const y of [9.9, 12.5]) {
    ventana('frente', 8.0, 8.5, y, y + 1.2, F, {vidrio: 0x73838c, marco: DK});
    ventana('frente', 8.5, 10.85, y, y + 1.2, F, {vidrio: 0x73838c, marco: DK});
  }

  // ---------- roof, parapets, coping ----------
  techo(X0, X1, B, 9.3, T + 0.02, 'concreto', ROOF);
  techo(3.15, 8.85, 9.3, 13.45, T + 0.02, 'concreto', ROOF);
  techo(X0, X1, 13.45, 27.95, T + 0.02, 'concreto', ROOF);
  const par = (a, b, c, d) => {
    caja(a, b, T, P - 0.08, c, d, 'ladrillo', BR);
    caja(a, b, P - 0.08, P, c, d, 'concreto', COP);
  };
  par(0.7, 10.9, F, 0.3);
  par(X0, 0.3, B, 9.3);
  par(X1 - 0.2, X1, B, 9.3);
  par(0.3, 3.15, 9.1, 9.3);
  par(8.85, X1 - 0.2, 9.1, 9.3);
  par(3.15, 3.35, 9.1, 13.65);
  par(8.65, 8.85, 9.1, 13.65);
  par(X0, 3.15, 13.45, 13.65);
  par(8.85, X1, 13.45, 13.65);
  par(X0, 0.3, 13.65, 27.95);
  par(X1 - 0.2, X1, 13.65, 27.95);
  par(0.3, X1 - 0.2, 27.75, 27.95);
  // stair head and tank
  caja(4.3, 7.7, T, 16.4, 9.8, 13.2, 'ladrillo', BR);
  caja(4.2, 7.8, 16.4, 16.55, 9.7, 13.3, 'concreto', COP);
  ventana('frente', 5.4, 6.6, 15.1, 16.0, 9.8, {vidrio: GL, marco: DK, nx: 2});
  caja(8.6, 10.4, T, 15.4, 17, 19, 'concreto', 0x8d8b86);

  // ---------- patios and rear facade ----------
  const fy = [1.0, 4.2, 6.9, 9.7, 12.4];
  const wo = {vidrio: GL, marco: DK, nx: 2, ny: 1};
  for (const y of fy) {
    for (const [a, b] of [[0.8, 2.5], [9.6, 11.2]]) {
      ventana('fondo', a, b, y, y + 1.25, 9.3, wo);
      ventana('frente', a, b, y, y + 1.25, 13.45, wo);
    }
    ventana('izq', 10.7, 12.1, y, y + 1.1, 3.15, wo);
    ventana('der', 10.7, 12.1, y, y + 1.1, 8.85, wo);
    rejilla(0.6, 11.45, y, y + 1.3, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 27.95, {vidrio: GL, marco: DK, nx: 3, ny: 1});
    }, {margenX: 0.35, margenY: 0});
  }
  for (const y of [3.0, 5.75, 8.5, 11.25]) {
    caja(X0, X1, y, y + 0.18, 27.9, 27.98, 'concreto', COP);
  }
}
