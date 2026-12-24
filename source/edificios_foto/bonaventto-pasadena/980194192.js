export const medidas = { ancho: 24.1, fondo: 23.0, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24.1, D = 23, DC = 17;
  const G = 3.2, F = 2.65, R = 14.2, P = 14.8;
  const C0 = 10.3, C1 = 13.8;
  const LAD = 0xb5714f, LAD2 = 0x9c5a3e, LADOSC = 0x6e4231;
  const PIEDRA = 0xc9c3b4, NEGRO = 0x1d1d20, MARCO = 0x3a302c;
  const CLARO = 0xb4c0c8, OSCURO = 0x3b4248;

  // ---------- Upper volumes ----------
  caja(0, C0, G, R, 0, D, 'ladrillo', LAD);
  caja(C1, W, G, R, 0, D, 'ladrillo', LAD);
  caja(C0, C1, G, R, 0.7, DC, 'ladrillo', LAD);
  caja(C0, C1, 11.2, R, 0, 0.7, 'ladrillo', LAD);
  cuad([C0, 11.2, 0], [C1, 11.2, 0], [C1, 11.2, 0.7], [C0, 11.2, 0.7], 'ladrillo', LAD2);

  // Soffits of the overhang
  cuad([0, G, 0], [C0, G, 0], [C0, G, 1], [0, G, 1], 'ladrillo', LAD2);
  cuad([C0, G, 0.7], [C1, G, 0.7], [C1, G, 4], [C0, G, 4], 'liso', 0xa89a88);
  cuad([C1, G, 0], [W, G, 0], [W, G, 6], [C1, G, 6], 'ladrillo', LAD2);

  // Soldier course along the lower edge
  caja(0, 9.2, G, G + 0.22, -0.03, 0.05, 'ladrillo', LAD2);
  caja(14.9, W, G, G + 0.22, -0.03, 0.05, 'ladrillo', LAD2);

  // ---------- Ground floor ----------
  caja(0, C0, 0, G, 1, D, 'ladrillo', LAD);
  caja(C0, C1, 0, G, 4, DC, 'ladrillo', LAD2);
  caja(C1, W, 0, G, 6, D, 'ladrillo', LADOSC);
  caja(C1, 14.9, 0, G, 0.6, 6, 'ladrillo', LAD);
  caja(18, 19.1, 0, G, 0.6, 6, 'ladrillo', LAD);
  caja(23.4, W, 0, G, 0.4, 6, 'ladrillo', LAD);
  caja(4.9, 5.2, 2.95, G, 0.1, 1, 'ladrillo', LAD2);

  // Low walls by the garage bays
  caja(14.9, 18, 0, 1.0, 0.7, 0.95, 'ladrillo', LAD);
  caja(14.9, 18, 1.0, 1.1, 0.65, 1.0, 'ladrillo', LAD2);
  caja(19.1, 20.6, 0, 0.7, 0.7, 0.95, 'ladrillo', LAD);
  caja(19.1, 20.6, 0.7, 0.8, 0.65, 1.0, 'ladrillo', LAD2);

  // Garage doors deep in the bays
  pano('frente', 15.2, 17.8, 0, 2.6, 5.97, 'metal', 0x3c3532);
  pano('frente', 19.4, 23.1, 0, 2.6, 5.97, 'metal', 0x3c3532);

  // Barred ground-floor windows
  for (const [a, b] of [[1.2, 3.9], [6.2, 8.7]]) {
    ventana('frente', a, b, 1.75, 3.1, 1, {vidrio: 0x8f9ba6, marco: NEGRO, nx: 2, ny: 6, grosor: 0.05});
    caja(a - 0.08, b + 0.08, 1.48, 1.75, 0.94, 1.02, 'ladrillo', LAD2);
  }
  ventana('frente', 9.4, 10.1, 1.3, 2.7, 1, {vidrio: OSCURO, marco: NEGRO, nx: 2});

  // Entrance: steps, landing, glazed door, handrail
  for (let i = 0; i < 5; i++) {
    caja(C0, C1, i * 0.16, (i + 1) * 0.16, 0.7 + i * 0.32, 4, 'ladrillo', i % 2 ? 0xa76a50 : 0xae7259);
  }
  ventana('frente', 11, 13.1, 0.8, 2.9, 4, {vidrio: OSCURO, marco: NEGRO, nx: 3});
  baranda('der', 2, 3.9, 0.8, 13.65, {alto: 0.9, color: NEGRO, cada: 0.4});

  // ---------- Stone pilasters ----------
  for (const x of [9.2, C1]) {
    const n = 20, y0 = 2.75, top = 15.1, h = (top - y0) / n;
    const tonos = [0xc9c3b4, 0xc2bcae, 0xd0c8b4, 0xc6c2b8, 0xcdbf9f];
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h;
      caja(x, x + 1.1, y, y + h, -0.5, i === 0 ? 0.6 : 0.4, 'concreto', tonos[(i * 3 + (x > 12 ? 2 : 0)) % 5]);
      if (i > 0) {
        pano('frente', x, x + 1.1, y - 0.012, y + 0.012, -0.508, 'liso', 0x8f8a7e);
        pano('izq', -0.5, 0, y - 0.012, y + 0.012, x - 0.008, 'liso', 0x8f8a7e);
        pano('der', -0.5, 0, y - 0.012, y + 0.012, x + 1.108, 'liso', 0x8f8a7e);
      }
    }
    cuad([x, y0, -0.5], [x + 1.1, y0, -0.5], [x + 1.1, y0, 0.6], [x, y0, 0.6], 'concreto', PIEDRA);
    caja(x - 0.04, x + 1.14, top, top + 0.07, -0.54, 0.44, 'concreto', 0x77736b);
  }

  // Name band over the entrance
  caja(C0, C1, 2.75, 3.4, -0.35, 0.75, 'concreto', 0xd6d1c5);
  cuad([C0, 2.75, -0.35], [C1, 2.75, -0.35], [C1, 2.75, 0.75], [C0, 2.75, 0.75], 'concreto', PIEDRA);
  aviso('frente', C0 + 0.2, C1 - 0.2, 3.03, 3.37, -0.37, 'SANTA ANA II', {fondo: 0xd6d1c5, tinta: 0x1a1a1a});
  aviso('frente', C0 + 0.4, C1 - 0.4, 2.79, 3.0, -0.37, 'CARRERA 50 Nº 104B-37', {fondo: 0xd6d1c5, tinta: 0x1a1a1a});

  // ---------- Street windows ----------
  const alfeizar = (a, b, y, p) => caja(a - 0.06, b + 0.06, y - 0.22, y, p - 0.05, p + 0.03, 'ladrillo', LAD2);

  for (let f = 0; f < 4; f++) {
    const base = G + 0.65 + f * F, top = base + 2.0;
    const vid = f === 0 ? OSCURO : CLARO;

    for (let s = 0; s < 2; s++) {
      const m = (a, b) => s === 0 ? [a, b] : [W - b, W - a];

      // French window with stone apron and wrought-iron balcony
      const [a, b] = m(0.75, 3.3);
      caja(a, b, base - 0.65, base, -0.05, 0.05, 'concreto', PIEDRA);
      for (let k = 1; k < 4; k++) {
        const xx = a + (b - a) * k / 4;
        pano('frente', xx - 0.01, xx + 0.01, base - 0.65, base, -0.056, 'liso', 0x98938a);
      }
      ventana('frente', a, b, base, top, 0, {vidrio: f === 0 && s === 0 ? 0x5c5230 : vid, marco: MARCO, nx: 2, grosor: 0.09});
      const q0 = a - 0.08, q1 = b + 0.08, z = -0.32;
      caja(q0, q1, base + 0.02, base + 0.07, z, 0.02, 'metal', NEGRO);
      baranda('frente', q0, q1, base + 0.05, z, {alto: 0.88, color: NEGRO, cada: 0.17});
      baranda('izq', z, 0, base + 0.05, q0, {alto: 0.88, color: NEGRO, cada: 0.16});
      baranda('der', z, 0, base + 0.05, q1, {alto: 0.88, color: NEGRO, cada: 0.16});
      // Simplified scrollwork
      const n = 6, w = (q1 - q0) / n;
      for (let k = 0; k < n; k++) {
        const c = q0 + (k + 0.5) * w, r = w * 0.42, yc = base + 0.48, h = 0.3, t = 0.03;
        const pts = [[c - r, yc], [c, yc + h], [c + r, yc], [c, yc - h]];
        for (let e = 0; e < 4; e++) {
          const u = pts[e], v = pts[(e + 1) % 4];
          cuad([u[0], u[1] - t, z], [v[0], v[1] - t, z], [v[0], v[1] + t, z], [u[0], u[1] + t, z], 'metal', NEGRO);
        }
      }

      // Small two-pane window
      const [c, d] = m(5.1, 6.3);
      ventana('frente', c, d, top - 1.2, top, 0, {vidrio: vid, marco: MARCO, nx: 2});
      alfeizar(c, d, top - 1.2, 0);

      // Large window beside the pilaster
      const [g, h] = m(6.8, 9.0);
      if (f === 3) {
        ventana('frente', g, h, top - 1.5, top, 0, {vidrio: vid, marco: MARCO, nx: 4});
        alfeizar(g, h, top - 1.5, 0);
      } else {
        ventana('frente', g, h, top - 1.2, top, 0, {vidrio: vid, marco: MARCO, nx: f === 0 ? 3 : 2});
        ventana('frente', g, h, top - 1.7, top - 1.2, 0, {vidrio: f === 0 ? OSCURO : 0xa3afb6, marco: MARCO});
        alfeizar(g, h, top - 1.7, 0);
      }
    }

    // Central bay: recessed below, flush on the top floor
    const p = f === 3 ? 0 : 0.7;
    const pares = f === 3 ? [[10.5, 11.75], [12.3, 13.6]] : [[10.5, 11.3], [12.1, 13.15]];
    const alt = f === 3 ? 1.4 : 1.2;
    for (const [a, b] of pares) {
      ventana('frente', a, b, top - alt, top, p, {vidrio: f === 0 ? OSCURO : 0x98a5ae, marco: MARCO, nx: 2});
      alfeizar(a, b, top - alt, p);
    }
  }
  caja(C0, C1, 11.2, 11.42, -0.03, 0.05, 'ladrillo', LAD2);

  // ---------- Parapets and roof ----------
  const muro = (x0, x1, z0, z1) => {
    caja(x0, x1, R, P - 0.06, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, P - 0.06, P, z0, z1, 'metal', 0x4a4039);
  };
  const e = 0.25;
  muro(0, 9.2, 0, e);
  muro(14.9, W, 0, e);
  caja(C0, C1, R, P, 0, e, 'ladrillo', LAD);
  muro(0, e, e, D);
  muro(W - e, W, e, D);
  muro(e, C0, D - e, D);
  muro(C1, W - e, D - e, D);
  muro(C0 - e, C0, DC, D - e);
  muro(C1, C1 + e, DC, D - e);
  muro(C0 - e, C1 + e, DC - e, DC);
  techo(e, C0 - e, e, D - e, R + 0.02, 'concreto', 0x8b8780);
  techo(C1 + e, W - e, e, D - e, R + 0.02, 'concreto', 0x8b8780);
  techo(C0 - e, C1 + e, 0.4, DC - e, R + 0.03, 'concreto', 0x8b8780);
  baranda('frente', 15, W - 0.1, P, 0.12, {alto: 0.45, color: NEGRO, cada: 0.3});

  // Stair and lift head
  caja(9.6, 14.5, R, 15.5, 8, 12.5, 'ladrillo', LAD2);
  caja(9.5, 14.6, 15.5, 15.6, 7.9, 12.6, 'concreto', 0x7d7972);
  pano('fondo', 11.5, 12.4, R, 15.4, 12.52, 'metal', 0x4b4b4b);

  // Curved stone pediment with brick arch inside
  const N = 24, cx = (C0 + C1) / 2, hw = (C1 - C0) / 2;
  const ext = u => P + 0.9 * Math.sqrt(Math.max(0, 1 - u * u));
  const inn = u => Math.abs(u) < 0.62 ? 14.1 + 0.62 * Math.sqrt(Math.max(0, 1 - (u / 0.62) * (u / 0.62))) : 14.1;
  const zf = -0.06, zb = 0.35;
  for (let i = 0; i < N; i++) {
    const u0 = -1 + 2 * i / N, u1 = -1 + 2 * (i + 1) / N;
    const x0 = cx + u0 * hw, x1 = cx + u1 * hw;
    const a = ext(u0), b = ext(u1);
    cuad([x0, inn(u0), zf], [x1, inn(u1), zf], [x1, b, zf], [x0, a, zf], 'concreto', PIEDRA);
    cuad([x0, R, zb], [x1, R, zb], [x1, b, zb], [x0, a, zb], 'concreto', PIEDRA);
    cuad([x0, a, zf], [x1, b, zf], [x1, b, zb], [x0, a, zb], 'concreto', 0x9b9589);
    cuad([x0, inn(u0), zf], [x1, inn(u1), zf], [x1, inn(u1), 0], [x0, inn(u0), 0], 'concreto', 0xaaa496);
  }

  // ---------- Rear facade (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 1.2 : G + 1.25 + (f - 1) * F;
    for (const [a, b] of [[1.2, 3.4], [4.7, 5.9], [7.2, 9.4], [14.7, 16.9], [18.2, 19.4], [20.7, 22.9]]) {
      ventana('fondo', a, b, y, y + 1.35, D, {vidrio: 0x8d9aa3, marco: MARCO, nx: 2});
      caja(a - 0.06, b + 0.06, y - 0.2, y, D - 0.05, D, 'ladrillo', LAD2);
    }
    ventana('fondo', 11.2, 12.9, y, y + 1.2, DC, {vidrio: 0x8d9aa3, marco: MARCO, nx: 2});
  }
}
