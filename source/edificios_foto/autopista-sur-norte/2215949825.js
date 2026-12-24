export const medidas = { ancho: 42.5, fondo: 109.7, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5603f, BR2 = 0x98563a, TEJA = 0x85523f, GRIS = 0x8d8b86;
  const MARCO = 0x3b352f, VID = 0x93a4ac, NEGRO = 0x24221f;
  const EAVE = 12.2, PICO = 14, PRET = 12.7;

  // Plan outline: front, stepped right side, back, long left side
  const lote = [
    [8.0, 4.0], [29.1, 5.7], [26.0, 11.0], [31.4, 17.6], [32.4, 23.8], [29.8, 25.5],
    [34.2, 32.0], [30.2, 47.7], [37.3, 47.4], [42.5, 74.0], [35.9, 76.9], [42.0, 95.9],
    [36.8, 104.7], [11.2, 109.7], [0.0, 95.2], [29.2, 94.1],
    [25.37, 76.9], [18.86, 47.7], [14.7, 29.0], [18.2, 12.7]
  ];
  const N = lote.length;
  const normal = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [dz / l, -dx / l];
  };
  // Inset so that bays and frames stay inside the lot
  const V = lote.map((p, i) => {
    const n1 = normal(lote[(i + N - 1) % N], p), n2 = normal(p, lote[(i + 1) % N]);
    const k = 0.5 / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] - (n1[0] + n2[0]) * k, p[1] - (n1[1] + n2[1]) * k];
  });
  const E = V.map((a, i) => {
    const b = V[(i + 1) % N], dx = b[0] - a[0], dz = b[1] - a[1];
    const l = Math.sqrt(dx * dx + dz * dz);
    return { a, b, l, d: [dx / l, dz / l], n: [dz / l, -dx / l] };
  });

  const pt = (e, s, y, o) => [e.a[0] + e.d[0] * s + e.n[0] * o, y, e.a[1] + e.d[1] * s + e.n[1] * o];
  const alza = (v, y) => [v[0], y, v[1]];
  const medio = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const tri = (a, b, c, mat, col) =>
    cuad(a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b, c, mat, col);
  const plano = (e, s0, s1, y0, y1, o, mat, col) =>
    cuad(pt(e, s0, y0, o), pt(e, s1, y0, o), pt(e, s1, y1, o), pt(e, s0, y1, o), mat, col);
  const horiz = (e, s0, s1, y, o0, o1, mat, col) =>
    cuad(pt(e, s0, y, o0), pt(e, s1, y, o0), pt(e, s1, y, o1), pt(e, s0, y, o1), mat, col);
  const lado = (e, s, y0, y1, o0, o1, mat, col) =>
    cuad(pt(e, s, y0, o0), pt(e, s, y0, o1), pt(e, s, y1, o1), pt(e, s, y1, o0), mat, col);
  const bloque = (e, s0, s1, y0, y1, o0, o1, mat, col) => {
    plano(e, s0, s1, y0, y1, o1, mat, col);
    horiz(e, s0, s1, y1, o0, o1, mat, col);
    if (y0 > 0.01) horiz(e, s0, s1, y0, o0, o1, mat, col);
    lado(e, s0, y0, y1, o0, o1, mat, col);
    lado(e, s1, y0, y1, o0, o1, mat, col);
  };
  // Window on an oblique wall
  const vent = (e, s0, s1, y0, y1, o, nx, fino) => {
    const g = 0.07;
    if (fino) bloque(e, s0, s1, y0, y1, o, o + 0.06, 'metal', MARCO);
    else {
      plano(e, s0, s1, y0, y1, o + 0.05, 'metal', MARCO);
      horiz(e, s0, s1, y0, o, o + 0.06, 'metal', MARCO);
    }
    plano(e, s0 + g, s1 - g, y0 + g, y1 - g, o + 0.08, 'vidrio', VID);
    for (let k = 1; k < nx; k++) {
      const s = s0 + (s1 - s0) * k / nx;
      plano(e, s - 0.03, s + 0.03, y0 + g, y1 - g, o + 0.1, 'metal', MARCO);
    }
  };
  const piso = i => 0.6 + 2.8 * i;

  // ---------- Walls ----------
  const conPretil = [3, 4, 5, 6, 17, 18];
  for (let i = 0; i < N; i++) {
    const e = E[i];
    let h0 = EAVE, h1 = EAVE;
    if (i === 1) h1 = PICO;
    if (i === 2) h0 = PICO;
    if (conPretil.indexOf(i) >= 0) { h0 = PRET; h1 = PRET; }
    cuad(pt(e, 0, 0, 0), pt(e, e.l, 0, 0), pt(e, e.l, h1, 0), pt(e, 0, h0, 0), 'ladrillo', BR);
  }

  // ---------- Roofs ----------
  const [K, J, R1, R2, R3, R4, I, H, G, F, Ee, D, C, B, A, Nn, M3, M2, M, L] = V;
  const cg = medio(L, K);
  tri(alza(L, EAVE), alza(K, EAVE), alza(cg, PICO), 'ladrillo', BR);
  tri(alza(K, EAVE), alza(J, EAVE), alza(R1, PICO), 'ladrillo', TEJA);
  tri(alza(K, EAVE), alza(R1, PICO), alza(cg, PICO), 'ladrillo', TEJA);
  tri(alza(cg, PICO), alza(R1, PICO), alza(R2, EAVE), 'ladrillo', TEJA);
  tri(alza(cg, PICO), alza(R2, EAVE), alza(L, EAVE), 'ladrillo', TEJA);

  const plana = (a, b, c) => tri(alza(a, EAVE), alza(b, EAVE), alza(c, EAVE), 'concreto', 0x8a7468);
  plana(L, R2, R4); plana(L, R4, M); plana(R2, R3, R4);
  plana(M, R4, I); plana(M, I, H); plana(M, H, M2);
  plana(M2, H, G); plana(M2, G, F); plana(M2, F, M3); plana(F, Ee, M3);
  plana(M3, Ee, D); plana(M3, D, Nn);
  plana(A, Nn, D); plana(A, D, C); plana(A, C, B);

  const dosAguas = (a, b, c, d, h) => {
    const m1 = alza(medio(a, b), h), m2 = alza(medio(d, c), h);
    const a1 = alza(a, EAVE), b1 = alza(b, EAVE), c1 = alza(c, EAVE), d1 = alza(d, EAVE);
    tri(a1, m1, m2, 'ladrillo', TEJA); tri(a1, m2, d1, 'ladrillo', TEJA);
    tri(b1, c1, m2, 'ladrillo', TEJA); tri(b1, m2, m1, 'ladrillo', TEJA);
    tri(a1, b1, m1, 'ladrillo', BR); tri(d1, c1, m2, 'ladrillo', BR);
  };
  dosAguas(M2, G, F, M3, 14.0);
  dosAguas(M3, Ee, D, Nn, 13.7);
  dosAguas(A, B, C, D, 14.0);

  // ---------- Chimneys ----------
  const chimenea = (x, z, y1) => {
    caja(x - 0.45, x + 0.45, 11.5, y1, z - 0.4, z + 0.4, 'ladrillo', BR2);
    caja(x - 0.5, x + 0.5, y1, y1 + 0.12, z - 0.45, z + 0.45, 'concreto', 0x7d6558);
  };
  chimenea(R1[0] - 0.7, R1[1] + 0.3, 16.0);
  const q2 = pt(E[2], E[2].l * 0.52, 0, -0.75);
  chimenea(q2[0], q2[2], 15.6);
  chimenea(28.5, 38, 14.6);
  chimenea(31, 60, 15.5);
  chimenea(33.5, 86, 15.2);
  chimenea(14, 101, 15.5);
  // Stair heads on the flat roof
  caja(19.5, 23.5, EAVE - 0.2, 14.2, 25, 30, 'ladrillo', BR2);
  caja(22.5, 26, EAVE - 0.2, 14.0, 38, 42.5, 'ladrillo', BR2);

  // ---------- Main facade ----------
  const f = E[0], fl = f.l, OB = 0.36;
  bloque(f, fl * 0.62, fl, 0, 11.95, 0, OB, 'ladrillo', BR);
  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    vent(f, fl * 0.035, fl * 0.18, y + 0.75, y + 2.25, 0, 2, true);
    vent(f, fl * 0.34, fl * 0.575, y + 1.4, y + 2.25, 0, 4, true);
    vent(f, fl * 0.635, fl * 0.995, y + 0.65, y + 2.25, OB, 5, true);
  }
  // Grey lintel band over the top floor
  bloque(f, 0.1, fl * 0.62, 11.3, 11.5, 0, 0.1, 'concreto', GRIS);
  bloque(f, fl * 0.62, fl, 11.3, 11.5, OB, OB + 0.09, 'concreto', GRIS);
  // Black flue
  bloque(f, fl * 0.235, fl * 0.235 + 0.36, 0, 13.4, 0, 0.36, 'metal', NEGRO);
  bloque(f, fl * 0.235 - 0.06, fl * 0.235 + 0.42, 13.4, 13.6, 0, 0.42, 'metal', NEGRO);

  // ---------- Left gable (nearly blank) ----------
  const g = E[19];
  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    vent(g, g.l * 0.5, g.l * 0.5 + 0.75, y + 0.75, y + 2.25, 0, 1, true);
    vent(g, 0.08, g.l * 0.13, y + 0.7, y + 2.25, 0, 1, true);
  }

  // ---------- Front right corner: recess and sloping gable ----------
  const r = E[1], t = E[2], u = E[3];
  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    vent(r, 0.05, r.l * 0.24, y + 0.65, y + 2.25, 0, 1, true);
    vent(r, r.l * 0.55, r.l * 0.8, y + 0.7, y + 2.25, 0, 1, true);
    vent(t, t.l * 0.14, t.l * 0.42, y + 0.75, y + 2.2, 0, 2, true);
    vent(t, t.l * 0.68, t.l - 0.04, y + 0.75, y + 2.2, 0, 2, true);
    vent(u, 0.04, u.l * 0.62, y + 0.75, y + 2.2, 0, 4, true);
  }
  bloque(u, 0.04, u.l, 11.3, 11.5, 0, 0.1, 'concreto', GRIS);

  // Second step facing the side street
  const s5 = E[5];
  for (let i = 0; i < 4; i++) {
    const y = piso(i);
    vent(s5, s5.l * 0.16, s5.l * 0.42, y + 0.75, y + 2.2, 0, 2, true);
    vent(s5, s5.l * 0.68, s5.l - 0.05, y + 0.75, y + 2.2, 0, 2, true);
  }

  // ---------- Repeating rhythm on the long sides and back ----------
  const largas = [6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  for (const idx of largas) {
    const e = E[idx];
    const n = Math.max(1, Math.round(e.l / 8.8)), m = e.l / n;
    for (let k = 0; k < n; k++) {
      const s = k * m;
      bloque(e, s + m * 0.09, s + m * 0.51, 0, 11.75, 0, 0.34, 'ladrillo', BR);
      for (let i = 0; i < 4; i++) {
        const y = piso(i);
        const puerta = i === 0 && k === 0 && (idx === 16 || idx === 18);
        vent(e, s + m * 0.11, s + m * 0.49, y + 0.7, y + 2.25, 0.34, 3, false);
        if (puerta) {
          vent(e, s + m * 0.6, s + m * 0.88, 0.05, 2.5, 0, 2, true);
          bloque(e, s + m * 0.56, s + m * 0.92, 2.65, 2.85, 0, 0.42, 'concreto', GRIS);
        } else {
          vent(e, s + m * 0.59, s + m * 0.68, y + 0.75, y + 2.2, 0, 1, false);
          vent(e, s + m * 0.75, s + m * 0.94, y + 1.2, y + 2.2, 0, 2, false);
        }
      }
    }
    plano(e, 0.05, e.l - 0.05, 11.8, 12.0, 0.03, 'concreto', GRIS);
  }
}
