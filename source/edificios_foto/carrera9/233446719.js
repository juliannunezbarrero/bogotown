export const medidas = { ancho: 25.5, fondo: 30.2, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa4604a, SOL = 0x8c4c39, CON = 0x9c9888, VERDE = 0x7f9482;
  const MAR = 0x2c2522, VID = 0x74848c, OSC = 0x3c464b, TECHO = 0x77736c;

  // box placed on a facade: po = outer plane, d = thickness inwards
  const bx = (cara, a0, a1, y0, y1, po, d, mat, col) => {
    if (a1 - a0 < 0.005 || y1 - y0 < 0.005) return;
    if (cara === 'frente') caja(a0, a1, y0, y1, po, po + d, mat, col);
    else caja(po - d, po, y0, y1, a0, a1, mat, col);
  };
  // horizontal face seen from below
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // window with the building's typical low transom and side lights
  const win = (cara, a, b, c, d, p, lados, vid) => {
    ventana(cara, a, b, c, d, p, { vidrio: vid || VID, marco: MAR, grosor: 0.06, saliente: 0.05 });
    const w = b - a, s = cara === 'frente' ? -1 : 1, po = p + s * 0.04;
    if (w > 1.2 && d - c > 1.3) {
      const t = c + (d - c) * 0.27;
      bx(cara, a, b, t - 0.03, t + 0.03, po, 0.04, 'metal', MAR);
      if (lados & 1) bx(cara, a + 0.3, a + 0.35, c, d, po, 0.04, 'metal', MAR);
      if (lados & 2) bx(cara, b - 0.35, b - 0.3, c, d, po, 0.04, 'metal', MAR);
    }
  };

  // brick skin with real openings. holes: [a, b, y0, y1, sideLights, glass]
  const piel = (cara, po, d, a0, a1, y0, y1, holes) => {
    let u = a0;
    const s = cara === 'frente' ? 1 : -1, pin = po + s * d;
    for (const h of holes) {
      const [a, b, c, e, lados, vid] = h;
      bx(cara, u, a, y0, y1, po, d, 'ladrillo', LAD);
      bx(cara, a, b, y0, c, po, d, 'ladrillo', LAD);
      bx(cara, a, b, e, y1, po, d, 'ladrillo', LAD);
      if (cara === 'frente') bajo(a, b, po, pin, e, 'ladrillo', SOL);
      else bajo(pin, po, a, b, e, 'ladrillo', SOL);
      pano(cara, a - 0.08, b + 0.08, e, Math.min(e + 0.24, y1), po - s * 0.012, 'ladrillo', SOL);
      pano(cara, a - 0.05, b + 0.05, c - 0.08, c, po - s * 0.012, 'ladrillo', SOL);
      win(cara, a, b, c, e, pin, lados || 0, vid);
      u = b;
    }
    bx(cara, u, a1, y0, y1, po, d, 'ladrillo', LAD);
  };

  // ---------- Main massing ----------
  caja(0.1, 24.2, 0, 13.9, 0.9, 30, 'ladrillo', LAD);
  techo(0.4, 24, 1.2, 29.7, 13.93, 'concreto', TECHO);

  // ---------- Main facade ----------
  const F = 0.6, D = 0.3, B0 = 8, B1 = 16;
  piel('frente', F, D, 0.1, 24.5, 0, 2.3, [
    [4.0, 4.5, 0.55, 1.75, 0, OSC], [6.15, 6.65, 0.55, 1.75, 0, OSC],
    [8.6, 9.65, 0.55, 1.8, 0, OSC], [10.2, 11.25, 0.55, 1.8, 0, OSC],
    [12.6, 13.65, 0.55, 1.8, 0, VID], [14.3, 15.4, 0.55, 1.8, 0, VID],
    [17.7, 20.0, 0.55, 1.8, 1, VID]
  ]);
  // bars on the two left ground windows below the bay
  for (const a of [8.6, 10.2]) for (let i = 1; i < 6; i++)
    caja(a + i * 0.175 - 0.012, a + i * 0.175 + 0.012, 0.55, 1.8, 0.83, 0.9, 'metal', MAR);

  // left wing
  piel('frente', F, D, 0.1, B0, 2.3, 5.5, [[4.45, 6.15, 3.1, 5.0, 1], [6.55, 7.05, 4.25, 5.0]]);
  piel('frente', F, D, 0.1, B0, 5.5, 8.3, [[4.45, 6.15, 5.9, 7.8, 1], [6.65, 7.15, 7.05, 7.8]]);
  piel('frente', F, D, 0.1, B0, 8.3, 11.1, [[1.0, 2.95, 8.7, 10.5, 1], [4.2, 4.75, 9.1, 10.5], [6.6, 7.1, 9.75, 10.5]]);
  piel('frente', F, D, 0.1, B0, 11.1, 13.9, [[4.2, 6.9, 11.5, 13.25, 3]]);
  // right wing
  piel('frente', F, D, B1, 24.5, 2.3, 5.5, [[16.9, 17.4, 4.25, 5.0], [17.9, 19.8, 3.1, 5.0, 2, OSC]]);
  piel('frente', F, D, B1, 24.5, 5.5, 8.3, [[16.9, 17.4, 7.05, 7.8], [17.9, 19.8, 5.9, 7.8, 2, OSC]]);
  piel('frente', F, D, B1, 24.5, 8.3, 11.1, [[16.9, 17.4, 9.75, 10.5], [19.2, 19.75, 9.1, 10.5, 0, OSC]]);
  piel('frente', F, D, B1, 24.5, 11.1, 13.9, [[17.1, 19.8, 11.5, 13.25, 3, OSC]]);

  // projecting brick box window near the corner (4th storey)
  const bw0 = 21.1, bw1 = 23.1;
  caja(bw0, bw1, 8.4, 10.8, 0.35, 0.6, 'ladrillo', LAD);
  caja(bw0, bw0 + 0.2, 8.4, 10.8, 0.05, 0.35, 'ladrillo', LAD);
  caja(bw1 - 0.2, bw1, 8.4, 10.8, 0.05, 0.35, 'ladrillo', LAD);
  caja(bw0 + 0.2, bw1 - 0.2, 8.4, 8.65, 0.05, 0.35, 'ladrillo', SOL);
  caja(bw0 + 0.2, bw1 - 0.2, 10.55, 10.8, 0.05, 0.35, 'ladrillo', SOL);
  bajo(bw0, bw1, 0.05, 0.6, 8.4, 'ladrillo', SOL);
  bajo(bw0 + 0.2, bw1 - 0.2, 0.05, 0.35, 10.55, 'ladrillo', SOL);
  win('frente', bw0 + 0.2, bw1 - 0.2, 8.65, 10.55, 0.35, 2, OSC);

  // ---------- Central projecting bay ----------
  const ZB = -0.25, ZR = 0.15;
  caja(B0, B1, 2.3, 13.9, ZR, 0.9, 'ladrillo', LAD);
  bajo(B0, B1, ZB, 0.6, 2.3, 'ladrillo', SOL);
  caja(B0, B0 + 0.65, 2.3, 13.9, ZB, ZR, 'ladrillo', LAD);
  caja(B1 - 0.65, B1, 2.3, 13.9, ZB, ZR, 'ladrillo', LAD);
  const pisos = [[3.1, 5.1], [5.9, 7.85], [8.7, 10.55], [11.5, 13.25]];
  let yb = 2.3;
  pisos.forEach(([c, e], k) => {
    caja(B0 + 0.65, B1 - 0.65, yb, c, ZB, ZR, 'ladrillo', LAD);
    pano('frente', B0 + 0.55, B1 - 0.55, c - 0.09, c, ZB - 0.012, 'ladrillo', SOL);
    pano('frente', B0 + 0.55, B1 - 0.55, e, e + 0.25, ZB - 0.012, 'ladrillo', SOL);
    bajo(B0 + 0.65, B1 - 0.65, ZB, ZR, e, 'concreto', 0x55504a);
    // recessed concrete lintel and brick pier between the two windows
    caja(B0 + 0.65, B1 - 0.65, e - 0.1, e, ZR - 0.12, ZR, 'concreto', 0x6b6257);
    caja(11.35, 12.65, c, e - 0.1, ZR - 0.15, ZR, 'ladrillo', LAD);
    const v = k === 0 ? 0xa3a5a3 : k === 1 ? 0x929a9e : VID;
    win('frente', B0 + 0.65, 11.35, c, e - 0.1, ZR, 3, v);
    win('frente', 12.65, B1 - 0.65, c, e - 0.1, ZR, 3, v);
    yb = e;
  });
  caja(B0 + 0.65, B1 - 0.65, yb, 13.9, ZB, ZR, 'ladrillo', LAD);
  pano('frente', B0, B1, 2.3, 2.6, ZB - 0.012, 'ladrillo', SOL);
  // security camera on the first pier
  caja(11.92, 12.08, 4.0, 4.15, -0.15, 0, 'metal', 0xd8d8d4);

  // ---------- Right side: blank corner ----------
  caja(24.2, 24.5, 0, 13.9, 0.9, 4.1, 'ladrillo', LAD);
  // small window with projecting brick surround
  caja(24.5, 24.68, 11.3, 11.5, 1.8, 3.3, 'ladrillo', SOL);
  caja(24.5, 24.68, 12.6, 12.8, 1.8, 3.3, 'ladrillo', SOL);
  caja(24.5, 24.68, 11.5, 12.6, 1.8, 2.0, 'ladrillo', SOL);
  caja(24.5, 24.68, 11.5, 12.6, 3.1, 3.3, 'ladrillo', SOL);
  bajo(24.5, 24.68, 1.8, 3.3, 11.3, 'ladrillo', SOL);
  bajo(24.5, 24.68, 2.0, 3.1, 12.6, 'ladrillo', SOL);
  win('der', 2.0, 3.1, 11.5, 12.6, 24.5, 0, OSC);

  // ---------- Right side: long projecting volume ----------
  const XP = 25.0, Z0 = 4.1, Z1 = 27.5;
  caja(24.2, 24.7, 2.4, 13.9, Z0, Z1, 'ladrillo', LAD);
  bajo(24.2, XP, Z0, Z1, 2.4, 'ladrillo', SOL);
  piel('der', XP, 0.3, Z0, Z1, 2.4, 5.5, [
    [4.9, 8.3, 3.1, 5.0, 3, 0x9aa09f], [9.4, 9.95, 4.2, 5.0], [11.5, 17.1, 3.1, 5.0, 3],
    [21.4, 22.0, 4.2, 5.0], [22.8, 26.3, 3.1, 5.0, 3, 0x9aa09f]]);
  piel('der', XP, 0.3, Z0, Z1, 5.5, 8.3, [
    [4.9, 8.3, 5.9, 7.8, 3, 0x9aa09f], [9.4, 9.95, 7.0, 7.8], [11.5, 17.1, 5.9, 7.9, 3, OSC],
    [21.4, 22.0, 7.0, 7.8], [22.8, 26.3, 5.9, 7.8, 3, 0x9aa09f]]);
  piel('der', XP, 0.3, Z0, Z1, 8.3, 11.1, [
    [4.9, 7.4, 9.1, 10.5, 1], [8.3, 9.95, 9.1, 10.5, 0], [12.6, 14.0, 9.1, 10.5, 0, 0x9aa09f],
    [14.5, 15.9, 9.1, 10.5, 0], [16.3, 17.1, 9.1, 10.5, 0], [21.3, 22.3, 9.1, 10.5, 0], [22.8, 26.1, 9.1, 10.5, 3]]);
  piel('der', XP, 0.3, Z0, Z1, 11.1, 13.9, [
    [5.1, 8.2, 11.4, 13.25, 3], [9.7, 10.2, 12.4, 13.2], [12.7, 14.8, 11.4, 13.25, 1, 0x9aa09f],
    [15.7, 17.2, 11.4, 13.25, 0], [21.2, 21.8, 12.4, 13.2], [22.6, 26.1, 11.5, 13.25, 3]]);
  // stepped-back rear end of the side facade
  caja(24.2, 24.6, 0, 13.3, Z1, 30, 'ladrillo', LAD);
  for (const [c, e] of pisos) win('der', 28.3, 28.9, e - 0.85, e - 0.1, 24.6, 0);
  // recessed ground floor under the volume
  win('der', 5.0, 8.0, 0.1, 2.15, 24.2, 3, OSC);
  for (const z of [10, 13, 16]) win('der', z, z + 1.8, 0.7, 2.0, 24.2, 0, OSC);
  caja(24.2, 24.26, 0, 2.2, 19.5, 24.5, 'metal', 0x4a4038);
  for (let i = 1; i < 8; i++) caja(24.26, 24.29, i * 0.27, i * 0.27 + 0.03, 19.5, 24.5, 'metal', MAR);

  // ---------- Back ----------
  for (const [c, e] of pisos) rejilla(1, 23.5, c, e - 0.1, 6, 1, (a, b, y0, y1, i) => {
    if (i === 2 || i === 3) ventana('fondo', a + 1.2, b - 1.2, y0 + 0.7, y1, 30, { vidrio: VID, marco: MAR });
    else ventana('fondo', a + 0.6, b - 0.6, y0, y1, 30, { vidrio: VID, marco: MAR, nx: 2 });
  }, { margenX: 0, margenY: 0 });
  ventana('fondo', 10.8, 13.4, 0.05, 2.2, 30, { vidrio: OSC, marco: MAR, nx: 2 });

  // ---------- Left side: mostly blank party wall ----------
  for (const [c, e] of pisos.slice(1)) for (const z of [12, 16, 21])
    ventana('izq', z, z + 1.1, c + 0.7, e - 0.1, 0.1, { vidrio: VID, marco: MAR, saliente: 0.05 });

  // ---------- Concrete parapets ----------
  const par = (x0, x1, z0, z1, y1) => {
    caja(x0, x1, 13.9, y1 - 0.08, z0, z1, 'concreto', CON);
    caja(x0, x1, y1 - 0.08, y1, z0, z1, 'metal', 0x6d6c64);
  };
  par(0.05, B0, 0.54, 0.85, 14.6);
  par(B1, 19.6, 0.54, 0.85, 14.6);
  par(B0 - 0.05, B1 + 0.05, -0.31, 0.05, 14.8);
  par(B0 - 0.05, B0 + 0.25, 0.05, 1.2, 14.8);
  par(B1 - 0.25, B1 + 0.05, 0.05, 1.2, 14.8);
  par(0.05, 0.35, 0.85, 29.7, 14.5);
  par(0.05, 24.2, 29.7, 30, 14.5);
  caja(24.7, 25.05, 13.9, 14.55, 4.05, Z1, 'concreto', CON);
  caja(24.65, 25.05, 14.55, 14.68, 4.05, Z1, 'metal', VERDE);
  caja(24.2, 24.7, 13.9, 14.55, 4.05, 4.35, 'concreto', CON);
  caja(24.2, 24.7, 13.9, 14.55, Z1 - 0.3, Z1, 'concreto', CON);
  caja(24.2, 24.64, 13.3, 13.9, Z1, 30, 'concreto', CON);
  // vertical joints in the front concrete band
  for (let x = 1.6; x < 19; x += 1.6) {
    const z = x > B0 && x < B1 ? -0.322 : 0.528;
    pano('frente', x, x + 0.025, 13.92, 14.5, z, 'concreto', 0x69665c);
  }

  // ---------- Raised corner tower ----------
  caja(19.6, 24.5, 13.9, 16.15, 0.6, 7.5, 'ladrillo', LAD);
  caja(19.54, 24.55, 16.15, 16.55, 0.54, 7.55, 'concreto', CON);
  caja(19.54, 24.55, 16.55, 16.62, 0.54, 7.55, 'metal', 0x6d6c64);
  win('der', 5.2, 6.9, 14.8, 15.9, 24.5, 0);

  // ---------- Set-back roof volume, terrace and chimneys ----------
  caja(6, 21.5, 13.9, 15.9, 9, 26, 'ladrillo', LAD);
  caja(5.9, 21.6, 15.9, 16.2, 8.9, 26.1, 'concreto', CON);
  for (let i = 0; i < 4; i++) win('frente', 7 + i * 3.6, 9.6 + i * 3.6, 14.2, 15.6, 9, 0);
  for (let i = 0; i < 4; i++) win('der', 10 + i * 4, 12.4 + i * 4, 14.3, 15.6, 21.5, 0);
  // greenish sloped flashing behind the side parapet
  inclinado(21.6, 24.2, 13.95, 8, 14.5, 26, 'metal', VERDE);
  // slim central chimney seen above the bay
  caja(11.5, 12.05, 13.9, 16.5, 1.6, 2.2, 'ladrillo', LAD);
  caja(11.46, 12.09, 16.5, 16.62, 1.56, 2.24, 'concreto', 0x6f6a60);
  // side chimneys
  for (const z of [10.5, 19.5]) {
    caja(22.3, 23.5, 13.9, 17.0, z, z + 1.3, 'ladrillo', LAD);
    caja(22.22, 23.58, 17.0, 17.2, z - 0.08, z + 1.38, 'concreto', CON);
  }
}
