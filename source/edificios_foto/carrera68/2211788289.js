export const medidas = { ancho: 50.8, fondo: 77, alto: 23.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 50.8, D = 18, ZW = 76.9;
  const BL = 0xe6e7ec, BL2 = 0xdcdde1, SOF = 0xc6c7ca, LIN = 0xb4b6ba;
  const NEG = 0x35353a, LAD = 0x8a4f3a, GR = 0x6d737c, GR2 = 0x868c95, OSC = 0x16171a;
  const ALU = 0xb9bdc0, AZUL = 0x1f2d52, REJ = 0xf0f1f2;

  // underside faces (soffits)
  function bajo(x0, x1, y, z0, z1, color){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', color);
  }

  // ---------- GROUND FLOOR + MEZZANINE MASSING (0 - 6.8) ----------
  const G0 = 6.9, G1 = 42.9, BAY = 7.2, SOFY = 6.8;
  caja(G0, G1, 0, SOFY, 0.2, D, 'liso', BL2);
  caja(G0, G1, 0, 5.1, 0, 0.2, 'liso', BL);
  caja(G0, G1, 6.5, SOFY, 0, 0.2, 'liso', BL);
  bajo(G0, G1, 6.5, 0, 0.2, SOF);

  // left gate, dark brick
  caja(0, 1.3, 0, SOFY, 0, D, 'ladrillo', NEG);
  caja(5.5, G0, 0, SOFY, 0, D, 'ladrillo', NEG);
  caja(1.3, 5.5, 0, 5.45, 0.35, D, 'metal', GR);
  caja(1.3, 5.5, 5.45, SOFY, 0.15, D, 'ladrillo', 0x29292d);
  bajo(1.3, 5.5, 5.45, 0.15, 0.35, NEG);

  // right gate (Omega), red brick
  caja(G1, 44.3, 0, SOFY, 0, D, 'ladrillo', LAD);
  caja(49.5, W, 0, SOFY, 0, D, 'ladrillo', LAD);
  caja(44.3, 49.5, 0, 5.7, 6, D, 'liso', OSC);
  caja(44.3, 49.5, 5.7, SOFY, 0.1, D, 'ladrillo', LAD);
  bajo(44.3, 49.5, 5.7, 0.1, 6, 0x1c1c1f);
  pano('der', 0.3, 6, 0, 5.7, 44.32, 'ladrillo', 0x2e221f);
  pano('izq', 0.3, 6, 0, 5.7, 49.48, 'ladrillo', 0x2e221f);
  techo(44.3, 49.5, 0, 6, 0.02, 'concreto', 0x55534f);
  // blue frame and open leaves
  caja(44.3, 44.45, 0, 5.7, 0.05, 0.3, 'metal', AZUL);
  caja(49.35, 49.5, 0, 5.7, 0.05, 0.3, 'metal', AZUL);
  caja(44.45, 44.53, 0, 5.6, 0.2, 2.3, 'metal', AZUL);
  caja(49.27, 49.35, 0, 5.6, 0.2, 2.3, 'metal', AZUL);
  // Omega sign
  caja(44.3, 49.5, 5.72, 6.72, 0, 0.1, 'liso', 0xe9e9e4);
  aviso('frente', 44.35, 45.35, 6.2, 6.68, -0.01, 'Ω', {fondo: 0xe9e9e4, tinta: 0x4f8a4a});
  aviso('frente', 44.35, 45.35, 5.76, 6.2, -0.01, 'Omega', {fondo: 0xe9e9e4, tinta: 0xb3202e});
  aviso('frente', 45.4, 49.45, 6.24, 6.6, -0.01, 'CENTRO ESPECIALIZADO', {fondo: 0xe9e9e4, tinta: 0xb3202e});
  aviso('frente', 45.4, 49.45, 5.82, 6.22, -0.01, 'DE LOGÍSTICA Y MANTENIMIENTO', {fondo: 0xe9e9e4, tinta: 0xb3202e});
  // lamp and camera on the pier
  caja(43.0, 43.2, 6.1, 6.35, -0.25, 0, 'metal', 0x8b8780);
  caja(43.02, 43.2, 4.75, 4.9, -0.25, 0, 'metal', 0xe0e0e0);

  // ---------- LEFT GATE DETAIL ----------
  const zg = 0.35;
  for (let h = 0; h < 2; h++){
    const a = 1.3 + h * 2.1, b = a + 2.1;
    caja(a, a + 0.1, 0, 5.45, zg - 0.1, zg, 'metal', GR2);
    caja(b - 0.1, b, 0, 5.45, zg - 0.1, zg, 'metal', GR2);
    const filas = [[0.25, 2.45], [2.6, 3.1]];
    if (h === 0) filas.push([3.35, 4.0]); else filas.push([3.35, 5.25]);
    for (const f of filas){
      pano('frente', a + 0.1, b - 0.1, f[0], f[1], zg - 0.01, 'liso', 0x3a3e45);
      for (let i = 0; i < 10; i++){
        const x = a + 0.17 + i * 0.18;
        caja(x, x + 0.09, f[0], f[1], zg - 0.07, zg, 'metal', GR2);
      }
    }
    for (const y of [0.05, 2.45, 3.1, 5.25])
      caja(a + 0.1, b - 0.1, y, y + 0.17, zg - 0.08, zg, 'metal', GR);
  }
  pano('frente', 1.45, 3.25, 4.1, 5.2, zg - 0.01, 'liso', 0x30343a);
  for (let i = 0; i < 11; i++)
    caja(1.4, 3.3, 4.1 + i * 0.1, 4.15 + i * 0.1, zg - 0.07, zg, 'metal', GR2);
  aviso('frente', 2.35, 3.15, 1.3, 2.15, zg - 0.09, 'PROHIBIDO PARQUEAR', {fondo: 0xf1efec, tinta: 0x222222});
  aviso('frente', 5.6, 5.85, 3.0, 3.12, -0.01, '8', {fondo: 0x55585a, tinta: 0xf0f0f0});

  // ---------- MEZZANINE WINDOWS ----------
  const vOsc = 0x4b565a, vCor = 0x8fa09f, vMed = 0x6c7a7d;
  for (let k = 0; k < 5; k++){
    const b = G0 + k * BAY, w0 = b + 0.2, w1 = b + 6.75;
    // piers between windows
    caja(b, w0, 5.1, 6.5, 0, 0.2, 'liso', BL);
    caja(w1, b + BAY, 5.1, 6.5, 0, 0.2, 'liso', BL);
    let cortes;
    if (k === 1 || k === 3){
      const s = (w1 - w0) / 4;
      cortes = [w0, w0 + s, w0 + 2 * s, w0 + 3 * s, w1];
    } else {
      const s = (w1 - w0 - 1.45) / 3;
      cortes = [w0, w0 + 1.15, w0 + 1.45, w0 + 1.45 + s, w0 + 1.45 + 2 * s, w1];
    }
    for (let i = 0; i < cortes.length - 1; i++){
      const a = cortes[i], c = cortes[i + 1];
      if (c - a < 0.5){
        // narrow louvre with its duct
        pano('frente', a, c, 5.1, 6.5, 0.19, 'liso', 0x33363a);
        for (let j = 0; j < 10; j++)
          caja(a, c, 5.14 + j * 0.135, 5.2 + j * 0.135, 0.12, 0.2, 'metal', 0x8d9092);
        caja(a - 0.1, c, 6.55, 6.78, -0.9, 0, 'metal', 0x4a4845);
        bajo(a - 0.1, c, 6.55, -0.9, 0, 0x3a3835);
      } else {
        const m = (i * 2 + k * 3) % 5;
        ventana('frente', a, c, 5.1, 6.5, 0.2, {vidrio: m === 1 ? vCor : (m === 3 ? vMed : vOsc), marco: ALU, grosor: 0.05});
      }
    }
    // plaster joints
    pano('frente', b, b + BAY, 3.93, 3.955, -0.006, 'liso', LIN);
    pano('frente', b - 0.01 + (k === 0 ? 0.02 : 0), b + 0.015 + (k === 0 ? 0.02 : 0), 0, 5.1, -0.006, 'liso', LIN);
    if (k < 4) pano('frente', w1, w1 + 0.025, 0, 5.1, -0.006, 'liso', LIN);
    // soffit floodlight
    caja(b + 3.4, b + 3.85, 6.66, 6.8, -0.95, -0.65, 'metal', 0x2c2c2e);
    bajo(b + 3.4, b + 3.85, 6.66, -0.95, -0.65, 0xc9ccd0);
  }

  // ---------- GROUND FLOOR FRONT ----------
  // stone skirting
  caja(10.2, 21.3, 0, 0.18, -0.05, 0, 'concreto', 0x9d978e);

  function lamas(a0, a1, y0, y1, n, color){
    pano('frente', a0, a1, y0, y1, -0.01, 'liso', 0x3b3f45);
    const s = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, y0 + i * s, y0 + (i + 0.6) * s, -0.05, 0, 'metal', color);
  }
  function marcoM(a0, a1, y0, y1, g, z, color){
    caja(a0, a0 + g, y0, y1, z, 0, 'metal', color);
    caja(a1 - g, a1, y0, y1, z, 0, 'metal', color);
    caja(a0 + g, a1 - g, y1 - g, y1, z, 0, 'metal', color);
    caja(a0 + g, a1 - g, y0, y0 + g, z, 0, 'metal', color);
  }

  // left service door with louvres and transom
  lamas(7.0, 8.05, 2.65, 3.5, 9, GR2);
  lamas(7.0, 8.05, 0.1, 2.5, 22, GR2);
  marcoM(6.95, 8.12, 0, 3.55, 0.09, -0.07, GR);
  caja(7.04, 8.03, 2.5, 2.65, -0.07, 0, 'metal', GR);
  caja(7.9, 7.96, 1.25, 1.45, -0.12, 0, 'metal', 0x3a3a3a);
  aviso('frente', 8.17, 8.47, 2.25, 2.37, -0.015, 'PLANTA', {fondo: 0x1f4f9c, tinta: 0xffffff});
  pano('frente', 8.13, 10.3, 3.53, 3.555, -0.006, 'liso', LIN);

  // AC grilles
  function ventilador(cx, cy, r){
    const n = 8;
    for (let i = 0; i < n; i += 2){
      const p = (q) => [cx + r * Math.cos(q * Math.PI * 2 / n), cy + r * Math.sin(q * Math.PI * 2 / n), -0.035];
      cuad([cx, cy, -0.035], p(i), p(i + 1), p(i + 2), 'liso', 0x25282a);
    }
    pano('frente', cx - 0.09, cx + 0.09, cy - 0.09, cy + 0.09, -0.045, 'liso', 0xb9b7ae);
  }
  function reja(a0, a1, y0, y1, div, equipos){
    pano('frente', a0, a1, y0, y1, -0.01, 'liso', 0x1d2022);
    for (const e of equipos){
      pano('frente', e, e + 2.2, y0 + 0.08, 2.6, -0.025, 'liso', 0xbfbdb3);
      ventilador(e + 0.6, 2.05, 0.44);
      ventilador(e + 1.6, 2.05, 0.44);
    }
    marcoM(a0, a1, y0, y1, 0.08, -0.16, REJ);
    for (const d of div) caja(d - 0.04, d + 0.04, y0, y1, -0.16, -0.08, 'metal', REJ);
    const n = 25, s = (y1 - y0 - 0.16) / n;
    for (let i = 0; i < n; i++){
      const y = y0 + 0.08 + (i + 0.3) * s;
      caja(a0 + 0.04, a1 - 0.04, y, y + 0.055, -0.13, -0.09, 'metal', REJ);
    }
  }
  reja(10.3, 13.95, 0.18, 3.55, [12.1], [10.9]);
  reja(14.3, 21.05, 0.18, 3.55, [15.95, 17.62, 17.72, 19.4], [14.9, 18.2]);

  // Salud Total entrance: dark glazed front
  const e0 = 21.55, e1 = 28.05;
  const pe = [e0, 23.1, 24.3, 25.4, 26.4, e1];
  for (let i = 0; i < 5; i++)
    ventana('frente', pe[i], pe[i + 1], 0.05, 3.4, 0, {vidrio: i === 3 ? 0x1c2124 : 0x3a4448, marco: 0x4a4f52, grosor: 0.035, saliente: 0.05});
  caja(e0, 25.4, 1.18, 1.27, -0.06, 0, 'liso', 0xaeb6b8);
  caja(26.4, e1, 1.18, 1.27, -0.06, 0, 'liso', 0xaeb6b8);
  caja(25.25, 25.31, 0.8, 1.9, -0.12, 0, 'metal', 0xc9ccce);
  aviso('frente', 24.65, 25.25, 3.1, 3.3, -0.07, 'SALIDA', {fondo: 0x2a2a22, tinta: 0xe0c050});

  // main logo
  aviso('frente', 21.5, 27.35, 3.98, 5.05, -0.02, 'Salud Total', {fondo: BL, tinta: 0x26315f});
  aviso('frente', 27.4, 27.9, 4.05, 4.3, -0.02, 'EPS', {fondo: BL, tinta: 0x26315f});
  for (let i = 0; i < 3; i++){
    const y = 3.86 - i * 0.13, x = 21.5 + i * 0.3;
    cuad([x, y, -0.03], [27.6 + i * 0.3, y, -0.03], [27.9 + i * 0.3, y - 0.085, -0.03], [x + 0.25, y - 0.085, -0.03], 'liso', 0xe5ab35);
  }
  aviso('frente', 28.75, 30.0, 4.4, 4.78, -0.02, 'Sede', {fondo: BL, tinta: 0x33374a});
  aviso('frente', 28.75, 31.1, 4.02, 4.4, -0.02, 'Administrativa', {fondo: BL, tinta: 0x33374a});

  // frosted glass bay
  const f0 = 28.7, fs = 6.45 / 4;
  for (let i = 0; i < 4; i++){
    const a = f0 + i * fs;
    ventana('frente', a, a + fs, 0.08, 2.45, 0, {vidrio: 0x9dbdbb, marco: 0xa9c0bf, grosor: 0.025, saliente: 0.04});
    ventana('frente', a, a + fs, 2.45, 3.0, 0, {vidrio: 0x6f8b8b, marco: 0xa9c0bf, grosor: 0.025, saliente: 0.04});
    ventana('frente', a, a + fs, 3.0, 3.55, 0, {vidrio: 0x96b4b2, marco: 0xa9c0bf, grosor: 0.025, saliente: 0.04});
  }

  // reception window
  ventana('frente', 35.8, 37.75, 1.2, 3.55, 0, {vidrio: 0x49524f, marco: 0x5a5f60, grosor: 0.04});
  ventana('frente', 37.75, 39.85, 1.2, 3.55, 0, {vidrio: 0x525c5a, marco: 0x5a5f60, grosor: 0.04});
  caja(35.7, 39.95, 1.12, 1.2, -0.12, 0, 'liso', 0x2b2b2d);
  bajo(35.7, 39.95, 1.12, -0.12, 0, 0x2b2b2d);
  for (const q of [[37.65, 1.7], [38.2, 1.72], [39.2, 1.7], [39.52, 1.7]])
    pano('frente', q[0], q[0] + 0.25, q[1], q[1] + 0.36, -0.065, 'liso', 0xe4e6e4);
  aviso('frente', 40.2, 40.46, 2.25, 2.4, -0.015, 'PLANTA ELÉCTRICA', {fondo: 0x1f3f8c, tinta: 0xffffff});

  // right grey double door
  pano('frente', 40.55, 41.55, 0.05, 3.5, -0.03, 'metal', GR2);
  lamas(41.6, 42.8, 2.25, 3.45, 13, GR2);
  lamas(41.6, 42.8, 0.1, 1.85, 18, GR2);
  marcoM(40.5, 42.88, 0, 3.55, 0.07, -0.07, GR);
  caja(41.5, 41.6, 0, 3.5, -0.07, 0, 'metal', GR);
  caja(41.6, 42.81, 1.85, 2.25, -0.06, 0, 'metal', GR);
  aviso('frente', 40.9, 41.3, 1.95, 2.15, -0.04, 'PELIGRO', {fondo: 0xe8c33a, tinta: 0x222222});
  aviso('frente', 40.9, 41.3, 1.45, 1.93, -0.04, 'PROHIBIDO FUMAR', {fondo: 0xf0f0f0, tinta: 0xb02020});

  // ---------- UPPER VOLUME: four cantilevered storeys ----------
  const ZF = -1.35, ZV = -1.15, TOP = 20.6, LOSA = 20.3;
  caja(0.05, W - 0.05, SOFY, LOSA, 0.6, D, 'ladrillo', 0x7d5545);
  caja(0, W, SOFY, LOSA, ZV, 0.6, 'liso', BL);
  bajo(0, W, SOFY, ZF, 0.35, SOF);

  const sills = [8.8, 12.1, 15.4, 18.7], HV = 1.6;
  const s0 = 1.3, s1 = 49.2, NP = 20, paso = (s1 - s0) / NP;
  let yb = SOFY;
  for (let j = 0; j < 4; j++){
    const y = sills[j], yt = y + HV;
    caja(0, W, yb, y, ZF, ZV, 'liso', BL);
    caja(0, s0, y, yt, ZF, ZV, 'liso', BL);
    caja(s1, W, y, yt, ZF, ZV, 'liso', BL);
    bajo(s0, s1, yt, ZF, ZV, 0xa9abae);
    // continuous sill
    caja(s0 - 0.15, s1 + 0.15, y - 0.09, y, -1.45, ZV, 'liso', 0xcfd0d2);
    bajo(s0 - 0.15, s1 + 0.15, y - 0.09, -1.45, ZF, 0x9fa1a5);
    for (let i = 0; i < NP; i++){
      const a = s0 + i * paso, m = (i * 7 + j * 5 + ((i * i) % 3)) % 8;
      const col = m < 4 ? 0x9eafae : (m < 6 ? 0x7f9193 : 0x55636a);
      if ((i + j * 3) % 9 === 2){
        ventana('frente', a, a + paso / 2, y, yt, ZV, {vidrio: 0x75878a, marco: ALU, grosor: 0.045});
        ventana('frente', a + paso / 2, a + paso, y, yt, ZV, {vidrio: 0x3c464c, marco: ALU, grosor: 0.045});
      } else {
        ventana('frente', a, a + paso, y, yt, ZV, {vidrio: col, marco: ALU, grosor: 0.045});
      }
    }
    yb = yt;
  }
  // drip joint at the bottom of the fascia
  pano('frente', 0, W, 7.0, 7.025, ZF - 0.005, 'liso', 0x9a9ca2);

  // ---------- ROOF ----------
  caja(0, W, LOSA, TOP, ZF, -1.05, 'liso', BL);
  caja(0, W, TOP - 0.06, TOP + 0.02, -1.42, -1.0, 'liso', 0xcfd0d2);
  caja(0, 0.25, LOSA, TOP, -1.05, D, 'liso', BL2);
  caja(W - 0.25, W, LOSA, TOP, -1.05, D, 'liso', BL2);
  caja(0.25, W - 0.25, LOSA, TOP, D - 0.25, D, 'liso', BL2);
  techo(0.25, W - 0.25, -1.05, D - 0.25, LOSA + 0.02, 'concreto', 0x8e8d89);
  // stair and lift housing, set back and unseen from the street
  caja(21, 28, LOSA, 22.9, 9, 15, 'liso', BL2);
  caja(20.85, 28.15, 22.9, 23.1, 8.85, 15.15, 'concreto', 0x9b9a96);
  pano('frente', 22, 23, LOSA, 22.4, 8.98, 'metal', GR);
  ventana('frente', 24.5, 27, 21.4, 22.3, 9, {vidrio: 0x55636a, marco: ALU, nx: 3});
  for (let i = 0; i < 4; i++){
    const x = 33 + i * 3;
    caja(x, x + 1.8, LOSA, 21.5, 10, 11.6, 'metal', 0xb5b6b4);
    techo(x + 0.3, x + 1.5, 10.2, 11.4, 21.52, 'liso', 0x33363a);
  }

  // rear face of the office block
  for (let j = 1; j < 4; j++){
    const y = sills[j];
    for (let i = 0; i < 10; i++){
      const a = 2.4 + i * 4.6;
      ventana('fondo', a, a + 4.4, y, y + 1.5, D, {vidrio: (i + j) % 3 ? 0x7f9193 : 0x55636a, marco: ALU, nx: 2});
    }
    caja(2.2, 48.4, y - 0.1, y, D, D + 0.1, 'liso', 0xcfd0d2);
  }

  // ---------- REAR WAREHOUSE (inferred) ----------
  const EA = 7.2, RI = 9.7;
  caja(0.05, W - 0.05, 0, EA, D, ZW, 'ladrillo', 0x7f4d3b);
  const nave = (W - 0.1) / 2;
  for (let n = 0; n < 2; n++){
    const a = 0.05 + n * nave, b = a + nave, c = (a + b) / 2;
    cuad([a, EA, D], [c, RI, D], [c, RI, ZW], [a, EA, ZW], 'metal', 0x92979a);
    cuad([c, RI, D], [b, EA, D], [b, EA, ZW], [c, RI, ZW], 'metal', 0x8a8f92);
    cuad([a, EA, ZW], [c, EA, ZW], [b, EA, ZW], [c, RI, ZW], 'ladrillo', 0x7f4d3b);
    // translucent rooflights, just above the slopes
    for (let i = 0; i < 6; i++){
      const z = 23 + i * 9, t0 = 0.3, t1 = 0.75, h = RI - EA;
      const xa = a + (c - a) * t0, xb = a + (c - a) * t1;
      const xc = b - (b - c) * t0, xd = b - (b - c) * t1;
      const y0 = EA + h * t0 + 0.03, y1 = EA + h * t1 + 0.03;
      cuad([xa, y0, z], [xb, y1, z], [xb, y1, z + 1.6], [xa, y0, z + 1.6], 'liso', 0xc9d2d0);
      cuad([xc, y0, z], [xd, y1, z], [xd, y1, z + 1.6], [xc, y0, z + 1.6], 'liso', 0xc9d2d0);
    }
    // rear gate and high windows
    pano('fondo', c - 2.5, c + 2.5, 0, 4.8, ZW + 0.02, 'metal', GR);
    for (const x of [a + 2.5, b - 6.5])
      ventana('fondo', x, x + 4, 4.6, 6, ZW, {vidrio: 0x55636a, marco: 0x6a6d70, nx: 4});
  }
  // concrete pilasters expressed on the blank party walls
  for (let i = 0; i < 10; i++){
    const z = D + 0.5 + i * 6.3;
    pano('izq', z, z + 0.4, 0, EA, 0.03, 'concreto', 0x9a968e);
    pano('der', z, z + 0.4, 0, EA, W - 0.03, 'concreto', 0x9a968e);
  }
  // concrete floor slabs visible on the brick sides of the office block
  for (const y of [10.4, 13.7, 17.0]){
    pano('izq', 0.6, D, y, y + 0.3, 0.03, 'concreto', 0xa5a19a);
    pano('der', 0.6, D, y, y + 0.3, W - 0.03, 'concreto', 0xa5a19a);
  }
}
