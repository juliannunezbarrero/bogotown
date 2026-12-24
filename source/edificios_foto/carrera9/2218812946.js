export const medidas = { ancho: 17, fondo: 37, alto: 34.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb26c52, BR2 = 0xa66049, BR3 = 0xbb765b, COP = 0x74483a;
  const OSC = 0x39444c, MED = 0x5c6a72, CLA = 0xb9c0c2, MARCO = 0x4a4038, GRIS = 0x8d8880;
  const H = 31.5, PH = 0.9, N = 12;
  const fy = i => i === 0 ? 0 : 2.9 + (i - 1) * 2.6;
  const tono = k => { const m = k % 7; return (m === 1 || m === 4) ? CLA : (m === 2 ? MED : OSC); };

  // point on a facade: a = along the wall, d = distance projected outward
  const P = (c, a, d, p, y) =>
    c === 'frente' ? [a, y, p - d] :
    c === 'fondo' ? [a, y, p + d] :
    c === 'izq' ? [p - d, y, a] : [p + d, y, a];

  // trapezoidal prism attached to a wall
  const trap = (c, a0, a1, s, d, p, y0, y1, mat, col, tapas) => {
    const q = [[a0, 0], [a0 + s, d], [a1 - s, d], [a1, 0]];
    for (let k = 0; k < 3; k++) {
      const u = q[k], v = q[k + 1];
      cuad(P(c, u[0], u[1], p, y0), P(c, v[0], v[1], p, y0),
           P(c, v[0], v[1], p, y1), P(c, u[0], u[1], p, y1), mat, col);
    }
    if (tapas) {
      for (const y of [y0, y1]) {
        cuad(P(c, q[0][0], q[0][1], p, y), P(c, q[1][0], q[1][1], p, y),
             P(c, q[2][0], q[2][1], p, y), P(c, q[3][0], q[3][1], p, y), mat, col);
      }
    }
  };

  // full-height column of angular bay windows with brick spandrels
  const mirador = (c, a0, a1, p, d, semilla) => {
    const s = 0.5, m = (a0 + a1) / 2;
    for (let i = 1; i < N; i++) {
      const y = fy(i);
      trap(c, a0, a1, s, d, p, y - 0.2, y + 0.95, 'ladrillo', BR3, true);
      trap(c, a0 + 0.1, a1 - 0.1, s, d - 0.12, p, y + 0.95, y + 2.4, 'vidrio', tono(i * 3 + semilla), false);
      for (const a of [a0 + 0.1 + s, m, a1 - 0.1 - s]) {
        const e = d - 0.09;
        cuad(P(c, a - 0.035, e, p, y + 0.95), P(c, a + 0.035, e, p, y + 0.95),
             P(c, a + 0.035, e, p, y + 2.4), P(c, a - 0.035, e, p, y + 2.4), 'metal', MARCO);
      }
    }
    trap(c, a0, a1, s, d, p, H - 0.2, H + PH, 'ladrillo', BR3, true);
    ventana(c, a0 + 0.3, a1 - 0.3, 0.9, 2.25, p, {vidrio: tono(semilla + 1), marco: MARCO, nx: 2});
  };

  // column of small windows
  const columna = (c, a0, a1, p, semilla, desde) => {
    for (let i = desde; i < N; i++) {
      const y = fy(i);
      ventana(c, a0, a1, y + 0.9, y + 2.25, p, {vidrio: tono(i * 2 + semilla), marco: MARCO, grosor: 0.06, saliente: 0.05});
    }
  };

  // rounded balconies on left-facing walls
  const balcones = (p, zc) => {
    for (let i = 0; i < N; i++) {
      const y = fy(i);
      ventana('izq', zc - 0.7, zc + 0.7, y + 0.15, y + 2.25, p, {vidrio: OSC, marco: MARCO, nx: 2, saliente: 0.05});
      if (i === 0) continue;
      const n = 6;
      for (let k = 0; k < n; k++) {
        const z0 = zc - 0.95 + 1.9 * k / n, z1 = zc - 0.95 + 1.9 * (k + 1) / n;
        const t = ((z0 + z1) / 2 - zc) / 0.95;
        caja(p - 0.58 * Math.sqrt(1 - t * t), p, y - 0.25, y + 0.12, z0, z1, 'ladrillo', BR2);
      }
      baranda('izq', zc - 0.5, zc + 0.5, y + 0.12, p - 0.44, {alto: 0.9, color: 0x3a3634, cada: 0.2});
      baranda('frente', p - 0.44, p, y + 0.12, zc - 0.5, {alto: 0.9, color: 0x3a3634, cada: 0.2});
      baranda('fondo', p - 0.44, p, y + 0.12, zc + 0.5, {alto: 0.9, color: 0x3a3634, cada: 0.2});
    }
  };

  // ---------- massing ----------
  caja(0.1, 11.9, 0, H, 0.6, 3.0, 'ladrillo', BR);
  caja(11.9, 14.2, 0, H, 1.2, 3.0, 'ladrillo', BR);
  caja(14.2, 16.35, 0, H, 2.0, 3.0, 'ladrillo', BR);
  caja(0.75, 1.3, 0, H + PH, 3.0, 5.2, 'ladrillo', BR2);
  caja(7.0, 16.35, 0, H, 3.0, 14, 'ladrillo', BR);
  caja(6.2, 16.35, 0, H, 14, 24, 'ladrillo', BR);
  caja(5.2, 16.35, 0, H, 24, 36.4, 'ladrillo', BR);

  // roofs
  techo(0.3, 11.9, 0.8, 2.9, H + 0.03, 'concreto', GRIS);
  techo(11.9, 14.2, 1.4, 3.0, H + 0.03, 'concreto', GRIS);
  techo(14.2, 16.2, 2.2, 3.0, H + 0.03, 'concreto', GRIS);
  techo(7.2, 16.2, 2.9, 14, H + 0.03, 'concreto', GRIS);
  techo(6.4, 16.2, 14, 24, H + 0.03, 'concreto', GRIS);
  techo(5.4, 16.2, 24, 36.2, H + 0.03, 'concreto', GRIS);

  // parapets with dark coping
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, H, H + PH, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, H + PH, H + PH + 0.1, z0 - 0.04, z1 + 0.04, 'liso', COP);
  };
  par(0.1, 11.9, 0.6, 0.8);
  par(0.1, 0.3, 0.8, 3.0);
  par(0.3, 7.0, 2.8, 3.0);
  par(11.7, 11.9, 0.8, 1.2);
  par(11.9, 14.2, 1.2, 1.4);
  par(14.0, 14.2, 1.4, 2.0);
  par(14.2, 16.35, 2.0, 2.2);
  par(16.15, 16.35, 2.2, 36.4);
  par(7.0, 7.2, 3.0, 14);
  par(6.2, 7.2, 14, 14.2);
  par(6.2, 6.4, 14.2, 24);
  par(5.2, 6.4, 24, 24.2);
  par(5.2, 5.4, 24.2, 36.4);
  par(5.4, 16.15, 36.2, 36.4);

  // projecting brick piers
  const pilar = (x0, x1, z0, z1, h) => {
    caja(x0, x1, 0, h, z0, z1, 'ladrillo', BR2);
    caja(x0 - 0.03, x1 + 0.03, h, h + 0.1, z0 - 0.03, z1 + 0.03, 'liso', COP);
  };
  const HP = H + PH + 0.12;
  pilar(2.0, 3.4, 0.4, 0.7, HP);
  pilar(6.55, 7.45, 0.4, 0.7, HP);
  pilar(10.6, 11.9, 0.4, 0.7, HP);
  pilar(6.45, 7.3, 12.8, 14, H + 2.1);
  pilar(5.65, 6.5, 22.9, 24, H + 2.1);
  pilar(4.75, 5.5, 31.7, 32.5, HP);
  pilar(16.2, 16.65, 12.5, 13.5, HP);
  pilar(16.2, 16.65, 21.8, 22.8, HP);
  pilar(16.2, 16.65, 30.8, 31.8, HP);

  // ---------- main facade ----------
  mirador('frente', 3.55, 6.45, 0.6, 0.55, 0);
  mirador('frente', 7.55, 10.45, 0.6, 0.55, 2);
  columna('frente', 12.45, 13.65, 1.2, 1, 1);
  columna('frente', 14.7, 15.85, 2.0, 3, 0);
  // entrance
  ventana('frente', 12.2, 13.9, 0.05, 2.35, 1.2, {vidrio: OSC, marco: 0x3a3634, nx: 2, grosor: 0.09});
  caja(11.95, 14.15, 2.5, 2.72, 0.2, 1.2, 'concreto', 0xb0a698);
  caja(12.0, 14.1, 0, 0.05, 0.7, 1.2, 'concreto', 0x9c948a);

  // ---------- left side ----------
  columna('izq', 1.25, 2.25, 0.1, 2, 0);
  balcones(0.75, 4.1);
  balcones(7.0, 4.65);
  mirador('izq', 6.2, 8.9, 7.0, 0.5, 1);
  mirador('izq', 9.7, 12.4, 7.0, 0.5, 4);
  columna('izq', 14.5, 15.4, 6.2, 3, 0);
  mirador('izq', 16.0, 18.8, 6.2, 0.5, 3);
  mirador('izq', 19.8, 22.5, 6.2, 0.5, 5);
  mirador('izq', 25.2, 28.0, 5.2, 0.5, 2);
  balcones(5.2, 30.0);
  mirador('izq', 33.0, 35.7, 5.2, 0.5, 6);

  // ---------- right side ----------
  columna('der', 5.0, 6.1, 16.35, 0, 0);
  mirador('der', 8.6, 11.4, 16.35, 0.5, 1);
  columna('der', 15.0, 16.1, 16.35, 4, 0);
  mirador('der', 17.8, 20.6, 16.35, 0.5, 3);
  columna('der', 24.0, 25.1, 16.35, 2, 0);
  mirador('der', 26.8, 29.6, 16.35, 0.5, 5);
  columna('der', 33.4, 34.5, 16.35, 5, 0);

  // ---------- back ----------
  mirador('fondo', 6.3, 9.1, 36.4, 0.5, 0);
  columna('fondo', 10.2, 11.3, 36.4, 3, 0);
  mirador('fondo', 12.4, 15.2, 36.4, 0.5, 4);

  // ---------- rooftop ----------
  caja(9.5, 13.5, H, H + 2.8, 15, 21, 'ladrillo', BR2);
  caja(9.4, 13.6, H + 2.8, H + 2.95, 14.9, 21.1, 'concreto', GRIS);
  ventana('frente', 10.8, 11.8, H + 0.1, H + 2.1, 15, {vidrio: MED, marco: MARCO});
  caja(9.0, 11.5, H, H + 1.5, 27, 30, 'ladrillo', BR2);
  caja(8.95, 11.55, H + 1.5, H + 1.6, 26.95, 30.05, 'concreto', GRIS);
}
