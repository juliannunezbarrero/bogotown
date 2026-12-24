export const medidas = { ancho: 19.0, fondo: 35.1, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa89d89, CON2 = 0x8f8574, CAP = 0x6f675b, BRI = 0x96634d, BRI2 = 0x8a5a46;
  const BLA = 0x24242a, BLA2 = 0x34343b, WHI = 0xd6d4cc, VID = 0x74828c, MAR = 0xcfcfca, BEI = 0xa99c78, MET = 0x34393c;
  const YT = 3.7, YB = 6.3, H = 2.7, YR = 17.2, YP = 17.9;

  // ---------- PODIUM (garage level) ----------
  caja(0.05, 18.8, 0, YT, 0.3, 3, 'concreto', CON);
  caja(0.3, 18.8, 0, YT, 3, 9.8, 'concreto', CON);
  caja(0.65, 15.9, 0, YT, 9.8, 11.2, 'concreto', CON);
  caja(1.3, 18.3, 0, YT, 11.2, 23.2, 'concreto', CON);
  const steps = [[4.4, 23.2, 26.1], [7.5, 26.1, 29], [10.6, 29, 32], [13.8, 32, 34.9]];
  for (const [x, z0, z1] of steps) {
    caja(x, 18.3, 0, YT, z0, z1, 'concreto', CON2);
    caja(x, x + 0.2, YT, 4.6, z0, z1, 'concreto', CON);
  }
  caja(1.3, 4.4, YT, 4.6, 23.0, 23.2, 'concreto', CON);
  caja(4.4, 7.5, YT, 4.6, 25.9, 26.1, 'concreto', CON);
  caja(7.5, 10.6, YT, 4.6, 28.8, 29, 'concreto', CON);
  caja(10.6, 13.8, YT, 4.6, 31.8, 32, 'concreto', CON);
  caja(13.8, 18.3, YT, 4.6, 34.7, 34.9, 'concreto', CON);
  caja(18.1, 18.3, YT, 4.6, 22, 34.7, 'concreto', CON);

  // front wall with real openings
  caja(0, 18.8, 3.2, 4.6, 0, 0.3, 'concreto', CON);
  caja(0, 0.25, 0, 3.2, 0, 0.3, 'concreto', CON);
  caja(0.25, 4.8, 0, 1.9, 0, 0.3, 'concreto', CON);
  caja(4.8, 5.2, 0, 3.2, 0, 0.3, 'concreto', CON);
  caja(11.2, 11.45, 0, 3.2, 0, 0.3, 'concreto', CON);
  caja(11.45, 18.1, 0, 1.85, 0, 0.3, 'concreto', CON);
  caja(18.1, 18.8, 0, 3.2, 0, 0.3, 'concreto', CON);
  caja(0, 18.8, 4.6, 4.7, -0.06, 0.36, 'concreto', CAP);
  caja(0.05, 0.3, YT, 4.6, 0.3, 4.9, 'concreto', CON);
  // weathering streaks below the coping
  for (let i = 0; i < 17; i++) {
    const x = 0.5 + i * 1.07, w = 0.25 + (i * 7 % 5) * 0.09, h = 0.35 + (i * 5 % 7) * 0.09;
    pano('frente', x, x + w, 4.6 - h, 4.6, -0.012, 'concreto', 0x91877a);
  }
  // construction joints
  pano('frente', 0, 4.8, 1.0, 1.03, -0.012, 'concreto', CON2);
  pano('frente', 11.45, 18.8, 1.12, 1.15, -0.012, 'concreto', CON2);

  // ventilation strips: louvres at both ends, vertical ribs in the middle
  const strip = (a0, a1, y0, y1, l, r) => {
    pano('frente', a0, a1, y0, y1, 0.28, 'metal', 0x17171b);
    for (const [s, e] of [[a0, a0 + l], [a1 - r, a1]]) {
      for (let k = 0; k < 9; k++) {
        const y = y0 + 0.06 + k * (y1 - y0 - 0.1) / 9;
        caja(s + 0.04, e - 0.04, y, y + 0.06, 0.12, 0.29, 'metal', BLA2);
      }
      caja(s, s + 0.05, y0, y1, 0.08, 0.3, 'metal', BLA);
      caja(e - 0.05, e, y0, y1, 0.08, 0.3, 'metal', BLA);
    }
    const n = Math.round((a1 - r - a0 - l) / 0.24), d = (a1 - r - a0 - l) / n;
    for (let k = 0; k < n; k++)
      caja(a0 + l + k * d + 0.04, a0 + l + (k + 1) * d - 0.05, y0, y1, 0.14, 0.29, 'metal', BLA2);
    caja(a0, a1, y0, y0 + 0.06, 0.02, 0.3, 'metal', BLA);
    caja(a0, a1, y1 - 0.06, y1, 0.02, 0.3, 'metal', BLA);
  };
  strip(0.25, 4.8, 1.9, 3.2, 1.2, 1.05);
  strip(11.45, 18.1, 1.85, 3.2, 1.5, 1.15);
  caja(11.2, 17.3, 3.2, 3.32, -0.12, 0.05, 'metal', BLA);

  // garage door: five leaves with louvred head
  pano('frente', 5.2, 11.2, 0, 3.2, 0.27, 'metal', BLA);
  caja(5.2, 11.2, 3.1, 3.22, -0.08, 0.3, 'metal', BLA);
  caja(5.2, 5.3, 0, 3.1, 0.02, 0.3, 'metal', BLA);
  caja(11.1, 11.2, 0, 3.1, 0.02, 0.3, 'metal', BLA);
  rejilla(5.3, 11.1, 0.05, 3.1, 5, 1, (a0, a1) => {
    caja(a0 + 0.02, a1 - 0.02, 0.05, 2.4, 0.16, 0.28, 'metal', 0x2b2a30);
    const w = (a1 - a0) / 4;
    for (let k = 0; k < 4; k++)
      caja(a0 + k * w + 0.06, a0 + (k + 1) * w - 0.06, 0.2, 1.75, 0.12, 0.17, 'metal', BLA2);
    for (let k = 0; k < 3; k++)
      caja(a0 + 0.35, a1 - 0.35, 1.93 + k * 0.12, 1.98 + k * 0.12, 0.12, 0.17, 'metal', 0x44444b);
    for (let k = 0; k < 5; k++)
      caja(a0 + 0.04, a1 - 0.04, 2.5 + k * 0.12, 2.56 + k * 0.12, 0.12, 0.28, 'metal', BLA2);
  }, {margenX: 0, margenY: 0});
  aviso('frente', 7.9, 8.5, 1.8, 2.05, 0.1, 'PELIGRO', {fondo: 0xe6dfdc, tinta: 0xb02a25});
  aviso('frente', 7.3, 8.7, 3.4, 3.8, -0.03, '84-70', {fondo: 0xa89d89, tinta: 0x2a2825});

  // steel sliding rail on the right and warning signs
  caja(11.2, 17.2, 0.5, 0.82, -0.24, -0.06, 'metal', BLA);
  for (let k = 0; k < 6; k++) caja(11.5 + k * 1.08, 11.65 + k * 1.08, 0.42, 0.75, -0.1, 0.02, 'metal', BLA);
  caja(17.2, 17.7, 0.6, 0.72, -0.18, 0.02, 'metal', BLA);
  aviso('frente', 15.8, 16.5, 1.44, 1.76, -0.03, 'PELIGRO', {fondo: 0x3a2523, tinta: 0xf0e4e0});
  aviso('frente', 15.6, 16.8, 1.0, 1.4, -0.03, 'PROHIBIDO PARQUEAR', {fondo: 0xd9d9d6, tinta: 0x333338});

  // right-hand pillar and white terrace side wall
  caja(18.0, 18.8, 4.6, 6.3, 0, 0.7, 'concreto', CON2);
  caja(17.94, 18.86, 6.3, 6.4, -0.05, 0.76, 'concreto', CAP);
  caja(18.6, 18.8, YT, 6.2, 0.7, 6.5, 'liso', 0xdcd8cc);
  caja(18.6, 18.8, YT, 4.7, 6.5, 9.8, 'concreto', CON);
  techo(0.3, 18.6, 0.3, 6, YT + 0.02, 'concreto', 0x8c7a6c);

  // ---------- TOWER, common rear body ----------
  caja(0.55, 17.6, YT, YR, 8, 9.8, 'ladrillo', BRI2);
  caja(0.7, 15.9, YT, YR, 9.8, 11.2, 'ladrillo', BRI2);
  caja(1.3, 17.6, YT, YR, 11.2, 22, 'ladrillo', BRI2);
  // parapets
  caja(0.55, 0.75, YR, YP, 6, 9.8, 'ladrillo', BRI);
  caja(0.7, 0.9, YR, YP, 9.8, 11.2, 'ladrillo', BRI);
  caja(0.7, 1.5, YR, YP, 11.2, 11.4, 'ladrillo', BRI);
  caja(1.3, 1.5, YR, YP, 11.4, 22, 'ladrillo', BRI);
  caja(17.4, 17.6, YR, YP, 3.6, 9.8, 'ladrillo', BRI);
  caja(15.7, 17.6, YR, YP, 9.6, 9.8, 'ladrillo', BRI);
  caja(15.7, 15.9, YR, YP, 9.8, 11.2, 'ladrillo', BRI);
  caja(15.7, 17.6, YR, YP, 11.2, 11.4, 'ladrillo', BRI);
  caja(17.4, 17.6, YR, YP, 11.4, 22, 'ladrillo', BRI);
  caja(1.5, 17.4, YR, YP, 21.8, 22, 'ladrillo', BRI);
  techo(1.5, 17.4, 11.4, 21.8, YR + 0.02, 'concreto', 0x85827b);
  techo(0.9, 15.7, 6.2, 11.4, YR + 0.02, 'concreto', 0x85827b);

  // ---------- THREE STAGGERED BAYS ----------
  // relative pane widths per floor, bottom to top (narrow = opening casement)
  const bays = [
    {x0: 0.4, x1: 5.0, f: 4.8, pat: [
      [1, 0.32, 1.1, 1.2, 0.32, 1.25], [1, 0.35, 1.1, 1.2, 1.3],
      [0.55, 0.6, 1.1, 1.15, 0.32, 1.2], [1.1, 0.9, 0.35, 1.9]]},
    {x0: 5.0, x1: 10.7, f: 3.6, pat: [
      [1.1, 1.35, 0.25, 1.1, 0.3, 1.15], [1, 1.2, 1.3, 0.3, 0.3, 1.1],
      [1.1, 1.3, 1.15, 0.28, 1.15], [1, 1.1, 0.32, 0.32, 1.9]]},
    {x0: 10.7, x1: 17.6, f: 2.4, pat: [
      [1.3, 0.35, 1.35, 1.4, 0.3, 1.4], [1.1, 0.35, 1.5, 1.2, 0.32, 1.3],
      [1.15, 0.3, 1.2, 1.35, 0.4, 1.25], [1.7, 0.7, 0.3, 0.35, 1.9]]}
  ];
  const tint = [0x74828c, 0x86929a, 0x66747f, 0x7d8a90];
  bays.forEach((b, n) => {
    const {x0, x1, f} = b, xe = n < 2 ? x1 + 0.12 : x1;
    const rz = f + 1.3;
    // recessed terrace floor and cantilevered floors
    caja(x0 + 0.1, xe, YT, YB, rz, 8, 'liso', 0xb9b4a8);
    caja(x0 + 0.1, n < 2 ? xe : x1 - 0.02, YB, YR, f + 0.12, 8, 'ladrillo', BRI2);
    // white slab edge and soffit
    caja(x0 - (n ? 0.04 : 0), x1, YB - 0.05, YB + 0.17, f - 0.05, f + 1.3, 'liso', WHI);
    for (let i = 0; i < 4; i++) {
      const y = YB + i * H, w0 = y + 1.12, w1 = y + 2.58;
      caja(x0, x1, y + (i ? 0 : 0.17), y + 1.06, f, f + 1.25, 'ladrillo', BRI);
      caja(x0, x1, y + 1.06, w0, f - 0.05, f + 1.2, 'metal', 0x4a4540);
      caja(x0 - (n ? 0.04 : 0), x1, w1, y + H, f - 0.05, f + 1.2, 'liso', WHI);
      const p = b.pat[i];
      let sum = 0;
      for (const v of p) sum += v;
      let x = x0 + 0.1;
      const k = (x1 - x0 - 0.16) / sum;
      p.forEach((v, j) => {
        ventana('frente', x, x + v * k, w0, w1, f + 0.12, {vidrio: tint[(i * 3 + j * 2 + n) % 4], marco: MAR, grosor: 0.05, saliente: 0.05});
        x += v * k;
      });
      // glazed corner returns of the projecting bays
      if (n) ventana('izq', f + 0.14, f + 1.18, w0, w1, x0 + 0.1, {vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.05});
    }
    // brick parapet
    caja(x0, x1, YB + 4 * H, YP, f, f + 0.25, 'ladrillo', BRI);
    caja(x0, x0 + 0.2, YR, YP, f + 0.25, f + 1.45, 'ladrillo', BRI);
    if (n === 2) caja(x1 - 0.2, x1, YR, YP, f + 0.25, f + 1.3, 'ladrillo', BRI);
    caja(x0, x1, YP, YP + 0.06, f - 0.04, f + 0.29, 'concreto', CAP);
    techo(x0 + 0.2, x1, f + 0.25, 8, YR + 0.03, 'concreto', 0x85827b);
    baranda('frente', x0 + 0.1, x1 - 0.1, YP + 0.06, f + 0.12, {alto: 0.38, color: MET, cada: 1.4});

    // terrace-level glazing below a corrugated white fascia
    const m = n === 2 ? 5 : 4;
    rejilla(x0 + 0.2, x1 - 0.1, YT + 0.05, 5.65, m, 1, (a0, a1, y0, y1, i) => {
      ventana('frente', a0, a1, y0, y1, rz, {vidrio: tint[(i + n) % 4], marco: MAR, grosor: 0.06, nx: i % 2 ? 2 : 1});
    }, {margenX: 0.03, margenY: 0});
    const ribs = Math.floor((x1 - x0 - 0.2) / 0.28);
    for (let r = 0; r < ribs; r++)
      caja(x0 + 0.15 + r * 0.28, x0 + 0.29 + r * 0.28, 5.7, YB - 0.05, rz - 0.07, rz + 0.02, 'liso', 0xcac6bb);
  });
  // brick pier at the right end of the terrace
  caja(17.2, 17.6, YT, YB, 2.9, 3.8, 'ladrillo', BRI2);

  // ---------- BACK AND LIGHT WELL ----------
  for (let i = 0; i < 5; i++) {
    const y = i ? YB + (i - 1) * H + 1.1 : 4.5;
    rejilla(1.8, 17.1, y, y + 1.45, 5, 1, (a0, a1, y0, y1, c) => {
      ventana('fondo', a0, a1, y0, y1, 22, {vidrio: tint[(i + c) % 4], marco: MAR, nx: 3});
    }, {margenX: 0.35, margenY: 0});
    if (i) caja(1.3, 17.6, y - 1.12, y - 0.96, 21.9, 22.08, 'liso', WHI);
    ventana('der', 9.98, 11.02, y, y + 1.2, 15.9, {vidrio: VID, marco: MAR});
  }

  // ---------- PENTHOUSE AND ROOF ----------
  caja(1.1, 5.0, YR, 19.0, 6.2, 13, 'liso', BEI);
  caja(5.0, 10.7, YR, 19.4, 5.0, 14, 'liso', BEI);
  caja(10.7, 16.6, YR, 18.7, 5.0, 9.4, 'liso', BEI);
  caja(1.04, 5.0, 19.0, 19.08, 6.14, 13.06, 'concreto', CAP);
  caja(4.95, 10.76, 19.4, 19.48, 4.94, 14.06, 'concreto', CAP);
  caja(10.7, 16.66, 18.7, 18.78, 4.94, 9.46, 'concreto', CAP);
  ventana('frente', 1.5, 2.5, 18.0, 18.8, 6.2, {vidrio: VID, marco: MET});
  rejilla(5.4, 10.3, 17.5, 18.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14, {vidrio: VID, marco: MET, nx: 2});
  }, {margenX: 0.15, margenY: 0});

  // glazed steel frames on the roof
  const frame = (x0, x1, z0, z1, y0, y1, n) => {
    const t = 0.07, d = (x1 - x0 - t) / n;
    for (let k = 0; k <= n; k++) {
      const x = x0 + k * d;
      caja(x, x + t, y0, y1, z0, z0 + t, 'metal', MET);
      caja(x, x + t, y0, y1, z1 - t, z1, 'metal', MET);
      caja(x, x + t, y1 - t, y1, z0 + t, z1 - t, 'metal', MET);
    }
    for (const z of [z0, (z0 + z1) / 2, z1 - t]) caja(x0, x1, y1 - t, y1, z, z + t, 'metal', MET);
    const ym = (y0 + y1) / 2;
    caja(x0, x1, ym, ym + 0.05, z0, z0 + 0.05, 'metal', MET);
    caja(x0, x0 + 0.05, ym, ym + 0.05, z0, z1, 'metal', MET);
    caja(x1 - 0.05, x1, ym, ym + 0.05, z0, z1, 'metal', MET);
    pano('frente', x0 + t, x1 - t, y0, ym, z0 + 0.04, 'vidrio', 0xa3b0b6);
  };
  frame(1.4, 5.0, 6.4, 9.6, 19.08, 20.2, 5);
  frame(5.1, 9.7, 5.2, 9.0, 19.48, 20.85, 6);

  // stair core, tank and skylights, antenna
  caja(8.0, 11.5, YR, 19.6, 15.5, 19, 'ladrillo', BRI2);
  caja(7.9, 11.6, 19.6, 19.72, 15.4, 19.1, 'concreto', CAP);
  pano('frente', 9.2, 10.1, YR + 0.02, 19.2, 15.48, 'metal', 0x55585a);
  caja(3, 5.2, YR, 18.3, 16, 18.2, 'concreto', 0x9a978f);
  caja(13.2, 15.2, YR, 17.55, 13.5, 15.5, 'metal', 0x6c7073);
  techo(13.3, 15.1, 13.6, 15.4, 17.57, 'vidrio', 0x8fa0a8);
  caja(15.6, 15.66, 18.78, 20.8, 6, 6.06, 'metal', MET);
}
