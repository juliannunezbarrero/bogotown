export const medidas = { ancho: 3.0, fondo: 14.3, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Elevated concrete water tank on splayed legs, behind a brick street wall
  const CON = 0xaaa89c, CON2 = 0x9b998e, CLARO = 0xb8b6aa, SUCIO = 0x65645e, NEGRO = 0x45453f;
  const LAD = 0xa65a40, HIERRO = 0x25272a, VERDE = 0x2f6b48;
  const CX = 1.5, CZ = 4.2, RX = 1.15, RZ = 2.2, N = 24;
  const Y0 = 6.0, Y1 = 6.5, Y2 = 8.7;
  const pt = (i, s, y) => {
    const a = i * 2 * Math.PI / N;
    return [CX + RX * s * Math.cos(a), y, CZ + RZ * s * Math.sin(a)];
  };
  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  // Thin square bar between two points at different heights
  const barra = (a, b, r, mat, col) => {
    const e = [[-r, -r], [r, -r], [r, r], [-r, r]];
    for (let k = 0; k < 4; k++) {
      const u = e[k], v = e[(k + 1) % 4];
      cuad([a[0] + u[0], a[1], a[2] + u[1]], [a[0] + v[0], a[1], a[2] + v[1]],
           [b[0] + v[0], b[1], b[2] + v[1]], [b[0] + u[0], b[1], b[2] + u[1]], mat, col);
    }
  };
  const bola = (cx, cy, cz, r, mat, col) => {
    const L = 7, M = 12;
    for (let j = 0; j < L; j++) {
      const f0 = -1.45 + 2.9 * j / L, f1 = -1.45 + 2.9 * (j + 1) / L;
      for (let i = 0; i < M; i++) {
        const a = i * 2 * Math.PI / M, b = (i + 1) * 2 * Math.PI / M;
        const p = (f, t) => [cx + r * Math.cos(f) * Math.cos(t), cy + r * Math.sin(f), cz + r * Math.cos(f) * Math.sin(t)];
        cuad(p(f0, a), p(f0, b), p(f1, b), p(f1, a), mat, col);
      }
    }
  };

  // Ground slab of the lot
  caja(0, 3, 0, 0.06, 0, 14.3, 'concreto', 0x85837a);

  // Brick street wall with soldier-course coping
  caja(0, 3, 0, 2.76, 0, 0.28, 'ladrillo', LAD);
  const tonos = [0xa9583c, 0x964a34, 0xb06447];
  for (let i = 0; i < 30; i++) {
    caja(i * 0.1 + 0.005, i * 0.1 + 0.095, 2.76, 3.0, -0.035, 0.31, 'liso', tonos[(i * 2 + (i % 4)) % 3]);
  }
  caja(0, 3, 2.75, 2.98, -0.02, 0.29, 'liso', 0x76503f);

  // Brick pier with concrete cap and ball finial
  caja(0.03, 0.95, 0, 2.98, -0.14, 0.62, 'ladrillo', 0xa05339);
  for (let i = 0; i < 9; i++) {
    caja(0.035 + i * 0.102, 0.127 + i * 0.102, 2.98, 3.22, -0.16, 0.64, 'liso', tonos[(i + 1) % 3]);
  }
  caja(0, 1.03, 3.2, 3.29, -0.24, 0.72, 'concreto', CON);
  const c0 = [[0, 3.29, -0.24], [1.03, 3.29, -0.24], [1.03, 3.29, 0.72], [0, 3.29, 0.72]];
  const c1 = [[0.33, 3.56, 0.06], [0.7, 3.56, 0.06], [0.7, 3.56, 0.42], [0.33, 3.56, 0.42]];
  for (let k = 0; k < 4; k++) cuad(c0[k], c0[(k + 1) % 4], c1[(k + 1) % 4], c1[k], 'concreto', CON);
  caja(0.33, 0.7, 3.5, 3.6, 0.06, 0.42, 'concreto', CLARO);
  bola(0.515, 3.75, 0.24, 0.17, 'concreto', CON);

  // Small glazed meter box in the wall
  ventana('frente', 2.35, 2.8, 1.0, 1.55, 0, {vidrio: 0x3b3431, marco: 0x6d4233, grosor: 0.04, saliente: 0.03});

  // Low pump room under the tank, hidden from the street by the wall
  caja(0.75, 2.25, 0, 2.6, 3.3, 5.2, 'concreto', CON2);
  ventana('frente', 0.85, 2.15, 0.9, 2.3, 3.3, {vidrio: 0x39434a, marco: HIERRO, nx: 3, ny: 2});

  // Tank: floor, stained lower ring, shell, rim and roof
  for (let i = 0; i < N; i++) {
    const j = i + 1;
    cuad(pt(i, 1.06, Y0), pt(j, 1.06, Y0), pt(j, 1.06, Y1), pt(i, 1.06, Y1), 'concreto', i % 3 === 1 ? 0x77766e : 0x8b897f);
    cuad(pt(i, 1.06, Y1), pt(j, 1.06, Y1), pt(j, 1, Y1 + 0.03), pt(i, 1, Y1 + 0.03), 'concreto', SUCIO);
    cuad(pt(i, 1, Y1), pt(j, 1, Y1), pt(j, 1, Y2), pt(i, 1, Y2), 'concreto', i % 4 === 2 ? CON : CLARO);
    cuad(pt(i, 1.015, Y2 - 0.09), pt(j, 1.015, Y2 - 0.09), pt(j, 1.015, Y2), pt(i, 1.015, Y2), 'concreto', SUCIO);
    cuad(pt(i, 1.015, Y2), pt(j, 1.015, Y2), pt(j, 0.5, Y2 + 0.12), pt(i, 0.5, Y2 + 0.12), 'concreto', CON2);
    // damp streaks, heavier on the right-hand side
    const derecha = i >= 19 || i <= 3;
    const n = derecha ? 3 : 1;
    for (let k = 0; k < n; k++) {
      const t = 0.12 + k * 0.3 + 0.05 * ((i * 7 + k) % 3), w = 0.09 + 0.04 * ((i + k) % 3);
      const h = (derecha ? 0.7 : 0.35) + 0.28 * ((i * 5 + k * 3) % 5);
      const s = 1.006;
      cuad(mezcla(pt(i, s, Y2 - h), pt(j, s, Y2 - h), t), mezcla(pt(i, s, Y2 - h), pt(j, s, Y2 - h), t + w),
           mezcla(pt(i, s, Y2 - 0.05), pt(j, s, Y2 - 0.05), t + w), mezcla(pt(i, s, Y2 - 0.05), pt(j, s, Y2 - 0.05), t),
           'concreto', derecha ? 0x73726b : 0x92908a);
    }
    for (let k = 0; k < 3; k++) {
      const t = 0.08 + k * 0.32, h = 0.16 + 0.08 * ((i * 3 + k * 2) % 4), s = 1.066;
      cuad(mezcla(pt(i, s, Y1 - h), pt(j, s, Y1 - h), t), mezcla(pt(i, s, Y1 - h), pt(j, s, Y1 - h), t + 0.17),
           mezcla(pt(i, s, Y1), pt(j, s, Y1), t + 0.17), mezcla(pt(i, s, Y1), pt(j, s, Y1), t), 'concreto', NEGRO);
    }
  }
  for (let i = 0; i < N; i += 2) {
    cuad([CX, Y0, CZ], pt(i, 1.06, Y0), pt(i + 1, 1.06, Y0), pt(i + 2, 1.06, Y0), 'concreto', 0x696861);
    cuad([CX, Y2 + 0.12, CZ], pt(i, 0.5, Y2 + 0.12), pt(i + 1, 0.5, Y2 + 0.12), pt(i + 2, 0.5, Y2 + 0.12), 'concreto', CON2);
  }
  // Beams under the tank floor
  caja(CX - 1.1, CX + 1.1, 5.72, 6.02, CZ - 0.12, CZ + 0.12, 'concreto', 0x7d7b73);
  caja(CX - 0.1, CX + 0.1, 5.72, 6.02, CZ - 2.1, CZ + 2.1, 'concreto', 0x7d7b73);
  for (const dz of [-1.35, 1.35]) caja(CX - 0.85, CX + 0.85, 5.75, 6.02, CZ + dz - 0.09, CZ + dz + 0.09, 'concreto', 0x7d7b73);

  // Six splayed legs that climb the shell as tapering ribs
  const niveles = [[0, 1, 0.25], [1.6, 0.72, 0.2], [3.2, 0.52, 0.175], [6.0, 0.22, 0.16], [8.55, 0, 0.13]];
  const ejePata = (ang, q) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    return [CX + RX * c + c * (0.1 + 0.2 * q[1]), q[0], CZ + RZ * s + s * (0.16 + 0.8 * q[1])];
  };
  for (let k = 0; k < 6; k++) {
    const ang = k * Math.PI / 3, c = Math.cos(ang), s = Math.sin(ang);
    const sec = q => {
      const o = ejePata(ang, q), w = q[2], d = 0.34 + 0.14 * q[1];
      return [
        [o[0] - s * w, q[0], o[2] + c * w], [o[0] + s * w, q[0], o[2] - c * w],
        [o[0] + s * w - c * d, q[0], o[2] - c * w - s * d], [o[0] - s * w - c * d, q[0], o[2] + c * w - s * d]
      ];
    };
    for (let n = 0; n < niveles.length - 1; n++) {
      const a = sec(niveles[n]), b = sec(niveles[n + 1]);
      for (let e = 0; e < 4; e++) {
        const f = (e + 1) % 4;
        cuad(a[e], a[f], b[f], b[e], 'concreto', e === 0 ? CLARO : CON);
      }
    }
    const t = sec(niveles[niveles.length - 1]);
    cuad(t[0], t[1], t[2], t[3], 'concreto', SUCIO);
  }

  // Green pipe down the front right leg
  const angD = 5 * Math.PI / 3, angI = 4 * Math.PI / 3;
  const tubo = q => { const p = ejePata(angD, q); return [p[0] + 0.01, p[1], p[2] - 0.025]; };
  for (let n = 0; n < niveles.length - 1; n++) barra(tubo(niveles[n]), tubo(niveles[n + 1]), 0.032, 'liso', VERDE);
  const pt0 = tubo(niveles[4]);
  caja(pt0[0] - 0.05, pt0[0] + 0.05, 8.48, 8.6, pt0[2] - 0.05, pt0[2] + 0.2, 'metal', VERDE);

  // Ladder: dark outer rail, light conduit on the leg, rungs between them
  const r0 = [1.5, 0, 1.2], r1 = [1.27, 9.15, 1.86];
  barra(r0, r1, 0.03, 'metal', HIERRO);
  const guia = q => { const p = ejePata(angI, q); return [p[0], p[1], p[2] - 0.02]; };
  for (let n = 0; n < niveles.length - 1; n++) barra(guia(niveles[n]), guia(niveles[n + 1]), 0.018, 'metal', 0x8b8d8c);
  for (let i = 0; i < 20; i++) {
    const y = 0.5 + i * 0.42;
    const a = mezcla(r0, r1, y / 9.15);
    let b = guia(niveles[4]);
    for (let n = 0; n < niveles.length - 1; n++) {
      const u = niveles[n], v = niveles[n + 1];
      if (y >= u[0] && y <= v[0]) b = mezcla(guia(u), guia(v), (y - u[0]) / (v[0] - u[0]));
    }
    cuad([b[0], y - 0.016, b[2]], [a[0], y - 0.016, a[2]], [a[0], y + 0.016, a[2]], [b[0], y + 0.016, b[2]], 'metal', HIERRO);
    cuad([b[0], y, b[2] - 0.016], [a[0], y, a[2] - 0.016], [a[0], y, a[2] + 0.016], [b[0], y, b[2] + 0.016], 'metal', HIERRO);
  }

  // Security camera mast and its junction box
  const m = guia(niveles[4]);
  caja(m[0] - 0.025, m[0] + 0.025, 7.6, 10.0, m[2] - 0.03, m[2] + 0.02, 'metal', 0x6f7375);
  caja(m[0] - 0.1, m[0] + 0.1, 7.75, 8.05, m[2] - 0.12, m[2] + 0.06, 'metal', 0xc3c5c2);
  caja(m[0] - 0.025, m[0] + 0.13, 9.95, 10.0, m[2] - 0.03, m[2] + 0.02, 'metal', 0x6f7375);
  caja(m[0] + 0.02, m[0] + 0.18, 9.86, 10.06, m[2] - 0.09, m[2] + 0.07, 'metal', 0x777c7f);
  bola(m[0] + 0.1, 9.82, m[2] - 0.01, 0.09, 'metal', 0x34383b);
  caja(m[0] - 0.015, m[0] + 0.015, 10.0, 10.3, m[2] - 0.02, m[2] + 0.01, 'metal', 0x55595b);

  // Thin iron braces at the head of the ladder
  barra([0.95, 8.65, 2.55], [1.27, 9.15, 1.86], 0.012, 'metal', HIERRO);
  barra([1.5, 8.65, 2.55], [1.27, 9.15, 1.86], 0.012, 'metal', HIERRO);
  barra([1.4, 8.65, 2.5], [m[0], 9.3, m[2]], 0.012, 'metal', HIERRO);

  // Roof access hatch
  caja(1.3, 1.75, 8.78, 8.92, 3.9, 4.4, 'concreto', CON);
}
