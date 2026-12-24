export const medidas = { ancho: 19, fondo: 31.4, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0xa3a095, JUNTA = 0x75736b, OSC = 0x2b2d30, PIER = 0x565a5e;
  const BEIGE = 0xb5a981, ROJO = 0xb8322c, LAT = 0x686f78, VID = 0x3f4d50, VERDE = 0x66807c;
  const GRADA = 0xa9aaa8, TECHO = 0x7d7c78, NAVY = 0x1b1c46;
  const X0 = 5, XR = 19, ROOF = 20.8, TOPI = 22.4, TOPD = 21.4, ZB = 24;

  // ---------- Main volumes ----------
  caja(X0, 12, 0, ROOF, 1.7, ZB, 'liso', PANEL);
  caja(12, XR, 0, ROOF, 1.7, ZB, 'liso', LAT);
  techo(X0 + 0.3, XR - 0.3, 1.7, ZB - 0.3, ROOF + 0.02, 'concreto', TECHO);
  // lower floors, set back under the overhang
  caja(X0, 10.9, 0, 7.1, 1.2, 1.7, 'liso', OSC);
  caja(12.1, XR, 0, 4.6, 1.2, 1.7, 'liso', OSC);
  // upper front blocks, behind the cladding
  caja(6.3, 10.9, 7.1, ROOF, 0.4, 1.7, 'liso', PANEL);
  caja(12.1, XR, 4.6, ROOF, 0.4, 1.7, 'liso', PANEL);
  // top of the central slot
  caja(10.9, 12.1, 16.4, ROOF, 0, 1.7, 'liso', PANEL);
  caja(10.9, 12.1, ROOF, TOPD, 0, 0.4, 'liso', PANEL);
  // left corner: ledge, recessed beige panel, top
  caja(X0, 6.3, 7.1, 8.3, 0, 1.7, 'liso', PANEL);
  caja(X0, 6.3, 8.3, 19.3, 1.0, 1.7, 'liso', BEIGE);
  caja(X0, 6.3, 19.3, ROOF, 0, 1.7, 'liso', PANEL);
  caja(X0, 6.3, ROOF, TOPI, 0, 0.4, 'liso', PANEL);
  pano('izq', 0, 1.0, 8.3, 19.3, 6.29, 'liso', BEIGE);
  for (let y = 11; y < 19; y += 2.75) pano('frente', X0, 6.3, y, y + 0.03, 0.99, 'liso', 0x8d8463);
  // soffits
  const soffit = (a, b, y, z0, z1, c) => cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'liso', c);
  soffit(X0, 10.9, 7.09, 0, 1.2, 0x55575a);
  soffit(12.1, XR, 4.59, 0, 1.2, 0x55575a);
  soffit(10.9, 12.1, 16.39, 0, 1.7, 0x4a4b4d);
  soffit(X0, 6.3, 19.29, 0, 1.0, 0x77756d);

  // ---------- Clad front with truly recessed windows ----------
  const H = 1.6;
  const fachada = (xa, xb, yb, yt, wins, sills) => {
    let y = yb;
    const bandas = [];
    for (const s of sills) { bandas.push([y, s]); y = s + H; }
    bandas.push([y, yt]);
    for (const [a, b] of bandas) {
      caja(xa, xb, a, b, 0, 0.4, 'liso', PANEL);
      for (let x = xa + 1.15; x < xb - 0.3; x += 1.15)
        pano('frente', x, x + 0.025, a, b, -0.012, 'liso', JUNTA);
    }
    for (const s of sills) {
      let x = xa;
      for (const [a, b] of wins) {
        caja(x, a, s, s + H, 0, 0.4, 'liso', PANEL);
        x = b;
        ventana('frente', a, b, s, s + H, 0.4, {vidrio: VID, marco: OSC, grosor: 0.09, nx: 1, ny: 1});
        caja(a, a + 0.05, s, s + H, 0.02, 0.4, 'liso', OSC);
        caja(b - 0.05, b, s, s + H, 0.02, 0.4, 'liso', OSC);
        cuad([a, s + H - 0.01, 0.02], [b, s + H - 0.01, 0.02], [b, s + H - 0.01, 0.4], [a, s + H - 0.01, 0.4], 'liso', OSC);
        caja(a - 0.05, b + 0.05, s - 0.1, s + 0.02, -0.08, 0.4, 'metal', 0x5c5b57);
      }
      caja(x, xb, s, s + H, 0, 0.4, 'liso', PANEL);
      pano('frente', xa, xb, s - 0.55, s - 0.52, -0.014, 'liso', JUNTA);
      pano('frente', xa, xb, s + H + 0.3, s + H + 0.33, -0.014, 'liso', JUNTA);
    }
  };
  fachada(6.3, 10.9, 7.1, TOPI, [[6.7, 8.4], [8.9, 10.6]], [8.7, 11.7, 14.7, 17.7]);
  fachada(12.1, XR, 4.6, TOPD, [[12.6, 14.4], [15.6, 17.4]], [5.7, 8.7, 11.7, 14.7, 17.7]);
  pano('frente', X0, 10.9, 20.9, 20.93, -0.016, 'liso', JUNTA);

  // ---------- Central slot and red column ----------
  ventana('frente', 10.95, 12.05, 0.9, 16.3, 1.7, {vidrio: 0x23292c, marco: OSC, nx: 1, ny: 7});
  const cilindro = (cx, cz, r0, r1, y0, y1, n, col) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
           [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  cilindro(11.5, 0.95, 0.56, 0.56, 0, 16.4, 16, ROJO);
  // red stack above the roof
  cilindro(11.5, 1.5, 0.5, 0.5, ROOF, 22.3, 14, 0xa9554c);
  cilindro(11.5, 1.5, 0.5, 0.33, 22.3, 22.6, 14, 0xa9554c);
  cilindro(11.5, 1.5, 0.33, 0.28, 22.6, 23.7, 14, 0xa9554c);
  cilindro(11.5, 1.5, 0.28, 0.02, 23.7, 24, 14, 0xa9554c);

  // ---------- Terrace and steps ----------
  caja(X0, XR, 0, 0.9, -0.3, 1.2, 'concreto', GRADA);
  for (let i = 0; i < 4; i++)
    caja(X0, XR, 0, 0.18 * (i + 1), -1.5 + 0.3 * i, -0.3, 'concreto', i % 2 ? GRADA : 0x9d9e9c);
  // dark sloping side walls
  const flanco = (a, b) => {
    caja(a, b, 0, 1.5, -0.3, 0.9, 'liso', 0x34363a);
    inclinado(a, b, 0.6, -1.5, 1.5, -0.3, 'liso', 0x4a4c50);
    pano('frente', a, b, 0, 0.6, -1.5, 'liso', 0x34363a);
    for (const x of [a, b])
      cuad([x, 0, -1.5], [x, 0, -0.3], [x, 1.5, -0.3], [x, 0.6, -1.5], 'liso', 0x34363a);
  };
  flanco(X0, 5.6);
  flanco(18.3, XR);

  // ---------- Left lobby: double-height glazing ----------
  caja(X0, 5.85, 0.9, 7.1, 0.5, 1.2, 'liso', PIER);
  ventana('frente', 5.9, 10.7, 4.35, 7.0, 1.2, {vidrio: VERDE, marco: 0x3a3f41, nx: 5, ny: 2});
  caja(5.85, 10.9, 4.1, 4.35, 1.05, 1.2, 'metal', 0x3a3f41);
  ventana('frente', 5.9, 7.7, 0.95, 4.1, 1.2, {vidrio: 0x788580, marco: 0x4a4f50, nx: 2, ny: 1});
  pano('frente', 5.98, 7.62, 3.0, 3.06, 1.12, 'metal', 0x4a4f50);
  aviso('frente', 6.4, 7.2, 3.2, 3.55, 1.11, '81-30', {fondo: 0x5b6766, tinta: 0xffffff});
  caja(7.7, 7.95, 0.9, 4.1, 1.05, 1.2, 'liso', 0x1c1d1f);
  ventana('frente', 7.95, 10.7, 1.7, 4.1, 1.2, {vidrio: 0x59625f, marco: 0x1c1d1f, nx: 4, ny: 3});
  rejilla(7.95, 10.7, 1.0, 1.68, 3, 1, (a, b, c, d) => {
    pano('frente', a, b, c, d, 1.15, 'liso', 0xd3d5d6);
    pano('frente', a, b, c - 0.02, c, 1.14, 'liso', OSC);
  }, {margenX: 0.03, margenY: 0.02});
  caja(7.95, 10.7, 0.9, 1.68, 1.16, 1.2, 'liso', OSC);

  // ---------- Right shop ----------
  caja(12.1, 12.7, 0.9, 4.6, 0.7, 1.2, 'liso', 0x4b4d52);
  caja(18.6, XR, 0.9, 4.6, 0.7, 1.2, 'liso', 0x27282c);
  caja(12.7, 18.6, 3.45, 4.5, 0.75, 1.2, 'liso', NAVY);
  pano('frente', 12.7, 18.6, 4.42, 4.5, 0.73, 'liso', 0x3448ff);
  aviso('frente', 13.0, 17.6, 3.6, 4.3, 0.73, 'K-FOOD ANTENNA SHOP', {fondo: NAVY, tinta: 0xf0eef8});
  aviso('frente', 17.7, 18.5, 3.55, 3.85, 0.73, '81-24', {fondo: NAVY, tinta: 0xffffff});
  ventana('frente', 12.75, 14.5, 0.95, 3.45, 1.2, {vidrio: 0x4b4a4c, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 14.5, 16.6, 0.95, 3.45, 1.2, {vidrio: 0x24262c, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 16.6, 18.55, 0.95, 3.45, 1.2, {vidrio: 0x4b4a4c, marco: OSC, nx: 2, ny: 1});
  aviso('frente', 12.9, 13.5, 1.1, 2.1, 1.11, 'K-FOOD', {fondo: 0xe3b52c, tinta: 0xb3261e});
  aviso('frente', 13.75, 14.35, 1.1, 2.1, 1.11, 'RAMEN', {fondo: 0xc5342b, tinta: 0xffffff});
  aviso('frente', 16.75, 17.45, 1.1, 2.0, 1.11, 'K-FOOD', {fondo: 0xe8c848, tinta: 0x7a1f1a});
  aviso('frente', 17.65, 18.45, 1.1, 2.9, 1.11, 'KOREA', {fondo: 0xc0302c, tinta: 0xffffff});

  // ---------- Left side ----------
  for (let i = 0; i < 5; i++) {
    const y = 8.15 + 3 * i;
    pano('izq', 1.7, ZB, y, y + 0.03, X0 - 0.012, 'liso', JUNTA);
  }
  for (let z = 3; z < ZB; z += 2.4)
    pano('izq', z, z + 0.025, 7.1, ROOF, X0 - 0.01, 'liso', JUNTA);
  pano('izq', 1.7, 18.1, 0, 7.1, X0 - 0.02, 'liso', PIER);
  for (let r = 0; r < 4; r++)
    for (const z of [3.4, 6.2, 9.0, 11.8, 14.6])
      ventana('izq', z, z + 1.5, 8.7 + 3 * r, 10.3 + 3 * r, X0 - 0.01, {vidrio: VID, marco: OSC, grosor: 0.1, nx: 1, ny: 1});
  ventana('izq', 1.9, 8.3, 4.5, 6.8, X0 - 0.02, {vidrio: VID, marco: OSC, nx: 5, ny: 2});
  ventana('izq', 1.9, 8.3, 1.5, 3.9, X0 - 0.02, {vidrio: 0x333c3f, marco: OSC, nx: 4, ny: 2});
  cuad([X0 - 0.1, 3.9, 1.9], [X0 - 0.1, 4.3, 1.9], [X0 - 0.1, 4.5, 8.3], [X0 - 0.1, 4.1, 8.3], 'liso', 0xc6c8c8);
  // low side terrace
  caja(0, X0, 0, 1.2, 3.6, 7.8, 'concreto', 0x6b6d6f);
  baranda('frente', 0.05, 4.9, 1.2, 3.65, {alto: 1, color: 0x1f2022, cada: 0.3});
  baranda('izq', 3.65, 7.75, 1.2, 0.05, {alto: 1, color: 0x1f2022, cada: 0.3});

  // ---------- Right side: blank painted party wall ----------
  pano('der', 10.5, 10.53, 0, ROOF, XR - 0.001 + 0.001, 'liso', 0x5d646d);
  for (let i = 0; i < 5; i++)
    pano('der', 0, 1.7, 5.15 + 3 * i, 5.18 + 3 * i, XR, 'liso', JUNTA);

  // ---------- Parapets ----------
  caja(X0, X0 + 0.3, ROOF, TOPI, 0.4, 10, 'liso', PANEL);
  caja(10.6, 10.9, ROOF, TOPI, 0.4, 10, 'liso', PANEL);
  caja(X0 + 0.3, 10.6, ROOF, TOPI, 9.7, 10, 'liso', PANEL);
  techo(X0 + 0.3, 10.6, 0.4, 9.7, ROOF + 0.04, 'concreto', TECHO);
  caja(X0, X0 + 0.3, ROOF, TOPD, 10, ZB, 'liso', PANEL);
  caja(XR - 0.3, XR, ROOF, TOPD, 0.4, ZB, 'liso', LAT);
  caja(X0 + 0.3, XR - 0.3, ROOF, TOPD, ZB - 0.3, ZB, 'liso', PANEL);

  // ---------- Roof equipment ----------
  caja(12.5, 16, ROOF, 23.0, 13, 18, 'concreto', 0x8f8e88);
  pano('frente', 13, 13.9, ROOF, 22.8, 12.98, 'metal', 0x55585a);
  caja(7, 8.4, ROOF, 21.9, 13, 14.4, 'metal', 0xb0b3b4);
  caja(7, 8.4, ROOF, 21.9, 15.4, 16.8, 'metal', 0xb0b3b4);

  // ---------- Lower rear volume ----------
  const HR = 10.1;
  caja(X0, XR, 0, HR, ZB, 31.4, 'concreto', 0x8f8f8b);
  caja(0, X0, 0, HR, 18.1, 31.4, 'concreto', 0x8f8f8b);
  techo(0.25, X0, 18.35, 31.15, HR + 0.02, 'concreto', TECHO);
  techo(X0, XR - 0.25, ZB, 31.15, HR + 0.02, 'concreto', TECHO);
  caja(0, XR, HR, HR + 0.6, 31.15, 31.4, 'concreto', 0x8f8f8b);
  caja(0, 0.25, HR, HR + 0.6, 18.1, 31.15, 'concreto', 0x8f8f8b);
  caja(0.25, X0, HR, HR + 0.6, 18.1, 18.35, 'concreto', 0x8f8f8b);
  caja(XR - 0.25, XR, HR, HR + 0.6, ZB, 31.15, 'concreto', LAT);
  ventana('frente', 1.4, 3.6, 5.2, 6.8, 18.1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 1.4, 3.6, 8.2, 9.6, 18.1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  // rear windows
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 5; c++) {
      const x = 1.2 + c * 3.6, y = 1.5 + r * 3;
      ventana('fondo', x, x + 2, y, y + 1.6, 31.4, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    }
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 4; c++) {
      const x = 6.2 + c * 3.2, y = 11.7 + r * 3;
      ventana('fondo', x, x + 1.8, y, y + 1.6, ZB, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
    }
}
