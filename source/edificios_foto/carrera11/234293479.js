export const medidas = { ancho: 19, fondo: 31.6, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5a44, BR2 = 0x874a38, CL = 0xd6d0c6, CORN = 0xcbbfa9, JUNTA = 0xb3aca0;
  const OSC = 0x2f2628, VID = 0x46545c, MAR = 0x4a4744, TEJA = 0x6a4a3e;
  const TX0 = 6.5, TX1 = 17.1, TZ = 24, FZ = -1;

  // point on a wall plane, displaced outwards by d
  const P = (cara, a, y, p, d) =>
    cara === 'frente' ? [a, y, p - d] :
    cara === 'fondo' ? [a, y, p + d] :
    cara === 'izq' ? [p - d, y, a] : [p + d, y, a];

  // window with a segmental arched head
  function arqueada(cara, a0, a1, y0, y1, p, opt){
    ventana(cara, a0, a1, y0, y1, p, opt);
    const n = 6, r = 0.26;
    const h = t => y1 + r * (1 - (2 * t - 1) * (2 * t - 1));
    for (let i = 0; i < n; i++){
      const t0 = i / n, t1 = (i + 1) / n;
      const b0 = a0 + (a1 - a0) * t0, b1 = a0 + (a1 - a0) * t1;
      cuad(P(cara, b0, y1 - 0.03, p, 0.03), P(cara, b1, y1 - 0.03, p, 0.03),
           P(cara, b1, h(t1), p, 0.03), P(cara, b0, h(t0), p, 0.03), 'vidrio', VID);
      cuad(P(cara, b0, h(t0) - 0.02, p, 0.07), P(cara, b1, h(t1) - 0.02, p, 0.07),
           P(cara, b1, h(t1) + 0.09, p, 0.07), P(cara, b0, h(t0) + 0.09, p, 0.07), 'liso', MAR);
    }
  }

  // ---------- BASE ----------
  caja(0, 19, 0, 7.2, 0.6, 26.4, 'ladrillo', BR);
  caja(0, 19, 4, 7.2, 0, 0.6, 'ladrillo', BR);
  caja(0, 8.7, 0, 4.2, 26.4, 31.4, 'ladrillo', BR);
  caja(14.2, 19, 0, 4.2, 26.4, 31.6, 'ladrillo', BR);
  techo(0, 19, 0, 26.4, 7.21, 'concreto', 0x8d8780);
  cuad([0, 4, 0], [19, 4, 0], [19, 4, 0.6], [0, 4, 0.6], 'liso', 0x57504c);

  // ground floor piers
  caja(0, 1.3, 0, 4, 0, 0.6, 'ladrillo', BR);
  caja(13.7, 15.3, 0, 4, 0, 0.6, 'ladrillo', BR);
  caja(16.8, 17.3, 0, 4, 0, 0.6, 'ladrillo', BR);
  caja(18.6, 19, 0, 4, 0, 0.6, 'ladrillo', BR);

  // Kohler shopfront, recessed glass
  caja(1.3, 13.7, 0, 0.18, 0.1, 0.6, 'concreto', 0x77716b);
  ventana('frente', 1.3, 5.4, 0.18, 4, 0.55, {vidrio: 0x35443f, marco: 0x292929, nx: 2, ny: 1});
  ventana('frente', 6.35, 9.4, 0.18, 4, 0.55, {vidrio: 0x35443f, marco: 0x292929, nx: 2, ny: 1});
  ventana('frente', 9.4, 11.0, 0.18, 4, 0.55, {vidrio: 0x2c3836, marco: 0x292929, nx: 2, ny: 1});
  ventana('frente', 11.0, 13.7, 0.18, 4, 0.55, {vidrio: 0x35443f, marco: 0x292929, nx: 2, ny: 1});
  // dark totem
  caja(5.4, 6.35, 0, 4, -0.1, 0.6, 'liso', 0x2b2b2f);
  aviso('frente', 5.48, 6.27, 2.1, 2.45, -0.12, 'LÍDER GLOBAL', {fondo: 0x2b2b2f, tinta: 0xe8e8e8});
  aviso('frente', 5.48, 6.27, 1.72, 2.07, -0.12, 'EN BAÑOS', {fondo: 0x2b2b2f, tinta: 0xe8e8e8});
  aviso('frente', 5.48, 6.27, 1.34, 1.69, -0.12, 'Y COCINAS', {fondo: 0x2b2b2f, tinta: 0xe8e8e8});

  // dark perforated fascia
  caja(0.7, 14.3, 3.9, 5.55, -0.25, 0, 'metal', 0x43302f);
  cuad([0.7, 3.9, -0.25], [14.3, 3.9, -0.25], [14.3, 3.9, 0], [0.7, 3.9, 0], 'liso', OSC);
  for (let i = 0; i < 26; i++){
    for (let j = 0; j < 4; j++){
      if ((i * 3 + j * 5) % 7 === 0) continue;
      const x = 6.65 + i * 0.29, y = 4.08 + j * 0.36;
      pano('frente', x, x + 0.13, y, y + 0.13, -0.265, 'liso', (i + j) % 2 ? 0x6a4943 : 0x271c1e);
    }
  }
  aviso('frente', 1.0, 6.3, 4.2, 5.45, -0.28, 'KOHLER', {fondo: 0x43302f, tinta: 0xffffff});

  // office entrance portal: two arched openings
  function arcoPortal(a0, a1){
    const n = 8, yS = 3.0, r = 0.55;
    const h = t => yS + r * Math.sqrt(Math.max(0, 1 - (2 * t - 1) * (2 * t - 1)));
    for (let i = 0; i < n; i++){
      const t0 = i / n, t1 = (i + 1) / n;
      const b0 = a0 + (a1 - a0) * t0, b1 = a0 + (a1 - a0) * t1;
      cuad([b0, h(t0), 0], [b1, h(t1), 0], [b1, 4, 0], [b0, 4, 0], 'ladrillo', BR);
      cuad([b0, h(t0), -0.02], [b1, h(t1), -0.02], [b1, h(t1) + 0.18, -0.02], [b0, h(t0) + 0.18, -0.02], 'ladrillo', BR2);
      cuad([b0, h(t0), 0], [b1, h(t1), 0], [b1, h(t1), 0.6], [b0, h(t0), 0.6], 'ladrillo', BR2);
    }
  }
  arcoPortal(15.3, 16.8);
  arcoPortal(17.3, 18.6);
  ventana('frente', 15.3, 16.8, 0, 3.7, 0.57, {vidrio: 0x20282b, marco: 0x1d1b1b, nx: 2, ny: 2});
  ventana('frente', 17.3, 18.6, 0, 3.7, 0.57, {vidrio: 0x20282b, marco: 0x1d1b1b, nx: 2, ny: 2});
  caja(16.5, 18.9, 3.6, 4.35, -0.14, 0, 'liso', 0xd9d6cd);
  aviso('frente', 16.55, 18.85, 3.98, 4.32, -0.16, 'Carrera 11', {fondo: 0xd9d6cd, tinta: 0x333333});
  aviso('frente', 16.55, 18.85, 3.63, 3.97, -0.16, 'No 93A-85', {fondo: 0xd9d6cd, tinta: 0x333333});
  aviso('frente', 15.2, 18.8, 5.45, 6.25, -0.04, 'Coljuegos', {fondo: BR, tinta: 0x27287c});
  aviso('frente', 15.3, 18.7, 6.45, 6.75, -0.04, 'TORRE EMPRESARIAL', {fondo: BR, tinta: 0x3a2a26});
  caja(17.1, 19, 7.2, 7.4, -0.06, 0.4, 'concreto', CORN);

  // second storey windows, in the shade of the overhang
  const cols = [8.8, 11.8, 14.6];
  for (let i = 0; i < 3; i++){
    const w = i === 2 ? 0.55 : 0.95;
    const c = i === 2 ? 14.4 : cols[i];
    ventana('frente', c - w, c + w, 5.75, 7.2, 0, {vidrio: 0x343c40, marco: 0x3a302c, nx: 2, ny: 1});
  }

  // ---------- LOW LEFT WING WITH TERRACE ----------
  caja(0, TX0, 7.2, 8.4, 0, 16, 'ladrillo', BR);
  techo(0.25, TX0, 0.25, 15.75, 8.42, 'concreto', 0x938a80);
  caja(0, TX0, 8.4, 8.75, 0, 0.25, 'ladrillo', BR2);
  caja(0, 0.25, 8.4, 8.75, 0.25, 16, 'ladrillo', BR2);
  caja(0.25, TX0, 8.4, 8.75, 15.75, 16, 'ladrillo', BR2);
  baranda('frente', 0.1, 6.4, 8.75, 0.12, {alto: 0.75, color: 0x2a2a2a, cada: 0.3});
  baranda('izq', 0.1, 15.9, 8.75, 0.12, {alto: 0.75, color: 0x2a2a2a, cada: 0.5});
  ventana('frente', 2.6, 4.5, 5.95, 7.5, 0, {vidrio: 0x3b4245, marco: 0x4a342c, nx: 2, ny: 1});
  pano('frente', 0, TX0, 7.85, 8.0, -0.015, 'ladrillo', BR2);
  // glazed terrace room
  caja(3, TX0, 8.4, 10.1, 7.6, 12, 'vidrio', 0x39444a);
  inclinado(2.7, TX0, 10.12, 7.3, 10.6, 12.1, 'metal', 0x38332f);
  caja(3, TX0, 10.05, 10.15, 7.55, 7.7, 'metal', 0x2f2b29);
  for (let i = 0; i < 4; i++)
    caja(3 + i * 1.1, 3.08 + i * 1.1, 8.4, 10.1, 7.54, 7.62, 'metal', 0x2f2b29);

  // ---------- TOWER ----------
  caja(TX0, TX1, 7.2, 20.8, 0, TZ, 'ladrillo', BR);
  // projecting pale stone front
  caja(TX0, TX1, 7.9, 20.8, FZ, 0, 'concreto', CL);
  cuad([TX0, 7.9, FZ], [TX1, 7.9, FZ], [TX1, 7.9, 0], [TX0, 7.9, 0], 'concreto', 0xa39c92);

  // stone panel joints
  const juntas = [8.65, 11.6, 14.6, 17.6, 20.35];
  for (const y of juntas){
    pano('frente', TX0, TX1, y, y + 0.03, FZ - 0.012, 'liso', JUNTA);
    pano('izq', FZ, 0, y, y + 0.03, TX0 - 0.012, 'liso', JUNTA);
    pano('der', FZ, 0, y, y + 0.03, TX1 + 0.012, 'liso', JUNTA);
  }
  for (const x of [7.3, 10.3, 13.2, 16.2])
    pano('frente', x - 0.015, x + 0.015, 7.9, 20.8, FZ - 0.012, 'liso', JUNTA);

  // 3 x 4 windows, arched on the top storey
  for (let j = 0; j < 4; j++){
    const y0 = 9.3 + j * 3, y1 = y0 + 1.65;
    for (let i = 0; i < 3; i++){
      const c = cols[i], o = {vidrio: VID, marco: MAR, nx: 1, ny: 1};
      if (j === 3) arqueada('frente', c - 0.85, c + 0.85, y0, y1 - 0.2, FZ, o);
      else {
        ventana('frente', c - 0.85, c + 0.85, y0, y1, FZ, o);
        caja(c - 0.95, c + 0.95, y1 + 0.03, y1 + 0.11, FZ - 0.1, FZ, 'concreto', 0xb9b1a5);
      }
      caja(c - 0.95, c + 0.95, y0 - 0.1, y0 - 0.02, FZ - 0.1, FZ, 'concreto', 0xb9b1a5);
    }
    // left side
    for (let i = 0; i < 6; i++){
      const z = 2.4 + i * 3.75;
      if (j === 0 && z > 6.5 && z < 13) continue;
      const o = {vidrio: VID, marco: j === 3 ? 0xd8d2c8 : MAR, nx: 2, ny: 1};
      if (j === 3) arqueada('izq', z - 0.85, z + 0.85, y0, y1 - 0.2, TX0, o);
      else ventana('izq', z - 0.85, z + 0.85, y0, y1, TX0, o);
    }
    // right side
    for (let i = 0; i < 4; i++){
      const z = 4 + i * 5.2;
      ventana('der', z - 0.8, z + 0.8, y0, y1, TX1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
    // back
    for (let i = 0; i < 3; i++)
      ventana('fondo', cols[i] - 0.95, cols[i] + 0.95, y0, y1, TZ, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  }

  // rear low storeys
  for (const c of [2.5, 6.2, 16.6])
    ventana('fondo', c - 0.8, c + 0.8, 1.2, 2.9, c < 10 ? 31.4 : 31.6, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  for (const c of [2.5, 6.2, 11.4, 16.6])
    ventana('fondo', c - 0.8, c + 0.8, 5, 6.5, 26.4, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

  // ---------- CORNICE AND ROOF ----------
  caja(TX0 - 0.15, TX1 + 0.15, 20.8, 21.05, FZ - 0.18, TZ + 0.12, 'concreto', 0xb8ab96);
  caja(TX0 - 0.35, TX1 + 0.35, 21.05, 21.6, FZ - 0.4, TZ + 0.25, 'concreto', CORN);
  cuad([TX0 - 0.35, 21.05, FZ - 0.4], [TX1 + 0.35, 21.05, FZ - 0.4],
       [TX1 + 0.35, 21.05, TZ + 0.25], [TX0 - 0.35, 21.05, TZ + 0.25], 'concreto', 0x9f9483);

  // low curved attic roof
  const n = 14, ax0 = TX0 + 0.1, ax1 = TX1 - 0.1, az0 = -0.7, az1 = 18;
  const hy = t => 21.85 + 1.0 * (1 - (2 * t - 1) * (2 * t - 1));
  for (let i = 0; i < n; i++){
    const t0 = i / n, t1 = (i + 1) / n;
    const xa = ax0 + (ax1 - ax0) * t0, xb = ax0 + (ax1 - ax0) * t1;
    const ya = hy(t0), yb = hy(t1);
    cuad([xa, ya, az0], [xb, yb, az0], [xb, yb, az1], [xa, ya, az1], 'liso', i % 2 ? TEJA : 0x634438);
    cuad([xa, 21.6, az0], [xb, 21.6, az0], [xb, yb, az0], [xa, ya, az0], 'ladrillo', 0x7a5142);
    cuad([xa, 21.6, az1], [xb, 21.6, az1], [xb, yb, az1], [xa, ya, az1], 'ladrillo', 0x7a5142);
    cuad([xa, ya - 0.13, az0 - 0.03], [xb, yb - 0.13, az0 - 0.03],
         [xb, yb, az0 - 0.03], [xa, ya, az0 - 0.03], 'concreto', 0xa59782);
  }
  pano('izq', az0, az1, 21.6, 21.85, ax0, 'ladrillo', 0x7a5142);
  pano('der', az0, az1, 21.6, 21.85, ax1, 'ladrillo', 0x7a5142);

  // lift and stair head at the back
  caja(9.6, 14, 21.6, 22.9, 19, 23, 'ladrillo', BR2);
  techo(TX0, TX1, 18, TZ, 21.62, 'concreto', 0x8d8780);
}
