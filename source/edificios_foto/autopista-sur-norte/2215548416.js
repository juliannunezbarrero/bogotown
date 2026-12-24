export const medidas = { ancho: 13.1, fondo: 25.2, alto: 18 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb5805f, BRICK2 = 0xa06d50, GRIS = 0x666b73, GRIS2 = 0x585d65;
  const TEJA = 0x8a5040, TEJA2 = 0x774436, BLANCO = 0xd9d8d2, VID = 0x4d5b68, VIDC = 0x9aa8b0;
  const OSC = 0x33363a, CONC = 0xa8a196;
  const ZF = 25.1, XC = 12.3, XW = 12.95, EAVE = 14, TOP = 17, XR = 9, XE = 13.05;

  // ---------- main volumes ----------
  caja(0, XC, 0, EAVE, 0.3, ZF, 'ladrillo', BRICK);
  caja(0, XW, 0, EAVE, 0, 0.3, 'liso', GRIS);              // blank grey end wall
  pano('izq', 0.3, ZF, 0, EAVE, -0.0, 'liso', GRIS);       // party wall
  caja(0, XR, EAVE, TOP, 0, ZF, 'liso', GRIS);             // attic body
  techo(0.25, XR - 0.05, 0.25, ZF - 0.25, TOP + 0.02, 'liso', 0x77706a);
  caja(0, XR, TOP, TOP + 0.12, 0, 0.25, 'liso', GRIS2);
  caja(0, XR, TOP, TOP + 0.12, ZF - 0.25, ZF, 'liso', GRIS2);
  caja(0, 0.25, TOP, TOP + 0.12, 0.25, ZF - 0.25, 'liso', GRIS2);
  caja(XR - 0.3, XR + 0.08, TOP - 0.08, TOP + 0.14, 0, ZF, 'liso', TEJA2);

  // ---------- long brick facade: skin with recessed bays ----------
  const anchas = [[1.5, 5.2], [10.7, 14.4], [20.2, 23.8]];
  const nichos = [[7.0, 8.9], [16.3, 18.2]];
  const y0s = [3.4, 6.05, 8.7, 11.35], H = 2.65;
  let z = 0.3;
  for (const n of nichos) {
    caja(XC, XW, 0, EAVE, z, n[0], 'ladrillo', BRICK);
    z = n[1];
  }
  caja(XC, XW, 0, EAVE, z, ZF, 'ladrillo', BRICK);

  for (const n of nichos) {
    for (let k = 0; k < 4; k++) {
      const y = y0s[k];
      caja(XC, XW, y - 0.3, y + 0.12, n[0], n[1], 'ladrillo', BRICK2);
      ventana('der', n[0] + 0.12, n[1] - 0.12, y + 0.15, y + 2.25, XC, {vidrio: k === 3 ? VIDC : VID, marco: OSC, nx: 2, ny: 1});
      baranda('der', n[0], n[1], y + 0.12, XW - 0.08, {alto: 0.85, color: 0x4a4541, cada: 0.2});
    }
    caja(XC, XW, EAVE - 0.3, EAVE, n[0], n[1], 'ladrillo', BRICK2);
  }
  for (let b = 0; b < 3; b++) {
    const w = anchas[b];
    for (let k = 0; k < 4; k++) {
      const y = y0s[k];
      ventana('der', w[0], w[1], y + 0.75, y + 2.2, XW, {vidrio: k === 3 ? VIDC : VID, marco: k === 3 ? BLANCO : 0x5a5450, nx: 3, ny: 1});
      caja(XW, XW + 0.08, y + 0.63, y + 0.73, w[0] - 0.1, w[1] + 0.1, 'concreto', CONC);
    }
  }
  // subtle floor lines
  for (const s of [[0.3, 7.0], [8.9, 16.3], [18.2, ZF]]) {
    for (let k = 0; k < 4; k++) {
      pano('der', s[0], s[1], y0s[k] - 0.12, y0s[k], XW + 0.015, 'ladrillo', BRICK2);
    }
    caja(XW, XW + 0.06, 0, 0.45, s[0], s[1], 'concreto', 0x7d7a75);
  }
  // ground floor of the long side
  for (const w of anchas) {
    ventana('der', w[0], w[1], 0.55, 2.7, XW, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  }
  for (const n of nichos) {
    ventana('der', n[0] + 0.12, n[1] - 0.12, 0.05, 2.6, XC, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  }

  // ---------- eave and tiled slope ----------
  caja(XC, 13.1, EAVE - 0.14, EAVE, 0, ZF, 'liso', 0x6d4a3d);
  cuad([XE, EAVE, 0], [XE, EAVE, ZF], [XR, TOP, ZF], [XR, TOP, 0], 'liso', TEJA);
  const ys = x => EAVE + (XE - x) * (TOP - EAVE) / (XE - XR);
  // tile courses
  for (let i = 1; i < 10; i++) {
    const x = XE - i * 0.4;
    cuad([x, ys(x) + 0.02, 0], [x, ys(x) + 0.02, ZF], [x - 0.07, ys(x - 0.07) + 0.02, ZF], [x - 0.07, ys(x - 0.07) + 0.02, 0], 'liso', TEJA2);
  }
  // sloping ends of the roof
  cuad([XR - 0.1, EAVE, 0], [XE, EAVE, 0], [XR, TOP, 0], [XR - 0.1, TOP, 0], 'liso', GRIS);
  cuad([XR - 0.1, EAVE, ZF], [XE, EAVE, ZF], [XR, TOP, ZF], [XR - 0.1, TOP, ZF], 'ladrillo', BRICK);

  // ---------- five triangular glazed dormers ----------
  const xd = 12.5, yb = ys(xd), ya = yb + 1.65, hw = 1.2;
  const xb = XE - (ya - EAVE) * (XE - XR) / (TOP - EAVE);
  for (const c of [3.35, 7.95, 12.5, 17.25, 22.0]) {
    for (const s of [-1, 1]) {
      const p = [xd + 0.12, yb, c + s * hw], a = [xd + 0.12, ya, c], r = [xb, ya, c];
      const m = [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2, (p[2] + r[2]) / 2];
      cuad(p, a, r, m, 'liso', TEJA2);
    }
    const tri = (x, w, b, t, mat, col) =>
      cuad([x, b, c - w], [x, b, c], [x, b, c + w], [x, t, c], mat, col);
    tri(xd, hw, yb - 0.05, ya - 0.02, 'liso', BLANCO);
    tri(xd + 0.04, hw - 0.27, yb + 0.12, ya - 0.24, 'vidrio', 0x7d8d99);
    caja(xd + 0.02, xd + 0.08, yb, ya - 0.22, c - 0.04, c + 0.04, 'liso', BLANCO);
  }

  // ---------- brick roof boxes ----------
  for (const c of [6.6, 19.0]) {
    caja(8.4, 10.3, 15.6, 17.8, c - 0.95, c + 0.95, 'ladrillo', BRICK2);
    caja(8.3, 10.4, 17.8, 18, c - 1.05, c + 1.05, 'liso', 0x6b5145);
    pano('der', c - 0.6, c + 0.6, 17.0, 17.55, 10.32, 'liso', OSC);
  }

  // ---------- main street end: blank grey wall, shopfront and sign ----------
  caja(0.1, 12.85, 3.35, 5.9, -0.3, 0, 'liso', 0x1d1d21);
  aviso('frente', 3.4, 9.6, 3.8, 5.5, -0.32, 'Spring', {fondo: 0x1d1d21, tinta: 0xe0282c});
  rejilla(0.4, 12.55, 0.2, 3.25, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, i === 2 ? 0.05 : y0, y1, 0, {vidrio: 0x5a6872, marco: 0x232326, nx: i === 2 ? 2 : 1, ny: 1});
  }, {margenX: 0.1, margenY: 0});
  // round vent near the sloping edge
  const vx = 10.3, vy = 14.7, R = 0.42, q = R * 0.7071;
  cuad([vx - q, vy - q, -0.02], [vx + q, vy - q, -0.02], [vx + q, vy + q, -0.02], [vx - q, vy + q, -0.02], 'liso', GRIS2);
  cuad([vx - R, vy, -0.025], [vx, vy - R, -0.025], [vx + R, vy, -0.025], [vx, vy + R, -0.025], 'liso', GRIS2);

  // ---------- back facade (inferred) ----------
  for (let k = 0; k < 4; k++) {
    const y = y0s[k];
    rejilla(0.8, 12.2, y + 0.75, y + 2.15, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZF, {vidrio: VID, marco: 0x5a5450, nx: 2, ny: 1});
    }, {margenX: 0.6, margenY: 0});
    pano('fondo', 0, XW, y - 0.12, y, ZF + 0.015, 'ladrillo', BRICK2);
  }
  ventana('fondo', 5.6, 7.4, 0.05, 2.5, ZF, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
}
