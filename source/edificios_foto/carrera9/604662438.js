export const medidas = { ancho: 24.2, fondo: 16.7, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x303236, NEGRO2 = 0x232528, ZOCALO = 0x55565a;
  const BLANCO = 0xdedbd2, GRIS = 0x4b4f55, TEJA = 0xa8694c, TEJA2 = 0x8c523b;
  const LAMINA = 0xc9ccce, VID = 0x5b6b78, MARCO = 0xe6e4de, MARCOG = 0x24272b;

  // Oblique wall helper: s = distance along, o = offset outwards
  const tramo = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const P = (s, y, o) => [a[0] + ux * s + uz * o, y, a[1] + uz * s - ux * o];
    const cara = (s0, s1, y0, y1, o, m, c) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
    const tapa = (s0, s1, y, o0, o1, m, c) =>
      cuad(P(s0, y, o0), P(s1, y, o0), P(s1, y, o1), P(s0, y, o1), m, c);
    return { L, P, cara, tapa };
  };

  // ---------- Black corrugated metal fence ----------
  const reja = (a, b, h, porton) => {
    const t = tramo(a, b), L = t.L;
    t.cara(0, L, 0, h, 0, 'metal', NEGRO);
    t.cara(0, L, 0, h, -0.08, 'metal', NEGRO2);
    t.tapa(0, L, h, -0.08, 0.05, 'metal', NEGRO2);
    const enPorton = (s) => porton && s > porton[0] - 0.05 && s < porton[1] + 0.05;
    // concrete plinth
    const zoc = (s0, s1) => {
      t.cara(s0, s1, 0, 0.42, 0.06, 'concreto', ZOCALO);
      t.tapa(s0, s1, 0.42, 0, 0.06, 'concreto', ZOCALO);
    };
    if (porton) { zoc(0, porton[0]); zoc(porton[1], L); } else zoc(0, L);
    // folded ribs
    const n = Math.floor(L / 0.25), p = L / n;
    for (let i = 0; i < n; i++) {
      const s = i * p, m = s + p / 2;
      if (enPorton(m)) continue;
      cuad(t.P(s, 0.42, 0), t.P(m, 0.42, 0.05), t.P(m, h - 0.1, 0.05), t.P(s, h - 0.1, 0), 'metal', NEGRO);
      cuad(t.P(m, 0.42, 0.05), t.P(s + p, 0.42, 0), t.P(s + p, h - 0.1, 0), t.P(m, h - 0.1, 0.05), 'metal', NEGRO2);
    }
    // top rail
    t.cara(0, L, h - 0.1, h, 0.05, 'metal', NEGRO2);
    // posts
    const np = Math.max(1, Math.round(L / 3.3));
    for (let i = 0; i <= np; i++) {
      const c = Math.min(L - 0.05, Math.max(0.05, i * L / np));
      if (enPorton(c)) continue;
      t.cara(c - 0.05, c + 0.05, 0, h, 0.065, 'metal', NEGRO2);
    }
    // security spikes and wires
    const nk = Math.floor(L / 0.2);
    for (let i = 0; i < nk; i++) {
      const s = (i + 0.5) * L / nk, d = i % 2 ? 0.05 : -0.05;
      cuad(t.P(s - 0.015, h, 0), t.P(s + 0.015, h, 0),
           t.P(s + d + 0.01, h + 0.26, 0), t.P(s + d - 0.01, h + 0.26, 0), 'metal', 0x92959a);
    }
    t.cara(0, L, h + 0.12, h + 0.14, 0, 'metal', 0x85888c);
    t.cara(0, L, h + 0.21, h + 0.225, 0, 'metal', 0x85888c);
    // smooth vehicle gate
    if (porton) {
      const g0 = porton[0], g1 = porton[1], w = (g1 - g0) / 4;
      for (let i = 0; i < 4; i++)
        t.cara(g0 + i * w + 0.03, g0 + (i + 1) * w - 0.03, 0.06, h - 0.35, 0.03, 'metal', 0x292b2f);
      t.cara(g0 - 0.12, g0, 0, h, 0.07, 'metal', NEGRO2);
      t.cara(g1, g1 + 0.12, 0, h, 0.07, 'metal', NEGRO2);
      t.cara(g0, g1, h - 0.35, h - 0.1, 0.06, 'metal', NEGRO);
    }
  };
  const P1 = [0.65, 7.65], P2 = [10.65, 7.65], P3 = [21.5, 0.22], P4 = [23.95, 4.4], P5 = [21.1, 6.45];
  reja(P1, P2, 3.0, null);
  reja(P2, P3, 3.0, [8.2, 12.2]);
  reja(P3, P4, 3.0, null);
  reja(P4, P5, 3.0, null);

  // Paved courtyard
  caja(0.65, 10.65, 0, 0.05, 7.65, 9.05, 'concreto', 0x85827b);
  cuad([10.65, 0.05, 7.65], [21.5, 0.05, 0.22], [21.1, 0.05, 5.6], [10.65, 0.05, 9.0], 'concreto', 0x85827b);
  cuad([21.5, 0.05, 0.22], [23.95, 0.05, 4.4], [21.1, 0.05, 6.45], [21.1, 0.05, 5.6], 'concreto', 0x85827b);

  // ---------- Left side: rustic stone wall with wooden door ----------
  const st = tramo([0.2, 16.5], [0.65, 7.65]), SL = st.L, SH = 3.25;
  st.cara(0, SL, 0, SH, 0, 'concreto', 0x81745f);
  st.cara(0, SL, 0, SH, -0.15, 'concreto', 0x81745f);
  st.tapa(0, SL, SH, -0.15, 0.05, 'concreto', 0x9b8e78);
  st.cara(0, SL, SH - 0.1, SH, 0.05, 'concreto', 0x9b8e78);
  const D0 = 3.3, D1 = 4.5, DH = 2.35;
  const tonos = [0xa89470, 0x94805f, 0xb7a684, 0x857558, 0xa28a62, 0xc0b08e, 0x8f8672];
  const filas = 10, fh = (SH - 0.12) / filas;
  for (let j = 0; j < filas; j++) {
    let s = 0.03, k = j * 3;
    while (s < SL - 0.12) {
      const w = 0.32 + ((k * 7 + j * 5) % 6) * 0.075;
      const e = Math.min(SL - 0.02, s + w);
      const y0 = j * fh + 0.02, y1 = (j + 1) * fh - 0.015;
      if (!(e > D0 - 0.12 && s < D1 + 0.12 && y0 < DH + 0.15)) {
        const q = ((k * 5) % 3) * 0.018;
        cuad(st.P(s + 0.02, y0 + q, 0.03), st.P(e - 0.03, y0, 0.03),
             st.P(e - 0.01, y1 - q, 0.03), st.P(s + 0.03, y1, 0.03),
             'concreto', tonos[(k * 3 + j * 2) % 7]);
      }
      s = e; k++;
    }
  }
  st.cara(D0, D1, 0, DH, 0.015, 'liso', 0x5c3a25);
  for (let i = 0; i < 5; i++)
    st.cara(D0 + 0.08 + i * 0.21, D0 + 0.26 + i * 0.21, 0.08, DH - 0.08, 0.03, 'liso', i % 2 ? 0x704a30 : 0x65412a);
  st.cara(D0 - 0.1, D0, 0, DH + 0.12, 0.05, 'liso', 0x43291b);
  st.cara(D1, D1 + 0.1, 0, DH + 0.12, 0.05, 'liso', 0x43291b);
  st.cara(D0, D1, DH, DH + 0.12, 0.05, 'liso', 0x43291b);
  // closing of the gap between stone wall and house
  cuad([0.2, 3.15, 16.4], [0.57, 3.15, 9.0], [0.9, 3.15, 9.0], [0.9, 3.15, 16.4], 'concreto', 0x9b8e78);
  pano('fondo', 0.2, 0.9, 0, 3.25, 16.4, 'concreto', 0x81745f);

  // ---------- House A: white walls, clay tile gable roof ----------
  caja(0.9, 10.4, 0, 3.6, 9.0, 16.4, 'liso', BLANCO);
  const zr = 12.7, yr = 5.45;
  for (const x of [0.9, 10.4])
    cuad([x, 3.6, zr], [x, 3.6, 16.4], [x, yr, zr], [x, 3.6, 9.0], 'liso', BLANCO);
  inclinado(0.62, 10.6, 3.5, 8.7, yr + 0.06, zr, 'liso', TEJA);
  inclinado(0.62, 10.6, yr + 0.06, zr, 3.5, 16.62, 'liso', TEJA);
  for (let i = 0; i < 40; i++) {
    const x = 0.64 + i * 0.249, c = i % 3 === 0 ? 0xb97c5c : TEJA2;
    inclinado(x, x + 0.1, 3.54, 8.7, yr + 0.1, zr, 'liso', c);
    inclinado(x, x + 0.1, yr + 0.1, zr, 3.54, 16.62, 'liso', c);
  }
  caja(0.62, 10.6, yr, yr + 0.16, zr - 0.12, zr + 0.12, 'liso', TEJA2);
  caja(0.62, 10.6, 3.42, 3.54, 8.68, 8.8, 'liso', 0x6a4a38);
  pano('frente', 0.9, 10.4, 3.4, 3.5, 8.98, 'liso', 0x6a4a38);
  techo(0.62, 10.6, 8.7, 9.02, 3.5, 'liso', TEJA2);
  rejilla(1.3, 10.0, 0.9, 3.2, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      pano('frente', a0 + 0.4, a1 - 0.4, 0.05, 2.5, 8.97, 'liso', 0x65412a);
      ventana('frente', a0 + 0.4, a1 - 0.4, 2.55, 3.15, 9.0, { vidrio: VID, marco: MARCO, nx: 2 });
    } else ventana('frente', a0, a1, y0, y1, 9.0, { vidrio: VID, marco: MARCO, nx: 3 });
  }, { margenX: 0.25, margenY: 0.05 });
  // chimney
  caja(7.6, 8.3, 4.2, 5.95, 13.2, 13.9, 'ladrillo', 0x9c5d45);
  caja(7.5, 8.4, 5.95, 6.05, 13.1, 14.0, 'concreto', 0xa9a49a);

  // ---------- Link B: low body with light metal sheet roof ----------
  caja(10.4, 14.5, 0, 3.3, 9.0, 16.4, 'liso', BLANCO);
  inclinado(10.4, 14.5, 3.35, 8.75, 4.3, 16.5, 'metal', LAMINA);
  cuad([10.4, 3.3, 16.4], [14.5, 3.3, 16.4], [14.5, 4.29, 16.4], [10.4, 4.29, 16.4], 'liso', BLANCO);
  for (let i = 0; i <= 10; i++) {
    const x = 10.42 + i * 0.4;
    inclinado(x, x + 0.05, 3.39, 8.75, 4.34, 16.5, 'metal', 0xa5a9ac);
  }
  ventana('frente', 10.9, 12.3, 0.9, 2.8, 9.0, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 12.7, 14.1, 0.1, 2.8, 9.0, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- House C: two storeys, dark grey, light gable roof ----------
  const cx0 = 14.5, cx1 = 21.1, cz0 = 5.6, cz1 = 16.4, xm = 17.8, ye = 4.85, yc = 6.2;
  caja(cx0, cx1, 0, ye, cz0, cz1, 'liso', GRIS);
  for (const z of [cz0, cz1])
    cuad([xm, ye, z], [cx1, ye, z], [xm, yc, z], [cx0, ye, z], 'liso', GRIS);
  const xl = cx0 - 0.22, xd = cx1 + 0.22, yb = ye - 0.03, za = 5.35, zb = 16.6;
  cuad([xl, yb, za], [xm, yc + 0.05, za], [xm, yc + 0.05, zb], [xl, yb, zb], 'metal', LAMINA);
  cuad([xm, yc + 0.05, za], [xd, yb, za], [xd, yb, zb], [xm, yc + 0.05, zb], 'metal', LAMINA);
  for (const z of [za, zb]) {
    cuad([xl, yb - 0.14, z], [xm, yc - 0.09, z], [xm, yc + 0.05, z], [xl, yb, z], 'liso', 0xe2e2de);
    cuad([xm, yc - 0.09, z], [xd, yb - 0.14, z], [xd, yb, z], [xm, yc + 0.05, z], 'liso', 0xe2e2de);
  }
  for (let i = 0; i < 23; i++) {
    const z = 5.42 + i * 0.5;
    if (z > 16.5) continue;
    cuad([xl, yb + 0.03, z], [xm, yc + 0.08, z], [xm, yc + 0.08, z + 0.05], [xl, yb + 0.03, z + 0.05], 'metal', 0xa5a9ac);
    cuad([xm, yc + 0.08, z], [xd, yb + 0.03, z], [xd, yb + 0.03, z + 0.05], [xm, yc + 0.08, z + 0.05], 'metal', 0xa5a9ac);
  }
  caja(xm - 0.12, xm + 0.12, yc, 6.3, za, zb, 'metal', 0xb4b7b9);
  // floor line and front windows
  caja(cx0, cx1, 2.8, 2.92, cz0 - 0.06, cz0, 'liso', 0x3a3d42);
  rejilla(cx0 + 0.3, cx1 - 0.3, 3.2, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, cz0, { vidrio: VID, marco: MARCOG, nx: 2 });
  }, { margenX: 0.22, margenY: 0.02 });
  ventana('frente', 15.0, 17.3, 0.7, 2.5, cz0, { vidrio: VID, marco: MARCOG, nx: 3 });
  pano('frente', 17.8, 18.8, 0.05, 2.4, cz0 - 0.03, 'liso', 0x65412a);
  ventana('frente', 19.2, 20.7, 0.7, 2.5, cz0, { vidrio: VID, marco: MARCOG, nx: 2 });
  // sides of C
  ventana('izq', 6.2, 7.9, 3.2, 4.5, cx0, { vidrio: VID, marco: MARCOG, nx: 2 });
  ventana('izq', 6.2, 7.9, 0.8, 2.5, cx0, { vidrio: VID, marco: MARCOG, nx: 2 });
  for (const z of [7.4, 10.2, 13.2])
    ventana('der', z, z + 1.5, 3.2, 4.4, cx1, { vidrio: VID, marco: MARCOG, nx: 2 });

  // Service lean-to on the right side
  caja(21.1, 22.35, 0, 2.6, 7.7, 11.25, 'liso', BLANCO);
  cuad([21.1, 3.0, 7.65], [22.4, 2.62, 7.65], [22.4, 2.62, 11.3], [21.1, 3.0, 11.3], 'metal', LAMINA);
  for (const z of [7.7, 11.25])
    cuad([21.1, 2.6, z], [22.35, 2.6, z], [22.35, 2.63, z], [21.1, 2.99, z], 'liso', BLANCO);
  ventana('der', 8.8, 10.0, 1.3, 2.1, 22.35, { vidrio: VID, marco: MARCO, saliente: 0.04 });

  // ---------- Back: plain walls with a few small windows ----------
  for (const x of [2.0, 5.0, 8.0])
    ventana('fondo', x, x + 1.3, 1.3, 2.6, 16.4, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 11.7, 13.2, 1.2, 2.5, 16.4, { vidrio: VID, marco: MARCO, nx: 2 });
  for (const x of [15.4, 18.7]) {
    ventana('fondo', x, x + 1.5, 1.1, 2.4, 16.4, { vidrio: VID, marco: MARCOG, nx: 2 });
    ventana('fondo', x, x + 1.5, 3.2, 4.4, 16.4, { vidrio: VID, marco: MARCOG, nx: 2 });
  }
}
