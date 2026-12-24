export const medidas = { ancho: 29.8, fondo: 57.9, alto: 61.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PUR = 0x78565d, BRO = 0x70493f, JUN = 0x4b343a, SPAN = 0x6e4c50;
  const GL = 0x53646c, GLD = 0x2c363c, DK = 0x1c1f22, MET = 0x8f9294, CON = 0xa8a59c, CON2 = 0x77756f;
  const SOF = 10.5, TOP = 59.2, ROOF = 58.4, PISO = 3.6, NP = 12, V0 = 11.9, VH = 2.5;

  // outline, slightly inside the lot; each edge runs left to right seen from outside
  const P = [[16.4,57.45],[6.78,47.05],[0.4,49.55],[0.4,20.85],[17.4,3.72],[18.29,4.72],[22.4,0.72],[22.4,2.73],[29.5,9.93],[29.5,44.38]];

  const muro = (i) => {
    const a = P[i], b = P[(i + 1) % P.length];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L;
    const nx = uz, nz = -ux;
    const pt = (s, y, d) => [a[0] + ux * s + nx * d, y, a[1] + uz * s + nz * d];
    const q = (s0, s1, y0, y1, d, m, c) => cuad(pt(s0,y0,d), pt(s1,y0,d), pt(s1,y1,d), pt(s0,y1,d), m, c);
    const hor = (s0, s1, y, d0, d1, m, c) => cuad(pt(s0,y,d0), pt(s1,y,d0), pt(s1,y,d1), pt(s0,y,d1), m, c);
    const lado = (s, y0, y1, d0, d1, m, c) => cuad(pt(s,y0,d0), pt(s,y0,d1), pt(s,y1,d1), pt(s,y1,d0), m, c);
    const barra = (s0, s1, y0, y1, d0, d1, m, c) => {
      q(s0, s1, y0, y1, d1, m, c);
      hor(s0, s1, y1, d0, d1, m, c);
      hor(s0, s1, y0, d0, d1, m, c);
    };
    const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
      barra(s0, s1, y0, y1, d0, d1, m, c);
      lado(s0, y0, y1, d0, d1, m, c);
      lado(s1, y0, y1, d0, d1, m, c);
    };
    const columna = (s, d, r, y0, y1, m, c) => {
      for (let k = 0; k < 12; k++) {
        const t0 = k * Math.PI / 6, t1 = (k + 1) * Math.PI / 6;
        const s0 = s + r * Math.cos(t0), d0 = d + r * Math.sin(t0);
        const s1 = s + r * Math.cos(t1), d1 = d + r * Math.sin(t1);
        cuad(pt(s0,y0,d0), pt(s1,y0,d1), pt(s1,y1,d1), pt(s0,y1,d0), m, c);
      }
    };
    return { L, pt, q, hor, lado, barra, bloque, columna };
  };
  const E = P.map((_, i) => muro(i));

  // horizontal cap covering the whole outline
  const tapa = (y, m, c) => {
    const v = (x, z) => [x, y, z];
    const p = P.map(a => v(a[0], a[1]));
    const zz = 20.85;
    cuad(p[0], p[1], v((P[1][0] + P[9][0]) / 2, (P[1][1] + P[9][1]) / 2), p[9], m, c);
    cuad(p[1], p[2], p[3], v(6.78, zz), m, c);
    cuad(p[1], v(6.78, zz), v(29.5, zz), p[9], m, c);
    cuad(p[3], p[4], v(17.4, zz), v(9, zz), m, c);
    cuad(p[4], p[5], v(18.29, zz), v(17.4, zz), m, c);
    cuad(p[5], p[6], v(22.4, zz), v(18.29, zz), m, c);
    cuad(p[7], p[8], v(29.5, zz), v(22.4, zz), m, c);
  };

  // ---------- massing ----------
  caja(3, 27, 0, ROOF, 22, 43, 'liso', BRO);
  tapa(SOF, 'liso', 0x4a3a38);
  tapa(ROOF, 'concreto', 0x85827c);

  const colores = [BRO, BRO, SPAN, SPAN, BRO, BRO, BRO, PUR, SPAN, BRO];
  const huecos = { 2: [2.2, 22.5], 3: [1.5, 22] };
  const H0 = 54.9, H1 = 57.5;
  E.forEach((e, i) => {
    const c = colores[i], h = huecos[i];
    if (!h) { e.q(0, e.L, SOF, TOP, 0, 'liso', c); }
    else {
      // top storey: deep terrace under a projecting fascia
      const a = h[0], b = h[1], f = -2.2;
      e.q(0, e.L, SOF, H0, 0, 'liso', c);
      e.q(0, e.L, H1, TOP, 0, 'liso', c);
      e.q(0, a, H0, H1, 0, 'liso', c);
      e.q(b, e.L, H0, H1, 0, 'liso', c);
      e.q(a, b, H0, H1, f, 'vidrio', GLD);
      e.hor(a, b, H0, f, 0, 'concreto', CON2);
      e.hor(a, b, H1, f, 0, 'liso', 0x4d3b3c);
      e.lado(a, H0, H1, f, 0, 'liso', c);
      e.lado(b, H0, H1, f, 0, 'liso', c);
      for (let k = 1; k < 5; k++) {
        const s = a + (b - a) * k / 5;
        e.bloque(s - 0.3, s + 0.3, H0, H1, f, f + 0.5, 'liso', BRO);
      }
      e.bloque(a - 0.6, b + 0.2, H1, TOP, 0, 0.27, 'liso', 0x674850);
    }
    // inner face and coping of the parapet
    e.q(0, e.L, ROOF, TOP, -0.25, 'liso', c);
    e.hor(0, e.L, TOP, -0.25, 0, 'metal', 0x5d4a4b);
  });

  // ---------- ribbon-glazed walls ----------
  const cintas = (e, s0, s1, n) => {
    for (let j = 0; j < NP; j++) {
      const y = V0 + j * PISO;
      e.q(s0, s1, y, y + VH, 0.04, 'vidrio', GL);
      e.barra(s0, s1, y + 0.32, y + 0.42, 0, 0.17, 'metal', DK);
      e.barra(s0, s1, y + VH - 0.5, y + VH - 0.4, 0, 0.17, 'metal', DK);
      e.q(s0, s1, y + VH + 0.52, y + VH + 0.56, 0.03, 'liso', JUN);
    }
    for (let k = 0; k <= n; k++) {
      const s = s0 + (s1 - s0) * k / n;
      e.q(Math.max(0, s - 0.025), Math.min(e.L, s + 0.025), SOF, V0 + NP * PISO - PISO + VH + 0.4, 0.08, 'liso', 0x2b2729);
    }
  };
  const finA = 22.6;
  cintas(E[2], 0.05, finA, 22);
  cintas(E[3], 0.5, E[3].L - 0.05, 23);
  cintas(E[1], 3.6, E[1].L - 0.05, 3);
  cintas(E[4], 0.05, E[4].L - 0.05, 1);
  cintas(E[8], 3, 31.5, 28);

  // ---------- blank stone panels with joints ----------
  const juntas = (e, s0, s1, y0, y1, dy, n) => {
    e.q(s0, s1, y0, y1, 0.02, 'liso', PUR);
    const m = Math.round((y1 - y0) / dy);
    for (let k = 1; k < m; k++) {
      const y = y0 + (y1 - y0) * k / m;
      e.q(s0, s1, y - 0.02, y + 0.02, 0.05, 'liso', JUN);
    }
    for (let k = 1; k < n; k++) {
      const s = s0 + (s1 - s0) * k / n;
      e.q(s - 0.018, s + 0.018, y0, y1, 0.05, 'liso', JUN);
    }
  };
  juntas(E[2], finA + 0.12, E[2].L, SOF, TOP, 0.9, 6);
  juntas(E[7], 0, E[7].L, SOF, TOP, 0.9, 10);
  juntas(E[5], 0, E[5].L, SOF, TOP, 1.8, 5);

  // red bank emblem at the top of the blank panel
  {
    const e = E[2], cs = 25, cy = 56.8, r0 = 0.62, r1 = 0.92, rojo = 0xc0282c;
    for (let k = 0; k < 14; k++) {
      const t0 = k * Math.PI / 7, t1 = (k + 1) * Math.PI / 7;
      const f = (r, t) => e.pt(cs + r * Math.cos(t), cy + r * Math.sin(t), 0.12);
      cuad(f(r0, t0), f(r1, t0), f(r1, t1), f(r0, t1), 'liso', rojo);
    }
    e.bloque(cs - 0.65, cs + 0.65, cy - 0.1, cy + 0.1, 0, 0.14, 'liso', rojo);
    e.bloque(cs - 0.2, cs + 1.25, cy + 0.72, cy + 0.94, 0, 0.14, 'liso', rojo);
    e.bloque(cs - 1.25, cs + 0.2, cy - 0.94, cy - 0.72, 0, 0.14, 'liso', rojo);
  }

  // ---------- punched-window walls ----------
  const reticula = (e, vanos, detalle) => {
    const g = 0.22;
    const yTop = V0 + (NP - 1) * PISO + VH;
    let s = 0;
    for (let k = 0; k <= vanos.length; k++) {
      const b = k < vanos.length ? vanos[k][0] : e.L;
      e.bloque(s, b, SOF, TOP, 0, g, 'liso', BRO);
      if (k < vanos.length) s = vanos[k][1];
    }
    for (const v of vanos) {
      for (let j = 0; j <= NP; j++) {
        const y0 = j === 0 ? SOF : V0 + (j - 1) * PISO + VH;
        const y1 = j === NP ? TOP : V0 + j * PISO;
        e.barra(v[0], v[1], y0, y1, 0, g, 'liso', BRO);
      }
      e.q(v[0], v[1], V0, yTop, 0.03, 'liso', DK);
      for (let j = 0; j < NP; j++) {
        const y = V0 + j * PISO, m = (v[0] + v[1]) / 2;
        e.q(v[0] + 0.05, v[1] - 0.05, y + 0.05, y + VH - 0.05, 0.07, 'vidrio', GL);
        if (detalle) {
          e.barra(v[0], v[1], y + 0.36, y + 0.45, 0.05, 0.27, 'metal', MET);
          e.barra(v[0], v[1], y + VH - 0.5, y + VH - 0.41, 0.05, 0.27, 'metal', MET);
        } else {
          e.q(v[0], v[1], y + 0.36, y + 0.45, 0.11, 'metal', MET);
        }
        e.q(m - 0.03, m + 0.03, y, y + VH, 0.1, 'metal', DK);
      }
    }
    // panel joints on the spandrels
    for (let j = 0; j < NP; j++) {
      const y = V0 + j * PISO + VH + 0.55;
      e.q(0, e.L, y - 0.02, y + 0.02, g + 0.025, 'liso', 0x4c302b);
    }
  };
  reticula(E[0], [[1.9, 4.1], [4.9, 7.1], [7.9, 10.1], [10.9, 13.1]], true);
  reticula(E[9], [[1.7, 4.2], [5.0, 7.5], [8.3, 10.8], [11.6, 14.1], [14.9, 17.2]], false);

  // ---------- entrance: tall recessed portico ----------
  {
    const e = E[0], a = 2.6, b = 13, f = -4, B = 1.4;
    e.bloque(0, a, 0, SOF, 0, 0.22, 'liso', BRO);
    e.bloque(b, e.L, 0, SOF, 0, 0.22, 'liso', BRO);
    for (let k = 1; k < 7; k++) {
      e.q(0, a, k * 1.5 - 0.02, k * 1.5 + 0.02, 0.25, 'liso', 0x4c302b);
      e.q(b, e.L, k * 1.5 - 0.02, k * 1.5 + 0.02, 0.25, 'liso', 0x4c302b);
    }
    e.lado(a, 0, SOF, f, 0, 'liso', BRO);
    e.lado(b, 0, SOF, f, 0, 'liso', BRO);
    e.q(a, b, 0, SOF, f, 'liso', DK);
    // dark granite steps
    for (let k = 0; k < 5; k++) {
      const d = 0.2 - k * 0.32, y = B * (k + 1) / 5;
      e.q(a, b, y - B / 5, y, d, 'concreto', 0x4a4b4c);
      e.hor(a, b, y, k === 4 ? f : d - 0.32, d, 'concreto', 0x77787a);
    }
    // curtain wall and doors
    e.q(a + 0.1, b - 0.1, B, SOF - 0.4, f + 0.06, 'vidrio', GLD);
    for (let k = 0; k <= 8; k++) {
      const s = a + 0.1 + (b - a - 0.2) * k / 8;
      e.bloque(s - 0.05, s + 0.05, B, SOF, f, f + 0.2, 'metal', 0x33373a);
    }
    for (const y of [3.7, 5.9, 8.1, 9.9]) e.barra(a, b, y, y + 0.12, f, f + 0.22, 'metal', 0x33373a);
    e.barra(a, b, B, B + 0.25, f, f + 0.2, 'metal', DK);
    // two stout cylindrical columns with darker feet
    for (const s of [4, 11.2]) {
      e.columna(s, -0.95, 0.75, 0, 3.2, 'concreto', CON2);
      e.columna(s, -0.95, 0.72, 3.2, SOF, 'concreto', 0xb9b6ad);
    }
    // heraldic plaque beside the door
    e.bloque(b - 1.25, b - 0.15, B, 3.5, f, f + 0.6, 'liso', 0x202224);
    e.q(b - 0.95, b - 0.45, 2.2, 3.1, f + 0.63, 'metal', 0xb0b0a8);
  }

  // ---------- recessed glazed ground floors ----------
  const planta = (e, a, b, n, prof) => {
    const f = -prof;
    if (a > 0) e.q(0, a, 0, SOF, 0, 'liso', BRO);
    if (b < e.L) e.q(b, e.L, 0, SOF, 0, 'liso', BRO);
    e.lado(a, 0, SOF, f, 0, 'liso', BRO);
    e.lado(b, 0, SOF, f, 0, 'liso', BRO);
    e.q(a, b, 0, SOF, f, 'liso', 0x59413c);
    e.q(a, b, 0.7, 5, f + 0.05, 'vidrio', 0x71838a);
    e.q(a, b, 6, 9.7, f + 0.05, 'vidrio', GLD);
    e.barra(a, b, 0, 0.7, f, f + 0.25, 'concreto', CON2);
    e.barra(a, b, 5, 5.12, f, f + 0.15, 'metal', DK);
    e.barra(a, b, 3.6, 3.68, f, f + 0.12, 'metal', MET);
    for (let k = 0; k <= n * 3; k++) {
      const s = a + (b - a) * k / (n * 3);
      e.q(Math.max(a, s - 0.04), Math.min(b, s + 0.04), 0.7, 9.7, f + 0.12, 'metal', DK);
    }
    for (let k = 1; k < n; k++) {
      e.columna(a + (b - a) * k / n, -0.6, 0.45, 0, SOF, 'concreto', CON);
    }
  };
  planta(E[2], 2.2, finA, 4, 1.6);
  planta(E[3], 2, 22, 4, 1.6);
  planta(E[7], 1.2, 8.8, 2, 1.2);
  planta(E[8], 3, 31.5, 5, 1.2);
  for (const i of [1, 4, 5, 6]) E[i].q(0, E[i].L, 0, SOF, 0, 'liso', BRO);
  for (const i of [1, 5]) {
    for (let k = 1; k < 7; k++) E[i].q(0, E[i].L, k * 1.5 - 0.02, k * 1.5 + 0.02, 0.03, 'liso', 0x4c302b);
  }

  // back wall ground floor
  {
    const e = E[9];
    e.q(0, e.L, 0, SOF, 0, 'liso', BRO);
    for (let k = 0; k < 5; k++) {
      const a = 1.7 + k * 3.3, b = Math.min(a + 2.5, 17.2);
      e.bloque(a - 0.1, b + 0.1, 0.9, 1.0, 0, 0.18, 'concreto', CON2);
      e.q(a, b, 1, 4.6, 0.05, 'vidrio', GLD);
      e.q(a, b, 6, 9, 0.05, 'vidrio', GL);
      e.q((a + b) / 2 - 0.04, (a + b) / 2 + 0.04, 1, 4.6, 0.09, 'metal', DK);
      e.q((a + b) / 2 - 0.04, (a + b) / 2 + 0.04, 6, 9, 0.09, 'metal', DK);
    }
  }

  // ---------- roof plant ----------
  caja(10, 21, ROOF, 61.3, 25, 38, 'liso', 0x66494a);
  techo(9.9, 21.1, 24.9, 38.1, 61.35, 'concreto', 0x8b8882);
  for (let k = 0; k < 6; k++) {
    pano('izq', 26 + k * 1.9, 27.4 + k * 1.9, 59.2, 60.7, 9.95, 'metal', 0x4b4e50);
    pano('der', 26 + k * 1.9, 27.4 + k * 1.9, 59.2, 60.7, 21.05, 'metal', 0x4b4e50);
  }
  caja(23, 26, ROOF, 60, 27, 31, 'metal', MET);
  caja(23, 26, ROOF, 60, 33, 37, 'metal', MET);
  caja(5, 8, ROOF, 59.8, 30, 35, 'metal', MET);
}
