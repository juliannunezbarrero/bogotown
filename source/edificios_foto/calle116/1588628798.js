export const medidas = { ancho: 27.9, fondo: 14.8, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694c, LAD2 = 0x96593f, TAPA = 0x7d4a38, BLA = 0xdedcd4, TERR = 0xa3573f;
  const CLARO = 0x9caab0, OSC = 0x3d474e, MARCO = 0xe4e4df, GRIS = 0x8b8a86, NEGRO = 0x2f3032;
  const B = 14.5; // rear wall

  // white lintel and thin sill, attached to the wall
  function dintel(c, a0, a1, y0, y1, p){
    const e = 0.06;
    if (c === 'frente'){
      caja(a0 - e, a1 + e, y1, y1 + 0.22, p - 0.16, p + 0.05, 'liso', BLA);
      caja(a0 - e, a1 + e, y0 - 0.07, y0, p - 0.1, p + 0.05, 'liso', TAPA);
    } else if (c === 'fondo'){
      caja(a0 - e, a1 + e, y1, y1 + 0.2, p - 0.05, p + 0.12, 'liso', BLA);
    } else if (c === 'der'){
      caja(p - 0.05, p + 0.14, y1, y1 + 0.22, a0 - e, a1 + e, 'liso', BLA);
    } else {
      caja(p - 0.14, p + 0.05, y1, y1 + 0.22, a0 - e, a1 + e, 'liso', BLA);
    }
  }
  // large pane(s) plus a narrow opening sash with transom
  function vent(c, a0, a1, y0, y1, p, n, vidrio, hoja){
    if (hoja){
      const m = a1 - hoja;
      ventana(c, a0, m, y0, y1, p, {vidrio, marco: MARCO, nx: n, ny: 1});
      ventana(c, m, a1, y0, y0 + (y1 - y0) * 0.32, p, {vidrio, marco: MARCO});
      ventana(c, m, a1, y0 + (y1 - y0) * 0.32, y1, p, {vidrio, marco: MARCO});
    } else {
      ventana(c, a0, a1, y0, y1, p, {vidrio, marco: MARCO, nx: n, ny: 1});
    }
    dintel(c, a0, a1, y0, y1, p);
  }
  function rejas(a0, a1, y0, y1, p, n){
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.015, x + 0.015, y0, y1, p - 0.1, p + 0.02, 'metal', BLA);
    }
    for (let j = 1; j < 5; j++){
      const y = y0 + (y1 - y0) * j / 5;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.09, p + 0.02, 'metal', BLA);
    }
  }
  const F2 = [6.0, 7.5], F3 = [8.6, 10.1], F4 = [11.2, 12.7], F5 = [13.6, 15.0];

  // ---------- GARAGE WING ----------
  caja(0, 3.8, 0, 5.7, 3.2, 11, 'ladrillo', LAD);
  caja(0, 3.8, 5.7, 5.8, 3.1, 11, 'concreto', GRIS);
  caja(0.1, 3.75, 6.0, 6.12, 3.15, 3.3, 'liso', BLA);
  for (let i = 0; i < 4; i++) caja(0.15 + i * 1.15, 0.27 + i * 1.15, 5.8, 6.0, 3.15, 3.3, 'liso', BLA);
  pano('frente', 0.4, 3.5, 0.02, 2.6, 3.18, 'metal', 0x3a3a38);
  for (let i = 0; i <= 22; i++){
    const x = 0.4 + i * 3.06 / 22;
    caja(x, x + 0.05, 0.02, 2.6, 3.1, 3.21, 'metal', 0xc9c7bd);
  }
  for (const y of [0.05, 0.9, 1.75, 2.5]) caja(0.4, 3.5, y, y + 0.07, 3.09, 3.21, 'metal', 0xc9c7bd);
  caja(0.3, 3.6, 2.6, 2.8, 3.02, 3.25, 'liso', BLA);
  vent('frente', 0.6, 3.4, 3.75, 5.1, 3.2, 4, OSC, 0);
  rejas(0.6, 3.4, 3.75, 5.1, 3.2, 16);
  caja(0, 0.35, 0, 1.7, 1.6, 3.2, 'ladrillo', LAD);

  // ---------- MAIN MASSES ----------
  // A: left tower
  caja(3.8, 7.8, 0, 4.9, 3.4, 12.5, 'ladrillo', LAD);
  caja(3.8, 7.8, 4.9, 13.2, 2.9, 12.5, 'ladrillo', LAD);
  caja(3.8, 7.8, 4.72, 4.94, 2.8, 3.5, 'liso', BLA);
  caja(3.75, 7.8, 13.2, 13.3, 2.82, 12.5, 'concreto', TAPA);
  baranda('frente', 3.85, 7.75, 13.3, 2.95, {alto: 0.6, color: NEGRO, cada: 0.25});
  baranda('izq', 2.95, 12.4, 13.3, 3.85, {alto: 0.6, color: NEGRO, cada: 0.35});
  // B
  caja(7.8, 12.2, 0, 4.9, 2.0, B, 'ladrillo', LAD);
  caja(7.8, 11.8, 4.9, 13.4, 1.4, B, 'ladrillo', LAD);
  caja(7.8, 11.8, 4.72, 4.94, 1.3, 2.1, 'liso', BLA);
  // C: entrance column
  caja(12.2, 14.6, 0, 4.9, 3.4, B, 'ladrillo', LAD2);
  caja(11.8, 14.8, 4.9, 13.4, 0.9, B, 'ladrillo', LAD);
  caja(11.8, 14.8, 4.7, 4.94, 0.75, 3.5, 'liso', BLA);
  // D
  caja(14.6, 18.2, 0, 4.9, 2.0, B, 'ladrillo', LAD);
  caja(14.8, 22.4, 4.9, 13.7, 1.5, B, 'ladrillo', LAD);
  caja(14.8, 18.2, 4.72, 4.94, 1.4, 2.1, 'liso', BLA);
  // E: projecting body, ends under the 5th level ribbon
  caja(18.2, 22.4, 0, 4.9, 0.9, B, 'ladrillo', LAD);
  caja(18.2, 22.4, 4.9, 11.0, 0.4, 1.6, 'ladrillo', LAD);
  caja(18.12, 22.48, 11.0, 11.12, 0.3, 1.55, 'liso', 0x5a3a30);
  caja(18.2, 22.45, 4.72, 4.94, 0.3, 1.0, 'liso', BLA);
  // F: corner body
  caja(22.4, 26.2, 0, 4.9, 1.7, B, 'ladrillo', LAD);
  caja(22.4, 26.3, 4.9, 13.9, 1.1, B, 'ladrillo', LAD);
  caja(22.4, 26.38, 4.72, 4.94, 1.0, 1.8, 'liso', BLA);

  // ---------- WINDOWS: MAIN FACADE ----------
  // A
  for (const f of [F2, F3, F4]){
    vent('frente', 3.95, 7.2, f[0], f[1], 2.9, 2, CLARO, 0.65);
    vent('izq', 3.0, 4.1, f[0], f[1], 3.8, 1, CLARO, 0);
  }
  vent('frente', 4.1, 7.3, 2.5, 4.45, 3.4, 2, OSC, 0.7);
  rejas(4.1, 7.3, 2.5, 4.45, 3.4, 16);
  // B
  for (const f of [F2, F3]){
    vent('frente', 7.95, 10.3, f[0], f[1], 1.4, 2, CLARO, 0.6);
    vent('izq', 1.5, 2.3, f[0], f[1], 7.8, 1, CLARO, 0);
  }
  vent('frente', 7.95, 9.9, F4[0], F4[1], 1.4, 1, CLARO, 0.55);
  vent('frente', 9.9, 11.7, F4[0], F4[1], 1.4, 1, CLARO, 0.5);
  vent('izq', 1.5, 2.6, F4[0], F4[1], 7.8, 1, CLARO, 0);
  vent('frente', 8.7, 11.0, 2.5, 4.45, 2.0, 2, OSC, 0.6);
  rejas(8.7, 11.0, 2.5, 4.45, 2.0, 12);
  // C
  for (const f of [F2, F3]) vent('frente', 12.35, 14.0, f[0], f[1], 0.9, 1, OSC, 0.5);
  vent('frente', 11.95, 14.6, F4[0], F4[1], 0.9, 2, CLARO, 0.6);
  // D
  for (const f of [F2, F3]) vent('frente', 15.0, 16.5, f[0], f[1], 1.5, 2, CLARO, 0);
  ventana('frente', 14.9, 16.4, 4.1, 4.68, 2.0, {vidrio: OSC, marco: MARCO, nx: 2});
  ventana('frente', 16.55, 18.1, 4.1, 4.68, 2.0, {vidrio: OSC, marco: MARCO, nx: 2});
  // E
  for (const f of [F2, F3]){
    vent('frente', 20.75, 22.3, f[0], f[1], 0.4, 1, OSC, 0.5);
    vent('der', 0.5, 1.0, f[0], f[1], 22.4, 1, CLARO, 0);
  }
  ventana('frente', 18.7, 20.3, 4.1, 4.68, 0.9, {vidrio: OSC, marco: MARCO, nx: 2});
  ventana('frente', 20.55, 22.25, 4.1, 4.68, 0.9, {vidrio: OSC, marco: MARCO, nx: 3});
  caja(18.2, 22.4, 3.98, 4.08, 0.8, 0.95, 'liso', BLA);
  pano('frente', 20.0, 20.9, 5.1, 5.6, 0.38, 'liso', 0xb98a72);
  // continuous top ribbon over D, E, F
  vent('frente', 14.95, 18.5, F4[0], F4[1], 1.5, 2, CLARO, 0.6);
  vent('frente', 18.5, 22.35, F4[0], F4[1], 1.5, 3, OSC, 0.6);
  vent('frente', 22.5, 26.22, F4[0], F4[1], 1.1, 3, 0x66757a, 0);
  // F
  for (const f of [F2, F3]) vent('frente', 24.1, 26.0, f[0], f[1], 1.1, 2, OSC, 0);
  vent('frente', 22.6, 25.2, 2.5, 4.5, 1.7, 1, OSC, 1.9);
  rejas(22.6, 25.2, 2.5, 4.5, 1.7, 14);
  aviso('frente', 23.65, 24.85, 3.45, 4.2, 1.59, 'SE VENDE', {fondo: 0xf0dc2a, tinta: 0xc8321e});

  // ---------- ENTRANCE AND STAIRS ----------
  caja(12.2, 14.6, 0, 1.95, 1.7, 3.45, 'concreto', 0x94806f);
  for (let i = 0; i < 10; i++){
    const z = -1.4 + i * 0.31;
    caja(12.2, 14.6, 0, 0.195 * (i + 1), z, z + 0.31, 'ladrillo', i % 2 ? 0x93705c : 0xa07b66);
  }
  ventana('frente', 12.5, 14.3, 1.95, 4.1, 3.4, {vidrio: 0x2c3236, marco: 0x4a3428, nx: 3, grosor: 0.09});
  caja(12.5, 14.3, 4.1, 4.3, 3.3, 3.45, 'liso', 0x4a3428);

  // ---------- SLOPING TERRACOTTA BASE ----------
  const YW = 0.9, YT = 2.25;
  // left stretch
  caja(3.8, 12.2, 0, YT, 2.0, 3.5, 'ladrillo', LAD2);
  techo(3.8, 12.2, 2.0, 3.4, YT + 0.01, 'concreto', TERR);
  caja(3.8, 12.2, 0, YW, -1.4, -1.1, 'ladrillo', LAD2);
  inclinado(3.8, 12.2, YW, -1.1, YT, 2.0, 'concreto', TERR);
  // right stretch
  caja(14.6, 24.9, 0, YT, 1.1, 2.2, 'ladrillo', LAD2);
  caja(24.9, 26.3, 0, YT, 1.6, 12.5, 'ladrillo', LAD2);
  techo(14.6, 24.9, 1.1, 2.0, YT + 0.01, 'concreto', TERR);
  caja(14.6, 24.9, 0, YW, -1.4, -1.1, 'ladrillo', LAD2);
  inclinado(14.6, 24.9, YW, -1.1, YT, 1.1, 'concreto', TERR);
  // brick coping
  caja(3.8, 12.2, YW, YW + 0.07, -1.42, -1.08, 'ladrillo', 0xb5795c);
  caja(14.6, 24.9, YW, YW + 0.07, -1.42, -1.08, 'ladrillo', 0xb5795c);
  // side cheeks
  function mejilla(x, zi){
    cuad([x, 0, -1.4], [x, YW, -1.4], [x, YT, zi], [x, 0, zi], 'ladrillo', LAD);
  }
  mejilla(3.8, 2.0); mejilla(12.2, 2.0); mejilla(14.6, 1.1);
  cuad([3.8, YW + 0.08, -1.4], [4.1, YW + 0.08, -1.4], [4.1, YT + 0.08, 2.0], [3.8, YT + 0.08, 2.0], 'ladrillo', 0xb5795c);
  cuad([3.8, YW, -1.4], [3.8, YW + 0.08, -1.4], [3.8, YT + 0.08, 2.0], [3.8, YT, 2.0], 'ladrillo', 0xb5795c);
  // rounded corner
  const cx = 24.9, cz = 1.6, N = 10;
  for (let i = 0; i < N; i++){
    const t0 = Math.PI / 2 * i / N, t1 = Math.PI / 2 * (i + 1) / N;
    const pt = (rx, rz, t, y) => [cx + rx * Math.sin(t), y, cz - rz * Math.cos(t)];
    const R = 2.98, r = 2.68, h = YW + 0.07;
    cuad(pt(R, R, t0, 0), pt(R, R, t1, 0), pt(R, R, t1, h), pt(R, R, t0, h), 'ladrillo', LAD2);
    cuad(pt(R, R, t0, h), pt(R, R, t1, h), pt(r, r, t1, h), pt(r, r, t0, h), 'ladrillo', 0xb5795c);
    cuad(pt(r, r, t0, YW), pt(r, r, t1, YW), pt(1.4, 0.5, t1, YT), pt(1.4, 0.5, t0, YT), 'concreto', TERR);
    cuad(pt(1.4, 0.5, t0, YT), pt(1.4, 0.5, t1, YT), [cx, YT, 1.75], [cx, YT, 1.75], 'concreto', TERR);
  }
  // side street stretch
  caja(27.58, 27.88, 0, YW + 0.07, 1.6, 12.5, 'ladrillo', LAD2);
  cuad([27.58, YW, 1.6], [27.58, YW, 12.5], [26.3, YT, 12.5], [26.3, YT, 1.6], 'concreto', TERR);
  cuad([27.88, 0, 12.5], [27.88, YW, 12.5], [26.3, YT, 12.5], [26.3, 0, 12.5], 'ladrillo', LAD);

  // ---------- RIGHT SIDE (side street) ----------
  caja(26.2, 26.8, 4.9, 13.0, 3.2, 8.0, 'ladrillo', LAD);
  caja(26.2, 26.88, 4.72, 4.94, 3.1, 8.1, 'liso', BLA);
  caja(26.2, 26.86, 13.0, 13.1, 3.14, 8.06, 'liso', TAPA);
  for (const f of [F2, F3, F4]){
    vent('der', 3.35, 7.85, f[0], f[1], 26.8, 3, f === F2 ? OSC : CLARO, 0.7);
    vent('frente', 26.36, 26.74, f[0], f[1], 3.2, 1, CLARO, 0);
    vent('der', 9.8, 11.6, f[0], f[1], 26.3, 2, OSC, 0);
  }
  vent('der', 1.2, 2.9, F4[0], F4[1], 26.3, 1, 0x66757a, 0);
  vent('der', 3.4, 7.6, 2.6, 4.45, 26.2, 4, CLARO, 0);
  vent('der', 8.8, 12.2, 2.6, 4.45, 26.2, 3, CLARO, 0);

  // ---------- TOP LEVEL ----------
  // B and C glazed attic with light canopies
  caja(7.8, 11.8, 13.4, 15.3, 1.8, 12.5, 'ladrillo', LAD);
  caja(11.8, 14.8, 13.4, 15.3, 1.2, 12.5, 'ladrillo', LAD);
  vent('frente', 7.95, 9.9, F5[0], F5[1], 1.8, 2, CLARO, 0);
  vent('frente', 9.9, 11.7, F5[0], F5[1], 1.8, 1, CLARO, 0.5);
  vent('frente', 11.95, 14.65, F5[0], F5[1], 1.2, 2, CLARO, 0.6);
  vent('izq', 1.95, 5.5, F5[0], F5[1], 7.8, 3, CLARO, 0);
  caja(7.2, 11.8, 15.3, 15.38, 0.7, 5.8, 'metal', 0xb9bab0);
  caja(11.8, 15.0, 15.3, 15.38, 0.3, 4.0, 'metal', 0xb9bab0);
  for (let i = 0; i < 8; i++){
    const x = 7.25 + i * 1.09;
    caja(x, x + 0.07, 15.18, 15.31, i < 5 ? 0.72 : 0.32, 1.9, 'metal', 0x6e6f69);
  }
  caja(7.2, 11.8, 15.16, 15.31, 0.7, 0.77, 'metal', 0x6e6f69);
  caja(11.8, 15.0, 15.16, 15.31, 0.3, 0.37, 'metal', 0x6e6f69);
  // dark clay tile roof with front dormer
  inclinado(7.8, 14.8, 15.38, 3.6, 16.4, 8.0, 'concreto', 0x4f4039);
  inclinado(7.8, 14.8, 16.4, 8.0, 15.32, 12.5, 'concreto', 0x4f4039);
  for (const x of [7.8, 14.8]) cuad([x, 15.3, 3.6], [x, 16.4, 8.0], [x, 15.3, 12.5], [x, 15.3, 8.0], 'ladrillo', LAD);
  caja(12.0, 14.6, 15.3, 16.5, 3.4, 8.0, 'ladrillo', LAD2);
  ventana('frente', 12.1, 14.5, 15.5, 16.3, 3.4, {vidrio: OSC, marco: NEGRO, nx: 3});
  caja(11.85, 14.75, 16.5, 16.62, 3.1, 8.1, 'liso', 0x40352f);

  // terrace parapets of D/E/F
  caja(14.8, 22.4, 13.7, 13.8, 1.42, 1.75, 'ladrillo', LAD2);
  caja(22.4, 26.35, 13.9, 14.25, 1.05, 1.4, 'ladrillo', LAD);
  caja(26.0, 26.3, 13.9, 14.25, 1.4, 8.5, 'ladrillo', LAD);
  caja(21.4, 23.4, 13.7, 14.9, 1.12, 2.0, 'ladrillo', LAD);
  techo(14.8, 22.4, 1.75, B, 13.72, 'concreto', 0x9a8f84);
  techo(22.4, 26.0, 1.4, B, 13.92, 'concreto', 0x9a8f84);
  // glazed terrace room
  caja(14.8, 19.0, 13.7, 15.4, 2.6, 6.5, 'liso', 0x55595a);
  ventana('frente', 14.95, 18.95, 13.95, 15.3, 2.6, {vidrio: OSC, marco: NEGRO, nx: 4});
  ventana('der', 2.7, 6.4, 13.95, 15.3, 19.0, {vidrio: OSC, marco: NEGRO, nx: 3});
  caja(14.8, 19.1, 15.4, 15.5, 2.5, 6.6, 'metal', 0x4c4f50);
  // set-back penthouse
  caja(14.8, 23.6, 13.7, 15.9, 6.5, 12.8, 'ladrillo', LAD);
  caja(14.8, 23.75, 15.9, 16.1, 6.35, 12.9, 'liso', BLA);
  vent('frente', 19.4, 23.3, 14.1, 15.5, 6.5, 4, CLARO, 0);
  vent('der', 7.0, 11.8, 14.1, 15.5, 23.6, 4, CLARO, 0);
  // stair and water tank tower
  caja(18.6, 21.8, 16.1, 17.1, 8.5, 12.0, 'ladrillo', LAD2);
  caja(18.5, 21.9, 17.1, 17.2, 8.4, 12.1, 'concreto', GRIS);

  // ---------- BACK ----------
  for (const f of [[3.4, 4.6], F2, F3, F4]){
    rejilla(8.3, 25.8, f[0], f[1], 6, 1, (a0, a1, y0, y1) => {
      vent('fondo', a0 + 0.5, a1 - 0.5, y0, y1, B, 2, OSC, 0);
    }, {margenX: 0, margenY: 0});
    vent('fondo', 4.8, 6.8, f[0], f[1], 12.5, 2, OSC, 0);
  }
  vent('fondo', 9.0, 11.2, F5[0], F5[1], 12.5, 2, OSC, 0);
  vent('fondo', 16.5, 19.0, 14.1, 15.5, 12.8, 2, OSC, 0);
  vent('fondo', 1.0, 2.8, 3.7, 5.0, 11, 2, OSC, 0);
  // left side: small windows above the garage wing
  for (const f of [F2, F3, F4]) vent('izq', 7.0, 8.4, f[0], f[1], 3.8, 2, OSC, 0);
}
