export const medidas = { ancho: 15, fondo: 16.4, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0xa86546, WH = 0xdedfdd, GR = 0xaaa9a7, TA = 0x858074;
  const YE = 0xc39a3c, ST = 0xa9adb0, GL = 0x87949a, DK = 0x39444a, FR = 0xc3c7c8, CO = 0x62564e, WO = 0x4b3028;
  const B = 16.3, H = 11.3;

  // railing with the horizontal bars seen in the photos
  function rail(cara, a0, a1, y, p, alto, n){
    baranda(cara, a0, a1, y, p, {alto: alto, color: ST, cada: 1.4});
    for (let i = 1; i <= n; i++) {
      const h = y + alto * i / (n + 1);
      if (cara === 'frente' || cara === 'fondo') caja(a0, a1, h - 0.015, h + 0.015, p - 0.015, p + 0.015, 'metal', ST);
      else caja(p - 0.015, p + 0.015, h - 0.015, h + 0.015, a0, a1, 'metal', ST);
    }
  }

  // ---------- MASSING ----------
  caja(0, 10.8, 0, H, 1.8, B, 'ladrillo', BR);
  caja(10.8, 12.2, 0, 10.2, 2.4, 5.5, 'liso', GR);
  caja(10.8, 12.2, 0, H, 5.5, B, 'ladrillo', BR);
  caja(12.2, 14.3, 0, H, 0.6, B, 'ladrillo', BR);

  // large brick frame around the balconies
  caja(0, 0.9, 0, H, 0, 1.8, 'ladrillo', BR);
  caja(9.9, 10.8, 0, H, 0, 1.8, 'ladrillo', BR);
  caja(0.9, 9.9, 10.4, H, 0, 1.8, 'ladrillo', BR);
  caja(0.9, 9.9, 0, 2.0, 0, 1.8, 'ladrillo', BR2);
  pano('frente', 0.9, 9.9, 2.0, 10.4, 1.78, 'liso', 0xb9b7b0);
  caja(0.9, 9.9, 10.34, 10.4, 0.1, 1.8, 'liso', 0xc9c6bd);

  // white balcony slabs
  caja(0.9, 9.9, 4.55, 5.3, 0.08, 1.8, 'liso', WH);
  caja(0.9, 9.9, 7.45, 8.2, 0.08, 1.8, 'liso', WH);

  // ---------- BALCONY STOREYS ----------
  const floors = [[2.0, 4.55], [5.3, 7.45], [8.2, 10.34]];
  for (let f = 0; f < 3; f++) {
    const y0 = floors[f][0], y1 = floors[f][1];
    caja(1.6, 2.5, y0, y1, 1.25, 1.8, 'liso', TA);
    caja(8.0, 9.0, y0, y1, 1.25, 1.8, 'liso', TA);
    const g = f === 2 ? 0x65727a : GL;
    const o = {vidrio: g, marco: FR, grosor: 0.05, saliente: 0.05};
    ventana('frente', 0.93, 1.58, y0 + 0.04, y1 - 0.05, 1.77, o);
    const e = [2.52, 3.3, 4.2, 5.25, 6.4, 7.4, 7.98];
    for (let i = 0; i < 6; i++) ventana('frente', e[i], e[i + 1], y0 + 0.04, y1 - 0.05, 1.77, o);
    ventana('frente', 9.02, 9.87, y0 + 0.04, y1 - 0.05, 1.77, o);
    rail('frente', 0.92, 9.88, y0, 0.2, 0.95, 4);
    // ceiling lamps
    caja(3.7, 3.85, y1 - 0.08, y1, 0.8, 0.95, 'liso', 0x6b4a35);
    caja(7.0, 7.15, y1 - 0.08, y1, 0.8, 0.95, 'liso', 0x6b4a35);
  }
  // flower pots on the first balcony
  const pots = [3.0, 4.6, 6.0, 7.4];
  for (let i = 0; i < pots.length; i++) {
    caja(pots[i], pots[i] + 0.36, 2.0, 2.3, 0.35, 0.65, 'liso', 0xe2e0da);
    caja(pots[i] + 0.04, pots[i] + 0.32, 2.3, 2.5, 0.39, 0.61, 'liso', 0x4d6b35);
  }

  // ---------- RECESSED STRIP ----------
  caja(10.8, 12.2, 0, 4.95, 1.2, 2.4, 'liso', WH);
  ventana('frente', 10.87, 12.13, 2.1, 4.65, 1.2, {vidrio: 0xa4b0b7, marco: 0xe2e4e4, nx: 2, ny: 1});
  ventana('frente', 10.87, 11.85, 6.6, 7.3, 2.4, {vidrio: DK, marco: 0x55585a, nx: 2, ny: 1});
  ventana('frente', 10.87, 11.85, 9.05, 9.7, 2.4, {vidrio: DK, marco: 0x55585a, nx: 2, ny: 1});
  caja(10.8, 12.2, 0, 2.0, 0.1, 1.2, 'liso', WH);
  caja(12.2, 13.75, 0, 2.0, 0.1, 0.6, 'liso', WH);
  rail('frente', 10.83, 13.7, 2.0, 0.18, 0.95, 4);
  rail('frente', 10.83, 12.17, 10.2, 2.5, 0.95, 4);

  // ---------- WHITE CORNER BLADE ----------
  caja(13.75, 14.42, 0, 11.45, 0.3, 0.95, 'liso', 0xd3d6d8);

  // ---------- COPINGS AND ROOF ----------
  techo(0.15, 10.7, 0.15, B - 0.1, H + 0.015, 'concreto', 0x99958c);
  techo(12.3, 14.2, 0.75, 5.4, H + 0.015, 'concreto', 0x99958c);
  caja(0, 10.8, H, H + 0.12, 0, 0.2, 'liso', CO);
  caja(0, 0.2, H, H + 0.12, 0.2, B, 'liso', CO);
  caja(10.6, 10.8, H, H + 0.12, 0.2, 5.5, 'liso', CO);
  caja(12.2, 13.75, H, H + 0.12, 0.6, 0.8, 'liso', CO);
  caja(12.2, 12.4, H, H + 0.12, 0.8, 5.5, 'liso', CO);
  caja(14.1, 14.3, H, H + 0.12, 0.95, 5.5, 'liso', CO);
  caja(14.1, 14.3, H, H + 0.12, 10.6, B, 'liso', CO);
  caja(0.2, 14.1, H, H + 0.12, B - 0.2, B, 'liso', CO);
  const R = H + 0.12;
  rail('frente', 0.1, 10.7, R, 0.1, 0.9, 3);
  rail('izq', 0.1, 8, R, 0.1, 0.9, 3);
  rail('der', 0.1, 5.5, R, 10.7, 0.9, 3);
  rail('frente', 12.3, 13.75, R, 0.7, 0.9, 3);
  rail('izq', 0.7, 5.5, R, 12.3, 0.9, 3);
  rail('der', 1.0, 5.5, R, 14.2, 0.9, 3);
  rail('der', 10.7, 16.2, R, 14.2, 0.9, 3);
  rail('fondo', 0.3, 14.2, R, 16.2, 0.9, 3);

  // ---------- ROOF VOLUME AND PROJECTING WHITE BOX ----------
  caja(9.4, 14.3, H, 13.2, 5.5, 10.5, 'liso', YE);
  caja(14.3, 14.82, 4.2, 13.2, 5.2, 10.5, 'liso', YE);
  caja(14.82, 15, 4.1, 13.4, 5.05, 10.6, 'liso', 0xe0e1e0);
  caja(14.3, 14.82, 4.1, 4.2, 5.2, 10.6, 'liso', WH);
  caja(9.0, 14.82, 13.2, 13.4, 4.8, 10.6, 'liso', WH);
  ventana('frente', 9.8, 11.9, 11.45, 13.0, 5.5, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  ventana('frente', 12.5, 13.5, 11.45, 13.0, 5.5, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 10.2, 13.4, 11.7, 12.9, 10.5, {vidrio: GL, marco: FR, nx: 4, ny: 1});
  // faint panel joints on the white box
  caja(1.2, 3.6, H, 12.8, 7.5, 10.2, 'ladrillo', BR2);
  caja(1.1, 3.7, 12.8, 12.9, 7.4, 10.3, 'liso', CO);

  // ---------- RIGHT SIDE ----------
  caja(14.3, 14.37, 0, 2.05, 0.95, B, 'liso', WH);
  // yellow slot with small windows
  caja(14.3, 14.34, 2.05, 10.7, 2.6, 3.15, 'liso', YE);
  const sy = [3.7, 6.7, 9.8];
  for (let i = 0; i < 3; i++) {
    ventana('der', 2.66, 3.09, sy[i], sy[i] + 0.75, 14.34, {vidrio: DK, marco: 0x4a4a44, grosor: 0.05});
    ventana('der', 11.2, 11.75, sy[i], sy[i] + 0.75, 14.3, {vidrio: DK, marco: 0x5a5a56, grosor: 0.05});
  }
  // rear yellow slot
  caja(14.3, 14.34, 3.4, 9.4, 14.1, 14.6, 'liso', YE);
  for (let i = 0; i < 3; i++) {
    ventana('der', 14.15, 14.55, 3.7 + i * 2.3, 4.6 + i * 2.3, 14.34, {vidrio: DK, marco: 0x5a5a56, grosor: 0.05});
  }
  // legible part of the wall lettering
  aviso('der', 4.5, 5.6, 1.15, 1.8, 14.39, 'Ga', {fondo: WH, tinta: 0x33302d});
  // slatted timber canopy over the entrance
  caja(14.3, 14.88, 2.15, 2.27, 8.6, 16.1, 'liso', WO);
  caja(14.8, 14.88, 2.27, 3.3, 8.6, 16.1, 'liso', 0x2f211d);
  for (let i = 0; i < 6; i++) {
    caja(14.88, 14.96, 2.17 + i * 0.19, 2.29 + i * 0.19, 8.6, 16.1, 'liso', 0x5b3a2f);
  }
  caja(14.3, 14.8, 2.27, 3.3, 8.6, 8.68, 'liso', WO);
  caja(14.3, 14.8, 2.27, 3.3, 16.02, 16.1, 'liso', WO);
  for (let i = 0; i < 4; i++) {
    const z = 8.7 + i * 2.4;
    caja(14.8, 14.9, 0, 2.15, z, z + 0.1, 'metal', 0x2b2c2d);
  }
  ventana('der', 9.2, 11.4, 0.5, 1.95, 14.37, {vidrio: 0x56646a, marco: 0x34383a, nx: 3, ny: 1});
  ventana('der', 11.7, 13.3, 0.05, 1.98, 14.37, {vidrio: 0x46545a, marco: 0x2f3335, nx: 2, ny: 1});
  ventana('der', 13.6, 15.7, 0.5, 1.95, 14.37, {vidrio: 0x56646a, marco: 0x34383a, nx: 3, ny: 1});

  // ---------- BACK (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 2.9 + f * 2.9;
    caja(0.6, 13.7, y - 0.95, y - 0.75, B, B + 0.05, 'liso', WH);
    rejilla(0.8, 13.5, y, y + 1.4, 5, 1, function(a0, a1, y0, y1){
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: GL, marco: FR, nx: 2, ny: 1});
    }, {margenX: 0.45, margenY: 0});
  }
  ventana('fondo', 6.4, 7.8, 0.05, 1.85, B, {vidrio: DK, marco: 0x4a4d4f, nx: 2, ny: 1});
}
