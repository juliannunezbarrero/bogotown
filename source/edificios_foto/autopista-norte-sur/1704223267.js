export const medidas = { ancho: 21.3, fondo: 11.9, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f56a6, AZUL2 = 0x3a63b4, GRIS = 0x55565a, GRIS2 = 0x65666a;
  const LAD = 0x8f5a47, LAD2 = 0x7a4a3b, CONC = 0x9a9486, CREMA = 0xb9b8ae;
  const VID = 0x2a3238, NEGRO = 0x24262a, BLANCO = 0xd8d8d4;
  const D = 11.9, ZB = 11.8, XI = 0.5, XD = 20.8, YA = 11.4, YR = 14.3, YT = 14.7;

  // ---------- main volumes ----------
  caja(XI, 19.4, 0, 3.0, 0, ZB, 'concreto', GRIS2);
  caja(XI, XD, 3.0, YA, 0, ZB, 'concreto', GRIS2);
  caja(XI, XD, YA, YR, 2, ZB, 'concreto', GRIS2);
  caja(6, XD, YA, YR, 0, 2, 'concreto', GRIS2);
  techo(XI, XD, 2.2, 11.6, YR + 0.02, 'concreto', 0x7c7b77);

  // parapets
  caja(6, 12.5, YR, YT, 0, 0.2, 'concreto', GRIS);
  caja(17, XD, YR, YT, 0, 0.2, 'concreto', GRIS);
  caja(XI, 6, YR, YT, 2, 2.2, 'concreto', GRIS);
  caja(XI, XD, YR, YT, 11.6, ZB, 'concreto', GRIS);

  // stair and lift tower above the roof
  caja(12.5, 17, YR, 16.6, 0, 3.5, 'concreto', GRIS);
  ventana('fondo', 13.2, 14.1, YR + 0.03, 16.3, 3.5, {vidrio: VID, marco: NEGRO});
  ventana('der', 1.2, 2.4, 15.3, 16.0, 17, {vidrio: VID, marco: NEGRO});

  // ---------- wall skin with real arched openings ----------
  // p: outer plane, q: recessed glass plane, both of constant x
  function arcos(cara, p, q, y0, ys, yt, centros, r, mat, col, marco) {
    const xa = Math.min(p, q), xb = Math.max(p, q);
    const s = p > q ? 1 : -1;
    let prev = 0;
    for (const c of centros) {
      caja(xa, xb, y0, yt, prev, c - r, mat, col);
      prev = c + r;
    }
    caja(xa, xb, y0, yt, prev, D, mat, col);
    const N = 14;
    for (const c of centros) {
      const ap = ys + r;
      caja(xa, xb, ap, yt, c - r, c + r, mat, col);
      for (let i = 0; i < N; i++) {
        const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
        const za = c - r * Math.cos(t0), ya = ys + r * Math.sin(t0);
        const zb = c - r * Math.cos(t1), yb = ys + r * Math.sin(t1);
        cuad([p, ya, za], [p, yb, zb], [p, ap, zb], [p, ap, za], mat, col);
        cuad([p, ya, za], [p, yb, zb], [q, yb, zb], [q, ya, za], mat, col);
        // slightly projecting voussoir ring
        const R = r + 0.13, e = p + s * 0.025;
        cuad([e, ya, za], [e, yb, zb],
          [e, ys + R * Math.sin(t1), c - R * Math.cos(t1)],
          [e, ys + R * Math.sin(t0), c - R * Math.cos(t0)],
          mat, mat === 'ladrillo' ? LAD2 : 0x4a4b4f);
      }
      const g = q + s * 0.02, m = q + s * 0.05;
      pano(cara, c - r, c + r, y0, ap, g, 'vidrio', VID);
      // fan mullions
      for (const t of [Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4]) {
        const dz = Math.cos(t), dy = Math.sin(t), w = 0.035;
        cuad([m, ys - dz * w, c + dy * w], [m, ys + dz * w, c - dy * w],
          [m, ys + r * dy + dz * w, c + r * dz - dy * w],
          [m, ys + r * dy - dz * w, c + r * dz + dy * w], 'metal', marco);
      }
      pano(cara, c - r, c + r, ys - 0.04, ys + 0.04, m, 'metal', marco);
      pano(cara, c - 0.035, c + 0.035, y0, ys, m, 'metal', marco);
      pano(cara, c - r, c - r + 0.06, y0, ys, m, 'metal', marco);
      pano(cara, c + r - 0.06, c + r, y0, ys, m, 'metal', marco);
      pano(cara, c - r, c + r, y0, y0 + 0.07, m, 'metal', marco);
    }
  }

  // ---------- BLUE FACADE (right side) ----------
  const PD = 21.15;
  caja(XD, PD, 3.0, YA, 0, 3.0, 'liso', AZUL2);
  caja(XD, PD, 3.0, YA, 11.45, D, 'liso', AZUL);
  const bandas = [[3.0, 3.8], [5.5, 6.6], [8.3, 9.4], [11.1, YA]];
  for (const [a, b] of bandas) caja(XD, 21.22, a, b, 3.0, 11.45, 'liso', AZUL);
  for (const [a, b] of [[3.8, 5.5], [6.6, 8.3], [9.4, 11.1]]) {
    ventana('der', 3.0, 11.45, a, b, XD, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1, grosor: 0.08});
    pano('der', 3.0, 11.45, a + 0.42, a + 0.47, XD + 0.08, 'metal', NEGRO);
  }
  // panel joints on the blue pier
  for (const y of [5.8, 8.6]) pano('der', 0, 3.0, y, y + 0.03, PD + 0.01, 'liso', 0x24468c);
  // grey crown with four arches
  arcos('der', PD, XD, YA, 12.75, YT, [1.75, 4.5, 7.25, 10.0], 1.0, 'concreto', GRIS, 0x7b7d80);
  caja(XD, 21.25, YT - 0.1, YT, 0, D, 'concreto', GRIS2);

  // recessed ground floor: columns, entrance and garage
  for (const z of [0, 3.0, 7.2, 11.45]) caja(20.7, PD, 0, 3.0, z, z + 0.45, 'liso', GRIS);
  caja(19.4, 20.7, 0, 3.0, 0, 0.2, 'concreto', GRIS);
  caja(19.4, 20.7, 0, 3.0, 11.6, ZB, 'concreto', GRIS);
  ventana('der', 0.6, 2.9, 0.05, 2.6, 19.4, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  for (const [a, b] of [[3.4, 7.1], [7.6, 11.3]]) {
    caja(19.4, 19.46, 0, 2.6, a, b, 'metal', 0x34363a);
    for (let i = 1; i < 9; i++) {
      pano('der', a, b, i * 0.29, i * 0.29 + 0.03, 19.475, 'metal', 0x55585c);
    }
  }

  // ---------- BRICK FACADE (left side) ----------
  const PI = 0.15;
  const vz = [[0.3, 2.6], [4.3, 6.7], [8.3, 10.9]];
  const pisos = [[0.9, 2.4], [3.7, 5.3], [6.5, 8.1], [9.2, 10.8]];
  let pz = 0;
  for (const [a, b] of vz) {
    caja(PI, XI, 0, 11.0, pz, a, 'ladrillo', LAD);
    pz = b;
    let py = 0;
    for (const [y0, y1] of pisos) {
      caja(PI, XI, py, y0, a, b, 'ladrillo', LAD);
      py = y1;
      ventana('izq', a, b, y0, y1, XI, {vidrio: 0x1f2529, marco: NEGRO, nx: 3, ny: 1});
      pano('izq', a, b, y0 + 0.36, y0 + 0.41, XI - 0.09, 'metal', NEGRO);
      caja(0.07, PI, y1, y1 + 0.2, Math.max(0, a - 0.2), b + 0.2, 'concreto', CONC);
      caja(0.08, PI, y0 - 0.09, y0, a, b, 'concreto', CONC);
    }
    caja(PI, XI, py, 11.0, a, b, 'ladrillo', LAD);
  }
  caja(PI, XI, 0, 11.0, pz, D, 'ladrillo', LAD);
  // concrete belt, arches and coping
  caja(0.02, XI, 11.0, 11.5, 0, D, 'concreto', CONC);
  const ci = [1.5, 3.73, 5.95, 8.17, 10.4];
  arcos('izq', PI, XI, 11.5, 12.75, 14.42, ci, 0.92, 'ladrillo', LAD, 0x3a3c3e);
  for (const c of ci) {
    baranda('izq', c - 0.92, c + 0.92, 11.5, 0.32, {alto: 0.5, color: NEGRO, cada: 0.3});
  }
  // small imposts at the arch springings
  for (const z of [0.4, 2.615, 4.84, 7.06, 9.285, 11.5]) {
    caja(0.09, PI, 12.67, 12.79, z - 0.17, z + 0.17, 'concreto', 0x9b7c66);
  }
  caja(0.02, XI, 14.42, YT, 0, D, 'concreto', CONC);
  // downpipes
  caja(0.04, PI, 0, 11.0, 0.08, 0.18, 'metal', BLANCO);
  caja(0.04, PI, 11.5, 14.42, 0.08, 0.18, 'metal', BLANCO);
  caja(0.04, PI, 0, 11.0, 11.62, 11.72, 'metal', 0xa9a097);

  // ---------- LONG GREY SIDE (z = 0) ----------
  // light rendered section next to the brick end
  caja(XI, 6, 0, YA, -0.04, 0, 'liso', CREMA);
  for (const [y0, y1] of pisos) {
    ventana('frente', 1.1, 2.9, y0, y1, -0.04, {vidrio: 0x4b5a62, marco: BLANCO, nx: 2, ny: 1});
    ventana('frente', 3.6, 5.4, y0, y1, -0.04, {vidrio: 0x4b5a62, marco: BLANCO, nx: 2, ny: 1});
  }
  // upper terrace with sloping glazed roof
  caja(XI, 6, YA - 0.15, YA + 0.05, -0.12, 0, 'concreto', CONC);
  baranda('frente', XI, 6, YA, 0.05, {alto: 1.0, color: 0x3a3c3e, cada: 0.16});
  ventana('frente', 1.0, 5.5, YA + 0.05, 13.8, 2, {vidrio: VID, marco: NEGRO, nx: 4, ny: 1});
  inclinado(XI, 6, 13.0, 0.05, 14.3, 2, 'vidrio', 0x6d7a80);
  for (let i = 0; i <= 5; i++) {
    const x = XI + i * 1.09;
    cuad([x, 13.03, 0.05], [x + 0.05, 13.03, 0.05], [x + 0.05, 14.33, 2], [x, 14.33, 2], 'metal', 0x8b8d8e);
  }
  caja(XI, 6, 12.94, 13.02, 0, 0.08, 'metal', 0x8b8d8e);

  // central windows and stairwell glazing
  for (const [y0, y1] of [...pisos, [12.0, 13.5]]) {
    ventana('frente', 7.2, 9.0, y0, y1, 0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
    ventana('frente', 9.7, 11.5, y0, y1, 0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }
  ventana('frente', 14.2, 15.3, 3.4, 13.8, 0, {vidrio: VID, marco: NEGRO, nx: 1, ny: 8});
  caja(12.45, 12.57, 0, YR, -0.08, 0, 'metal', GRIS);
  caja(16.95, 17.07, 0, YR, -0.08, 0, 'metal', GRIS);
  ventana('frente', 13.9, 15.6, 0.03, 2.4, 0, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  for (const y of [3.0, 5.8, 8.6, YA]) pano('frente', 6, XD, y, y + 0.05, -0.015, 'concreto', GRIS);

  // ---------- OPPOSITE PARTY WALL ----------
  for (const y of [3.0, 5.8, 8.6, YA]) pano('fondo', XI, XD, y, y + 0.06, ZB + 0.015, 'concreto', GRIS);
  for (const [y0, y1] of [[6.9, 8.0], [9.7, 10.8], [12.3, 13.4]]) {
    ventana('fondo', 8.2, 9.4, y0, y1, ZB, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
    ventana('fondo', 11.4, 12.6, y0, y1, ZB, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  }

  // ---------- roof elements ----------
  caja(5.5, 8.5, YR, YR + 0.35, 5, 7.5, 'concreto', CONC);
  techo(5.65, 8.35, 5.15, 7.35, YR + 0.37, 'vidrio', 0x60717a);
  caja(12.8, 14.2, YR, YR + 0.9, 7.5, 8.7, 'metal', 0x9b9d9e);
}
