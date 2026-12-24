export const medidas = { ancho: 14.3, fondo: 14.4, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1b1e, JUNTA = 0x171416, PERF = 0x4a3d40, BRONCE = 0x6a6152;
  const BLANCO = 0xe6e7ea, ORO = 0xc9a45c, AZUL = 0x34364a, VID = 0x8ea1ac, MARCO = 0x22242a;
  const X1 = 10.98, ZB = 14.3, Y1 = 3.5, FH = 1.87, Y2 = Y1 + 3 * FH, Y3 = 12.3;
  const PISO = 0.48;

  // ---------- Main volumes ----------
  caja(0, 10.5, 0, Y1, 0.8, ZB, 'liso', NEGRO);
  caja(0, X1, Y1, Y2, 0.04, ZB, 'liso', JUNTA);
  caja(0.05, 10.93, Y2, Y3, 0.12, ZB - 0.05, 'liso', 0x25272d);
  caja(0, X1, Y2, Y2 + 0.14, 0.02, ZB, 'metal', MARCO);
  caja(0, X1 + 0.02, Y3, Y3 + 0.15, 0.02, ZB, 'metal', MARCO);
  techo(0.1, 10.9, 0.15, ZB - 0.1, Y3 + 0.16, 'concreto', 0x55565a);
  // soffits of the overhang
  cuad([0, Y1 - 0.01, 0.04], [X1, Y1 - 0.01, 0.04], [X1, Y1 - 0.01, 0.82], [0, Y1 - 0.01, 0.82], 'liso', 0x2a2320);
  cuad([10.48, Y1 - 0.01, 0.8], [X1, Y1 - 0.01, 0.8], [X1, Y1 - 0.01, ZB], [10.48, Y1 - 0.01, ZB], 'liso', 0x2a2320);

  // ---------- Perforated / faceted cladding ----------
  const punto = (cara, a, y, s) => cara === 'frente' ? [a, y, -s] : [X1 + s, y, a];
  const tri = (a, b, c, col) => {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    cuad(m, b, c, a, 'metal', col);
  };
  const revestir = (cara, largo, n, bronces) => {
    const w = largo / n;
    for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) {
      const a0 = i * w + 0.015, a1 = (i + 1) * w - 0.015;
      const y0 = Y1 + j * FH + 0.015, y1 = Y1 + (j + 1) * FH - 0.015;
      const esBronce = bronces[j].indexOf(i) >= 0;
      const tono = esBronce ? BRONCE : ((i * 3 + j * 5) % 4 === 0 ? 0x51434a : ((i + j) % 3 === 0 ? 0x453a3d : PERF));
      if (cara === 'frente') caja(a0, a1, y0, y1, 0, 0.05, 'liso', tono);
      else caja(X1 - 0.02, X1 + 0.03, y0, y1, a0, a1, 'liso', tono);
      const s = cara === 'frente' ? 0.006 : 0.036;
      if (esBronce) {
        const A = punto(cara, a0, y0, s), B = punto(cara, a1, y0, s);
        const C = punto(cara, a1, y1, s), D = punto(cara, a0, y1, s);
        const E = punto(cara, a0 + (a1 - a0) * 0.5, y0 + (y1 - y0) * 0.45, s + 0.06);
        tri(A, B, E, 0x5a5246);
        tri(B, C, E, 0x746b5a);
        tri(C, D, E, 0x6b6253);
        tri(D, A, E, 0x625a4c);
      } else {
        for (let k = 1; k <= 18; k++) {
          const q = k + i * 23 + j * 61;
          const u = (q * 0.7548777) % 1, v = (q * 0.5698403) % 1;
          const r = k % 6 === 0 ? 0.036 : (k % 3 === 0 ? 0.025 : 0.016);
          const a = a0 + 0.05 + u * (a1 - a0 - 0.1), y = y0 + 0.05 + v * (y1 - y0 - 0.1);
          cuad(punto(cara, a - r, y, s), punto(cara, a, y - r, s), punto(cara, a + r, y, s), punto(cara, a, y + r, s), 'liso', 0x100d0f);
        }
      }
    }
  };
  revestir('frente', X1, 12, [[1, 5, 9], [3, 7, 11], [1, 5]]);
  revestir('der', ZB, 14, [[1, 3, 7, 11], [5, 9, 13], [1, 7, 11]]);

  // ---------- Glazed rooftop storey ----------
  const gy0 = Y2 + 0.14;
  const wf = 10.88 / 11;
  for (let i = 0; i < 11; i++) {
    const a0 = 0.05 + i * wf, a1 = a0 + wf;
    if (i < 5) {
      ventana('frente', a0, a1, gy0, gy0 + 0.95, 0.12, {vidrio: i < 3 ? 0x15171a : 0x35422c, marco: MARCO, grosor: 0.05});
      ventana('frente', a0, a1, gy0 + 0.95, Y3, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.05});
    } else {
      ventana('frente', a0, a1, gy0, Y3, 0.12, {vidrio: VID, marco: MARCO, grosor: 0.05});
    }
  }
  caja(0.05, 10.93, 11.52, 11.57, 0.05, 0.13, 'metal', MARCO);
  const wd = ZB / 14;
  for (let i = 0; i < 14; i++) {
    if (i >= 5 && i < 10) continue;
    ventana('der', Math.max(0.12, i * wd), Math.min(ZB - 0.05, (i + 1) * wd), gy0, Y3, 10.93, {vidrio: VID, marco: MARCO, grosor: 0.06});
  }
  // solid wall with the rooftop sign
  caja(10.8, 11.02, Y2 + 0.05, Y3 + 0.17, 5 * wd, 10 * wd, 'liso', 0x343541);
  aviso('der', 5.6, 9.7, 10.35, 11.95, 11.035, 'Rosa Negra', {fondo: 0x343541, tinta: 0xe0c48e});
  aviso('der', 8.3, 9.75, 11.93, 12.17, 11.036, 'ROOFTOP', {fondo: 0x343541, tinta: 0xe0c48e});
  caja(11.0, 11.05, 10.2, 10.24, 6.8, 9.2, 'metal', ORO);
  caja(11.0, 11.05, 10.05, 10.08, 6.6, 8.6, 'metal', ORO);
  // small logo on the front corner glass
  caja(9.65, 10.85, 11.6, 12.2, 0.0, 0.14, 'liso', 0xb9ae94);
  aviso('frente', 9.68, 10.82, 11.63, 12.17, -0.01, 'Rosa Negra', {fondo: 0xc9c0aa, tinta: 0x7b6434});
  // left side and back of the rooftop
  for (let i = 0; i < 6; i++) {
    ventana('izq', 0.2 + i * 1.1, 1.3 + i * 1.1, gy0, Y3, 0.05, {vidrio: VID, marco: MARCO});
  }
  for (let i = 0; i < 5; i++) {
    ventana('fondo', 0.8 + i * 1.9, 2.4 + i * 1.9, 9.9, 11.8, ZB - 0.05, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Dark sloping roof, left ----------
  const rb = Y3 + 0.13, L0 = 12.55, L1 = 13.25, rz0 = -0.2, rz1 = 6.5, rx = 3.8;
  cuad([0, L0 + 0.16, rz0], [rx, L1 + 0.16, rz0], [rx, L1 + 0.16, rz1], [0, L0 + 0.16, rz1], 'metal', 0x3a3b40);
  cuad([0, L0, rz0], [rx, L1, rz0], [rx, L1, rz1], [0, L0, rz1], 'metal', 0x2a2b2f);
  cuad([0, L0, rz0], [rx, L1, rz0], [rx, L1 + 0.16, rz0], [0, L0 + 0.16, rz0], 'metal', NEGRO);
  cuad([0, L0, rz1], [rx, L1, rz1], [rx, L1 + 0.16, rz1], [0, L0 + 0.16, rz1], 'metal', NEGRO);
  cuad([0, L0, rz0], [0, L0, rz1], [0, L0 + 0.16, rz1], [0, L0 + 0.16, rz0], 'metal', NEGRO);
  cuad([rx, rb, 0.15], [rx, rb, rz1], [rx, L1 + 0.16, rz1], [rx, L1 + 0.16, 0.15], 'liso', 0x2a2b2f);
  cuad([0.02, rb, 0.15], [rx, rb, 0.15], [rx, L1 + 0.02, 0.15], [0.02, L0 + 0.02, 0.15], 'liso', 0x2a2b2f);
  cuad([0.02, rb, rz1 - 0.1], [rx, rb, rz1 - 0.1], [rx, L1 + 0.02, rz1 - 0.1], [0.02, L0 + 0.02, rz1 - 0.1], 'liso', 0x2a2b2f);

  // ---------- Upper glass crown, set back ----------
  const cx0 = 3.85, cx1 = 9.7, cz0 = 1.5, cz1 = 9.2, ch0 = 14.3, ch1 = 13.35;
  const alt = x => ch0 + (ch1 - ch0) * (x - cx0) / (cx1 - cx0);
  for (const z of [cz0, cz1]) {
    cuad([cx0, rb, z], [cx1, rb, z], [cx1, ch1, z], [cx0, ch0, z], 'vidrio', 0x93a5ab);
    cuad([cx0, ch0 - 0.1, z - 0.04], [cx1, ch1 - 0.1, z - 0.04], [cx1, ch1 + 0.02, z - 0.04], [cx0, ch0 + 0.02, z - 0.04], 'metal', MARCO);
    cuad([cx0, ch0 - 0.1, z + 0.04], [cx1, ch1 - 0.1, z + 0.04], [cx1, ch1 + 0.02, z + 0.04], [cx0, ch0 + 0.02, z + 0.04], 'metal', MARCO);
    for (let i = 0; i <= 6; i++) {
      const x = cx0 + 0.03 + (cx1 - cx0 - 0.06) * i / 6;
      caja(x - 0.03, x + 0.03, rb, alt(x), z - 0.04, z + 0.04, 'metal', MARCO);
    }
    caja(cx0, cx1, 13.0, 13.04, z - 0.03, z + 0.03, 'metal', MARCO);
  }
  cuad([cx0, rb, cz0], [cx0, rb, cz1], [cx0, ch0, cz1], [cx0, ch0, cz0], 'vidrio', 0x93a5ab);
  cuad([cx1, rb, cz0], [cx1, rb, cz1], [cx1, ch1, cz1], [cx1, ch1, cz0], 'vidrio', 0x93a5ab);
  cuad([cx0, ch0, cz0], [cx1, ch1, cz0], [cx1, ch1, cz1], [cx0, ch0, cz1], 'vidrio', 0x8799a0);
  for (let i = 0; i <= 7; i++) {
    const z = cz0 + (cz1 - cz0) * i / 7;
    caja(cx0 - 0.03, cx0 + 0.03, rb, ch0, z - 0.03, z + 0.03, 'metal', MARCO);
    caja(cx1 - 0.03, cx1 + 0.03, rb, ch1, z - 0.03, z + 0.03, 'metal', MARCO);
    cuad([cx0, ch0 + 0.03, z - 0.03], [cx1, ch1 + 0.03, z - 0.03], [cx1, ch1 + 0.03, z + 0.03], [cx0, ch0 + 0.03, z + 0.03], 'metal', MARCO);
  }

  // ---------- VITORIA signs ----------
  caja(X1, 11.25, 8.28, 9.2, 5.35, 10.1, 'metal', 0x4b4336);
  aviso('der', 5.42, 10.03, 8.35, 9.13, 11.26, 'VITORIA', {fondo: 0x3a342c, tinta: 0xd0ab68});
  caja(11.1, 11.24, 9.2, 9.26, 7.5, 7.95, 'metal', ORO);
  for (let i = 0; i < 4; i++) caja(11.14, 11.2, 9.25, 9.4, 7.5 + i * 0.13, 7.56 + i * 0.13, 'metal', ORO);
  caja(9.4, 10.95, 8.28, 9.15, -0.28, 0.02, 'metal', 0x4b4336);
  aviso('frente', 9.47, 10.88, 8.35, 9.08, -0.29, 'VITORIA', {fondo: 0x3a342c, tinta: 0xd0ab68});

  // ---------- Ground floor, main facade ----------
  pano('frente', 5.4, 10.5, PISO, Y1, 0.785, 'ladrillo', AZUL);
  caja(6.1, 9.4, 2.65, 3.42, 0.68, 0.8, 'liso', 0x1d1d22);
  ventana('frente', 6.6, 8.0, PISO + 0.1, 2.62, 0.78, {vidrio: 0xa9b6b8, marco: 0x202026, grosor: 0.12, nx: 4, ny: 5});
  caja(10.1, 10.75, PISO - 0.1, Y1, 0.6, 1.2, 'liso', BLANCO);
  // studded portal
  const pz = 0.2;
  caja(1.8, 2.3, PISO - 0.1, 3.45, pz, 0.8, 'metal', 0x232327);
  caja(4.75, 5.4, PISO - 0.1, 3.45, pz, 0.8, 'metal', 0x232327);
  caja(1.8, 5.4, 2.85, 3.45, pz - 0.03, 0.8, 'metal', 0x27272b);
  caja(3.45, 3.6, PISO - 0.1, 2.9, pz, 0.8, 'metal', 0x232327);
  pano('frente', 2.3, 4.75, PISO, 2.85, 0.78, 'liso', 0x0c0c0e);
  aviso('frente', 2.4, 4.7, 2.95, 3.33, pz - 0.045, 'VITORIA', {fondo: 0x27272b, tinta: 0xb7a37c});
  for (let i = 0; i < 13; i++) {
    const x = 1.9 + i * 0.28;
    pano('frente', x, x + 0.04, 3.37, 3.41, pz - 0.04, 'metal', 0x7b7b80);
    pano('frente', x, x + 0.04, 2.88, 2.92, pz - 0.04, 'metal', 0x7b7b80);
  }
  for (let i = 0; i < 8; i++) for (const x of [1.86, 2.2, 4.82, 5.3]) {
    pano('frente', x, x + 0.04, 0.65 + i * 0.27, 0.69 + i * 0.27, pz - 0.01, 'metal', 0x7b7b80);
  }
  // hanging logo boxes
  caja(0.02, 0.75, 2.88, Y1, -0.1, 0.8, 'metal', NEGRO);
  aviso('frente', 0.06, 0.71, 2.93, 3.42, -0.11, 'Rosa Negra', {fondo: 0x141416, tinta: 0xd8b46a});
  caja(5.42, 5.75, 2.85, Y1, 0.0, 0.8, 'metal', NEGRO);
  aviso('frente', 5.45, 5.72, 2.95, 3.4, -0.01, 'V', {fondo: 0x141416, tinta: 0xd8b46a});

  // ornamental gates
  const reja = (x0, x1, y0, y1, z, adorno) => {
    caja(x0, x0 + 0.06, y0, y1, z - 0.03, z + 0.03, 'metal', NEGRO);
    caja(x1 - 0.06, x1, y0, y1, z - 0.03, z + 0.03, 'metal', NEGRO);
    caja(x0, x1, y0 + 0.05, y0 + 0.1, z - 0.02, z + 0.02, 'metal', NEGRO);
    caja(x0, x1, y1 - 0.12, y1 - 0.07, z - 0.02, z + 0.02, 'metal', NEGRO);
    const n = Math.round((x1 - x0) / 0.14);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      const h = adorno ? y1 + 0.22 * Math.sin(Math.PI * i / n) : y1;
      caja(x - 0.012, x + 0.012, y0 + 0.05, h, z - 0.012, z + 0.012, 'metal', NEGRO);
      if (adorno) {
        cuad([x - 0.03, h, z - 0.015], [x, h - 0.05, z - 0.015], [x + 0.03, h, z - 0.015], [x, h + 0.13, z - 0.015], 'metal', ORO);
        cuad([x - 0.06, y0 + 0.92, z - 0.025], [x, y0 + 0.82, z - 0.025], [x + 0.06, y0 + 0.92, z - 0.025], [x, y0 + 1.02, z - 0.025], 'metal', ORO);
        pano('frente', x - 0.02, x + 0.02, y0 + 1.4, y0 + 1.52, z - 0.02, 'metal', ORO);
      }
    }
    if (adorno) {
      caja(x0, x1, y0 + 0.76, y0 + 0.8, z - 0.02, z + 0.02, 'metal', NEGRO);
      caja(x0, x1, y0 + 1.04, y0 + 1.08, z - 0.02, z + 0.02, 'metal', NEGRO);
    }
  };
  reja(0.1, 1.8, PISO, 2.5, 0.3, true);
  reja(3.6, 4.75, PISO, 2.45, 0.26, true);

  // ---------- Ground floor, side facade ----------
  pano('der', 0.8, ZB, PISO - 0.1, Y1, 10.515, 'liso', BLANCO);
  caja(10.45, 10.8, 2.72, Y1, 0.8, 8.0, 'liso', BLANCO);
  caja(10.45, 11.08, 2.5, Y1 - 0.03, 8.0, ZB, 'liso', 0xeff0f3);
  caja(11.05, 11.13, 3.38, Y1 - 0.02, 8.0, 11.3, 'liso', 0xd5d6da);
  const cortina = (z0, z1, y1) => {
    pano('der', z0, z1, PISO, y1, 10.53, 'metal', 0x25252a);
    for (let y = PISO + 0.12; y < y1 - 0.05; y += 0.14) pano('der', z0, z1, y, y + 0.025, 10.54, 'metal', 0x3b3b42);
    caja(10.5, 10.58, PISO, y1, z0 - 0.06, z0, 'liso', 0xd2d3d7);
    caja(10.5, 10.58, PISO, y1, z1, z1 + 0.06, 'liso', 0xd2d3d7);
  };
  cortina(1.3, 4.2, 2.6);
  cortina(4.75, 6.75, 2.6);
  cortina(8.5, 10.6, 2.5);
  cortina(12.1, 13.8, 2.5);
  aviso('der', 8.1, 8.45, 2.6, 2.75, 11.09, 'VITORIA', {fondo: 0xa8674a, tinta: 0xf0dcc0});

  // ---------- Raised terrace, steps and planters ----------
  const PF = -1.2, SX = 14.24, BASE = 0xb9b8b2, SUELO = 0xb5b4ae;
  caja(0, 11, 0, PISO, -0.6, 0.85, 'concreto', SUELO);
  caja(10.45, 11.05, 0, PISO, 0.8, ZB, 'concreto', SUELO);
  caja(11, SX, 0, PISO, 3.5, 11.28, 'concreto', SUELO);
  for (const t of [[0, 1.4], [2.7, 4.1], [5.7, 11]]) caja(t[0], t[1], 0, PISO, PF, -0.6, 'concreto', SUELO);
  cuad([11, PISO, PF], [12.35, PISO, 0.72], [SX, PISO, 3.5], [11, PISO, 3.5], 'concreto', SUELO);
  for (const t of [[1.4, 2.7], [4.1, 5.7]]) {
    caja(t[0], t[1], 0, 0.17, PF, -0.6, 'concreto', 0xb87d6c);
    caja(t[0], t[1], 0.17, 0.33, -0.9, -0.6, 'concreto', 0xb87d6c);
    for (let i = 0; i < 6; i++) {
      const w = (t[1] - t[0]) / 6, x = t[0] + w * (i + 0.5);
      cuad([x - 0.08, 0.085, PF - 0.01], [x, 0.02, PF - 0.01], [x + 0.08, 0.085, PF - 0.01], [x, 0.15, PF - 0.01], 'liso', 0xe6cbbd);
      cuad([x - 0.08, 0.25, -0.91], [x, 0.18, -0.91], [x + 0.08, 0.25, -0.91], [x, 0.32, -0.91], 'liso', 0xe6cbbd);
    }
    reja(t[0], t[1], 0.15, 1.6, PF + 0.05, false);
  }

  const jardinera = (x0, z0, x1, z1) => {
    const dx = x1 - x0, dz = z1 - z0, L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, ox = uz, oz = -ux; // outward normal
    const P = (s, y, o) => [x0 + ux * s + ox * o, y, z0 + uz * s + oz * o];
    const TOP = 1.12, T = -0.38;
    cuad(P(0, 0, 0), P(L, 0, 0), P(L, PISO, 0), P(0, PISO, 0), 'liso', BASE);
    const n = Math.max(1, Math.round(L / 0.24)), w = L / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      const s = (i + 0.5) * w, y = 0.12 + j * 0.24;
      cuad(P(s - w * 0.42, y, 0.012), P(s, y - 0.1, 0.012), P(s + w * 0.42, y, 0.012), P(s, y + 0.1, 0.012), 'liso', 0x55565a);
    }
    cuad(P(0, PISO, 0.02), P(L, PISO, 0.02), P(L, TOP, 0.02), P(0, TOP, 0.02), 'metal', NEGRO);
    cuad(P(0, PISO, T), P(L, PISO, T), P(L, TOP, T), P(0, TOP, T), 'metal', NEGRO);
    cuad(P(0, PISO, 0.02), P(0, PISO, T), P(0, TOP, T), P(0, TOP, 0.02), 'metal', NEGRO);
    cuad(P(L, PISO, 0.02), P(L, PISO, T), P(L, TOP, T), P(L, TOP, 0.02), 'metal', NEGRO);
    cuad(P(0, TOP - 0.04, 0.02), P(L, TOP - 0.04, 0.02), P(L, TOP - 0.04, T), P(0, TOP - 0.04, T), 'liso', 0x3e3a2c);
    const r = Math.max(2, Math.round(L / 0.4));
    for (let i = 0; i < r; i++) for (const y of [0.58, 1.02]) {
      const s = (i + 0.5) * L / r;
      cuad(P(s - 0.025, y, 0.03), P(s, y - 0.025, 0.03), P(s + 0.025, y, 0.03), P(s, y + 0.025, 0.03), 'metal', 0x77777c);
    }
    // glass screen
    cuad(P(0, TOP - 0.04, -0.03), P(L, TOP - 0.04, -0.03), P(L, 1.8, -0.03), P(0, 1.8, -0.03), 'vidrio', 0x7f8c8a);
    cuad(P(0, 1.78, -0.01), P(L, 1.78, -0.01), P(L, 1.82, -0.01), P(0, 1.82, -0.01), 'metal', NEGRO);
    const m = Math.max(1, Math.round(L / 1.6));
    for (let i = 0; i <= m; i++) {
      const s = 0.03 + (L - 0.06) * i / m;
      cuad(P(s - 0.025, TOP - 0.06, -0.01), P(s + 0.025, TOP - 0.06, -0.01), P(s + 0.025, 1.82, -0.01), P(s - 0.025, 1.82, -0.01), 'metal', NEGRO);
    }
  };
  jardinera(0.03, PF, 1.4, PF);
  jardinera(2.7, PF, 4.1, PF);
  jardinera(5.7, PF, 11, PF);
  jardinera(11, PF, 12.35, 0.72);
  jardinera(12.35, 0.72, SX, 3.5);
  jardinera(SX, 3.5, SX, 11.26);
  jardinera(SX, 11.26, 11.1, 11.26);

  // ---------- Back facade (inferred) ----------
  for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) {
    ventana('fondo', 1.2 + i * 2.4, 2.6 + i * 2.4, 4.4 + j * 2.6, 5.8 + j * 2.6, ZB, {vidrio: 0x66747c, marco: MARCO, nx: 2});
  }
  caja(4.6, 5.7, 0, 2.3, ZB - 0.02, ZB + 0.05, 'metal', 0x3a3b40);

  // ---------- Rooftop equipment ----------
  caja(1.2, 2.8, Y3 + 0.1, 13.3, 10.6, 12.2, 'metal', 0x8b8e92);
  caja(6.5, 8.6, Y3 + 0.1, 13.5, 11.0, 13.2, 'concreto', 0x4b4c50);
}
