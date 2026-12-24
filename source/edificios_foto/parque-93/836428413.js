export const medidas = { ancho: 30.9, fondo: 16.4, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb8976c, BR2 = 0xc6a67a, CO = 0xa3a197, CO2 = 0xb4b2a8, ST = 0x665c52, JU = 0xb5ada0;
  const NG = 0x1d1e21, GL = 0x35424b, GR = 0x77767a;
  const H = 2.85, F0 = 3.5, N = 5, R = F0 + N * H, P = R + 1.1;
  const fl = i => F0 + i * H;
  const V = { vidrio: GL, marco: NG };

  // generic box: a = along the face, d = depth coordinate (z for frente/fondo, x for der/izq)
  function B(cara, a0, a1, y0, y1, d0, d1, m, c){
    if (a1 - a0 < 0.005 || y1 - y0 < 0.005) return;
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, d0, d1, m, c);
    else caja(d0, d1, y0, y1, a0, a1, m, c);
  }
  // wall layer with real openings [a0, a1, y0, y1]
  function capa(cara, a0, a1, y0, y1, d0, d1, holes){
    let cur = a0;
    for (const h of holes){
      B(cara, cur, h[0], y0, y1, d0, d1, 'ladrillo', BR);
      B(cara, h[0], h[1], y0, h[2], d0, d1, 'ladrillo', BR);
      B(cara, h[0], h[1], h[3], y1, d0, d1, 'ladrillo', BR);
      cur = h[1];
    }
    B(cara, cur, a1, y0, y1, d0, d1, 'ladrillo', BR);
  }
  // railing with horizontal bars, as in the photos
  function riel(cara, a0, a1, y, p){
    B(cara, a0, a1, y, y + 0.12, p - 0.03, p + 0.03, 'metal', NG);
    B(cara, a0, a1, y + 1.0, y + 1.05, p - 0.03, p + 0.03, 'metal', NG);
    for (let k = 1; k <= 6; k++){
      const yy = y + 0.12 + k * 0.126;
      B(cara, a0, a1, yy, yy + 0.018, p - 0.009, p + 0.009, 'metal', NG);
    }
    const n = Math.max(1, Math.round((a1 - a0) / 1.4));
    for (let k = 0; k <= n; k++){
      const a = a0 + 0.02 + (a1 - a0 - 0.04) * k / n;
      B(cara, a - 0.02, a + 0.02, y, y + 1.02, p - 0.02, p + 0.02, 'metal', NG);
    }
  }

  // ---------- MAIN VOLUMES ----------
  caja(0, 2.5, 0, R, 1.6, 12.6, 'ladrillo', BR);
  caja(2.5, 28.9, F0, R, 1.5, 12.6, 'ladrillo', BR);
  caja(2.5, 23.5, 0, 3.2, 0.7, 12.6, 'liso', ST);
  caja(23.5, 27.8, 0, 3.2, 1.4, 12.6, 'liso', ST);
  // concrete slab over the ground floor
  caja(2.5, 29.22, 3.12, F0, -0.05, 1.5, 'concreto', CO);
  caja(2.5, 29.92, 3.12, F0, 1.5, 2.6, 'concreto', CO);
  caja(2.5, 30.38, 3.12, F0, 2.6, 12.62, 'concreto', CO);

  // ---------- FRONT: LEFT BALCONY BAY ----------
  caja(2.5, 3.3, F0, P, 0, 1.6, 'ladrillo', BR);
  for (let i = 0; i <= N; i++){
    const f = fl(i);
    caja(2.9, 10, f - 0.5, f, -0.5, 1.5, 'concreto', CO2);
    pano('frente', 2.9, 10, f - 0.2, f - 0.17, -0.505, 'liso', 0x7d7c75);
    pano('frente', 2.9, 10, f - 0.36, f - 0.33, -0.505, 'liso', 0x7d7c75);
    riel('frente', 2.95, 10, f, -0.42);
    riel('izq', -0.42, 0, f, 2.98);
    riel('der', -0.42, 0, f, 9.97);
    if (i < N) ventana('frente', 3.35, 9.95, f + 0.03, f + 2.32, 1.5, { vidrio: GL, marco: NG, nx: 4, ny: 1 });
  }

  // ---------- FRONT: BRICK WALL WITH OPENINGS ----------
  caja(10, 26.8, F0, R, 0.4, 1.5, 'ladrillo', BR);
  for (let i = 0; i < N; i++){
    const f = fl(i), t = f + 2.32;
    const wide = i === 1 || i === 3;
    const ho = wide ? [[13.6, 21.4, f, t, 5]] : [[13.6, 17, f, t, 2], [18.8, 21.4, f, t, 2]];
    if (i === 1) ho.push([22.3, 22.9, f + 1.15, f + 1.85, 1]);
    ho.push([23.4, 25.8, f, t, 2]);
    capa('frente', 10, 26.8, f, f + H, 0, 0.4, ho);
    for (const h of ho){
      ventana('frente', h[0], h[1], h[2], h[3], 0.4, { vidrio: GL, marco: NG, nx: h[4], ny: 1 });
      if (h[4] === 1) continue;
      if (h[0] === 23.4 && (i === 2 || i === 3)) continue;
      caja(h[0] - 0.05, h[1] + 0.05, f - 0.26, f, -0.14, 0.38, 'concreto', CO2);
      riel('frente', h[0], h[1], f, -0.1);
    }
    // solid concrete box balconies
    if (i === 2 || i === 3){
      caja(22.5, 25.9, f - 0.3, f, -0.95, 0.38, 'concreto', CO);
      caja(22.5, 25.9, f, f + 0.95, -0.95, -0.83, 'concreto', CO2);
      caja(22.5, 22.62, f, f + 0.95, -0.83, 0, 'concreto', CO2);
      riel('der', -0.83, 0, f, 25.85);
    }
    // soldier-course band
    if (i > 0) pano('frente', 10, 26.8, f - 0.34, f - 0.02, -0.012, 'ladrillo', BR2);
    // round vents on white plates
    if (i > 0) for (const x of [10.55, 13.05]){
      caja(x - 0.13, x + 0.13, f + 0.35, f + 0.61, -0.03, 0, 'liso', 0xd9d7cf);
      pano('frente', x - 0.06, x + 0.06, f + 0.42, f + 0.54, -0.04, 'liso', NG);
    }
  }
  pano('frente', 10, 29.2, F0, F0 + 0.25, -0.012, 'ladrillo', BR2);
  caja(11.7, 12.5, 4.65, 5.15, -0.02, 0, 'liso', 0xcdb996);

  // ---------- FRONT RIGHT CORNER ----------
  for (let i = 0; i < N; i++){
    const f = fl(i);
    if (i === 1){
      caja(26.8, 29.2, f, f + H, 0, 1.5, 'ladrillo', BR);
      continue;
    }
    caja(26.8, 28.6, f, f + 2.35, 0.6, 1.5, 'liso', NG);
    caja(26.8, 29.2, f + 2.35, f + H, 0, 1.5, 'ladrillo', BR);
    ventana('frente', 26.82, 28.6, f, f + 2.33, 0.6, { vidrio: GL, marco: NG, nx: 2, ny: 1 });
    ventana('der', 0.6, 1.48, f, f + 2.33, 28.6, V);
    caja(26.8, 29.3, f - 0.26, f, -0.14, 1.5, 'concreto', CO2);
    riel('frente', 26.85, 29.27, f, -0.1);
    riel('der', -0.1, 1.5, f, 29.24);
  }
  // round "Attik" emblem
  {
    const cx = 28, cy = fl(1) + 1.3, n = 28, z = -0.03;
    const ring = (r0, r1) => {
      for (let k = 0; k < n; k++){
        const a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
        cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
             [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'metal', NG);
      }
    };
    ring(0.8, 0.86);
    ring(0.54, 0.58);
    for (let k = 0; k < 20; k++){
      if (k % 5 === 4) continue;
      const a = 2 * Math.PI * k / 20, w = 0.05;
      const q = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      cuad(q(0.62, a - w), q(0.75, a - w), q(0.75, a + w), q(0.62, a + w), 'metal', NG);
    }
    aviso('frente', cx - 0.42, cx + 0.42, cy - 0.2, cy + 0.2, -0.025, 'Attik', { fondo: BR, tinta: NG });
  }

  // ---------- RIGHT SIDE (ENTRANCE STREET), UPPER FLOORS ----------
  caja(28.9, 29.9, F0, P, 1.5, 2.6, 'ladrillo', BR);
  caja(28.9, 30.05, F0, R, 4.8, 8.8, 'ladrillo', BR);
  caja(28.9, 29.5, F0, R, 8.8, 11.9, 'ladrillo', BR);
  caja(28.9, 30.35, F0, P, 11.9, 12.6, 'ladrillo', BR);
  for (let i = 0; i < N; i++){
    const f = fl(i);
    // left bay: terraces alternating with windows
    if (i === 1 || i === 3){
      caja(28.9, 30.75, f - 0.3, f, 2.5, 4.85, 'concreto', CO2);
      ventana('der', 2.65, 4.75, f, f + 2.4, 28.9, { vidrio: GL, marco: NG, nx: 2, ny: 1 });
      riel('der', 2.55, 4.8, f, 30.7);
      riel('frente', 29.9, 30.7, f, 2.55);
      riel('fondo', 30.35, 30.7, f, 4.8);
    } else {
      caja(28.9, 30.05, f, f + H, 2.6, 4.8, 'ladrillo', BR);
      const h = i === 0 ? [3.9, 4.45, f + 0.5, f + 2.3] : [2.95, 4.35, f, f + 2.3];
      capa('der', 2.6, 4.8, f, f + H, 30.05, 30.35, [h]);
      ventana('der', h[0], h[1], h[2], h[3], 30.05, V);
      if (i > 0){
        caja(30.05, 30.47, f - 0.2, f, 2.9, 4.4, 'concreto', CO2);
        riel('der', 2.95, 4.35, f, 30.42);
      }
    }
    // centre: small deep-set windows
    let h;
    if (i === 0) h = [5.1, 7.25, f + 1.4, f + 2.15];
    else if (i === 1) h = [6.95, 7.6, f + 1.4, f + 2.05];
    else if (i === 2) h = [6.2, 7.9, f + 1.4, f + 2.1];
    else if (i === 3) h = [6.95, 7.6, f + 1.4, f + 2.05];
    else h = [5.4, 7.9, f + 1.3, f + 2.1];
    capa('der', 4.8, 8.8, f, f + H, 30.05, 30.35, [h]);
    if (i === 0){
      ventana('der', 5.1, 5.75, h[2], h[3], 30.05, V);
      caja(30.05, 30.33, h[2], h[3], 5.75, 6.6, 'concreto', CO2);
      ventana('der', 6.6, 7.25, h[2], h[3], 30.05, V);
    } else if (i === 2){
      caja(30.05, 30.33, h[2], h[3], 6.2, 7.1, 'concreto', CO2);
      ventana('der', 7.1, 7.9, h[2], h[3], 30.05, V);
    } else {
      ventana('der', h[0], h[1], h[2], h[3], 30.05, { vidrio: GL, marco: NG, nx: i === 4 ? 3 : 1, ny: 1 });
    }
    if (i > 0) pano('der', 4.85, 8.65, f - 0.34, f - 0.02, 30.362, 'ladrillo', BR2);
    // glazing of the balcony stack
    ventana('der', 8.83, 11.87, f, f + 2.33, 29.5, { vidrio: GL, marco: NG, nx: 3, ny: 1 });
  }
  for (let i = 0; i <= N; i++){
    const f = fl(i);
    caja(29.45, 30.9, f - 0.46, f, 8.7, 12.0, 'concreto', CO2);
    pano('der', 8.7, 12.0, f - 0.24, f - 0.21, 30.899, 'liso', 0x7d7c75);
    riel('der', 8.75, 11.95, f, 30.84);
    riel('frente', 30.35, 30.84, f, 8.76);
    riel('fondo', 30.35, 30.84, f, 11.94);
  }
  pano('der', 4.8, 8.7, F0, F0 + 0.25, 30.362, 'ladrillo', BR2);
  caja(30.35, 30.37, 4.3, 4.8, 5.8, 6.6, 'liso', 0xcdb996);
  caja(30.35, 30.36, R + 0.0, R + 0.02, 4.8, 8.7, 'liso', BR2);
  caja(30.35, 30.41, R - 1.05, R - 0.93, 10.2 + 1.8, 12.3, 'metal', NG);
  pano('der', 2.95, 3.25, f0y(), f0y() + 0.12, 30.36, 'metal', NG);
  function f0y(){ return F0 + 0.3; }

  // ---------- GROUND FLOOR, MAIN STREET ----------
  // stone cladding joints
  for (const y of [1.05, 2.15]) pano('frente', 4.4, 20, y, y + 0.025, 0.69, 'liso', JU);
  for (let k = 0; k < 6; k++){
    const x = 5.6 + k * 2.6;
    pano('frente', x, x + 0.02, 0, 1.05, 0.69, 'liso', 0x8d857a);
    pano('frente', x + 1.1, x + 1.12, 1.05, 2.15, 0.69, 'liso', 0x8d857a);
    pano('frente', x + 0.4, x + 0.42, 2.15, 3.12, 0.69, 'liso', 0x8d857a);
  }
  pano('frente', 12.2, 12.23, 0, 3.12, 0.685, 'liso', JU);
  // service louvre at the left end
  pano('frente', 2.6, 4.3, 0, 3.1, 0.69, 'metal', 0x17181a);
  for (let k = 0; k < 14; k++) caja(2.6, 4.3, 0.1 + k * 0.215, 0.18 + k * 0.215, 0.63, 0.7, 'metal', 0x2a2b2e);
  // secondary door
  ventana('frente', 20, 21.6, 0.05, 3.05, 0.7, { vidrio: 0x20272c, marco: NG, nx: 2, ny: 1 });
  for (const y of [1.05, 2.15]) pano('frente', 21.7, 23.5, y, y + 0.025, 0.69, 'liso', JU);
  // glazed lobby at the corner
  ventana('frente', 23.55, 27.75, 0.05, 3.08, 1.4, { vidrio: GL, marco: NG, nx: 3, ny: 1 });
  ventana('der', 0.75, 1.38, 0.05, 3.08, 23.5, V);

  // ---------- GROUND FLOOR, ENTRANCE STREET ----------
  caja(27.8, 29.9, 0, 3.15, 0.6, 4.2, 'ladrillo', BR);
  aviso('der', 0.95, 2.65, 1.95, 2.6, 29.915, 'Attik', { fondo: BR, tinta: NG });
  aviso('der', 2.95, 3.75, 1.7, 1.95, 29.915, '9A-09', { fondo: BR, tinta: NG });
  ventana('der', 4.25, 6.0, 0.05, 3.05, 27.8, { vidrio: GL, marco: NG, nx: 2, ny: 1, grosor: 0.1 });
  caja(27.8, 29.5, 0, 3.15, 6.0, 8.4, 'liso', ST);
  for (const y of [0.8, 1.6, 2.4]){
    pano('der', 6.0, 8.4, y, y + 0.025, 29.51, 'liso', JU);
    pano('frente', 27.8, 29.5, y, y + 0.025, 5.99, 'liso', JU);
  }
  pano('der', 8.15, 8.17, 0, 3.12, 29.512, 'liso', JU);
  caja(27.8, 29.6, 0, 3.15, 8.4, 10.6, 'liso', NG);
  ventana('der', 8.45, 10.55, 0.1, 3.05, 29.6, { vidrio: GL, marco: NG });
  pano('der', 8.5, 10.5, 1.35, 1.41, 29.63, 'metal', 0xb9bcbc);
  caja(27.8, 30.35, 0, 3.15, 10.6, 12.6, 'ladrillo', BR);
  // wall lamps
  caja(30.35, 30.6, 3.62, 3.72, 12.25, 12.35, 'metal', NG);
  caja(30.5, 30.68, 3.5, 3.74, 12.18, 12.42, 'metal', NG);
  caja(29.2, 29.5, 3.25, 3.33, 0.9, 1.0, 'metal', NG);

  // ---------- GARAGE AND REAR PODIUM ----------
  const G = 5.2;
  caja(0, 29.6, 0, G, 12.6, 16.4, 'ladrillo', BR);
  caja(29.6, 29.95, 3.35, G, 12.6, 16.0, 'ladrillo', BR);
  caja(29.6, 29.98, 3.2, 3.37, 12.6, 16.0, 'concreto', CO);
  caja(29.6, 30.5, 0, G + 0.7, 16.0, 16.4, 'ladrillo', BR);
  pano('der', 12.6, 16.0, G - 0.3, G - 0.02, 29.962, 'ladrillo', BR2);
  pano('der', 12.6, 16.0, 0, 3.2, 29.62, 'metal', 0x131416);
  for (let k = 0; k < 24; k++) caja(29.6, 29.7, 0.08 + k * 0.13, 0.15 + k * 0.13, 12.65, 15.97, 'metal', 0x2b2c30);
  for (const z of [12.65, 14.25, 15.9]) caja(29.6, 29.74, 0, 3.2, z, z + 0.07, 'metal', NG);
  aviso('der', 14.45, 14.9, 1.95, 2.2, 29.75, 'GARAJE', { fondo: 0xe8e8e4, tinta: NG });
  caja(29.6, 29.75, 1.93, 2.22, 14.45, 14.9, 'liso', 0xe0e0dc);
  techo(0.2, 29.5, 12.6, 16.2, G + 0.02, 'concreto', GR);
  caja(0, 29.6, G, G + 0.5, 16.2, 16.4, 'ladrillo', BR);
  caja(0, 0.2, G, G + 0.5, 12.6, 16.2, 'ladrillo', BR);
  caja(29.4, 29.95, G, G + 0.25, 12.6, 16.0, 'ladrillo', BR);

  // ---------- BACK ----------
  for (let i = 0; i < N; i++){
    const f = fl(i), y0 = i === 0 ? G + 0.05 : f + 0.75, y1 = f + 2.3;
    if (i === 2){
      caja(28.2, 30.35, f + 0.8, y1, 12.6, 12.63, 'concreto', CO2);
      ventana('fondo', 20, 28.2, f + 0.8, y1, 12.6, { vidrio: GL, marco: NG, nx: 5, ny: 1 });
    } else if (i > 0) {
      ventana('fondo', 20, 22.8, y0, y1, 12.6, { vidrio: GL, marco: NG, nx: 2, ny: 1 });
    }
    if (i > 0) for (const x of [3, 8.5, 14]) ventana('fondo', x, x + 2.8, y0, y1, 12.6, { vidrio: GL, marco: NG, nx: 2, ny: 1 });
    if (i > 0) pano('fondo', 0, 30.35, f - 0.34, f - 0.02, 12.612, 'ladrillo', BR2);
  }

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < N; i++){
    const f = fl(i);
    ventana('izq', 6.2, 7.2, f + 1.2, f + 2.1, 0, { vidrio: GL, marco: NG, saliente: 0 });
    if (i > 0) pano('frente', 0, 2.5, f - 0.34, f - 0.02, 1.59, 'ladrillo', BR2);
  }

  // ---------- ROOF ----------
  techo(0.2, 29.0, 1.5, 12.4, R + 0.02, 'concreto', GR);
  techo(10, 29.0, 0.2, 1.5, R + 0.02, 'concreto', GR);
  techo(28.9, 30.15, 2.6, 8.8, R + 0.02, 'concreto', GR);
  techo(28.9, 29.5, 8.8, 11.9, R + 0.02, 'concreto', GR);
  // parapets
  caja(0, 2.5, R, P, 1.6, 1.85, 'ladrillo', BR);
  caja(0, 0.25, R, P, 1.85, 12.35, 'ladrillo', BR);
  caja(0, 28.9, R, P, 12.35, 12.6, 'ladrillo', BR);
  caja(10, 29.2, R, P, 0, 0.25, 'ladrillo', BR);
  caja(10, 10.25, R, P, 0.25, 1.5, 'ladrillo', BR);
  caja(28.95, 29.2, R, P, 0.25, 1.5, 'ladrillo', BR);
  caja(28.9, 30.35, R, P, 2.6, 2.85, 'ladrillo', BR);
  caja(30.1, 30.35, R, P, 2.85, 8.8, 'ladrillo', BR);
  // cappings
  caja(10, 29.2, P, P + 0.05, 0, 0.27, 'concreto', CO);
  caja(30.08, 30.35, P, P + 0.05, 2.6, 8.8, 'concreto', CO);
  caja(0, 30.35, P, P + 0.05, 12.33, 12.6, 'concreto', CO);
  // stair and lift housing, set back from the street
  caja(13, 18, R, 20.1, 6, 10, 'ladrillo', BR);
  caja(12.9, 18.1, 20.05, 20.2, 5.9, 10.1, 'concreto', CO);
  pano('der', 7.5, 8.4, R + 0.03, R + 2.0, 18.02, 'metal', 0x4a4c50);
}
