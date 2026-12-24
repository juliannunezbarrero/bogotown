export const medidas = { ancho: 25.9, fondo: 9.2, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dadd, PIEDRA = 0x8f8982, JUNTA = 0x746e68, REMATE = 0x5d554f;
  const OSCURO = 0x37343a, NEGRO = 0x26252a, MARCO = 0xc9ccce, VID = 0x5b6b80, VIDB = 0x77879a;
  const AMAR = 0xe8b92c, TINTA = 0xf4f4f4;
  const ZP = 1.1;      // ground floor / recessed wall plane
  const XI = 1.15;     // left ground floor wall plane
  const Y0 = 3.6, Y1 = 8.3;

  // ---------- main body ----------
  caja(XI, 25.6, 0, 7.5, ZP, 9.1, 'liso', BLANCO);
  techo(XI + 0.2, 25.4, ZP + 0.2, 8.9, 7.52, 'concreto', 0x85827d);
  caja(XI, 25.6, 7.5, 7.92, ZP, ZP + 0.2, 'liso', BLANCO);
  caja(XI, 25.6, 7.5, 7.92, 8.9, 9.1, 'liso', BLANCO);
  caja(XI, XI + 0.2, 7.5, 7.92, ZP + 0.2, 8.9, 'liso', BLANCO);
  caja(25.4, 25.6, 7.5, 7.92, ZP + 0.2, 8.9, 'liso', BLANCO);
  caja(7.4, 10, 7.92, 8.02, ZP - 0.05, ZP + 0.25, 'concreto', REMATE);
  caja(16.8, 19.5, 7.92, 8.02, ZP - 0.05, ZP + 0.25, 'concreto', REMATE);
  caja(XI, 25.6, 7.92, 8.0, 8.87, 9.12, 'concreto', REMATE);
  caja(XI - 0.03, XI + 0.23, 7.92, 8.0, 5.5, 8.87, 'concreto', REMATE);
  caja(25.37, 25.6, 7.92, 8.0, ZP + 0.2, 8.87, 'concreto', REMATE);
  // low sheet roof behind the parapet
  inclinado(8.2, 24.8, 7.52, 2, 8.12, 5.2, 'metal', 0xa3a6a6);
  inclinado(8.2, 24.8, 8.12, 5.2, 7.52, 8.4, 'metal', 0x979a9a);
  for (const x of [8.2, 24.8])
    cuad([x, 7.52, 2], [x, 7.52, 5.2], [x, 7.52, 8.4], [x, 8.12, 5.2], 'liso', 0xb9bab9);

  // ---------- projecting stone volumes ----------
  // block 1, with chamfered street corner
  const F1 = 0.27, F2 = 0.2, F3 = 0.12, L = 0.22, CX = 0.85, CZ = 0.9;
  caja(CX, 7.4, Y0, Y1, F1, 5.5, 'concreto', PIEDRA);
  caja(L, CX, Y0, Y1, CZ, 5.5, 'concreto', PIEDRA);
  cuad([L, Y0, CZ], [CX, Y0, F1], [CX, Y1, F1], [L, Y1, CZ], 'concreto', 0x99938b);
  const mx = (L + CX) / 2, mz = (F1 + CZ) / 2;
  for (const y of [Y0, Y1 + 0.1])
    cuad([L, y, CZ], [mx, y, mz], [CX, y, F1], [CX, y, CZ], 'concreto', y > 5 ? REMATE : 0x7d7872);
  cuad([L, Y1 - 0.02, CZ - 0.03], [CX, Y1 - 0.02, F1 - 0.03], [CX, Y1 + 0.1, F1 - 0.03], [L, Y1 + 0.1, CZ - 0.03], 'concreto', REMATE);
  // blocks 2 and 3
  caja(10, 16.8, Y0, Y1, F2, 1.4, 'concreto', PIEDRA);
  caja(19.5, 25.6, Y0, Y1, F3, 1.4, 'concreto', PIEDRA);
  // copings
  caja(CX, 7.44, Y1 - 0.02, Y1 + 0.1, F1 - 0.05, F1 + 0.25, 'concreto', REMATE);
  caja(7.15, 7.44, Y1 - 0.02, Y1 + 0.1, F1 + 0.25, 5.5, 'concreto', REMATE);
  caja(L - 0.04, L + 0.25, Y1 - 0.02, Y1 + 0.1, CZ, 5.5, 'concreto', REMATE);
  caja(L + 0.25, 7.15, Y1 - 0.02, Y1 + 0.1, 5.25, 5.5, 'concreto', REMATE);
  caja(9.96, 16.84, Y1 - 0.02, Y1 + 0.12, F2 - 0.05, 1.42, 'concreto', REMATE);
  caja(19.46, 25.6, Y1 - 0.02, Y1 + 0.1, F3 - 0.05, 1.42, 'concreto', REMATE);

  // block courses; s = outward direction of the face, huecos = window openings
  function sillar(cara, a0, a1, p, s, huecos) {
    const n = 11, h = (Y1 - Y0) / n, w = 0.86;
    const choca = (b0, b1, c0, c1) => huecos.some(q => b1 > q[0] - 0.12 && b0 < q[1] + 0.12 && c1 > q[2] - 0.12 && c0 < q[3] + 0.12);
    for (let j = 0; j < n; j++) {
      const y = Y0 + j * h;
      if (j > 0) {
        let cur = a0;
        for (const q of huecos) {
          if (y > q[2] - 0.05 && y < q[3] + 0.05) {
            if (q[0] - cur > 0.05) pano(cara, cur, q[0], y - 0.011, y + 0.011, p + s * 0.02, 'liso', JUNTA);
            cur = q[1];
          }
        }
        if (a1 - cur > 0.05) pano(cara, cur, a1, y - 0.011, y + 0.011, p + s * 0.02, 'liso', JUNTA);
      }
      let i = 0;
      for (let a = a0 - (j % 2) * w / 2; a < a1; a += w, i++) {
        const b0 = Math.max(a, a0), b1 = Math.min(a + w, a1);
        if (b1 - b0 < 0.08 || choca(b0, b1, y, y + h)) continue;
        if (b0 > a0 + 0.01) pano(cara, b0 - 0.01, b0 + 0.01, y, y + h, p + s * 0.02, 'liso', JUNTA);
        const k = (i * 7 + j * 5 + i * j * 3) % 6;
        if (k < 3) pano(cara, b0, b1, y, y + h, p + s * 0.012, 'concreto', [0x9a948c, 0x878079, 0x958d87][k]);
      }
    }
  }
  sillar('frente', CX, 7.4, F1, -1, [[1.95, 5.6, 4.4, 6.25]]);
  sillar('izq', CZ, 5.5, L, -1, [[1.8, 4.8, 4.45, 6.35]]);
  sillar('der', F1, ZP, 7.4, 1, []);
  sillar('frente', 10, 16.8, F2, -1, [[10, 12.6, 4.6, 6.45], [14.3, 16.8, 4.6, 6.45]]);
  sillar('frente', 19.5, 25.6, F3, -1, [[21.2, 24.5, 4.6, 6.4]]);
  sillar('izq', F3, ZP, 19.5, -1, []);

  // ---------- upper windows ----------
  // panes given by their boundaries, so narrow and wide lights keep their rhythm
  function tira(cara, cortes, y0, y1, p, vid) {
    for (let i = 0; i < cortes.length - 1; i++)
      ventana(cara, cortes[i], cortes[i + 1], y0, y1, p, {vidrio: vid, marco: MARCO, grosor: 0.05, saliente: 0.05});
  }
  tira('frente', [1.95, 2.4, 3.78, 5.15, 5.6], 4.4, 6.25, F1, VID);
  caja(1.85, 5.7, 6.25, 6.35, F1 - 0.12, F1 + 0.05, 'concreto', 0x716b66);
  caja(1.85, 5.7, 4.3, 4.4, F1 - 0.1, F1 + 0.05, 'concreto', 0xa19b94);
  tira('izq', [1.8, 2.2, 3.3, 4.4, 4.8], 4.45, 6.35, L, VID);
  caja(L - 0.1, L + 0.05, 6.35, 6.45, 1.7, 4.9, 'concreto', 0x716b66);
  // block 2: windows wrapping both corners
  tira('frente', [10.03, 12.12, 12.6], 4.6, 6.45, F2, VIDB);
  tira('izq', [0.23, 1.06], 4.6, 6.45, 10, VID);
  tira('frente', [14.3, 14.75, 16.77], 4.6, 6.45, F2, VID);
  tira('der', [0.23, 1.06], 4.6, 6.45, 16.8, VID);
  caja(9.93, 12.72, 6.45, 6.56, F2 - 0.13, 1.12, 'concreto', 0x716b66);
  caja(14.2, 16.87, 6.45, 6.56, F2 - 0.13, 1.12, 'concreto', 0x716b66);
  caja(9.95, 16.85, 4.42, 4.55, F2 - 0.08, 1.12, 'concreto', 0x7b756f);
  // block 3
  tira('frente', [21.2, 21.65, 22.85, 24.05, 24.5], 4.6, 6.4, F3, VID);
  caja(21.1, 24.6, 6.4, 6.5, F3 - 0.12, F3 + 0.05, 'concreto', 0x716b66);
  caja(21.1, 24.6, 4.5, 4.6, F3 - 0.09, F3 + 0.05, 'concreto', 0xa19b94);
  // recessed white bays
  tira('frente', [8.1, 8.5, 9.6, 9.95], 4.4, 6.2, ZP, VIDB);
  caja(8.02, 10, 6.2, 6.27, ZP - 0.08, ZP + 0.05, 'liso', 0x8a8886);
  tira('frente', [16.85, 18.3, 18.8], 4.45, 6.3, ZP, VID);
  caja(16.8, 18.88, 6.3, 6.37, ZP - 0.08, ZP + 0.05, 'liso', 0x8a8886);

  // ---------- fascia signs ----------
  function logo(cara, a, dir, y, p, t) {
    const P = (u, v) => cara === 'frente' ? [a + dir * u * t, y + v * t, p] : [p, y + v * t, a + dir * u * t];
    for (let k = 0; k < 3; k++) {
      const v = k * 0.33, o = [0, 0.1, 0.12][k], l = [0.6, 0.8, 0.75][k];
      cuad(P(o, v), P(o + l, v + 0.14), P(o + l + 0.03, v + 0.32), P(o + 0.03, v + 0.18), 'liso', TINTA);
    }
  }
  caja(9.97, 16.85, 3.66, 4.36, -0.1, F2 + 0.05, 'liso', OSCURO);
  caja(9.97, 16.85, 3.6, 3.66, -0.11, F2 + 0.05, 'liso', AMAR);
  aviso('frente', 15.0, 16.75, 3.78, 4.24, -0.12, 'Bancolombia', {fondo: OSCURO, tinta: TINTA});
  logo('frente', 14.65, 1, 3.84, -0.125, 0.32);
  logo('frente', 10.12, 1, 3.84, -0.125, 0.32);
  caja(19.47, 25.55, 3.66, 4.32, -0.15, F3 + 0.05, 'liso', OSCURO);
  caja(19.47, 25.55, 3.6, 3.66, -0.16, F3 + 0.05, 'liso', AMAR);
  aviso('frente', 22.2, 23.95, 3.77, 4.22, -0.17, 'Bancolombia', {fondo: OSCURO, tinta: TINTA});
  logo('frente', 21.85, 1, 3.83, -0.175, 0.32);
  caja(0.12, L + 0.05, 3.66, 4.28, 1.0, 5.4, 'liso', OSCURO);
  caja(0.11, L + 0.05, 3.6, 3.66, 1.0, 5.4, 'liso', AMAR);
  aviso('izq', 2.1, 3.85, 3.76, 4.2, 0.1, 'Bancolombia', {fondo: OSCURO, tinta: TINTA});
  logo('izq', 4.2, -1, 3.82, 0.095, 0.32);

  // ---------- ground floor, white wall ----------
  caja(XI, 8.1, 0, 0.1, ZP - 0.03, ZP + 0.05, 'concreto', 0xa9a9aa);
  // flush service door outline
  pano('frente', 2.95, 3.87, 0.1, 2.25, ZP - 0.015, 'liso', 0xb4b6ba);
  pano('frente', 2.98, 3.84, 0.1, 2.22, ZP - 0.025, 'liso', 0xdcdde0);
  // small barred opening
  pano('frente', 1.3, 1.95, 1.2, 1.95, ZP - 0.015, 'liso', NEGRO);
  for (let i = 0; i < 6; i++) pano('frente', 1.33 + i * 0.115, 1.36 + i * 0.115, 1.2, 1.95, ZP - 0.04, 'metal', 0x6b6b70);
  for (let i = 0; i < 4; i++) pano('frente', 1.3, 1.95, 1.21 + i * 0.235, 1.24 + i * 0.235, ZP - 0.045, 'metal', 0x6b6b70);
  // decorative vent
  pano('frente', 6.5, 6.84, 1.62, 1.96, ZP - 0.015, 'liso', NEGRO);
  rejilla(6.52, 6.82, 1.64, 1.94, 3, 3, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 2 === 0) pano('frente', a0, a1, y0, y1, ZP - 0.03, 'liso', 0xb9b6ae);
  }, {margenX: 0.02, margenY: 0.02});

  // ---------- shopfronts ----------
  const VT = 0x66737c;
  // coloured vinyl ribbons on the glass
  function cinta(a0, a1, yb, amp, fase, g, col, z) {
    const n = Math.max(3, Math.round((a1 - a0) / 0.3));
    const f = a => yb + amp * Math.sin(a * 1.7 + fase);
    for (let i = 0; i < n; i++) {
      const u = a0 + (a1 - a0) * i / n, v = a0 + (a1 - a0) * (i + 1) / n;
      cuad([u, f(u), z], [v, f(v), z], [v, f(v) + g, z], [u, f(u) + g, z], 'liso', col);
    }
  }
  function cintas(a0, a1, fase, cols, z) {
    cols.forEach((c, k) => cinta(a0, a1, 0.85 + k * 0.23, 0.17, fase + k * 0.25, 0.17, c, z));
  }
  const ZV = ZP - 0.045;
  ventana('frente', 8.1, 10.5, 0.08, 2.7, ZP, {vidrio: VIDB, marco: MARCO, nx: 2});
  cintas(8.2, 9.27, 3.4, [0x7d6bb0, 0xd9632f, 0xe9a23a], ZV);
  cintas(9.33, 10.4, 3.4, [0x7d6bb0, 0xd9632f, 0x4a86c8], ZV);

  ventana('frente', 11.0, 14.95, 0.08, 2.7, ZP, {vidrio: VT, marco: MARCO, nx: 2});
  cintas(11.1, 12.94, 1.2, [0x6f9a4a, 0xd8b93c, 0xd9632f], ZV);
  cintas(13.01, 14.85, 1.2, [0xd8b93c, 0x3f7fc0, 0x59a9c9], ZV);

  caja(14.97, 16.0, 0, 2.75, ZP - 0.12, ZP + 0.05, 'liso', OSCURO);
  aviso('frente', 15.05, 15.6, 2.25, 2.42, ZP - 0.13, 'Sucursal', {fondo: OSCURO, tinta: TINTA});
  pano('frente', 15.68, 15.88, 1.3, 1.6, ZP - 0.13, 'liso', 0xe2e2e2);

  // white bay entrance: fixed light, door, jamb, door, fixed light
  tira('frente', [16.25, 17.0], 0.05, 2.7, ZP, VT);
  tira('frente', [17.9, 18.15], 0.05, 2.7, ZP, VT);
  tira('frente', [19.0, 19.7], 0.05, 2.7, ZP, VT);
  for (const [a, b, m] of [[17.0, 17.9, 17.8], [18.15, 19.0, 18.25]]) {
    ventana('frente', a, b, 0.03, 2.65, ZP, {vidrio: VT, marco: 0xdfe1e2, grosor: 0.1, saliente: 0.09});
    caja(m - 0.02, m + 0.02, 0.8, 1.6, ZP - 0.15, ZP, 'metal', 0xb8babb);
  }
  cintas(17.12, 17.7, 4.5, [0xd8c23c, 0x3f7fc0, 0x4fae8c], ZV);
  cintas(18.35, 18.9, 4.5, [0xe08fb5, 0xd9632f, 0x59a9c9], ZV);
  cintas(19.08, 19.62, 4.5, [0x8a78bd, 0xd8b93c, 0x59a9c9], ZV);
  caja(16.15, 19.7, 2.72, 2.79, ZP - 0.12, ZP + 0.05, 'liso', 0x8d8c8b);
  caja(8.0, 10.6, 2.72, 2.78, ZP - 0.08, ZP + 0.05, 'liso', 0xa5a5a5);
  // street number
  aviso('frente', 17.5, 18.3, 2.93, 3.06, ZP - 0.02, 'No. 90A-14', {fondo: BLANCO, tinta: 0x333333});
  aviso('frente', 8.5, 9.2, 2.93, 3.06, ZP - 0.02, 'No. 90A-14', {fondo: BLANCO, tinta: 0x333333});

  // dark portal under block 3
  const ZD = 0.75;
  caja(19.7, 25.1, 2.75, 3.6, ZD, ZP + 0.05, 'liso', OSCURO);
  caja(19.7, 20.15, 0, 2.75, ZD, ZP + 0.05, 'liso', OSCURO);
  caja(24.8, 25.1, 0, 2.75, ZD, ZP + 0.05, 'liso', OSCURO);
  caja(20.15, 24.8, 2.62, 2.75, ZD + 0.05, ZP + 0.05, 'metal', 0x55545a);
  caja(22.42, 22.72, 0, 2.62, ZP - 0.2, ZP + 0.05, 'liso', NEGRO);
  const hojas = [[20.15, 20.95], [20.95, 21.65], [21.65, 22.42], [22.72, 23.4], [23.4, 24.2], [24.2, 24.8]];
  hojas.forEach(([a, b], i) => {
    const puerta = i === 1 || i === 4;
    ventana('frente', a, b, 0.03, 2.62, ZP, {vidrio: VT, marco: MARCO, grosor: puerta ? 0.09 : 0.06, saliente: puerta ? 0.09 : 0.06});
    cintas(a + 0.1, b - 0.1, 2.2, i < 3 ? [0xd8c23c, 0x8a78bd, 0xd9632f, 0x4fae8c] : [0x3f7fc0, 0xd8b93c, 0x6f9a4a, 0xe07a3a], ZV);
    if (puerta) caja(b - 0.14, b - 0.1, 0.8, 1.6, ZP - 0.15, ZP, 'metal', 0xb8babb);
  });

  // ---------- left side ground floor: louvred gates ----------
  for (const [a, b] of [[1.7, 4.5], [5.1, 8.3]]) {
    pano('izq', a, b, 0.05, 2.75, XI - 0.015, 'liso', NEGRO);
    for (let i = 0; i < 13; i++) {
      const y = 0.12 + i * 0.205;
      caja(XI - 0.06, XI, y, y + 0.055, a, b, 'metal', 0xa9aaab);
    }
    for (let i = 0; i <= 4; i++) {
      const c = a + (b - a - 0.06) * i / 4;
      caja(XI - 0.08, XI, 0, 2.78, c, c + 0.06, 'metal', 0x4a494d);
    }
  }
  // left side, recessed white upper part
  tira('izq', [6.3, 6.7, 7.8, 8.2], 4.45, 6.25, XI, VID);

  // ---------- back ----------
  for (let i = 0; i < 6; i++) {
    const a = 2.6 + i * 3.9;
    ventana('fondo', a, a + 2.0, 4.5, 6.1, 9.1, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
  }
  pano('fondo', 12.0, 13.0, 0, 2.2, 9.115, 'metal', 0x6d6e72);
}
