export const medidas = { ancho: 22.9, fondo: 32.0, alto: 21.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694b, LAD2 = 0x9a6148, CON = 0x9b978c, GRIS = 0x77756f, OSC = 0x34363a;
  const VID = 0x5f717c, CLARO = 0xc3cccd, MARCO = 0x35373a, LOSA = 0x85827a;
  const base = f => 3.2 + (f - 2) * 2.7; // floor level of storeys 2..7
  const ROOF = 19.4;

  // ---------- main masses ----------
  caja(4.2, 22.9, 0, ROOF, 0.8, 32, 'ladrillo', LAD);
  caja(2.0, 4.2, 0, ROOF, 5.8, 32, 'ladrillo', LAD2);
  // corner tower, open terrace on storey 7, brick box above
  caja(0.8, 4.2, 0, 16.7, 0.8, 5.8, 'ladrillo', LAD);
  caja(2.2, 4.2, 16.7, 19.0, 2.2, 5.8, 'liso', GRIS);
  caja(0.8, 4.2, 19.0, 21.6, 0.8, 5.8, 'ladrillo', LAD);
  techo(0.8, 4.2, 0.8, 5.8, 21.62, 'concreto', GRIS);
  techo(0.8, 2.2, 0.8, 5.8, 16.72, 'concreto', LOSA);
  techo(2.2, 2.4, 0.8, 2.2, 16.72, 'concreto', LOSA);
  // tall concrete pier
  caja(2.4, 4.2, 0, 21.8, 0.5, 2.3, 'concreto', CON);

  // terrace glazing and railings
  ventana('izq', 2.6, 5.4, 16.8, 18.85, 2.2, {vidrio: VID, marco: MARCO, nx: 3});
  baranda('izq', 0.85, 5.75, 16.7, 0.86, {alto: 1.0, color: OSC, cada: 0.2});
  baranda('frente', 0.85, 2.4, 16.7, 0.86, {alto: 1.0, color: OSC, cada: 0.2});

  // corner brick panel: few openings
  ventana('izq', 3.9, 5.3, base(6) + 0.6, base(6) + 2.3, 0.8, {vidrio: CLARO, marco: MARCO, nx: 2});
  ventana('izq', 2.0, 3.2, base(4) + 0.6, base(4) + 2.2, 0.8, {vidrio: CLARO, marco: MARCO, nx: 2});
  ventana('izq', 3.6, 4.5, base(2) + 0.7, base(2) + 2.2, 0.8, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- left facade: projecting window bays ----------
  const bays = [[9, 13.5], [16.8, 21.3], [24.6, 32]];
  bays.forEach(([z0, z1], b) => {
    if (b === 0) {
      caja(0.8, 2.0, 3.2, 14.0, z0, z1, 'ladrillo', LAD);
      caja(0.8, 2.0, 14.0, 20.2, z0, z1, 'concreto', GRIS);
    } else {
      caja(0.8, 2.0, 3.2, 20.0, z0, z1, 'ladrillo', b === 1 ? LAD2 : LAD);
    }
    // ground floor columns below the overhang
    caja(0.8, 1.3, 0, 3.2, z0 + 0.1, z0 + 0.6, 'concreto', CON);
    caja(0.8, 1.3, 0, 3.2, z1 - 0.6, z1 - 0.1, 'concreto', CON);
    for (let f = 2; f <= 7; f++) {
      const y = base(f);
      const claro = (f + b) % 3 !== 0 ? CLARO : VID;
      if (b < 2) {
        ventana('izq', z0 + 0.5, z0 + 1.6, y + 0.7, y + 2.2, 0.8, {vidrio: VID, marco: MARCO});
        ventana('izq', z0 + 2.3, z0 + 4.0, y + 0.6, y + 2.2, 0.8, {vidrio: claro, marco: MARCO, nx: 2});
      } else {
        ventana('izq', z0 + 0.7, z0 + 2.4, y + 0.6, y + 2.2, 0.8, {vidrio: claro, marco: MARCO, nx: 2});
        ventana('izq', z0 + 4.4, z0 + 6.1, y + 0.6, y + 2.2, 0.8, {vidrio: VID, marco: MARCO, nx: 2});
      }
    }
  });
  // projecting brick box on top of the second bay
  caja(0.3, 2.0, 17.2, 20.1, 15.4, 18.6, 'ladrillo', LAD);

  // ---------- left facade: balcony columns ----------
  const balc = [[5.8, 9], [13.5, 16.8], [21.3, 24.6]];
  balc.forEach(([z0, z1], b) => {
    for (let f = 2; f <= 7; f++) {
      const y = base(f);
      if (b === 1 && f === 7) continue;
      caja(0, 2.0, y - 0.2, y, z0, z1, 'concreto', LOSA);
      ventana('izq', z0 + 0.3, z1 - 0.3, y + 0.05, y + 2.25, 2.0, {vidrio: VID, marco: MARCO, nx: 3});
      if (f === 2) {
        // solid parapet on the lowest balcony
        caja(0, 0.15, y, y + 1.0, z0, z1, 'concreto', CON);
      } else {
        caja(0, 0.12, y, y + 0.3, z0, z1, 'concreto', GRIS);
        baranda('izq', z0, z1, y + 0.3, 0.06, {alto: 0.75, color: OSC, cada: 0.2});
      }
      baranda('frente', 0.05, 0.8, y, z0 + 0.05, {alto: 1.05, color: OSC, cada: 0.2});
      baranda('fondo', 0.05, 0.8, y, z1 - 0.05, {alto: 1.05, color: OSC, cada: 0.2});
    }
    caja(1.4, 2.0, ROOF - 0.1, 20.0, z0, z1, 'concreto', GRIS);
  });

  // ---------- left facade: ground floor ----------
  for (let i = 0; i < 6; i++) {
    const z = 6.3 + i * 4.2;
    if (i === 1) {
      pano('izq', z, z + 3.2, 0, 2.7, 1.97, 'metal', OSC);
      for (let k = 1; k < 6; k++) caja(1.92, 2.0, k * 0.45, k * 0.45 + 0.04, z, z + 3.2, 'metal', 0x55585b);
    } else {
      ventana('izq', z, z + 3.2, 0.15, 2.7, 2.0, {vidrio: VID, marco: MARCO, nx: 3});
    }
  }
  // entrance next to the corner tower
  ventana('izq', 2.2, 4.8, 0.05, 2.5, 0.8, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0.1, 0.8, 2.65, 2.85, 1.8, 5.2, 'concreto', CON);

  // ---------- main facade ----------
  const F = 0.8;
  for (let f = 2; f <= 7; f++) {
    const y = base(f), y0 = y + 0.7, y1 = y + 2.25;
    const alt = f % 2 === 0;
    if (f === 7) ventana('frente', 4.6, 7.0, y0 - 0.1, y1, F, {vidrio: VID, marco: MARCO, nx: 3});
    else ventana('frente', alt ? 5.1 : 4.7, alt ? 6.9 : 6.5, y0, y1, F, {vidrio: alt ? CLARO : VID, marco: MARCO, nx: 2});
    if (f >= 5) {
      ventana('frente', 7.3, 8.1, y0, y1, F, {vidrio: VID, marco: MARCO});
    } else {
      // small balconies below the duct
      ventana('frente', 7.4, 9.0, y + 0.05, y1, F, {vidrio: VID, marco: MARCO, nx: 2});
      caja(7.2, 9.2, y - 0.2, y, 0, F, 'concreto', LOSA);
      baranda('frente', 7.2, 9.2, y, 0.05, {alto: 1.0, color: OSC, cada: 0.2});
      baranda('izq', 0.05, F, y, 7.25, {alto: 1.0, color: OSC, cada: 0.2});
      baranda('der', 0.05, F, y, 9.15, {alto: 1.0, color: OSC, cada: 0.2});
    }
    ventana('frente', 9.5, 11.1, y0, y1, F, {vidrio: f % 3 ? VID : CLARO, marco: MARCO, nx: 2});
    ventana('frente', 11.7, 12.5, y0, y1, F, {vidrio: VID, marco: MARCO});
    ventana('frente', 13.7, 14.5, y0, y1, F - 0.3, {vidrio: VID, marco: MARCO});
    ventana('frente', 15.9, 17.5, y0, y1, F, {vidrio: f % 3 === 1 ? CLARO : VID, marco: MARCO, nx: 2});
    ventana('frente', 18.1, 18.9, y0, y1, F, {vidrio: VID, marco: MARCO});
    ventana('frente', 19.7, 22.0, y0, y1, F, {vidrio: alt ? VID : CLARO, marco: MARCO, nx: 3});
  }
  // dark metal duct running up past the roof
  caja(8.35, 8.9, 11.0, 21.2, 0.3, 0.85, 'metal', OSC);
  // slightly projecting, taller brick strip
  caja(13.0, 15.2, 0, 20.9, 0.5, 3.0, 'ladrillo', LAD2);
  // ground floor of the main facade
  [[4.7, 7.6], [8.3, 12.4], [15.7, 18.6], [19.2, 22.3]].forEach(([a, b]) => {
    ventana('frente', a, b, 0.4, 2.6, F, {vidrio: VID, marco: MARCO, nx: 4});
  });
  ventana('frente', 13.5, 14.7, 0.05, 2.4, 0.5, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- back facade ----------
  rejilla(2.6, 22.4, 3.2, ROOF, 6, 6, (a0, a1, y0, y1, i, j) => {
    const w = i % 2 ? 0.95 : 0.65;
    ventana('fondo', a0 + w, a1 - w, y0 + 0.7, y0 + 2.2, 32, {vidrio: (i + j) % 3 ? VID : CLARO, marco: MARCO, nx: 2, saliente: 0});
  });

  // ---------- right side: mostly blank party wall, set-in panes ----------
  for (let f = 2; f <= 7; f++) {
    const y = base(f);
    [11, 15, 22, 26].forEach(z => {
      ventana('der', z, z + 1.3, y + 0.8, y + 2.1, 22.9, {vidrio: VID, marco: MARCO, saliente: 0});
    });
  }

  // ---------- roof ----------
  techo(4.2, 22.9, 0.8, 32, ROOF + 0.02, 'concreto', 0x8b8880);
  techo(2.0, 4.2, 5.8, 32, ROOF + 0.02, 'concreto', 0x8b8880);
  // parapets with concrete coping
  caja(4.2, 13.0, ROOF, 20.4, 0.8, 1.0, 'ladrillo', LAD);
  caja(15.2, 22.9, ROOF, 20.4, 0.8, 1.0, 'ladrillo', LAD);
  caja(4.2, 13.0, 20.4, 20.5, 0.75, 1.05, 'concreto', CON);
  caja(15.2, 22.9, 20.4, 20.5, 0.75, 1.05, 'concreto', CON);
  caja(22.7, 22.9, ROOF, 20.4, 1.0, 32, 'ladrillo', LAD);
  caja(2.0, 22.7, ROOF, 20.0, 31.8, 32, 'ladrillo', LAD);
  // stair and lift housing, water tank room
  caja(10.5, 15.5, ROOF, 21.6, 12, 17, 'ladrillo', LAD2);
  techo(10.5, 15.5, 12, 17, 21.62, 'concreto', GRIS);
  pano('frente', 11.2, 12.1, ROOF, 21.4, 11.97, 'metal', OSC);
  caja(16.5, 19.5, ROOF, 20.9, 20, 23, 'concreto', GRIS);
  // skylights and vents
  caja(6.5, 8.5, ROOF, 19.8, 9, 11, 'metal', 0x8e9599);
  techo(6.6, 8.4, 9.1, 10.9, 19.82, 'vidrio', VID);
  caja(6.5, 8.5, ROOF, 19.8, 21, 23, 'metal', 0x8e9599);
  techo(6.6, 8.4, 21.1, 22.9, 19.82, 'vidrio', VID);
  caja(18.5, 19.1, ROOF, 20.9, 6, 6.6, 'metal', 0x6d7073);
  caja(19.8, 20.4, ROOF, 20.9, 6, 6.6, 'metal', 0x6d7073);
}
