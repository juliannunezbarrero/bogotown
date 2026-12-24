export const medidas = { ancho: 15.4, fondo: 20.5, alto: 17.6 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad7256, BR2 = 0x9c5f45, BRARCO = 0xb67a5c, BASE = 0xc9b483;
  const GRIS = 0x47484c, MARCO = 0xa2603f, NEGRO = 0x26282b, CONC = 0xa59d8e;
  const L = 0.15, R = 15.15, XN = 11.75, ZN = 15.85, ZU = 18.5, ZB = 20.25;
  const H1 = 3.6, HT = 16.0, HP = 16.5, HL = 9.4;
  const ZA = 2.6, XA = 2.4; // arcade recess lines
  const T = 0.7;            // arcade wall thickness

  // ---------- MASSING ----------
  caja(L, R, H1, HT, 0, ZN, 'ladrillo', BR);
  caja(L, XN, H1, HT, ZN, ZU, 'ladrillo', BR);
  caja(L, XN, H1, HL, ZU, ZB, 'ladrillo', BR);
  // recessed ground floor
  caja(XA, R, 0, H1, ZA, ZN, 'ladrillo', BR2);
  caja(1.3, XN, 0, H1, 14.8, ZB, 'ladrillo', BR2);
  caja(R - 0.25, R, 0, H1, T, ZA, 'ladrillo', BR2);
  // arcade floor and ceiling
  caja(L + 0.02, R - 0.02, 0, 0.18, 0.02, ZA, 'concreto', 0x8a7468);
  caja(L + 0.02, XA, 0, 0.18, ZA, ZB - 0.1, 'concreto', 0x8a7468);
  cuad([L, H1, 0], [R, H1, 0], [R, H1, ZA], [L, H1, ZA], 'liso', 0xb9aea0);
  cuad([L, H1, ZA], [XA, H1, ZA], [XA, H1, ZB], [L, H1, ZB], 'liso', 0xb9aea0);

  // ---------- HELPERS FOR FRONT / LEFT FACES ----------
  // d = distance outward from the wall plane
  const P = (cara, a, y, d) => cara === 'frente' ? [a, y, -d] : [L - d, y, a];
  const bloque = (cara, a0, a1, y0, y1, d0, d1, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, -d1, -d0, mat, col);
    else caja(L - d1, L - d0, y0, y1, a0, a1, mat, col);
  };
  const arco = (cara, c, hw, y0, rise, th, out, n, hueco) => {
    const rad = (hw * hw + rise * rise) / (2 * rise);
    const cy = y0 + rise - rad;
    const am = Math.asin(Math.min(1, hw / rad));
    for (let i = 0; i < n; i++) {
      const t0 = -am + 2 * am * i / n, t1 = -am + 2 * am * (i + 1) / n;
      const a0 = c + rad * Math.sin(t0), a1 = c + rad * Math.sin(t1);
      const ya = cy + rad * Math.cos(t0), yb = cy + rad * Math.cos(t1);
      const r2 = rad + th;
      const b0 = c + r2 * Math.sin(t0), b1 = c + r2 * Math.sin(t1);
      const yc = cy + r2 * Math.cos(t0), yd = cy + r2 * Math.cos(t1);
      const col = i % 2 ? BRARCO : 0xa96b4e;
      cuad(P(cara, a0, ya, out), P(cara, a1, yb, out), P(cara, b1, yd, out), P(cara, b0, yc, out), 'ladrillo', col);
      cuad(P(cara, b0, yc, out), P(cara, b1, yd, out), P(cara, b1, yd, 0), P(cara, b0, yc, 0), 'ladrillo', BRARCO);
      const fin = hueco ? -T : 0;
      cuad(P(cara, a0, ya, out), P(cara, a1, yb, out), P(cara, a1, yb, fin), P(cara, a0, ya, fin), 'ladrillo', BR2);
      if (hueco) {
        cuad(P(cara, a0, ya, 0), P(cara, a1, yb, 0), P(cara, a1, H1, 0), P(cara, a0, H1, 0), 'ladrillo', BR);
        cuad(P(cara, a0, ya, -T), P(cara, a1, yb, -T), P(cara, a1, H1, -T), P(cara, a0, H1, -T), 'ladrillo', BR2);
      }
    }
  };

  // ---------- ARCADE ----------
  const SPR = 2.35, RISE = 0.85, PW = 0.76;
  const paso = (R - L - PW) / 4;
  for (let i = 0; i <= 4; i++) {
    const x0 = L + paso * i, x1 = x0 + PW;
    caja(x0, x1, 0, H1, 0, T, 'ladrillo', BR);
    caja(i === 0 ? x0 - 0.03 : x0 - 0.02, i === 4 ? x1 : x1 + 0.02, 0, 0.75, -0.03, T + 0.03, 'concreto', BASE);
    pano('frente', x0 + 0.2, x1 - 0.2, 1.95, 2.12, -0.02, 'liso', 0xd8d8d2);
    if (i < 4) arco('frente', x1 + (paso - PW) / 2, (paso - PW) / 2, SPR, RISE, 0.32, 0.04, 14, true);
  }
  const lat = [[0.76, 4.7], [5.4, 9.4], [10.1, 14.1]];
  for (let i = 0; i < 3; i++) {
    const z0 = lat[i][0], z1 = lat[i][1];
    arco('izq', (z0 + z1) / 2, (z1 - z0) / 2, SPR, RISE, 0.32, 0.04, 14, true);
    const fin = i < 2 ? lat[i + 1][0] : 15.0;
    const xf = i < 2 ? L + T : XA;
    caja(L, xf, 0, H1, z1, fin, 'ladrillo', BR);
    caja(L - 0.03, L + T + 0.03, 0, 0.75, z1 - 0.02, fin + 0.02, 'concreto', BASE);
    pano('izq', z1 + 0.18, z1 + 0.52, 1.95, 2.12, L - 0.02, 'liso', 0xd8d8d2);
  }
  // rectangular opening at the rear of the side street
  caja(L, 1.3, 2.9, H1, 15.0, 19.6, 'ladrillo', BR);
  cuad([L, 2.9, 15.0], [1.3, 2.9, 15.0], [1.3, 2.9, 19.6], [L, 2.9, 19.6], 'liso', 0x9a8f84);
  caja(L, 1.3, 0, H1, 19.6, ZB, 'ladrillo', BR);
  pano('izq', 15.3, 17.9, 0.18, 2.75, 1.28, 'metal', 0x4a4440);
  for (let k = 1; k < 8; k++) caja(1.24, 1.3, 0.18 + k * 0.32, 0.21 + k * 0.32, 15.3, 17.9, 'metal', 0x34302d);
  ventana('izq', 18.2, 19.3, 0.18, 2.6, 1.3, {vidrio: 0x2e3438, marco: NEGRO, ny: 2});

  // ---------- UPPER WINDOWS ----------
  const filas = [4.6, 7.3, 10.0, 12.65];
  const AV = 1.52;
  const claros = [0x8d979d, 0x6d777d, 0xa4adb1, 0x7b868c, 0x959fa4];
  const hueco = (cara, c, y, hw, k) => {
    ventana(cara, c - hw, c + hw, y, y + AV, cara === 'frente' ? 0 : L,
      {vidrio: claros[k % 5], marco: MARCO, grosor: 0.13, saliente: 0.08});
    bloque(cara, c - hw + 0.13, c + hw - 0.13, y + 0.36, y + 0.41, 0, 0.06, 'metal', NEGRO);
    bloque(cara, c - hw - 0.08, c + hw + 0.08, y - 0.12, y, 0, 0.1, 'ladrillo', BR2);
  };
  const colF = [2.1, 4.82, 7.54, 10.26, 12.98];
  const colL = [3.0, 6.35, 9.7, 13.05, 16.4];
  const HW = 0.82;
  const yArco = filas[3] + AV;
  const caras = [['frente', colF, L, R], ['izq', colL, 0, ZU]];
  for (let f = 0; f < 2; f++) {
    const cara = caras[f][0], cols = caras[f][1];
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 4; j++) {
        hueco(cara, cols[i], filas[j], HW, i * 2 + j * 3 + f);
        if (j < 3) bloque(cara, cols[i] - HW - 0.05, cols[i] + HW + 0.05, filas[j] + AV, filas[j] + AV + 0.18, 0, 0.03, 'ladrillo', BRARCO);
      }
      arco(cara, cols[i], HW + 0.02, yArco, 0.45, 0.2, 0.09, 10, false);
    }
    // string course linking the arches
    for (let i = 0; i <= 5; i++) {
      const a0 = i === 0 ? caras[f][2] : cols[i - 1] + HW + 0.05;
      const a1 = i === 5 ? caras[f][3] : cols[i] - HW - 0.05;
      bloque(cara, a0, a1, yArco - 0.06, yArco + 0.1, 0, 0.08, 'ladrillo', BR2);
    }
  }
  // lower rear volume, side street
  for (let j = 0; j < 2; j++) hueco('izq', 19.4, filas[j], 0.55, j + 1);

  // ---------- BACK ----------
  const atras = (c, y, p, k) => {
    ventana('fondo', c - 0.8, c + 0.8, y, y + AV, p, {vidrio: claros[k % 5], marco: MARCO, grosor: 0.1, nx: 2});
    caja(c - 0.88, c + 0.88, y - 0.12, y, p, p + 0.08, 'ladrillo', BR2);
  };
  for (let i = 0; i < 3; i++) {
    const c = 2.3 + i * 3.6;
    for (let j = 0; j < 2; j++) atras(c, filas[j], ZB, i + j);
    for (let j = 2; j < 4; j++) atras(c, filas[j], ZU, i + j);
  }
  for (let j = 0; j < 4; j++) atras(13.45, filas[j], ZN, j);
  pano('fondo', 5.3, 6.4, 0, 2.2, ZB + 0.02, 'metal', 0x55504a);

  // ---------- RIGHT PARTY WALL (dark cladding) ----------
  pano('der', 0.45, ZN, 0, HP, R + 0.02, 'liso', GRIS);
  for (let k = 1; k < 7; k++) pano('der', 0.45, ZN, k * 2.35, k * 2.35 + 0.06, R + 0.035, 'liso', 0x303135);

  // ---------- SIGNS ----------
  aviso('frente', 0.75, 3.5, 3.82, 4.4, -0.05, 'MEDICIS', {fondo: BR, tinta: 0x2b2624});
  aviso('frente', 1.3, 13.9, 15.05, 15.7, -0.03, 'CENTRO MEDICO MEDICIS', {fondo: BR, tinta: 0x2b2b2e});
  aviso('izq', 1.6, 3.9, 3.8, 4.3, L - 0.05, 'MEDICIS', {fondo: BR, tinta: 0x2b2624});
  aviso('izq', 6.4, 8.5, 3.8, 4.3, L - 0.05, 'MEDICO', {fondo: BR, tinta: 0x2b2624});
  aviso('izq', 11.05, 13.15, 3.8, 4.3, L - 0.05, 'CENTRO', {fondo: BR, tinta: 0x2b2624});
  caja(L + 0.02, 0.95, 3.2, 3.52, -0.07, 0, 'metal', 0x1f5a48);
  aviso('frente', L + 0.02, 0.95, 3.2, 3.52, -0.08, 'CALLE 117', {fondo: 0x1f5a48, tinta: 0xffffff});

  // ---------- SHOPFRONTS (front, behind the arcade) ----------
  const zs = ZA;
  // drugstore
  caja(XA, 5.6, 2.5, 3.45, zs - 0.12, zs, 'liso', 0xd8352c);
  for (let k = 0; k < 3; k++) {
    const x = XA + 0.05 + k * 0.42;
    cuad([x, 2.5, zs - 0.13], [x + 0.2, 2.5, zs - 0.13], [x + 0.42, 3.45, zs - 0.13], [x + 0.22, 3.45, zs - 0.13], 'liso', 0xf0b92e);
  }
  aviso('frente', 3.75, 5.55, 2.85, 3.42, zs - 0.14, 'la rebaja', {fondo: 0xd8352c, tinta: 0xffe9d8});
  aviso('frente', 3.75, 5.55, 2.54, 2.83, zs - 0.14, 'DROGUERIA', {fondo: 0xd8352c, tinta: 0xffffff});
  ventana('frente', XA + 0.05, 3.15, 0.18, 2.48, zs, {vidrio: 0x2d3336, marco: NEGRO});
  caja(3.2, 5.6, 0.18, 0.65, zs - 0.1, zs, 'ladrillo', BR);
  ventana('frente', 3.2, 5.6, 0.65, 2.48, zs, {vidrio: 0x8f9a9c, marco: NEGRO, nx: 6});
  pano('frente', 3.35, 3.95, 0.95, 2.2, zs - 0.09, 'liso', 0xe3d58a);
  pano('frente', 5.0, 5.4, 0.95, 2.1, zs - 0.09, 'liso', 0xb5302c);
  // second shop
  caja(5.75, 8.0, 2.5, 3.4, zs - 0.1, zs, 'liso', 0x2c2f55);
  ventana('frente', 5.75, 6.5, 0.18, 2.48, zs, {vidrio: 0x25292c, marco: NEGRO});
  caja(6.55, 8.0, 0.18, 0.7, zs - 0.1, zs, 'ladrillo', BR);
  ventana('frente', 6.55, 8.0, 0.7, 2.48, zs, {vidrio: 0x59646a, marco: NEGRO, nx: 4});
  // hardware store
  caja(8.2, 11.4, 2.65, 3.3, zs - 0.1, zs, 'liso', 0x24324e);
  aviso('frente', 8.3, 11.3, 2.72, 3.22, zs - 0.12, 'FERRETERIA', {fondo: 0x24324e, tinta: 0xe8e8e8});
  caja(8.2, 9.75, 0.18, 0.7, zs - 0.1, zs, 'ladrillo', BR);
  ventana('frente', 8.2, 9.75, 0.7, 2.62, zs, {vidrio: 0x5b6470, marco: NEGRO, nx: 3, ny: 2});
  caja(9.8, 10.15, 0.18, 2.62, zs - 0.12, zs, 'liso', 0x26304a);
  const letras = 'FERRETERIA';
  for (let k = 0; k < 10; k++) {
    const y = 2.56 - k * 0.235;
    aviso('frente', 9.82, 10.13, y - 0.225, y, zs - 0.14, letras[k], {fondo: 0x26304a, tinta: 0xf2f2f2});
  }
  ventana('frente', 10.2, 11.4, 0.18, 2.62, zs, {vidrio: 0x23272a, marco: NEGRO, nx: 2});
  // building entrance
  caja(11.6, 14.8, 2.6, 3.4, zs - 0.08, zs, 'liso', 0xc6bfb2);
  ventana('frente', 11.7, 13.5, 0.18, 2.58, zs, {vidrio: 0x33302e, marco: 0x3a2a22, nx: 2});
  ventana('frente', 13.6, 14.75, 0.8, 2.58, zs, {vidrio: 0x3a4145, marco: 0x3a2a22, nx: 2});

  // ---------- SIDE STREET GROUND FLOOR ----------
  caja(XA - 0.1, XA, 2.5, 3.45, ZA, 5.6, 'liso', 0xd8352c);
  for (let k = 0; k < 4; k++) {
    const z = ZA + 0.1 + k * 0.7;
    cuad([XA - 0.11, 2.5, z], [XA - 0.11, 2.5, z + 0.3], [XA - 0.11, 3.45, z + 0.55], [XA - 0.11, 3.45, z + 0.25], 'liso', 0xf0b92e);
  }
  ventana('izq', 2.8, 5.5, 0.65, 2.48, XA, {vidrio: 0x7d898c, marco: NEGRO, nx: 5});
  ventana('izq', 6.4, 8.4, 0.18, 2.7, XA, {vidrio: 0x24282a, marco: NEGRO, nx: 2});
  ventana('izq', 9.4, 11.0, 0.8, 2.5, XA, {vidrio: 0x3d4649, marco: NEGRO, nx: 3});
  ventana('izq', 11.8, 13.6, 0.18, 2.7, XA, {vidrio: 0x24282a, marco: NEGRO, nx: 2});

  // ---------- ROOF ----------
  const e = 0.22;
  techo(L, R, 0, ZN, HT + 0.01, 'concreto', 0x8b8680);
  techo(L, XN, ZN, ZU, HT + 0.01, 'concreto', 0x8b8680);
  const pretil = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1 - 0.08, z0, z1, 'ladrillo', BR);
    caja(x0, x1, y1 - 0.08, y1, z0, z1, 'concreto', 0x8a6a58);
  };
  pretil(L, R, 0, e, HT, HP);
  pretil(L, L + e, e, ZU, HT, HP);
  pretil(R - e, R, e, ZN, HT, HP);
  pretil(XN, R - e, ZN - e, ZN, HT, HP);
  pretil(XN - e, XN, ZN - e, ZU, HT, HP);
  pretil(L + e, XN - e, ZU - e, ZU, HT, HP);
  baranda('frente', L + 0.1, R - 0.1, HP, 0.11, {alto: 1.0, color: 0x6f7579, cada: 1.8});
  baranda('izq', 0.11, ZU - 0.1, HP, L + 0.11, {alto: 1.0, color: 0x6f7579, cada: 1.8});
  // rooftop vents
  const ducto = (x, z) => {
    caja(x, x + 0.8, HT, 17.2, z, z + 0.8, 'concreto', CONC);
    caja(x - 0.1, x + 0.9, 17.2, 17.35, z - 0.1, z + 0.9, 'concreto', 0x8f887b);
  };
  ducto(1.2, 7.4);
  ducto(1.2, 14.2);
  caja(8.6, 11.2, HT, 17.45, 11.5, 14.8, 'ladrillo', BR2);
  // lower rear roof
  techo(L, XN, ZU, ZB, HL + 0.01, 'concreto', 0x8b8680);
  pretil(L, XN, ZB - e, ZB, HL, HL + 0.4);
  pretil(L, L + e, ZU, ZB - e, HL, HL + 0.4);
  pretil(XN - e, XN, ZU, ZB - e, HL, HL + 0.4);
}
