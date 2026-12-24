export const medidas = { ancho: 17.5, fondo: 26.7, alto: 21.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xaaa499, C2 = 0xa09a8f, J = 0x746f67, SOMBRA = 0x5f5b55, ROOF = 0x85827b;
  const VID = 0x39444c, VCLARO = 0x8fa3a8, MARCO = 0x4a4a48, ALU = 0xb4b6b3;
  const H = 21.2, HB = 19.8, CUR = 0.62;

  // ---------- helpers ----------
  // stone skin facing the street, with real openings [x0, x1, y0, y1]
  function piel(x0, x1, h, zf, zb, huecos){
    const huecosEn = y => huecos.filter(o => y > o[2] && y < o[3]).sort((a, b) => a[0] - b[0]);
    const tramos = (y, fn) => {
      let x = x0;
      for (const o of huecosEn(y)) {
        if (o[0] - x > 0.01) fn(x, o[0]);
        x = o[1];
      }
      if (x1 - x > 0.01) fn(x, x1);
    };
    const ys = [0, h];
    for (const o of huecos) {
      if (ys.indexOf(o[2]) < 0) ys.push(o[2]);
      if (ys.indexOf(o[3]) < 0) ys.push(o[3]);
    }
    ys.sort((a, b) => a - b);
    for (let i = 0; i < ys.length - 1; i++) {
      const a = ys[i], b = ys[i + 1];
      tramos((a + b) / 2, (p, q) => caja(p, q, a, b, zf, zb, 'concreto', C));
    }
    for (let y = CUR; y < h - 0.1; y += CUR) {
      tramos(y, (p, q) => caja(p, q, y - 0.02, y + 0.02, zf - 0.015, zf + 0.05, 'liso', J));
    }
  }

  // curved left facade: x as a function of depth
  const xc = z => 0.12 + 0.0182 * (z - 13) * (z - 13);
  const ZS = [1.5, 2.5, 3.5, 4.6, 5.9, 7.2, 8.6, 10, 11.4, 12.8, 14.2, 15.6, 17, 18.3, 19.6, 21, 22.4, 23.5, 24.6, 25.7, 26.7];
  function curva(z0, z1, y0, y1, off, mat, col){
    for (let i = 0; i < ZS.length - 1; i++) {
      const a = ZS[i], b = ZS[i + 1];
      if (a < z0 - 0.001 || b > z1 + 0.001) continue;
      cuad([xc(b) + off, y0, b], [xc(a) + off, y0, a], [xc(a) + off, y1, a], [xc(b) + off, y1, b], mat, col);
    }
  }
  function repisa(z0, z1, y, o0, o1, mat, col){
    for (let i = 0; i < ZS.length - 1; i++) {
      const a = ZS[i], b = ZS[i + 1];
      if (a < z0 - 0.001 || b > z1 + 0.001) continue;
      cuad([xc(a) + o0, y, a], [xc(b) + o0, y, b], [xc(b) + o1, y, b], [xc(a) + o1, y, a], mat, col);
    }
  }
  function jamba(z, y0, y1, prof){
    cuad([xc(z), y0, z], [xc(z) + prof, y0, z], [xc(z) + prof, y1, z], [xc(z), y1, z], 'concreto', C2);
  }

  // ---------- tall main volume ----------
  caja(4.6, 14.5, 0, 20.6, 0.35, 23.7, 'concreto', C);
  caja(14.5, 16.5, 0, 20.6, 1.7, 23.7, 'concreto', C);
  techo(4.85, 16.25, 1.7, 23.45, 20.62, 'concreto', ROOF);
  caja(4.6, 4.85, 20.6, H, 0.35, 23.7, 'concreto', C);
  caja(16.25, 16.5, 20.6, H, 1.7, 23.7, 'concreto', C);
  caja(4.85, 16.25, 20.6, H, 23.45, 23.7, 'concreto', C);

  // oblique front right corner
  cuad([14.5, 0, 0], [16.5, 0, 1.7], [16.5, H, 1.7], [14.5, H, 0], 'concreto', C);
  cuad([14.5, 20.6, 0], [16.5, 20.6, 1.7], [15.5, 20.6, 1.7], [14.5, 20.6, 1.7], 'concreto', ROOF);
  for (let y = CUR; y < H - 0.1; y += CUR) {
    cuad([14.5, y - 0.02, -0.018], [16.51, y - 0.02, 1.688], [16.51, y + 0.02, 1.688], [14.5, y + 0.02, -0.018], 'liso', J);
  }

  // main facade: each storey has a different opening
  piel(4.6, 14.5, H, 0, 0.35, [
    [5.8, 8.2, 0.7, 3.0],
    [5.9, 8.4, 5.9, 7.3],
    [6.0, 12.5, 9.75, 11.1],
    [6.0, 8.15, 13.4, 14.9],
    [8.15, 12.8, 14.15, 14.9],
    [6.1, 12.9, 17.75, 18.5]
  ]);
  const P = 0.35;
  ventana('frente', 5.8, 8.2, 0.7, 3.0, P, {vidrio: VCLARO, marco: ALU, nx: 3, ny: 1});
  ventana('frente', 5.9, 8.4, 5.9, 7.3, P, {vidrio: 0x7d8a8c, marco: ALU, nx: 4, ny: 1});
  ventana('frente', 6.0, 12.5, 9.75, 11.1, P, {vidrio: 0x30364a, marco: 0x2b2c2e, nx: 4, ny: 1});
  ventana('frente', 6.0, 8.15, 13.4, 14.9, P, {vidrio: 0x76858a, marco: ALU, nx: 5, ny: 1});
  ventana('frente', 8.3, 9.6, 14.15, 14.9, P, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
  ventana('frente', 10.2, 12.8, 14.15, 14.9, P, {vidrio: 0x5d6b70, marco: ALU, nx: 5, ny: 1});
  // top slot: dark and deep, with one small window
  caja(6.95, 12.9, 17.75, 18.5, 0.3, 0.36, 'concreto', SOMBRA);
  caja(6.95, 12.9, 17.95, 18.1, 0.2, 0.32, 'concreto', C2);
  ventana('frente', 6.1, 6.95, 17.75, 18.5, P, {vidrio: VID, marco: MARCO});
  // projecting sills
  const alf = [[5.8, 8.2, 0.7], [5.9, 8.4, 5.9], [6.0, 12.5, 9.75], [6.0, 8.15, 13.4], [8.15, 12.8, 14.15], [6.1, 12.9, 17.75]];
  for (const s of alf) caja(s[0] - 0.08, s[1] + 0.08, s[2] - 0.1, s[2], -0.1, 0.34, 'concreto', 0x8b857b);

  // return between the main volume and the recessed strip
  for (let y = CUR; y < H - 0.1; y += CUR) {
    caja(4.585, 4.65, y - 0.02, y + 0.02, 0, y < HB ? 1.5 : 23.7, 'liso', J);
  }

  // ---------- recessed strip with small windows ----------
  caja(2.55, 4.6, 0, 19.4, 1.8, 2.3, 'concreto', C);
  piel(2.53, 4.6, HB, 1.5, 1.8, [
    [2.8, 4.5, 0.25, 2.9],
    [3.4, 4.35, 6.5, 7.3],
    [3.4, 4.35, 10.3, 11.1],
    [3.4, 4.35, 14.1, 14.9]
  ]);
  ventana('frente', 2.8, 4.5, 0.25, 2.9, 1.8, {vidrio: 0x6e6452, marco: ALU, nx: 2, ny: 1});
  caja(2.87, 4.43, 1.35, 1.6, 1.74, 1.81, 'liso', 0xb9c6c6);
  for (const y of [6.5, 10.3, 14.1]) {
    ventana('frente', 3.4, 4.35, y, y + 0.8, 1.8, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    caja(3.32, 4.43, y - 0.09, y, 1.4, 1.79, 'concreto', 0x8b857b);
  }

  // ---------- curved left facade ----------
  const L0 = 4.6, L1 = 22.4, LY0 = 5.4, LY1 = 16.9;
  curva(1.5, L0, 0, HB, 0, 'concreto', C);
  curva(L1, 26.7, 0, HB, 0, 'concreto', C);
  curva(L0, L1, LY1, HB, 0, 'concreto', C);
  curva(L0, L1, 2.9, LY0, 0, 'concreto', C);
  curva(8.6, 17, 0, 2.35, 0, 'concreto', C);
  curva(19.6, L1, 0, 2.9, 0, 'concreto', C);

  // ground floor shopfront
  curva(L0, 8.6, 0, 0.3, 0, 'concreto', C2);
  curva(L0, 8.6, 0.3, 2.9, 0.3, 'vidrio', 0x2b3236);
  curva(L0, 8.6, 1.35, 1.6, 0.28, 'liso', 0xb3c3c6);
  repisa(L0, 8.6, 0.3, 0, 0.3, 'concreto', C2);
  repisa(L0, 8.6, 2.9, 0, 0.3, 'concreto', C2);
  jamba(L0, 0, 2.9, 0.3);
  jamba(8.6, 0, 2.9, 0.3);
  for (const z of [5.9, 7.2]) {
    caja(xc(z) + 0.2, xc(z) + 0.34, 0.3, 2.9, z - 0.04, z + 0.04, 'metal', MARCO);
  }
  // high narrow window band
  curva(8.6, 17, 2.35, 2.9, 0.25, 'vidrio', 0x2b3236);
  repisa(8.6, 17, 2.35, 0, 0.25, 'concreto', C2);
  repisa(8.6, 17, 2.9, 0, 0.25, 'concreto', C2);
  for (const z of [10, 11.4, 12.8, 14.2, 15.6]) {
    caja(xc(z) + 0.15, xc(z) + 0.3, 2.35, 2.9, z - 0.03, z + 0.03, 'metal', MARCO);
  }
  // side entrance and its canopy
  curva(17, 19.6, 0, 2.9, 0.3, 'vidrio', 0x333b40);
  repisa(17, 19.6, 2.9, 0, 0.3, 'concreto', C2);
  jamba(17, 0, 2.9, 0.3);
  jamba(19.6, 0, 2.9, 0.3);
  caja(xc(18.3) + 0.2, xc(18.3) + 0.35, 0, 2.9, 18.26, 18.34, 'metal', MARCO);
  caja(0.05, 1.0, 2.95, 3.1, 16.9, 19.7, 'metal', 0x3a3a3a);

  // recess behind the lattice
  curva(L0, L1, LY0, LY1, 0.4, 'vidrio', 0x2d3337);
  repisa(L0, L1, LY0, 0, 0.4, 'concreto', C2);
  repisa(L0, L1, LY1, 0, 0.4, 'concreto', C2);
  jamba(L0, LY0, LY1, 0.4);
  jamba(L1, LY0, LY1, 0.4);

  // lattice of staggered vertical panels
  const NC = 44, paso = (L1 - L0) / NC, alto = 0.92;
  const tonos = [0xc6bea6, 0x6d6c64, 0x8b8c8b, 0xb9b19b, 0x5b5b55, 0x7c7b73, 0xcbc4ae];
  for (let i = 0; i < NC; i++) {
    const zc = L0 + (i + 0.5) * paso;
    const desf = ((i * 2) % 5) * 0.18;
    for (let j = 0; j < 13; j++) {
      const h = (i * 5 + j * 11 + ((i * j) % 7) * 3 + (i >> 1) * 4) % 7;
      const claro = h === 0 || h === 3 || h === 6;
      const y0 = Math.max(LY0, LY0 - 0.2 + desf + j * alto);
      const y1 = Math.min(LY1, LY0 - 0.2 + desf + (j + 1) * alto - (claro ? 0.05 : 0.14));
      if (y1 - y0 < 0.12) continue;
      const w = claro ? paso * 0.49 : paso * 0.34;
      const d = claro ? 0.0 : 0.12 + (h % 3) * 0.05;
      caja(xc(zc) + d, xc(zc) + 0.46, y0, y1, zc - w, zc + w, 'concreto', tonos[h]);
    }
  }

  // stone courses following the curve
  for (let y = CUR; y < HB - 0.1; y += CUR) {
    const a = y - 0.02, b = y + 0.02;
    curva(1.5, L0, a, b, -0.015, 'liso', J);
    curva(L1, 26.7, a, b, -0.015, 'liso', J);
    if (y > LY1 || (y > 2.95 && y < LY0)) curva(L0, L1, a, b, -0.015, 'liso', J);
    else if (y < 2.9) {
      if (y < 2.3) curva(8.6, 17, a, b, -0.015, 'liso', J);
      curva(19.6, L1, a, b, -0.015, 'liso', J);
    }
  }

  // roof and parapet of the curved volume
  repisa(1.5, 26.7, HB, 0, 0.25, 'concreto', C);
  curva(1.5, 26.7, 19.4, HB, 0.25, 'concreto', C2);
  for (let i = 0; i < ZS.length - 1; i++) {
    const a = ZS[i], b = ZS[i + 1];
    cuad([xc(a), 19.4, a], [xc(b), 19.4, b], [4.6, 19.4, b], [4.6, 19.4, a], 'concreto', ROOF);
  }

  // ---------- back volume ----------
  caja(4.6, 14.5, 0, 19.4, 23.7, 26.7, 'concreto', C);
  pano('fondo', xc(26.7), 4.6, 0, HB, 26.7, 'concreto', C);
  caja(4.6, 14.5, 19.4, HB, 26.45, 26.7, 'concreto', C);
  caja(14.25, 14.5, 19.4, HB, 23.7, 26.45, 'concreto', C);
  techo(4.6, 14.25, 23.7, 26.45, 19.42, 'concreto', ROOF);
  for (let y = CUR; y < HB - 0.1; y += CUR) {
    caja(xc(26.7), 14.5, y - 0.02, y + 0.02, 26.6, 26.7, 'liso', J);
  }
  for (let k = 0; k < 4; k++) {
    const y = 6.5 + k * 3.8;
    ventana('fondo', 5.4, 6.5, y, y + 0.8, 26.62, {vidrio: VID, marco: ALU, nx: 2, saliente: 0.05});
    ventana('fondo', 8.0, 9.1, y, y + 0.8, 26.62, {vidrio: VID, marco: ALU, nx: 2, saliente: 0.05});
    pano('fondo', 5.45, 6.45, y + 0.05, y + 0.75, 26.7, 'vidrio', VID);
    pano('fondo', 8.05, 9.05, y + 0.05, y + 0.75, 26.7, 'vidrio', VID);
  }
  caja(11.2, 12.4, 0, 2.3, 26.6, 26.7, 'metal', 0x4b4d4e);

  // ---------- right side ----------
  caja(16.5, 17.5, 0, HB, 10.7, 14.7, 'concreto', C);
  for (let y = CUR; y < H - 0.1; y += CUR) {
    caja(16.45, 16.515, y - 0.02, y + 0.02, 1.7, 10.7, 'liso', J);
    caja(16.45, 16.515, y - 0.02, y + 0.02, 14.7, 23.7, 'liso', J);
    if (y < HB - 0.1) caja(17.4, 17.5, y - 0.02, y + 0.02, 10.69, 14.71, 'liso', J);
  }
  for (let k = 0; k < 4; k++) {
    const y = 6.3 + k * 3.8;
    ventana('der', 4.2, 6.4, y, y + 1.0, 16.5, {vidrio: VID, marco: ALU, nx: 3});
    ventana('der', 17.6, 19.8, y, y + 1.0, 16.5, {vidrio: VID, marco: ALU, nx: 3});
    caja(16.45, 16.6, y - 0.1, y, 4.1, 6.5, 'concreto', 0x8b857b);
    caja(16.45, 16.6, y - 0.1, y, 17.5, 19.9, 'concreto', 0x8b857b);
  }

  // low rooftop equipment, hidden behind the parapet
  caja(8.0, 9.6, 20.6, 21.1, 9.0, 10.4, 'metal', 0x9a9c9b);
  caja(11.0, 12.6, 20.6, 21.1, 9.0, 10.4, 'metal', 0x9a9c9b);
  caja(9.0, 11.0, 20.6, 21.0, 16.0, 18.0, 'concreto', C2);
}
