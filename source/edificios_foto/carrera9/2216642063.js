export const medidas = { ancho: 98.2, fondo: 49.0, alto: 35.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc9cdcc, JUNTA = 0xa0a5a5, MARCO = 0xd5d7d5, OSC = 0x30363a;
  const TECHO = 0x8f9290, NEGRO = 0x26292b;
  const G = 4.4, S = 2.6, N = 11, R = 33.0, H = 33.8;
  const VID = [0x3d464c, 0xb4b9b8, 0x4a555c, 0x8d989d, 0x353c41, 0xc2c4bf, 0x667a88];
  const fy = j => G + S * j;
  const sg = c => (c === 'frente' || c === 'izq') ? -1 : 1;

  // box attached to a wall face, projecting outward by d
  function pegado(c, a0, a1, y0, y1, p, d, mat, col){
    const q = p + sg(c) * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }
  // two-leaf sliding window
  function vent(c, a0, a1, y0, y1, p, k){
    pegado(c, a0, a1, y0, y1, p, 0.05, 'metal', MARCO);
    const q = p + sg(c) * 0.065, m = (a0 + a1) / 2;
    pano(c, a0 + 0.06, m - 0.025, y0 + 0.06, y1 - 0.06, q, 'vidrio', VID[k % 7]);
    pano(c, m + 0.025, a1 - 0.06, y0 + 0.06, y1 - 0.06, q, 'vidrio', VID[(k * 3 + 2) % 7]);
  }
  // cheap window for the rear faces
  function vent2(c, a0, a1, y0, y1, p, k){
    pano(c, a0, a1, y0, y1, p + sg(c) * 0.02, 'metal', MARCO);
    pano(c, a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, p + sg(c) * 0.04, 'vidrio', VID[k % 7]);
  }
  function balcon(c, a0, a1, y, p, k){
    vent(c, a0, a1, y + 0.22, y + 2.2, p, k);
    pegado(c, a0 - 0.2, a1 + 0.2, y + 0.42, y + 0.47, p, 0.32, 'metal', NEGRO);
    pegado(c, a0 - 0.2, a1 + 0.2, y + 0.8, y + 0.86, p, 0.32, 'metal', NEGRO);
  }
  function juntas(c, a0, a1, p, medio){
    const q = p + sg(c) * 0.012;
    for (let j = 0; j < N; j++){
      pano(c, a0, a1, fy(j) + 2.4, fy(j) + 2.44, q, 'liso', JUNTA);
      if (medio) pano(c, a0, a1, fy(j) + 1.1, fy(j) + 1.14, q, 'liso', JUNTA);
    }
  }
  function pretil(x0, x1, z0, z1, y0, y1){
    const t = 0.2;
    caja(x0, x1, y0, y1, z0, z0 + t, 'concreto', MURO);
    caja(x0, x1, y0, y1, z1 - t, z1, 'concreto', MURO);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'concreto', MURO);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'concreto', MURO);
  }
  function bloque(x0, x1, z0, z1){
    caja(x0, x1, 0, R, z0, z1, 'concreto', MURO);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, R + 0.02, 'concreto', TECHO);
    pretil(x0, x1, z0, z1, R, H);
  }
  // projecting central body, overhanging the ground floor
  function resalto(x0, x1, z0, z1){
    caja(x0, x1, G, H, z0, z1, 'concreto', MURO);
    juntas('frente', x0, x1, z0, false);
  }
  function rejas(x0, x1, z, n){
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const c = x0 + w * (i + 0.5);
      pano('frente', c - 0.32, c + 0.32, 0.4, 1.0, z - 0.02, 'liso', OSC);
    }
  }
  function circulos(p, zc){
    const n = 12;
    const disco = (r, y, q, mat, col) => {
      const pt = i => {
        const a = i * 2 * Math.PI / n;
        return [q, y + r * Math.sin(a), zc + r * Math.cos(a)];
      };
      for (let i = 0; i < n; i += 2) cuad([q, y, zc], pt(i), pt(i + 1), pt(i + 2), mat, col);
    };
    for (let j = 1; j < N; j++){
      const y = fy(j) + 1.32;
      disco(0.98, y, p + 0.02, 'metal', 0x9da2a3);
      disco(0.88, y, p + 0.045, 'vidrio', j > 8 ? 0x78858c : 0x343b40);
    }
    vent('der', zc - 1.3, zc + 1.3, fy(0) + 0.6, fy(0) + 1.9, p, 4);
  }

  // Typical tower: recessed window bays at both ends, projecting centre with balconies
  const E = 4.4, REC = 1.3;
  function torre(x0, x1, z0, zb, s){
    const zr = z0 + REC, c0 = x0 + E, c1 = x1 - E, k = (c1 - c0) / 13.7;
    bloque(x0, x1, zr, zb);
    resalto(c0, c1, z0, zr);
    juntas('frente', x0, c0, zr, false);
    juntas('frente', c1, x1, zr, false);
    for (let j = 0; j < N; j++){
      const y = fy(j), h = s + j * 5;
      vent('frente', x0 + 1.75, x0 + 3.1, y + 0.9, y + 2.15, zr, h);
      vent('frente', x1 - 3.1, x1 - 1.75, y + 0.9, y + 2.15, zr, h + 3);
      vent('frente', c0 + 1.1 * k, c0 + 2.5 * k, y + 0.9, y + 2.15, z0, h + 1);
      vent('frente', c0 + 11.1 * k, c0 + 12.5 * k, y + 0.9, y + 2.15, z0, h + 4);
      balcon('frente', c0 + 3.55 * k, c0 + 6.25 * k, y, z0, h + 2);
      balcon('frente', c0 + 7.15 * k, c0 + 9.85 * k, y, z0, h + j * j);
    }
    // ground floor
    vent('frente', x0 + 1.4, x0 + 3.4, 1.9, 3.7, zr, s + 4);
    vent('frente', c0 + 1.2, c0 + 3.6, 1.9, 3.7, zr, s);
    vent('frente', c0 + 5.2, c0 + 8.0, 1.9, 3.7, zr, s + 2);
    ventana('frente', c1 - 2.6, x1 - 1.5, 1.7, 3.8, zr, {vidrio: 0x3a4347, marco: 0x555b5e, nx: 4});
    rejas(x0 + 0.8, x1 - 0.8, zr, 12);
    // rooftop machine room
    const m = (x0 + x1) / 2;
    caja(m - 2.6, m + 2.6, R, 35.1, zb - 7, zb - 2.5, 'concreto', 0xbfc3c2);
    techo(m - 2.6, m + 2.6, zb - 7, zb - 2.5, 35.12, 'concreto', TECHO);
  }
  function trasera(c, a0, a1, p, n, s){
    const w = (a1 - a0) / n;
    juntas(c, a0, a1, p, false);
    for (let j = 0; j < N; j++) for (let i = 0; i < n; i++){
      const m = a0 + w * (i + 0.5);
      vent2(c, m - 0.75, m + 0.75, fy(j) + 0.9, fy(j) + 2.15, p, s + i * 3 + j * 5);
    }
  }

  // --- Front row: left tower, recessed middle body, right tower with round windows ---
  const ZB = 17.6;
  torre(0.05, 22.7, 0, ZB, 0);
  torre(39.3, 61.9, 0, ZB, 3);
  const zm = 2.8;
  bloque(22.7, 39.3, zm, ZB);
  juntas('frente', 22.7, 39.3, zm, false);
  for (let j = 0; j < N; j++){
    const y = fy(j);
    vent('frente', 24.2, 25.6, y + 0.9, y + 2.15, zm, j * 4 + 1);
    balcon('frente', 27.5, 30.2, y, zm, j * 5 + 2);
    balcon('frente', 31.8, 34.5, y, zm, j * 3 + 5);
    vent('frente', 36.4, 37.8, y + 0.9, y + 2.15, zm, j * 4 + 6);
  }
  // main entrance of the middle body
  ventana('frente', 28.6, 33.4, 0.05, 3.0, zm, {vidrio: 0x3a4347, marco: 0x555b5e, nx: 4});
  caja(27.8, 34.2, 3.1, 3.35, zm - 1.6, zm, 'concreto', 0xdadcda);
  vent('frente', 24.0, 26.4, 1.9, 3.7, zm, 1);
  vent('frente', 35.6, 38.0, 1.9, 3.7, zm, 2);

  juntas('izq', REC, ZB, 0.05, true);
  juntas('der', REC, ZB, 61.9, false);
  circulos(61.9, 10.6);
  vent('der', 9.6, 11.8, 1.7, 3.5, 61.9, 4);
  trasera('fondo', 0.6, 35.6, ZB, 9, 1);

  // --- Rear body behind the right front tower, with the inner-corner balconies ---
  bloque(36, 58.3, ZB, 38);
  juntas('der', ZB, 22.6, 58.3, false);
  for (let j = 0; j < N; j++) balcon('der', 18.7, 21.4, fy(j), 58.3, j * 5 + 1);
  vent('der', 18.7, 21.4, 1.8, 3.7, 58.3, 0);
  trasera('izq', 18.2, 37.6, 36, 5, 2);
  trasera('fondo', 36.4, 58, 38, 6, 4);

  // --- Set-back wing between both towers ---
  const zw = 22.6, zwr = 23.8;
  bloque(58.3, 69, zwr, 38);
  resalto(58.3, 65.2, zw, zwr);
  juntas('frente', 65.2, 69, zwr, false);
  juntas('der', zwr, 32, 69, true);
  for (let j = 0; j < N; j++){
    const y = fy(j);
    balcon('frente', 58.9, 61.5, y, zw, j * 4 + 3);
    vent('frente', 62.9, 64.3, y + 0.9, y + 2.15, zw, j * 5 + 1);
    vent('frente', 66.4, 67.8, y + 0.9, y + 2.15, zwr, j * 3 + 4);
  }
  vent('frente', 59.2, 61.8, 1.8, 3.7, zwr, 2);
  vent('frente', 65.8, 68.0, 1.8, 3.7, zwr, 4);
  vent('der', 26, 28.4, 1.8, 3.7, 69, 0);
  rejas(58.8, 68.6, zwr, 5);
  trasera('fondo', 58.6, 68.8, 38, 3, 1);

  // recessed connection between wing and right tower
  bloque(69, 72, 32, 38);
  juntas('frente', 69, 72, 32, true);

  // --- Right tower, set back from the street ---
  const za = 20.8, zab = 38.4;
  torre(72, 94.4, za, zab, 5);
  juntas('izq', za + REC, 32, 72, true);
  juntas('der', za + REC, zab, 94.4, false);
  circulos(94.4, 31.4);
  trasera('fondo', 72.4, 94, zab, 6, 3);
  // side entrance
  ventana('der', 25.2, 28.0, 1.6, 3.7, 94.4, {vidrio: 0x3a4347, marco: 0x555b5e, nx: 2});
  ventana('der', 30.0, 33.4, 0.05, 2.9, 94.4, {vidrio: 0x333b40, marco: 0x555b5e, nx: 3});
  caja(94.4, 95.4, 3.05, 3.3, 29.4, 34, 'concreto', 0xdadcda);

  // --- Low single-storey rear bodies ---
  const HP = 3.6;
  caja(0.05, 36, 0, HP, ZB, 37.5, 'concreto', 0xc2c6c5);
  techo(0.05, 36, ZB, 37.5, HP + 0.02, 'concreto', TECHO);
  caja(20.6, 96, 0, HP, zab, 48, 'concreto', 0xc2c6c5);
  techo(20.6, 96, zab, 48, HP + 0.02, 'concreto', TECHO);
  caja(20.6, 72, 0, HP, 37.5, zab, 'concreto', 0xc2c6c5);
  for (let i = 0; i < 12; i++){
    const x = 24 + i * 6;
    vent2('fondo', x, x + 2.4, 1.6, 2.8, 48, i * 3);
  }
  for (let i = 0; i < 4; i++) vent2('izq', 20 + i * 4.4, 21.8 + i * 4.4, 1.6, 2.8, 0.05, i * 2);
}
