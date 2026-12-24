export const medidas = { ancho: 24, fondo: 22.7, alto: 17.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5694a, BR2 = 0x9c5439, BRD = 0x7c4330, COP = 0x8a4a36;
  const CON = 0xa39d92, COND = 0x7d7972, CREAM = 0xd8d0bd, NEG = 0x23211f;
  const VID = 0x5d6b75, VCL = 0xb9c0c4, ROOF = 0x8b8580, TERR = 0xa55a43;
  const S = 3.9, F = 2.7, RY = 14.9, D = 22.7;

  // ---------- upper volumes ----------
  caja(0, 3.2, S, RY, 0, D, 'ladrillo', BR);
  caja(3.2, 6.6, S, RY, 0.3, D, 'ladrillo', BR);
  caja(6.6, 15.6, S, RY, 0.9, D, 'ladrillo', BR);
  caja(15.6, 16.9, S, RY, 1.2, D, 'concreto', CON);
  caja(16.9, 20.5, S, RY, 0.3, D, 'ladrillo', BR);
  caja(20.5, 23.97, S, RY, 0, D, 'ladrillo', BR);
  pano('der', 0, D, S, 11.5, 24, 'ladrillo', BR2);
  pano('der', 0, D, 11.5, 16.1, 24, 'liso', 0x80463c);
  // tower attic and stepped fin behind the curved wall
  caja(6.6, 15.6, RY, 17.4, 0.9, 5, 'ladrillo', BR);
  caja(15.6, 16.0, S, 16.9, 0.1, 3.2, 'ladrillo', BR2);
  caja(15.6, 16.05, 16.9, 17.02, 0.05, 3.25, 'ladrillo', COP);
  pano('der', 0.9, 1.5, 16.1, 16.5, 16.02, 'liso', NEG);

  // ---------- parapets, copings, dentils ----------
  const parapeto = (x0, x1, z, top) => {
    caja(x0, x1, RY, top, z, z + 0.3, 'ladrillo', BR);
    caja(x0, x1, top, top + 0.1, z - 0.1, z + 0.34, 'ladrillo', COP);
    const n = Math.floor((x1 - x0) / 0.26), s = (x1 - x0) / n;
    for (let i = 0; i < n; i++)
      caja(x0 + i * s + 0.05, x0 + i * s + 0.18, top - 0.13, top, z - 0.07, z, 'ladrillo', BRD);
  };
  parapeto(0, 3.2, 0, 15.85);
  parapeto(3.2, 6.6, 0.3, 15.65);
  parapeto(16.9, 20.5, 0.3, 15.65);
  parapeto(20.5, 23.97, 0, 16.1);
  caja(16.0, 16.9, 14.3, 15.65, 0.9, 1.5, 'ladrillo', BR2);
  caja(0, 0.25, RY, 15.65, 0.3, D, 'ladrillo', BR);
  caja(23.72, 23.97, RY, 16.1, 0.3, D, 'ladrillo', BR);
  caja(20.5, 20.7, RY, 16.1, 0.3, 4, 'ladrillo', BR);
  caja(0.25, 23.72, RY, 15.65, D - 0.25, D, 'ladrillo', BR);

  // ---------- roof ----------
  techo(0.25, 6.6, 0.6, D - 0.25, RY + 0.03, 'concreto', ROOF);
  techo(6.6, 16.0, 5, D - 0.25, RY + 0.03, 'concreto', ROOF);
  techo(16.0, 23.72, 1.5, D - 0.25, RY + 0.03, 'concreto', ROOF);
  techo(6.75, 15.45, 1.1, 4.85, 17.43, 'concreto', ROOF);
  caja(10.5, 15.2, RY, 17.1, 9, 14, 'ladrillo', BR2);
  techo(10.6, 15.1, 9.1, 13.9, 17.13, 'concreto', ROOF);
  ventana('frente', 11.2, 12.6, 15.7, 16.6, 9, {vidrio: VID, marco: NEG});
  caja(3, 5, RY, 15.5, 11, 13, 'metal', 0x9aa0a2);
  caja(19, 21, RY, 15.5, 11, 13, 'metal', 0x9aa0a2);

  // ---------- wing windows with cream surrounds ----------
  const ventAla = (c, w, y, z, k) => {
    const a = c - w / 2, b = c + w / 2, h = 1.65, t = 0.13;
    ventana('frente', a, b, y, y + h, z, {vidrio: k ? VCL : VID, marco: NEG, nx: 2, ny: 1, grosor: 0.06});
    pano('frente', a + 0.05, b - 0.05, y + 0.42, y + 0.47, z - 0.05, 'metal', NEG);
    caja(a - t, b + t, y + h, y + h + t, z - 0.1, z, 'concreto', CREAM);
    caja(a - t, a, y + 0.5, y + h, z - 0.1, z, 'concreto', CREAM);
    caja(b, b + t, y + 0.5, y + h, z - 0.1, z, 'concreto', CREAM);
    caja(a - t - 0.12, a - 0.02, y + 0.38, y + 0.52, z - 0.14, z, 'concreto', CREAM);
    caja(b + 0.02, b + t + 0.12, y + 0.38, y + 0.52, z - 0.14, z, 'concreto', CREAM);
    caja(a - 0.08, b + 0.08, y - 0.13, y, z - 0.12, z, 'ladrillo', BRD);
  };
  for (let f = 0; f < 4; f++) {
    const y = S + 0.9 + f * F;
    ventAla(1.6, 1.9, y, 0, f === 2);
    ventAla(4.85, 1.7, y, 0.3, 0);
    ventAla(18.55, 1.75, y, 0.3, f === 2 || f === 0);
    ventAla(22.3, 2.25, y, 0, f !== 1);
  }

  // ---------- concrete slot windows ----------
  for (let f = 0; f < 4; f++)
    ventana('frente', 16.12, 16.8, 5.95 + f * F, 6.45 + f * F, 1.2, {vidrio: 0x2c3338, marco: NEG, nx: 2, saliente: 0.1});

  // ---------- concave curved tower facade ----------
  const zc = x => { const t = (x - 6.6) / 9; return 0.3 - 1.5 * t * t; };
  const A = 8.3, B = 13.5, ZR = 0.9, TOP = 17.4;
  const xs = [6.6, 7.45, 8.3];
  for (let i = 1; i <= 8; i++) xs.push(A + (B - A) * i / 8);
  xs.push(14.2, 14.9, 15.6);
  const bandas = [[S, 4.75], [6.6, 7.55], [11.9, 12.9], [14.5, TOP]];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], za = zc(a), zb = zc(b);
    const hueco = a > A - 0.01 && b < B + 0.01;
    const lista = hueco ? bandas : [[S, TOP]];
    for (const [y0, y1] of lista) {
      cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'ladrillo', BR);
      cuad([a, y1, za], [b, y1, zb], [b, y1, ZR], [a, y1, ZR], 'ladrillo', BR2);
      cuad([a, y0, za], [b, y0, zb], [b, y0, ZR], [a, y0, ZR], y0 === S ? 'concreto' : 'ladrillo', y0 === S ? COND : BR2);
    }
    // coping
    const o = 0.1;
    cuad([a, TOP, za - o], [b, TOP, zb - o], [b, TOP + 0.12, zb - o], [a, TOP + 0.12, za - o], 'ladrillo', COP);
    cuad([a, TOP + 0.12, za - o], [b, TOP + 0.12, zb - o], [b, TOP + 0.12, zb + 0.3], [a, TOP + 0.12, za + 0.3], 'ladrillo', COP);
    cuad([a, TOP, za - o], [b, TOP, zb - o], [b, TOP, zb], [a, TOP, za], 'ladrillo', BRD);
    cuad([a, TOP, za + 0.3], [b, TOP, zb + 0.3], [b, TOP + 0.12, zb + 0.3], [a, TOP + 0.12, za + 0.3], 'ladrillo', COP);
  }
  for (let i = 0; i < 34; i++) {
    const x = 6.65 + i * 0.263;
    caja(x, x + 0.13, TOP - 0.14, TOP, zc(x) - 0.07, zc(x) + 0.12, 'ladrillo', BRD);
  }
  // end returns of the curved wall
  cuad([6.6, S, 0.3], [6.6, S, ZR], [6.6, TOP, ZR], [6.6, TOP, 0.3], 'ladrillo', BR2);
  cuad([15.6, S, zc(15.6)], [15.6, S, ZR], [15.6, TOP, ZR], [15.6, TOP, zc(15.6)], 'ladrillo', BR2);
  cuad([15.6, TOP, -1.3], [15.6, TOP, -0.9], [15.6, TOP + 0.12, -0.9], [15.6, TOP + 0.12, -1.3], 'ladrillo', COP);
  // reveals, brick mullion piers and windows of the openings
  const filas = [[4.75, 6.6], [7.55, 11.9], [12.9, 14.5]];
  for (const [y0, y1] of filas) {
    for (const x of [A, B])
      cuad([x, y0, zc(x)], [x, y0, ZR], [x, y1, ZR], [x, y1, zc(x)], 'ladrillo', BR2);
    caja(10.76, 11.04, y0, y1, 0.45, ZR, 'ladrillo', BR);
  }
  caja(A, B, 9.25, 10.1, 0.4, ZR, 'concreto', CON);
  const vt = [[4.75, 6.6, VCL], [7.55, 9.25, VID], [10.1, 11.9, VCL], [12.9, 14.5, VID]];
  for (const [y0, y1, c] of vt)
    for (const [a, b] of [[A, 10.76], [11.04, B]]) {
      ventana('frente', a, b, y0, y1, ZR, {vidrio: c, marco: NEG, nx: 3, ny: 1, grosor: 0.07});
      pano('frente', a + 0.05, b - 0.05, y0 + 0.42, y0 + 0.48, ZR - 0.05, 'metal', NEG);
    }
  // six small square openings under the crown
  for (let i = 0; i < 6; i++) {
    const c = 7.9 + i * 1.18;
    const q = (r, y0, y1, o, m, col) => cuad([c - r, y0, zc(c - r) - o], [c + r, y0, zc(c + r) - o], [c + r, y1, zc(c + r) - o], [c - r, y1, zc(c - r) - o], m, col);
    q(0.34, 16.14, 16.82, 0.04, 'ladrillo', BRD);
    q(0.22, 16.26, 16.7, 0.07, 'vidrio', 0x2b3035);
  }
  // concrete planter with the building name
  caja(A, B, 4.12, 4.75, -0.66, ZR, 'concreto', CON);
  cuad([A, 4.12, -0.66], [B, 4.12, -0.66], [B, 4.12, 0.3], [A, 4.12, 0.3], 'concreto', COND);
  techo(A + 0.1, B - 0.1, -0.56, 0.7, 4.77, 'liso', 0x5b7a3a);
  aviso('frente', 9.4, 12.0, 4.4, 4.72, -0.68, 'CASTELVISCONTI', {fondo: CON, tinta: 0x24211e});
  aviso('frente', 9.7, 11.7, 4.17, 4.38, -0.68, 'CRA. 51 Nº 106-31', {fondo: CON, tinta: 0x24211e});
  caja(14.2, 14.35, 4.3, 4.55, -1.1, zc(14.2) + 0.1, 'metal', NEG);

  // ---------- soffits ----------
  const sof = (x0, x1, z0, z1) => cuad([x0, S, z0], [x1, S, z0], [x1, S, z1], [x0, S, z1], 'concreto', COND);
  sof(0, 3.2, 0, 3.2);
  sof(3.2, 6.6, 0.3, 3.2);
  sof(6.6, 15.6, 0.9, 4.5);
  sof(15.6, 16.0, 0.1, 1.2);
  sof(16.9, 20.5, 0.3, 2.5);
  sof(20.5, 24, 0, 9);

  // ---------- ground floor volumes ----------
  caja(0, 6.6, 0, S, 3.2, D, 'ladrillo', BR2);
  caja(6.6, 15.6, 0, S, 4.5, D, 'ladrillo', BR2);
  caja(15.6, 17.2, 0, S, 0.8, D, 'concreto', CON);
  caja(17.2, 20.5, 0, S, 2.5, D, 'ladrillo', BR);
  caja(20.5, 23.5, 0, S, 9, D, 'concreto', COND);
  caja(23.5, 24, 0, S, 0.45, D, 'concreto', CON);

  // segmental concrete arches
  const arco = (x0, x1, yE, yC, z0, z1) => {
    const n = 12, f = u => yE + (yC - yE) * (1 - Math.pow(Math.abs(2 * u - 1), 2.5));
    for (let i = 0; i < n; i++) {
      const u = i / n, v = (i + 1) / n, a = x0 + (x1 - x0) * u, b = x0 + (x1 - x0) * v;
      cuad([a, f(u), z0], [b, f(v), z0], [b, S, z0], [a, S, z0], 'concreto', CON);
      cuad([a, f(u), z0], [b, f(v), z0], [b, f(v), z1], [a, f(u), z1], 'concreto', COND);
      cuad([a, f(u), z1], [b, f(v), z1], [b, S, z1], [a, S, z1], 'concreto', COND);
    }
  };
  arco(0.45, 5.9, 2.95, 3.72, 0.45, 0.9);
  arco(17.2, 23.5, 2.95, 3.75, 0.45, 0.9);
  caja(0, 0.45, 0, S, 0.45, 3.2, 'concreto', CON);
  caja(5.9, 6.6, 0, S, 0.45, 1.3, 'concreto', CON);

  // left terrace with arched windows and railing
  caja(0.45, 5.9, 0, 1.1, 0.6, 3.2, 'ladrillo', BR);
  caja(5.9, 6.6, 0, 1.1, 1.3, 3.2, 'ladrillo', BR);
  baranda('frente', 0.45, 5.9, 1.1, 0.7, {alto: 0.9, color: 0x4a4c4c, cada: 0.16});
  for (const x of [1.0, 2.0]) pano('frente', x, x + 0.45, 0.4, 0.7, 0.58, 'liso', NEG);
  const arcoVent = (a, b, y0, y1, p) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: VID, marco: 0x4a2e22, nx: 3, ny: 2});
    const n = 6, h = 0.35, g = u => y1 + h * (1 - Math.pow(2 * u - 1, 2));
    for (let i = 0; i < n; i++) {
      const u = i / n, v = (i + 1) / n, l = a + (b - a) * u, r = a + (b - a) * v;
      cuad([l, y1, p - 0.03], [r, y1, p - 0.03], [r, g(v), p - 0.03], [l, g(u), p - 0.03], 'vidrio', VID);
      cuad([l, g(u), p - 0.05], [r, g(v), p - 0.05], [r, g(v) + 0.1, p - 0.05], [l, g(u) + 0.1, p - 0.05], 'ladrillo', BRD);
    }
  };
  arcoVent(0.9, 2.7, 1.2, 3.1, 3.2);
  arcoVent(3.5, 5.3, 1.2, 3.1, 3.2);

  // entrance platform, steps, round column, doors
  caja(6.6, 15.6, 0, 1.0, 1.0, 4.5, 'ladrillo', TERR);
  for (let k = 0; k < 4; k++)
    caja(8.8, 12.5, 0, 0.2 * (k + 1), -0.8 + 0.45 * k, 1.0, 'ladrillo', k % 2 ? TERR : 0x9a503b);
  const cx = 11.3, cz = 1.9, R = 0.33;
  for (let i = 0; i < 12; i++) {
    const p = i * Math.PI / 6, q = (i + 1) * Math.PI / 6;
    const x0 = cx + R * Math.cos(p), z0 = cz + R * Math.sin(p), x1 = cx + R * Math.cos(q), z1 = cz + R * Math.sin(q);
    cuad([x0, 1, z0], [x1, 1, z1], [x1, S, z1], [x0, S, z0], 'concreto', CON);
  }
  arcoVent(9.3, 11.0, 1.1, 3.1, 4.5);
  ventana('frente', 12.2, 14.6, 1.0, 3.4, 4.5, {vidrio: 0x3a4348, marco: 0x3a261d, nx: 4, ny: 1});
  pano('frente', 7.0, 8.6, 1.0, 3.3, 4.47, 'liso', 0x3c271e);
  baranda('frente', 6.6, 8.7, 1.0, 1.1, {alto: 0.9, color: 0x4a4c4c, cada: 0.16});

  // brick planters flanking the steps
  const jardinera = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BR);
    caja(x0, x1, h, h + 0.08, z0 - 0.03, z0 + 0.22, 'ladrillo', COP);
    techo(x0 + 0.15, x1 - 0.15, z0 + 0.22, z1, h + 0.03, 'liso', 0x4c6534);
  };
  jardinera(2.6, 7.0, -0.9, 0.45, 0.6);
  jardinera(7.0, 8.8, -1.2, 1.0, 0.8);
  jardinera(12.5, 16.7, -1.4, 0.8, 0.75);

  // small window in the concrete pillar
  ventana('frente', 16.05, 16.75, 2.3, 2.9, 0.8, {vidrio: 0x2c3338, marco: NEG, nx: 2});

  // garage gate, brick wall above it with a barred window
  pano('frente', 17.35, 20.3, 0, 2.0, 2.47, 'metal', 0x1b1b1c);
  baranda('frente', 17.35, 20.3, 0, 2.4, {alto: 1.95, color: 0x3a3a3c, cada: 0.15});
  caja(17.2, 20.5, 2.0, 2.12, 2.38, 2.5, 'ladrillo', BRD);
  ventana('frente', 17.9, 19.1, 2.45, 3.4, 2.5, {vidrio: 0x2c3338, marco: NEG, nx: 3, ny: 2});
  // dividing wall between both ramps
  caja(20.3, 20.6, 0, 0.95, -1.4, 2.5, 'ladrillo', BR);
  caja(20.27, 20.63, 0.95, 1.05, -1.43, 2.5, 'ladrillo', COP);
  pano('izq', -1.4, 2.5, 0, 0.6, 20.28, 'concreto', CON);
  // covered driveway going up to the inner gate
  inclinado(20.6, 23.5, 0.02, 0.3, 1.1, 9, 'concreto', 0x9b968c);
  pano('der', 2.5, 9, 0, S, 20.52, 'concreto', COND);
  pano('frente', 20.7, 23.3, 1.1, 3.6, 8.96, 'metal', 0x1f1f20);
  baranda('frente', 20.7, 23.3, 1.1, 8.88, {alto: 2.2, color: 0x4a4a4c, cada: 0.2});

  // ---------- back facade ----------
  rejilla(0.6, 23.4, S, S + 4 * F, 6, 4, (a, b, y0, y1, i, j) => {
    ventana('fondo', a, b, y0, y1, D, {vidrio: (i + j) % 3 ? VID : VCL, marco: NEG, nx: 2, ny: 1, saliente: 0});
  }, {margenX: 0.9, margenY: 0.55});
  for (let i = 0; i < 5; i++)
    ventana('fondo', 1.5 + i * 4.4, 3.5 + i * 4.4, 1.0, 2.9, D, {vidrio: VID, marco: NEG, nx: 2, saliente: 0});
}
