export const medidas = { ancho: 13.0, fondo: 31.7, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdcd8, W2 = 0xcfcfcb, J = 0xb4b4b0, DK = 0x24272a, GL = 0x39424a, GD = 0x2b3238;
  const RED = 0xd8232a, YEL = 0xf6b21b, GR = 0x9a9a96, ROOF = 0x77777a, SOF = 0x55575a;
  const under = (x0, x1, z0, z1, y, c) => cuad([x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],'liso',c);

  // ---------- main volumes ----------
  caja(1.0, 6.9, 0, 6.1, 1.0, 1.8, 'liso', W);
  caja(6.9, 9.2, 2.9, 6.1, 1.0, 1.8, 'liso', W2);
  caja(9.2, 12.98, 0, 6.1, 1.0, 1.8, 'liso', W2);
  caja(1.0, 12.98, 0, 6.1, 1.8, 23.4, 'liso', W);
  caja(0.6, 12.98, 6.1, 18.3, 0.6, 23.4, 'liso', W);
  caja(9.2, 12.98, 3.7, 6.1, 0.6, 1.0, 'liso', W2);
  // blank rear tower on the left side, down to the ground
  caja(0.1, 3.3, 0, 19.7, 20.0, 23.4, 'liso', W);
  // rear volumes around the light well
  caja(3.45, 12.98, 0, 18.3, 23.4, 29.3, 'concreto', 0xc4c4bf);
  caja(9.45, 12.98, 0, 18.3, 29.3, 31.6, 'concreto', 0xc4c4bf);
  caja(0.25, 3.45, 0, 15.1, 25.75, 29.3, 'concreto', 0xa3a5a6);

  // soffits of the overhang
  under(0.6, 9.2, 0.6, 1.0, 6.09, SOF);
  under(0.6, 1.0, 1.0, 20.0, 6.09, SOF);
  under(6.9, 9.2, 1.0, 1.8, 2.89, SOF);
  for (let i = 0; i < 4; i++) under(1.8 + i * 1.9, 2.0 + i * 1.9, 0.68, 0.88, 6.08, 0xf4f1e4);

  // ---------- horizontal bands ----------
  const top = 19.6;
  for (let k = 0; k < 5; k++) {
    const y0 = 6.1 + k * 3, y1 = y0 + 1.5;
    // front band with chamfered right end
    caja(1.1, 7.9, y0, y1, 0.1, 0.6, 'liso', W);
    cuad([7.9,y0,0.1],[8.3,y0,0.4],[8.3,y1,0.4],[7.9,y1,0.1],'liso',W2);
    cuad([7.9,y1,0.1],[8.3,y1,0.4],[8.3,y1,0.6],[7.9,y1,0.6],'liso',W);
    cuad([7.9,y0,0.1],[8.3,y0,0.4],[8.3,y0,0.6],[7.9,y0,0.6],'liso',SOF);
    under(1.1, 7.9, 0.1, 0.6, y0, SOF);
    for (let x = 1.7; x < 7.8; x += 0.62)
      pano('frente', x, x + 0.018, y0, y1, 0.09, 'liso', J);
    // side band
    const parts = k < 4 ? [[1.1, 20.0, y1]] : [[1.1, 9.0, top], [9.0, 20.0, 18.95]];
    for (const [a, b, yt] of parts) {
      caja(0.1, 0.6, y0, yt, a, b, 'liso', W);
      under(0.1, 0.6, a, b, y0, SOF);
      for (let z = a + 0.7; z < b - 0.2; z += 0.9)
        pano('izq', z, z + 0.018, y0, yt, 0.09, 'liso', J);
    }
  }

  // louvred narrow pane
  const louver = (cara, a0, a1, y0, y1, p) => {
    pano(cara, a0, a1, y0, y1, p, 'metal', 0x34383b);
    const n = Math.max(3, Math.round((y1 - y0) / 0.13));
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.3) * (y1 - y0) / n;
      pano(cara, a0 + 0.04, a1 - 0.04, y, y + 0.04, p - 0.015, 'metal', 0x6a6e70);
    }
  };

  // ---------- strip windows, 4 floors ----------
  for (let k = 0; k < 4; k++) {
    const y0 = 7.6 + k * 3, y1 = y0 + 1.5;
    let x = 1.1;
    const ws = [0.5, 2.8, 0.5, 2.8, 0.5];
    for (let i = 0; i < 5; i++) {
      ventana('frente', x, x + ws[i], y0, y1, 0.6, {vidrio: i % 2 ? GL : GD, marco: DK, grosor: 0.05});
      if (i === 0 || i === 4) louver('frente', x + 0.06, x + ws[i] - 0.06, y0 + 0.06, y0 + 0.5, 0.53);
      x += ws[i];
    }
    for (let j = 0; j < 6; j++) {
      const z = 1.3 + j * 3.1;
      ventana('izq', z, z + 0.5, y0, y1, 0.6, {vidrio: GD, marco: DK, grosor: 0.05});
      ventana('izq', z + 0.5, z + 3.1, y0, y1, 0.6, {vidrio: GL, marco: DK, grosor: 0.05, nx: 2});
    }
  }

  // ---------- white wall between strips and curtain wall, and right edge ----------
  caja(8.2, 9.2, 6.1, top, 0.4, 0.8, 'liso', W);
  under(8.2, 9.2, 0.4, 0.6, 6.1, SOF);
  caja(12.6, 12.98, 0, top, 0.35, 1.0, 'liso', W);
  caja(9.2, 12.6, 18.3, top, 0.4, 0.8, 'liso', W);
  under(9.2, 12.6, 0.4, 0.6, 18.3, SOF);
  for (let i = 1; i < 14; i++) {
    const y = 6.1 + i * 0.96;
    pano('frente', 8.3, 9.2, y, y + 0.018, 0.39, 'liso', J);
    pano('frente', 12.6, 12.98, y, y + 0.018, 0.34, 'liso', J);
  }
  for (let x = 9.9; x < 12.5; x += 0.8) pano('frente', x, x + 0.018, 18.3, top, 0.39, 'liso', J);

  // ---------- full-height glass curtain wall ----------
  const cx = [9.2, 10.55, 11.9, 12.6];
  const rows = [];
  for (let k = 0; k < 4; k++) {
    const t = 18.3 - 3 * k;
    rows.push([t - 1.95, t, 1], [t - 3, t - 1.95, 0]);
  }
  rows.push([4.35, 6.3, 1], [3.7, 4.35, 0]);
  for (const [a, b, tall] of rows) {
    for (let c = 0; c < 3; c++) {
      ventana('frente', cx[c], cx[c + 1], a, b, 0.6, {vidrio: tall ? 0x3f4a52 : 0x2c3338, marco: DK, grosor: 0.05, saliente: 0.08});
      if (c === 2 && tall && a > 6) louver('frente', 11.97, 12.53, a + 0.06, a + 0.85, 0.52);
    }
  }

  // ---------- second level, front ----------
  ventana('frente', 1.9, 6.2, 3.75, 6.0, 1.0, {vidrio: GL, marco: DK, nx: 2});
  aviso('frente', 3.75, 5.2, 4.25, 5.25, 0.9, 'ARRIENDO VENTA', {fondo: 0x2c3563, tinta: 0xc9cbe0});
  ventana('frente', 6.95, 9.2, 3.75, 6.0, 1.0, {vidrio: GD, marco: DK, nx: 3});
  // leaning white pier
  cuad([6.2,0,0.96],[6.9,0,0.96],[6.9,6.09,0.7],[6.1,6.09,0.7],'liso',W);
  cuad([6.2,0,0.96],[6.2,0,1.0],[6.1,6.09,1.0],[6.1,6.09,0.7],'liso',W2);
  cuad([6.9,0,0.96],[6.9,0,1.0],[6.9,6.09,1.0],[6.9,6.09,0.7],'liso',W2);

  // ---------- ground floor, front ----------
  ventana('frente', 1.9, 6.15, 0.3, 2.9, 1.0, {vidrio: 0x34505a, marco: DK, nx: 3});
  aviso('frente', 3.7, 5.0, 0.4, 1.35, 0.92, 'Andatti', {fondo: 0xa9d6d8, tinta: 0x7a2f22});
  pano('frente', 5.05, 5.95, 0.4, 1.0, 0.92, 'liso', 0xa9d6d8);
  aviso('frente', 4.85, 5.65, 1.55, 2.65, 0.92, '50 40', {fondo: 0xc4e2df, tinta: 0xc23a35});
  // red fascia
  caja(1.88, 9.2, 2.9, 3.72, 0.68, 1.0, 'liso', RED);
  under(1.88, 9.2, 0.68, 1.0, 2.9, 0x8d1a1e);
  aviso('frente', 2.05, 3.05, 2.98, 3.64, 0.66, '24 HORAS', {fondo: RED, tinta: 0xffd23c});
  // OXXO logo box
  caja(6.95, 9.18, 2.84, 3.8, 0.5, 0.68, 'liso', YEL);
  under(6.95, 9.18, 0.5, 0.68, 2.84, YEL);
  pano('frente', 7.03, 9.1, 2.98, 3.66, 0.485, 'liso', 0xf5f2ea);
  aviso('frente', 7.08, 9.05, 3.03, 3.61, 0.47, 'OXXO', {fondo: RED, tinta: 0xffffff});
  // recessed store entrance
  ventana('frente', 7.0, 9.1, 0.05, 2.8, 1.8, {vidrio: 0x2a2f31, marco: 0x4a4d4f, nx: 3});
  pano('frente', 6.95, 7.45, 0.1, 2.0, 1.7, 'liso', RED);
  cuad([6.95,0.1,1.7],[6.95,0.1,1.8],[6.95,2.0,1.8],[6.95,2.0,1.7],'liso',RED);
  // bank signs and ATM lobby
  caja(9.2, 12.6, 3.0, 3.7, 0.55, 1.0, 'liso', 0xe6e8ea);
  under(9.2, 12.6, 0.55, 1.0, 3.0, SOF);
  aviso('frente', 9.25, 11.1, 3.05, 3.65, 0.53, 'Banco de Bogotá', {fondo: 0x1c4fae, tinta: 0xffffff});
  aviso('frente', 11.15, 12.55, 3.05, 3.65, 0.53, 'Red Aval', {fondo: 0xe9ecef, tinta: 0x2a57a5});
  ventana('frente', 9.3, 12.55, 0.1, 2.95, 1.0, {vidrio: 0x8b9294, marco: 0x8f9495, nx: 3});
  cuad([10.5,0.5,0.92],[11.2,0.5,0.92],[11.9,1.5,0.92],[11.2,1.5,0.92],'liso',0xe3b23a);
  cuad([10.5,2.4,0.92],[10.7,2.4,0.92],[11.9,1.5,0.92],[11.6,1.5,0.92],'liso',0xe8e6de);
  cuad([9.6,2.3,0.92],[9.8,2.3,0.92],[10.3,1.4,0.92],[10.1,1.4,0.92],'liso',0xe8e6de);

  // ---------- ground and second level, left side ----------
  for (let j = 0; j < 6; j++) {
    const z = 2.0 + j * 3, e = z + 2.75;
    ventana('izq', z, e, 0.3, 2.9, 1.0, {vidrio: 0x33444c, marco: DK, nx: 2});
    ventana('izq', z, e, 3.75, 6.0, 1.0, {vidrio: GL, marco: DK, nx: 2});
  }
  caja(0.8, 1.0, 2.9, 3.72, 1.9, 13.9, 'liso', RED);
  under(0.8, 1.0, 1.9, 13.9, 2.9, 0x8d1a1e);
  caja(0.72, 0.8, 2.84, 3.8, 2.6, 4.8, 'liso', YEL);
  aviso('izq', 2.7, 4.7, 2.98, 3.66, 0.7, 'OXXO', {fondo: RED, tinta: 0xffffff});
  pano('izq', 11.1, 13.6, 0.4, 2.8, 0.9, 'liso', 0xc9252c);
  caja(0.92, 1.0, 2.9, 3.72, 13.9, 19.9, 'liso', W2);

  // rear tower panel joints
  for (let i = 1; i < 20; i++) pano('izq', 20.0, 23.4, i * 0.98, i * 0.98 + 0.018, 0.09, 'liso', J);
  for (let i = 1; i < 4; i++) pano('izq', 20 + i * 0.85, 20.018 + i * 0.85, 0, 19.7, 0.09, 'liso', J);

  // ---------- roof ----------
  techo(0.6, 12.98, 0.6, 23.4, 18.32, 'concreto', ROOF);
  techo(3.45, 12.98, 23.4, 29.3, 18.32, 'concreto', ROOF);
  techo(9.45, 12.98, 29.3, 31.6, 18.32, 'concreto', ROOF);
  techo(0.25, 3.45, 25.75, 29.3, 15.12, 'concreto', ROOF);
  caja(0.6, 1.1, 18.3, 19.4, 0.6, 1.1, 'liso', W);
  caja(12.73, 12.98, 18.3, 19.0, 1.0, 31.6, 'liso', W2);
  caja(3.45, 9.45, 18.3, 18.95, 29.05, 29.3, 'concreto', GR);
  caja(9.45, 12.73, 18.3, 18.95, 31.35, 31.6, 'concreto', GR);
  caja(9.45, 9.7, 18.3, 18.95, 29.3, 31.35, 'concreto', GR);
  caja(3.45, 3.7, 18.3, 18.95, 23.4, 29.05, 'concreto', GR);
  caja(0.1, 0.6, 18.95, 19.02, 9.0, 20.0, 'metal', 0x3a3c3e);
  // stair / machine room
  caja(3.3, 8.0, 18.3, 21.2, 17.8, 22.8, 'liso', W);
  techo(3.3, 8.0, 17.8, 22.8, 21.22, 'concreto', ROOF);
  for (let i = 0; i < 3; i++)
    ventana('izq', 18.2 + i * 1.5, 19.2 + i * 1.5, 20.1, 20.8, 3.3, {vidrio: GD, marco: DK});
  ventana('frente', 5.0, 6.0, 18.4, 20.5, 17.8, {vidrio: GD, marco: 0x6a6e70});
  caja(9.2, 11.0, 18.3, 19.3, 12.0, 13.6, 'metal', 0x9da1a3);
  // black flue and antenna
  caja(0.5, 0.85, 19.7, 21.6, 22.6, 22.95, 'metal', 0x2a2a2c);
  caja(0.42, 0.93, 21.6, 21.75, 22.52, 23.03, 'metal', 0x2a2a2c);
  caja(4.5, 4.58, 21.2, 22.9, 20.5, 20.58, 'metal', 0x8a4a42);
  caja(4.2, 4.88, 22.3, 22.35, 20.52, 20.56, 'metal', 0x8a4a42);

  // ---------- back facades (inferred) ----------
  for (let k = 0; k < 6; k++) {
    const y0 = 1.0 + k * 3.03, y1 = y0 + 1.4;
    for (let i = 0; i < 2; i++)
      ventana('fondo', 4.1 + i * 2.6, 6.2 + i * 2.6, y0, y1, 29.3, {vidrio: GL, marco: DK, nx: 2});
    ventana('fondo', 10.1, 12.4, y0, y1, 31.6, {vidrio: GL, marco: DK, nx: 2});
    if (k < 5) ventana('fondo', 0.9, 2.8, y0, y1, 29.3, {vidrio: GL, marco: DK, nx: 2});
  }
}
