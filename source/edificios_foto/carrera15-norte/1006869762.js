export const medidas = { ancho: 20.2, fondo: 35.1, alto: 23.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const A = 20.2, W = 20.14;
  const LAD = 0x9c5f45, LADO = 0x7d4a37, LADI = 0x8a5340, BLANCO = 0xc9c8c2;
  const MARCO = 0x3b3129, VID = 0x465564, OSC = 0x2c1d18, PAPEL = 0xb9ac86, GRIS = 0x77736c;
  const SOF = 6.3, ZC = 0.32, TOP = 21.3, CIMA = 23.1;

  // ---------- main volumes ----------
  caja(0, W, SOF, TOP, ZC, 14, 'liso', BLANCO);
  caja(0, W, TOP, CIMA, 1.6, 14, 'liso', BLANCO);
  caja(0, W, 0, SOF, 8, 14, 'liso', BLANCO);
  caja(0, 15, 0, TOP, 14, 18.5, 'liso', BLANCO);
  caja(15, W, 0, SOF, 14, 18.5, 'liso', BLANCO);
  caja(0, W, 0, TOP, 18.5, 35.0, 'liso', BLANCO);

  // ---------- upper facade: deep brick grid, 8 x 5 windows ----------
  const cx = [], sill = [];
  for (let i = 0; i < 8; i++) cx.push(1.58 + 2.434 * i);
  for (let j = 0; j < 5; j++) sill.push(7.55 + 2.8 * j);
  const HO = 1.95, MO = 1.0, HV = 1.8, MV = 0.85;
  caja(0, A, 6.85, sill[0], 0, ZC, 'ladrillo', LAD);
  for (let j = 0; j < 5; j++) {
    const s = sill[j];
    caja(0, A, s + HO, j < 4 ? sill[j + 1] : TOP, 0, ZC, 'ladrillo', LAD);
    for (let i = 0; i <= 8; i++) {
      const a = i === 0 ? 0 : cx[i - 1] + MO;
      const b = i === 8 ? A : cx[i] - MO;
      caja(a, b, s, s + HO, 0, ZC, 'ladrillo', LAD);
    }
    for (let i = 0; i < 8; i++) {
      const c = cx[i];
      // stepped inner reveal
      caja(c - MO, c - MV, s, s + HO, 0.16, ZC, 'ladrillo', LADI);
      caja(c + MV, c + MO, s, s + HO, 0.16, ZC, 'ladrillo', LADI);
      caja(c - MV, c + MV, s + HV, s + HO, 0.16, ZC, 'ladrillo', LADO);
      cuad([c - MO, s + HO, 0], [c + MO, s + HO, 0], [c + MO, s + HO, ZC], [c - MO, s + HO, ZC], 'ladrillo', LADO);
      cuad([c - MV, s + HV, 0.16], [c + MV, s + HV, 0.16], [c + MV, s + HV, ZC], [c - MV, s + HV, ZC], 'ladrillo', LADO);
      ventana('frente', c - MV, c + MV, s, s + HV, ZC, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05 });
      const izq = (i + j) % 3 !== 0 && i < 6;
      const m = izq ? c - MV + 0.38 : c + MV - 0.38;
      caja(m - 0.03, m + 0.03, s + 0.05, s + HV - 0.05, ZC - 0.05, ZC, 'metal', MARCO);
    }
    // slim shadow course at each sill line
    caja(0, A, s - 0.1, s - 0.02, -0.03, 0, 'ladrillo', LADI);
  }
  caja(0, A, TOP - 0.14, TOP, -0.06, 0, 'ladrillo', LADO);

  // stepped corbel at the lower edge of the overhang
  for (let k = 0; k < 3; k++) {
    const y1 = 6.85 - k * 0.18, y0 = k === 2 ? SOF : y1 - 0.18;
    const z = 0.08 * (k + 1), zp = 0.08 * k;
    caja(0, A, y0, y1, z, ZC, 'ladrillo', k % 2 ? LAD : LADI);
    cuad([0, y1, zp], [A, y1, zp], [A, y1, z], [0, y1, z], 'ladrillo', LADO);
  }
  cuad([0, SOF, 0.24], [A, SOF, 0.24], [W, SOF, 8], [0, SOF, 8], 'liso', OSC);

  // ---------- sloped attic with 4 wide windows ----------
  const P = (x, t, d) => [x, TOP + 1.8 * t - 0.664 * d, 1.6 * t + 0.747 * d];
  const D = 0.22;
  cuad(P(0.05, 0, D), P(W - 0.05, 0, D), P(W - 0.05, 1, D), P(0.05, 1, D), 'vidrio', 0x35424d);
  const T0 = 0.2, T1 = 0.82;
  const at = [[0.6, 4.95], [5.55, 9.85], [10.45, 14.75], [15.35, 19.6]];
  const franja = (a, b, t0, t1) => cuad(P(a, t0, 0), P(b, t0, 0), P(b, t1, 0), P(a, t1, 0), 'ladrillo', LADI);
  franja(0, W, 0, T0);
  franja(0, W, T1, 1);
  for (let i = 0; i <= 4; i++) franja(i === 0 ? 0 : at[i - 1][1], i === 4 ? W : at[i][0], T0, T1);
  for (const [a, b] of at) {
    for (const x of [a, b]) cuad(P(x, T0, 0), P(x, T1, 0), P(x, T1, D), P(x, T0, D), 'ladrillo', LADO);
    for (const t of [T0, T1]) cuad(P(a, t, 0), P(b, t, 0), P(b, t, D), P(a, t, D), 'ladrillo', LADO);
    for (let k = 1; k < 4; k++) {
      const x = a + (b - a) * k / 4;
      cuad(P(x - 0.03, T0, D - 0.03), P(x + 0.03, T0, D - 0.03), P(x + 0.03, T1, D - 0.03), P(x - 0.03, T1, D - 0.03), 'metal', MARCO);
    }
  }
  for (const x of [0, W]) cuad([x, TOP, 0], [x, CIMA, 1.6], [x, 22.2, 1.6], [x, TOP, 1.6], 'liso', BLANCO);
  caja(0, W, CIMA, CIMA + 0.1, 1.55, 1.85, 'metal', 0x5b4a42);

  // ---------- roofs ----------
  techo(0.25, W - 0.25, 1.85, 13.75, CIMA + 0.02, 'concreto', GRIS);
  caja(0, 0.2, CIMA, CIMA + 0.15, 1.85, 14, 'concreto', 0xa9a69e);
  caja(W - 0.2, W, CIMA, CIMA + 0.15, 1.85, 14, 'concreto', 0xa9a69e);
  caja(0.2, W - 0.2, CIMA, CIMA + 0.15, 13.8, 14, 'concreto', 0xa9a69e);
  techo(0.25, W - 0.25, 18.7, 34.75, TOP + 0.02, 'concreto', GRIS);
  caja(0, 0.2, TOP, TOP + 0.3, 14, 35.0, 'concreto', 0xa9a69e);
  caja(W - 0.2, W, TOP, TOP + 0.3, 18.5, 35.0, 'concreto', 0xa9a69e);
  caja(0.2, W - 0.2, TOP, TOP + 0.3, 34.8, 35.0, 'concreto', 0xa9a69e);
  caja(15, W - 0.2, TOP, TOP + 0.3, 18.5, 18.7, 'ladrillo', LAD);
  caja(6, 11, TOP, 23.2, 20, 25, 'ladrillo', LADI);
  pano('frente', 7, 7.9, TOP + 0.02, 23.1, 19.98, 'metal', 0x55524c);

  // ---------- recessed lower floors ----------
  const ZS = 3.5, ZG = 3.72, XS = 4.75, YE = 2.9;
  // left wall reaching the ground, stepping inwards
  caja(0, 0.45, 0, SOF, 0.3, 8, 'ladrillo', LAD);
  caja(0.45, 0.8, 0, SOF, 3.4, 8, 'ladrillo', LADI);
  caja(0.8, 2.6, 0, SOF, 6, 8, 'ladrillo', LAD);
  pano('frente', 1.45, 2.4, 0, 2.3, 5.97, 'metal', 0x211a17);
  // back wall of the passage, with a grilled window
  caja(2.6, XS, 0, SOF, 7.8, 8, 'ladrillo', LADI);
  ventana('frente', 3.1, 4.3, 4.0, 5.7, 7.8, { vidrio: 0x3a4248, marco: 0x5a4a40, nx: 5, ny: 2 });

  // shop block
  caja(XS, W, YE, SOF, ZG, 8, 'liso', BLANCO);
  caja(6.4, W, 0, YE, ZG, 8, 'liso', BLANCO);
  pano('izq', ZS, 8, YE, SOF, XS - 0.02, 'ladrillo', LAD);
  pano('izq', ZS, 8, 0, YE, 6.38, 'ladrillo', LADI);
  cuad([XS, YE, ZS], [6.4, YE, ZS], [6.4, YE, 8], [XS, YE, 8], 'liso', OSC);
  const muro = (vanos, x0, x1, y0, y1) => {
    let a = x0;
    for (const v of vanos) {
      if (v[0] > a) caja(a, v[0], y0, y1, ZS, ZG, 'ladrillo', LAD);
      a = v[1];
    }
    if (x1 > a) caja(a, x1, y0, y1, ZS, ZG, 'ladrillo', LAD);
  };
  const alt = [[5.47, 7.3], [7.96, 9.79], [10.55, 12.35], [13.1, 14.9], [15.65, 17.4], [18.05, 19.85]];
  caja(XS, W, YE, 4.35, ZS, ZG, 'ladrillo', LAD);
  caja(XS, W, 6.0, SOF, ZS, ZG, 'ladrillo', LAD);
  muro(alt, XS, W, 4.35, 6.0);
  alt.forEach(([a, b], i) => {
    ventana('frente', a, b, 4.35, 6.0, ZG, { vidrio: 0x36424a, marco: MARCO, grosor: 0.06, saliente: 0.05 });
    const m = i % 2 ? b - 0.4 : a + 0.4;
    caja(m - 0.03, m + 0.03, 4.4, 5.95, ZG - 0.05, ZG, 'metal', MARCO);
    caja(a - 0.08, b + 0.08, 4.25, 4.35, ZS - 0.05, ZS, 'ladrillo', LADO);
  });
  caja(XS, W, 4.08, 4.16, ZS - 0.03, ZS, 'ladrillo', LADI);

  // ground floor openings
  const baj = [[6.65, 9.75], [10.55, 15.15], [16.0, 19.9]];
  caja(6.4, W, 2.7, YE, ZS, ZG, 'ladrillo', LADO);
  muro(baj, 6.4, W, 0, 2.7);
  // brick pier between the stationery shop and the papered premises
  caja(9.85, 10.45, 0, SOF, ZS - 0.08, ZS, 'ladrillo', LAD);

  // stationery shop: display window and door
  caja(6.65, 8.6, 0, 0.35, ZS, ZG, 'ladrillo', LADO);
  ventana('frente', 6.65, 8.6, 0.35, 2.7, ZG, { vidrio: 0x4a5a60, marco: 0x4b453f, nx: 2, ny: 1 });
  ventana('frente', 8.6, 9.75, 0, 2.7, ZG, { vidrio: 0x20272b, marco: 0x4b453f });
  aviso('frente', 6.8, 7.3, 0.55, 0.95, ZG - 0.08, 'PUNTO', { fondo: 0xc0282c, tinta: 0xffffff });

  // premises covered with paper
  caja(10.55, 15.15, 0, 0.4, ZS, ZG, 'ladrillo', LAD);
  ventana('frente', 10.55, 15.15, 0.4, 2.7, ZG, { vidrio: 0x59605c, marco: 0x3d352c, grosor: 0.08 });
  const papel = (a, b, y0, y1) => pano('frente', a, b, y0, y1, ZG - 0.03, 'liso', PAPEL);
  papel(10.65, 12.08, 0.5, 2.55); papel(12.1, 13.6, 0.5, 2.6); papel(13.62, 15.05, 0.5, 2.5);
  for (const x of [12.09, 13.61]) caja(x - 0.015, x + 0.015, 0.48, 2.62, ZG - 0.045, ZG, 'liso', 0x958861);
  pano('frente', 12.95, 14.05, 1.75, 2.5, ZG - 0.06, 'liso', 0xdde4e8);
  for (let k = 0; k < 3; k++) pano('frente', 13.1, 13.9, 1.92 + k * 0.17, 1.97 + k * 0.17, ZG - 0.07, 'liso', 0x7c8ea4);

  ventana('frente', 16.0, 19.9, 0, 2.7, ZG, { vidrio: 0x2c3030, marco: 0x3d352c, grosor: 0.08, nx: 4, ny: 1 });
  papel(16.1, 16.93, 0.1, 2.6); papel(17.02, 17.9, 0.1, 2.6);
  papel(18.0, 18.85, 1.45, 2.6); papel(18.0, 18.85, 0.3, 1.15); papel(18.98, 19.8, 0.1, 2.6);
  caja(16.8, 17.2, 1.15, 1.35, ZG - 0.09, ZG, 'metal', 0x241f1b);
  caja(18.0, 19.0, 1.25, 1.33, ZG - 0.09, ZG, 'metal', 0x241f1b);

  // entrance: pale corner column and timber gate with diagonal slats
  caja(XS, 5.2, 0, YE, ZS, 4.1, 'concreto', 0xa7a29a);
  caja(2.6, 6.4, 0, YE, 6, 6.15, 'liso', 0x4a2c1f);
  const pw = 3.8 / 3;
  for (let n = 0; n < 3; n++) {
    const a = 2.6 + n * pw + 0.05, b = 2.6 + (n + 1) * pw - 0.05;
    for (let k = 0; k < 7; k++) {
      const y = 0.08 + k * 0.27, u = n % 2 ? 0 : 0.95, v = n % 2 ? 0.95 : 0;
      cuad([a, y + u, 5.97], [b, y + v, 5.97], [b, y + v + 0.13, 5.97], [a, y + u + 0.13, 5.97], 'liso', 0x855036);
    }
    caja(a - 0.05, a, 0, YE, 5.94, 6, 'liso', 0x5f3827);
  }
  baranda('frente', 5.25, 6.35, 0, 4.6, { alto: 1.0, color: 0x8d9092, cada: 0.35 });

  // ---------- signs ----------
  caja(6.65, 9.85, 2.85, 4.02, ZS - 0.2, ZS, 'metal', 0xd9d9d5);
  const zs = ZS - 0.22;
  aviso('frente', 7.5, 9.82, 3.58, 3.99, zs, 'PAPELERIA', { fondo: 0xe6e6e2, tinta: 0xb3262b });
  aviso('frente', 7.5, 9.82, 3.32, 3.58, zs, 'CENTRO DE COPIADO COLOR', { fondo: 0xe6e6e2, tinta: 0x26407c });
  aviso('frente', 7.5, 9.82, 3.1, 3.32, zs, 'IMPRESION DIGITAL - LAMINACION', { fondo: 0xe6e6e2, tinta: 0x26407c });
  aviso('frente', 7.5, 9.82, 2.88, 3.1, zs, 'COMPUTADOR - SCANNER - ENCUADERNACION', { fondo: 0xe6e6e2, tinta: 0x26407c });
  aviso('frente', 6.68, 7.46, 3.8, 3.99, zs, 'UN', { fondo: 0xe6e6e2, tinta: 0xb3262b });
  aviso('frente', 6.68, 7.46, 2.88, 3.07, zs, 'EN LA 15', { fondo: 0xe6e6e2, tinta: 0xb3262b });
  const ox = 7.07, oy = 3.435, r = 0.35, q = 0.16, zo = zs - 0.01;
  cuad([ox - q, oy - r, zo], [ox + q, oy - r, zo], [ox + r, oy - q, zo], [ox - r, oy - q, zo], 'liso', 0xc0282c);
  cuad([ox - r, oy - q, zo], [ox + r, oy - q, zo], [ox + r, oy + q, zo], [ox - r, oy + q, zo], 'liso', 0xc0282c);
  cuad([ox - r, oy + q, zo], [ox + r, oy + q, zo], [ox + q, oy + r, zo], [ox - q, oy + r, zo], 'liso', 0xc0282c);
  aviso('frente', ox - 0.33, ox + 0.33, oy - 0.12, oy + 0.12, zo - 0.01, 'PUNTO', { fondo: 0xc0282c, tinta: 0xffffff });
  aviso('frente', 5.5, 6.0, 2.95, 3.2, ZS - 0.02, '106-26', { fondo: 0x1f7a4c, tinta: 0xffffff });
  aviso('frente', 15.32, 15.85, 2.6, 2.86, ZS - 0.02, '106-20', { fondo: 0x1f7a4c, tinta: 0xffffff });

  // ---------- right side: party wall, small window, light well ----------
  ventana('der', 5.2, 6.3, 18.9, 20.2, W, { vidrio: 0x2b343b, marco: 0x4a4a48, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  pano('frente', 15, W, SOF, TOP, 18.47, 'ladrillo', LAD);
  pano('der', 14, 18.5, SOF, TOP, 15.03, 'ladrillo', LADI);
  for (let j = 0; j < 5; j++) {
    const s = sill[j];
    ventana('frente', 15.8, 17.1, s, s + 1.5, 18.47, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('frente', 18.2, 19.5, s, s + 1.5, 18.47, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 15.4, 17.1, s, s + 1.5, 15.03, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- back facade (inferred, same rhythm) ----------
  pano('fondo', 0, W, 0, TOP, 35.02, 'ladrillo', LADI);
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 5; j++) {
      ventana('fondo', cx[i] - MV, cx[i] + MV, sill[j], sill[j] + 1.7, 35.02, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2 });
    }
    ventana('fondo', cx[i] - MV, cx[i] + MV, 4.35, 5.95, 35.02, { vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2 });
  }
  pano('fondo', 8.6, 11.6, 0, 2.7, 35.05, 'metal', 0x55524c);
}
