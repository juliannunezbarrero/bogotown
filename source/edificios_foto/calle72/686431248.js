export const medidas = { ancho: 30.8, fondo: 28.4, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9643f, BR2 = 0x95563a, CREMA = 0xd9d4c6, GRIS = 0x8f8b84;
  const V1 = 0x46525c, V2 = 0x5d6a73, V3 = 0xaeb4b3, OSC = 0x24211f, VERDE = 0x2f6b3c, HOJA = 0x4d6b35;
  const PISO = 2.75, Y0 = 5.0, HV = 1.55;

  // ---------- Podium ----------
  caja(0.1, 21.5, 0, 4.7, 1, 21, 'ladrillo', BR);
  caja(26.4, 30.65, 0, 4.7, 1, 21, 'ladrillo', BR);
  caja(21.5, 26.4, 0, 4.7, 7, 21, 'ladrillo', BR2);
  caja(21.5, 26.4, 3.4, 4.7, 1, 7, 'concreto', 0x6d6660);
  caja(0.1, 30.65, 3.4, 4.9, 0, 1, 'ladrillo', BR);
  caja(0.1, 30.65, 4.9, 4.97, 0, 0.3, 'concreto', 0x9c6a50);
  caja(0.15, 4.8, 0, 3.6, 21, 28.2, 'ladrillo', BR2);
  techo(0.2, 4.75, 21.05, 28.15, 3.62, 'concreto', GRIS);
  techo(0.15, 30.6, 1, 20.95, 4.72, 'concreto', 0x99918a);

  // Ground floor piers
  const pil = [[0.1, 0.6], [6.2, 6.7], [11.2, 11.7], [16.4, 16.8], [21, 21.5], [26.4, 27.4], [30.4, 30.65]];
  for (const [a, b] of pil) caja(a, b, 0, 3.4, 0, 1, 'ladrillo', BR);

  // Shop signs
  const rotulo = (a, b, col, txt, tinta) => {
    caja(a, b, 2.7, 3.4, 0.45, 1, 'liso', col);
    aviso('frente', a + 0.1, b - 0.1, 2.75, 3.35, 0.43, txt, { fondo: col, tinta });
  };
  rotulo(0.6, 6.2, 0x8c2a28, 'FRUTERIA BOMBAY', 0xffffff);
  rotulo(6.7, 11.2, 0x201d1e, 'SIARA', 0xf0ece4);
  rotulo(11.7, 16.4, VERDE, 'SERVIENTREGA', 0xffffff);
  rotulo(16.8, 21, VERDE, 'ENTREGA', 0xffffff);

  // Roller shutters
  const cortina = (a, b, y1) => {
    pano('frente', a, b, 0, y1, 0.95, 'metal', 0xa3a8ab);
    for (let y = 0.18; y < y1 - 0.05; y += 0.18)
      pano('frente', a, b, y, y + 0.035, 0.935, 'metal', 0x74797d);
    caja(a, a + 0.07, 0, y1, 0.88, 1, 'metal', 0x6f7376);
    caja(b - 0.07, b, 0, y1, 0.88, 1, 'metal', 0x6f7376);
  };
  ventana('frente', 0.7, 3.7, 0.1, 2.7, 1, { vidrio: 0x343433, marco: 0x55504b, nx: 3 });
  cortina(3.9, 6.1, 2.7);
  ventana('frente', 6.8, 11.1, 0.1, 2.7, 1, { vidrio: 0x33302e, marco: 0x2a2727, nx: 4 });
  ventana('frente', 11.8, 16.3, 0.1, 2.7, 1, { vidrio: 0x52655e, marco: 0xc9ccc8, nx: 4 });
  cortina(16.9, 20.9, 2.7);

  // Recessed vehicle and pedestrian entrance
  pano('frente', 21.5, 26.4, 0, 3.4, 6.97, 'liso', OSC);
  ventana('frente', 22, 24, 0.05, 2.5, 6.95, { vidrio: 0x39424a, marco: 0x55504b, nx: 2 });
  pano('izq', 1.05, 6.9, 0, 3.4, 26.37, 'liso', 0x4a3429);
  ventana('izq', 1.6, 5.2, 1.0, 2.6, 26.36, { vidrio: 0x8a5a35, marco: 0x2b2320, nx: 3 });
  pano('der', 1.05, 6.9, 0, 3.4, 21.53, 'liso', 0x3b332f);

  // Marte corner cafe
  caja(27.4, 30.4, 2.95, 3.4, 0.35, 1, 'liso', 0x2a2422);
  ventana('frente', 27.45, 30.35, 0.1, 2.95, 0.95, { vidrio: 0x3a302c, marco: 0x211d1c, nx: 3 });
  aviso('frente', 28.9, 30.35, 2.97, 3.38, 0.33, 'MARTE', { fondo: 0x2a2422, tinta: 0xffffff });
  aviso('frente', 27.7, 28.7, 1.25, 1.55, 0.85, 'pizza - café', { fondo: 0x3a302c, tinta: 0xffffff });
  // round red logo on the glass
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, b = a + Math.PI / 6;
    const P = (t, r) => [28.2 + r * Math.cos(t), 1.95 + r * Math.sin(t), 0.85];
    cuad(P(a, 0.3), P(b, 0.3), P(a + Math.PI, 0.3), P(b + Math.PI, 0.3), 'liso', 0xc8452f);
  }

  // Podium side openings
  ventana('izq', 23, 24.5, 1.2, 2.4, 0.15, { vidrio: V1, marco: CREMA, nx: 2 });
  ventana('fondo', 1.2, 3.6, 1.1, 2.5, 28.2, { vidrio: V1, marco: CREMA, nx: 3 });
  for (let i = 0; i < 4; i++)
    ventana('fondo', 8 + i * 5.2, 10.4 + i * 5.2, 1.3, 2.8, 21, { vidrio: V1, marco: CREMA, nx: 2 });

  // Left terrace: fence and planters
  caja(0.3, 7.3, 4.7, 5.05, 0.35, 0.8, 'concreto', 0x8a6550);
  baranda('frente', 0.2, 7.6, 4.97, 0.2, { alto: 1.4, color: 0x3a302b, cada: 0.2 });
  for (let i = 0; i < 5; i++)
    caja(0.6 + i * 1.35, 1.5 + i * 1.35, 5.05, 5.45 + (i % 3) * 0.12, 0.4, 0.75, 'liso', HOJA);
  baranda('frente', 27.4, 30.5, 4.97, 0.2, { alto: 0.7, color: 0x3a302b, cada: 0.3 });

  // ---------- Tower ----------
  const TX0 = 7.7, TX1 = 27.2, ZB = 20.5, TECHO = 23.7, PAR = 24.1, ZC = 1.9;
  caja(TX0, TX1, 4.7, TECHO, ZC, ZB, 'ladrillo', BR);
  caja(6.7, TX0, 4.7, TECHO, 8, ZB, 'ladrillo', BR);
  techo(6.75, TX1 - 0.05, 8, ZB - 0.05, TECHO + 0.02, 'concreto', GRIS);
  techo(TX0 + 0.05, TX1 - 0.05, ZC, 8, TECHO + 0.02, 'concreto', GRIS);
  // front end piers
  caja(TX0, 8.9, 4.7, PAR, 1.5, ZC, 'ladrillo', BR);
  caja(26, TX1, 4.7, PAR, 1.5, ZC, 'ladrillo', BR);
  // parapets
  caja(TX0, TX0 + 0.25, TECHO, PAR, ZC, 8, 'ladrillo', BR);
  caja(6.7, 6.95, TECHO, PAR, 8, ZB, 'ladrillo', BR);
  caja(6.95, TX0 + 0.25, TECHO, PAR, 8, 8.25, 'ladrillo', BR);
  caja(TX1 - 0.25, TX1, TECHO, PAR, ZC, ZB, 'ladrillo', BR);
  caja(6.95, TX1 - 0.25, TECHO, PAR, ZB - 0.25, ZB, 'ladrillo', BR);

  // Bowed facade made of flat facets
  const arco = (xa, xb, zE, sag, n) => {
    const r = [];
    for (let i = 0; i <= n; i++) {
      const t = 2 * i / n - 1;
      r.push([xa + (xb - xa) * i / n, zE - sag * (1 - t * t)]);
    }
    return r;
  };
  const franja = (pts, y0, y1, d, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, za] = pts[i], [b, zb] = pts[i + 1];
      cuad([a, y0, za + d], [b, y0, zb + d], [b, y1, zb + d], [a, y1, za + d], mat, col);
    }
  };
  const losa = (pts, y, zc, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, za] = pts[i], [b, zb] = pts[i + 1];
      cuad([a, y, za], [b, y, zb], [b, y, zc], [a, y, zc], mat, col);
    }
  };
  const vidrios = (pts, y0, y1, k, zc) => {
    const n = pts.length - 1;
    for (let i = 0; i < n; i++) {
      const [a, za] = pts[i], [b, zb] = pts[i + 1];
      const s = (i * 5 + k * 3) % 7;
      const col = k === 0 ? V1 : (s === 1 || s === 4) ? V3 : s === 2 ? V2 : V1;
      cuad([a, y0, za + 0.2], [b, y0, zb + 0.2], [b, y1, zb + 0.2], [a, y1, za + 0.2], 'vidrio', col);
      if ((i + k) % 2 === 0) {
        const m = (a + b) / 2, zm = (za + zb) / 2;
        caja(m - 0.025, m + 0.025, y0, y1, zm + 0.12, zm + 0.24, 'metal', CREMA);
      }
    }
    for (let i = 0; i <= n; i++) {
      const [x, z] = pts[i];
      const g = i % 2 === 0 ? 0.08 : 0.035;
      const c = Math.min(Math.max(x, pts[0][0] + g), pts[n][0] - g);
      caja(c - g, c + g, y0, y1, z + 0.06, Math.min(z + 0.26, zc), 'metal', CREMA);
    }
    franja(pts, y1 - 0.1, y1, 0.08, 'metal', CREMA);
    franja(pts, y0, y0 + 0.07, 0.08, 'metal', CREMA);
    losa(pts, y0 + 0.005, zc, 'concreto', 0xb09a88);
    losa(pts, y1 - 0.005, zc, 'liso', CREMA);
  };

  const F = arco(8.9, 26, 1.5, 0.9, 8);
  franja(F, 4.7, Y0, 0, 'ladrillo', BR);
  for (let k = 0; k < 7; k++) {
    const y0 = Y0 + PISO * k, y1 = y0 + HV;
    vidrios(F, y0, y1, k, ZC);
    const sup = k === 6 ? PAR : y0 + PISO;
    franja(F, y1, sup, 0, 'ladrillo', BR);
    franja(F, y1, y1 + 0.12, -0.015, 'ladrillo', BR2);
    franja(F, sup - 0.1, sup, -0.015, 'ladrillo', BR2);
  }
  losa(F, PAR, ZC, 'ladrillo', BR2);
  cuad([8.9, TECHO, ZC], [26, TECHO, ZC], [26, PAR, ZC], [8.9, PAR, ZC], 'ladrillo', BR2);

  // Diamond security grille on the second storey
  const gy0 = Y0 + 0.07, gy1 = Y0 + HV - 0.1, gh = gy1 - gy0, run = 1.05, paso = 0.35, w = 0.022;
  for (let i = 0; i < F.length - 1; i++) {
    const [a, za] = F[i], [b, zb] = F[i + 1];
    const L = b - a;
    const zz = x => za + (zb - za) * (x - a) / L + 0.1;
    for (let u = -run + paso / 2; u < L; u += paso) {
      const t0 = Math.max(0, -u / run), t1 = Math.min(1, (L - u) / run);
      if (t1 - t0 < 0.05) continue;
      const xa = a + u + run * t0, xb = a + u + run * t1;
      for (let d = 0; d < 2; d++) {
        const ya = d ? gy1 - gh * t0 : gy0 + gh * t0;
        const yb = d ? gy1 - gh * t1 : gy0 + gh * t1;
        cuad([xa, ya - w, zz(xa)], [xb, yb - w, zz(xb)], [xb, yb + w, zz(xb)], [xa, ya + w, zz(xa)], 'metal', 0xcac5b8);
      }
    }
  }

  // Side and rear windows
  for (let k = 0; k < 7; k++) {
    const y0 = Y0 + PISO * k;
    // right side: one larger window and a group of four small ones
    ventana('der', 4.2, 5.8, y0 + 0.1, y0 + 1.5, TX1, { vidrio: V1, marco: CREMA, nx: 2 });
    for (let j = 0; j < 4; j++)
      ventana('der', 12.6 + j * 1.5, 13.7 + j * 1.5, y0 + 0.55, y0 + 1.45, TX1, { vidrio: j % 2 ? V2 : V1, marco: CREMA });
    // left side
    ventana('izq', 3.6, 5.2, y0 + 0.1, y0 + 1.5, TX0, { vidrio: V2, marco: CREMA, nx: 2 });
    ventana('izq', 10, 11.6, y0 + 0.1, y0 + 1.5, 6.7, { vidrio: V1, marco: CREMA, nx: 2 });
    ventana('izq', 15, 16.6, y0 + 0.1, y0 + 1.5, 6.7, { vidrio: V1, marco: CREMA, nx: 2 });
    // rear
    for (let j = 0; j < 5; j++)
      ventana('fondo', 7.8 + j * 3.9, 10.4 + j * 3.9, y0, y0 + 1.5, ZB, { vidrio: (j + k) % 3 ? V1 : V2, marco: CREMA, nx: 2 });
  }

  // ---------- Set-back penthouse ----------
  const PT = 26.5, PX0 = 10.5, PX1 = 25.7, PZ = 3.9;
  caja(PX0, PX1, TECHO, PT - 0.1, PZ, 11, 'ladrillo', BR);
  caja(PX0, 26.2, TECHO, PT, 11, 18, 'ladrillo', BR);
  techo(PX0, PX1, PZ, 11, PT - 0.08, 'concreto', GRIS);
  techo(PX0 + 0.1, 26.1, 11.1, 17.9, PT + 0.02, 'concreto', GRIS);
  caja(PX0, PX0 + 0.35, TECHO, PT, 3.5, PZ, 'ladrillo', BR);
  caja(PX1 - 0.35, PX1, TECHO, PT, 3.5, PZ, 'ladrillo', BR);
  const G = arco(PX0 + 0.35, PX1 - 0.35, 3.5, 0.8, 8);
  franja(G, TECHO, 24.25, 0, 'ladrillo', BR);
  vidrios(G, 24.25, 25.65, 7, PZ);
  franja(G, 25.65, PT, 0, 'ladrillo', BR);
  franja(G, PT - 0.1, PT, -0.015, 'ladrillo', BR2);
  losa(G, PT, PZ, 'ladrillo', BR2);
  ventana('der', 5.5, 8.5, 24.2, 25.65, PX1, { vidrio: V2, marco: CREMA, nx: 3 });
  ventana('der', 12.2, 16.6, 24.3, 25.65, 26.2, { vidrio: V2, marco: CREMA, nx: 4 });
  ventana('izq', 5.5, 8.5, 24.2, 25.65, PX0, { vidrio: V2, marco: CREMA, nx: 3 });
  ventana('izq', 12.5, 15.5, 24.2, 25.65, PX0, { vidrio: V1, marco: CREMA, nx: 3 });
  for (let j = 0; j < 3; j++)
    ventana('fondo', 11.8 + j * 4.7, 14.8 + j * 4.7, 24.2, 25.65, 18, { vidrio: V1, marco: CREMA, nx: 3 });

  // Chimney and roof hatch
  caja(20.3, 21, PT - 0.1, 27.5, 6, 6.8, 'ladrillo', BR2);
  caja(20.22, 21.08, 27.5, 27.6, 5.92, 6.88, 'concreto', GRIS);
  caja(14, 16.5, PT, 27.2, 13, 15.5, 'concreto', 0x9a8f84);

  // Planting along the roof terrace edges
  caja(26.45, 26.95, TECHO, 24.15, 11.5, 19.5, 'concreto', 0x8a6550);
  for (let i = 0; i < 9; i++) {
    const z = 11.55 + i * 0.87;
    caja(26.5, 27.3 + (i % 2) * 0.08, 24.12, 24.5 + ((i * 3) % 4) * 0.13, z, z + 0.85, 'liso', i % 2 ? HOJA : 0x5c7a3f);
  }
  for (let i = 0; i < 3; i++)
    caja(8 + i * 0.7, 8.65 + i * 0.7, TECHO, 24.45 + (i % 2) * 0.2, 2.1, 2.8, 'liso', i % 2 ? HOJA : 0x5c7a3f);
}
