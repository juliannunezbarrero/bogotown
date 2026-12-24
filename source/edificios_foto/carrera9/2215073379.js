export const medidas = { ancho: 9.6, fondo: 33.2, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.6, D = 33.2;
  const LAD = 0xb5745a, LAD2 = 0xb58c6c, LADS = 0xa86e54;
  const VERDE = 0x1f4a40, VERDE2 = 0x2a594d, NEGRO = 0x23222b, NEGRO2 = 0x2f2e38;
  const xi = 0.05, xd = 9.55;      // brick wall planes
  const gi = 3.3, gd = 8.2;        // portal limits
  const yB = 5.5, yT = 7.2;        // top of brick, top of green cladding

  // ---------- massing ----------
  caja(xi, xd, 0, 6.3, 0.35, D - 0.05, 'ladrillo', LADS);
  // brick pier at the left of the portal, two brick tones
  caja(xi, gi, 0, 3.05, 0, 0.35, 'ladrillo', LAD);
  caja(xi, gi, 3.05, yB, 0, 0.35, 'ladrillo', LAD2);
  // dark metal bay at the right
  caja(gd, xd, 0, yB, 0, 0.35, 'liso', NEGRO);
  // wall above the portal
  caja(gi, gd, 4.5, yB, 0, 0.35, 'liso', NEGRO);

  // ---------- green corrugated cladding and parapets ----------
  caja(0.02, 9.58, yB, yT, -0.06, 0.12, 'metal', VERDE);
  caja(gi, gd, 4.88, yB, -0.06, 0, 'metal', VERDE);
  caja(0.02, 0.14, yB, yT, 0.12, D - 0.12, 'metal', VERDE);
  caja(9.46, 9.58, yB, yT, 0.12, D - 0.12, 'metal', VERDE);
  caja(0.02, 9.58, yB, yT, D - 0.12, D - 0.02, 'metal', VERDE);
  // cap flashing
  caja(0, W, yT, 7.25, -0.09, 0.14, 'metal', VERDE2);
  caja(0, 0.16, yT, 7.25, 0.14, D - 0.14, 'metal', VERDE2);
  caja(9.44, W, yT, 7.25, 0.14, D - 0.14, 'metal', VERDE2);
  caja(0, W, yT, 7.25, D - 0.14, D, 'metal', VERDE2);
  // front ribs
  for (let i = 0; i < 32; i++) {
    const x = 0.12 + i * 0.3;
    const abajo = (x > gi && x + 0.05 < gd) ? 4.88 : yB;
    caja(x, x + 0.05, abajo, yT, -0.09, -0.06, 'metal', VERDE2);
  }
  // side ribs
  for (let i = 0; i < 82; i++) {
    const z = 0.2 + i * 0.4;
    caja(0, 0.02, yB, yT, z, z + 0.06, 'metal', VERDE2);
    caja(9.58, W, yB, yT, z, z + 0.06, 'metal', VERDE2);
  }
  // back ribs
  for (let i = 0; i < 24; i++) {
    const x = 0.15 + i * 0.4;
    caja(x, x + 0.05, yB, yT, D - 0.02, D, 'metal', VERDE2);
  }

  // ---------- portal ----------
  caja(gi - 0.04, gi + 0.26, 0, 4.88, -0.05, 0.35, 'metal', NEGRO2);
  caja(gd - 0.2, gd + 0.04, 0, 4.88, -0.05, 0.35, 'metal', NEGRO2);
  caja(gi + 0.26, gd - 0.2, 4.48, 4.88, -0.05, 0.35, 'metal', NEGRO2);
  const p0 = gi + 0.26, p1 = gd - 0.2;
  // dark opening above the recessed gate
  pano('frente', p0, p1, 4.1, 4.48, 0.33, 'vidrio', 0x14151a);
  // gate leaves
  caja(p0, p1, 0, 4.1, 0.24, 0.35, 'metal', 0x292731);
  const hojas = 4, wh = (p1 - p0) / hojas;
  for (let i = 0; i <= hojas; i++) {
    const x = Math.min(p1 - 0.06, Math.max(p0, p0 + i * wh - 0.03));
    caja(x, x + 0.06, 0, 4.1, 0.2, 0.24, 'metal', 0x3a3843);
  }
  for (const y of [0.04, 1.35, 2.7, 4.02]) {
    caja(p0, p1, y, y + 0.06, 0.21, 0.24, 'metal', 0x3a3843);
  }

  // ---------- right dark bay: door, louvre, panel seams ----------
  caja(8.36, 9.14, 0, 2.2, -0.04, 0, 'metal', 0x18181d);
  caja(8.42, 9.08, 0.04, 2.14, -0.06, -0.04, 'liso', 0x8f8078);
  caja(8.96, 9.01, 1.0, 1.14, -0.09, -0.06, 'metal', 0x3a3a3a);
  for (const y of [2.55, 3.65, 4.72]) {
    caja(8.26, 9.4, y, y + 0.03, -0.02, 0, 'metal', 0x3a3944);
  }
  pano('frente', 8.3, 9.4, 4.82, 5.46, -0.005, 'liso', 0x121217);
  for (let i = 0; i < 8; i++) {
    caja(8.3, 9.4, 4.84 + i * 0.08, 4.88 + i * 0.08, -0.04, 0, 'metal', 0x34333d);
  }
  // corner post and downpipe
  caja(9.42, 9.58, 0, yB, -0.05, 0.16, 'metal', 0x1b1b22);
  caja(9.46, 9.55, 0, 5.75, -0.14, -0.05, 'metal', 0x25252d);

  // ---------- small barred windows in the brick pier ----------
  const reja = (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, { vidrio: 0x59636a, marco: 0x24242a, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });
    const n = 7;
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.02) * i / n;
      caja(x, x + 0.02, y0, y1, -0.09, -0.04, 'metal', 0x1c1c20);
    }
    caja(a0, a1, y0, y0 + 0.03, -0.1, -0.04, 'metal', 0x1c1c20);
    caja(a0, a1, y1 - 0.03, y1, -0.1, -0.04, 'metal', 0x1c1c20);
  };
  reja(1.15, 2.0, 1.1, 1.9);
  reja(0.15, 1.0, 0.28, 1.05);

  // ---------- back facade (inferred) ----------
  for (const x of [1.2, 4.0, 6.8]) {
    ventana('fondo', x, x + 1.6, 3.4, 4.4, D - 0.05, { vidrio: 0x59636a, marco: 0x24242a, grosor: 0.05, saliente: 0.04, nx: 3 });
  }

  // ---------- low gable roof behind the parapet ----------
  const TEJA = 0x8d9490, ye = 6.4, yc = 7.0, xm = W / 2;
  const z0 = 0.12, z1 = D - 0.12;
  cuad([0.14, ye, z0], [xm, yc, z0], [xm, yc, z1], [0.14, ye, z1], 'metal', TEJA);
  cuad([xm, yc, z0], [9.46, ye, z0], [9.46, ye, z1], [xm, yc, z1], 'metal', TEJA);
  caja(xm - 0.15, xm + 0.15, yc - 0.05, yc + 0.04, z0, z1, 'metal', 0x7b827e);
  // translucent roof sheets
  const yr = (x) => ye + (yc - ye) * (x < xm ? (x - 0.14) / (xm - 0.14) : (9.46 - x) / (9.46 - xm)) + 0.02;
  for (let i = 0; i < 5; i++) {
    const z = 4 + i * 6;
    cuad([1, yr(1), z], [4, yr(4), z], [4, yr(4), z + 0.9], [1, yr(1), z + 0.9], 'liso', 0xcfd6d2);
    cuad([5.6, yr(5.6), z], [8.6, yr(8.6), z], [8.6, yr(8.6), z + 0.9], [5.6, yr(5.6), z + 0.9], 'liso', 0xcfd6d2);
  }
}
