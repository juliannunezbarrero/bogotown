export const medidas = { ancho: 38.8, fondo: 49.5, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x86503c, OSC = 0x643b2e, CLA = 0x96604a, PIEDRA = 0xb3a386, PIEDRA2 = 0x9c8c70;
  const MARCO = 0xc4c4ba, VID = 0x3b474e, TEJA = 0xa9aaa5, JUNTA = 0x7d7f7b, ALERO = 0x4c5148;
  const PI = Math.PI;

  // ---------- helpers ----------
  const P = (c, u, y, p, o) =>
    c === 'frente' ? [u, y, p - o] : c === 'fondo' ? [u, y, p + o] : c === 'izq' ? [p - o, y, u] : [p + o, y, u];

  const disco = (c, u, y, r, p, o, mat, col, n, w) => {
    const q = (i) => P(c, u + r * Math.cos(w * i / n), y + r * Math.sin(w * i / n), p, o);
    for (let i = 0; i < n; i += 2) cuad(P(c, u, y, p, o), q(i), q(i + 1), q(i + 2), mat, col);
  };
  const anillo = (c, u, y, r0, r1, p, o, mat, col, n, w) => {
    const q = (r, i) => P(c, u + r * Math.cos(w * i / n), y + r * Math.sin(w * i / n), p, o);
    for (let i = 0; i < n; i++) cuad(q(r0, i), q(r1, i), q(r1, i + 1), q(r0, i + 1), mat, col);
  };
  const resalte = (c, a0, a1, y0, y1, p, s, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - s, p, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + s, mat, col);
    else if (c === 'izq') caja(p - s, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + s, y0, y1, a0, a1, mat, col);
  };
  const ventArco = (c, u, y0, ys, r, p) => {
    ventana(c, u - r, u + r, y0, ys, p, { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 2, ny: 2 });
    disco(c, u, ys, r, p, 0.03, 'vidrio', VID, 6, PI);
    anillo(c, u, ys, r - 0.08, r, p, 0.06, 'liso', MARCO, 6, PI);
    anillo(c, u, ys, r, r + 0.2, p, 0.04, 'ladrillo', OSC, 6, PI);
    resalte(c, u - 0.03, u + 0.03, ys, ys + r - 0.05, p, 0.06, 'liso', MARCO);
    resalte(c, u - r - 0.1, u + r + 0.1, y0 - 0.12, y0, p, 0.1, 'ladrillo', OSC);
  };
  const ventRect = (c, u, y0, y1, r, p) => {
    ventana(c, u - r, u + r, y0, y1, p, { vidrio: VID, marco: MARCO, nx: 2, ny: 3 });
    resalte(c, u - r - 0.1, u + r + 0.1, y0 - 0.12, y0, p, 0.1, 'ladrillo', OSC);
  };
  // one three-storey bay of the residence
  const eje = (c, u, p, friso) => {
    ventArco(c, u, 7.95, 8.95, 0.52, p);
    ventRect(c, u, 5.0, 6.35, 0.55, p);
    ventRect(c, u, 1.4, 2.9, 0.55, p);
    if (friso) {
      resalte(c, u - 1.0, u + 1.0, 6.85, 7.0, p, 0.12, 'ladrillo', OSC);
      for (let k = 0; k < 5; k++) {
        const a = u - 1.0 + k * 0.46;
        resalte(c, a, a + 0.16, 6.58, 6.85, p, 0.1, 'ladrillo', OSC);
      }
    }
  };

  // ---------- church: shell ----------
  const X0 = 2.85, X1 = 14.75, CX = 9.0, R = 2.05, R2 = 1.65, CY = 5.45, H = 12.0, ZF = 23.2;
  const G0 = 5.4, G1 = 12.6, ZP = -0.25;
  caja(X0, X1, 0, 11.5, 0.6, ZF, 'ladrillo', LAD);
  techo(X0, X1, 0.6, ZF, 11.52, 'concreto', 0x77756f);
  caja(X0, X0 + 0.35, 11.5, H, 0.6, ZF, 'ladrillo', LAD);
  caja(X1 - 0.35, X1, 11.5, H, 0.6, ZF, 'ladrillo', LAD);
  caja(X0, X1, 11.5, H, ZF - 0.35, ZF, 'ladrillo', LAD);
  // front layer, open at the portal arch
  caja(X0, CX - R, 0, H, 0, 0.6, 'ladrillo', LAD);
  caja(CX + R, X1, 0, H, 0, 0.6, 'ladrillo', LAD);
  caja(CX - R, CX + R, CY + R, H, 0, 0.6, 'ladrillo', LAD);
  // coping
  caja(X0 - 0.05, X1 + 0.05, H, H + 0.1, -0.06, 0.6, 'concreto', 0x4b3f39);
  caja(X0 - 0.05, X0 + 0.38, H, H + 0.1, 0.6, ZF, 'concreto', 0x4b3f39);
  caja(X1 - 0.38, X1 + 0.05, H, H + 0.1, 0.6, ZF, 'concreto', 0x4b3f39);
  caja(X0, X1, H, H + 0.1, ZF - 0.38, ZF, 'concreto', 0x4b3f39);

  // ---------- church: projecting gabled frontispiece ----------
  caja(G0, CX - R, 0, 8.05, ZP, 0, 'ladrillo', LAD);
  caja(CX + R, G1, 0, 8.05, ZP, 0, 'ladrillo', LAD);
  caja(CX - R, CX + R, CY + R, 8.05, ZP, 0, 'ladrillo', LAD);
  const perfil = [[G0, 8.2], [6.3, 8.35], [CX, 9.8], [11.7, 8.35], [G1, 8.2]];
  for (let i = 0; i < 4; i++) {
    const a = perfil[i], b = perfil[i + 1];
    cuad([a[0], 8.05, ZP], [b[0], 8.05, ZP], [b[0], b[1], ZP], [a[0], a[1], ZP], 'ladrillo', LAD);
  }
  const moldura = (dy, alto, z, col) => {
    for (let i = 0; i < 4; i++) {
      const a = perfil[i], b = perfil[i + 1];
      const xa = i === 0 ? a[0] - 0.12 : a[0], xb = i === 3 ? b[0] + 0.12 : b[0];
      const ya = a[1] + dy, yb = b[1] + dy;
      cuad([xa, ya, z], [xb, yb, z], [xb, yb + alto, z], [xa, ya + alto, z], 'ladrillo', col);
      cuad([xa, ya + alto, z], [xb, yb + alto, z], [xb, yb + alto, 0], [xa, ya + alto, 0], 'ladrillo', col);
      cuad([xa, ya, z], [xb, yb, z], [xb, yb, 0], [xa, ya, 0], 'ladrillo', col);
      if (i === 0) cuad([xa, ya, z], [xa, ya, 0], [xa, ya + alto, 0], [xa, ya + alto, z], 'ladrillo', col);
      if (i === 3) cuad([xb, yb, z], [xb, yb, 0], [xb, yb + alto, 0], [xb, yb + alto, z], 'ladrillo', col);
    }
  };
  moldura(-0.22, 0.2, -0.36, OSC);
  moldura(-0.02, 0.17, -0.5, 0x573227);

  // ---------- church: recessed portal arch ----------
  const N = 16;
  for (let i = 0; i < N; i++) {
    const t0 = PI * i / N, t1 = PI * (i + 1) / N;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    // spandrel
    cuad([CX + R * c0, CY + R * s0, ZP], [CX + R * c0, CY + R, ZP], [CX + R * c1, CY + R, ZP], [CX + R * c1, CY + R * s1, ZP], 'ladrillo', LAD);
    // outer and inner soffits
    cuad([CX + R * c0, CY + R * s0, ZP], [CX + R * c1, CY + R * s1, ZP], [CX + R * c1, CY + R * s1, 0.15], [CX + R * c0, CY + R * s0, 0.15], 'ladrillo', OSC);
    cuad([CX + R2 * c0, CY + R2 * s0, 0.15], [CX + R2 * c1, CY + R2 * s1, 0.15], [CX + R2 * c1, CY + R2 * s1, 0.6], [CX + R2 * c0, CY + R2 * s0, 0.6], 'ladrillo', OSC);
  }
  anillo('frente', CX, CY, R2, R, 0.15, 0, 'ladrillo', 0x74432f, N, PI);
  anillo('frente', CX, CY, R, R + 0.26, ZP, 0.03, 'ladrillo', OSC, N, PI);
  caja(CX - R, CX - R2, 0, CY, 0.15, 0.6, 'ladrillo', 0x74432f);
  caja(CX + R2, CX + R, 0, CY, 0.15, 0.6, 'ladrillo', 0x74432f);
  // radiating brick tympanum
  for (let i = 0; i < 22; i++) {
    const t0 = PI * i / 22, t1 = PI * (i + 1) / 22;
    const q = (r, t) => [CX + r * Math.cos(t), CY + r * Math.sin(t), 0.57];
    cuad(q(0.5, t0), q(R2, t0), q(R2, t1), q(0.5, t1), 'ladrillo', i % 2 ? CLA : OSC);
  }

  // ---------- stone doorway ----------
  caja(7.3, 10.7, 0, 0.15, -0.45, 0.6, 'concreto', PIEDRA2);
  caja(7.5, 7.95, 0.15, 3.25, 0.02, 0.6, 'concreto', PIEDRA);
  caja(10.05, 10.5, 0.15, 3.25, 0.02, 0.6, 'concreto', PIEDRA);
  caja(7.62, 7.83, 0.6, 3.1, -0.04, 0.02, 'concreto', PIEDRA2);
  caja(10.17, 10.38, 0.6, 3.1, -0.04, 0.02, 'concreto', PIEDRA2);
  caja(7.5, 10.5, 3.25, 3.7, 0.02, 0.6, 'concreto', PIEDRA);
  caja(7.42, 10.58, 3.7, 3.82, -0.1, 0.6, 'concreto', PIEDRA2);
  caja(7.36, 10.64, 3.82, 4.0, -0.22, 0.6, 'concreto', PIEDRA);
  caja(8.85, 9.15, 3.3, 3.65, -0.05, 0.02, 'concreto', PIEDRA2);
  // scrolls at the foot of the jambs
  for (const s of [-1, 1]) {
    const u = CX + s * 1.62;
    caja(u - 0.2, u + 0.2, 0.15, 0.55, -0.12, 0.3, 'concreto', PIEDRA);
    disco('frente', u, 0.55, 0.2, -0.12, 0, 'concreto', PIEDRA, 6, PI);
    disco('frente', u, 0.42, 0.13, -0.12, 0.02, 'concreto', PIEDRA2, 8, 2 * PI);
    cuad([u - 0.13, 0.55, 0], [u + 0.13, 0.55, 0], [CX + s * 1.5 + 0.06, 1.35, 0], [CX + s * 1.5 - 0.06, 1.35, 0], 'concreto', PIEDRA);
  }
  // door leaves: dark wood with small glazed panels
  caja(7.95, 10.05, 0.15, 3.25, 0.4, 0.6, 'liso', 0x33211a);
  for (let h = 0; h < 2; h++) {
    const a = 8.0 + h * 1.02;
    ventana('frente', a, a + 0.98, 0.75, 3.2, 0.4, { vidrio: 0x2a2523, marco: 0x432b20, grosor: 0.08, saliente: 0.05, nx: 3, ny: 5 });
    caja(a + 0.1, a + 0.88, 0.25, 0.65, 0.35, 0.4, 'liso', 0x432b20);
  }
  // crowning aedicule with volutes
  caja(8.45, 9.55, 4.0, 4.9, 0.2, 0.6, 'concreto', PIEDRA);
  caja(8.38, 9.62, 4.85, 4.95, 0.12, 0.6, 'concreto', PIEDRA2);
  disco('frente', CX, 4.95, 0.58, 0.2, 0, 'concreto', PIEDRA, 8, PI);
  anillo('frente', CX, 4.95, 0.46, 0.62, 0.12, 0, 'concreto', PIEDRA2, 8, PI);
  for (let i = 0; i < 8; i++) {
    const a = PI * i / 8, b = PI * (i + 1) / 8, r = 0.62;
    cuad([CX + r * Math.cos(a), 4.95 + r * Math.sin(a), 0.12], [CX + r * Math.cos(b), 4.95 + r * Math.sin(b), 0.12],
      [CX + r * Math.cos(b), 4.95 + r * Math.sin(b), 0.6], [CX + r * Math.cos(a), 4.95 + r * Math.sin(a), 0.6], 'concreto', PIEDRA);
  }
  disco('frente', CX, 4.45, 0.3, 0.2, 0.03, 'concreto', PIEDRA2, 8, 2 * PI);
  for (const s of [-1, 1]) {
    cuad([CX + s * 0.8, 4.25, 0.3], [CX + s * 1.3, 4.0, 0.3], [CX + s * 0.55, 4.0, 0.3], [CX + s * 0.55, 4.75, 0.3], 'concreto', PIEDRA);
    disco('frente', CX + s * 1.12, 4.17, 0.17, 0.3, 0.03, 'concreto', PIEDRA2, 8, 2 * PI);
  }

  // ---------- front side bays: string course, grilled windows ----------
  for (const [a, b] of [[X0, G0], [G1, X1]]) {
    caja(a, b, 3.0, 3.12, -0.08, 0, 'ladrillo', OSC);
    caja(a, b, 3.12, 3.25, -0.14, 0, 'ladrillo', 0x573227);
  }
  for (const [a, b] of [[4.05, 4.95], [13.15, 14.05]]) {
    ventana('frente', a, b, 1.15, 2.5, 0, { vidrio: 0x2c3134, marco: 0xa9a7a0, grosor: 0.05, saliente: 0.09, nx: 5, ny: 5 });
    caja(a - 0.08, b + 0.08, 1.03, 1.15, -0.1, 0, 'ladrillo', OSC);
    caja(a - 0.08, b + 0.08, 2.5, 2.72, -0.04, 0, 'ladrillo', OSC);
  }

  // ---------- church flanks ----------
  const arcoLateral = (c, u, p) => {
    const r = 1.6, ys = 8.05;
    pano(c, u - r, u + r, 4.6, ys, p + (c === 'izq' ? -0.015 : 0.015), 'ladrillo', 0x74432f);
    disco(c, u, ys, r, p, 0.015, 'ladrillo', 0x74432f, 12, PI);
    anillo(c, u, ys, r - 0.12, r + 0.12, p, 0.08, 'ladrillo', OSC, 12, PI);
    resalte(c, u - r - 0.12, u - r + 0.12, 4.6, ys, p, 0.08, 'ladrillo', LAD);
    resalte(c, u + r - 0.12, u + r + 0.12, 4.6, ys, p, 0.08, 'ladrillo', LAD);
    for (const s of [-1, 1]) {
      const v = u + s * 0.68;
      ventana(c, v - 0.48, v + 0.48, 6.7, ys, p, { vidrio: VID, marco: 0x5a5148, nx: 2, ny: 3 });
      disco(c, v, ys, 0.48, p, 0.04, 'vidrio', VID, 6, PI);
      anillo(c, v, ys, 0.46, 0.62, p, 0.07, 'ladrillo', OSC, 6, PI);
      ventana(c, v - 0.48, v + 0.48, 4.85, 6.1, p, { vidrio: VID, marco: 0x5a5148, nx: 2, ny: 2 });
    }
    resalte(c, u - 0.1, u + 0.1, 6.6, ys, p, 0.12, 'concreto', PIEDRA2);
    disco(c, u, 9.02, 0.3, p, 0.04, 'vidrio', VID, 8, 2 * PI);
    anillo(c, u, 9.02, 0.28, 0.42, p, 0.07, 'ladrillo', OSC, 8, 2 * PI);
    resalte(c, u - r, u + r, 6.35, 6.5, p, 0.09, 'ladrillo', OSC);
  };
  const flanco = (c, p, centros) => {
    resalte(c, 0, 0.6, 0, H, p, 0.06, 'ladrillo', LAD);
    for (let k = 0; k < 3; k++) {
      const a = 1.05 + k * 0.55;
      pano(c, a, a + 0.24, 4.9, 8.9, p + (c === 'izq' ? -0.02 : 0.02), 'ladrillo', 0x3f261e);
      resalte(c, a + 0.24, a + 0.55, 4.9, 8.9, p, 0.06, 'ladrillo', LAD);
    }
    for (const u of centros) arcoLateral(c, u, p);
  };
  flanco('der', X1, [5.5, 9.8]);
  flanco('izq', X0, [5.5, 9.8, 14.1, 18.4]);
  caja(X0 - 0.08, X0, 3.0, 3.22, 0.6, 22.2, 'ladrillo', OSC);
  caja(X1, X1 + 0.08, 3.0, 3.22, 0.6, 14, 'ladrillo', OSC);

  // ---------- residence: wings around a courtyard ----------
  const E = 10.3;
  const ala = (x0, x1, z0, z1) => caja(x0, x1, 0, E, z0, z1, 'ladrillo', LAD);
  ala(X1, 38.2, 14, 23.2);
  ala(27.7, 36.6, 23.2, 49.2);
  ala(3.05, 27.7, 41, 49.2);
  ala(0.65, 9, 22.9, 41.4);
  // eaves
  const alero = (x0, x1, z0, z1) => caja(x0, x1, E - 0.12, E + 0.06, z0, z1, 'concreto', ALERO);
  alero(X1, 38.42, 13.76, 23.2);
  alero(27.5, 36.82, 23.2, 49.4);
  alero(2.88, 27.7, 40.8, 49.4);
  alero(0.45, 9.2, 22.86, 41.6);

  // low-pitched grey roofs with sheet joints
  const Y = E + 0.06, YR = 11.95;
  const tejadoX = (x0, x1, z0, z1, h0, h1) => {
    const zm = (z0 + z1) / 2;
    for (const z of [z0, z1]) {
      cuad([x0, Y, z], [x1, Y, z], [x1 - h1, YR, zm], [x0 + h0, YR, zm], 'concreto', TEJA);
      for (let x = x0 + h0 + 0.8; x < x1 - h1; x += 1.5)
        cuad([x, Y + 0.03, z], [x + 0.1, Y + 0.03, z], [x + 0.1, YR + 0.03, zm], [x, YR + 0.03, zm], 'concreto', JUNTA);
    }
    if (h0) cuad([x0, Y, zm], [x0, Y, z1], [x0 + h0, YR, zm], [x0, Y, z0], 'concreto', TEJA);
    if (h1) cuad([x1, Y, zm], [x1, Y, z1], [x1 - h1, YR, zm], [x1, Y, z0], 'concreto', TEJA);
    caja(x0 + h0, x1 - h1, YR - 0.06, YR + 0.06, zm - 0.12, zm + 0.12, 'concreto', JUNTA);
  };
  const tejadoZ = (x0, x1, z0, z1, h0, h1) => {
    const xm = (x0 + x1) / 2;
    for (const x of [x0, x1]) {
      cuad([x, Y, z0], [x, Y, z1], [xm, YR, z1 - h1], [xm, YR, z0 + h0], 'concreto', TEJA);
      for (let z = z0 + h0 + 0.8; z < z1 - h1; z += 1.5)
        cuad([x, Y + 0.03, z], [x, Y + 0.03, z + 0.1], [xm, YR + 0.03, z + 0.1], [xm, YR + 0.03, z], 'concreto', JUNTA);
    }
    if (h0) cuad([xm, Y, z0], [x1, Y, z0], [xm, YR, z0 + h0], [x0, Y, z0], 'concreto', TEJA);
    if (h1) cuad([xm, Y, z1], [x1, Y, z1], [xm, YR, z1 - h1], [x0, Y, z1], 'concreto', TEJA);
    caja(xm - 0.12, xm + 0.12, YR - 0.06, YR + 0.06, z0 + h0, z1 - h1, 'concreto', JUNTA);
  };
  tejadoX(X1, 38.42, 13.76, 23.2, 0, 3.2);
  tejadoZ(27.5, 36.82, 18.5, 49.4, 0, 3.2);
  tejadoX(2.88, 32.1, 40.8, 49.4, 3.2, 0);
  tejadoZ(0.45, 9.2, 22.86, 41.6, 3, 3);

  // street front of the residence: seven bays, last one closer
  for (const u of [16.2, 19.7, 23.3, 26.9, 30.5, 34.0, 36.7]) eje('frente', u, 14, true);
  for (let x = 15.0; x < 38.0; x += 0.5) caja(x, x + 0.2, 9.95, 10.18, 13.86, 14, 'ladrillo', OSC);
  caja(X1, 38.2, 3.75, 3.95, 13.9, 14, 'ladrillo', OSC);
  caja(X1, 38.2, 0, 0.6, 13.9, 14, 'concreto', 0x6d5a4e);
  // pilasters
  caja(35.2, 35.6, 0, 10.18, 13.85, 14, 'ladrillo', LAD);
  caja(37.8, 38.32, 0, 10.18, 13.85, 14.5, 'ladrillo', LAD);
  caja(38.2, 38.32, 0, 10.18, 17.0, 17.4, 'ladrillo', LAD);
  caja(38.2, 38.32, 0, 10.18, 22.7, 23.2, 'ladrillo', LAD);
  // downpipes
  caja(15.0, 15.12, 0, 10.2, 13.86, 14, 'metal', 0x55504a);
  caja(28.65, 28.77, 0, 10.2, 13.86, 14, 'metal', 0x55504a);

  // right flank along the parking lane
  for (const u of [15.8, 18.9, 21.3]) eje('der', u, 38.2, true);
  for (let k = 0; k < 8; k++) eje('der', 25.1 + k * 3.15, 36.6, true);
  for (let k = 0; k < 4; k++) caja(36.6, 36.72, 0, 10.18, 26.5 + k * 6.3, 26.85 + k * 6.3, 'ladrillo', LAD);
  caja(36.6, 36.7, 3.75, 3.95, 23.2, 49.2, 'ladrillo', OSC);
  caja(38.2, 38.3, 3.75, 3.95, 14, 23.2, 'ladrillo', OSC);

  // left flank and back
  for (let k = 0; k < 5; k++) eje('izq', 25 + k * 3.55, 0.65, false);
  for (const u of [43.4, 46.9]) eje('izq', u, 3.05, false);
  for (let k = 0; k < 9; k++) eje('fondo', 5 + k * 3.7, 49.2, false);
  caja(3.05, 36.6, 3.75, 3.95, 49.2, 49.3, 'ladrillo', OSC);
  caja(0.55, 0.65, 3.75, 3.95, 22.9, 41.4, 'ladrillo', OSC);

  // courtyard faces, simpler
  const patio = (c, u, p) => {
    for (const y of [1.4, 5.0, 8.0])
      ventana(c, u - 0.55, u + 0.55, y, y + 1.35, p, { vidrio: VID, marco: MARCO, nx: 2 });
  };
  for (let k = 0; k < 4; k++) {
    patio('fondo', 16.6 + k * 3.1, 23.2);
    patio('der', 25.5 + k * 4.2, 9);
    patio('izq', 25.5 + k * 4.2, 27.7);
    patio('frente', 11.2 + k * 4.6, 41);
  }
}
