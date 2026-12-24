export const medidas = { ancho: 32.7, fondo: 36.5, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9705a, LAD2 = 0x965f4b, CON = 0xb8ae97, COL = 0x9c9484, GRIS = 0x8a857b;
  const MARCO = 0x6e6552, VID = 0x2c3640, OSC = 0x24262a, VERDE = 0x124a33, MORADO = 0x3b2a86, VIOLETA = 0x6a2c91, BLANCO = 0xf0f0ee;
  const T = 0.35, BASE = 3.0, TOP = 12.4, YC = 11.05, AZ = 11.6;
  const NIV = [[3.75, 5.65], [6.6, 8.5], [9.4, 11.3]];
  const dentro = c => (c === 'frente' || c === 'izq') ? 1 : -1;
  const pt = (c, a, y, q) => (c === 'frente' || c === 'fondo') ? [a, y, q] : [q, y, a];

  // box attached to a wall plane, going d metres inwards
  function bx(c, a0, a1, y0, y1, p, d, mat, col){
    const q = p + dentro(c) * d, q0 = Math.min(p, q), q1 = Math.max(p, q);
    if (a1 - a0 < 0.01 || y1 - y0 < 0.01) return;
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  }

  // wall layer with truly recessed windows; beyond cz the wall is stone
  function muro(c, a0, a1, p, cols, i0 = 0, i1 = 2, cz = 1e9){
    const s = dentro(c);
    const pieza = (b0, b1, y0, y1) => {
      if (y0 >= YC - 0.001) { bx(c, b0, b1, y0, y1, p, T, 'concreto', CON); return; }
      if (b0 < cz) bx(c, b0, Math.min(b1, cz), y0, y1, p, T, 'ladrillo', LAD);
      if (b1 > cz) bx(c, Math.max(b0, cz), b1, y0, y1, p, T, 'concreto', CON);
    };
    const soga = (b0, b1, y0, y1) => {
      const e = Math.min(b1, cz);
      if (e - b0 > 0.05) pano(c, b0, e, y0, y1, p - s * 0.015, 'ladrillo', LAD2);
    };
    const ini = i0 === 0 ? BASE : NIV[i0 - 1][1];
    soga(a0, a1, ini, ini + 0.24);
    for (let i = i0; i <= i1; i++) {
      const y0 = NIV[i][0], y1 = NIV[i][1];
      pieza(a0, a1, i === i0 ? ini : NIV[i - 1][1], y0);
      let a = a0;
      const tramo = (b0, b1) => {
        if (b1 - b0 < 0.01) return;
        if (i === 2) { pieza(b0, b1, y0, YC); pieza(b0, b1, YC, y1); }
        else pieza(b0, b1, y0, y1);
      };
      for (const w of cols) {
        tramo(a, w[0]);
        a = w[1];
        const q = p + s * (T - 0.015), ym = y0 + 0.6;
        const o = {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1};
        ventana(c, w[0], w[1], y0, ym, q, o);
        ventana(c, w[0], w[1], ym, y1, q, o);
        cuad(pt(c, w[0], y1 - 0.005, p), pt(c, w[1], y1 - 0.005, p), pt(c, w[1], y1 - 0.005, p + s * T), pt(c, w[0], y1 - 0.005, p + s * T), i === 2 ? 'concreto' : 'ladrillo', i === 2 ? CON : LAD2);
        if (i < 2) soga(w[0] - 0.12, w[1] + 0.12, y1, y1 + 0.22);
        soga(w[0] - 0.12, w[1] + 0.12, y0 - 0.12, y0);
      }
      tramo(a, a1);
    }
    if (i1 === 2) bx(c, a0, a1, NIV[2][1], TOP, p, T, 'concreto', CON);
    else pieza(a0, a1, NIV[i1][1], NIV[i1 + 1][0] - 0.95);
  }

  // octagonal concrete column
  function columna(x, z, r){
    for (let k = 0; k < 8; k++) {
      const a = (k + 0.5) * Math.PI / 4, b = (k + 1.5) * Math.PI / 4;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a), xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, BASE, zb], [xa, BASE, za], 'concreto', COL);
    }
  }

  // ---------- ground floor volumes ----------
  caja(0.95, 26.8, 0, BASE, 1.8, 31.36, 'concreto', GRIS);
  caja(26.8, 32.56, 0, BASE, 3.1, 31.36, 'concreto', GRIS);
  caja(1.3, 25.16, 0, BASE, 31.36, 36.36, 'ladrillo', LAD);

  // ---------- upper volumes ----------
  const nucleo = (x0, x1, y0, z0, z1) => {
    caja(x0, x1, y0, AZ, z0, z1, 'ladrillo', LAD);
    techo(x0, x1, z0, z1, AZ + 0.02, 'concreto', 0x85827b);
  };
  nucleo(0.95, 22.5, BASE, 0.39, 31.36);
  nucleo(0.39, 0.95, BASE, 1.0, 31.36);
  nucleo(22.5, 32.21, BASE, 2.89, 31.01);
  nucleo(22.5, 26.91, NIV[0][1], 0.39, 2.89);
  nucleo(1.39, 24.81, BASE, 31.36, 36.01);

  // ---------- main facade ----------
  const F = [];
  for (let k = 0; k < 4; k++) F.push([2.3 + 5.4 * k, 5.0 + 5.4 * k]);
  muro('frente', 0.9, 22.5, 0.04, F);
  muro('frente', 22.5, 27.26, 0.04, [[23.7, 26.4]], 1, 2);
  muro('frente', 22.5, 27.26, 2.54, [[23.5, 26.6]], 0, 0);
  muro('frente', 27.26, 32.56, 2.54, [[28.6, 31.3]]);
  caja(26.91, 27.26, NIV[0][1], YC, 0.39, 2.54, 'ladrillo', LAD);
  caja(26.91, 27.26, YC, TOP, 0.39, 2.54, 'concreto', CON);

  // ---------- left street facade ----------
  const L = [];
  for (let k = 4; k >= 0; k--) L.push([27.0 - 5.3 * k, 29.7 - 5.3 * k]);
  muro('izq', 1.0, 31.36, 0.04, L);
  muro('izq', 31.36, 36.36, 1.04, [[32.45, 35.15]], 0, 2, 33.8);
  caja(0.39, 1.39, AZ, TOP, 31.01, 31.36, 'concreto', CON);
  pano('fondo', 0.04, 1.04, YC, AZ, 31.375, 'concreto', CON);

  // ---------- recessed glazed corner with stone spandrels ----------
  caja(0.6, 0.95, BASE, TOP - 0.1, 0.1, 1.0, 'vidrio', VID);
  for (const n of NIV) {
    ventana('izq', 0.12, 0.98, n[0], n[0] + 0.6, 0.59, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('izq', 0.12, 0.98, n[0] + 0.6, n[1], 0.59, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }
  for (const b of [[BASE, 3.75], [5.65, 6.6], [8.5, 9.4], [11.3, TOP]]) {
    caja(0.3, 0.92, b[0], b[1], 0.02, 1.0, 'concreto', CON);
    cuad([0.3, b[0], 0.02], [0.92, b[0], 0.02], [0.92, b[0], 1.0], [0.3, b[0], 1.0], 'concreto', CON);
  }

  // ---------- back and right side (not visible: inferred) ----------
  muro('fondo', 1.04, 25.16, 36.36, [[4.0, 6.7], [9.4, 12.1], [14.8, 17.5], [20.2, 22.9]]);
  pano('fondo', 1.04, 2.5, 0, YC, 36.38, 'concreto', CON);
  muro('fondo', 25.16, 32.56, 31.36, [[27.5, 30.2]]);
  muro('der', 31.36, 36.36, 25.16, [[32.6, 35.0]]);
  caja(32.21, 32.56, BASE, YC, 2.89, 31.36, 'ladrillo', LAD);
  caja(32.21, 32.56, YC, TOP, 2.89, 31.36, 'concreto', CON);
  for (const a of [4.0, 9.4, 14.8, 20.2])
    ventana('fondo', a, a + 2.7, 1.0, 2.5, 36.37, {vidrio: VID, marco: MARCO, nx: 2});
  caja(17.9, 19.1, 0, 2.3, 36.36, 36.41, 'metal', 0x4a4a48);

  // ---------- soffits ----------
  const sof = (x0, x1, z0, z1, y, col) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', col);
  sof(0.3, 22.5, 0.04, 1.82, 2.99, 0x8f897d);
  sof(0.04, 0.97, 1.0, 31.36, 2.99, 0x8f897d);
  sof(26.8, 32.56, 2.54, 3.12, 2.99, 0x8f897d);
  sof(1.04, 1.32, 31.36, 36.36, 2.99, 0x8f897d);
  sof(22.5, 27.26, 0.04, 2.56, 5.64, 0x8f897d);

  // ---------- columns ----------
  for (const z of [2.2, 9.7, 15.0, 20.3, 25.6, 31.0]) columna(0.86, z, 0.32);
  for (const x of [1.35, 7.4, 13.1, 19.45, 24.9]) columna(x, 1.72, 0.3);

  // ---------- shopfronts, left street (z decreases towards the corner) ----------
  const vit = (c, a0, a1, y0, y1, p, nx) => ventana(c, a0, a1, y0, y1, p, {vidrio: OSC, marco: 0x4f493d, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1});
  // AguaMaria
  caja(1.04, 1.32, 0, BASE, 35.25, 36.36, 'concreto', CON);
  vit('izq', 32.95, 35.2, 0.15, 2.4, 1.29, 1);
  vit('izq', 31.5, 32.85, 0.05, 2.4, 1.29, 1);
  caja(1.02, 1.3, 2.4, 3.15, 32.75, 35.45, 'liso', 0x17586e);
  aviso('izq', 32.75, 35.45, 2.4, 3.15, 1.008, 'AguaMaría', {fondo: 0x17586e, tinta: 0xd9c98a});
  aviso('izq', 31.6, 32.7, 1.85, 2.25, 1.22, 'AguaMaría', {fondo: 0x15130f, tinta: 0xc7a85a});
  aviso('izq', 31.55, 32.55, 2.55, 2.85, 1.28, '93B-34', {fondo: 0x9c6a55, tinta: 0x2a2320});
  // Auros
  caja(0.78, 0.95, 2.5, BASE, 25.9, 30.7, 'liso', 0x16305e);
  aviso('izq', 25.95, 30.65, 2.52, 2.97, 0.76, '❋ AUROS', {fondo: 0x16305e, tinta: 0xe8edf5});
  vit('izq', 29.3, 30.65, 0.05, 2.5, 0.94, 1);
  vit('izq', 27.3, 29.25, 0.1, 2.5, 0.94, 2);
  vit('izq', 25.95, 27.25, 0.1, 2.5, 0.94, 1);
  // clothing shop
  caja(0.8, 0.95, 2.5, BASE, 20.6, 25.3, 'ladrillo', LAD2);
  vit('izq', 23.2, 25.25, 0.15, 2.5, 0.94, 1);
  vit('izq', 21.75, 23.15, 0.15, 2.5, 0.94, 1);
  vit('izq', 20.65, 21.7, 0.05, 2.5, 0.94, 1);
  aviso('izq', 23.4, 24.8, 2.6, 2.9, 0.78, 'TUA', {fondo: 0x5a3527, tinta: 0xf0e6d0});
  // Cruz Verde: green wall, diagonal white slats, fascia
  caja(0.7, 0.95, 2.55, BASE, 1.6, 20.0, 'liso', VERDE);
  caja(0.8, 0.95, 0, 2.55, 12.05, 20.0, 'liso', VERDE);
  aviso('izq', 15.4, 19.6, 1.15, 2.15, 0.78, 'Cruz Verde ✚', {fondo: VERDE, tinta: 0xffffff});
  for (let k = 0; k < 15; k++) {
    const z = 14.75 - k * 0.18;
    caja(0.7, 0.8, 0.05, 0.2 + k * 0.155, z - 0.12, z, 'metal', 0xdfe2e0);
  }
  aviso('izq', 2.6, 4.9, 2.6, 2.95, 0.68, 'Cruz Verde ✚', {fondo: VERDE, tinta: 0xffffff});
  vit('izq', 10.95, 12.0, 0.1, 2.5, 0.94, 1);
  aviso('izq', 11.08, 11.88, 0.35, 2.35, 0.86, 'viveverde', {fondo: 0x2f9a45, tinta: 0xffffff});
  vit('izq', 10.02, 10.9, 0.1, 2.5, 0.94, 1);
  pano('izq', 10.1, 10.82, 0.3, 1.85, 0.87, 'liso', 0xe9dfc4);
  pano('izq', 10.1, 10.82, 1.85, 2.42, 0.87, 'liso', MORADO);
  // Dermo Cosmetica vinyl shopfront
  const D = [[8.3, 9.35], [6.4, 8.25], [4.5, 6.35], [2.6, 4.45]];
  D.forEach((d, i) => {
    vit('izq', d[0], d[1], 0.1, 2.5, 0.94, 1);
    const a = d[0] + 0.07, b = d[1] - 0.07;
    pano('izq', a, b, 1.85, 2.43, 0.87, 'liso', MORADO);
    pano('izq', a, b, 1.2, 1.85, 0.87, 'liso', BLANCO);
    pano('izq', a, b, 0.5, 1.2, 0.87, 'liso', VIOLETA);
    pano('izq', a, b, 0.22, 0.5, 0.87, 'liso', BLANCO);
  });
  aviso('izq', 6.5, 8.15, 1.92, 2.36, 0.85, '✚DERMO', {fondo: MORADO, tinta: 0xffffff});
  aviso('izq', 4.6, 6.25, 1.92, 2.36, 0.85, 'COSMÉTICA', {fondo: MORADO, tinta: 0xd9d4f0});
  aviso('izq', 6.5, 8.15, 0.6, 1.1, 0.85, 'NUESTROS DESCUENTOS', {fondo: VIOLETA, tinta: 0xf0e6f6});
  aviso('izq', 4.6, 6.25, 0.6, 1.1, 0.85, 'VIERNES Y SÁBADOS', {fondo: VIOLETA, tinta: 0xffffff});
  pano('izq', 2.75, 3.75, 0.22, 2.43, 0.85, 'liso', 0xe8dcc0);

  // ---------- shopfronts, main street ----------
  caja(0.7, 19.3, 2.55, BASE, 1.55, 1.8, 'liso', VERDE);
  aviso('frente', 1.5, 4.1, 2.6, 2.95, 1.53, 'Cruz Verde ✚', {fondo: VERDE, tinta: 0xffffff});
  vit('frente', 1.7, 3.9, 0.12, 2.5, 1.79, 1);
  pano('frente', 1.8, 3.8, 0.25, 2.4, 1.72, 'liso', 0x3f9b4a);
  vit('frente', 3.95, 7.05, 0.12, 2.5, 1.79, 2);
  aviso('frente', 4.1, 6.9, 0.3, 2.35, 1.72, 'AMAZÓNATE DE CLASE', {fondo: 0xe88a2c, tinta: 0x1d3f8f});
  vit('frente', 7.75, 9.7, 0.12, 2.5, 1.79, 1);
  vit('frente', 9.75, 12.75, 0.05, 2.5, 1.79, 3);
  vit('frente', 13.45, 16.1, 0.2, 2.5, 1.79, 1);
  vit('frente', 16.15, 19.1, 0.2, 2.5, 1.79, 1);
  pano('frente', 13.55, 19.0, 2.25, 2.44, 1.72, 'liso', BLANCO);
  pano('frente', 16.4, 17.9, 0.35, 2.15, 1.72, 'liso', 0xcdb8ac);
  aviso('frente', 17.95, 19.0, 1.0, 1.4, 1.72, 'DERMACENTER ✚', {fondo: 0x59605f, tinta: 0xffffff});
  // ice-cream shop
  caja(19.75, 26.8, 2.5, BASE, 1.6, 1.8, 'ladrillo', LAD2);
  caja(19.75, 24.6, 0, 0.5, 1.62, 1.8, 'concreto', 0xa09a8c);
  vit('frente', 19.8, 22.2, 0.5, 2.5, 1.79, 1);
  vit('frente', 22.25, 24.6, 0.5, 2.5, 1.79, 1);
  aviso('frente', 21.3, 23.1, 0.85, 1.4, 1.71, 'Heladería', {fondo: 0x2b2a28, tinta: 0xf2efe6});
  vit('frente', 25.25, 26.7, 0.05, 2.5, 1.79, 2);
  // building entrance under the set-back wing
  vit('frente', 27.0, 29.2, 0.1, 2.5, 3.09, 2);
  vit('frente', 29.4, 31.2, 0.05, 2.5, 3.09, 2);
  caja(31.4, 32.56, 0, BASE, 2.56, 3.1, 'ladrillo', LAD);

  // ---------- roof: low equipment hidden behind the parapet ----------
  caja(12, 15.5, AZ, 12.3, 14, 18, 'concreto', 0xa39d90);
  caja(18, 19.6, AZ, 12.2, 20, 21.6, 'metal', 0xa7abad);
  caja(20.4, 22, AZ, 12.2, 20, 21.6, 'metal', 0xa7abad);
  caja(8, 10.4, AZ, 11.95, 22, 24.4, 'vidrio', 0x60707a);
}
