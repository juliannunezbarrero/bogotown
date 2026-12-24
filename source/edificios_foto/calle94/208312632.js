export const medidas = { ancho: 18.1, fondo: 33.5, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a42, BR2 = 0x8a4e3a, CO = 0x77776f, CO2 = 0x66675f, DK = 0x2b2826,
        GL = 0x55646b, GD = 0x37434a, WOOD = 0x8a6440, ROOF = 0x7d7a74;
  const H = 2.55; // storey pitch
  const V = {vidrio: GL, marco: DK};
  const win = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, {vidrio: GL, marco: DK, grosor: 0.06, nx: nx || 1, ny: ny || 1});

  // ---------- MAIN MASSING ----------
  caja(3.2, 18.1, 0, 20.6, 3.2, 17.1, 'ladrillo', BR);
  caja(0.05, 18.1, 0, 18.1, 17.1, 33.2, 'ladrillo', BR);
  caja(1.8, 3.2, 0, 19.4, 11.2, 14.0, 'ladrillo', BR2);
  techo(3.4, 17.9, 3.4, 16.9, 20.63, 'concreto', ROOF);
  techo(0.25, 17.9, 17.3, 33.0, 18.13, 'concreto', ROOF);
  // upper parapets
  caja(3.2, 3.4, 20.6, 21, 3.2, 17.1, 'ladrillo', BR);
  caja(17.9, 18.1, 20.6, 21, 3.2, 17.1, 'concreto', CO);
  caja(3.4, 17.9, 20.6, 21, 16.9, 17.1, 'ladrillo', BR);
  caja(11.6, 17.9, 20.6, 21, 3.2, 3.4, 'concreto', CO);
  // rear parapets
  caja(0.05, 0.25, 18.1, 18.6, 17.1, 33.2, 'ladrillo', BR);
  caja(17.9, 18.1, 18.1, 18.6, 17.1, 33.2, 'ladrillo', BR);
  caja(0.25, 17.9, 18.1, 18.6, 33.0, 33.2, 'ladrillo', BR);
  caja(0.25, 3.2, 18.1, 18.6, 17.1, 17.3, 'ladrillo', BR);
  // roof core and skylights
  caja(8.5, 12, 20.6, 22.1, 9.5, 13, 'ladrillo', BR2);
  caja(8.4, 12.1, 22.05, 22.2, 9.4, 13.1, 'concreto', CO);
  pano('frente', 9.7, 10.6, 20.65, 21.9, 9.47, 'metal', 0x55585a);
  caja(5, 7, 20.6, 20.9, 7, 9, 'vidrio', GL);
  caja(8, 10.5, 18.1, 18.5, 23, 25.5, 'vidrio', GL);

  // ---------- LEFT BAY AND PIER ----------
  caja(3.2, 6.8, 2.5, 20.9, 0.6, 3.2, 'ladrillo', BR);
  caja(6.8, 8, 2.5, 21.4, 0.6, 3.2, 'ladrillo', BR);
  caja(3.2, 3.7, 0, 2.5, 0.6, 3.2, 'ladrillo', BR);
  caja(7.8, 8, 0, 2.5, 0.6, 3.2, 'ladrillo', BR);
  caja(3.7, 7.8, 0, 2.5, 1.05, 3.2, 'liso', 0x1d1815);
  // slatted garage door
  for (let i = 0; i < 17; i++) {
    const y = 0.08 + i * 0.142;
    caja(3.7, 7.8, y, y + 0.085, 0.93, 1.05, 'liso', WOOD);
  }
  for (let i = 0; i < 6; i++) {
    const x = 3.7 + i * 0.804;
    caja(x, x + 0.08, 0, 2.5, 0.89, 1.05, 'liso', 0x65472f);
  }
  pano('frente', 5.5, 5.95, 1.5, 1.95, 0.87, 'liso', 0xd5d3c8);
  caja(3.65, 7.85, 2.42, 2.54, 0.54, 0.7, 'metal', DK);
  aviso('frente', 4.5, 7.2, 3.2, 3.5, 0.57, 'EDIFICIO GUARANI', {fondo: BR, tinta: 0x1c1816});
  aviso('frente', 4.8, 6.9, 2.88, 3.1, 0.57, 'CALLE 94 Nº 11A-55', {fondo: BR, tinta: 0x1c1816});
  ventana('frente', 3.7, 6.75, 3.95, 4.95, 0.6, {vidrio: GD, marco: DK, nx: 3});
  // projecting glazed bays with concrete bands
  for (let k = 0; k < 6; k++) {
    const b0 = 5.05 + k * H, y0 = b0 + 0.85, y1 = k === 5 ? 19.65 : b0 + H;
    caja(3.55, 6.8, b0, y0, 0.05, 0.6, 'concreto', CO);
    caja(3.7, 6.8, y0, y1, 0.28, 0.6, 'vidrio', GL);
    win('frente', 3.7, 6.8, y0, y1, 0.28, k % 2 ? 2 : 3, 1);
    if (k < 5) caja(3.7, 6.8, y0 + 0.55, y0 + 0.61, 0.2, 0.28, 'metal', DK);
    caja(3.68, 3.76, y0, y1, 0.22, 0.6, 'metal', DK);
  }
  caja(3.55, 6.8, 19.65, 20.95, 0.05, 0.6, 'concreto', CO);
  techo(3.3, 6.8, 0.7, 3.2, 20.92, 'concreto', ROOF);

  // sloping brick wall beside the garage ramp
  for (const x of [3.2, 3.5])
    cuad([x, 0, -1.4], [x, 0, 0.6], [x, 2.2, 0.6], [x, 0.7, -1.4], 'ladrillo', BR);
  cuad([3.2, 0, -1.4], [3.5, 0, -1.4], [3.5, 0.7, -1.4], [3.2, 0.7, -1.4], 'ladrillo', BR);
  inclinado(3.2, 3.5, 0.7, -1.4, 2.2, 0.6, 'concreto', CO);

  // ---------- CENTRAL BODY ----------
  caja(8, 11.6, 0, 10.9, 1.6, 3.2, 'ladrillo', BR);
  caja(11.6, 15.3, 0, 5.2, 1.6, 3.2, 'ladrillo', BR);
  caja(8, 11.6, 10.9, 16.8, 0, 3.2, 'ladrillo', BR);
  caja(11.6, 15.3, 5.2, 16.8, 0, 3.2, 'ladrillo', BR);
  caja(8.02, 11.6, 10.72, 10.9, 0.03, 1.6, 'concreto', CO2);
  // recessed balconies
  for (let k = 0; k < 2; k++) {
    const b = 5.1 + k * H;
    caja(8, 11.6, b, b + 0.2, 0, 1.6, 'concreto', CO2);
    caja(7.9, 11.6, b, b + 0.72, -0.3, 0, 'concreto', CO);
    caja(7.86, 8.02, b, b + 1.45, -0.3, 0.6, 'concreto', CO);
    baranda('frente', 8.02, 11.6, b + 0.72, -0.12, {alto: 0.65, color: DK, cada: 0.15});
    win('frente', 8.2, 11.4, b + 0.25, b + (k ? 2.75 : 2.4), 1.6, 3, 1);
  }
  // punched windows with concrete sills
  const punched = (a0, a1, k) => {
    const y = 6.5 + k * H;
    caja(a0 - 0.04, a1 + 0.04, y - 0.38, y, -0.04, 0.02, 'concreto', CO);
    caja(a0 - 0.04, a1 + 0.04, y + 1.35, y + 1.47, -0.03, 0.02, 'concreto', CO2);
    win('frente', a0, a1, y, y + 1.35, 0, 2, 1);
  };
  for (let k = 0; k < 4; k++) punched(12.1, 13.75, k);
  for (let k = 2; k < 4; k++) punched(9.6, 11.2, k);
  // first floor behind the terrace fence
  ventana('frente', 8.4, 11.4, 3.3, 4.9, 1.6, {vidrio: GD, marco: DK, nx: 4});
  ventana('frente', 12, 15, 3.3, 4.9, 1.6, {vidrio: GD, marco: DK, nx: 3});

  // top left of the central body: concrete panel, box window, glazed attic
  caja(8, 11.6, 16.8, 19.35, 0.15, 3.2, 'concreto', CO);
  caja(9.2, 11.5, 16.75, 19.2, -0.4, 0.15, 'ladrillo', BR2);
  caja(9.38, 11.32, 16.95, 19.02, -0.5, -0.4, 'concreto', CO2);
  win('frente', 9.55, 11.15, 17.25, 18.8, -0.5, 1, 1);
  caja(8, 11.6, 19.35, 20.65, 0.35, 3.2, 'vidrio', GL);
  win('frente', 8, 11.6, 19.35, 20.65, 0.35, 3, 1);
  win('der', 0.35, 3.2, 19.35, 20.65, 11.6, 2, 1);
  caja(8, 11.6, 20.65, 21, 0, 3.2, 'concreto', CO);

  // ---------- TERRACE WITH PERGOLAS ----------
  techo(11.6, 15.3, 0.2, 3.2, 16.83, 'concreto', ROOF);
  caja(11.6, 15.3, 16.8, 17, 0, 0.2, 'concreto', CO);
  win('frente', 12, 14.6, 16.95, 18.6, 3.2, 3, 1);
  win('frente', 12, 14.6, 19.3, 20.4, 3.2, 3, 1);
  caja(11.6, 14.5, 18.75, 19.2, 0, 0.35, 'concreto', CO);
  for (let i = 0; i < 5; i++) {
    const x = 11.75 + i * 0.64;
    caja(x, x + 0.18, 18.8, 19.12, 0.35, 3.2, 'concreto', CO2);
  }
  caja(11.6, 15.3, 20.6, 21, 0, 0.35, 'concreto', CO);
  caja(15.1, 15.3, 20.6, 21, 0.35, 3.2, 'concreto', CO);
  caja(15.3, 17.6, 20.6, 21, 1.2, 1.5, 'concreto', CO);
  for (let i = 0; i < 5; i++) {
    const x = 11.85 + i * 0.66;
    caja(x, x + 0.18, 20.65, 20.95, 0.35, 3.2, 'concreto', CO2);
  }
  for (let i = 0; i < 3; i++) {
    const x = 15.8 + i * 0.66;
    caja(x, x + 0.18, 20.65, 20.95, 1.5, 3.2, 'concreto', CO2);
  }

  // ---------- RIGHT RECESSED BAY ----------
  caja(15.3, 17.6, 0, 19, 2.6, 3.2, 'ladrillo', BR);
  caja(17.6, 18.1, 0, 21, 1.2, 3.2, 'concreto', CO);
  for (let k = 0; k < 4; k++) {
    const b = 5.2 + k * H;
    caja(15.3, 17.6, b, b + 0.68, 1.2, 2.6, 'concreto', CO);
    if (k < 2) {
      caja(15.3, 17.6, b + 0.68, b + H, 1.45, 2.6, 'vidrio', GL);
      win('frente', 15.3, 17.6, b + 0.68, b + H, 1.45, 2, 2);
    } else {
      win('frente', 15.4, 17.5, b + 0.7, b + 2.4, 2.6, 2, 1);
      baranda('frente', 15.3, 17.6, b + 0.68, 1.3, {alto: 0.75, color: DK, cada: 0.14});
    }
  }
  caja(15.3, 17.6, 15.4, 16.7, 1.3, 2.6, 'ladrillo', BR);
  win('frente', 15.4, 17.5, 16.9, 18.4, 2.6, 2, 1);
  win('frente', 15.6, 17.4, 19.2, 20.4, 3.2, 2, 1);
  ventana('frente', 15.4, 17.5, 3.3, 4.9, 2.6, {vidrio: GD, marco: DK, nx: 2});

  // ---------- FRONT TERRACE WALL AND FENCE ----------
  caja(8, 18.1, 0, 3.1, -1.15, 1.6, 'ladrillo', BR);
  caja(15.3, 17.6, 0, 3.1, 1.6, 2.6, 'concreto', CO2);
  techo(8.05, 18, -1.1, 1.2, 3.12, 'concreto', ROOF);
  caja(8, 18.1, 0, 3.25, -1.4, -1.15, 'ladrillo', BR);
  caja(8, 18.1, 3.25, 3.33, -1.42, -1.12, 'ladrillo', BR2);
  caja(8, 18.1, 0, 0.5, -1.48, -1.4, 'concreto', CO2);
  baranda('frente', 8.05, 18.05, 3.33, -1.27, {alto: 2, color: DK, cada: 0.17});
  baranda('izq', -1.27, 0.6, 3.1, 8.08, {alto: 2.2, color: DK, cada: 0.17});
  for (let i = 0; i < 5; i++) {
    const x = 8.05 + i * 2.48;
    caja(x, x + 0.08, 3.3, 5.35, -1.31, -1.23, 'metal', DK);
  }
  // vent, wall lamps and round lamp by the garage
  caja(8.7, 9.05, 0.3, 1.35, -1.5, -1.4, 'metal', DK);
  for (let i = 0; i < 6; i++)
    pano('frente', 8.74, 9.01, 0.4 + i * 0.15, 0.46 + i * 0.15, -1.5, 'metal', 0x6a655e);
  for (const x of [11, 16]) caja(x, x + 0.14, 2.5, 2.7, -1.49, -1.4, 'metal', 0x4a4744);
  caja(7.55, 7.95, 2.8, 3.2, 0.35, 0.6, 'metal', 0x1e1e20);
  caja(8.15, 8.28, 3.33, 3.6, -1.36, -1.2, 'liso', 0xd9672b);

  // ---------- LEFT SIDE ----------
  pano('izq', 4.6, 5.8, 0, 2.3, 3.18, 'metal', DK);
  win('izq', 4.7, 5.7, 0.1, 2.2, 3.18, 2, 1);
  for (let k = 0; k < 7; k++) {
    const y = 3.9 + k * H - (k ? 0.1 : 0);
    if (k === 3 || k === 4) {
      caja(3.12, 3.2, y - 0.2, y, 5.4, 8.8, 'concreto', CO);
      win('izq', 5.5, 8.7, y, y + 1.3, 3.2, 3, 1);
    } else if (k < 6) {
      win('izq', 5.3, 6.1, y, y + 1.2, 3.2);
      if (k < 3) win('izq', 7.4, 8.1, y + 0.3, y + 1.2, 3.2);
    }
    if (k < 6) {
      win('izq', 9.8, 10.7, y, y + 1.3, 3.2);
      win('izq', 12, 13.2, y, y + 1.3, 1.8, 2, 1);
      win('izq', 15, 16.3, y, y + 1.3, 3.2, 2, 1);
    }
  }
  // projecting brick box on the upper side wall
  caja(2.5, 3.2, 16.1, 18.9, 7.1, 9.2, 'ladrillo', BR2);
  win('izq', 7.4, 8.9, 16.8, 18.2, 2.5, 2, 1);
  // rear wing, left side
  for (let k = 0; k < 6; k++) {
    const y = 1.5 + k * H + 1.2;
    win('izq', 18.4, 20.4, y, y + 1.3, 0.05, 2, 1);
    win('izq', 22, 22.8, y + 0.2, y + 1.3, 0.05);
    win('izq', 24.6, 27, y, y + 1.3, 0.05, 3, 1);
    win('izq', 29.2, 31.2, y, y + 1.3, 0.05, 2, 1);
    pano('izq', 24.5, 27.1, y - 0.3, y, 0.03, 'concreto', CO);
    win('frente', 0.9, 2.3, y, y + 1.3, 17.1, 2, 1);
  }

  // ---------- BACK ----------
  for (let k = 0; k < 6; k++) {
    const y = 2.6 + k * H;
    rejilla(0.8, 17.4, y, y + 1.5, 5, 1, (a0, a1, y0, y1, i) => {
      win('fondo', a0, a1, y0, y1, 33.2, i % 2 ? 2 : 3, 1);
      caja(a0, a1, y0 - 0.35, y0, 33.18, 33.26, 'concreto', CO);
    }, {margenX: 0.5, margenY: 0});
  }
  pano('fondo', 8.4, 9.6, 0, 2.1, 33.23, 'metal', DK);
  win('fondo', 5, 8, 18.9, 20.2, 17.1, 3, 1);
  win('fondo', 11, 14, 18.9, 20.2, 17.1, 3, 1);

  // ---------- RIGHT SIDE (party wall) ----------
  for (let k = 1; k < 7; k++)
    pano('der', 3.2, 17.1, 2.45 + k * H, 2.7 + k * H, 18.1 - 0.0, 'concreto', CO);
}
