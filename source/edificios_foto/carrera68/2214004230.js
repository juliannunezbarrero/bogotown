export const medidas = { ancho: 39.5, fondo: 15.1, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbdbcb4, OCRE = 0xb8975a, VERDE = 0x5d7965, VERDE2 = 0x547060, VERDEOSC = 0x3f5547;
  const PERS = 0x23262d, LAMA = 0x343841, BLANCO = 0xe4e4de, VID = 0x59656b, ZOC = 0x6f6f69;
  const XI = 0.2, XD = 39.2, ZF = 11.9, ALERO = 10.2, TOPE = 12.7;
  const naves = [[8.4, 11.9], [27.5, 31.0]];
  const tramos = [[XI, 8.4], [11.9, 27.5], [31.0, XD]];
  const pisos = [[0.5, 2.25], [3.2, 4.7], [5.7, 7.2], [8.2, 9.7]];

  // box attached to a wall face, projecting s outwards
  function bloque(cara, a0, a1, y0, y1, p, s, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + s, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, s){
    return (cara === 'frente' || cara === 'izq') ? p - s : p + s;
  }
  function conPersianas(cara, c, y0, y1, p, col, lama){
    const m = 0.43, w = 0.38;
    ventana(cara, c - m, c + m, y0, y1, p, {vidrio: VID, marco: 0xc9c9c2, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
    for (const a of [c - m - w, c + m]) {
      bloque(cara, a, a + w, y0 - 0.03, y1 + 0.03, p, 0.05, 'liso', col);
      for (let k = 0; k < 7; k++) {
        const y = y0 + 0.1 + k * (y1 - y0 - 0.2) / 7;
        pano(cara, a + 0.05, a + w - 0.05, y, y + 0.07, fuera(cara, p, 0.056), 'liso', lama);
      }
    }
    bloque(cara, c - m, c + m, y0 - 0.09, y0, p, 0.06, 'concreto', 0x9b9b94);
  }
  function rejaRombos(c, y0, y1){
    const a0 = c - 0.46, a1 = c + 0.46, z = -0.09, g = 0.022;
    caja(a0, a1, y0 - 0.02, y0 + 0.03, -0.1, 0, 'metal', BLANCO);
    caja(a0, a1, y1 - 0.03, y1 + 0.02, -0.1, 0, 'metal', BLANCO);
    caja(a0, a0 + 0.04, y0, y1, -0.1, 0, 'metal', BLANCO);
    caja(a1 - 0.04, a1, y0, y1, -0.1, 0, 'metal', BLANCO);
    const nx = 3, ny = 5, dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const x = a0 + i * dx, y = y0 + j * dy;
      cuad([x, y, z], [x + g, y, z], [x + dx, y + dy, z], [x + dx - g, y + dy, z], 'metal', BLANCO);
      cuad([x + dx - g, y, z], [x + dx, y, z], [x + g, y + dy, z], [x, y + dy, z], 'metal', BLANCO);
    }
  }

  // ---------- Main volumes ----------
  caja(XI, XD, 0, ALERO, 0.6, ZF, 'ladrillo', MURO);
  for (const [a, b] of tramos) {
    caja(a, b, 0, ALERO, 0, 0.62, 'ladrillo', MURO);
    caja(a, b, 0, 0.24, -0.04, 0.02, 'concreto', ZOC);
    for (const y of [2.86, 5.36, 7.86]) caja(a, b, y, y + 0.05, -0.025, 0.02, 'concreto', 0x999991);
  }
  caja(XI, XD, 0, 0.24, ZF - 0.02, ZF + 0.04, 'concreto', ZOC);
  caja(XI - 0.04, XI + 0.02, 0, 0.24, 0, ZF, 'concreto', ZOC);
  caja(XD - 0.02, XD + 0.04, 0, 0.24, 0, ZF, 'concreto', ZOC);

  // ---------- Main facade: shuttered windows ----------
  const ejes = [1.75, 4.75, 15.3, 18.1, 21.3, 24.1, 34.65, 37.65];
  for (const c of ejes) {
    pisos.forEach(([y0, y1], i) => {
      conPersianas('frente', c, y0, y1, 0, PERS, LAMA);
      if (i === 0) rejaRombos(c, y0, y1);
    });
  }
  // central downpipe
  caja(19.66, 19.74, 0.1, ALERO, -0.09, 0.01, 'metal', 0x587a78);
  // small yellow address plates
  pano('frente', 13.2, 13.5, 2.55, 2.75, -0.012, 'liso', 0xd9a92c);
  pano('frente', 26.0, 26.3, 2.55, 2.75, -0.012, 'liso', 0xd9a92c);

  // ---------- Recessed bays with gates ----------
  for (const [a, b] of naves) {
    const p = 0.6;
    pano('frente', a, b, 0, 2.6, p - 0.01, 'liso', 0x55554f);
    ventana('frente', a + 0.25, a + 2.0, 0.55, 2.3, p - 0.01, {vidrio: 0x3d464a, marco: BLANCO, nx: 3, ny: 2});
    ventana('frente', a + 2.2, b - 0.2, 0.05, 2.3, p - 0.01, {vidrio: 0x3d464a, marco: 0x4b3a30, nx: 1, ny: 2});
    caja(a, b, 2.6, 2.78, 0.05, 0.62, 'concreto', 0xa9a9a1);
    for (const y of [0.12, 1.3, 2.35]) caja(a, b, y, y + 0.07, 0, 0.06, 'metal', BLANCO);
    const n = 17;
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + i * (b - a - 0.08) / n;
      caja(x, x + 0.04, 0.02, 2.55, 0.01, 0.05, 'metal', BLANCO);
    }
    // upper storeys: wide windows over pale spandrels
    for (let k = 1; k < 5; k++) {
      const y0 = k < 4 ? pisos[k][0] : 10.75;
      const y1 = k < 4 ? pisos[k][1] : 12.25;
      caja(a + 0.15, b - 0.15, y0 - 0.65, y0 - 0.04, 0.52, 0.62, 'liso', 0xcfcfc8);
      ventana('frente', a + 0.2, b - 0.2, y0, y1, p, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
    }
    caja(a, b, 10.1, TOPE, p, 1.1, 'ladrillo', MURO);
    caja(a, b, TOPE - 0.12, TOPE + 0.05, 0.45, 1.1, 'liso', VERDEOSC);
  }

  // ---------- Side facades ----------
  for (const [cara, p] of [['izq', XI], ['der', XD]]) {
    bloque(cara, 4.2, 8.4, 0.24, ALERO, p, 0.03, 'ladrillo', OCRE);
    const po = fuera(cara, p, 0.03);
    pisos.forEach(([y0, y1], i) => {
      const yy = i === 0 ? 0.8 : y0;
      ventana(cara, 2.95, 3.5, yy + 0.35, y1, p, {vidrio: 0x3f494e, marco: 0x2b2e33, grosor: 0.05, saliente: 0.04});
      ventana(cara, 4.5, 5.05, yy + 0.35, y1, po, {vidrio: 0x3f494e, marco: 0x2b2e33, grosor: 0.05, saliente: 0.04});
      conPersianas(cara, 6.9, yy, y1, po, BLANCO, 0xcfcfc8);
      ventana(cara, 8.9, 9.45, yy + 0.35, y1, p, {vidrio: 0x3f494e, marco: 0x2b2e33, grosor: 0.05, saliente: 0.04});
    });
  }

  // ---------- Back facade ----------
  for (const c of [2.0, 15.6, 18.3, 21.1, 23.8, 37.4])
    for (const [y0, y1] of pisos) conPersianas('fondo', c, y0, y1, ZF, PERS, LAMA);

  // oblique bays at the back
  function muroOblicuo(A, B, ancho){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    const q = (s, y, o) => [A[0] + ux * s + nx * o, y, A[1] + uz * s + nz * o];
    const rect = (s0, s1, y0, y1, o, mat, col) =>
      cuad(q(s0, y0, o), q(s1, y0, o), q(s1, y1, o), q(s0, y1, o), mat, col);
    rect(0, L, 0, ALERO, 0, 'ladrillo', MURO);
    rect(0, L, 0, 0.24, 0.012, 'concreto', ZOC);
    if (ancho > 0) {
      const s0 = (L - ancho) / 2, s1 = s0 + ancho;
      for (const [y0, y1] of pisos) {
        rect(s0 - 0.07, s1 + 0.07, y0 - 0.07, y1 + 0.07, 0.015, 'liso', BLANCO);
        const n = ancho > 1.5 ? 3 : 1, w = ancho / n;
        for (let i = 0; i < n; i++)
          rect(s0 + i * w + 0.03, s0 + (i + 1) * w - 0.03, y0, y1, 0.03, 'vidrio', VID);
      }
    }
  }
  const medio = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2, (P[2] + Q[2]) / 2];
  const puntas = [
    [4.1, 7.3, 8.35, 14.75],
    [8.75, 12.8, 13.8, 14.8],
    [25.6, 28.7, 29.75, 14.75],
    [30.05, 32.0, 35.15, 14.7]
  ];
  for (const [xa, xm, xb, zm] of puntas) {
    const largoIzq = (xm - xa) > (xb - xm);
    muroOblicuo([xa, ZF], [xm, zm], largoIzq ? 2.4 : 0.8);
    muroOblicuo([xm, zm], [xb, ZF], largoIzq ? 0.8 : 2.4);
    const A = [xa, ALERO, ZF], M = [xm, ALERO, zm], B = [xb, ALERO, ZF], T = [xm, 12.4, 11.15];
    cuad(A, M, T, medio(T, A), 'liso', VERDE);
    cuad(M, B, T, medio(T, M), 'liso', VERDE2);
  }

  // ---------- Eaves and green mansard ----------
  caja(0.1, 39.3, ALERO - 0.14, ALERO, 0.62, 12.0, 'liso', VERDEOSC);
  for (const [a, b] of tramos)
    caja(a === XI ? 0.1 : a, b === XD ? 39.3 : b, ALERO - 0.14, ALERO, -0.2, 0.64, 'liso', VERDEOSC);

  caja(1.0, 38.4, ALERO - 0.05, TOPE, 0.72, 11.1, 'concreto', 0x7d857d);
  const bandas = 8;
  const aro = t => ({
    y: ALERO + (TOPE - ALERO) * t,
    x0: 0.1 + 0.9 * t, x1: 39.3 - 0.9 * t,
    z0: -0.2 + 0.9 * t, z1: 12.0 - 0.9 * t
  });
  for (let k = 0; k < bandas; k++) {
    const r = aro(k / bandas), s = aro((k + 1) / bandas);
    const col = k % 2 ? VERDE2 : VERDE;
    const frente = [
      [r.x0, 8.4, s.x0, 8.4], [11.9, 27.5, 11.9, 27.5], [31.0, r.x1, 31.0, s.x1]
    ];
    for (const [a, b, c, d] of frente)
      cuad([a, r.y, r.z0], [b, r.y, r.z0], [d, s.y, s.z0], [c, s.y, s.z0], 'liso', col);
    cuad([r.x1, r.y, r.z1], [r.x0, r.y, r.z1], [s.x0, s.y, s.z1], [s.x1, s.y, s.z1], 'liso', col);
    cuad([r.x0, r.y, r.z1], [r.x0, r.y, r.z0], [s.x0, s.y, s.z0], [s.x0, s.y, s.z1], 'liso', col);
    cuad([r.x1, r.y, r.z0], [r.x1, r.y, r.z1], [s.x1, s.y, s.z1], [s.x1, s.y, s.z0], 'liso', col);
  }
  // mansard cheeks beside the recessed bays
  for (const x of [8.4, 11.9, 27.5, 31.0]) {
    const P = [x, ALERO, -0.2], Q = [x, ALERO, 0.75], R = [x, TOPE, 0.75];
    cuad(P, Q, R, medio(R, P), 'liso', VERDEOSC);
  }
  // top trim
  caja(0.95, 38.45, TOPE - 0.02, TOPE + 0.06, 0.65, 0.85, 'liso', VERDEOSC);
  caja(0.95, 38.45, TOPE - 0.02, TOPE + 0.06, 10.95, 11.15, 'liso', VERDEOSC);
  caja(0.95, 1.15, TOPE - 0.02, TOPE + 0.06, 0.85, 10.95, 'liso', VERDEOSC);
  caja(38.25, 38.45, TOPE - 0.02, TOPE + 0.06, 0.85, 10.95, 'liso', VERDEOSC);

  // dormers
  const MV = {vidrio: VID, marco: 0xb9beb6, grosor: 0.06, saliente: 0.03, nx: 2, ny: 1};
  for (const c of ejes) {
    caja(c - 0.6, c + 0.6, 10.55, 12.15, -0.1, 0.8, 'liso', VERDE2);
    caja(c - 0.68, c + 0.68, 12.15, 12.24, -0.16, 0.8, 'liso', VERDEOSC);
    ventana('frente', c - 0.48, c + 0.48, 10.68, 12.03, -0.1, MV);
  }
  for (const c of [2.0, 15.6, 18.3, 21.1, 23.8, 37.4]) {
    caja(c - 0.6, c + 0.6, 10.55, 12.15, 11.0, 11.9, 'liso', VERDE2);
    caja(c - 0.68, c + 0.68, 12.15, 12.24, 11.0, 11.95, 'liso', VERDEOSC);
    ventana('fondo', c - 0.48, c + 0.48, 10.68, 12.03, 11.9, MV);
  }
  for (const c of [3.2, 6.9, 9.2]) {
    const w = c === 6.9 ? 0.55 : 0.36;
    caja(0.2, 1.1, 10.55, 12.15, c - w, c + w, 'liso', VERDE2);
    caja(0.14, 1.1, 12.15, 12.24, c - w - 0.06, c + w + 0.06, 'liso', VERDEOSC);
    ventana('izq', c - w + 0.1, c + w - 0.1, 10.68, 12.03, 0.2, MV);
    caja(38.3, 39.2, 10.55, 12.15, c - w, c + w, 'liso', VERDE2);
    caja(38.3, 39.26, 12.15, 12.24, c - w - 0.06, c + w + 0.06, 'liso', VERDEOSC);
    ventana('der', c - w + 0.1, c + w - 0.1, 10.68, 12.03, 39.2, MV);
  }

  // roof vents with green caps
  for (const [x, z] of [[6.1, 1.7], [13.8, 1.7], [25.6, 1.7], [33.4, 1.7], [3.0, 8.5], [16.5, 9.5], [23.0, 9.5], [36.5, 8.5]]) {
    caja(x - 0.4, x + 0.4, TOPE - 0.02, 13.2, z - 0.3, z + 0.3, 'liso', VERDE);
    caja(x - 0.52, x + 0.52, 13.2, 13.36, z - 0.42, z + 0.42, 'liso', VERDEOSC);
  }
}
